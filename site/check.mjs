import { strict as assert } from 'node:assert';
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { legacyRedirects } from './editorial.mjs';
const root = fileURLToPath(new URL('../dist/',import.meta.url));
const pages = [];
async function visit(folder) {
  for(const entry of await readdir(folder,{withFileTypes:true})) {
    const file=path.join(folder,entry.name);
    if(entry.isDirectory()) await visit(file);
    else if(entry.name==='index.html') pages.push(file);
  }
}
await visit(root);
const sitemap=await readFile(path.join(root,'sitemap.xml'),'utf8');
for(const file of pages) {
  const html=await readFile(file,'utf8');
  const pathname='/'+path.relative(root,file).replace(/index\.html$/,'');
  assert.equal((html.match(/<h1(?:\s|>)/gi)||[]).length,1,pathname+' heading');
  assert(sitemap.includes(`<loc>https://doitz.fr${pathname}</loc>`),pathname+' sitemap');
  assert(html.includes(`<link rel="canonical" href="https://doitz.fr${pathname}">`),pathname+' canonical');
  for(const m of html.matchAll(/(?:src|href)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    if(m[1].startsWith('//'))continue;
    await access(path.join(root,m[1],m[1].endsWith('/')?'index.html':'' )).catch(()=>{throw Error(`${pathname} broken link: ${m[1]}`);});
  }
}
const redirects=legacyRedirects(),from=new Set(redirects.map(r=>r.from));
assert.equal(from.size, redirects.length);
const old=await readFile(new URL('../public/sitemap.xml',import.meta.url),'utf8');
for(const match of old.matchAll(/<loc>https:\/\/doitz\.fr(\/blog[^<]*)<\/loc>/g))assert(from.has(match[1]),'Unaccounted historical URL '+match[1]);
console.log(`Checked ${pages.length} complete HTML pages, sitemap and historical URLs.`);
