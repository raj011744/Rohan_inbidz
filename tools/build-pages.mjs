// Writes the HTML entry files, sitemap.xml and robots.txt from data/. No dependencies.
// Run after changing the domain, a page title, or the list of artworks: node tools/build-pages.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { CONFIG } from '../data/config.js';
import { PAGES } from '../data/pages.js';
import { ARTWORKS } from '../data/artworks.js';
import { SERVICES } from '../data/services.js';

const root = new URL('..', import.meta.url);
const domain = CONFIG.domain.replace(/\/+$/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const FONTS = 'https://fonts.googleapis.com/css2?family=DM+Mono&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Oswald:wght@400;500&family=Caveat:wght@700&display=swap';

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': '#artist', name: CONFIG.artist, alternateName: CONFIG.studio, jobTitle: 'Visual artist and art educator', sameAs: [CONFIG.instagram, CONFIG.youtube],
      homeLocation: { '@type': 'Place', name: CONFIG.location }, worksFor: { '@id': '#studio' } },
    { '@type': 'Organization', '@id': '#studio', name: CONFIG.studio, slogan: CONFIG.tagline, sameAs: [CONFIG.youtube, CONFIG.instagram], founder: { '@id': '#artist' },
      ...(domain && { url: `${domain}/`, logo: `${domain}/${CONFIG.logo.favicon}` }),
      areaServed: { '@type': 'Country', name: 'India' },
      makesOffer: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.summary } })) },
  ],
};

for (const [name, p] of Object.entries(PAGES)) {
  const up = name ? '../' : './', url = domain && `${domain}/${name ? `${name}/` : ''}`;
  const social = domain ? `${domain}/${CONFIG.logo.social}` : up + CONFIG.logo.social;
  if (name) mkdirSync(new URL(`${name}/`, root), { recursive: true });
  writeFileSync(new URL(`${name ? `${name}/` : ''}index.html`, root), `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta name="theme-color" content="${CONFIG.colors.page}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(CONFIG.studio)}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:image" content="${social}">
<meta property="og:image:alt" content="${esc(CONFIG.artist)} painting a portrait live, with the Pencilwala logo">
<meta name="twitter:card" content="summary_large_image">
${url ? `<meta property="og:url" content="${url}">\n<link rel="canonical" href="${url}">\n` : ''}<link rel="icon" href="${up}${CONFIG.logo.favicon}" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${up}styles.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script type="module" src="${up}src/main.js"></script>
</head>
<body>
<noscript><section class="page"><h1>${esc(CONFIG.studio)}</h1><p>${esc(p.description)}</p>
<p>This gallery needs JavaScript. You can also see the work on <a href="${esc(CONFIG.instagram)}">Instagram</a>.</p></section></noscript>
</body>
</html>
`);
}

const base = domain || 'https://REPLACE-WITH-YOUR-DOMAIN';
const urls = [...Object.keys(PAGES).map((n) => (n ? `${n}/` : '')), ...ARTWORKS.filter((a) => a.published && a.image).map((a) => `portfolio/?art=${encodeURIComponent(a.id)}`)];
writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `<url><loc>${base}/${u}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync(new URL('robots.txt', root), `User-agent: *\nAllow: /\n${domain ? `\nSitemap: ${domain}/sitemap.xml\n` : ''}`);
console.log(`Wrote ${Object.keys(PAGES).length} pages and ${urls.length} sitemap URLs.${domain ? '' : ' Domain is not set, so the sitemap holds a placeholder.'}`);
