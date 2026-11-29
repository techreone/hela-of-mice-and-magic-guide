import fs from 'node:fs';
const p='content/hela-of-mice-and-magic/posts/hela-collectibles.md';
const t=fs.readFileSync(p,'utf8');
console.log(t.slice(t.indexOf('## How trinkets work'), t.indexOf('## Altars')));
