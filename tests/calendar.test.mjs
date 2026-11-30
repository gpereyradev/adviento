import test from 'node:test';
import assert from 'node:assert/strict';
import { availableDays, unlockAt, dayState, nextUnlock, countdownParts, cleanState, readState } from '../calendar.mjs';
import { surprises } from '../surprises.mjs';

test('no surprise unlocks before December 1 at midnight in Peru', () => {
  assert.deepEqual(availableDays(new Date('2026-12-01T04:59:59.999Z')), []);
  assert.deepEqual(availableDays(new Date('2026-12-01T05:00:00Z')), [1]);
  assert.equal(dayState(2, [], new Date('2026-12-02T04:59:59Z')), 'locked');
  assert.equal(dayState(2, [], new Date('2026-12-02T05:00:00Z')), 'available');
});
test('previous surprises remain available and all 24 persist after Christmas', () => {
  assert.equal(availableDays(new Date('2026-12-24T05:00:00Z')).length, 24);
  assert.equal(availableDays(new Date('2027-01-01T00:00:00Z')).length, 24);
  assert.equal(dayState(1, [1], new Date('2026-12-12T12:00:00Z')), 'opened');
  assert.equal(nextUnlock(new Date('2026-12-25T00:00:00Z')), null);
});
test('saved progress cannot unlock a future door', () => {
  assert.equal(dayState(24, [24], new Date('2026-12-01T12:00:00Z')), 'locked');
});
test('countdown and next deadline follow the midnight boundary', () => {
  const now = new Date('2026-12-01T04:59:00Z');
  assert.equal(nextUnlock(now).toISOString(), '2026-12-01T05:00:00.000Z');
  assert.deepEqual(countdownParts(unlockAt(1), now), { days: 0, hours: 0, minutes: 1, seconds: 0 });
  assert.deepEqual(countdownParts(unlockAt(1), new Date('2027-01-01Z')), { days: 0, hours: 0, minutes: 0, seconds: 0 });
});
test('broken or unavailable storage does not break the calendar', () => {
  assert.deepEqual(readState({ getItem() { throw new Error('Denied'); } }), { opened: [], favorites: [], sound: false });
  assert.deepEqual(readState({ getItem: () => '{bad' }), { opened: [], favorites: [], sound: false });
  assert.deepEqual(cleanState({ opened: [1, 1, -1, 25, '2'], favorites: [24, null], sound: 'yes' }), { opened: [1], favorites: [24], sound: false });
});
test('every day has complete content and unique sequential numbering', () => {
  assert.equal(surprises.length, 24);
  assert.deepEqual(surprises.map(item => item.day), Array.from({ length: 24 }, (_, i) => i + 1));
  for (const item of surprises) {
    assert.ok(item.title && item.label && (item.paragraphs.length > 0 || (item.type === 'chat' && item.messages.length >= 3)));
    if (item.type === 'coupon') assert.ok(item.coupon.reward && item.coupon.details);
    if (item.type === 'plan') assert.ok(item.activity);
  }
});
