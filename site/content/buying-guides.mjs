import { electricGuides } from './electric-guides.mjs';
import { buyerQuestions } from './buyer-questions.mjs';
import { decisions } from './decision-guides.mjs';

function guide(slug, englishSlug, intent, fr, en) {
  const shape = ([title,lead,blocks,end]) => ({title,lead,blocks,end});
  return {paths:['/guides/'+slug+'/','/en/guides/'+englishSlug+'/'],intent,fr:shape(fr),en:shape(en)};
}

export const guides = [
  ...decisions,
  ...buyerQuestions,
  ...electricGuides,
  guide('verifier-une-annonce','check-a-listing','listing',
    ['Une annonce mérite-t-elle une visite ?','Un prix intéressant justifie un appel. Les documents permettent ensuite de décider si le déplacement vaut la peine.',[
      ['Recouper l’identité du véhicule','Demandez le numéro de série, la première immatriculation, la finition exacte et les options indispensables. Vérifiez la cohérence entre l’annonce, les justificatifs et les photos du véhicule proposé.','Demandez des photos datées des zones d’usure et du tableau de bord.','Faites confirmer par écrit la présence des options importantes.'],
      ['Relire le kilométrage dans le temps','Classez les factures d’entretien et relevés de contrôles disponibles par date. Une longue période sans document mérite une question au vendeur. Un historique incomplet laisse une incertitude sur le kilométrage.'],
      ['Définir l’inspection et la garantie','Demandez qui inspecte la voiture, quelles pièces sont examinées et qui répond en cas de problème après livraison. Faites préciser les exclusions de garantie et le lieu d’intervention.']],
      'Un lien et la réponse du vendeur à une seule de ces questions donnent déjà une base à Matthieu.'],
    ['Is a listing worth a viewing?','A good asking price earns a phone call. The documents help you decide whether the journey is worthwhile.',[
      ['Confirm the car’s identity','Ask for the VIN, first-registration date, exact trim and essential options. Check that the listing, documents and pictures all describe the same vehicle.','Request recent photos of wear points and the dashboard.','Ask the seller to confirm important equipment in writing.'],
      ['Build a mileage timeline','Put service invoices and inspection records in date order. Ask about long gaps. A missing stretch of history leaves a mileage question open.'],
      ['Clarify inspection and warranty','Find out who will inspect the car, which parts they will check and who handles a problem after delivery. Ask for the warranty exclusions and repair location.']],
      'A link and the seller’s answer to even one of these questions give Matthieu a starting point.']),
  guide('cout-livre','delivered-cost','listing',
    ['Calculer le coût livré d’une voiture importée','Le bon point de comparaison est ce que vous payez pour prendre la route avec une voiture équivalente.',[
      ['Partir d’une offre locale comparable','Relevez le prix, la date de l’annonce, l’âge, la finition, les options, le kilométrage, l’entretien et la garantie. Si une option indispensable manque, tenez compte du coût nécessaire pour obtenir un véhicule équivalent.'],
      ['Rassembler les mêmes postes de coût','Additionnez le prix du vendeur, le forfait de courtage avec son transport inclus, les taxes et l’immatriculation applicables, puis les frais supplémentaires identifiés. Effectuez le même exercice pour l’offre locale.','Conservez les devis écrits.','Marquez les frais qui restent à confirmer.','Vérifiez qu’aucun transport ni taxe ne figure deux fois.'],
      ['Tester ce qui pourrait changer la décision','Refaites le calcul avec la remise en état envisagée, une garantie différente ou un devis de transport actualisé. L’écart qui subsiste est celui sur lequel vous pouvez discuter.']],
      'Envoyez l’annonce européenne et son équivalent local si vous l’avez déjà repéré.'],
    ['Calculate the delivered cost of an imported car','The useful comparison is what it costs to get on the road with an equivalent vehicle.',[
      ['Start with a comparable local offer','Record its price, listing date, age, trim, options, mileage, history and warranty. Allow for the cost of matching equipment that matters to you.'],
      ['Include the same cost items','Add the seller’s price, brokerage package including transport, applicable taxes and registration, then specific extra costs. Run the same exercise for the local car.','Keep written quotes.','Flag figures that still need confirmation.','Check that transport and taxes have each been counted once.'],
      ['Find the decision point','Run the numbers again with potential repairs, a different warranty or an updated transport quote. The remaining difference gives you a sounder basis for a decision.']],
      'Send the European listing and a comparable local offer if you have found one.']),
  guide('cahier-des-charges','your-search-brief','search',
    ['Comment définir le cahier des charges de votre prochaine voiture ?','Un coffre trop court ou une recharge impossible à domicile peuvent rendre une belle annonce peu intéressante pour vous. Voici les questions que Matthieu vous pose avant de commencer sa recherche.',[
      ['Partir d’une semaine réelle','Notez les trajets habituels, la place de stationnement, le nombre de passagers, l’accès à une borne et les longs trajets récurrents. Ces informations orientent la carrosserie et la motorisation.'],
      ['Hiérarchiser les équipements','Choisissez trois critères indispensables. Distinguez ensuite les préférences sur lesquelles vous accepteriez un compromis en échange d’un meilleur état ou d’un meilleur prix.'],
      ['Définir ce que vous voulez dépenser','Précisez le montant disponible à l’achat et ce que vous pouvez consacrer chaque mois à l’assurance, à l’entretien et à l’énergie. Pour une voiture de société, indiquez aussi qui l’utilisera et dans quel cadre afin d’examiner la fiscalité applicable.']],
      'Racontez à Matthieu vos trajets habituels et indiquez votre budget. Vous pourrez choisir ensemble les modèles à chercher.'],
    ['What belongs in your car search brief?','A small boot or nowhere to charge at home can rule out an otherwise attractive car. These are the questions Matthieu asks before starting the search.',[
      ['Describe an ordinary week','List your usual journeys, parking space, passenger needs, charging access and regular long trips. These details narrow down body style and powertrain.'],
      ['Rank the equipment','Choose three essentials. Then list preferences you would trade for a better condition or price.'],
      ['Set your purchase and running budgets','Set aside an amount for the purchase and a monthly budget for insurance, servicing and energy. For a company car, say who will drive it and how it will be used so that the tax implications can be considered.']],
      'Tell Matthieu about your usual journeys and your budget. You can decide together which models are worth looking for.']),
  guide('acheter-chez-un-vendeur-europeen','buy-from-a-european-seller','listing',
    ['Acheter chez un vendeur européen','Une annonce trouvée en Allemagne, en Belgique, en Espagne ou en Italie mérite la même vérification de départ.',[
      ['Comparer les annonces à périmètre égal','Sur mobile.de ou AutoScout24, enregistrez le lien et la date. Vérifiez le prix applicable à votre statut d’acheteur, les conditions d’export et la disponibilité. Une option affichée dans le filtre doit être confirmée sur le véhicule précis.'],
      ['Obtenir une offre écrite','Faites préciser le vendeur contractuel, la référence du véhicule, sa garantie, le prix final et les documents remis. Pour une vente à distance, vérifiez l’identité de l’entreprise et les coordonnées de règlement auprès du vendeur par un canal indépendant.'],
      ["Allemagne", "Demandez les deux volets allemands du certificat d’immatriculation et le dernier rapport de contrôle disponible. Pour un trajet par la route, vérifiez les modalités de plaque d’export et d’assurance avec le service d’immatriculation du lieu de départ. <a class=\"ed-link\" href=\"https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99036040069000\">Bundesportal</a>"],
      ["Belgique", "Pour une occasion immatriculée en Belgique vendue à un particulier, demandez le Car-Pass et rapprochez la chronologie du kilométrage des factures disponibles. <a class=\"ed-link\" href=\"https://www.car-pass.be/fr/particuliers/je-veux-acheter-une-occasion\">Car-Pass</a>"],
      ["Espagne", "Le rapport complet de la DGT permet notamment de consulter l’historique des contrôles ITV, le kilométrage enregistré et les charges connues. Demandez-le avant de réserver une voiture immatriculée en Espagne. <a class=\"ed-link\" href=\"https://www.dgt.es/nuestros-servicios/tu-vehiculo/tus-vehiculos/informe-de-un-vehiculo/index.html\">DGT</a>"],
      ["Italie", "Faites confirmer par le vendeur les démarches de radiation pour exportation et le mode de transport. Une fois la radiation enregistrée, le Documento Unico délivré pour l’exportation ne permet pas de circuler. <a class=\"ed-link\" href=\"https://www.aci.it/servizi/guide-utili/guida-pratiche-auto/esportazione\">ACI</a>"],
      ['Organiser le trajet dans le bon ordre','Identifiez la ville d’enlèvement, les horaires du vendeur, la destination et les pièces nécessaires pour l’immatriculation dans votre pays. Recevoir un véhicule et obtenir son immatriculation sont deux étapes distinctes.']],
      'Transmettez l’offre écrite ou le lien de l’annonce à Matthieu. Il pourra reprendre les frais, les pièces disponibles et les questions à poser au vendeur.'],
    ['Buying from a European seller','A listing in Germany, Belgium, Spain or Italy deserves the same initial checks.',[
      ['Compare like for like','On mobile.de or AutoScout24, save the link and date. Check availability, export terms and the price for your buyer status. Confirm filtered equipment on the actual vehicle.'],
      ['Get a written offer','Ask who the contractual seller is, the vehicle reference, warranty, final price and documents supplied. In a remote sale verify the business identity and payment details independently with the seller.'],
      ["Germany", "Ask for both parts of the German registration certificate and the latest available inspection report. For a drive-away collection, check export plate and insurance requirements with the local registration office. <a class=\"ed-link\" href=\"https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99036040069000\">Bundesportal</a>"],
      ["Belgium", "For a Belgian-registered used car sold to a private buyer, ask for the Car-Pass and compare its mileage timeline with the available invoices. <a class=\"ed-link\" href=\"https://www.car-pass.be/fr/particuliers/je-veux-acheter-une-occasion\">Car-Pass</a>"],
      ["Spain", "For a Spanish-registered car, request the full DGT report before reserving. It can show ITV inspection history, recorded mileage and registered encumbrances. <a class=\"ed-link\" href=\"https://www.dgt.es/nuestros-servicios/tu-vehiculo/tus-vehiculos/informe-de-un-vehiculo/index.html\">DGT</a>"],
      ["Italy", "Ask the seller to confirm export deregistration and the transport arrangements. Once deregistration is recorded, the Documento Unico issued for export is no longer valid for road use. <a class=\"ed-link\" href=\"https://www.aci.it/servizi/guide-utili/guida-pratiche-auto/esportazione\">ACI</a>"],
      ['Plan collection and registration','Identify the pickup town, seller’s opening hours, destination and the documents required in your registration country. Delivery and registration are separate steps.']],
      'Send Matthieu the written offer or listing. He can review the fees and paperwork and follow up on the questions for the seller.']),
  guide('voiture-de-societe','company-car','search',
    ['Préparer l’achat d’une voiture de société','Réunissez le besoin du conducteur, les conditions de facturation et le budget de l’entreprise avant de choisir un véhicule.',[
      ['Décrire le trajet et l’utilisation','Précisez le kilométrage annuel envisagé, l’usage privé éventuel, la durée de conservation et les possibilités de recharge. Des dépenses identiques à l’achat peuvent donner des budgets mensuels différents.'],
      ['Relire la facture avec son comptable','Demandez les conditions HT et TTC du vendeur et du courtage. Faites vérifier le traitement de TVA et l’incidence de l’usage privé selon la société et le véhicule.'],
      ['Comparer le coût sur la durée','Additionnez acquisition livrée, financement, assurance, entretien et énergie. Retranchez une valeur de revente prudente et testez une fourchette de kilométrage.']],
      'Indiquez le kilométrage du conducteur, son type de trajet et le budget de l’entreprise. Matthieu pourra comparer les modèles qui conviennent à cet usage.'],
    ['Preparing a company car purchase','Bring together driver needs, invoicing terms and the business budget before choosing the vehicle.',[
      ['Describe the use','Estimate annual mileage, any private use, holding period and access to charging. Cars with the same purchase price can have different running costs.'],
      ['Review the invoice with your accountant','Request the seller’s and broker’s net and gross figures. Check VAT treatment and the impact of private use for the business and car concerned.'],
      ['Compare over the holding period','Add the delivered purchase cost, finance, insurance, servicing and energy. Deduct a prudent resale value and test different annual mileage assumptions.']],
      'Share the driver’s annual mileage, typical journeys and the company’s budget. Matthieu can compare the models that suit the job.']),
  guide('financement-achat-location','financing-a-purchase','search',
    ['Leasing ou crédit auto : choisir entre LOA, LLD et achat','En France, le leasing regroupe notamment la LOA, qui offre la possibilité de racheter la voiture, et la LLD, qui prévoit sa restitution. Avec un crédit auto, vous financez son achat. Pour choisir, comparez le montant total payé pour le même kilométrage et décidez si vous voulez garder la voiture.',[
      ['Additionner les sommes réellement payées','Relevez le versement initial, le nombre et le montant des échéances, les frais, les services inclus et le kilométrage autorisé. Pour un crédit, utilisez l’échéancier du prêteur.'],
      ['Choisir ce que vous faites à la fin','Pour une location, distinguez restitution et rachat lorsque cette option existe. Ajoutez les frais de restitution ou le prix de l’option selon le scénario. Pour un véhicule qui vous appartient, retranchez une estimation prudente de revente à la même échéance.'],
      ['Faire le calcul sur un exemple','Exemple fictif pour une LOA sur 36 mois : un premier loyer de 3 000 €, puis 35 loyers de 300 €, représentent 13 500 € versés avant frais. Si vous exercez une option à 12 000 €, le total atteint 25 500 €. Comparez ce scénario à un crédit sur la même voiture, apport et coût total du financement inclus. En restitution, ajoutez plutôt les frais éventuels de remise en état et de dépassement kilométrique.'],
      ['Tester les hypothèses fragiles','Refaites la comparaison avec un kilométrage supérieur, une valeur de revente plus basse et les frais d’assurance et d’entretien réellement à votre charge.']],
      'Indiquez votre enveloppe d’achat ou votre budget mensuel et la durée envisagée.'],
    ['Compare cash, loans and leasing','Use the same holding period and mileage before comparing monthly payments.',[
      ['Add up the payments','Record the upfront amount, number and amount of payments, fees, included services and mileage limit. Use the lender’s actual repayment schedule for a loan.'],
      ['Choose your end position','With a lease, distinguish returning the car from exercising a purchase option where available. Include return costs or the option price. If you own the car at the end, deduct a prudent resale estimate for the same date.'],
      ['Work through a lease example','In a French lease with a purchase option (LOA), an illustrative first payment of €3,000 followed by 35 payments of €300 gives €13,500 over 36 months before fees. Exercising a €12,000 option brings the total to €25,500. Compare this with buying on credit including deposit and finance costs. For a return scenario, add potential excess-mileage and condition charges instead. A French LLD is a long-term rental with return at the end.'],
      ['Test the uncertain costs','Recalculate with extra mileage, a lower resale value and the insurance and servicing costs you would pay yourself.']],
      'Share your purchase or monthly budget and the period you have in mind.']),
  guide('documents-import-ue','eu-import-documents','listing',
    ['Quels documents demander avant un achat dans l’Union européenne ?','Réunir les pièces avant la réservation permet de repérer un document absent et de prévoir le temps nécessaire pour l’obtenir.',[
      ['Le dossier du vendeur','Demandez une preuve de vente identifiant le véhicule, les parties et le prix, ainsi que l’original du certificat d’immatriculation étranger avec toutes ses parties. Vérifiez le numéro de série d’une pièce à l’autre.'],
      ['La conformité et le contrôle','Le certificat de conformité du constructeur décrit les caractéristiques techniques. L’autorité du pays de destination précise les justificatifs qu’elle accepte pour votre véhicule. Gardez aussi les rapports de contrôle disponibles. <a class="ed-link" href="https://europa.eu/youreurope/citizens/vehicles/registration/formalities/index_fr.htm">Documents d’immatriculation dans l’UE</a>'],
      ['La TVA et les démarches fiscales','Le pays d’achat, le statut du vendeur et de l’acheteur, l’âge et le kilométrage du véhicule influent sur le traitement fiscal. Faites préciser le prix applicable sur la facture et vérifiez les démarches auprès de l’administration du pays d’immatriculation. <a class="ed-link" href="https://europa.eu/youreurope/citizens/vehicles/cars/vat-buying-selling-cars/index_fr.htm">TVA et achat transfrontalier d’un véhicule</a>'],
      ['Le pays d’immatriculation','Pour la France, vérifiez notamment la démarche de quitus fiscal selon la provenance auprès de l’administration française. Pour le Luxembourg, vérifiez le passage auprès des douanes et le dossier destiné à la SNCA. <a class="ed-link" href="/france/">Démarches d’immatriculation en France</a> · <a class="ed-link" href="/luxembourg/">Démarches d’immatriculation au Luxembourg</a>']],
      'Adressez à Matthieu votre annonce et la liste des documents que le vendeur propose de remettre.'],
    ['Which documents should you request before buying in the EU?','Collecting the records before reserving gives you time to identify and resolve a missing document.',[
      ['The seller’s documents','Ask for proof of purchase identifying the car, parties and price, and for the original foreign registration certificate with every part. Match the VIN across the documents.'],
      ['Conformity and inspection','The manufacturer’s certificate of conformity describes the technical characteristics. The destination authority specifies which evidence it accepts for your car. Keep the available inspection reports. <a class="ed-link" href="https://europa.eu/youreurope/citizens/vehicles/registration/formalities/index_en.htm">EU registration documents</a>'],
      ['VAT and tax paperwork','The country of sale, buyer and seller status, vehicle age and mileage affect the tax position. Obtain a written invoice price and check the requirements in the country of registration. <a class="ed-link" href="https://europa.eu/youreurope/citizens/vehicles/cars/vat-buying-selling-cars/index_en.htm">VAT and cross-border vehicle purchases</a>'],
      ['The registration country','For France, check the tax clearance certificate procedure for the vehicle’s origin. For Luxembourg, check customs formalities and the SNCA application. <a class="ed-link" href="/en/france/">French registration guide</a> · <a class="ed-link" href="/en/luxembourg/">Luxembourg registration guide</a>']],
      'Send Matthieu your listing and the seller’s list of available documents.'])
];
