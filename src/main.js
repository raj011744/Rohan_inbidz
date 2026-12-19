import { CONFIG } from '../data/config.js';
import { PAGES } from '../data/pages.js';
import { SERVICES } from '../data/services.js';
import { ROOT, asset, brand, partnerBadge, byId, esc, href, icon, published, reduced } from './ui.js';
import { messages, openWhatsApp, pendingHTML, wireDialogs } from './whatsapp.js';
import { detailView, portfolioView, staticWall } from './portfolio.js';
import { aboutView, contactView, servicesView } from './pages.js';

for (const [k, v] of Object.entries(CONFIG.colors)) document.documentElement.style.setProperty(`--${k}`, v);

const NAV = [['', 'Gallery'], ['portfolio', 'Portfolio'], ['services', 'Services'], ['about', 'About'], ['contact', 'Contact']];
const links = () => NAV.map(([r, l]) => `<a href="${href(r)}" data-route="${r}">${l}</a>`).join('');
const socials = `<a class="round" href="${esc(CONFIG.youtube)}" target="_blank" rel="noopener" aria-label="YouTube">${icon.youtube}</a>
  <a class="round" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${icon.instagram}</a>
  <button class="round" type="button" data-wa="general" aria-label="WhatsApp">${icon.whatsapp}</button>`;

document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#view">Skip to content</a>
<canvas id="stage" tabindex="0" aria-label="3D art gallery. Use the arrow keys to walk, Enter to look closer or open an artwork, and Escape to step back. The same works are in the Portfolio list."></canvas>
<header class="nav">${brand()}<nav aria-label="Main">${links()}</nav>
  <div class="tools">${socials}<button class="btn solid small" type="button" data-wa="general">${icon.whatsapp} Chat on WhatsApp</button>
  <button class="round burger" type="button" aria-label="Open menu" aria-haspopup="dialog">${icon.menu}</button></div></header>
<div id="hud" hidden>
  <div class="loading" role="status">Hanging the works</div>
  <section class="intro"><p class="kicker">${esc(CONFIG.artist)} presents</p><p class="script">pencilwala</p><h1>Anyone<br>can draw.</h1>
    <p>Portraits, horses and live demonstrations by an artist and teacher who has spent over 15 years making drawing simple.</p>
    <div class="actions"><button class="btn solid" type="button" data-enter>Enter the gallery ${icon.right}</button><button class="btn" type="button" data-wa="general">${icon.whatsapp} WhatsApp Krishan Sir</button></div>
    <p class="tip">Scroll or drag to explore. Click an artwork to look closer.</p></section>
  <div class="arrows"><button class="round" type="button" data-step="-1" aria-label="Previous artwork">${icon.left}</button><button class="round" type="button" data-step="1" aria-label="Next artwork">${icon.right}</button></div>
  <p class="guide"><span>Scroll or drag to walk</span><span>Click an artwork to look closer</span></p>
  <section class="title"><p class="kicker">Artist · Sketching expert · Art educator</p><h2>${esc(CONFIG.artist)}</h2><a class="link" href="${href('portfolio')}">Explore the collection ${icon.right}</a></section>
  <section class="focus" aria-live="polite"></section>
</div>
<main id="view" tabindex="-1"></main>
<div class="toggle" role="group" aria-label="View"><a href="${href()}" data-route="">Gallery</a><a href="${href('portfolio')}" data-route="portfolio">List</a></div>
<footer class="foot"><div>${brand()}<p>${esc(CONFIG.tagline)}</p>${partnerBadge()}</div><nav aria-label="Footer">${links()}</nav>
  <div><p>${esc(CONFIG.location)}<br>${esc(CONFIG.serviceArea)}</p><a class="btn" href="${esc(CONFIG.youtube)}" target="_blank" rel="noopener">${icon.youtube} Watch on YouTube</a>
  <a class="btn" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">${icon.instagram} Follow on Instagram</a>
  <button class="btn" type="button" data-wa="general">${icon.whatsapp} Message on WhatsApp</button></div></footer>
<button class="float" type="button" data-wa="general" aria-label="Message Krishan Kundara on WhatsApp">${icon.whatsapp}</button>
<dialog id="menu" aria-label="Menu"><button class="round" type="button" data-close aria-label="Close menu">${icon.close}</button><nav aria-label="Mobile">${links()}</nav>
  <button class="btn solid" type="button" data-wa="general">${icon.whatsapp} Chat on WhatsApp</button><div class="tools">${socials}</div></dialog>
${pendingHTML()}`);

const $ = (q) => document.querySelector(q);
const view = $('#view'), hud = $('#hud'), canvas = $('#stage'), focusBox = $('.focus');
let gallery = null, flat = false, building = null, cameFromGallery = false;

/* ---------- gallery ---------- */
const enter = () => hud.classList.add('walking');
const showFocus = (w) => {
  hud.classList.toggle('focused', !!w);
  if (w) enter();
  focusBox.innerHTML = w ? `<p class="kicker">${esc(w.category)}</p><h2>${esc(w.title)}</h2>
    <div class="actions"><button class="btn solid" type="button" data-open>Open artwork ${icon.right}</button><button class="btn" type="button" data-unfocus>Step back</button></div>` : '';
};
const openWork = async (w, r) => {
  // A stand-in image sits exactly over the 3D picture; the view transition morphs it into the page.
  let ghost;
  if (document.startViewTransition && !reduced()) {
    const [x, y, cw, ch] = w.wallCrop || [0, 0, 1, 1];
    ghost = document.createElement('div'); ghost.className = 'ghost';
    ghost.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`;
    ghost.innerHTML = `<img src="${asset(w.image)}" alt="" style="width:${100 / cw}%;height:${100 / ch}%;left:${(-x / cw) * 100}%;top:${(-y / ch) * 100}%">`;
    await ghost.firstChild.decode().catch(() => {});
    document.body.append(ghost);
  }
  go(href('portfolio', w.id), { ghost, fromGallery: true });
};
const useFlat = () => {
  flat = true; gallery = null; canvas.hidden = true; document.body.classList.add('flat');
  showFocus(null);
  if (route().name === '') { view.innerHTML = staticWall(); }
  hud.classList.add('ready');
};
function ensureGallery() {
  if (gallery || flat || building) return building;
  const want3d = !new URLSearchParams(location.search).has('flat') && !(navigator.deviceMemory && navigator.deviceMemory < 2) && !!window.WebGL2RenderingContext;
  if (!want3d || !published.length) return useFlat();
  building = import('./gallery.js').then((m) => m.createGallery({ canvas, works: published, onFocus: showFocus, onOpen: openWork, onWalk: enter, onLost: useFlat }))
    .then((g) => { gallery = g; building = null; g.intro(); hud.classList.add('ready'); if (route().name === '') g.play(); })
    .catch((e) => { building = null; console.warn('3D gallery unavailable, showing the flat wall.', e); useFlat(); });
  return building;
}

/* ---------- router ---------- */
const route = () => {
  const name = location.pathname.slice(ROOT.pathname.length).replace(/index\.html$/, '').replace(/\/$/, '');
  const params = new URLSearchParams(location.search);
  return { name: name in PAGES ? name : '', params, art: name === 'portfolio' ? params.get('art') : null };
};
function render({ y = 0, first } = {}) {
  const { name, params, art } = route();
  const v = (art && detailView(art, cameFromGallery)) || { portfolio: () => portfolioView(params), services: servicesView, about: aboutView, contact: contactView }[name]?.();
  const isArt = !!(art && byId(art));
  document.body.dataset.page = isArt ? 'detail' : name || 'gallery';
  document.title = v?.title || PAGES[name].title;
  $('meta[name=description]').content = v?.description || PAGES[name].description;
  document.querySelectorAll('[data-route]').forEach((a) => (a.dataset.route === name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  hud.hidden = !!v;
  view.innerHTML = v ? v.html : flat ? staticWall() : '';
  v?.mount?.(view);
  if (v) { gallery?.pause(); } else { ensureGallery(); gallery?.play(); }
  scrollTo({ top: y, behavior: 'instant' });
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  if (!first) (v ? view.querySelector('h1') : flat ? view : canvas)?.focus({ preventScroll: true });
}
function swap(opts = {}) {
  const { ghost } = opts;
  const update = () => { ghost?.remove(); render(opts); };
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  if (!document.startViewTransition || reduced() || document.hidden) return update();
  const tr = document.startViewTransition(async () => {
    update();
    await view.querySelector('.hero-art img')?.decode().catch(() => {});
  });
  tr.ready.catch(() => {}); // a newer navigation may skip this one
}
function go(url, opts = {}) {
  if (url === location.href) return;
  cameFromGallery = !!opts.fromGallery;
  history.replaceState({ ...history.state, y: scrollY }, '');
  history.pushState({ gallery: cameFromGallery }, '', url);
  swap(opts);
}
history.scrollRestoration = 'manual';
addEventListener('popstate', (e) => { cameFromGallery = !!e.state?.gallery; swap({ y: e.state?.y || 0 }); });

/* ---------- events ---------- */
wireDialogs();
document.addEventListener('click', (e) => {
  const el = e.target.closest('a, button'); if (!el) return;
  const d = el.dataset;
  if (d.wa) {
    const [kind, id] = d.wa.split(':');
    const art = kind === 'art' && byId(id), service = kind === 'service' && SERVICES.find((s) => s.id === id);
    $('#menu').close();
    return void openWhatsApp(art ? messages.artwork(art) : service ? messages.service(service) : messages.general());
  }
  if (d.step) return gallery ? gallery.step(+d.step) : view.querySelector('.wall')?.scrollBy({ left: d.step * innerWidth * 0.6, behavior: reduced() ? 'auto' : 'smooth' });
  if ('enter' in d) { enter(); gallery?.step(1); return (gallery ? canvas : view).focus({ preventScroll: true }); }
  if ('open' in d) return gallery?.open();
  if ('unfocus' in d) { gallery?.unfocus(); return canvas.focus({ preventScroll: true }); }
  if (el.classList.contains('burger')) return $('#menu').showModal();
  if (el.tagName !== 'A' || el.target || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  const url = new URL(el.href);
  if (url.origin !== location.origin || !url.pathname.startsWith(ROOT.pathname) || el.classList.contains('skip')) return;
  e.preventDefault();
  if (el.closest('#menu')) $('#menu').close();
  // Going from a card to its page: let the image itself travel.
  const img = d.art && document.startViewTransition && el.querySelector('img');
  if (img) img.style.viewTransitionName = 'art';
  go(url.href, { fromGallery: flat && route().name === '' });
});
addEventListener('keydown', (e) => {
  if ($('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return;
  const r = route(), typing = e.target.closest?.('input, textarea, select');
  if (typing) return;
  if (r.name === '' && gallery) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); gallery.step(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); gallery.step(-1); }
    else if (e.key === 'Escape') gallery.unfocus();
    else if (e.key === 'Enter' && e.target === canvas) { if (gallery.focused) gallery.open(); else gallery.focusNearest(); }
  } else if (e.key === 'Escape' && r.art) view.querySelector('[data-back]')?.click();
});
// On the flat wall a normal mouse wheel moves sideways.
view.addEventListener('wheel', (e) => {
  const w = e.target.closest('.wall');
  if (w && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { enter(); w.scrollBy({ left: e.deltaY }); }
}, { passive: true });

render({ first: true });
