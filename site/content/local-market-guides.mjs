export const localMarketGuides = [
  {
    paths: ['/guides/malus-porsche-occasion-importee-france/','/en/guides/french-malus-imported-used-porsche/'],
    group: 'pays', intent: 'listing',
    related: ['porsche-911-voiture-de-societe-france','cout-livre'],
    sources: [
      ['Service Public · Malus CO₂ et décote des véhicules importés','https://www.service-public.gouv.fr/particuliers/vosdroits/F35947'],
      ['Ministère de la Transition écologique · Barème 2023','https://www.ecologie.gouv.fr/actualites/changements-vigueur-1er-janvier-2023'],
      ['Service Public · Malus masse','https://www.service-public.gouv.fr/particuliers/vosdroits/F35950'],
      ['Service Public · Simulateur du coût de la carte grise','https://www.service-public.gouv.fr/simulateur/calcul/cout-certificat-immatriculation']
    ],
    fr: {
      title: 'Quel malus pour une Porsche d’occasion importée en France ?',
      description: '911 ou Macan thermique acheté à l’étranger : retrouvez le barème de départ, la décote pour ancienneté et le prix à comparer avec une occasion française.',
      lead: 'Deux 911 Carrera du même millésime peuvent afficher un bel écart de prix. Si l’une doit recevoir sa première carte grise française, demandez son certificat d’immatriculation avant de négocier. La date de première circulation et les émissions homologuées peuvent compter davantage que la remise.',
      blocks: [
        ['Les deux lignes à demander au vendeur','Demandez la date exacte de première immatriculation à l’étranger et la valeur de CO₂ homologuée de cette variante. Sur un certificat au modèle européen, cherchez B et V.7. En cas de case vide ou de doute, demandez le certificat de conformité. Une année-modèle, une date d’annonce et la valeur minimale de la brochure Porsche décrivent trois choses différentes. Pour chiffrer le malus masse éventuel, relevez aussi la masse en ordre de marche.'],
        ['Quel barème employer pour une occasion ?','Pour une première immatriculation française en 2026 d’une occasion importée, partez du régime correspondant à sa première immatriculation à l’étranger. Appliquez ensuite le coefficient de décote lié à son ancienneté. Ainsi, entre 37 et 48 mois, la décote forfaitaire sur le malus CO₂ atteint 33 %. Cela laisse 67 % de la base applicable. Entrer le barème 2026 d’une Porsche neuve fausserait le calcul pour une voiture immatriculée en 2023.'],
        ['Quand 33 % de décote laissent encore 33 500 €','Exercice pour une voiture immatriculée en 2023, réceptionnée UE, située dans la tranche WLTP supérieure à 225 g/km. Le barème 2023 atteint 50 000 € dans cette tranche. Supposons que ce montant soit bien la base applicable à votre voiture après vérification des plafonds, sans abattement particulier, et que son ancienneté soit de 40 mois. Sur la seule composante CO₂, 50 000 € × 67 % donnent 33 500 €. Si le calcul officiel pour votre VIN donne une base plus faible, appliquez la décote à cette base. Ce chiffre illustre un cas de barème et ne constitue pas un devis pour une 911 ou un Macan.'],
        ['Le prix que doit battre l’annonce étrangère','Demandez le coût de carte grise pour chaque exemplaire, avec votre département et votre situation. Le simulateur public inclut notamment taxe régionale, malus CO₂ et éventuel malus masse. Reportez son total une seule fois dans chaque colonne. Ajoutez au prix vendeur les frais propres au dossier, puis comparez deux voitures équivalentes en options, historique et état. Si l’offre étrangère reste plus intéressante, vous savez précisément jusqu’où vous pouvez monter pour la réserver.']
      ],
      end: 'Envoyez les deux annonces, la date de première circulation et la valeur V.7. Matthieu peut vérifier que les deux Porsche se comparent et préparer le coût d’achat de chaque exemplaire.'
    },
    en: {
      title: 'What French registration penalty applies to an imported used Porsche?',
      description: 'Buying a used 911 or petrol Macan abroad for French registration? Identify the original CO₂ scale, age reduction and total price to compare locally.',
      lead: 'Two Carrera listings from the same model year may be priced very differently. Before negotiating on the one that needs its first French registration, get its original registration date and certified emissions. These can outweigh the advertised discount.',
      blocks: [
        ['Ask for two entries from the documents','Request the exact first registration date abroad and the homologated CO₂ figure for this variant. Look for B and V.7 on an EU-format certificate. If an entry is missing, obtain the certificate of conformity. Model year, first registration and the lowest emissions quoted in a Porsche brochure are different inputs. Also obtain mass in running order to check any weight penalty.'],
        ['Identify the applicable scale','For an imported used car first registered in France in 2026, start with the regime for its original foreign registration date. Apply the age reduction. For example, the CO₂ penalty reduction is 33% at 37 to 48 months, leaving 67% of the applicable base. Entering the 2026 new-car scale for a car first registered in 2023 would distort the comparison.'],
        ['How a 33% reduction can still leave €33,500','Take an EU type-approved car registered in 2023 in the WLTP band above 225 g/km. The 2023 scale reaches €50,000 in this band. Suppose that base applies after checking caps, there are no individual reliefs, and the car is 40 months old. Its CO₂ component alone would be €50,000 × 67%, or €33,500. Use the actual base for your car if the official calculation gives a lower figure. This is a scale example rather than a quote for a particular Macan or 911.'],
        ['Set a price to beat before reserving','Run the French registration calculator for each car using your département and circumstances. Its total includes relevant registration charges and any CO₂ and mass penalties. Enter the total once for each vehicle. Add seller-specific fees and compare matching equipment, service history and condition. The difference is the scope you have to negotiate or fund an inspection.']
      ],
      end: 'Send the two listings, first registration date and V.7 figure so Matthieu can compare the cars and help work out a purchase ceiling for each.'
    }
  },
  {
    paths: ['/guides/taxe-mise-en-circulation-electrique-occasion-belgique/','/en/guides/belgian-registration-tax-used-electric-car/'],
    group:'pays',intent:'listing',
    related:['tva-voiture-societe-belgique','bmw-i4-edrive40-ou-m50-occasion'],
    sources:[
      ['SPW Finances · Voiture électrique','https://finances.wallonie.be/home/fiscalite/fiscalite-des-vehicules/vehicule-electrique.html'],
      ['SPW Finances · Simulateur de taxe de mise en circulation','https://finances.wallonie.be/home/fiscalite/taxe-de-mise-en-circulation.html'],
      ['Bruxelles Fiscalité · Taxes de circulation et accès à MyTax','https://be.brussels/fr/impots-financement/impots-et-taxes/taxes-de-circulation-et-autres-taxes-liees-la-mobilite/taxes-de-circulation'],
      ['Vlaamse Belastingdienst · Véhicules entièrement électriques ou à hydrogène','https://www.vlaanderen.be/belastingen-en-begroting/vlaamse-belastingen/verkeersbelastingen/voertuigen-volledig-op-elektriciteit-of-waterstof']
    ],
    fr:{
      title:'Électrique d’occasion en Belgique : quelle taxe de mise en circulation ?',
      description:'Wallonie, Bruxelles, Flandre : comment chiffrer la TMC d’une électrique d’occasion et comparer deux versions avant de signer.',
      lead:'Une i4 eDrive40 et une M50 ne doivent pas être comparées avec la taxe payée par leur ancien propriétaire. Pour un achat privé, partez de votre région de résidence, de la date à laquelle vous allez immatriculer l’auto et des données officielles de chaque version.',
      blocks:[
        ['En Wallonie, simulez chacune des deux versions','Le SPW tient compte de la puissance, de la masse maximale autorisée, de l’énergie et des émissions, avec une base dégressive liée à l’âge. Saisissez les données d’immatriculation et de conformité. La puissance de pointe écrite dans l’annonce et le poids à vide de l’essai presse peuvent différer des valeurs demandées. Enregistrez une simulation par voiture, datée du jour où vous comparez les offres.'],
        ['Séparer la taxe unique de la taxe annuelle','La TMC se paie lors de la mise en circulation concernée. La taxe de circulation revient chaque année. Pour une voiture électrique, le SPW indique une taxe annuelle de 107,18 € du 1er juillet 2026 au 30 juin 2027. Ce montant annuel n’est pas le prix d’immatriculation du véhicule. Si vous gardez la voiture quatre ans, prévoyez quatre années de taxe aux tarifs applicables et une TMC pour cette mise en circulation.'],
        ['À Bruxelles et en Flandre, changez de barème','À Bruxelles, utilisez le barème bruxellois de MyTax pour votre véhicule. En Flandre, pour une électrique pure immatriculée à partir du 1er janvier 2026, l’administration indique une BIV forfaitaire de 61,50 €. Elle distingue également les occasions réimmatriculées à partir de cette date pour la taxe annuelle. Une exonération dont bénéficiait le vendeur avant 2026 ne suffit donc pas pour établir votre budget.'],
        ['Combien le modèle supérieur vous coûte-t-il vraiment ?','Sur votre feuille de comparaison, posez le prix comptant, la TMC simulée, la taxe annuelle, puis l’assurance propre à chaque exemplaire. Exemple de méthode : un supplément d’achat de 3 000 € et 240 € de plus d’assurance par an représentent déjà 3 960 € sur quatre ans, avant l’écart de TMC, d’énergie, d’entretien et de revente. Demandez-vous ensuite ce que la version supérieure apporte à vos trajets : motricité, équipement précis ou simple préférence de conduite.']
      ],
      end:'Indiquez les deux versions, votre région d’immatriculation et les prix proposés. Matthieu peut rapprocher les offres sur une base commune avant votre essai.'
    },
    en:{
      title:'What registration tax applies to a used electric car in Belgium?',
      description:'How to estimate registration tax in Wallonia, Brussels and Flanders before buying a used electric car or choosing between two trims.',
      lead:'The tax paid by the owner of an i4 eDrive40 or M50 will not necessarily be your tax. For a private purchase, identify your region of residence, the upcoming registration date and the official data for each individual car.',
      blocks:[
        ['Run a Walloon calculation for each car','SPW takes account of power, maximum authorised mass, energy type and emissions, with an age-related base. Use registration and conformity figures. Peak output from the advertisement and the kerb weight quoted in a road test can differ from the figures requested. Save a dated result for each car.'],
        ['Separate the once-off and annual bills','TMC is due on the qualifying registration. Road tax is annual. SPW gives an annual figure of €107.18 for an electric car for the period 1 July 2026 to 30 June 2027. This is a different line from the registration tax. For four years of ownership allow for four annual bills at the applicable rates and one registration tax for this registration.'],
        ['Use the Brussels or Flemish schedule where appropriate','Brussels buyers can check their vehicle against the Brussels MyTax schedule. For a fully electric car registered from 1 January 2026 the Flemish authority quotes a flat registration tax, BIV, of €61.50. It also distinguishes used vehicles re-registered from that date for annual road tax. An exemption the seller enjoyed before 2026 does not establish your own cost.'],
        ['What is the higher specification worth over four years?','Record the cash price, calculated registration tax, annual road tax and insurance quote for each car. An illustrative €3,000 price premium and €240 extra annual insurance already add up to €3,960 over four years before tax differences, energy, maintenance and resale. Check whether the extra traction, equipment or driving feel is worth that amount to you.']
      ],
      end:'Send the two versions, prices and registration region. Matthieu can put the offers on the same footing before you travel to view either car.'
    }
  },
  {
    paths:['/guides/prime-voiture-electrique-occasion-luxembourg/','/en/guides/luxembourg-used-electric-car-subsidy/'],
    group:'pays', intent:'listing',
    related:['voiture-societe-tva-luxembourg','batterie-electrique-occasion'],
    sources:[
      ['Gouvernement du Luxembourg · Klimabonus Mobilitéit 2026–2030','https://environnement.public.lu/fr/actualites/2026/novembre-20260/klimabonus-mobiliteit-2026-2030-stabilite-et-visibilite.html'],
      ['Chambre des députés · Texte adopté, articles 2 et 6 à 8, pages 138 et 141–142','https://wdocs-pub.chd.lu/docs/compilation/docpa/pdf/8725_Dossier_Complet.pdf#page=141']
    ],
    fr:{
      title:'Prime de 1 500 € au Luxembourg : quelle électrique d’occasion y a droit ?',
      description:'Âge, immatriculations précédentes, revente et délai de demande. Comment intégrer le Klimabonus à une comparaison entre occasion locale et importée.',
      lead:'Une MINI électrique de trois ans achetée chez un professionnel luxembourgeois peut avoir été immatriculée auparavant en Allemagne. Pour la prime d’occasion de 1 500 €, l’historique de la voiture compte autant que son âge. Vérifiez-le avant de comparer les prix.',
      blocks:[
        ['Les deux questions à poser dès le premier appel','Quelle est la date de première immatriculation ? Dans quels pays la voiture a-t-elle été immatriculée ? Le régime 2026–2030 retient notamment les voitures électriques pures d’occasion âgées d’au moins trois ans à l’acquisition et uniquement immatriculées au Luxembourg. Demandez l’historique et la date exacte avant de fixer le jour de l’achat. Une annonce « origine Luxembourg » mérite une pièce à l’appui.'],
        ['Qui peut demander la prime d’occasion ?','Le texte adopté vise le propriétaire ou futur propriétaire, personne physique ou personne morale de droit privé, d’un véhicule éligible immatriculé au Luxembourg. Une vente entre membres du même ménage est exclue. La prime occasion est attribuée une seule fois par voiture ; une aide antérieure accordée pour ce véhicule neuf relève d’une autre disposition. Demandez au vendeur si une aide occasion a déjà été obtenue.'],
        ['Le calcul entre une voiture locale et une importation','Imaginons deux i4 de même version, avec le même équipement et un état de batterie comparable. Une fois tous les frais d’achat intégrés, la première revient à 32 000 € et remplit les conditions de l’aide. Son coût après obtention serait de 30 500 €. Une voiture précédemment immatriculée à l’étranger à 30 200 € tous frais compris resterait donc 300 € moins chère. À 31 200 €, c’est la voiture locale qui reprendrait 700 € d’avance. Ces montants illustrent le seuil de décision.'],
        ['Une revente rapide change le calcul','Le dispositif présenté pour les acquisitions du 1er juillet 2026 au 30 juin 2030 prévoit une durée de 24 mois : l’aide n’est pas due en cas de cession ou d’exportation dans les 24 mois suivant l’immatriculation au nom du demandeur. La demande intervient après cette immatriculation, dans un délai maximal de trois ans. Si vous pensez changer de voiture dès la saison prochaine, comparez les offres au montant que vous paierez sans l’aide.']
      ],
      end:'Envoyez l’annonce locale, son historique d’immatriculation et l’offre concurrente. Matthieu peut comparer le coût réellement engagé pour la configuration que vous recherchez.'
    },
    en:{
      title:'Which used electric cars qualify for Luxembourg’s €1,500 grant?',
      description:'Check vehicle age, registration history, the ownership period and claim deadline before comparing a local used EV with an import.',
      lead:'A three-year-old electric MINI on a Luxembourg dealer’s forecourt may have started life on German plates. For the €1,500 used-car grant, its registration history matters as much as its age. Verify both before comparing prices.',
      blocks:[
        ['Start with two questions for the seller','What was the exact first registration date? In which countries has the car been registered? The 2026–2030 scheme covers qualifying used battery-electric passenger cars at least three years old on acquisition and only ever registered in Luxembourg. Get the dates and records before agreeing a purchase date. A listing claiming local origin needs supporting documents.'],
        ['Who can apply for used-car support?','The adopted text covers owners or future owners who are individuals or private-law legal entities, with an eligible vehicle registered in Luxembourg. A sale between members of the same household is excluded. Used-car support is awarded once per vehicle. A grant awarded for the same car when new falls under a separate provision. Ask specifically whether it has received the used-car grant.'],
        ['Compare the cost of a local car with an import','Take two i4s of matching specification and battery condition. Suppose the qualifying Luxembourg example costs €32,000 all in. Once the grant is obtained, its cost is €30,500. A previously foreign-registered alternative costing €30,200 all in would still lead by €300. At €31,200 the local car would lead by €700. These are decision thresholds based on illustrative prices.'],
        ['Account for a change of plans','The scheme presented for acquisitions from 1 July 2026 to 30 June 2030 has a 24-month condition. Selling or exporting within 24 months of registration in the applicant’s name removes entitlement. Apply after registration in that name and within three years of that registration. If you expect to change cars next season, compare the amounts you will pay without the grant.']
      ],
      end:'Send the local listing, registration history and competing offer. Matthieu can put both prices on the same footing for the specification you want.'
    }
  },
  {
    paths:['/guides/monaco-voiture-electrique-recharge-parking/','/en/guides/buying-electric-car-monaco-public-charging/'],
    group:'pays',intent:'search',
    related:['renault-megane-e-tech-ev60-super-optimum-charge','voiture-occasion-societe-monaco'],
    sources:[
      ['Monaco Parkings · Stations de rechargement et carte des parcs','https://www.parkings.gouv.mc/stationner-stations-de-rechargement.html'],
      ['Monaco Parkings · Tarifs des parkings publics','https://www.parkings.gouv.mc/stationner-infos-generales-tarifs.html'],
      ['ENGIE / SMEG · Exploitation des bornes de recharge en voirie à Monaco','https://www.engie-solutions.com/fr/presse/borne-electrique-smeg-monaco']
    ],
    fr:{
      title:'Acheter une électrique à Monaco quand on recharge au parking public',
      description:'MINI, Mégane ou berline électrique d’occasion : calculez le temps de recharge dans votre parking à Monaco et la puissance AC qui justifie un supplément.',
      lead:'Vous hésitez entre deux électriques et vous stationnez à Monaco pendant vos rendez-vous. Avant de payer plus pour une grosse batterie, regardez combien de kilomètres la voiture peut récupérer pendant le temps que vous passez déjà au parking.',
      blocks:[
        ['Partez du parking où vous allez vraiment','Monaco Parkings signale des bornes de recharge gratuites dans la plupart de ses parcs et propose une carte. Relevez les conditions affichées dans votre parc, la prise, la puissance et le prix de stationnement correspondant à votre durée. Passez à l’heure de votre rendez-vous habituel, puis repérez une solution de repli. La disponibilité le mardi matin peut être très différente de celle d’un vendredi soir.'],
        ['Deux heures sur place : que récupère la voiture ?','Exemple avec une consommation de 20 kWh facturés pour 100 km, pertes incluses. Pour 180 km par semaine, il faut 36 kWh à la borne. Si votre voiture accepte 11 kW en courant alternatif et que la borne les fournit pendant deux heures, vous recevez théoriquement 22 kWh, soit 110 km. À 7,4 kW effectifs, vous recevez environ 14,8 kWh, soit 74 km. Deux passages identiques couvrent la semaine à 11 kW. À 7,4 kW, il manque 6,4 kWh. Puissance partagée, interruptions ou fin de charge peuvent allonger le temps nécessaire.'],
        ['L’option qui mérite une vérification sur l’annonce','Sur une compacte ou une berline d’occasion, identifiez le chargeur embarqué AC par le VIN ou la fiche d’origine. Un très beau chiffre en recharge rapide DC sur autoroute ne vous indique pas ce que vous recevrez pendant ces deux heures de stationnement. Essayez l’exemplaire à la borne que vous comptez utiliser, batterie suffisamment déchargée. Le ticket de la session vous donne une mesure utile : kWh réellement délivrés divisés par heures branchées.'],
        ['L’électricité et la place sont deux dépenses distinctes','Si vous deviez déjà payer le parking pour votre rendez-vous, comptez uniquement le temps supplémentaire causé par la recharge. Si vous faites un détour exprès, comptez tout le stationnement et le déplacement. Une voiture équipée d’un chargeur plus rapide devient intéressante si elle vous évite ces retours. Si vous rechargez longtemps la nuit dans votre propre box, refaites le calcul avant de payer un supplément pour l’option.']
      ],
      end:'Précisez le parking que vous utilisez, la durée habituelle et les modèles envisagés. Matthieu peut chercher la version équipée pour votre semaine.'
    },
    en:{
      title:'Buying a used electric car in Monaco when you charge in public car parks',
      description:'Comparing a MINI, Mégane or electric saloon? Work out the AC power and charging time you need at the Monaco car park you already use.',
      lead:'If you already park in Monaco during regular appointments, compare the kilometres each car can recover in that time. The onboard charger may prove more valuable than a bigger battery.',
      blocks:[
        ['Start with the car park you use','Monaco Parkings lists free charging points in most of its car parks and provides a map. Check the connector, power, posted terms and parking tariff for your intended duration. Visit at the time of a normal appointment and identify a backup. Availability on a Tuesday morning can differ from Friday evening.'],
        ['What can you recover in two hours?','Assume billed energy consumption of 20 kWh/100 km including charging losses. A 180 km week needs 36 kWh at the charger. At a sustained 11 kW AC accepted by the car, two hours theoretically deliver 22 kWh or 110 km. At an effective 7.4 kW you get 14.8 kWh or 74 km. Two such stops cover the week at 11 kW. At 7.4 kW you are 6.4 kWh short. Power sharing, interruptions and tapering can extend the time needed.'],
        ['Check the onboard charger on the actual listing','Use the VIN or original build sheet to establish the car’s onboard AC charger. A motorway DC peak gives you little information about a two-hour AC parking stop. Try the individual car on the charge point you expect to use, with enough empty battery capacity. Divide billed kWh by hours connected to find its effective average power.'],
        ['Separate energy from parking','If you would pay for the parking anyway, count only the extra time the charging session creates. If you visit the car park solely to charge, count the whole parking bill and the trip. A faster onboard charger earns its premium when it saves those visits. If you park overnight in your own garage, rerun the comparison before paying extra for it.']
      ],
      end:'Tell Matthieu which car park you use, how long you stay and the models on your list. He can look for the specification that matches your week.'
    }
  }
];
