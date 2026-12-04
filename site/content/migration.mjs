// Reviewed legacy intents. Redirect to a related page only when it answers the same question.
const moved = {
  '/guides/bien-vendre-sa-voiture/': ['vendre-vehicule-meilleur-prix','vendre-voiture-leboncoin-guide'],
  '/guides/reprise-ou-vente-particulier/': ['reprise-voiture-concession'],
  '/guides/neuf-demonstration-occasion/': ['achat-neuf-vs-occasion'],
  '/guides/verifier-une-annonce/': ['arnaque-vente-voiture','garantie-voiture-occasion','kilometrage-reel-voiture-occasion','verification-voiture-occasion'],
  '/guides/acheter-chez-un-vendeur-europeen/': ['acheter-voiture-occasion-europe','autoscout24-guide-achat','comment-bien-acheter-vehicule','mobile-de-guide-achat','import-voiture-allemagne','import-voiture-belgique','import-voiture-espagne','import-voiture-italie'],
  '/guides/cout-livre/': ['frais-caches-voiture'],
  '/guides/cahier-des-charges/': ['cahier-des-charges-voiture','choisir-prochain-vehicule'],
  '/guides/voiture-de-societe/': ['vehicule-societe-guide-choix'],
  '/guides/financement-achat-location/': ['leasing-ou-achat-comparatif','lld-vs-loa-vs-credit','piege-loa-ce-quon-ne-vous-dit-pas'],
  '/guides/documents-import-ue/': ['coc-certificat-conformite-guide','quitus-fiscal-vehicule-importe','tva-import-voiture-europe'],
  '/guides/negocier-une-voiture/': ['negocier-prix-voiture', 'meilleur-moment-acheter-voiture'],
  '/guides/choisir-plateforme-annonces/': ['mobile-de-vs-autoscout24', 'comparatif-sites-vente-auto'],
  '/guides/kilometrage-occasion/': ['kilometrage-max-voiture-occasion'],
  '/guides/courtier-mandataire-concessionnaire/': ['mandataire-auto-vs-concessionnaire'],
  '/guides/choisir-une-motorisation/': ['electrique-vs-thermique', 'diesel-vs-essence', 'hybride-rechargeable-vs-classique'],
  '/methode/': ['courtier-auto-avantages'],
  '/outils/simulateur-carte-grise/': ['carte-grise-vehicule-importe'],
  '/outils/simulateur-carburant/': ['cout-recharge-electrique-calcul'],
  '/outils/calculateur-decote/': ['decote-voiture-calculer'],
  '/outils/simulateur-cout-utilisation/': ['cout-possession-voiture-annuel']
};
// Topics with no maintained equivalent in the buying service: old product rankings,
// tax claims, selling advice and time-sensitive schemes. Their original source stays in Git.
const retired = [
  'aramis-autohero-comparatif','assurance-auto-bien-choisir','assurance-jeune-conducteur','audi-a3-guide-generation',
  'biais-psychologiques-achat-auto','bmw-serie3-guide-generation','bmw-serie3-vs-mercedes-classec-vs-audi-a4','bonus-ecologique-vehicule-electrique',
  'borne-recharge-domicile-guide','comparatif-citadines','comparatif-compactes-electriques','comparatif-compactes',
  'comparatif-electriques-premium','comparatif-suv-7places','comparatif-suv-budget','comparatif-suv-compact','comparatif-suv-hybrides',
  'comparatif-suv-urbains','credit-auto-meilleur-taux','dacia-duster-guide-generation','encheres-auto-france',
  'encheres-automobiles-allemagne','entretien-voiture-calendrier','fiscalite-vehicule-fonction','fiscalite-vehicule-societe',
  'malus-ecologique-eviter','mercedes-classec-guide-generation',
  'peugeot-3008-guide-generation','peugeot-308-guide-generation','prime-conversion-vehicule',
  'renault-clio-guide-generation','suv-vs-berline-vs-citadine','tesla-model3-guide-occasion',
  'top-voitures-occasion-fiables','tva-recuperable-vehicule-societe',
  'voiture-electrique-10-ans','volkswagen-golf-guide-generation','zfe-voitures-interdites-2026'
];
export function migration(){
  return [
    {from:'/blog',to:'/guides/',status:301},
    {from:'/outils/comparateur-vehicules',to:'/comparateur/',status:301},
    ...Object.entries(moved).flatMap(([to,slugs])=>slugs.map(slug=>({from:'/blog/'+slug,to,status:301}))),
    ...retired.map(slug=>({from:'/blog/'+slug,to:'/410.html',status:410}))
  ];
}
