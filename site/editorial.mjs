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
function head(lang, label, title, lead) {
  const home = lang === 'fr' ? '/' : '/en/';
  return '<header class="ed-head wrap"><nav aria-label="'+local(lang,['Fil d’Ariane','Breadcrumb'])+'" class="ed-crumb"><a href="'+home+'">Doitz</a><span aria-hidden="true">/</span>'+escape(label)+'</nav><h1>'+title+'</h1><p>'+lead+'</p></header>';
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
  const title=t('Comment se passe votre achat avec Doitz ?','How your purchase works with Doitz');
  const lead=t('Vous savez ce que Matthieu vérifie, ce que vous payez et à quel moment vous décidez.','Know what Matthieu checks, what you pay and when the decision is yours.');
  return [title, lead, head(l,t('Méthode et tarifs','Method and fees'),title,lead)+'<div class="ed-shortcuts wrap">'+link('#tarifs',t('Voir le forfait et les frais inclus','View the fee and included costs'))+'</div>'+body(
    '<img class="ed-photo" src="/media/inspection.webp" width="1050" height="700" alt="'+t('Illustration d’un contrôle d’épaisseur de peinture sur une carrosserie','Illustration of a paint thickness check on a vehicle body panel')+'">',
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
    next(l,t('Quel véhicule avez-vous en tête ?','What car do you have in mind?'),t('Un lien suffit pour démarrer. Pour une recherche, commencez par votre budget livré et vos critères essentiels.','Start with a link, or tell Matthieu your all-in budget and essential requirements.'))
  )];
}
pair(routes.method,method);

pair(routes.founder,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title='Matthieu Dalle-Berardinelli';
  const lead=t('Votre interlocuteur chez Doitz, du premier échange à la livraison.','Your contact at Doitz, from the first conversation to delivery.');
  return [title,lead,head(l,t('Votre courtier','Your broker'),title,lead)+body(
    section(t('Mon rôle dans votre achat','My role in your purchase'),para(t('Je cherche des véhicules en Europe pour les acheteurs qui souhaitent les faire livrer en France ou au Luxembourg. Vous pouvez me confier une recherche complète ou me transmettre une annonce sur laquelle vous hésitez.','I source cars across Europe for buyers taking delivery in France or Luxembourg. You can ask me to run the search or send me a listing you are considering.'))+para(t('Mon travail consiste à poser les questions au vendeur, rapprocher ses réponses des justificatifs, puis ramener chaque offre à un coût livré. Si un point reste incertain, il figure dans les éléments à vérifier avant votre décision.','I ask the seller questions, check the answers against the available evidence and calculate a delivered cost for each offer. Unresolved points stay on the list for review before you decide.'))),
    section(t('Comment je suis rémunéré','How I get paid'),para(t('Vous convenez avec moi d’un forfait. Mon travail est ainsi rémunéré selon la mission définie. Vous gardez l’écart de prix éventuel après l’ensemble des frais.','We agree a fixed fee for the work. Any price advantage after all costs belongs to you.'))+link(local(l,routes.method),t('Voir les tarifs et les étapes de paiement','See fees and payment stages'))),
    section(t('Me joindre directement','Contact me directly'),para(t('Envoyez-moi le lien de l’annonce, ou quelques lignes sur votre projet, avec le pays de livraison et votre budget. Je peux vous répondre en français ou en anglais.','Send me the listing, or a few lines about your project, with your delivery country and budget. We can speak in English or French.'))+'<div class="ed-actions">'+link('tel:+33781727689','+33 7 81 72 76 89')+link('mailto:matthieu+doitz-auto@zennest.io',t('Écrire à Matthieu','Email Matthieu'))+'</div>')
  )];
});

pair(routes.cases,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title=t('Ce qu’un dossier d’achat doit montrer','What a purchase file should show');
  const lead=t('Une décision d’achat se joue sur une configuration, des documents et un prix livré. Voici comment les examiner ensemble.','A buying decision comes down to the specification, the evidence and the delivered price. Here is how to read them together.');
  return [title,lead,head(l,t('Dossiers','Purchase files'),title,lead)+body(
    section(t('Trois projets, trois priorités','Three briefs, three priorities'),ledger([
      ['MINI Countryman ALL4',t('Recherche d’une configuration précise en Allemagne. Pour ce type de demande, la liste des équipements fait partie du comparatif au même titre que le kilométrage.','A search for a particular specification in Germany. When the brief is this specific, the options list matters as much as mileage in a comparison.')],
      ['Volvo XC40 Recharge',t('Achat d’un véhicule de société. Un dossier professionnel doit préciser la facturation, le coût d’usage et les éléments à vérifier auprès de son comptable.','A company car purchase. A business file needs clear invoicing, running costs and a list of points to check with the company’s accountant.')],
      ['Fiat 500e',t('Recherche d’une électrique à faible kilométrage. Pour comparer deux exemplaires, demandez la capacité de batterie, la date de première immatriculation et les éléments disponibles sur l’état de la batterie.','A search for a low-mileage EV. To compare two examples, ask for battery capacity, first-registration date and available battery-health evidence.')]
    ])),
    section(t('Lire un comparatif en chiffres','Reading a comparison in numbers'),para(t('Exemple pédagogique fictif, pour deux véhicules de finition, d’âge, de kilométrage et d’état comparables. Les montants servent uniquement à illustrer le calcul.','A fictional worked example for two cars with comparable trim, age, mileage and condition. The figures illustrate the calculation.'))+ledger([
      [t('Offre locale, tous frais compris','Local offer, all costs included'),t('30 800 €','€30,800')],
      [t('Prix demandé par le vendeur européen','European seller’s asking price'),t('26 700 €','€26,700')],
      [t('Courtage et transport standard','Brokerage and standard transport'),t('2 700 €','€2,700')],
      [t('Autres frais supposés dans cet exemple','Other costs assumed in this example'),t('400 €','€400')],
      [t('Coût d’achat livré estimé','Estimated delivered cost'),t('29 800 €','€29,800')],
      [t('Écart en faveur de l’offre européenne','Estimated advantage of the European offer'),t('1 000 €','€1,000')]
    ])+para(t('Une remise en état supplémentaire de 1 200 € ferait passer le total à 31 000 €, soit 200 € de plus que l’offre locale. C’est le point à éclaircir avant de réserver.','An additional €1,200 repair would take the total to €31,000, or €200 above the local offer. That is the question to resolve before reserving.'))+link(local(l,routes.calculator),t('Comparer avec mes propres chiffres','Compare my own figures'))),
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
for(const guide of guides) {
  pair(guide.paths,l=>{
    const a=guide[l], idx=local(l,routes.guides);
    return [a.title,a.lead,head(l,local(l,['Guide d’achat','Buying guide']),a.title,a.lead)+body(
      ...a.blocks.map(([heading,p,...items])=>section(heading,para(p)+(items.length ? list(items) : ''))),
      section(local(l,['Pour votre projet','For your project']),para(a.end)+link(local(l, routes.lead)+'?intent='+guide.intent,local(l,guide.intent==='search'?['Décrire ma recherche','Describe my search']:['Faire étudier mon annonce','Discuss my listing']))),
      '<p class="ed-back">'+link(idx,local(l,['Tous les guides','All buying guides']))+'</p>'
    )];
  });
}
pair(routes.guides,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title=t('Préparer son achat en Europe','Prepare for a European car purchase');
  const lead=t('Des guides pour choisir une annonce, estimer son coût réel et poser les bonnes questions au vendeur.','Practical guides to choosing a listing, estimating the real cost and questioning a seller.');
  const entries = guides.map(g=>'<li><a href="'+local(l,g.paths)+'"><h3>'+g[l].title+'</h3><p>'+g[l].lead+'</p></a></li>').join('');
  return [title,lead,head(l,t('Guides','Guides'),title,lead)+body('<ul class="ed-guide-list">'+entries+'</ul>',section(t('Passer aux chiffres','Work with your own figures'),link(local(l,routes.calculator),t('Comparer le coût de deux offres','Compare the cost of two offers'))+' · '+link(t('/outils/','/en/tools/'),t('Outils de budget automobile','Car buying calculators'))))];
});
export function editorialPages(){return [...pages, ...toolsPages()];}
export function legacyRedirects(){return migration();}
