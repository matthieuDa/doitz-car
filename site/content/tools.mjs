const f=(name,fr,en,min=0)=>({name,labels:[fr,en],min});
const tools = [
  {slug:['simulateur-financement','finance'], title:['Comparer deux financements','Compare two finance offers'],
    intro:['Renseignez deux offres sur une même durée. Utilisez les montants de vos devis et incluez les frais de fin de contrat.','Enter two offers over the same period. Use actual quote figures and include any end-of-contract costs.'],
    kind:'finance',two:true,fields:[f('upfront','Versement initial (€)','Upfront payment (€)'),f('payment','Mensualité (€)','Monthly payment (€)'),f('months','Nombre de mensualités','Number of payments',1),f('extra','Frais et paiement final (€)','Fees and final payment (€)'),f('resale','Valeur estimée du véhicule conservé en fin de période, sinon 0 (€)','Estimated value of the car you own at the end, otherwise 0 (€)')],
    note:['Pour une LOA, intégrez le rachat seulement si vous envisagez de lever l’option. Comparez les autres frais d’usage séparément.','Include a lease purchase option only when you intend to exercise it. Compare other running costs separately.']},
  {slug:['simulateur-carburant','energy'],title:['Comparer deux coûts d’énergie','Compare two energy costs'],
    intro:['Comparez deux voitures sur le même trajet annuel en utilisant votre consommation et vos prix de carburant ou de recharge.','Compare two cars over the same annual distance using your own consumption and energy prices.'],
    kind:'energy',two:true,shared:[f('distance','Distance annuelle (km)','Annual distance (km)',1)],fields:[f('consumption','Consommation aux 100 km (litres ou kWh)','Consumption per 100 km (litres or kWh)',0.01),f('price','Prix du litre ou du kWh (€)','Price per litre or kWh (€)',0.001)],
    note:['Pour comparer recharge à domicile et borne publique, saisissez la même consommation en kWh aux 100 km dans les deux offres, puis vos deux prix du kWh. Utilisez une consommation mesurée à la prise si possible.','To compare home and public charging, enter the same kWh per 100 km in both offers and use the two different prices per kWh. Use consumption measured at the charge point where available.']},
  {slug:['simulateur-cout-utilisation','running-cost'],title:['Combien vous coûte une voiture par mois ?','What does a car cost you per month?'],
    intro:['Additionnez les coûts sur votre durée de détention, puis déduisez le prix de revente envisagé.','Add the costs over your ownership period, then deduct your estimated resale price.'],
    kind:'ownership',fields:[f('purchase','Prix livré (€)','Delivered purchase price (€)',0.01),f('resale','Valeur de revente supposée (€)','Estimated resale value (€)'),f('months','Durée de détention (mois)','Ownership period (months)',1),f('ongoing','Énergie, entretien et assurance annuels (€)','Annual energy, maintenance and insurance (€)'),f('finance','Frais et intérêts sur toute la période (€)','Fees and interest over the whole period (€)')],
    note:['Comptez seulement les intérêts et frais du financement dans le dernier champ. Le capital est déjà inclus dans le prix du véhicule.','Only include interest and finance fees in the last field. The car price already includes the principal.']},
  {slug:['calculateur-decote','depreciation'],title:['Estimer la décote de votre voiture','Estimate your car’s depreciation'],
    intro:['Choisissez un prix d’achat et une valeur de revente hypothétique pour voir l’impact sur votre coût mensuel.','Choose a purchase price and an assumed resale value to see how depreciation affects your monthly budget.'],
    kind:'depreciation',fields:[f('purchase','Prix d’achat (€)','Purchase price (€)',0.01),f('resale','Prix de revente envisagé (€)','Estimated resale price (€)'),f('months','Durée de détention (mois)','Ownership period (months)',1)],
    note:['Appuyez votre valeur de revente sur plusieurs annonces comparables. Le résultat varie directement avec cette hypothèse.','Base your resale estimate on several comparable listings. Your result changes directly with this assumption.']}
];
const registration={slug:['simulateur-carte-grise','french-registration'],title:['Estimer le coût de la carte grise','Estimate French registration costs'],intro:['Munissez-vous du certificat d’immatriculation du véhicule, de sa date de première circulation et du département de votre domicile. Le simulateur officiel applique les règles en vigueur.','Have the vehicle’s registration certificate, first-registration date and French département ready. The official calculator applies the current rules.']};
const delivered={slug:['comparateur-vehicules','delivered-cost'],title:['Comparer deux prix d’achat tous frais compris','Compare two all-in purchase prices'],intro:['Au prix du véhicule, ajoutez le forfait transport inclus, les taxes et les autres frais connus. Comparez le total à une offre locale équivalente.','Add the brokerage package, which includes transport, plus taxes and other known costs to the car price. Compare the total with an equivalent local offer.']};
const pages=[];
const indexPath=i=>i?'/en/tools/':'/outils/';
const path=(t,i)=>t===delivered?(i?'/en/calculator/':'/comparateur/'):indexPath(i)+t.slug[i]+'/';
function header(i,title,intro,hub=false){
  const label=i?'Calculators':'Outils';
  const crumb=hub?'<span aria-current="page">'+label+'</span>':'<a href="'+indexPath(i)+'">'+label+'</a>';
  return `<header class="ed-head wrap"><nav aria-label="${i?'Breadcrumb':'Fil d’Ariane'}" class="ed-crumb"><a href="${i?'/en/':'/'}">Doitz</a><span aria-hidden="true">/</span>${crumb}</nav><div class="ed-intro"><h1>${title}</h1><p>${intro}</p></div></header>`;
}
function input(field,i,suffix=''){
  return '<label>'+field.labels[i]+'<input required type="number" step="'+(['months','distance'].includes(field.name)?'1':'any')+'" min="'+field.min+'" name="'+field.name+suffix+'" inputmode="'+(['months','distance'].includes(field.name)?'numeric':'decimal')+'"></label>';
}
for(const i of [0,1]){
  const lang=i?'en':'fr', other=1-i;
  for(const t of tools){
    const shared=(t.shared||[]).map(field=>input(field,i)).join('');
    const formFields=t.two?[1,2].map(n=>'<fieldset><legend>'+(i?'Offer ':'Offre ')+n+'</legend>'+t.fields.map(field=>input(field,i,n)).join('')+'</fieldset>').join(''):t.fields.map(field=>input(field,i)).join('');
    const title=t.title[i], description=t.intro[i];
    pages.push({lang,path:path(t,i),alternate:path(t,other),title,description,html:header(i,title,description)+
      `<div class="ed-main wrap ed-workbench"><div class="ed-tool-entry"><form class="ed-tool-form" data-tool="${t.kind}" hidden>${shared}<div class="ed-tool-fields">${formFields}</div><button class="button primary" type="submit">${i?'Calculate':'Calculer'}</button><output aria-live="polite"></output></form><noscript><p>${i?'Enable JavaScript to run this calculator in your browser.':'Activez JavaScript pour effectuer le calcul dans votre navigateur.'}</p></noscript></div>
      <aside class="ed-tool-help"><h2>${i?'Choosing your figures':'Bien choisir ses chiffres'}</h2><p>${t.note[i]}</p><a class="ed-link" href="${i?'/en/project/':'/projet/'}?intent=search">${i?'Discuss this budget with Matthieu':'Échanger avec Matthieu sur ce budget'}</a></aside></div><script src="/assets/tool-calculations.js" defer></script>`});
  }
  const title=registration.title[i],description=registration.intro[i];
  pages.push({lang,path:path(registration,i),alternate:path(registration,other),title,description,html:header(i,title,description)+'<div class="ed-main wrap"><p class="ed-tool-note">'+(i?'Include the resulting total once in your delivered-cost comparison. If a case is outside the simulator’s scope, keep the amount pending until it is confirmed.':'Reportez le total une seule fois dans votre comparatif de coût livré. Si votre situation dépasse le périmètre du simulateur, laissez le montant à confirmer.')+'</p><div class="ed-actions"><a class="button primary" href="https://www.service-public.gouv.fr/simulateur/calcul/cout-certificat-immatriculation">'+(i?'Open the official simulator (French)':'Accéder au simulateur officiel')+'</a><a class="ed-link" href="'+path(delivered,i)+'">'+(i?'Compare delivered prices':'Comparer les coûts livrés')+'</a></div></div>'});
  const hubTitle=i?'Your car budget, in numbers':'Votre budget auto en chiffres';
  const hubDescription=i?'Before committing, use two cars you are considering to answer two questions. How much will each cost to buy? Once you factor in your annual mileage, insurance and servicing, which fits your monthly budget?':'Avant de choisir entre deux voitures, chiffrez l’achat, puis l’usage. Avec votre kilométrage, vos tarifs d’énergie et vos devis d’assurance, laquelle tient dans votre budget ?';
  const groups = [
    {title:i?'Before you buy':'Avant d’acheter', entries:[delivered,registration,tools.find(t=>t.kind==='finance')]},
    {title:i?'While you own the car':'Pendant la détention', entries:tools.filter(t=>t.kind!=='finance')}
  ];
  const sections=groups.map(group=>`<section class="ed-shelf"><h2>${group.title}</h2><ul class="ed-guide-list">${group.entries.map(t=>`<li><a href="${path(t,i)}"><h3>${t.title[i]}</h3><p>${t.intro[i]}</p></a></li>`).join('')}</ul></section>`).join('');
  pages.push({lang,path:indexPath(i),alternate:indexPath(other),title:hubTitle,description:hubDescription,html:header(i,hubTitle,hubDescription,true)+'<div class="ed-main wrap">'+sections+'<section class="ed-shelf"><h2>'+(i?'Driver assistance':'Aides à la conduite')+'</h2><a class="ed-link" href="'+(i?'/en/guides/compare-driving-assistance/':'/guides/comparateur-aides-conduite/')+'#comparaison">'+(i?'Compare motorway assistance packages':'Comparer les équipements d’assistance sur autoroute')+'</a></section></div>'});
}
export function toolsPages(){return pages;}
