# Drive Cockpit

[English](README.md)

Eine Seite für dein Auto in der Seitenleiste von Home Assistant. Sie zeigt die Daten,
die TeslaMate bei dir schon sammelt: Akku und Reichweite, gefahrene Strecken als
Lichtspur, Verbrauch nach Temperatur, Monate, Ladepreise, Ladekurve, Akkuverschleiß und
die letzten Fahrten und Ladungen.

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

## Eigenes Bild

Leg `car.jpg` in einen Ordner `drive_cockpit` in deinem Konfigurationsordner. Wenn du
magst, dazu:

- `front.webp` und `tail.webp`: dasselbe Bild in derselben Größe, nur mit diesen
  Lichtern an und sonst durchsichtig. Daraus entsteht die Lichtshow.
- `scene.json`: wohin die Beschriftungen zeigen, in Prozent des Bildes:
  `{"pins": {"inside": [39, 27], "outside": [72, 18], "fl": [16, 75], "rl": [60, 81]}}`.
  Mit `"fade": false` bleiben die Ränder, wie sie sind.

Ohne Bild zeigt die Seite ein gezeichnetes Auto. Bilder für ein zweites Auto gehören in
`drive_cockpit/<id>`, mit der ID des Autos aus TeslaMate.

## Gut zu wissen

- Der Verbrauch ist die übliche Schätzung aus verlorener Reichweite und dem
  Effizienzwert des Autos.
- Ladungen und Fahrten, die TeslaMate nie abgeschlossen hat, zählen nicht mit.
- Die Lichtspur enthält keine Koordinaten. Die Strecke einer einzelnen Fahrt schon. Sie
  erscheint auf der Karte von Home Assistant.

## Lizenz

AGPL-3.0-or-later, siehe `LICENSE`. Die Schrift Saira steht unter der SIL Open Font
License, siehe `custom_components/drive_cockpit/frontend/saira-OFL.txt`.

Kein Produkt von Tesla oder TeslaMate und mit keinem von beiden verbunden. Beide Namen
gehören ihren Inhabern.
