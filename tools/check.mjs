// Validate content integrity and smoke-render every page in a stubbed DOM. No dependencies.
// Usage: node tools/check.mjs   (exit code 1 on any problem)
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);

/* A permissive DOM stand-in: every property is another stub, every call returns a stub. */
const store = new Map();
const makeStub = () => {
  const props = {};
  const stub = new Proxy(function () {}, {
    get(_, k) {
      if (k === Symbol.toPrimitive) return () => 0;
      if (k === Symbol.iterator) return function* () {};
      if (k === 'then') return undefined;
      if (k in props) return props[k];
      if (k === 'dataset') return (props[k] = {});
      if (k === 'style') return (props[k] = { setProperty() {} });
      return stub;
    },
    set(_, k, v) { props[k] = v; return true; },
    apply() { return stub; }
  });
  return stub;
};
const dom = makeStub();
const ctx = {
  console, Date, Math, JSON, Map, Set, Number, String, Object, Array, Promise, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
  document: dom, localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
  location: { hash: '' }, history: { pushState() {} }, navigator: {}, matchMedia: () => ({ matches: false }),
  getComputedStyle: () => ({ getPropertyValue: () => '' }), devicePixelRatio: 1, scrollTo() {}, addEventListener() {}
};
ctx.window = ctx;
vm.createContext(ctx);
const problems = [];
const debug = process.env.DEBUG_PAGE;
for (const f of files) {
  try { vm.runInContext(readFileSync(resolve(root, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { problems.push(`load ${f}: ${e.message}`); }
}
const get = name => vm.runInContext(`typeof ${name} === 'undefined' ? undefined : ${name}`, ctx);

/* ---------- data integrity ---------- */
const cards = get('cards'), edges = get('edges'), topics = get('topics'), bank = get('bank'), syllabus = get('syllabus');
const ids = new Set();
for (const c of cards) {
  if (ids.has(c.id)) problems.push(`duplicate card id ${c.id}`);
  ids.add(c.id);
  for (const k of ['title', 'topic', 'sort', 'date', 'summary', 'facts', 'significance', 'change', 'terms', 'angles', 'source'])
    if (c[k] === undefined) problems.push(`card ${c.id} missing ${k}`);
  if (!topics[c.topic]) problems.push(`card ${c.id} has unknown topic ${c.topic}`);
}
const need = (id, where) => { if (!ids.has(id)) problems.push(`${where}: unknown card id "${id}"`); };
edges.forEach(([a, b], i) => { need(a, `edge ${i}`); need(b, `edge ${i}`); });
for (const [t, meta] of Object.entries(topics)) {
  meta.pairs.forEach(([a, b], i) => { need(a, `${t} pair ${i}`); need(b, `${t} pair ${i}`); });
  meta.chains.forEach((chain, i) => chain.forEach((id, j) => {
    need(id, `${t} chain ${i}`);
    if (j && !edges.some(e => e[0] === chain[j - 1] && e[1] === id)) problems.push(`${t} chain ${i}: no edge ${chain[j - 1]} → ${id}`);
  }));
}
Object.keys(get('cardContext')).forEach(id => need(id, 'cardContext'));
const focusIds = new Set(syllabus.flatMap(k => k.focus.map(f => f.id)));
syllabus.forEach(k => k.focus.forEach(f => f.cards.forEach(id => need(id, `focus ${f.id}`))));
bank.forEach((m, i) => {
  const where = `bank[${i}] "${m.q?.slice(0, 40)}"`;
  if (!['a', 'b', 'c'].includes(m.part)) problems.push(`${where}: bad part`);
  need(m.card, where);
  if (!focusIds.has(m.focus)) problems.push(`${where}: unknown focus "${m.focus}"`);
  if (!Array.isArray(m.answer) || !m.answer.every(p => Array.isArray(p) && p.every(r => r.length === 3))) problems.push(`${where}: answer must be paragraphs of [AO,label,text]`);
  if (!m.plan?.length || !m.why || !m.weak) problems.push(`${where}: needs plan, why and weak`);
  if (m.part === 'c' && !m.answer.at(-1).some(r => r[1] === 'Judgement')) problems.push(`${where}: (c) answer must end with a Judgement paragraph`);
});
for (const f of focusIds) for (const p of ['a', 'b', 'c'])
  if (p !== 'a' && !bank.some(m => m.focus === f && m.part === p) && !(p === 'b' && f === 'v4')) problems.push(`coverage: no part (${p}) question for focus ${f}`);
if (get('p2').length !== get('p2Instructions').length) problems.push('p2 and p2Instructions must have the same length');
for (const pack of get('paper2Packs')) {
  const letters = pack.sources.map(([letter]) => letter).join('');
  if (letters !== 'ABCDEF') problems.push(`Paper 2 ${pack.name}: expected sources A–F in order`);
  for (const [name, letter] of pack.drills) {
    if (!letters.includes(letter)) problems.push(`Paper 2 ${pack.name} drill ${name}: unknown source "${letter}"`);
  }
}

/* ---------- render every page ---------- */
const pages = get('App').pages;
for (const p of pages) {
  try {
    const out = vm.runInContext(`route(${JSON.stringify(p.id)}); pageById(${JSON.stringify(p.id)}).render()`, ctx);
    if (typeof out !== 'string' || out.length < 200) problems.push(`page ${p.id}: render returned too little`);
    if (debug === p.id) console.log(out);
    if (/\$\{|undefined|\[object Object\]/.test(out.replace(/<textarea[^]*?<\/textarea>/g, ''))) problems.push(`page ${p.id}: output contains "undefined", "[object Object]" or an unexpanded template`);
    if (p.id === 'paper2' && !(/id="manchuria-source"[\s\S]*id="abyssinia-source"/.test(out) &&
        !/Versailles (practice paper|context bank)/.test(out))) {
      problems.push('Paper 2 should show Manchuria above Abyssinia and focus on those two topics');
    }
  } catch (e) { problems.push(`page ${p.id}: ${e.stack.split('\n').slice(0, 2).join(' ')}`); }
}
// Render every Paper 1 question and both topics' notes.
for (let i = 0; i < bank.length; i++) {
  try { vm.runInContext(`route('paper1','${i}'); if(!pageById('paper1').render().includes(${JSON.stringify(bank[i].q.slice(0, 30))}.replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])))) throw new Error('question not shown')`, ctx); }
  catch (e) { problems.push(`paper1 question ${i}: ${e.message}`); }
}
for (const t of Object.keys(topics)) {
  try { vm.runInContext(`topic='${t}'; route('notes'); route('events'); route('map'); route('links'); route('timeline')`, ctx); }
  catch (e) { problems.push(`topic ${t}: ${e.message}`); }
}

const counts = { cards: cards.length, edges: edges.length, questions: bank.length, focusPoints: focusIds.size, pages: pages.length };
if (problems.length) { console.error(`✗ ${problems.length} problem(s):\n - ` + problems.join('\n - ')); process.exit(1); }
console.log('✓ All checks passed', counts);
