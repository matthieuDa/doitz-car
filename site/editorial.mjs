import { guides } from './content/buying-guides.mjs';
import { toolsPages } from './content/tools.mjs';
import { migration } from './content/migration.mjs';

const pages = [];
const pathFor = (lang, fr, en) => lang === 'fr' ? fr : en;
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const local = (lang, pair) => pair[lang === 'fr' ? 0 : 1];
const routes = {
  lead: ['/projet/', '/en/project/'], cases: ['/dossiers/', '/en/case-files/'],
  method: ['/methode/', '/en/method/'], founder: ['/matthieu/', '/en/matthieu/'],
  guides: ['/guides/', '/en/guides/'], calculator: ['/comparateur/', '/en/calculator/'],
  france: ['/france/', '/en/france/'], lux: ['/luxembourg/', '/en/luxembourg/']
};
function pair(paths, definition) {
  for (const lang of ['fr','en']) {
    const [title, description, body] = definition(lang);
    pages.push({path: local(lang, paths), lang, alternate: local(lang === 'fr' ? 'en' : 'fr', paths), title, description, html: body});
  }
}
function head(lang, label, title, lead, {aside = '', action = '', parent} = {}) {
  const home = lang === 'fr' ? '/' : '/en/';
  const crumb = parent ? '<a href="'+parent+'">'+escape(label)+'</a>' : '<span aria-current="page">'+escape(label)+'</span>';
  return `<header class="ed-head wrap${aside ? ' ed-cover' : ''}">
    <nav aria-label="${local(lang,['Fil d’Ariane','Breadcrumb'])}" class="ed-crumb"><a href="${home}">Doitz</a><span aria-hidden="true">/</span>${crumb}</nav>
    <div class="ed-intro"><h1>${title}</h1><p>${lead}</p>${action}</div>${aside}
  </header>`;
}
const section = (title, body, id='') => '<section '+(id ? 'id="'+id+'"' : '')+' class="ed-section"><h2>'+title+'</h2><div class="ed-section-body">'+body+'</div></section>';
const para = text => '<p>'+text+'</p>';
const list = items => '<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
function ledger(rows) {
  return '<dl class="ed-ledger">'+rows.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>';
}
const link = (href, label) => '<a class="ed-link" href="'+escape(href)+'">'+label+'</a>';
function next(lang, title, description, market) {
  const url = local(lang, routes.lead);
  const suffix = market ? '&amp;market='+market : '';
  return '<aside class="ed-next"><h2>'+title+'</h2>'+para(description)+'<div class="ed-actions"><a class="button primary" href="'+url+'?intent=listing'+suffix+'">'+local(lang,['J’ai trouvé une annonce','I found a listing'])+'</a><a class="ed-link" href="'+url+'?intent=search'+suffix+'">'+local(lang,['Je cherche une voiture','Find a car for me'])+'</a></div></aside>';
}
const body = (...content) => '<div class="ed-main wrap">'+content.join('')+'</div>';
function method(l) {
  const t = (fr,en) => pathFor(l,fr,en);
  const title=t('Votre achat, de l’annonce aux clés','Your purchase, from listing to handover');
  const lead=t('Que vérifie Matthieu ? Qui paie le transport ? Quand réglez-vous le courtage ? Voici les étapes et le forfait que vous convenez ensemble avant de réserver une voiture.','What does Matthieu check? Who pays for transport? When is the brokerage fee due? See what you agree with him before reserving a car.');
  const methodPhoto = '<img class="ed-cover-photo" src="/media/real-inspection.webp" width="1280" height="853" alt="'+t('Inspection à la lampe dans le compartiment moteur.','A torch inspection inside an engine bay.')+'">';
  return [t('Méthode et tarifs du courtage automobile Doitz','Doitz car brokerage process and fees'), lead, head(l,t('Méthode et tarifs','Method and fees'),title,lead,{aside: methodPhoto,action:link('#tarifs',t('Consulter les tarifs','See the fees'))})+body(
    section(t('De la première annonce aux clés','From first listing to handover'), ledger([
      [t('Votre brief','Your brief'),t('Vous envoyez une annonce ou décrivez le véhicule souhaité, votre budget livré et votre échéance. Matthieu précise le périmètre et le forfait dans une proposition écrite.','Send a listing or describe the car you want, your all-in budget and your timing. Matthieu sets out the work and fee in a written proposal.')],
      [t('La sélection','The shortlist'),t('Matthieu interroge le vendeur, recoupe les informations disponibles et relève les pièces manquantes. Vous recevez les points à éclaircir et une comparaison avec une offre locale.','Matthieu questions the seller, cross-checks the available records and flags missing evidence. You see the outstanding questions alongside a local comparison.')],
      [t('Votre décision','Your decision'),t('Avant de réserver, vous examinez le coût livré, les contrôles réalisés, les frais à confirmer et les conditions du vendeur. Vous choisissez la suite.','Before reserving, review the delivered cost, checks completed, outstanding costs and seller’s terms. You choose whether to proceed.')],
      [t('La livraison','Delivery'),t('Le devis précise le trajet, les intervenants et les démarches convenues. À la remise des clés, vous vérifiez l’état du véhicule, ses documents et les éléments convenus.','Your quote sets out the route, parties and agreed paperwork. At handover you check the vehicle’s condition, documents and agreed equipment.')]
    ])),
    section(t('Ce que couvre le forfait','What the fee covers'),ledger([
      [t('2 700 € TTC','€2,700 incl. VAT'),t('Forfait particulier de référence pour le courtage et le transport standard. Le prix écrit précise les lieux d’enlèvement et de livraison.','Reference private-buyer package for brokerage and standard transport. The written price specifies pickup and delivery locations.')],
      [t('2 400 € TTC','€2,400 incl. VAT'),t('Tarif de proximité possible lorsque le trajet le permet, confirmé sur devis avant engagement.','A shorter-route rate may apply, confirmed in your quote before you commit.')],
      [t('Autres frais','Other costs'),t('Prix du véhicule, taxes, immatriculation et éventuelles prestations hors forfait sont détaillés séparément. Tout transport exceptionnel est chiffré avant accord.','The vehicle price, taxes, registration and any extras are itemised separately. Exceptional transport is quoted before you agree.')],
      [t('Professionnels','Business buyers'),t('Le devis reprend la même base de rémunération et détaille le montant HT et la TVA applicable à votre situation.','Your quote uses the same underlying brokerage pricing and identifies the net amount and VAT treatment for your situation.')]
    ]),'tarifs'),
    section(t('Quand réglez-vous Matthieu ?','When do you pay Matthieu?'),para(t('Vous versez 50 % des honoraires avant l’achat. Si l’achat aboutit, le solde est dû à la livraison. Le mandat écrit distingue les honoraires et le coût de transport dans le forfait.','You pay 50% of the brokerage fee before purchase. On a completed purchase, the balance is due at delivery. Your written agreement identifies brokerage and transport within the package.'))+para(t('Si vous abandonnez le projet et n’achetez aucun véhicule, l’avance sur honoraires vous est remboursée. Les modalités de remboursement figurent dans votre mandat.','If you abandon the project and do not purchase any vehicle, the advance on your brokerage fee is refunded. Your agreement sets out the refund process.'))),
    section(t('Quelle part de l’économie gardez-vous ?','How much of the saving do you keep?'),para(t('Le forfait rémunère Matthieu pour la mission convenue. Une fois les honoraires et le transport déduits, tout l’écart avec l’offre locale comparable vous revient. Sur les achats qu’il a accompagnés, Matthieu a constaté entre 12 et 34 % d’économie sur cette base.','Matthieu earns the fee agreed for his work. Once fees and transport are deducted, you keep the full difference against a comparable local offer. On purchases he has handled, Matthieu has seen savings of 12% to 34% on this basis.'))+link(local(l,routes.cases),t('Voir des exemples de recherches','See examples of purchase briefs'))),
    next(l,t('Quel véhicule avez-vous en tête ?','What car do you have in mind?'),t('Un lien suffit pour démarrer. Pour une recherche, commencez par votre budget livré et vos critères essentiels.','Start with a link, or tell Matthieu your all-in budget and essential requirements.'))
  )];
}
pair(routes.method,method);

pair(routes.founder,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title='Matthieu Dalle-Berardinelli';
  const lead=t('Je suis le courtier derrière Doitz. Vous me confiez la recherche, les échanges avec le vendeur et le calcul du prix livré. Vous choisissez la voiture.','I’m the broker behind Doitz. I take care of the search, speak to the seller and work out the delivered cost. You choose the car.');
  return [title,lead,head(l,t('Votre courtier','Your broker'),title,lead,{action:link('#contact',t('Me joindre directement','Contact me directly'))})+body(
    section(t('Mon rôle dans votre achat','My role in your purchase'),para(t('Je cherche des véhicules en Europe pour les acheteurs qui souhaitent les faire livrer en France ou au Luxembourg. Vous pouvez me confier une recherche complète ou me transmettre une annonce sur laquelle vous hésitez.','I source cars across Europe for buyers taking delivery in France or Luxembourg. You can ask me to run the search or send me a listing you are considering.'))+para(t('Mon travail consiste à poser les questions au vendeur, rapprocher ses réponses des justificatifs, puis ramener chaque offre à un coût livré. Si un point reste incertain, il figure dans les éléments à vérifier avant votre décision.','I ask the seller questions, check the answers against the available evidence and calculate a delivered cost for each offer. Unresolved points stay on the list for review before you decide.'))),
    section(t('Comment je suis rémunéré','How I get paid'),para(t('Vous convenez avec moi d’un forfait. Mon travail est ainsi rémunéré selon la mission définie. Vous gardez l’écart de prix éventuel après l’ensemble des frais.','We agree a fixed fee for the work. Any price advantage after all costs belongs to you.'))+link(local(l,routes.method),t('Voir les tarifs et les étapes de paiement','See fees and payment stages'))),
    section(t('Me joindre directement','Contact me directly'),para(t('Envoyez-moi le lien de l’annonce, ou quelques lignes sur votre projet, avec le pays de livraison et votre budget. Je peux vous répondre en français ou en anglais.','Send me the listing, or a few lines about your project, with your delivery country and budget. We can speak in English or French.'))+'<div class="ed-actions">'+link('tel:+33781727689','+33 7 81 72 76 89')+link('mailto:matthieu+doitz-auto@zennest.io',t('M’écrire par e-mail','Email me'))+'</div>','contact')
  )];
});

pair(routes.cases,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title=t('Les voitures qu’on lui a demandé de trouver','The cars buyers asked Matthieu to find');
  const lead=t('Une MINI difficile à trouver, un Volvo pour l’entreprise, une petite Fiat électrique. Trois achats accompagnés par Matthieu Dalle-Berardinelli, avec des raisons bien différentes de chercher en Europe.','A hard-to-find MINI, a Volvo for a business and a compact electric Fiat. Three purchases handled by Matthieu Dalle-Berardinelli, each with a different reason to look across Europe.');
  const evidence = `<aside class="ed-savings"><strong>12 ${t('à','to')} 34<span> %</span></strong><p>${t('d’économie constatée sur les opérations réalisées, par rapport à une offre locale comparable, honoraires et transport déduits.','saved on previous purchases against a comparable local offer, after brokerage fees and transport.')}</p></aside>`;
  return [title,lead,head(l,t('Dossiers','Purchase files'),title,lead,{aside:evidence})+body(
    section(t('Trois projets, trois priorités','Three briefs, three priorities'),ledger([
      ['MINI Countryman ALL4',t('Recherche d’une configuration précise en Allemagne. Pour ce type de demande, la liste des équipements fait partie du comparatif au même titre que le kilométrage.','A search for a particular specification in Germany. When the brief is this specific, the options list matters as much as mileage in a comparison.')],
      ['Volvo XC40 Recharge',t('Achat d’un véhicule de société. Un dossier professionnel doit préciser la facturation, le coût d’usage et les éléments à vérifier auprès de son comptable.','A company car purchase. A business file needs clear invoicing, running costs and a list of points to check with the company’s accountant.')],
      ['Fiat 500e',t('Recherche d’une électrique à faible kilométrage. Pour comparer deux exemplaires, demandez la capacité de batterie, la date de première immatriculation et les éléments disponibles sur l’état de la batterie.','A search for a low-mileage EV. To compare two examples, ask for battery capacity, first-registration date and available battery-health evidence.')]
    ])),
    section(t('Quel écart pour votre voiture ?','What could you save on your car?'),
      para(t('Si vous avez repéré une annonce, envoyez son lien à Matthieu. Une offre locale que vous envisagez déjà l’aidera à comparer la finition, le kilométrage, l’état et la garantie des deux véhicules.','If you have a listing in mind, send it to Matthieu. A local offer you are already considering will help him compare the trim, mileage, condition and warranty of the two cars.'))+
      para(t('Le comparateur vous permet d’ajouter le forfait Doitz, les taxes et les autres frais au prix vendeur. Vous voyez alors l’écart en euros sur votre propre projet.','Use the calculator to add the Doitz package, taxes and other costs to the seller’s price. You will see the difference in euros for your own purchase.'))+
      link(local(l,routes.calculator),t('Comparer mes deux offres','Compare my two offers'))),
    next(l,t('Faire examiner votre prochain achat','Have your next purchase reviewed'),t('Indiquez le modèle ou le lien, votre budget et la destination.','Share the model or listing, your budget and the destination.'))
  )];
});

const officialFR='https://www.service-public.gouv.fr/particuliers/vosdroits/F1050';
const officialLU='https://guichet.public.lu/LANG/citoyens/transport/transports-individuels/vehicule-motorise/immatriculer-vehicule/acheter-vehicule-etranger.html';
for(const market of ['france','lux']) {
  pair(routes[market],l=>{
    const t=(fr,en)=>pathFor(l,fr,en),fr=market==='france';
    const name=fr?'France':'Luxembourg';
    const title=fr?t('Acheter en Europe, immatriculer en France','Buy in Europe and register in France'):t('Acheter en Europe, immatriculer au Luxembourg','Buy in Europe and register in Luxembourg');
    const lead=fr?t('Pour décider, comparez le montant livré chez vous à une voiture équivalente déjà disponible en France.','Compare the cost delivered to your door with an equivalent car already available in France.'):t('Un véhicule trouvé de l’autre côté de la frontière se compare à une offre luxembourgeoise, frais d’arrivée compris.','Compare a car found across the border with a Luxembourg offer, including the cost of bringing it home.');
    return [title,lead,head(l,name,title,lead)+body(
      section(t('Le comparatif à demander','What to compare'),para(fr?t('Demandez une offre française de même finition, année, état et kilométrage. Ajoutez au prix du véhicule étranger le forfait Doitz, les frais d’immatriculation et les taxes applicables. Le lieu de livraison et les caractéristiques exactes peuvent changer la conclusion.','Find a French offer with similar trim, age, condition and mileage. Add the Doitz package, registration costs and applicable taxes to the overseas price. The delivery address and vehicle details can change the outcome.'):t('Choisissez une offre comparable au Luxembourg. Sur l’offre européenne, distinguez le prix vendeur, les conditions de facturation, le convoyage inclus et les frais nécessaires pour rouler au Luxembourg.','Select a comparable Luxembourg offer. For the European listing identify the seller’s price, invoicing terms, included transport and the costs of getting the car on the road in Luxembourg.'))+link(local(l,routes.calculator),t('Estimer le coût livré','Estimate the delivered cost'))),
      section(t('Les pièces à réunir','Documents to prepare'),list(fr?[
        t('Facture ou contrat de vente et certificat d’immatriculation étranger.','Invoice or sales agreement and the foreign registration documents.'),
        t('Justificatifs de conformité et de contrôle technique lorsque le dossier les requiert.','Conformity and roadworthiness evidence where required for your vehicle.'),
        t('Situation fiscale du véhicule et justificatifs demandés pour son immatriculation en France.','The vehicle’s tax position and supporting documents required for French registration.')
      ]:[
        t('Facture ou contrat de vente avec identité du vendeur, référence du véhicule et prix.','Invoice or sales agreement identifying the seller, vehicle and price.'),
        t('Document d’immatriculation étranger complet, y compris toutes ses parties.','The complete foreign registration certificate, including every part.'),
        t('Formalités douanières, assurance et dossier de demande auprès de la SNCA selon votre situation.','Customs formalities, insurance and the SNCA registration application for your situation.')
      ])+link(fr?officialFR:officialLU.replace('LANG',l),fr?t('Démarche officielle sur Service Public','French registration procedure on Service Public (French)'):t('Démarche officielle sur Guichet.lu','Official registration procedure on Guichet.lu'))),
      next(l,t('Votre projet de livraison','Your delivery project'),t('Une ville de destination et un lien ou des critères suffisent pour cadrer le premier échange.','A delivery town and a listing or shortlist of requirements will help us start.'),fr?'FR':'LU')
    )];
  });
}
const topics = [
  {id:'recherche', title:['Choisir sa voiture','Choose a car'], slugs:['cahier-des-charges','choisir-une-motorisation','voiture-de-societe','courtier-mandataire-concessionnaire']},
  {id:'annonce', title:['Examiner une annonce','Check a listing'], slugs:['verifier-une-annonce','kilometrage-occasion','choisir-plateforme-annonces','acheter-chez-un-vendeur-europeen']},
  {id:'achat', title:['Préparer l’achat','Prepare the purchase'], slugs:['cout-livre','negocier-une-voiture','financement-achat-location','documents-import-ue']}
];
const guideBySlug = new Map(guides.map(guide=>[guide.paths[0].split('/')[2],guide]));

for(const guide of guides) {
  pair(guide.paths,l=>{
    const a=guide[l], index=local(l,routes.guides), t=(fr,en)=>pathFor(l,fr,en);
    const toc=a.blocks.map(([heading],i)=>`<li><a href="#section-${i+1}">${heading}</a></li>`).join('');
    const content=a.blocks.map(([heading,p,...items],i)=>section(heading,para(p)+(items.length ? list(items) : ''),'section-'+(i+1))).join('');
    const projectUrl=local(l,routes.lead)+'?intent='+guide.intent;
    const projectLabel=guide.intent==='search'?t('Décrire ma recherche','Describe my search'):t('Envoyer mon annonce à Matthieu','Send my listing to Matthieu');
    return [a.title,a.lead,head(l,t('Guides d’achat','Buying guides'),a.title,a.lead,{parent:index})+`
      <div class="ed-main wrap ed-reading">
        <nav class="ed-toc" aria-labelledby="sommaire"><h2 id="sommaire">${t('Dans ce guide','In this guide')}</h2><ul>${toc}</ul><a class="ed-link" href="${index}">${t('Tous les guides','All buying guides')}</a></nav>
        <article class="ed-article">${content}<aside class="ed-next"><h2>${t('Votre projet avec Matthieu','Your purchase with Matthieu')}</h2><p>${a.end}</p><a class="button primary" href="${projectUrl}">${projectLabel}</a></aside></article>
      </div>`];
  });
}
pair(routes.guides,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title=t('Les guides de l’acheteur automobile','The car buyer’s handbook');
  const lead=t('Une voiture repérée en Europe ? Retrouvez les questions à poser au vendeur, les documents à demander et les frais à compter avant de vous déplacer.','Found a car in Europe? Work out what to ask the seller, which documents to request and what to budget before you travel.');
  const feature=guideBySlug.get('verifier-une-annonce');
  const cover=`<a class="ed-feature" href="${local(l,feature.paths)}">
      <img src="/media/real-inspection.webp" alt="" width="1280" height="853">
      <span class="ed-feature-text"><span>${t('Avant la visite','Before the viewing')}</span><strong>${feature[l].title}</strong></span>
    </a>`;
  const menu=`<nav class="ed-topic-nav" aria-label="${t('Thèmes des guides','Guide topics')}">${topics.map(topic=>`<a href="#${topic.id}">${local(l,topic.title)}</a>`).join('')}</nav>`;
  const sections=topics.map(topic=>{
    const entries=topic.slugs.map(slug=>{
      const guide=guideBySlug.get(slug);
      return `<li><a href="${local(l,guide.paths)}"><h3>${guide[l].title}</h3><p>${guide[l].lead}</p></a></li>`;
    }).join('');
    return `<section class="ed-shelf" id="${topic.id}"><h2>${local(l,topic.title)}</h2><ul class="ed-guide-list">${entries}</ul></section>`;
  }).join('');
  const calculator=`<aside class="ed-next"><h2>${t('Deux offres sous les yeux ?','Have two offers in front of you?')}</h2><p>${t('Saisissez le prix du vendeur et les frais de livraison pour comparer une voiture européenne à celle que vous pourriez acheter près de chez vous.','Enter the seller’s price and delivery costs to compare a European car with one available closer to home.')}</p><div class="ed-actions"><a class="button primary" href="${local(l,routes.calculator)}">${t('Comparer mes deux offres','Compare my two offers')}</a>${link(t('/outils/','/en/tools/'),t('Tous les outils de calcul','All car buying calculators'))}</div></aside>`;
  return [title,lead,head(l,t('Guides','Guides'),title,lead,{aside:cover,action:menu})+body(sections, calculator)];
});
export function editorialPages(){return [...pages, ...toolsPages()];}
export function legacyRedirects(){return migration();}
