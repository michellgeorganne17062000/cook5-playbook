/* ============================================================
   maps.js — the standard structure of every map playbook.
   Loaded after every map file (data*.js, villa.js, …) and before app.js.

   Every map has the same parts, in this order (as the Nighthaven playbook):
     plan     00 Overview / game plan      (KPIs, core idea, who does what, which site to defend)
     map      Map & callouts               (callout lists, slang → room, blueprints)
     site     one section per site         (kind: "2F" / "1F" / "B" …; setups, boards, site attack)
     attack   Attack                       (attack plan or named plays; skip if the sites carry it)
     pro      Pro notes                    (pro team / pro data review)
     bans     Operator bans
     practice Practice & tracking
   A section's part is its `part` field, or inferred: kind → site; id ending in plan / map / att / pro /
   bans / prac(tice). Order and numbers (00, 01, …) are computed here, so they can't drift.
   A part with no section yet is listed as "not yet" under the map on the Maps tab.

   NEW MAP checklist (own file <id>.js, loaded before maps.js): MAPS entry (id, name, icon, sub, rec) · sections
   with map:"<id>", no num (ids <x>-plan, <x>-map, site ids with kind, <x>-att, <x>-pro, <x>-bans, <x>-prac;
   short tab label in `tab:[en,ru]`) · DOCS h1/sub in app.js (optional: defaults to "<name> Playbook") ·
   NEWS line · script tag before maps.js · bump ?v= in index.html.
   Only data from the project docs: a part without a source stays "not yet".
   ============================================================ */

const MAP_PARTS=[
 ["plan",["Overview","Обзор"]],["map",["Map & callouts","Карта и коллауты"]],["site",["Sites","Точки"]],
 ["attack",["Attack","Атака"]],["pro",["Pro notes","Про-заметки"]],["bans",["Operator bans","Баны оперативников"]],
 ["practice",["Practice","Тренировка"]]];
const PART_I=Object.fromEntries(MAP_PARTS.map((p,i)=>[p[0],i]));
function partOf(s){
  if(s.part)return s.part; if(s.kind)return "site";
  const id=s.id.replace(/^[a-z]+-/,"");
  if(/^(plan|overview)$/.test(s.id)||/^(plan|overview)$/.test(id))return "plan";
  if(/^map$/.test(id))return "map"; if(/^(att|attack)$/.test(id))return "attack"; if(/^pro$/.test(id))return "pro";
  if(/^bans$/.test(id))return "bans"; if(/^(prac|practice)$/.test(id))return "practice";
  return "site";
}
function mapOrder(mapId){
  const secs=SECTIONS.map((s,i)=>[s,i]).filter(x=>x[0].map===mapId);
  secs.sort((a,b)=>PART_I[partOf(a[0])]-PART_I[partOf(b[0])]||a[1]-b[1]);
  secs.forEach((x,i)=>{x[0].num=String(i).padStart(2,"0")});
  return secs.map(x=>x[0].id);
}
const mapMissing=mapId=>{const secs=SECTIONS.filter(s=>s.map===mapId),have=new Set(secs.map(partOf));
  /* attack carried by the site sections (attack headings or attack strats) counts as attack */
  if(secs.some(s=>s.blocks.some(b=>b.side==="a")||(s.strats&&typeof STRATS!=="undefined"&&s.strats.split(",").some(id=>(STRATS.find(x=>x.id===id)||{}).side==="a"))))have.add("attack");return MAP_PARTS.filter(p=>!have.has(p[0])&&p[0]!=="site")};

/* copy a named play from the Calls doc (heading "NN Name" up to the next heading) — one source for the text */
function playBlocks(code){
  for(const id of ["cl-ours","cl-other"]){const b=SECTIONS.find(s=>s.id===id).blocks,i=b.findIndex(x=>x.h&&String(x.h[0]).startsWith(code+" "));
    if(i<0)continue;const j=b.findIndex((x,k)=>k>i&&x.h);
    return b.slice(i,j<0?b.length:j).map((x,k)=>k===0?{...x,h:x.h,tag:["Calls · untested","Коллы · не проверено"],side:"a"}:x)}
  return [];
}
/* move blocks from one section to another: from the heading whose EN text is `head` up to the next heading */
function takeBlocks(id,head){
  const s=SECTIONS.find(x=>x.id===id),i=s.blocks.findIndex(b=>b.h&&b.h[0]===head);if(i<0)return [];
  const j=s.blocks.findIndex((b,k)=>k>i&&b.h);return s.blocks.splice(i,(j<0?s.blocks.length:j)-i).slice(1);
}

const RULES_ATT={list:[
 ["First contact = Roman or Dima, partner within 2 s; after the first pick the IGL calls **collapse** or **hold**.","Первый контакт — Роман или Дима, напарник в пределах 2 с; после первого фрага IGL зовёт **collapse** или **hold**."],
 ["Plant by **0:45**; the IGL calls the plant at 1:00 if the site isn't open.","Плент до **0:45**; IGL зовёт плент на 1:00, если точка не открыта."],
 ["Overtime: attack only the one site we practiced.","Овертайм: атакуем только ту точку, которую отработали."]]};
const TRACK=(extra)=>({table:{head:[["What","Что"],["Target","Цель"]],rows:[
 [["Site of every defence round + W/L","Точка каждого раунда защиты + П/П"],["every round","каждый раунд"]],
 [["Who died first, where","Кто погиб первым и где"],["every round","каждый раунд"]],
 [["Our bans and theirs","Наши и их баны"],["every game","каждая игра"]],...extra]}});

/* ---------------- Kafe Dostoyevsky ---------------- */
const KAFE_X=[
{id:"k-map",map:"kafe",icon:"🗺️",title:["Map & callouts","Карта и коллауты"],kind:"",blocks:[
 {h:["Callouts","Коллауты"]},...takeBlocks("k-plan","Callouts"),
 {h:["Site names","Названия точек"]},
 {table:{head:[["In game","В игре"],["Our name","У нас"]],rows:[
  ["3F Bar / Cocktail Lounge","Bar / Cocktail"],["2F Mining Room / Fireplace Hall","Mining / Dining"],
  ["2F Reading Room / Fireplace Hall","Reading / Dining"],["1F Kitchen Service / Kitchen Cooking",["Kitchen (we extend into Bakery)","Kitchen (выходим в Bakery)"]]]}},
 {note:["timesaver.gg numbers the sites differently from the game (e.g. 1A Cocktail / 1B Bar on 3F): say room names, not numbers.","timesaver.gg нумерует точки не так, как игра (например, 1A Cocktail / 1B Bar на 3F): называем комнаты, не номера."]},
 {h:["Video slang → room","Сленг из видео → комната"]},
 {table:{head:[["Slang","Сленг"],["Room","Комната"]],rows:[
  ["Stacks / C3",["Storage (3F, between Bar and Bar Freezer)","Storage (3F, между Bar и Bar Freezer)"]],
  ["Skylight",["Cigar Balcony roof hatch","люк на крыше Cigar Balcony"]],
  ["Heaven",["Cocktail Balcony (window + door)","Cocktail Balcony (окно + дверь)"]],
  ["Brown stairs","Wood Stairs"],["Red hall / White hall","Red Corridor / White Corridor"],
  ["Freezer (3F)","Bar Freezer"],["Pillars","Pillar"],
  ["Ticket walls",["breakable walls Red Stairs ↔ Piano","пробиваемые стены Red Stairs ↔ Piano"]],
  ["90 wall",["Dining wall at the Mining / Reading Corridor corner","стена Dining в углу Mining / Reading Corridor"]],
  ["Train wall",["Mining ↔ Train wall","стена Mining ↔ Train"]]]}},
 {note:["Still unknown: New / Newbalk, Cart wall, the \"cat\" plant, Snowball wall, Hell door, Cave window, Garage (1F), Medic side, Bunker and Sinks plants. A current 1F map and a few video screenshots would settle these. No current Kafe blueprint in the app yet (the deck's Kafe image doesn't match the current floors). Source: kafe-defense-playbook (timesaver.gg 3F/2F maps, pro coach's video).","Пока неизвестно: New / Newbalk, Cart wall, плент «cat», Snowball wall, Hell door, окно Cave, Garage (1F), Medic side, пленты Bunker и Sinks. Решат актуальная карта 1F и несколько скриншотов из видео. Актуального чертежа Kafe в приложении пока нет (картинка Kafe из колоды не совпадает с текущими этажами). Источник: kafe-defense-playbook (карты 3F/2F с timesaver.gg, видео про-тренера)."]}
]},
{id:"k-att",map:"kafe",icon:"⚔️",title:["Attack","Атака"],kind:"",blocks:[
 {p:["**No Kafe attack plan yet.** Rulebook: Kafe is *🛠 practice attack* — run the attack plan in a custom game before picking Kafe in ranked. The first candidate is **11 South Window** from the Calls sheet; it is not tested by us.","**Плана атаки на Kafe пока нет.** Свод правил: Kafe — *🛠 отработать атаку*: прогнать план в кастомке, прежде чем брать Kafe в рейтинге. Первый кандидат — **11 South Window** из коллов; нами не проверен."]},
 ...playBlocks("11"),
 {h:["Rules that apply here (rulebook)","Правила для атаки (свод правил)"]},RULES_ATT
]},
{id:"k-bans",map:"kafe",icon:"🚫",title:["Operator bans","Баны оперативников"],kind:"",blocks:[
 {note:["No ban data yet (Tracker doesn't show bans) — everything here is provisional. Log our bans and theirs every game.","Данных о банах нет (Tracker их не показывает) — всё предварительно. Записывайте наши и чужие баны каждую игру."]},
 {table:{head:[["Situation","Ситуация"],["Ban","Бан"],["Why","Почему"]],rows:[
  [["We defend Kitchen","Защищаем Kitchen"],"Ace",["the setup relies on jammers on the Prep and Small Bakery walls","сетап держится на глушилках на стенах Prep и Small Bakery"]],
  [["We defend other sites","Защищаем другие точки"],"Ace",["rulebook default, untested on Kafe","правило по умолчанию, на Kafe не проверено"]],
  [["We attack","Мы в атаке"],"—",["no basis yet — log what kills us","оснований пока нет — записывать, что нас убивает"]]]}},
 {h:["Ops our setups lean on","На ком держатся наши сетапы"]},
 {list:[["**Aruni** — the C1 turret on Bar, Mining and Reading, and Bakery on Kitchen. Backups: Tubarão / Jäger / Wamai / Castle / Clash.","**Aruni** — турель C1 на Bar, Mining и Reading и Bakery на Kitchen. Замены: Tubarão / Jäger / Wamai / Castle / Clash."],
  ["**Azami** — Bathroom / Pixel on Bar, Mining and Reading. Backups: Mira / Echo / Mozzie / Warden.","**Azami** — Bathroom / Pixel на Bar, Mining и Reading. Замены: Mira / Echo / Mozzie / Warden."],
  ["Every spot in the site tables lists 2–3 operators: if the first is banned, take the next one.","В таблицах точек на каждую позицию 2–3 оперативника: если первый в бане, берём следующего."]]},
 {note:["Source: rulebook bans (07.11) and the site tables of kafe-defense-playbook.","Источник: баны из свода правил (07.11) и таблицы точек kafe-defense-playbook."]}
]},
{id:"k-prac",map:"kafe",icon:"🎯",title:["Practice","Тренировка"],kind:"",blocks:[
 {h:["One custom session · ~1.5 h (our suggestion)","Одна кастомка · ~1,5 ч (наше предложение)"]},
 {check:[["Callout walk-through on the current map, settle the unknown 1F names — 15 min","Проход по коллаутам на текущей карте, закрыть неизвестные названия 1F — 15 мин"],
  ["Reading / Dining (pick #1): walls, holes, the 3F hold and the fall-back at ~1:30–2:00 — 30 min","Reading / Dining (выбор №1): стены, дыры, удержание 3F и отход на ~1:30–2:00 — 30 мин"],
  ["Mining / Dining: Train wall, rotates, Kaid in the train — 15 min","Mining / Dining: стена Train, ротации, Kaid в поезде — 15 мин"],
  ["Kitchen, all 5 downstairs: Bakery extension, Freezer holes — 15 min","Kitchen, все 5 внизу: выход в Bakery, дыры Freezer — 15 мин"],
  ["Attack: 11 South Window ×5 with the call words — 15 min","Атака: 11 South Window ×5 со словами-коллами — 15 мин"]]},
 {h:["Track every Kafe match","Записывать каждый матч на Kafe"]},
 TRACK([[["Off 3F by ~1:30–2:00 (no deaths on 3F after that)","Ушли с 3F к ~1:30–2:00 (без смертей на 3F после)"],["most rounds","большинство раундов"]],
  [["Which attack play was called","Какой розыгрыш атаки звали"],["every attack round","каждый раунд атаки"]]])
]}];

/* ---------------- Calypso Casino ---------------- */
const CAL_X=[
{id:"c-map",map:"cal",icon:"🗺️",title:["Map & callouts","Карта и коллауты"],kind:"",blocks:[
 {h:["Callouts (Mint's names — check them in game)","Коллауты (названия Mint — проверить в игре)"]},...takeBlocks("c-plan","Callouts")
]},
{id:"c-att",map:"cal",icon:"⚔️",title:["Attack","Атака"],kind:"",blocks:[
 {p:["**No Calypso attack plan yet.** Two named plays from the Calls sheet fit this map; neither is tested by us. One route player works the route; the other four show pressure, stay in trade distance and don't enter before the trigger.","**Плана атаки на Calypso пока нет.** Под карту подходят два розыгрыша из коллов; ни один нами не проверен. Один игрок идёт по маршруту; остальные четверо давят, держатся на дистанции размена и не заходят до сигнала."]},
 ...playBlocks("01"),...playBlocks("02"),
 {h:["Rules that apply here (rulebook)","Правила для атаки (свод правил)"]},RULES_ATT
]},
{id:"c-bans",map:"cal",icon:"🚫",title:["Operator bans","Баны оперативников"],kind:"",blocks:[
 {note:["No ban data yet (Tracker doesn't show bans) — everything here is provisional. Log our bans and theirs every game.","Данных о банах нет (Tracker их не показывает) — всё предварительно. Записывайте наши и чужие баны каждую игру."]},
 {table:{head:[["Situation","Ситуация"],["Ban","Бан"]],rows:[[["We defend","Мы в защите"],"Ace"],[["We attack","Мы в атаке"],["— (log what kills us)","— (записывать, что нас убивает)"]]]}},
 {h:["Why Ace","Почему Ace"]},...takeBlocks("c-plan","Bans when we defend"),
 {h:["Have the backup ready","Держать замену наготове"]},
 {list:[["Kaid / Bandit (@nikita Bandit 7/8, @dima Kaid 9/13) → **Mira** on the wall","Kaid / Bandit (@nikita Bandit 7/8, @dima Kaid 9/13) → **Mira** на стену"],
  ["Castle on Betting (@sanya) → **Ela / Thorn** on Roulette","Castle на Betting (@sanya) → **Ela / Thorn** на Roulette"],
  ["Maestro (@sanya 7/8 prov.) → **Castle / Echo**","Maestro (@sanya 7/8 предв.) → **Castle / Echo**"]]}
]},
{id:"c-prac",map:"cal",icon:"🎯",title:["Practice","Тренировка"],kind:"",blocks:[
 {h:["One custom session · ~1.5 h (our suggestion)","Одна кастомка · ~1,5 ч (наше предложение)"]},
 {check:[["Callout walk-through, fix Mint's unofficial names — 15 min","Проход по коллаутам, поправить неофициальные названия Mint — 15 мин"],
  ["Basement setup: Vault walls, rotates, everyone's fall-back — 30 min","Сетап подвала: стены Vault, ротации, отход каждого — 30 мин"],
  ["Blackjack setup + the vert variant — 20 min","Сетап Blackjack + вариант с вертикалью — 20 мин"],
  ["Betting with Sanya's four Castles — 15 min","Betting с четырьмя Castle от Сани — 15 мин"],
  ["Try Maestro (Sanya) and Denari (Renat) on their spots — 10 min","Попробовать Maestro (Саня) и Denari (Ренат) на их позициях — 10 мин"]]},
 {h:["Track every Calypso match","Записывать каждый матч на Calypso"]},
 TRACK([[["Defence round win %","% побед в раундах защиты"],["keep ≥ 70%","держать ≥ 70%"]],[["Which attack play was called","Какой розыгрыш атаки звали"],["every attack round","каждый раунд атаки"]]]),
 {note:["Source: Mint's Calypso defence guide (early meta, he expects an update) · R6 Basic Calls · rulebook (07.11).","Источник: гайд Mint по защите Calypso (ранняя мета, он ждёт обновления) · R6 Basic Calls · свод правил (07.11)."]}
]}];

/* ---------------- Villa ---------------- */
const VILLA_X=[
{id:"v-map",map:"villa",icon:"🗺️",title:["Map & callouts","Карта и коллауты"],kind:"",blocks:[
 {h:["Callouts (2F)","Коллауты (2F)"]},...takeBlocks("v-plan","Callouts (2F)"),
 {h:["Blueprint & the Discord drawing","Чертёж и схема из Discord"]},
 {shots:[["villa-2f.png",["2F blueprint (deck, pre-rework)","Чертёж 2F (колода, до переделки)"]],["villa-ag.jpg",["The Discord drawing: whole setup","Схема из Discord: весь сетап"]]]}
]},
{id:"v-bans",map:"villa",icon:"🚫",title:["Operator bans","Баны оперативников"],kind:"",blocks:[
 {note:["No ban data yet. Provisional, from the rulebook: log our bans and theirs every game.","Данных о банах нет. Предварительно, по своду правил: записывайте наши и чужие баны каждую игру."]},
 {table:{head:[["Situation","Ситуация"],["Ban","Бан"]],rows:[[["We defend Aviator / Games","Защищаем Aviator / Games"],"Ace"],[["We attack","Мы в атаке"],["— (log what kills us)","— (записывать, что нас убивает)"]]]}},
 {h:["Why","Почему"]},
 {list:[["Rulebook default: ban Ace on defence.","Правило по умолчанию: в защите баним Ace."],
  ["Games' reinforced walls are the strength of this setup, and the drawing has only one anti-breach option (Mute on Games).","Укреплённые стены Games — сила этого сетапа, а на схеме только один анти-брич (Mute на Games)."],
  ["No Kaid / Bandit in the drawing. Option: @nikita's **Bandit** (7/8) instead of Mute on Games, if he plays site instead of the Statue roam (not in the drawing).","На схеме нет Kaid / Bandit. Вариант: **Bandit** @nikita (7/8) вместо Mute на Games, если он играет точку, а не роум Statue (не по схеме)."]]}
]},
{id:"v-prac",map:"villa",icon:"🎯",title:["Practice","Тренировка"],kind:"",blocks:[
 {h:["One custom session · ~1 h (our suggestion)","Одна кастомка · ~1 ч (наше предложение)"]},
 {check:[["Walk the 2F callouts on the reworked map, check the board against the game — 15 min","Пройти коллауты 2F на обновлённой карте, сверить борд с игрой — 15 мин"],
  ["Build the setup: 10 walls, rotate, holes, wire, smokes — 20 min","Собрать сетап: 10 стен, ротация, дыры, колючка, дымы — 20 мин"],
  ["Roam fall-back routes (Statue → Landing → Ninety, Trophy → Skull) on a 1:30 timer — 15 min","Маршруты отхода роумеров (Statue → Landing → Ninety, Trophy → Skull) по таймеру 1:30 — 15 мин"],
  ["Check the white panels in the drawing (deployable shields?) — 10 min","Проверить белые панели на схеме (щиты?) — 10 мин"]]},
 {h:["Track every Villa match","Записывать каждый матч на Villa"]},
 TRACK([[["Roams back by 1:30","Роумеры вернулись к 1:30"],["most rounds","большинство раундов"]]]),
 {note:["Source: setup drawing from a Discord channel (shared 07.11, operators confirmed by the team) · rulebook (07.11).","Источник: схема сетапа из Discord (07.11, оперативников подтвердила команда) · свод правил (07.11)."]}
]}];

SECTIONS.push(...KAFE_X,...CAL_X,...VILLA_X);
const TABL_X={"k-plan":["Overview","Обзор"],"k-map":["Map","Карта"],"k-read":["Reading","Reading"],"k-mine":["Mining","Mining"],"k-kit":["Kitchen","Kitchen"],"k-bar":["Bar","Bar"],
 "k-att":["Attack","Атака"],"k-bans":["Bans","Баны"],"k-prac":["Practice","Тренировка"],
 "c-map":["Map","Карта"],"c-att":["Attack","Атака"],"c-bans":["Bans","Баны"],"c-prac":["Practice","Тренировка"],
 "v-map":["Map","Карта"],"v-bans":["Bans","Баны"],"v-prac":["Practice","Тренировка"]};
NEWS.unshift(["29 Nov","29 ноя",["Maps: every playbook now has the Nighthaven structure (Overview · Map · sites · Attack · Pro notes · Bans · Practice). Kafe, Calypso and Villa got Map, Bans and Practice tabs; Kafe and Calypso an Attack tab with the Calls plays. Section numbers fixed.","Карты: у каждого плейбука теперь структура как у Nighthaven (Обзор · Карта · точки · Атака · Про-заметки · Баны · Тренировка). У Kafe, Calypso и Villa появились вкладки Карта, Баны и Тренировка; у Kafe и Calypso — Атака с розыгрышами из коллов. Номера разделов исправлены."]]);
