import { CONFIG } from '../data/config.js';
import { ARTWORKS } from '../data/artworks.js';

// Site root, worked out from this file so the site also runs from a sub-folder.
export const ROOT = new URL('..', import.meta.url);
export const asset = (p) => new URL(p, ROOT).href;
export const href = (route = '', art) =>
  new URL((route ? `${route}/` : '') + (art ? `?art=${encodeURIComponent(art)}` : ''), ROOT).href;

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const published = ARTWORKS.filter((a) => a.published && a.image);
export const byId = (id) => published.find((a) => a.id === id);
export const inCategory = (a, c) => a.category === c || !!a.alsoIn?.includes(c);

const svg = (inner, fill) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" ${fill
  ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"'}>${inner}</svg>`;
// Lucide outlines, inlined so no icon library has to load.
export const icon = {
  left: svg('<path d="M19 12H5M12 19l-7-7 7-7"/>'),
  right: svg('<path d="M5 12h14M12 5l7 7-7 7"/>'),
  close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  menu: svg('<path d="M4 8h16M4 16h16"/>'),
  youtube: svg('<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49 49 0 0 1 16.200 0A2 2 0 0 1 21.500 7a24 24 0 0 1 0 10 2 2 0 0 1-1.400 1.400 49 49 0 0 1-16.200 0A2 2 0 0 1 2.500 17"/><path d="m10 15 5-3-5-3z"/>'),
  instagram: svg('<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'),
  whatsapp: svg('<path d="M12 2a9.900 9.900 0 0 0-8.600 14.900L2 22l5.300-1.400A9.900 9.900 0 1 0 12 2Zm0 18.100a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3.100.8.8-3-.2-.3A8.200 8.200 0 1 1 12 20.100Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300c-.2.300-.9.900-.9 2.200s1 2.500 1.100 2.700c.1.200 1.900 2.900 4.600 4.100 1.700.7 2.400.8 3.200.7.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.2-.3-.2-.5-.3Z"/>', true),
};

export const brand = () => `<a class="brand" href="${href()}" aria-label="${esc(CONFIG.studio)}, gallery">
  <img src="${asset(CONFIG.logo.mark)}" alt="" width="40" height="40"><span>Pencil<em>wala</em><small>${esc(CONFIG.artist)}</small></span></a>`;

export const partnerBadge = () => {
  const p = CONFIG.partner;
  if (!p) return '';
  const tag = p.url ? 'a' : 'span';
  return `<${tag} class="partner" ${p.url ? `href="${esc(p.url)}" target="_blank" rel="noopener"` : ''}>
    <img src="${asset(p.logo)}" alt="${esc(p.name)} logo" width="54" height="29"><span>${esc(p.label)}</span></${tag}>`;
};

// <img> with the small file offered first on small slots.
export const picture = (a, { sizes = '100vw', eager = false, cls = '' } = {}) => {
  const set = a.thumb && a.width
    ? `srcset="${asset(a.thumb)} ${Math.round(a.width * Math.min(1, 720 / Math.max(a.width, a.height)))}w, ${asset(a.image)} ${a.width}w" sizes="${sizes}"` : '';
  return `<img class="${cls}" src="${asset(a.image)}" ${set} alt="${esc(a.alt || a.title)}"
    ${a.width ? `width="${a.width}" height="${a.height}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
