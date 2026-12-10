# Performance audit — 6 December 2026

## Baseline checks
A Playwright pass opened the landing page, Font Workbench, Calligraphy Lab, Typography Studio, Print & Stationery Studio, and palette page on desktop. All six had zero JavaScript page errors, zero failed requests, and no horizontal overflow. Desktop document/load events were 30–195 ms in this local environment.

On the initial Font Workbench load, the page transferred about 1.83 MB. It included a 752 KB starter-glyph JSON script (needed to initialize the full glyph catalog), a 745 KB Montserrat variable TTF, and a 301 KB Playfair Display variable TTF. A 4× CPU-throttled 390 px mobile pass had a single 84 ms long task. This is a local browser benchmark, not a guarantee for every device or network.

## Change applied
Generated local WOFF subsets for the Montserrat and Playfair Display variable UI/display families, retaining Latin, punctuation, currency, arrows, and common symbols, and switched all six pages to those smaller self-hosted assets. Original full TTF files remain intact: Alkatra is still available for Devanagari/calligraphy and SVG embedding, and the full bundled assets are preserved for font users. The typeface editor's glyph dataset and editing/export behavior were not altered.

## Verification and impact
After the change, browser checks were repeated on the landing page, Font Workbench, Calligraphy Lab, Typography Studio, Print & Stationery Studio, palette page, and Gallery: zero page errors, zero failed requests, and no horizontal overflow. Chromium fetched both WOFFs successfully on each page that uses them (Montserrat: 141,796 bytes; Playfair Display: 81,632 bytes).

The Font Workbench's total resource transfer fell from about 1.83 MB to about 1.00 MB in the measured browser runs: approximately 823 KB / 45% less, while the 752 KB starter glyph dataset remains unchanged. This is an asset-weight improvement; on the separate 4× CPU-throttled 390 px run, long tasks were still observed (123–159 ms), so this change should not be represented as eliminating startup CPU work. The large glyph catalog is a remaining investigation item because it is central to the editor's out-of-box character coverage and changing its representation would need its own compatibility/latency testing.

The WOFF assets retain the variable weight axis. System fallbacks remain in the CSS stack for characters outside the deliberately Latin-oriented UI subset; Alkatra and original full TTF assets remain intact for their existing calligraphy/font-use contexts.

## Auto Redesign style-direction upgrade
The Auto Redesign card now exposes 20 writing/design directions, including Cursive & Script, Gothic & Fraktur, Double-Struck, Bubble, Small Caps, Decorated, Modern Calligraphy, Flourished Signature, Faux Calligraphy, Monospaced/Typewriter, and My Style. A scope control applies a 12-step variation cycle to either the selected glyph or all ready glyphs. The procedural profiles change actual contour coordinates and weight; Monospaced also adjusts advances. Small Caps scales capitals toward x-height, while Bubble/Decorated soften eligible corners.

This is explicitly an editable approximation, not 100% style-family accuracy. The interface and guide state that joins/ligatures, true Fraktur construction, parallel double-struck strokes, calligraphic pen contrast, and signature flourishes require dedicated outlines/manual editing or reference glyphs.

### Verification
- All 20 style choices loaded and changed the selected glyph without page errors. Twelve successive Cursive & Script recipes produced 12 distinct saved outlines.
- All-glyph scope changed all 256 ready starter outlines; Undo restored the previous glyph map.
- Small Caps reduced the tested capital A's measured height to 68.7% of its prior height, consistent with the configured x-height ratio.
- Monospaced all-scripts mode gave tested Latin, Devanagari, and Bengali characters a shared 1,200-unit advance. Selected-glyph scope changes only the chosen glyph's cell.
- A TTF exported after a Faux Calligraphy all-glyph pass (91,708 bytes) parsed successfully with fontTools: 257 cmap entries and 258 glyphs.
- On a 390 px mobile viewport, opening Controls from the workspace dock, selecting Faux Calligraphy, and generating a look succeeded with no horizontal overflow or JavaScript errors.

## Drawing tools header placement
Moved the complete Draw/Edit/Actions toolbar and its coaching hint into a closed-by-default `✎ Drawing tools` header popover; removed the duplicate Tools item from the floating dock to reclaim canvas space. The header popover is centered and viewport-bounded, closes with Escape/outside clicks, and stays open while interacting with the canvas. Desktop (1440 px), compact desktop (1024/768 px), and mobile (390 px) checks found no horizontal overflow; mobile Pencil selection and Escape-to-close passed with zero JavaScript errors.

## Landing-to-editor transition / repeat-load performance
Downward wheel input, upward touch movement, and PageDown scrub a pinned reveal while the document remains at `scrollY = 0`. The black rounded SVG mark stays fully opaque, rotates two turns, and scales up with scroll; the blinking eye enlarges and fades. When the eye reaches 25% opacity at 72% progress, Workspaces appears at 5%, then rises to 100% at full progress. Upward input can reverse the reveal until completion; the cloud handoff then opens Workbench. Reduced-motion preference bypasses the animation. The first gesture prefetches the editor and small TTF builder plus the starter catalog unless a saved project already has it, respecting Save-Data.

The first/migrating visit fetches a gzip-compressed JSON starter catalog (about 118 KB instead of the 752 KB JavaScript assignment, roughly 84% smaller); browsers without `DecompressionStream` fall back to the original script. The app now avoids saving a pristine starter project at startup; once the user makes an edit, project JSON conversion runs in a Worker and a small readiness marker replaces synchronous parsing during landing prefetch. Saved multilingual outlines and all 86 visible Latin glyphs persist; a 390 px reload after an edit restored the family name and grid in about 0.48 s under 4× CPU throttling, with no observed long tasks. A downward wheel/touch gesture starts the handoff without changing document `scrollY`. Under 4× CPU throttling, a clean pinned handoff reached the usable 86-glyph Workbench in about 1.17 s on 390 px and 1.41 s on 1440 px; there were zero failed requests or JS errors. Cold-start long tasks vary by viewport and run (one 50 ms desktop Workbench-startup task was recorded). TTF export after reload remained valid (257 cmap entries) and retained SIL OFL metadata. Timings are local and device/network dependent.

## Logo/icon polish and transition
The ArtViSiON mark is a true vector SVG, rendered with geometric precision and rounded joins. Static marks use a restrained drop shadow; square image borders, padding, and tile backgrounds are removed. The rotating hero symbol is kept filter-free to avoid extra compositing work. The black vector logo remains fully visible and opaque as it grows through two rotations with the scroll gesture; the blinking eye grows and fades while the viewport remains pinned. At the threshold, the Workspaces chip fades in from 5% and reaches full opacity at the end of progress. The Workbench's matched-color reveal clears after DOM readiness with a safety fallback. Desktop and mobile checks passed. Preview status distinguishes the initial system-font sample from the generated TTF preview and notes that missing glyphs may fall back.

## Freeze investigation and performance-only fix
Profiling traced the cold-start stall to synchronous work on the main thread: deep-copying the full starter catalog, building the initial history snapshot, and autosaving/parsing the full project in localStorage during startup/prefetch. The fix reuses the loaded starter data rather than deep-copying it, yields initialization work across animation frames, skips the redundant pristine-project autosave, and moves saved-project JSON parse/stringify into a small Web Worker. Landing prefetch checks a small marker instead of parsing the whole project. Autosave still persists after edits; reload restored a changed family name, all visible glyphs, and TTF export/license metadata. Under 4× CPU throttling, the latest full handoff had zero failed requests or JS errors; cold-start long tasks still varied by viewport and run (see the scroll/reveal measurements above). The immediate reduced-motion route also passed; one run recorded a 56 ms task under the synthetic throttle, so timings are not a guarantee for every device.

