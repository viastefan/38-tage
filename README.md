# 38 Tage

**Agenten arbeiten. 38 Tage steuert.**

Website der 38 Tage — Steuerungs- und Betriebsschicht für KI-Agenten im Unternehmen:
Rechte, Freigabe, Protokoll, Not-Aus. Host Stefan Dirnberger, Forma SI.

## Stack

Statisch, kein Build-Schritt, keine Abhängigkeiten:

- `index.html` — Inhalt
- `styles.css` — Design (Apple-clean, Bento `#f5f5f7`, Blau `#2E5BFF` / Weiß)
- `script.js` — Scroll-Reveal (Fade/Translate), Freigabe-Demo, Not-Aus, Kopieren
- `favicon.svg` — Logo-Zeichen weiß auf Blau
- `vercel.json` — Clean URLs, Security- und Cache-Header

## Lokal ansehen

```sh
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

Repo mit Vercel verbinden, Framework-Preset **Other**, kein Build-Command,
Output-Verzeichnis ist das Repo-Root. Jeder Push auf `main` geht live.

## Regeln

- Logo-Zeichen treu zur Vorlage: offene 3 links, geschlossene 8 rechts.
- Wenig Text, große Typo, keine Labels, keine Schatten-Orgien.
- Keine erfundenen Kunden, Zahlen oder Bewertungen.
- Motion nur sanft, `prefers-reduced-motion` wird respektiert.
