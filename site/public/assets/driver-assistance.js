const comparison = document.querySelector('.adas-compare');
if (comparison) {
  const controls = comparison.querySelector('.adas-controls');
  const [first, second] = controls.querySelectorAll('select');
  const toggle = controls.querySelector('button');
  const cells = comparison.querySelectorAll('[data-car]');
  const status = comparison.querySelector('.adas-status');
  const french = document.documentElement.lang === 'fr';
  let showAll = false;
  function refresh() {
    for (const cell of cells) cell.hidden = !showAll && ![first.value,second.value].includes(cell.dataset.car);
    for (const option of first.options) option.disabled = option.value === second.value;
    for (const option of second.options) option.disabled = option.value === first.value;
    toggle.textContent = showAll ? toggle.dataset.pair : toggle.dataset.all;
    toggle.setAttribute('aria-pressed',String(showAll));
    status.textContent = showAll ? (french?'Les quatre équipements sont affichés.':'Showing all four packages.') :
      [first.selectedOptions[0].textContent,second.selectedOptions[0].textContent].join(' / ');
  }
  controls.addEventListener('change',()=>{ showAll=false; refresh(); });
  toggle.addEventListener('click',()=>{ showAll=!showAll; refresh(); });
  controls.hidden=false;
  refresh();
}
