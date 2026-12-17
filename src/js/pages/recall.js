/* Recall drill: spaced-repetition flashcards (Leitner boxes 0–4) from data/exam2028.js.
   A card you know moves up a box and comes back less often; a card you miss drops to box 0.
   Keyboard: Space = show answer, 1 = again, 2 = unsure, 3 = got it. */

const recallBoxes = readStore('recall', {});           // card key → box 0..4
const recallKey = c => c[0] + ':' + c[1].slice(0, 40);
const boxNames = ['New / missed', 'Learning', 'Familiar', 'Secure', 'Mastered'];
const recall = { scope: readStore('recall-scope', 'all'), card: null, shown: false, streak: 0, seen: 0 };

function recallPool() {
  const s = recall.scope;
  return flashcards.filter(c => s === 'all' || c[0] === s || (s === 'peace' && c[0][0] === 'v') || (s === 'league' && c[0][0] === 'l'));
}
function pickCard() {
  const pool = recallPool();
  if (!pool.length) return null;
  // Weight low boxes heavily: box 0 ×16, 1 ×8, 2 ×4, 3 ×2, 4 ×1. Avoid immediate repeats.
  const weighted = pool.flatMap(c => Array(2 ** (4 - (recallBoxes[recallKey(c)] ?? 0))).fill(c)).filter(c => c !== recall.card);
  return (weighted.length ? weighted : pool)[Math.floor(Math.random() * (weighted.length || pool.length))];
}
const focusName = id => syllabus.flatMap(k => k.focus).find(f => f.id === id)?.q || '';

function recallStats() {
  const pool = recallPool();
  const counts = [0, 0, 0, 0, 0];
  pool.forEach(c => counts[recallBoxes[recallKey(c)] ?? 0]++);
  return `<div class="boxes">${counts.map((n, i) => `<div><span>${boxNames[i]}</span><i style="transform:scaleX(${pool.length ? n / pool.length : 0})"></i><span>${n}</span></div>`).join('')}</div>
    <p class="mono muted">${counts[4] + counts[3]} / ${pool.length} secure · session ${recall.seen} · streak ${recall.streak}</p>`;
}

function recallCard() {
  const c = recall.card;
  if (!c) return '<p>No cards in this scope.</p>';
  const box = recallBoxes[recallKey(c)] ?? 0;
  return `<article class="flash" aria-live="polite">
    <div class="flash-meta"><span>${E(c[0].toUpperCase())} · ${E(focusName(c[0]).slice(0, 60))}${focusName(c[0]).length > 60 ? '…' : ''}</span><span>Box ${box}</span></div>
    <p class="flash-q">${E(c[1])}</p>
    ${recall.shown ? `<p class="flash-a">${E(c[2])}</p>` : '<p class="muted">Say or write the answer in full, then reveal.</p>'}
    <div class="controls">${recall.shown
      ? `<button data-do="recall-grade" data-g="0">Again <span class="kbd">1</span></button><button data-do="recall-grade" data-g="1">Unsure <span class="kbd">2</span></button><button class="primary" data-do="recall-grade" data-g="2">Got it <span class="kbd">3</span></button>`
      : `<button class="primary" data-do="recall-show">Reveal answer <span class="kbd">Space</span></button><button data-do="recall-skip">Skip</button>`}</div>
  </article>`;
}

function recallPage() {
  recall.card ||= pickCard();
  const scopes = [['all', 'Both KQs'], ['peace', 'KQ1 Versailles'], ['league', 'KQ2 League'], ...syllabus.flatMap(k => k.focus.map(f => [f.id, f.id.toUpperCase()]))];
  return title('Recall drill', 'Active recall with spaced repetition. Testing yourself beats rereading: every card you get right comes back less often, every miss comes straight back.', `${flashcards.length} cards`) +
    `<div class="tabs" role="group" aria-label="Card scope">${scopes.map(([id, l]) => `<button data-do="recall-scope" data-id="${id}" ${recall.scope === id ? 'aria-pressed="true"' : ''}>${E(l)}</button>`).join('')}</div>
    <div class="recall-stage"><div id="recall-card">${recallCard()}</div><aside class="panel"><h4>Progress</h4><div id="recall-stats">${recallStats()}</div><div class="controls"><button data-do="recall-reset">Reset progress</button></div></aside></div>
    <p class="note"><strong>How to use it:</strong> answer out loud or on paper <em>before</em> revealing. Mark “Got it” only if you had the precise detail — the date, the number, the name. Ten minutes a day, every day, beats two hours once a week.</p>`;
}

function redrawRecall() {
  const card = $('#recall-card'), stats = $('#recall-stats');
  if (card) card.innerHTML = recallCard();
  if (stats) stats.innerHTML = recallStats();
}
registerAction('recall-show', () => { recall.shown = true; redrawRecall(); });
registerAction('recall-skip', () => { recall.card = pickCard(); recall.shown = false; redrawRecall(); });
registerAction('recall-grade', b => {
  const k = recallKey(recall.card), g = +b.dataset.g, box = recallBoxes[k] ?? 0;
  recallBoxes[k] = g === 2 ? Math.min(4, box + 1) : g === 1 ? Math.max(1, box) : 0;
  recall.streak = g === 2 ? recall.streak + 1 : 0;
  recall.seen++;
  writeStore('recall', recallBoxes);
  recall.card = pickCard(); recall.shown = false; redrawRecall();
});
registerAction('recall-scope', b => { recall.scope = b.dataset.id; writeStore('recall-scope', recall.scope); recall.card = pickCard(); recall.shown = false; route('recall'); });
registerAction('recall-reset', () => {
  if (!confirm('Reset all recall progress?')) return;
  Object.keys(recallBoxes).forEach(k => delete recallBoxes[k]);
  writeStore('recall', recallBoxes); redrawRecall();
});
document.addEventListener('keydown', e => {
  if (view !== 'recall' || e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === ' ' && !recall.shown && !e.target.closest?.('button')) { e.preventDefault(); App.actions['recall-show'](); }
  else if (recall.shown && ['1', '2', '3'].includes(e.key)) App.actions['recall-grade']({ dataset: { g: String(+e.key - 1) } });
});

registerPage('recall', { label: 'Recall drill', render: recallPage });
