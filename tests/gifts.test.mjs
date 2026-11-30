import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { surprises } from '../surprises.mjs';
import { renderGiftContent } from '../gifts.mjs';
import { createMelodyWav, MUSIC_DURATION } from '../music.mjs';

test('the calendar contains 18 digital gifts and six clearly identified physical presents', () => {
  const physical = surprises.filter(gift => gift.type === 'physical');
  assert.deepEqual(physical.map(gift => gift.day), [4, 8, 12, 16, 20, 24]);
  assert.equal(surprises.filter(gift => gift.type !== 'physical').length, 18);
  assert.equal(surprises.some(gift => ['plan', 'coupon'].includes(gift.type)), false);
  for (const gift of physical) assert.ok(gift.physicalGift.name && gift.physicalGift.detail && gift.physicalGift.icon);
});

test('each keepsake exists, is a standalone SVG, and has a safe download name', async () => {
  for (const gift of surprises.filter(gift => gift.image)) {
    assert.match(gift.image.src, /^assets\/gifts\/[a-z-]+\.svg$/);
    const url = new URL(`../${gift.image.src}`, import.meta.url);
    await access(url);
    const content = await readFile(url, 'utf8');
    assert.match(content, /<svg[^>]+width="\d+"[^>]+height="\d+"/);
    assert.doesNotMatch(content, /<script|<image|href=/);
    assert.match(gift.image.name, /^[A-Za-z-]+$/);
    assert.ok(gift.image.alt && gift.image.caption);
  }
});

test('every gift renders its complete content and the proper delivery mode', () => {
  for (const gift of surprises) {
    const html = renderGiftContent(gift);
    assert.doesNotMatch(html, /undefined|\[object Object\]/);
    assert.match(html, gift.type === 'physical' ? /Regalo para entregarte en persona/ : /Tu regalo digital/);
    if (gift.image) assert.match(html, /Guardar imagen PNG/);
    if (gift.type === 'music') assert.match(html, /Escuchar mi melodía/);
    if (gift.type === 'book') assert.ok(gift.pages.length > 1 && gift.pages.every(page => page.title && page.text));
    if (gift.type === 'jar') assert.equal(new Set(gift.notes).size, 12);
  }
  assert.ok(renderGiftContent({type:'letter', paragraphs:['<script> & "Lu"']}).includes('&lt;script&gt; &amp; &quot;Lu&quot;'));
});

test('the musical gift is a complete, nonempty PCM WAV with a finite duration', () => {
  const wav = createMelodyWav();
  const decoder = new TextDecoder();
  const view = new DataView(wav.buffer);
  assert.equal(decoder.decode(wav.slice(0, 4)), 'RIFF');
  assert.equal(decoder.decode(wav.slice(8, 12)), 'WAVE');
  assert.equal(view.getUint32(24, true), 16000);
  assert.equal(view.getUint16(34, true), 16);
  assert.equal(view.getUint32(40, true), wav.byteLength - 44);
  assert.ok(wav.slice(44).some(value => value !== 0));
  assert.ok(MUSIC_DURATION > 5 && MUSIC_DURATION < 15);
});
