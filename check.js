// Run after editing data.js: node check.js
const fs = require('fs'), assert = require('assert');
const { PACKAGES, PLACES, PHOTOS, SITE, TIERS, THEMES, GALLERY } = new Function(fs.readFileSync('photos.js', 'utf8') + fs.readFileSync('data.js', 'utf8') + ';return {PACKAGES,PLACES,PHOTOS,SITE,TIERS,THEMES,GALLERY}')();
assert.equal(new Set(PACKAGES.map(p => p.id)).size, PACKAGES.length, 'two packages share an id');
for (const p of PACKAGES) {
  assert.equal(p.days.length, p.route.reduce((s, r) => s + r[1], 0) + 1, `${p.id}: days must be nights + 1`);
  assert(PHOTOS[p.photo], `${p.id}: photo missing`);
  assert(p.gallery.length > 1 && p.gallery.every(g => PHOTOS[g]), `${p.id}: gallery photo missing`);
  assert(p.places.every(k => PLACES[k]), `${p.id}: unknown place`);
  assert(p.price.length === TIERS.length && p.price.every((n, i) => n > (p.price[i - 1] || 0)), `${p.id}: prices must rise by hotel level`);
}
for (const [k, v] of Object.entries(PLACES)) assert(PHOTOS[v.photo] && PACKAGES.some(p => p.places.includes(k)), `${k}: needs a photo and a package`);
for (const [k, t] of Object.entries(THEMES)) assert(PHOTOS[t.photo] && t.gallery.length && t.gallery.every(g => PHOTOS[g]) && t.packages.length && t.packages.every(id => PACKAGES.some(p => p.id === id)), `theme ${k}: unknown photo or package`);
assert(GALLERY.every(g => PHOTOS[g]), 'gallery page: photo missing');
for (const k of Object.keys(PHOTOS)) for (const s of ['', '-s']) assert(fs.existsSync(`img/photos/${k}${s}.webp`), `${k}${s}.webp missing in img/photos`);
for (const f of fs.readdirSync('.').filter(f => f.endsWith('.html'))) {
  const h = fs.readFileSync(f, 'utf8');
  for (const [, u] of h.matchAll(/(?:href|src)="([^":#?]+)[^":]*"/g)) assert(fs.existsSync(u), `${f}: broken link ${u}`);
  for (const [, ids] of h.matchAll(/data-cards="([^"]+)"/g)) for (const id of ids.split(' ')) assert(PACKAGES.some(p => p.id === id), `${f}: unknown package ${id}`);
}
console.log(`OK: ${PACKAGES.length} packages, ${Object.keys(PLACES).length} places`);
if (/00000/.test(SITE.phone + SITE.whatsapp)) console.log('REMINDER: phone and WhatsApp are still placeholders in data.js');
