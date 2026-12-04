export const defaults = {
  distance: 12000,
  petrol: 1.8,
  home: 0.2,
  publicRate: 0.6,
  homeShare: 80,
  litres: 4.7,
  kwh: 17.1
};

export function cityEnergy(values) {
  const {distance, petrol, home, publicRate, homeShare, litres, kwh} = values;
  const blendedRate = (home * homeShare + publicRate * (100 - homeShare)) / 100;
  const toyota = litres * petrol;
  const fiat = kwh * blendedRate;
  return {toyota, fiat, advantage: (toyota - fiat) * distance / 100, parityRate: toyota / kwh};
}

export function formattedEnergy(values, lang) {
  const en = lang === 'en';
  const euro = new Intl.NumberFormat(en ? 'en-IE' : 'fr-FR', {style: 'currency', currency: 'EUR'});
  const decimal = new Intl.NumberFormat(en ? 'en-IE' : 'fr-FR', {maximumFractionDigits: 3});
  const {toyota, fiat, advantage, parityRate} = cityEnergy(values);
  const car = advantage > 0 ? 'Fiat 500e' : 'Toyota Yaris';
  const gap = euro.format(Math.abs(advantage));
  const result = Math.abs(advantage) < 0.005
    ? (en ? 'Both cars have the same annual energy bill.' : 'Le budget énergie annuel est identique.')
    : (en ? 'The ' + car + ' saves ' + gap + ' a year on energy.' : 'Sur l’énergie, la ' + car + ' vous fait économiser ' + gap + ' par an.');
  const rate = decimal.format(parityRate);
  return {
    result,
    toyota: euro.format(toyota),
    fiat: euro.format(fiat),
    threshold: en
      ? 'The energy bills match at about €' + rate + '/kWh. Below that average charging price, the Fiat costs less per kilometre.'
      : 'Les deux voitures reviennent au même prix vers ' + rate + ' €/kWh. En dessous de ce tarif moyen de recharge, la Fiat coûte moins cher au kilomètre.'
  };
}

function enableCalculator(section) {
  const form = section.querySelector('form');
  const results = section.querySelector('[data-results]');
  const invalid = form.querySelector('[data-invalid]');
  const fields = Object.keys(defaults);
  const lang = section.lang;
  function refresh() {
    if (!form.checkValidity()) {
      invalid.hidden = false;
      results.hidden = true;
      return;
    }
    invalid.hidden = true;
    const values = Object.fromEntries(fields.map(key => [key, form.elements.namedItem(key).valueAsNumber]));
    for (const [key, value] of Object.entries(formattedEnergy(values, lang))) {
      results.querySelector('[data-value="' + key + '"]').textContent = value;
    }
    const premiumA = form.elements.yarisInsurance.valueAsNumber;
    const premiumB = form.elements.fiatInsurance.valueAsNumber;
    const line = results.querySelector('[data-insurance]');
    line.hidden = !Number.isFinite(premiumA) && !Number.isFinite(premiumB);
    if (Number.isFinite(premiumA) && Number.isFinite(premiumB)) {
      const {toyota, fiat} = cityEnergy(values);
      const euro = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-IE', {style:'currency',currency:'EUR'});
      const yarisBill = euro.format(premiumA + toyota * values.distance / 100);
      const fiatBill = euro.format(premiumB + fiat * values.distance / 100);
      line.textContent = lang === 'fr'
        ? `Énergie et assurance par an : ${yarisBill} pour la Yaris, ${fiatBill} pour la Fiat.`
        : `Annual energy and insurance: ${yarisBill} for the Yaris and ${fiatBill} for the Fiat.`;
    } else {
      line.textContent = lang === 'fr'
        ? 'Renseignez les deux primes pour comparer énergie et assurance.'
        : 'Enter both premiums to compare energy and insurance.';
    }
    results.hidden = false;
  }
  form.addEventListener('input', refresh);
  form.addEventListener('submit', event => { event.preventDefault(); refresh(); });
  form.hidden = false;
  refresh();
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-city-costs]').forEach(enableCalculator);
}
