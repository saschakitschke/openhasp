---
name: free-assets-pipeline
description: Regeln für kostenlose, rechtlich saubere Texturen, PBR-Materialien und HDRI-Licht in „Mein Bw". Anwenden, sobald realistische Oberflächen (Schotter, Holz, Beton, Fels, Gras, Metall, Wasser) oder Umgebungslicht gebraucht werden.
---

# Kostenlose Assets und Materialien

## Grundsatz
- Keine flachen Einzelfarben für große Flächen. Jede sichtbare Oberfläche bekommt mindestens Farbe + Struktur (Bump oder Normal) + passende Rauheit.
- Nur **CC0-Quellen** (gemeinfrei, keine Namensnennung nötig): zuerst **Poly Haven** (Texturen mit Albedo, Normal, Roughness; HDRIs), außerdem ambientCG. Keine Bilder aus Suchmaschinen, Shops oder von Modellbahn-Herstellern übernehmen.
- Zu jeder Datei die Herkunft festhalten (Quelle, Name, Lizenz) – im Änderungsprotokoll der App oder in einer Liste neben den Dateien. Bei unklarer Lizenz nicht verwenden und es sagen.

## Was in diesem Projekt geht
- Die App ist eine einzelne Seite mit wenigen Beidateien (`t3.js`, `grass.jpg`, `waternorm.jpg`). Neue Bilddateien werden als weitere Dateien neben `index.html` abgelegt, nicht von fremden Servern nachgeladen (Datenschutz, läuft auch ohne Netz).
- In der Arbeitsumgebung sind nur bestimmte Adressen erreichbar. Ist die Quelle gesperrt: nicht umgehen, sondern den Besitzer bitten, die Adresse freizugeben oder die Datei bereitzustellen – und bis dahin **prozedural** arbeiten.
- **Prozedurale Materialien** sind gleichwertig erlaubt: Texturen per Canvas erzeugen (wie `sc_gravelTex`, `sc_rockTex`, `sl_cobbleTex`), kachelbar, mit eigener Höhenkarte für die Struktur.
- Vorhandene Fähigkeiten: `MeshStandardMaterial` mit `map`, `bumpMap`, `normalMap`, `roughness`, `metalness`, Umgebungslicht über `PMREMGenerator`. Ein HDRI kann als Umgebung dienen; wenn keins ladbar ist, den gezeichneten Himmel verwenden.

## Maßstab 1:87 bei Texturen
- Vor dem Einbau ausrechnen, wie groß ein Texturmerkmal im Modell wird: `Modell-mm = Vorbild-mm / 87`, in der Szene `Einheiten = Modell-mm / 10`.
- Richtwerte: Ziegel 240 × 71 mm → 2,8 × 0,8 mm; Dachziegel ≈ 3 mm; Pflasterstein ≈ 1,5–2 mm; Schotterkorn 0,3–0,7 mm; Brett 1,5–2 mm breit; Grashalm 2–6 mm lang.
- Eine Foto-Textur, die 2 m Vorbild zeigt, muss auf 23 mm (2,3 Einheiten) gekachelt werden. Zu grob wirkt wie Spielzeug, zu fein flimmert – dann Kachelung anpassen und `anisotropy` setzen.
- Wiederholungen brechen: zwei Kachelgrößen mischen, Farbrauschen über die Fläche, bei Instanzen leichte Farb- und Größenstreuung.

## Größe und Leistung
- Texturen höchstens 1024 px (Handy 512 px), als JPG für Farbe, sparsam mit Normal-Karten. Gesamtgröße der Seite im Blick behalten.
- Gleiche Textur nur einmal laden und überall wiederverwenden (Cache). Während ein Bild lädt, eine gezeichnete Ersatztextur gleicher Größe zeigen.

## Prüfen
Nach dem Einbau den Skill `miniature-look-jury` anwenden – besonders Prüfer C (Körnung, Größe, Wiederholungen).
