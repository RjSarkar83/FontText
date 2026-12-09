# अ·A·অ Alphabet Designer

Creative Suite se **Alphabet Designer** kholein. Is workspace mein paanch in-app tabs hain: **Font Designer**, **Calligraphy Lab**, **Typography Studio**, **Print & Stationery Studio**, aur **Gallery** (A–Z Sector Tours). Tab badalte waqt app se bahar nahi jaana padta; calligraphy aur typography ke tools isi workspace ke andar khulte hain. English, Hindi aur Bangla ke liye multilingual starter outlines pehle se loaded hain:

1. **Font ka naam** — top bar mein family name set karein.
2. **Bhasha aur akshar chunein** — left panel se English / हिंदी / বাংলা select karke glyph par tap karein.
3. **Edit ya draw karein** — Points ya Pencil se selected glyph edit karein. Sab letters par ek common width/slant chahiye to `Optional settings → One shared look` mein values set karke `Apply to all glyphs` dabayein. Baad mein naye glyph banayein to wahi values dobara Apply karein; pehle se styled glyphs double-transform nahi honge. Undo available hai.
4. **Preview & export** — `Test` se specimen check karein, phir `Export .TTF`. Project JSON se save/open hota hai.

## Starter coverage and limitations
- The picker has 269 unique entries. Bundled Alkatra Regular outlines are preloaded for 256. Common nukta letters missing from the source are approximated by combining a base glyph and nukta mark; rare unsupported forms remain blank until drawn.
- `Apply to all glyphs` is a shared geometric width/slant transform. It changes every ready outline while preserving each character's distinct shape. It does **not** infer all alphabet letters from one design such as A/अ/অ.
- The starter is licensed under SIL OFL 1.1. Starter-based TTF exports embed the copyright and full license text in font metadata.
- The TTF builder writes simple TrueType outlines and a Unicode cmap; it does not preserve Alkatra's GSUB/GPOS. Automatic Indic conjunct shaping and matra placement are not supported. Hindi/Bengali word rendering is experimental, not production-ready.
- Export includes ready glyphs only. Project JSON saves your edits and transforms; the bundled starter remains a separately licensed base resource.
