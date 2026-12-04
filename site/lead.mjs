const mail = 'matthieu+doitz-auto@zennest.io';
const whatsapp = 'https://wa.me/33781727689';

const text = {
  fr: {
    lead: 'Qu’attendez-vous de votre prochaine voiture ?',
    intro: 'Pendant notre premier appel de 15 minutes, on précise vos critères, les économies à explorer et les vérifications utiles. Cet échange est gratuit et sans engagement. Vous pouvez aussi m’envoyer votre projet ci-dessous.',
    contact: 'Parler à Matthieu', identity: 'Matthieu Dalle-Berardinelli', role: 'Courtier automobile, fondateur de Doitz',
    next: 'Votre interlocuteur', after: 'Après votre demande', follow: 'Lors de notre premier échange, nous posons les bases de votre cahier des charges. Je vous explique où je chercherais, quels frais pèseraient sur votre achat et combien coûterait mon accompagnement.',
    direct: 'Contacter Matthieu directement', emailLink: 'Écrire par e-mail', message: 'Écrire sur WhatsApp',
    step1: 'Votre projet d’achat', step2: 'Vos coordonnées', stepLabel: 'Étape', of: 'sur',
    intent: 'Où en êtes-vous ?', listing: 'Faire vérifier une annonce', search: 'Confier ma recherche',
    listingUrl: 'Lien de l’annonce', criteria: 'À quoi vous servira la voiture ?', criteriaHint: 'Par exemple, combien de kilomètres parcourez-vous par an ? Avez-vous besoin de trois vraies places à l’arrière, d’un grand coffre ou d’un équipement précis ?',
    choose: 'Choisir',
    budget: 'Budget d’achat, frais compris', low: '15 000 € ou moins', ranges: ['Plus de 15 000 à moins de 20 000 €','20 000 à moins de 25 000 €','25 000 à moins de 35 000 €','35 000 à moins de 50 000 €','50 000 à moins de 75 000 €','75 000 à moins de 100 000 €','100 000 à moins de 150 000 €','150 000 € et plus'], unsure: 'Encore à définir',
    when: 'Quand souhaitez-vous acheter ?', timings: ['Dès que je trouve le bon véhicule','Sous 3 mois','Dans 3 à 6 mois','Plus tard, je me renseigne'],
    about: 'Dans quel cadre achetez-vous ?', uses: ['Personnel','Professionnel'],
    name: 'Votre prénom', reply: 'Comment vous joindre ?', email: 'E-mail', phone: 'Téléphone', phoneNumber: 'Numéro de téléphone',
    note: 'Une précision utile ?', optional: 'facultatif', nextStep: 'Passer aux coordonnées', back: 'Modifier mon projet', recap: 'Votre projet en bref',
    send: 'Envoyer mon projet à Matthieu', prepare: 'Préparer mon e-mail à Matthieu', prepareWhatsApp: 'Utiliser WhatsApp', preview: 'Choisissez votre messagerie. Vous pourrez relire votre demande avant de l’envoyer à Matthieu.',
    policy: 'Matthieu utilisera ces renseignements pour étudier votre demande et vous recontacter au sujet de votre projet.',
    received: 'Votre demande a bien été transmise.', receivedBody: 'Matthieu reprendra les éléments de votre projet via le moyen de contact choisi.',
    nojs: 'Pour décrire votre projet sans JavaScript, contactez directement Matthieu.', calcKicker: 'Comparateur de prix d’achat',
    calcTitle: 'Quel est le vrai prix de cette offre ?',
    calcIntro: 'Prenez une offre locale pour un véhicule de finition, de kilométrage et d’état comparables. Sur l’offre que vous avez repérée, ajoutez au prix vendeur les frais nécessaires pour prendre le volant. Vous verrez ce qu’il reste de l’écart de prix.',
    figures: 'Les montants à comparer', local: 'Prix total de l’offre locale', abroad: 'Prix vendeur du véhicule repéré', fee: 'Forfait Doitz, transport inclus', tax: 'Taxes et immatriculation', other: 'Autres frais d’achat',
    estimate: 'Votre comparaison', resultEmpty: 'Renseignez le prix local et le prix du véhicule repéré pour afficher le résultat.', resultLabel: 'Coût d’acquisition estimé', feeHint: 'Le forfait particulier de référence est de 2 700 € TTC, transport standard inclus. Si vous avez un devis, reprenez son montant.',
    extraHint: 'Pour un achat aux enchères, comptez ici les frais de vente s’ils s’ajoutent au prix. Laissez vide un montant inconnu et saisissez 0 si vous avez confirmé qu’il n’y a rien à payer.',
    ready: 'Faire examiner cette offre', transfer: 'Les montants renseignés accompagnent votre demande.', nojsCalc: 'Additionnez le prix vendeur, le forfait, les taxes et les autres frais d’achat. Soustrayez ce total au prix de l’offre locale pour connaître l’écart.',
    calcForm: 'Décrire mon projet', first: 'Votre comparaison indicative', helper: 'Lors de l’étude de votre projet, je regarde aussi ce que cette voiture vous coûtera à l’usage, selon votre kilométrage, son entretien et sa fiscalité.',
    currency: 'Montant en euros',
  },
  en: {
    lead: 'What do you need from your next car?',
    intro: 'Our first 15-minute call is free and carries no obligation. We’ll discuss your must-haves, where there may be savings and what needs checking. You can also send your brief below.',
    contact: 'Talk to Matthieu', identity: 'Matthieu Dalle-Berardinelli', role: 'Car broker and founder of Doitz',
    next: 'Who you’ll talk to', after: 'What happens next', follow: 'On our first call we’ll draw up your buying brief. I’ll explain where I’d look, which costs could affect the deal and what I’d charge to handle the purchase.',
    direct: 'Contact Matthieu directly', emailLink: 'Send an email', message: 'Message on WhatsApp',
    step1: 'Your buying plans', step2: 'Your details', stepLabel: 'Step', of: 'of',
    intent: 'Where are you in your search?', listing: 'Check a listing for me', search: 'Find a car for me',
    listingUrl: 'Listing URL', criteria: 'How will you use the car?', criteriaHint: 'For example, how far do you drive each year? Do you need three full seats in the back, space for equipment or a particular feature?',
    choose: 'Select',
    budget: 'Purchase budget, including fees', low: '€15,000 or less', ranges: ['Above €15,000 and below €20,000','€20,000 to under €25,000','€25,000 to under €35,000','€35,000 to under €50,000','€50,000 to under €75,000','€75,000 to under €100,000','€100,000 to under €150,000','€150,000 or more'], unsure: 'Still deciding',
    when: 'When would you like to buy?', timings: ['As soon as I find the right car','Within 3 months','In 3 to 6 months','Later, I’m exploring'],
    about: 'Is this a personal or business purchase?', uses: ['Personal','Business'],
    name: 'Your first name', reply: 'How can I reach you?', email: 'Email', phone: 'Phone', phoneNumber: 'Phone number',
    note: 'Anything else I should know?', optional: 'optional', nextStep: 'Continue to contact details', back: 'Edit my project', recap: 'Your project so far',
    send: 'Send my project to Matthieu', prepare: 'Prepare an email to Matthieu', prepareWhatsApp: 'Use WhatsApp', preview: 'Choose how to send your enquiry. You can review it in your messaging app before sending it to Matthieu.',
    policy: 'Matthieu will use these details to review your request and contact you about your project.',
    received: 'Your project has been submitted.', receivedBody: 'Matthieu will review your project and get in touch using your preferred contact method.',
    nojs: 'To describe your project without JavaScript, contact Matthieu directly.', calcKicker: 'Purchase cost comparison',
    calcTitle: 'What would this car actually cost?',
    calcIntro: 'Start with a local car of similar trim, mileage and condition. For the offer you are considering, add the fees you would pay to get it on the road. You’ll see how much of the price difference is left.',
    figures: 'The prices to compare', local: 'Total price of the local offer', abroad: 'Seller’s price for the car you found', fee: 'Doitz fee, including transport', tax: 'Tax and registration', other: 'Other purchase costs',
    estimate: 'Your comparison', resultEmpty: 'Enter the local price and the seller’s price to see your comparison.', resultLabel: 'Estimated purchase cost', feeHint: 'The standard private-buyer package is €2,700 including VAT and standard transport. Enter the amount on your quote if you have one.',
    extraHint: 'If you are buying at auction, include any buyer’s fees charged on top of the bid. Leave unknown amounts blank and enter 0 when you have confirmed there is no charge.',
    ready: 'Ask Matthieu to check this offer', transfer: 'Your figures will be included in the enquiry.', nojsCalc: 'Add the seller’s price, brokerage fee, taxes and other purchase costs. Subtract the total from the local price to find the difference.',
    calcForm: 'Describe my project', first: 'Your estimated comparison', helper: 'When we look at your project together, I’ll also consider how much the car will cost to run, given your mileage, its servicing needs and the tax that applies.',
    currency: 'Amount in euros',
  },
};

const routes = { fr:'/projet/', en:'/en/project/' };
const field = (label, input, id, hint = '') => `<div class="q-field"><label for="${id}">${label}</label>${input}${hint ? `<p class="q-hint" id="${id}-hint">${hint}</p>` : ''}</div>`;
const option = (value, label) => `<option value="${value}">${label}</option>`;
const select = (name, choices, choose) => `<div class="q-select"><select name="${name}" id="q-${name}" required>${option('', choose)}${choices.map(([value, label]) => option(value, label)).join('')}</select></div>`;
const radio = (name, value, label, checked = false) => `<label class="q-choice"><input type="radio" name="${name}" value="${value}" required${checked ? ' checked' : ''}><span>${label}</span></label>`;
const directLinks = t => `<div class="q-links"><a href="mailto:${mail}">${t.emailLink}</a><a href="${whatsapp}">${t.message}</a></div>`;
const hidden = name => `<input type="hidden" name="${name}" value="">`;
const leadUrl = lang => routes[lang] || routes.fr;

export function leadPage(lang = 'fr') {
  const language = lang === 'en' ? 'en' : 'fr';
  const t = text[language];
  const native = process.env.NETLIFY === 'true';
  const budgets = ['up-to-15k','over-15k-under-20k','20-25k','25-35k','35-50k','50-75k','75-100k','100-150k','150k-plus','undecided'].map((value, i) => [value, [t.low, ...t.ranges, t.unsure][i]]);
  const times = ['ready','3-months','6-months','exploring'].map((value,i) => [value, t.timings[i]]);
  return `<div class="q-section wrap"><header class="q-header"><div><p class="q-eyebrow">${t.contact}</p><h1>${t.lead}</h1></div><div><p class="q-intro">${t.intro}</p><a class="text-link" href="tel:+33781727689">${language==='fr'?'Appeler Matthieu':'Call Matthieu'} · +33 7 81 72 76 89</a></div></header>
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
    <div class="q-grid">${field(t.budget,select('budget',budgets,t.choose),'q-budget')}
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
