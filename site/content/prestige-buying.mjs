const electricMacanLaunch = ['Porsche · Macan 4 électrique, 2024', 'https://newsroom.porsche.com/en/2024/products/porsche-the-all-electric-macan-35086.html'];
const petrolMacanLaunch = ['Porsche · Macan et Macan S, juillet 2021', 'https://newsroom.porsche.com/en/2021/products/porsche-new-macan-models-25177.html'];

export const prestigeBuyingGuides = [
  {
    paths: ['/guides/porsche-macan-electrique-4-ou-4s-occasion/', '/en/guides/used-electric-porsche-macan-4-or-4s/'],
    group: 'occasion', intent: 'listing',
    related: ['porsche-macan-electrique-ou-essence', 'batterie-electrique-occasion'],
    sources: [
      electricMacanLaunch,
      ['Porsche · Macan 4S électrique, 2024', 'https://newsroom.porsche.com/en/2024/products/porsche-macan-electric-and-macan-4s-electric-36836.html'],
      ['Porsche · Fiche technique Macan 4', 'https://newsroom.porsche.com/dam/jcr%3A62d2acd3-1245-45a7-ab4c-86388a44e0fd/pag-macan-4-electric-td-en.pdf'],
      ['Porsche Centre Paal · Macan 4', 'https://finder.porsche.com/be/fr-BE/details/porsche-macan-4-doccasion-W340PZ?category=macan-4-electric&model=macan'],
      ['Porsche Centre Louvain-la-Neuve · Macan 4S', 'https://finder.porsche.com/be/fr-BE/details/porsche-macan-4s-doccasion-7NQ924']
    ],
    fr: {
      title: 'Macan électrique d’occasion : que gagne-t-on en passant du 4 au 4S ?',
      description: 'Deux Macan électriques proposés en Belgique, 19 000 € d’écart. Comparez batterie, performances, équipement et kilométrage avant de choisir le 4 ou le 4S.',
      lead: 'Entre le Macan 4 et le 4S, vous pouvez acheter davantage de reprises et un châssis différent. Pour une grosse batterie ou des arrêts de recharge plus courts, le 4 possède déjà les deux atouts du 4S. Voyons ce que paye vraiment le second acheteur.',
      table: {after: 1, caption: 'Macan électriques lancés en 2024, données européennes de Porsche', headers: ['Caractéristique', 'Macan 4', 'Macan 4S'], rows: [
        ['Puissance maximale avec Launch Control', '300 kW / 408 ch', '380 kW / 516 ch'],
        ['0 à 100 km/h avec Launch Control', '5,2 s', '4,1 s'],
        ['Batterie utilisable', '95 kWh', '95 kWh'],
        ['Recharge DC maximale', '270 kW', '270 kW']
      ]},
      blocks: [
        ['Les 108 ch qui séparent les deux annonces', 'Les deux Macan ont quatre roues motrices. Les 408 et 516 ch sont les valeurs temporaires en overboost avec Launch Control. Porsche donne respectivement 285 et 330 kW hors overboost. Le 4S gagne 1,1 seconde sur le 0 à 100 km/h. Lors d’un essai, comparez surtout les reprises aux vitesses que vous pratiquez et le confort sur vos routes. Le 4S reçoit de série l’amortissement piloté PASM. Vérifiez séparément la présence de la suspension pneumatique sur l’exemplaire.'],
        ['Deux Macan belges à 85 999 € et 104 999 €', 'Le 4 décembre 2026, Porsche Finder affichait à Paal un Macan 4 immatriculé en décembre 2024, 17 222 km, à 85 999 €. À Louvain-la-Neuve, un 4S de février 2026, 10 314 km, était affiché à 104 999 €. Les 19 000 € d’écart comprennent aussi 14 mois et 6 908 km de différence. La fiche du 4S précise suspension pneumatique, Sport Chrono et régulateur adaptatif. Demandez les mêmes lignes sur le 4 et le point de départ des garanties. Ces prix demandés illustrent deux dossiers individuels.'],
        ['L’option qui change l’entrée de votre parking', 'Sur la fiche technique du 4, les roues arrière directrices font passer le diamètre de braquage de 12,1 à 11,1 m. Si vous devez reprendre chaque virage dans une rampe en colimaçon à Monaco, cet équipement mérite un essai à votre adresse. Une caméra à 360° aide à voir un obstacle. Elle ne réduit pas le rayon nécessaire pour le contourner. Retrouvez le libellé précis des roues directrices sur la configuration liée au numéro de série.'],
        ['Pour qui le 4S justifie-t-il son prix ?', 'Pour traverser plusieurs fois par mois la Belgique et la France, les deux voitures annoncent environ 21 minutes de 10 à 80 % sur une borne adaptée, dans les conditions Porsche. À batterie, pneus, état et équipements équivalents, le 4 est donc le premier à chercher pour cet usage. Si la réponse plus vive du 4S est précisément ce qui vous fait choisir ce modèle, évaluez ce plaisir sur deux essais rapprochés. Fixez ensuite votre plafond en intégrant les roues, la suspension et les aides que vous souhaitez réellement retrouver.']
      ],
      end: 'Envoyez les deux configurations. Matthieu peut vérifier quels équipements se cachent derrière l’écart de prix et rechercher un Macan qui conserve vos indispensables.'
    },
    en: {
      title: 'Used electric Porsche Macan 4 or 4S: what does the upgrade buy?',
      description: 'Two electric Macans advertised in Belgium were €19,000 apart. Compare performance, battery, specification and mileage before choosing a 4 or 4S.',
      lead: 'The 4S buys stronger acceleration and a different chassis specification. The 4 already has the same usable battery capacity and peak charging power. Two Belgian asking prices put the difference into perspective.',
      table: {after: 1, caption: 'European electric Macan launch specifications, 2024', headers: ['Specification', 'Macan 4', 'Macan 4S'], rows: [
        ['Peak power with Launch Control', '300 kW / 408 PS', '380 kW / 516 PS'],
        ['0–100 km/h with Launch Control', '5.2 s', '4.1 s'],
        ['Usable battery', '95 kWh', '95 kWh'],
        ['Peak DC charging', '270 kW', '270 kW']
      ]},
      blocks: [
        ['What the extra 108 PS means', 'Both cars have all-wheel drive. The headline 408 and 516 PS figures describe short-term overboost with Launch Control. Porsche quotes 285 and 330 kW outside overboost. The 4S takes 1.1 seconds less to reach 100 km/h. On a test drive, concentrate on response at your usual speeds and ride quality on familiar surfaces. PASM adaptive damping is standard on the 4S. Establish separately whether the actual car has air suspension.'],
        ['Two Belgian cars at €85,999 and €104,999', 'On 4 December 2026 Porsche Finder showed a December 2024 Macan 4 at Paal with 17,222 km for €85,999. A February 2026 4S with 10,314 km at Louvain-la-Neuve was advertised at €104,999. The €19,000 gap includes a 14-month age difference and 6,908 fewer kilometres. The 4S listing specifies air suspension, Sport Chrono and adaptive cruise. Request the corresponding lines on the 4 and confirm the start of each warranty. These are asking prices for two individual cars.'],
        ['The option that changes your parking ramp', 'Porsche’s technical sheet for the 4 gives a 12.1-metre turning circle, falling to 11.1 metres with rear-axle steering. If a tight spiral ramp in Monaco forces you into a second manoeuvre at every turn, try the equipped car there. A surround-view camera can show the pillar while the steering option changes the space needed to clear it. Check the build sheet against the VIN.'],
        ['Which version deserves the premium?', 'For repeated journeys between Belgium and France, Porsche quotes about 21 minutes for 10–80% on a suitable rapid charger under its stated conditions for both versions. If tyres, battery, condition and equipment match, start with the 4 for that brief. If stronger response is the reason you want the 4S, drive them back to back. Decide the all-in premium once you have also identified the wheels, suspension and assistance systems you want to keep.']
      ],
      end: 'Send Matthieu both build sheets to establish how much of the price gap buys the equipment that matters to you.'
    }
  },
  {
    paths: ['/guides/porsche-macan-essence-20-ou-s-v6/', '/en/guides/used-petrol-porsche-macan-20-or-s-v6/'],
    group: 'occasion', intent: 'listing',
    related: ['porsche-macan-electrique-ou-essence', 'carnet-entretien-factures'],
    sources: [
      petrolMacanLaunch,
      ['Porsche · Macan S 3.0 V6, décembre 2018', 'https://newsroom.porsche.com/en/products/porsche-macan-s-v6-turbo-engine-compact-suv-power-16576.html']
    ],
    fr: {
      title: 'Macan essence d’occasion : choisir le 2.0 ou le V6 du Macan S',
      description: 'Reconnaître le Macan S 3.0 de 354 ch et le 2.9 de 380 ch, puis chiffrer le supplément face au Macan 2.0 de 265 ch.',
      lead: 'Si c’est le son et la poussée du six-cylindres qui vous attirent, commencez par le S. Si vous aimez surtout la position de conduite et le comportement du Macan, essayez d’abord le 2.0. Attention à l’année charnière 2021 : deux Macan S immatriculés cette année-là peuvent cacher des moteurs différents.',
      blocks: [
        ['354 ou 380 ch dans le Macan S ?', 'En décembre 2018, Porsche présente le S avec un V6 3.0 turbo de 260 kW, soit 354 ch. En juillet 2021, Porsche annonce le 2.9 V6 biturbo de 280 kW, 380 ch, avec premières livraisons européennes en octobre. Au même moment, le Macan d’accès passe à 195 kW, 265 ch, en quatre cylindres. Demandez la puissance en kW, la cylindrée et la fiche d’origine. Un S 354 ch immatriculé tardivement reste un 3.0. Cette vérification suffit à écarter une mauvaise référence de prix.'],
        ['Ce que coûtent 1,5 litre de plus aux 100 km', 'Porsche publiait en 2021 des plages WLTP de 10,1 à 10,7 l/100 km pour le quatre-cylindres et de 11,1 à 11,7 pour le S. Pour votre budget, partez de vos trajets et calculez deux hypothèses. À 1,85 €/l et 15 000 km/an, un écart réel de 1 l/100 km coûte 278 € par an. Avec un écart de 1,5 l, comptez 416 €. Pour un conducteur qui parcourt 5 000 km, ce second écart représente environ 139 €. La prime d’assurance ou le prochain jeu de pneus peut dépasser cette différence.'],
        ['Pourquoi deux devis d’atelier changent le classement', 'Demandez la dimension des quatre pneus, le type de freins et le détail du dernier entretien. Faites chiffrer les interventions à venir sur chaque voiture au kilométrage prévu. Deux grandes jantes optionnelles sur le 2.0 et un train avant récemment remplacé sur le S peuvent modifier le budget au premier hiver. À la visite, essayez la boîte PDK à froid puis à chaud, en marche avant et arrière. Faites expliquer et documenter tout comportement inhabituel avant un acompte.'],
        ['À quel prix acheter le V6 ?', 'Sur trois ans et 45 000 km, avec 1,5 litre d’écart aux 100 et le tarif précédent, le surcoût d’essence atteint environ 1 249 €. Si vous êtes disposé à consacrer 6 000 € de plus au plaisir du S sur la période, il reste 4 751 € de supplément à l’achat avant assurance, travaux et fiscalité. Reportez les différences de devis dans cette enveloppe. Si vous importez, obtenez d’abord le chiffrage d’immatriculation pour votre pays et votre exemplaire.']
      ],
      end: 'Indiquez à Matthieu le moteur recherché, les options et votre kilométrage annuel pour comparer deux Macan S de la bonne génération.'
    },
    en: {
      title: 'Used petrol Porsche Macan: 2.0 or Macan S V6?',
      description: 'Tell the 354 PS 3.0 Macan S from the 380 PS 2.9, then work out the premium over a 265 PS four-cylinder Macan.',
      lead: 'If you want the sound and response of a six-cylinder, start with the S. If you like the seating position and handling, drive the 2.0 first. A 2021 registration can belong to either of two distinct Macan S engines.',
      blocks: [
        ['Which Macan S has 354 or 380 PS?', 'In December 2018 Porsche launched the S with a 3.0-litre turbo V6 producing 260 kW or 354 PS. The July 2021 announcement introduced a 2.9-litre twin-turbo V6 at 280 kW or 380 PS, with European deliveries starting in October. The four-cylinder base car in that update produced 195 kW or 265 PS. Request displacement, rated power and factory specification. A late-registered 354 PS S is still the 3.0. This distinction removes many misleading price comparisons.'],
        ['Put a price on another 1.5 litres per 100 km', 'Porsche’s 2021 combined WLTP bands were 10.1–10.7 l/100 km for the four-cylinder and 11.1–11.7 for the S. Build a sensitivity test around your own routes. At €1.85/litre and 15,000 km per year, an actual 1 l/100 km gap costs about €278 annually. A 1.5-litre gap costs €416. At 5,000 km per year that second figure falls to €139. Insurance or a forthcoming set of tyres can outweigh it.'],
        ['Get two workshop quotes before choosing', 'Ask for the four tyre sizes, the brake specification and the last itemised service invoice. Price the work each example needs over your expected mileage. Large optional wheels on the 2.0 or fresh front tyres on the S could change the first winter’s budget. Try the PDK from cold and again when warm, moving forward and reversing. Have any unusual behaviour explained and documented before paying a deposit.'],
        ['Set a purchase premium you can defend', 'Over three years and 45,000 km, at the same fuel price and a 1.5 l/100 km gap, the V6 would cost about €1,249 more in petrol. If you value the extra enjoyment at €6,000 over that period, €4,751 remains for the purchase premium before differences in insurance, work and tax. Add written quotes for each example. If importing, get the registration figure for the exact car and country first.']
      ],
      end: 'Send Matthieu the engine, equipment and annual mileage in your brief so that the comparison starts with the correct Macan S generation.'
    }
  },
  {
    paths: ['/guides/porsche-macan-electrique-ou-essence/', '/en/guides/petrol-or-electric-porsche-macan/'],
    group: 'occasion', intent: 'search',
    related: ['porsche-macan-electrique-4-ou-4s-occasion', 'porsche-macan-essence-20-ou-s-v6', 'malus-porsche-occasion-importee-france'],
    sources: [petrolMacanLaunch, electricMacanLaunch],
    fr: {
      title: 'Macan électrique ou essence : combien vaut la recharge à domicile ?',
      description: 'À 15 000 km par an, comparez le Macan électrique au Macan 2.0 avec trois tarifs de recharge et calculez le surcoût d’achat acceptable.',
      lead: 'Pour départager un Macan 4 électrique et un Macan 2.0 essence, commencez par l’endroit où vous garez la voiture le soir. Dans notre exemple à 15 000 km par an, la recharge chez soi permet de consacrer environ 8 055 € de plus à l’achat sur quatre ans. Avec uniquement des bornes à 0,65 €/kWh, cette marge tombe à 1 905 €.',
      table: {after: 1, caption: 'Budget annuel d’énergie à 15 000 km, aux tarifs de l’exemple', headers: ['Voiture et mode de recharge', 'Coût aux 100 km', 'Dépense par an'], rows: [
        ['Macan 2.0 essence', '19,43 €', '2 914 €'],
        ['Macan 4, recharge à domicile', '6,00 €', '900 €'],
        ['Macan 4, 70 % domicile et 30 % public', '9,08 €', '1 361 €'],
        ['Macan 4, recharge publique', '16,25 €', '2 438 €']
      ]},
      blocks: [
        ['Mettez vos tarifs sur la même feuille', 'Pour l’exercice, retenons 10,5 l/100 km à 1,85 €/l pour le Macan essence et 25 kWh facturés pour 100 km pour le Macan 4. Ce sont des hypothèses de calcul. L’électricité coûte ici 0,24 €/kWh à domicile et 0,65 € sur borne publique, frais ramenés au kWh. La part de recharge se mesure en énergie achetée. Une grosse recharge rapide peut peser autant que plusieurs branchements chez vous. Reprenez vos factures ou les tarifs des bornes sur votre trajet.'],
        ['Combien l’électrique peut-il coûter de plus ?', 'Quatre ans à 15 000 km représentent 60 000 km. Au tarif mixte de l’exemple, l’économie d’énergie atteint 6 210 €. Si deux offres tous frais compris placent le Macan 4 à 8 000 € de plus, il reste 1 790 € à justifier sur la période. Ajoutez le devis de borne éventuelle, les deux primes d’assurance et les interventions prévues. Gardez une hypothèse de revente identique pour isoler l’effet de l’énergie, puis testez séparément deux valeurs de reprise écrites si vous en disposez.'],
        ['Le test des 250 km entre deux recharges', 'Le Macan 4 de lancement offre jusqu’à 95 kWh utilisables à neuf. Partir à 80 % et arriver à 10 % laisse environ 66,5 kWh. Pour franchir 250 km sans arrêt, votre consommation en roulant doit donc rester sous environ 26,6 kWh/100 km sur cette étape. Reprenez la capacité disponible de l’occasion et un relevé de conduite sur un parcours hivernal comparable. Ici on calcule la distance avec les kWh de la batterie. Dans le tableau de prix, on paye les kWh mesurés à la borne, pertes comprises.'],
        ['Quel Macan correspond à votre semaine ?', 'Si la voiture dort sur votre place équipée et que vos départs habituels tiennent dans l’étape ci-dessus, mettez le Macan électrique en tête de liste. Si votre parking est collectif, demandez un chiffrage d’installation et une date d’accès à la recharge. Si vous enchaînez de longues tournées imprévisibles avec uniquement des bornes publiques, chiffrez deux semaines réelles avant de signer. Un 2.0 essence déjà bien placé à l’achat peut rester le meilleur dossier.']
      ],
      end: 'Envoyez votre kilométrage, votre prix du kWh et une annonce de chaque motorisation. Ensemble, vous pourrez fixer le prix à battre pour votre Macan.'
    },
    en: {
      title: 'Petrol or electric Porsche Macan? What home charging is worth',
      description: 'Compare a used Macan 4 with a petrol Macan 2.0 at 15,000 km a year. Three charging scenarios show how much extra to pay upfront.',
      lead: 'Start with the space where the car spends the night. In our 15,000 km-a-year example, home charging leaves roughly €8,055 available for the electric car’s purchase premium over four years. Buying all the electricity at €0.65/kWh leaves €1,905.',
      table: {after: 1, caption: 'Annual energy costs at 15,000 km using the example tariffs', headers: ['Car and charging pattern', 'Cost per 100 km', 'Annual bill'], rows: [
        ['Petrol Macan 2.0', '€19.43', '€2,914'],
        ['Macan 4, all home charging', '€6.00', '€900'],
        ['Macan 4, 70% home and 30% public', '€9.08', '€1,361'],
        ['Macan 4, all public charging', '€16.25', '€2,438']
      ]},
      blocks: [
        ['Start with prices you actually pay', 'Assume the petrol car uses 10.5 l/100 km at €1.85/litre and the electric car buys 25 kWh per 100 km. These are working assumptions. Electricity in the example costs €0.24/kWh at home and €0.65 on public chargers, including fees converted to a unit price. Work out the split by energy purchased. One long rapid charge can deliver as much as several top-ups at home. Enter your own bills or prices on your usual route.'],
        ['How much more could the electric car cost?', 'Four years at 15,000 km adds up to 60,000 km. The example mixed charging pattern saves €6,210 on energy. If the electric Macan costs €8,000 more on two all-in offers, €1,790 of that premium remains over the period. Bring in charger installation, insurance and scheduled work for each car. Use equal resale assumptions to isolate the energy effect, then test separate written buyback offers if you have them.'],
        ['Can you cover the 250 km between stops?', 'The launch Macan 4 has up to 95 usable kWh when new. An 80% departure and 10% arrival reserve leave about 66.5 kWh. For a 250 km leg, driving consumption would have to remain below roughly 26.6 kWh/100 km. Use the actual car’s available capacity and a reading from a comparable winter drive. Range depends on energy drawn from the battery. The cost table uses energy billed at the charger, including losses.'],
        ['Match the Macan to a real week', 'An equipped home space and regular journeys that fit the range calculation make the electric car the first one to view. In a shared garage, get an installation quote and an expected date when you can start charging. If your weeks include unpredictable long days entirely on public chargers, price two recent weeks before committing. A keenly priced 2.0 petrol can be the better purchase for that pattern.']
      ],
      end: 'Send your mileage, electricity tariff and one listing for each powertrain to set a price ceiling for your Macan.'
    }
  },
  {
    paths: ['/guides/porsche-taycan-occasion-avant-apres-restylage/', '/en/guides/used-porsche-taycan-before-after-facelift/'],
    group: 'occasion', intent: 'listing',
    related: ['porsche-taycan-vs-audi-e-tron-gt', 'batterie-electrique-occasion'],
    sources: [
      ['Porsche · Comparaison du Taycan et de son prédécesseur, février 2024', 'https://newsroom.porsche.com/en/2024/products/porsche-the-new-taycan-35190.html'],
      ['Porsche · Température de batterie et recharge rapide', 'https://newsroom.porsche.com/en/2025/products/porsche-bev-charging-taycan-expert-kevin-giek-40956.html']
    ],
    fr: {
      title: 'Taycan d’occasion : faut-il chercher le modèle restylé en 2024 ?',
      description: 'Batterie Performance Plus, charge à froid, millésime et prix. Comment départager deux Porsche Taycan de même carrosserie et de même transmission.',
      lead: 'Pour une Taycan qui passera ses nuits branchée et ses journées en ville, le premier modèle mérite une visite. Pour enchaîner des étapes d’autoroute, le restylage annoncé en février 2024 change le temps de recharge dans des conditions précises. Une carte grise datée de 2024 ne suffit pas à savoir laquelle vous achetez.',
      blocks: [
        ['La première question au vendeur porte sur la batterie', 'Demandez la fiche de fabrication associée au VIN, la variante de carrosserie, la transmission et le nom de la batterie. La Performance Batterie Plus du modèle actualisé passe à 105 kWh bruts, contre environ 93 sur la précédente. Le badge 4S décrit une version, pas à lui seul la batterie. Comparez deux berlines aux équipements de charge identifiés. Une première immatriculation tardive peut parfaitement concerner une voiture construite avant la mise à jour.'],
        ['Pourquoi Porsche mesure 37 minutes d’un côté et 18 de l’autre', 'Dans sa comparaison constructeur, de 10 à 80 % avec une batterie à 15 °C et sur station adaptée, Porsche annonce 37 minutes sur la première génération et 18 sur le modèle revu. La puissance de pointe sur borne 800 V progresse de 270 à 320 kW. Ces 19 minutes d’écart dépendent de la température initiale et de la borne. Une borne de 150 kW ou une première Taycan déjà à sa température optimale donnent un autre résultat. Demandez comment programmer une borne rapide dans le navigateur pour préparer la batterie.'],
        ['Combien de fois l’arrêt tombe-t-il sur votre temps de conduite ?', 'Imaginons deux arrêts par déplacement, dix déplacements annuels et les 19 minutes de différence de l’essai. Le gain théorique atteint 380 minutes, soit 6 h 20 par an. Si vous déjeunez trente minutes au premier arrêt, comptez seulement les minutes qui vous forcent à attendre après le repas. À l’inverse, un arrêt entièrement évité grâce à la plus grande autonomie peut compter davantage que la seule puissance de charge. Rejouez votre trajet aller et retour avec votre réserve habituelle.'],
        ['Ce qui rend une première Taycan convaincante', 'Si vous roulez principalement à la journée, calculez le rayon nécessaire pour rentrer sans arrêt avec le chauffage et les roues de l’exemplaire. Demandez le rapport de batterie daté, les interventions effectuées, la clôture des campagnes constructeur et les conditions de garantie restantes. Faites confirmer le coût d’une inspection indépendante avant de verser un acompte. Une première génération à prix intéressant et avec le bon intérieur peut alors remplir tout votre cahier des charges.']
      ],
      end: 'Transmettez l’annonce, la batterie annoncée et votre plus long trajet régulier. Matthieu peut vérifier le millésime et chercher la bonne combinaison de carrosserie, d’intérieur et de batterie.'
    },
    en: {
      title: 'Used Porsche Taycan: is the 2024 facelift worth seeking out?',
      description: 'Compare the Performance Battery Plus, cold-battery charging and model years on two Taycans with the same body and drivetrain.',
      lead: 'An early Taycan can suit a car charged overnight and driven locally. For repeated motorway journeys, the February 2024 update changes charging time under specific conditions. A 2024 registration on its own does not identify which version is for sale.',
      blocks: [
        ['Ask about the battery first', 'Request the VIN-specific factory specification, body style, driven wheels and battery name. The updated Performance Battery Plus has 105 gross kWh, against roughly 93 in the predecessor. A 4S badge identifies a variant but cannot establish battery choice by itself. Compare two saloons with known charging equipment. An early car can have a late first-registration date.'],
        ['Why Porsche quotes 37 minutes versus 18', 'In its own comparison from 10% to 80%, with the battery at 15°C and on a suitable charger, Porsche quotes 37 minutes for the earlier Taycan and 18 for the updated one. Peak power at an 800 V station rises from 270 to 320 kW. That 19-minute difference depends on both starting temperature and the charger. A 150 kW unit or an older car already at optimum temperature changes the result. Ask the seller to demonstrate selecting a rapid charger in the navigation system for battery preparation.'],
        ['How many minutes come out of your travel time?', 'Assume two stops on each of ten trips per year, with the full 19-minute difference on each stop. That totals 380 minutes or six hours and 20 minutes per year. If you have a half-hour lunch at the first one, count only the minutes spent waiting after lunch. The extra range might also remove a stop completely. Recreate your usual outward and return journey with the reserve you want at arrival.'],
        ['What makes an earlier Taycan a good purchase?', 'If your journeys usually start and end at home, work out the range required in cold weather on the car’s actual wheels. Ask for a dated battery report, the work performed, the status of manufacturer campaigns and remaining warranty terms. Establish the price of an independent inspection before transferring a deposit. A well-priced early car with the interior you wanted may then meet the entire brief.']
      ],
      end: 'Send the listing, stated battery type and your longest regular trip. Matthieu can identify the model year and search for the right body, interior and battery.'
    }
  },
  {
    paths: ['/guides/porsche-911-carrera-991-2-ou-992-1-occasion/', '/en/guides/used-porsche-911-carrera-991-2-or-992-1/'],
    group: 'occasion', intent: 'listing',
    related: ['porsche-911-voiture-de-societe-france', 'malus-porsche-occasion-importee-france'],
    sources: [
      ['Porsche · 911 Carrera restylée, 2015', 'https://newsroom.porsche.com/en/products/porsche-911-carrera-new-2015-11366.html'],
      ['Porsche · Lancement de la 992 Carrera, 2019', 'https://newsroom.porsche.com/en/2019/products/porsche-911-carrera-coupe-cabriolet-eighth-generation-18248.html'],
      ['Centre Porsche Reims · 991 II Carrera', 'https://finder.porsche.com/fr/fr-FR/details/porsche-911-carrera-doccasion-D4WMPP?category=911-carrera-coupe&condition=used&model=911'],
      ['Centre Porsche Dijon · 992 I Carrera', 'https://finder.porsche.com/fr/fr-FR/details/porsche-911-carrera-doccasion-QOVNRW']
    ],
    fr: {
      title: 'Porsche 911 Carrera d’occasion : 991.2 ou 992.1 pour un achat plaisir ?',
      description: 'Deux Carrera PDK affichées à 95 900 et 118 900 €. Que représentent réellement les 23 000 € d’écart entre ces deux coupés ?',
      lead: 'À Reims et à Dijon, deux Carrera propulsion PDK montrent ce qu’il faut regarder avant de mettre 23 000 € de plus dans une 992.1. La puissance monte de 15 ch. Le kilométrage, les options que vous utiliserez chaque sortie et le dossier d’entretien méritent au moins autant d’attention.',
      table: {after: 1, caption: 'Prix affichés sur Porsche Finder France, relevé du 4 décembre 2026', headers: ['Exemplaire', 'Première circulation', 'Kilométrage', 'Prix affiché'], rows: [
        ['991.2 Carrera · Reims', '08/2018', '65 157 km', '95 900 €'],
        ['992.1 Carrera · Dijon', '11/2019', '27 100 km', '118 900 €']
      ]},
      blocks: [
        ['Deux Carrera de base, toutes deux biturbo', 'La 991.2 Carrera du restylage 2015 est une 3.0 biturbo de 370 ch. La 992.1 Carrera présentée en 2019 développe 385 ch avec un six-cylindres à plat 3.0 biturbo et une PDK à huit rapports. Si vous rêvez d’une Carrera atmosphérique, votre recherche porte sur une autre version. Si vous voulez une boîte manuelle, inscrivez-le dès le cahier des charges. Les deux voitures de notre relevé sont des coupés propulsion en PDK.'],
        ['Les 23 000 € achètent aussi 38 057 km de moins au compteur', 'Les deux annonces consultées portaient le label Porsche Approved. La 992 est immatriculée quinze mois plus tard et affiche 38 057 km de moins. À 7 000 km par an pendant cinq ans, les compteurs théoriques atteindraient environ 100 200 km pour la 991 et 62 100 km pour la 992. Ce calcul permet de prévoir vos échéances. Il ne suffit pas à prévoir le prix que quelqu’un acceptera de payer pour chacune dans cinq ans. Demandez les dates de couverture et les prochaines opérations prévues, même si les deux voitures sont labellisées.'],
        ['Les options à essayer sur votre propre trajet', 'Votre garage a une cassure de pente ? Porsche proposait sur la 991.2 un lift avant augmentant la garde au sol à l’avant d’environ 40 mm. Testez-le sur une voiture qui en dispose et confirmez l’équipement par son numéro de série. Pour les week-ends à deux, essayez les sièges au-delà du premier tour de pâté de maisons. Sur une 911 de collection personnelle, la bonne sellerie, les bons sièges ou l’échappement désiré peuvent justifier d’attendre un autre exemplaire de la même génération.'],
        ['Quelle génération rechercher en premier ?', 'Si vous avez aimé la 991.2 à l’essai et que vous retrouvez votre combinaison de boîte, sièges et couleur, elle libère ici 23 000 € de trésorerie à l’achat. Si l’habitacle et la PDK de la 992 vous plaisent davantage et que vous souhaitez partir d’un compteur plus bas, cherchez une deuxième 992.1 strictement comparable. Pour les deux, exigez factures datées, kilométrages successifs et état des freins et pneus. Une inspection sur pont permettra d’éclaircir une réparation ou une trace sous le bouclier avant la négociation.']
      ],
      end: 'Envoyez la Carrera que vous aimeriez garder cinq ans, avec les options que vous refuseriez de perdre. Matthieu peut chercher des offres de même génération et de même configuration.'
    },
    en: {
      title: 'Used Porsche 911 Carrera: 991.2 or 992.1 for a weekend car?',
      description: 'Two PDK Carreras advertised at €95,900 and €118,900. What does the €23,000 difference buy between these two rear-drive coupés?',
      lead: 'Two rear-drive PDK Carreras in Reims and Dijon show what to check before spending another €23,000 on a 992.1. Power rises by 15 PS. Mileage, condition and the equipment you enjoy on every drive deserve just as much attention.',
      table: {after: 1, caption: 'Asking prices on Porsche Finder France, checked on 4 December 2026', headers: ['Car', 'First registered', 'Mileage', 'Asking price'], rows: [
        ['991.2 Carrera · Reims', '08/2018', '65,157 km', '€95,900'],
        ['992.1 Carrera · Dijon', '11/2019', '27,100 km', '€118,900']
      ]},
      blocks: [
        ['Two base Carreras, both twin-turbo', 'The 2015 update introduced a 370 PS 3.0 twin-turbo flat-six in the 991.2 Carrera. The 992.1 Carrera launched in 2019 has 385 PS, a 3.0 twin-turbo flat-six and an eight-speed PDK. If you have been dreaming of a naturally aspirated Carrera, identify a different version at the outset. If you want a manual, make it an explicit requirement. The two examples here are rear-drive PDK coupés.'],
        ['The €23,000 also buys 38,057 fewer kilometres', 'Both listings carried Porsche Approved certification. The 992 was registered 15 months later and showed 38,057 fewer kilometres. At 7,000 km per year for five years the odometers would read about 100,200 and 62,100 km respectively. Use this to plan service intervals. It cannot establish the future resale price of either car. Request expiry dates and upcoming service work for both despite their common certification.'],
        ['Options to test on your own route', 'Does your garage entrance have a steep change of gradient? Porsche offered a front-axle lift on the 991.2 that raises the front by about 40 mm. Try a car with it and check the equipment against the VIN. For weekends away, spend longer than a trip around the block in the seats. Leather colour, seat shape or the sports exhaust you wanted can be a sound reason to wait for another example of the same generation.'],
        ['Which generation should come first?', 'If you enjoyed the 991.2 and find your exact trim, gearbox and colour, the Reims example releases €23,000 of cash at purchase compared with the Dijon car. If you prefer the 992 cabin and PDK and want to start at a lower mileage, find a second closely matched 992.1. On either car, request dated invoices, the mileage sequence, and brake and tyre condition. A lift inspection can clarify previous work or a scrape beneath the front bumper before negotiation.']
      ],
      end: 'Send the Carrera you would happily keep for five years and the equipment you insist on. Matthieu can look for comparable cars of the same generation.'
    }
  },
  {
    paths: ['/guides/bmw-serie-5-touring-530d-ou-530e-occasion/', '/en/guides/used-bmw-5-series-touring-530d-or-530e/'],
    group: 'occasion', intent: 'search',
    related: ['hybride-rechargeable-occasion', 'break-ou-suv-familial'],
    sources: [
      ['BMW · Catalogue Série 5 Touring G31, novembre 2021, pp. 29–30', 'https://cdn.mportal.de/CDN/pdf/G31-11-2021.pdf#page=29'],
      ['BMW · Série 5 Touring, fiche technique de novembre 2020', 'https://www.press.bmwgroup.com/deutschland/article/detail/T0317776DE/technische-daten-bmw-5er-touring-530e-und-530e-xdrive-gueltig-ab-11/2020']
    ],
    fr: {
      title: 'BMW Série 5 Touring d’occasion : 530d diesel ou 530e rechargeable ?',
      description: 'Coffre de 560 ou 430 litres, trajets électriques et coûts réels à simuler. Départagez deux breaks BMW Série 5 G31 restylés.',
      lead: 'Sur la Série 5 Touring G31 restylée, le diesel garde 130 litres de coffre de plus. L’hybride rechargeable peut coûter moins cher en énergie, à condition de vraiment rouler sur batterie. Avant de vous décider, mettez vos valises dans la 530e et comptez les kilomètres que vous pourriez électrifier chaque semaine.',
      table: {after: 2, caption: 'Exercice sur 15 000 km/an, coûts d’énergie arrondis aux hypothèses ci-dessus', headers: ['Mode d’utilisation', 'Coût annuel', 'Écart face au diesel'], rows: [
        ['530d à 6,5 l/100 km', '1 706 €', 'Référence'],
        ['530e avec 20 % des kilomètres électriques', '1 928 €', '222 € de plus'],
        ['530e avec 60 % des kilomètres électriques', '1 343 €', '363 € de moins']
      ]},
      blocks: [
        ['Les 130 litres que l’on perd au chargement', 'D’après le catalogue BMW de novembre 2021, la 530d Touring G31 offre 560 litres derrière la banquette et 1 700 sièges rabattus. Pour la 530e Touring de cette génération, comptez 430 et 1 560 litres. Sur un départ à quatre, les sièges restent en place. Chargez d’abord dans la 530e votre poussette, le grand sac et les affaires qui doivent rester sous le cache-bagages. Si votre chargement impose un coffre de toit tous les mois, cet équipement entre dans le budget et modifie aussi la consommation.'],
        ['À partir de combien de kilomètres électriques gagne-t-on ?', 'Prenons un diesel à 6,5 l/100 km et 1,75 €/l, une 530e à 8 l/100 km en mode essence à 1,85 €/l, et 22 kWh facturés pour 100 km électriques à 0,23 €/kWh. Ce sont trois hypothèses de travail. Cent kilomètres reviennent alors à 11,38 € en diesel, 14,80 € en essence ou 5,06 € en électrique. La 530e passe devant quand environ 35,2 % de la distance se fait en électrique. Sur 500 km par semaine, cela représente environ 176 km sur batterie. Identifiez les journées où la voiture pourra réellement repartir chargée.'],
        ['Le prix supplémentaire que le carburant peut rembourser', 'Avec 60 % de distance électrique et les mêmes prix, vous économisez environ 363 € par an sur l’énergie. Face à une 530e affichée 3 000 € plus cher à équipement et état équivalents, l’énergie seule mettrait plus de huit ans à absorber le supplément. Si elle est déjà moins chère et que votre chargement lui convient, l’équation s’inverse dès l’achat. Sur autoroute batterie déchargée, remplacez les 8 litres de l’exemple par votre mesure sur un trajet comparable.'],
        ['Les deux essais qui permettent de trancher', 'Sur la 530e, demandez une recharge complète, puis roulez sur votre trajet courant en notant température et kilomètres électriques parcourus avant intervention du moteur. Vérifiez le câble, le port de charge et l’historique de la batterie. Sur la 530d, essayez la voiture à froid et à chaud et faites vérifier le suivi du moteur et du système antipollution. Si vous roulez principalement sur autoroute, chargez rarement et utilisez tout le coffre, essayez la 530d en premier. Si la 530e passe le test des bagages et le seuil calculé avec vos tarifs, mettez les deux offres sur la même feuille.']
      ],
      end: 'Précisez le chargement à transporter, les kilomètres de votre semaine et vos possibilités de recharge. Matthieu peut chercher une Touring avec les sièges, la transmission et les options que vous voulez.'
    },
    en: {
      title: 'Used BMW 5 Series Touring: 530d diesel or 530e plug-in hybrid?',
      description: 'Compare 560 versus 430 litres of boot space, weekly electric mileage and running costs on two facelift G31 BMW estates.',
      lead: 'The facelift G31 530d Touring has 130 litres more boot space. The 530e can spend less on energy if you cover enough distance on battery power. Load your luggage into the plug-in first, then count the electric kilometres available in your own week.',
      table: {after: 2, caption: 'Illustrative annual energy costs over 15,000 km with the assumptions above', headers: ['Use case', 'Annual bill', 'Difference against diesel'], rows: [
        ['530d at 6.5 l/100 km', '€1,706', 'Reference'],
        ['530e with 20% electric distance', '€1,928', '€222 more'],
        ['530e with 60% electric distance', '€1,343', '€363 less']
      ]},
      blocks: [
        ['Where the 130 litres matter', 'BMW’s November 2021 brochure gives the G31 530d Touring 560 litres with the rear seats up and 1,700 with them folded. The corresponding 530e Touring figures are 430 and 1,560. A four-person trip needs the seats up. Load the pushchair, large bag and anything that must fit beneath the cover into the 530e. If you would need a roof box every month, include its price and the effect on consumption.'],
        ['How many electric kilometres change the result?', 'Assume the diesel uses 6.5 l/100 km at €1.75/litre. Assume the plug-in uses 8 l/100 km on petrol at €1.85/litre or buys 22 kWh per 100 electric kilometres at €0.23/kWh. These are working assumptions. Each 100 km costs €11.38 on diesel, €14.80 on petrol or €5.06 on electricity. The plug-in moves ahead once about 35.2% of the distance is electric. In a 500 km week that means about 176 km on the battery. List the days you can actually leave with a charge.'],
        ['What purchase premium could the fuel savings cover?', 'At 60% electric distance and the same prices, energy saves about €363 a year. A €3,000 premium for an otherwise comparable 530e would take more than eight years to earn back on energy alone. If the plug-in already costs less and accommodates your luggage, it starts ahead. For a regular motorway journey on a depleted battery, replace the example 8 l/100 km with a measurement from a comparable drive.'],
        ['Two test drives to make the decision', 'Ask to start the 530e fully charged. Take your normal route and note temperature and distance on battery before the engine runs. Inspect its charging port, cable and battery records. Drive the 530d from cold and when warm and check engine and emissions-system service history. Frequent motorway mileage, scarce charging and a full boot favour viewing the diesel first. If the plug-in passes the luggage test and the break-even point at your rates, compare the written offers side by side.']
      ],
      end: 'Describe your regular load, weekly mileage and charging access. Matthieu can look for a Touring with the seating, drivetrain and equipment you want.'
    }
  }
];
