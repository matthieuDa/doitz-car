const content = {
  fr: {
    broker: 'Courtage automobile européen', headline: 'La bonne voiture,', italic: 'au bon prix.',
    intro: 'Je suis Matthieu. Je cherche et négocie votre voiture en Europe, puis j’organise sa livraison en France ou au Luxembourg.',
    search: 'Confier ma recherche', listing: 'J’ai une annonce',
    between: 'à', proof: 'd’économie sur les achats accompagnés', basis: 'Face à une offre locale comparable, honoraires et transport déduits.',
    alt: 'Un coupé blanc prend un virage sur une route bordée de pins et de genêts.',
    method: 'La méthode Doitz', share: 'Vous gardez l’économie.', feeLine: 'Mon forfait est fixé dès le départ.',
    terms: 'Pour un particulier, le forfait de référence est de 2 700 € TTC, transport standard inclus. Si je négocie un meilleur prix, le gain vous revient.',
    methodLink: 'Voir les tarifs et les conditions',
    checks: [
      ['Je cherche selon vos critères', 'La sélection', 'Modèle, équipements indispensables, budget et échéance. Je présente au vendeur un projet précis et un budget défini. Il a un seul interlocuteur pour ses questions et l’enlèvement du véhicule.'],
      ['Je vérifie avec le vendeur', 'Le dossier', 'Je demande les justificatifs d’entretien, le kilométrage et le détail des équipements. Je vous signale les pièces manquantes avant toute réservation.'],
      ['Vous voyez le prix livré', 'La décision', 'Vous recevez le prix négocié, les frais connus et ceux à confirmer, avec une offre locale comme point de comparaison. Vous décidez si l’achat en vaut la peine.']
    ],
    founderLink: 'Rencontrer Matthieu Dalle-Berardinelli', cases: 'Les achats accompagnés', casesTitle: 'À chacun sa recherche.', casesLink: 'Lire les dossiers',
    models: [['MINI Countryman ALL4', 'Trouver une configuration précise en Allemagne.'], ['Volvo XC40 Recharge', 'Acheter une électrique pour une entreprise.'], ['Fiat 500e', 'Repérer une citadine électrique peu kilométrée.']],
    fieldTitle: 'Vous hésitez entre deux annonces ?', fieldBody: 'Partez des deux prix affichés. Ajoutez ensuite transport, honoraires et frais pour comparer le coût livré.',
    local: 'Prix de l’offre locale', abroad: 'Prix de l’annonce européenne', compare: 'Comparer les coûts',
    markets: 'Préparer un achat pour', france: 'la France', lux: 'le Luxembourg',
    contactTitle: 'Et votre prochaine voiture ?', contactCopy: 'Un modèle en tête, un budget ou une annonce suffit pour engager la conversation.',
    contact: 'Parler à Matthieu', tel: 'Appeler Matthieu', routeAlt: 'Les virages serrés de la route du col du Stelvio en Italie.'
  },
  en: {
    broker: 'European car brokerage', headline: 'The right car,', italic: 'at the right price.',
    intro: 'I’m Matthieu, your car broker. I source and negotiate your car across Europe, then arrange delivery to France or Luxembourg.',
    search: 'Find my next car', listing: 'I have a listing',
    between: 'to', proof: 'saved on purchases I handled', basis: 'Compared with a similar local offer, after my fee and transport.',
    alt: 'A white sports car takes a bend on a road lined with pine trees and yellow flowers.',
    method: 'The Doitz approach', share: 'You keep the savings.', feeLine: 'My fee is agreed up front.',
    terms: 'For a private buyer, the standard package is €2,700 including VAT and standard transport. When I negotiate a better price, the difference is yours.',
    methodLink: 'See fees and terms',
    checks: [
      ['I search to your brief', 'The shortlist', 'Tell me the model, must-have equipment, budget and timing. The seller gets a clear brief and deals with one person for questions and collection.'],
      ['I check with the seller', 'The records', 'I ask for service documents, mileage and the full specification. I flag missing evidence before you reserve the car.'],
      ['You get a delivered price', 'Your decision', 'I set out the negotiated price, known costs and any items still to confirm, alongside a comparable local offer. You decide whether to buy.']
    ],
    founderLink: 'Meet Matthieu Dalle-Berardinelli', cases: 'Past purchases', casesTitle: 'Every search is different.', casesLink: 'Read the case files',
    models: [['MINI Countryman ALL4', 'Finding a specific configuration in Germany.'], ['Volvo XC40 Recharge', 'Buying an electric car for a business.'], ['Fiat 500e', 'Looking for a low-mileage electric city car.']],
    fieldTitle: 'Torn between two listings?', fieldBody: 'Start with the two asking prices. Then add transport, brokerage and other costs to compare delivered prices.',
    local: 'Local asking price', abroad: 'European asking price', compare: 'Compare costs',
    markets: 'Prepare a purchase for', france: 'France', lux: 'Luxembourg',
    contactTitle: 'What’s your next car?', contactCopy: 'A model, a budget or a listing is all it takes to start a conversation.',
    contact: 'Talk to Matthieu', tel: 'Call Matthieu', routeAlt: 'Hairpin bends on the road to the Stelvio Pass in Italy.'
  }
};

function priceInput(name, label) {
  return `<label class="quick-price"><span>${label}</span><span class="price-input"><input type="number" min="0.01" max="99999999" step="0.01" inputmode="decimal" name="${name}" required><span aria-hidden="true">€</span></span></label>`;
}

export function home(lang) {
  const t = content[lang];
  const fr = lang === 'fr';
  const base = fr ? '' : '/en';
  const project = fr ? '/projet/' : '/en/project/';
  const method = fr ? '/methode/' : '/en/method/';
  const files = fr ? '/dossiers/' : '/en/case-files/';
  const calc = fr ? '/comparateur/' : '/en/calculator/';
  return `<section class="road-hero wrap" aria-labelledby="cover-title">
    <div class="road-lead">
      <p class="rubric"><span class="lane-mark" aria-hidden="true"></span>${t.broker}</p>
      <h1 id="cover-title"><span>${t.headline}</span> <em>${t.italic}</em></h1>
      <p class="road-intro">${t.intro}</p>
      <div class="road-actions"><a class="button primary" href="${project}?intent=search">${t.search}</a><a class="quiet-action" href="${project}?intent=listing">${t.listing}</a></div>
    </div>
    <div class="road-visual">
      <figure class="road-photo"><picture><source media="(max-width: 700px)" srcset="/media/road-cover-mobile.webp"><img src="/media/road-cover.webp" width="1680" height="945" fetchpriority="high" alt="${t.alt}"></picture><figcaption><a href="https://www.pexels.com/photo/luxury-sports-car-on-scenic-mountain-road-32683967/">Photo · Quentin Martinez</a></figcaption></figure>
      <div class="road-proof"><div class="range" aria-label="${fr?'12 à 34 pour cent':'12 to 34 percent'}">12 <i>${t.between}</i> 34<span>%</span></div><div class="proof-copy"><strong>${t.proof}</strong><p>${t.basis}</p></div></div>
    </div>
  </section>
  <section class="workshop"><div class="wrap workshop-inner">
    <div class="workshop-photo"><img src="/media/real-inspection.webp" alt="${fr?'Contrôle du compartiment moteur à la lampe.':'Checking an engine bay with a torch.'}" width="1280" height="853" loading="lazy"></div>
    <div class="workshop-copy"><p class="rubric">${t.method}</p><h2>${t.share}<br><em>${t.feeLine}</em></h2><p class="bodycopy">${t.terms}</p><a class="text-link" href="${method}#tarifs">${t.methodLink}</a>
      <div class="service-list">${t.checks.map(([heading,tag,body],i)=>`<details name="method-steps"${i===0?' open':''}><summary><span>${heading}</span><small>${tag}</small><i aria-hidden="true"></i></summary><p>${body}</p></details>`).join('')}</div>
      <a class="founder-link" href="${base}/matthieu/">${t.founderLink}</a></div>
  </div></section>
  <section class="wrap briefs"><div class="brief-intro"><p class="rubric">${t.cases}</p><h2>${t.casesTitle}</h2><a class="text-link" href="${files}">${t.casesLink}</a></div><ul class="brief-rows">${t.models.map(([model,desc])=>`<li><h3>${model}</h3><p>${desc}</p></li>`).join('')}</ul></section>
  <section class="compare-band"><div class="wrap compare-inner"><div><h2>${t.fieldTitle}</h2><p>${t.fieldBody}</p></div><form class="quick-form" action="${calc}" method="get">${priceInput('local',t.local)}${priceInput('abroad',t.abroad)}<button class="button dark" type="submit">${t.compare}</button></form></div></section>
  <section class="wrap destination"><div><p class="rubric">${t.markets}</p><div class="country-links"><a href="${base}/france/">${t.france}</a><span aria-hidden="true">/</span><a href="${base}/luxembourg/">${t.lux}</a></div><h2>${t.contactTitle}</h2><p class="bodycopy">${t.contactCopy}</p><div class="road-actions"><a class="button primary" href="${project}">${t.contact}</a><a class="quiet-action" href="tel:+33781727689">${t.tel}</a></div></div><img src="/media/trip-detail.webp" width="1008" height="567" loading="lazy" alt="${t.routeAlt}"></section>`;
}
