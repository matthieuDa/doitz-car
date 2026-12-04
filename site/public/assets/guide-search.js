const search = document.querySelector('.guide-search');
const query = search.querySelector('input');
const status = search.querySelector('[data-guide-count]');
const menu = document.querySelector('.ed-topic-nav');

function normalize(text) {
  return text.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\be\s*(tech|tron)\b/g, 'e$1').trim();
}

const groups = Array.from(document.querySelectorAll('.ed-shelf[id]'), section => ({
  section,
  menuLink: menu.querySelector('a[href="#' + section.id + '"]'),
  items: Array.from(section.querySelectorAll('li'), item => ({
    item,
    text: normalize([item.querySelector('a').getAttribute('href'), ...Array.from(item.querySelectorAll('h3,p'), node => node.textContent)].join(' '))
  }))
}));

function filter() {
  const tokens = normalize(query.value).split(' ').filter(Boolean);
  let count = 0;
  for (const {section, menuLink, items} of groups) {
    let matches = 0;
    for (const {item, text} of items) {
      item.hidden = !tokens.every(token => text.includes(token));
      if (!item.hidden) matches++;
    }
    section.hidden = matches === 0;
    menuLink.hidden = section.hidden;
    count += matches;
  }
  menu.hidden = count === 0;
  status.textContent = tokens.length === 0 ? '' : count === 0 ? status.dataset.none : count + ' ' + (count === 1 ? status.dataset.one : status.dataset.many);
}

search.hidden = false;
query.addEventListener('input', filter);
window.addEventListener('pageshow', filter);
