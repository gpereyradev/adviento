// A playful date gate for this static gift, not server authentication.
const ANNIVERSARY_DIGEST = '839afb80c5ee46b15db222fd8ad5dc489730c3f3abd15690d9257b4be87ffa76';
export const ENTRY_KEY = 'para-lu-entry-v1';

export function normalizeDate({ day, month, year }) {
  const values = [day, month, year].map(value => String(value ?? '').trim());
  if (!/^\d{1,2}$/.test(values[0]) || !/^\d{1,2}$/.test(values[1]) || !/^\d{4}$/.test(values[2])) return null;
  const [d, m, y] = values.map(Number);
  if (y < 1900 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const candidate = new Date(Date.UTC(y, m - 1, d));
  if (candidate.getUTCDate() !== d || candidate.getUTCMonth() !== m - 1) return null;
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export async function matchesAnniversary(values) {
  const date = normalizeDate(values);
  if (!date) return false;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(date));
  const hex = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  return hex === ANNIVERSARY_DIGEST;
}
