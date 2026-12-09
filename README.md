# अ·A·অ Alphabet Designer

GitHub Pages-ready standalone bundle for the unified Alphabet Designer. The home page offers direct launch buttons for `font-workbench.html` and the A–Z Gallery at `gallery/index.html`. The Gallery is also the last tab inside Alphabet Designer.

## Included modules
- **Font Designer** — English, Hindi (Devanagari) and Bengali (Bangla) glyph editor, shared style controls, project save/open, preview and TTF export.
- **Calligraphy Lab** — in-app tab; multiscript word lettering previews and SVG/PNG export.
- **Typography Studio** — in-app tab; editable poster layouts and typography tools.
- **Print & Stationery Studio** — in-app tab; cards, letterhead, forms, invoices, presentation and print mockups with SVG/PNG/PDF workflows.
- **Gallery** — in-app tab; A–Z Sector Tours with 226 separate WebP images, category filters, full-size views and downloads.

## Publish on GitHub Pages
1. Extract this ZIP.
2. Upload the **contents of the `ArtViSiON-Alphabet-Designer` folder** to the root of a GitHub repository (keep `vendor/` and all HTML files together).
3. Enable GitHub Pages for the repository root.
4. Open the published site; `index.html` launches the Alphabet Designer. The five tabs are inside the tool.

## Local use
Serve this folder with any static web server, then open `index.html`. Local font assets and scripts are included; typography templates may request optional web fonts from Google Fonts.

## Font/export notes
The font starter is Alkatra Regular (SIL OFL 1.1). License text is included at `vendor/fonts/ALKATRA-OFL.txt`. The TTF builder exports available glyph outlines and Unicode cmap. Indic conjunct shaping and automatic matra placement are not supported in TTF output yet; refer to `FONT-WORKBENCH-GUIDE.md` for detailed usage and limitations.
