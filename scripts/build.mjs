import { mkdir, copyFile, cp, rm, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const sourceFiles=['index.html','styles.css','app.js','calendar.mjs','auth.mjs','experience.mjs','gifts.mjs','surprises.mjs'];
const source=new Map(await Promise.all(sourceFiles.map(async file=>[file,await readFile(file,'utf8')])));
const revision=createHash('sha256').update([...source.values()].join('\n')).digest('hex').slice(0,12);
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
for(const file of sourceFiles){
  let content=source.get(file);
  if(/\.(?:mjs|js)$/.test(file)) content=content.replace(/(['"])(\.\/[^'"?]+\.m?js)\1/g,(_,quote,path)=>`${quote}${path}?v=${revision}${quote}`);
  if(file==='index.html') content=content.replace(/(href|src)="\.\/(app\.js|styles\.css)"/g,(_,attribute,path)=>`${attribute}="./${path}?v=${revision}"`);
  await writeFile(`dist/${file}`,content);
}
await cp('assets','dist/assets',{recursive:true});
const demo=(await readFile('dist/index.html','utf8')).replace('<body class="is-locked">','<body class="is-locked" data-preview="true">').replace(/<title>.*?<\/title>/,'<title>Vista de prueba · Nuestra historia</title>');
await writeFile('dist/demo.html',demo);
console.log(`24 cartas listas en dist/ · versión ${revision}`);
