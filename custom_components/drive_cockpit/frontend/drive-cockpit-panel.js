// Drive Cockpit. Copyright (C) 2026 Dennis1402. SPDX-License-Identifier: AGPL-3.0-or-later

const BASE = new URL(".", import.meta.url).href;
const DAY = 864e5;

const TEXT = {
  de: {
    menu: "Menü öffnen",
    states: { driving: "Fährt", charging: "Lädt", updating: "Update läuft", online: "Wach", asleep: "Schläft", offline: "Offline" }, lost: "Keine Verbindung",
    seen: (t) => `Stand ${t}`, today: "heute", yesterday: "gestern", at: (d) => `am ${d}`,
    inside: "innen", outside: "draußen", fl: "vorn links", fr: "vorn rechts", rl: "hinten links", rr: "hinten rechts",
    range: "Reichweite", added: "geladen", tyre: "Reifen", odo: "Kilometerstand", software: "Software",
    show: "Lichtshow", car: "Dein Auto bei Nacht", battery: (p) => `Akku ${p} Prozent`,
    long: { km: "Kilometer", mi: "Meilen" }, one: { km: "Kilometer", mi: "Meile" },
    tabs: { now: "Jetzt", drive: "Fahrten", charge: "Laden", batt: "Akku" }, views: "Ansichten", why: "Was heißt das?",
    lastDrive: "Letzte Fahrt", lastCharge: "Letzte Ladung", soFar: (m) => `${m} bisher`, tableC: "Vergleich mit dem Vormonat",
    driven: "gefahren", charged: "geladen", paid: "bezahlt", used: "verbraucht", drivesT: "Fahrten", chargesT: "Ladungen", monthsT: "Monate",
    more: (n) => `${n} weitere zeigen`, inN: (n, h) => `in ${n} Fahrten und ${h}\u00a0Stunden am Steuer`, sinceM: (m) => `seit ${m}`,
    trackT: "Jede Linie ist eine Strecke, die du gefahren bist. Je heller, desto öfter. Orte und Koordinaten sind nicht enthalten.",
    trackA: "Alle gefahrenen Strecken als leuchtende Linien ohne Karte",
    drives: "Fahrten", wheel: "am Steuer", longest: "Längste Fahrt", top: "Spitze", climbT: "Bergauf",
    climb: "bergauf", everest: (n) => `gut ${n}-mal der Mount Everest`, weather: "Außentemperatur", to: "bis",
    tempH: (p) => (p ? `Kälte kostet dich bis zu ${p}\u00a0% mehr Strom` : "Verbrauch nach Außentemperatur"),
    tempP: (u, a, b) => `Verbrauch in Wh pro ${u} nach Außentemperatur. Am sparsamsten fährst du ${a}${b ? `, ${b}` : ""}.`,
    tempA: (x, y, v) => `zwischen ${x} und ${y} mit ${v}`, tempB: (x, y, v) => `zwischen ${x} und ${y} sind es ${v}`,
    tempN: (g, u) => `Jede Säule steht für ${g} Grad, die Zahl darunter ist die untere Grenze in ${u}.`,
    tempF: (d) => ` Blasse Säulen beruhen auf weniger als ${d}.`,
    keys: { km: "Strecke", wh: "Verbrauch", eur: "Kosten", kwh: "Energie" },
    forKwh: (e, p) => `für ${e}${p ? `, das sind ${p}` : ""}`, inTotal: "insgesamt geladen",
    monthW: "Ohne Verluste beim Stehen und Laden.", monthE: "Orange ist der Schnelllader, grün das langsame Laden.",
    per100: (c, u) => `${c} pro 100 ${u}`,
    unpriced: (n) => ` ${n === 1 ? "Eine Ladung hat" : `${n} Ladungen haben`} in TeslaMate noch keinen Preis.`,
    priceT: "Preis pro kWh", priceW: "Gerechnet mit der Energie, die im Akku ankommt. Beim Laden geht etwas verloren, die Säule zeigt deshalb mehr an.", noPrice: "ohne Preis", inCharges: (e, n) => `${e} in ${n} ${n === 1 ? "Ladung" : "Ladungen"}`,
    fast: "Andere Schnelllader", other: "Andere Orte",
    curveT: (n) => (n ? `Unter 20\u00a0% lädt er rund ${n}-mal so schnell wie bei 80\u00a0%` : "Ladeleistung am Schnelllader"),
    curveP: (k, l) => `Leistung am Schnelllader nach Akkustand. Orange ist der geglättete Durchschnitt, die helle Linie der Bestwert mit ${k} kW bei ${l}\u00a0%.`,
    rangeFull: "mit vollem Akku", kept: (p, m) => (p >= 0.5 ? `${fmtPct(p, "de")}\u00a0% weniger als vor ${m} ${m === 1 ? "Monat" : "Monaten"}` : `seit ${m} ${m === 1 ? "Monat" : "Monaten"} stabil`),
    battT: "Reichweite Woche für Woche", battW: (a, b) => `Hochgerechnet auf voll geladen, aus deinen Ladungen. Die Achse zeigt nur ${a} bis ${b}, sonst wäre die Veränderung kaum zu sehen.`,
    usable: "Nutzbar, geschätzt", idle: "Verlust pro Tag im Stand", cycles: "Volle Ladungen bisher", noBatt: "Dafür braucht es Ladedaten aus mindestens drei Wochen.", noDrives: "Hier erscheinen deine Fahrten, sobald TeslaMate die erste aufgezeichnet hat.", noCharges: "Hier erscheinen deine Ladungen, sobald TeslaMate die erste aufgezeichnet hat.",
    openDrive: "Strecke zeigen", map: "Karte", line: "Linie", close: "Schließen", noRoute: "Zu dieser Fahrt gibt es keine Punkte.", topSpeed: "Spitze",
    routeP: "Violett ist langsam, gelb ist schnell.",
    openCharge: "Ladekurve zeigen", bySoc: "Nach Akkustand", byTime: "Nach Zeit", noCurve: "Zu dieser Ladung gibt es keine Messwerte.", fastOne: "Schnelllader", otherOne: "Anderer Ort",
    curveSoc: "Ladeleistung in kW nach Akkustand.", curveTime: "Ladeleistung in kW im Verlauf der Ladung.", curveMean: " Orange ist diese Ladung, hell dein Durchschnitt am Schnelllader.",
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
    seen: (t) => `as of ${t}`, today: "today", yesterday: "yesterday", at: (d) => `on ${d}`,
    inside: "inside", outside: "outside", fl: "front left", fr: "front right", rl: "rear left", rr: "rear right",
    range: "range", added: "added", tyre: "Tyre", odo: "Odometer", software: "Software",
    show: "Light show", car: "Your car at night", battery: (p) => `Battery ${p} percent`,
    long: { km: "kilometres", mi: "miles" }, one: { km: "kilometre", mi: "mile" },
    tabs: { now: "Now", drive: "Drives", charge: "Charging", batt: "Battery" }, views: "Views", why: "What does this mean?",
    lastDrive: "Last drive", lastCharge: "Last charge", soFar: (m) => `${m} so far`, tableC: "Compared with the month before",
    driven: "driven", charged: "charged", paid: "paid", used: "used", drivesT: "Drives", chargesT: "Charges", monthsT: "Months",
    more: (n) => `Show ${n} more`, inN: (n, h) => `in ${n} drives and ${h} hours at the wheel`, sinceM: (m) => `since ${m}`,
    trackT: "Every line is a road you have driven. The brighter, the more often. Places and coordinates are not included.",
    trackA: "Every road driven, as glowing lines without a map",
    drives: "drives", wheel: "at the wheel", longest: "Longest drive", top: "Top speed", climbT: "Climbed",
    climb: "uphill", everest: (n) => `over ${n} times Mount Everest`, weather: "Outside temperature", to: "to",
    tempH: (p) => (p ? `Cold weather costs you up to ${p}% more energy` : "Consumption by outside temperature"),
    tempP: (u, a, b) => `Consumption in Wh per ${u} by outside temperature. You use the least ${a}${b ? `, ${b}` : ""}.`,
    tempA: (x, y, v) => `between ${x} and ${y} with ${v}`, tempB: (x, y, v) => `between ${x} and ${y} it is ${v}`,
    tempN: (g, u) => `Each column stands for ${g} degrees. The number below is its lower end in ${u}.`,
    tempF: (d) => ` Pale columns cover less than ${d}.`,
    keys: { km: "Distance", wh: "Usage", eur: "Cost", kwh: "Energy" },
    forKwh: (e, p) => `for ${e}${p ? `, that is ${p}` : ""}`, inTotal: "charged in total",
    monthW: "Without losses while parked or charging.", monthE: "Orange is fast charging, green is slow charging.",
    per100: (c, u) => `${c} per 100 ${u}`,
    unpriced: (n) => ` ${n === 1 ? "One charge has" : `${n} charges have`} no price in TeslaMate yet.`,
    priceT: "Price per kWh", priceW: "Based on the energy that reaches the battery. Some is lost while charging, so the charger shows more.", noPrice: "no price", inCharges: (e, n) => `${e} in ${n} ${n === 1 ? "charge" : "charges"}`,
    fast: "Other fast chargers", other: "Other places",
    curveT: (n) => (n ? `Below 20% it charges about ${n} times as fast as at 80%` : "Power at the fast charger"),
    curveP: (k, l) => `Fast-charging power by battery level. Orange is the smoothed average, the light line is the best with ${k} kW at ${l}%.`,
    rangeFull: "with a full battery", kept: (p, m) => (p >= 0.5 ? `${fmtPct(p, "en")}% less than ${m} ${m === 1 ? "month" : "months"} ago` : `stable for ${m} ${m === 1 ? "month" : "months"}`),
    battT: "Range week by week", battW: (a, b) => `Projected to a full charge, from your charges. The axis only shows ${a} to ${b}, or the change would be hard to see.`,
    usable: "Usable, estimated", idle: "Lost per day parked", cycles: "Full charges so far", noBatt: "This needs charging data from at least three weeks.", noDrives: "Your drives appear here as soon as TeslaMate has recorded the first one.", noCharges: "Your charges appear here as soon as TeslaMate has recorded the first one.",
    openDrive: "Show route", map: "Map", line: "Line", close: "Close", noRoute: "This drive has no recorded points.", topSpeed: "top speed",
    routeP: "Violet is slow, yellow is fast.",
    openCharge: "Show charging curve", bySoc: "By battery level", byTime: "By time", noCurve: "This charge has no recorded values.", fastOne: "Fast charger", otherOne: "Other place",
    curveSoc: "Charging power in kW by battery level.", curveTime: "Charging power in kW over the course of the charge.", curveMean: " Orange is this charge, light is your fast-charging average.",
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
:host{display:block;min-height:100vh;background:#0d1412;color-scheme:dark;--night:#0d1412;--moss:#15201c;--line:#2a3933;--ink:#eef3ef;--dim:#a9b7b0;--red:#ff4b38;--beam:#d5e6ee;--tail:#ff6f61;--port:#2bc0a0;--turn:#ffab3d;--lamp:#62bdff}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
/* The colours are the car's own lights: tail light, charge port, turn signal, headlight. Each view stands in one of them. */
.app{--tone:var(--turn);--ground:#0d1412;--rule:#2a3933;background:var(--night);min-height:100vh}.app.wide[data-tab=now]{--ground:#15201c}.app[data-tab=drive]{--tone:var(--tail);--ground:#19101a;--rule:#3a2a3a}.app[data-tab=charge]{--tone:var(--port);--ground:#0b1a14;--rule:#23412f}.app[data-tab=batt]{--tone:var(--lamp);--ground:#0b1624;--rule:#22364d}
.app:not(.wide){background:var(--ground)}.panes{--line:var(--rule)}.tabs{--line:var(--rule)}
.app{color:var(--ink);font:400 16px/1.45 "Drive Cockpit Saira",system-ui,sans-serif;-webkit-text-size-adjust:100%;--pad:20px;--foot:max(env(safe-area-inset-bottom,0px),var(--safe-area-inset-bottom,0px));--top:max(env(safe-area-inset-top,0px),var(--safe-area-inset-top,0px))}
h1,h2,h3,p,dl,dd{margin:0}b{font-weight:600}h2{font-size:21px;line-height:1.2;font-weight:600}h3{font-size:20px;line-height:1.25;font-weight:600}
button{font:500 16px/1 "Drive Cockpit Saira",system-ui,sans-serif;color:var(--ink);background:none;border:1px solid var(--line);min-height:44px;padding:0 16px;border-radius:6px;cursor:pointer}
button:hover{border-color:var(--dim)}button:focus-visible{outline:3px solid var(--beam);outline-offset:2px}
.main{background:var(--ink);border-color:var(--ink);color:var(--night);font-weight:600}.main:disabled{opacity:.6;cursor:default}.main:hover{background:#fff}
.seg{display:flex;flex-wrap:wrap;gap:6px}.seg button[aria-pressed=true],.chips button[aria-pressed=true]{background:var(--ink);color:var(--night);border-color:var(--ink)}
.dim,.note{color:var(--dim)}.note{font-size:15px}.ctl{display:flex;flex-wrap:wrap;gap:10px}
/* the car */
.cock{container-type:inline-size;position:relative;overflow:clip}
.head{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:calc(16px + var(--top)) var(--pad) 0}
.who{display:flex;gap:10px;align-items:flex-start}.menu{padding:0;width:44px;flex:none;border-color:transparent;margin:-3px 0 0 -12px}.menu svg{width:24px;height:24px;margin:auto;display:block}
.head h1{font-size:38px;line-height:1;font-weight:600;font-style:italic}.head p{color:var(--dim);margin-top:3px}
.state{text-align:right}.state strong{display:block;font-weight:600;font-size:18px;line-height:1.2}.state span{color:var(--dim)}
.pick{position:relative;z-index:3;padding:12px var(--pad) 0}
.car{position:relative;width:122cqw;margin:-34px 0 0 -9cqw;aspect-ratio:var(--ratio);cursor:pointer}.car.drawn{width:112cqw;margin:10px 0 0 -6cqw}.car.own{width:100cqw;margin:0}
.car img,.car svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.car.fade .pic{-webkit-mask:linear-gradient(90deg,#0000,#000 12% 88%,#0000),linear-gradient(#0000,#000 14% 78%,#0000);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,#0000,#000 12% 88%,#0000),linear-gradient(#0000,#000 14% 78%,#0000);mask-composite:intersect}
.pic{position:absolute;inset:0}.lamp{position:absolute;inset:0;opacity:0;transition:opacity 70ms linear}.lamp.lit{mix-blend-mode:screen}
.charging .tail{animation:pulse 2.6s ease-in-out infinite}@keyframes pulse{0%,100%{opacity:.25}50%{opacity:1}}
.pin{position:absolute;font-size:13px;line-height:1.25;color:var(--dim);white-space:nowrap;padding-left:8px}.pin b{display:block;color:var(--ink);font-size:17px;font-style:italic}
.pin::before{content:"";position:absolute;left:0;width:1px;height:calc(100% + var(--l,4cqw));background:rgba(238,243,239,.55)}.up::before{bottom:0}.dn::before{top:0}
.pin.tip{--l:4cqw}.pin.tip.up{transform:translateY(var(--l))}.pin.tip.dn{transform:translateY(calc(-100% - var(--l)))}
.pin.flip{padding:0 8px 0 0;text-align:right}.pin.flip::before{left:auto;right:0}.pin.tip.flip.up{transform:translate(-100%,var(--l))}.pin.tip.flip.dn{transform:translate(-100%,calc(-100% - var(--l)))}
.read{position:relative;z-index:3;margin-top:-10cqw;padding:0 var(--pad)}.drawn+.read{margin-top:14px}
.big{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}
.pct,.huge{font-weight:500;font-style:italic;font-stretch:78%;letter-spacing:-.02em}.pct{font-size:104px;line-height:.8}.pct small{font-size:.42em;font-weight:400;margin-left:.06em}
.rng{text-align:right;color:var(--dim);line-height:1.3}.rng b{display:block;font-size:28px;line-height:1.1;color:var(--ink);font-style:italic}.bare .big,.bare .bat{display:none}
/* the battery is a strip of light, as on the car itself */
.bat{position:relative;height:5px;margin:24px calc(var(--pad)*-1) 0;background:rgba(213,230,238,.13)}
.bat i{position:absolute;inset:0 auto 0 0;width:0;border-radius:0 3px 3px 0;background:linear-gradient(90deg,#2467b8,#62bdff 55%,#eef9ff);box-shadow:0 0 24px 2px rgba(98,189,255,.55),0 0 5px rgba(255,255,255,.6);transition:width .8s}
.bat.low i{background:linear-gradient(90deg,rgba(255,75,56,.4),#ff7a68);box-shadow:0 0 22px 1px rgba(255,75,56,.6)}
.charging .bat i{background:linear-gradient(90deg,#12614f,#2bc0a0 60%,#d6fff3);box-shadow:0 0 24px 2px rgba(43,192,160,.6);overflow:hidden}
.charging .bat i::after{content:"";position:absolute;inset:0;width:34%;background:linear-gradient(90deg,transparent,#fff,transparent);animation:run 2.2s linear infinite}@keyframes run{from{transform:translateX(-100%)}to{transform:translateX(300%)}}
/* the views */
.panes{container-type:inline-size;padding:0 var(--pad) calc(92px + var(--foot))}.pane{display:grid;grid-template-columns:minmax(0,1fr);gap:44px;padding-top:30px}.pane:focus{outline:0}
.block>.top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px}.block>.top+*{margin-top:10px}
.why{width:44px;padding:0;flex:none;border-color:transparent;color:var(--dim);margin-right:-12px}.why span{display:block;width:24px;height:24px;margin:auto;border:1.5px solid currentColor;border-radius:50%;font-size:14px;line-height:21px}.why[aria-expanded=true],.why:hover{color:var(--ink)}.why:hover,.menu:hover{border-color:transparent}
.lead{margin-top:0}.huge{font-size:clamp(58px,17cqw,84px);line-height:.95;color:var(--tone)}.huge+p{margin-top:8px}
.trail{width:calc(100% + var(--pad)*2);margin-left:calc(var(--pad)*-1);height:auto;display:block}
.list{list-style:none;margin:0;padding:0}.list li+li{border-top:1px solid var(--line)}
.row{display:grid;grid-template-columns:60px minmax(0,1fr) auto;gap:0 14px;align-items:center;width:100%;min-height:80px;padding:10px 0;border:0;border-radius:0;text-align:left;font-weight:400;line-height:1.35}
.row svg{width:60px;height:60px;display:block;overflow:visible}.row b{font-size:20px;font-style:italic;line-height:1.2}.row small{display:block;font-size:14px;color:var(--dim)}.row>span{overflow-wrap:anywhere}.row>em{font-style:normal;font-size:15px;white-space:nowrap}
.row:hover b{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}.more{width:100%;margin-top:6px}
.sums{width:100%;border-collapse:collapse}.sums th{font-weight:400;color:var(--dim);text-align:left;font-size:15px;padding:0 0 6px}.sums td,.sums tbody th{border-top:1px solid var(--line);padding:10px 0;vertical-align:baseline}.sums td,.sums thead th+th{text-align:right;white-space:nowrap;padding-left:12px}.sums .c0{color:var(--tail)}.sums .c1{color:var(--port)}.sums .c2{color:var(--turn)}.sums .c3{color:var(--lamp)}.sums td:nth-child(2){font-size:21px;font-weight:600;font-style:italic}.sums td:last-child{color:var(--dim)}.sums tbody th{font-size:16px}.sums thead th:nth-child(2){color:var(--ink)}
.spec div{display:flex;justify-content:space-between;gap:16px;padding:10px 0;align-items:baseline}.spec div+div{border-top:1px solid var(--line)}.spec dt{color:var(--dim)}.spec dd{font-weight:600;text-align:right}.spec small{display:block;font-weight:400;color:var(--dim);font-size:14px}
.keys{flex-wrap:nowrap}.keys button{padding:0 14px;font-size:15px;min-height:44px}
.foot{font-size:14px;color:var(--dim);border-top:1px solid var(--line);padding-top:18px;margin-top:52px}.msg{padding-top:34px;max-width:60ch}.msg button{margin-top:16px}
/* the bar at the bottom, or on top beside the car */
.tabs{position:fixed;z-index:4;left:0;right:0;bottom:0;display:grid;grid-template-columns:repeat(4,1fr);background:color-mix(in srgb,var(--ground) 92%,#fff);border-top:1px solid var(--line);padding-bottom:var(--foot)}
.tabs button:nth-child(1){--tone:var(--turn)}.tabs button:nth-child(2){--tone:var(--tail)}.tabs button:nth-child(3){--tone:var(--port)}.tabs button:nth-child(4){--tone:var(--lamp)}.tabs button svg{color:var(--tone)}
.tabs button{position:relative;border:0;border-radius:0;min-height:62px;padding:9px 0 7px;font-size:13px;color:var(--dim);display:grid;justify-items:center;gap:5px;align-content:center}.tabs svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tabs button[aria-selected=true]{color:var(--ink)}.tabs button::before{content:"";position:absolute;top:-1px;left:50%;width:0;height:3px;border-radius:0 0 3px 3px;background:var(--tone);box-shadow:0 0 16px 2px color-mix(in srgb,var(--tone) 70%,transparent);transform:translateX(-50%);opacity:0;transition:width .22s,opacity .22s}.tabs button[aria-selected=true]::before{width:38px;opacity:1}.tabs button:focus-visible{outline-offset:-4px}
/* phone: away from "now" the car makes room */
.app:not(.wide):not([data-tab=now]) .cock{position:sticky;top:0;z-index:3;background:var(--ground);border-bottom:1px solid var(--rule)}
.app:not(.wide):not([data-tab=now]) :is(.pick,.car,.read,.head p){display:none}.app:not(.wide):not([data-tab=now]) .head{align-items:center;padding-top:calc(8px + var(--top));padding-bottom:8px}.app:not(.wide):not([data-tab=now]) .head h1{font-size:24px}.app:not(.wide):not([data-tab=now]) .who{align-items:center}.app:not(.wide):not([data-tab=now]) .menu{margin-top:0}
.app:not(.wide):not([data-tab=now]) .state{display:flex;gap:8px;align-items:baseline}
/* computer: the car stays, the views scroll beside it */
.wide{--pad:36px}.wide .page{display:grid;grid-template-columns:minmax(400px,43%) minmax(0,1fr);align-items:start}
.wide .cock{position:sticky;top:0;height:100vh;display:flex;flex-direction:column}.wide .head{padding-top:30px}.wide .head h1{font-size:46px}.wide .car{flex:none;margin-top:auto}.wide .car.drawn{margin-top:auto}.wide .read{margin-bottom:auto;padding-bottom:30px}.wide .cock{overflow:hidden auto;scrollbar-width:none}.wide .ctl.car-ctl{margin-top:28px}
.wide .panes{background:var(--ground);transition:background .3s;min-height:100vh;padding:0 clamp(28px,5cqw,64px) 60px}.wide .panes>*{max-width:760px;margin-inline:auto}.wide .trail{width:100%;margin-left:0}
.wide .tabs{position:sticky;top:0;bottom:auto;background:var(--ground);transition:background .3s;border-top:0;border-bottom:1px solid var(--line);padding:0;grid-template-columns:repeat(4,auto);justify-content:start;gap:4px;margin-bottom:0}.wide .tabs button{display:flex;align-items:center;gap:8px;min-height:68px;padding:0 18px 0 0;font-size:16px;margin-right:14px}.wide .tabs svg{width:22px;height:22px}.wide .tabs button::before{top:auto;bottom:-1px;left:0;transform:none;border-radius:3px 3px 0 0}.wide .tabs button[aria-selected=true]::before{width:calc(100% - 18px)}
@container (max-width:380px){.sums td:nth-child(2){font-size:18px}.sums td,.sums thead th+th{padding-left:8px}.sums th,.sums tbody th,.sums td{font-size:15px}}
@container (min-width:640px){.pair{display:grid;grid-template-columns:1fr 1fr;gap:0 36px}.pair li+li{border-top:0}}
.fig{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 18px}.fig p{color:var(--dim);line-height:1.35}.fig b{display:block;font-size:30px;line-height:1.05;font-weight:500;font-stretch:85%;font-style:italic;color:var(--ink)}
.cols{display:flex;align-items:flex-end;gap:clamp(4px,1cqw,12px);height:220px}
.cols div{flex:1;max-width:130px;display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center;font-size:14px;line-height:1.2}.cols .weak i{opacity:.4}
.block>.cols{margin-top:20px}.cols+.note{margin-top:14px}.cols i{display:block;border-radius:3px 3px 0 0;margin-top:6px;transition:height .45s;-webkit-mask:linear-gradient(#000 3px,rgba(0,0,0,.88) 3px,rgba(0,0,0,.38));mask:linear-gradient(#000 3px,rgba(0,0,0,.88) 3px,rgba(0,0,0,.38))}.cols i+i{margin-top:2px;border-radius:0}.cols span{color:var(--dim);margin-top:8px;font-size:13px}.cols em{font-weight:600;font-style:italic;font-stretch:80%}
.cols.many{gap:3px;font-size:12px}.cols.many div{font-size:12px}.cols.many span{font-size:11px}
.op div{padding:11px 0}.op div+div{border-top:1px solid var(--line)}.op p{display:flex;justify-content:space-between;gap:12px}.op p b:first-child{overflow-wrap:anywhere}.op p b+b{white-space:nowrap}
.op i{display:block;height:5px;border-radius:0 3px 3px 0;margin:7px 0 4px;color:var(--port);background:linear-gradient(90deg,color-mix(in srgb,currentColor 35%,transparent),currentColor);box-shadow:0 0 14px color-mix(in srgb,currentColor 40%,transparent)}.op small{color:var(--dim);font-size:14px}
.plot{display:block;width:100%;font-size:13px;touch-action:pan-y}.plot text{fill:var(--dim)}.plot .hot{fill:var(--ink);font-weight:600;font-size:15px}
dialog{width:min(900px,100vw);max-width:none;max-height:none;height:min(760px,100dvh);margin:auto;padding:0;border:0;border-radius:10px;background:var(--moss);color:var(--ink);font:400 16px/1.5 "Drive Cockpit Saira",system-ui,sans-serif}dialog::backdrop{background:rgba(5,9,8,.75)}
.dlg .note{font-size:14px}.dlg{display:flex;flex-direction:column;height:100%;padding:calc(16px + env(safe-area-inset-top,0px)) 18px calc(18px + env(safe-area-inset-bottom,0px));gap:12px}.dlg header{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.dlg .way{flex:1;min-height:0;position:relative;border-radius:8px;overflow:hidden;background:var(--night)}#dlg.fit{height:fit-content;max-height:100dvh}.fit .dlg{height:auto;max-height:100dvh;overflow-y:auto}.fit .way{flex:none;background:none;overflow:visible}.fit .plot{margin:0}.fit .fig{margin:4px 0 0;gap:14px 18px;grid-template-columns:repeat(auto-fit,minmax(118px,1fr))}.dlg header button{flex:none}.fit .fig b{font-size:28px}.way canvas,.way ha-map{position:absolute;inset:0;width:100%;height:100%;display:block}
.stage{position:relative;overflow:hidden;border-radius:8px;background:var(--night);width:min(100%,calc((100dvh - 330px) * 1.2197));min-width:min(100%,260px);aspect-ratio:1610/1320;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none;flex:none}
.stage canvas{position:absolute;inset:0;width:100%;height:100%}.stage.crop{cursor:grab}.stage.mark{cursor:crosshair}.stage:focus-visible{outline:3px solid var(--beam);outline-offset:2px}
.dot{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1px #000a,inset 0 0 0 1px #000a;pointer-events:none}.dot.off{opacity:.45}.dot span{position:absolute;left:50%;top:26px;transform:translateX(-50%);font-size:13px;font-style:normal;line-height:18px;white-space:nowrap;text-shadow:0 0 4px #000,0 0 4px #000}
.edit{gap:14px;overflow-y:auto;height:auto;max-height:100%}#ed{height:fit-content;max-height:100dvh}.edit .ctl{margin:0}.edit .note{margin:0}.edit label{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;min-height:36px;font-size:15px}
.edit input[type=range]{width:100%;height:28px;margin:0;accent-color:var(--beam)}.chips{display:flex;flex-wrap:wrap;gap:6px}.chips button{padding:0 12px;font-size:15px}.edit .ctl .end{margin-left:auto}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;

const ICONS = {
  now: '<path d="M4.600 17H3.400c-.5 0-.9-.4-.9-.9v-2.300c0-1 .7-1.800 1.700-2l2.900-.5 2.300-2.900c.6-.7 1.400-1.100 2.300-1.100h3.100c.9 0 1.800.5 2.300 1.200l2 2.900 1.300.4c.7.2 1.100.8 1.100 1.500v2.800c0 .5-.4.9-.9.900h-1.200M9.400 17h5.200"/><circle cx="7" cy="17" r="2.300"/><circle cx="17" cy="17" r="2.300"/>',
  drive: '<circle cx="6" cy="18.500" r="2.200"/><circle cx="18" cy="5.500" r="2.200"/><path d="M8.500 18.500H15a3.300 3.300 0 0 0 0-6.600H9.200a3.200 3.200 0 0 1 0-6.400h6"/>',
  charge: '<path d="M13 3 6 13.500h5L10.500 21 18 10.500h-5.300z"/>',
  batt: '<rect x="3" y="7.500" width="16" height="9.500" rx="2"/><path d="M21.500 10.800v3M6.500 10.800v3M10 10.800v3"/>',
};
const block = (id, title, body, why = "", keys = "") => `<section class="block" id="${id}"><div class="top"><h2 id="${id}T">${title}</h2>${keys ? `<div class="seg keys" id="${keys}"></div>` : ""}${why ? `<button class="why" aria-expanded="false" aria-controls="${id}W" aria-label="${why}"><span aria-hidden="true">?</span></button>` : ""}</div>${why ? `<p class="note" id="${id}W" hidden></p>` : ""}${body}</section>`;

const HTML = (t) => `<style>${CSS}</style><div class="app" id="app" data-tab="now"><div class="page">
<header class="cock" id="hero">
  <div class="head"><div class="who"><button class="menu" id="menu" aria-label="${t.menu}" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><div><h1 id="name">&nbsp;</h1><p id="model"></p></div></div>
    <div class="state" aria-live="polite"><strong id="st"></strong><span id="st2"></span></div></div>
  <div class="pick seg" id="cars" hidden></div>
  <div class="car" id="car" role="img" aria-label="${t.car}"></div>
  <div class="read" id="read" hidden>
    <div class="big"><div class="pct"><span id="pc"></span><small>%</small></div><p class="rng"><b id="rg"></b><span id="rg2"></span></p></div>
    <div class="bat" id="bat" role="img"><i id="fill"></i></div></div>
</header>
<div class="panes" id="panes">
<div class="msg" id="msg" hidden><p id="msgt"></p><button id="retry">${t.retry}</button></div>
<main id="main" hidden>
<div class="pane" id="p-now" role="tabpanel" aria-labelledby="t-now" tabindex="-1"><p class="note" id="noN" hidden>${t.noData}</p><ul class="list pair" id="last"></ul><section class="block" id="sNow"><table class="sums" id="sums"></table></section>
  <div class="ctl car-ctl" id="ctl"><button id="show">${t.show}</button><button id="photo" hidden>${t.photo}</button></div><dl class="spec" id="nt"></dl></div>
<div class="pane" id="p-drive" role="tabpanel" aria-labelledby="t-drive" tabindex="-1" hidden><p class="note" id="noD" hidden>${t.noDrives}</p>
  <section class="block" id="sMap"><p class="huge" id="km"></p><p class="dim" id="kmP"></p><canvas class="trail" id="cv" role="img" aria-label="${t.trackA}" hidden></canvas><dl class="spec" id="facts"></dl></section>
  ${block("lD", t.drivesT, '<ul class="list" id="dl"></ul><button class="more" id="dlM"></button>')}
  ${block("mD", t.monthsT, '<div class="cols" id="mdC"></div>', "", "mdK")}
  ${block("sTemp", "", '<div class="cols" id="tc"></div>', t.why)}</div>
<div class="pane" id="p-charge" role="tabpanel" aria-labelledby="t-charge" tabindex="-1" hidden><p class="note" id="noC" hidden>${t.noCharges}</p>
  <section class="block" id="sCharge"><p class="huge" id="eur"></p><p class="dim" id="eurP"></p></section>
  ${block("lC", t.chargesT, '<ul class="list" id="cl"></ul><button class="more" id="clM"></button>')}
  ${block("sPrice", t.priceT, '<div class="op" id="op"></div>', t.why)}
  ${block("mC", t.monthsT, '<div class="cols" id="mcC"></div><p class="note" id="mcN"></p>', "", "mcK")}
  ${block("curve", "", '<svg class="plot" id="cu" height="260" role="img"></svg>', t.why)}</div>
<div class="pane" id="p-batt" role="tabpanel" aria-labelledby="t-batt" tabindex="-1" hidden><p class="note" id="noB" hidden>${t.noBatt}</p>
  <section class="block" id="sBatt"><p class="huge" id="full"></p><p class="dim" id="fullP"></p></section>
  ${block("sRange", t.battT, '<svg class="plot" id="ra" height="240" role="img"></svg>', t.why)}
  <dl class="spec" id="battF"></dl></div>
</main>
<p class="foot">${t.foot}</p></div></div>
<nav class="tabs" id="tabs" role="tablist" aria-label="${t.views}">${Object.keys(t.tabs).map((k) => `<button role="tab" id="t-${k}" data-tab="${k}" aria-controls="p-${k}" aria-selected="${k === "now"}" tabindex="${k === "now" ? 0 : -1}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>${t.tabs[k]}</button>`).join("")}</nav></div>
<dialog id="dlg" aria-labelledby="dt"><div class="dlg"><header><div><h3 id="dt"></h3><p class="note" id="ds" style="margin:2px 0 0"></p></div><button id="dc">${t.close}</button></header><div class="seg" id="view" hidden></div><div class="way" id="way"></div><p class="note" id="dn" style="margin:0"></p><div class="fig row" id="df" hidden></div></div></dialog>
<dialog id="ed" aria-labelledby="et"><div class="dlg edit"><header><h3 id="et">${t.photoT}</h3><button id="ec">${t.close}</button></header><div id="eb" style="display:contents"></div><p class="note" id="ex" role="alert" hidden></p></div>
<input type="file" id="ef" accept="image/*" hidden></dialog>`;

const TEMP_COLORS = [[-10, 92, 160, 255], [0, 98, 200, 240], [10, 72, 205, 165], [17, 158, 212, 92], [25, 255, 190, 64], [35, 255, 92, 72]];
const tempColor = (v) => {
  if (v <= -10) return "rgb(92,160,255)";
  for (let i = 1; i < TEMP_COLORS.length; i++) {
    const [a, b] = [TEMP_COLORS[i - 1], TEMP_COLORS[i]];
    if (v <= b[0]) { const f = (v - a[0]) / (b[0] - a[0]); return `rgb(${[1, 2, 3].map((k) => Math.round(a[k] + (b[k] - a[k]) * f)).join(",")})`; }
  }
  return "rgb(255,92,72)";
};
// The frame that a photo is cropped to, and how a light looks: colour stops from the middle outwards.
const FRAME = 1610 / 1320;
const GLOW = {
  front: "#fff 0 6%,rgba(234,245,250,.9) 12%,rgba(213,230,238,.35) 34%,rgba(213,230,238,.1) 62%,transparent",
  tail: "#ffd9cf 0 5%,rgba(255,96,72,.95) 12%,rgba(255,75,56,.4) 34%,rgba(255,60,40,.1) 62%,transparent",
};
const glow = (kind, points, size, ratio) => points.map(([x, y]) => `radial-gradient(ellipse ${size}% ${size * ratio}% at ${x}% ${y}%,${GLOW[kind]})`).join(",");
const darken = (dim) => (dim ? `brightness(${1 - dim}) saturate(${1 - dim * 0.4})` : "");
// From rare or slow to often or fast: violet, red, yellow. Brighter at every step, so it also reads without colour.
const HEAT = [[112, 88, 235], [226, 66, 140], [255, 111, 82], [255, 183, 66], [255, 246, 190]];
const heat = (f, a = 1) => {
  const at = Math.min(0.9999, Math.max(0, f)) * (HEAT.length - 1), k = Math.floor(at), mix = at - k;
  return `rgba(${HEAT[k].map((v, c) => Math.round(v + (HEAT[k + 1][c] - v) * mix)).join(",")},${a})`;
};
const speedColor = (f, a = 1) => heat(f * 0.8, a);
// From cheap to dear: charge port, turn signal, tail light.
const priceColor = (f) => { const [a, b, m] = f < 0.5 ? [[43, 192, 160], [255, 171, 61], f * 2] : [[255, 171, 61], [255, 92, 72], f * 2 - 1]; return `rgb(${a.map((v, c) => Math.round(v + (b[c] - v) * m)).join(",")})`; };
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
    this._keys = { md: "km", mc: "eur" };
    this._tab = "now";
    this._rows = { dl: 6, cl: 6 };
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
    for (const id of ["md", "mc"]) $(`${id}K`).onclick = (e) => { const b = e.target.closest("button"); if (b) { this._keys[id] = b.dataset.k; this._months(id); } };
    for (const id of ["dl", "cl"]) $(`${id}M`).onclick = () => { this._rows[id] = 99; this._lists(); };
    for (const b of this.shadowRoot.querySelectorAll(".why")) b.onclick = () => { const open = b.getAttribute("aria-expanded") !== "true"; b.setAttribute("aria-expanded", open); $(b.getAttribute("aria-controls")).hidden = !open; };
    $("last").onclick = (e) => { const b = e.target.closest("button"); if (b?.dataset.k === "drive") this._route(this._stats.drives[0]); else if (b) this._charge(this._stats.charges[0]); };
    $("tabs").onclick = (e) => { const b = e.target.closest("button"); if (b) this._go(b.dataset.tab); };
    $("tabs").onkeydown = (e) => {
      const all = [...$("tabs").children], i = all.findIndex((b) => b.dataset.tab === this._tab), next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: 3 }[e.key];
      if (next !== undefined) { e.preventDefault(); const b = all[(next + 4) % 4]; this._go(b.dataset.tab); b.focus(); }
    };
    $("car").onclick = () => { if (this._hasLamps && !this._playing) $("show").click(); };
    this._wide = null;
    new ResizeObserver(([entry]) => this._fit(entry.contentRect.width)).observe($("app"));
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

  // Beside the car if there is room, otherwise below it with the bar in reach of the thumb.
  _fit(width) {
    const wide = width >= 900, $ = (x) => this._$(x);
    if (!width || wide === this._wide) return;
    this._wide = wide;
    $("app").classList.toggle("wide", wide);
    if (wide) $("panes").prepend($("tabs")); else $("app").append($("tabs"));
    if (wide) $("read").append($("ctl")); else $("nt").before($("ctl"));
    this._status();
  }

  _go(tab) {
    if (tab === this._tab) { this.scrollIntoView({ behavior: this._calm ? "auto" : "smooth" }); return; }
    this._tab = tab;
    this._$("app").dataset.tab = tab;
    for (const b of this._$("tabs").children) { const on = b.dataset.tab === tab; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; this._$(`p-${b.dataset.tab}`).hidden = !on; }
    this._status();
    this.scrollIntoView();
    this._plots();
  }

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
    this._rows = { dl: 6, cl: 6 };
    $("st").textContent = $("st2").textContent = "";
    this._live = this._stats = null;
    $("nt").textContent = $("last").textContent = "";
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
      this._message("");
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

  // Right of the name: what the car does, or away from the car how full it is.
  _status() {
    const v = this._live, t = this._t, small = !this._wide && this._tab !== "now";
    if (!v) return;
    const state = v.state === "lost" ? t.lost : t.states[v.state] || v.state;
    this._$("st").textContent = small && v.battery != null ? `${v.battery}\u00a0%` : state;
    this._$("st2").textContent = small && v.battery != null ? (v.range == null ? state : this._len(v.range))
      : v.state === "driving" && v.speed != null ? this._speed(v.speed)
        : v.state === "charging" && v.power != null ? `${this._n(v.power)} kW` : v.date ? t.seen(this._ago(v.date)) : "";
  }

  _hero() {
    const $ = (x) => this._$(x), t = this._t, v = this._live;
    this._status();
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
    const spec = rest.filter((k) => k.length > 2).map((k) => [t[k][0].toUpperCase() + t[k].slice(1), values[k]]);
    spec.push(...rest.filter((k) => k.length === 2).map((k) => [`${t.tyre} ${t[k]}`, values[k]]));
    if (v.odometer) spec.push([t.odo, this._len(v.odometer)]);
    if (v.version) spec.push([t.software, esc(v.version)]);
    this._spec("nt", spec);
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
      this._go("now");
      this.scrollIntoView();
      if (method === "POST" && !this._calm && this._hasLamps) this._timers.push(setTimeout(() => this._play(HELLO), 700));
    } catch {
      button.disabled = false;
      button.textContent = label;
      this._say(this._t.photoFail);
    }
  }

  // ---- sections

  _spec(id, rows) { this._$(id).innerHTML = rows.map(([label, value, more]) => `<div><dt>${label}</dt><dd>${value}${more ? `<small>${more}</small>` : ""}</dd></div>`).join(""); }

  _sections() {
    const $ = (x) => this._$(x), t = this._t, s = this._stats, f = s.facts, len = this._units.length;
    $("main").hidden = false;
    $("noN").hidden = !!(f.drives || f.charges);
    $("noD").hidden = !!f.drives;
    $("noC").hidden = !!f.charges;
    $("sMap").hidden = !f.drives;
    if (f.drives) {
      $("km").textContent = this._len(f.distance);
      $("kmP").textContent = `${t.sinceM(this._date(new Date(`${f.since}T12:00:00Z`), { month: "long", year: "numeric" }))} ${t.inN(this._n(f.drives), this._n(f.hours))}`;
      const facts = [[t.longest, this._len(f.longest)], [t.top, this._speed(f.top_speed)]], up = Math.floor(f.ascent / 8849);
      if (f.ascent) facts.push([t.climbT, len === "mi" ? `${this._n(f.ascent * 3.28084)}\u00a0ft` : `${this._n(f.ascent)}\u00a0m`, up >= 2 ? t.everest(up) : ""]);
      if (f.coldest != null) facts.push([t.weather, `${this._n(this._deg(f.coldest))} ${t.to} ${this._temp(f.hottest)}`]);
      this._spec("facts", facts);
    }
    this._now();
    this._lists();
    this._temps(s.temps);
    this._months("md");
    this._months("mc");
    this._charging();
    this._battery();
  }

  // This month beside the one before.
  _now() {
    const $ = (x) => this._$(x), t = this._t, month = this._stats.months.at(-1), before = this._stats.months.at(-2);
    $("sNow").hidden = !month;
    if (!month) return;
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: this._hass.config.time_zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    const current = today.startsWith(month.month);
    const name = (m) => this._monthName(m.month), len = this._units.length;
    const rows = [
      [t.driven, (m) => m.distance && this._len(m.distance), 0], [t.charged, (m) => (m.ac || m.dc) && `${this._n((m.ac || 0) + (m.dc || 0))}\u00a0kWh`, 1],
      [t.paid, (m) => m.cost && this._money(m.cost), 2], [t.used, (m) => m.consumption > 0 && `${this._n(m.consumption / this._k)}\u00a0Wh/${len}`, 3],
    ].filter(([, get]) => get(month) || (before && get(before)));
    $("sums").innerHTML = `<caption hidden>${t.tableC}</caption><thead><tr><th></th><th scope="col">${current ? t.soFar(name(month)) : name(month)}</th>${before ? `<th scope="col">${name(before)}</th>` : ""}</tr></thead><tbody>${rows.map(([label, get, tone]) => `<tr><th scope="row">${label}</th><td class="c${tone}">${get(month) || "–"}</td>${before ? `<td>${get(before) || "–"}</td>` : ""}</tr>`).join("")}</tbody>`;
  }

  // Every drive leaves its own trail of light.
  _trail(way) {
    if (way.length < 2) return '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="5" fill="#fff"/></svg>';
    // Neighbours of a similar speed share a line.
    const runs = [], [x, y] = way.at(-1);
    way.slice(1).forEach((p, i) => {
      const level = Math.round(Math.min(1, p[2] / 140) * 6), a = way[i];
      if (runs.at(-1)?.level === level) runs.at(-1).d += `L${p[0]} ${p[1]}`; else runs.push({ level, d: `M${a[0]} ${a[1]}L${p[0]} ${p[1]}` });
    });
    const draw = (width, alpha) => runs.map((q) => `<path d="${q.d}" stroke="${speedColor(q.level / 6, alpha)}" stroke-width="${width}"/>`).join("");
    return `<svg viewBox="-9 -9 118 118" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">${draw(14, 0.2)}${draw(5.5, 1)}<circle cx="${x}" cy="${y}" r="7" fill="#fff"/></svg>`;
  }

  // Every charge shows where in the battery it happened and how strong it was.
  _shape(charge) {
    const y = (kw) => (100 - (Math.min(kw, 250) / 250) ** 0.38 * 92).toFixed(1), points = charge.power;
    const base = `<path d="M0 100H100" stroke="#fff" stroke-opacity=".16" stroke-width="3"/>`, color = charge.dc ? "#ffab3d" : "#2bc0a0";
    if (points.length < 2) return `<svg viewBox="0 0 100 104" aria-hidden="true">${base}<path d="M${charge.from ?? 0} 100H${charge.to ?? 0}" stroke="${color}" stroke-width="6"/></svg>`;
    const line = points.map(([level, kw]) => `${level} ${y(kw)}`).join("L");
    return `<svg viewBox="0 0 100 104" aria-hidden="true" fill="none">${base}<path d="M${points[0][0]} 100L${line}V100Z" fill="${color}" fill-opacity=".3"/><path d="M${line}" stroke="${color}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  }

  _driveRow(d, attr, label = "") {
    const used = d.consumption ? `${this._n(d.consumption / this._k)}\u00a0Wh/${this._units.length}` : "", when = `${this._ago(d.date)}, ${this._dur(d.minutes)}`;
    return `<li><button class="row" ${attr}>${this._trail(d.way)}<span>${label && `<small>${label}</small>`}<b>${this._len(d.distance, 1)}</b><small>${when}</small></span><em>${used}</em></button></li>`;
  }

  _chargeRow(c, attr, label = "") {
    const when = [this._ago(c.date), esc(this._placeName(c.name, true)), `${c.from ?? "?"}\u00a0→\u00a0${c.to ?? "?"}\u00a0%`].join(", ");
    return `<li><button class="row" ${attr}>${this._shape(c)}<span>${label && `<small>${label}</small>`}<b>${this._n(c.energy, 1)}\u00a0kWh</b><small>${when}</small></span><em>${c.cost == null ? "" : this._money(c.cost)}</em></button></li>`;
  }

  _lists() {
    const $ = (x) => this._$(x), t = this._t, { drives, charges } = this._stats;
    $("last").innerHTML = (drives.length ? this._driveRow(drives[0], 'data-k="drive"', t.lastDrive) : "") + (charges.length ? this._chargeRow(charges[0], 'data-k="charge"', t.lastCharge) : "");
    for (const [id, box, rows, draw] of [["dl", "lD", drives, (d, i) => this._driveRow(d, `data-i="${i}"`)], ["cl", "lC", charges, (c, i) => this._chargeRow(c, `data-i="${i}"`)]]) {
      const most = this._rows[id], rest = rows.length - most;
      $(box).hidden = !rows.length;
      $(id).innerHTML = rows.slice(0, most).map(draw).join("");
      $(`${id}M`).hidden = rest <= 0;
      $(`${id}M`).textContent = t.more(rest);
    }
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
    $("sTempT").textContent = t.tempH(more >= 10 ? more : 0);
    const about = t.tempP(t.one[len], t.tempA(edge(best.temp), top(best.temp + 5), wh(best)), more >= 10 ? t.tempB(edge(cold.temp), top(cold.temp + 5), wh(cold)) : "");
    const max = Math.max(...rows.map((r) => r.consumption));
    $("tc").classList.toggle("many", rows.length > 9);
    $("tc").innerHTML = rows.map((r) => `<div class="${r.distance < 100 ? "weak" : ""}" title="${this._len(r.distance)}"><em>${wh(r)}</em><i style="height:${r.consumption / max * 82}%;background:${tempColor(r.temp)}"></i><span>${edge(r.temp)}</span></div>`).join("");
    $("sTempW").textContent = `${about} ` + t.tempN(this._units.temperature === "F" ? 9 : 5, `°${this._units.temperature}`) + (rows.some((r) => r.distance < 100) ? t.tempF(this._len(100)) : "");
  }

  _months(id) {
    const $ = (x) => this._$(x), t = this._t, rows = this._stats.months;
    const parts = id === "md" ? { km: (m) => [[(m.distance || 0) * this._k, "tail"]], wh: (m) => [[Math.max(0, m.consumption || 0) / this._k, "lamp"]] }
      : { eur: (m) => [[m.cost || 0, "turn"]], kwh: (m) => [[m.dc || 0, "turn"], [m.ac || 0, "port"]] };
    const sum = (m, k) => parts[k](m).reduce((a, x) => a + x[0], 0), keys = Object.keys(parts).filter((k) => rows.some((m) => sum(m, k) > 0));
    $(id === "md" ? "mD" : "mC").hidden = !keys.length;
    if (!keys.length) return;
    const key = keys.includes(this._keys[id]) ? this._keys[id] : keys[0], max = Math.max(...rows.map((m) => sum(m, key)));
    $(`${id}C`).classList.toggle("many", rows.length > 9);
    $(`${id}C`).innerHTML = rows.map((m) => `<div><em>${sum(m, key) ? this._n(sum(m, key)) : ""}</em>${parts[key](m).filter((p) => p[0] > 0).map(([v, c]) => `<i style="height:${v / max * 82}%;background:var(--${c})"></i>`).join("")}<span>${this._monthName(m.month, "short").replace(".", "")}</span></div>`).join("");
    $(`${id}K`).innerHTML = keys.map((k) => `<button data-k="${k}" aria-pressed="${k === key}">${t.keys[k]}</button>`).join("");
    if (id === "mc") $("mcN").textContent = key === "kwh" ? t.monthE : "";
  }

  _charging() {
    const $ = (x) => this._$(x), t = this._t, { facts: f, places, curve } = this._stats, kwh = (e) => `${this._n(e)} kWh`;
    $("sCharge").hidden = $("sPrice").hidden = !f.charges;
    $("curve").hidden = !f.charges || curve.length < 8;
    if (!f.charges) return;
    const priced = places.filter((p) => p.priced > 0).map((p) => ({ ...p, price: p.cost / p.priced }));
    const per = f.cost && !f.unpriced && f.distance ? t.per100(this._money(f.cost / (f.distance * this._k) * 100), this._units.length) : "";
    $("eur").textContent = f.cost ? this._money(f.cost) : kwh(f.energy);
    $("eurP").textContent = (f.cost ? t.forKwh(kwh(f.energy), per) : t.inTotal) + (f.unpriced ? `.${t.unpriced(f.unpriced)}` : "");
    $("sPriceW").textContent = t.priceW;
    const max = Math.max(...priced.map((p) => p.price), 0.01), min = Math.min(...priced.map((p) => p.price), max);
    $("op").innerHTML = places.slice(0, 7).map((p) => {
      const price = p.priced > 0 ? p.cost / p.priced : null;
      return `<div><p><b>${esc(this._placeName(p.name))}</b><b>${price == null ? t.noPrice : this._money(price)}</b></p>${price == null ? "" : `<i style="width:${Math.max(1, price / max * 100)}%;color:${priceColor(max > min ? (price - min) / (max - min) : 0)}"></i>`}<small>${t.inCharges(kwh(p.energy), this._n(p.charges))}</small></div>`;
    }).join("");
    if (curve.length < 8) return;
    const mean = smooth(curve, "mean"), low = curve.map((c, i) => [c.level, mean[i]]).filter((c) => c[0] >= 5 && c[0] <= 20).map((c) => c[1]);
    const at80 = curve.findIndex((c) => c.level >= 79 && c.level <= 81), ratio = low.length > 4 && at80 >= 0 ? low.reduce((a, b) => a + b, 0) / low.length / mean[at80] : 0;
    const top = curve.reduce((a, c) => (c.best > a.best ? c : a));
    $("curveT").textContent = t.curveT(ratio >= 1.5 ? this._n(Math.round(ratio)) : "");
    $("curveW").textContent = t.curveP(this._n(top.best), top.level);
  }

  _battery() {
    const $ = (x) => this._$(x), t = this._t, { weeks, battery: b, facts: f } = this._stats, known = weeks.length >= 3 && !!b.now;
    for (const id of ["sBatt", "sRange", "battF"]) $(id).hidden = !known;
    $("noB").hidden = known;
    if (!known) return;
    const months = Math.round(b.days / 30.4), usable = b.efficiency && b.now * b.efficiency, rows = [];
    $("full").textContent = this._len(b.now);
    $("fullP").textContent = b.days >= 60 && b.start ? `${t.rangeFull}, ${t.kept((1 - b.now / b.start) * 100, months)}` : t.rangeFull;
    if (usable) rows.push([t.usable, `${this._n(usable, 1)}\u00a0kWh`], [t.cycles, this._n(f.energy / usable)]);
    if (b.loss >= 0.1) rows.push([t.idle, this._len(b.loss, 1)]);
    this._spec("battF", rows);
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
        [[curve.map((c) => [c.level, c.best]), "beam", 2], [curve.map((c, i) => [c.level, mean[i]]), "turn", 3]],
        (i) => `${curve[i].level} %: ${this._n(mean[i])} kW, max. ${this._n(curve[i].best)}`);
      $("cu").setAttribute("aria-label", $("curveW").textContent);
    }
    if (weeks.length >= 3) {
      const y = weeks.map((w) => w.range * this._k), lo = Math.min(...y), hi = Math.max(...y), step = niceStep(Math.max(hi - lo, 8), 2);
      const from = Math.floor((lo - step * 0.2) / step) * step, to = Math.ceil((hi + step * 0.2) / step) * step, ticks = [], months = [];
      for (let v = from; v <= to + 0.01; v += step) ticks.push([v, this._n(v)]);
      weeks.forEach((w, i) => { const m = w.week.slice(0, 7); if (months.at(-1)?.[2] !== m) months.push([i, this._monthName(m, "short").replace(".", ""), m]); });
      const every = Math.ceil(months.length / 5), u = this._units.length;
      this._plot($("ra"), [0, weeks.length - 1], [from, to], months.filter((_, i) => i % every === 0), ticks, [[y.map((v, i) => [i, v]), "lamp", 3]],
        (i) => `${this._day(`${weeks[i].week}T12:00:00Z`)}: ${this._n(y[i])} ${u}`, [0, y.length - 1].map((i) => [i, y[i], `${this._n(y[i])} ${u}`]));
      $("sRangeW").textContent = this._t.battW(this._n(from), `${this._n(to)}\u00a0${u}`);
      $("ra").setAttribute("aria-label", `${$("full").textContent} ${$("fullP").textContent}`);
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
      + ends.map(([i, v, s], j) => `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="var(--lamp)"/><text class="hot" x="${x(i) + (j ? 4 : 0)}" y="${y(v) + (j && ends[1][1] < ends[0][1] ? 24 : -12)}" text-anchor="${j ? "end" : "start"}">${s}</text>`).join("");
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
    for (const [size, alpha] of [[5.5, 0.1], [1.3, 1]]) {
      for (const q of lines) {
        const k = Math.min(1, Math.log2(q[4] + 1) / Math.min(6, often));
        g.strokeStyle = heat(k, size > 2 ? alpha : 0.5 + k / 2);
        g.lineWidth = size * z * (size > 2 ? 1 : 0.75 + k * 0.7);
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
        const lines = usual ? [[usual, "beam", 2], [bySoc, "turn", 3]] : [[bySoc, charge.dc ? "turn" : "port", 3]];
        const X = [bySoc[0][0], bySoc.at(-1)[0]], y = power(Math.max(...lines.flatMap(([d]) => d.map((q) => q[1])))), step = niceStep(X[1] - X[0], 5), x = [];
        for (let v = Math.ceil(X[0] / step) * step; v <= X[1]; v += step) x.push([v, `${v}\u00a0%`]);
        this._plot(svg, X, [0, y.at(-1)[0]], x, y, lines, (i) => `${bySoc[i][0]}\u00a0%: ${kw(bySoc[i][1])}`);
      },
      time: () => {
        // As many labels as fit beside each other.
        const room = Math.max(2, Math.floor(svg.clientWidth / 72)), end = Math.max(1, last.seconds / 60), y = power(Math.max(...points.map((p) => p.power), 1)), x = [];
        const step = [1, 2, 5, 10, 15, 30, 60, 120, 240, 480, 1440].find((s) => end / s <= room) || Math.ceil(end / room), hours = step >= 60;
        for (let v = 0; v <= end; v += step) x.push([v, hours ? `${this._n(v / 60)}\u00a0h` : `${v}\u00a0min`]);
        this._plot(svg, [0, end], [0, y.at(-1)[0]], x, y, [[points.map((p) => [p.seconds / 60, p.power]), charge.dc ? "turn" : "port", 3]],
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
