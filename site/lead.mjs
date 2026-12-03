const mail = 'matthieu+doitz-auto@zennest.io';
const whatsapp = 'https://wa.me/33781727689';

const text = {
  fr: {
    lead: 'Quelle voiture avez-vous en tête ?',
    intro: 'Envoyez-moi une annonce ou décrivez la voiture que vous cherchez. Avec votre budget et votre destination, je pourrai vous dire si une recherche en Europe a du sens.',
    contact: 'Parler à Matthieu', identity: 'Matthieu Dalle-Berardinelli', role: 'Courtier automobile · France & Luxembourg',
    next: 'Votre interlocuteur', after: 'Après votre demande', follow: 'Nous reprenons ensemble le prix livré, mes honoraires et les points à vérifier. Vous décidez ensuite si vous souhaitez me confier la recherche.',
    direct: 'Contacter Matthieu directement', emailLink: 'Écrire par e-mail', message: 'Écrire sur WhatsApp',
    step1: 'Le véhicule', step2: 'Vos coordonnées', stepLabel: 'Étape', of: 'sur',
    intent: 'Où en êtes-vous ?', listing: 'J’ai trouvé une annonce', search: 'Je cherche une voiture',
    listingUrl: 'Lien de l’annonce', criteria: 'Quels sont vos critères ?', criteriaHint: 'Un modèle précis, un kilométrage maximum ou un équipement indispensable, par exemple.',
    market: 'Pays d’immatriculation', choose: 'Choisir', country: ['France', 'Luxembourg'],
    budget: 'Budget total, véhicule livré', low: 'Moins de 20 000 €', ranges: ['20 000 à 35 000 €','35 000 à 50 000 €','50 000 à 75 000 €','75 000 € et plus'], unsure: 'Encore à définir',
    when: 'Horizon d’achat', timings: ['Dès que je trouve le bon véhicule','Sous 3 mois','Dans 3 à 6 mois','Plus tard, je me renseigne'],
    about: 'Pour quel usage ?', uses: ['Personnel','Professionnel'],
    name: 'Votre prénom', reply: 'Comment vous joindre ?', email: 'E-mail', phone: 'Téléphone', phoneNumber: 'Numéro de téléphone',
    note: 'Une précision utile ?', optional: 'facultatif', nextStep: 'Passer aux coordonnées', back: 'Modifier mon projet', recap: 'Votre projet en bref',
    send: 'Envoyer mon projet à Matthieu', prepare: 'Préparer mon e-mail à Matthieu', prepareWhatsApp: 'Utiliser WhatsApp', preview: 'Choisissez votre messagerie. Vous pourrez relire votre demande avant de l’envoyer à Matthieu.',
    policy: 'Matthieu utilisera ces renseignements pour étudier votre demande et vous recontacter au sujet de votre projet.',
    received: 'Votre demande a bien été transmise.', receivedBody: 'Matthieu reprendra les éléments de votre projet via le moyen de contact choisi.',
    nojs: 'Pour décrire votre projet sans JavaScript, contactez directement Matthieu.', calcKicker: 'Comparateur de coût livré',
    calcTitle: 'Cet achat en Europe vaut-il le déplacement ?',
    calcIntro: 'Comparez une offre locale au prix de la voiture repérée en Europe, une fois livrée et immatriculée chez vous. Utilisez deux véhicules comparables en finition, kilométrage et garantie.',
    figures: 'Les montants à comparer', local: 'Prix total de l’offre locale', abroad: 'Prix d’achat du véhicule européen', fee: 'Forfait Doitz, transport inclus', tax: 'Taxes et immatriculation à destination', other: 'Autres frais à votre charge',
    estimate: 'Votre comparaison', resultEmpty: 'Renseignez le prix local et le prix du véhicule repéré pour afficher le résultat.', resultLabel: 'Coût livré estimé', feeHint: '2 700 € est le forfait de référence. Utilisez le montant de votre devis si vous en disposez.',
    extraHint: 'Saisissez 0 si l’absence de frais est confirmée. Laissez vide tout montant encore inconnu.',
    ready: 'Faire vérifier mon projet', transfer: 'Les montants renseignés accompagnent votre demande.', nojsCalc: 'Additionnez le prix européen, le forfait, les taxes et les autres frais. Soustrayez ce total au prix local pour obtenir votre écart.',
    calcForm: 'Décrire mon projet', first: 'Votre comparaison indicative', helper: 'Les prix affichés sont des estimations. Matthieu vérifiera les montants pour votre véhicule et votre destination.',
    currency: 'Montant en euros',
  },
  en: {
    lead: 'What car do you have in mind?',
    intro: 'Send me a listing or describe the car you’re looking for. Once I know your budget and where you’ll register it, I can help you decide whether to look further afield.',
    contact: 'Talk to Matthieu', identity: 'Matthieu Dalle-Berardinelli', role: 'Car broker · France & Luxembourg',
    next: 'Who you’ll talk to', after: 'What happens next', follow: 'We’ll go over the delivered price, my fee and what needs checking. Then you can decide whether you’d like me to take on the search.',
    direct: 'Contact Matthieu directly', emailLink: 'Send an email', message: 'Message on WhatsApp',
    step1: 'The car', step2: 'Your details', stepLabel: 'Step', of: 'of',
    intent: 'Where are you in your search?', listing: 'I found a listing', search: 'I’m looking for a car',
    listingUrl: 'Listing URL', criteria: 'What matters to you?', criteriaHint: 'For example, a particular model, a mileage limit or equipment you need.',
    market: 'Country of registration', choose: 'Select', country: ['France', 'Luxembourg'],
    budget: 'Total budget for the car delivered', low: 'Under €20,000', ranges: ['€20,000–€35,000','€35,000–€50,000','€50,000–€75,000','€75,000 or more'], unsure: 'Still deciding',
    when: 'When would you like to buy?', timings: ['As soon as I find the right car','Within 3 months','In 3 to 6 months','Later, I’m exploring'],
    about: 'How will you use it?', uses: ['Personal','Business'],
    name: 'Your first name', reply: 'How can I reach you?', email: 'Email', phone: 'Phone', phoneNumber: 'Phone number',
    note: 'Anything else I should know?', optional: 'optional', nextStep: 'Continue to contact details', back: 'Edit my project', recap: 'Your project so far',
    send: 'Send my project to Matthieu', prepare: 'Prepare an email to Matthieu', prepareWhatsApp: 'Use WhatsApp', preview: 'Choose how to send your enquiry. You can review it in your messaging app before sending it to Matthieu.',
    policy: 'Matthieu will use these details to review your request and contact you about your project.',
    received: 'Your project has been submitted.', receivedBody: 'Matthieu will review your project and get in touch using your preferred contact method.',
    nojs: 'To describe your project without JavaScript, contact Matthieu directly.', calcKicker: 'Delivered cost comparison',
    calcTitle: 'Is this car worth buying abroad?',
    calcIntro: 'Compare a local offer with the cost of buying a car in Europe and having it delivered and registered at home. Choose cars with similar trim, mileage and warranty cover.',
    figures: 'The prices to compare', local: 'Total price of the local offer', abroad: 'Purchase price of the European car', fee: 'Doitz fee, including transport', tax: 'Registration and taxes at destination', other: 'Other costs you will pay',
    estimate: 'Your comparison', resultEmpty: 'Enter the local price and the price of the European car to see your comparison.', resultLabel: 'Estimated delivered cost', feeHint: '€2,700 is the reference package. Enter the amount on your quote if you have one.',
    extraHint: 'Enter 0 when you have confirmed there is no charge. Leave an amount blank while it is unknown.',
    ready: 'Discuss my comparison', transfer: 'Your figures will be included in the enquiry.', nojsCalc: 'Add the European purchase price, fee, taxes and other costs. Subtract the total from the local price to find the difference.',
    calcForm: 'Describe my project', first: 'Your estimated comparison', helper: 'These figures are estimates. Matthieu will check them against the vehicle and its destination.',
    currency: 'Amount in euros',
  },
};

const routes = { fr:'/projet/', en:'/en/project/' };
const field = (label, input, id, hint = '') => `<div class="q-field"><label for="${id}">${label}</label>${input}${hint ? `<p class="q-hint" id="${id}-hint">${hint}</p>` : ''}</div>`;
const option = (value, label, selected = false) => `<option value="${value}"${selected ? ' selected' : ''}>${label}</option>`;
const select = (name, choices, choose, initial = '') => `<div class="q-select"><select name="${name}" id="q-${name}" required>${option('', choose, !initial)}${choices.map(([value, label]) => option(value, label, value === initial)).join('')}</select></div>`;
const radio = (name, value, label, checked = false) => `<label class="q-choice"><input type="radio" name="${name}" value="${value}" required${checked ? ' checked' : ''}><span>${label}</span></label>`;
const directLinks = t => `<div class="q-links"><a href="mailto:${mail}">${t.emailLink}</a><a href="${whatsapp}">${t.message}</a></div>`;
const hidden = name => `<input type="hidden" name="${name}" value="">`;
const leadUrl = lang => routes[lang] || routes.fr;

export function leadPage(lang = 'fr', market = '') {
  const language = lang === 'en' ? 'en' : 'fr';
  const t = text[language];
  const native = process.env.NETLIFY === 'true';
  const initialMarket = {fr:'FR',france:'FR',lu:'LU',luxembourg:'LU'}[String(market).toLowerCase()] || '';
  const budgets = ['under-20k','20-35k','35-50k','50-75k','75k-plus','undecided'].map((value, i) => [value, [t.low, ...t.ranges, t.unsure][i]]);
  const times = ['ready','3-months','6-months','exploring'].map((value,i) => [value, t.timings[i]]);
  return `<div class="q-section wrap"><header class="q-header"><div><p class="q-eyebrow">${t.contact}</p><h1>${t.lead}</h1></div><p class="q-intro">${t.intro}</p></header>
  <div class="q-layout"><div class="q-panel" id="project-panel">
  <form id="project-form" name="doitz-lead" method="POST" data-netlify="true" netlify-honeypot="bot-field" data-transport="${native ? 'netlify' : 'mail'}"${native ? '' : ' hidden'}>
    <input type="hidden" name="form-name" value="doitz-lead"><input type="hidden" name="language" value="${language}">
    ${['entry-page','campaign-source','campaign-name','comparison'].map(hidden).join('')}
    <div hidden aria-hidden="true"><label>Company website<input name="bot-field" tabindex="-1" autocomplete="off"></label></div>
    <p id="project-progress" class="q-progress" data-first="${t.stepLabel} 1 ${t.of} 2" data-last="${t.stepLabel} 2 ${t.of} 2" hidden></p>
    <section data-step="1"><h2 tabindex="-1">${t.step1}</h2><fieldset><legend>${t.intent}</legend><div class="q-choices">${radio('intent','listing',t.listing)}${radio('intent','search',t.search)}</div></fieldset>
    <noscript><p class="q-hint">${language === 'en' ? 'Fill in the listing link or the search criteria that match your project.' : 'Indiquez le lien de l’annonce ou les critères de recherche selon votre projet.'}</p></noscript>
    <div data-intent="listing">${field(t.listingUrl,'<input type="url" name="listing" id="q-listing" placeholder="https://" inputmode="url" maxlength="900">','q-listing')}</div>
    <div data-intent="search">${field(t.criteria,`<textarea name="criteria" id="q-criteria" rows="2" maxlength="700" aria-describedby="q-criteria-hint"></textarea>`,'q-criteria',t.criteriaHint)}</div>
    <div class="q-grid">${field(t.market,select('market',[['FR',t.country[0]],['LU',t.country[1]]],t.choose,initialMarket),'q-market')}${field(t.budget,select('budget',budgets,t.choose),'q-budget')}
    ${field(t.when,select('timing',times,t.choose),'q-timing')}${field(t.about,select('use',[['personal',t.uses[0]],['business',t.uses[1]]],t.choose),'q-use')}</div>
    <p class="q-summary" id="project-comparison" hidden></p>
    <button type="button" class="button q-submit" data-next hidden>${t.nextStep}</button></section>
    <section data-step="2"><h2 tabindex="-1">${t.step2}</h2>
    <div class="q-review" data-project-review hidden><h3>${t.recap}</h3><p></p><button type="button" class="q-back" data-back>${t.back}</button></div>
    ${field(t.name,'<input type="text" name="firstName" id="q-name" autocomplete="given-name" maxlength="80" required>','q-name')}
    <fieldset data-reply-options hidden><legend>${t.reply}</legend><div class="q-choices">${radio('reply-method','email',t.email,true)}${radio('reply-method','phone',t.phone)}</div></fieldset>
    <div data-reply="email">${field(t.email,'<input type="email" name="email" id="q-email" autocomplete="email" maxlength="180" required>','q-email')}</div>
    <div data-reply="phone" hidden>${field(t.phoneNumber,'<input type="tel" name="phone" id="q-phone" autocomplete="tel" maxlength="40">','q-phone')}</div>
    ${field(`${t.note} <span class="q-optional">(${t.optional})</span>`,'<textarea name="note" id="q-note" rows="2" maxlength="600"></textarea>','q-note')}
    <p class="q-hint q-policy">${t.policy}</p><p class="q-summary" data-draft-hint${native ? ' hidden' : ''}>${t.preview}</p>
    <div class="q-actions"><button type="submit" class="button q-submit">${native ? t.send : t.prepare}</button><button type="button" class="q-back" data-whatsapp hidden>${t.prepareWhatsApp}</button></div></section>
    <p class="q-feedback" role="status" id="project-feedback" tabindex="-1" hidden></p>
  </form>
  ${native ? '' : `<noscript><h2>${t.direct}</h2><p>${t.nojs}</p>${directLinks(t)}</noscript>`}
  <div class="q-success" id="project-success" hidden tabindex="-1"><h2>${t.received}</h2><p>${t.receivedBody}</p></div>
  </div><aside class="q-aside q-adviser"><img src="/media/real-inspection.webp" alt="" width="1280" height="853" loading="lazy"><div class="q-adviser-body"><p class="q-eyebrow">${t.next}</p><h2>${t.identity}</h2><p class="q-role">${t.role}</p><h3>${t.after}</h3><p>${t.follow}</p>${directLinks(t)}</div></aside></div></div>`;
}

export function calculatorPage(lang = 'fr') {
  const language = lang === 'en' ? 'en' : 'fr';
  const t = text[language];
  const amount = (name, label, value = '', hint = '') => field(label, `<div class="q-money"><input type="number" id="q-${name}" name="${name}" step="0.01" min="${['local','abroad'].includes(name) ? '0.01' : '0'}" max="99999999" inputmode="decimal" ${value ? `value="${value}"` : ''} ${hint ? `aria-describedby="q-${name}-hint"` : ''}><span aria-hidden="true">€</span></div>`, 'q-' + name, hint);
  return `<div class="q-section wrap"><header class="q-header"><div><p class="q-eyebrow">${t.calcKicker}</p><h1>${t.calcTitle}</h1></div><p class="q-intro">${t.calcIntro}</p></header>
  <div class="q-layout"><form class="q-panel" id="cost-form"><h2>${t.figures}</h2><div class="q-grid">${amount('local',t.local)}${amount('abroad',t.abroad)}</div>${amount('fee',t.fee,'2700',t.feeHint)}
  <div class="q-grid">${amount('tax',t.tax)}${amount('other',t.other)}</div><p class="q-hint">${t.extraHint}</p></form>
  <aside class="q-aside q-result"><p class="q-eyebrow">${t.estimate}</p><h2>${t.resultLabel}</h2><div aria-live="polite" aria-atomic="true"><output id="cost-total">—</output><p id="cost-detail">${t.resultEmpty}</p><p class="q-difference" id="cost-difference" hidden></p></div>
  <a class="button q-submit" href="${leadUrl(language)}?intent=listing" id="cost-transfer">${t.ready}</a><p class="q-hint" id="transfer-note" hidden>${t.transfer}</p></aside></div>
  <noscript><p>${t.nojsCalc} <a href="${leadUrl(language)}">${t.calcForm}</a></p></noscript><p class="q-footnote">${t.helper}</p></div>`;
}
