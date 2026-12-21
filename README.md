# 38 Tage

**Agenten arbeiten. 38 Tage steuert.**

Website der 38 Tage — Steuerungs- und Betriebsschicht für KI-Agenten im Unternehmen:
Rechte, Freigabe, Protokoll, Not-Aus. Host Stefan Dirnberger, Forma SI.

## Stack

Statisch, kein Build-Schritt, keine Abhängigkeiten, keine Tracker, keine Cookies:

- `index.html` — Inhalt, Sie-Form, ein primärer CTA (38 Audit)
- `styles.css` — Apple-clean, Bento, Markenblau `#4B65F5` (aus Stefans Screenshot), Weiß, Ink `#0A0C14`
- `script.js` — Reveal mit Stagger, Mobile-Menü, Scrollspy, echte Demo-Interaktionen
  (Freigabe, Agenten-Schalter synchron mit Console, Freigabe-Regeln als Radiogruppe,
  Not-Aus mit getrenntem Neustart, Nachricht kopieren)
- `favicon.svg` — Logo-Zeichen weiß auf Markenblau
- `og-38-tage.png` — Social-Vorschau 1200 × 630
- `404.html` — ruhige Fehlerseite
- `vercel.json` — Clean URLs, Security-Header inkl. CSP, Cache-Regeln

Schrift: Systemschrift (SF/Inter-Fallback), bewusst kein Webfont — schneller und
Apple-näher. Motion nur Fade/Translate, `prefers-reduced-motion` wird respektiert,
Inhalte sind ohne JavaScript sichtbar.

## Lokal ansehen

```sh
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

Repo mit Vercel verbinden, Framework-Preset **Other**, kein Build-Command,
Output-Verzeichnis ist das Repo-Root. Jeder Push auf `main` geht live.

**Wichtig bei Änderungen:** `styles.css` und `script.js` werden immutable gecacht.
Bei jeder Änderung die Version in `index.html` erhöhen (`styles.css?v=3`,
`script.js?v=3`), sonst sehen Besucher alte Dateien.

## Vor öffentlichem Launch noch offen

- Impressum und Datenschutz mit echten Angaben ergänzen (Footer-Links)
- Finale Domain: Canonical, `og:url`, `robots.txt`, `sitemap.xml` eintragen
- Audit-Festpreis entscheiden (Website nennt bewusst keine Zahl)
- Kontaktweg final: aktuell LinkedIn-Profil + forma-si.de + Kopier-Nachricht

## Regeln

- Logo-Zeichen treu zur Vorlage: offene 3 links, geschlossene 8 rechts.
- Wenig Text, große Typo, keine Labels über Überschriften, keine Schatten-Orgien.
- Keine erfundenen Kunden, Zahlen oder Bewertungen. Demo ist als Beispiel gekennzeichnet.
