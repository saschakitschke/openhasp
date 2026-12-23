---
name: miniature-look-jury
description: Strenger dreifacher Qualitätsprüfer für das Aussehen der H0-Miniaturwelt in „Mein Bw". Nach jeder sichtbaren Änderung an 3D-Szene, Licht, Kamera, Materialien, Fahrzeugen oder Landschaft anwenden – Bilder aufnehmen, bewerten, Schwächen beheben.
---

# Miniaturwelt-Jury

Ziel: Die Szene soll wie eine echte H0-Anlage auf einem Tisch aussehen, nicht wie sterile Computergrafik. Nach jeder sichtbaren Änderung diesen Ablauf fahren.

## Ablauf
1. Bilder aufnehmen mit `node .claude/skills/miniature-look-jury/shots.js <Adresse-der-App> <Ausgabeordner>` (Playwright ist vorinstalliert, nicht neu installieren). Das Skript liefert: Übersicht von oben, Tisch-Ansicht, Preiserlein-Ansicht (19 mm über Schienenoberkante) längs und quer zum Gleis, sowie die Übersicht im Handy-Hochformat.
2. Jedes Bild ansehen und von allen drei Prüfern bewerten lassen (Note 1–5 je Prüfer, mit einem Satz Begründung).
3. Alles unter Note 4 gilt als Mangel: Ursache im Code suchen, beheben, Bilder neu aufnehmen. Höchstens drei Runden, dann offen berichten, was nicht erreicht wurde.
4. Zum Schluss ehrlich melden: was besser ist, was noch nicht stimmt, was nicht geprüft werden konnte (z. B. echtes Handy).

## Prüfer A – Kamera und Tilt-Shift
- Neben der Übersicht muss es eine **Preiserlein-Ansicht** geben: Kamera 18–20 mm über Schienenoberkante (= 1,8–2,0 Szenen-Einheiten), Blick waagerecht, Brennweite eher normal (Bildwinkel 35–45°).
- In dieser Ansicht darf nichts durch Boden, Bäume oder Tunnelwände schneiden; die Kamera bleibt über dem Gelände.
- **Tiefenschärfe**: scharfe Ebene am Blickziel, Vorder- und Hintergrund weich. In der Übersicht leichter Tilt-Shift-Streifen (oben und unten weich) für den Diorama-Eindruck. Abschaltbar, auf schwachen Geräten aus.
- Stand im Projekt: Tiefenschärfe ist noch **nicht** gebaut; das Bundle hat keinen fertigen Nachbearbeitungs-Baukasten. Umsetzbar als eigener zweiter Durchgang (Szene in Textur zeichnen, dann mit Unschärfe nach Bildhöhe oder Tiefe auf den Schirm) – Leistung am Handy messen.
- Prüffragen: Wirkt das Bild wie durch ein Makro-Objektiv fotografiert? Stimmt der Horizont? Ist der Zug das klare Motiv?

## Prüfer B – Licht, Schatten, Atmosphäre
- Kein grelles, flaches Standardlicht. Warmes Deckenlicht wie über einer Anlage, weiche Schatten, leicht warme Grundstimmung.
- Fenster und Laternen warm (2700–3000 K, etwa `#ffcf90` bis `#ffd9a8`), nicht bläulich-weiß.
- **Kontaktschatten** überall dort, wo etwas den Boden berührt: unter Schwellen und Schotterbett, an Hauskanten, unter Bäumen, Figuren, Autos, Brückenpfeilern. Nichts darf schweben oder aufgeklebt wirken.
- Stand im Projekt: echte Schatten über die Sonne sind vorhanden; Umgebungsverdeckung (SSAO) gibt es nicht. Ersatz ohne Nachbearbeitung: dunkle, weiche Bodenflecken unter Objekten, abgedunkelte Eckfarben, dunkler Streifen am Schotterfuß.
- Prüffragen: Sieht man, wo Objekte stehen? Gibt es ausgebrannte oder abgesoffene Flächen? Wirkt das Grün natürlich statt neon?

## Prüfer C – H0-Proportionen und „nicht zu sauber"
- Alles relativ zur Spur 16,5 mm messen: Figur ≈ 20 mm, Haustür ≈ 23 mm hoch, Geschosshöhe ≈ 32–35 mm, Bahnsteigkante ≈ 9–11 mm über Schiene, Auto ≈ 50 mm lang, Straße zweispurig ≈ 70–80 mm, Schotterkorn unter 1 mm, Grashalme höchstens 2–6 mm, Laubbaum 120–200 mm, Tanne bis 250 mm.
- Keine sterilen Einheitsflächen: leichte Farbunterschiede von Teil zu Teil, Patina auf Dächern, Rost und Bremsstaub an Gleis und Fahrwerk, Wasserläufe an Mauern, ausgeblichenes Holz, Moos an Nordseiten.
- Natürliche Unregelmäßigkeit: Schwellen nie exakt gleich, Zäune leicht schief, Bäume in Größe und Farbe gemischt, Felsen kantig mit Bruchflächen.
- Logik der Welt: Straßen führen irgendwohin und sind verbunden, Häuser haben Zugang zur Straße, Tiere stehen in Koppeln, Felder haben Wege, Brücken haben Widerlager.
- Prüffragen: Könnte dieses Teil so auf einer echten Anlage stehen? Fällt irgendwo ein Muster oder eine Wiederholung auf? Ist etwas zu groß oder zu klein?

## Bericht
Kurze Tabelle: Bild · Prüfer A/B/C · Note · wichtigster Mangel · behoben ja/nein. Danach die drei wichtigsten offenen Punkte.
