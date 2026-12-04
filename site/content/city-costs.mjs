import {defaults, formattedEnergy} from '../public/city-costs.js';

export function renderCityCosts(lang) {
  const t = (fr, en) => lang === 'fr' ? fr : en;
  const number = (name, label, min, max, step) => `<label>${label}<input type="number" name="${name}" value="${defaults[name]}" min="${min}" max="${max}" step="${step}" required></label>`;
  const insurance = (name, label) => `<label>${label}<input type="number" name="${name}" min="0" max="1000000" step="any"></label>`;
  const result = formattedEnergy(defaults, lang);
  const title = t('Combien coûtent vos 100 km ?', 'What do your next 100 km cost?');
  return `<link rel="stylesheet" href="/city-costs.css">
  <section class="ed-section city-costs" id="budget-energie" lang="${lang}" data-city-costs aria-labelledby="city-costs-heading">
    <h2 id="city-costs-heading">${title}</h2>
    <p>${t('Exemple pour 12 000 km par an, avec de l’essence à 1,80 €/l et 80 % des kWh chargés chez soi à 0,20 €. Les 20 % restants sont facturés 0,60 €/kWh en borne publique. Ce sont des hypothèses TTC à remplacer par vos tarifs.', 'For this example, the driver covers 12,000 km a year, pays €1.80 per litre of petrol and buys 80% of their electricity at home for €0.20/kWh. Public chargers supply the remaining 20% at €0.60/kWh. These illustrative prices include tax. Use the prices on your own bills.')}</p>
    <form hidden>
      <details>
        <summary>${t('Calculer avec mes trajets et mes tarifs', 'Use my own mileage and tariffs')}</summary>
        <div class="city-inputs">
          ${number('distance', t('Kilomètres par an', 'Kilometres per year'), 0, 1000000, 1)}
          ${number('petrol', t('Essence (€/l)', 'Petrol (€/litre)'), 0, 100, 'any')}
          ${number('home', t('Recharge habituelle (€/kWh)', 'Usual charging price (€/kWh)'), 0, 100, 'any')}
          ${number('publicRate', t('Autres bornes (€/kWh)', 'Other chargers (€/kWh)'), 0, 100, 'any')}
          ${number('homeShare', t('Part des kWh au tarif habituel (%)', 'Energy bought at your usual rate (%)'), 0, 100, 'any')}
          ${number('litres', t('Yaris (l/100 km)', 'Yaris (litres/100 km)'), 0.1, 100, 'any')}
          ${number('kwh', t('500e, pertes comprises (kWh/100 km)', '500e including charging losses (kWh/100 km)'), 0.1, 200, 'any')}
        </div>
        <p>${t('Vous avez vos deux devis d’assurance ? Ajoutez les primes annuelles à garanties et franchises comparables.', 'Have two insurance quotes? Add the annual premiums for comparable cover and excesses.')}</p>
        <div class="city-inputs">
          ${insurance('yarisInsurance',t('Assurance Yaris (€/an)', 'Yaris insurance (€/year)'))}
          ${insurance('fiatInsurance',t('Assurance Fiat (€/an)', 'Fiat insurance (€/year)'))}
        </div>
      </details>
      <p data-invalid hidden>${t('Vérifiez les valeurs saisies. La part de recharge doit être comprise entre 0 et 100 % et les consommations doivent être positives.', 'Check the values entered. The charging share must be between 0 and 100% and consumption must be positive.')}</p>
    </form>
    <div data-results aria-live="polite" aria-atomic="true">
      <dl class="city-figures">
        <div><dt>Toyota Yaris / 100 km</dt><dd data-value="toyota">${result.toyota}</dd></div>
        <div><dt>Fiat 500e / 100 km</dt><dd data-value="fiat">${result.fiat}</dd></div>
      </dl>
      <p><strong data-value="result">${result.result}</strong></p><p data-value="threshold">${result.threshold}</p><p data-insurance hidden></p>
    </div>
  </section><script type="module" src="/city-costs.js"></script>`;
}

const adac = 'https://assets.adac.de/image/upload/Autodatenbank/Autotest/';
const yarisTest = adac + 'AT6061_Toyota_Yaris_1_5_Hybrid_Style_CVT/Toyota_Yaris_1_5_Hybrid_Style_CVT.pdf';
const fiatTest = adac + 'at6342-fiat-500e-42-kwh-la-prima/fiat-500e-42-kwh-la-prima.pdf';
const yarisListing = 'https://www.toyota.fr/occasions/voiture.toyota-yaris-2023-berline-5-portes-boite-automatique-hybride-8a7d486e-12f6-4a4b-a384-7f13974920b8';
const fiatListing = 'https://www.spoticar.fr/print-vo/11038773';

export const cityCarGuide = {
  paths: ['/guides/voiture-la-plus-economique/', '/en/guides/most-economical-car/'],
  group: 'budget', intent: 'search',
  sources: [
    ['ADAC Ecotest · Toyota Yaris 1.5 Hybrid 116 Style', yarisTest],
    ['ADAC Ecotest · Fiat 500e La Prima 42 kWh', fiatTest],
    ['Toyota Occasions · Yaris 116h Design, 2023', yarisListing],
    ['Spoticar · Fiat 500e La Prima, 2023 (PDF)', fiatListing]
  ],
  fr: {
    title: 'Toyota Yaris hybride ou Fiat 500e d’occasion : laquelle coûte le moins cher ?',
    lead: 'À 12 000 km par an, la Fiat 500e peut économiser 605 € d’énergie avec 100 % de recharge chez vous à 0,20 €/kWh et l’essence à 1,80 €/l. Sur borne publique, la Yaris peut reprendre l’avantage. À quel prix d’achat le choix bascule-t-il ?',
    description: 'Toyota Yaris hybride 116 ou Fiat 500e 42 kWh ? Comparez deux occasions, leurs consommations mesurées et votre coût annuel avec vos tarifs et devis.',
    call: 'Une Yaris ou une 500e en vue ? Avec l’annonce et votre tarif de recharge, Matthieu vous aide à déterminer le prix d’achat qui rend cette version intéressante.',
    table: {
      caption: 'Consommations sur les parcours Ecotest de l’ADAC, pertes de recharge comprises pour la Fiat',
      headers: ['Parcours', 'Yaris 1.5 Hybrid 116 Style', '500e La Prima 42 kWh'],
      rows: [['Ville', '3,4 l/100 km', '13,6 kWh/100 km'], ['Mixte', '4,7 l/100 km', '17,1 kWh/100 km'], ['Autoroute', '6,4 l/100 km', '19,5 kWh/100 km']]
    },
    blocks: [
      ['Ce que consomment vraiment ces deux citadines', 'Prenons deux versions disponibles en 2023 : la Toyota Yaris 1.5 Hybrid 116 Style à cinq portes et la Fiat 500e La Prima à trois portes, avec sa batterie de 42 kWh. L’ADAC a testé les deux. Son parcours mixte sert de point de départ au calculateur. Si votre semaine se passe en centre-ville ou sur autoroute, prenez les valeurs de la ligne correspondante.',
        'Les chiffres mixtes homologués WLTP sont de 3,8 l/100 km pour la Yaris et de 14,4 kWh/100 km pour la Fiat. Pour mesurer votre consommation réelle, divisez les litres à la pompe ou les kWh facturés sur plusieurs charges par les kilomètres parcourus et multipliez par 100. Le compteur de la borne intègre déjà les pertes.'],
      ['Une prise à domicile vaut combien sur une année ?', 'Avec les tarifs de l’exemple, la Yaris brûle 564 litres en 12 000 km, soit 1 015 € par an. La 500e demande 2 052 kWh pour couvrir la même distance. Voici ce qui arrive à votre budget selon l’endroit où vous les achetez.',
        'Toutes les recharges à domicile à 0,20 €/kWh : 410 € sur l’année. Vous gardez environ 605 € par rapport à la Yaris.',
        'Quatre kWh sur cinq à la maison, le reste sur borne publique à 0,60 €/kWh : 575 € de recharge sur l’année. Le gain descend à 441 €.',
        'Toutes les recharges à 0,60 €/kWh : 1 231 € par an pour la Fiat. L’hybride vous laisse alors 216 € de plus. Si une borne facture à la minute ou à la session, divisez le montant du dernier ticket par les kWh délivrés pour obtenir son vrai tarif. Ajoutez séparément tout abonnement souscrit pour la voiture.'],
      ['À quel prix d’occasion la Fiat rembourse-t-elle l’écart ?', 'Deux prix affichés, consultés le 4 décembre 2026, donnent des ordres de grandeur. Toyota Occasions présentait une Yaris 116h Design de septembre 2023, 26 389 km, à 19 490 €. Spoticar affichait une 500e La Prima 118 ch de juillet 2023, 18 740 km, à 20 970 €. La Yaris française est en finition Design. Les mesures de consommation viennent de la Style testée en Allemagne. Équipement, kilométrage et garantie restent à comparer sur les exemplaires que vous visiterez.',
        'Au prix affiché, la Fiat demande 1 480 € de plus. Avec 80 % de recharge à domicile, elle économise 3,672 centimes par kilomètre. Il faut donc parcourir environ 40 300 km, soit trois ans et quatre mois à 12 000 km/an, pour récupérer ces 1 480 € par l’énergie. À 5 000 km/an, comptez un peu plus de huit ans.',
        'Sur trois ans et 36 000 km, l’énergie économise 1 322 €. À revente, entretien et assurance identiques, vous pouvez donc payer la Fiat jusqu’à 1 322 € de plus. Avec les deux prix ci-dessus, la Yaris conserve 158 € d’avance. Une reprise écrite, une paire de pneus à remplacer ou la pose d’une prise peuvent suffire à inverser le résultat.'],
      ['Assurance, entretien, pneus : les trois devis à demander', 'Demandez d’abord à votre assureur deux simulations aux immatriculations des voitures, pour le même conducteur, le même kilométrage et le même stationnement. Alignez la franchise dommages, le prêt de véhicule et la distance de remorquage. Pour la Fiat, vérifiez aussi la prise en charge d’un câble volé et les conditions du dépannage en cas de panne d’énergie.',
        'Si le devis Fiat ressort 150 € plus cher par an, les 441 € économisés avec la recharge mixte deviennent 291 €. C’est un exemple de sensibilité. Utilisez l’écart entre vos primes annuelles, frais de mensualisation compris.',
        'Pour l’entretien, demandez à l’atelier un chiffrage sur vos trois prochaines années, avec le calendrier correspondant au numéro de série. Côté Yaris, repérez notamment la prochaine vidange et le suivi du système hybride. Côté Fiat, demandez le bilan de santé de la batterie de traction et vérifiez que la voiture charge bien sur les types de bornes que vous utiliserez.',
        'Pour les pneus, relevez sur chaque voiture les dimensions, l’usure et la date de fabrication, puis faites chiffrer le remplacement, pose comprise. Si un devis de 400 € tombe dès la première année sur une seule voiture, comptez les 400 € entiers sur vos trois ans. Pour comparer le coût global, additionnez prix livré et immatriculé, énergie, assurance, entretien, pneus, borne éventuelle et intérêts d’emprunt. Déduisez ensuite une valeur de revente prudente pour chaque véhicule.'],
      ['Dans quels cas choisir la 500e ? Quand préférer la Yaris ?', 'La Fiat est le choix évident pour deux personnes qui la branchent chaque soir, parcourent 40 à 60 km par jour et disposent d’une autre solution pour les longs trajets. Une 500e déjà moins chère à l’achat et moins chère à recharger commence à vous faire économiser dès les premiers kilomètres. Avant de réserver, vérifiez la capacité de batterie de l’annonce : la batterie de 23,8 kWh réduit le rayon d’action.',
        'La Yaris s’impose si vous transportez cinq personnes. Ses cinq portes facilitent aussi l’installation quotidienne d’un siège enfant, alors que la Fiat essayée n’offre que quatre places avec accès arrière par l’avant. Essayez la poussette et le siège dans la voiture que vous comptez acheter.',
        'Si vous faites régulièrement 300 km d’une traite, l’ADAC estime l’autonomie mixte de cette 500e à environ 250 km. Une autoroute froide, une batterie vieillissante et la réserve que vous souhaitez garder réduisent votre marge. Repérez la borne pour votre trajet retour et son tarif. Si un arrêt imposé vous ferait manquer un rendez-vous, la Yaris répond mieux à ce besoin.',
        'Pour départager deux annonces avec Matthieu, préparez leurs liens, votre kilométrage annuel et le prix du kWh là où vous stationnez le soir. Si vous avez déjà vos devis d’assurance, l’écart entre les primes suffit. Ces quelques chiffres permettent de fixer le prix d’achat à viser pour votre configuration.']
    ]
  },
  en: {
    title: 'Used Toyota Yaris Hybrid vs Fiat 500e: which costs less to own?',
    lead: 'At 12,000 km a year, charging a Fiat 500e entirely at home at €0.20/kWh could save €605 in energy against petrol at €1.80/litre. Public charging can put the Yaris ahead. How much extra should you pay for either car?',
    description: 'Compare the Toyota Yaris Hybrid 116 and Fiat 500e 42 kWh using measured consumption, used asking prices, your energy tariffs and insurance quotes.',
    call: 'Considering a Yaris or a 500e? Bring the listing and your charging tariff. Matthieu can help you set a purchase price that makes sense for the exact version.',
    table: {
      caption: 'ADAC Ecotest measurements by route, including charging losses for the Fiat',
      headers: ['Route', 'Yaris 1.5 Hybrid 116 Style', '500e La Prima 42 kWh'],
      rows: [['City', '3.4 l/100 km', '13.6 kWh/100 km'], ['Mixed', '4.7 l/100 km', '17.1 kWh/100 km'], ['Motorway', '6.4 l/100 km', '19.5 kWh/100 km']]
    },
    blocks: [
      ['What these two cars actually consume', 'Both versions were available in 2023. The Toyota is a five-door Yaris 1.5 Hybrid 116 Style. The Fiat is a three-door 500e La Prima with the 42 kWh battery. ADAC tested both. Its mixed-route results are the starting point for the calculator. Select the city or motorway figures if they better match your commute.',
        'The official mixed WLTP figures are 3.8 l/100 km for the Yaris and 14.4 kWh/100 km for the Fiat. To measure your own consumption, take the litres from several fill-ups or the billed kWh from several charges, divide by the distance and multiply by 100. The charge point meter already includes losses.'],
      ['What is a home charging space worth each year?', 'Covering 12,000 km at the example prices takes 564 litres in the Yaris, a petrol bill of €1,015. The 500e needs 2,052 kWh for the same distance. Where you buy that electricity changes the result.',
        'All home charging at €0.20/kWh costs €410 a year, about €605 less than petrol.',
        'Buy four out of every five kWh at home and the rest at €0.60/kWh in public. The bill comes to €575, saving €441 a year.',
        'Buy every kWh at €0.60 and the Fiat costs €1,231 to charge. The hybrid saves €216. If a charger bills by the minute or adds a session fee, divide a recent receipt by the kWh it delivered to get your effective rate. Add any subscription taken out for the car separately.'],
      ['How much extra is a used 500e worth?', 'Two French asking prices checked on 4 December 2026 illustrate the calculation. Toyota Occasions listed a September 2023 Yaris 116h Design with 26,389 km at €19,490. Spoticar showed a July 2023 Fiat 500e La Prima 118 with 18,740 km at €20,970. The French Toyota listing is a Design trim. The Ecotest figures come from the Style tested in Germany. When comparing your own cars, match the equipment, mileage and warranty as closely as possible.',
        'The Fiat carries a €1,480 premium in these listings. With 80% home charging, it saves €0.03672 per kilometre. It takes about 40,300 km to earn back the premium on energy alone. That is three years and four months at 12,000 km a year, or just over eight years at 5,000 km a year.',
        'In three years and 36,000 km the energy saving comes to €1,322. With equal resale proceeds, insurance and upkeep, that is the most extra the Fiat is worth upfront. At the two asking prices above, the Toyota is still €158 ahead. A guaranteed trade-in value, a pair of worn tyres or the cost of fitting a charge point could change the winner.'],
      ['Getting comparable quotes for insurance, servicing and tyres', 'Give your insurer the registration of each car. Use the same drivers, annual distance and overnight parking. Match the excess, courtesy car and towing cover. For the Fiat, also check the wording for a stolen charging cable and assistance if the battery runs flat.',
        'If your Fiat quote is €150 higher per year, the €441 saving in the mixed-charging example falls to €291. This illustrates the effect of a premium difference. Use your own annual quotes, including any monthly payment charges.',
        'Ask a workshop to price the next three years of scheduled work for each VIN. On the Yaris, check the oil service due date and the hybrid system records. On the Fiat, request a traction battery health report and test the charging modes you expect to use.',
        'Read the tyre sizes, tread and manufacturing date on each car and get a fitted price. If one car needs €400 of tyres in the first year, count the full €400 in your three-year budget. To compare ownership costs, add the on-the-road price, energy, insurance, servicing, tyres, any charger installation and loan interest. Deduct a conservative resale estimate for each car.'],
      ['Who should choose the Fiat, and who needs the Toyota?', 'The 500e makes sense for a couple who can plug in each evening, drive 40 to 60 km a day and have another way to make longer trips. If the Fiat already costs less to buy and to charge, the saving starts with the first journey. Check the battery capacity on the actual listing. The smaller 23.8 kWh version changes how far you can travel.',
        'Choose the Yaris if you need five seats. Five doors also make a daily child-seat routine easier. The Fiat tested has four seats and access to the back through the front doors. Bring your pushchair and child seat to the viewing.',
        'If you regularly drive 300 km without stopping, ADAC estimates about 250 km of range for the Fiat on its mixed cycle. A cold motorway, battery ageing and the charge reserve you want at arrival all reduce your margin. Find the charger you would use on the return trip and check its price. If a charging stop could make you miss an appointment, the Yaris is a better fit.',
        'To discuss two listings with Matthieu, bring the links, your annual mileage and the price per kWh where you park overnight. If you have insurance quotes, the difference between the two premiums is enough. Those figures help establish the purchase price worth targeting for your specification.']
    ]
  }
};
