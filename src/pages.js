import { CONFIG } from '../data/config.js';
import { ARTIST_PHOTOS as P } from '../data/artworks.js';
import { SERVICES } from '../data/services.js';
import { asset, byId, partnerBadge, esc, href, icon, inCategory, picture, published } from './ui.js';
import { card } from './portfolio.js';

const photo = (p, cls = '', eager) => `<img class="${cls}" src="${asset(p.src)}" width="${p.width}" height="${p.height}" alt="${esc(p.alt)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`;
const ext = (url, ic, label, cls = 'btn') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${ic} ${label}</a>`;
const cta = (title, text) => `<section class="cta"><h2>${title}</h2><p>${text}</p><div class="actions">
  <button class="btn solid" data-wa="general">${icon.whatsapp} Chat on WhatsApp</button>${ext(CONFIG.youtube, icon.youtube, 'Watch free lessons')}</div></section>`;
const artworks = published.filter((a) => !a.moment);

// What the Pencilwala lessons cover, in the order a student usually meets them.
const STEPS = [
  ['The smallest things', 'Eyes, nose, lips and hands, drawn until they feel easy.'],
  ['Rapid and gesture sketching', 'Fast studies that train the eye and loosen the hand.'],
  ['Portrait and figure', 'Proportion, light and shade, from monochrome to colour.'],
  ['Perspective and composition', 'Putting it all together into a complete picture, as in a BFA practical.'],
];
const path = (image) => `<section class="process"><div><h2>The learning path</h2><ol>${STEPS.map(([t, d], i) =>
  `<li><span>0${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div>${image}</section>`;

export const servicesView = () => ({
  html: `<section class="page services"><header class="head"><h1 tabindex="-1">Learn with Pencilwala</h1>
    <p class="lede">Classes, BFA preparation, live demonstrations and free lessons, for anyone who wants to draw.</p></header>
    ${SERVICES.map((s, i) => {
      const lead = byId(s.image) || published.find((a) => s.categories.some((c) => inCategory(a, c))) || published[0];
      const more = published.filter((a) => a !== lead && s.categories.some((c) => inCategory(a, c))).slice(0, 4);
      return `<section class="service" id="${s.id}"><a class="photo" href="${href('portfolio', lead.id)}" aria-label="View ${esc(lead.title)}">${picture(lead, { sizes: '(max-width: 900px) 100vw, 55vw', eager: !i })}</a>
        <div class="copy"><span class="kicker">0${i + 1}</span><h2>${esc(s.title)}</h2><p class="lede">${esc(s.summary)}</p><p>${esc(s.text)}</p>
        <h3 class="label">Covers</h3><ul class="chips">${s.materials.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
        ${more.length ? `<h3 class="label">From the gallery</h3><div class="thumbs">${more.map((a) => `<a href="${href('portfolio', a.id)}" aria-label="${esc(a.title)}">${picture(a, { sizes: '160px' })}</a>`).join('')}</div>` : ''}
        <div class="actions">${s.link ? ext(CONFIG[s.link], icon.youtube, 'Open the channel', 'btn solid') : ''}<button class="btn ${s.link ? '' : 'solid'}" data-wa="service:${s.id}">${icon.whatsapp} Ask on WhatsApp</button></div></div></section>`;
    }).join('')}
    ${path(picture(byId('workshop-crowd') || published[0], { sizes: '(max-width: 900px) 100vw, 40vw' }))}
    ${cta('Want to learn to draw?', 'Send a message about classes, BFA preparation or a demonstration at your college.')}</section>`,
});

export const aboutView = () => ({
  html: `<section class="page about"><header class="head"><p class="kicker">Popularly known as Pencilwala</p><h1 tabindex="-1">${esc(CONFIG.artist)}</h1>
    <p class="lede">Indian visual artist, sketching expert and art educator.</p></header>
    <figure class="wide">${photo(P.atWork, '', true)}<figcaption>Painting a portrait live, in front of the audience</figcaption></figure>
    <div class="bio"><div class="portraits">${photo(P.portrait)}${photo(P.exhibition)}</div>
      <div class="prose"><img class="mark" src="${asset(CONFIG.logo.mark)}" alt="" width="72" height="72" loading="lazy">
      <p>Mr. K. Krishan Kundara is an Indian visual artist, sketching expert and art educator, popularly known as “Pencilwala”. He is from Jaipur and studied at the Rajasthan School of Art. He is known for his passion for drawing, realistic sketching and portraiture, and for exploring different art mediums.</p>
      <h2>Artistic journey</h2>
      <p>His journey reflects dedication, continuous learning and a deep love of the visual arts, built through years of practice and experiment. His work spans pencil sketching, realistic portraits, shading and painting, and he keeps exploring new techniques and mediums to express his ideas.</p>
      <h2>Teaching</h2>
      <p>Alongside his own work, he is a dedicated teacher and mentor with over 15 years of teaching experience, and has guided and inspired many aspiring artists. Through his YouTube channel, Pencilwala, he teaches sketching, portrait drawing, figure drawing, perspective and composition.</p>
      <p>His approach is to explain complex techniques in simple, understandable ways, especially for students preparing for BFA and BVA courses.</p>
      <h2>Online</h2>
      <p>On YouTube and Instagram he shares his artwork, demonstrations, tutorials and knowledge of fine art with a wide audience. His aim is to make learning art easier and to help more people develop their own artistic ability.</p>
      <div class="actions">${ext(CONFIG.youtube, icon.youtube, `YouTube ${esc(CONFIG.youtubeHandle)}`)}${ext(CONFIG.instagram, icon.instagram, `Instagram ${esc(CONFIG.instagramHandle)}`)}</div>
      ${partnerBadge()}</div></div>
    <blockquote>I believe that anyone can draw if they put some efforts into it.<cite>K. Krishan Kundara, on the Pencilwala channel</cite></blockquote>
    <figure class="banner">${photo(P.banner)}</figure>
    <section class="mediums"><h2>What he teaches</h2><ul>${['Pencil sketching', 'Rapid sketching', 'Shading', 'Portrait drawing', 'Figure drawing', 'Perspective', 'Composition', 'Watercolour', 'Acrylic portraits'].map((m) => `<li>${m}</li>`).join('')}</ul></section>
    <section class="tribute"><h2>A student’s words</h2>
      <p>For me, Mr. Krishan Kundara is not just an artist but a great mentor and a source of inspiration. Learning under his guidance has helped me understand art more deeply and improve my creative thinking. His dedication, knowledge and passion motivate me to work harder and find my own identity as an artist. I feel proud and fortunate to be his student.</p>
      <blockquote>A true artist creates art, but a true teacher creates artists.</blockquote></section>
    <section><h2>Selected work</h2><div class="hang">${artworks.filter((a) => a.featured).slice(0, 5).map(card).join('')}</div>
      <p><a class="btn" href="${href('portfolio')}">See the full collection ${icon.right}</a></p></section>
    ${path(picture(byId('college-studio-class') || published[0], { sizes: '(max-width: 900px) 100vw, 40vw' }))}
    ${cta('Learn with Krishan Sir', 'Classes, BFA preparation, workshops and demonstrations. Ask on WhatsApp.')}</section>`,
});

export const contactView = () => ({
  html: `<section class="page contact"><div class="split"><div><h1 tabindex="-1">Let’s draw together.</h1>
      <p class="lede">Ask about classes, BFA and BVA preparation, a live demonstration for your college, or a painting. Send a message on WhatsApp.</p>
      <div class="actions"><button class="btn solid" data-wa="general">${icon.whatsapp} Chat on WhatsApp</button></div>
      <dl><div><dt>Artist</dt><dd>${esc(CONFIG.artist)} (${esc(CONFIG.studio)})</dd></div><div><dt>Based in</dt><dd>${esc(CONFIG.location)}</dd></div>
      <div><dt>WhatsApp</dt><dd>${esc(CONFIG.whatsapp)}</dd></div>
      <div><dt>YouTube</dt><dd><a href="${esc(CONFIG.youtube)}" target="_blank" rel="noopener">${esc(CONFIG.youtubeHandle)}</a></dd></div>
      <div><dt>Instagram</dt><dd><a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">${esc(CONFIG.instagramHandle)}</a></dd></div>
      ${CONFIG.partner ? `<div><dt>Partner</dt><dd>${partnerBadge()}</dd></div>` : ''}</dl></div>
      ${picture(byId('finished-demo-portrait') || published[0], { cls: 'tall', eager: true, sizes: '(max-width: 900px) 100vw, 40vw' })}</div>
    <section class="social"><header><h2>Follow the work</h2><div class="actions">${ext(CONFIG.youtube, icon.youtube, 'Subscribe on YouTube')}${ext(CONFIG.instagram, icon.instagram, 'Follow on Instagram')}</div></header>
      <p>New lessons go up on YouTube; new paintings and demonstrations on Instagram.</p>
      <div class="strip">${artworks.slice(0, 6).map((a) => `<a href="${href('portfolio', a.id)}" aria-label="${esc(a.title)}">${picture(a, { sizes: '(max-width: 700px) 33vw, 16vw' })}</a>`).join('')}</div></section></section>`,
});
