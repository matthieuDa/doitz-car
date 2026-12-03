import {writeFile, mkdir, cp, rm} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {home} from './home.mjs';
import {renderPage, host, esc} from './layout.mjs';
import {leadPage, calculatorPage} from './lead.mjs';
import {editorialPages, legacyRedirects} from './editorial.mjs';
const root = fileURLToPath(new URL('../',import.meta.url));
const dest = path.join(root,'dist');
const pages = editorialPages();
function pair(fr,en,paths,body) {
  [fr,en].forEach(([title,description],i) => {const lang=i?'en':'fr';pages.push({lang,path:paths[i],alternate:paths[1-i],title,description,html:body(lang)});});
}
pair(['Courtier automobile en Europe pour la France et le Luxembourg','12 à 34 % d’économie constatés par Matthieu sur ses opérations passées face à une offre locale comparable, honoraires et transport déduits. France et Luxembourg.'],['European car broker for France and Luxembourg','Matthieu’s past buyers saved 12 to 34% against comparable local offers, after fees and transport. European car sourcing for France and Luxembourg.'],['/','/en/'],home);
pair(['Parler de mon projet auto à Matthieu','Envoyez une annonce ou les critères de votre prochaine voiture. Matthieu étudie votre budget livré, votre marché et votre échéance.'],['Discuss your car project with Matthieu','Share a listing or your ideal car, delivered budget, registration market and purchase timeline.'],['/projet/','/en/project/'],leadPage);
pair(['Comparer le coût livré de deux voitures','Estimez le coût d’un véhicule européen, avec forfait, transport et frais, puis comparez-le à une offre locale.'],['Compare delivered car prices','Estimate and compare the delivered cost of a European car against a local offer, including fees and import costs.'],['/comparateur/','/en/calculator/'],calculatorPage);
pair(['Contact et confidentialité','Coordonnées de Matthieu, informations utilisées pour votre projet automobile et contact pour vos données.'],['Contact and privacy','Contact Matthieu and find out how your enquiry is handled.'],['/confidentialite/','/en/privacy/'],lang=>{const en=lang==='en';return `<article class="wrap simple"><h1>${en?'Contact and privacy':'Contact et confidentialité'}</h1><h2>Matthieu Dalle-Berardinelli</h2><p>Doitz · <a href="tel:+33781727689">+33 7 81 72 76 89</a> · <a href="mailto:matthieu+doitz-auto@zennest.io">matthieu+doitz-auto@zennest.io</a></p><h2>${en?'Your enquiry':'Votre demande'}</h2><p>${en?'Your listing, vehicle criteria, budget, destination, timeline and contact details help Matthieu assess your project and respond in your chosen language. If you send your enquiry by email or WhatsApp, it goes through the messaging service you choose. Where direct form submission is available, Netlify processes the enquiry.':'Le lien d’annonce, les critères du véhicule, le budget, la destination, votre échéance et vos coordonnées permettent à Matthieu d’étudier votre projet et de vous répondre. Si vous choisissez l’e-mail ou WhatsApp, votre demande transite par votre messagerie. Lorsque l’envoi direct du formulaire est proposé, Netlify reçoit la demande.'}</p><p>${en?'To request access, a correction or deletion, email Matthieu at the address above.':'Pour demander l’accès à vos données, leur rectification ou leur suppression, écrivez à Matthieu à l’adresse ci-dessus.'}</p></article>`;});
await rm(dest,{recursive:true,force:true});
await mkdir(dest,{recursive:true});
await cp(path.join(root,'site/public'),dest,{recursive:true});
const seen = new Set();
for (const page of pages) {
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(page.path) || seen.has(page.path)) throw Error('Invalid or duplicate URL '+page.path);
  seen.add(page.path);
  const folder=path.join(dest,page.path);
  await mkdir(folder,{recursive:true});
  await writeFile(path.join(folder,'index.html'),renderPage(page));
}
const routes = legacyRedirects();
for (const route of routes) if (route.status===301 && !seen.has(route.to.split(/[?#]/)[0])) throw Error('Missing redirect target '+route.to);
await writeFile(path.join(dest,'_redirects'),routes.map(r=>`${r.from} ${r.to} ${r.status}`).join('\n')+'\n');
for (const code of [404,410]) {
  const page={path:`/${code}.html`,lang:'fr',title:code===410?'Page retirée':'Page introuvable',description:'Retrouvez les guides et la méthode Doitz.',noindex:true,html:`<section class="wrap simple"><div class="kicker">${code}</div><h1>${code===410?'Cette page a été retirée.':'Cette page est introuvable.'}</h1><p><a href="/guides/">Consulter les guides d’achat</a> · <a href="/">Accueil Doitz</a> · <a href="/en/">Doitz in English</a></p></section>`};
  await writeFile(path.join(dest,`${code}.html`),renderPage(page));
}
await writeFile(path.join(dest,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pages.filter(p=>!p.noindex).map(p=>`<url><loc>${esc(host+p.path)}</loc></url>`).join('\n')+'</urlset>\n');
await writeFile(path.join(dest,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${host}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages, ${routes.length} legacy URL rules.`);
