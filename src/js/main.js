/* Router and global event wiring. Pages and actions are registered in pages/*.js. */

const header = document.querySelector('.site-head');

function updateHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
}

function render() {
  const page = pageById(view) || pageById('home');
  main.innerHTML = page.render();
  showNav();
  page.after?.();
  FX.afterRender(page.id);
}

function route(next, id, update = true) {
  if (!pageById(next)) next = 'home';
  pageById(view)?.leave?.();
  if (id && cardIndex[id]) topic = cardIndex[id].topic;
  view = next; writeStore('topic', topic);
  if (update) {
    const hash = '#' + next + (id ? '/' + id : '');
    if (location.hash !== hash) history.pushState(null, '', hash);
  }
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
  main.focus({ preventScroll: true });
  if (id && pageById(next).open) {
    updateHeaderHeight();
    pageById(next).open(id);
  }
}

function hashRoute() {
  const [next, id] = location.hash.slice(1).split('/');
  if (next === 'main') return;
  route(next, id, false);
}

/* ---------- generic actions ---------- */
registerAction('print', () => window.print());
registerAction('reveal', b => {
  const el = $('#response-' + b.dataset.id);
  el.hidden = !el.hidden; b.setAttribute('aria-expanded', !el.hidden);
  b.textContent = el.hidden ? 'Reveal model answer' : 'Hide model answer';
});
registerAction('copy', b => {
  const box = b.closest('.panel') || b.parentElement;
  const text = box ? box.innerText : '';
  if (navigator.clipboard && text) navigator.clipboard.writeText(text).then(() => { const t = b.textContent; b.textContent = 'Copied ✓'; setTimeout(() => b.textContent = t, 1200); }).catch(() => {});
});

/* ---------- wiring ---------- */
if (typeof ResizeObserver === 'function') {
  new ResizeObserver(updateHeaderHeight).observe(header);
}

window.addEventListener('hashchange', hashRoute);
themeBtn.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
topicSelect.addEventListener('change', () => { topic = topicSelect.value; App.actions['topic-changed']?.(); route(view); });

document.addEventListener('click', event => {
  const b = event.target.closest('button');
  if (!b) return;
  if (b.dataset.topic) { topic = b.dataset.topic; App.actions['topic-changed']?.(); }
  if (b.dataset.view) { route(b.dataset.view, b.dataset.id); return; }
  if (App.actions['before-click']?.(b, event) === false) return;
  if (b.dataset.event) { route('events', b.dataset.event); return; }
  const action = App.actions[b.dataset.do];
  if (action) action(b, event);
});
main.addEventListener('input', event => App.inputs[event.target.id]?.(event.target, event));
main.addEventListener('change', event => App.changes[event.target.id]?.(event.target, event));

let printDetails = [];
window.addEventListener('beforeprint', () => {
  printDetails = [...main.querySelectorAll('details')].map(d => [d, d.open]);
  printDetails.forEach(([d]) => d.open = true);
});
window.addEventListener('afterprint', () => printDetails.forEach(([d, open]) => d.open = open));

setTheme(readStore('theme', 'dark'));
FX.init();
hashRoute();
