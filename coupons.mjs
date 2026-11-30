import { dayState } from './calendar.mjs';

export const COUPON_STORAGE_KEY = 'para-lu-coupons-2026-v1';

export function couponCode(day, preview = false) {
  if (!Number.isInteger(day) || day < 1 || day > 24) throw new RangeError('Cupón inválido');
  return `${preview ? 'DEMO' : 'LU'}-2026-${String(day).padStart(2, '0')}`;
}

export function cleanCouponClaims(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const claims = {};
  for (const [key, record] of Object.entries(value)) {
    const day = Number(key);
    if (!Number.isInteger(day) || day < 1 || day > 24 || !record || typeof record.redeemedAt !== 'string') continue;
    const date = new Date(record.redeemedAt);
    if (!Number.isFinite(date.getTime())) continue;
    claims[day] = { redeemedAt: date.toISOString() };
  }
  return claims;
}

export function readCouponClaims(storage, key = COUPON_STORAGE_KEY) {
  try { return cleanCouponClaims(JSON.parse(storage.getItem(key))); }
  catch { return {}; }
}

export function redeemCoupon(claims, gift, now = new Date()) {
  if (!gift || gift.type !== 'coupon') throw new TypeError('Esta casilla no es un cupón');
  if (dayState(gift.day, [], now) === 'locked') throw new RangeError('Este cupón todavía está cerrado');
  const cleaned = cleanCouponClaims(claims);
  if (cleaned[gift.day]) return cleaned;
  return { ...cleaned, [gift.day]: { redeemedAt: now.toISOString() } };
}
