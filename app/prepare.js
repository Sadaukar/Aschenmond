// Kopiert das Spiel (../index.html) nach build/ und ersetzt die Google-Schrift
// durch die mitgelieferte Cinzel-Schrift, damit das Spiel offline vollständig läuft.
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'index.html');
const out = path.join(__dirname, 'build');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });

let html = fs.readFileSync(src, 'utf8');
const fontLink = /<link[^>]+fonts\.googleapis\.com[^>]*>/;
const localFonts = `<style>
@font-face{font-family:'Cinzel';font-style:normal;font-weight:500;font-display:swap;src:url(fonts/cinzel-latin-500-normal.woff2) format('woff2')}
@font-face{font-family:'Cinzel';font-style:normal;font-weight:700;font-display:swap;src:url(fonts/cinzel-latin-700-normal.woff2) format('woff2')}
</style>`;
if (!fontLink.test(html)) console.warn('Hinweis: Google-Fonts-Link nicht gefunden, Schrift wird nicht ersetzt.');
html = html.replace(fontLink, localFonts);
fs.writeFileSync(path.join(out, 'index.html'), html);

for (const f of fs.readdirSync(path.join(__dirname, 'fonts'))) {
  fs.copyFileSync(path.join(__dirname, 'fonts', f), path.join(out, 'fonts', f));
}
console.log('Spiel nach app/build/ kopiert.');
