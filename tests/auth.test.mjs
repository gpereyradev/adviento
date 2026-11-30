import test from 'node:test';
import assert from 'node:assert/strict';
import { matchesAnniversary, normalizeDate } from '../auth.mjs';

test('the couple anniversary opens the date gate with padded or unpadded month', async () => {
  assert.equal(await matchesAnniversary({ day: '28', month: '6', year: '2025' }), true);
  assert.equal(await matchesAnniversary({ day: '28', month: '06', year: '2025' }), true);
});
test('a different day, month or year cannot enter', async () => {
  for (const values of [{day:'27',month:'6',year:'2025'}, {day:'28',month:'7',year:'2025'}, {day:'28',month:'6',year:'2026'}]) {
    assert.equal(await matchesAnniversary(values), false);
  }
});
test('invalid dates and incomplete or nonnumeric entries are rejected', async () => {
  for (const values of [{day:'31',month:'6',year:'2025'}, {day:'29',month:'2',year:'2025'}, {day:'28',month:'0',year:'2025'}, {day:'28',month:'6',year:''}, {day:'xx',month:'6',year:'2025'}, {day:'28',month:'6',year:'25'}]) {
    assert.equal(normalizeDate(values), null);
    assert.equal(await matchesAnniversary(values), false);
  }
  assert.equal(normalizeDate({day:'29',month:'2',year:'2024'}), '2024-02-29');
});
