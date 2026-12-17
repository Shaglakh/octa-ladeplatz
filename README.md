# EV-Ladeplatz

Live-Belegung der 5 Ladesäulen (10 × Typ 2) am Firmenparkplatz, mit Warteliste und Tauschbörse.
Private Initiative von Kolleg:innen, kein Angebot des Arbeitgebers.

Technik: statische Seite auf GitHub Pages, Daten in Google Firebase (Firestore), Anmeldung anonym.
Mitmachen geht nur mit dem Zugangscode aus der WhatsApp-Gruppe.

---

## Einrichtung (ca. 20 Minuten, alles im Browser)

### 1. Firebase-Projekt anlegen
1. <https://console.firebase.google.com> öffnen und mit einem Google-Konto anmelden.
2. **Projekt erstellen** → Name z. B. `ev-ladeplatz` → Google Analytics **deaktivieren** → Erstellen.
3. Der kostenlose **Spark-Tarif** reicht. Keine Kreditkarte nötig.

### 2. Anonyme Anmeldung einschalten
1. Links **Build → Authentication → Jetzt starten**.
2. Reiter **Anmeldemethode** → **Anonym** → aktivieren → Speichern.

### 3. Datenbank anlegen
1. Links **Build → Firestore Database → Datenbank erstellen**.
2. Standort: **eur3 (Europa)** oder **europe-west3 (Frankfurt)**. Achtung, der Standort ist später nicht mehr änderbar.
3. **Im Produktionsmodus starten** → Erstellen.

### 4. Regeln und Zugangscode eintragen
1. In Firestore der Reiter **Regeln**.
2. Den Inhalt von `firestore.rules` komplett hineinkopieren.
3. `ZUGANGSCODE_HIER` durch euren Code ersetzen, z. B. `Typ2-Carport-47`.
   **Den echten Code nur dort eintragen, nie ins GitHub-Repo.**
4. **Veröffentlichen**.

### 5. Web-App registrieren
1. Zahnrad oben links → **Projekteinstellungen** → Reiter **Allgemein**.
2. Unten bei „Meine Apps“ auf das **`</>`-Symbol (Web)** → Name `ev-ladeplatz` → Firebase Hosting **nicht** anhaken → App registrieren.
3. Die angezeigten Werte (`apiKey`, `authDomain`, `projectId` …) in `firebase-config.js` übernehmen.
4. Dort auch `contact` mit deinem Namen und Kontaktweg ausfüllen (für den Datenschutz-Hinweis).

### 6. Auf GitHub veröffentlichen
1. Auf GitHub ein neues **öffentliches** Repo anlegen, z. B. `ev-ladeplatz`.
2. **Add file → Upload files** → alle Dateien aus diesem Ordner hochladen → Commit.
3. Im Repo **Settings → Pages** → Source: **Deploy from a branch** → Branch `main`, Ordner `/ (root)` → Save.
4. Nach 1–2 Minuten ist die Seite erreichbar unter `https://<github-name>.github.io/ev-ladeplatz/`.

### 7. Domain in Firebase freigeben
1. Firebase → **Authentication → Einstellungen → Autorisierte Domains** → **Domain hinzufügen**.
2. `<github-name>.github.io` eintragen.

### 8. (Empfohlen) API-Key auf eure Seite beschränken
1. <https://console.cloud.google.com/apis/credentials> öffnen und das Firebase-Projekt auswählen.
2. Den Key „Browser key (auto created by Firebase)“ öffnen.
3. Anwendungseinschränkung: **Websites** → `https://<github-name>.github.io/*` hinzufügen → Speichern.

### 9. Testen und starten
- Seite öffnen, Code eingeben, Namen setzen, einen Ladepunkt testweise belegen und wieder freigeben.
- Mit 2–3 Kolleg:innen eine Woche parallel zur WhatsApp-Gruppe testen.
- Link und Code in der Gruppe anpinnen. Am Handy über „Zum Startbildschirm hinzufügen“ als App ablegen.

---

## Betrieb

- **Code ändern:** In den Firestore-Regeln den Code austauschen und veröffentlichen. Bereits freigeschaltete Geräte bleiben freigeschaltet.
- **Alle aussperren:** In Firestore → Daten die Sammlung `members` löschen. Danach muss jeder den (neuen) Code neu eingeben.
- **Platz zurücksetzen:** In der App auf „Frei“ stellen. Alternativ das Dokument unter `slots` in der Konsole löschen.
- **Aufräumen:** Nachrichten und Wartelisten-Einträge älter als 36 h werden von der App automatisch gelöscht.
- **Kosten:** Die Gratis-Grenzen (50.000 Lese- und 20.000 Schreibvorgänge pro Tag) reichen für ein paar Dutzend Leute locker.

## Admin-Bereich (ab 2.0)

- Unten auf der Seite **Admin** tippen und den 6-stelligen Admin-Code eingeben (einmal pro Gerät).
- Den Admin-Code legst du in den Firestore-Regeln fest (`ADMINCODE_HIER`), nur in der Konsole, nie im Repo.
- Admins können: Hinweise schreiben/bearbeiten/löschen und per WhatsApp teilen, den Link zur WhatsApp-Gruppe hinterlegen (nur für Mitglieder sichtbar), Nachrichten löschen, Nutzer sperren und entsperren.
- **Admin-Rechte entziehen:** In Firestore → Daten das Dokument unter `admins` löschen. Allen entziehen: Sammlung `admins` löschen und Admin-Code ändern.
- **Sperren hat Grenzen:** Wer sein Handy/Browser zurücksetzt, bekommt eine neue anonyme Kennung und kann mit dem Zugangscode wieder rein. Dann hilft nur: Zugangscode ändern und Sammlung `members` löschen.

## Übersetzungen

Alle Texte stehen in `i18n.js`. Kolleg:innen können Korrekturen direkt dort machen. `{0}`, `{1}` sind Platzhalter und müssen erhalten bleiben. Fehlt ein Text, wird Englisch angezeigt.

## Versionen

| Version | Datum | Änderung |
|---|---|---|
| 2.1 | 17.12.2026 | Warteliste: „Entfernen“ nur noch für eigenen Eintrag und Admins (Regel optional für harte Sperre) |
| 2.0 | 17.12.2026 | 8 Sprachen (neue Datei i18n.js), Admin-Bereich mit 6-stelligem Code, Hinweise bearbeiten, Nutzer sperren, WhatsApp-Gruppe/Teilen; neue Firestore-Regeln komplett |
| 1.9 | 17.12.2026 | Hinweis Bodenmarkierungen ab ca. März 2027 (Banner + FAQ), keine Regel-Änderung |
| 1.8 | 17.12.2026 | Hilfe-Knopf und FAQ (Deutsch/Englisch), keine Regel-Änderung |
| 1.7 | 17.12.2026 | R&D-Ladestation (R1, R2, fixe Kabel, anderer Parkplatz), startet als defekt; Regeln: Ladepunkt-Liste + Warteliste um R&D erweitert |
| 1.6 | 17.12.2026 | Deutsch/Englisch mit Flaggen-Umschalter, automatische Meldungen zweisprachig; Regel-Zeile Tauschbörse erweitert |
| 1.5 | 17.12.2026 | Warteliste mit Wunsch-Säule, automatisch austragen beim Belegen, „Als Nächstes“ bei Freigabe; Regel-Zeile Warteliste erweitert |
| 1.4 | 16.12.2026 | Status „Defekt“ + Mail an Haustechnik, Regel-Zeile `status in [...]` um 'defekt' erweitert |
| 1.3 | 16.12.2026 | WhatsApp-Knopf (freiwillige Nummer), neue Firestore-Regeln nötig |
| 1.2 | 16.12.2026 | Orange „Fertig – abhängen“ nach Ablauf der Ladezeit, grau erst nach 14 h |
| 1.1 | 15.12.2026 | „Frei – sofort freigeben“ mit einem Tipp |
| 1.0 | 15.12.2026 | Erste GitHub-Version mit Firebase und Zugangscode |

Bei jeder Änderung die Zeile `id="ver"` in `index.html` und diese Tabelle anpassen.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Die App |
| `i18n.js` | Alle Texte in 8 Sprachen |
| `firebase-config.js` | Firebase-Zugangsdaten und Kontakt |
| `firestore.rules` | Vorlage für die Sicherheitsregeln (Code nur in der Konsole eintragen!) |
| `manifest.webmanifest`, `icon.svg` | App-Icon für den Startbildschirm |
