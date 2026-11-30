import { availableDays, dayState, nextUnlock, countdownParts, readState, STORAGE_KEY } from './calendar.mjs';
import { matchesAnniversary, ENTRY_KEY } from './auth.mjs';
let surprises, intro, sender, renderGiftContent, handleGiftAction, stopGiftMedia;
let currentGift = null;
let authenticated = false, calendarTimer;

const $ = selector => document.querySelector(selector);
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg>';
const spark = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c0 8-3 11-11 11 8 0 11 3 11 11 0-8 3-11 11-11C15 12 12 9 12 1Z"/></svg>';
const lock = '<svg class="day-lock" viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="9" width="10" height="8" rx="2"/><path d="M7 9V6a3 3 0 0 1 6 0v3"/></svg>';
let state;
try { state = readState(window.localStorage); } catch { state = { opened: [], favorites: [], sound: false }; }
let toastTimeout, previousAvailable = '', audioContext, returnFocus;
const dialog = $('#surprise-dialog');

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { toast('Tu navegador no permite guardar el progreso. Puedes seguir abriendo sobres.'); }
}

function toast(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => $('#toast').classList.remove('visible'), 3600);
}

function render(now = new Date()) {
  const available = availableDays(now);
  const opened = state.opened.filter(day => available.includes(day));
  const tiles = [
    [1,2,2,'green','tree','large'], [12,2,1,'pink','bow','wide ribbon'],
    [5,1,1,'cream','star','pattern-stripe'], [8,1,2,'red','stocking','tall shape-arch'],
    [3,1,1,'sage','holly',''], [16,2,1,'cream','bird','wide pattern-check'],
    [7,1,1,'red','star','shape-stamp'], [20,1,1,'pink','candy',''],
    [2,1,2,'sage','house','tall'], [14,1,1,'cream','bow','ribbon'],
    [11,2,1,'green','envelope','wide'], [19,1,1,'pink','holly','pattern-dots'],
    [6,1,1,'sage','bird',''], [9,2,2,'red','bow','large ribbon'],
    [21,1,1,'cream','star','shape-stamp'], [4,1,1,'pink','tree',''],
    [18,1,1,'green','candy',''], [13,2,1,'sage','holly','wide pattern-check'],
    [22,1,1,'cream','stocking',''], [10,1,1,'red','bird','pattern-dots'],
    [15,1,1,'pink','bow','ribbon'], [17,1,1,'sage','star','shape-arch'],
    [23,2,1,'cream','envelope','wide pattern-stripe'], [24,2,2,'green','bow','large final']
  ];
  $('#calendar-grid').innerHTML = tiles.map(([day, columns, rows, color, art, style], index) => {
    const status = dayState(day, opened, now);
    const label = status === 'locked' ? `${day} dic.` : status === 'opened' ? 'Abierto' : 'Abrir';
    const name = status === 'locked' ? `Día ${day}, disponible el ${day} de diciembre` : `Día ${day}, ${status === 'opened' ? 'volver a leer' : 'abrir sorpresa'}`;
    return `<button class="day-card tile-${color} ${style} ${previousAvailable ? 'settled' : ''} ${status}" data-day="${day}" aria-label="${name}" ${status === 'locked' ? 'aria-disabled="true"' : ''} style="--order:${index};--columns:${columns};--rows:${rows}"><span class="tile-paper" aria-hidden="true"></span><span class="tile-ribbon" aria-hidden="true"></span><span class="day-number">${day}</span><svg class="tile-art" aria-hidden="true"><use href="./assets/winter.svg#${art}" /></svg>${day === 1 ? '<span class="tile-note" aria-hidden="true">Empieza<br />por aquí.</span>' : day === 24 ? '<span class="tile-note" aria-hidden="true">Feliz<br />Navidad,<br />mi Lu.</span>' : ''}<span class="day-label">${label}</span><span class="day-status">${status === 'locked' ? lock : status === 'opened' ? heart : spark}</span></button>`;
  }).join('');
  $('#progress-text').textContent = `${opened.length} de 24 detalles descubiertos`;
  $('#progress').value = opened.length;
  const favoriteCount = state.favorites.filter(day => opened.includes(day)).length;
  $('#saved-count').textContent = favoriteCount;
  $('#saved-count').hidden = favoriteCount === 0;
  previousAvailable = available.join(',');
  updateCountdown(now);
}

function updateCountdown(now = new Date()) {
  if (!authenticated) return;
  const available = availableDays(now);
  if (previousAvailable !== available.join(',')) { render(now); return; }
  const target = nextUnlock(now);
  const unopened = available.find(day => !state.opened.includes(day));
  $('#countdown-label').textContent = available.length === 0 ? 'La magia empieza el 1 de diciembre' : unopened ? `Tu sobre del día ${unopened} te está esperando` : target ? 'Un nuevo detalle te espera mañana' : '24 detalles, todos para ti';
  $('#countdown-detail').textContent = available.length === 0 ? 'A medianoche, hora de Perú.' : unopened ? 'Ya puedes abrirlo. Tómate un ratito para ti.' : target ? 'El siguiente sobre se abre a medianoche, hora de Perú.' : 'Puedes volver a leer tus sobres cuando quieras.';
  if (!target) { $('#countdown-clock').replaceChildren(); return; }
  const parts = countdownParts(target, now);
  const values = parts.days ? [[parts.days, 'días'], [parts.hours, 'hrs'], [parts.minutes, 'min']] : [[parts.hours, 'hrs'], [parts.minutes, 'min'], [parts.seconds, 'seg']];
  $('#countdown-clock').innerHTML = values.map(([number, unit]) => `<span class="time-unit"><b>${String(number).padStart(2, '0')}</b><span>${unit}</span></span>`).join('');
}

function showDialog(html, preserveReturn = false) {
  if (!authenticated) return;
  stopGiftMedia?.();
  if (!dialog.open && !preserveReturn) returnFocus = document.activeElement;
  $('#dialog-content').innerHTML = html;
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = 'hidden';
  dialog.scrollTop = 0;
  $('#dialog-close').focus();
}

function openDay(day) {
  if (!authenticated) return;
  // Always recheck the real clock at the moment of opening, including favorite links.
  if (dayState(day, state.opened) === 'locked') {
    toast(`Paciencia, Lu. Este sobre se abre el ${day} de diciembre`);
    return;
  }
  const surprise = surprises.find(item => item.day === day);
  if (!surprise) return;
  const firstOpen = !state.opened.includes(day);
  if (firstOpen) { state.opened.push(day); save(); }
  const isFavorite = state.favorites.includes(day);
  currentGift = surprise;
  showDialog(`<div class="dialog-art" aria-hidden="true">${surprise.type === 'physical' ? spark : heart}</div><p class="dialog-meta">Día ${day} · ${surprise.label}</p><h2 id="dialog-title">${surprise.title}</h2>${renderGiftContent(surprise)}<p class="signature">Con cariño, ${sender}.</p><div class="dialog-actions"><button class="favorite-toggle" id="favorite-toggle" aria-pressed="${isFavorite}" data-favorite="${day}">${heart}<span>${isFavorite ? 'Guardado en favoritos' : 'Guardar este detalle'}</span></button><span class="dialog-date">${day} de diciembre de 2026</span></div>`);
  render();
  if (firstOpen) { chime(); celebrate(); }
}

function showFavorites() {
  const favorites = surprises.filter(item => state.favorites.includes(item.day) && state.opened.includes(item.day) && dayState(item.day, state.opened) !== 'locked');
  showDialog(`<div class="dialog-art" aria-hidden="true">${heart}</div><h2 id="dialog-title">Tus favoritos</h2>${favorites.length ? `<p class="empty-favorites">Para volver a esos detalles que quieres guardar.</p><div class="favorites-list">${favorites.map(item => `<button class="favorite-item" data-open-day="${item.day}"><span>${item.day}</span><span>${item.title}</span></button>`).join('')}</div>` : '<p class="empty-favorites">Aquí vivirán tus detalles favoritos.<br />Cuando abras un sobre, toca «Guardar este detalle» para tenerlo a mano.</p>'}`);
}

function soundIcon() {
  $('#sound-toggle').innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4Z"/>${state.sound ? '<path d="M15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>' : '<path d="m16 9 5 6m0-6-5 6"/>'}</svg>`;
  $('#sound-toggle').setAttribute('aria-pressed', String(state.sound));
  $('#sound-toggle').setAttribute('aria-label', state.sound ? 'Desactivar sonido' : 'Activar sonido');
  $('#sound-toggle').title = state.sound ? 'Desactivar sonido' : 'Activar sonido';
}

function chime() {
  if (!state.sound) return;
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audioContext ||= new Audio();
    audioContext.resume().catch(() => {});
    [523.25, 659.25, 783.99].forEach((frequency, i) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + i * .11;
      oscillator.type = 'sine'; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, start); gain.gain.linearRampToValueAtTime(.055, start + .015); gain.gain.exponentialRampToValueAtTime(.001, start + .65);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(start); oscillator.stop(start + .7);
    });
  } catch { /* Sound is optional; the calendar remains usable. */ }
}

function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const container = $('#celebration');
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement('span'); piece.className = 'confetti'; piece.innerHTML = i % 3 ? spark : heart;
    piece.style.setProperty('--x', `${(Math.random() - .5) * 550}px`); piece.style.setProperty('--y', `${(Math.random() - .7) * 480}px`); piece.style.setProperty('--r', `${(Math.random() - .5) * 300}deg`);
    container.append(piece); piece.addEventListener('animationend', () => piece.remove(), { once: true });
  }
}

$('#calendar-grid').addEventListener('click', event => { const button = event.target.closest('[data-day]'); if (button) openDay(Number(button.dataset.day)); });
$('#dialog-content').addEventListener('click', event => {
  const giftButton = event.target.closest('[data-gift-action]');
  if (giftButton) {
    if (!authenticated || !currentGift || dayState(currentGift.day, state.opened) === 'locked') return;
    handleGiftAction(giftButton, currentGift, toast).catch(() => toast('No pude abrir ese detalle. Inténtalo otra vez.'));
    return;
  }
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) {
    const day = Number(favorite.dataset.favorite);
    const wasFavorite = state.favorites.includes(day);
    state.favorites = wasFavorite ? state.favorites.filter(value => value !== day) : [...state.favorites, day];
    favorite.setAttribute('aria-pressed', String(!wasFavorite));
    favorite.querySelector('span').textContent = wasFavorite ? 'Guardar este detalle' : 'Guardado en favoritos';
    save(); render(); return;
  }
  const openButton = event.target.closest('[data-open-day]');
  if (openButton) openDay(Number(openButton.dataset.openDay));
});
$('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { stopGiftMedia?.(); currentGift = null; document.body.style.overflow = ''; if (returnFocus?.isConnected) returnFocus.focus(); else if (returnFocus?.dataset.day) document.querySelector(`[data-day="${returnFocus.dataset.day}"]`)?.focus(); else $('#saved-button').focus(); });
$('#saved-button').addEventListener('click', showFavorites);
$('#intro-button').addEventListener('click', () => showDialog(`<div class="dialog-art" aria-hidden="true">${heart}</div><h2 id="dialog-title">${intro.title}</h2><div class="letter-body">${intro.paragraphs.map(text => `<p>${text}</p>`).join('')}</div><p class="signature">Con cariño, ${sender}.</p>`));
$('#sound-toggle').addEventListener('click', () => { state.sound = !state.sound; soundIcon(); save(); if (state.sound) chime(); });
window.addEventListener('storage', event => { if (event.key === STORAGE_KEY || event.key === null) { try { state = readState(localStorage); } catch {} if (authenticated) { render(); soundIcon(); } } });
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && authenticated) render();
  if (document.hidden) {
    stopGiftMedia?.();
    const play = document.querySelector('[data-gift-action="play-music"]');
    if (play) { play.textContent = 'Escuchar mi melodía'; play.setAttribute('aria-pressed', 'false'); }
  }
});

async function enterCalendar({ focus = true } = {}) {
  const [content, gifts] = await Promise.all([import('./surprises.mjs'), import('./gifts.mjs')]);
  ({ surprises, intro, sender } = content);
  ({ renderGiftContent, handleGiftAction, stopGiftMedia } = gifts);
  authenticated = true;
  $('#calendar-page').hidden = false;
  $('#calendar-page').inert = false;
  $('#entry-screen').hidden = true;
  document.body.classList.remove('is-locked');
  render(); soundIcon();
  clearInterval(calendarTimer);
  calendarTimer = setInterval(updateCountdown, 1000);
  if (focus) { window.scrollTo(0, 0); $('#page-title').focus({ preventScroll: true }); }
}

$('#entry-form').addEventListener('submit', async event => {
  event.preventDefault();
  const submit = $('#entry-submit');
  submit.disabled = true;
  $('#entry-error').textContent = '';
  try {
    const valid = await matchesAnniversary({ day: $('#entry-day').value, month: $('#entry-month').value, year: $('#entry-year').value });
    if (!valid) {
      $('#entry-error').textContent = 'Esa no es nuestra fecha. Inténtalo otra vez, Lu.';
      $('#date-fields').setAttribute('aria-invalid', 'true');
      $('#entry-day').focus();
      return;
    }
    await enterCalendar();
    try { sessionStorage.setItem(ENTRY_KEY, 'open'); } catch { /* Entry still works without storage. */ }
    $('#entry-form').reset();
  } catch {
    $('#entry-error').textContent = 'No pude abrir el regalo. Vuelve a intentarlo.';
  } finally { submit.disabled = false; }
});
$('#entry-form').addEventListener('input', () => { $('#entry-error').textContent = ''; $('#date-fields').removeAttribute('aria-invalid'); });
$('#logout-button').addEventListener('click', () => {
  authenticated = false;
  stopGiftMedia?.();
  currentGift = null;
  clearInterval(calendarTimer);
  if (dialog.open) dialog.close();
  try { sessionStorage.removeItem(ENTRY_KEY); } catch {}
  $('#calendar-page').hidden = true;
  $('#calendar-page').inert = true;
  $('#entry-screen').hidden = false;
  document.body.classList.add('is-locked');
  $('#entry-error').textContent = '';
  $('#date-fields').removeAttribute('aria-invalid');
  $('#entry-form').reset();
  window.scrollTo(0, 0);
  $('#entry-day').focus({ preventScroll: true });
});
let rememberedEntry = false;
try { rememberedEntry = sessionStorage.getItem(ENTRY_KEY) === 'open'; } catch {}
if (rememberedEntry) enterCalendar({ focus: false }).catch(() => { $('#entry-error').textContent = 'No pude cargar tu calendario. Inténtalo otra vez.'; });

