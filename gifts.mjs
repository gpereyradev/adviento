import { createMelodyWav } from './music.mjs';

const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
let playingAudio, musicUrl;

export function renderGiftContent(gift) {
  let html = `<p class="gift-kind ${gift.type === 'physical' ? 'gift-kind-physical' : ''}">${gift.type === 'physical' ? 'Regalo para entregarte en persona' : 'Tu regalo digital'}</p>`;
  html += `<div class="letter-body">${gift.paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}</div>`;
  if (gift.physicalGift) html += `<div class="physical-present"><svg aria-hidden="true"><use href="./assets/winter.svg#${escape(gift.physicalGift.icon)}" /></svg><div><strong>${escape(gift.physicalGift.name)}</strong><p>${escape(gift.physicalGift.detail)}</p></div></div>`;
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
    saveBlob(png, `${gift.image.name}.png`);
  } finally { URL.revokeObjectURL(url); }
}

export function stopGiftMedia() {
  if (playingAudio) { playingAudio.pause(); playingAudio = null; }
  if (musicUrl) { URL.revokeObjectURL(musicUrl); musicUrl = null; }
}

export async function handleGiftAction(button, gift, notify) {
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
    if (action === 'download-music') saveBlob(new Blob([createMelodyWav()], { type: 'audio/wav' }), 'Un-diciembre-para-Lu.wav');
    notify('Tu regalo está listo para guardar.');
  } catch { notify('No pude guardar el archivo. Inténtalo otra vez.'); }
  finally { button.disabled = false; button.textContent = original; }
}
