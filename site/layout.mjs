export const host = 'https://doitz.fr';
export const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function wordmark(home) {
  return `<a class="wordmark" href="${home}" aria-label="Doitz"><span class="emblem" aria-hidden="true"><i></i><i></i><i></i></span><span>doitz<span class="brand-period">.</span></span></a>`;
}

export function renderPage(page) {
  const {lang, path, title, description, html, alternate, noindex} = page;
  const en = lang === 'en';
  const t = (fr,english) => en ? english : fr;
  const home = en ? '/en/' : '/';
  const project = t('/projet/','/en/project/');
  const privacy = t('/confidentialite/','/en/privacy/');
  const person = t('/matthieu/','/en/matthieu/');
  const nav = [
    [t('Méthode & tarifs','Method & fees'),t('/methode/','/en/method/')],
    [t('Dossiers','Case files'),t('/dossiers/','/en/case-files/')],
    ['Guides',t('/guides/','/en/guides/')],
    ['Matthieu',person]
  ];
  const links = items => items.map(([name,url])=>`<a href="${url}"${url===path?' aria-current="page"':''}>${esc(name)}</a>`).join('');
  const frPath = en ? alternate || '/' : path;
  const enPath = en ? path : alternate || '/en/';
  const altLinks = alternate && !noindex ? `<link rel="alternate" hreflang="fr" href="${host}${frPath}"><link rel="alternate" hreflang="en" href="${host}${enPath}"><link rel="alternate" hreflang="x-default" href="${host}${frPath}">` : '';
  const share = esc(`${title} | Doitz`);
  const schema = {'@context':'https://schema.org','@type':'ProfessionalService',name:'Doitz',url:host,description,telephone:'+33781727689',email:'matthieu+doitz-auto@zennest.io',founder:{'@type':'Person',name:'Matthieu Dalle-Berardinelli',url:host+person}};
  const isArticle = /^\/(en\/)?guides\/[^/]+\/$/.test(path);
  const articleSchema = {'@context':'https://schema.org','@type':'Article',headline:title,description,inLanguage:lang,mainEntityOfPage:host+path,author:{'@type':'Organization',name:'Doitz',url:host},publisher:{'@type':'Organization',name:'Doitz',url:host}};
  const interactive = [project,t('/comparateur/','/en/calculator/')].includes(path);
  return `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f7f5ef">
${path==='/' ? '<meta name="google-site-verification" content="Yvf1lYd0MyGxG_AUppSeYJHHLCss7HKwJuUNRkHEYZU">' : ''}
<title>${share}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="${noindex || process.env.CONTEXT && process.env.CONTEXT!=='production'?'noindex,follow':'index,follow,max-image-preview:large'}"><link rel="canonical" href="${host}${path}">${altLinks}
<meta property="og:type" content="${isArticle?'article':'website'}"><meta property="og:site_name" content="Doitz"><meta property="og:title" content="${share}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${host}${path}"><meta property="og:image" content="${host}/media/road-cover.webp"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/svg+xml" href="/icon.svg">
<link rel="preload" as="font" href="/fonts/dm-sans-latin-wght-normal.woff2" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/editorial.css"><link rel="stylesheet" href="/forms.css">
<script src="/navigation.js" defer></script>${interactive?'<script src="/interactions.js" defer></script>':''}${path===home||isArticle?`<script type="application/ld+json">${JSON.stringify(isArticle?articleSchema:schema)}</script>`:''}</head>
<body><a class="skip" href="#content">${t('Aller au contenu','Skip to content')}</a>
<header class="masthead"><div class="wrap mast-inner">${wordmark(home)}
<nav id="mast-nav" class="mast-nav" aria-label="${t('Navigation principale','Main navigation')}">${links(nav)}<a class="menu-project" href="${project}">${t('Appel gratuit · 15 min','Free 15-minute call')}</a></nav>
<div class="mast-tools"><div class="locale" aria-label="${t('Langue','Language')}"><a hreflang="fr" lang="fr" href="${frPath}"${en?'':' aria-current="true"'} aria-label="Français">FR</a><span aria-hidden="true">/</span><a hreflang="en" lang="en" href="${enPath}"${en?' aria-current="true"':''} aria-label="English">EN</a></div>
<a class="mast-cta" href="${project}">${t('Appel gratuit · 15 min','Free 15-minute call')}</a><button type="button" class="menu-toggle" aria-expanded="false" aria-controls="mast-nav" aria-label="Menu"><i></i><i></i></button></div></div></header>
<main id="content" tabindex="-1">${html}</main>
<footer class="footer"><div class="wrap footer-inner"><div class="footer-brand">${wordmark(home)}<p>${t('Recherche et accompagnement à l’achat automobile','Car sourcing and buying advice')}</p></div>
<nav class="footlinks" aria-label="${t('Explorer Doitz','Explore Doitz')}">${links([...nav,[t('Comparer deux offres','Compare two offers'),t('/comparateur/','/en/calculator/')],[t('Outils d’achat','Buying tools'),t('/outils/','/en/tools/')]])}</nav>
<div class="footlinks">${links([[t('Parler de mon projet','Discuss my project'),project],['WhatsApp','https://wa.me/33781727689'],['+33 7 81 72 76 89','tel:+33781727689'],[t('Écrire à Matthieu','Email Matthieu'),'mailto:matthieu+doitz-auto@zennest.io']])}</div></div>
<div class="wrap foot-bottom"><span>© Doitz · Matthieu Dalle-Berardinelli</span><a href="${privacy}">${t('Contact et confidentialité','Contact and privacy')}</a></div></footer></body></html>`;
}
