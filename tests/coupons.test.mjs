import test from 'node:test';
import assert from 'node:assert/strict';
import { couponCode, cleanCouponClaims, readCouponClaims, redeemCoupon } from '../coupons.mjs';
import { createExperience } from '../experience.mjs';
import { createCouponSvg, renderGiftContent } from '../gifts.mjs';
import { surprises } from '../surprises.mjs';

const gift = surprises.find(item => item.type === 'coupon');

test('real and demonstration modes use independent dates and storage', () => {
  const real = createExperience(false);
  const demo = createExperience(true);
  const beforeDecember = new Date('2026-11-30T12:00:00-05:00');
  assert.equal(real.now(beforeDecember), beforeDecember);
  assert.equal(demo.now(beforeDecember).toISOString(), '2026-12-25T17:00:00.000Z');
  assert.notEqual(real.storageKey, demo.storageKey);
  assert.notEqual(real.couponKey, demo.couponKey);
  assert.equal(couponCode(4), 'LU-2026-04');
  assert.equal(couponCode(4, true), 'DEMO-2026-04');
});

test('future coupons cannot be redeemed and confirmation is idempotent', () => {
  assert.throws(() => redeemCoupon({}, gift, new Date('2026-11-30T12:00:00-05:00')), RangeError);
  const date = new Date('2026-12-25T15:00:00Z');
  const original = {};
  const first = redeemCoupon(original, gift, date);
  assert.deepEqual(original, {});
  assert.equal(first[gift.day].redeemedAt, date.toISOString());
  assert.deepEqual(redeemCoupon(first, gift, new Date('2027-01-01T12:00:00Z')), first);
  assert.throws(() => redeemCoupon({}, {type:'letter',day:1}, date), TypeError);
});

test('invalid redemption records and broken storage do not create claims', () => {
  assert.deepEqual(cleanCouponClaims({0:{redeemedAt:'2026-12-25'}, 25:{redeemedAt:'2026-12-25'}, 4:{redeemedAt:'wrong'}}), {});
  assert.deepEqual(readCouponClaims({getItem() {throw Error('Denied');}}), {});
  const stored = JSON.stringify({4:{redeemedAt:'2026-12-25T12:00:00Z'}});
  assert.deepEqual(readCouponClaims({getItem:key=>key==='demo'?stored:null}, 'real'), {});
  assert.equal(readCouponClaims({getItem:key=>key==='demo'?stored:null}, 'demo')[4].redeemedAt, '2026-12-25T12:00:00.000Z');
});

test('coupons show confirmation before use and an already-used coupon has no redeem button', () => {
  const available = renderGiftContent(gift);
  assert.match(available, /data-coupon-action="begin"/);
  assert.match(available, /data-coupon-action="confirm"/);
  assert.match(available, /data-coupon-confirmation hidden/);
  const used = renderGiftContent(gift, {claim:{redeemedAt:'2026-12-25T12:00:00Z'}});
  assert.match(used, /Canjeado/);
  assert.doesNotMatch(used, /data-coupon-action="begin"/);
  assert.match(createCouponSvg(gift, {preview:true}), /DEMO-2026-/);
  assert.match(createCouponSvg(gift, {preview:true}), /CUPÓN DE DEMOSTRACIÓN/);
});
