import { CONFIG } from '../data/config.js';
import { esc, icon } from './ui.js';

export const number = () => CONFIG.whatsapp.replace(/\D/g, '');
export const waUrl = (text, to = number()) => `https://wa.me/${to}?text=${encodeURIComponent(text)}`;

const HELLO = `Hello ${CONFIG.artist.split(' ')[0]}!\n`;
export const messages = {
  general: () => `${HELLO}I discovered ${CONFIG.studio} and would like to discuss a custom art project.\nPlease share the next steps.\nThank you!`,
  artwork: (a) => `${HELLO}I discovered ${CONFIG.studio} and would like to enquire about this artwork.\nArtwork: ${a.title}\nCategory: ${a.category}\nPlease share more details.\nThank you!`,
  service: (s) => `${HELLO}I discovered ${CONFIG.studio} and would like to discuss a project.\nService: ${s.title}\nPlease share the next steps and quotation.\nThank you!`,
};

// Opens the chat. Until a number is configured, shows the message to copy instead.
export function openWhatsApp(text) {
  if (number()) {
    const a = Object.assign(document.createElement('a'), { href: waUrl(text), target: '_blank', rel: 'noopener' });
    a.click();
    return true;
  }
  const d = document.getElementById('wa-pending');
  d.querySelector('textarea').value = text;
  d.querySelector('[role=status]').textContent = '';
  d.showModal();
  return false;
}

export const pendingHTML = () => `
<dialog id="wa-pending" class="modal" aria-labelledby="wa-title">
  <header><h2 id="wa-title">Your message is ready</h2><button type="button" class="round" data-close aria-label="Close">${icon.close}</button></header>
  <p>The studio’s WhatsApp number is being set up. For now, copy this message and send it to Rohan on Instagram. Nothing has been sent yet.</p>
  <textarea readonly rows="7" aria-label="Prepared message"></textarea>
  <div class="actions"><button type="button" class="btn solid" data-copy>Copy message</button>
    <a class="btn" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">${icon.instagram} Open Instagram</a></div>
  <p class="status" role="status"></p>
</dialog>`;

export function wireDialogs() {
  for (const d of document.querySelectorAll('dialog')) {
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  }
  const pending = document.getElementById('wa-pending');
  pending.querySelector('[data-copy]').addEventListener('click', async () => {
    const t = pending.querySelector('textarea');
    try { await navigator.clipboard.writeText(t.value); pending.querySelector('.status').textContent = 'Copied. Paste it into your Instagram message.'; }
    catch { t.select(); pending.querySelector('.status').textContent = 'Press Ctrl or Cmd + C to copy the selected text.'; }
  });
}
