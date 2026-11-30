import { availableDays, dayState, nextUnlock, countdownParts, readState, STORAGE_KEY } from './calendar.mjs';
import { surprises, intro, sender } from './surprises.mjs';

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
  $('#calendar-grid').innerHTML = surprises.map(({ day }) => {
    const status = dayState(day, opened, now);
    const label = status === 'locked' ? `${day} dic.` : status === 'opened' ? 'Volver a leer' : 'Abrir sobre';
    const name = status === 'locked' ? `Día ${day}, disponible el ${day} de diciembre` : `Día ${day}, ${label.toLowerCase()}`;
    return `<button class="day-card ${previousAvailable ? 'settled' : ''} ${status} ${day === 24 ? 'final' : ''}" data-day="${day}" aria-label="${name}" ${status === 'locked' ? 'aria-disabled="true"' : ''} style="--order:${day}"><span class="envelope"><svg class="envelope-lines" viewBox="0 0 140 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 70 65 140 0M0 110 49 63M140 110 91 63"/></svg>${day % 3 === 0 || day === 24 ? `<span class="day-star" aria-hidden="true">${spark}</span>` : ''}<span class="day-number">${day}</span>${status === 'locked' ? lock : status === 'opened' ? `<span class="day-lock" aria-hidden="true">${heart}</span>` : ''}</span><span class="day-label">${label}</span></button>`;
  }).join('');
  $('#progress-text').textContent = `${opened.length} de 24 sorpresas abiertas`;
  $('#progress').value = opened.length;
  const favoriteCount = state.favorites.filter(day => opened.includes(day)).length;
  $('#saved-count').textContent = favoriteCount;
  $('#saved-count').hidden = favoriteCount === 0;
  previousAvailable = available.join(',');
  updateCountdown(now);
}

function updateCountdown(now = new Date()) {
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
  if (!dialog.open && !preserveReturn) returnFocus = document.activeElement;
  $('#dialog-content').innerHTML = html;
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = 'hidden';
  dialog.scrollTop = 0;
  $('#dialog-close').focus();
}

function openDay(day) {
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
  showDialog(`<div class="dialog-art" aria-hidden="true">${surprise.type === 'coupon' ? spark : heart}</div><p class="dialog-meta">Sobre ${day} · ${surprise.label}</p><h2 id="dialog-title">${surprise.title}</h2><div class="letter-body">${surprise.paragraphs.map(text => `<p>${text}</p>`).join('')}</div>${surprise.coupon ? `<div class="coupon"><strong>${surprise.coupon}</strong><small>${surprise.footnote}</small></div>` : ''}${surprise.activity ? `<p class="activity">${surprise.activity}</p>` : ''}<p class="signature">Con cariño, ${sender}.</p><div class="dialog-actions"><button class="favorite-toggle" id="favorite-toggle" aria-pressed="${isFavorite}" data-favorite="${day}">${heart}<span>${isFavorite ? 'Guardado en favoritos' : 'Guardar este detalle'}</span></button><span class="dialog-date">${day} de diciembre de 2026</span></div>`);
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
dialog.addEventListener('close', () => { document.body.style.overflow = ''; if (returnFocus?.isConnected) returnFocus.focus(); else if (returnFocus?.dataset.day) document.querySelector(`[data-day="${returnFocus.dataset.day}"]`)?.focus(); else $('#saved-button').focus(); });
$('#saved-button').addEventListener('click', showFavorites);
$('#intro-button').addEventListener('click', () => showDialog(`<div class="dialog-art" aria-hidden="true">${heart}</div><h2 id="dialog-title">${intro.title}</h2><div class="letter-body">${intro.paragraphs.map(text => `<p>${text}</p>`).join('')}</div><p class="signature">Con cariño, ${sender}.</p>`));
$('#sound-toggle').addEventListener('click', () => { state.sound = !state.sound; soundIcon(); save(); if (state.sound) chime(); });
window.addEventListener('storage', event => { if (event.key === STORAGE_KEY || event.key === null) { try { state = readState(localStorage); } catch {} render(); soundIcon(); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
render(); soundIcon(); setInterval(updateCountdown, 1000);
