const copy = {
  fr: {
    project:'/projet/', calc:'/comparateur/', method:'/methode/', files:'/dossiers/',
    between:'à', noun:'d’économie.', rangeLabel:'12 à 34 % d’économie.',
    intro:'C’est l’écart que j’ai constaté sur les achats que j’ai accompagnés, par rapport à une offre locale comparable. Mes honoraires et le transport sont déjà déduits.',
    sign:'Matthieu Dalle-Berardinelli · Courtier en France et au Luxembourg',
    listing:'J’ai repéré une annonce', search:'Je cherche une voiture', image:'Porsche argentée dans un garage en béton',
    estimate:'Et pour votre voiture ?', calculatorInfo:'Comparez le coût livré d’une annonce européenne à celui d’une offre locale.', local:'Prix de l’offre locale', abroad:'Prix de l’annonce en Europe', action:'Comparer les coûts',
    expertise:'Ce que je vérifie avant votre achat.', explanation:'Une finition porte parfois le même nom dans deux pays sans offrir le même équipement. Avant de vous proposer une voiture, je reprends le dossier avec le vendeur.',
    checks:[['Le véhicule','Équipements, kilométrage, entretien et justificatifs disponibles.'],['Le coût livré','Prix négocié, transport, honoraires et frais restant à confirmer.'],['Votre décision','Vous recevez le détail avant de réserver. Vous choisissez la voiture.']],
    read:'Découvrir les dossiers d’achat', terms:'Comment je suis rémunéré', fee:'2 700 € TTC', feeText:'Forfait particulier de référence, transport standard inclus. Les lieux d’enlèvement et de livraison figurent sur votre devis.', payment:'Vous versez 50 % des honoraires avant l’achat, puis le solde à la livraison.', methodLink:'Voir les tarifs et les conditions',
    where:'Où sera immatriculée votre voiture ?',markets:[['Acheter pour la France','Comparer avec le marché français et prévoir les formalités.'],['Acheter pour le Luxembourg','Préparer le dossier luxembourgeois et chiffrer le trajet.']]
  },
  en: {
    project:'/en/project/',calc:'/en/calculator/',method:'/en/method/',files:'/en/case-files/',
    between:'to',noun:'in savings.',rangeLabel:'12 to 34% in savings.',
    intro:'That’s what my clients saved on purchases I handled, compared with a similar local offer. The figures already account for my fee and transport.',
    sign:'Matthieu Dalle-Berardinelli · Car broker for France and Luxembourg',
    listing:'I’ve found a listing',search:'Find a car for me',image:'Silver Porsche parked in a concrete garage',
    estimate:'What about your car?',calculatorInfo:'Compare the delivered cost of a European listing with a local offer.',local:'Local offer price',abroad:'European listing price',action:'Compare costs',
    expertise:'What I check before you buy.',explanation:'The same trim name can mean different equipment in two countries. Before I put a car forward, I go through its records with the seller.',checks:[['The car','Specification, mileage, service history and supporting records.'],['The delivered price','Negotiated price, transport, my fee and costs still to confirm.'],['Your decision','You see the breakdown before reserving. You choose the car.']],
    read:'Explore the buying files',terms:'How I’m paid',fee:'€2,700 incl. VAT',feeText:'Standard private-buyer package, including standard transport. Your quote sets out the pickup and delivery locations.',payment:'You pay half the brokerage fee before purchase and the balance on delivery.',methodLink:'View fees and terms',
    where:'Where will you register your car?',markets:[['Buying for France','Compare with French prices and plan the paperwork.'],['Buying for Luxembourg','Prepare the Luxembourg documents and price up delivery.']]
  }
};
function priceInput(name,label) {
  return `<label class="quick-price"><span>${label}</span><span class="price-input"><input type="number" min="0.01" max="99999999" step="0.01" inputmode="decimal" name="${name}" required><span aria-hidden="true">€</span></span></label>`;
}
export function home(lang) {
  const t=copy[lang];
  const prefix=lang==='fr'?'':'/en';
  return `<section class="cover-story">
    <picture class="cover-frame"><source media="(max-width: 700px)" srcset="/media/real-porsche-garage-mobile.webp"><img src="/media/real-porsche-garage.webp" width="2000" height="1333" fetchpriority="high" alt="${t.image}"></picture>
    <div class="wrap cover-content"><h1 aria-label="${t.rangeLabel}"><span class="range" aria-hidden="true">12 <i>${t.between}</i> 34<span class="percent">%</span></span><span class="range-noun" aria-hidden="true">${t.noun}</span></h1>
    <p class="cover-deck">${t.intro}</p><a class="author" href="${prefix}/matthieu/">${t.sign}</a>
    <div class="cover-choices"><a class="button primary" href="${t.project}?intent=listing">${t.listing}</a><a class="cover-secondary" href="${t.project}?intent=search">${t.search}</a></div></div>
    <a class="photo-credit" href="https://unsplash.com/photos/cTYUfYESYHw">Photo · my9xx.app</a>
  </section>
  <section class="quick-section"><div class="wrap quick-inner"><div class="quick-heading"><h2>${t.estimate}</h2><p>${t.calculatorInfo}</p></div><form class="quick-form" action="${t.calc}" method="get">${priceInput('local',t.local)}${priceInput('abroad',t.abroad)}<button class="button dark" type="submit">${t.action}</button></form></div></section>
  <section class="wrap inspection"><div class="inspection-head"><h2>${t.expertise}</h2><p>${t.explanation}</p></div><div class="inspection-body"><figure><img src="/media/real-inspection.webp" width="1280" height="853" loading="lazy" alt="${lang==='fr'?'Un mécanicien éclaire le compartiment moteur.':'A mechanic shines a torch into the engine bay.'}"></figure><div><dl class="inspection-list">${t.checks.map(([heading,body])=>`<div><dt>${heading}</dt><dd>${body}</dd></div>`).join('')}</dl><a class="text-link" href="${t.files}">${t.read}</a></div></div></section>
  <section class="fee-section"><div class="wrap fee-inner"><div><h2>${t.terms}</h2><strong class="fee">${t.fee}</strong></div><div><p>${t.feeText}</p><p>${t.payment}</p><a class="text-link" href="${t.method}#tarifs">${t.methodLink}</a></div></div></section>
  <section class="wrap country-list"><h2>${t.where}</h2><div>${t.markets.map(([head,sub],i)=>`<a href="${prefix}/${i?'luxembourg':'france'}/"><h3>${head}</h3><span>${sub}</span></a>`).join('')}</div></section>`;
}
