import { CONFIG } from '../data/config.js';
import { ARTWORKS, CATEGORIES } from '../data/artworks.js';
import { asset, byId, esc, href, icon, inCategory, picture, published } from './ui.js';

const ratio = (a) => (a.width && a.height ? a.width / a.height : 1);

export const card = (a) => `<article class="card" style="--a:${ratio(a).toFixed(3)}">
  <a href="${href('portfolio', a.id)}" data-art="${esc(a.id)}"><span class="frame">${picture(a, { sizes: '(max-width: 700px) 50vw, 40vw' })}</span>
    <span class="kicker">${esc(a.category)}</span><h3>${esc(a.title)}</h3>
    <span class="more"><span>${esc([a.medium, a.dimensions].filter(Boolean).join(', '))}</span>${esc(a.description || '')}<b>View details</b></span></a>
  <button class="link" type="button" data-wa="art:${esc(a.id)}" aria-label="Enquire about ${esc(a.title)}">Enquire</button></article>`;

const soon = (p) => `<article class="card soon" style="--a:1.2"><span class="frame" aria-hidden="true"><img src="${asset(CONFIG.logo.mark)}" alt=""></span>
  <span class="kicker">${esc(p.category)}</span><h3>${esc(p.title)}</h3><span>More artwork coming soon</span></article>`;

const grid = (cat) => {
  const list = published.filter((a) => !cat || inCategory(a, cat));
  const extra = CONFIG.showPlaceholders ? ARTWORKS.filter((a) => !a.published && (!cat || a.category === cat)) : [];
  if (list.length + extra.length) return `<div class="hang">${list.map(card).join('')}${extra.map(soon).join('')}</div>`;
  return `<div class="empty"><h2>More artwork coming soon</h2><p>${esc(cat)} can be commissioned now. Finished pieces will be added here as they are photographed.</p>
    <button class="btn solid" data-wa="general">${icon.whatsapp} Ask on WhatsApp</button></div>`;
};

export function portfolioView(params) {
  const cat = CATEGORIES.find((c) => c === params.get('category')) || '';
  const count = (c) => published.filter((a) => inCategory(a, c)).length;
  const tab = (c, label, n) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === cat}">${esc(label)}${n ? `<sup>${n}</sup>` : ''}</button>`;
  return {
    html: `<section class="page portfolio"><header class="head"><h1 tabindex="-1">The Collection</h1>
      <p class="lede">Portraits, horses and studies from life, alongside moments from his live demonstrations and classes.</p></header>
      <div class="filters" role="group" aria-label="Filter by category">${tab('', 'All', published.length)}${CATEGORIES.map((c) => tab(c, c, count(c))).join('')}</div>
      <p class="sr" role="status" id="count"></p><div id="grid">${grid(cat)}</div></section>`,
    mount(root) {
      root.querySelector('.filters').addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        root.querySelectorAll('.filters button').forEach((x) => x.setAttribute('aria-pressed', x === b));
        root.querySelector('#grid').innerHTML = grid(b.dataset.cat);
        root.querySelector('#count').textContent = `${root.querySelectorAll('.card').length} artworks shown`;
        history.replaceState(history.state, '', href('portfolio') + (b.dataset.cat ? `?category=${encodeURIComponent(b.dataset.cat)}` : ''));
      });
    },
  };
}

export function detailView(id, fromGallery) {
  const a = byId(id);
  if (!a) return null;
  const i = published.indexOf(a), near = (d) => published[(i + d + published.length) % published.length];
  const rows = [['Category', [a.category, ...(a.alsoIn || [])].join(', ')], ['Medium', a.medium], ['Material', a.material], ['Dimensions', a.dimensions],
    ['Location', a.location], ['Year', a.year], ['Project', a.details]].filter(([, v]) => v);
  return {
    title: `${a.title} | ${CONFIG.studio}`, description: a.description || CONFIG.tagline,
    html: `<article class="page detail">
      <figure class="hero-art">${picture(a, { eager: true, sizes: '(max-width: 900px) 100vw, 62vw' })}</figure>
      <div class="info"><span class="kicker">${esc(a.category)}</span><h1 tabindex="-1">${esc(a.title)}</h1>
        ${a.description ? `<p class="lede">${esc(a.description)}</p>` : ''}
        <dl>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <div class="actions"><button class="btn solid" type="button" data-wa="art:${esc(a.id)}">${a.moment ? 'Ask about classes' : 'Enquire about this painting'} ${icon.right}</button>
        <a class="btn" href="${fromGallery ? href() : href('portfolio')}" data-back>${icon.left} Back to ${fromGallery ? 'gallery' : 'collection'}</a></div>
        <nav class="siblings" aria-label="More artworks"><a href="${href('portfolio', near(-1).id)}">Previous<b>${esc(near(-1).title)}</b></a>
          <a href="${href('portfolio', near(1).id)}">Next<b>${esc(near(1).title)}</b></a></nav></div>
      ${a.galleryImages?.length ? `<div class="extra">${a.galleryImages.map((g) => `<figure><img src="${asset(g.src)}" alt="${esc(g.alt)}" loading="lazy"><figcaption>${esc(g.alt)}</figcaption></figure>`).join('')}</div>` : ''}
    </article>`,
  };
}

// Used when WebGL or Three.js is unavailable: the same collection on a flat wall.
export const staticWall = () => `<div class="wall" tabindex="0" role="region" aria-label="Artwork wall, scroll sideways">${published.map((a) =>
  `<a href="${href('portfolio', a.id)}" data-art="${esc(a.id)}"><span class="frame">${picture(a, { sizes: '60vw' })}</span><b>${esc(a.title)}</b><span class="kicker">${esc(a.category)}</span></a>`).join('')}</div>`;
