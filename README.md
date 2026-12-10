# अ·A·অ Alphabet Designer

GitHub Pages-ready standalone bundle for the unified Alphabet Designer. The home page offers direct launch buttons for `font-workbench.html` and the A–Z Gallery at `gallery/index.html`, plus a link to `color-palette.html`. The Gallery is also the last tab inside Alphabet Designer.

## Included modules
- **Font Designer** — English, Hindi (Devanagari) and Bengali (Bangla) glyph editor; drag `W/H/S` handles to vary width, height and slant; use the `✦` Magic Polish handle, Condensed/Wide/Tall/Lean presets, and round straight outline corners. Theory Assist fits selected outlines to cap/x-height metrics and applies optical overshoot to supported round Latin glyphs. Typeface Style Workshop includes Serif, Sans Serif, Slab Serif, Script & Handwritten, Monospaced (all-script or Latin-only cell), Display & Decorative, Blackletter, Clean & Modern, Calligraphy & Decorative, Official & Legacy, and a saveable `My Style` profile. Project save/open, preview and TTF export.
- **Calligraphy Lab** — in-app tab; multiscript word lettering previews and SVG/PNG export.
- **Typography Studio** — in-app tab; editable poster layouts and typography tools.
- **Print & Stationery Studio** — in-app tab; cards, letterhead, forms, invoices, presentation and print mockups with SVG/PNG/PDF workflows.
- **Gallery** — in-app tab; A–Z Sector Tours with 226 separate WebP images, category filters, full-size views and downloads.
- **Color Palette** — standalone `color-palette.html` with the reference’s five HEX swatches, responsive Sonoma-inspired glass chrome, and working copy-color / copy-all controls.

## Visual design system
- Professional type pairing is bundled locally: Montserrat for interface text and Playfair Display for editorial headings. Both variable fonts are self-hosted with their SIL Open Font License notices, so the design works offline without Google Fonts/CDN access.
- A shared `assets/macos-sonoma.css` layer gives the landing page and editor suite system typography, macOS-blue actions, rounded controls, translucent toolbars, and softened icon tiles; editor artwork keeps its own editable colors and styling.
- The landing palette uses a light Sonoma-inspired wallpaper glow. Its clean hero shows the spinning portal and a blinking, pointer-following eye. Scroll input spins and zooms the symbol; the centre transitions from `अ · A · অ / MAKE / SHAPE / EXPORT` to `Open Alphabet & Font Designer`, then opens the Designer automatically. Intentional in-page navigation remains available for exploring the rest of the site. The standalone Color Palette page pairs a frosted app window with the supplied still-life reference and responsive HEX swatches.
- The interface is macOS-inspired, not Apple branding or a claim of native Apple UI; SF fonts are used only when present, with system fallbacks.

## 2027-ready interaction updates
- Stable five-tab navigation with keyboard arrow/Home/End support.
- One Master Reshape Tool is available in Font Designer, Calligraphy Lab, Typography Studio, and Print & Stationery. It reshapes the selected glyph, word, layer, or vector artwork with width/height/slant controls and Condensed/Wide/Tall/Lean presets.
- Shape editing works by dragging W/H/S/✦ handles or by keyboard-operable sliders; no drag-only requirement.
- Magic Polish is a local, predictable transform with visible intensity and Undo—not an undisclosed AI action or cloud upload.
- Reduced-motion preference and clearer focus indicators are respected. These are accessibility-minded improvements, not a formal WCAG certification.

## Canvas-first workspace
- The working area now fills the available screen by default. Glyph/layer/template panels open from the edge dock; canvas interaction remains available, and Escape or the same dock control closes the panel.
- On phones, side panels become scrollable bottom sheets so more of the canvas stays visible. Calligraphy includes an explicit Hindi/English/Bangla word selector for mobile reshaping.
- Drawing tools are tucked behind a compact Tools control, exports are icon actions with accessible labels, and secondary guidance is hidden until requested.

## Device and browser support
- Responsive layouts cover phone, tablet, desktop, portrait and landscape across all editor tabs and the gallery; touch controls use larger targets and iOS safe-area / dynamic-viewport accommodations.
- System-font fallbacks, keyboard focus, reduced-motion and high-contrast/forced-colors preferences are included where browsers expose them. File reading and downloads have compatibility fallbacks.
- Intended for current Safari on iOS/macOS, Chrome on Android/desktop, Firefox and Edge. This is not a claim that every historical browser or device has been individually certified; the suite needs modern HTML5, canvas, SVG and WebP support.

## Publish on GitHub Pages
1. Extract this ZIP.
2. Upload the **contents of the `ArtViSiON-Alphabet-Designer` folder** to the root of a GitHub repository (keep `vendor/` and all HTML files together).
3. Enable GitHub Pages for the repository root.
4. Open the published site; `index.html` launches the Alphabet Designer. The five tabs are inside the tool.

## Local use
Serve this folder with any static web server, then open `index.html`. Local font assets and scripts are included; typography templates may request optional web fonts from Google Fonts.

## Font/export notes
The font starter is Alkatra Regular (SIL OFL 1.1). License text is included at `vendor/fonts/ALKATRA-OFL.txt`. The TTF builder exports available glyph outlines and Unicode cmap. Style-family profiles adjust proportions and metrics; they do not automatically redraw serif terminals, slab construction, calligraphic pressure, or blackletter strokes. Indic conjunct shaping and automatic matra placement are not supported in TTF output yet; refer to `FONT-WORKBENCH-GUIDE.md` for detailed usage and limitations.
