import { CONFIG } from '../data/config.js';
import { ARTIST_PHOTOS as P } from '../data/artworks.js';
import { SERVICES } from '../data/services.js';
import { asset, byId, partnerBadge, esc, href, icon, inCategory, picture, published } from './ui.js';
import { card } from './portfolio.js';

const photo = (p, cls = '', eager) => `<img class="${cls}" src="${asset(p.src)}" width="${p.width}" height="${p.height}" alt="${esc(p.alt)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`;
const cta = (title, text) => `<section class="cta"><h2>${title}</h2><p>${text}</p><div class="actions">
  <button class="btn solid" data-wa="general">${icon.whatsapp} Chat on WhatsApp</button></div></section>`;

const STEPS = [
  ['Understand the Vision', 'Discuss the idea, inspiration, requirements and intended space.'],
  ['Conceptualize the Artwork', 'Explore visual direction, composition, material, dimensions and execution.'],
  ['Create the Artwork', 'Bring the concept to life through painting, modelling, sculpting or installation.'],
  ['Final Execution', 'Prepare the artwork for delivery or installation according to agreed requirements.'],
];
const process = (image) => `<section class="process"><div><h2>From concept to creation</h2><ol>${STEPS.map(([t, d], i) =>
  `<li><span>0${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div>${image}</section>`;

export const servicesView = () => ({
  html: `<section class="page services"><header class="head"><h1 tabindex="-1">Made for your space</h1>
    <p class="lede">Six ways to work together. Every piece is designed and quoted individually, for clients across India.</p></header>
    ${SERVICES.map((s, i) => {
      const lead = byId(s.image) || published.find((a) => s.categories.some((c) => inCategory(a, c))) || published[0];
      const more = published.filter((a) => a !== lead && s.categories.some((c) => inCategory(a, c))).slice(0, 4);
      return `<section class="service" id="${s.id}"><a class="photo" href="${href('portfolio', lead.id)}" aria-label="View ${esc(lead.title)}">${picture(lead, { sizes: '(max-width: 900px) 100vw, 55vw', eager: !i })}</a>
        <div class="copy"><span class="kicker">Service 0${i + 1}</span><h2>${esc(s.title)}</h2><p class="lede">${esc(s.summary)}</p><p>${esc(s.text)}</p>
        <h3 class="label">Materials and mediums</h3><ul class="chips">${s.materials.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
        ${more.length ? `<h3 class="label">From the portfolio</h3><div class="thumbs">${more.map((a) => `<a href="${href('portfolio', a.id)}" aria-label="${esc(a.title)}">${picture(a, { sizes: '160px' })}</a>`).join('')}</div>` : ''}
        <div class="actions"><button class="btn solid" data-wa="service:${s.id}">${icon.whatsapp} Enquire on WhatsApp</button></div></div></section>`;
    }).join('')}
    ${process(picture(byId('white-tiger') || published[0], { sizes: '(max-width: 900px) 100vw, 40vw' }))}
    ${cta('Have a wall, a room or an idea?', 'Send a photograph of the space and a few lines about what you imagine.')}</section>`,
});

export const aboutView = () => ({
  html: `<section class="page about"><header class="head"><h1 tabindex="-1">The artist behind the creation.</h1></header>
    <figure class="wide">${photo(P.atWork, '', true)}<figcaption>Painting the Goddess of the Sea mural</figcaption></figure>
    <div class="bio"><div class="portraits">${photo(P.portrait)}${photo(P.winter)}</div>
      <div class="prose"><img class="mark" src="${asset(CONFIG.logo.ivory)}" alt="" width="72" height="72" loading="lazy">
      <p>My name is Rohan, and I am a professional artist based in Delhi, India, working across India.</p>
      <p>My artistic practice explores different forms of visual expression, from traditional canvas paintings and wall murals to 3D relief artwork and custom sculptures.</p>
      <p>I work across different mediums, including oil, acrylic, neon, POP, fibre and thermocol.</p>
      <p>I enjoy exploring the possibilities of different surfaces and materials, creating artworks that extend beyond the canvas and transform the spaces around them.</p>${partnerBadge()}</div></div>
    <blockquote>Every project begins with an idea, develops through experimentation and takes shape through craftsmanship.</blockquote>
    <section class="mediums"><h2>Mediums and materials</h2><ul>${['Oil', 'Acrylic', 'Neon and fluorescent', 'POP (Plaster of Paris)', 'Fibre', 'Thermocol'].map((m) => `<li>${m}</li>`).join('')}</ul></section>
    <section><h2>Selected work</h2><div class="hang">${published.filter((a) => a.featured).slice(0, 5).map(card).join('')}</div>
      <p><a class="btn" href="${href('portfolio')}">See the full collection ${icon.right}</a></p></section>
    ${process(picture(byId('neon-raceway') || published[0], { sizes: '(max-width: 900px) 100vw, 40vw' }))}
    ${cta('Let’s discuss your project', 'Paintings, murals, relief and sculpture, each made to your requirements.')}</section>`,
});

export const contactView = () => ({
  html: `<section class="page contact"><div class="split"><div><h1 tabindex="-1">Tell me what you want to see.</h1>
      <p class="lede">A portrait, a bare wall, a sculpture for an entrance. Send a message on WhatsApp to ask about an artwork, a new project or a quotation.</p>
      <div class="actions"><button class="btn solid" data-wa="general">${icon.whatsapp} Chat on WhatsApp</button></div>
      <dl><div><dt>Studio</dt><dd>${esc(CONFIG.studio)}</dd></div><div><dt>Based in</dt><dd>${esc(CONFIG.location)}</dd></div><div><dt>Working</dt><dd>${esc(CONFIG.serviceArea)}</dd></div>
      <div><dt>Pricing</dt><dd>Custom quotation for every project</dd></div>
      <div><dt>Partner</dt><dd>${partnerBadge()}</dd></div>
      <div><dt>Instagram</dt><dd><a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">@rohansharmaarts</a></dd></div></dl></div>
      ${picture(byId('white-tiger') || published[0], { cls: 'tall', eager: true, sizes: '(max-width: 900px) 100vw, 40vw' })}</div>
    <section class="social"><header><h2>Follow the work</h2><a class="btn" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">${icon.instagram} Follow on Instagram</a></header>
      <p>A few pieces from the portfolio. There is more to see on Instagram.</p>
      <div class="strip">${published.slice(0, 6).map((a) => `<a href="${href('portfolio', a.id)}" aria-label="${esc(a.title)}">${picture(a, { sizes: '(max-width: 700px) 33vw, 16vw' })}</a>`).join('')}</div></section></section>`,
});
