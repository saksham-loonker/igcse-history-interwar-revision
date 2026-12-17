/* Overview: hero with the rotating globe, 2028 exam intelligence, the two key questions, search and the study loop. */

const secHead = (n, name, tag = '', extra = '') => `<div class="section-heading"><span class="sec-index">${n}</span><h2 data-scramble>${E(name)}</h2>${tag ? `<span class="sec-tag">${E(tag)}</span>` : ''}${extra}</div>`;

function home() {
  const ticker = ['Fourteen Points', 'Versailles', 'Diktat', 'Kapp Putsch', 'Ruhr', 'Hyperinflation', 'Geneva', 'Åland', 'Corfu', 'Locarno', 'Wall Street', 'Mukden', 'Lytton', 'Wal Wal', 'Hoare–Laval', 'Addis Ababa'];
  const tickerHtml = ticker.map(w => `<span>${E(w)} <i>/</i></span>`).join('');
  const stats = [[cards.length, 'Event cards'], [syllabus.reduce((n, k) => n + k.focus.length, 0), 'Focus points'], [bank.length, 'Model answers'], [flashcards.length, 'Recall cards']];
  const studyLoop = [
    ['Learn', 'Revision notes for each focus point: the argument, the evidence, both sides, a judgement.', 'notes'],
    ['Retrieve', 'Recall drill — spaced flashcards until every fact is automatic.', 'recall'],
    ['Connect', 'Event cards, mindmap, timeline and link maps: causes, consequences, comparisons.', 'events'],
    ['Write', 'Paper 1 model answers with AO annotations, then timed self-tests against the levels.', 'paper1'],
    ['Polish', 'Exam technique: command words, analytical moves and sentence upgrades.', 'technique']
  ];
  return `<section class="hero">
    <canvas id="hero-art" aria-hidden="true"></canvas>
    <div class="eyebrow"><span>Cambridge IGCSE History</span><span>0470 / 0977</span><span>Option B · KQ 1–2</span></div>
    <h1 data-scramble>Interwar</h1>
    <div class="hero-year" aria-hidden="true">1919—1936</div>
    <div class="hero-sub">
      <div>
        <p>Was the Treaty of Versailles fair? Was the League of Nations a success? Every focus point, argued and evidenced, with practice for the 2027–2028 exams.</p>
        <div class="controls" style="margin-top:1.5rem"><button class="primary" data-view="notes">Start revising</button><button data-view="recall">Recall drill</button><button data-view="paper1">Paper 1</button></div>
      </div>
      <div class="hero-stats">${stats.map(([n, l]) => `<div><b>${n}</b><span>${E(l)}</span></div>`).join('')}</div>
    </div>
  </section>
  <div class="marquee" aria-hidden="true"><div class="marquee-track">${tickerHtml}${tickerHtml}</div></div>

  ${secHead('01', 'Exam intelligence', 'Verified · 2027–28 syllabus')}
  <div class="intel">
    <div class="intel-head"><h3>What 2028 will ask of you</h3><p>${E(examIntel.headline)}</p>
      <div class="weights">${examIntel.weights.map(([p, t, m, w]) => `<div><b>${E(p)}</b><span>${E(t)}</span><span>${E(m)}</span><b>${E(w)}</b></div>`).join('')}</div></div>
    <dl class="spec">${examIntel.facts.map(([k, d]) => `<div><dt>${E(k)}</dt><dd>${E(d)}</dd></div>`).join('')}</dl>
  </div>

  ${secHead('02', 'Key questions', 'Two of six · Option B', '<button data-do="print">Print</button>')}
  <div class="grid">${Object.entries(topics).map(([id, t], i) => {
    const all = cards.filter(c => c.topic === id), done = all.filter(c => reviewed.has(c.id)).length;
    return `<article class="tile"><span class="date">KQ ${i + 1} · ${t.period}</span><h3>${t.title}</h3><p>${t.summary}</p><small>${t.question}</small>${list(t.outline.map(E))}<progress class="progress" max="${all.length}" value="${done}" aria-label="${E(t.title)} progress"></progress><span class="mono muted">${done} / ${all.length} reviewed</span><div class="controls"><button class="primary" data-topic="${id}" data-view="notes">Notes</button><button data-topic="${id}" data-view="events">Event cards</button><button data-topic="${id}" data-view="map">Mindmap</button></div></article>`;
  }).join('')}</div>

  ${secHead('03', 'Search the archive', `${cards.length} event cards`)}
  <div class="search"><input type="search" id="search" placeholder="An event, person, place or term — try “Corfu” or “Article 231”" aria-label="Search all event cards"></div><div id="search-results" class="results" aria-live="polite"></div>

  ${secHead('04', 'The study loop', 'Learn → retrieve → write')}
  <div class="tiles">${studyLoop.map(([n, d, v], i) => `<article class="tile"><span class="sec-index">0${i + 1}</span><h3>${E(n)}</h3><p class="muted">${E(d)}</p><div class="controls"><button data-view="${v}">Open</button></div></article>`).join('')}</div>

  <p class="note">${E(syllabusMeta.scopeNote)} Historical coverage ends with Abyssinia in July 1936. Textbook references use the printed page numbers.</p>`;
}

function search(q) {
  const words = q.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = $('#search-results');
  if (!words.length) { results.innerHTML = ''; return; }
  const hits = cards.filter(c => words.every(w => JSON.stringify(c).toLocaleLowerCase().includes(w)));
  results.innerHTML = `<p class="mono muted" style="padding:.6rem 0">${hits.length} MATCHING EVENT CARDS</p>` + hits.map(c => `<button class="result" data-event="${c.id}">${E(c.title)} <span class="date">${E(c.date)}</span></button>`).join('');
}

registerPage('home', { label: 'Overview', render: home, after: () => FX.globe($('#hero-art')) });
onInput('search', field => search(field.value));
