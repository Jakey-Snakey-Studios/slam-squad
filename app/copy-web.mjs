// Copies the web game into www/ for the iPhone and iPad build. Run: npm run sync
// Everything the game loads goes in (index.html, arena/, builder/, sprites/, music/, voice/, icons).
// Left out: the app folder itself, notes and the privacy page.
import {cpSync,rmSync,mkdirSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
const SRC=process.argv[2]||'..';
const SKIP=new Set(['app','privacy.html','.git','.github','.nojekyll','node_modules','codemagic.yaml','sw.js']);
rmSync('www',{recursive:true,force:true});mkdirSync('www');
cpSync(SRC,'www',{recursive:true,filter:s=>{const n=s.replace(/\\/g,'/').split('/').pop();return !SKIP.has(n)&&!n.endsWith('.md')}});
const size=d=>readdirSync(d).reduce((a,f)=>{const p=join(d,f),s=statSync(p);return a+(s.isDirectory()?size(p):s.size)},0);
console.log('Copied',SRC,'to www:',(size('www')/1048576).toFixed(1),'MB');
