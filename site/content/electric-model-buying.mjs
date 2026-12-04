const i4Launch = ['BMW · i4 eDrive40 & M50 (2021)', 'https://newsroom.bmwgroup.com/global/the-first-ever-bmw-i4'];
const adacSaloon = ['ADAC · i4 eDrive40 / Model 3 (2022)', 'https://www.adac.de/rund-ums-fahrzeug/autokatalog/autotest/elektroauto-vergleich-bmw-polestar-tesla/'];
const meganeCharging = ['Renault France · Mégane E-Tech, gamme et chargeurs au lancement', 'https://media.renault.com/tarifs-france-de-la-nouvelle-megane-e-tech-100-electrique/?lang=eng'];
const adacMegane = ['ADAC · Mégane EV60 220 optimum charge', 'https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/renault/renault-megane-e-tech-electric/'];

export const electricModelBuyingGuides = [
  {
    paths: ['/guides/bmw-i4-edrive40-ou-m50-occasion/', '/en/guides/used-bmw-i4-edrive40-or-m50/'],
    group: 'occasion', intent: 'search',
    related: ['bmw-i4-ou-tesla-model-3-occasion','tva-voiture-societe-belgique','prime-voiture-electrique-occasion-luxembourg'],
    sources: [i4Launch, adacSaloon],
    fr: {
      title: 'BMW i4 d’occasion, eDrive40 ou M50 pour quel conducteur ?',
      description: 'Autonomie, transmission, pneus et options de la BMW i4. Les points qui justifient une M50 ou font préférer une eDrive40.',
      lead: 'Pour les grands trajets, commencez par l’eDrive40. Pour la transmission intégrale et les reprises, essayez la M50. Dans les annonces des premières i4, le piège est de confondre une eDrive40 en finition M Sport avec la véritable M50 à deux moteurs.',
      blocks: [
        ['Ce que la M50 apporte au volant', 'Sur les modèles lancés fin 2021, l’eDrive40 développe 250 kW sur les roues arrière. La M50 entraîne les quatre roues et peut délivrer 400 kW avec le Sport Boost. BMW annonce 5,7 secondes de 0 à 100 km/h pour la première et 3,9 pour la seconde. Si ce que vous cherchez est surtout la présentation sportive avec des sièges précis, demandez la fiche d’options de l’eDrive40 M Sport avant de vous tourner vers une M50.'],
        ['Sur autoroute, regardez la taille des roues', 'Au lancement, BMW annonçait jusqu’à 590 km WLTP pour l’eDrive40 et 521 km pour la M50. Ce sont les maxima d’homologation de deux versions. Pour votre trajet, comparez les jantes et pneus réellement montés, le temps froid et l’état de la batterie. Dans son essai mixte de l’eDrive40, l’ADAC obtient environ 490 km. Pour un parcours hivernal, partez de votre consommation sur un trajet similaire et de la réserve que vous voulez garder.'],
        ['Combien le plaisir de la M50 vous coûte-t-il ?', 'Faites chiffrer assurance et remplacement des quatre pneus aux dimensions exactes de chaque offre. Pour situer le poids de l’énergie, un écart hypothétique de 3 kWh facturés aux 100 km représente 600 kWh sur 20 000 km. À 0,25 €/kWh cela fait 150 € par an, à 0,60 € sur bornes cela fait 360 €. Si les deux devis d’assurance diffèrent de 500 €, ce sont les primes qui pèseront davantage dans votre calcul.'],
        ['L’essai qui départage deux annonces', 'Prenez votre position de conduite et la même portion irrégulière sur les deux voitures. Vérifiez le confort avec les roues proposées, la caméra et le régulateur que vous utiliserez réellement. Relevez l’usure des épaules intérieures des pneus et demandez un contrôle du train roulant si elle est asymétrique. Sur le devis final, exigez la version, le jeu de roues, la liste des options importantes et l’échéance de garantie applicable à cet exemplaire.']
      ],
      end: 'Envoyez votre annonce d’i4 et les trois équipements que vous voulez retrouver. Matthieu peut chercher la même configuration et comparer les prix tous frais compris.'
    },
    en: {
      title: 'Used BMW i4 eDrive40 or M50: which one suits your driving?',
      description: 'Compare the first BMW i4 versions on range, drivetrain, wheel costs and equipment before comparing used prices.',
      lead: 'Start with the eDrive40 for long journeys. Try the M50 if all-wheel drive and acceleration are part of the attraction. An eDrive40 with the M Sport trim is easy to mistake for the twin-motor M50 in a listing.',
      blocks: [
        ['What you buy with the M50', 'On the versions launched in late 2021, the eDrive40 delivers 250 kW to its rear wheels. The M50 drives all four and delivers up to 400 kW with Sport Boost. BMW quotes 5.7 seconds from rest to 100 km/h for the former and 3.9 for the latter. If the seats and appearance matter more to you, get the eDrive40 M Sport build sheet as well. You may find exactly the interior you want there.'],
        ['What the range figure covers', 'BMW quoted launch maximums of 590 km WLTP for the eDrive40 and 521 km for the M50. These are approval figures for different variants. Check actual wheels, tyres, battery condition and the temperature on your regular route. ADAC estimated about 490 km on its mixed eDrive40 test. For a cold motorway journey, use energy consumption on a similar route and allow for the reserve you want at arrival.'],
        ['What would the M50 cost you each year?', 'Get insurance quotes and price a replacement set of tyres in the sizes actually fitted. For scale, an illustrative gap of 3 billed kWh/100 km adds 600 kWh over 20,000 km. At €0.25/kWh that costs €150 a year, rising to €360 at €0.60/kWh. A €500 difference between insurance quotes would matter more in either scenario.'],
        ['The viewing that decides it', 'Set your seat and try the same stretch of poor road in each car. Check comfort on the supplied wheels, the cameras and the cruise-control functions you need. Look at inner tyre shoulders and request a suspension and alignment check if wear is uneven. Put the version, wheel set, key options and remaining warranty for this VIN into the written comparison.']
      ],
      end: 'Send Matthieu an i4 listing and the equipment you want to keep. He can look for the same specification and compare all-in offers.'
    }
  },
  {
    paths: ['/guides/bmw-i3-94-ou-120-ah-occasion/', '/en/guides/used-bmw-i3-94-or-120-ah/'],
    group: 'occasion', intent: 'search',
    related: ['mini-cooper-electrique-f56-ou-j01','batterie-electrique-occasion'],
    sources: [
      ['BMW · i3 / i3s 94 Ah (fiche 2017)', 'https://www.press.bmwgroup.com/global/article/attachment/T0280411EN/406749/The_new_BMW_i3_LCI_BMW_i3s_Specifications.pdf'],
      ['BMW · i3 120 Ah (fiche 2018)', 'https://www.press.bmwgroup.com/deutschland/article/attachment/T0284828DE/421717']
    ],
    fr: {
      title: 'BMW i3 94 Ah ou 120 Ah d’occasion, combien de kilomètres gagnez-vous ?',
      description: 'Batterie utile, trajet d’hiver, version REx et portes arrière. Comment choisir la BMW i3 qui convient à votre quotidien.',
      lead: 'Pour un aller-retour de 125 km sans prise à destination, la différence entre les deux batteries peut décider de l’achat. Pour 45 km quotidiens avec recharge à domicile, l’état d’un bel exemplaire de 94 Ah peut compter davantage.',
      blocks: [
        ['Traduire les ampères-heures en énergie utilisable', 'Sur les citadines i3 concernées, BMW donne 27,2 kWh utilisables pour la 94 Ah et 37,9 kWh pour la 120 Ah, respectivement 33,2 et 42,2 kWh bruts. À neuf, cela représente 10,7 kWh utiles de plus. Si une annonce donne seulement « 42 kWh », faites confirmer le type de batterie et la version par le numéro de série. Demandez ensuite un bilan daté de la batterie avec la méthode de mesure.'],
        ['Le test des 125 km sans recharge', 'Prenons une consommation hivernale hypothétique de 20 kWh/100 km, un départ à 90 % et une arrivée souhaitée à 15 %. À capacité d’origine, les deux fenêtres représentent 20,4 et 28,4 kWh, soit environ 102 et 142 km. Avec 90 % de capacité restante, les mêmes hypothèses donnent environ 92 et 128 km. Pour les 125 km, la grande batterie ne conserve alors que 3 km de marge dans ce scénario. Vérifiez ce qui se passe par vent de face ou si la borne du retour est occupée.'],
        ['Faut-il aussi regarder une i3 REx ?', 'Le REx de certaines i3 utilise un petit moteur à essence pour produire de l’électricité. Demandez si l’annonce concerne une pure électrique ou un prolongateur, puis comparez documents, entretien du moteur et assurance sur cette version. Si vous devez compter dessus chaque semaine, chiffrez les pleins et faites vérifier son fonctionnement. Pour quelques longs trajets par an, comparez aussi le coût de la grande batterie avec celui d’une autre solution de transport ces jours-là.'],
        ['Essayez-la dans votre place avant de réserver', 'Les petites portes arrière s’ouvrent en sens inverse et demandent d’abord l’ouverture de la porte avant. Avec un mur d’un côté et une voiture voisine de l’autre, installez votre siège enfant ou faites monter le passager habituel. Photographiez les dimensions des pneus avant et arrière pour obtenir le prix exact du remplacement. Sur une i3 urbaine, la marge au retour, l’accès et le prix des consommables départagent souvent deux voitures de même kilométrage.']
      ]
    },
    en: {
      title: 'Used BMW i3 94 Ah vs 120 Ah: how much farther will it go?',
      description: 'Compare usable capacity, winter range, the REx option and rear-seat access before choosing an older BMW i3.',
      lead: 'A 125 km round trip without destination charging can make the battery decision for you. For 45 km a day with a home charger, a sound 94 Ah car can be the better purchase.',
      blocks: [
        ['Convert ampere-hours into usable energy', 'On these i3 hatchbacks BMW quotes 27.2 usable kWh for the 94 Ah pack and 37.9 for the 120 Ah, with gross figures of 33.2 and 42.2 kWh. That is a 10.7 kWh usable difference when new. A listing may give only the gross figure. Ask for the version confirmed against the VIN and a dated battery health assessment explaining how capacity was assessed.'],
        ['Try the 125 km winter return trip', 'Assume a winter consumption of 20 kWh/100 km, departure at 90% and a 15% arrival reserve. At original capacity, those windows provide 20.4 and 28.4 kWh, or about 102 and 142 km. At 90% remaining capacity they fall to about 92 and 128 km. The larger pack now clears your 125 km trip by just 3 km on these assumptions. Recalculate for a headwind and consider what you would do if the charger on the way home were occupied.'],
        ['When to consider a range extender', 'The REx available on some i3s uses a small petrol engine to generate electricity. Confirm which version the seller has. Compare registration details, engine maintenance and the insurance quote. If you expect to rely on the engine every week, budget for fuel and have its operation checked. For a handful of longer journeys a year, compare the cost of the larger battery with alternative transport for those dates.'],
        ['Try the car in your own parking space', 'The rear-hinged back doors require the front doors to open first. With a wall or neighbouring car close by, try installing your child seat or letting your usual passenger in. Photograph the front and rear tyre sizes and get replacement prices. The range remaining when you get home, rear access and consumables can settle the choice between two cars with similar mileages.']
      ]
    }
  },
  {
    paths: ['/guides/bmw-ix3-g08-ou-neue-klasse/', '/en/guides/bmw-ix3-g08-or-neue-klasse/'],
    group: 'occasion', intent: 'search',
    related: ['meilleur-suv-electrique','autonomie-electrique-autoroute-hiver'],
    sources: [
      ['BMW · iX3 G08, données techniques', 'https://www.press.bmwgroup.com/netherlands/article/attachment/T0339435NL/489851'],
      ['ADAC · iX3 G08 Impressive (01/2021–08/2021), données de charge', 'https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/bmw/ix3/g08/313832/'],
      ['BMW · iX3 50 xDrive, données techniques 09/2025', 'https://www.press.bmwgroup.com/global/article/attachment/T0451998EN/636975'],
      ['BMW France · Nouvelle iX3 NA5', 'https://www.bmw.fr/fr/tous-les-modeles/x-series/ix3/bmw-ix3.html']
    ],
    fr: {
      title: 'BMW iX3 d’occasion, que gagne-t-on avec la Neue Klasse ?',
      description: 'Les différences de batterie, de transmission et de recharge entre le BMW iX3 G08 et le nouveau 50 xDrive, appliquées à un trajet de 300 km.',
      lead: 'Le premier iX3 est une propulsion avec 74 kWh utiles. Le 50 xDrive de la Neue Klasse passe à deux moteurs et 108,7 kWh. L’intérêt du changement de génération se voit surtout les jours où ces 34,7 kWh supplémentaires vous évitent un arrêt.',
      table: {caption:'BMW iX3 Impressive de début 2021 et 50 xDrive Neue Klasse, données BMW et ADAC',headers:['Version','Batterie utilisable','Pic de recharge DC','Durée indiquée de 10 à 80 %'],rows:[['iX3 G08','74 kWh','150 kW','34 min'],['iX3 50 xDrive Neue Klasse','108,7 kWh','400 kW','21 min sur borne 800 V adaptée']]},
      blocks: [
        ['Identifiez d’abord la génération', 'Le premier iX3 et son restylage portent le code G08. Ils entraînent les roues arrière. La Neue Klasse porte le code NA5. La version 50 xDrive étudiée ici dispose de deux moteurs et de quatre roues motrices. Une date de première immatriculation tardive peut tout simplement signaler un ancien véhicule de stock. Demandez la désignation exacte et le numéro de série avant de rapprocher deux prix.'],
        ['Sur une étape de 300 km, le calcul change', 'Considérons une consommation hypothétique de 24 kWh/100 km au tableau de bord et une étape de 80 à 10 % entre deux bornes. Avec les capacités à neuf, le G08 dispose de 51,8 kWh dans cette fenêtre, soit environ 216 km. Le 50 xDrive en offre 76,1, soit environ 317 km. Pour 300 km dans ces conditions, le second passe directement. Le premier demandera une recharge en cours de route. Un départ à 100 %, le vent ou la capacité restante changent le résultat.'],
        ['Que valent les 400 kW sur votre itinéraire ?', 'Les durées du tableau supposent un niveau de départ, une batterie à température et une station compatibles. À domicile sur la même installation, ce pic DC n’a aucune influence. Sur autoroute, regardez la tension et la puissance des stations réellement disponibles dans votre sens de circulation. Si vous rechargez surtout au travail, notez combien de grands trajets par an bénéficieraient d’un arrêt plus court.'],
        ['Le prix supplémentaire mérite-t-il une visite ?', 'Si vous faites 60 km les jours ouvrés et prenez deux fois l’autoroute pour les vacances, faites d’abord chiffrer un bon G08 avec votre équipement. Si vous enchaînez les étapes de plus de 250 km, préparez un trajet complet avec les deux offres. Demandez l’état de batterie, les roues montées, le détail des aides à la conduite et les conditions de garantie. Un verdict de trajet détermine alors ce que vous êtes prêt à ajouter pour le 50 xDrive.']
      ]
    },
    en: {
      title: 'Used BMW iX3: what does the Neue Klasse add over the G08?',
      description: 'Compare the first iX3 with the Neue Klasse 50 xDrive on usable capacity, charging time and a regular 300 km journey.',
      lead: 'The first iX3 has rear-wheel drive and 74 usable kWh. The Neue Klasse 50 xDrive adds a second motor and raises usable capacity to 108.7 kWh. That extra 34.7 kWh matters most on journeys where it saves a stop.',
      table:{caption:'Early 2021 iX3 Impressive and Neue Klasse 50 xDrive, BMW and ADAC specifications',headers:['Version','Usable battery','DC peak','Quoted 10–80% time'],rows:[['iX3 G08','74 kWh','150 kW','34 min'],['iX3 50 xDrive Neue Klasse','108.7 kWh','400 kW','21 min on a suitable 800 V charger']]},
      blocks: [
        ['Identify the generation first', 'The original iX3 and its facelift carry the G08 code and drive the rear wheels. The Neue Klasse car is the NA5. The 50 xDrive considered here has two motors and all-wheel drive. A late first-registration date can belong to an older stock car. Ask for the full version and VIN before comparing prices.'],
        ['What changes on a 300 km leg?', 'Assume dashboard consumption of 24 kWh/100 km and a window from 80% to 10% between stops. At original capacity the G08 has 51.8 kWh in that window, good for around 216 km. The 50 xDrive has 76.1 kWh, or about 317 km. On a 300 km leg under those conditions, only the newer car makes the trip without charging. Leaving at 100%, a headwind or battery ageing changes the arithmetic.'],
        ['Will your route deliver the headline rate?', 'The quoted charging times require suitable stations, an appropriate starting charge and a battery at the right temperature. The DC peak makes no difference on the same home AC installation. On motorways, check the voltage and power available on your side of the road. If most charging happens at work, count the long trips each year where a faster stop would help.'],
        ['Decide what the premium buys', 'For a 60 km weekday commute and two holiday trips, start with a well-equipped G08. For repeated legs of more than 250 km, plan one full trip with each car. Obtain battery condition, wheel size, driver assistance equipment and written warranty terms. The difference on your regular route then gives you a reasoned ceiling for the newer car.']
      ]
    }
  },
  {
    paths: ['/guides/mercedes-cla-electrique-250-plus-350-occasion/', '/en/guides/used-electric-mercedes-cla-250-plus-350/'],
    group: 'occasion', intent: 'listing',
    related: ['bornes-recharge-type-2-ccs-ac-dc','bmw-i4-edrive40-ou-m50-occasion'],
    sources: [
      ['Mercedes-Benz France · CLA 250+ et 350 4MATIC de lancement', 'https://media.mercedes-benz.fr/la-nouvelle-mercedes-benz-cla--elegante-dynamique-intelligente-et-polyvalente/'],
      ['ADAC · Essai du CLA Coupé 250+ EQ Progressive et courbe de charge', 'https://assets.adac.de/image/upload/Autodatenbank/Autotest/at6559-mercedes-benz-cla-coupe-250plus-eq-progressive/mercedes-benz-cla-coupe-250plus-eq-progressive.pdf'],
      ['Mercedes-Benz France · Convertisseur proposé sur le CLA Shooting Brake', 'https://media.mercedes-benz.fr/polyvalent-pratique-sportif--le-tout-nouveau-cla-shooting-brake-electrique-desormais-disponible-a-la-commande/']
    ],
    fr: {
      title: 'Mercedes CLA électrique d’occasion, les vérifications avant de choisir un 250+ ou un 350',
      description: '85 kWh, 800 V, compatibilité 400 V et essai de charge. Ce qui distingue les CLA 250+ et 350 4MATIC électriques d’occasion.',
      lead: 'Le CLA 250+ et le 350 4MATIC électriques de lancement partagent une batterie de 85 kWh utiles. Avant de payer davantage pour le 350, vérifiez un équipement qui change beaucoup plus une halte sur la route : la compatibilité avec les bornes rapides 400 volts.',
      blocks: [
        ['Le 350 achète surtout de la motricité', 'Sur les berlines de lancement, Mercedes donne 200 kW pour le 250+ à propulsion et 260 kW pour le 350 4MATIC à transmission intégrale. Tous deux disposent d’une architecture 800 V et acceptent jusqu’à 320 kW sur une station compatible. Pour de grands trajets réguliers, commencez donc par rechercher un 250+ avec les sièges et les aides que vous souhaitez. Si la transmission intégrale est un critère d’achat, ciblez directement le 350 et faites chiffrer les pneus et l’assurance de cet exemplaire.'],
        ['Comment repérer une occasion incompatible avec vos bornes', 'Le 250+ Progressive essayé par l’ADAC ne pouvait pas lancer de charge rapide sur une borne DC limitée à 400 V. Mercedes a par ailleurs proposé un convertisseur DC en option sur le Shooting Brake. Une information trouvée sur le break ne suffit donc pas pour une berline donnée. Faites confirmer par Mercedes, par écrit et avec le VIN, si le convertisseur équipe cette voiture. Pour une station habituelle, vérifiez auprès de son opérateur sa plage de tension et ses connecteurs. Une photo du port CCS et le nombre de kW de la station ne répondent pas à la question.'],
        ['Combien dure une recharge compatible ?', 'Sur la berline 250+ testée, l’ADAC relève environ 21 minutes de 10 à 80 %. Pour 85 kWh à neuf, cette fenêtre représente 59,5 kWh théoriques dans la batterie. À une consommation de trajet de 20 kWh/100 km, voilà environ 298 km à reprendre avant la réserve de 10 %. Préconditionnement, météo, occupation des bornes et puissance réellement disponible changent la pause. La donnée de pic ne permet pas de diviser simplement 59,5 par 320 pour prédire sa durée.'],
        ['La vérification au premier rendez-vous', 'Choisissez sur la carte la station du trajet le plus contraignant, puis une solution de repli. Demandez au vendeur une démonstration de la planification de recharge et, si la station est décisive, une session sur ce type de matériel. Relevez l’heure, l’état de charge et la puissance affichée. Pour une voiture de démonstration, faites également préciser la date de départ de garantie et le kilométrage maximal convenu à la livraison.']
      ],
      end: 'Envoyez l’annonce du CLA et les stations que vous utilisez. Matthieu peut préciser les équipements à exiger du vendeur avant la réservation.'
    },
    en: {
      title: 'Buying a used electric Mercedes CLA 250+ or 350: check the charger first',
      description: 'Compare the electric CLA 250+ and 350 4MATIC on drivetrain, 85 kWh battery, 800 V charging and 400 V DC compatibility.',
      lead: 'The launch electric CLA 250+ and 350 4MATIC share an 85 kWh usable battery. Before paying extra for the 350, check an equipment detail that can decide whether your usual motorway stop works at all: support for 400-volt DC charging.',
      blocks: [
        ['What the 350 adds', 'Mercedes quotes 200 kW for the rear-drive launch 250+ saloon and 260 kW for the all-wheel-drive 350 4MATIC. Both have an 800 V architecture and can accept up to 320 kW from a suitable station. For regular long trips, start by finding a 250+ with the seats and assistance equipment you want. If all-wheel drive is essential, shortlist the 350 and obtain tyre and insurance quotes for that exact car.'],
        ['Will the car charge at your regular stop?', 'The 250+ Progressive saloon tested by ADAC could not fast-charge at DC stations limited to 400 V. Mercedes separately offered a DC converter as an option on the Shooting Brake. An estate specification sheet therefore cannot settle the question for a particular saloon. Have Mercedes confirm the converter against the VIN in writing. Check the connector and output voltage range of your regular station with its operator. A CCS port photograph and a large kW figure on the charger sign are insufficient evidence.'],
        ['What a compatible rapid stop looks like', 'ADAC recorded about 21 minutes from 10% to 80% on its 250+. That window on a new 85 kWh battery is a theoretical 59.5 kWh in the pack. At an assumed driving consumption of 20 kWh/100 km, it would cover about 298 km back down to a 10% reserve. Preconditioning, the weather and the power actually available affect the stop. Dividing 59.5 by the 320 kW peak would underestimate charging time.'],
        ['Use a viewing to settle the route question', 'Choose the charger on your most demanding journey and a workable alternative. Ask the seller to demonstrate charging navigation and, if essential, a session on the kind of charger you rely on. Record arrival charge, time and power shown. For a demonstrator, have the start of warranty and agreed maximum handover mileage entered in the order.']
      ],
      end: 'Send Matthieu the CLA listing and your usual chargers. Together you can specify which equipment the seller needs to confirm.'
    }
  },
  {
    paths: ['/guides/mini-cooper-electrique-f56-ou-j01/', '/en/guides/used-electric-mini-cooper-f56-or-j01/'],
    group: 'occasion', intent: 'search',
    related: ['bmw-i3-94-ou-120-ah-occasion','voiture-la-plus-economique','monaco-voiture-electrique-recharge-parking'],
    sources: [
      ['ADAC · MINI Cooper SE F56 Trim S (2020)', 'https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/mini/mini/f55-f56-f57-facelift/302080/'],
      ['MINI France · Capacités utiles des Cooper E et SE', 'https://www.mini.fr/fr_FR/home/mini-electromobility/the-electric-mini-family.html'],
      ['MINI · Cooper E et SE J01, capacités brutes et nettes, fiche p. 4', 'https://www.press.bmwgroup.com/italy/article/attachment/T0453611IT/639629']
    ],
    fr: {
      title: 'MINI électrique d’occasion, quelle Cooper pour un aller-retour de 150 km ?',
      description: 'Pourquoi deux Cooper SE affichent des autonomies différentes. Comparez les MINI F56 et J01 sur les kilomètres que votre semaine exige.',
      lead: 'Une Cooper SE de première génération et une Cooper SE plus récente portent le même nom. L’une offre 28,9 kWh utilisables, l’autre 49,2. Pour une MINI que vous comptez aussi prendre sur autoroute, demandez la génération avant de retenir un prix.',
      table: {caption:'À capacité d’origine, de 90 à 15 % avec 20 kWh/100 km au tableau de bord',headers:['MINI trois portes','Capacité utilisable','Distance dans cet exemple'],rows:[['Cooper SE F56','28,9 kWh','108 km'],['Cooper E J01','36,6 kWh','137 km'],['Cooper SE J01','49,2 kWh','185 km']]},
      blocks: [
        ['Ce que signifie le badge SE', 'Sur la F56 électrique trois portes, la mention Cooper SE correspond à la petite batterie. Sur la génération J01, la gamme comprend une Cooper E et une Cooper SE à batterie plus grande. Dans une annonce, « 135 kW » peut désigner aussi bien l’ancienne SE que la nouvelle E. Demandez le code de génération, les photos de l’habitacle et la fiche de la voiture. Le vendeur peut donner une capacité brute : 40,7 et 54,2 kWh bruts correspondent respectivement à 36,6 et 49,2 utiles sur les deux J01 de la fiche MINI.'],
        ['Quel prix donner aux kilomètres en plus ?', 'Pour le trajet de 150 km du tableau, seule la J01 SE conserve la réserve souhaitée avec les hypothèses choisies. Si le propriétaire de la J01 E peut charger pendant le rendez-vous, le résultat change : les 13 km manquants ne demandent que 2,6 kWh utiles à la consommation de l’exemple. Une borne disponible à destination peut donc faire économiser le supplément d’achat de la grande batterie. Reprenez le calcul avec la capacité restante mesurée de chaque MINI.'],
        ['La première Cooper SE peut encore être le bon achat', 'Imaginez une boucle quotidienne de 50 km, avec une place équipée où la voiture reste la nuit. Dans ce cas, même la fenêtre prudente du tableau laisse une marge à la F56 en bon état. Les critères qui reprennent du poids sont les équipements exacts, la facilité de se garer et le prix après les pneus à remplacer. Obtenez une offre pour les dimensions réellement montées et des devis d’assurance à couverture identique.'],
        ['Les détails qui se découvrent à l’essai', 'Reculez dans votre emplacement, ouvrez la grande porte et installez un passager derrière votre position de conduite. Testez le câble que vous emporterez et le type de borne dont vous dépendrez. Enfin, si la combinaison teinte, toit et intérieur fait partie de votre cahier des charges, faites inscrire ces trois éléments au bon de commande. La recherche d’une meilleure offre peut garder les trois.']
      ]
    },
    en: {
      title: 'Used electric MINI Cooper: which version can cover a 150 km return trip?',
      description: 'Compare the three-door F56 Cooper SE with the J01 Cooper E and SE using usable battery capacity and a real journey.',
      lead: 'Two used three-door electric MINIs can wear the same Cooper SE badge while offering 28.9 or 49.2 usable kWh. Get the generation first if you also want to use yours on longer journeys.',
      table: {caption:'Original capacity, from 90% to 15% at an assumed 20 kWh/100 km driving consumption',headers:['Three-door MINI','Usable capacity','Distance in this example'],rows:[['Cooper SE F56','28.9 kWh','108 km'],['Cooper E J01','36.6 kWh','137 km'],['Cooper SE J01','49.2 kWh','185 km']]},
      blocks: [
        ['Decode the SE badge', 'The electric three-door F56 Cooper SE has the smaller battery. The newer J01 comes in E and larger-battery SE versions. An advertised 135 kW can describe either the earlier SE or the newer E. Ask for the generation code, interior photos and vehicle specification. A dealer may quote gross capacity. On the J01 specification sheet, 40.7 and 54.2 gross kWh correspond to 36.6 and 49.2 usable kWh respectively.'],
        ['How much are the extra kilometres worth?', 'For the 150 km journey in the table, only the J01 SE maintains the arrival reserve on these assumptions. Add destination charging and the J01 E needs just 2.6 usable kWh for the missing 13 km. A reliable socket or charger at the appointment may save you the price premium for the larger battery. Repeat the calculation with the assessed remaining capacity on your shortlisted cars.'],
        ['Where the first Cooper SE still fits', 'For a regular 50 km loop and an equipped parking space overnight, the smaller pack in a healthy F56 leaves room under these assumptions. Your deciding factors can instead be the exact equipment, parking access and the price after upcoming tyres. Obtain a replacement quote for the fitted sizes and insurance quotations with identical coverage.'],
        ['Use the viewing for the everyday details', 'Reverse into your space, open the long door and have a rear passenger climb in with the driver’s seat set. Test the cable you would carry and the type of charge point you will use. If the combination of paint, roof and upholstery is part of the attraction, write it into the purchase brief. You can compare better offers while retaining all three.']
      ]
    }
  },
  {
    paths: ['/guides/renault-megane-e-tech-ev60-super-optimum-charge/', '/en/guides/megane-e-tech-ev60-super-or-optimum-charge/'],
    group: 'occasion', intent: 'search',
    related: ['megane-e-tech-ou-mg4-occasion','bornes-recharge-type-2-ccs-ac-dc','monaco-voiture-electrique-recharge-parking'],
    sources: [meganeCharging, adacMegane],
    fr: {
      title: 'Mégane E-Tech EV60 d’occasion, à qui sert vraiment l’Optimum Charge ?',
      description: 'Les Mégane EV60 Super Charge et Optimum Charge rechargent différemment en ville. Calculez la puissance utile à votre stationnement.',
      lead: 'Sur les premières Mégane EV60 proposées en France, « Super Charge » et « Optimum Charge » atteignent toutes deux 130 kW en courant continu. La différence décisive se trouve devant une borne de quartier de 22 kW, surtout si vous y restez peu de temps.',
      blocks: [
        ['Deux chargeurs pour la même batterie', 'La gamme française de lancement associe Super Charge à un chargeur embarqué AC de 7 kW, Optimum Charge à un AC de 22 kW. Ces appellations concernent ici les EV60. Pour une voiture plus récente ou importée, faites confirmer la puissance AC exacte par le numéro de série. Une annonce « recharge rapide 130 kW » renseigne sur le courant continu, sans préciser la vitesse au supermarché, au bureau ou à la borne municipale.'],
        ['Que récupérez-vous pendant une heure de sport ?', 'Sur une borne triphasée 22 kW disponible à pleine puissance pendant une heure, comptez au mieux 7 kWh à l’entrée du véhicule pour la Super Charge et 22 pour l’Optimum. Avec un rendement illustratif de 90 % et 18 kWh/100 km au tableau de bord, cela représente environ 35 et 110 km. Si l’installation partage sa puissance entre deux points, ou si le câble est limité, refaites le calcul avec la puissance réellement délivrée.'],
        ['Quand payer plus et quand garder la Super Charge ?', 'Si vous rechargez chaque nuit à domicile à 7 kW ou moins et prenez la borne rapide pour les vacances, cherchez d’abord l’exemplaire le mieux équipé au meilleur coût total. À l’inverse, si votre unique créneau est deux soirs d’une heure sur du 22 kW, l’Optimum pourrait restituer environ 220 km par semaine dans l’exemple, contre 70 pour la Super. Mesurez alors les visites ou les recharges rapides que vous éviteriez. Ce service concret vous donne un plafond de prix.'],
        ['La preuve à demander avant de réserver', 'Faites confirmer par écrit « EV60, chargeur AC 22 kW » si vous en dépendez. Demandez le câble triphasé adapté et une photo lisible de son marquage. Lors de l’essai, relevez la puissance pendant une session avec une batterie suffisamment déchargée sur une borne connue et libre. Un résultat modeste justifie de vérifier le câble et la puissance partagée avant de conclure à un problème sur la voiture.']
      ],
      end: 'Envoyez l’annonce de la Mégane et la puissance de votre borne habituelle. Matthieu peut vérifier le chargeur à rechercher avant de comparer les exemplaires.'
    },
    en: {
      title: 'Used Mégane E-Tech EV60: who needs the Optimum Charge version?',
      description: 'Compare Super Charge and Optimum Charge on the original French EV60 range and calculate what an hour at your regular AC point buys.',
      lead: 'The early French-market Mégane EV60 Super Charge and Optimum Charge both accept up to 130 kW on DC. The big difference shows up at a 22 kW neighbourhood AC post when you only have an hour to park.',
      blocks: [
        ['Two AC chargers for the same battery', 'The French launch specification pairs Super Charge with a 7 kW AC onboard charger and Optimum Charge with 22 kW AC. These names refer here to EV60 cars. For a newer or imported example, confirm AC power against the VIN. A listing advertising 130 kW rapid charging describes its DC capability and tells you little about charging at work or a municipal AC post.'],
        ['What can you add during an hour at the gym?', 'A three-phase 22 kW post delivering full output for an hour supplies at most 7 kWh to the Super Charge car or 22 kWh to the Optimum. Assuming illustrative 90% charging efficiency and dashboard consumption of 18 kWh/100 km, that gives about 35 or 110 km. Recalculate with the delivered power if the post shares its supply or the cable limits it.'],
        ['When to pay more for Optimum Charge', 'For overnight home charging at 7 kW or less and holiday trips using DC, start with the car that best matches your other requirements and total price. If two one-hour evenings on a 22 kW post are your only reliable slots, the Optimum could recover around 220 km a week in this example against 70 for the Super. Estimate the additional visits or rapid charges you would avoid before setting a premium.'],
        ['Evidence to request before reserving', 'If you depend on it, have “EV60 with 22 kW AC onboard charger” confirmed in writing. Check that the supplied cable supports three-phase 22 kW charging and ask for a readable photograph of its markings. On the viewing, try a known unshared post with a sufficiently discharged battery. If power looks low, check the cable and actual station output before concluding that there is a fault.']
      ],
      end: 'Send the Mégane listing and your usual charger rating. Matthieu can verify the charging specification to search for and compare offers on that basis.'
    }
  },
  {
    paths: ['/guides/bmw-i4-ou-tesla-model-3-occasion/', '/en/guides/used-bmw-i4-or-tesla-model-3/'],
    group: 'occasion', intent: 'search',
    related: ['bmw-i4-edrive40-ou-m50-occasion','mercedes-cla-electrique-250-plus-350-occasion'],
    sources: [adacSaloon,['ADAC · Tesla Model 3 propulsion de l’essai (03/2022)', 'https://www.adac.de/rund-ums-fahrzeug/autokatalog/marken-modelle/tesla/model-3/1generation/322475/']],
    fr: {
      title: 'BMW i4 eDrive40 ou Tesla Model 3 Propulsion d’occasion ?',
      description: 'Consommation mesurée, autonomie, bruit et accès au coffre. Le duel des propulsions de 2022 avec un calcul pour 20 000 km par an.',
      lead: 'Dans le même comparatif ADAC, la Tesla consomme moins et la BMW va plus loin. La raison est simple : l’i4 eDrive40 emporte davantage d’énergie. Votre choix dépend de ce qui compte le plus entre deux recharges, et de ce que vous devez glisser dans le coffre.',
      table: {caption:'Essai ADAC des propulsions de 2022, avant les restylages',headers:['Mesure','BMW i4 eDrive40','Tesla Model 3 Propulsion'],rows:[['Consommation Ecotest','19,5 kWh/100 km','16,8 kWh/100 km'],['Autonomie mixte Ecotest','490 km','415 km'],['Bruit intérieur à 130 km/h','65,6 dB(A)','68,1 dB(A)'],['Coffre en configuration normale, mesure ADAC','370 l','385 l']]},
      blocks: [
        ['Vérifiez que les annonces correspondent à ce duel', 'L’ADAC a confronté une i4 eDrive40 et une Model 3 à propulsion avant Highland. Une Model 3 Grande Autonomie à deux moteurs, une M50 ou une BMW eDrive35 constituent d’autres comparaisons. Demandez la version exacte, les roues et la date de première immatriculation. Les valeurs d’autonomie du tableau représentent un cycle mixte : elles ne prédisent pas combien de kilomètres vous ferez à 130 km/h en janvier.'],
        ['81 € ou 297 € d’écart pour le même conducteur', 'La Tesla économise 2,7 kWh facturés aux 100 km dans cet essai. À 20 000 km annuels, cela fait 540 kWh. Avec un tarif de 0,15 €/kWh à domicile, le gain atteint 81 € sur l’année. Avec une moyenne payée de 0,55 €/kWh, il monte à 297 €. Sur quatre ans à tarifs et kilométrage constants, cela représente 324 à 1 188 € dans ces deux cas. Ajoutez vos devis d’assurance, l’état des pneus et les prix d’achat avant de classer deux annonces.'],
        ['Le hayon de la BMW peut décider l’achat', 'L’ADAC mesure 15 litres supplémentaires dans le coffre de la Tesla en configuration normale. Pourtant, la BMW ouvre son hayon avec la lunette arrière, alors que la Tesla présente une ouverture de malle. Si votre poussette passe en volume mais doit être retournée à chaque chargement, les litres renseignent mal. Amenez la poussette montée, un instrument de musique ou la caisse du chien et essayez le chargement avec la banquette en place.'],
        ['Pour quel usage choisir chacune ?', 'Pour un kilométrage quotidien élevé avec de la recharge chère, essayez la Model 3 en premier. Pour une longue étape entre deux bornes et un conducteur sensible au bruit, commencez par l’i4. Testez chacune sur la même voie rapide et observez le confort, les pneus et les bruits d’air des exemplaires réels. Vérifiez enfin le transfert des services numériques et des options au prochain propriétaire : demandez une confirmation écrite de tout équipement facturé dans le prix.']
      ]
    },
    en: {
      title: 'Used BMW i4 eDrive40 vs Tesla Model 3 RWD: which fits your journeys?',
      description: 'A comparison of the 2022 rear-drive saloons using measured efficiency, range, noise, boot access and 20,000 km of electricity costs.',
      lead: 'In ADAC’s head-to-head test, the Tesla used less electricity and the BMW went farther. The i4 eDrive40 carries more energy. Choose by what matters between your charging stops and what needs to fit through the boot opening.',
      table: {caption:'ADAC comparison of pre-facelift rear-drive cars, 2022',headers:['ADAC measure','BMW i4 eDrive40','Tesla Model 3 RWD'],rows:[['Ecotest consumption','19.5 kWh/100 km','16.8 kWh/100 km'],['Mixed Ecotest range','490 km','415 km'],['Interior noise at 130 km/h','65.6 dB(A)','68.1 dB(A)'],['Boot volume in normal configuration','370 l','385 l']]},
      blocks: [
        ['Match the version before comparing prices', 'ADAC compared an i4 eDrive40 and a rear-drive Model 3 built before Highland. A dual-motor Long Range, an M50 or an eDrive35 would be a different comparison. Ask for the version, wheel sizes and first-registration date. Range in the table comes from the mixed test cycle. Use measured motorway consumption for your own route when estimating a January journey at 130 km/h.'],
        ['€81 or €297 for the same yearly mileage', 'The Tesla saved 2.7 billed kWh/100 km in this comparison. Over 20,000 km, the difference is 540 kWh. At a home rate of €0.15/kWh, this saves €81 a year. At a blended €0.55/kWh, it becomes €297. Over four years with those tariffs and distance held constant, the savings in the two scenarios total €324 and €1,188. Add the insurance quotes, tyre condition and asking prices before deciding.'],
        ['The BMW hatch can settle the choice', 'In normal configuration ADAC measured 15 more litres in the Tesla boot. The BMW lifts the rear window with its hatch, while the Tesla has a saloon boot opening. A pushchair may fit on paper but need turning or dismantling each time. Take your assembled pushchair, music case or dog crate and try loading each car with the rear seats in place.'],
        ['Where each car makes sense', 'For high daily mileage and expensive charging, try the Model 3 first. For longer gaps between chargers or sensitivity to road noise, start with the i4. Take both on the same fast road and check ride, tyres and wind noise on the actual cars. Confirm that digital services and paid features you value will transfer to the next owner, and have anything material to the price recorded in writing.']
      ]
    }
  },
  {
    paths: ['/guides/megane-e-tech-ou-mg4-occasion/', '/en/guides/used-megane-e-tech-or-mg4/'],
    group: 'occasion', intent: 'search',
    related: ['renault-megane-e-tech-ev60-super-optimum-charge','voiture-electrique-sans-garage'],
    sources: [meganeCharging, adacMegane,
      ['MG Motor Europe · MG4 Comfort et Luxury 64 kWh de lancement', 'https://www.mgmotor.eu/media-centre/press-releases/mg4-electric-celebrates-its-european-launch'],
      ['ADAC · Tableau Ecotest, Mégane EV60 (06/2022) et MG4 Luxury (02/2024)', 'https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/elektroauto/stromverbrauch-elektroautos-adac-test/']
    ],
    fr: {
      title: 'Mégane E-Tech EV60 ou MG4 Luxury 64 kWh, laquelle acheter d’occasion ?',
      description: 'Deux compactes électriques, deux usages. Comparez leurs résultats ADAC, le temps de charge au bureau et le prix à payer pour chaque exemplaire.',
      lead: 'La MG4 Luxury et la Mégane EV60 sont assez proches en efficience pour que quelques centaines d’euros à l’achat comptent davantage que plusieurs années d’électricité. En revanche, si votre place est équipée d’une borne 22 kW, la version précise de la Renault peut changer toute votre semaine.',
      blocks: [
        ['Ce que montrent les essais des deux compactes', 'Pour la Mégane EV60 220 Optimum Charge Techno, l’ADAC publie 19,2 kWh/100 km et 365 km en cycle mixte. L’Ecotest de février 2024 donne 18,3 kWh/100 km et 390 km pour la MG4 Luxury de 64 kWh. Ces deux mesures proviennent d’essais distincts du même organisme. Les 25 km d’écart sont un repère de sélection. Reprenez le calcul avec votre trajet hivernal, la taille des roues et l’état de batterie du véhicule à vendre.'],
        ['Que vaut l’écart d’efficience dans votre budget ?', 'À 15 000 km par an, la différence de 0,9 kWh/100 km représente 135 kWh. Avec un prix moyen facturé de 0,30 €/kWh, la MG économiserait environ 41 € par an, soit 162 € en quatre ans avant arrondi. Une différence de prix d’achat de 1 000 € demanderait près de 25 ans à amortir sur cette seule ligne. Comparez donc la garantie restante, les frais immédiats et les devis d’assurance de vos deux voitures. Une franchise ou un train de pneus suffit à déplacer le verdict.'],
        ['Le cas qui fait préférer la Renault', 'Sur les versions de lancement, la MG4 Luxury accepte 11 kW AC. La Mégane française Optimum Charge accepte 22 kW et la Super Charge 7 kW. Pendant une heure sur une borne 22 kW capable de fournir toute sa puissance, le plafond théorique à l’entrée est donc respectivement de 11, 22 et 7 kWh. Si cette heure au bureau est votre seule recharge, l’Optimum mérite un essai au poste habituel. Sur une installation de 7 kW, les trois voitures sont limitées par la borne.'],
        ['Le cas qui fait préférer la MG4', 'Si vous rechargez la nuit, que la MG4 Luxury convient à vos passagers et qu’elle arrive en tête sur le prix livré à état comparable, l’efficience mesurée renforce ce choix. Sur les deux voitures, essayez le siège conducteur, l’accès arrière, votre poussette et les aides à la conduite dans les bouchons. Avant de réserver, faites confirmer la version de batterie et le chargeur AC. La MG4 Standard 51 kWh de lancement et la Mégane EV40 relèvent d’un autre budget d’usage.']
      ],
      end: 'Envoyez les deux annonces et le temps dont vous disposez pour recharger. Matthieu peut vérifier les configurations et comparer leur coût d’achat.'
    },
    en: {
      title: 'Used Mégane E-Tech EV60 or MG4 Luxury 64 kWh?',
      description: 'Two electric hatchbacks compared on ADAC test results, office charging and the price difference between real cars.',
      lead: 'The MG4 Luxury and Mégane EV60 are close enough in efficiency that a few hundred euros on the purchase price can outweigh years of electricity savings. If your parking space has a 22 kW charge point, however, the precise Renault version can change your entire week.',
      blocks: [
        ['What the independent tests show', 'ADAC reports 19.2 kWh/100 km and 365 km of mixed range for its Mégane EV60 220 Optimum Charge Techno. The February 2024 Ecotest reports 18.3 kWh/100 km and 390 km for the 64 kWh MG4 Luxury. These were separate tests by the same organisation. Take the 25 km gap as a shortlist reference. Recalculate for your winter route, the wheels fitted and the condition of the used battery.'],
        ['How much does the efficiency gap save?', 'At 15,000 km a year, 0.9 kWh/100 km amounts to 135 kWh. With an average billed rate of €0.30/kWh, the MG would save about €41 a year, or €162 over four years using unrounded figures. A €1,000 purchase premium would take close to 25 years to recoup on electricity alone. Compare the remaining warranties, immediate work and insurance quotes. One set of tyres or a difference in excess can easily outweigh the energy saving.'],
        ['When the Mégane earns its place', 'The launch MG4 Luxury supports 11 kW AC. The original French Mégane Optimum Charge supports 22 kW and the Super Charge supports 7 kW. In one hour at a 22 kW post capable of providing full power, the theoretical input limits are 11, 22 and 7 kWh respectively. If this hour at work is your only chance to plug in, try an Optimum Charge on the actual post. At a 7 kW wallbox all three cars are limited by the supply.'],
        ['When the MG4 fits better', 'If you charge overnight, your passengers like the MG and the Luxury has the lower all-in price for comparable condition, its measured efficiency strengthens that choice. Test the driving seat, rear access, pushchair and low-speed driving assistance on each. Have the specific battery and AC charger confirmed before reserving. An early MG4 Standard 51 kWh or a Mégane EV40 would bring a different set of ownership figures.']
      ],
      end: 'Send both listings and the time you have for charging. Matthieu can verify the exact specifications and compare purchase costs.'
    }
  }
];
