import fs from 'node:fs';import path from 'node:path';
const outDir=path.resolve('out');const routes=new Set();const files=[];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,e.name);if(e.isDirectory())walk(full);else{const rel='/'+path.relative(outDir,full).split(path.sep).join('/');if(rel.endsWith('.html'))routes.add(rel.replace(/index\.html$/,'').replace(/\.html$/,'')||'/');else routes.add(rel);if(rel.endsWith('.html'))files.push(full);}}}
walk(outDir);console.log('route?',routes.has('/guides/hela-collectibles-index'),routes.has('/404'));
const html=fs.readFileSync('out/404.html','utf8');
const re=/href="([^"]+)"/g;let m;const bad=[];
while((m=re.exec(html))){let h=m[1];if(!h.startsWith('/'))continue;let clean=h.split('#')[0].split('?')[0];if(!clean||clean==='/')continue;let target=clean.endsWith('/')?clean:clean+'/';const ok=routes.has(clean)||routes.has(clean.replace(/\/$/,''))||routes.has(target)||routes.has((clean.replace(/\/$/,'')||'/')+'/index.html')||routes.has(clean+'/index.html');if(!ok)bad.push(h);}
console.log(bad.slice(0,20));
