const frenchVat = ['BOFiP · Véhicules ouvrant droit à déduction, § 20 à 40 et 110 à 180', 'https://bofip.impots.gouv.fr/bofip/1192-PGP.html/identifiant=BOI-TVA-DED-30-30-20-20250723'];
const margin = ['BOFiP · Facturation par un revendeur sous le régime de la marge', 'https://bofip.impots.gouv.fr/bofip/1296-PGP.html/identifiant=BOI-TVA-SECT-90-80-20220216'];
const employeeVat = ['BOFiP · Rescrit sur la mise à disposition de véhicules aux salariés', 'https://bofip.impots.gouv.fr/bofip/14347-PGP.html/identifiant=BOI-RES-TVA-000161-20250430'];
const annualTaxes = ['DGFiP · Taxes annuelles sur les véhicules de tourisme, fiche 2857 millésime 2026', 'https://www.impots.gouv.fr/sites/default/files/formulaires/2857-fc-sd/2026/2857-fc-sd_5595.pdf'];

export const professionalPurchaseGuides = [
  {
    paths: ['/guides/porsche-911-voiture-de-societe-france/', '/en/guides/porsche-911-company-car-france/'],
    group: 'pros', intent: 'search',
    related: ['porsche-911-carrera-991-2-ou-992-1-occasion', 'malus-porsche-occasion-importee-france', 'tva-recuperable-voiture-occasion-france'],
    sources: [
      ['Légifrance · CGI, article 39, 4, plafond des amortissements', 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000053542680/2026-09-13'],
      ['Légifrance · Arrêté du 25 février 2025, article 3, avantage en nature', 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000051254024'],
      frenchVat, employeeVat, annualTaxes
    ],
    fr: {
      title: 'Acheter une Porsche 911 en société ou en nom propre en France ?',
      description: 'Une 911 à 100 000 € passée au crible de l’amortissement, de la TVA et de l’usage privé. Les chiffres à demander avant de choisir qui achète.',
      lead: 'Votre société peut financer une 911 sans pour autant déduire fiscalement son prix entier. Avant de choisir le nom sur la facture, mettez face à face deux simulations sur la même Carrera, pendant la même durée et avec les mêmes trajets.',
      blocks: [
        ['Ce que deviennent 100 000 € dans les comptes', 'Prenons une société française à l’IS exerçant une activité de conseil et une 911 d’occasion à 100 000 € TTC. Supposons un véhicule de tourisme relevant du WLTP avec plus de 160 g/km, acquis aujourd’hui. Dans ce cas courant, le plafond fiscal d’amortissement est de 9 900 €. Avec un amortissement comptable linéaire sur cinq ans, sans valeur résiduelle dans l’exemple, une année pleine représente 20 000 € comptables. Seuls 1 980 € sont fiscalement admis au titre de cet amortissement, soit une réintégration de 18 020 €. Vérifiez le CO₂ en V.7 et le régime applicable au millésime. Une 911 plus ancienne peut relever d’une autre grille.'],
        ['Quelle TVA et quelles taxes mettre dans le budget ?', 'Une 911 de direction achetée par ce cabinet pour son propre usage est normalement exclue de la récupération de TVA à l’achat. Une location longue durée comporte également une fraction de loyers fiscalement non déductible quand le plafond s’applique. Demandez-la au bailleur. Faites chiffrer séparément les taxes annuelles sur le CO₂ et les polluants ainsi que l’immatriculation, particulièrement pour un exemplaire importé. La fiscalité d’un transporteur de voyageurs ou d’un loueur répond à d’autres conditions.'],
        ['Le coût de pouvoir repartir avec la voiture le week-end', 'Pour un salarié ou dirigeant assimilé salarié relevant du régime visé par l’arrêté, une mise à disposition permanente autorisant un usage privé entraîne un avantage en nature. Exemple au forfait pour une voiture achetée, mise à disposition depuis le 1er février 2025, âgée de plus de cinq ans, sans carburant privé payé par l’employeur. Sur 100 000 € d’achat, la base annuelle est de 10 000 €. C’est une base sociale, distincte du montant de cotisations ou d’impôt finalement payé. Faites aussi étudier la méthode aux dépenses réelles si le kilométrage privé est faible.'],
        ['Le devis qui permet de choisir le propriétaire', 'Côté société, demandez à votre comptable une projection avec trésorerie mobilisée, impôt, usage privé, taxes annuelles et revente. Côté personnel, intégrez le coût pour disposer des fonds à titre personnel, les déplacements professionnels réellement justifiés et la revente au même horizon. Pour une Carrera S précise, conservez la même boîte, les mêmes options et le même état dans les deux colonnes. Si la société finance une voiture majoritairement de loisir, faites documenter son intérêt pour l’entreprise avant toute commande.']
      ],
      end: 'Envoyez la version, la première immatriculation, le prix et la répartition prévue des kilomètres. Matthieu peut chercher la bonne 911 pendant que votre expert-comptable valide le mode d’acquisition.'
    },
    en: {
      title: 'Should you buy a Porsche 911 personally or through a French company?',
      description: 'Work through a €100,000 used 911, including French depreciation limits, private use and VAT, before choosing who should buy it.',
      lead: 'A business can fund a 911 even when only a small fraction of its price qualifies for tax depreciation. Run both ownership options on the same Carrera, over the same period and for the same trips.',
      blocks: [
        ['What happens to €100,000 in the accounts?', 'Consider a French corporation-tax-paying consultancy buying a €100,000 used 911. Assume WLTP registration, emissions over 160 g/km and a purchase today. The French tax depreciation ceiling in this case is €9,900. If the company uses straight-line depreciation over five years with no residual value in the illustration, a full year produces €20,000 of book depreciation. Tax depreciation is limited to €1,980, leaving €18,020 to add back. Check field V.7 and the emissions regime applicable to this specific car. Older cars may fall under a different scale.'],
        ['Allow for VAT, annual taxes and registration', 'A passenger 911 bought by this consultancy for its own use generally carries blocked purchase VAT. A long lease can also include a non-deductible share of rentals when the ceiling applies. Request the figure from the lessor. Price annual CO₂ and pollutant taxes and registration separately, especially for an imported example. Passenger carriers and car-rental businesses have different eligibility conditions.'],
        ['What weekend access can cost', 'If an employee or executive treated as an employee under the relevant rules has ongoing private access to the car, a benefit in kind arises. Suppose an employer-owned 911 is made available on or after 1 February 2025, is over five years old and the employer does not pay for private fuel. The flat-rate annual benefit on €100,000 is €10,000. That is a contribution assessment base. The final tax and social charges depend on the person concerned. An actual-cost assessment may be worth modelling where private mileage is small.'],
        ['Get two quotes for the same ownership period', 'For the company case include tied-up cash, corporation tax, the private benefit, recurring taxes and sale proceeds. For personal ownership include the cost of obtaining funds personally, properly documented business travel and resale on the same date. Keep gearbox, options and condition identical across both calculations. Document the commercial reason for the purchase if a leisure-oriented car would be financed by the business.']
      ],
      end: 'Share the version, first registration, price and expected mileage split. Matthieu can source the specified 911 while your accountant validates ownership.'
    }
  },
  {
    paths: ['/guides/tva-recuperable-voiture-occasion-france/', '/en/guides/reclaim-vat-used-company-car-france/'],
    group: 'pros', intent: 'listing',
    related: ['mercedes-vito-mixto-tva', 'taxi-occasion-tva-sur-marge'],
    sources: [frenchVat, margin, employeeVat],
    fr: {
      title: 'TVA récupérable sur une voiture d’occasion en France : comment vérifier l’annonce ?',
      description: 'Voiture électrique de direction, fourgon, taxi ou facture sur marge. Trois questions pour savoir quel montant comparer sur une occasion.',
      lead: 'Une annonce à 36 000 € TTC dont 6 000 € de TVA peut représenter un coût d’achat de 30 000 € pour une entreprise, et de 36 000 € pour une autre. Il faut trois réponses avant d’écrire le montant HT dans votre budget.',
      blocks: [
        ['1. Que pourra réellement facturer le vendeur ?', 'Demandez un projet de facture au nom de votre entreprise, avec le VIN et le régime de vente. Dans un achat intérieur soumis au régime normal, le document distingue le prix hors taxe et la TVA. Une vente par un particulier ne facture aucune TVA. Chez un professionnel au régime de la marge, la TVA sur sa marge ne figure pas séparément sur votre facture. Diviser le prix affiché par 1,20 dans ces deux derniers cas fabriquerait une économie inexistante.'],
        ['2. Quel véhicule achetez-vous et pour quelle activité ?', 'En France, une voiture conçue pour transporter des personnes ou à usage mixte est en principe exclue de la déduction à l’achat. Cela concerne aussi une BMW i4 électrique utilisée par un cabinet pour ses rendez-vous. Un fourgon de marchandises peut ouvrir droit à déduction, sous les conditions ordinaires. Un taxi dédié au transport public de voyageurs relève d’une exception. Identifiez la catégorie, la carrosserie, les rangées de sièges possibles et l’affectation exacte avant de traiter la ligne TVA.'],
        ['3. Votre entreprise a-t-elle un droit à déduction ?', 'Une activité en franchise en base n’exerce généralement pas ce droit. Si l’entreprise a des opérations ouvrant droit et d’autres qui n’y ouvrent pas, ou un usage partiellement extérieur à l’activité, faites déterminer son coefficient applicable. Un cas particulier existe pour une mise à disposition permanente d’un salarié, prévue dès l’achat avec une contrepartie contractuelle. Le rescrit du 30 avril 2025 en précise les conditions et le traitement de la prestation. Une simple ligne d’avantage en nature sur un bulletin ne suffit pas à établir ce montage.'],
        ['Le document à obtenir avant de comparer deux prix', 'Prenez deux fourgons identiques. Le premier coûte 36 000 € TTC, dont 6 000 € de TVA au régime normal. Le second coûte 32 500 € sur marge. Avec un droit intégral, le premier revient à 30 000 € hors autres frais et gagne de 2 500 €. Avec un droit nul, le second passe devant de 3 500 €. Faites confirmer au vendeur le régime écrit et à votre comptable le montant effectivement récupérable. Faites apparaître transport et formalités sur des lignes séparées.']
      ]
    },
    en: {
      title: 'Can a French business reclaim VAT on this used vehicle listing?',
      description: 'Check the seller’s invoice, vehicle classification and your business’s deduction rights before budgeting a used car net of VAT.',
      lead: 'A €36,000 vehicle with €6,000 of itemised French VAT can cost one business €30,000 and another €36,000. Establish three things before putting the net price in your budget.',
      blocks: [
        ['What kind of invoice will the seller issue?', 'Request a draft invoice naming your company and the VIN. On an ordinary domestic sale under standard VAT rules it should show the net price and tax separately. A private seller charges no VAT. Under a dealer’s margin scheme the tax on the dealer’s margin is not stated separately on your invoice. Dividing either price by 1.20 would invent a saving.'],
        ['Which vehicle and for which activity?', 'Passenger and mixed-use vehicles are generally blocked for French purchase VAT. That includes an electric BMW i4 a consultancy uses for client visits. A goods van can qualify under the ordinary conditions, and a taxi dedicated to public passenger transport can fall within an exception. Establish the registered category, body type, possible seat rows and actual intended use before valuing a VAT line.'],
        ['Does your business have a right to deduct?', 'A business under the French small-business VAT exemption generally cannot deduct input VAT. Businesses with mixed eligible and ineligible activities, or partly non-business use, should have their applicable deduction calculated. A different case is a car intended from purchase for permanent supply to an employee for agreed consideration. A ruling dated 30 April 2025 sets out the conditions and VAT on the supply. A payroll benefit alone does not establish such an arrangement.'],
        ['Put competing listings on the same basis', 'Take identical vans costing €36,000 with €6,000 of normal VAT or €32,500 under the margin scheme. With full entitlement the first costs €30,000 before other charges and wins by €2,500. With no entitlement the margin-scheme car wins by €3,500. Obtain the actual invoice terms from the seller and the recoverable amount from your accountant. Add transport and registration as separate items.']
      ]
    }
  },
  {
    paths: ['/guides/mercedes-vito-mixto-tva/', '/en/guides/mercedes-vito-mixto-vat-france/'],
    group: 'pros', intent: 'listing',
    related: ['tva-recuperable-voiture-occasion-france', 'vito-tourer-classe-v-vtc'],
    sources: [frenchVat, annualTaxes, ['Mercedes-Benz · Vito et configurations de la gamme', 'https://media.mercedes-benz.fr/nouveaux-vito-et-evito-tourer--plus-defficience-et-dattractivite-pour-lutilitaire-moyen-volume-a-letoile/']],
    fr: {
      title: 'Peut-on récupérer la TVA sur un Mercedes Vito Mixto d’occasion en France ?',
      description: 'Le cas français d’un Vito à cabine approfondie. Vérifiez la carrosserie, les points d’ancrage, la facture et la charge utile avant de faire votre offre.',
      lead: 'Pour emmener une équipe sur chantier avec son matériel, un Vito Mixto peut cumuler une deuxième rangée et une TVA d’achat déductible. Deux Vito portant le même nom dans une annonce peuvent pourtant aboutir à deux résultats différents.',
      table: {
        after: 2, caption: "Trois fiches possibles en France, hors exception propre à l’activité",
        headers: ["Ce que révèle le dossier", "Conséquence pour la TVA d’achat"],
        rows: [
          ["N1 camionnette, deux rangs possibles, sans ancrages accessibles pour un troisième", "Déduction envisageable sur facture normale selon le droit de l’entreprise"],
          ["N1 camionnette avec un troisième rang facilement réinstallable", "Exclusion selon le critère des rangs"],
          ["Classe V de direction M1 de tourisme", "Exclusion de principe pour cette affectation"]
        ]
      },
      blocks: [
        ['Demandez la carte grise et une photo du plancher', 'Repérez la catégorie européenne en J et la carrosserie en J.2. Prenons un véritable N1 de carrosserie camionnette, sans aménagement habitable. D’après le BOFiP, le critère du nombre de rangs fait entrer cette carrosserie dans l’exclusion de TVA à partir de trois rangs. Deux rangs peuvent donc convenir. Le seuil tombe à deux rangs pour les pick-up BE et les camions hors route qui portent N1G en J et BA en J.2. Les véritables strapontins d’appoint relèvent d’un décompte distinct : vérifiez la nature des sièges. « CTTE » en J.1 ou « utilitaire cinq places » dans le titre ne suffisent pas à déterminer le résultat.'],
        ['La banquette retirée qui change tout', 'Le BOFiP compte aussi les places que l’on peut remettre par une manipulation aisée. Un troisième rang absent de la photo reste pertinent si ses ancrages sont accessibles. Demandez la documentation constructeur correspondant au VIN, des vues du plancher derrière le second rang et les justificatifs d’une transformation éventuelle. Un cache que l’on retire avec un outil courant ne neutralise pas les ancrages au sens de la doctrine. Un Classe V de tourisme M1 relève en principe de l’exclusion, sauf activité ou disposition particulière.'],
        ['La différence en euros, à équipement égal', 'Supposons un Mixto à 42 000 € TTC, dont 7 000 € de TVA, vendu en France au régime normal. Si la classification convient et que votre activité ouvre intégralement droit à déduction, le coût d’acquisition après récupération est de 35 000 € hors autres frais. Un exemplaire comparable vendu sur marge à 38 500 € coûterait alors 3 500 € de plus. Si les conditions échouent, reprenez la comparaison au TTC. Calculez séparément les taxes annuelles sur les véhicules de tourisme, qui ont leur propre définition fiscale.'],
        ['Un Mixto qui fonctionne vraiment avec l’équipe à bord', 'Pesez les personnes, les outils, les étagères et l’attelage dans votre budget de charge utile. Vérifiez la masse admissible de la version et les dimensions de l’espace derrière la cloison. À l’essai, installez l’équipe puis chargez le plus grand équipement réellement transporté. Un Vito à six places dont le coffre ne reçoit pas vos caisses oblige à utiliser un deuxième véhicule. Faites inscrire le nombre de sièges livrés, les équipements et l’identification exacte sur l’offre.']
      ]
    },
    en: {
      title: 'Used Mercedes Vito Mixto in France: can two rows still qualify for VAT recovery?',
      description: 'A crew van’s body code, seat-mounting points and invoice can decide whether a French business can recover €7,000 on a €42,000 purchase.',
      lead: 'A crew carrying people and tools can find a Vito Mixto with two rows and deductible purchase VAT. The name on the tailgate leaves several important details unresolved.',
      table: {
        after: 2, caption: "Three French registration files before activity-specific exceptions",
        headers: ["Vehicle evidence", "Purchase VAT treatment"],
        rows: [
          ["N1 van body, two possible rows and no accessible mounts for a third", "Potential deduction on a standard invoice, subject to the business’s rights"],
          ["N1 van body with a readily refittable third row", "Blocked under the seating test"],
          ["M1 passenger V-Class for ordinary executive use", "Generally blocked for this use"]
        ]
      },
      blocks: [
        ['Request the registration document and a floor photograph', 'Check European category J and body code J.2. Take an actual N1 goods van with van bodywork and no motorhome accommodation. French guidance applies the seating-row exclusion to that body style from three rows, so two rows can qualify. For BE pick-ups and off-road trucks coded N1G in J and BA in J.2, the threshold is two rows. Check whether a folding seat qualifies as an occasional-use jump seat under the guidance. A French CTTE entry or five-seat commercial description alone cannot decide the case.'],
        ['Why a missing rear bench still matters', 'French guidance also considers seats readily refitted to accessible anchorages. An absent third row can still count. Obtain the VIN-specific factory documentation, a photograph behind row two and approval records for any conversion. Covers removable with common tools do not establish that the fittings are inaccessible. A passenger M1 V-Class is generally blocked unless a specific use or provision qualifies.'],
        ['Put €42,000 into context', 'Suppose a French standard-VAT invoice for €42,000 includes €7,000 VAT. If the model qualifies and your business can fully recover the tax, it costs €35,000 before other fees. A comparable €38,500 margin-scheme van then costs €3,500 more. If the conditions fail, repeat the comparison gross. Assess annual French passenger-vehicle taxes separately using their own definition.'],
        ['Try the load space with the crew on board', 'Allow for passengers, tools, racking and towbar in the payload. Check the actual version’s permitted mass and measure the space behind the partition. Seat the crew and try loading the largest item they routinely carry. A six-seat van that needs a second vehicle for the tool cases changes the economics. Record supplied seats, equipment and exact vehicle identification on the offer.']
      ]
    }
  },
  {
    paths: ['/guides/taxi-occasion-tva-sur-marge/', '/en/guides/used-taxi-margin-scheme-vat-france/'],
    group: 'pros', intent: 'listing',
    related: ['vito-tourer-classe-v-vtc', 'tva-recuperable-voiture-occasion-france'],
    sources: [frenchVat, margin],
    fr: {
      title: 'Taxi d’occasion : à quel prix une voiture vendue sur marge devient-elle intéressante ?',
      description: 'Pour un taxi en France, comparez une facture avec TVA et une offre sur marge, puis valorisez équipement, immobilisation et jours de travail.',
      lead: 'Vous hésitez entre un véhicule à 36 000 € avec TVA et son équivalent vendu sur marge à 31 200 €. Pour un taxi français disposant d’un droit intégral, le premier est moins cher de 1 200 €. Encore faut-il pouvoir le mettre au travail dans les mêmes conditions.',
      blocks: [
        ['Qui peut récupérer la TVA d’une voiture de tourisme ?', 'Le BOFiP prévoit l’exception pour les entreprises dont le véhicule est effectivement et exclusivement affecté au transport public de voyageurs. Vérifiez que vous êtes redevable de TVA avec droit à déduction et que l’affectation correspond à votre exploitation. La voiture personnelle du dirigeant ou un véhicule utilisé uniquement pour les besoins internes du transporteur se traite autrement. Un usage familial habituel le week-end mérite une validation avant de budgéter la déduction.'],
        ['Trouvez le prix plafond de l’offre sur marge', 'Reprenons une vente intérieure française. Le devis à 36 000 € TTC détaille 30 000 € HT et 6 000 € de TVA. L’offre à 31 200 € indique le régime de la marge des biens d’occasion. Avec un droit intégral, tout prix sur marge inférieur à 30 000 € gagne sur l’achat seul à état et garantie égaux. Un vendeur particulier se compare aussi au montant réellement payé. Exigez le projet de facture de chaque professionnel avant de négocier.'],
        ['Combien valent cinq jours sans course ?', 'Prenez votre marge quotidienne après les coûts variables économisés quand vous ne roulez pas. À 180 € de marge par jour dans notre hypothèse, cinq jours pour préparer le véhicule représentent 900 €. Si le modèle à 30 000 € nets exige en plus 700 € d’équipement et que l’autre est prêt pour les mêmes courses, son coût de mise en service grimpe à 31 600 €. L’offre sur marge à 31 200 € repasse devant de 400 €. Vérifiez le coût de transfert ou de contrôle du matériel avec votre installateur et les conditions locales d’exploitation.'],
        ['Pour une électrique, testez la journée de pointe', 'Notez les kilomètres d’approche autant que les kilomètres facturés. Une journée de 300 km à 22 kWh/100 km au compteur demande 66 kWh de traction avant toute marge. Repérez la recharge possible pendant une attente ou une pause réelle et ajoutez les pertes pour budgéter l’énergie achetée. Une borne qui impose de quitter la file d’attente peut coûter davantage en courses perdues qu’en électricité. Comparez alors deux occasions sur la marge d’une semaine réellement exploitable.']
      ]
    },
    en: {
      title: 'Buying a used taxi in France: when is a margin-scheme car the better deal?',
      description: 'Compare itemised VAT with a margin-scheme taxi, allowing for fitting costs and working days lost before the first fare.',
      lead: 'A €36,000 vehicle carrying itemised VAT can beat a comparable €31,200 margin-scheme offer by €1,200 for a French taxi with full deduction rights. The version that can start earning sooner may still win.',
      blocks: [
        ['Which taxi purchases can qualify?', 'French guidance provides an exception where an undertaking actually uses the vehicle exclusively for public passenger transport. Verify that your VAT status allows deduction and that the use fits the rule. A director’s personal car or a vehicle serving the operator’s internal needs is a different case. Have regular family use checked before assuming a deduction.'],
        ['Find the break-even margin-scheme price', 'Take a domestic French sale. The €36,000 listing comes with €30,000 net and €6,000 VAT. The other dealer invoices €31,200 under the used-goods margin scheme. With full recovery, any margin price under €30,000 beats the first offer on purchase alone, assuming comparable condition and warranty. A private sale is assessed at the price actually paid too. Request the draft invoices before negotiating.'],
        ['What are five working days worth?', 'Use daily contribution after the variable costs you avoid while idle. At an illustrative €180 per day, five days of preparation cost €900. If the €30,000-net car also needs €700 of equipment and the other car can start the same work immediately, the first costs €31,600 to bring into service. The €31,200 margin listing now wins by €400. Obtain a fitter’s quote and check local operating requirements.'],
        ['Test the busiest day if considering an EV', 'Count unpaid positioning mileage as well as paid trips. A 300 km day at 22 kWh/100 km on the dashboard needs 66 kWh of traction energy before a reserve. Find a workable charging slot and include losses when budgeting billed electricity. A charger that takes you away from the rank can cost more in lost fares than in electricity. Compare the cars over a working week you can actually operate.']
      ]
    }
  },
  {
    paths: ['/guides/vito-tourer-classe-v-vtc/', '/en/guides/vito-tourer-vs-v-class-chauffeur/'],
    group: 'pros', intent: 'search',
    related: ['taxi-occasion-tva-sur-marge', 'mercedes-vito-mixto-tva'],
    sources: [
      ['Mercedes-Benz · Classe V restylé, dimensions et dispositions de sièges', 'https://media.mercedes-benz.fr/download/9c1a4058-1f88-40e7-ab19-2e506ed1e0cb/cp-theneweqvandv-class-fr.pdf'],
      ['Mercedes-Benz · Versions du Vito et du Vito Tourer', 'https://media.mercedes-benz.fr/nouveaux-vito-et-evito-tourer--plus-defficience-et-dattractivite-pour-lutilitaire-moyen-volume-a-letoile/'],
      ['Service Public Entreprendre · Caractéristiques des véhicules de VTC en France', 'https://entreprendre.service-public.gouv.fr/vosdroits/F31027']
    ],
    fr: {
      title: 'Mercedes Vito Tourer ou Classe V d’occasion pour un taxi ou un VTC ?',
      description: 'Transferts aéroport, service chauffeur, voyages d’affaires. Testez sièges et bagages, puis calculez quelles courses paient le supplément du Classe V.',
      lead: 'Pour six passagers avec six grandes valises à l’aéroport, il faut du coffre derrière le dernier rang. Pour deux dirigeants qui veulent travailler à bord, il faut deux vraies places confortables. Le meilleur Mercedes d’occasion dépend de la course que vous facturez.',
      blocks: [
        ['Comptez les passagers payants, puis ouvrez le coffre', 'Le nombre de places S.1 sur le certificat comprend le conducteur. Un van homologué pour sept places peut donc accueillir six clients, à condition que ces six sièges soient fournis et installés. Demandez une photo de face de chaque rangée et une mesure de profondeur du coffre avec les dossiers en position de voyage. Apportez les valises de votre transfert type. Conservez un accès praticable à la dernière rangée et vérifiez la charge utile disponible avec occupants et bagages.'],
        ['Quand la carrosserie extra-longue rend une course possible', 'Pour le Classe V restylé présenté en 2023, Mercedes indique trois longueurs de 4,895 m, 5,140 m et 5,370 m. Passer du long à l’extra-long ajoute 23 cm de longueur extérieure. Mesurez ce que cela donne derrière les sièges de l’exemplaire et contrôlez si le hayon s’ouvre sur votre emplacement habituel. Sur un Vito Tourer, demandez la longueur et la configuration exactes. La mention XL d’une annonce ne garantit ni la présence du dernier siège ni le volume réellement utilisable.'],
        ['À combien de courses le Classe V paie-t-il son supplément ?', 'Imaginons deux vans comparables en entretien, coût fiscal et revente, avec 9 000 € de plus à l’achat pour le Classe V. Votre grille client vous laisse 18 € de marge supplémentaire sur chaque course premium après commission et frais variables. Il faut 500 courses éligibles pour absorber l’écart. À dix par mois, comptez 50 mois. Si vos contrats rémunèrent tous les vans au même tarif, c’est le nombre de courses supplémentaires effectivement accessibles qui doit financer le surcoût.'],
        ['L’essai à faire comme chauffeur et comme passager', 'Commencez par le Vito Tourer si vos contrats reposent sur le volume et les rotations. Essayez le Classe V si des clients paient le confort : montez à l’arrière, faites fonctionner la climatisation de rang deux, testez la porte coulissante, l’éclairage, les prises et le bruit à vitesse stabilisée. Pour exploiter un VTC diesel en France, vérifiez entre autres le plafond d’ancienneté de sept ans hors véhicule de collection. Un millésime de six ans peut vous laisser beaucoup moins de temps d’exploitation que prévu. Pour un taxi, contrôlez les exigences du ressort et de votre contrat.']
      ],
      end: 'Indiquez le nombre de passagers, la taille des bagages, votre place de garage et les catégories de courses visées. Matthieu peut chercher précisément la longueur et l’aménagement qui rapportent sur votre activité.'
    },
    en: {
      title: 'Used Mercedes Vito Tourer or V-Class for a taxi or private-hire business?',
      description: 'Assess used Mercedes vans against real passenger loads, airport luggage, working life and the premium you can earn per trip.',
      lead: 'Six airport passengers with six suitcases need boot space behind the last row. Two executives working during the journey need good individual seats. Start with the service customers pay you for.',
      blocks: [
        ['Count fare-paying seats and then open the boot', 'Field S.1 includes the driver. A seven-seat van therefore carries up to six customers, provided those six seats are supplied and installed. Request photographs of each row and a boot-depth measurement with seats upright in their travelling positions. Try the cases typical of your transfers. Keep access to the last row and check the permitted load with passengers and luggage.'],
        ['When an extra-long body earns the fare', 'For the facelifted V-Class presented in 2023 Mercedes lists lengths of 4.895, 5.140 and 5.370 metres. Long to extra-long adds 23 cm externally. Measure the effect behind the actual seats, then check tailgate clearance at your normal parking space. For a Vito Tourer verify both body length and layout. XL in a listing tells you little about missing seats or usable boot space.'],
        ['How many premium trips repay the V-Class?', 'Suppose maintenance, tax and resale are equal and the V-Class carries a €9,000 purchase premium. Your premium rate produces an extra €18 of contribution per eligible fare after commissions and variable costs. Break-even takes 500 such fares, or 50 months at ten a month. If contracts pay one rate for every van, look instead at additional bookings the specific configuration can actually win.'],
        ['Road-test both ends of the vehicle', 'Start with the Vito Tourer if your contracts prioritise volume and turnaround. Try the V-Class when clients pay for comfort. Sit in row two, try the climate system, sliding door, lighting and charging points and listen at cruising speed. For diesel private-hire operation in France, check the seven-year age limit among the applicable conditions, except for qualifying historic vehicles. A six-year-old van may leave a short commercial window. Taxi requirements also depend on licensing area and contract.']
      ],
      end: 'Tell Matthieu your passenger count, luggage load, garage clearance and contract category. He can target the body length and interior that earn their place in your business.'
    }
  },
  {
    paths: ['/guides/tva-voiture-societe-belgique/', '/en/guides/company-car-vat-belgium/'],
    group: 'pros', intent: 'listing',
    related: ['tva-recuperable-voiture-occasion-france', 'voiture-societe-tva-luxembourg'],
    sources: [
      ['SPF Finances · Mémento fiscal, limitation de la déduction TVA sur les voitures', 'https://finance.belgium.be/sites/default/files/Statistieken_SD/FM_MF_TS_StM/MF2021_V01_complet.pdf'],
      ['Sénat de Belgique · Réponse ministérielle sur l’article 45, § 2, du Code de la TVA', 'https://senate.be/www/?MIcolObj=pdf&MInamObj=pdfid&MItabObj=pdf&MItypeObj=application%2Fpdf&MIvalObj=33576825#page=72'],
      ['SPF Finances · Régime de la marge sur les biens d’occasion', 'https://finances.belgium.be/fr/entreprises/tva/assujettissement_a_la_tva/regime_imposition_de_la_marge']
    ],
    fr: {
      title: 'Voiture de société en Belgique : combien de TVA récupérez-vous sur l’occasion ?',
      description: 'Comparez une BMW i4 vendue avec TVA et une annonce sur marge en Belgique. Calculez le prix qui fait basculer le choix selon votre utilisation professionnelle.',
      lead: 'Pour une société belge qui achète une voiture de tourisme ordinaire, « TVA déductible » ne veut généralement pas dire récupérer les 21 %. Sur deux i4 identiques, quelques points d’utilisation professionnelle peuvent inverser le classement.',
      table: {
        after: 2, caption: "Deux exemplaires identiques en Belgique, hors immatriculation et transport",
        headers: ["TVA effectivement récupérée", "Offre normale à 48 400 € TTC", "Offre sur marge à 45 000 €"],
        rows: [
          ["35 % de la taxe", "45 460 € supportés", "45 000 € supportés"],
          ["50 % de la taxe", "44 200 € supportés", "45 000 € supportés"]
        ]
      },
      blocks: [
        ['Deux limites à appliquer à la même facture', 'Pour une voiture de tourisme soumise au régime ordinaire belge, la TVA déductible tient compte de l’utilisation professionnelle admise et reste en principe plafonnée à 50 % de la taxe. Prenons une société réalisant uniquement des opérations ouvrant droit à déduction. Si la part professionnelle justifiée et admise est de 35 %, elle retient 35 % de la taxe. À 80 % d’usage professionnel, le plafond ramène ce calcul à 50 %. Faites confirmer la méthode d’établissement de cette proportion selon vos trajets et votre situation.'],
        ['Le prix plafond d’une offre sur marge', 'Supposons une vente belge à 48 400 € TTC : 40 000 € de base et 8 400 € de TVA à 21 %. À 50 % de déduction effective, l’entreprise récupère 4 200 € et supporte 44 200 €. À 35 %, elle récupère 2 940 € et supporte 45 460 €. Une seconde i4 à 45 000 € sur marge coûte 800 € de plus dans le premier cas et 460 € de moins dans le second. Le seuil exact est 3 400 / 8 400, soit environ 40,5 % de TVA effectivement récupérable.'],
        ['Électrique et utilitaire sont deux questions distinctes', 'Le caractère électrique d’une berline ne lève pas ce plafond de TVA. L’impôt sur les revenus, la déductibilité des frais de voiture et l’avantage de toute nature obéissent à leurs propres règles. Le Code de la TVA comporte également des exceptions, notamment pour certains utilitaires et certaines activités. Faites classifier séparément un fourgon double cabine ou un véhicule destiné au transport rémunéré. Une qualification française ne se transpose pas automatiquement à une entreprise belge.'],
        ['Les pièces qui rendent les deux offres comparables', 'Exigez pour chaque exemplaire le VIN, le prix final, le régime de facturation et la garantie. Vérifiez le matériel de recharge et les équipements que vous souhaitez réellement : une batterie, une pompe à chaleur ou un pack d’aides différent peut annuler la comparaison. Demandez au comptable un montant récupérable en euros par offre et ajoutez les frais propres au dossier. Si le vendeur est établi à l’étranger, faites traiter le circuit intracommunautaire et sa facture avant d’appliquer cet exemple intérieur belge.']
      ]
    },
    en: {
      title: 'Buying a used company car in Belgium: how much VAT can you reclaim?',
      description: 'Compare a standard-VAT BMW i4 with a margin-scheme car and find the Belgian professional-use percentage that changes the winner.',
      lead: 'For a Belgian business buying an ordinary passenger car, VAT-deductible in a listing seldom means recovering the full 21%. A shift in accepted business use can reverse the order of two identical i4 offers.',
      table: {
        after: 2, caption: "Identical Belgian cars before registration and transport",
        headers: ["Effective VAT deduction", "€48,400 standard-VAT offer", "€45,000 margin-scheme offer"],
        rows: [
          ["35% of the VAT", "€45,460 borne", "€45,000 borne"],
          ["50% of the VAT", "€44,200 borne", "€45,000 borne"]
        ]
      },
      blocks: [
        ['Apply two limits to the same tax amount', 'For an ordinary Belgian passenger car, input VAT deduction reflects accepted business use and is generally capped at 50% of the tax. Assume a business making only supplies that give deduction rights. With documented, accepted business use of 35%, it uses 35% of the VAT. With 80% business use the cap reduces the figure to 50%. Confirm the correct method for determining use in your circumstances.'],
        ['Find the break-even price of a margin car', 'Consider a domestic Belgian sale of €48,400 including €8,400 of VAT at 21% on €40,000. At an effective 50% deduction the company recovers €4,200 and bears €44,200. At 35% it recovers €2,940 and bears €45,460. A comparable €45,000 margin-scheme i4 costs €800 more in the first case and €460 less in the second. Break-even is €3,400 divided by €8,400, or about 40.5% actual VAT recovery.'],
        ['An electric saloon is still a passenger car', 'Electric propulsion does not remove this VAT ceiling. Income-tax deductibility of car expenses and benefit-in-kind assessment follow different rules. The VAT Code also provides exceptions for certain commercial vehicles and activities. Have a crew van or paid-passenger vehicle classified independently. A French tax classification does not automatically carry over to Belgium.'],
        ['Make the two offers comparable', 'Require the VIN, final price, invoice scheme and warranty, then match the battery, charging equipment and assistance package. Have your accountant give the recoverable amount in euros for each listing and add transaction-specific costs. Where the seller is abroad, first establish how the cross-border supply should be invoiced and reported. The figures here assume an ordinary domestic Belgian sale.']
      ]
    }
  },
  {
    paths: ['/guides/voiture-societe-tva-luxembourg/', '/en/guides/company-car-vat-luxembourg/'],
    group: 'pros', intent: 'search',
    related: ['tva-voiture-societe-belgique', 'voiture-de-societe'],
    sources: [
      ['Guichet.lu · Déduction de la TVA payée en amont', 'https://guichet.public.lu/fr/entreprises/fiscalite/impots-benefices/tva/declarations/deduire-tva-amont.html'],
      ['AED · Circulaire 807-1, mise à disposition de voitures aux salariés', 'https://pfi.public.lu/fr/publications/circulaires/2025/circ807-1.html'],
      ['Guichet.lu · Avantage en nature et voiture de société', 'https://guichet.public.lu/fr/citoyens/fiscalite/transport/proprietaire-vehicule/leasing.html']
    ],
    fr: {
      title: 'Voiture de société au Luxembourg : que change le domicile du salarié pour la TVA ?',
      description: 'Achat d’occasion par une société luxembourgeoise, voiture de direction et salarié frontalier. Identifiez la contrepartie et le pays de taxation.',
      lead: 'Une entreprise luxembourgeoise achète une électrique pour son directeur salarié. Il peut l’utiliser le week-end et réside à Thionville. Pour chiffrer l’offre, il faut lire le contrat de mise à disposition autant que la facture du véhicule.',
      blocks: [
        ['Commencez par les euros de TVA réellement facturés', 'Pour une vente intérieure luxembourgeoise, prenons 50 000 € HT et 8 500 € de TVA au taux normal de 17 %. L’entreprise paie 58 500 €. Si elle obtient un droit intégral confirmé sur cette acquisition, le coût d’achat après récupération revient à 50 000 €. Une voiture identique sur marge à 53 000 € devient alors moins intéressante. Sans TVA récupérable, l’ordre s’inverse. Pour une facture avec TVA, le traitement dépend de l’affectation du bien, des opérations imposables de l’entreprise et du contrat.'],
        ['Le directeur paie-t-il pour disposer de la voiture ?', 'L’AED précise qu’un versement au bénéfice de l’employeur, une retenue sur rémunération ou une renonciation effective à un autre avantage peuvent établir une contrepartie. Regardez aussi si le salarié bénéficie du droit d’utiliser le véhicule et d’en exclure les autres pendant la durée convenue. La seule apparition d’un avantage en nature sur la fiche de paie ne suffit pas à caractériser une location à titre onéreux. Une mise à disposition gratuite implique une autre analyse de la TVA sur l’usage privé.'],
        ['Quand la résidence de Thionville entre dans le calcul', 'Si la mise à disposition constitue une location à titre onéreux de plus de trente jours à un salarié agissant à titre privé, son domicile ou sa résidence habituelle détermine en principe le pays de taxation de la location. Dans notre cas, c’est la France. Une plaque luxembourgeoise et une société établie à Luxembourg ne suffisent donc pas à budgéter une TVA luxembourgeoise sur le loyer. La circulaire 807-1 détaille la base et la territorialité. Faites vérifier les obligations déclaratives, la contrepartie et la valeur normale si elle s’applique.'],
        ['Le dossier à construire avant de choisir la finition', 'Demandez deux simulations écrites à l’expert-comptable ou au fiduciaire : achat avec TVA et acquisition sur marge, sur la durée envisagée. Séparez la récupération à l’achat de la TVA due ensuite sur la mise à disposition et de l’avantage en nature en paie. Joignez le pays de résidence, les conditions d’usage privé, la contribution réelle du salarié et le contrat. Vous pouvez alors fixer le prix total acceptable pour la batterie et les options que vous recherchez.']
      ]
    },
    en: {
      title: 'Luxembourg company cars: why the employee’s home can change the VAT bill',
      description: 'Buying a used company car in Luxembourg for a cross-border employee? Compare the purchase invoice, contractual payment and place of taxation.',
      lead: 'A Luxembourg business buys an electric car for its salaried director who lives in Thionville and can drive it at weekends. Read the car-supply agreement as carefully as the seller’s invoice before pricing the vehicle.',
      blocks: [
        ['Start with actual invoice VAT', 'Take a domestic Luxembourg invoice of €50,000 plus €8,500 at the standard 17% rate. The business pays €58,500. With confirmed full deduction on this purchase, its cost after input VAT is €50,000. An identical margin-scheme car at €53,000 then costs more. With no recovery the order reverses. Entitlement depends on business allocation, the taxable activities and the supply agreement.'],
        ['Does the employee give anything in return?', 'The VAT authority identifies payments to the employer, salary deductions or a genuine surrender of another benefit as possible consideration. Check whether the employee can use the car and exclude others throughout the agreed period. A benefit on a payslip alone does not establish a hire for consideration. A free arrangement calls for a separate analysis of VAT on private use.'],
        ['Why a home in France can matter', 'If the arrangement is a hire for consideration lasting more than thirty days to an employee acting privately, the employee’s permanent address or usual residence generally determines where the rental is taxed. In our example this is France. Luxembourg plates and a Luxembourg employer therefore cannot by themselves determine VAT on the rent. AED circular 807-1 explains place of supply and taxable amount. Check reporting, consideration and normal value where applicable.'],
        ['Set a purchase limit for the actual specification', 'Ask your Luxembourg adviser for a standard-VAT and a margin-scheme scenario over the same holding period. Show input VAT at purchase, VAT subsequently due on the supply and payroll benefit separately. Provide the home country, private-use terms, employee contribution and contract. You can then price the battery and options you want against a properly costed brief.']
      ]
    }
  },
  {
    paths: ['/guides/voiture-occasion-societe-monaco/', '/en/guides/used-car-monaco-company-registration-vat/'],
    group: 'pros', intent: 'listing',
    related: ['monaco-voiture-electrique-recharge-parking', 'porsche-taycan-occasion-avant-apres-restylage'],
    sources: [
      ['Légimonaco · Code de la route, formalités d’immatriculation, article 103', 'https://legimonaco.mc/code/code-route/'],
      ['Légimonaco · Code des taxes sur le chiffre d’affaires et son annexe', 'https://legimonaco.mc/code/code-taxes-chiffre-affaires/'],
      ['Journal de Monaco · Formalités selon la provenance, ordonnance n° 8.025', 'https://journaldemonaco.gouv.mc/fr/Journaux/2020/Journal-8480/Ordonnance-Souveraine-n-8.025-du-26-mars-2020-portant-modification-de-l-Ordonnance-Souveraine-n-1.691-du-17-decembre-1957-portant-reglementation-de-la-police-de-la-circulation-routiere-Code-de-la-route-modifiee'],
      ['Union européenne · Directive TVA, article 7, traitement de Monaco et de la France', 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32006L0112']
    ],
    fr: {
      title: 'Acheter une occasion en société à Monaco : offre française ou allemande ?',
      description: 'Taycan ou Classe V pour une société monégasque. Comparez le régime de TVA et les pièces de provenance avant de réserver une voiture d’occasion.',
      lead: 'Vous avez repéré deux Taycan de même batterie et de même finition. L’une est déjà immatriculée en France, l’autre en Allemagne. Pour immatriculer au nom d’une société à Monaco, les deux vendeurs ne doivent pas vous remettre le même dossier.',
      blocks: [
        ['Pourquoi un prix « export hors taxe » mérite un appel', 'Pour la TVA européenne, les opérations en provenance ou à destination de Monaco sont traitées comme celles en provenance ou à destination de France. La seule adresse monégasque de l’acheteur ne transforme donc pas une vente française en exportation hors TVA. Demandez sur le devis la dénomination de la société, le VIN, le régime de vente et la somme à payer. Une vente par un particulier ou au régime de la marge ne fournit pas de TVA d’achat isolée à récupérer.'],
        ['Ce qu’une société peut réellement mettre dans son budget', 'Le Code monégasque des taxes sur le chiffre d’affaires prévoit en principe l’exclusion pour un véhicule conçu pour le transport de personnes ou à usage mixte, avec des exceptions dont le transport public de voyageurs sous conditions. Une Taycan de direction ne crée donc pas un droit automatique à déduction. Pour une société de conseil, commencez par le montant TTC de l’exemplaire puis faites valider l’usage et le régime exacts par le conseil de la société ou la Direction des Services Fiscaux. Faites traiter séparément le cas d’un Classe V réellement affecté à une activité de transport.'],
        ['France et Allemagne, deux dossiers de provenance', 'Pour une occasion déjà immatriculée en France, demandez notamment l’ancienne carte grise portant la mention de vente et le certificat de situation en cours de validité. Pour une occasion provenant d’Allemagne, préparez le titre étranger ou son équivalent officiel, les justificatifs de conformité et, selon la situation, de radiation. Le Code prévoit pour cette provenance européenne une attestation d’acquisition ou d’exonération de TVA délivrée par les services fiscaux monégasques. Une visite technique peut aussi être requise. Soumettez le cas exact au Service des Titres de Circulation, notamment si la voiture a été transformée.'],
        ['Quelle offre réserver en premier ?', 'Vérifiez avec le Service des Titres de Circulation que la société peut immatriculer le véhicule envisagé et quelles pièces justifient son activité et le pouvoir du signataire. Supposons un écart de 2 500 € entre deux offres finales à équipement égal. Si l’offre étrangère exige 850 € supplémentaires de transport et de documents chiffrés, il reste 1 650 € avant les autres écarts identifiés. Si son prix dépend encore d’une facturation HT inexpliquée, ne comptez pas cet avantage. Pour une configuration absente du marché local, fixez plutôt le montant total acceptable pour la trouver.']
      ]
    },
    en: {
      title: 'Buying a used car for a Monaco company: French or German stock?',
      description: 'Compare VAT treatment and the registration file for a used Taycan or V-Class before a Monaco company pays a deposit.',
      lead: 'Two used Taycans have the battery and trim you want. One is registered in France, the other in Germany. The registration documents a Monaco company needs from the two sellers differ.',
      blocks: [
        ['Why an export net price needs checking', 'For EU VAT purposes, transactions to or from Monaco are treated as transactions to or from France. A Monaco business address alone therefore does not turn a French vehicle sale into a VAT-free export. Request the company name, VIN, invoice scheme and payable amount in writing. A private or margin-scheme sale provides no separate purchase VAT to recover.'],
        ['Which figure belongs in the company budget?', 'The Monaco turnover-tax code generally excludes vehicles designed for passenger or mixed use, with exceptions including qualifying public passenger transport. Buying a Taycan for a director does not automatically confer VAT recovery. For a consultancy, start with the gross amount, then establish the actual use and VAT treatment with the company’s adviser or Monaco Tax Department. Evaluate a V-Class used in a real passenger business on its own facts.'],
        ['French and German cars need different paperwork', 'For a French-registered used car, ask for the old registration document marked with the sale and a current administrative-status certificate. For a German example, assemble the foreign registration documents or official equivalent, conformity evidence and deregistration evidence where applicable. For this EU origin the code provides for a VAT acquisition or exemption certificate from Monaco’s tax authority. A roadworthiness inspection may also be necessary. Confirm the exact situation with the Driver and Vehicle Licensing Office, especially after a conversion.'],
        ['Choose the offer worth reserving first', 'Check the company qualifies to register this vehicle and which documents establish its activity and the signatory’s authority. Suppose two final, like-for-like offers are €2,500 apart. If the German car requires an extra €850 of quoted transport and documentation, €1,650 remains before any other differences. If the price still relies on an unexplained net export invoice, exclude that supposed saving. If this specification is unavailable locally, set an all-in price you would accept for access to it.']
      ]
    }
  }
];
