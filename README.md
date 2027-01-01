# ChemistSaathi

UP के मेडिकल स्टोर के लिए वेबसाइट सेवा की मार्केटिंग साइट। सादा HTML, CSS और JavaScript, कोई build step नहीं।

| File | What it is |
| --- | --- |
| `index.html` | Landing page |
| `features.html` | Features |
| `pricing.html` | Pricing |
| `assets/config.js` | **Prices, phone number, client names. Edit these here only.** |
| `assets/style.css` | All styles; colours are at the top |
| `assets/site.js` | Blister-strip checklist, sample website, WhatsApp links |

## Run locally

`python3 -m http.server` in this folder, then open http://localhost:8000

## Publish on GitHub Pages

Settings > Pages > Deploy from a branch > `main` / root. After buying chemistsaathi.in, enter it under Custom domain there.

The `og:image` address in each page assumes the site is live at chemistsaathi.in.

## Before going live

- Prices in `config.js` are placeholders until confirmed.
- Confirm your employer allows the client names, or set `clientNames: []`.

Font: Anek Devanagari, SIL Open Font License (`assets/fonts/OFL.txt`).
