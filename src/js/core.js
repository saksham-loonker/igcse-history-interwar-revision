/* Core: shared state, storage, HTML helpers and the page/action registry.
   Load order (see index.html): data/*.js → core.js → pages/*.js → main.js.
   Every page file calls registerPage(); every button with data-do="x" is handled by registerAction('x', fn). */

const main = document.querySelector('main');
const topicSelect = document.querySelector('#topics-select');
const nav = document.querySelector('#nav');
const cardIndex = Object.fromEntries(cards.map(c => [c.id, c]));
const themes = ['political', 'military', 'economic', 'social', 'ideological'];

/* ---------- registry ---------- */
const App = {
  pages: [],          // [{id, label, render, after?, leave?}] in nav order
  actions: {},        // data-do name → fn(button, event)
  inputs: {},         // field id → fn(field, event) on 'input'
  changes: {}         // field id → fn(field, event) on 'change'
};
/** Register a page. render() returns HTML; after() runs once it is in the DOM; leave() runs when navigating away. */
function registerPage(id, page) { App.pages.push({ id, ...page }); }
function registerAction(name, fn) { App.actions[name] = fn; }
function onInput(fieldId, fn) { App.inputs[fieldId] = fn; }
function onChange(fieldId, fn) { App.changes[fieldId] = fn; }
const pageById = id => App.pages.find(p => p.id === id);

/* ---------- storage ---------- */
const readStore = (key, fallback) => { try { return JSON.parse(localStorage.getItem('interwar-v1-' + key)) ?? fallback; } catch { return fallback; } };
const writeStore = (key, value) => { try { localStorage.setItem('interwar-v1-' + key, JSON.stringify(value)); } catch {} };

/* ---------- global state ---------- */
const reviewed = new Set(readStore('reviewed', []));
let topic = readStore('topic', 'peace');
if (!topics[topic]) topic = 'peace';
let view = 'home';

/* ---------- HTML helpers (all text passes through E) ---------- */
const E = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const $ = selector => main.querySelector(selector);
const rows = () => cards.filter(c => c.topic === topic).sort((a, b) => a.sort.localeCompare(b.sort));
const navPages = () => App.pages.filter(p => p.nav !== false);
const pageNumber = id => String(Math.max(0, navPages().findIndex(p => p.id === id))).padStart(2, '0');
const title = (name, description = '', tag = '') => `<div class="titlebar"><span class="sec-index">${pageNumber(view)}</span><div><h2 data-scramble>${E(name)}</h2>${description ? `<p class="muted">${E(description)}</p>` : ''}</div>${tag ? `<span class="sec-tag">${E(tag)}</span>` : ''}<button data-do="print">Print</button></div>`;
const tone = theme => `style="--tone:var(--${theme})"`;
const badges = values => `<span class="badge-row">${values.map(t => `<span class="badge" ${tone(t)}>${t}</span>`).join('')}</span>`;
const jump = (id, label = cardIndex[id].title) => `<button class="linkbtn" data-event="${id}">${E(label)}</button>`;
const list = (values, tag = 'ul') => `<${tag}>${values.map(s => `<li>${s}</li>`).join('')}</${tag}>`;
const textList = (values, tag = 'ul') => list(values.map(E), tag);
const block = (name, inner) => `<section class="section"><h3>${E(name)}</h3>${inner}</section>`;
const panel = (name, inner) => `<section class="panel"><h3>${E(name)}</h3>${inner}</section>`;
const fold = (summary, inner, open = false) => `<details${open ? ' open' : ''}><summary>${E(summary)}</summary><div class="event-body">${inner}</div></details>`;
const defs = pairs => `<dl>${pairs.map(([k, d]) => `<div class="definition"><dt><strong>${E(k)}</strong></dt><dd>${E(d)}</dd></div>`).join('')}</dl>`;
const incoming = id => edges.filter(e => e[1] === id);
const outgoing = id => edges.filter(e => e[0] === id);
const toggleSet = (set, key) => { set.has(key) ? set.delete(key) : set.add(key); };
const shuffle = values => { const a = [...values]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** A mark-scheme ladder: [[band, descriptor, example], ...] */
function ladder(data) {
  return `<div class="ladder">${data.map(([mark, desc, sample]) => `<article><h4>${E(mark)}</h4><p>${E(desc)}</p><p class="sample">${E(sample)}</p></article>`).join('')}</div>`;
}
/** A write-then-reveal exercise box. */
function exercise(id, prompt, model) {
  return `<div class="exercise"><label for="answer-${id}">${E(prompt)}</label><textarea id="answer-${id}" placeholder="Write your response here"></textarea><button data-do="reveal" data-id="${id}" aria-expanded="false">Reveal model answer</button><div class="note model-text" id="response-${id}" hidden>${E(model)}</div></div>`;
}

/* ---------- shell: nav + theme ---------- */
function showNav() {
  nav.innerHTML = navPages().map((p, i) => `<button data-view="${p.id}" ${p.id === view ? 'aria-current="page"' : ''}><span class="nav-index">${String(i).padStart(2, '0')}</span>${E(p.label)}</button>`).join('');
  topicSelect.innerHTML = Object.entries(topics).map(([id, t]) => `<option value="${id}">${E(t.title)}</option>`).join('');
  topicSelect.value = topic;
  topicSelect.hidden = view === 'paper2';

  const current = nav.querySelector('[aria-current=page]');
  if (!current || nav.scrollWidth <= nav.clientWidth) return;

  const rail = nav.getBoundingClientRect();
  const button = current.getBoundingClientRect();
  const inset = parseFloat(getComputedStyle(nav).paddingInlineStart);
  if (button.right > rail.right - inset) {
    nav.scrollLeft += button.right - rail.right + inset;
  } else if (button.left < rail.left + inset) {
    nav.scrollLeft += button.left - rail.left - inset;
  }
}
const themeBtn = document.querySelector('#theme');
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
  themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  writeStore('theme', t);
}
