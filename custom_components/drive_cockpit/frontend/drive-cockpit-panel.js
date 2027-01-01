// Drive Cockpit. Copyright (C) 2026 Dennis1402. SPDX-License-Identifier: AGPL-3.0-or-later

const BASE = new URL(".", import.meta.url).href;
const DAY = 864e5;
// TeslaMate's trademark policy wants this sentence word for word, in every language.
const DISCLAIMER = "This project is an unofficial community tool and is not affiliated with, endorsed by, or supported by the official TeslaMate project.";

const TEXT = {
  de: {
    menu: "Menü öffnen",
    states: { driving: "Fährt", charging: "Lädt", updating: "Update läuft", online: "Wach", asleep: "Schläft", offline: "Offline" }, lost: "Keine Verbindung",
    seen: (t) => `Stand ${t}`, today: "heute", yesterday: "gestern", at: (d) => `am ${d}`,
    inside: "innen", outside: "draußen", fl: "vorn links", fr: "vorn rechts", rl: "hinten links", rr: "hinten rechts",
    range: "Reichweite", added: "geladen", tyres: "Reifendruck", low: "Akku niedrig", odo: "Kilometerstand", software: "Software",
    avgSince: (m) => `im Schnitt seit ${m}`, reach: "kommst du damit noch",
    avgL: "im Schnitt", bestL: "Bestwert", rare: "selten", often: "oft", thisL: "diese Ladung", yoursL: "dein Schnitt am Schnelllader", tempC: (u, d) => `Wh/${u} je Außentemperatur in ${d}`,
    show: "Lichtshow", car: "Dein Auto bei Nacht", battery: (p) => `Akku ${p} Prozent`,
    long: { km: "Kilometer", mi: "Meilen" }, one: { km: "Kilometer", mi: "Meile" },
    tabs: { now: "Jetzt", drive: "Fahrten", charge: "Laden", batt: "Akku" }, views: "Ansichten", why: "Was heißt das?",
    lastDrive: "Letzte Fahrt", lastCharge: "Letzte Ladung", soFar: (m) => `${m} bisher`,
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
    forKwh: (e, p) => `für ${e}${p ? `, das sind ${p}` : ""}`, inTotal: "insgesamt geladen", inAll: (n, p) => `in ${n} ${n === "1" ? "Ladung" : "Ladungen"}${p ? `, das sind ${p}` : ""}`,
    flowT: "Von der Säule in den Akku", drawn: "aus der Säule", arrived: "im Akku", lossIs: (e, p) => `${e} Verlust, das sind ${p}`, lossOf: (p) => `${p} Verlust`,
    flowW: "Beim Laden wird ein Teil des Stroms zu Wärme. Wie viel aus der Säule kam, errechnet TeslaMate aus den Werten des Autos. Deine Rechnung kann leicht davon abweichen.", flowX: " Ladungen ohne brauchbaren Wert zählen hier nicht mit.",
    slowLoss: "Verlust beim langsamen Laden", fastLoss: "Verlust am Schnelllader", perKwh: "pro kWh",
    monthW: "Ohne Verluste beim Stehen und Laden.", monthE: "Grün ist AC (langsames Laden), Gelb DC (Schnelllader), Grau der Verlust. Die Prozente sind Anteile an der geladenen Energie.",
    withLoss: (v) => `≈\u00a0${v} mit Ladeverlust`,
    withStandby: (v) => `≈\u00a0${v} mit Ladeverlust und Standverbrauch`,
    per100: (c, u) => `${c} pro 100 ${u}`,
    unpriced: (n) => ` ${n === 1 ? "Eine Ladung hat" : `${n} Ladungen haben`} in TeslaMate noch keinen Preis.`,
    priceT: "Preis pro kWh", priceW: "Gerechnet mit dem Strom aus der Säule, also mit dem, was du bezahlst. Fehlt dieser Wert, zählt die Energie im Akku.", noPrice: "ohne Preis", inCharges: (e, n) => `${e} in ${n} ${n === 1 ? "Ladung" : "Ladungen"}`,
    fast: "Andere Schnelllader", other: "Andere Orte",
    curveT: (n) => (n ? `Unter 20\u00a0% lädt er rund ${n}-mal so schnell wie bei 80\u00a0%` : "Ladeleistung am Schnelllader"),
    curveP: (k, l) => `Leistung am Schnelllader nach Akkustand. Gelb ist der geglättete Durchschnitt, die helle Linie der Bestwert mit ${k} kW bei ${l}\u00a0%.`,
    rangeFull: "mit vollem Akku", kept: (p, m) => (p >= 0.5 ? `${fmtPct(p, "de")}\u00a0% weniger als vor ${m} ${m === 1 ? "Monat" : "Monaten"}` : `seit ${m} ${m === 1 ? "Monat" : "Monaten"} stabil`),
    battT: "Reichweite Woche für Woche", battW: (a, b) => `Hochgerechnet auf voll geladen, aus deinen Ladungen. Die Achse zeigt nur ${a} bis ${b}, sonst wäre die Veränderung kaum zu sehen.`,
    usable: "Nutzbar, geschätzt", idle: "Verlust pro Tag im Stand", cycles: "Volle Ladungen bisher", noBatt: "Dafür braucht es Ladedaten aus mindestens drei Wochen.", noDrives: "Hier erscheinen deine Fahrten, sobald TeslaMate die erste aufgezeichnet hat.", noCharges: "Hier erscheinen deine Ladungen, sobald TeslaMate die erste aufgezeichnet hat.",
    openDrive: "Strecke zeigen", map: "Karte", line: "Linie", close: "Schließen", noRoute: "Zu dieser Fahrt gibt es keine Punkte.", topSpeed: "Spitze",
    openCharge: "Ladekurve zeigen", bySoc: "Nach Akkustand", byTime: "Nach Zeit", noCurve: "Zu dieser Ladung gibt es keine Messwerte.", fastOne: "Schnelllader", otherOne: "Anderer Ort",
    curveSoc: "Ladeleistung in kW nach Akkustand.", curveTime: "Ladeleistung in kW im Verlauf der Ladung.",
    peak: "höchste Leistung", mean: "im Schnitt", gained: "Reichweite dazu", outsideT: "draußen",
    photo: "Foto", photoT: "Foto von deinem Auto",
    photoP: "Am besten ist das ganze Auto im Bild, von der Seite oder schräg. Das Foto bleibt in deinem Home Assistant. Aufnahmeort und Datum werden entfernt.",
    pickPhoto: "Foto auswählen", otherPhoto: "Anderes Foto", adjust: "Lichter und Beschriftung ändern", remove: "Foto entfernen", removeAsk: "Wirklich entfernen?",
    crop: "Zieh das Bild, bis das Auto gut sitzt.", zoom: "Größe", dim: "Abdunkeln", next: "Weiter", back: "Zurück", save: "Speichern", saving: "Speichert …",
    marks: { front: "Scheinwerfer", tail: "Rücklichter", inside: "Innen", outside: "Draußen", fl: "Rad vorn links", fr: "Rad vorn rechts", rl: "Rad hinten links", rr: "Rad hinten rechts" },
    markP: (m) => ({ front: "Tipp auf jeden Scheinwerfer, den man sieht.", tail: "Tipp auf jedes Rücklicht, das man sieht.", inside: "Tipp dorthin, wo die Innentemperatur hinzeigen soll.", outside: "Tipp dorthin, wo die Außentemperatur hinzeigen soll." })[m] || "Tipp auf das Rad. Dort steht dann der Reifendruck.",
    markX: " Noch mal antippen entfernt den Punkt.", glow: "Lichtgröße",
    photoBad: "Dieses Bild lässt sich hier nicht öffnen. Nimm ein JPEG oder PNG.", photoFail: "Das Speichern hat nicht geklappt. Versuch es noch einmal.",
    foot: "Drive Cockpit liest deine TeslaMate-Datenbank und ändert nichts daran. Kein Produkt von Tesla.",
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
    range: "range", added: "added", tyres: "Tyre pressure", low: "Low battery", odo: "Odometer", software: "Software",
    avgSince: (m) => `average since ${m}`, reach: "left at that rate",
    avgL: "average", bestL: "best", rare: "rarely", often: "often", thisL: "this charge", yoursL: "your fast-charging average", tempC: (u, d) => `Wh/${u} by outside temperature in ${d}`,
    show: "Light show", car: "Your car at night", battery: (p) => `Battery ${p} percent`,
    long: { km: "kilometres", mi: "miles" }, one: { km: "kilometre", mi: "mile" },
    tabs: { now: "Now", drive: "Drives", charge: "Charging", batt: "Battery" }, views: "Views", why: "What does this mean?",
    lastDrive: "Last drive", lastCharge: "Last charge", soFar: (m) => `${m} so far`,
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
    forKwh: (e, p) => `for ${e}${p ? `, that is ${p}` : ""}`, inTotal: "charged in total", inAll: (n, p) => `in ${n} ${n === "1" ? "charge" : "charges"}${p ? `, that is ${p}` : ""}`,
    flowT: "From the charger to the battery", drawn: "from the charger", arrived: "in the battery", lossIs: (e, p) => `${e} lost, that is ${p}`, lossOf: (p) => `${p} lost`,
    flowW: "Charging turns some of the energy into heat. TeslaMate works out how much came from the charger from what the car reports. Your bill may differ slightly.", flowX: " Charges without a usable value are not counted here.",
    slowLoss: "Lost when charging slowly", fastLoss: "Lost at fast chargers", perKwh: "per kWh",
    monthW: "Without losses while parked or charging.", monthE: "Green is AC (slow charging), yellow DC (fast charging), grey is lost. The percentages are shares of the energy charged.",
    withLoss: (v) => `≈\u00a0${v} with charging loss`,
    withStandby: (v) => `≈\u00a0${v} with charging loss and standby use`,
    per100: (c, u) => `${c} per 100 ${u}`,
    unpriced: (n) => ` ${n === 1 ? "One charge has" : `${n} charges have`} no price in TeslaMate yet.`,
    priceT: "Price per kWh", priceW: "Based on the energy from the charger, which is what you pay for. If that value is missing, the energy in the battery counts.", noPrice: "no price", inCharges: (e, n) => `${e} in ${n} ${n === 1 ? "charge" : "charges"}`,
    fast: "Other fast chargers", other: "Other places",
    curveT: (n) => (n ? `Below 20% it charges about ${n} times as fast as at 80%` : "Power at the fast charger"),
    curveP: (k, l) => `Fast-charging power by battery level. Yellow is the smoothed average, the light line is the best with ${k} kW at ${l}%.`,
    rangeFull: "with a full battery", kept: (p, m) => (p >= 0.5 ? `${fmtPct(p, "en")}% less than ${m} ${m === 1 ? "month" : "months"} ago` : `stable for ${m} ${m === 1 ? "month" : "months"}`),
    battT: "Range week by week", battW: (a, b) => `Projected to a full charge, from your charges. The axis only shows ${a} to ${b}, or the change would be hard to see.`,
    usable: "Usable, estimated", idle: "Lost per day parked", cycles: "Full charges so far", noBatt: "This needs charging data from at least three weeks.", noDrives: "Your drives appear here as soon as TeslaMate has recorded the first one.", noCharges: "Your charges appear here as soon as TeslaMate has recorded the first one.",
    openDrive: "Show route", map: "Map", line: "Line", close: "Close", noRoute: "This drive has no recorded points.", topSpeed: "top speed",
    openCharge: "Show charging curve", bySoc: "By battery level", byTime: "By time", noCurve: "This charge has no recorded values.", fastOne: "Fast charger", otherOne: "Other place",
    curveSoc: "Charging power in kW by battery level.", curveTime: "Charging power in kW over the course of the charge.",
    peak: "peak power", mean: "on average", gained: "range added", outsideT: "outside",
    photo: "Photo", photoT: "Photo of your car",
    photoP: "It works best with the whole car in view, from the side or at an angle. The photo stays in your Home Assistant. Its location and date are removed.",
    pickPhoto: "Choose a photo", otherPhoto: "Another photo", adjust: "Change lights and labels", remove: "Remove photo", removeAsk: "Really remove it?",
    crop: "Drag the picture until the car sits well.", zoom: "Size", dim: "Darken", next: "Next", back: "Back", save: "Save", saving: "Saving …",
    marks: { front: "Headlights", tail: "Tail lights", inside: "Inside", outside: "Outside", fl: "Wheel front left", fr: "Wheel front right", rl: "Wheel rear left", rr: "Wheel rear right" },
    markP: (m) => ({ front: "Tap every headlight you can see.", tail: "Tap every tail light you can see.", inside: "Tap where the inside temperature should point.", outside: "Tap where the outside temperature should point." })[m] || "Tap the wheel. Its tyre pressure will stand there.",
    markX: " Tap a point again to remove it.", glow: "Light size",
    photoBad: "This picture cannot be opened here. Use a JPEG or PNG.", photoFail: "Saving did not work. Try again.",
    foot: "Drive Cockpit reads your TeslaMate database and never changes it. Not a product of Tesla.",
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
// A number with its unit (or currency sign) set smaller, as the percent sign beside the battery is.
const units = (text) => esc(text).replace(/\s*[^\d\s.,'’−–\-&#;]+/g, '<span class="u">$&</span>');

// Lights on and off, in milliseconds: [time, front, rear]
const SHOW = [[0, 1, 1], [70, 0, 1], [100, 0, 0], [1430, 1, 0], [2630, 1, 1], [2970, 0, 1], [3270, 0, 0], [3530, 1, 0], [3830, 1, 1], [4170, 0, 1], [4470, 0, 0], [4730, 1, 0], [5030, 1, 1], [5400, 0, 1], [5750, 0, 0]];
const HELLO = [[0, 1, 0], [1100, 1, 1], [2300, 0, 1], [3000, 0, 0]];

// Shown until the owner adds a photo. Drawn for this project, no real model.
const DRAWN = {
  ratio: 1600 / 900,
  pins: { inside: [50, 5], outside: [76, 12], fl: [23, 88], rl: [71, 88] },
  base: `<svg viewBox="0 0 1600 900" aria-hidden="true"><defs>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d8178"/><stop offset=".3" stop-color="#3b4b44"/><stop offset=".62" stop-color="#24312c"/><stop offset="1" stop-color="#1b2824"/></linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#27352f"/><stop offset=".45" stop-color="#0b110f"/><stop offset="1" stop-color="#1a2521"/></linearGradient>
    <linearGradient id="r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d5e6ee" stop-opacity="0"/><stop offset=".45" stop-color="#d5e6ee" stop-opacity=".85"/><stop offset="1" stop-color="#d5e6ee" stop-opacity="0"/></linearGradient>
    <radialGradient id="s"><stop offset="0" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <radialGradient id="m"><stop offset="0" stop-color="#1d2823"/><stop offset="1" stop-color="#0d1412"/></radialGradient></defs>
    <ellipse cx="800" cy="470" rx="800" ry="420" fill="url(#m)"/><ellipse cx="800" cy="742" rx="720" ry="42" fill="url(#s)"/>
    <path d="M186 640C176 590 180 540 206 506C300 456 420 424 548 408C650 326 760 268 884 254C1040 242 1180 300 1300 396C1350 404 1392 414 1408 436C1428 490 1432 590 1418 644C1414 664 1398 672 1370 674L1344 674A148 148 0 0 0 1048 674L574 676A148 148 0 0 0 278 676L226 674C200 670 190 660 186 640Z" fill="url(#b)"/>
    <path d="M186 640C176 590 180 540 206 506C300 456 420 424 548 408C650 326 760 268 884 254C1040 242 1180 300 1300 396C1350 404 1392 414 1408 436C1428 490 1432 590 1418 644C1414 664 1398 672 1370 674L1344 674A148 148 0 0 0 1048 674L574 676A148 148 0 0 0 278 676L226 674C200 670 190 660 186 640Z" fill="none" stroke="#d5e6ee" stroke-opacity=".2" stroke-width="5"/>
    <path d="M590 410C684 336 780 290 884 280C1010 272 1130 316 1226 390C1180 404 1130 410 1070 412L620 422C596 424 580 420 590 410Z" fill="url(#g)"/>
    <path d="M872 280L858 416M1090 326L1106 410" stroke="#2c3a34" stroke-width="12" fill="none"/>
    <path d="M206 506C300 456 420 424 548 408C650 326 760 268 884 254C1040 242 1180 300 1300 396C1350 404 1392 414 1408 436" stroke="url(#r)" stroke-width="5" fill="none"/>
    <path d="M250 520C520 470 960 466 1390 482" stroke="#8fa39a" stroke-opacity=".35" stroke-width="3" fill="none"/>
    <path d="M592 430C584 520 596 610 624 664M862 420C866 510 866 600 858 672M1112 412C1112 470 1084 520 1056 552" stroke="#0b110f" stroke-opacity=".8" stroke-width="3" fill="none"/>
    <path d="M790 478h54M1036 474h54" stroke="#0b110f" stroke-width="7" stroke-linecap="round"/>
    <path d="M212 512C240 494 280 482 322 476C312 496 276 510 214 522Z" fill="#4b5f58"/><path d="M1322 420C1356 420 1392 428 1406 444L1410 466C1380 452 1348 442 1322 438Z" fill="#6b241b"/>
    ${[426, 1196].map((x) => `<circle cx="${x}" cy="664" r="116" fill="#070b0a"/><circle cx="${x}" cy="664" r="84" fill="#19231f" stroke="#55675f" stroke-width="4"/>${[0, 72, 144, 216, 288].map((a) => `<path d="M${x - 9} 646L${x - 17} 586H${x + 17}L${x + 9} 646Z" fill="#41524b" transform="rotate(${a} ${x} 664)"/>`).join("")}<circle cx="${x}" cy="664" r="18" fill="#55675f"/>`).join("")}</svg>`,
  front: `<svg viewBox="0 0 1600 900" aria-hidden="true"><defs><radialGradient id="f"><stop offset="0" stop-color="#eaf5fa" stop-opacity=".85"/><stop offset=".25" stop-color="#d5e6ee" stop-opacity=".3"/><stop offset="1" stop-color="#d5e6ee" stop-opacity="0"/></radialGradient><filter id="z" x="-.3" y="-.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation="16"/></filter><linearGradient id="k" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#d5e6ee" stop-opacity=".5"/><stop offset="1" stop-color="#d5e6ee" stop-opacity="0"/></linearGradient></defs>
    <g filter="url(#z)"><path d="M224 504L30 470V700L214 532Z" fill="url(#k)"/></g><ellipse cx="236" cy="502" rx="230" ry="150" fill="url(#f)"/><path d="M212 512C240 494 280 482 322 476C312 496 276 510 214 522Z" fill="#fff"/></svg>`,
  tail: `<svg viewBox="0 0 1600 900" aria-hidden="true"><defs><radialGradient id="t"><stop offset="0" stop-color="#ff4b38" stop-opacity=".9"/><stop offset=".3" stop-color="#ff4b38" stop-opacity=".32"/><stop offset="1" stop-color="#ff4b38" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="1392" cy="446" rx="250" ry="180" fill="url(#t)"/><path d="M1322 420C1356 420 1392 428 1406 444L1410 466C1380 452 1348 442 1322 438Z" fill="#ff8a74"/></svg>`,
};

const CSS = `
:host{display:block;min-height:100vh;background:#0f1113;color-scheme:dark;--ground:#0f1113;--tray:#1a1d20;--rule:#2b2f33;--night:#0d1212;--ink:#f3f5f6;--dim:#a4abb1;--red:#ff4b38;--beam:#d5e6ee;--tail:#ff7566;--port:#2bd0a6;--turn:#ffc24a;--lamp:#6cc2ff}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
/* One dark ground for every view. Colour is kept for numbers and charts: tail light, charge port, turn signal, headlight. */
.app{--tone:var(--turn);position:relative;isolation:isolate;display:flex;flex-direction:column;background:var(--ground);min-height:100vh}
.app[data-tab=drive]{--tone:var(--tail)}.app[data-tab=charge]{--tone:var(--port)}.app[data-tab=batt]{--tone:var(--lamp)}
.app{color:var(--ink);font:400 16px/1.45 "Drive Cockpit Saira",system-ui,sans-serif;-webkit-text-size-adjust:100%;--pad:18px;--foot:max(env(safe-area-inset-bottom,0px),var(--safe-area-inset-bottom,0px));--top:max(env(safe-area-inset-top,0px),var(--safe-area-inset-top,0px))}
h1,h2,h3,p,dl,dd{margin:0}b{font-weight:600}h2{font-size:21px;line-height:1.2;font-weight:600}h3{font-size:21px;line-height:1.25;font-weight:600}
button{font:500 16px/1 "Drive Cockpit Saira",system-ui,sans-serif;color:var(--ink);background:color-mix(in srgb,#fff 9%,transparent);border:0;min-height:44px;padding:0 18px;border-radius:22px;cursor:pointer}
button:hover{background:color-mix(in srgb,#fff 15%,transparent)}button:focus-visible{outline:3px solid var(--beam);outline-offset:2px}button{transition:background-color .16s ease,color .16s ease,transform .12s ease}button:active{transform:scale(.98)}
.main{background:var(--ink);color:var(--night);font-weight:600}.main:disabled{opacity:.6;cursor:default}.main:hover{background:#fff}
.x{width:44px;padding:0;flex:none}.x svg{width:24px;height:24px;display:block;margin:auto}
.seg{display:inline-flex;flex-wrap:wrap;gap:2px;padding:3px;border-radius:24px;background:color-mix(in srgb,#fff 8%,transparent);width:fit-content;max-width:100%}.seg button{background:none;min-height:44px;border-radius:22px;color:var(--dim)}.seg button:hover{color:var(--ink)}.seg button[aria-pressed=true],.chips button[aria-pressed=true]{background:var(--ink);color:var(--night)}
.dim,.note{color:var(--dim)}.note{font-size:15px}.ctl{display:flex;flex-wrap:wrap;gap:10px}
/* the car */
.cock{container-type:inline-size;position:relative;overflow:clip}
.head{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:calc(16px + var(--top)) var(--pad) 0}
.who{display:flex;gap:10px;align-items:flex-start}.menu{padding:0;width:44px;flex:none;background:none;margin:-3px 0 0 -10px}.menu svg{width:24px;height:24px;margin:auto;display:block}
.head h1{font-size:36px;line-height:1.05;font-weight:600;letter-spacing:-.01em}.head p{color:var(--dim);margin-top:2px}
.state{text-align:right}.state strong{display:block;font-weight:600;font-size:18px;line-height:1.2}.state span{color:var(--dim)}
/* what the car does, as a small lamp beside the word */
.state strong[data-state]:not([data-state=""])::before{content:"";display:inline-block;width:9px;height:9px;margin:0 8px 1px 0;border-radius:50%;background:var(--dot,var(--dim));box-shadow:0 0 10px 1px var(--dot,transparent)}
.state [data-state=charging]{--dot:var(--port)}.state [data-state=driving]{--dot:var(--lamp)}.state [data-state=online]{--dot:var(--beam)}.state [data-state=updating]{--dot:var(--turn)}.state [data-state=offline],.state [data-state=lost]{--dot:var(--tail)}.state [data-state=charging]::before{animation:pulse 2.6s ease-in-out infinite}
.pick{position:relative;z-index:3;margin:12px var(--pad) 0}
/* The picture fills the width, but never takes more than its share of a low screen. */
.cock{--cap:48svh}.wide .cock{--cap:calc(100svh - 330px)}@media (max-height:520px){.app:not(.wide) .cock{--cap:40svh}}
.car{--w:min(122cqw,calc(var(--cap)*var(--ratio)));position:relative;width:var(--w);margin:-34px 0 0 calc((100cqw - var(--w))*.41);aspect-ratio:var(--ratio);cursor:pointer}.car.drawn{--w:min(112cqw,calc(var(--cap)*var(--ratio)));margin:10px 0 0 calc((100cqw - var(--w))*.5)}.car.own{--w:min(100cqw,calc(var(--cap)*var(--ratio)));margin:0 auto}.car:empty{display:none}
.car img,.car svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.car.fade .pic{-webkit-mask:linear-gradient(90deg,#0000,#000 12% 88%,#0000),linear-gradient(#0000,#000 14% 78%,#0000);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,#0000,#000 12% 88%,#0000),linear-gradient(#0000,#000 14% 78%,#0000);mask-composite:intersect}
.pic{position:absolute;inset:0}.lamp{position:absolute;inset:0;opacity:0;transition:opacity 70ms linear}.lamp.lit{mix-blend-mode:screen}
.charging .tail{animation:pulse 2.6s ease-in-out infinite}@keyframes pulse{0%,100%{opacity:.25}50%{opacity:1}}
.pin{position:absolute;font-size:13px;line-height:1.25;color:#cbd2d7;white-space:nowrap;padding-left:8px;text-shadow:0 0 6px rgba(0,0,0,.9),0 1px 2px rgba(0,0,0,.85)}.pin b{display:block;color:var(--ink);font-size:17px}
.pin::before{content:"";position:absolute;left:0;width:1px;height:calc(100% + var(--l,4cqw));background:rgba(238,243,239,.55)}.up::before{bottom:0}.dn::before{top:0}
.pin::after{content:"";position:absolute;left:-1.5px;width:4px;height:4px;border-radius:50%;background:rgba(238,243,239,.9)}.pin.up::after{bottom:calc(100% + var(--l,4cqw) - 2px)}.pin.dn::after{top:calc(100% + var(--l,4cqw) - 2px)}.pin.flip::after{left:auto;right:-1.5px}
.pin.tip{--l:4cqw}.pin.tip.up{transform:translateY(var(--l))}.pin.tip.dn{transform:translateY(calc(-100% - var(--l)))}
.pin.flip{padding:0 8px 0 0;text-align:right}.pin.flip::before{left:auto;right:0}.pin.tip.flip.up{transform:translate(-100%,var(--l))}.pin.tip.flip.dn{transform:translate(-100%,calc(-100% - var(--l)))}
.read{position:relative;z-index:3;margin-top:calc(-1*min(7cqw,var(--cap)*.065));padding:0 var(--pad) 28px}.drawn+.read{margin-top:22px}.car-ctl{margin-top:18px}.car-ctl button{font-size:15px}
@media (max-height:520px){.app:not(.wide) .pct{font-size:44px}.app:not(.wide) .capsule{height:76px}.app:not(.wide) .mine{margin-top:12px}.app:not(.wide) .mine b{font-size:19px}.app:not(.wide) .read{padding-bottom:24px}}
/* phone held sideways: the car and its battery sit side by side */
@media (max-height:520px) and (min-width:560px){
.app:not(.wide)[data-tab=now] .cock{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:auto auto 1fr;--cap:calc(100svh - 166px)}
.app:not(.wide)[data-tab=now] .head{grid-area:1/1/2/3;padding-top:calc(10px + var(--top))}
.app:not(.wide)[data-tab=now] .car{grid-area:2/1/4/2;align-self:start;width:min(100% - var(--pad),var(--cap)*var(--ratio));margin:0 auto}
.app:not(.wide)[data-tab=now] .pick{grid-area:2/2/3/3;justify-self:start;margin:8px var(--pad) 0 8px}
.app:not(.wide)[data-tab=now] .read{grid-area:3/2/4/3;align-self:center;margin-top:0;padding:0 var(--pad) 0 8px}
}
.rng em{display:block;font-style:normal;font-weight:600;color:var(--tail)}.read.low .pct{color:var(--tail)}.read.low .pct small{color:inherit}
.pct,.huge{font-weight:500;font-stretch:82%;letter-spacing:-.035em;font-variant-numeric:tabular-nums}.pct{font-size:56px;line-height:1}.pct small{font-size:.4em;font-weight:400;margin-left:.08em;letter-spacing:0;color:var(--dim)}
.rng{color:var(--dim);line-height:1.2;font-size:14px}.rng b{display:block;font-size:28px;line-height:1.1;color:var(--ink)}.bare .capsule{display:none}
/* the battery is one capsule: the level fills it, percentage and range stand inside. The words are there twice,
   light on the dark ground and dark where the fill is under them, and both copies are cut at the same edge. */
.capsule{--level:0%;position:relative;height:96px;border-radius:28px;overflow:hidden;background:rgba(213,230,238,.09)}
.capsule>i{position:absolute;inset:0 auto 0 0;width:var(--level);background:linear-gradient(90deg,#3d8fe0,#9bd6ff);overflow:hidden;transition:width .8s}
.capsule>div{position:absolute;inset:0;display:flex;align-items:center;gap:18px;padding:0 24px;white-space:nowrap}
.capsule>.ink{color:var(--ground);clip-path:inset(0 calc(100% - var(--level)) 0 0);transition:clip-path .8s}
.capsule>.ink :is(.pct,.pct small,.rng,.rng b,.rng em){color:inherit}
@container (max-width:360px){.capsule>div{gap:12px;padding:0 18px}.capsule .pct{font-size:48px}}
/* nearly empty, the edge of the fill would cut the number in two: a tint of red instead, under words of one colour */
.read.low .capsule>i{background:rgba(255,87,66,.25)}.read.low .capsule>.ink{display:none}.read.low .capsule .rng em{color:#ffa094}
.charging .capsule>i{background:linear-gradient(90deg,#1c9c7c,#8af2d3)}
.charging .capsule>i::after{content:"";position:absolute;inset:0;width:34%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:run 2.2s linear infinite}@keyframes run{from{transform:translateX(-100%)}to{transform:translateX(300%)}}
/* what the car needs over all drives, and how far the battery gets with that */
.mine{display:flex;justify-content:space-between;gap:16px;margin-top:18px;color:var(--dim);font-size:14px;line-height:1.3}.mine p+p{text-align:right}.mine span{display:block;text-wrap:balance}.mine b{display:block;color:var(--ink);font-size:22px;line-height:1.2;font-weight:600;font-variant-numeric:tabular-nums}
/* away from "now" on a phone, the header carries the capsule in small */
.state .chip{--level:0%;position:relative;display:inline-block;width:66px;height:26px;border-radius:9px;overflow:hidden;background:rgba(213,230,238,.14);vertical-align:middle;font-size:15px;line-height:26px;text-align:center}
.chip>i{position:absolute;inset:0 auto 0 0;width:var(--level);background:linear-gradient(90deg,#3d8fe0,#9bd6ff)}
.state .chip>span{position:absolute;inset:0;color:var(--ink)}.state .chip>span+span{color:var(--ground);clip-path:inset(0 calc(100% - var(--level)) 0 0)}
.chip.low>i{background:linear-gradient(90deg,#e2503f,#ff8a78)}.charging .chip>i{background:linear-gradient(90deg,#1c9c7c,#8af2d3)}
/* the views */
.panes{container-type:inline-size;position:relative;padding:0 var(--pad) 30px}.pane{display:grid;grid-template-columns:minmax(0,1fr);gap:42px;padding-top:28px}#p-now{padding-top:0}.wide #p-now{padding-top:28px}.pane:focus{outline:0}
.pane:not([hidden]){animation:show .24s ease-out}@keyframes show{from{opacity:0;transform:translateY(6px)}}
/* on a tablet held upright, the text keeps a readable width */
.app:not(.wide) :is(.head,.read){width:100%;max-width:calc(640px + var(--pad)*2);margin-inline:auto}.app:not(.wide) .panes>*{max-width:640px;margin-inline:auto}
.block>.top{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:46px}.block>.top+*{margin-top:8px}.block>.note{margin-bottom:12px}
.why{width:44px;padding:0;flex:none;background:none;color:var(--dim);margin-right:-8px}.why span{display:block;width:26px;height:26px;margin:auto;border-radius:50%;font-size:14px;line-height:26px;background:color-mix(in srgb,#fff 11%,transparent)}.why:hover{background:none}.why:hover span{color:var(--ink)}.why[aria-expanded=true] span{background:var(--ink);color:var(--night)}
.huge{font-size:clamp(60px,18.500cqw,96px);line-height:.92;color:var(--tone)}.huge+p{margin-top:12px;font-size:17px}.huge .u{font-size:.52em;font-weight:400;letter-spacing:0;opacity:.75}
.trail{width:calc(100% + var(--pad)*2);margin-left:calc(var(--pad)*-1);height:auto;display:block}
/* Only what you can tap sits in a box. Everything else is set apart by a line. */
.list,.last li{background:var(--tray);border-radius:24px}.list,.last{list-style:none;margin:0;padding:0}.list{padding:4px 18px}.list li+li,.spec div,.op>div{border-top:1px solid var(--rule)}
.list li:has(.row:active),.last li:has(.row:active){background:color-mix(in srgb,#fff 8%,var(--tray))}@media (hover:hover){.last li:hover{background:color-mix(in srgb,#fff 4%,var(--tray))}}
.last{display:grid;gap:12px}.last .row{padding:14px 18px;border-radius:24px}
.row{display:grid;grid-template-columns:60px minmax(0,1fr) auto;gap:0 14px;align-items:center;width:100%;min-height:80px;padding:12px 0;background:none;border-radius:12px;text-align:left;font-weight:400;line-height:1.35}
.row:hover{background:none}.list .row{width:calc(100% + 20px);margin-inline:-10px;padding-inline:10px}@media (hover:hover){.list .row:hover{background:color-mix(in srgb,#fff 5%,transparent)}}
.row svg{width:60px;height:60px;display:block;overflow:visible}.row b{font-size:21px;line-height:1.25}.row small{display:block;font-size:14px;color:var(--dim)}.row>span{overflow-wrap:anywhere}.row>em{font-style:normal;font-size:17px;text-align:right;white-space:nowrap}
.row.c{grid-template-columns:minmax(0,1fr) auto;align-items:start}.row.c>em{font-weight:500;line-height:1.55}.row.c>em small{font-weight:400}.row.c svg{grid-column:1/-1;width:100%;height:40px;margin:12px 0 4px}
/* a charge with no curve worth drawing: its part of the battery, as a strip */
.row.c .span{grid-column:1/-1;position:relative;height:8px;margin:14px 0 8px;border-radius:4px;background:rgba(213,230,238,.13)}.span i{position:absolute;top:0;bottom:0;border-radius:4px;background:linear-gradient(90deg,#14614f,#2bd0a6 60%,#a9f5de);box-shadow:0 0 14px rgba(43,208,166,.4)}.span.dc i{background:linear-gradient(90deg,#7a5312,#ffc24a 60%,#ffe9b8);box-shadow:0 0 14px rgba(255,194,74,.35)}
.more{width:100%;margin-top:10px}
/* this month beside the one before */
.sums{display:grid;grid-template-columns:1fr 1fr}.sums div{padding:14px 0 16px;border-top:1px solid var(--rule)}.sums div:nth-child(even){padding-left:18px;border-left:1px solid var(--rule)}.sums dt{color:var(--dim);font-size:15px}.sums dd{font-size:28px;line-height:1.15;font-weight:500;font-stretch:88%;letter-spacing:-.015em;white-space:nowrap}.sums small{display:block;font-size:14px;font-weight:400;font-stretch:100%;letter-spacing:0;color:var(--dim);margin-top:5px;white-space:nowrap}.sums .u{font-size:.65em;font-weight:400;letter-spacing:0;color:inherit;opacity:.8}.sums .c0{color:var(--tail)}.sums .c1{color:var(--port)}.sums .c2{color:var(--turn)}.sums .c3{color:var(--lamp)}
.spec div{display:flex;justify-content:space-between;gap:16px;padding:13px 0;align-items:baseline}.spec dt{color:var(--dim)}.spec dd{font-weight:600;text-align:right}.spec small{display:block;font-weight:400;color:var(--dim);font-size:14px}.spec:empty{display:none}
/* the four tyres, as seen from above */
.tyres{display:grid;grid-template-columns:minmax(0,1fr) 92px minmax(0,1fr);grid-template-areas:"fl car fr" "rl car rr";gap:26px 18px;align-items:center}.tyres p{color:var(--dim);font-size:14px;line-height:1.35}.tyres b{display:block;color:var(--ink);font-size:26px;line-height:1.15;font-weight:500;font-stretch:88%;letter-spacing:-.01em}
.tyres [data-w$=l]{text-align:right}.tyres [data-w=fl]{grid-area:fl}.tyres [data-w=fr]{grid-area:fr}.tyres [data-w=rl]{grid-area:rl}.tyres [data-w=rr]{grid-area:rr}.tyres svg{grid-area:car;width:92px;height:150px}
/* what a colour or a line stands for, where it is used */
.legend{display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;margin:0;font-size:13px;color:var(--dim)}.legend span{display:inline-flex;align-items:center;gap:7px}.legend i{width:14px;height:3px;border-radius:2px;background:var(--c)}.legend .ramp{width:96px;height:6px;border-radius:3px}#cvL{justify-content:center;margin:2px 0 6px}.cap{color:var(--dim);font-size:14px}
.keys{flex:none;flex-wrap:nowrap}.keys button{padding:0 15px;font-size:15px}.keys button[aria-pressed=true]{background:color-mix(in srgb,var(--tone) 24%,var(--ground));color:var(--ink);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tone) 45%,transparent)}
.foot{font-size:14px;color:var(--dim);margin-top:44px}.foot span{display:block;margin-top:8px}.msg{padding-top:34px;max-width:60ch}.msg button{margin-top:16px}
/* from the charger to the battery: as wide as the energy is much */
.flow .ends{display:flex;justify-content:space-between;gap:16px;color:var(--dim)}.flow .ends span+span{text-align:right}.flow b{display:block;color:var(--ink);font-size:28px;line-height:1.15;font-weight:500;font-stretch:88%;letter-spacing:-.015em}
.pipe{position:relative;height:104px;margin-top:14px;animation:pour .9s cubic-bezier(.3,.7,.2,1) backwards}.pipe svg{position:absolute;inset:0;width:100%;height:100%}.pipe i{position:absolute;inset:0 0 auto;border-radius:14px;background:linear-gradient(90deg,#14614f,#2bd0a6 60%,#a9f5de)}
.flow .loss{color:var(--turn);text-align:right;margin-top:6px}#flow{margin-top:10px}#flow+.spec{margin-top:20px}@keyframes pour{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
/* the bar floats above the page, or stands on top beside the car */
.tabs{position:sticky;z-index:4;bottom:calc(12px + var(--foot));margin:auto auto calc(12px + var(--foot));width:min(420px,calc(100% - 24px));display:grid;grid-template-columns:repeat(4,1fr);padding:5px;border-radius:32px;background:color-mix(in srgb,color-mix(in srgb,#fff 10%,var(--ground)) 88%,transparent);-webkit-backdrop-filter:blur(24px) saturate(1.7);backdrop-filter:blur(24px) saturate(1.7);box-shadow:0 12px 34px rgba(0,0,0,.5),inset 0 0 0 1px color-mix(in srgb,#fff 10%,transparent)}
.tabs::before{content:"";position:absolute;inset:5px auto 5px 5px;width:calc((100% - 10px)/4);border-radius:27px;background:color-mix(in srgb,var(--tone) 24%,transparent);transform:translateX(calc(var(--at,0)*100%));transition:transform .34s cubic-bezier(.3,1.25,.5,1),background .3s}
.tabs button:nth-child(1){--tone:var(--turn)}.tabs button:nth-child(2){--tone:var(--tail)}.tabs button:nth-child(3){--tone:var(--port)}.tabs button:nth-child(4){--tone:var(--lamp)}.tabs button svg{color:var(--tone);opacity:.75}.tabs button[aria-selected=true] svg{opacity:1}
.tabs button{position:relative;background:none;border-radius:27px;min-height:54px;padding:6px 0 5px;font-size:13px;color:var(--dim);display:grid;justify-items:center;gap:4px;align-content:center}.tabs svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tabs button:hover,.tabs button[aria-selected=true]{color:var(--ink)}.tabs button[aria-selected=true]{font-weight:600}.tabs button:focus-visible{outline-offset:-3px}
/* phone: away from "now" the car makes room */
.app:not(.wide):not([data-tab=now]) .cock{position:sticky;top:0;z-index:3;background:color-mix(in srgb,var(--ground) 88%,transparent);-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);box-shadow:0 12px 16px -4px var(--ground)}
/* the page fades out under the floating bar instead of running past it */
.app:not(.wide) .tabs{box-shadow:0 12px 34px rgba(0,0,0,.5),0 30px 30px 22px var(--ground),inset 0 0 0 1px color-mix(in srgb,#fff 10%,transparent)}
/* that shadow is too soft at the screen edge: under the lower half of the bar the ground closes for good */
.floor{order:1;position:sticky;bottom:0;z-index:3;height:calc(var(--foot) + 44px);margin-top:calc(-44px - var(--foot));background:linear-gradient(#0000,var(--ground) 32px);pointer-events:none}.wide .floor{display:none}
.app:not(.wide):not([data-tab=now]) :is(.pick,.car,.read,.head p){display:none}.app:not(.wide):not([data-tab=now]) .head{align-items:center;min-height:calc(60px + var(--top));padding-top:calc(8px + var(--top));padding-bottom:8px}.app:not(.wide):not([data-tab=now]) .head h1{font-size:23px}.app:not(.wide):not([data-tab=now]) .who{align-items:center}.app:not(.wide):not([data-tab=now]) .menu{margin-top:0}
.app:not(.wide):not([data-tab=now]) .state{display:flex;gap:8px;align-items:baseline}
/* a narrow phone has no room for name and state side by side: the state gets its own line */
@container (max-width:480px){.app:not(.wide)[data-tab=now] .head{flex-direction:column;align-items:stretch;gap:4px}.app:not(.wide)[data-tab=now] .state{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px;text-align:left}.app:not(.wide)[data-tab=now] .head:has(.menu:not([hidden])) .state{padding-left:44px}}
/* computer: the car stays, the views scroll beside it */
.wide{--pad:36px;--ground:#14181b;--tray:#1e2326;--rule:#30363a;background:var(--night)}.wide .page{display:grid;grid-template-columns:minmax(400px,43%) minmax(0,1fr);align-items:start}
.wide .cock{position:sticky;top:0;height:100vh;display:flex;flex-direction:column}.wide .head{padding-top:30px}.wide .head h1{font-size:44px}.wide .car{flex:none;margin-top:auto}.wide .car.drawn{margin-top:auto}.wide .read{margin-bottom:auto;padding-bottom:30px}.wide .cock{overflow:hidden auto;scrollbar-width:none}.wide .ctl.car-ctl{margin-top:28px}
.wide .panes{isolation:isolate;overflow:clip;border-radius:36px 0 0 36px;background:var(--ground);transition:background .3s;min-height:100vh;padding:0 clamp(28px,5cqw,64px) 60px}.wide .panes>*{max-width:760px;margin-inline:auto}.wide .trail{width:100%;margin-left:0}
.wide .tabs{top:18px;bottom:auto;width:min(538px,100%);margin:18px auto 14px;grid-template-columns:repeat(4,minmax(0,1fr))}.wide .tabs button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0;font-size:16px}.wide .tabs svg{width:21px;height:21px}
@container (max-width:500px){.wide .tabs button{display:grid;gap:3px;min-height:52px;font-size:13px}}
@container (max-width:350px){.sums dd,.flow b{font-size:24px}.sums div:nth-child(even){padding-left:14px}.keys button{padding:0 12px}}
@container (min-width:640px){.last{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}.last li{display:grid}.last .row:not(.c){grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;align-items:start}.last .row:not(.c)>svg{grid-row:1/-1;align-self:center;width:104px;height:104px}.last .row:not(.c)>em{grid-column:2;align-self:start;text-align:left;margin-top:6px}.sums{grid-template-columns:repeat(4,1fr)}.sums div+div{padding-left:18px;border-left:1px solid var(--rule)}.sums dd{font-size:26px}}
.fig{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:16px 18px}.fig p{color:var(--dim);line-height:1.35}.fig b{display:block;font-size:26px;line-height:1.1;font-weight:500;font-stretch:88%;letter-spacing:-.01em;color:var(--ink)}
/* columns: tap one to read it */
.read1{color:var(--dim)}.read1 b{font-size:34px;line-height:1.1;font-weight:500;font-stretch:88%;letter-spacing:-.02em;color:var(--ink);margin-right:10px}
.cols{position:relative;display:flex;align-items:flex-end;gap:clamp(4px,1cqw,12px);height:226px}
.cols>*{flex:1;max-width:130px;display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center;font-size:14px;line-height:1.2}.cols .weak i{opacity:.55;border:1px dashed rgba(243,245,246,.7)}
.cols button{background:none;padding:0;border-radius:8px;font-weight:400;min-height:0}.cols button i{background:color-mix(in srgb,var(--c) 66%,var(--ground))}.cols button:hover i{background:color-mix(in srgb,var(--c) 80%,var(--ground))}.cols button[aria-pressed=true] i{background:var(--c);box-shadow:0 0 16px color-mix(in srgb,var(--c) 35%,transparent)}.cols button[aria-pressed=true] span{color:var(--ink);font-weight:600}
/* the usual month, as a line across the columns */
.cols>.avg{position:absolute;left:0;right:0;max-width:none;height:0;display:block;border-top:1px dashed rgba(243,245,246,.5);pointer-events:none}.usual{display:flex;align-items:center;gap:8px;margin-top:4px;font-size:14px}.usual i{flex:none;width:18px;border-top:1px dashed rgba(243,245,246,.6)}.usual.wall{margin-top:0}.usual.wall i{visibility:hidden}
.block>.cols{margin-top:16px}.cols+.note{margin-top:14px}.cols i{display:block;border-radius:7px 7px 3px 3px;margin-top:6px;transition:height .45s cubic-bezier(.3,.8,.3,1),background-color .2s}.cols i+i{margin-top:2px;border-radius:3px}.cols span{color:var(--dim);margin-top:9px;font-size:13px;height:16px;line-height:16px}.cols em{font-weight:600;font-style:normal;font-stretch:85%}
.cols i[data-s]{display:flex;align-items:center;justify-content:center;font-style:normal}.cols i b{position:relative;z-index:1;padding:1px 0;background:inherit;font-size:11px;line-height:1;font-stretch:85%;color:var(--ground)}.cols i small{font-size:.8em;font-weight:500}.cols{container:cols/inline-size}@container cols (max-width:340px){.cols i b.all small{display:none}}
.mix{display:flex;gap:18px;margin-top:6px;font-size:15px;color:var(--ink)}.mix span{display:inline-flex;align-items:center;gap:7px}.mix i{width:10px;height:10px;border-radius:3px;background:var(--c)}
.cols.many{gap:4px}.cols.many>*{font-size:12px}.cols.many span{font-size:12px}
.op div{padding:14px 0 13px}.op p{display:flex;justify-content:space-between;gap:12px}.op p b:first-child{overflow-wrap:anywhere}.op p b+b{white-space:nowrap}.op small{display:block;color:var(--dim);font-size:14px}.op p small+small{text-align:right;white-space:nowrap}
.op i{display:block;height:8px;border-radius:4px;margin:9px 0 8px;background:linear-gradient(90deg,color-mix(in srgb,currentColor 45%,var(--tray)),currentColor)}
.plot{display:block;width:100%;font-size:13px;touch-action:pan-y}.plot text{fill:var(--dim)}.plot .hot{fill:var(--ink);font-weight:600;font-size:15px}.panes .plot .hot{paint-order:stroke;stroke:var(--ground);stroke-width:4px}
dialog{width:min(900px,100vw);max-width:none;max-height:none;height:min(760px,100dvh);margin:auto;padding:0;border:0;border-radius:30px;background:#1a1d20;color:var(--ink);font:400 16px/1.5 "Drive Cockpit Saira",system-ui,sans-serif}dialog::backdrop{background:rgba(3,6,5,.62);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.dlg .note{font-size:14px;margin:0}.dlg{display:flex;flex-direction:column;height:100%;padding:20px 20px calc(22px + env(safe-area-inset-bottom,0px));gap:14px}.dlg header{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.dlg .way{flex:1;min-height:0;position:relative;border-radius:20px;overflow:hidden;background:var(--night)}#dlg.fit{height:fit-content;max-height:100dvh}.fit .dlg{height:auto;max-height:100dvh;overflow-y:auto}.fit .way{flex:none;background:none;overflow:visible;border-radius:0}.fit .way:empty{display:none}.fit .plot{margin:0}.way canvas,.way ha-map{position:absolute;inset:0;width:100%;height:100%;display:block}
@media (max-width:700px){dialog{width:100vw;margin:auto 0 0;height:min(760px,94dvh);border-radius:30px 30px 0 0}#dlg.fit,#ed{max-height:94dvh}.fit .dlg{max-height:94dvh}dialog[open]{animation:rise .32s cubic-bezier(.2,.8,.2,1)}}@keyframes rise{from{transform:translateY(64px);opacity:0}}
.stage{position:relative;overflow:hidden;border-radius:18px;background:var(--night);width:min(100%,calc((100dvh - 350px) * 1.2197));min-width:min(100%,260px);aspect-ratio:1610/1320;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none;flex:none}
.stage canvas{position:absolute;inset:0;width:100%;height:100%}.stage.crop{cursor:grab}.stage.mark{cursor:crosshair}.stage:focus-visible{outline:3px solid var(--beam);outline-offset:2px}
.dot{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 1px #000a,inset 0 0 0 1px #000a;pointer-events:none}.dot.off{opacity:.45}.dot span{position:absolute;left:50%;top:26px;transform:translateX(-50%);font-size:13px;font-style:normal;line-height:18px;white-space:nowrap;text-shadow:0 0 4px #000,0 0 4px #000}
.edit{overflow-y:auto;height:auto;max-height:100%}#ed{height:fit-content;max-height:100dvh}@media (max-width:700px){#ed{max-height:94dvh}}.edit .ctl{margin:0}.edit .note{margin:0}.edit label{display:grid;grid-template-columns:96px 1fr;gap:12px;align-items:center;min-height:36px;font-size:15px}
.edit input[type=range]{width:100%;height:28px;margin:0;accent-color:var(--beam)}.chips{display:flex;flex-wrap:wrap;gap:6px}.chips button{padding:0 14px;font-size:15px}.edit .ctl .end{margin-left:auto}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;

const ICONS = {
  now: '<path d="M4.600 17H3.400c-.5 0-.9-.4-.9-.9v-2.300c0-1 .7-1.800 1.700-2l2.900-.5 2.300-2.900c.6-.7 1.400-1.100 2.300-1.100h3.100c.9 0 1.800.5 2.300 1.200l2 2.900 1.300.4c.7.2 1.100.8 1.100 1.500v2.800c0 .5-.4.9-.9.900h-1.200M9.400 17h5.200"/><circle cx="7" cy="17" r="2.300"/><circle cx="17" cy="17" r="2.300"/>',
  drive: '<circle cx="6" cy="18.500" r="2.200"/><circle cx="18" cy="5.500" r="2.200"/><path d="M8.500 18.500H15a3.300 3.300 0 0 0 0-6.600H9.200a3.200 3.200 0 0 1 0-6.400h6"/>',
  charge: '<path d="M13 3 6 13.500h5L10.500 21 18 10.500h-5.300z"/>',
  batt: '<rect x="3" y="7.500" width="16" height="9.500" rx="2"/><path d="M21.500 10.800v3M6.500 10.800v3M10 10.800v3"/>',
};
const CROSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6.500 6.500 11 11m0-11-11 11"/></svg>';
// The car from above, nose up, with its own front and rear lights.
const ABOVE = `<svg viewBox="0 0 92 150" aria-hidden="true"><g fill="#465055">${[[3, 26], [75, 26], [3, 100], [75, 100]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="28" rx="6"/>`).join("")}</g>
  <path d="M46 4C28 4 15 14 13 34L11 122C11 137 26 146 46 146S81 137 81 122L79 34C77 14 64 4 46 4Z" fill="var(--tray)" stroke="var(--beam)" stroke-opacity=".3" stroke-width="1.500"/>
  <path d="M22 50C30 43 62 43 70 50L65 66H27Z" fill="var(--beam)" fill-opacity=".14"/><path d="M27 108H65L67 119C57 126 35 126 25 119Z" fill="var(--beam)" fill-opacity=".1"/><path d="M27 70H65V104H27Z" fill="var(--beam)" fill-opacity=".05"/>
  <path d="M24 14Q30 10 36 9M68 14Q62 10 56 9" stroke="var(--beam)" stroke-width="2.500" stroke-linecap="round" fill="none"/><path d="M22 141H34M58 141H70" stroke="var(--red)" stroke-width="2.500" stroke-linecap="round"/></svg>`;
const WHEELS = ["fl", "fr", "rl", "rr"];
const ramp = (colors) => `<i class="ramp" style="background:linear-gradient(90deg,${colors.join(",")})"></i>`;
const block = (id, title, body, why = "", keys = "") => `<section class="block" id="${id}"><div class="top"><h2 id="${id}T">${title}</h2>${keys ? `<div class="seg keys" id="${keys}"></div>` : ""}${why ? `<button class="why" aria-expanded="false" aria-controls="${id}W" aria-label="${why}"><span aria-hidden="true">?</span></button>` : ""}</div>${why ? `<p class="note" id="${id}W" hidden></p>` : ""}${body}</section>`;

const HTML = (t) => `<style>${CSS}</style><div class="app" id="app" data-tab="now"><div class="page">
<header class="cock" id="hero">
  <div class="head"><div class="who"><button class="menu" id="menu" aria-label="${t.menu}" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><div><h1 id="name">&nbsp;</h1><p id="model"></p></div></div>
    <div class="state" aria-live="polite"><strong id="st"></strong><span id="st2"></span></div></div>
  <div class="pick seg" id="cars" hidden></div>
  <div class="car" id="car" role="img" aria-label="${t.car}"></div>
  <div class="read" id="read" hidden>
    <div class="capsule" id="bat" role="group"><i id="fill" aria-hidden="true"></i>
      <div id="light"><div class="pct"><span id="pc"></span><small>%</small></div><p class="rng"><b id="rg"></b><span id="rg2"></span><em id="warn" hidden>${t.low}</em></p></div>
      <div class="ink" id="ink" aria-hidden="true"></div></div>
    <div class="mine" id="mine" hidden><p><b id="mineC"></b><span id="mineCL"></span></p><p id="mineR"><b></b><span>${t.reach}</span></p></div>
    <div class="ctl car-ctl" id="ctl"><button id="show">${t.show}</button><button id="photo" hidden>${t.photo}</button></div></div>
</header>
<div class="panes" id="panes">
<div class="msg" id="msg" hidden><p id="msgt"></p><button id="retry">${t.retry}</button></div>
<main id="main" hidden>
<div class="pane" id="p-now" role="tabpanel" aria-labelledby="t-now" tabindex="-1"><p class="note" id="noN" hidden>${t.noData}</p><ul class="last" id="last"></ul><section class="block" id="sNow"><div class="top"><h2 id="sNowT"></h2></div><dl class="sums" id="sums"></dl></section>
  <section class="block" id="sTyres" hidden><div class="top"><h2>${t.tyres}</h2></div><div class="tyres" id="tyres">${WHEELS.map((w) => `<p data-w="${w}"><b></b>${t[w]}</p>`).join("")}${ABOVE}</div></section>
  <dl class="spec" id="nt"></dl></div>
<div class="pane" id="p-drive" role="tabpanel" aria-labelledby="t-drive" tabindex="-1" hidden><p class="note" id="noD" hidden>${t.noDrives}</p>
  <section class="block" id="sMap"><p class="huge" id="km"></p><p class="dim" id="kmP"></p><canvas class="trail" id="cv" role="img" aria-label="${t.trackA}" hidden></canvas><p class="legend" id="cvL" hidden><span>${t.rare}</span>${ramp(HEAT.map((c) => `rgb(${c})`))}<span>${t.often}</span></p><dl class="spec" id="facts"></dl></section>
  ${block("lD", t.drivesT, '<ul class="list" id="dl"></ul><button class="more" id="dlM"></button>')}
  ${block("mD", t.monthsT, '<p class="read1" id="mdR" aria-live="polite"></p><div class="cols" id="mdC"></div>', "", "mdK")}
  ${block("sTemp", "", '<p class="cap" id="tcap"></p><div class="cols" id="tc"></div>', t.why)}</div>
<div class="pane" id="p-charge" role="tabpanel" aria-labelledby="t-charge" tabindex="-1" hidden><p class="note" id="noC" hidden>${t.noCharges}</p>
  <section class="block" id="sCharge"><p class="huge" id="eur"></p><p class="dim" id="eurP"></p></section>
  ${block("sFlow", t.flowT, '<div id="flow"></div><dl class="spec" id="flowF"></dl>', t.why)}
  ${block("lC", t.chargesT, '<ul class="list" id="cl"></ul><button class="more" id="clM"></button>')}
  ${block("sPrice", t.priceT, '<div class="op" id="op"></div>', t.why)}
  ${block("mC", t.monthsT, '<p class="read1" id="mcR" aria-live="polite"></p><div class="cols" id="mcC"></div><p class="note" id="mcN"></p>', "", "mcK")}
  ${block("curve", "", `<p class="legend" id="cuL"><span><i style="--c:var(--turn)"></i>${t.avgL}</span><span><i style="--c:var(--beam)"></i>${t.bestL}</span></p><svg class="plot" id="cu" height="260" role="img"></svg>`, t.why)}</div>
<div class="pane" id="p-batt" role="tabpanel" aria-labelledby="t-batt" tabindex="-1" hidden><p class="note" id="noB" hidden>${t.noBatt}</p>
  <section class="block" id="sBatt"><p class="huge" id="full"></p><p class="dim" id="fullP"></p></section>
  ${block("sRange", t.battT, '<svg class="plot" id="ra" height="240" role="img"></svg>', t.why)}
  <dl class="spec" id="battF"></dl></div>
</main>
<p class="foot">${t.foot}<span lang="en">${DISCLAIMER}</span></p></div></div>
<nav class="tabs" id="tabs" role="tablist" aria-label="${t.views}">${Object.keys(t.tabs).map((k) => `<button role="tab" id="t-${k}" data-tab="${k}" aria-controls="p-${k}" aria-selected="${k === "now"}" tabindex="${k === "now" ? 0 : -1}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>${t.tabs[k]}</button>`).join("")}</nav><div class="floor" aria-hidden="true"></div></div>
<dialog id="dlg" aria-labelledby="dt"><div class="dlg"><header><div><h3 id="dt"></h3><p class="note" id="ds" style="margin:2px 0 0"></p></div><button class="x" id="dc" aria-label="${t.close}">${CROSS}</button></header><div class="seg" id="view" hidden></div><div class="way" id="way"></div><p class="legend" id="spl" hidden></p><p class="note" id="dn"></p><div id="fl" hidden></div><div class="fig" id="df" hidden></div></div></dialog>
<dialog id="ed" aria-labelledby="et"><div class="dlg edit"><header><h3 id="et">${t.photoT}</h3><button class="x" id="ec" aria-label="${t.close}">${CROSS}</button></header><div id="eb" style="display:contents"></div><p class="note" id="ex" role="alert" hidden></p></div>
<input type="file" id="ef" accept="image/*" hidden></dialog>`;

// From cold blue through a plain grey at a comfortable 17 °C to warm orange.
const TEMP_COLORS = [[-10, 79, 143, 247], [2, 116, 172, 235], [17, 176, 188, 194], [27, 255, 184, 90], [35, 255, 108, 80]];
const tempColor = (v) => {
  const at = Math.min(35, Math.max(-10, v));
  const i = TEMP_COLORS.findIndex((c, k) => k > 0 && at <= c[0]), [a, b] = [TEMP_COLORS[i - 1], TEMP_COLORS[i]];
  const f = (at - a[0]) / (b[0] - a[0]);
  return `rgb(${[1, 2, 3].map((k) => Math.round(a[k] + (b[k] - a[k]) * f)).join(",")})`;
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
const priceColor = (f) => { const [a, b, m] = f < 0.5 ? [[43, 208, 166], [255, 180, 66], f * 2] : [[255, 180, 66], [255, 104, 84], f * 2 - 1]; return `rgb(${a.map((v, c) => Math.round(v + (b[c] - v) * m)).join(",")})`; };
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
    this._month = {};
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
      style.textContent = `@font-face{font-family:"Drive Cockpit Saira";font-weight:100 900;font-stretch:50% 125%;font-display:swap;src:url(${BASE}saira.woff2) format("woff2")}`;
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
    for (const id of ["md", "mc"]) $(`${id}C`).onclick = (e) => { const b = e.target.closest("button"); if (b) { this._month[id] = b.dataset.m; this._months(id); this.shadowRoot.querySelector(`#${id}C [data-m="${b.dataset.m}"]`).focus({ preventScroll: true }); } };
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
  _dur(m) { return m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}\u00a0h`; }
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
    this._status();
  }

  _go(tab) {
    if (tab === this._tab) { this.scrollIntoView({ behavior: this._calm ? "auto" : "smooth" }); return; }
    this._tab = tab;
    this._$("app").dataset.tab = tab;
    this._$("tabs").style.setProperty("--at", Object.keys(this._t.tabs).indexOf(tab));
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
    this._month = {};
    $("st").textContent = $("st2").textContent = $("st").dataset.state = "";
    $("cvL").hidden = $("sTyres").hidden = true;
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
    const level = small && v.battery != null, st = this._$("st");
    st.dataset.state = level ? "" : v.state;
    if (level) {
      // The capsule in small, its words twice like the large one.
      const words = `${Number(v.battery)}\u00a0%`, low = v.battery < 15 ? " low" : "";
      st.innerHTML = `<span class="chip${low}" style="--level:${Number(v.battery)}%"><i></i><span>${words}</span><span aria-hidden="true">${words}</span></span>`;
    } else st.textContent = state;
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
    const low = v.battery != null && v.battery < 15 && v.state !== "charging";
    $("read").classList.toggle("low", low);
    $("warn").hidden = !low;
    this._mine();
    if (v.battery == null) return;
    $("pc").textContent = v.battery;
    $("bat").style.setProperty("--level", `${v.battery}%`);
    $("bat").setAttribute("aria-label", t.battery(v.battery));
    const added = v.state === "charging" && v.added != null;
    $("rg").textContent = v.range == null ? "" : this._len(v.range);
    $("rg2").textContent = v.range == null ? "" : added ? `+${this._n(v.added, 1)} kWh ${t.added}` : t.range;
    // The same words again in dark, seen where the fill lies under them.
    $("ink").replaceChildren(...[...$("light").children].map((e) => e.cloneNode(true)));
    for (const e of $("ink").querySelectorAll("[id]")) e.removeAttribute("id");

    const values = {};
    if (v.inside != null) values.inside = this._temp(v.inside, 1);
    if (v.outside != null) values.outside = this._temp(v.outside, 1);
    for (const w of WHEELS) if (v.tyres?.[w]) values[w] = this._tyre(v.tyres[w]);
    $("sTyres").hidden = !WHEELS.some((w) => values[w]);
    for (const w of WHEELS) this.shadowRoot.querySelector(`#tyres [data-w="${w}"] b`).textContent = values[w] || "–";
    const pinned = Object.keys(values).filter((k) => this._pins[k]);
    const tips = this._car.scene?.tips, below = (y) => y > 50 || (tips && y < 18);
    $("pins").innerHTML = pinned.map((k) => `<span class="pin ${below(this._pins[k][1]) ? "up" : "dn"} ${tips ? "tip" : ""} ${tips && this._pins[k][0] > 72 ? "flip" : ""}" style="left:${this._pins[k][0]}%;top:${this._pins[k][1]}%"><b>${values[k]}</b>${t[k]}</span>`).join("");
    const rest = Object.keys(values).filter((k) => !pinned.includes(k) && !WHEELS.includes(k));
    const spec = rest.map((k) => [t[k][0].toUpperCase() + t[k].slice(1), values[k]]);
    if (v.odometer) spec.push([t.odo, this._len(v.odometer)]);
    if (v.version) spec.push([t.software, esc(v.version)]);
    this._spec("nt", spec);
  }

  // What the car needed on average over all drives, and how far the battery gets with that.
  // The energy left is the range the car shows times its efficiency, the same way a drive's energy is worked out.
  _mine() {
    const $ = (x) => this._$(x), t = this._t, v = this._live, f = this._stats?.facts;
    const known = v?.battery != null && f?.consumption > 0 && f.distance >= 100;
    $("mine").hidden = !known;
    if (!known) return;
    $("mineC").textContent = `${this._n(f.consumption / this._k)}\u00a0Wh/${this._units.length}`;
    $("mineCL").textContent = t.avgSince(this._date(new Date(`${f.since}T12:00:00Z`), { month: "long", year: "numeric" }));
    const efficiency = this._stats.battery?.efficiency, far = v.range != null && efficiency > 0;
    $("mineR").hidden = !far;
    if (far) $("mineR").firstElementChild.textContent = `≈\u00a0${this._len(v.range * efficiency * 1000 / f.consumption)}`;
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
      $("km").innerHTML = units(this._len(f.distance));
      $("kmP").textContent = `${t.sinceM(this._date(new Date(`${f.since}T12:00:00Z`), { month: "long", year: "numeric" }))} ${t.inN(this._n(f.drives), this._n(f.hours))}`;
      const facts = [[t.longest, this._len(f.longest)], [t.top, this._speed(f.top_speed)]], up = Math.floor(f.ascent / 8849);
      if (f.ascent) facts.push([t.climbT, len === "mi" ? `${this._n(f.ascent * 3.28084)}\u00a0ft` : `${this._n(f.ascent)}\u00a0m`, up >= 2 ? t.everest(up) : ""]);
      if (f.coldest != null) facts.push([t.weather, `${this._n(this._deg(f.coldest))} ${t.to} ${this._temp(f.hottest)}`]);
      this._spec("facts", facts);
    }
    this._now();
    this._lists();
    this._mine();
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
    const name = (m) => this._monthName(m.month, "short").replace(".", ""), len = this._units.length;
    const rows = [
      [t.driven, (m) => m.distance && this._len(m.distance), 0], [t.charged, (m) => (m.ac || m.dc) && `${this._n((m.ac || 0) + (m.dc || 0))}\u00a0kWh`, 1],
      [t.paid, (m) => m.cost && this._money(m.cost), 2], [t.used, (m) => m.consumption > 0 && `${this._n(m.consumption / this._k)}\u00a0Wh/${len}`, 3],
    ].filter(([, get]) => get(month) || (before && get(before)));
    $("sNowT").textContent = this._sofar(month.month);
    $("sums").innerHTML = rows.map(([label, get, tone]) => `<div><dt>${label}</dt><dd class="c${tone}">${units(get(month) || "–")}${before ? `<small>${name(before)}\u00a0${get(before) || "–"}</small>` : ""}</dd></div>`).join("");
  }

  _running(key) {
    return new Intl.DateTimeFormat("en-CA", { timeZone: this._hass.config.time_zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).startsWith(key);
  }

  // The month with a hint if it is not over yet.
  _sofar(key) { return this._running(key) ? this._t.soFar(this._monthName(key)) : this._monthName(key); }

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

  // A fast charge shows how strong it was across the battery, any other where in the battery it happened.
  _shape(charge) {
    const points = charge.power;
    if (points.length < 2 || !points.some(([, kw]) => kw > 25)) {
      const from = charge.from ?? 0;
      return charge.to == null ? "" : `<span class="span${charge.dc ? " dc" : ""}" aria-hidden="true"><i style="left:${from}%;width:${Math.max(1, charge.to - from)}%"></i></span>`;
    }
    const y = (kw) => (31 - (Math.min(kw, 250) / 250) ** 0.38 * 29).toFixed(1), thin = 'vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"';
    const color = charge.dc ? "var(--turn)" : "var(--port)", line = points.map(([level, kw]) => `${level} ${y(kw)}`).join("L");
    return `<svg viewBox="0 0 100 32" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M0 31H100" stroke="#fff" stroke-opacity=".17" stroke-width="2" ${thin}/><path d="M${points[0][0]} 31L${line}V31Z" fill="${color}" fill-opacity=".26"/><path d="M${line}" stroke="${color}" stroke-width="2.500" ${thin}/></svg>`;
  }

  // How much of the energy reaches the battery. The bands are as thick as their share.
  _flow(id, drawn, added) {
    const t = this._t, kwh = (v) => `${this._n(v, v < 200 ? 1 : 0)}\u00a0kWh`, share = 1 - added / drawn, thick = 60 * (1 - share), lost = Math.max(2.5, 60 * share), end = 100 - lost;
    return `<div class="flow"><p class="ends"><span><b>${kwh(drawn)}</b>${t.drawn}</span><span><b>${kwh(added)}</b>${t.arrived}</span></p>
      <div class="pipe" aria-hidden="true"><svg viewBox="0 0 1000 104" preserveAspectRatio="none"><defs><linearGradient id="${id}L"><stop offset="0" stop-color="#1b7d65"/><stop offset=".45" stop-color="#8fca78"/><stop offset=".62" stop-color="#ffc24a"/><stop offset="1" stop-color="#ffc24a"/></linearGradient></defs>
      <path d="M40 ${thick - 14}H470C700 ${thick - 0.5} 720 ${end} 1000 ${end}V${end + lost}C700 ${end + lost} 680 ${thick + lost} 470 ${thick + lost}H40Z" fill="url(#${id}L)"/></svg><i style="height:${thick.toFixed(1)}px"></i></div>
      <p class="loss">${t.lossIs(kwh(drawn - added), this._pct(share))}</p></div>`;
  }

  _pct(share) { return `${this._n(share * 100, share < 0.03 ? 1 : 0)}${this._lang.startsWith("de") ? "\u00a0" : ""}%`; }

  _driveRow(d, attr, label = "") {
    const used = d.consumption ? `${this._n(d.consumption / this._k)}\u00a0Wh/${this._units.length}` : "", when = `${this._ago(d.date)}, ${this._dur(d.minutes)}`;
    return `<li><button class="row" ${attr}>${this._trail(d.way)}<span>${label && `<small>${label}</small>`}<b>${this._len(d.distance, 1)}</b><small>${when}</small></span><em>${used}</em></button></li>`;
  }

  _levels(c) { return c.from == null && c.to == null ? "" : `${c.from ?? "?"}\u00a0→\u00a0${c.to ?? "?"}\u00a0%`; }

  _chargeRow(c, attr, label = "") {
    const when = [this._ago(c.date), esc(this._placeName(c.name, true)), this._levels(c)].filter(Boolean).join(", ");
    return `<li><button class="row c" ${attr}><span>${label && `<small>${label}</small>`}<b>${this._n(c.energy, 1)}\u00a0kWh</b><small>${when}</small></span><em>${c.cost == null ? "" : `${this._money(c.cost)}<small>${this._money(c.cost / c.drawn)} ${this._t.perKwh}</small>`}</em>${this._shape(c)}</button></li>`;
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
    $("tcap").textContent = t.tempC(len, `°${this._units.temperature}`);
    $("tc").innerHTML = rows.map((r) => `<div class="${r.distance < 100 ? "weak" : ""}" title="${this._len(r.distance)}"><em>${wh(r)}</em><i style="height:${r.consumption / max * 76}%;background:${tempColor(r.temp)}"></i><span>${edge(r.temp)}</span></div>`).join("");
    $("sTempW").textContent = `${about} ` + t.tempN(this._units.temperature === "F" ? 9 : 5, `°${this._units.temperature}`) + (rows.some((r) => r.distance < 100) ? t.tempF(this._len(100)) : "");
  }

  _months(id) {
    const $ = (x) => this._$(x), t = this._t, rows = this._stats.months;
    const parts = id === "md" ? { km: (m) => [[(m.distance || 0) * this._k, "tail"]], wh: (m) => [[Math.max(0, m.consumption || 0) / this._k, "lamp"]] }
      : { eur: (m) => [[m.cost || 0, "turn"]], kwh: (m) => [[m.lost || 0, "dim"], [m.dc || 0, "turn"], [m.ac || 0, "port"]] };
    const say = { km: (m) => this._len(m.distance), wh: (m) => (m.consumption > 0 ? `${this._n(m.consumption / this._k)}\u00a0Wh/${this._units.length}` : "–"), eur: (m) => this._money(m.cost || 0), kwh: (m) => `${this._n((m.ac || 0) + (m.dc || 0))}\u00a0kWh` };
    const sum = (m, k) => parts[k](m).reduce((a, x) => a + x[0], 0), keys = Object.keys(parts).filter((k) => rows.some((m) => sum(m, k) > 0));
    $(id === "md" ? "mD" : "mC").hidden = !keys.length;
    if (!keys.length) return;
    const key = keys.includes(this._keys[id]) ? this._keys[id] : keys[0], max = Math.max(...rows.map((m) => sum(m, key)));
    const shown = rows.find((m) => m.month === this._month[id]) || rows.at(-1);
    // Charged energy by kind, in whole percent that add up to 100. Losses belong to neither.
    const share = (m) => { if (key !== "kwh" || !(m.ac || m.dc)) return null; const dc = Math.round((100 * (m.dc || 0)) / ((m.ac || 0) + (m.dc || 0))); return { port: 100 - dc, turn: dc }; };
    const pct = (v) => `${this._n(v)}${this._lang.startsWith("de") ? "\u00a0" : ""}%`, mix = share(shown);
    const legend = mix ? `<span class="mix">${[["port", "AC"], ["turn", "DC"]].map(([c, name]) => `<span><i style="--c:var(--${c})"></i>${name} ${pct(mix[c])}</span>`).join("")}</span>` : "";
    const more = key === "kwh" && shown.lost > 0 ? t.lossOf(`${this._n(shown.lost)}\u00a0kWh`) : "";
    // The usual month, from the months that are over, in the measure named above the columns. Consumption is a
    // ratio: all their energy over all the kilometres it was measured on, not the mean of the columns.
    const len = this._units.length, value = { km: (m) => (m.distance || 0) * this._k, wh: (m) => Math.max(0, m.consumption || 0) / this._k, eur: (m) => m.cost || 0, kwh: (m) => (m.ac || 0) + (m.dc || 0) };
    const past = rows.filter((m) => !this._running(m.month) && value[key](m) > 0), weight = key === "wh" ? (m) => m.counted : () => 1;
    const total = (of) => past.reduce((a, m) => a + of(m), 0);
    const usual = past.length > 1 ? total((m) => value[key](m) * weight(m)) / total(weight) : 0;
    // The same as it left the wall, with the charging loss of the picture under "Laden".
    const { slow, fast } = this._stats.flow, drawn = slow.drawn + fast.drawn, added = slow.added + fast.added;
    const wall = key === "wh" && added > 0 && drawn > added ? (usual * drawn) / added : 0;
    // With the standby use as well: all that came from the charger over all kilometres, of the finished months. Only
    // over a long way does what is left in the battery hardly matter.
    const over = rows.filter((m) => !this._running(m.month)), sumOver = (of) => over.reduce((a, m) => a + of(m), 0);
    const km = sumOver((m) => m.distance || 0), energy = sumOver((m) => (m.ac || 0) + (m.dc || 0) + (m.lost || 0));
    const all = wall && km >= 3000 ? (energy * 1000) / (km * this._k) : 0;
    const unit = { km: (v) => `${this._n(v)}\u00a0${len}`, wh: (v) => `${this._n(v)}\u00a0Wh/${len}`, eur: (v) => this._money(v), kwh: (v) => `${this._n(v)}\u00a0kWh` };
    $(`${id}R`).innerHTML = `<b>${say[key](shown)}</b>${[this._sofar(shown.month), more].filter(Boolean).join(", ")}${legend}${usual ? `<span class="usual"><i></i>Ø ${unit[key](usual)}</span>` : ""}${wall ? `<span class="usual wall"><i></i>${t.withLoss(unit.wh(wall))}</span>` : ""}${all && all >= usual ? `<span class="usual wall"><i></i>${t.withStandby(unit.wh(all))}</span>` : ""}`;
    $(`${id}C`).classList.toggle("many", rows.length > 9);
    $(`${id}C`).innerHTML = rows.map((m) => {
      const of = share(m), column = parts[key](m).filter((p) => p[0] > 0).map(([v, c]) => {
        // A part under 15 pixels has no room for its number; the line above names it.
        const text = of?.[c] != null && (v / max) * 0.84 * 226 >= 15 ? `<b${of[c] > 99 ? ' class="all"' : ""}>${of[c]}<small>%</small></b>` : "";
        return `<i${text ? " data-s" : ""} style="height:${v / max * 84}%;--c:var(--${c})">${text}</i>`;
      }).join("");
      return `<button data-m="${m.month}" aria-pressed="${m === shown}" aria-label="${this._monthName(m.month)}: ${say[key](m)}${of ? `, AC ${pct(of.port)}, DC ${pct(of.turn)}` : ""}">${column}<span>${this._monthName(m.month, "short").replace(".", "")}</span></button>`;
    }).join("")
      + (usual ? `<div class="avg" style="bottom:calc(25px + ${(usual / max * 0.84 * 226).toFixed(1)}px)"></div>` : "");
    $(`${id}K`).innerHTML = keys.map((k) => `<button data-k="${k}" aria-pressed="${k === key}">${t.keys[k]}</button>`).join("");
    if (id === "mc") $("mcN").textContent = key === "kwh" ? t.monthE : "";
  }

  _charging() {
    const $ = (x) => this._$(x), t = this._t, { facts: f, places, curve, flow } = this._stats, kwh = (e) => `${this._n(e)}\u00a0kWh`;
    $("sCharge").hidden = $("sPrice").hidden = !f.charges;
    $("curve").hidden = !f.charges || curve.length < 8;
    const drawn = flow.slow.drawn + flow.fast.drawn, added = flow.slow.added + flow.fast.added, share = (x) => 1 - x.added / x.drawn;
    $("sFlow").hidden = !(drawn > added);
    if (!f.charges) return;
    const priced = places.filter((p) => p.priced > 0).map((p) => ({ ...p, price: p.cost / p.priced }));
    const per = f.cost && !f.unpriced && f.distance ? t.per100(this._money(f.cost / (f.distance * this._k) * 100), this._units.length) : "";
    $("eur").innerHTML = units(f.cost ? this._money(f.cost) : kwh(f.energy));
    $("eurP").textContent = (!f.cost ? t.inTotal : drawn > added ? t.inAll(this._n(f.charges), per) : t.forKwh(kwh(f.energy), per)) + (f.unpriced ? `.${t.unpriced(f.unpriced)}` : "");
    if (drawn > added) {
      $("flow").innerHTML = this._flow("all", drawn, added);
      $("sFlowW").textContent = t.flowW + (added < f.energy - 1 ? t.flowX : "");
      this._spec("flowF", flow.slow.drawn > 0 && flow.fast.drawn > 0 ? [[t.slowLoss, this._pct(share(flow.slow))], [t.fastLoss, this._pct(share(flow.fast))]] : []);
    }
    $("sPriceW").textContent = t.priceW;
    const max = Math.max(...priced.map((p) => p.price), 0.01), min = Math.min(...priced.map((p) => p.price), max);
    $("op").innerHTML = places.slice(0, 7).map((p) => {
      const price = p.priced > 0 ? p.cost / p.priced : null, loss = p.drawn > p.added ? t.lossOf(this._pct(share(p))) : "";
      return `<div><p><b>${esc(this._placeName(p.name))}</b><b>${price == null ? t.noPrice : this._money(price)}</b></p>${price == null ? "" : `<i style="width:${Math.max(3, price / max * 100)}%;color:${priceColor(max > min ? (price - min) / (max - min) : 0)}"></i>`}<p><small>${t.inCharges(kwh(p.energy), this._n(p.charges))}</small><small>${loss}</small></p></div>`;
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
    $("full").innerHTML = units(this._len(b.now));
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
      this._plot($("cu"), [0, 100], [0, Math.max(top * 1.04, ticks.at(-1)[0])], [0, 20, 50, 80, 100].map((v) => [v, `${v} %`]), ticks,
        [[curve.map((c) => [c.level, c.best]), "beam", 2], [curve.map((c, i) => [c.level, mean[i]]), "turn", 3]],
        (i) => `${curve[i].level} %: ${this._n(mean[i])} kW, max. ${this._n(curve[i].best)}`, [], "kW");
      $("cu").setAttribute("aria-label", $("curveW").textContent);
    }
    if (weeks.length >= 3) {
      const y = weeks.map((w) => w.range * this._k), lo = Math.min(...y), hi = Math.max(...y), step = niceStep(Math.max(hi - lo, 8), 2);
      const from = Math.floor((lo - step * 0.2) / step) * step, to = Math.ceil((hi + step * 0.2) / step) * step, ticks = [], months = [];
      for (let v = from; v <= to + 0.01; v += step) ticks.push([v, this._n(v)]);
      weeks.forEach((w, i) => { const m = w.week.slice(0, 7); if (months.at(-1)?.[2] !== m) months.push([i, this._monthName(m, "short").replace(".", ""), m]); });
      const every = Math.ceil(months.length / 5), u = this._units.length;
      this._plot($("ra"), [0, weeks.length - 1], [from, to], months.filter((_, i) => i % every === 0), ticks, [[y.map((v, i) => [i, v]), "lamp", 3]],
        (i) => `${this._day(`${weeks[i].week}T12:00:00Z`)}: ${this._n(y[i])} ${u}`, [0, y.length - 1].map((i) => [i, y[i], `${this._n(y[i])} ${u}`]), u);
      $("sRangeW").textContent = this._t.battW(this._n(from), `${this._n(to)}\u00a0${u}`);
      $("ra").setAttribute("aria-label", `${$("full").textContent} ${$("fullP").textContent}`);
    }
  }

  _plot(svg, X, Y, xt, yt, lines, say, ends = [], unit = "") {
    const w = svg.clientWidth, h = +svg.getAttribute("height"), l = 44, r = 12, t = 26, b = 26;
    if (!w) return;
    const x = (v) => l + (v - X[0]) / (X[1] - X[0]) * (w - l - r), y = (v) => t + (Y[1] - v) / (Y[1] - Y[0]) * (h - t - b);
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const at = (p) => p.map(([a, q]) => `${x(a).toFixed(1)} ${y(q).toFixed(1)}`).join("L");
    const stroke = (p, c, width, alpha = 1) => `<path d="M${at(p)}" fill="none" stroke="var(--${c})" stroke-width="${width}" stroke-opacity="${alpha}" stroke-linejoin="round" stroke-linecap="round"/>`;
    // An area means "this much", so it only fills where the axis starts at zero. Otherwise the line just glows.
    const under = Y[0] === 0
      ? lines.slice(-1).map(([p, c]) => `<defs><linearGradient id="${svg.id || "p"}G" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--${c})" stop-opacity=".34"/><stop offset="1" stop-color="var(--${c})" stop-opacity="0"/></linearGradient></defs><path d="M${x(p[0][0]).toFixed(1)} ${h - b}L${at(p)}V${h - b}Z" fill="url(#${svg.id || "p"}G)"/>`).join("")
      : lines.map(([p, c, s]) => stroke(p, c, s + 8, 0.16)).join("");
    svg.innerHTML = (unit ? `<text x="4" y="14">${unit}</text>` : "") + yt.map(([v, s]) => `<line x1="${l}" x2="${w - r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--rule)"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end">${s}</text>`).join("")
      + xt.map(([v, s]) => `<text x="${Math.min(x(v), w - 24)}" y="${h - 6}" text-anchor="middle">${s}</text>`).join("")
      + under
      + lines.map(([p, c, s]) => stroke(p, c, s)).join("")
      + ends.map(([i, v, s], j) => `<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="var(--lamp)" stroke="var(--ground)" stroke-width="2"/><text class="hot" x="${x(i) + (j ? 4 : 0)}" y="${y(v) + (j && ends[1][1] < ends[0][1] ? 24 : -12)}" text-anchor="${j ? "end" : "start"}">${s}</text>`).join("");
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
    cv.hidden = this._$("cvL").hidden = lines.length < 20;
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
    $("view").hidden = $("df").hidden = $("fl").hidden = $("spl").hidden = true;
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
    const $ = (x) => this._$(x), t = this._t;
    const wait = this._window("route", drive.id, `${this._len(drive.distance, 1)}, ${this._dur(drive.minutes)}`,
      `${this._day(drive.date)} ${this._time(drive.date)}, ${t.topSpeed} ${this._speed(drive.top_speed)}`, false);
    const facts = [];
    if (drive.minutes) facts.push([this._speed(drive.distance / drive.minutes * 60), t.mean]);
    if (drive.consumption) facts.push([`${this._n(drive.consumption / this._k)}\u00a0Wh/${this._units.length}`, t.used]);
    $("df").innerHTML = facts.map(([v, l]) => `<p><b>${v}</b>${l}</p>`).join("");
    $("df").hidden = !facts.length;
    const points = await wait;
    if (!points) return;
    const shown = this._shown;
    $("spl").innerHTML = `<span>0</span>${ramp([0, 0.25, 0.5, 0.75, 1].map((f) => speedColor(f)))}<span>${this._speed(Math.max(...points.map((p) => p[2] || 0)))}</span>`;
    $("spl").hidden = false;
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
    const wait = this._window("charge", charge.id, `${this._n(charge.energy, 1)}\u00a0kWh, ${this._dur(charge.minutes)}`,
      [`${this._day(charge.date)} ${this._time(charge.date)}`, this._placeName(charge.name, true), this._levels(charge), charge.cost == null ? "" : this._money(charge.cost)].filter(Boolean).join(", "), true);
    const facts = [], show = () => { $("df").innerHTML = facts.map(([v, l]) => `<p><b>${v}</b>${l}</p>`).join(""); $("df").hidden = !facts.length; };
    $("fl").hidden = !(charge.metered && charge.drawn > charge.energy);
    $("fl").innerHTML = $("fl").hidden ? "" : this._flow("one", charge.drawn, charge.energy);
    if (charge.cost != null) facts.push([this._money(charge.cost / charge.drawn), t.perKwh]);
    if (charge.minutes) facts.push([kw(charge.energy / charge.minutes * 60), t.mean]);
    show();
    const points = await wait;
    if (!points) return;
    const kind = this._units.range === "ideal" ? "ideal" : "rated", last = points.at(-1), gained = last[kind] - points[0][kind];
    facts.splice(1, 0, [kw(Math.max(...points.map((p) => p.power))), t.peak]);
    if (gained > 0) facts.push([this._len(gained), t.gained]);
    if (points[0].temp != null) facts.push([this._temp(points[0].temp), t.outsideT]);
    show();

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
        this._plot(svg, X, [0, y.at(-1)[0]], x, y, lines, (i) => `${bySoc[i][0]}\u00a0%: ${kw(bySoc[i][1])}`, [], "kW");
      },
      time: () => {
        // As many labels as fit beside each other.
        const room = Math.max(2, Math.floor(svg.clientWidth / 72)), end = Math.max(1, last.seconds / 60), y = power(Math.max(...points.map((p) => p.power), 1)), x = [];
        const step = [1, 2, 5, 10, 15, 30, 60, 120, 240, 480, 1440].find((s) => end / s <= room) || Math.ceil(end / room), hours = step >= 60;
        for (let v = 0; v <= end; v += step) x.push([v, hours ? `${this._n(v / 60)}\u00a0h` : `${v}\u00a0min`]);
        this._plot(svg, [0, end], [0, y.at(-1)[0]], x, y, [[points.map((p) => [p.seconds / 60, p.power]), charge.dc ? "turn" : "port", 3]],
          (i) => `${this._dur(Math.round(points[i].seconds / 60))}: ${kw(points[i].power)}, ${points[i].level}\u00a0%`, [], "kW");
      },
    };
    const names = [["soc", t.bySoc], ["time", t.byTime]];
    this._views(bySoc.length < 3 ? names.slice(1) : charge.dc ? names : names.reverse(), (view) => {
      this._redraw = draw[view];
      draw[view]();
      $("dn").textContent = view === "soc" ? t.curveSoc : t.curveTime;
      svg.setAttribute("aria-label", $("dn").textContent);
      if (view === "soc" && usual) $("dn").insertAdjacentHTML("beforeend", `<span class="legend"><span><i style="--c:var(--turn)"></i>${t.thisL}</span><span><i style="--c:var(--beam)"></i>${t.yoursL}</span></span>`);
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
    // Where it began is a ring, where it ended a dot, as on the small pictures.
    for (const [p, fill] of [[P[0], "#0d1212"], [P.at(-1), "#f3f5f6"]]) {
      g.beginPath(); g.arc(x(p), y(p), 6 * dpr, 0, 2 * Math.PI);
      g.fillStyle = fill; g.fill();
      g.lineWidth = 2.5 * dpr; g.strokeStyle = "#f3f5f6"; g.stroke();
    }
  }
}

if (!customElements.get("drive-cockpit-panel")) customElements.define("drive-cockpit-panel", DriveCockpitPanel);
