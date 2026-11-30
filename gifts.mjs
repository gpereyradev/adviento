import { createMelodyWav } from './music.mjs';
import { couponCode } from './coupons.mjs';

const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
let playingAudio, musicUrl;

export function renderGiftContent(gift, context = {}) {
  let html = `<p class="gift-kind ${gift.type === 'coupon' ? 'gift-kind-coupon' : ''}">${gift.type === 'coupon' ? 'Un cupón para ti' : 'Tu regalo digital'}</p>`;
  html += `<div class="letter-body">${gift.paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}</div>`;
  if (gift.type === 'coupon') {
    const code = context.code || couponCode(gift.day, context.preview);
    const redeemed = Boolean(context.claim);
    const date = redeemed ? new Date(context.claim.redeemedAt).toLocaleDateString('es-PE', { timeZone: 'America/Lima' }) : '';
    html += `<div class="redeem-ticket ${redeemed ? 'is-redeemed' : ''}"><svg class="ticket-art" aria-hidden="true"><use href="./assets/winter.svg#${escape(gift.coupon.icon)}" /></svg><p class="ticket-recipient">Para mi amor, de su gordito</p><h3>${escape(gift.coupon.reward)}</h3><p class="ticket-details">${escape(gift.coupon.details)}</p><p class="ticket-code">${escape(code)}</p><p class="ticket-state" role="status">${redeemed ? `${context.preview ? 'Canje de prueba' : 'Canjeado'} · ${date}` : 'Disponible para canjear'}</p></div><p class="coupon-instructions">${context.preview ? 'Este es un cupón de demostración. Puedes probar el canje sin gastar el cupón real.' : 'Amor, mándame el código para pedirme tu regalo. Marcarlo aquí solo guarda el canje en este celular; no me manda un mensaje.'}</p><div class="coupon-tools"><button class="letter-link" data-coupon-action="copy">Copiar código</button><button class="letter-link" data-gift-action="download-coupon">Guardar cupón PNG</button></div>${redeemed ? '<p class="coupon-redeemed-note">Este cupón ya quedó marcado como canjeado.</p>' : '<button class="gift-button" data-coupon-action="begin">Canjear cupón</button><div class="coupon-confirmation" data-coupon-confirmation hidden><p>¿Quieres marcar este cupón como canjeado?</p><p>Guarda el código para mandármelo.</p><div><button class="gift-button" data-coupon-action="confirm">Confirmar canje</button><button class="letter-link" data-coupon-action="cancel">Volver</button></div></div>'}`;
  }
  if (gift.type === 'chat') html += `<div class="gift-messages" aria-label="Mensajes de tu gordito"><span class="messages-from">Tu gordito</span>${gift.messages.map(message => `<p>${escape(message)}</p>`).join('')}<span class="messages-kiss" aria-hidden="true">♡</span></div>`;
  if (gift.type === 'dictionary') html += `<dl class="gift-dictionary">${gift.entries.map(([term, definition], index) => `<div><span aria-hidden="true">0${index + 1}</span><dt>${escape(term)}</dt><dd>${escape(definition)}</dd></div>`).join('')}</dl>`;
  if (gift.type === 'dedication') html += `<div class="gift-record"><div class="record-sleeve" aria-hidden="true"><span>para mi amor</span><div class="record-disc"><i>♡</i></div><b>${escape(gift.track.title)}</b></div><h3>${escape(gift.track.title)} <span>· ${escape(gift.track.artist)}</span></h3><p>${escape(gift.track.caption)}</p><a class="gift-button" href="${escape(gift.track.url)}" target="_blank" rel="noopener noreferrer">Escuchar HOME en YouTube ↗</a></div>`;
  if (gift.type === 'stickers') html += `<div class="gift-stickers">${gift.stickers.map((sticker, index) => `<figure><img src="./${escape(sticker.src)}" alt="${escape(sticker.alt)}" loading="lazy"/><figcaption><button class="letter-link" data-gift-action="download-sticker" data-sticker="${index}">Guardar ${escape(sticker.caption)}</button></figcaption></figure>`).join('')}</div><p class="sticker-help">Son imágenes PNG individuales. Puedes usarlas en tus fotos o añadirlas a tu app de stickers.</p>`;
  if (gift.image) html += `<figure class="gift-artwork"><img src="./${escape(gift.image.src)}" alt="${escape(gift.image.alt)}" /><figcaption>${escape(gift.image.caption)}</figcaption></figure><button class="gift-button" data-gift-action="download-image">Guardar imagen PNG</button>`;
  if (gift.type === 'acrostic') html += `<div class="acrostic">${gift.lines.map(([letter, text]) => `<p><strong>${escape(letter)}</strong><span>${escape(text)}</span></p>`).join('')}</div>`;
  if (gift.type === 'poem') html += `<div class="gift-poem">${gift.verses.map(line => line ? `<p>${escape(line)}</p>` : '<div class="stanza-break" aria-hidden="true"></div>').join('')}</div>`;
  if (gift.type === 'book') html += `<div class="gift-book"><p class="book-page-number" data-book-position role="status">Página 1 de ${gift.pages.length}</p><h3 data-book-title>${escape(gift.pages[0].title)}</h3><p data-book-text aria-live="polite">${escape(gift.pages[0].text)}</p><div class="book-controls"><button data-gift-action="book-previous" disabled>Página anterior</button><button data-gift-action="book-next" data-page="0">Página siguiente</button></div></div>`;
  if (gift.type === 'jar') html += `<div class="gift-jar"><svg aria-hidden="true" viewBox="0 0 100 100"><path d="M24 18h52v12H24Zm6 12c0 10-10 10-10 23v31q0 10 12 10h36q12 0 12-10V53c0-13-10-13-10-23Z"/><path d="m35 48 25-6 7 26-25 6Zm-5 26 28 2-1 14-28-2"/></svg><p data-jar-note aria-live="polite">${escape(gift.notes[0])}</p><span data-jar-position>Notita 1 de ${gift.notes.length}</span><button class="gift-button" data-gift-action="jar" data-note="0">Leer otra notita</button></div>`;
  if (gift.type === 'music') html += `<div class="gift-music"><svg aria-hidden="true" viewBox="0 0 100 80"><path d="M15 30h70v40H15Zm0 0 15-20h40l15 20M34 42v16m32-16v16M34 55c-16-9-15 13 0 5V42l32-6v18c-16-9-15 13 0 5"/></svg><strong>${escape(gift.music.title)}</strong><p>${escape(gift.music.caption)}</p><button class="gift-button" data-gift-action="play-music" aria-pressed="false">Escuchar mi melodía</button><button class="letter-link" data-gift-action="download-music">Guardar melodía WAV</button><p class="music-status" data-music-status role="status"></p></div>`;
  return html;
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = filename;
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function saveImage(gift) {
  const response = await fetch(`./${gift.image.src}`);
  if (!response.ok) throw new Error('Image unavailable');
  const source = await response.blob();
  await saveSvgPng(source, `${gift.image.name}.png`);
}

async function saveSvgPng(source, filename) {
  const url = URL.createObjectURL(source);
  try {
    const img = new Image();
    img.src = url;
    await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; });
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    canvas.getContext('2d').drawImage(img, 0, 0);
    const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!png) throw new Error('Export unavailable');
    saveBlob(png, filename);
  } finally { URL.revokeObjectURL(url); }
}

export function stopGiftMedia() {
  if (playingAudio) { playingAudio.pause(); playingAudio = null; }
  if (musicUrl) { URL.revokeObjectURL(musicUrl); musicUrl = null; }
}

export async function handleGiftAction(button, gift, notify, context = {}) {
  const action = button.dataset.giftAction;
  const root = button.closest('#dialog-content');
  if (action === 'book-next' || action === 'book-previous') {
    const next = root.querySelector('[data-gift-action="book-next"]');
    const previous = root.querySelector('[data-gift-action="book-previous"]');
    const position = Math.max(0, Math.min(gift.pages.length - 1, Number(next.dataset.page) + (action === 'book-next' ? 1 : -1)));
    next.dataset.page = position;
    root.querySelector('[data-book-position]').textContent = `Página ${position + 1} de ${gift.pages.length}`;
    root.querySelector('[data-book-title]').textContent = gift.pages[position].title;
    root.querySelector('[data-book-text]').textContent = gift.pages[position].text;
    previous.disabled = position === 0; next.disabled = position === gift.pages.length - 1;
    if (button.disabled) (position === 0 ? next : previous).focus();
    return;
  }
  if (action === 'jar') {
    const position = (Number(button.dataset.note) + 1) % gift.notes.length;
    button.dataset.note = position;
    root.querySelector('[data-jar-note]').textContent = gift.notes[position];
    root.querySelector('[data-jar-position]').textContent = `Notita ${position + 1} de ${gift.notes.length}`;
    return;
  }
  if (action === 'play-music') {
    const status = root.querySelector('[data-music-status]');
    if (playingAudio) { stopGiftMedia(); button.textContent = 'Escuchar otra vez'; button.setAttribute('aria-pressed', 'false'); status.textContent = 'Melodía detenida.'; return; }
    try {
      musicUrl = URL.createObjectURL(new Blob([createMelodyWav()], { type: 'audio/wav' }));
      const audio = new Audio(musicUrl);
      playingAudio = audio;
      await audio.play();
      if (playingAudio !== audio) return;
      button.textContent = 'Detener melodía'; button.setAttribute('aria-pressed', 'true'); status.textContent = 'Sonando tu cajita musical…';
      audio.addEventListener('ended', () => { stopGiftMedia(); button.textContent = 'Escuchar otra vez'; button.setAttribute('aria-pressed', 'false'); status.textContent = 'Puedes volver a escucharla cuando quieras.'; }, { once: true });
    } catch { stopGiftMedia(); notify('No pude reproducirla. Puedes guardar la melodía y escucharla en tu celular.'); }
    return;
  }
  button.disabled = true;
  const original = button.textContent;
  button.textContent = 'Preparando tu regalo…';
  try {
    if (action === 'download-image') await saveImage(gift);
    if (action === 'download-sticker') {
      const sticker = gift.stickers?.[Number(button.dataset.sticker)];
      if (!sticker) throw new Error('Sticker unavailable');
      await saveImage({ image: sticker });
    }
    if (action === 'download-coupon') await saveSvgPng(new Blob([createCouponSvg(gift, context)], { type: 'image/svg+xml' }), `Cupon-${context.code || couponCode(gift.day)}.png`);
    if (action === 'download-music') saveBlob(new Blob([createMelodyWav()], { type: 'audio/wav' }), 'Un-diciembre-para-Lu.wav');
    notify('Tu regalo está listo para guardar.');
  } catch { notify('No pude guardar el archivo. Inténtalo otra vez.'); }
  finally { button.disabled = false; button.textContent = original; }
}

export function createCouponSvg(gift, context = {}) {
  const code = context.code || couponCode(gift.day, context.preview);
  const words = gift.coupon.reward.split(' ');
  const lines = [''];
  for (const word of words) {
    if ((lines[lines.length - 1] + word).length > 30) lines.push('');
    lines[lines.length - 1] += (lines[lines.length - 1] ? ' ' : '') + word;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#f8f0df"/><rect x="30" y="30" width="1140" height="740" fill="none" stroke="#254c3d" stroke-width="4" stroke-dasharray="10 9"/><g font-family="Georgia,serif" text-anchor="middle" fill="#254c3d"><text x="600" y="145" font-size="37" font-style="italic">Para mi amor, de su gordito</text><text x="600" y="245" font-size="28">${context.preview ? 'CUPÓN DE DEMOSTRACIÓN' : 'TU CUPÓN DE REGALO'}</text>${lines.map((line, index) => `<text x="600" y="${360 + index * 76}" font-size="65" fill="#7c2d36">${escape(line)}</text>`).join('')}<text x="600" y="580" font-size="37">${escape(code)}</text><text x="600" y="650" font-size="27">${context.claim ? 'Marcado como canjeado' : 'Pídeselo a tu gordito con este código'}</text><text x="600" y="708" font-size="23" font-style="italic">Te amo mucho. Muak.</text></g></svg>`;
}
