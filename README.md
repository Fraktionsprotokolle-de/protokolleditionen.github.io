# Arbeitskreis Digitale Protokolleditionen

Dies ist das Repositorium für die Webseite des Arbeitskreises: [www.protokolleditionen.eu](https://www.protokolleditionen.eu).

Die Webseite wird mit [Astro](https://astro.build) (MIT-Lizenz) als rein statische Website erzeugt und automatisch über GitHub Actions auf GitHub Pages veröffentlicht. Alle Schriftarten (*Source Serif 4* und *IBM Plex Sans*), Bilder und Suchdaten werden lokal gehostet – ohne externe CDNs, Cookies oder Tracking.

## Neuen Beitrag anlegen

Neue Beiträge werden als Markdown-Dateien im Ordner `src/content/posts/` abgelegt. Der Dateiname folgt weiterhin dem Schema `JJJJ-MM-TT-Titel.md`:

```markdown
---
title: Mein Beitragstitel
categories: [Aktuelles]
---

Einleitungstext …

<!--more-->

Weiterer Text des Beitrags …
```

- **Bilder** werden wie bisher im Ordner `public/assets/image/` abgelegt und im Beitrag mit `/assets/image/dateiname.jpg` verlinkt.
- **Veröffentlichung:** Nach einem Push oder Merge auf `main` baut und veröffentlicht GitHub Actions die Seite automatisch.

## Weitere Seiten

- `src/pages/ueber-uns.astro` – Profil und Mitgliederliste
- `src/pages/impressum.astro` – Impressum
- `src/pages/datenschutz.astro` – Datenschutzhinweise
- `src/styles/tokens.css` & `src/styles/global.css` – Design-Tokens und Typografie

## Lokale Vorschau (optional)

```bash
npm install
npm run dev
```

Für einen Produktions-Build:

```bash
npm run build
npm run preview
```

## Einmalige GitHub-Pages-Einstellung

In den Repository-Einstellungen auf GitHub unter **Settings → Pages → Build and deployment → Source** einmalig **GitHub Actions** auswählen.
