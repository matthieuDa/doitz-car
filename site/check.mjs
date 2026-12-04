import { strict as assert } from 'node:assert';
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { guides } from './content/buying-guides.mjs';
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
const articleTitles = new Set();
const articleDescriptions = new Set();
for (const prefix of ['', '/en']) {
  const hubPath = prefix+'/guides/';
  const hub = await readFile(path.join(root,hubPath,'index.html'),'utf8');
  const articles = pages.filter(file=>path.dirname(path.dirname(file))===path.join(root,hubPath).replace(/\/$/,''));
  assert.equal(articles.length, guides.length, hubPath+' catalogue size');
  assert.equal((hub.match(/<h3>/g)||[]).length, guides.length, hubPath+' cards for search');
  for (const guide of guides) {
    const content = guide[prefix ? 'en' : 'fr'];
    if (content.table) {
      assert(content.table.rows.every(row => row.length === content.table.headers.length), guide.paths[0]+' table columns');
    }
  }
  for (const file of articles) {
    const html = await readFile(file,'utf8');
    const url = '/'+path.relative(root,path.dirname(file))+'/';
    const match = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    assert(match,url+' structured data missing');
    const article = JSON.parse(match[1]);
    assert.equal(article['@type'],'Article');
    assert.equal(article.mainEntityOfPage,'https://doitz.fr'+url);
    assert.equal(article.inLanguage,prefix?'en':'fr');
    assert(!articleTitles.has(article.headline),url+' duplicate headline');
    assert(!articleDescriptions.has(article.description),url+' duplicate description');
    articleTitles.add(article.headline);
    articleDescriptions.add(article.description);
    assert(hub.includes('href="'+url+'"'),url+' missing from hub');
    assert(html.includes('class="guide-call"') && html.includes('href="tel:+33781727689"'),url+' call');
    for (const anchor of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes('id="'+anchor[1]+'"'),url+' fragment '+anchor[1]);
    const alternateLang = prefix?'fr':'en';
    const alternate = html.match(new RegExp('<link rel="alternate" hreflang="'+alternateLang+'" href="https://doitz\\.fr([^"]+)"'));
    assert(alternate,url+' translation');
    const translated = await readFile(path.join(root,alternate[1],'index.html'),'utf8');
    assert(translated.includes('hreflang="'+article.inLanguage+'" href="https://doitz.fr'+url+'"'),url+' return translation');
  }
}
const redirects=legacyRedirects(),from=new Set(redirects.map(r=>r.from));
assert.equal(from.size, redirects.length);
const old=await readFile(new URL('../public/sitemap.xml',import.meta.url),'utf8');
for(const match of old.matchAll(/<loc>https:\/\/doitz\.fr(\/blog[^<]*)<\/loc>/g))assert(from.has(match[1]),'Unaccounted historical URL '+match[1]);
console.log(`Checked ${pages.length} complete HTML pages, sitemap and historical URLs.`);
