import { mkdir, copyFile, cp, rm, readFile, writeFile } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'calendar.mjs', 'auth.mjs', 'coupons.mjs', 'experience.mjs', 'gifts.mjs', 'music.mjs', 'surprises.mjs']) await copyFile(file, `dist/${file}`);
await cp('assets', 'dist/assets', { recursive: true });
console.log('Sitio listo en dist/');

const demo = (await readFile('index.html', 'utf8'))
  .replace('<body class="is-locked">', '<body class="is-locked" data-preview="true">')
  .replace('<title>Nuestro diciembre · Para Lu</title>', '<title>Vista de prueba · Nuestro diciembre</title>');
await writeFile('dist/demo.html', demo);
