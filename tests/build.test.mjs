import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';

test('a published page and its transitive modules use one fresh revision',async()=>{
 const root=new URL('../',import.meta.url);
 execFileSync(process.execPath,['scripts/build.mjs'],{cwd:root,stdio:'pipe'});
 const index=await readFile(new URL('dist/index.html',root),'utf8');
 const demo=await readFile(new URL('dist/demo.html',root),'utf8');
 const revision=index.match(/app\.js\?v=([a-f0-9]{12})/)[1];
 assert.ok(index.includes(`styles.css?v=${revision}`));
 assert.ok(demo.includes(`app.js?v=${revision}`));
 assert.match(demo,/data-preview="true"/);
 assert.doesNotMatch(index,/data-preview="true"/);
 for(const file of ['app.js','experience.mjs']){
   const content=await readFile(new URL(`dist/${file}`,root),'utf8');
   const imports=[...content.matchAll(/['"](\.\/[^'"]+\.m?js(?:\?[^'"]+)?)['"]/g)].map(match=>match[1]);
   assert.ok(imports.length>0);
   for(const path of imports){
     assert.equal(new URL(path,'https://example.com/adviento/').search,`?v=${revision}`);
     await readFile(new URL(`dist/${path.split('?')[0].slice(2)}`,root));
   }
 }
});
