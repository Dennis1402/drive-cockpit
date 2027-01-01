# Drive Cockpit

[English](README.md)

> This project is an unofficial community tool and is not affiliated with, endorsed by, or supported by the official TeslaMate project.

Eine Seite für dein Auto in der Seitenleiste von Home Assistant, aus den Daten, die
TeslaMate bei dir schon sammelt. Vier Ansichten:

- **Jetzt:** das Auto mit Akku, Reichweite, Temperaturen und Reifen, dein Verbrauch im
  Schnitt aller Fahrten und wie weit du damit noch kommst, die letzte Fahrt und Ladung,
  dazu dieser Monat neben dem vorigen.
- **Fahrten:** alle gefahrenen Strecken als Lichtspur, jede Fahrt mit einer eigenen,
  dein Verbrauch beim Fahren und ab Steckdose, Monate, und wie viel mehr das Auto bei
  Kälte braucht.
- **Laden:** Kosten, wie viel Strom aus der Säule kam, wie viel davon im Akku ankam und
  wie viel verloren ging, Preis nach Ort, jede Ladung mit eigener Kurve, Monate und
  dein Durchschnitt am Schnelllader.
- **Akku:** Reichweite mit vollem Akku Woche für Woche, nutzbare Energie, Verlust im
  Stand.

![Die Seite am Rechner](docs/desktop-de.webp)

![Fünf Ansichten am Handy](docs/phone-de.webp)

Die Bilder zeigen erfundene Daten.

Tipp auf eine Fahrt, um ihre Strecke auf der Karte zu sehen. Tipp auf eine Ladung, um
ihre Ladekurve zu sehen, nach Akkustand oder nach Zeit, neben deinem Durchschnitt am
Schnelllader, und was auf dem Weg in den Akku verloren ging. Tipp auf einen Monat, um
seinen Wert zu lesen. Tipp auf das Auto für die Lichtshow.

Drive Cockpit liest nur. In der Datenbank ändert es nichts, bis auf einen Lesezugang,
den die Einrichtung auf Wunsch anlegt.

## Installieren

1. `custom_components/drive_cockpit` in den Ordner `custom_components` deiner
   Home-Assistant-Konfiguration kopieren und Home Assistant neu starten.
2. Einstellungen > Geräte & Dienste > Integration hinzufügen > Drive Cockpit.
3. „Lesezugang anlegen“ wählen und den Zugang eingeben, den TeslaMate für seine
   Datenbank nutzt. Er wird einmal gebraucht und nicht gespeichert.

Getestet mit Home Assistant 2026.12.3 und PostgreSQL 16, nach dem Tabellenaufbau von
TeslaMate 2.10.

## Zugriff

Der Lesezugang sieht nur diese Tabellen: addresses, cars, charges, charging_processes,
drives, geofences, positions, settings, states, updates. Die Tesla-Schlüssel, die
TeslaMate im Schema `private` ablegt, bleiben ihm verschlossen.

Die Seite sehen nur Administratoren, bis du das in den Optionen der Integration änderst.

Entfernst du die Integration, bleibt der Zugang in der Datenbank, denn er kann sich
nicht selbst löschen. Der Verwalter der Datenbank entfernt ihn mit dem Namen, den `\du`
zeigt: `DROP OWNED BY drive_cockpit_xxxxxx; DROP ROLE drive_cockpit_xxxxxx;`

## Eigenes Foto

Drück auf der Seite auf „Foto“ und wähl ein Bild von deinem Auto. Danach:

1. Zieh und vergrößere es, bis das Auto gut sitzt. Ein Foto bei Tag wird passend zur
   Seite abgedunkelt. Wie stark, stellst du mit einem Regler ein.
2. Tipp auf Scheinwerfer und Rücklichter. Sie leuchten dann in der Lichtshow, beim
   Fahren und beim Laden. Wenn du magst, tipp auch an, wo Temperaturen und Reifendruck
   stehen sollen.
3. Speichern.

Das können nur Administratoren. Das Foto bleibt in deinem Home Assistant, im
Konfigurationsordner unter `drive_cockpit/<ID des Autos>/upload`. Der Browser zeichnet
es vor dem Senden neu, dadurch verschwinden Aufnahmeort und Datum. „Foto entfernen“
bringt zurück, was vorher da war.

Ohne Foto zeigt die Seite ein gezeichnetes Auto.

### Selbst bearbeitete Bilder

Wer Bilder selbst bearbeitet, legt sie in den Ordner `drive_cockpit` im
Konfigurationsordner (für ein weiteres Auto in `drive_cockpit/<ID des Autos>`). Ein
hochgeladenes Foto hat Vorrang, diese Dateien werden nie verändert.

- `car.jpg`: das Auto mit ausgeschaltetem Licht.
- `front.webp` und `tail.webp`, wenn du magst: dasselbe Bild in derselben Größe, nur mit
  diesen Lichtern an und sonst durchsichtig.
- `scene.json`, wenn du magst: wo die Beschriftungen stehen, in Prozent des Bildes, zum
  Beispiel
  `{"pins": {"inside": [39, 27], "outside": [72, 18], "fl": [16, 75], "rl": [60, 81]}}`.
  Mit `"fade": false` bleiben die Ränder, wie sie sind.

## Gut zu wissen

- Der Verbrauch ist die übliche Schätzung aus verlorener Reichweite und dem
  Effizienzwert des Autos.
- Die Monatsansicht zeigt deinen üblichen Verbrauch auch mit Ladeverlust sowie mit
  Ladeverlust und Standverbrauch: alles, was aus dem Lader kam, geteilt durch alle
  Kilometer der abgeschlossenen Monate. Der letzte Wert erscheint ab 3.000
  aufgezeichneten Kilometern. Was eine Wallbox oder Leitung vor dem Auto verliert, ist
  nicht enthalten.
- Die Reststrecke mit deinem eigenen Schnitt rechnet bis 0 %. Der Schnitt enthält alle
  Jahreszeiten, im Winter kommst du also vermutlich weniger weit. Sie erscheint ab
  100 aufgezeichneten Kilometern.
- Ladungen und Fahrten, die TeslaMate nie abgeschlossen hat, zählen nicht mit.
- Der Preis pro kWh bezieht sich auf den Strom aus der Säule. TeslaMate errechnet diese
  Menge aus den Werten des Autos, die Rechnung kann leicht davon abweichen. Fehlt der
  Wert, zählt die Energie im Akku. Ladungen mit Lücken in der Aufzeichnung zählen beim
  Verlust nicht mit.
- Die Lichtspur enthält keine Koordinaten. Die Strecke einer einzelnen Fahrt schon. Sie
  erscheint auf der Karte von Home Assistant.

## Lizenz

AGPL-3.0-or-later, siehe `LICENSE`. Die Schrift Saira steht unter der SIL Open Font
License, siehe `custom_components/drive_cockpit/frontend/saira-OFL.txt`.

Kein Produkt von Tesla oder TeslaMate und mit keinem von beiden verbunden. Beide Namen
gehören ihren Inhabern.
