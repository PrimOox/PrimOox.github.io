# primoox.github.io

Personal site and résumé of Diego Pereira — https://primoox.github.io

Everything comes from one file: `src/content.js`. Edit the text there, then rebuild.

## Rebuild

```bash
npm install                     # once, installs the Word generator
pip install playwright          # once, renders the PDFs with Chrome
npm run build                   # site (index.html, pt/), cv/*.pdf and cv/*.docx
```

Commit and push: GitHub Pages publishes the `main` branch automatically.

## Layout

- `index.html`, `pt/index.html` — generated site (English / Portuguese)
- `assets/` — stylesheet and self-hosted IBM Plex fonts (SIL Open Font License)
- `cv/` — generated résumés, PDF and Word
- `src/` — content and build scripts
