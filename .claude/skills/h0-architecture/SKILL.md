---
name: h0-architecture
description: Grundregeln für Technik, Maßstab und Aufbau der H0-Modellbahn-App „Mein Bw" (1:87, 16,5 mm). Anwenden bei jeder Aufgabe an der App – Datenmodell, Gleise, 3D-Szene, Steuerung – bevor Code geschrieben wird.
---

# H0-Architektur

## Was wirklich vorhanden ist
- **App**: „Mein Bw – Modellbahn-Bestand", eine einzelne `index.html` mit Vanilla-JavaScript und CSS, dazu ein three.js-Bundle `t3.js` (globales `T3`) und zwei Bilddateien (`grass.jpg`, `waternorm.jpg`). Kein Framework, kein Server, Daten bleiben lokal im Browser.
- **Aufbau der Quellen**: `head2.txt` (HTML + CSS), `script.js` (Logik, Marke `/*Z3M*/`), Ordner `z3m/*.js` (Fahrzeuge `v_*.js`, Landschaft `scen*.js`), zusammengesetzt durch ein Bau-Skript zu `index.html`.
- **Dieses Git-Repo** ist openHASP-Firmware (C++/PlatformIO: `src/`, `lib/`, `include/`, `boards/`, `user_setups/`). Die App liegt hier nicht. Modellbahn-Code nicht in die Firmware mischen; nur `.claude/skills/` gehört zum Modellbahn-Projekt.
- **Feste Regeln des Besitzers**: Antworten auf Deutsch in einfacher Sprache. Vor dem Bauen im Änderungsprotokoll der App nachsehen („nichts doppelt bauen"), je Funktion einen Eintrag ergänzen. Gleiche Funktionen auf allen Seiten. Keine persönlichen Daten oder Zugangsdaten in die Seite. Arbeit selbst prüfen (Bilder in Computer-, Tablet-, Handy-Größe), bevor sie als fertig gilt.

## Maßstab und Einheiten
- Strikt H0 = 1:87, Spurweite 16,5 mm.
- Positionen, Längen und Höhen intern in **realen Modell-Millimetern (float)**.
- Umrechnung erst im Renderer: 3D-Szene `1 Einheit = 10 mm` (Spur `1.65`), 2D `px = mm * pxPerMm`. Bestehender Szenen-Code rechnet schon in Einheiten; neue Logik in mm schreiben und an der Grenze umrechnen.
- Vorbildmaß → Modell: `mm / 87`. Merkwerte: Figur ≈ 20 mm, Haustür ≈ 23 mm, Bahnsteigkante ≈ 9–11 mm über Schiene, Schotterkorn ≈ 0,3–0,7 mm, Schwelle ≈ 30 × 3 mm im Abstand ≈ 7 mm.

## Gleissystem
- Datenmodell getrennt von der Darstellung: Gerade (Länge), Bogen (Radius, Winkel, Richtung), Weiche (Stammlänge, Abzweigwinkel, Abzweigradius, Stellung), Flexgleis (Länge, Stützpunkte).
- Gleisenden sind **Ports** `{x, y, z, angle}` in mm; verbinden nur bei passender Lage und Gegenrichtung, Einrast-Toleranz als Konstante (2 mm, 1,5°).
- Grenzen prüfen und anzeigen: Steigung höchstens 2,5–3 %, Mindestradius (360 mm Untergrenze, sichtbar lieber ab 550 mm), Parallelabstand, Lichtraumprofil (Durchfahrt über Gleis ≈ 70–80 mm).
- Einzelheiten: Skills `h0-geometry` und `track-renderer`.

## 3D-Szene
- Kein `T3` auf oberster Ebene (Bundle lädt später). Im Bundle fehlen u. a. `Vector4`, `BufferAttribute`, `Raycaster`, `DataTexture`.
- Viele gleiche Teile als `InstancedMesh`; Texturen und Geometrien cachen; zeichnen nur bei Änderung.
- Landschaft, Straßen, Dorf, Burg werden aus Regeln erzeugt (`sc_terrain`, `sc_roads`, `sc_village` …); neue Teile über `scReg(typ, name, standard, mindestabstand, bauFunktion)` anmelden.
- Qualitätsstufe `z3Hi()` beachten, Dreiecke nach größeren Änderungen messen.

## Digitalsteuerung
- Bisher nicht vorhanden, nur simulierte Fahrt. Wenn sie gebaut wird: Oberfläche ↔ Steuer-Modell ↔ Treiber je Zentrale (DCC-EX, Z21, Märklin CAN), immer mit Simulations-Treiber.
- **Nothalt hat Vorrang**: immer sichtbar, überholt jede Warteschlange, keine Rückfrage. Einzelheiten: Skill `dcc-control`.

## Nach visuellen Änderungen
Skill `miniature-look-jury` anwenden; für Oberflächen Skill `free-assets-pipeline`.
