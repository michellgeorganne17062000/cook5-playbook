// [COOK5] Playbook bot: subscriptions + update notifications.
// Runs in GitHub Actions (.github/workflows/bot.yml) every 10 minutes and on every push to main.
//
// 1. Reads new messages to the bot (getUpdates): /start = subscribe, /stop = unsubscribe,
//    /lang = switch EN/RU, /latest = last 3 updates.
// 2. Loads NEWS from the app's own data files (same files, same order as index.html) and sends every
//    entry that hasn't been sent yet to all subscribers, in their language, with an "Open Playbook" button.
// 3. Saves state (subscribers, update offset, sent entries) encrypted in bot/state.enc.
//    The repo is public (GitHub Pages), so chat ids are never stored in plain text.
//    Key = SHA-256 of the bot token, so only the workflow (which has the token secret) can read it.
//
// Env: TELEGRAM_BOT_TOKEN (required), APP_URL (optional), TG_API (tests only), DRY_RUN=1 (no state write).

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STATE_FILE = path.join(ROOT, "bot", "state.enc");
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const APP_URL = process.env.APP_URL || "https://michellgeorganne17062000.github.io/cook5-playbook/";
const API = (process.env.TG_API || "https://api.telegram.org") + "/bot" + TOKEN;

if (!TOKEN) { console.log("TELEGRAM_BOT_TOKEN is not set: nothing to do."); process.exit(0); }

/* ---------- state (AES-256-GCM, key from the token) ---------- */
const KEY = crypto.createHash("sha256").update("cook5-bot-state:" + TOKEN).digest();
function loadState() {
  const empty = { offset: 0, subs: {}, sent: null };
  if (!fs.existsSync(STATE_FILE)) return empty;
  try {
    const buf = Buffer.from(fs.readFileSync(STATE_FILE, "utf8").trim(), "base64");
    const d = crypto.createDecipheriv("aes-256-gcm", KEY, buf.subarray(0, 12));
    d.setAuthTag(buf.subarray(12, 28));
    return { ...empty, ...JSON.parse(Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString("utf8")) };
  } catch (e) {
    // Wrong key (token was changed) or corrupt file: start over rather than crash. Subscribers must /start again.
    console.log("Could not read state (token changed?), starting with an empty one:", e.message);
    return empty;
  }
}
function saveState(st) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv("aes-256-gcm", KEY, iv);
  const enc = Buffer.concat([c.update(JSON.stringify(st), "utf8"), c.final()]);
  fs.writeFileSync(STATE_FILE, Buffer.concat([iv, c.getAuthTag(), enc]).toString("base64") + "\n");
}

/* ---------- NEWS from the app's data files ---------- */
function loadNews() {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const files = [...html.matchAll(/<script src="([^"?:]+\.js)(?:\?[^"]*)?"><\/script>/g)].map(m => m[1])
    .filter(f => f !== "app.js"); // UI code only, no NEWS
  const stub = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : stub), apply: () => stub, construct: () => stub });
  const ctx = vm.createContext({ window: stub, document: stub, localStorage: stub, navigator: stub, location: stub, console });
  for (const f of files) {
    try { vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f }); }
    catch (e) { console.log(`warning: ${f}: ${e.message}`); }
  }
  return vm.runInContext("typeof NEWS==='undefined'?[]:NEWS", ctx);
}
const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
function newsKey(n) { // same rule as newsKey() in app.js
  const m = /^(\d{1,2}) (\w{3})/.exec(n[0]); if (!m || !(m[2] in MON)) return 0;
  const now = new Date(), mo = MON[m[2]], y = now.getFullYear() - (mo > now.getMonth() + 1 ? 1 : 0);
  return y * 10000 + mo * 100 + +m[1];
}
const txt = (v, lang) => (Array.isArray(v) ? v[lang === "ru" ? 1 : 0] : String(v));
const idOf = n => crypto.createHash("sha1").update(n[0] + "|" + txt(n[2], "en")).digest("hex").slice(0, 16);
const PN = { dima: "Dima", renat: "Renat", roman: "Roman", nikita: "Nikita", sanya: "Sanya" };
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const toHtml = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>")
  .replace(/@(dima|renat|roman|nikita|sanya)\b/g, (_, w) => PN[w]);

/* ---------- Telegram ---------- */
async function tg(method, body) {
  const r = await fetch(`${API}/${method}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body || {}) });
  const j = await r.json().catch(() => ({ ok: false, description: "bad json" }));
  if (!j.ok) { const e = new Error(`${method}: ${j.description}`); e.code = j.error_code; e.retry = j.parameters?.retry_after; throw e; }
  return j.result;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const T = {
  head: ["🆕 [COOK5] Playbook — update", "🆕 [COOK5] Плейбук — обновление"],
  open: ["Open Playbook", "Открыть плейбук"],
  hi: ["You're subscribed: the bot will send a message every time the Playbook is updated.\n\n/stop — unsubscribe\n/lang — Русский\n/latest — last 3 updates",
       "Вы подписаны: бот пришлёт сообщение при каждом обновлении плейбука.\n\n/stop — отписаться\n/lang — English\n/latest — 3 последних обновления"],
  bye: ["Unsubscribed. /start to subscribe again.", "Вы отписаны. /start — подписаться снова."],
  lang: ["Language: English.", "Язык: русский."],
  latest: ["Latest updates:", "Последние обновления:"],
  help: ["/start — subscribe to updates\n/stop — unsubscribe\n/lang — English / Русский\n/latest — last 3 updates",
         "/start — подписаться на обновления\n/stop — отписаться\n/lang — English / Русский\n/latest — 3 последних обновления"],
};
const L = (k, lang) => T[k][lang === "ru" ? 1 : 0];
// Open the app at a versioned URL (?v=<current version>) so Telegram's webview can't show a cached old page.
const APP_VER = (() => { try { return (fs.readFileSync(path.join(ROOT, "version.json"), "utf8").match(/"v"\s*:\s*"([0-9a-z]+)"/) || [])[1] || ""; } catch (e) { return ""; } })();
const OPEN_URL = APP_VER ? APP_URL + (APP_URL.includes("?") ? "&" : "?") + "v=" + APP_VER : APP_URL;
const button = lang => ({ inline_keyboard: [[{ text: L("open", lang), web_app: { url: OPEN_URL } }]] });
const line = (n, lang) => `<b>${esc(lang === "ru" ? n[1] : n[0])}</b> — ${toHtml(txt(n[2], lang))}`;

async function send(st, chat, text, lang) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try { await tg("sendMessage", { chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true, ...(lang === null ? {} : { reply_markup: button(lang) }) }); return true; }
    catch (e) {
      if (e.code === 429 && e.retry) { await sleep((e.retry + 1) * 1000); continue; }
      if (e.code === 403 || /chat not found|user is deactivated/i.test(e.message)) { console.log(`removing ${chat}: ${e.message}`); delete st.subs[chat]; return false; } // blocked the bot / chat gone
      if (e.code === 400 && attempt === 0 && /button|web_app|reply markup/i.test(e.message)) { console.log(`button rejected (${e.message}), resending without it`); lang = null; continue; }
      console.log(`send to ${chat} failed: ${e.message}`); return false;
    }
  }
  return false;
}

/* ---------- run ---------- */
const st = loadState();
const before = JSON.stringify(st);
const news = loadNews().slice().sort((a, b) => newsKey(b) - newsKey(a)); // newest first
console.log(`NEWS entries: ${news.length}, subscribers: ${Object.keys(st.subs).length}`);
if (!news.length) { console.log("NEWS is empty: data files failed to load, not sending anything."); process.exit(1); }

// first run: everything already in the app counts as sent, so nobody gets the whole history
if (!Array.isArray(st.sent)) { st.sent = news.map(idOf); console.log("first run: marked existing entries as sent"); }

// 0) diagnostics (no secrets printed): which bot the token belongs to, and whether a webhook would steal updates
try {
  const me = await tg("getMe");
  const wh = await tg("getWebhookInfo");
  console.log(`bot: @${me.username} (id ${me.id}) · webhook: ${wh.url ? "SET (" + new URL(wh.url).host + ") — getUpdates gets nothing while it is set" : "none"} · pending updates: ${wh.pending_update_count}`);
} catch (e) { console.log("diagnostics failed:", e.message); }

// 1) incoming messages
const updates = await tg("getUpdates", { offset: st.offset, timeout: 0, allowed_updates: ["message"] });
for (const u of updates) {
  st.offset = u.update_id + 1;
  const m = u.message; if (!m || !m.text || m.chat?.type !== "private") continue;
  const chat = String(m.chat.id), cmd = m.text.trim().split(/[\s@]/)[0].toLowerCase();
  console.log(`message: ${cmd}`);
  const lang = st.subs[chat]?.lang || ((m.from?.language_code || "").startsWith("ru") ? "ru" : "en");
  if (cmd === "/start") { st.subs[chat] = { lang }; await send(st, chat, L("hi", lang), lang); }
  else if (cmd === "/stop") { delete st.subs[chat]; await tg("sendMessage", { chat_id: chat, text: L("bye", lang) }).catch(() => {}); }
  else if (cmd === "/lang") { const nl = lang === "ru" ? "en" : "ru"; if (st.subs[chat]) st.subs[chat].lang = nl; await send(st, chat, L("lang", nl), nl); }
  else if (cmd === "/latest") { await send(st, chat, `<b>${L("latest", lang)}</b>\n\n` + news.slice(0, 3).map(n => line(n, lang)).join("\n\n"), lang); }
  else { await send(st, chat, L("help", lang), lang); }
}

// 2) new NEWS entries -> all subscribers (oldest of the new ones first, one message per subscriber)
const sent = new Set(st.sent);
const fresh = news.filter(n => !sent.has(idOf(n))).reverse();
if (fresh.length) {
  console.log(`new entries: ${fresh.length}`);
  for (const [chat, s] of Object.entries(st.subs)) {
    await send(st, chat, `<b>${L("head", s.lang)}</b>\n\n` + fresh.map(n => line(n, s.lang)).join("\n\n"), s.lang);
    await sleep(60); // stay well under Telegram's rate limit
  }
  for (const n of fresh) sent.add(idOf(n));
}
// manual run with "resend latest": send the newest update again to everyone (e.g. it went out before anyone subscribed)
if (process.env.RESEND_LATEST === "true" && !fresh.length && news.length) {
  console.log("resending the latest entry");
  for (const [chat, s] of Object.entries(st.subs)) {
    await send(st, chat, `<b>${L("head", s.lang)}</b>\n\n` + line(news[0], s.lang), s.lang);
    await sleep(60);
  }
}
st.sent = [...sent].filter(id => news.some(n => idOf(n) === id)).sort(); // forget entries removed from the app; sorted so the file only changes when something did

const changed = JSON.stringify(st) !== before;
console.log(`processed ${updates.length} message(s), sent ${fresh.length} new entr(ies), subscribers now ${Object.keys(st.subs).length}, state ${changed ? "changed" : "unchanged"}`);
if (changed && process.env.DRY_RUN !== "1") saveState(st);
