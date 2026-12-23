---
name: h0-geometry
description: Regeln für H0-Gleisgeometrie (1:87, 16,5 mm Spur) im Modellbahn-Projekt „Mein Bw". Anwenden bei allem, was Gleise, Bögen, Weichen, Gleispläne, Steigungen, Abstände, Fahrzeuglängen oder Maßumrechnungen betrifft.
---

# H0-Geometrie

## Projektkontext
- Die App „Mein Bw – Modellbahn-Bestand" ist eine einzelne HTML-Datei mit Vanilla-JavaScript und einem three.js-Bundle (globales `T3`). Kein Framework, kein Build-Server.
- Dieses Git-Repo enthält openHASP-Firmware (C++/PlatformIO) und hat mit der App nichts zu tun. Die App-Quellen liegen als Artefakt, nicht hier. Keine Modellbahn-Logik in `src/`, `lib/` oder `include/` einbauen.
- Die 3D-Szene rechnet bisher in Szenen-Einheiten: **1 Einheit = 10 mm Modell** (Spurweite `gauge = 1.65`). Der Gleisverlauf ist ein Punkte-Pfad `[x, z, tx, tz]` (Funktionen `z3Path`, `z3At`, `z3Sweep`).

## Maßstab und Einheiten
- Maßstab H0 = 1:87. Spurweite 16,5 mm (Vorbild 1435 mm).
- Alle internen Berechnungen in **realen Modell-Millimetern als float**. Keine Pixel, keine Szenen-Einheiten im Datenmodell.
- Umrechnung erst beim Zeichnen, an genau einer Stelle: `MM_PER_UNIT = 10` (3D) bzw. `pxPerMm` (2D). Vorbildmaße: `modellMm = vorbildMm / 87`.
- Winkel intern in Radiant, in der Oberfläche in Grad. Längen in der Oberfläche in mm oder cm, nie gemischt in einem Feld.

## Gleisstücke
Jedes Stück ist ein reines Datenobjekt (JSON-fähig, in `state` speicherbar):
- **Gerade**: `{type:'gerade', len}`.
- **Bogen**: `{type:'bogen', radius, winkel, richtung:'links'|'rechts'}`; Bogenlänge = `radius * winkel`.
- **Weiche**: `{type:'weiche', stammLen, abzweigWinkel, abzweigRadius, richtung, stellung:'gerade'|'abzweig'}`. Drei Ports: Spitze, Stamm, Abzweig. Auch Bogenweiche, Dreiwegweiche, Kreuzung und DKW als eigene Typen mit eigenen Ports.
- **Flexgleis**: `{type:'flex', len, stuetzpunkte[]}`; Verlauf als Spline oder Klothoide, Länge bleibt konstant, Mindestradius an jedem Punkt prüfen.

## Ports und Verbinden
- Jedes Gleisende ist ein **Port**: `{x, y, z, winkel}` in mm, Winkel zeigt aus dem Gleis heraus.
- Zwei Ports passen, wenn Position und Gegenrichtung übereinstimmen (Winkeldifferenz 180°).
- **Snapping-Toleranz**: Standard 2 mm Abstand und 1,5° Winkel; als Konstanten führen, nicht verstreut.
- Beim Einrasten das neue Stück exakt auf den Port transformieren, damit sich Rundungsfehler nicht aufsummieren. Bei geschlossenen Kreisen die Restlücke berechnen und anzeigen.
- Der Gleisplan ist ein Graph: Knoten = Ports, Kanten = Gleisstücke. Fahrwege über Weichen folgen der aktuellen `stellung`.

## Realistische Grenzen (immer prüfen und melden)
- **Steigung**: höchstens 2,5–3 %; in Bögen weniger. Ausrundung am Anfang und Ende der Rampe. Für eine Überfahrt über ein anderes Gleis sind etwa 70–80 mm Höhe nötig.
- **Mindestradius**: 360 mm (R1) als absolute Untergrenze; lange Fahrzeuge und sichtbare Strecken ab etwa 550–600 mm. Wert je Fahrzeug hinterlegen.
- **Parallelgleisabstand**: Standard etwa 57–64 mm je nach Gleissystem; in engen Bögen größer wegen Überhang langer Wagen.
- **Lichtraumprofil**: Breite, Höhe (mit Oberleitung mehr) an Tunneln, Brücken, Bahnsteigen und Signalen prüfen.
- Verstöße nie stillschweigend zulassen: als Warnung mit Wert und Grenze anzeigen.

## Arbeitsweise
- Geometrie-Funktionen rein halten (Eingabe → Ausgabe, kein DOM, kein `T3`), damit sie testbar sind.
- Kein `T3` auf oberster Ebene verwenden; das Bundle ist beim Laden noch nicht da.
- Nach Änderungen Zahlenprobe: Kreis aus Bögen schließt sich, Weiche plus Gegenbogen ergibt den Parallelabstand, Zuglänge in cm stimmt mit der Summe der Fahrzeuge.
