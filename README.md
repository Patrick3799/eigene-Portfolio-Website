# Portfolio-Website — Anleitung

Diese Anleitung richtet sich an dich als Designer (nicht als Entwickler). Sie erklärt, wo du welche Inhalte änderst, ohne dass du Code verstehen musst.

## 1. Projekt lokal starten

Einmalig:

```
npm install
```

Danach jedes Mal, wenn du an der Seite arbeiten willst:

```
npm run dev
```

Die Seite läuft dann unter `http://localhost:4321`. Änderungen an Texten/Bildern erscheinen automatisch im Browser.

## 2. Wo du was änderst

| Was | Datei |
|---|---|
| Dein Name, Rolle, E-Mail, Navigation | `src/data/site.ts` |
| Startseite (Texte) | `src/pages/index.astro` |
| Über mich (Werdegang, Skills) | `src/pages/ueber-mich.astro` |
| Kontaktseite (Text um das Formular herum) | `src/pages/kontakt.astro` |
| Impressum | `src/pages/impressum.astro` |
| Datenschutzerklärung | `src/pages/datenschutz.astro` |
| Referenzprojekte | `src/content/projects/*.md` (eine Datei pro Projekt) |
| Blogartikel | `src/content/blog/*.md` (eine Datei pro Artikel) |

Suche in diesen Dateien nach `TODO:` — dort findest du alle Stellen, die noch echte Inhalte statt Platzhaltertexte brauchen.

## 3. Ein neues Referenzprojekt hinzufügen

1. Kopiere z. B. `src/content/projects/projekt-eins.md` und benenne die Kopie um (z. B. `mein-neues-projekt.md`). Der Dateiname wird automatisch zur URL: `/portfolio/mein-neues-projekt`.
2. Passe die Angaben oben in der Datei an (zwischen den `---`-Linien): Titel, Kunde, Kurzbeschreibung, Skills, Link zur Live-Seite, Bilder.
3. Lege deine Bilder in einem neuen Ordner unter `public/images/projects/` ab und trage die Pfade bei `coverImage` und `gallery` ein.
4. Schreibe den eigentlichen Projekttext unterhalb der zweiten `---`-Linie.

Die Reihenfolge im Portfolio-Grid steuerst du über das Feld `order` (kleinere Zahl = weiter vorne).

## 4. Eigene Bilder statt Platzhalter

Alle aktuellen Bilder unter `public/images/projects/` sind bewusst einfache Platzhalter-Grafiken (erkennbar am Hinweistext "PLATZHALTERBILD — ERSETZEN"). Ersetze sie durch echte Screenshots/Fotos mit demselben Dateinamen — oder passe die Pfade in den jeweiligen `.md`-Dateien an, wenn du andere Dateinamen verwendest.

Empfehlung: Bilder vor dem Hochladen als JPG/WebP komprimieren (z. B. mit [squoosh.app](https://squoosh.app)), damit die Seite schnell lädt.

## 5. Kontaktformular anschließen

Das Formular sendet aktuell an eine Platzhalter-URL. So aktivierst du es:

1. Kopiere `.env.example` zu einer neuen Datei `.env` (im selben Ordner).
2. Bei **Formspree**: Konto auf [formspree.io](https://formspree.io) anlegen, Formular erstellen, die angezeigte Endpoint-URL (`https://formspree.io/f/xxxxabcd`) in `.env` bei `PUBLIC_CONTACT_FORM_ENDPOINT` eintragen.
3. Bei **Web3Forms**: Auf [web3forms.com](https://web3forms.com) einen Access Key erzeugen. In `.env` `PUBLIC_CONTACT_FORM_ENDPOINT="https://api.web3forms.com/submit"` setzen und zusätzlich in `src/components/ContactForm.astro` ein verstecktes Feld mit deinem Access Key ergänzen (Kommentar im Code zeigt, wie).
4. Seite neu starten (`npm run dev` erneut ausführen), damit die neue `.env` geladen wird.

**Wichtig:** Die `.env`-Datei nicht auf GitHub hochladen (ist bereits in `.gitignore` ausgeschlossen) — beim Deployment trägst du den Wert stattdessen als Umgebungsvariable bei Vercel/Netlify ein (siehe Schritt 7).

## 6. Blog aktivieren

Die technische Struktur für einen Blog ist fertig eingerichtet (`/blog` und `/blog/dein-artikel` funktionieren bereits), taucht aber noch nicht in der Hauptnavigation auf. Sobald du bereit bist:

1. Öffne `src/data/site.ts`.
2. Ergänze in `mainNav` eine Zeile wie `{ label: "Blog", href: "/blog" }`.

Neue Artikel legst du wie in Abschnitt 3 beschrieben als neue `.md`-Datei in `src/content/blog/` an.

## 7. Deployment (Hostinger)

Das Projekt ist als statische Seite vorbereitet (`output: "static"` in `astro.config.mjs`) — der fertige Build landet komplett im Ordner `dist/`, den du bei Hostinger hochlädst.

**Schritt für Schritt:**
1. Lokal bauen: `npm run build` (erzeugt den Ordner `dist/`).
2. Im Hostinger hPanel prüfen, ob dein Tarif Git-Deployment unterstützt (dann kannst du das Repo direkt verbinden und mit Build-Befehl `npm run build` sowie Output-Ordner `dist` automatisch deployen).
3. Falls kein Git-Deployment verfügbar ist: im hPanel den **Dateimanager** (oder FTP, z. B. mit FileZilla) öffnen und den **Inhalt** des `dist/`-Ordners (nicht den Ordner selbst) in `public_html/` deiner Domain hochladen.
4. Nach jeder inhaltlichen Änderung musst du `npm run build` erneut ausführen und die neuen Dateien in `public_html/` hochladen (bzw. bei Git-Deployment einfach pushen).

**Nicht vergessen:**
- In `astro.config.mjs` die Variable `SITE_URL` auf deine echte Domain setzen, sobald du eine hast (wird für Sitemap und Social-Vorschaubilder gebraucht).
- `.env` wird beim Build eingelesen — trage `PUBLIC_CONTACT_FORM_ENDPOINT` also **vor** dem `npm run build`-Befehl lokal ein (bei Git-Deployment: als Umgebungsvariable im hPanel-Build-Schritt, falls dein Tarif das unterstützt).
- Vor dem ersten Live-Gang: echte E-Mail-Adresse in `src/data/site.ts` eintragen und Rechtsform/USt-IdNr. im Impressum klären (siehe Abschnitt 8).

## 8. Rechtliche Hinweise

Impressum und Datenschutzerklärung enthalten nur strukturierte Platzhalter, keine fertigen Rechtstexte. Vor dem Live-Gang unbedingt mit echten Angaben füllen — im Zweifel einen Generator (z. B. e-recht24.de) nutzen oder rechtlich prüfen lassen.
