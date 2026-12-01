import { availableDays, dayState, nextUnlock, countdownParts, readState } from './calendar.mjs';
import { matchesAnniversary, ENTRY_KEY } from './auth.mjs';
import { createExperience } from './experience.mjs';

const $ = selector => document.querySelector(selector);
const experience = createExperience(document.body.dataset.preview === 'true');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let letters = [], intro, renderGiftContent, downloadLetter;
let authenticated = false, openingDoor = false, timer, returnFocus, currentDay = null;
let state;
try { state = readState(localStorage, experience.storageKey); } catch { state = {opened:[],favorites:[],sound:false}; }
const dialog = $('#surprise-dialog');
let toastTimer;
function toast(message) {
  $('#toast').textContent = message; $('#toast').classList.add('visible');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('visible'), 3400);
}
function save() {
  try { localStorage.setItem(experience.storageKey, JSON.stringify(state)); }
  catch { toast('Puedes seguir leyendo. Este navegador no permite guardar tu progreso.'); }
}
const layout = [
  [1,2,2,'blue'], [12,2,1,'pink'], [5,1,1,'yellow'], [8,1,2,'lilac'],
  [3,1,1,'mint'], [16,2,1,'yellow'], [7,1,1,'pink'], [20,1,1,'blue'],
  [2,1,2,'yellow'], [14,1,1,'mint'], [11,2,1,'blue'], [19,1,1,'lilac'],
  [6,1,1,'pink'], [9,2,2,'mint'], [21,1,1,'yellow'], [4,1,1,'lilac'],
  [18,1,1,'blue'], [13,2,1,'pink'], [22,1,1,'mint'], [10,1,1,'yellow'],
  [15,1,1,'lilac'], [17,1,1,'pink'], [23,2,1,'blue'], [24,6,1,'ink']
];
function render(now = experience.now()) {
  if (!authenticated) return;
  const available = availableDays(now);
  const opened = state.opened.filter(day => available.includes(day));
  $('#calendar-grid').innerHTML = layout.map(([day,columns,rows,color]) => {
    const status = dayState(day,opened,now);
    const title = status === 'locked' ? `${day} dic.` : status === 'opened' ? 'Releer' : 'Abrir';
    return `<button class="day-card tile-${color} ${status} ${rows===2?'tall':''} ${columns===2?'wide':''} ${day===24?'final':''}" data-day="${day}" aria-label="Día ${day}, ${status==='locked'?`disponible el ${day} de diciembre`:status==='opened'?'volver a leer':'abrir carta'}" ${status==='locked'?'aria-disabled="true"':''} style="--columns:${columns};--rows:${rows}"><span class="tile-face"><span class="day-number">${day}</span>${day===1?'<span class="tile-note">Amor,<br>empieza aquí.</span>':day===24?'<span class="tile-note">Mi vida,<br>te amo.</span>':''}<span class="day-label">${title}</span><span class="day-status" aria-hidden="true">${status==='opened'?'♥':status==='locked'?'·':'+'}</span></span></button>`;
  }).join('');
  $('#progress-text').textContent = `${opened.length} de 24 cartas abiertas`;
  $('#progress').value = opened.length;
  const favorites = state.favorites.filter(day => opened.includes(day));
  $('#saved-count').textContent = favorites.length ? `(${favorites.length})` : '';
  const next = available.find(day => !opened.includes(day));
  $('#continue-button').hidden = !available.length;
  $('#continue-button').textContent = next ? `Abrir mi carta ${next}` : 'Volver a la primera';
  $('#continue-button').dataset.openDay = next || 1;
  updateCountdown(now);
}
function updateCountdown(now = experience.now()) {
  if (!authenticated) return;
  const available = availableDays(now), target = nextUnlock(now);
  const unopened = available.find(day => !state.opened.includes(day));
  $('#countdown-label').textContent = experience.preview ? 'Todas las cartas están disponibles para probar.' : unopened ? `Amor, ya puedes abrir tu carta ${unopened}.` : target ? 'La próxima carta se abre a medianoche.' : 'Las 24 cartas ya son tuyas, mi vida.';
  $('#countdown-detail').textContent = experience.preview ? 'Esta prueba no cambia el calendario real.' : 'Hora de Perú. Las cartas anteriores siguen aquí.';
  if (!target || experience.preview) { $('#countdown-clock').replaceChildren(); return; }
  const parts = countdownParts(target,now);
  $('#countdown-clock').innerHTML = [[parts.days,'días'],[parts.hours,'h'],[parts.minutes,'min'],[parts.seconds,'s']].map(([value,label]) => `<span><b>${String(value).padStart(2,'0')}</b><small>${label}</small></span>`).join('');
}
function showDialog(html) {
  if (!dialog.open) returnFocus = document.activeElement;
  $('#dialog-content').innerHTML = html;
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = 'hidden'; dialog.scrollTop = 0;
  $('#dialog-close').focus({preventScroll:true});
}
async function openDay(day) {
  if (!authenticated || openingDoor) return;
  if (!Number.isInteger(day) || day<1 || day>24) return;
  if (dayState(day,state.opened,experience.now())==='locked') { toast(`Amor, esta carta se abre el ${day} de diciembre.`); return; }
  const letter = letters.find(item => item.day===day);
  if (!letter) return;
  if (!state.opened.includes(day)) {
    const door = document.querySelector(`[data-day="${day}"]`);
    if (door && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      openingDoor = true; door.classList.add('opening');
      await new Promise(resolve => setTimeout(resolve,260));
      door.classList.remove('opening'); openingDoor = false;
      if (!authenticated || dayState(day,state.opened,experience.now())==='locked') return;
    }
    state.opened.push(day); save();
  }
  currentDay = day;
  const favorite = state.favorites.includes(day);
  const nextAvailable = day<24 && dayState(day+1,state.opened,experience.now())!=='locked';
  showDialog(`<article class="reading-page"><header class="letter-heading"><p class="letter-day">Carta ${String(day).padStart(2,'0')} <span>/ 24</span></p><p class="letter-period">${escape(letter.period)}</p><h2 id="dialog-title">${escape(letter.title)}</h2><p class="letter-subtitle">${escape(letter.label)}</p></header>${renderGiftContent(letter)}<div class="letter-actions"><button class="favorite-toggle" data-favorite="${day}" aria-pressed="${favorite}"><span aria-hidden="true">${favorite?'♥':'♡'}</span><span>${favorite?'En mis favoritas':'Guardar en favoritas'}</span></button><button class="text-button" data-download-letter="${day}">Descargar carta .txt</button></div><nav class="reading-navigation" aria-label="Cambiar de carta">${day>1?`<button class="secondary-button" data-open-day="${day-1}">Carta anterior</button>`:'<span></span>'}${day===24?'<button class="primary-button" data-close-reader>Volver al calendario</button>':nextAvailable?`<button class="primary-button" data-open-day="${day+1}">Siguiente carta</button>`:'<p>La siguiente, mañana.<br><span>Esta puedes releerla cuando quieras.</span></p>'}</nav></article>`);
  render();
}
function showFavorites() {
  currentDay = null;
  const favorites = letters.filter(letter => state.favorites.includes(letter.day) && state.opened.includes(letter.day) && dayState(letter.day,state.opened,experience.now())!=='locked');
  showDialog(`<section class="collection-page"><p class="letter-day">Para volver</p><h2 id="dialog-title">Mis cartas favoritas</h2><p>Las que quieres leer otra vez, amor.</p>${favorites.length?`<div class="favorites-list">${favorites.map(letter=>`<button class="favorite-item" data-open-day="${letter.day}"><b>${String(letter.day).padStart(2,'0')}</b><span>${escape(letter.title)}<small>${escape(letter.period)}</small></span></button>`).join('')}</div>`:'<p class="empty-favorites">Abre una carta y toca “Guardar en favoritas”. Aquí la vas a encontrar después.</p>'}</section>`);
}
$('#calendar-grid').addEventListener('click',event=>{const button=event.target.closest('[data-day]');if(button)openDay(Number(button.dataset.day));});
$('#continue-button').addEventListener('click',event=>openDay(Number(event.currentTarget.dataset.openDay)));
$('#dialog-content').addEventListener('click',event=>{
  const favorite=event.target.closest('[data-favorite]');
  if(favorite){
    if(!authenticated || currentDay!==Number(favorite.dataset.favorite)) return;
    const day=currentDay, was=state.favorites.includes(day);
    state.favorites=was?state.favorites.filter(value=>value!==day):[...state.favorites,day];
    favorite.setAttribute('aria-pressed',String(!was));
    favorite.querySelector('span:first-child').textContent=was?'♡':'♥';
    favorite.querySelector('span:last-child').textContent=was?'Guardar en favoritas':'En mis favoritas';
    save();render();return;
  }
  const download=event.target.closest('[data-download-letter]');
  if(download){
    if(!authenticated || currentDay!==Number(download.dataset.downloadLetter))return;
    try{downloadLetter(letters.find(letter=>letter.day===currentDay));toast('Tu cartita está lista para guardar.');}catch{toast('No pude guardar la carta. Puedes copiar su texto.');}
    return;
  }
  const next=event.target.closest('[data-open-day]');if(next)openDay(Number(next.dataset.openDay));
  if(event.target.closest('[data-close-reader]'))dialog.close();
});
$('#dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{
  currentDay=null;document.body.style.overflow='';
  if(returnFocus?.isConnected)returnFocus.focus();
  else if(returnFocus?.dataset.day)document.querySelector(`[data-day="${returnFocus.dataset.day}"]`)?.focus();
  else $('#saved-button').focus();
});
$('#saved-button').addEventListener('click',showFavorites);
$('#intro-button').addEventListener('click',()=>{currentDay=null;showDialog(`<article class="reading-page"><header class="letter-heading"><p class="letter-day">Una cosita más</p><h2 id="dialog-title">${escape(intro.title)}</h2></header><div class="letter-body">${intro.paragraphs.map(text=>`<p>${escape(text)}</p>`).join('')}</div><div class="letter-signature"><p>Te amo mucho.</p><strong>Tu gordito.</strong></div></article>`);});
async function enterCalendar({focus=true}={}) {
  const [content,renderer]=await Promise.all([import('./surprises.mjs'),import('./gifts.mjs')]);
  letters=content.surprises;intro=content.intro;
  ({renderGiftContent,downloadLetter}=renderer);
  authenticated=true;
  $('#preview-banner').hidden=!experience.preview;$('#logout-button').hidden=experience.preview;
  $('#calendar-page').hidden=false;$('#calendar-page').inert=false;$('#entry-screen').hidden=true;
  document.body.classList.remove('is-locked');render();clearInterval(timer);
  let lastAvailable=availableDays(experience.now()).length;
  timer=setInterval(()=>{const count=availableDays(experience.now()).length;if(count!==lastAvailable){lastAvailable=count;render();}else updateCountdown();},1000);
  if(focus){window.scrollTo(0,0);$('#page-title').focus({preventScroll:true});}
}
$('#entry-form').addEventListener('submit',async event=>{
  event.preventDefault();$('#entry-submit').disabled=true;$('#entry-error').textContent='';
  try{
    if(!await matchesAnniversary({day:$('#entry-day').value,month:$('#entry-month').value,year:$('#entry-year').value})){
      $('#entry-error').textContent='Amor, esa no es nuestra fecha. Inténtalo otra vez.';$('#date-fields').setAttribute('aria-invalid','true');$('#entry-day').focus();return;
    }
    await enterCalendar();try{sessionStorage.setItem(ENTRY_KEY,'open');}catch{}$('#entry-form').reset();
  }catch{$('#entry-error').textContent='No pude abrir tus cartas. Inténtalo otra vez.';}
  finally{$('#entry-submit').disabled=false;}
});
$('#entry-form').addEventListener('input',()=>{$('#entry-error').textContent='';$('#date-fields').removeAttribute('aria-invalid');});
$('#logout-button').addEventListener('click',()=>{
  authenticated=false;clearInterval(timer);if(dialog.open)dialog.close();
  try{sessionStorage.removeItem(ENTRY_KEY);}catch{}
  $('#calendar-page').hidden=true;$('#calendar-page').inert=true;$('#entry-screen').hidden=false;
  document.body.classList.add('is-locked');$('#entry-form').reset();$('#entry-error').textContent='';$('#date-fields').removeAttribute('aria-invalid');
  window.scrollTo(0,0);$('#entry-day').focus({preventScroll:true});
});
window.addEventListener('storage',event=>{if(event.key===experience.storageKey||event.key===null){try{state=readState(localStorage,experience.storageKey);}catch{}if(authenticated)render();}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&authenticated)render();});
$('#reset-demo').addEventListener('click',()=>{
  if(!experience.preview)return;if(dialog.open)dialog.close();state={opened:[],favorites:[],sound:false};
  try{localStorage.removeItem(experience.storageKey);}catch{}render();toast('Prueba reiniciada. Tus cartas reales siguen igual.');
});
let remembered=false;try{remembered=sessionStorage.getItem(ENTRY_KEY)==='open';}catch{}
if(remembered||experience.preview)enterCalendar({focus:false}).catch(()=>{$('#entry-error').textContent='No pude cargar tus cartas. Vuelve a intentarlo.';});
