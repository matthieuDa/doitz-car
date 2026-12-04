const histovec = ['HistoVec · Historique officiel en France', 'https://histovec.interieur.gouv.fr/histovec/accueil'];
const usedCar = ['DGCCRF · Achat d’un véhicule d’occasion', 'https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/achat-dun-vehicule-doccasion-quelles-sont-les-obligations-du-vendeur'];

export const decisions = [
  {
    paths: ['/guides/negocier-une-voiture/', '/en/guides/negotiate-a-car-price/'], intent: 'listing',
    sources: [usedCar],
    fr: {
      title: 'Négocier une voiture d’occasion quand on veut cet exemplaire précis',
      lead: 'Comment faire une offre crédible sur la voiture que vous avez choisie ? Préparez deux chiffres avant d’appeler le vendeur. Le premier justifie votre proposition. Le second vous indique quand arrêter.',
      blocks: [
        ['Combien vaut cet exemplaire pour vous ?', 'Retrouvez deux ou trois voitures avec le même moteur, la même boîte et vos options indispensables. Gardez les annonces datées et appelez pour confirmer le prix réellement proposé. Une remise conditionnée à une reprise ou à un financement vaut uniquement si vous acceptez aussi ce contrat. Si la configuration est rare, élargissez le territoire de recherche en gardant les critères.'],
        ['Séparer une remise défendable de votre plafond', 'Imaginons une offre comparable livrée à 33 000 €. Pour la voiture convoitée, vous avez un devis de 800 € pour les pneus à remplacer et 1 200 € de frais propres à cette opération. À état et garantie comparables, 31 000 € vendeur vous met à égalité. Ce chiffre donne votre limite économique. Vous pouvez faire une première offre inférieure et expliquer les deux postes avec les devis en main.'],
        ['Le vendeur préfère faire les travaux lui-même', 'S’il propose quatre pneus neufs, faites préciser leur référence, leur dimension, la date de montage et l’inclusion du montage dans le prix signé. Retirez alors les 800 € de votre calcul. Pour une révision, demandez le détail des opérations et la facture qui suivra la voiture. Une intervention vérifiable peut faire aboutir l’achat même si le chiffre sur l’annonce bouge peu.'],
        ['Une phrase pour obtenir une réponse exploitable', '« Je souhaite acheter cet exemplaire. Compte tenu du devis de pneus et du coût pour l’avoir immatriculé, je vous propose X €, sous réserve de l’inspection convenue. Pouvez-vous me confirmer le prix final, le kilométrage et les travaux inclus par écrit ? » Si le vendeur dépasse votre plafond, conservez cette offre comme référence pour chercher le même véhicule ailleurs.']
      ],
      end: 'Envoyez l’annonce et l’offre concurrente à Matthieu. Vous pourrez identifier ensemble le prix auquel cet exemplaire devient intéressant.'
    },
    en: {
      title: 'How to negotiate on the exact used car you want',
      lead: 'Before you call, work out what supports your opening offer and what would make you walk away. The two numbers serve different purposes.',
      blocks: [
        ['Find out what the same car would cost', 'Find two or three cars with the same engine, transmission and essential equipment. Save dated listings and call to confirm the price you could actually pay. A discount tied to finance or a trade-in only counts if you also want that agreement. For a rare specification, widen the search area while keeping the brief.'],
        ['Put a figure on your ceiling', 'Suppose an equivalent, delivered car costs €33,000. The car you prefer needs €800 of tyres and comes with €1,200 of additional transaction costs. With equivalent condition and cover otherwise, €31,000 to the seller leaves you level with the alternative. That is your ceiling. A lower opening offer supported by written quotes gives the seller something specific to consider.'],
        ['If the seller offers to do the work', 'For a set of tyres, agree on the make, size, fitting date and fitted price in writing. Then remove the €800 from your budget. For a service, specify the operations and ask for the invoice to go with the car. Such an agreement can make the purchase work at the existing asking price.'],
        ['Ask for an offer you can act on', '“I want to buy this car. Given the tyre quote and registration costs, I can offer €X subject to the inspection we discussed. Can you confirm the mileage, final price and agreed work in writing?” If the seller’s figure exceeds your ceiling, keep the offer as a benchmark for your next enquiry.']
      ],
      end: 'Send Matthieu the advertised car and its closest equivalent to discuss what price would make it worth pursuing.'
    }
  },
  {
    paths: ['/guides/choisir-plateforme-annonces/', '/en/guides/compare-listing-platforms/'], intent: 'listing',
    fr: {
      title: 'mobile.de ou AutoScout24 pour trouver une configuration rare ?',
      lead: 'Cherchez sur les deux avec les mêmes critères. Leur intérêt se mesure au nombre de voitures différentes, disponibles et conformes à votre demande. Voici comment passer d’une page de résultats à une vraie sélection.',
      blocks: [
        ['Commencer par ce que les deux sites savent bien filtrer', 'Fixez génération, moteur, boîte, carrosserie et année. Faites ensuite une recherche avec l’option indispensable, puis une seconde sans cocher cette case, en cherchant son nom dans le descriptif. Une annonce rédigée dans une autre langue ou saisie avec un équipement oublié peut ainsi réapparaître. Confirmez l’option sur la voiture avant de l’ajouter à votre sélection.'],
        ['Transformer les annonces en nombre de voitures', 'Sur une même ligne, notez vendeur, kilométrage, couleur, intérieur, jantes et référence de stock. Une auto photographiée sur le même parking avec les mêmes marques d’usure est probablement un doublon. Une différence de prix peut venir des conditions de vente. Demandez la référence ou le VIN pour trancher avant de compter deux offres.'],
        ['Obtenir le prix que vous pourrez signer', 'Demandez au vendeur un prix au comptant, toutes taxes applicables à votre situation comprises, et sans reprise. Faites préciser les éventuels frais de préparation, le délai de disponibilité et les documents remis pour l’immatriculation. Une annonce à 39 900 € avec remise liée à un financement ne permet pas de classer cette voiture devant une offre ferme à 40 400 €.'],
        ['Quand élargir aux vendeurs et aux enchères ?', 'Si les résultats se résument à la même voiture publiée plusieurs fois, il est temps de changer de canal. Un vendeur peut avoir une reprise à venir ou un véhicule encore en préparation. Aux enchères, demandez le rapport de condition, les frais acheteur et les conditions d’inspection. Comparez alors ces candidats au prix livré de l’auto déjà documentée.']
      ], end: 'Donnez à Matthieu l’annonce la plus proche de votre cahier des charges et désignez l’option qui manque. C’est le point de départ d’une recherche ciblée.'
    },
    en: {
      title: 'How to find a rare specification on mobile.de and AutoScout24',
      lead: 'The useful number is how many distinct, available cars meet your brief. Run comparable searches, remove duplicate vehicles and ask for a price you can sign.',
      blocks: [
        ['Start with reliable filters', 'Set generation, engine, transmission, body and model year first. Run one search with your essential option checked and another with the box empty and the option name in the description. This can surface an incomplete listing or local equipment name. Confirm the option on the actual vehicle before shortlisting it.'],
        ['Count cars across listings', 'On one line record the seller, mileage, paint, interior, wheels and stock reference. Matching wear marks and photos in the same car park suggest a duplicate. Different asking prices can reflect different sale conditions. Request the stock number or VIN before counting the second offer.'],
        ['Get a price for your purchase', 'Request the cash price including the taxes applicable to you and without a trade-in. Ask about preparation charges, availability and registration documents. A €39,900 advertised figure conditional on dealer finance cannot yet be ranked against an unconditional €40,400 offer.'],
        ['Look beyond the two platforms', 'If every result points to the same car, try a dealer expecting a part-exchange or preparing a car for sale. At auction, check the condition report, buyer’s fees and inspection arrangements. Compare the resulting delivered costs with the documented car already on your list.']
      ], end: 'Send Matthieu the closest listing and identify the option that is missing. He can search for the specification you intended.'
    }
  },
  {
    paths: ['/guides/kilometrage-occasion/', '/en/guides/used-car-mileage/'], intent: 'listing',
    sources: [histovec, ['Car-Pass · Historique en Belgique', 'https://www.car-pass.be/fr/particuliers/je-veux-acheter-une-occasion']],
    fr: {
      title: 'Combien payer de plus pour une occasion à 60 000 km plutôt qu’à 100 000 ?',
      lead: 'Le faible kilométrage mérite un supplément si vous en retrouvez la valeur dans l’état, l’entretien à venir ou la revente. Deux calculs et quelques factures permettent de décider combien payer pour les kilomètres en moins.',
      blocks: [
        ['Regarder d’abord votre compteur à la revente', 'Avec 15 000 km par an pendant quatre ans, les deux voitures afficheront environ 120 000 et 160 000 km à leur revente. Cherchez aujourd’hui des exemplaires de la même génération dans ces tranches et d’un âge proche de celui qu’auront vos voitures. Leur écart de prix demandé donne un ordre de grandeur à tester. Ces annonces actuelles ne fixent aucun prix futur.'],
        ['Donner un prix aux 40 000 km d’écart', 'Exemple de décision. La moins kilométrée coûte 3 500 € de plus, livrée. Sur vos quatre prochaines années, vous avez identifié 1 200 € d’entretien supplémentaire sur l’autre exemplaire. Il reste 2 300 € à retrouver dans la valeur de revente ou dans des avantages vérifiables de la première. Si l’écart de revente que vous jugez plausible est inférieur, la voiture à 100 000 km mérite l’inspection.'],
        ['Lire les opérations qui tombent pendant votre détention', 'Demandez au réseau de la marque le plan lié à la motorisation et au numéro de série. Positionnez chaque échéance en date et en kilomètres, puis pointez les factures. Une voiture à 100 000 km avec une opération coûteuse déjà facturée peut avoir moins de dépenses imminentes qu’une sœur moins roulée. Sur une électrique, notez aussi le kilométrage et la date de fin de la garantie batterie de cet exemplaire.'],
        ['Un compteur faible demande aussi des preuves', 'Reconstituez la chronologie des relevés. Pour un véhicule français, le propriétaire peut partager son rapport HistoVec. En Belgique, consultez le Car-Pass. Une période sans document peut correspondre à une immobilisation ou à un séjour dans un autre pays. Demandez les pièces couvrant cet intervalle et prévoyez un contrôle de l’état actuel avant de payer la prime du faible kilométrage.']
      ], end: 'Avec les deux compteurs, les prix et votre kilométrage annuel, Matthieu peut repérer les factures qui feront la différence.'
    },
    en: {
      title: 'How much more is a used car with 60,000 km worth than one with 100,000?',
      lead: 'A lower odometer reading deserves a premium when you can recover it in condition, maintenance or resale. Start at the mileage you expect to reach when you sell.',
      blocks: [
        ['Estimate both odometer readings at resale', 'Driving 15,000 km a year for four years puts these cars at about 120,000 and 160,000 km. Look for current cars of the same generation at those mileages and close to the age yours will be. Use the spread in asking prices to test your assumptions about future resale.'],
        ['Price the 40,000 km gap', 'In an illustrative comparison, the lower-mileage car costs €3,500 more delivered. The other car has €1,200 of additional scheduled maintenance over your ownership. That leaves €2,300 to recover from resale or documented advantages of the first car. If your expected resale difference is smaller, inspect the 100,000 km example.'],
        ['Map maintenance onto your ownership', 'Ask the brand for the schedule specific to the engine and VIN. Plot the operations by date and mileage, then match the invoices. A high-mileage car with an expensive service already done can require less immediate spending. On an EV, check the remaining time and mileage under that car’s battery warranty.'],
        ['Verify a low reading too', 'Build a timeline from inspection and service records. A French owner can share an HistoVec report. In Belgium ask for the Car-Pass. A gap might cover a period stored off road or registered elsewhere. Seek supporting records and an inspection before paying the low-mileage premium.']
      ], end: 'Share the two prices and odometer readings, plus your annual mileage, to discuss the service records that could decide the purchase.'
    }
  },
  {
    paths: ['/guides/courtier-mandataire-concessionnaire/', '/en/guides/broker-agent-or-dealer/'], intent: 'search',
    sources: [usedCar],
    fr: {
      title: 'Faut-il acheter sa voiture chez un concessionnaire ou passer par un courtier ?',
      lead: 'Prenez le devis et le bon de commande. Vous devez pouvoir identifier le vendeur du véhicule, celui qui touche les honoraires et votre interlocuteur en cas de défaut. Voici comment choisir la formule qui sert votre projet.',
      blocks: [
        ['Si la voiture existe déjà dans le stock', 'Un concessionnaire peut vous faire essayer l’exemplaire, présenter son historique et proposer une reprise. Demandez un prix sans reprise, puis la valeur de reprise séparément. Cela permet de comparer avec une offre extérieure, y compris si vous choisissez finalement le concessionnaire pour la proximité de son atelier ou la rapidité de mise à disposition.'],
        ['Si vous cherchez une combinaison précise', 'Un professionnel mandaté peut, selon le mandat, rechercher, négocier ou effectuer certaines démarches en votre nom. Avec Doitz, décrivez la version, les options impératives et le budget. Matthieu explore les annonces, les offres encore hors marché et les enchères. Une fois la voiture retenue, il s’occupe de la vérification, de l’achat, de l’importation et de l’immatriculation dans le périmètre convenu.'],
        ['Relire le devis avant de confier la recherche', 'Qui peut engager un achat ? À quel moment les honoraires deviennent-ils dus ? Le transport figure-t-il dans le forfait ? Quel document recevrez-vous pour chaque paiement ? Faites préciser comment vous validez l’exemplaire et ce qui se passe si son inspection révèle une différence avec le descriptif. Le titre commercial du professionnel ne répond à aucune de ces questions.'],
        ['Se projeter après la remise des clés', 'Imaginez une panne six semaines plus tard. Qui reçoit votre demande, qui autorise la réparation et où la voiture doit-elle être présentée ? Le vendeur contractuel et le garant d’une couverture commerciale peuvent être deux entités différentes. Gardez le bon de commande, les conditions de garantie et le rapport d’état avec les coordonnées de chacun.']
      ], end: 'Apportez votre offre directe au premier échange. Matthieu peut vous dire ce qui est déjà pris en charge et ce qu’il chercherait pour vous.'
    },
    en: {
      title: 'Should you buy through a dealer, a broker or a buying agent?',
      lead: 'Read the quote alongside the order form. Identify the vehicle seller, the recipient of any fee and the contact for a fault after delivery. Then compare what each route actually buys.',
      blocks: [
        ['When a dealer already has the car', 'A dealer may offer a test drive, a part-exchange and local workshop access. Ask for the purchase price without a trade-in, then request the separate trade-in valuation. This gives you a fair comparison even if you ultimately choose the dealer for the workshop or delivery date.'],
        ['When you need a specific combination', 'A buying mandate can authorise search, negotiation or agreed purchasing steps. With Doitz, specify the version, must-have equipment and budget. Matthieu searches listings, unadvertised stock and auctions. Once you approve the car, he handles the agreed checks, purchase, import and registration.'],
        ['Read what the mandate allows', 'Who can commit to buying the car? When does the fee fall due? Does the package include transport? Which document covers each payment? Ask how to approve the exact car and what happens if inspection finds a difference from the description. Get these answers in writing.'],
        ['Imagine a fault six weeks later', 'Who takes your call, who authorises a repair and where must you present the car? The vehicle seller and a commercial warranty provider may be separate entities. Keep the order, warranty terms, condition report and contact details for both.']
      ], end: 'Bring the dealer’s offer to your first call. Matthieu can identify what it already covers and what he would look for on your behalf.'
    }
  },
  {
    paths: ['/guides/choisir-une-motorisation/', '/en/guides/choose-a-powertrain/'], intent: 'search',
    sources: [['Commission européenne · Consommation des hybrides rechargeables en usage réel', 'https://climate.ec.europa.eu/news-other-reads/news/first-commission-report-real-world-co2-emissions-cars-and-vans-using-data-board-fuel-consumption-2024-03-18_en']],
    fr: {
      title: 'Quel moteur choisir selon vos trajets et le prix de votre recharge ?',
      lead: 'À 15 000 km par an, l’accès à une prise chez soi peut changer le résultat autant que le choix du moteur. Comparez essence, diesel, hybride et électrique sur vos kilomètres de ville et d’autoroute, puis calculez le temps nécessaire pour récupérer un éventuel surcoût à l’achat.',
      blocks: [
        ['Calculer une semaine de ville et une semaine de route', 'Prenez deux semaines représentatives et séparez les kilomètres urbains, routiers et autoroutiers. Pour chaque voiture candidate, relevez une consommation mesurée sur ces usages. Une hybride sans prise mérite un essai sur votre boucle urbaine. Pour le diesel, souvent envisagé sur longue distance, vérifiez que le gain de carburant compense le supplément à l’achat et l’entretien prévu sur la durée de détention.'],
        ['Mettre une valeur sur votre accès à la recharge', 'Prenons une essence à 6 L/100 km et un carburant à 1,80 €/L. Le trajet coûte 10,80 € aux 100 km. Une électrique à 19 kWh/100 km mesurés à la prise revient à 4,18 € à 0,22 €/kWh ou 11,40 € à 0,60 €/kWh. Son point d’égalité pour l’énergie seule est proche de 0,57 €/kWh. Ajoutez les éventuels frais de session, d’abonnement ou de stationnement.'],
        ['Le surcoût à l’achat se rembourse-t-il à temps ?', 'À 15 000 km par an, l’écart entre 10,80 € et 4,18 € représente 993 € sur une année. Avec un surcoût initial de 3 000 €, il faudrait un peu plus de trois ans sur l’énergie seule. Si vos trajets impliquent des bornes rapides, recalculez un prix moyen pondéré par les kWh achetés sur chaque réseau. Ajoutez ensuite assurance, borne éventuelle, entretien et valeur de revente.'],
        ['À quel kilométrage un diesel rattrape-t-il une essence ?', 'Supposons deux occasions équivalentes. Le diesel à 5 L/100 km et 1,70 €/L de gazole coûte 8,50 € aux 100 km. Face à l’essence de l’exemple, il économise 2,30 € aux 100 km. Avec un prix d’achat supérieur de 2 300 € et des frais d’entretien identiques, il revient à égalité après 100 000 km. Une grosse révision à votre charge sur l’un des modèles ou une valeur de revente différente déplace ce seuil.'],
        ['L’hybride rechargeable dépend des jours où vous la branchez', 'Pour les semaines ordinaires, comptez les kilomètres réellement couverts en électrique entre deux charges. Pour les vacances, cherchez une consommation mesurée batterie déchargée. Le suivi européen de voitures rechargeables immatriculées en 2021 a relevé des émissions réelles moyennes 3,5 fois supérieures à l’homologation. Ce constat documente l’importance de la fréquence de recharge. Il ne chiffre pas la consommation de votre modèle.']
      ], end: 'Apportez votre kilométrage, votre tarif de recharge et les deux motorisations qui vous tentent. Vous pourrez choisir celle à rechercher en priorité.'
    },
    en: {
      title: 'Which powertrain makes sense for your routes and charging price?',
      lead: 'Annual mileage tells only part of the story. Your usual routes and where you can plug in determine whether a powertrain’s advantages will pay back during your ownership.',
      blocks: [
        ['Separate town driving from motorway days', 'Choose two representative weeks and count town, open-road and motorway kilometres. Seek consumption measurements for each candidate in those conditions. Test a conventional hybrid on your urban loop. For a diesel covering long distances, check whether fuel savings cover the purchase premium and scheduled maintenance over your intended ownership.'],
        ['Work out what your charging access is worth', 'In an illustrative comparison, a petrol car using 6 L/100 km at €1.80/L costs €10.80 per 100 km. An EV taking 19 kWh/100 km at the plug costs €4.18 at €0.22/kWh or €11.40 at €0.60/kWh. Energy alone breaks even near €0.57/kWh. Include any subscription, parking or session charges.'],
        ['Find the payback period', 'At 15,000 km a year the gap between €10.80 and €4.18 saves €993 annually. A €3,000 upfront premium takes just over three years to recover on energy alone. If you also use rapid chargers, weight your price by the energy bought at each tariff. Then add insurance, home charging installation, maintenance and resale.'],
        ['When does a diesel recover its purchase premium?', 'Suppose an equivalent diesel uses 5 L/100 km at €1.70/L. Its fuel costs €8.50 per 100 km, saving €2.30 against the petrol car in this example. With a €2,300 higher purchase price and identical maintenance costs, it takes 100,000 km to break even. An expensive service due during ownership or a difference in resale value shifts the threshold.'],
        ['A plug-in hybrid depends on charging frequency', 'Estimate your ordinary kilometres between charges, then check fuel consumption with a depleted battery for holidays. EU monitoring of plug-in hybrids first registered in 2021 found average real-world CO₂ emissions 3.5 times their type-approval values. This illustrates the importance of charging behaviour. Use measurements on your chosen model for your own figures.']
      ], end: 'Bring your mileage, charging tariff and two preferred powertrains to decide which car to search for first.'
    }
  }
];
