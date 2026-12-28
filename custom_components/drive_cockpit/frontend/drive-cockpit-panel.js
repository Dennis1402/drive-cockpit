// Drive Cockpit. Copyright (C) 2026 Dennis1402. SPDX-License-Identifier: AGPL-3.0-or-later

const BASE = new URL(".", import.meta.url).href;
const DAY = 864e5;

const TEXT = {
  de: {
    menu: "Menü öffnen",
    states: { driving: "Fährt", charging: "Lädt", updating: "Update läuft", online: "Wach", asleep: "Schläft", offline: "Offline" }, lost: "Keine Verbindung",
    seen: (t) => `gemeldet ${t}`, today: "heute", yesterday: "gestern", at: (d) => `am ${d}`,
    inside: "innen", outside: "draußen", fl: "vorn links", fr: "vorn rechts", rl: "hinten links", rr: "hinten rechts",
    range: "Reichweite", added: "geladen", tyres: "Reifen", odo: "Kilometerstand", software: "Software",
    show: "Lichtshow abspielen", car: "Dein Auto bei Nacht", battery: (p) => `Akku ${p} Prozent`,
    long: { km: "Kilometer", mi: "Meilen" }, one: { km: "Kilometer", mi: "Meile" },
    trackH: (d) => `${d} als Lichtspur`,
    trackP: (s) => `Jede Linie ist eine Strecke, die du seit ${s} gefahren bist. Je heller, desto öfter. Ortsnamen und Koordinaten sind nicht enthalten.`,
    trackA: "Alle gefahrenen Strecken als leuchtende Linien ohne Karte",
    drives: "Fahrten", wheel: "am Steuer", longest: "längste Fahrt", top: "Spitze",
    climb: (n) => `bergauf${n >= 2 ? `, gut ${n}-mal der Mount Everest` : ""}`, weather: "unterwegs erlebt", to: "bis",
    tempH: (p) => (p ? `Kälte kostet dich bis zu ${p}\u00a0% mehr Strom` : "Verbrauch nach Außentemperatur"),
    tempP: (u, a, b) => `Verbrauch in Wh pro ${u} nach Außentemperatur. Am sparsamsten fährst du ${a}${b ? `, ${b}` : ""}.`,
    tempA: (x, y, v) => `zwischen ${x} und ${y} mit ${v}`, tempB: (x, y, v) => `zwischen ${x} und ${y} sind es ${v}`,
    tempN: (g, u) => `Jede Säule steht für ${g} Grad, die Zahl darunter ist die untere Grenze in ${u}.`,
    tempF: (d) => ` Blasse Säulen beruhen auf weniger als ${d}.`,
    keys: { km: "Strecke", wh: "Verbrauch", eur: "Kosten", kwh: "Energie" },
    monthH: {
      km: (m) => `Im ${m} bist du am weitesten gefahren`, wh: (m) => `Im ${m} war der Verbrauch am niedrigsten`,
      eur: (m) => `Im ${m} war das Laden am teuersten`, kwh: (m) => `Im ${m} hast du am meisten geladen`,
    },
    monthP: {
      km: (u) => `Gefahrene ${u} pro Monat.`, wh: (u) => `Verbrauch in Wh pro ${u}, ohne Verluste beim Stehen und Laden.`,
      eur: (c) => `Ladekosten in ${c}.`, kwh: () => "Geladene Energie in kWh. Rot ist der Schnelllader, hell das langsame Laden.",
    },
    chargeH: (n, p) => (p ? `Am günstigsten lädst du hier: ${n}, ${p} pro kWh` : `${n} Ladungen bisher`),
    chargeP: (e, c, p) => `Insgesamt hast du ${e} geladen${c ? ` und dafür ${c} bezahlt` : ""}.${p ? ` Das sind ${p}.` : ""}`,
    per100: (c, u) => `${c} pro 100 ${u}`,
    unpriced: (n) => ` ${n === 1 ? "Eine Ladung hat" : `${n} Ladungen haben`} in TeslaMate noch keinen Preis.`,
    priceT: "Preis pro kWh, die im Akku ankommt", noPrice: "ohne Preis", inCharges: (e, n) => `${e} in ${n} ${n === 1 ? "Ladung" : "Ladungen"}`,
    fast: "Andere Schnelllader", other: "Andere Orte",
    curveT: (n) => (n ? `Unter 20\u00a0% lädt er rund ${n}-mal so schnell wie bei 80\u00a0%` : "Ladeleistung am Schnelllader"),
    curveP: (k, l) => `Leistung am Schnelllader nach Akkustand. Rot ist der geglättete Durchschnitt, die helle Linie der Bestwert mit ${k} kW bei ${l}\u00a0%.`,
    battH: (m, p) => (p >= 0.5 ? `Der Akku hat in ${m} ${m === 1 ? "Monat" : "Monaten"} ${fmtPct(p, "de")}\u00a0% Reichweite verloren` : `Die Reichweite ist seit ${m} ${m === 1 ? "Monat" : "Monaten"} stabil`),
    battNew: "So weit kommst du mit vollem Akku",
    battP: (a, b) => `Hochgerechnet auf voll geladen, Woche für Woche. Die Achse zeigt nur den Ausschnitt von ${a} bis ${b}, sonst wäre die Veränderung kaum zu sehen.`,
    full: "bei 100\u00a0%, Schnitt der letzten 30 Tage mit Ladedaten", usable: "nutzbar, geschätzt", idle: "Verlust pro Standtag",
    logH: "Zuletzt unterwegs und an der Säule", logD: "Fahrten", logC: "Ladungen", atTemp: (c, t) => `${c} bei ${t}`,
    openDrive: "Strecke zeigen", map: "Karte", line: "Linie", close: "Schließen", noRoute: "Zu dieser Fahrt gibt es keine Punkte.", topSpeed: "Spitze",
    routeP: "Weiß ist langsam, rot ist schnell.",
    openCharge: "Ladekurve zeigen", bySoc: "Nach Akkustand", byTime: "Nach Zeit", noCurve: "Zu dieser Ladung gibt es keine Messwerte.", fastOne: "Schnelllader", otherOne: "Anderer Ort",
    curveSoc: "Ladeleistung in kW nach Akkustand.", curveTime: "Ladeleistung in kW im Verlauf der Ladung.", curveMean: " Rot ist diese Ladung, hell dein Durchschnitt am Schnelllader.",
    peak: "höchste Leistung", mean: "im Schnitt", gained: "Reichweite dazu", outsideT: "draußen",
    photo: "Foto", photoT: "Foto von deinem Auto",
    photoP: "Am besten ist das ganze Auto im Bild, von der Seite oder schräg. Das Foto bleibt in deinem Home Assistant. Aufnahmeort und Datum werden entfernt.",
    pickPhoto: "Foto auswählen", otherPhoto: "Anderes Foto", adjust: "Lichter und Beschriftung ändern", remove: "Foto entfernen", removeAsk: "Wirklich entfernen?",
    crop: "Zieh das Bild, bis das Auto gut sitzt.", zoom: "Größe", dim: "Abdunkeln", next: "Weiter", back: "Zurück", save: "Speichern", saving: "Speichert …",
    marks: { front: "Scheinwerfer", tail: "Rücklichter", inside: "Innen", outside: "Draußen", fl: "Rad vorn links", fr: "Rad vorn rechts", rl: "Rad hinten links", rr: "Rad hinten rechts" },
    markP: (m) => ({ front: "Tipp auf jeden Scheinwerfer, den man sieht.", tail: "Tipp auf jedes Rücklicht, das man sieht.", inside: "Tipp dorthin, wo die Innentemperatur hinzeigen soll.", outside: "Tipp dorthin, wo die Außentemperatur hinzeigen soll." })[m] || "Tipp auf das Rad. Dort steht dann der Reifendruck.",
    markX: " Noch mal antippen entfernt den Punkt.", glow: "Lichtgröße",
    photoBad: "Dieses Bild lässt sich hier nicht öffnen. Nimm ein JPEG oder PNG.", photoFail: "Das Speichern hat nicht geklappt. Versuch es noch einmal.",
    foot: "Drive Cockpit liest deine TeslaMate-Datenbank und ändert nichts daran. Kein Produkt von Tesla oder TeslaMate.",
    loading: "Lade Daten …", retry: "Erneut versuchen",
    noCar: "TeslaMate kennt noch kein Auto. Melde dich dort zuerst an.", noData: "Sobald TeslaMate Fahrten und Ladungen aufzeichnet, erscheinen sie hier.",
    errors: {
      not_loaded: "Drive Cockpit ist noch nicht mit der Datenbank verbunden.", cannot_connect: "Die TeslaMate-Datenbank antwortet nicht.",
      invalid_auth: "Die Datenbank hat den Zugang abgelehnt. Melde dich in den Einstellungen der Integration neu an.",
      unauthorized: "Diese Seite ist für Administratoren.", other: "Das hat nicht geklappt.",
    },
  },
  en: {
    menu: "Open menu",
    states: { driving: "Driving", charging: "Charging", updating: "Updating", online: "Awake", asleep: "Asleep", offline: "Offline" }, lost: "No connection",
    seen: (t) => `reported ${t}`, today: "today", yesterday: "yesterday", at: (d) => `on ${d}`,
    inside: "inside", outside: "outside", fl: "front left", fr: "front right", rl: "rear left", rr: "rear right",
    range: "range", added: "added", tyres: "Tyres", odo: "Odometer", software: "Software",
    show: "Play light show", car: "Your car at night", battery: (p) => `Battery ${p} percent`,
    long: { km: "kilometres", mi: "miles" }, one: { km: "kilometre", mi: "mile" },
    trackH: (d) => `${d} as trails of light`,
    trackP: (s) => `Every line is a road you have driven since ${s}. The brighter, the more often. Place names and coordinates are not included.`,
    trackA: "Every road driven, as glowing lines without a map",
    drives: "drives", wheel: "at the wheel", longest: "longest drive", top: "top speed",
    climb: (n) => `uphill${n >= 2 ? `, over ${n} times Mount Everest` : ""}`, weather: "seen on the road", to: "to",
    tempH: (p) => (p ? `Cold weather costs you up to ${p}% more energy` : "Consumption by outside temperature"),
    tempP: (u, a, b) => `Consumption in Wh per ${u} by outside temperature. You use the least ${a}${b ? `, ${b}` : ""}.`,
    tempA: (x, y, v) => `between ${x} and ${y} with ${v}`, tempB: (x, y, v) => `between ${x} and ${y} it is ${v}`,
    tempN: (g, u) => `Each column stands for ${g} degrees. The number below is its lower end in ${u}.`,
    tempF: (d) => ` Pale columns cover less than ${d}.`,
    keys: { km: "Distance", wh: "Usage", eur: "Cost", kwh: "Energy" },
    monthH: {
      km: (m) => `You drove the furthest in ${m}`, wh: (m) => `You used the least per distance in ${m}`,
      eur: (m) => `Charging cost the most in ${m}`, kwh: (m) => `You charged the most in ${m}`,
    },
    monthP: {
      km: (u) => `Distance per month in ${u}.`, wh: (u) => `Consumption in Wh per ${u}, without losses while parked or charging.`,
      eur: (c) => `Charging cost in ${c}.`, kwh: () => "Energy charged in kWh. Red is fast charging, light is slow charging.",
    },
    chargeH: (n, p) => (p ? `Your cheapest place to charge: ${n}, ${p} per kWh` : `${n} charges so far`),
    chargeP: (e, c, p) => `You have charged ${e}${c ? ` and paid ${c} for it` : ""}.${p ? ` That is ${p}.` : ""}`,
    per100: (c, u) => `${c} per 100 ${u}`,
    unpriced: (n) => ` ${n === 1 ? "One charge has" : `${n} charges have`} no price in TeslaMate yet.`,
    priceT: "Price per kWh that reaches the battery", noPrice: "no price", inCharges: (e, n) => `${e} in ${n} ${n === 1 ? "charge" : "charges"}`,
    fast: "Other fast chargers", other: "Other places",
    curveT: (n) => (n ? `Below 20% it charges about ${n} times as fast as at 80%` : "Power at the fast charger"),
    curveP: (k, l) => `Fast-charging power by battery level. Red is the smoothed average, the light line is the best with ${k} kW at ${l}%.`,
    battH: (m, p) => (p >= 0.5 ? `The battery lost ${fmtPct(p, "en")}% of its range in ${m} ${m === 1 ? "month" : "months"}` : `Range has been stable for ${m} ${m === 1 ? "month" : "months"}`),
    battNew: "How far a full battery takes you",
    battP: (a, b) => `Projected to a full charge, week by week. The axis only shows ${a} to ${b}, or the change would be hard to see.`,
    full: "at 100%, average of the last 30 days with charging data", usable: "usable, estimated", idle: "lost per day parked",
    logH: "Lately on the road and at the charger", logD: "Drives", logC: "Charges", atTemp: (c, t) => `${c} at ${t}`,
    openDrive: "Show route", map: "Map", line: "Line", close: "Close", noRoute: "This drive has no recorded points.", topSpeed: "top speed",
    routeP: "White is slow, red is fast.",
    openCharge: "Show charging curve", bySoc: "By battery level", byTime: "By time", noCurve: "This charge has no recorded values.", fastOne: "Fast charger", otherOne: "Other place",
    curveSoc: "Charging power in kW by battery level.", curveTime: "Charging power in kW over the course of the charge.", curveMean: " Red is this charge, light is your fast-charging average.",
    peak: "peak power", mean: "on average", gained: "range added", outsideT: "outside",
    photo: "Photo", photoT: "Photo of your car",
    photoP: "It works best with the whole car in view, from the side or at an angle. The photo stays in your Home Assistant. Its location and date are removed.",
    pickPhoto: "Choose a photo", otherPhoto: "Another photo", adjust: "Change lights and labels", remove: "Remove photo", removeAsk: "Really remove it?",
    crop: "Drag the picture until the car sits well.", zoom: "Size", dim: "Darken", next: "Next", back: "Back", save: "Save", saving: "Saving …",
    marks: { front: "Headlights", tail: "Tail lights", inside: "Inside", outside: "Outside", fl: "Wheel front left", fr: "Wheel front right", rl: "Wheel rear left", rr: "Wheel rear right" },
    markP: (m) => ({ front: "Tap every headlight you can see.", tail: "Tap every tail light you can see.", inside: "Tap where the inside temperature should point.", outside: "Tap where the outside temperature should point." })[m] || "Tap the wheel. Its tyre pressure will stand there.",
    markX: " Tap a point again to remove it.", glow: "Light size",
    photoBad: "This picture cannot be opened here. Use a JPEG or PNG.", photoFail: "Saving did not work. Try again.",
    foot: "Drive Cockpit reads your TeslaMate database and never changes it. Not a product of Tesla or TeslaMate.",
    loading: "Loading …", retry: "Try again",
    noCar: "TeslaMate does not know a car yet. Sign in there first.", noData: "Drives and charges appear here as soon as TeslaMate records them.",
    errors: {
      not_loaded: "Drive Cockpit is not connected to the database yet.", cannot_connect: "The TeslaMate database does not answer.",
      invalid_auth: "The database refused the login. Sign in again in the integration's settings.",
      unauthorized: "This page is for administrators.", other: "That did not work.",
    },
  },
};

const fmtPct = (p, lang) => p.toLocaleString(lang, { maximumFractionDigits: p < 3 ? 1 : 0 });
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Lights on and off, in milliseconds: [time, front, rear]
const SHOW = [[0, 1, 1], [70, 0, 1], [100, 0, 0], [1430, 1, 0], [2630, 1, 1], [2970, 0, 1], [3270, 0, 0], [3530, 1, 0], [3830, 1, 1], [4170, 0, 1], [4470, 0, 0], [4730, 1, 0], [5030, 1, 1], [5400, 0, 1], [5750, 0, 0]];
const HELLO = [[0, 1, 0], [1100, 1, 1], [2300, 0, 1], [3000, 0, 0]];

// Shown until the owner adds a photo. Drawn for this project, no real model.
const DRAWN = {
  ratio: 1600 / 900,
  pins: { inside: [50, 5], outside: [76, 12], fl: [23, 88], rl: [71, 88] },
  base: `<svg viewBox="0 0 1600 900" aria-hidden="true"><defs>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d8178"/><stop offset=".3" stop-color="#3b4b44"/><stop offset=".62" stop-color="#24312c"/><stop offset="1" stop-color="#0f1714"/></linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#27352f"/><stop offset=".45" stop-color="#0b110f"/><stop offset="1" stop-color="#1a2521"/></linearGradient>
    <linearGradient id="r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d5e6ee" stop-opacity="0"/><stop offset=".45" stop-color="#d5e6ee" stop-opacity=".85"/><stop offset="1" stop-color="#d5e6ee" stop-opacity="0"/></linearGradient>
    <radialGradient id="s"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <radialGradient id="m"><stop offset="0" stop-color="#1d2823"/><stop offset="1" stop-color="#0d1412"/></radialGradient></defs>
    <ellipse cx="800" cy="470" rx="800" ry="420" fill="url(#m)"/><ellipse cx="800" cy="742" rx="720" ry="42" fill="url(#s)"/>
    <path d="M186 640C176 590 180 540 206 506C300 456 420 424 548 408C650 326 760 268 884 254C1040 242 1180 300 1300 396C1350 404 1392 414 1408 436C1428 490 1432 590 1418 644C1414 664 1398 672 1370 674L1344 674A148 148 0 0 0 1048 674L574 676A148 148 0 0 0 278 676L226 674C200 670 190 660 186 640Z" fill="url(#b)"/>
    <path d="M590 410C684 336 780 290 884 280C1010 272 1130 316 1226 390C1180 404 1130 410 1070 412L620 422C596 424 580 420 590 410Z" fill="url(#g)"/>
    <path d="M872 280L858 416M1090 326L1106 410" stroke="#2c3a34" stroke-width="12" fill="none"/>
    <path d="M206 506C300 456 420 424 548 408C650 326 760 268 884 254C1040 242 1180 300 1300 396C1350 404 1392 414 1408 436" stroke="url(#r)" stroke-width="5" fill="none"/>
    <path d="M250 520C520 470 960 466 1390 482" stroke="#8fa39a" stroke-opacity=".35" stroke-width="3" fill="none"/>
    <path d="M592 430C584 520 596 610 624 664M862 420C866 510 866 600 858 672M1112 412C1112 470 1084 520 1056 552" stroke="#0b110f" stroke-opacity=".8" stroke-width="3" fill="none"/>
    <path d="M790 478h54M1036 474h54" stroke="#0b110f" stroke-width="7" stroke-linecap="round"/>
    <path d="M212 512C240 494 280 482 322 476C312 496 276 510 214 522Z" fill="#1a2521"/><path d="M1322 420C1356 420 1392 428 1406 444L1410 466C1380 452 1348 442 1322 438Z" fill="#3a1511"/>
    ${[426, 1196].map((x) => `<circle cx="${x}" cy="664" r="116" fill="#070b0a"/><circle cx="${x}" cy="664" r="84" fill="#19231f" stroke="#55675f" stroke-width="4"/>${[0, 72, 144, 216, 288].map((a) => `<path d="M${x - 9} 646L${x - 17} 586H${x + 17}L${x + 9} 646Z" fill="#41524b" transform="rotate(${a} ${x} 664)"/>`).join("")}<circle cx="${x}" cy="664" r="18" fill="#55675f"/>`).join("")}</svg>`,
  front: `<svg viewBox="0 0 1600 900" aria-hidden="true"><defs><radialGradient id="f"><stop offset="0" stop-color="#eaf5fa" stop-opacity=".85"/><stop offset=".25" stop-color="#d5e6ee" stop-opacity=".3"/><stop offset="1" stop-color="#d5e6ee" stop-opacity="0"/></radialGradient><filter id="z" x="-.3" y="-.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation="16"/></filter><linearGradient id="k" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#d5e6ee" stop-opacity=".5"/><stop offset="1" stop-color="#d5e6ee" stop-opacity="0"/></linearGradient></defs>
    <g filter="url(#z)"><path d="M224 504L30 470V700L214 532Z" fill="url(#k)"/></g><ellipse cx="236" cy="502" rx="230" ry="150" fill="url(#f)"/><path d="M212 512C240 494 280 482 322 476C312 496 276 510 214 522Z" fill="#fff"/></svg>`,
  tail: `<svg viewBox="0 0 1600 900" aria-hidden="true"><defs><radialGradient id="t"><stop offset="0" stop-color="#ff4b38" stop-opacity=".9"/><stop offset=".3" stop-color="#ff4b38" stop-opacity=".32"/><stop offset="1" stop-color="#ff4b38" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="1392" cy="446" rx="250" ry="180" fill="url(#t)"/><path d="M1322 420C1356 420 1392 428 1406 444L1410 466C1380 452 1348 442 1322 438Z" fill="#ff8a74"/></svg>`,
};

const CSS = `
:host{display:block;min-height:100vh;background:#0d1412;color-scheme:dark;--night:#0d1412;--moss:#15201c;--line:#2a3933;--ink:#eef3ef;--dim:#a9b7b0;--red:#ff4b38;--beam:#d5e6ee;--leaf:#a9ae62}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
.page{container-type:inline-size;overflow-x:clip;min-height:100vh;color:var(--ink);font:400 16px/1.5 "Drive Cockpit Saira",system-ui,sans-serif;-webkit-text-size-adjust:100%}
h1,h2,h3,p{margin:0}h2{font-size:clamp(28px,4.6cqw,46px);line-height:1.08;font-weight:600;text-wrap:balance;max-width:20ch;overflow-wrap:anywhere}
h3{font-size:20px;line-height:1.25;font-weight:600}h1,h2,h3,.pct,.rng b,.fig b,.pin b,.log b,.cols em{font-style:italic}
.sub{color:var(--dim);max-width:62ch;margin-top:10px}.band{padding:clamp(44px,7cqw,92px) max(5cqw,18px)}.in{max-width:1180px;margin:auto}.moss{background:var(--moss)}
button{font:500 16px/1 "Drive Cockpit Saira",system-ui,sans-serif;color:var(--ink);background:none;border:1px solid var(--line);min-height:44px;padding:0 16px;border-radius:6px;cursor:pointer}
button:hover{border-color:var(--dim)}button:focus-visible{outline:3px solid var(--beam);outline-offset:2px}b{font-weight:600}
.seg{display:flex;flex-wrap:wrap;gap:6px}.seg button[aria-pressed=true],.chips button[aria-pressed=true]{background:var(--ink);color:var(--night);border-color:var(--ink)}
.keys{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));max-width:560px;margin-top:22px}.keys button{padding:0 2px;font-size:15px}
.note{color:var(--dim);font-size:14px;margin-top:12px}
.hero{position:relative;overflow:hidden;padding-bottom:clamp(36px,5cqw,64px)}
.head{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:calc(18px + env(safe-area-inset-top,0px)) max(5cqw,18px) 0}
.who{display:flex;gap:12px;align-items:flex-start}.menu{padding:0;width:44px;flex:none;border-color:transparent;margin-left:-10px}.menu svg{width:24px;height:24px;margin:auto;display:block}
.head h1{font-size:40px;line-height:1;font-weight:600}.head p{color:var(--dim);margin-top:4px}
.state{text-align:right}.state strong{display:block;font-weight:600;font-size:18px;line-height:1.2}.state span{color:var(--dim)}
.pick{position:relative;z-index:3;padding:14px max(5cqw,18px) 0}
.car{position:relative;width:122cqw;margin:-34px 0 0 -9cqw;aspect-ratio:var(--ratio)}.car.drawn{width:112cqw;margin:10px 0 0 -6cqw}
.car img,.car svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.car.fade .pic{-webkit-mask:linear-gradient(90deg,#0000,#000 12% 88%,#0000),linear-gradient(#0000,#000 14% 78%,#0000);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,#0000,#000 12% 88%,#0000),linear-gradient(#0000,#000 14% 78%,#0000);mask-composite:intersect}
.pic{position:absolute;inset:0}.lamp{position:absolute;inset:0;opacity:0;transition:opacity 70ms linear}
.charging .tail{animation:pulse 2.6s ease-in-out infinite}@keyframes pulse{0%,100%{opacity:.25}50%{opacity:1}}
.lamp.lit{mix-blend-mode:screen}.car.own{width:100cqw;margin:0}
.pin{position:absolute;font-size:13px;line-height:1.25;color:var(--dim);white-space:nowrap;padding-left:8px}.pin b{display:block;color:var(--ink);font-size:17px}
.pin::before{content:"";position:absolute;left:0;width:1px;height:calc(100% + var(--l,4cqw));background:rgba(238,243,239,.55)}.up::before{bottom:0}.dn::before{top:0}
.pin.tip{--l:4cqw}.pin.tip.up{transform:translateY(var(--l))}.pin.tip.dn{transform:translateY(calc(-100% - var(--l)))}
.pin.flip{padding:0 8px 0 0;text-align:right}.pin.flip::before{left:auto;right:0}.pin.tip.flip.up{transform:translate(-100%,var(--l))}.pin.tip.flip.dn{transform:translate(-100%,calc(-100% - var(--l)))}
.read{position:relative;z-index:3;margin-top:-10cqw;padding:0 max(5cqw,18px)}.drawn+.read{margin-top:10px}
.big{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}
.pct{font-size:clamp(84px,24cqw,148px);line-height:.82;font-weight:500;font-stretch:80%;letter-spacing:-.02em}.pct small{font-size:.42em;font-weight:400;margin-left:.06em}
.rng{text-align:right;color:var(--dim);line-height:1.3}.rng b{display:block;font-size:28px;line-height:1.1;color:var(--ink)}
.bare .big,.bare .bat,.bare .tick,.bare .note{display:none}
.bat{position:relative;height:18px;border-radius:4px;background:#23302b;margin:20px 0 6px;overflow:hidden}
.bat i{position:absolute;inset:0 auto 0 0;width:0;background:var(--ink);border-radius:4px 0 0 4px;transition:width .8s}.bat.low i{background:var(--red)}.charging .bat i{background:var(--leaf)}
.charging .bat i::after{content:"";position:absolute;inset:0;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:run 1.8s linear infinite}@keyframes run{from{transform:translateX(-100%)}to{transform:translateX(280%)}}
.tick{position:relative;height:20px;color:var(--dim);font-size:13px}.tick span{position:absolute;transform:translateX(-50%)}.tick span:first-child{transform:none}.tick span:last-child{transform:translateX(-100%);white-space:nowrap}
.ctl{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}.main{background:var(--red);border-color:var(--red);color:#1a0502;font-weight:600}.main:disabled{opacity:.6;cursor:default}
.map .in{display:grid;gap:26px}.map canvas{width:100%;height:auto;display:block}
.fig{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 18px;margin-top:28px}.fig p{color:var(--dim);line-height:1.35}
.fig b{display:block;font-size:clamp(30px,8cqw,44px);line-height:1.05;font-weight:500;font-stretch:85%;color:var(--ink)}.fig.row{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
.cols{display:flex;align-items:flex-end;gap:clamp(4px,1cqw,14px);height:clamp(230px,34cqw,340px);margin-top:34px}
.cols div{flex:1;max-width:130px;display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center;font-size:14px;line-height:1.2}.cols .weak i{opacity:.4}
.cols i{display:block;border-radius:4px 4px 0 0;margin-top:6px;transition:height .45s}.cols i+i{margin-top:2px;border-radius:0}.cols span{color:var(--dim);margin-top:8px;font-size:13px}.cols em{font-weight:600;font-stretch:80%}
.cols.many{gap:3px;font-size:12px}.cols.many div{font-size:12px}.cols.many span{font-size:11px}
.two{display:grid;gap:44px;margin-top:36px}
.op{margin-top:18px}.op div{padding:12px 0;border-top:1px solid var(--line)}.op p{display:flex;justify-content:space-between;gap:12px}.op p b:first-child{overflow-wrap:anywhere}.op p b+b{white-space:nowrap}
.op i{display:block;height:10px;border-radius:3px;margin-top:7px;background:var(--red)}.op .best i{background:var(--leaf)}.op small{color:var(--dim);font-size:14px}
.plot{display:block;width:100%;margin-top:18px;font-size:13px;touch-action:pan-y}.plot text{fill:var(--dim)}.plot .hot{fill:var(--ink);font-weight:600;font-size:15px}
.log{list-style:none;margin:16px 0 0;padding:0}.log li{border-top:1px solid var(--line)}
.row{display:grid;grid-template-columns:86px minmax(0,1fr) auto;gap:2px 12px;padding:12px 0;align-items:baseline;width:100%;text-align:left;font:inherit;border:0;border-radius:0;min-height:0}
button.row:hover b{color:var(--beam);text-decoration:underline}.log time{color:var(--dim);font-size:14px}.log b{font-size:18px}.log small{color:var(--dim);font-size:14px;grid-column:2/4}
.log u{display:block;height:6px;border-radius:3px;background:var(--beam);text-decoration:none;margin-top:6px}
footer{padding:28px max(5cqw,18px) calc(48px + env(safe-area-inset-bottom,0px));color:var(--dim);font-size:14px;border-top:1px solid var(--line)}
.msg{padding:0 max(5cqw,18px) 40px;max-width:60ch}.msg button{margin-top:16px}
dialog{width:min(900px,100vw);max-width:none;max-height:none;height:min(760px,100dvh);margin:auto;padding:0;border:0;border-radius:10px;background:var(--moss);color:var(--ink);font:400 16px/1.5 "Drive Cockpit Saira",system-ui,sans-serif}dialog::backdrop{background:rgba(5,9,8,.75)}
.dlg{display:flex;flex-direction:column;height:100%;padding:calc(16px + env(safe-area-inset-top,0px)) 18px calc(18px + env(safe-area-inset-bottom,0px));gap:12px}.dlg header{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.dlg .way{flex:1;min-height:0;position:relative;border-radius:8px;overflow:hidden;background:var(--night)}#dlg.fit{height:fit-content;max-height:100dvh}.fit .dlg{height:auto;max-height:100dvh;overflow-y:auto}.fit .way{flex:none;background:none;overflow:visible}.fit .plot{margin:0}.fit .fig{margin:4px 0 0;gap:14px 18px;grid-template-columns:repeat(auto-fit,minmax(118px,1fr))}.dlg header button{flex:none}.fit .fig b{font-size:28px}.way canvas,.way ha-map{position:absolute;inset:0;width:100%;height:100%;display:block}
@container (min-width:900px){
.hero{min-height:min(820px,60cqw);padding:0}.head,.pick{max-width:1300px;margin:auto}.head{padding-top:34px}.head h1{font-size:56px}
.car,.car.drawn{position:absolute;right:-6cqw;top:-3cqw;width:min(72cqw,1240px);margin:0}.car.drawn{right:-3cqw;top:7cqw;width:min(66cqw,1100px)}.car.own{right:0;top:56px;width:min(62cqw,1080px)}
.read,.drawn+.read{margin:clamp(120px,15cqw,230px) auto 0;max-width:1300px;padding-bottom:56px}.read>div{width:min(36cqw,440px)}.drawn+.read>div{width:min(29cqw,400px)}
.pin{font-size:14px}.pin.tip{--l:28px}.pin b{font-size:20px}.map .in{grid-template-columns:minmax(0,5fr) minmax(0,6fr);align-items:center}.map canvas{max-height:760px;object-fit:contain}
.two{grid-template-columns:repeat(2,minmax(0,1fr));gap:64px}}
.stage{position:relative;overflow:hidden;border-radius:8px;background:var(--night);width:min(100%,calc((100dvh - 330px) * 1.2197));min-width:min(100%,260px);aspect-ratio:1610/1320;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none;flex:none}
.stage canvas{position:absolute;inset:0;width:100%;height:100%}.stage.crop{cursor:grab}.stage.mark{cursor:crosshair}.stage:focus-visible{outline:3px solid var(--beam);outline-offset:2px}
.dot{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1px #000a,inset 0 0 0 1px #000a;pointer-events:none}.dot.off{opacity:.45}.dot span{position:absolute;left:50%;top:26px;transform:translateX(-50%);font-size:13px;font-style:normal;line-height:18px;white-space:nowrap;text-shadow:0 0 4px #000,0 0 4px #000}
.edit{gap:14px;overflow-y:auto;height:auto;max-height:100%}#ed{height:fit-content;max-height:100dvh}.edit .ctl{margin:0}.edit .note{margin:0}.edit label{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;min-height:36px;font-size:15px}
.edit input[type=range]{width:100%;height:28px;margin:0;accent-color:var(--beam)}.chips{display:flex;flex-wrap:wrap;gap:6px}.chips button{padding:0 12px;font-size:15px}.edit .ctl .end{margin-left:auto}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;

const HTML = (t) => `<style>${CSS}</style><div class="page">
<header class="hero" id="hero">
  <div class="head"><div class="who"><button class="menu" id="menu" aria-label="${t.menu}" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><div><h1 id="name">&nbsp;</h1><p id="model"></p></div></div>
    <div class="state" aria-live="polite"><strong id="st"></strong><span id="st2"></span></div></div>
  <div class="pick seg" id="cars" hidden></div>
  <div class="car" id="car" role="img" aria-label="${t.car}"></div>
  <div class="read" id="read" hidden><div>
    <div class="big"><div class="pct"><span id="pc"></span><small>%</small></div><p class="rng"><b id="rg"></b><span id="rg2"></span></p></div>
    <div class="bat" id="bat" role="img"><i id="fill"></i></div>
    <div class="tick" aria-hidden="true">${[0, 20, 40, 60, 80, 100].map((v) => `<span style="left:${v}%">${v}${v === 100 ? " %" : ""}</span>`).join("")}</div>
    <div class="ctl"><button class="main" id="show">${t.show}</button><button id="photo" hidden>${t.photo}</button></div><p class="note" id="nt"></p></div></div>
</header>
<div class="msg" id="msg" hidden><p id="msgt"></p><button id="retry">${t.retry}</button></div>
<main id="main" hidden>
<section class="band moss map" id="sMap"><div class="in"><div><h2 id="trackH"></h2><p class="sub" id="trackP"></p><div class="fig" id="facts"></div></div><canvas id="cv" role="img" aria-label="${t.trackA}" hidden></canvas></div></section>
<section class="band" id="sTemp"><div class="in"><h2 id="tempH"></h2><p class="sub" id="tempP"></p><div class="cols" id="tc"></div><p class="note" id="tempN"></p></div></section>
<section class="band moss" id="sMonth"><div class="in"><h2 id="mh"></h2><p class="sub" id="ms"></p><div class="seg keys" id="keys"></div><div class="cols" id="mc"></div></div></section>
<section class="band" id="sCharge"><div class="in"><h2 id="chargeH"></h2><p class="sub" id="chargeP"></p><div class="two">
  <div><h3>${t.priceT}</h3><div class="op" id="op"></div></div><div id="curve"><h3 id="curveT"></h3><svg class="plot" id="cu" height="300" role="img"></svg><p class="note" id="curveP"></p></div></div></div></section>
<section class="band moss" id="sBatt"><div class="in"><h2 id="battH"></h2><p class="sub" id="battP"></p><svg class="plot" id="ra" height="260" role="img"></svg><div class="fig row" id="battF"></div></div></section>
<section class="band" id="sLog"><div class="in"><h2>${t.logH}</h2><div class="two"><div id="lD"><h3>${t.logD}</h3><ul class="log" id="dl"></ul></div><div id="lC"><h3>${t.logC}</h3><ul class="log" id="cl"></ul></div></div></div></section>
</main>
<footer><div class="in">${t.foot}</div></footer></div>
<dialog id="dlg" aria-labelledby="dt"><div class="dlg"><header><div><h3 id="dt"></h3><p class="note" id="ds" style="margin:2px 0 0"></p></div><button id="dc">${t.close}</button></header><div class="seg" id="view" hidden></div><div class="way" id="way"></div><p class="note" id="dn" style="margin:0"></p><div class="fig row" id="df" hidden></div></div></dialog>
<dialog id="ed" aria-labelledby="et"><div class="dlg edit"><header><h3 id="et">${t.photoT}</h3><button id="ec">${t.close}</button></header><div id="eb" style="display:contents"></div><p class="note" id="ex" role="alert" hidden></p></div>
<input type="file" id="ef" accept="image/*" hidden></dialog>`;

const TEMP_COLORS = [[-10, 140, 198, 232], [0, 163, 205, 223], [10, 185, 195, 154], [17, 169, 174, 98], [25, 211, 149, 90], [35, 255, 75, 56]];
const tempColor = (v) => {
  if (v <= -10) return "rgb(140,198,232)";
  for (let i = 1; i < TEMP_COLORS.length; i++) {
    const [a, b] = [TEMP_COLORS[i - 1], TEMP_COLORS[i]];
    if (v <= b[0]) { const f = (v - a[0]) / (b[0] - a[0]); return `rgb(${[1, 2, 3].map((k) => Math.round(a[k] + (b[k] - a[k]) * f)).join(",")})`; }
  }
  return "rgb(255,75,56)";
};
// The frame that a photo is cropped to, and how a light looks: colour stops from the middle outwards.
const FRAME = 1610 / 1320;
const GLOW = {
  front: "#fff 0 6%,rgba(234,245,250,.9) 12%,rgba(213,230,238,.35) 34%,rgba(213,230,238,.1) 62%,transparent",
  tail: "#ffd9cf 0 5%,rgba(255,96,72,.95) 12%,rgba(255,75,56,.4) 34%,rgba(255,60,40,.1) 62%,transparent",
};
const glow = (kind, points, size, ratio) => points.map(([x, y]) => `radial-gradient(ellipse ${size}% ${size * ratio}% at ${x}% ${y}%,${GLOW[kind]})`).join(",");
const darken = (dim) => (dim ? `brightness(${1 - dim}) saturate(${1 - dim * 0.4})` : "");
const speedColor = (f, a = 1) => `rgba(255,${Math.round(255 - 180 * f)},${Math.round(255 - 199 * f)},${a})`;
const smooth = (rows, key, reach = 3) => rows.map((r) => {
  const near = rows.filter((x) => Math.abs(x.level - r.level) <= reach);
  return near.reduce((a, x) => a + x[key], 0) / near.length;
});
const niceStep = (span, n) => { const raw = span / n, p = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= raw); };

class DriveCockpitPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._timers = [];
    this._key = "km";
    this._calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
    this._resize = new ResizeObserver(() => this._plots());
    this._onVisible = () => { if (!document.hidden) this._tick(); };
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._ready) { this._ready = true; this._build(); this._open(); }
  }

  get hass() { return this._hass; }

  set narrow(value) { this._narrow = value; if (this._ready) this._$("menu").hidden = !value; }

  set panel(value) { this._panel = value; }

  connectedCallback() {
    document.addEventListener("visibilitychange", this._onVisible);
    this._clock = setInterval(() => { if (!document.hidden) this._tick(); }, 30000);
    if (this._ready) this._tick();
  }

  disconnectedCallback() {
    document.removeEventListener("visibilitychange", this._onVisible);
    clearInterval(this._clock);
    this._stop();
  }

  _$(id) { return this.shadowRoot.getElementById(id); }

  _ask(type, data = {}) { return this._hass.callWS({ type: `drive_cockpit/${type}`, ...data }); }

  _build() {
    if (!document.getElementById("drive-cockpit-font")) {
      const style = document.createElement("style");
      style.id = "drive-cockpit-font";
      style.textContent = [["normal", "saira"], ["italic", "saira-italic"]].map(([s, f]) => `@font-face{font-family:"Drive Cockpit Saira";font-style:${s};font-weight:100 900;font-stretch:50% 125%;font-display:swap;src:url(${BASE}${f}.woff2) format("woff2")}`).join("");
      document.head.append(style);
    }
    const lang = this._hass.locale?.language || this._hass.language || "en";
    this._lang = lang;
    this._t = lang.startsWith("de") ? TEXT.de : TEXT.en;
    this.shadowRoot.innerHTML = HTML(this._t);
    this.lang = lang.startsWith("de") ? "de" : "en";
    const $ = (id) => this._$(id);
    $("menu").hidden = !this._narrow;
    $("menu").onclick = () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }));
    $("show").onclick = () => this._play(SHOW, this._calm ? 2.5 : 1);
    $("retry").onclick = () => this._open();
    $("dc").onclick = () => $("dlg").close();
    $("dlg").onclick = (e) => { if (e.target === $("dlg")) $("dlg").close(); };
    // The browser reports closing a little later. By then the window may show the next drive or charge.
    $("dlg").addEventListener("close", () => { if ($("dlg").open) return; this._shown = this._redraw = null; $("way").replaceChildren(); });
    $("keys").onclick = (e) => { const b = e.target.closest("button"); if (b) this._month(b.dataset.k); };
    $("cars").onclick = (e) => { const b = e.target.closest("button"); if (b) this._select(+b.dataset.id); };
    $("dl").onclick = (e) => { const b = e.target.closest("button"); if (b) this._route(this._stats.drives[+b.dataset.i]); };
    $("cl").onclick = (e) => { const b = e.target.closest("button"); if (b) this._charge(this._stats.charges[+b.dataset.i]); };
    $("view").onclick = (e) => { const b = e.target.closest("button"); if (b) this._onView(b.dataset.v); };
    $("photo").hidden = !this._hass.user?.is_admin;
    $("photo").onclick = () => this._edit();
    $("ec").onclick = () => $("ed").close();
    $("ef").onchange = (e) => { const file = e.target.files[0]; e.target.value = ""; if (file) this._pick(file); };
    $("ed").addEventListener("close", () => { if ($("ed").open) return; this._e = null; $("eb").replaceChildren(); });
    for (const id of ["cu", "ra"]) {
      const svg = $(id);
      this._resize.observe(svg);
      svg.onpointermove = svg.onpointerdown = (e) => this._probe(svg, e);
      svg.onpointerleave = () => svg.querySelector(".probe")?.remove();
    }
  }

  // ---- numbers in the user's language and units

  _n(x, d = 0) { return (x ?? 0).toLocaleString(this._lang, { minimumFractionDigits: d, maximumFractionDigits: d, signDisplay: "negative" }).replace(/^-/, "−"); }
  get _k() { return this._units.length === "mi" ? 0.621371 : 1; }
  _len(x, d = 0) { return `${this._n(x * this._k, d)}\u00a0${this._units.length}`; }
  _speed(x) { return `${this._n(x * this._k)} ${this._units.length === "mi" ? "mph" : "km/h"}`; }
  _deg(c) { return this._units.temperature === "F" ? c * 1.8 + 32 : c; }
  _temp(c, d = 0) { return `${this._n(this._deg(c), d)}\u00a0°${this._units.temperature}`; }
  _tyre(b) { return this._units.pressure === "psi" ? `${this._n(b * 14.5038)} psi` : `${this._n(b, 1)} bar`; }
  _money(x) { return x.toLocaleString(this._lang, { style: "currency", currency: this._hass.config.currency || "EUR" }); }
  _dur(m) { return m < 60 ? `${m} min` : `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} h`; }
  _date(v, o) { return new Intl.DateTimeFormat(this._lang, { timeZone: this._hass.config.time_zone, ...o }).format(typeof v === "string" ? new Date(v) : v); }
  _day(v) { return this._date(v, { day: "2-digit", month: "2-digit" }); }
  _time(v) {
    const choice = this._hass.locale?.time_format, hour12 = choice === "12" ? true : choice === "24" ? false : undefined;
    return this._date(v, { hour: this._lang.startsWith("de") ? "2-digit" : "numeric", minute: "2-digit", hour12 }).replace(/\s/g, "\u00a0");
  }
  _monthName(key, month = "long") { const [y, m] = key.split("-"); return new Intl.DateTimeFormat(this._lang, { month, timeZone: "UTC" }).format(new Date(Date.UTC(+y, +m - 1, 15))); }
  _ago(v) {
    const key = (d) => this._date(d, { dateStyle: "short" }), t = this._t, d = key(v);
    if (d === key(new Date())) return `${t.today} ${this._time(v)}`;
    if (d === key(new Date(Date.now() - DAY))) return `${t.yesterday} ${this._time(v)}`;
    return t.at(this._day(v));
  }

  // ---- loading

  _message(text, retry = true) { this._$("msg").hidden = !text; this._$("msgt").textContent = text || ""; this._$("retry").hidden = !retry; }

  _failed(err) { const e = this._t.errors; return e[err?.code] || e.other; }

  async _open() {
    this._message(this._t.loading, false);
    try {
      const { cars, units } = await this._ask("cars");
      this._cars = cars;
      this._units = units;
    } catch (err) { this._message(this._failed(err)); return; }
    if (!this._cars.length) { this._message(this._t.noCar); return; }
    let last;
    try { last = +localStorage.getItem("drive-cockpit-car"); } catch { /* not allowed here */ }
    this._$("cars").hidden = this._cars.length < 2;
    this._select(this._cars.some((c) => c.id === last) ? last : this._cars[0].id, true);
  }

  async _select(id, first = false) {
    if (!first && id === this._car?.id) return;
    this._car = this._cars.find((c) => c.id === id);
    try { localStorage.setItem("drive-cockpit-car", id); } catch { /* not allowed here */ }
    const $ = (x) => this._$(x), car = this._car;
    $("cars").innerHTML = this._cars.map((c) => `<button data-id="${c.id}" aria-pressed="${c === car}">${esc(c.name || `Model ${c.model ?? ""}`)}</button>`).join("");
    $("name").textContent = car.name || (car.model ? `Model ${car.model}` : "Drive Cockpit");
    $("model").textContent = [car.name && car.model ? `Model ${car.model}` : "", car.marketing_name || ""].join(" ").trim();
    $("read").hidden = $("main").hidden = $("cv").hidden = true;
    $("st").textContent = $("st2").textContent = "";
    this._live = this._stats = null;
    this._statsAt = 0;
    this._stop();
    this._scene();
    this._message(this._t.loading, false);
    await this._tick();
    if (this._car !== car || !this._live) return;
    if (!this._calm && this._live.state !== "driving" && this._live.state !== "charging") this._timers.push(setTimeout(() => this._play(HELLO), 600));
    try { const { lines } = await this._ask("tracks", { car_id: car.id }); if (this._car === car) this._tracks(lines); } catch { /* the page works without */ }
  }

  async _tick() {
    const car = this._car;
    if (!car || !this._hass.connected || this._busy === car) return;
    this._busy = car;
    try {
      const live = await this._ask("live", { car_id: car.id });
      if (this._car !== car) return;
      this._live = live;
      this._hero();
      if (Date.now() - this._statsAt > 300000) {
        const stats = await this._ask("stats", { car_id: car.id });
        if (this._car !== car) return;
        this._stats = stats;
        this._statsAt = Date.now();
        this._sections();
      }
      const empty = !this._stats.facts.drives && !this._stats.facts.charges;
      this._message(empty ? this._t.noData : "", false);
    } catch (err) {
      if (this._car !== car) return;
      this._message(this._failed(err));
      if (this._live) {
        // Nobody knows what the car does now, so keep the last values but nothing that moves.
        this._live.state = "lost";
        this._hero();
        this._statsAt = 0;
      }
    } finally { if (this._busy === car) this._busy = null; }
  }

  // ---- the car

  _scene() {
    const box = this._$("car"), scene = this._car.scene;
    this._pins = scene ? scene.pins || {} : DRAWN.pins;
    box.className = `car ${scene ? `${scene.fade === false ? "" : "fade"} ${scene.uploaded ? "own" : ""}` : "drawn"}`;
    box.style.setProperty("--ratio", scene ? FRAME : DRAWN.ratio);
    const layer = (n) => (scene ? (scene[n] ? `<img src="${esc(scene[n])}" alt="">` : "") : DRAWN[n]);
    box.innerHTML = `<div class="pic">${layer(scene ? "car" : "base")}<div class="lamp front">${layer("front")}</div><div class="lamp tail">${layer("tail")}</div></div><div id="pins"></div>`;
    const photo = scene && box.querySelector("img");
    this._lamps = [box.querySelector(".front"), box.querySelector(".tail")];
    const light = (ratio) => ["front", "tail"].forEach((kind, i) => {
      const points = scene?.lights?.[kind] || [];
      if (!points.length) return;
      this._lamps[i].classList.add("lit");
      this._lamps[i].style.background = glow(kind, points, scene.size, ratio);
    });
    if (photo) {
      photo.style.filter = darken(scene.dim);
      photo.onload = () => { const ratio = photo.naturalWidth / photo.naturalHeight; box.style.setProperty("--ratio", ratio); light(ratio); };
    }
    light(FRAME);
    this._hasLamps = !scene || !!(scene.front || scene.tail || scene.lights?.front.length || scene.lights?.tail.length);
    this._$("show").hidden = !this._hasLamps;
  }

  _lamp(front, tail) { this._lamps[0].style.opacity = front; this._lamps[1].style.opacity = tail; }
  _stop() { this._timers.forEach(clearTimeout); this._timers = []; this._playing = false; }
  _rest() { const on = this._live?.state === "driving"; this._lamp(on ? 1 : 0, on ? 0.75 : 0); }
  _play(list, k = 1) {
    this._stop();
    this._playing = true;
    this._$("hero").classList.remove("charging");
    for (const [t, f, b] of list) this._timers.push(setTimeout(() => this._lamp(f, b), t * k));
    this._timers.push(setTimeout(() => { this._playing = false; this._hero(); }, list.at(-1)[0] * k + 500));
  }

  _hero() {
    const $ = (x) => this._$(x), t = this._t, v = this._live;
    $("st").textContent = v.state === "lost" ? t.lost : t.states[v.state] || v.state;
    $("st2").textContent = v.state === "driving" && v.speed != null ? this._speed(v.speed)
      : v.state === "charging" && v.power != null ? `${this._n(v.power)} kW` : v.date ? t.seen(this._ago(v.date)) : "";
    $("hero").classList.toggle("charging", v.state === "charging" && !this._playing);
    if (!this._playing) this._rest();
    $("read").hidden = false;
    $("read").classList.toggle("bare", v.battery == null);
    if (v.battery == null) return;
    $("pc").textContent = v.battery;
    $("fill").style.width = `${v.battery}%`;
    $("bat").classList.toggle("low", v.battery < 15);
    $("bat").setAttribute("aria-label", t.battery(v.battery));
    const added = v.state === "charging" && v.added != null;
    $("rg").textContent = v.range == null ? "" : this._len(v.range);
    $("rg2").textContent = v.range == null ? "" : added ? `+${this._n(v.added, 1)} kWh ${t.added}` : t.range;

    const values = {};
    if (v.inside != null) values.inside = this._temp(v.inside, 1);
    if (v.outside != null) values.outside = this._temp(v.outside, 1);
    for (const w of ["fl", "fr", "rl", "rr"]) if (v.tyres?.[w]) values[w] = this._tyre(v.tyres[w]);
    const pinned = Object.keys(values).filter((k) => this._pins[k]);
    const tips = this._car.scene?.tips, below = (y) => y > 50 || (tips && y < 18);
    $("pins").innerHTML = pinned.map((k) => `<span class="pin ${below(this._pins[k][1]) ? "up" : "dn"} ${tips ? "tip" : ""} ${tips && this._pins[k][0] > 72 ? "flip" : ""}" style="left:${this._pins[k][0]}%;top:${this._pins[k][1]}%"><b>${values[k]}</b>${t[k]}</span>`).join("");
    const rest = Object.keys(values).filter((k) => !pinned.includes(k));
    const air = rest.filter((k) => k === "inside" || k === "outside").map((k) => `${t[k]} ${values[k]}`).join(", ");
    const tyres = rest.filter((k) => k.length === 2).map((k) => `${t[k]} ${values[k]}`).join(", ");
    $("nt").textContent = [air && air[0].toUpperCase() + air.slice(1), tyres && `${t.tyres}: ${tyres}`, v.odometer && `${t.odo} ${this._len(v.odometer)}`, v.version && `${t.software} ${v.version}`].filter(Boolean).map((s) => `${s}.`).join(" ");
  }

  // ---- the owner's photo

  _edit() {
    const scene = this._car.scene, own = scene?.uploaded;
    this._e = { car: this._car.id, pins: {}, lights: { front: [], tail: [] }, size: 10, dim: 0, zoom: 1, x: 0.5, y: 0.5 };
    this._say("");
    this._pane(`<p class="sub" style="margin:0">${this._t.photoP}</p><div class="ctl"><button class="main" id="eChoose">${own ? this._t.otherPhoto : this._t.pickPhoto}</button>${own ? `<button id="eAdjust">${this._t.adjust}</button><button id="eDrop">${this._t.remove}</button>` : ""}</div>`);
    const $ = (x) => this._$(x);
    $("eChoose").onclick = () => $("ef").click();
    if (own) {
      $("eAdjust").onclick = () => this._adjust(scene);
      $("eDrop").onclick = (e) => {
        if (e.target.dataset.sure) this._send("DELETE", null, e.target);
        else { e.target.dataset.sure = "1"; e.target.textContent = this._t.removeAsk; }
      };
    }
    $("ed").showModal();
  }

  _say(text) { this._$("ex").hidden = !text; this._$("ex").textContent = text; }
  _pane(html) { this._$("eb").innerHTML = html; }

  async _load(url) {
    const img = new Image();
    img.src = url;
    await img.decode();
    if (!img.naturalWidth) throw new Error("empty");
    return img;
  }

  async _pick(file) {
    const url = URL.createObjectURL(file), e = this._e;
    try {
      const img = await this._load(url), small = document.createElement("canvas"), g = small.getContext("2d");
      if (this._e !== e) return;
      small.width = small.height = 24;
      g.drawImage(img, 0, 0, 24, 24);
      const d = g.getImageData(0, 0, 24, 24).data;
      let sum = 0;
      for (let i = 0; i < d.length; i += 4) sum += (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255;
      // The page is dark, so a photo taken by day starts out darkened to match.
      Object.assign(e, { img, zoom: 1, x: 0.5, y: 0.5, dim: Math.round(Math.min(0.6, Math.max(0, sum / 576 - 0.22) * 1.5) * 20) / 20, pins: {}, lights: { front: [], tail: [] }, blob: null, shot: null });
      this._say("");
      this._crop();
    } catch { this._say(this._t.photoBad); } finally { URL.revokeObjectURL(url); }
  }

  async _adjust(scene) {
    const e = this._e;
    try {
      const img = await this._load(scene.car);
      if (this._e !== e) return;
      Object.assign(e, { shot: img, blob: null, pins: structuredClone(scene.pins || {}), lights: structuredClone(scene.lights || e.lights), size: scene.size ?? 10, dim: scene.dim ?? 0 });
      this._marks();
    } catch { this._say(this._t.photoFail); }
  }

  // Draws the chosen part. Drawing it anew also leaves out everything the camera noted in the file.
  _draw(canvas) {
    const { img, zoom, x, y } = this._e, W = canvas.width, H = canvas.height;
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight) * zoom, w = img.naturalWidth * s, h = img.naturalHeight * s;
    canvas.getContext("2d").drawImage(img, (W - w) * x, (H - h) * y, w, h);
    return [W - w, H - h];
  }

  _range(id, label, min, max, value) { return `<label for="${id}">${label}<input type="range" id="${id}" min="${min}" max="${max}" step="1" value="${value}"></label>`; }

  _crop() {
    const e = this._e, t = this._t, $ = (x) => this._$(x);
    this._pane(`<div class="stage crop" id="stage" tabindex="0" role="application" aria-label="${t.crop}"><canvas width="966" height="792" id="eCv"></canvas></div><p class="note">${t.crop}</p>
      ${this._range("eZoom", t.zoom, 100, 400, e.zoom * 100)}${this._range("eDim", t.dim, 0, 85, e.dim * 100)}
      <div class="ctl"><button id="eOther">${t.otherPhoto}</button><button class="main end" id="eNext">${t.next}</button></div>`);
    const cv = $("eCv"), stage = $("stage");
    let room = [0, 0];
    const show = () => { cv.style.filter = darken(e.dim); room = this._draw(cv); };
    const move = (dx, dy) => {
      const k = cv.width / stage.clientWidth;
      if (room[0]) e.x = Math.min(1, Math.max(0, e.x + dx * k / room[0]));
      if (room[1]) e.y = Math.min(1, Math.max(0, e.y + dy * k / room[1]));
      show();
    };
    let at = null;
    stage.onpointerdown = (v) => { stage.setPointerCapture(v.pointerId); at = [v.clientX, v.clientY]; };
    stage.onpointermove = (v) => { if (!at) return; move(v.clientX - at[0], v.clientY - at[1]); at = [v.clientX, v.clientY]; };
    stage.onpointerup = stage.onpointercancel = () => { at = null; };
    stage.onkeydown = (v) => { const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[v.key]; if (d) { v.preventDefault(); move(...d); } };
    $("eZoom").oninput = (v) => { e.zoom = v.target.value / 100; show(); };
    $("eDim").oninput = (v) => { e.dim = v.target.value / 100; show(); };
    $("eOther").onclick = () => $("ef").click();
    $("eNext").onclick = async () => {
      const out = document.createElement("canvas");
      out.width = 1610; out.height = 1320;
      this._draw(out);
      const blob = await new Promise((done) => out.toBlob(done, "image/jpeg", 0.86));
      if (this._e !== e) return;
      if (!blob) { this._say(t.photoBad); return; }
      Object.assign(e, { shot: out, blob });
      this._marks();
    };
    show();
  }

  _marks() {
    const e = this._e, t = this._t, $ = (x) => this._$(x), kinds = Object.keys(t.marks);
    let kind = "front", last = null;
    this._pane(`<div class="stage mark" id="stage" tabindex="0" role="application"><canvas width="966" height="792" id="eCv"></canvas><div class="lamp lit" id="eFront" style="opacity:1"></div><div class="lamp lit" id="eTail" style="opacity:1"></div><div id="eDots"></div></div>
      <p class="note" id="eHint" aria-live="polite"></p><div class="chips" id="eKinds">${kinds.map((k) => `<button data-k="${k}">${t.marks[k]}</button>`).join("")}</div>
      ${this._range("eSize", t.glow, 3, 30, e.size)}${e.blob ? "" : this._range("eDim", t.dim, 0, 85, e.dim * 100)}
      <div class="ctl">${e.blob ? `<button id="eBack">${t.back}</button>` : ""}<button class="main end" id="eSave">${t.save}</button></div>`);
    const stage = $("stage"), cv = $("eCv");
    cv.getContext("2d").drawImage(e.shot, 0, 0, cv.width, cv.height);
    const show = () => {
      cv.style.filter = darken(e.dim);
      $("eFront").style.background = glow("front", e.lights.front, e.size, FRAME);
      $("eTail").style.background = glow("tail", e.lights.tail, e.size, FRAME);
      const all = [...["front", "tail"].flatMap((k) => e.lights[k].map((p) => [k, p])), ...Object.entries(e.pins)];
      $("eDots").innerHTML = all.map(([k, [x, y]]) => `<i class="dot ${k === kind ? "" : "off"}" style="left:${x}%;top:${y}%">${k in e.lights ? "" : `<span>${t.marks[k]}</span>`}</i>`).join("");
      $("eHint").textContent = t.markP(kind) + ((e.lights[kind]?.length || e.pins[kind]) ? t.markX : "");
      for (const b of $("eKinds").children) b.setAttribute("aria-pressed", b.dataset.k === kind);
    };
    const put = (x, y) => {
      const near = ([a, b]) => Math.hypot((a - x) * FRAME, b - y) < 4, round = (v) => Math.round(Math.min(100, Math.max(0, v)) * 10) / 10, p = [round(x), round(y)];
      const list = e.lights[kind];
      if (list) {
        const hit = list.findIndex(near);
        if (hit >= 0) list.splice(hit, 1);
        else { if (list.length === 4) list.shift(); list.push(p); }
      } else if (e.pins[kind] && near(e.pins[kind])) delete e.pins[kind];
      else e.pins[kind] = p;
      last = e.lights[kind] ? e.lights[kind].at(-1) : e.pins[kind];
      show();
    };
    stage.onclick = (v) => { const b = stage.getBoundingClientRect(); put((v.clientX - b.left) / b.width * 100, (v.clientY - b.top) / b.height * 100); };
    // By keyboard: Enter sets a point in the middle, the arrows move it.
    stage.onkeydown = (v) => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[v.key];
      if (v.key === "Enter") { v.preventDefault(); put(50, 50); }
      if (d && last) { v.preventDefault(); d.forEach((n, i) => { last[i] = Math.min(100, Math.max(0, last[i] + n)); }); show(); }
    };
    $("eKinds").onclick = (v) => { const b = v.target.closest("button"); if (b) { kind = b.dataset.k; last = e.lights[kind] ? e.lights[kind].at(-1) : e.pins[kind]; show(); } };
    $("eSize").oninput = (v) => { e.size = +v.target.value; show(); };
    if ($("eDim")) $("eDim").oninput = (v) => { e.dim = v.target.value / 100; show(); };
    if ($("eBack")) $("eBack").onclick = () => this._crop();
    $("eSave").onclick = (v) => {
      const form = new FormData();
      if (e.blob) form.append("photo", e.blob, "car.jpg");
      form.append("scene", JSON.stringify({ pins: e.pins, lights: e.lights, size: e.size, dim: e.dim, tips: true, fade: true }));
      this._send("POST", form, v.target);
    };
    show();
  }

  async _send(method, body, button) {
    const e = this._e, label = button.textContent;
    button.disabled = true;
    if (method === "POST") button.textContent = this._t.saving;
    this._say("");
    try {
      const answer = await this._hass.fetchWithAuth(`/api/drive_cockpit/photo/${e.car}`, { method, body });
      if (!answer.ok) throw new Error(String(answer.status));
      const { cars } = await this._ask("cars");
      this._cars = cars;
      this._car = cars.find((c) => c.id === this._car.id) || this._car;
      this._stop();
      this._scene();
      if (this._live) this._hero();
      this._$("ed").close();
      this._$("hero").scrollIntoView({ block: "start" });
      if (method === "POST" && !this._calm && this._hasLamps) this._timers.push(setTimeout(() => this._play(HELLO), 700));
    } catch {
      button.disabled = false;
      button.textContent = label;
      this._say(this._t.photoFail);
    }
  }

  // ---- sections

  _sections() {
    const $ = (x) => this._$(x), t = this._t, s = this._stats, f = s.facts, len = this._units.length;
    $("main").hidden = false;
    $("sMap").hidden = !f.drives;
    if (f.drives) {
      const since = new Date(`${f.since}T12:00:00Z`);
      $("trackH").textContent = t.trackH(`${this._n(f.distance * this._k)} ${t.long[len]}`);
      $("trackP").textContent = t.trackP(this._date(since, { month: "long", year: "numeric" }));
      const facts = [[this._n(f.drives), t.drives], [`${this._n(f.hours)} h`, t.wheel], [this._len(f.longest), t.longest], [this._speed(f.top_speed), t.top]];
      if (f.ascent) facts.push([len === "mi" ? `${this._n(f.ascent * 3.28084)} ft` : f.ascent < 1e4 ? `${this._n(f.ascent)} m` : `${this._n(f.ascent / 1000)} km`, t.climb(Math.floor(f.ascent / 8849))]);
      if (f.coldest != null) facts.push([`${this._n(this._deg(f.coldest))} ${t.to} ${this._temp(f.hottest)}`, t.weather]);
      $("facts").innerHTML = facts.map(([b, l]) => `<p><b>${b}</b>${l}</p>`).join("");
    }
    this._temps(s.temps);
    this._month(this._key);
    this._charging();
    this._battery();
    const max = Math.max(...s.drives.map((d) => d.distance), 1);
    $("lD").hidden = !s.drives.length;
    $("lC").hidden = !s.charges.length;
    $("sLog").hidden = !s.drives.length && !s.charges.length;
    const both = (a, b) => (a && b ? t.atTemp(a, b) : a || b || "&nbsp;");
    const cons = (w) => `${this._n(w / this._k)} Wh/${len}`;
    $("dl").innerHTML = s.drives.map((d, i) => `<li><button class="row" data-i="${i}" title="${t.openDrive}"><time>${this._day(d.date)} ${this._time(d.date)}</time><b>${this._len(d.distance, 1)}</b><span>${this._dur(d.minutes)}</span><small>${both(d.consumption && cons(d.consumption), d.temp != null && this._temp(d.temp))}<u style="width:${Math.max(2, d.distance / max * 100)}%"></u></small></button></li>`).join("");
    $("cl").innerHTML = s.charges.map((c, i) => `<li><button class="row" data-i="${i}" title="${t.openCharge}"><time>${this._day(c.date)} ${this._time(c.date)}</time><b>${this._n(c.energy, 1)} kWh</b><span>${c.cost == null ? "" : this._money(c.cost)}</span><small>${esc(this._placeName(c.name, true))}, ${c.from ?? "?"} → ${c.to ?? "?"} %, ${this._dur(c.minutes)}<u style="margin-left:${c.from}%;width:${Math.max(1, c.to - c.from)}%;background:var(--${c.dc ? "red" : "leaf"})"></u></small></button></li>`).join("");
  }

  _placeName(name, one = false) {
    const t = this._t;
    if (name === "@fast") return one ? t.fastOne : t.fast;
    return name === "@other" ? (one ? t.otherOne : t.other) : name;
  }

  _temps(rows) {
    const $ = (x) => this._$(x), t = this._t, len = this._units.length;
    rows = rows.filter((r) => r.consumption > 0);
    $("sTemp").hidden = rows.length < 2;
    if (rows.length < 2) return;
    const solid = rows.filter((r) => r.distance >= 100), pool = solid.length > 1 ? solid : rows;
    const best = pool.reduce((a, r) => (r.consumption < a.consumption ? r : a));
    const cold = pool.filter((r) => r.temp < 10 && r.temp < best.temp).reduce((a, r) => (!a || r.consumption > a.consumption ? r : a), null);
    const more = cold ? Math.round((cold.consumption / best.consumption - 1) * 100) : 0;
    const wh = (r) => this._n(r.consumption / this._k), edge = (v) => this._n(this._deg(v)), top = (v) => this._temp(v);
    $("tempH").textContent = t.tempH(more >= 10 ? more : 0);
    $("tempP").textContent = t.tempP(t.one[len], t.tempA(edge(best.temp), top(best.temp + 5), wh(best)), more >= 10 ? t.tempB(edge(cold.temp), top(cold.temp + 5), wh(cold)) : "");
    const max = Math.max(...rows.map((r) => r.consumption));
    $("tc").classList.toggle("many", rows.length > 9);
    $("tc").innerHTML = rows.map((r) => `<div class="${r.distance < 100 ? "weak" : ""}" title="${this._len(r.distance)}"><em>${wh(r)}</em><i style="height:${r.consumption / max * 82}%;background:${tempColor(r.temp)}"></i><span>${edge(r.temp)}</span></div>`).join("");
    $("tempN").textContent = t.tempN(this._units.temperature === "F" ? 9 : 5, `°${this._units.temperature}`) + (rows.some((r) => r.distance < 100) ? t.tempF(this._len(100)) : "");
  }

  _month(key) {
    const $ = (x) => this._$(x), t = this._t, rows = this._stats.months, len = this._units.length;
    const parts = {
      km: (m) => [[(m.distance || 0) * this._k, "beam"]], wh: (m) => [[Math.max(0, m.consumption || 0) / this._k, "leaf"]],
      eur: (m) => [[m.cost || 0, "red"]], kwh: (m) => [[m.dc || 0, "red"], [m.ac || 0, "beam"]],
    };
    const sum = (m, k) => parts[k](m).reduce((a, x) => a + x[0], 0);
    const keys = Object.keys(parts).filter((k) => rows.some((m) => sum(m, k) > 0));
    $("sMonth").hidden = !keys.length;
    if (!keys.length) return;
    if (!keys.includes(key)) key = keys[0];
    this._key = key;
    let pool = rows.filter((m) => sum(m, key) > 0);
    if (key === "wh" && pool.some((m) => m.distance >= 100)) pool = pool.filter((m) => m.distance >= 100);
    const best = pool.reduce((a, m) => ((key === "wh" ? sum(m, key) < sum(a, key) : sum(m, key) > sum(a, key)) ? m : a));
    $("mh").textContent = t.monthH[key](this._monthName(best.month));
    $("ms").textContent = t.monthP[key](key === "km" ? t.long[len] : key === "eur" ? this._hass.config.currency : t.one[len]);
    const max = Math.max(...rows.map((m) => sum(m, key)));
    $("mc").classList.toggle("many", rows.length > 9);
    $("mc").innerHTML = rows.map((m) => `<div><em>${sum(m, key) ? this._n(sum(m, key)) : ""}</em>${parts[key](m).filter((p) => p[0] > 0).map(([v, c]) => `<i style="height:${v / max * 82}%;background:var(--${c})"></i>`).join("")}<span>${this._monthName(m.month, "short").replace(".", "")}</span></div>`).join("");
    $("keys").innerHTML = keys.map((k) => `<button data-k="${k}" aria-pressed="${k === key}">${t.keys[k]}</button>`).join("");
  }

  _charging() {
    const $ = (x) => this._$(x), t = this._t, { facts: f, places, curve } = this._stats, kwh = (e) => `${this._n(e)} kWh`;
    $("sCharge").hidden = !f.charges;
    if (!f.charges) return;
    const priced = places.filter((p) => p.priced > 0).map((p) => ({ ...p, price: p.cost / p.priced }));
    const named = priced.filter((p) => !p.name.startsWith("@") && p.price > 0);
    const best = named.length && priced.length > 1 ? named.reduce((a, p) => (p.price < a.price ? p : a)) : null;
    $("chargeH").textContent = best ? t.chargeH(best.name, this._money(best.price)) : t.chargeH(this._n(f.charges));
    const per = f.cost && !f.unpriced && f.distance ? t.per100(this._money(f.cost / (f.distance * this._k) * 100), this._units.length) : "";
    $("chargeP").textContent = t.chargeP(kwh(f.energy), f.cost ? this._money(f.cost) : "", per) + (f.unpriced ? t.unpriced(f.unpriced) : "");
    const max = Math.max(...priced.map((p) => p.price), 0.01);
    $("op").innerHTML = places.slice(0, 7).map((p) => {
      const price = p.priced > 0 ? p.cost / p.priced : null;
      return `<div class="${best && p.name === best.name ? "best" : ""}"><p><b>${esc(this._placeName(p.name))}</b><b>${price == null ? t.noPrice : this._money(price)}</b></p>${price == null ? "" : `<i style="width:${Math.max(1, price / max * 100)}%"></i>`}<small>${t.inCharges(kwh(p.energy), this._n(p.charges))}</small></div>`;
    }).join("");
    $("curve").hidden = curve.length < 8;
    if (curve.length < 8) return;
    const mean = smooth(curve, "mean"), low = curve.map((c, i) => [c.level, mean[i]]).filter((c) => c[0] >= 5 && c[0] <= 20).map((c) => c[1]);
    const at80 = curve.findIndex((c) => c.level >= 79 && c.level <= 81), ratio = low.length > 4 && at80 >= 0 ? low.reduce((a, b) => a + b, 0) / low.length / mean[at80] : 0;
    const top = curve.reduce((a, c) => (c.best > a.best ? c : a));
    $("curveT").textContent = t.curveT(ratio >= 1.5 ? this._n(Math.round(ratio)) : "");
    $("curveP").textContent = t.curveP(this._n(top.best), top.level);
  }

  _battery() {
    const $ = (x) => this._$(x), t = this._t, { weeks, battery: b } = this._stats;
    $("sBatt").hidden = weeks.length < 3 || !b.now;
    if ($("sBatt").hidden) return;
    const months = Math.round(b.days / 30.4);
    $("battH").textContent = b.days >= 60 && b.start ? t.battH(months, (1 - b.now / b.start) * 100) : t.battNew;
    const figs = [[this._len(b.now), t.full]];
    if (b.efficiency) figs.push([`${this._n(b.now * b.efficiency, 1)} kWh`, t.usable]);
    if (b.loss >= 0.1) figs.push([this._len(b.loss, 1), t.idle]);
    $("battF").innerHTML = figs.map(([v, l]) => `<p><b>${v}</b>${l}</p>`).join("");
    this._plots();
  }

  _plots() {
    this._redraw?.();
    if (!this._stats || !this._units) return;
    const { curve, weeks } = this._stats, $ = (x) => this._$(x);
    if (curve.length >= 8) {
      const mean = smooth(curve, "mean"), top = Math.max(...curve.map((c) => c.best)), step = niceStep(top, 4), ticks = [];
      for (let v = 0; v <= top; v += step) ticks.push([v, this._n(v)]);
      this._plot($("cu"), [0, 100], [0, Math.max(top * 1.04, ticks.at(-1)[0])], [0, 20, 50, 80].map((v) => [v, `${v} %`]), ticks,
        [[curve.map((c) => [c.level, c.best]), "beam", 2], [curve.map((c, i) => [c.level, mean[i]]), "red", 3]],
        (i) => `${curve[i].level} %: ${this._n(mean[i])} kW, max. ${this._n(curve[i].best)}`);
      $("cu").setAttribute("aria-label", $("curveP").textContent);
    }
    if (weeks.length >= 3) {
      const y = weeks.map((w) => w.range * this._k), lo = Math.min(...y), hi = Math.max(...y), step = niceStep(Math.max(hi - lo, 8), 2);
      const from = Math.floor((lo - step * 0.2) / step) * step, to = Math.ceil((hi + step * 0.2) / step) * step, ticks = [], months = [];
      for (let v = from; v <= to + 0.01; v += step) ticks.push([v, this._n(v)]);
      weeks.forEach((w, i) => { const m = w.week.slice(0, 7); if (months.at(-1)?.[2] !== m) months.push([i, this._monthName(m, "short").replace(".", ""), m]); });
      const every = Math.ceil(months.length / 5), u = this._units.length;
      this._plot($("ra"), [0, weeks.length - 1], [from, to], months.filter((_, i) => i % every === 0), ticks, [[y.map((v, i) => [i, v]), "leaf", 3]],
        (i) => `${this._day(`${weeks[i].week}T12:00:00Z`)}: ${this._n(y[i])} ${u}`, [0, y.length - 1].map((i) => [i, y[i], `${this._n(y[i])} ${u}`]));
      $("battP").textContent = this._t.battP(this._n(from), `${this._n(to)} ${u}`);
      $("ra").setAttribute("aria-label", `${$("battH").textContent}. ${$("battP").textContent}`);
    }
  }

  _plot(svg, X, Y, xt, yt, lines, say, ends = []) {
    const w = svg.clientWidth, h = +svg.getAttribute("height"), l = 44, r = 12, t = 26, b = 26;
    if (!w) return;
    const x = (v) => l + (v - X[0]) / (X[1] - X[0]) * (w - l - r), y = (v) => t + (Y[1] - v) / (Y[1] - Y[0]) * (h - t - b);
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.innerHTML = yt.map(([v, s]) => `<line x1="${l}" x2="${w - r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end">${s}</text>`).join("")
      + xt.map(([v, s]) => `<text x="${Math.min(x(v), w - 24)}" y="${h - 6}" text-anchor="middle">${s}</text>`).join("")
      + lines.map(([p, c, s]) => `<path d="M${p.map(([a, q]) => `${x(a).toFixed(1)} ${y(q).toFixed(1)}`).join("L")}" fill="none" stroke="var(--${c})" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round"/>`).join("")
      + ends.map(([i, v, s], j) => `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="var(--leaf)"/><text class="hot" x="${x(i) + (j ? 4 : 0)}" y="${y(v) + (j && ends[1][1] < ends[0][1] ? 24 : -12)}" text-anchor="${j ? "end" : "start"}">${s}</text>`).join("");
    svg._probe = { x, y, lines, say, w, t, bottom: h - b };
  }

  _probe(svg, e) {
    const p = svg._probe;
    if (!p) return;
    const at = e.clientX - svg.getBoundingClientRect().left, main = p.lines.at(-1)[0];
    let i = 0;
    main.forEach((q, k) => { if (Math.abs(p.x(q[0]) - at) < Math.abs(p.x(main[i][0]) - at)) i = k; });
    const cx = p.x(main[i][0]);
    svg.querySelector(".probe")?.remove();
    svg.insertAdjacentHTML("beforeend", `<g class="probe"><line x1="${cx}" x2="${cx}" y1="${p.t - 4}" y2="${p.bottom}" stroke="var(--dim)"/>${p.lines.map(([d, c]) => `<circle cx="${cx}" cy="${p.y(d[i][1])}" r="5" fill="var(--${c})" stroke="var(--night)" stroke-width="2"/>`).join("")}<text class="hot" x="${Math.min(Math.max(cx, 110), p.w - 90)}" y="14" text-anchor="middle" paint-order="stroke" stroke="var(--night)" stroke-width="4">${p.say(i)}</text></g>`);
  }

  // ---- roads

  _tracks(lines) {
    const cv = this._$("cv");
    cv.hidden = lines.length < 20;
    if (cv.hidden) return;
    const edge = (k) => { const v = lines.flatMap((q) => [q[k], q[k + 2]]).sort((a, b) => a - b); return [v[Math.floor(v.length * 0.002)], v[Math.ceil(v.length * 0.998) - 1]]; };
    const [x0, x1] = edge(0), [y0, y1] = edge(1), pad = Math.max(x1 - x0, y1 - y0) * 0.03 + 1;
    const w = x1 - x0 + 2 * pad, h = y1 - y0 + 2 * pad, ratio = Math.min(1.7, Math.max(0.64, w / h));
    cv.width = ratio >= 1 ? 1300 : Math.round(1300 * ratio);
    cv.height = Math.round(cv.width / ratio);
    const g = cv.getContext("2d"), s = Math.min(cv.width / w, cv.height / h), z = Math.min(2.4, Math.max(1.2, s)) / s;
    g.translate(cv.width / 2 - (x0 + x1) / 2 * s, cv.height / 2 - (y0 + y1) / 2 * s);
    g.scale(s, s);
    g.lineCap = "round";
    const often = Math.log2(lines.at(-1)[4] + 1);
    for (const [size, alpha, color] of [[5, 0.05, "255,75,56"], [1.1, 0.55, "255,150,120"], [0.7, 1, "255,255,255"]]) {
      for (const q of lines) {
        const k = Math.min(1, Math.log2(q[4] + 1) / Math.min(6, often)), core = size < 1, o = core ? Math.max(0, k - 0.35) * 1.3 : alpha * (0.35 + k);
        if (o <= 0) continue;
        g.strokeStyle = `rgba(${color},${Math.min(1, o)})`;
        g.lineWidth = size * z * (core ? 1 + k : 1);
        g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke();
      }
    }
  }

  // Opens the window for one drive or charge and returns what was asked for, or null if it was closed meanwhile.
  async _window(type, id, title, line, fit) {
    const $ = (x) => this._$(x), shown = {};
    this._shown = shown;
    $("dt").textContent = title;
    $("ds").textContent = line;
    $("dn").textContent = $("way").textContent = "";
    $("view").hidden = $("df").hidden = true;
    $("dlg").classList.toggle("fit", fit);
    $("dlg").showModal();
    try {
      const { points } = await this._ask(type, { car_id: this._car.id, [`${type === "route" ? "drive" : type}_id`]: id });
      if (this._shown !== shown) return null;
      if (points.length > 1) return points;
      $("dn").textContent = type === "route" ? this._t.noRoute : this._t.noCurve;
    } catch (err) { if (this._shown === shown) $("dn").textContent = this._failed(err); }
    return null;
  }

  _views(names, show) {
    const box = this._$("view");
    box.innerHTML = names.map(([v, name]) => `<button data-v="${v}">${name}</button>`).join("");
    box.hidden = false;
    this._onView = (view) => { const now = show(view); for (const b of box.children) b.setAttribute("aria-pressed", b.dataset.v === now); };
    this._onView(names[0][0]);
  }

  async _route(drive) {
    const t = this._t;
    const points = await this._window("route", drive.id, `${this._len(drive.distance, 1)}, ${this._dur(drive.minutes)}`,
      `${this._day(drive.date)} ${this._time(drive.date)}, ${t.topSpeed} ${this._speed(drive.top_speed)}`, false);
    if (!points) return;
    const shown = this._shown;
    this._$("dn").textContent = t.routeP;
    this._line(points);
    if (!await this._hasMap() || this._shown !== shown) return;
    this._views([["map", t.map], ["line", t.line]], (view) => {
      if (view === "map") { try { this._onMap(points); return view; } catch { /* the line works without the map */ } }
      this._line(points);
      return "line";
    });
  }

  async _charge(charge) {
    const $ = (x) => this._$(x), t = this._t, kw = (v) => `${this._n(v)}\u00a0kW`;
    const points = await this._window("charge", charge.id, `${this._n(charge.energy, 1)}\u00a0kWh, ${this._dur(charge.minutes)}`,
      [`${this._day(charge.date)} ${this._time(charge.date)}`, this._placeName(charge.name, true), `${charge.from ?? "?"} → ${charge.to ?? "?"}\u00a0%`, charge.cost == null ? "" : this._money(charge.cost)].filter(Boolean).join(", "), true);
    if (!points) return;
    const kind = this._units.range === "ideal" ? "ideal" : "rated", last = points.at(-1), gained = last[kind] - points[0][kind];
    const facts = [[kw(Math.max(...points.map((p) => p.power))), t.peak]];
    if (charge.minutes) facts.push([kw(charge.energy / charge.minutes * 60), t.mean]);
    if (gained > 0) facts.push([this._len(gained), t.gained]);
    if (points[0].temp != null) facts.push([this._temp(points[0].temp), t.outsideT]);
    $("df").innerHTML = facts.map(([v, l]) => `<p><b>${v}</b>${l}</p>`).join("");
    $("df").hidden = false;

    // One value per battery level. A pause says nothing about the level, so it only shows over time.
    const levels = new Map();
    for (const p of points) if (p.power > 0) levels.set(p.level, [...(levels.get(p.level) || []), p.power]);
    const bySoc = [...levels].sort((a, b) => a[0] - b[0]).map(([level, v]) => [level, v.reduce((a, b) => a + b, 0) / v.length]);
    const { curve } = this._stats, mean = new Map(curve.length ? smooth(curve, "mean").map((v, i) => [curve[i].level, v]) : []);
    const usual = charge.dc && bySoc.every(([level]) => mean.has(level)) ? bySoc.map(([level]) => [level, mean.get(level)]) : null;

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "plot");
    svg.setAttribute("height", 300);
    svg.setAttribute("role", "img");
    svg.onpointermove = svg.onpointerdown = (e) => this._probe(svg, e);
    svg.onpointerleave = () => svg.querySelector(".probe")?.remove();
    $("way").replaceChildren(svg);
    this._resize.observe(svg);
    const power = (top) => { const step = niceStep(top, 4), ticks = []; for (let v = 0; v < top + step; v += step) ticks.push([v, this._n(v)]); return ticks; };
    const draw = {
      soc: () => {
        const lines = usual ? [[usual, "beam", 2], [bySoc, "red", 3]] : [[bySoc, charge.dc ? "red" : "leaf", 3]];
        const X = [bySoc[0][0], bySoc.at(-1)[0]], y = power(Math.max(...lines.flatMap(([d]) => d.map((q) => q[1])))), step = niceStep(X[1] - X[0], 5), x = [];
        for (let v = Math.ceil(X[0] / step) * step; v <= X[1]; v += step) x.push([v, `${v}\u00a0%`]);
        this._plot(svg, X, [0, y.at(-1)[0]], x, y, lines, (i) => `${bySoc[i][0]}\u00a0%: ${kw(bySoc[i][1])}`);
      },
      time: () => {
        // As many labels as fit beside each other.
        const room = Math.max(2, Math.floor(svg.clientWidth / 72)), end = Math.max(1, last.seconds / 60), y = power(Math.max(...points.map((p) => p.power), 1)), x = [];
        const step = [1, 2, 5, 10, 15, 30, 60, 120, 240, 480, 1440].find((s) => end / s <= room) || Math.ceil(end / room), hours = step >= 60;
        for (let v = 0; v <= end; v += step) x.push([v, hours ? `${this._n(v / 60)}\u00a0h` : `${v}\u00a0min`]);
        this._plot(svg, [0, end], [0, y.at(-1)[0]], x, y, [[points.map((p) => [p.seconds / 60, p.power]), charge.dc ? "red" : "leaf", 3]],
          (i) => `${this._dur(Math.round(points[i].seconds / 60))}: ${kw(points[i].power)}, ${points[i].level}\u00a0%`);
      },
    };
    const names = [["soc", t.bySoc], ["time", t.byTime]];
    this._views(bySoc.length < 3 ? names.slice(1) : charge.dc ? names : names.reverse(), (view) => {
      this._redraw = draw[view];
      draw[view]();
      $("dn").textContent = view === "soc" ? t.curveSoc + (usual ? t.curveMean : "") : t.curveTime;
      svg.setAttribute("aria-label", $("dn").textContent);
      return view;
    });
  }

  // Home Assistant loads its map only for pages that need it, so ask for its map page.
  async _hasMap() {
    if (customElements.get("ha-map")) return true;
    try {
      const pages = document.createElement("partial-panel-resolver");
      pages.hass = { panels: [{ url_path: "x", component_name: "map" }] };
      pages._updateRoutes();
      await pages.routerOptions.routes.x.load();
    } catch { return false; }
    return !!customElements.get("ha-map");
  }

  _onMap(points) {
    const map = document.createElement("ha-map"), step = Math.max(1, Math.ceil(points.length / 240));
    const some = points.filter((_, i) => i % step === 0 || i === points.length - 1), top = Math.max(...some.map((p) => p[2] || 0), 1);
    // Neighbours of a similar speed share a line, so that a drive needs few of them.
    const paths = [];
    some.forEach((p, i) => {
      const level = Math.round((p[2] || 0) / top * 6), point = { point: [p[0], p[1]], timestamp: new Date(p[4] * 1000) };
      if (paths.at(-1)?.level === level) paths.at(-1).points.push(point);
      else {
        if (i) paths.at(-1).points.push(point);
        paths.push({ level, color: speedColor(level / 6), name: this._speed(p[2] || 0), points: [point] });
      }
    });
    Object.assign(map, { hass: this._hass, themeMode: "dark", paths: paths.filter((p) => p.points.length > 1), renderPassive: true });
    this._$("way").replaceChildren(map);
    const box = [0, 1].map((k) => [Math.min(...points.map((p) => p[k])), Math.max(...points.map((p) => p[k]))]);
    map.updateComplete.then(() => map.fitBounds([[box[0][0], box[1][0]], [box[0][1], box[1][1]]], { pad: 0.12 }));
  }

  _line(points) {
    const box = this._$("way"), cv = document.createElement("canvas"), dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = box.clientWidth * dpr; cv.height = box.clientHeight * dpr;
    box.replaceChildren(cv);
    const c = Math.cos(points[0][0] * Math.PI / 180), P = points.map((p) => [p[1] * c, -p[0], p[2] || 0]);
    const lim = (k) => [Math.min(...P.map((p) => p[k])), Math.max(...P.map((p) => p[k]))], [x0, x1] = lim(0), [y0, y1] = lim(1);
    const s = Math.min((cv.width - 60 * dpr) / Math.max(x1 - x0, 1e-4), (cv.height - 60 * dpr) / Math.max(y1 - y0, 1e-4));
    const x = (p) => cv.width / 2 + (p[0] - (x0 + x1) / 2) * s, y = (p) => cv.height / 2 + (p[1] - (y0 + y1) / 2) * s, top = Math.max(...P.map((p) => p[2]), 1), g = cv.getContext("2d");
    g.lineCap = "round";
    for (const [w, a] of [[14, 0.08], [4, 1]]) for (let i = 1; i < P.length; i++) {
      g.strokeStyle = speedColor(P[i][2] / top, a);
      g.lineWidth = w * dpr;
      g.beginPath(); g.moveTo(x(P[i - 1]), y(P[i - 1])); g.lineTo(x(P[i]), y(P[i])); g.stroke();
    }
  }
}

if (!customElements.get("drive-cockpit-panel")) customElements.define("drive-cockpit-panel", DriveCockpitPanel);
