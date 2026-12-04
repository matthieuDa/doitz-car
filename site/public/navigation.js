const trigger = document.querySelector('.menu-toggle');
const nav = document.getElementById('mast-nav');
if (trigger && nav) {
  function toggle(open) {
    trigger.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open',open);
  }
  trigger.addEventListener('click', () => toggle(trigger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') { toggle(false); trigger.focus(); }
  });
  document.addEventListener('click', event => { if (!event.target.closest('.masthead')) toggle(false); });
}
// Keep the visitor's chosen project and campaign source when following internal links.
const source = new URLSearchParams(location.search);
const fields = ['utm_source', 'utm_medium', 'utm_campaign'];
for (const link of document.querySelectorAll('a[href^="/"]')) {
  const url = new URL(link.href);
  if (url.origin !== location.origin) continue;
  const keys = link.closest('.locale') ? [...fields,'intent','use'] : fields;
  for (const key of keys) {
    const value = source.get(key);
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value.slice(0,100));
  }
  if (url.search) link.href = url.href;
}

const articleContents = document.querySelector('.ed-toc details');
if (articleContents && window.matchMedia('(max-width: 700px)').matches) {
  articleContents.open = false;
}
