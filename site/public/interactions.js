(() => {
  'use strict';
  const en = document.documentElement.lang.toLowerCase().startsWith('en');
  const label = (fr, english) => en ? english : fr;
  const formatMoney = new Intl.NumberFormat(en ? 'en-IE' : 'fr-FR', {style:'currency', currency:'EUR', maximumFractionDigits:2, minimumFractionDigits:0});
  const money = n => formatMoney.format(n);
  const percent = new Intl.NumberFormat(en ? 'en-IE' : 'fr-FR', {style:'percent', maximumFractionDigits:1});
  const fields = ['local', 'abroad', 'fee', 'tax', 'other'];
  const amountNames = [
    label('Offre locale', 'Local offer'), label('Véhicule européen', 'European car'),
    label('Forfait transport inclus', 'Fee including transport'), label('Taxes et immatriculation', 'Tax and registration'), label('Autres frais','Other costs')
  ];

  function setupCalculator(form) {
    const query = new URLSearchParams(location.search);
    for (const key of ['local', 'abroad']) {
      const value = query.get(key);
      if (value && /^\d{1,8}(?:\.\d{1,2})?$/.test(value) && Number(value) > 0) {
        form.elements[key].value = value;
      }
    }
    const total = document.querySelector('#cost-total');
    const detail = document.querySelector('#cost-detail');
    const difference = document.querySelector('#cost-difference');
    const link = document.querySelector('#cost-transfer');
    const transferNote = document.querySelector('#transfer-note');
    const empty = detail.textContent;
    const baseLink = link.getAttribute('href');
    function update() {
      const inputs = fields.map(key => form.elements[key]);
      const values = inputs.map(el => el.value === '' ? null : el.valueAsNumber);
      const invalid = inputs.some(el => !el.validity.valid);
      const [local, abroad, fee, tax, other] = values;
      link.setAttribute('href', baseLink);
      difference.hidden = transferNote.hidden = true;
      if (invalid || [local, abroad].includes(null)) {
        total.value = '—';
        detail.textContent = invalid ? label('Vérifiez les montants. Les prix doivent être positifs et les frais peuvent être nuls.','Check your amounts. Prices must be positive and costs may be zero.') : empty;
        return;
      }
      const subtotal = abroad + (fee ?? 0) + (tax ?? 0) + (other ?? 0);
      const known = ![fee, tax, other].includes(null);
      const delta = Math.round((local - subtotal) * 100) / 100;
      total.value = money(subtotal);
      detail.textContent = known
        ? label('Total estimé, tous les postes renseignés.','Estimated total, all cost items supplied.')
        : label('Sous-total provisoire. À confirmer : ', 'Provisional subtotal. Still to confirm: ') + amountNames.filter((_,i) => values[i] === null).join(', ') + '.';
      if (known) {
        const amount = `${money(Math.abs(delta))} (${percent.format(Math.abs(delta) / local)})`;
        difference.textContent = delta === 0
          ? label('Les deux options reviennent au même prix.', 'Both options cost the same.')
          : delta > 0
            ? label('Gain estimé par rapport à l’offre locale : ', 'Estimated saving against the local offer: ') + amount + '.'
            : label('Surcoût estimé par rapport à l’offre locale : ', 'Estimated additional cost against the local offer: ') + amount + '.';
        difference.hidden = false;
      }
      const url = new URL(baseLink, location.href);
      fields.forEach((key,i) => { if (values[i] !== null) url.searchParams.set(key, String(values[i])); });
      link.href = url.href;
      transferNote.hidden = false;
    }
    form.addEventListener('input', update);
    form.addEventListener('submit', event => { event.preventDefault(); update(); });
    update();
  }

  function setupProject(form) {
    const get = name => form.elements.namedItem(name);
    const params = new URLSearchParams(location.search);
    const native = form.dataset.transport === 'netlify' && !form.hasAttribute('data-netlify');
    const first = form.querySelector('[data-step="1"]');
    const last = form.querySelector('[data-step="2"]');
    const next = form.querySelector('[data-next]');
    const back = form.querySelector('[data-back]');
    const submit = form.querySelector('[type=submit]');
    const whatsapp = form.querySelector('[data-whatsapp]');
    const feedback = document.querySelector('#project-feedback');
    const progress = document.querySelector('#project-progress');
    const review = form.querySelector('[data-project-review]');
    const success = document.querySelector('#project-success');
    const draftLabel = label('Préparer mon e-mail à Matthieu','Prepare an email to Matthieu');
    let waiting = false;
    const choice = params.get('intent');
    if (['listing','search'].includes(choice)) get('intent').value = choice;
    const market = (params.get('market') || '').toUpperCase();
    if (['LU','FR'].includes(market)) get('market').value = market;
    if (!native) submit.textContent = draftLabel;
    form.querySelector('[data-draft-hint]').hidden = native;
    whatsapp.hidden = native;
    const previous = document.referrer ? new URL(document.referrer) : null;
    get('entry-page').value = previous ? previous.origin === location.origin ? previous.pathname.slice(0,200) : previous.hostname : '';
    const entryParams = previous?.origin === location.origin ? previous.searchParams : null;
    const campaign = name => (params.get(name) || entryParams?.get(name) || '').slice(0,100);
    get('campaign-source').value = campaign('utm_source');
    get('campaign-name').value = campaign('utm_campaign');

    const compared = fields.map(key => {
      const raw = params.get(key);
      if (raw === null || !/^\d{1,8}(\.\d{1,2})?$/.test(raw)) return null;
      return Number(raw);
    });
    if (compared[0] > 0 && compared[1] > 0) {
      get('comparison').value = amountNames.map((name,i) => name + ' : ' + (compared[i] === null ? label('à confirmer','to confirm') : money(compared[i]))).join(' · ');
      const summary = document.querySelector('#project-comparison');
      summary.textContent = get('comparison').value;
      summary.hidden = false;
    }

    function syncConditional(selector, key, selected) {
      for (const wrapper of form.querySelectorAll(selector)) {
        const active = wrapper.dataset[key] === selected;
        const el = wrapper.querySelector('input,textarea');
        wrapper.hidden = !active;
        el.disabled = !active;
        el.required = active;
      }
    }
    function sync() {
      syncConditional('[data-intent]', 'intent', get('intent').value);
      syncConditional('[data-reply]', 'reply', get('reply-method').value);
    }
    function step(number, focus = true) {
      first.hidden = number !== 1;
      last.hidden = number !== 2;
      progress.textContent = number === 1 ? progress.dataset.first : progress.dataset.last;
      progress.dataset.stage = String(number);
      if (number === 2) {
        const criteria = get('intent').value === 'listing' ? get('listing').value : get('criteria').value;
        const summary = ['budget', 'market', 'timing', 'use'].map(name => get(name).selectedOptions[0].textContent);
        review.querySelector('p').textContent = [criteria.trim(), summary.join(' · ')].join('\n');
        review.hidden = false;
      }
      feedback.hidden = true;
      if (focus) (number === 1 ? first : last).querySelector('h2').focus();
    }
    function check(section) {
      const invalid = Array.from(section.querySelectorAll('input, textarea, select')).find(el => !el.disabled && !el.checkValidity());
      if (!invalid) return true;
      invalid.focus();
      invalid.reportValidity();
      return false;
    }
    function validateFields() {
      const listing = get('listing');
      const usableUrl = !listing.value || /^https?:\/\//i.test(listing.value);
      listing.setCustomValidity(!listing.disabled && !usableUrl ? label('Indiquez le lien complet en http ou https.', 'Enter the full http or https link.') : '');
      const phone = get('phone');
      phone.setCustomValidity(!phone.disabled && phone.value && phone.value.replace(/\D/g,'').length < 6 ? label('Indiquez un numéro de téléphone complet.', 'Enter your full phone number.') : '');
      [get('firstName'), get('criteria')].forEach(el => {
        el.setCustomValidity(!el.disabled && el.value && !el.value.trim() ? label('Complétez ce champ.', 'Complete this field.') : '');
      });
    }
    function advance() {
      validateFields();
      if (check(first)) step(2);
    }
    function notify(message) {
      feedback.textContent = message;
      feedback.hidden = false;
      feedback.focus();
    }
    function draft(channel = 'email') {
      const s = name => get(name).value.trim();
      const selected = name => get(name).selectedOptions[0]?.textContent || '';
      const intent = s('intent') === 'listing' ? label('Annonce repérée','Found a listing') : label('Recherche sur mesure','Car search');
      const lines = [
        label('Bonjour Matthieu,','Hello Matthieu,'), '', intent,
        s('intent') === 'listing' ? s('listing') : s('criteria'),
        label('Immatriculation','Registration') + ' : ' + selected('market'),
        label('Budget total','Total budget') + ' : ' + selected('budget'),
        label('Échéance','Timing') + ' : ' + selected('timing'),
        label('Usage','Use') + ' : ' + selected('use'),
        s('comparison'), s('note'), '', s('firstName'),
        s('reply-method') === 'phone' ? s('phone') : s('email'),
      ].filter((line,index) => line || index === 1);
      const body = lines.join('\n');
      const subject = label('Projet automobile Doitz','Doitz car enquiry') + ' – ' + intent;
      const email = document.createElement('a');
      email.href = 'mailto:matthieu+doitz-auto@zennest.io?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      email.textContent = label('Ouvrir mon e-mail', 'Open my email');
      const chat = document.createElement('a');
      chat.href = 'https://wa.me/33781727689?text=' + encodeURIComponent(body);
      chat.target = '_blank';
      chat.rel = 'noopener noreferrer';
      chat.textContent = label('Ouvrir mon projet dans WhatsApp', 'Open my enquiry in WhatsApp');
      const chosen = channel === 'whatsapp' ? chat : email;
      chosen.click();
      notify(label('Votre récapitulatif est prêt. Relisez-le et envoyez-le dans votre messagerie.', 'Your summary is ready. Review and send it in your messaging app.'));
      feedback.append(document.createElement('br'), chosen);
      if (native) feedback.append(' · ', chat);
    }
    form.querySelector('[data-reply-options]').hidden = false;
    form.noValidate = true;
    form.hidden = progress.hidden = next.hidden = back.hidden = false;
    form.addEventListener('change', sync);
    next.addEventListener('click', advance);
    back.addEventListener('click', () => step(1));
    whatsapp.addEventListener('click', () => {
      validateFields();
      if (check(last)) draft('whatsapp');
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (waiting) return;
      if (!first.hidden) return advance();
      validateFields();
      if (!check(last)) return;
      if (!native) return draft();
      waiting = true;
      submit.disabled = back.disabled = true;
      const idleLabel = submit.textContent;
      submit.textContent = label('Envoi en cours…', 'Sending…');
      feedback.hidden = true;
      try {
        const response = await fetch('/', {
          method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(new FormData(form)).toString(),
          signal:AbortSignal.timeout(20000),
        });
        if (!response.ok) throw new Error('Rejected');
        // Netlify’s default form receipt has this message. A static rewrite to the homepage is not a receipt.
        const html = new DOMParser().parseFromString(await response.text(),'text/html');
        if (!/your form submission has been received|thank you for (?:your|the) submission/i.test(html.body.textContent)) throw new Error('Unconfirmed');
        form.hidden = true;
        success.hidden = false;
        success.focus();
      } catch {
        notify(label('La réception de votre demande n’a pas pu être confirmée. Gardez vos réponses et envoyez le récapitulatif à Matthieu.', 'We could not confirm receipt. Your answers are still here. Send the summary to Matthieu directly.'));
        const alternative = document.createElement('button');
        alternative.type = 'button';
        alternative.className = 'q-back';
        alternative.textContent = draftLabel;
        alternative.addEventListener('click', () => draft());
        feedback.append(document.createElement('br'), alternative);
      } finally {
        waiting = false;
        submit.disabled = back.disabled = false;
        submit.textContent = idleLabel;
      }
    });
    sync();
    step(1, false);
  }
  const projects = document.getElementById('project-form');
  const calculator = document.getElementById('cost-form');
  if (projects) setupProject(projects);
  if (calculator) setupCalculator(calculator);
})();
