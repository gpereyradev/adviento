import test from 'node:test';
import assert from 'node:assert/strict';
import {createExperience} from '../experience.mjs';
import {readState} from '../calendar.mjs';
test('real and demo letter calendars have independent dates and progress',()=>{
 const real=createExperience(),demo=createExperience(true),before=new Date('2026-11-30T12:00:00-05:00');
 assert.equal(real.now(before),before);
 assert.equal(demo.now(before).toISOString(),'2026-12-25T17:00:00.000Z');
 assert.notEqual(real.storageKey,demo.storageKey);
 const stored=JSON.stringify({opened:[1,2],favorites:[2],sound:false});
 const storage={getItem:key=>key===demo.storageKey?stored:null};
 assert.deepEqual(readState(storage,real.storageKey).opened,[]);
 assert.deepEqual(readState(storage,demo.storageKey).opened,[1,2]);
});
