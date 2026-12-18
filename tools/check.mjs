// Sanity checks for the content and the pure logic. Run: node tools/check.mjs
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CONFIG } from '../data/config.js';
import { ARTWORKS, ARTIST_PHOTOS, CATEGORIES } from '../data/artworks.js';
import { SERVICES } from '../data/services.js';
import { layout } from '../src/gallery.js';
import { messages, waUrl } from '../src/whatsapp.js';

const file = (p) => existsSync(new URL(`../${p}`, import.meta.url));
const live = ARTWORKS.filter((a) => a.published);
assert.equal(new Set(ARTWORKS.map((a) => a.id)).size, ARTWORKS.length, 'artwork ids must be unique');
assert.equal(new Set(live.map((a) => a.image)).size, live.length, 'no image may be used for two artworks');
for (const a of ARTWORKS) {
  for (const c of [a.category, ...(a.alsoIn || [])]) assert(CATEGORIES.includes(c), `${a.id}: unknown category "${c}"`);
  if (a.published) for (const p of [a.image, a.thumb, ...(a.galleryImages || []).map((g) => g.src)].filter((p, i) => p || !i)) assert(p && file(p), `${a.id}: missing file ${p}`);
}
for (const p of Object.values(ARTIST_PHOTOS)) assert(file(p.src), `missing file ${p.src}`);
assert(file(CONFIG.partner.logo), 'missing partner logo');
for (const p of Object.values(CONFIG.logo)) assert(file(p), `missing file ${p}`);
for (const s of SERVICES) {
  assert(live.some((a) => a.id === s.image), `service ${s.id}: image is not a published artwork`);
}

// Works on the same wall never overlap, now or with 100 of them.
const measured = live.map((a) => ({ width: 4, height: 3, ...a }));
for (const n of [1, measured.length, 100]) {
  const { items, Ro, Ri } = layout(Array.from({ length: n }, (_, i) => measured[i % measured.length]), CONFIG.gallery);
  for (const inner of [true, false]) {
    const row = items.filter((i) => i.inner === inner), R = inner ? Ri : Ro;
    row.forEach((it, i) => {
      if (row.length < 2) return;
      const next = row[(i + 1) % row.length], arc = ((next.s - it.s + Math.PI * 2) % (Math.PI * 2)) * R;
      assert(arc - (it.w + next.w) / 2 > CONFIG.gallery.minGap - 0.01, `${n} works: ${it.work.id} is too close to ${next.work.id}`);
    });
  }
}

const text = messages.artwork({ title: 'A & B #1?', category: 'Wall Murals' });
assert.equal(new URL(waUrl(text, '910000000000')).searchParams.get('text'), text);
console.log(`OK: ${live.length} published artworks, ${Object.keys(ARTIST_PHOTOS).length} artist photos, layout tested up to 100 works.`);
if (!CONFIG.whatsapp) console.log('TODO: set whatsapp in data/config.js');
if (!CONFIG.domain) console.log('TODO: set domain in data/config.js, then run node tools/build-pages.mjs');
