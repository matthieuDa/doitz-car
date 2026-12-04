import { renderCityCosts } from './content/city-costs.mjs';
import { compareAssistance } from './content/driver-assistance.mjs';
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
function articleTable({caption, headers, rows}) {
  const header = headers.map(label => '<th scope="col">'+escape(label)+'</th>').join('');
  const body = rows.map(([label, ...cells]) => '<tr><th scope="row">'+escape(label)+'</th>'+cells.map(value => '<td>'+escape(value)+'</td>').join('')+'</tr>').join('');
  return '<div class="guide-table adas-scroll" tabindex="0" role="region" aria-label="'+escape(caption)+'"><table><caption>'+escape(caption)+'</caption><thead><tr>'+header+'</tr></thead><tbody>'+body+'</tbody></table></div>';
}
function ledger(rows) {
  return '<dl class="ed-ledger">'+rows.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>';
}
const link = (href, label) => '<a class="ed-link" href="'+escape(href)+'">'+label+'</a>';
function next(lang, title, description) {
  const url = local(lang, routes.lead);
  return `<aside class="ed-next"><h2>${title}</h2>${para(description)}<div class="ed-actions">
    <a class="button primary" href="${url}?intent=search">${local(lang,['Décrire ma recherche','Describe my search'])}</a>
    <a class="ed-link" href="${url}?intent=listing">${local(lang,['Faire examiner une annonce','Have a listing checked'])}</a>
  </div></aside>`;
}
const body = (...content) => '<div class="ed-main wrap">'+content.join('')+'</div>';
function method(l) {
  const t = (fr,en) => pathFor(l,fr,en);
  const title=t('Comment je déniche votre voiture','How I find the right car for you');
  const lead=t('Qu’allez-vous faire de cette voiture ? Combien vous coûtera-t-elle chaque année ? Vos réponses me servent à rédiger le cahier des charges, puis à reconnaître la bonne affaire parmi des véhicules qui se ressemblent sur le papier.','How will you use the car, and what will it cost you each year? Your answers shape the brief I use to pick out a good buy among cars that look much the same on paper.');
  const methodPhoto = '<img class="ed-cover-photo" src="/media/real-inspection.webp" width="1280" height="853" alt="'+t('Inspection à la lampe dans le compartiment moteur.','A torch inspection inside an engine bay.')+'">';
  return [t('Méthode et tarifs du courtage automobile Doitz','Doitz car brokerage process and fees'), lead, head(l,t('Méthode et tarifs','Method and fees'),title,lead,{aside: methodPhoto,action:link('#tarifs',t('Consulter les tarifs','See the fees'))})+body(
    section(t('Du cahier des charges à l’immatriculation','From your brief to registration'), ledger([
      [t('Définir le bon véhicule','Set the brief'),t('Nous partons de vos trajets, de votre kilométrage annuel, de ce que vous transportez et de votre budget. Je mets en regard prix d’achat, énergie, entretien et fiscalité selon votre situation. Nous retenons les modèles et les équipements qui méritent une recherche.','We start with your journeys, annual mileage, what you carry and your budget. I look at purchase price, energy, maintenance and the tax implications for you. Together we decide which models and features are worth looking for.')],
      [t('Comparer les façons d’acheter','Compare ways to buy'),t('Je passe en revue les annonces de plusieurs pays européens, les véhicules proposés directement par mon réseau avant publication et les ventes aux enchères. Pour une enchère, je calcule le prix maximal à offrir en tenant compte des frais de vente, du transport et des travaux à prévoir.','I compare public listings across European markets, cars offered privately through my contacts before they are advertised, and auctions. At auction, I work out a bidding limit that leaves room for buyer’s fees, transport and any work the car needs.')],
      [t('Vérifier avant de s’engager','Check the car before committing'),t('Je demande l’historique, les justificatifs d’entretien et le détail des équipements. Je rapproche le prix de celui d’un exemplaire comparable, puis je vous indique ce qui est vérifié, ce qui reste à confirmer et le montant à engager. Vous décidez si nous achetons.','I request the car’s history, service records and equipment list, then compare the price with a similar car. You see what checks out, what still needs an answer and the amount you would be committing. The decision to buy is yours.')],
      [t('Prendre en main l’achat et les démarches','Handle the purchase and paperwork'),t('Une fois votre accord donné, je m’occupe de l’achat, des échanges avec le vendeur, de l’importation, de la livraison et de l’immatriculation. Vous avez un seul interlocuteur pour suivre le dossier jusqu’à son terme.','Once you give the go-ahead, I handle the purchase, deal with the seller and arrange import, delivery and registration. You have one person to call throughout.')]
    ])),
    section(t('Ce que couvre le forfait','What the fee covers'),ledger([
      [t('2 700 € TTC','€2,700 incl. VAT'),t('Forfait particulier de référence pour le courtage et le transport standard. Le devis indique les prestations incluses dans votre projet.','Reference private-buyer package for brokerage and standard transport. Your written quote sets out the work included in your project.')],
      [t('2 400 € TTC','€2,400 incl. VAT'),t('Tarif de proximité possible lorsque le trajet le permet, confirmé sur devis avant engagement.','A shorter-route rate may apply, confirmed in your quote before you commit.')],
      [t('Autres frais','Other costs'),t('Prix du véhicule, taxes, immatriculation et éventuelles prestations hors forfait sont détaillés séparément. Tout transport exceptionnel est chiffré avant accord.','The vehicle price, taxes, registration and any extras are itemised separately. Exceptional transport is quoted before you agree.')],
      [t('Professionnels','Business buyers'),t('Le devis reprend la même base de rémunération et détaille le montant HT et la TVA applicable à votre situation.','Your quote uses the same underlying brokerage pricing and identifies the net amount and VAT treatment for your situation.')]
    ]),'tarifs'),
    section(t('Quand réglez-vous mes honoraires ?','When is my fee due?'),para(t('Vous versez 50 % des honoraires avant l’achat. Si l’achat aboutit, le solde est dû à la livraison. Le mandat écrit distingue les honoraires et le coût de transport dans le forfait.','You pay 50% of the brokerage fee before purchase. On a completed purchase, the balance is due at delivery. Your written agreement identifies brokerage and transport within the package.'))+para(t('Si vous abandonnez le projet et n’achetez aucun véhicule, l’avance sur honoraires vous est remboursée. Les modalités de remboursement figurent dans votre mandat.','If you abandon the project and do not purchase any vehicle, the advance on your brokerage fee is refunded. Your agreement sets out the refund process.'))),
    section(t('Quelle part de l’économie gardez-vous ?','How much of the saving do you keep?'),para(t('Nous fixons mes honoraires au départ. Si je trouve une meilleure offre, vous gardez la différence. Sur les achats que j’ai accompagnés, mes clients ont économisé de 12 à 34 % par rapport à une offre locale comparable, honoraires et transport déduits.','We agree my fee at the outset. If I find a better offer, you keep the difference. On the purchases I’ve handled, my clients have saved 12% to 34% against a similar local offer, after my fee and transport.'))+link(local(l,routes.cases),t('Voir des exemples de recherches','See examples of purchase briefs'))),
    next(l,t('Qu’attendez-vous de votre prochaine voiture ?','What do you need from your next car?'),t('Dites-moi ce que vous aimeriez changer par rapport à votre voiture actuelle et quel budget vous avez en tête. Si une annonce vous tente déjà, joignez-la.','Tell me what you would change about your current car and the budget you have in mind. If a listing has already caught your eye, send it along.'))
  )];
}
pair(routes.method,method);

pair(routes.founder,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title='Matthieu Dalle-Berardinelli';
  const lead=t('Je suis le courtier derrière Doitz. Quand vous me confiez un achat, j’aime savoir à quoi ressemble une semaine au volant pour vous. C’est souvent là qu’apparaît le détail qui change le choix de voiture.','I’m the broker behind Doitz. When a buyer calls, I like to hear what a typical week behind the wheel looks like for them. That is often where the detail that changes the choice of car comes up.');
  return [title,lead,head(l,t('Votre courtier','Your broker'),title,lead,{action:link('#contact',t('Me joindre directement','Contact me directly'))})+body(
    section(t('Ce que j’écoute au premier échange','What I listen for'),para(t('Vous faites surtout de l’autoroute, vous devez loger trois sièges enfants ou vous envisagez une électrique sans prise à domicile ? Chacun de ces détails change les offres que je vais retenir. Je vous aide à choisir là où dépenser votre budget en vaut vraiment la peine.','Long motorway runs, three child seats or an electric car with nowhere to charge at home all change the shortlist. I help you decide which features are worth spending your budget on.'))),
    section(t('Ce que vous pouvez me déléguer','What you can hand over to me'),para(t('C’est moi qui épluche les offres, rappelle les vendeurs, réclame une facture d’entretien manquante et chiffre les frais. Quand je vous propose une voiture, je vous explique pourquoi je l’ai retenue et ce qui pourrait encore faire hésiter. Après votre accord, je prends en charge l’achat et les formalités jusqu’à l’immatriculation.','I go through the offers, chase sellers, track down missing service invoices and add up the costs. When I bring you a car, I explain why I picked it and anything that might give you pause. Once you approve it, I handle the purchase and the paperwork through to registration.'))+link(local(l,routes.method),t('Voir ma méthode et mes honoraires','See how I work and what I charge'))),
    section(t('Parlons de votre recherche','Tell me what you’re looking for'),para(t('Vous pouvez m’appeler ou m’écrire en français ou en anglais. Quelques mots sur vos habitudes et votre budget suffisent pour commencer, même si vous hésitez encore entre plusieurs modèles.','You can call or email me in English or French. A few words about your driving and your budget are enough to get started, even if you are still weighing up several models.'))+'<div class="ed-actions">'+link('tel:+33781727689','+33 7 81 72 76 89')+link('mailto:matthieu+doitz-auto@zennest.io',t('M’écrire par e-mail','Email me'))+'</div>','contact')
  )];
});

pair(routes.cases,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title=t('Trois voitures, trois cahiers des charges','Three cars, three different briefs');
  const lead=t('Une finition précise pour la MINI, un usage professionnel pour le Volvo, un faible kilométrage pour la Fiat. Voici ce qui a guidé trois recherches que j’ai accompagnées.','A precise specification for the MINI, business use for the Volvo and low mileage for the Fiat. Here is what mattered most to the buyers on three searches I handled.');
  const evidence = `<aside class="ed-savings"><strong>12 ${t('à','to')} 34<span> %</span></strong><p>${t('d’économie constatée sur les opérations réalisées, par rapport à une offre locale comparable, honoraires et transport déduits.','saved on previous purchases against a comparable local offer, after brokerage fees and transport.')}</p></aside>`;
  return [title,lead,head(l,t('Dossiers','Purchase files'),title,lead,{aside:evidence})+body(
    section(t('Ce qui comptait pour chaque acheteur','What mattered to each buyer'),ledger([
      ['MINI Countryman ALL4',t('L’acheteuse cherchait la configuration Hot Chili. J’ai trouvé cet exemplaire en Allemagne. Pour comparer deux Countryman, je reprends les options une par une. Deux annonces « toutes options » peuvent décrire des voitures très différentes.','The buyer wanted the Hot Chili specification. I found the car in Germany. When I compare two Countrymans, I go through the options individually. Two cars advertised as fully loaded can have quite different equipment.')],
      ['Volvo XC40 Recharge',t('L’acheteur cherchait une voiture de société. Dans une recherche professionnelle, je mets le prix d’achat en regard du coût des déplacements et j’isole les questions de fiscalité à valider avec le comptable de l’entreprise.','This buyer needed a company car. For a business purchase, I weigh the asking price against the cost of the journeys the car will make and flag the tax questions for the company’s accountant.')],
      ['Fiat 500e',t('Le point de départ était une 500e peu kilométrée. Pour départager deux électriques, je regarde aussi la capacité de la batterie, les informations disponibles sur son état et l’autonomie dont vous avez besoin au quotidien.','The brief was for a low-mileage 500e. When comparing two electric cars, I also look at battery capacity, the available information on battery health and the range you need day to day.')]
    ])),
    section(t('Quel écart pour votre voiture ?','What could you save on your car?'),
      para(t('Pour mesurer l’économie à l’achat, je prends une offre locale comparable en finition, kilométrage, état et garantie. J’ajoute mes honoraires et le transport au prix obtenu. Vous pouvez mesurer l’écart dès l’achat, sans faire d’hypothèse sur le prix de revente.','I measure savings at the time of purchase. I find a local offer that matches the car’s trim, mileage, condition and warranty and compare it with the offer I sourced, including my fee and transport. You can measure the difference on the day you buy, without estimating a future resale price.'))+
      para(t('Le comparateur vous permet d’ajouter le forfait Doitz, les taxes et les autres frais au prix vendeur. Vous voyez alors l’écart en euros sur votre propre projet.','Use the calculator to add the Doitz package, taxes and other costs to the seller’s price. You will see the difference in euros for your own purchase.'))+
      link(local(l,routes.calculator),t('Comparer mes deux offres','Compare my two offers'))),
    next(l,t('Quel serait votre cahier des charges ?','What would go in your brief?'),t('Indiquez votre usage, le critère auquel vous tenez le plus et votre budget.','Tell me how you will use the car, the feature that matters most and your budget.'))
  )];
});

const officialFR='https://www.service-public.gouv.fr/particuliers/vosdroits/F1050';
const officialLU='https://guichet.public.lu/LANG/citoyens/transport/transports-individuels/vehicule-motorise/immatriculer-vehicule/acheter-vehicule-etranger.html';
for(const market of ['france','lux']) {
  pair(routes[market],l=>{
    const t=(fr,en)=>pathFor(l,fr,en),fr=market==='france';
    const name=fr?'France':'Luxembourg';
    const title=fr?t('Immatriculer en France une voiture d’occasion achetée à l’étranger','Registering an imported used car in France'):t('Immatriculer au Luxembourg une voiture d’occasion achetée à l’étranger','Registering an imported used car in Luxembourg');
    const lead=fr?t('Avant de réserver une voiture à l’étranger, vérifiez que le vendeur pourra vous remettre les documents nécessaires pour demander la carte grise française.','Before reserving a car abroad, check that the seller can give you the documents you will need for French registration.'):t('Vous achetez un véhicule d’occasion immatriculé à l’étranger ? Voici les pièces à demander au vendeur pour préparer votre dossier auprès de la SNCA.','Buying a used car last registered abroad? These are the documents to discuss with the seller when preparing your Luxembourg registration application with the SNCA.');
    return [title,lead,head(l,name,title,lead)+body(
      section(t('Les pièces à réunir','Documents to prepare'),list(fr?[
        t('Facture ou contrat de vente et certificat d’immatriculation étranger.','Invoice or sales agreement and the foreign registration documents.'),
        t('Justificatifs de conformité et de contrôle technique lorsque le dossier les requiert.','Conformity and roadworthiness evidence where required for your vehicle.'),
        t('Situation fiscale du véhicule et justificatifs demandés pour son immatriculation en France.','The vehicle’s tax position and supporting documents required for French registration.')
      ]:[
        t('Facture ou contrat de vente avec identité du vendeur, référence du véhicule et prix.','Invoice or sales agreement identifying the seller, vehicle and price.'),
        t('Document d’immatriculation étranger complet, y compris toutes ses parties.','The complete foreign registration certificate, including every part.'),
        t('Formalités douanières, assurance et dossier de demande auprès de la SNCA selon votre situation.','Customs formalities, insurance and the SNCA registration application for your situation.')
      ])+link(fr?officialFR:officialLU.replace('LANG',l),fr?t('Démarche officielle sur Service Public','French registration procedure on Service Public (French)'):t('Démarche officielle sur Guichet.lu','Official registration procedure on Guichet.lu'))),
      section(t('Le budget avant de réserver','What to budget before reserving'),para(t('Demandez le montant facturé et chiffrez le transport, les taxes et les frais d’immatriculation adaptés à votre situation. Comparez ce total à une voiture équivalente déjà immatriculée localement.','Ask for the invoiced price, then work out transport, taxes and registration costs for your situation. Compare the total with an equivalent car already registered locally.'))+link(local(l,routes.calculator),t('Comparer deux offres','Compare two offers'))),
      next(l,t('Besoin d’un avis avant de réserver ?','Want a second opinion before you reserve?'),t('Envoyez-moi l’annonce et dites-moi comment vous comptez utiliser la voiture. Je pourrai regarder avec vous si l’offre mérite d’être étudiée.','Send me the listing and tell me how you intend to use the car. We can work out whether the offer is worth pursuing.'))
    )];
  });
}
const topics = [
  {id:'occasion', title:['Les modèles d’occasion à comparer','Used models compared'], slugs:[]},
  {id:'pros', title:['Voitures de société, taxis et TVA','Company cars, taxis and VAT'], slugs:[]},
  {id:'pays', title:['Acheter en France, à Monaco, en Belgique ou au Luxembourg','Buying in France, Monaco, Belgium or Luxembourg'], slugs:[]},
  {id:'electrique', title:['Électriques et aides à la conduite','EVs and driver assistance'], slugs:[]},
  {id:'budget', title:['Faire des économies','Save on a purchase'], slugs:['cout-livre','financement-achat-location','negocier-une-voiture']},
  {id:'modeles', title:['Choisir le bon modèle','Choose the right car'], slugs:['cahier-des-charges','choisir-une-motorisation','voiture-de-societe']},
  {id:'rare', title:['Trouver une configuration précise','Find a specific configuration'], slugs:['choisir-plateforme-annonces','acheter-chez-un-vendeur-europeen','courtier-mandataire-concessionnaire']},
  {id:'securite', title:['Vérifier avant de payer','Check before you pay'], slugs:['verifier-une-annonce','kilometrage-occasion','documents-import-ue']},
  {id:'transition', title:['Vendre et préparer la suite','Sell and prepare for the next car'], slugs:[]}
];
const slugOf = guide => guide.paths[0].split('/')[2];
const guideBySlug = new Map(guides.map(guide=>[slugOf(guide),guide]));
for (const topic of topics) {
  topic.slugs.unshift(...guides.filter(guide=>guide.group===topic.id).map(slugOf));
}
const official = 'https://www.service-public.gouv.fr/particuliers/vosdroits/';
const usedCarSource = ['DGCCRF · Achat d’un véhicule d’occasion','https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/achat-dun-vehicule-doccasion-quelles-sont-les-obligations-du-vendeur'];
const sources = {
  'routieres-moins-de-15000-euros': [['La Centrale · Peugeot 508 Féline 2018','https://www.lacentrale.fr/auto-occasion-annonce-69119875900.html'],['La Centrale · Škoda Octavia Combi 2019','https://www.lacentrale.fr/auto-occasion-annonce-69119787224.html']],
  'voiture-la-plus-economique': [['Toyota · Yaris hybride','https://www.toyota.fr/vehicules-neufs/yaris'],['ADEME · Car Labelling','https://carlabelling.ademe.fr/']],
  'bien-vendre-sa-voiture': [['Service Public · Vendre son véhicule',official+'F1707'],['HistoVec','https://histovec.interieur.gouv.fr/histovec/accueil']],
  'preparer-controle-technique': [['Service Public · Contrôle technique',official+'F2878']],
  'financement-achat-location': [['Service Public · LOA et LLD',official+'F2437']],
  'securiser-paiement-voiture': [usedCarSource,['Service Public · Arrhes et acompte',official+'F31187']],
  'verifier-une-annonce': [usedCarSource],
  'kilometrage-occasion': [['HistoVec','https://histovec.interieur.gouv.fr/histovec/accueil']],
  'trois-sieges-enfants': [['Sécurité routière · Sièges enfants','https://modules.securite-routiere.gouv.fr/module_siege_auto.html']],
  'neuf-demonstration-occasion': [['Service Public · Achat neuf ou d’occasion',official+'F24254']]
};
const toolFor = {
  occasion:['/outils/simulateur-cout-utilisation/','/en/tools/running-cost/'],
  pros:routes.calculator, pays:routes.calculator,
  electrique:['/outils/simulateur-cout-utilisation/','/en/tools/running-cost/'],
  budget:['/comparateur/','/en/calculator/'],
  modeles:['/outils/simulateur-cout-utilisation/','/en/tools/running-cost/'],
  rare:routes.cases, securite:routes.method, transition:routes.calculator
};
for(const guide of guides) {
  pair(guide.paths,l=>{
    const a=guide[l], index=local(l,routes.guides), t=(fr,en)=>pathFor(l,fr,en);
    const slug=slugOf(guide), topic=topics.find(group=>group.slugs.includes(slug));
    const isSavings=slug==='economiser-prochaine-voiture';
    const projectUrl=local(l,routes.lead)+'?intent='+guide.intent+(topic.id==='pros'?'&amp;use=business':'');
    const call='tel:+33781727689';
    const compareAnchor=slug==='comparateur-aides-conduite'?'<li><a href="#comparaison">'+t('Comparer deux voitures','Compare two cars')+'</a></li>':'';
    const isCityDuel=slug==='voiture-la-plus-economique';
    const toc=compareAnchor+a.blocks.map(([heading],i)=>{
      const calculatorLink=isCityDuel && i===0 ? '<li><a href="#budget-energie">'+t('Calculer avec mes tarifs','Calculate with my prices')+'</a></li>' : '';
      return `<li><a href="#section-${i+1}">${heading}</a></li>`+calculatorLink;
    }).join('');
    const callContext = {
      occasion:t('Envoyez l’annonce du modèle que vous visez. Matthieu vous aidera à vérifier la version et à fixer le prix à battre pour cette configuration.','Send the listing you are considering. Matthieu can help verify the version and set a price to beat for that specification.'),
      pros:t('Transmettez l’annonce, le type d’activité et le régime de TVA indiqué par le vendeur. Matthieu peut préparer les offres à comparer et les éléments à transmettre à votre comptable.','Send the listing, your business activity and the seller’s VAT terms. Matthieu can prepare comparable offers and the figures your accountant needs.'),
      pays:t('Vous avez deux offres pour la même voiture ? Indiquez où vous l’immatriculerez. Matthieu vous aidera à comparer ce que vous devrez réellement payer.','Two offers for the same car? Say where you will register it. Matthieu can help compare what each purchase would actually cost.'),
      electrique:t('Un modèle en vue ? Voyons quelle batterie, quelle recharge et quels équipements correspondent à vos trajets.', 'Have a car in mind? Let’s match its battery, charging and equipment to your journeys.'),
      budget:t('Vous avez un modèle en tête ou une annonce sous les yeux ? Matthieu vous aide à fixer le prix à battre pour la configuration que vous voulez.', 'Have a model in mind or a listing in front of you? Matthieu can help you set the price to beat for the specification you want.'),
      modeles:t('Parlons de vos trajets et des équipements qui justifient un supplément pour vous.', 'Let’s discuss your driving and which features are worth paying extra for.'),
      rare:t('Donnez-moi la configuration exacte. Nous verrons où la chercher et comment en vérifier les options.', 'Tell me the exact specification. We’ll discuss where to look and how to verify the equipment.'),
      securite:t('Vous avez repéré une annonce ? Nous ferons le point sur les justificatifs à obtenir avant de vous engager.', 'Already have a listing? We’ll identify the evidence you need before committing.'),
      transition:t('Pour votre prochain achat, nous pouvons partir du budget qui vous restera après la vente.', 'We can start with the buying budget you will have after selling your current car.')
    };
    const banner=`<aside class="guide-call"><div><strong>${t('Faites des économies sur votre prochaine voiture.','Save on your next car.')}</strong><p>${a.call||callContext[topic.id]}</p><p>${t('15 minutes gratuites et sans engagement.','Free 15-minute call, no obligation.')}</p></div><a class="button primary" href="${call}">${t('Appeler Matthieu','Call Matthieu')}</a></aside>`;
    const content=a.blocks.map(([heading,p,...items],i)=>{
      const table=a.table && i+1===(a.table.after||1) ? articleTable(a.table) : '';
      const calculator=isCityDuel && i===0 ? renderCityCosts(l) : '';
      return section(heading,para(p)+(items.length ? list(items) : '')+table,'section-'+(i+1))+calculator+(i===1?banner:'');
    }).join('');
    const references=(guide.sources||sources[slug]||[]).map(([label,url])=>link(url,label)).join(' · ');
    const pos=topic.slugs.indexOf(slug);
    const relatedSlugs=guide.related || [1,2].map(offset=>topic.slugs[(pos+offset)%topic.slugs.length]);
    const related=relatedSlugs.map(key=>guideBySlug.get(key)).map(g=>link(local(l,g.paths),g[l].title));
    const toolLabel={occasion:t('Calculer le coût d’usage de mon modèle','Calculate running costs for my model'),pros:t('Comparer deux offres pour mon activité','Compare two offers for my business'),pays:t('Comparer prix et frais d’achat','Compare prices and purchase fees'),electrique:t('Chiffrer mon coût d’usage','Estimate my ownership costs'),budget:t('Comparer mes deux offres','Compare my two offers'), modeles:t('Calculer le coût mensuel','Calculate monthly costs'),rare:t('Voir les dossiers Doitz','Explore Doitz case files'),securite:t('Voir les vérifications Doitz','See the Doitz checks'),transition:t('Comparer deux offres','Compare two offers')};
    related.push(link(local(l,toolFor[topic.id]),toolLabel[topic.id]));
    const proof=isSavings ? `<aside class="ed-savings"><strong>12 ${t('à','to')} 34<span> %</span></strong><p>${t('d’économie constatée par Matthieu sur les achats accompagnés, face à une offre locale comparable. Honoraires et transport déduits.','saved on purchases Matthieu handled against comparable local offers, after fees and transport.')}</p>${link('#section-4',t('Comment l’économie est mesurée','How savings are measured'))}</aside>` : '';
    return [a.title,a.description||a.lead,head(l,t('Guides d’achat','Buying guides'),a.title,a.lead,{parent:index,aside:proof})+`
      <div class="ed-main wrap ed-reading">
        <nav class="ed-toc" aria-labelledby="sommaire"><details open><summary id="sommaire">${t('Dans ce guide','In this guide')}</summary><ul>${toc}</ul><a class="ed-link" href="${index}">${t('Tous les guides','All buying guides')}</a></details></nav>
        <article class="ed-article"><p class="guide-byline">${t('Les guides Doitz','Doitz buying guides')}${(['pros','pays'].includes(topic.id)||slug==='stationnement-gratuit-voiture-electrique-paris')?t(' · Sources vérifiées le 4 décembre 2026',' · Sources checked on 4 December 2026'):''}</p>${slug==='comparateur-aides-conduite'?compareAssistance(l):''}${content}
        ${references?section(t('Sources et documents','Sources and documents'),references):''}
        ${section(t('Pour aller plus loin','Explore further'),list(related))}
        <aside class="ed-next"><h2>${t('Qu’aimeriez-vous trouver ?','What are you looking for?')}</h2><p>${a.end||t('Une finition rare, un modèle absent des annonces locales ou une offre à vérifier ? Envoyez vos critères avant notre échange.','Looking for a rare trim, a car unavailable locally or a listing worth checking? Send your requirements before we talk.')}</p><p>${t('Sur les achats accompagnés, Matthieu a constaté 12 à 34 % d’économie face à une offre locale comparable, honoraires et transport déduits. Votre projet se chiffre sur ses propres offres.','On purchases he handled, Matthieu recorded savings of 12–34% against a comparable local offer after fees and transport. Your own comparison will depend on the offers available.')}</p><a class="button primary" href="${projectUrl}">${t('Préparer mon appel gratuit','Prepare my free call')}</a></aside></article>
      </div>`];
  });
}
pair(routes.guides,l=>{
  const t=(fr,en)=>pathFor(l,fr,en);
  const title=t('Les guides de l’acheteur automobile','The car buyer’s handbook');
  const lead=t('BMW i4 eDrive40 ou M50 ? Quel Macan acheter d’occasion ? Dans quel cas récupérer la TVA sur un Vito Mixto ? Retrouvez les versions à privilégier, les prix à comparer et les justificatifs à demander avant de réserver.', 'BMW i4 eDrive40 or M50? Which used Macan suits you? When is VAT recoverable on a Vito Mixto? Compare the versions, work out buying costs and find the paperwork to ask for before reserving.');
  const feature=guideBySlug.get('economiser-prochaine-voiture');
  const cover=`<a class="ed-feature" href="${local(l,feature.paths)}">
      <img src="/media/real-inspection.webp" alt="" width="1280" height="853">
      <span class="ed-feature-text"><span>${t('Acheter au meilleur prix','Buying at the right price')}</span><strong>${feature[l].title}</strong></span>
    </a>`;
  const search=`<div class="guide-search" hidden><label for="guide-query">${t('Chercher un modèle, un pays ou une question','Find a model, country or buying question')}</label><input id="guide-query" type="search" autocomplete="off" placeholder="${t('Ex. BMW i4, Monaco, TVA','E.g. BMW i4, Monaco, VAT')}"><p role="status" data-guide-count data-one="${t('guide trouvé','guide found')}" data-many="${t('guides trouvés','guides found')}" data-none="${t('Aucun guide trouvé. Essayez le nom du modèle ou du pays.','No guides found. Try the model or country name.')}"></p></div>`;
  const menu=`<nav class="ed-topic-nav" aria-label="${t('Thèmes des guides','Guide topics')}">${topics.map(topic=>`<a href="#${topic.id}">${local(l,topic.title)}</a>`).join('')}</nav>`;
  const sections=topics.map(topic=>{
    const entries=topic.slugs.map(slug=>{
      const guide=guideBySlug.get(slug);
      return `<li><a href="${local(l,guide.paths)}"><h3>${guide[l].title}</h3><p>${guide[l].description||guide[l].lead}</p></a></li>`;
    }).join('');
    return `<section class="ed-shelf" id="${topic.id}"><h2>${local(l,topic.title)}</h2><ul class="ed-guide-list">${entries}</ul></section>`;
  }).join('');
  const calculator=`<aside class="ed-next"><h2>${t('Deux offres sous les yeux ?','Have two offers in front of you?')}</h2><p>${t('Ajoutez au prix du vendeur les honoraires, le transport et les taxes. Vous verrez alors l’écart entre les deux offres.','Add brokerage, transport and taxes to the seller’s price to see how far apart the two offers really are.')}</p><div class="ed-actions"><a class="button primary" href="${local(l,routes.calculator)}">${t('Comparer mes deux offres','Compare my two offers')}</a>${link(t('/outils/','/en/tools/'),t('Tous les outils de calcul','All car buying calculators'))}</div></aside>`;
  return [title,lead,head(l,t('Guides','Guides'),title,lead,{aside:cover,action:search})+body(menu, sections, calculator)+'<script src="/assets/guide-search.js" defer></script>'];
});
export function editorialPages(){return [...pages, ...toolsPages()];}
export function legacyRedirects(){return migration();}
