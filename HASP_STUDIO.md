# HASP Studio

Dieser Fork erweitert openHASP um lokale Funktionen für HASP Studio.

## Ziele

- openHASP-Kompatibilität vollständig erhalten
- HASP Studio direkt auf dem ESP32-Panel nutzbar machen
- lokale API für HASP Studio erweitern
- später echten WLAN-Scan direkt auf dem ESP32 bereitstellen
- mehrere WLAN-Profile verwalten
- später Panel-Synchronisierung und Bluetooth-Unterstützung ergänzen

## Zielhardware

Guition ESP32-S3-4848S040 16MB

PlatformIO-Umgebung:

`esp32-s3-4848s040_16MB`

## Wichtige Regeln

Bestehendes openHASP-Verhalten soll erhalten bleiben.

Ohne ausdrückliche Freigabe dürfen insbesondere nicht verändert werden:

- WLAN-Zugangsdaten
- Hostname
- MQTT-Einstellungen
- Display-Konfiguration
- vorhandene Seiten
- Benutzerdateien
- Partitionslayout
- bestehende Geräteeinstellungen

Firmware wird erst auf ein physisches Panel übertragen, nachdem der Build erfolgreich geprüft wurde.

## HASP-Studio-API

Die API läuft auf dem **synchronen** HTTP-Server (`src/sys/svc/hasp_http.cpp`, `WebServer`).
Sie nutzt keinen zweiten HTTP-Server. Der asynchrone Pfad (`HASP_USE_HTTP_ASYNC`) bleibt unverändert aus.

### GET /api/hasp-studio/status

Liefert Hostname, IP, SSID und RSSI. Keine Secrets.

```json
{ "ok": true, "hostname": "panel", "ip": "192.168.x.x", "ssid": "Haus1", "rssi": -48 }
```

### GET /api/hasp-studio/wifi/scan

- `?force=1` startet einen neuen Scan, auch wenn der Cache noch gültig ist.
- Während eines Scans: `{"ok": true, "scanning": true, "networks": []}`
- Nach Abschluss: `{"ok": true, "scanning": false, "networks": [{"ssid": "Haus1", "rssi": -48, "channel": 6, "secure": true, ...}]}`
- Pro WLAN: `ssid`, `rssi`, `channel`, `secure`, `bssid`, `encryption`. Passwörter werden nie ausgegeben.

### Verhalten des Scans

- Asynchron (`WiFi.scanNetworks(true)`), blockiert den Request nicht.
- Parallele Scans werden verhindert (Flag `wifi_scan_in_progress`).
- Cache 30 s. Der Zeitvergleich über `millis()` ist überlauffest (vorzeichenlose Subtraktion).
- Ergebnisse werden mit `WiFi.scanDelete()` aufgeräumt, Speicher wird mit `free()` freigegeben.

### Authentifizierung

Beide Endpoints nutzen `http_is_authenticated()` wie alle anderen Routen. Ist kein HTTP-Passwort gesetzt, sind sie offen wie der Rest der Web-API.

### Prüfung (ohne Flash, nur Build und Lesezugriff)

1. GitHub Actions: Workflow `HASP Studio Fast Build` muss grün sein, Artefakt `hasp-studio-guition-4848s040-16MB` muss existieren.
2. Auf dem Panel nach Freigabe, nicht vorher:
   - `curl http://panel.local/api/hasp-studio/status`
   - `curl "http://panel.local/api/hasp-studio/wifi/scan?force=1"` und danach erneut ohne `force`

### Status

🟡 Code lokal umgesetzt, Build auf GitHub noch ausstehend, Panel-Test ausstehend.
