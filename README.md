# protokolleditionen.eu – Arbeitskreis Digitale Protokolleditionen

Dies ist das Repositorium für die Webseite des **Arbeitskreises Digitale Protokolleditionen**: [www.protokolleditionen.eu](https://www.protokolleditionen.eu).

---

## 1. Was beim Relaunch (Dezember 2026) gemacht wurde

Die Webseite wurde von dem bisherigen, technisch veralteten Jekyll-Setup (*Forever Jekyll*) auf **[Astro](https://astro.build)** (Open Source, MIT-Lizenz) umgestellt. Alle bisherigen Inhalte, Bilder und URLs wurden vollständig übernommen.

### Technik & Datenschutz
- **Rein statische Auslieferung:** Astro erzeugt beim Build gewöhnliche statische HTML- und CSS-Dateien. Auf allen Leseseiten wird **kein JavaScript** geladen (nur auf der Suchseite `/search/` läuft ein kleines lokales Suchskript).
- **Keine externen Drittanbieter (Zero-Third-Party / DSGVO):** Sämtliche externen CDN-Einbindungen der alten Seite (u. a. `unpkg.com`, `cdn.jsdelivr.net`, `cdn.plyr.io` für KaTeX, Mermaid, Plyr, GLightbox, Fork-Awesome, Darkmode-js, SimpleJekyllSearch) wurden restlos entfernt.
- **Selbst gehostete Schriften:** *Source Serif 4* (Fließtext, Überschriften, echte Kapitälchen) und *IBM Plex Sans* (Navigation und Metadaten) werden lokal als WOFF2-Dateien ausgeliefert. Es werden keine Cookies gesetzt und keine Daten an externe Dienste übertragen.
- **Aktualisierte Rechtsseiten:** Neue Seite [`/datenschutz/`](src/pages/datenschutz.astro) mit transparenten DSGVO-Hinweisen (inkl. Hosting über GitHub Pages) sowie aktualisiertes [`/impressum/`](src/pages/impressum.astro) (§ 5 DDG / § 5 ECG) bei unveränderten Verantwortlichkeiten.
- **Erhaltene URLs & Feeds:** Alle 23 bestehenden Beiträge behalten exakt ihre bisherigen Jekyll-Permalinks (`/:categories/:year/:month/:day/:title/`), ebenso bleiben `/ueber-uns/`, `/impressum/`, `/archive/`, `/categories/`, `/search/` und der RSS-Feed unter `/feed.xml` erhalten. Die wenigen alten Liquid-`post_url`-Verweise wurden in reguläre Markdown-Links überführt.
- **Automatisches Deployment:** Über die GitHub Action [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) wird die Seite bei jedem Push oder Pull-Request-Merge auf `main` automatisch gebaut und auf GitHub Pages veröffentlicht. Die Domain `protokolleditionen.eu` ist in der GitHub-Organisation verifiziert.

### Gestaltung & Barrierefreiheit
- **Editorial-Design („Editionsband mit Marginalspalte“):** Asymmetrisches Raster mit schmaler linker Randspalte für Datum und Kategorie neben einer auf 60–75 Zeichen begrenzten Lesespalte (auf Smartphones einspaltig).
- **Zurückhaltende Farbpalette:** Warmes Werkdruckpapier (`#FAF8F4`), dunkles Anthrazit (`#222426`) und Tintenblau (`#1B4965`) mit WCAG-2.2-AA/AAA-Kontrasten. Gliederung über Weißraum, feine Haarlinien und echte Serif-Kapitälchen statt Boxen oder Karten.
- **Einheitlich deutsche Oberfläche & Druckansicht:** Alle englischen Template-Reste wurden beseitigt; eine eigene Druckansicht (`@media print`) blendet Navigation/Fußzeile aus und druckt externe Link-URLs sauber mit aus.

---

## 2. Anleitung: Neuen Artikel in Markdown erstellen

Für neue Beiträge ist **keine lokale Installation** nötig – sie können direkt über die GitHub-Weboberfläche, einen Fork/Pull Request oder per Git-Push angelegt werden.

### Schritt 1: Datei anlegen
Lege im Ordner **`src/content/posts/`** eine neue Markdown-Datei nach folgendem Namensschema an:

```text
JJJJ-MM-TT-Kurzer-Titel.md
```

**Beispiel:** `src/content/posts/2027-04-15-Fruehjahrstreffen-Arbeitskreis.md`

- Das Datum im Dateinamen (`JJJJ-MM-TT`) bestimmt automatisch das Veröffentlichungsdatum und die URL des Beitrags.
- Bitte im Dateinamen möglichst keine Leerzeichen oder Umlaute verwenden (Bindestriche `-` statt Leerzeichen, `ae`/`oe`/`ue` statt `ä`/`ö`/`ü`).

### Schritt 2: Kopfbereich (Frontmatter) und Text schreiben
Jede Datei beginnt mit einem kurzen YAML-Kopfbereich zwischen zwei `---`-Linien:

```markdown
---
title: Frühjahrstreffen des Arbeitskreises
categories: [Aktuelles]
---

Kurzer einleitender Absatz, der auch auf der Startseite als Vorschau erscheint.
Links wie [TEI-XML](https://tei-c.org) oder *Hervorhebungen* funktionieren hier ganz normal.

<!--more-->

Ab hier folgt der restliche Text des Beitrags, der erst auf der vollständigen
Beitragsseite angezeigt wird.
```

**Hinweise zu den Feldern:**
- `title`: Überschrift des Beitrags. Bei Sonderzeichen (z. B. Doppelpunkt `:` im Titel) den Titel in einfache Anführungszeichen setzen: `title: 'Tagung: Digitale Editionen'`.
- `categories`: Eine oder mehrere Kategorien in eckigen Klammern, z. B. `[Aktuelles]` oder `[Aktuelles, Veröffentlichungen]`.
- `<!--more-->`: Optionaler Trenner. Alles davor erscheint als Vorschau auf der Startseite (inklusive Links, Formatierungen und ggf. Bildern). Fehlt der Trenner, nutzt Astro automatisch die ersten ein bis zwei Absätze.

### Schritt 3: Bilder einbinden (optional)
1. Bilddatei im Ordner **`public/assets/image/`** ablegen (z. B. `2027-04-15-gruppenfoto.jpg`).
2. Im Markdown-Beitrag wie gewohnt verlinken:

```markdown
![Kurze Bildbeschreibung für Screenreader](/assets/image/2027-04-15-gruppenfoto.jpg)
```

### Schritt 4: Veröffentlichen
Sobald die Datei auf den Branch `main` gepusht (oder per Pull Request gemergt) wird, startet automatisch der Workflow **Deploy to GitHub Pages**. Nach ca. 30 Sekunden ist der neue Beitrag auf `www.protokolleditionen.eu` online – inklusive aktualisiertem Archiv, Volltextsuche und RSS-Feed.

---

## 3. Projektstruktur (Überblick)

```text
├── .github/workflows/deploy.yml   # Automatisches Build & Deployment auf GitHub Pages
├── public/
│   ├── CNAME                      # Custom Domain (www.protokolleditionen.eu)
│   └── assets/image/              # Alle Bilder und das Logo
├── src/
│   ├── content/posts/             # Alle Blog-Beiträge (Markdown)
│   ├── content.config.ts          # Schema für Beiträge
│   ├── components/                # Wiederverwendbare Bausteine (z. B. PostListItem)
│   ├── layouts/                   # Basis-, Seiten- und Beitragslayout
│   ├── lib/posts.ts               # Datumsformatierung, Permalinks, Auszüge
│   ├── pages/                     # Startseite, Über uns, Archiv, Suche, Impressum, Datenschutz, RSS
│   └── styles/
│       ├── tokens.css             # Design-Tokens (Farben, Schriften, Raster, Abstände)
│       └── global.css             # Gestaltung, Responsive-Regeln & Druckansicht
├── astro.config.mjs               # Astro-Konfiguration (Site-URL, Sitemap)
└── package.json                   # Abhängigkeiten (Astro, RSS, Sitemap, lokale Schriften)
```

---

## 4. Lokale Vorschau (optional für Entwickler)

Voraussetzung: [Node.js](https://nodejs.org/) (Version 20 oder neuer).

```bash
npm install      # Einmalig Abhängigkeiten installieren
npm run dev      # Lokale Vorschau unter http://localhost:4321
npm run build    # Produktions-Build im Ordner dist/ erzeugen
npm run preview  # Fertigen Produktions-Build lokal prüfen
```
