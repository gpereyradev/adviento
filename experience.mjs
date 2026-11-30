import { STORAGE_KEY } from './calendar.mjs';
import { COUPON_STORAGE_KEY } from './coupons.mjs';

export function createExperience(preview = false) {
  return {
    preview,
    storageKey: preview ? `${STORAGE_KEY}-demo` : STORAGE_KEY,
    couponKey: preview ? `${COUPON_STORAGE_KEY}-demo` : COUPON_STORAGE_KEY,
    now: (realNow = new Date()) => preview ? new Date('2026-12-25T12:00:00-05:00') : realNow
  };
}
