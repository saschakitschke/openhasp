---
name: dcc-control
description: Regeln für die digitale Steuerung von Modellbahnen (DCC-EX, Z21, Märklin CAN) im Modellbahn-Projekt „Mein Bw". Anwenden bei Lok-Adressen, Fahrstufen, Funktionen, Weichen, Rückmeldern, Zentralen-Anbindung und allem rund um Nothalt.
---

# Digitalsteuerung (DCC)

## Projektkontext
- Die App ist eine einzelne HTML-Seite (Vanilla-JS) und läuft als Artefakt im Browser. Eine echte Zentrale ist bisher **nicht** angebunden; es gibt nur die simulierte Fahrt in der 3D-Ansicht.
- Eine Browser-Seite erreicht eine Zentrale nur über WebSocket, Web Serial oder einen kleinen Vermittler im Heimnetz. Z21 spricht UDP und braucht deshalb immer einen Vermittler. Vor dem Bau klären, was in der Zielumgebung erlaubt ist.
- Dieses Git-Repo ist openHASP-Firmware (C++/PlatformIO für Touch-Displays). Falls ein openHASP-Display als Handregler dienen soll, ist das ein eigenes Vorhaben; Modellbahn-Code nicht ungefragt in die Firmware mischen.

## Schichten strikt trennen
1. **Oberfläche**: Regler, Knöpfe, Anzeigen. Kennt keine Protokoll-Bytes.
2. **Steuer-Modell**: Zustand von Loks, Weichen, Meldern; einheitliche Befehle wie `setSpeed`, `setFunction`, `setTurnout`, `eStop`.
3. **Treiber je Zentrale** hinter einer gemeinsamen Schnittstelle: `connect()`, `disconnect()`, `send(befehl)`, `onEvent(rückmeldung)`. Ein Treiber je Protokoll: DCC-EX (Textbefehle `<t …>`, `<F …>`, `<T …>`, `<!>`), Z21 (LAN-Protokoll über UDP), Märklin CAN (CS2/CS3).
4. Ein **Simulations-Treiber** ohne Hardware gehört immer dazu; damit wird getestet.

Die Oberfläche spricht nur mit dem Steuer-Modell, das Modell nur mit der Treiber-Schnittstelle.

## Datenmodell
- **Lok**: `{id, name, adresse, lang:boolean, fahrstufen:14|28|126, richtung:'vor'|'rück', stufe, funktionen:{F0…F28}}`. Kurze Adressen 1–127, lange 128–10239. Verknüpfung zum Bestand über die Fahrzeug-ID.
- **Funktion**: `{nr 0–28, name, art:'schalter'|'taster', an}`; F0 ist das Licht.
- **Weiche / Signal**: `{id, adresse, stellung:'gerade'|'abzweig', bestätigt:boolean}`; Schaltimpuls zeitlich begrenzen.
- **Rückmelder**: `{id, adresse, belegt, zeit}`; Zustand kommt nur von der Zentrale.
- Fahrstufen intern als 0–126 führen und im Treiber auf 14/28 umrechnen. Stufe 0 = Halt, getrennt vom Nothalt.
- Angezeigt wird der von der Zentrale bestätigte Zustand; gesendet-aber-unbestätigt sichtbar kennzeichnen.

## Sicherheit – hat immer Vorrang
- **Nothalt ist immer sichtbar und sofort erreichbar**: fester, großer, roter Knopf auf jeder Steuer-Ansicht, auch im Vollbild und am Handy; nie in einem Menü, nie verdeckt. Am Computer zusätzlich eine Taste (Leertaste oder Esc).
- Nothalt **überholt jede Warteschlange**: wartende Fahrbefehle verwerfen, Nothalt sofort senden, keine Bestätigungsfrage.
- Zwei Stufen unterscheiden: „Alle Loks halt" und „Gleisspannung aus". Wieder einschalten nur durch bewusste Handlung, nie automatisch.
- Verbindung überwachen: bleibt die Antwort der Zentrale aus, Warnung zeigen und Bedienung sperren, statt einen alten Zustand vorzutäuschen. Nach Wiederverbinden keine alten Fahrbefehle nachsenden.
- Fahrbefehle begrenzen (nur letzter Wert je Lok, höchstens etwa 10 pro Sekunde), damit die Zentrale nicht überläuft; Nothalt ist davon ausgenommen.
- Beim Start und beim Schließen der Seite: alle Loks auf Stufe 0.
- Programmiergleis-Befehle (CV schreiben) nur mit ausdrücklicher Bestätigung und nie auf dem Hauptgleis ohne klare Warnung.

## Datenschutz und Netz
- Adressen von Zentralen und Zugangsdaten nur lokal auf dem Gerät speichern, nie fest in die Seite schreiben.
- Keine Verbindung ins Internet für die Steuerung; nur ins eigene Heimnetz.

## Prüfen
- Jede Funktion zuerst mit dem Simulations-Treiber testen: Fahren, Richtungswechsel, Funktionen, Weichen, Verbindungsabbruch.
- Nothalt-Test gehört zu jeder Änderung: Knopf sichtbar in allen Ansichten, Befehl geht ohne Verzögerung raus, Warteschlange ist danach leer.
