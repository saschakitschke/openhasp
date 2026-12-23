---
name: track-renderer
description: Regeln für die Darstellung von Gleisen und Anlagen in 2D und 3D im Modellbahn-Projekt „Mein Bw". Anwenden beim Zeichnen von Gleisen, Schwellen, Schotter, Weichen, beim Gleisplan-Editor sowie bei Zoom, Verschieben, Raster und Einrast-Vorschau.
---

# Gleis-Darstellung

## Projektkontext
- Einzelne HTML-Datei, Vanilla-JS, three.js-Bundle als globales `T3`. Vorhanden: `OrbitControls`, `InstancedMesh`, `CanvasTexture`, `mergeGeometries`, `ExtrudeGeometry`, `ShapeGeometry`. **Nicht** vorhanden: `Vector4`, `BufferAttribute` (stattdessen `Float32BufferAttribute`), `Raycaster`, `DataTexture`, `IcosahedronGeometry`.
- Dieses Git-Repo ist openHASP-Firmware und enthält die App nicht.
- Bestehende Bausteine: `z3Sweep(pfad, profil, material)` zieht ein Profil am Gleis entlang (Schiene, Schotterbett); Schwellen und Unterlagsplatten sind `InstancedMesh`; `z3Draw()` zeichnet auf Anforderung.

## Trennung Daten ↔ Bild
- Das **Datenmodell** kennt nur Millimeter (siehe Skill `h0-geometry`). Es enthält keine Meshes, Farben oder Pixel.
- Der **Renderer** liest das Modell und baut daraus Bild-Objekte. Er schreibt nie ins Modell zurück.
- Umrechnung an einer Stelle: 3D `einheit = mm / 10`, 2D `px = mm * pxPerMm`.
- Jedes Bild-Objekt merkt sich die ID seines Gleisstücks, damit Anklicken und Markieren möglich sind.
- 2D-Plan und 3D-Ansicht nutzen dieselben Geometrie-Funktionen (Punkt und Tangente bei Strecke s).

## Leistung bei großen Anlagen
- Schwellen, Kleineisen, Masten, Signale als `InstancedMesh`, nie als einzelne Meshes.
- Schienen und Schotter je zusammenhängendem Abschnitt als ein gezogenes Mesh; Abschnitte bei Änderung einzeln neu bauen, nicht die ganze Anlage.
- Texturen und Geometrien einmal erzeugen und wiederverwenden (Cache wie `sc_cache`); beim Entfernen `dispose()` aufrufen.
- Zeichnen nur bei Änderung (`z3Draw()`), keine Dauerschleife im Stand. Schatten nur bei Bedarf aktualisieren (`shadowMap.needsUpdate`).
- Qualitätsstufen beachten (`z3Hi()`): auf schwachen Handys weniger Details, geringere Pixeldichte.
- Richtwert: Gesamtszene unter etwa 1,5 Mio. Dreiecken am Computer, deutlich weniger am Handy. Nach größeren Änderungen Dreiecke und Zeichenaufrufe messen.
- Weichenzungen sind eigene kleine Objekte, die nur ihre Lage wechseln; beim Umstellen nichts neu aufbauen.

## Zoom, Verschieben, Raster, Einrasten
- 2D: eine Ansichts-Transformation `{pxPerMm, offsetX, offsetY}`; Hilfsfunktionen `mmZuPx()` und `pxZuMm()`; Zoom auf die Zeiger- oder Fingerposition.
- 3D: `OrbitControls`; auf Touch-Geräten `zoomToCursor` aus, zusätzliche Plus/Minus-Knöpfe, Doppeltipp zoomt.
- Raster in mm/cm, Stufen 1 / 5 / 10 / 50 / 100 mm passend zum Zoom; jede zehnte Linie kräftiger; Maßangabe sichtbar.
- Einrast-Vorschau: das gezogene Stück halbtransparent an der Zielposition zeigen, passenden Port grün, unpassenden rot markieren. Erst beim Loslassen ins Modell schreiben.
- Bedienung muss am Handy funktionieren: Ziele mindestens 44 px, `touch-action:none` auf der Zeichenfläche, keine Leisten über dem Bild.

## Prüfen
- Nach jeder Änderung selbst Bildschirmfotos in Computer-, Tablet- und Handy-Größe ansehen, bevor etwas als fertig gemeldet wird.
- Konsole auf Seitenfehler prüfen; die vorhandenen Testskripte laufen lassen.
