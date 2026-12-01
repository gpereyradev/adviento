export const YEAR = 2026;
export const TIME_ZONE = 'America/Lima';
export const TOTAL_DAYS = 24;
export const STORAGE_KEY = 'para-lu-historia-2026-v2';

export function unlockAt(day) {
  if (!Number.isInteger(day) || day < 1 || day > TOTAL_DAYS) throw new RangeError('Día inválido');
  return new Date(`${YEAR}-12-${String(day).padStart(2, '0')}T00:00:00-05:00`);
}

export function availableDays(now = new Date()) {
  return Array.from({ length: TOTAL_DAYS }, (_, index) => index + 1).filter(day => now >= unlockAt(day));
}

export function dayState(day, opened = [], now = new Date()) {
  if (now < unlockAt(day)) return 'locked';
  return opened.includes(day) ? 'opened' : 'available';
}

export function nextUnlock(now = new Date()) {
  return Array.from({ length: TOTAL_DAYS }, (_, index) => unlockAt(index + 1)).find(date => date > now) ?? null;
}

export function countdownParts(target, now = new Date()) {
  const seconds = Math.max(0, Math.floor((target - now) / 1000));
  return { days: Math.floor(seconds / 86400), hours: Math.floor(seconds % 86400 / 3600), minutes: Math.floor(seconds % 3600 / 60), seconds: seconds % 60 };
}

export function cleanState(value) {
  const cleanDays = array => [...new Set(Array.isArray(array) ? array.filter(day => Number.isInteger(day) && day >= 1 && day <= TOTAL_DAYS) : [])];
  return { opened: cleanDays(value?.opened), favorites: cleanDays(value?.favorites), sound: value?.sound === true };
}

export function readState(storage, key = STORAGE_KEY) {
  try { return cleanState(JSON.parse(storage.getItem(key))); }
  catch { return cleanState(null); }
}
