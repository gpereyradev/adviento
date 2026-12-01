import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {surprises} from '../surprises.mjs';
import {renderGiftContent,letterToText} from '../gifts.mjs';

test('all 24 days are complete letters with distinct stories, not generated picture gifts',()=>{
  assert.equal(surprises.length,24);
  assert.equal(new Set(surprises.map(letter=>letter.title)).size,24);
  for(const letter of surprises){
    assert.equal(letter.type,'letter');
    assert.ok(letter.period && letter.label && letter.postscript);
    assert.ok(letter.paragraphs.length>=4);
    const count=letter.paragraphs.join(' ').split(/\s+/).length;
    assert.ok(count>=100,`Carta ${letter.day}: faltan palabras (${count})`);
    for(const old of ['image','stickers','music','coupon','verses','pages'])assert.equal(letter[old],undefined);
    assert.doesNotMatch(renderGiftContent(letter),/<img|<svg|<audio|<iframe/);
  }
});

test('letters escape content, retain paragraphs and have a complete plain text export',()=>{
  for(const letter of surprises){
    const html=renderGiftContent(letter);
    assert.doesNotMatch(html,/undefined|\[object Object\]/);
    assert.ok(html.includes('Tu gordito.'));
    const text=letterToText(letter);
    for(const paragraph of letter.paragraphs)assert.ok(text.includes(paragraph));
    assert.ok(text.includes(letter.title)&&text.includes(letter.period)&&text.includes(letter.postscript));
    assert.doesNotMatch(text,/<\/?[a-z][^>]*>/i);
  }
  const unsafe={...surprises[0],paragraphs:['<script> & "Amor"'],postscript:'<img>',echo:'<unsafe>'};
  assert.ok(renderGiftContent(unsafe).includes('&lt;script&gt; &amp; &quot;Amor&quot;'));
  assert.doesNotMatch(renderGiftContent(unsafe),/<script>|<img>|<unsafe>/);
});

test('published build contains only the letter experience and no attachment or old generated gifts',async()=>{
  const files=await readdir(new URL('../assets/',import.meta.url));
  assert.equal(files.includes('gifts'),false);
  const build=await readFile(new URL('../scripts/build.mjs',import.meta.url),'utf8');
  assert.doesNotMatch(build,/music\.mjs|coupons\.mjs/);
  const data=await readFile(new URL('../surprises.mjs',import.meta.url),'utf8');
  assert.doesNotMatch(data,/https?:\/\/|<Multimedia omitido>|Chat de WhatsApp|tus primeras flores/i);
  const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
  assert.doesNotMatch(html,/coupons-button|sound-toggle|assets\/gifts/);
});
