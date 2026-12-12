/* [COOK5] Playbook — session reviews (team) and personal review filters.
   Full review texts live in rv-*.js (markdown, EN + RU, copied from the project docs).
   KPI tiles below are copied from each review's executive summary. */
const REV_MD={};
const REVIEWS=[
 {id:"2026-12-11",date:"11.12",kind:"team",title:["Evening 11.12","Вечер 11.12"],
  line:["5–2 · ranked 4–2 · rounds 23–24 · two 0:4 then five wins · OT 3–0 · trades 26%","5–2 · рейтинг 4–2 · раунды 23–24 · два 0:4, затем пять побед · ОТ 3–0 · размены 26%"],
  who:["All five in 6 ranked games (Renat out of Chalet from R3); 4 core + 1 random on Bank (unranked)","Все пятеро в 6 рейтинговых играх (Рената нет на Chalet с Р3); 4 из основы + 1 рандом на Bank (нерейтинг)"],
  kpis:[["5–2",["games · ranked 4–2","игры · рейтинг 4–2"]],["48.9%",["rounds 23–24","раунды 23–24"]],["44%",["attack 11/25","атака 11/25"],44,"a"],["55%",["defence 12/22","защита 12/22"],55,"d"]]},
 {id:"2026-12-07",date:"07.12",kind:"team",title:["Evening 07.12","Вечер 07.12"],
  line:["5–3 · ranked 3–3 · rounds 30–23 · attack 15/25 · first 1v2+ wins since 20.11","5–3 · рейтинг 3–3 · раунды 30–23 · атака 15/25 · первые победы 1 на 2+ с 20.11"],
  who:["All five in 6 ranked games; Dima, Renat, Nikita + 2 randoms on Consulate; 4 core + 1 random on Kafe (unranked)","Все пятеро в 6 рейтинговых играх; Дима, Ренат, Никита + 2 рандома на Consulate; 4 из основы + 1 рандом на Kafe (нерейтинг)"],
  kpis:[["5–3",["games · ranked 3–3","игры · рейтинг 3–3"]],["56.6%",["rounds 30–23","раунды 30–23"]],["60%",["attack 15/25","атака 15/25"],60,"a"],["54%",["defence 15/28","защита 15/28"],54,"d"]]},
 {id:"2026-12-04",date:"04.12",kind:"team",title:["Evening 04.12","Вечер 04.12"],
  line:["6–5 · ranked 5–3 · rounds 28–33 · attack 9/30 · RP up for all five","6–5 · рейтинг 5–3 · раунды 28–33 · атака 9/30 · RP вырос у всех пятерых"],
  who:["All five in 7 ranked games; Dima, Renat, Roman + 2 randoms on Outback; 4 core + 1 random on Calypso, Villa and Clubhouse (unranked)","Все пятеро в 7 рейтинговых играх; Дима, Ренат, Роман + 2 рандома на Outback; 4 из основы + 1 рандом на Calypso, Villa и Clubhouse (нерейтинг)"],
  kpis:[["6–5",["games · ranked 5–3","игры · рейтинг 5–3"]],["45.9%",["rounds 28–33","раунды 28–33"]],["30%",["attack 9/30","атака 9/30"],30,"a"],["61%",["defence 19/31","защита 19/31"],61,"d"]]},
 {id:"2026-12-02",date:"02.12",kind:"team",title:["Evening 02.12","Вечер 02.12"],
  line:["3–3 · ranked 3–2 (all five) · rounds 20–16 · trades 38%","3–3 · рейтинг 3–2 (все пятеро) · раунды 20–16 · размены 38%"],
  who:["All five in ranked (Kafe, Kanal, Clubhouse ×2, Calypso); Dima, Roman and Nikita + 2 randoms on Coastline","Все пятеро в рейтинге (Kafe, Kanal, Clubhouse ×2, Calypso); Дима, Роман и Никита + 2 рандома на Coastline"],
  kpis:[["3–3",["games · ranked 3–2","игры · рейтинг 3–2"]],["55.6%",["rounds 20–16","раунды 20–16"]],["61%",["attack 11/18","атака 11/18"],61,"a"],["50%",["defence 9/18","защита 9/18"],50,"d"]]},
 {id:"2026-11-25",date:"25.11",kind:"team",title:["Evening 25.11","Вечер 25.11"],
  line:["3–3 · ranked 2–1 · rounds 20–17 · attack 59%","3–3 · рейтинг 2–1 · раунды 20–17 · атака 59%"],
  who:["Dima, Renat, Roman (+ Nikita from Bank); all five in the unranked block","Дима, Ренат, Роман (+ Никита с Bank); все пятеро в нерейтинге"],
  kpis:[["3–3",["games · ranked 2–1","игры · рейтинг 2–1"]],["54.1%",["rounds 20–17","раунды 20–17"]],["59%",["attack 10/17","атака 10/17"],59,"a"],["50%",["defence 10/20","защита 10/20"],50,"d"]]},
 {id:"2026-11-20",date:"20.11",kind:"team",title:["Evening 20.11","Вечер 20.11"],
  line:["4–0 · unranked · rounds 18–10 · trades 36%","4–0 · нерейтинг · раунды 18–10 · размены 36%"],
  who:["all five (Theme Park, Border), then Dima, Renat, Roman, Sanya + a random","все пятеро (Theme Park, Border), потом Дима, Ренат, Роман, Саня + рандом"],
  kpis:[["4–0",["games · unranked","игры · нерейтинг"],0,"good"],["64.3%",["rounds 18–10","раунды 18–10"]],["57%",["attack 8/14","атака 8/14"],57,"a"],["71%",["defence 10/14","защита 10/14"],71,"d"]]},
 {id:"2026-11-16",date:"16.11",kind:"team",title:["Evening 16.11","Вечер 16.11"],
  line:["3–4 · ranked · rounds 22–30 · trades 25%","3–4 · рейтинг · раунды 22–30 · размены 25%"],
  who:["Dima, Renat, Roman + 2 randoms every game","Дима, Ренат, Роман + 2 рандома в каждой игре"],
  kpis:[["3–4",["games · ranked","игры · рейтинг"]],["42.3%",["rounds 22–30","раунды 22–30"]],["41%",["attack 9/22","атака 9/22"],41,"a"],["50%",["defence 10/20","защита 10/20"],50,"d"]]},
 {id:"2026-11-10",date:"10.11",kind:"team",title:["Evening 10.11","Вечер 10.11"],
  line:["3–3 · unranked · rounds 18–18 · trades 35%","3–3 · нерейтинг · раунды 18–18 · размены 35%"],
  who:["Dima, Renat, Roman, Sanya (+ randoms; no Nikita)","Дима, Ренат, Роман, Саня (+ рандомы; без Никиты)"],
  kpis:[["3–3",["games · unranked","игры · нерейтинг"]],["50.0%",["rounds 18–18","раунды 18–18"]],["35%",["attack 6/17","атака 6/17"],35,"a"],["63%",["defence 12/19","защита 12/19"],63,"d"]]},
 {id:"2026-11-06",date:"06.11",kind:"team",title:["Evening 06.11","Вечер 06.11"],
  line:["0–8 · ranked 0–7 · rounds 22–36","0–8 · рейтинг 0–7 · раунды 22–36"],
  who:["Dima, Renat, Roman, Nikita (+ randoms)","Дима, Ренат, Роман, Никита (+ рандомы)"],
  kpis:[["0–8",["games · ranked 0–7","игры · рейтинг 0–7"],0,"bad"],["37.9%",["rounds 22–36","раунды 22–36"]],["34%",["attack 10/29","атака 10/29"],34,"a"],["41%",["defence 12/29","защита 12/29"],41,"d"]]},
 {id:"2026-11-04",date:"04.11",kind:"duo",title:["Duo 04.11 · Dima + Renat","Дуо 04.11 · Дима + Ренат"],
  line:["5–5 · 10 ranked games · rounds 31–29","5–5 · 10 рейтинговых игр · раунды 31–29"],
  who:["Dima, Renat + 3 randoms","Дима, Ренат + 3 рандома"],
  kpis:[["5–5",["10 ranked games","10 рейтинговых игр"]],["51.7%",["rounds 31–29","раунды 31–29"]],["50%",["attack 15/30","атака 15/30"],50,"a"],["53%",["defence 16/30","защита 16/30"],53,"d"]]},
 {id:"2026-11-02",date:"02.11",kind:"team",title:["Evening 02.11","Вечер 02.11"],
  line:["4–3 · rounds 24–20 · attack 50%","4–3 · раунды 24–20 · атака 50%"],
  who:["all five (Coastline, Lair) + blocks with randoms","все пятеро (Coastline, Lair) + блоки с рандомами"],
  kpis:[["4–3",["games","игры"],0,"good"],["54.5%",["rounds 24–20","раунды 24–20"]],["50%",["attack 11/22","атака 11/22"],50,"a"],["59%",["defence 13/22","защита 13/22"],59,"d"]]},
 {id:"2026-10-30",date:"30.10",kind:"team",title:["Evening 30.10","Вечер 30.10"],
  line:["4–5 · rounds 22–26 · 8 rounds short-handed","4–5 · раунды 22–26 · 8 раундов в меньшинстве"],
  who:["all five, then randoms for Nikita","все пятеро, потом рандомы вместо Никиты"],
  kpis:[["4–5",["games","игры"]],["45.8%",["rounds 22–26","раунды 22–26"]],["38%",["attack 10/26","атака 10/26"],38,"a"],["55%",["defence 12/22","защита 12/22"],55,"d"]]}
];
/* how each player is named in the review texts (EN / RU, all case forms) */
/* [EN, RU] name patterns; app.js wraps them with letter boundaries (no lookbehind, for older iOS webviews) */
const WHO_RX={
 dima:["Dima|peacedim","Дима|Димы|Диме|Диму|Димой|peacedim"],
 renat:["Renat|rena1ss4nce_","Ренат|Рената|Ренату|Ренатом|Ренате|rena1ss4nce_"],
 roman:["Roman|D8_gRom","Роман|Романа|Роману|Романом|Романе|Рома|Ромы|Роме|Рому|D8_gRom"],
 nikita:["Nikita|D8_Mr\\.White","Никита|Никиты|Никите|Никиту|Никитой|D8_Mr\\.White"],
 sanya:["Sanya|D8_StereoSanya","Саня|Сани|Сане|Саню|Саней|D8_StereoSanya"]
};
/* short tab labels for review sections, matched on the heading text */
const REV_TABS=[
 [/summary|выводы/i,["Overview","Обзор"]],[/compared|сравнени/i,["Compare","Сравнение"]],
 [/match review|разбор матчей/i,["Matches","Матчи"]],[/^\d+\.\s*(maps|карты)/i,["Maps","Карты"]],
 [/operator|оператив/i,["Operators","Оперативники"]],[/mistakes|ошибки/i,["Mistakes","Ошибки"]],
 [/recommend|рекоменд/i,["Plan","План"]],[/objectives|цели/i,["Targets","Цели"]],
 [/snake/i,["Snake 9b","Snake 9b"]],[/missing|answers|не хватает|ответы/i,["Missing data","Чего нет"]],
 [/opponents|соперники/i,["Opponents","Соперники"]],[/rulebook|свода правил/i,["Rulebook","Свод правил"]]
];
Object.assign(UI,{
  g_rev:["Reviews","Разборы"], rev_team:["Team evening","Командный вечер"], rev_duo:["Duo","Дуо"],
  rev_src:["Source: project session reviews (Tracker Network data). Opponent ranks and line-ups are in each review's Opponents tab.","Источник: разборы сессий из проекта (данные Tracker Network). Ранги и составы соперников — во вкладке «Соперники» каждого разбора."],
  rev_my:["Personal review","Личный разбор"],
  rev_my_note:["Every line below is taken word for word from the team reviews where you are named. Open the full review for context.","Каждая строка ниже взята дословно из командных разборов, где ты упомянут. Полный разбор — по ссылке."],
  rev_none:["Not named in this review.","В этом разборе не упоминается."],
  rev_open:["Open full review","Открыть полный разбор"],
  rev_trend:["Evenings compared","Сравнение вечеров"],
  overview:["Overview","Обзор"], players:["Players","Игроки"], saved:["Saved","Сохранённое"],
  strats_t:["Strats","Страты"], home:["[COOK5]","[COOK5]"], updated:["updated 12 Dec 2026","обновлено 12 декабря 2026"],
  k_games:["games 19.10–11.12 (104)","игры 19.10–11.12 (104)"], k_att:["attack rounds (143/320)","раунды атаки (143/320)"],
  k_def:["defence rounds (179/320)","раунды защиты (179/320)"], k_last:["last evening, 11.12 (ranked 4–2)","последний вечер, 11.12 (рейтинг 4–2)"],
  open_all:["Open","Открыть"], top5:["Top 5 rules","5 главных правил"], go:["Go to","Перейти"]
});
NEWS.unshift(["07 Nov","07 ноя",["New design (same as the HTML playbooks) · Reviews: 30.10, 02.11, 04.11 duo, 06.11 · personal review tab in every profile","Новый дизайн (как в HTML-плейбуках) · Разборы: 30.10, 02.11, дуо 04.11, 06.11 · вкладка «Личный разбор» в каждом профиле"]]);

/* Home screen: 1 primary + 2 secondary goals. Values from the session reviews (team evenings only; the 04.11 duo
   day is not counted). Targets = rulebook R7 (set after 06.11). cur/target are numbers for the bar; dir "max" = keep below. */
const GOALS=[
 {lvl:"primary",title:["Trade or don't fight","Размен — или не воюем"],metric:["Deaths traded (proxy)","Разменянные смерти (прокси)"],
  cur:26,target:35,dir:"min",now:"26%",goal:"≥35%",trend:[["30.10","33%"],["02.11","29%"],["06.11","27%"],["10.11","35%"],["16.11","25%"],["20.11","36%"],["25.11","34%"],["02.12","38%"],["04.12","32%"],["07.12","34%"],["11.12","26%"]],
  why:["11.12: 26% (40 of 156), down from 34%. Seven times four of us died before our first kill (1v5); 1v2 or worse 1 of 23.","11.12: 26% (40 из 156), было 34%. Семь раз четверо из нас погибали до нашего первого убийства (1 на 5); 1 на 2 и хуже — 1 из 23."],
  how:["After the first pick nobody takes the next fight alone: the partner stays within one room (2 s to refrag), the IGL calls **collapse** or **hold**.","После первого фрага никто не берёт следующую дуэль один: напарник в пределах одной комнаты (2 с на размен), IGL зовёт **collapse** или **hold**."],
  src:"2026-12-11"},
 {lvl:"secondary",title:["Attack rounds","Раунды атаки"],metric:["Attack round win","Победы в раундах атаки"],
  cur:44,target:50,dir:"min",now:"44%",goal:"≥50%",trend:[["30.10","38%"],["02.11","50%"],["06.11","34%"],["10.11","35%"],["16.11","41%"],["20.11","57%"],["25.11","59%"],["02.12","61%"],["04.12","30%"],["07.12","60%"],["11.12","44%"]],
  why:["11.12: 11/25 (ranked 9/21). After losing the first duel on attack we won only 3 of 13; after our opening kill 8 of 12.","11.12: 11/25 (в рейтинге 9/21). После проигранной первой дуэли в атаке взяли лишь 3 из 13; после нашего первого убийства — 8 из 12."],
  how:["One named attack plan per map, called in the lobby (Calls sheet: Kafe *South Window*, Chalet *Mezz Clear*). Openings go to Renat and Roman (Dima plays second) with a trade partner; plant by **0:45**.","Один названный план атаки на карту, объявляем в лобби (лист коллов: Kafe *South Window*, Chalet *Mezz Clear*). Первый контакт — Ренат и Роман (Дима вторым) с напарником; плент до **0:45**."],
  src:"2026-12-11"},
 {lvl:"secondary",title:["Defence: first duel","Защита: первая дуэль"],metric:["Defence rounds where we lose the first duel","Раунды защиты с проигранной первой дуэлью"],
  cur:41,target:45,dir:"max",now:"41%",goal:"≤45%",trend:[["02.11","45%"],["06.11","55%"],["10.11","47%"],["16.11","50%"],["20.11","57%"],["25.11","50%"],["02.12","39%"],["04.12","35%"],["07.12","46%"],["11.12","41%"]],
  why:["11.12: 9 of 22, target met; defence won 12 of 22. After our opening kill on defence we won 11 of 13 (85%, target 80% met); OT defence 5/5.","11.12: 9 из 22 — цель выполнена; защита 12 из 22. После нашего первого убийства в защите взяли 11 из 13 (85%, цель 80% выполнена); защита в ОТ 5/5."],
  how:["No first-angle peeks before drone or utility info; after our first pick, **hold** and fall back to site.","Не пикать первый угол без инфы от дрона или гаджетов; после нашего первого фрага — **hold** и отход на точку."],
  src:"2026-12-11"}
];
/* Sanya did not play on 06.11: his last team evening in the reviews is 02.11 (session review 02.11, per-player table). */
const LAST_SEEN={nikita:{date:"06.11",row:["6","32–34","0.94","3–4","11%"],trend:[1.06,0.97,0.70,1.10,1.00,0.94]}};
Object.assign(UI,{
  goals:["Goals for the next evenings","Цели на ближайшие вечера"], g_primary:["Primary","Главная"], g_secondary:["Secondary","Второстепенная"],
  g_now:["now","сейчас"], g_target:["target","цель"], g_how:["How","Как"],
  g_note:["Team evenings only (the 04.11 duo day is not counted; quick-match warm-ups excluded). Targets = rulebook R7. Plus the standing rule: 2 ranked losses in a row = stop.","Только командные вечера (дуо 04.11 и разминочные quick match не считаются). Цели — свод правил R7. Плюс постоянное правило: 2 поражения в рейтинге подряд = стоп."],
  pl_t:["Players","Игроки"], pl_kd:["K/D","K/D"], pl_open:["openings","первые дуэли"], pl_first:["first to die","умер первым"],
  pl_note:["Last team evening each player played. K/D line = all team evenings 19.10 → 11.12.","Последний командный вечер, который игрок сыграл. Линия K/D — все командные вечера 19.10 → 11.12."]
});

NEWS.unshift(["10 Nov","10 ноя",["Review 10.11: 3–3, defence 63%, trades 35% (goal met) · attack still 35% · player cards and goals updated","Разбор 10.11: 3–3, защита 63%, размены 35% (цель выполнена) · атака всё ещё 35% · карточки игроков и цели обновлены"]]);
NEWS.unshift(["10 Nov","10 ноя",["Opponents tab in every review: ranks, K/D, HS% and first kills of every enemy player, match by match (10.11: Kafe lobby averaged Platinum II)","Вкладка «Соперники» в каждом разборе: ранг, K/D, HS% и первые убийства каждого игрока соперника по матчам (10.11: лобби Kafe — в среднем Platinum II)"]]);
NEWS.unshift(["18 Nov","18 ноя",["Review 16.11: 3–4 in ranked, rounds 22–30 · attack up to 41%, trades down to 25% · Roman 1v4 clutch · opponents averaged Gold V · goals and player cards updated","Разбор 16.11: 3–4 в рейтинге, раунды 22–30 · атака выросла до 41%, размены упали до 25% · клатч Романа 1 на 4 · соперники в среднем Gold V · цели и карточки игроков обновлены"]]);
NEWS.unshift(["21 Nov","21 ноя",["Review 20.11: 4–0 (unranked), rounds 18–10 · best evening of the period · attack 57%, trades 36% (both goals met) · defence openings still the leak","Разбор 20.11: 4–0 (нерейтинг), раунды 18–10 · лучший вечер за период · атака 57%, размены 36% (обе цели выполнены) · начало в защите — по-прежнему дыра"]]);
NEWS.unshift(["25 Nov","25 ноя",["Review 25.11: 3–3, ranked 2–1 (Chalet and Bank won) · attack 59% (6/9 in ranked) · late rounds 0 of 16 and both overtimes lost · Roman 36–21, Dima ace on Bank","Разбор 25.11: 3–3, рейтинг 2–1 (выиграны Chalet и Bank) · атака 59% (в рейтинге 6/9) · концовки 0 из 16, оба овертайма проиграны · Роман 36–21, эйс Димы на Bank"]]);

NEWS.unshift(["02 Dec","02 дек",["Review 02.12: 3–3, ranked 3–2 with all five · trades 38% and defence openings 39% (both goals met) · attack 61% · late rounds 0 of 16, both overtimes lost · Nikita 39–25 with an ace on Clubhouse","Разбор 02.12: 3–3, рейтинг 3–2 всей пятёркой · размены 38% и первые дуэли в защите 39% (обе цели выполнены) · атака 61% · концовки 0 из 16, оба овертайма проиграны · Никита 39–25 и эйс на Clubhouse"]]);

NEWS.unshift(["04 Dec","04 дек",["Review 04.12: 5–5, ranked 5–3, RP up for all five · defence 61%, but attack 7/27 (2 of 12 after our opening kill) · late rounds 0 of 29 · Renat 52–39 · Kafe won twice, Kanal won in overtime","Разбор 04.12: 5–5, рейтинг 5–3, RP вырос у всех пятерых · защита 61%, но атака 7/27 (2 из 12 после нашего первого убийства) · концовки 0 из 29 · Ренат 52–39 · Kafe выигран дважды, Kanal — в овертайме"]]);
NEWS.unshift(["05 Dec","05 дек",["Review 04.12 updated with the last game, Clubhouse 4:2 (unranked, without Nikita): evening 6–5, rounds 28–33 · Roman 8–2 · attack 9/30, trades 32% · Clubhouse now 5–2","Разбор 04.12 дополнен последней игрой — Clubhouse 4:2 (нерейтинг, без Никиты): вечер 6–5, раунды 28–33 · Роман 8–2 · атака 9/30, размены 32% · Clubhouse теперь 5–2"]]);
NEWS.unshift(["07 Dec","07 дек",["Review 07.12: 5–3, ranked 3–3, RP up for all five · attack 15/25 (12 of 17 after our opening kill, goal met) · defence 15/28, Kafe defence 1/5 · first 1v2+ wins since 20.11 · Roman 43–28 · Villa and Border (ban list) lost in ranked","Разбор 07.12: 5–3, рейтинг 3–3, RP вырос у всех пятерых · атака 15/25 (12 из 17 после нашего первого убийства — цель выполнена) · защита 15/28, на Kafe 1/5 · первые победы 1 на 2+ с 20.11 · Роман 43–28 · Villa и Border (бан-лист) проиграны в рейтинге"]]);
NEWS.unshift(["12 Dec","12 дек",["Review 11.12: 5–2, ranked 4–2, RP up for all five · two 0:4 to open, then five wins (OT 3–0) · Roman ace on Chalet, Renat 41–24 · trades down to 26%, attack 11/25 · defence goals met","Разбор 11.12: 5–2, рейтинг 4–2, RP вырос у всех пятерых · два 0:4 в начале, потом пять побед (ОТ 3–0) · эйс Романа на Chalet, Ренат 41–24 · размены упали до 26%, атака 11/25 · цели по защите выполнены"]]);
