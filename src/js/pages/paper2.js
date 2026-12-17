const paper2Packs = [
  {
    id: 'manchuria-source',
    name: 'Manchuria',
    intro: 'Sources A–F trace the dispute over the creation of Manchukuo and the international response. Manchoukuo is another spelling of Manchukuo.',
    sources: manchuriaSources,
    questions: manchuriaQuestions,
    context: manchuriaContext,
    drills: manchuriaDrills
  },
  {
    id: 'abyssinia-source',
    name: 'Abyssinia',
    intro: 'Sources A–F use textbook extracts to examine why the League failed to stop Italy. Some sources give wider context for the League’s response.',
    sources,
    questions: p2.map((question, index) => [...question, p2Instructions[index]]),
    drills
  }
];

function sourceTile([id, provenance, excerpt, url]) {
  return `<article class="panel source">
    <h4>Source ${E(id)}</h4>
    <span class="mono">${E(provenance)}</span>
    <p>${url ? `<q>${E(excerpt)}</q>` : E(excerpt)}</p>
    ${url ? `<p><a href="${E(url)}">Read original source ${E(id)}</a></p>` : ''}
  </article>`;
}

function sourcePack(pack) {
  const questions = pack.questions.map(([type, prompt, model, levels, guidance], index) =>
    fold(type, `<p><strong>${E(prompt)}</strong></p>
      <p class="muted">${E(guidance)}</p>
      ${exercise(`${pack.id}-${index + 1}`, 'Your answer', model)}
      ${fold('Practice bands and examples', ladder(levels))}`)
  );
  return `<section class="section" aria-labelledby="${E(pack.id)}">
    <h3 id="${E(pack.id)}" tabindex="-1">${E(pack.name)} source pack</h3>
    <p>${E(pack.intro)}</p>
    <div class="tiles">${pack.sources.map(sourceTile).join('')}</div>
    ${pack.context ? fold('Manchuria context and dates', defs(pack.context)) : ''}
    <h4>${E(pack.name)} practice questions</h4>
    ${questions.join('')}
  </section>`;
}

let drillPack = paper2Packs[0];
let drillIndex = 0;

function sourceDrill() {
  const [name, letter, prompt, model] = drillPack.drills[drillIndex];
  const source = drillPack.sources.find(([id]) => id === letter);
  return `<span class="meta muted">Step ${drillIndex + 1} of ${drillPack.drills.length}</span>
    <h4>${E(name)}</h4>
    <p>${E(prompt)}</p>
    <div class="controls">
      <button data-do="step-back" ${drillIndex === 0 ? 'disabled' : ''}>Previous</button>
      <button data-do="try" aria-expanded="false" aria-controls="try">Try it</button>
      <button data-do="step-next" ${drillIndex === drillPack.drills.length - 1 ? 'disabled' : ''}>Next</button>
    </div>
    <div id="try" class="section" hidden>
      ${sourceTile(source)}${exercise('step', 'Your response', model)}
    </div>`;
}

function paper2() {
  return title('Paper 2 · Source analysis', 'League of Nations · Manchuria and Abyssinia', '1 h 45 · 40 marks · 30%') +
    `<p class="note"><strong>Which topic is set?</strong> Paper 2 uses one prescribed key question per series. For Option B: <strong>November 2027</strong> — Was the Treaty of Versailles fair? · <strong>June 2028</strong> — Hitler’s foreign policy · <strong>November 2028</strong> — Who was to blame for the Cold War? These League packs train the source skills (AO3) that transfer to any topic, and their content is examinable in Paper 1.</p>` +
    `<div class="controls" role="group" aria-label="Jump to a source pack">
      ${paper2Packs.map(pack => `<button data-do="paper2-jump" data-id="${E(pack.id)}">${E(pack.name)}</button>`).join('')}
    </div>` +
    paper2Packs.map(sourcePack).join('') +
    block('The question types', p2Types.map(([type, tests, top, frame, trap]) =>
      fold(type, `<p><strong>What it tests</strong> · ${E(tests)}</p><p><strong>What to do</strong> · ${E(top)}</p><p class="note">${E(frame)}</p><p><strong>Common trap</strong> · ${E(trap)}</p>`)
    ).join('')) +
    block('Before you answer', `<div class="panel">${textList(provenanceChecks, 'ol')}</div>`) +
    block('Skill drills · PRICY and WHIRL', `
      <p><strong>PRICY</strong> · Purpose, Reliability, Interpretation, Context, Your knowledge or audience. <strong>WHIRL</strong> · What it shows, How much, Is it reliable, Relate, Link and evaluate.</p>
      <div class="controls">
        <label for="drill-topic">Drill topic</label>
        <select id="drill-topic">
          ${paper2Packs.map(pack => `<option value="${E(pack.id)}" ${pack === drillPack ? 'selected' : ''}>${E(pack.name)}</option>`).join('')}
        </select>
      </div>
      <div class="panel" id="paper2-drill">${sourceDrill()}</div>`);
}

function openPaper2Pack(id) {
  if (!paper2Packs.some(pack => pack.id === id)) return;
  const heading = document.getElementById(id);
  heading.scrollIntoView({ block: 'start' });
  heading.focus({ preventScroll: true });
}

function changeDrillStep(change) {
  drillIndex += change;
  $('#paper2-drill').innerHTML = sourceDrill();
  $('[data-do=try]').focus();
}

registerPage('paper2', { label: 'Paper 2', render: paper2, open: openPaper2Pack });
registerAction('paper2-jump', button => openPaper2Pack(button.dataset.id));
registerAction('step-back', () => changeDrillStep(-1));
registerAction('step-next', () => changeDrillStep(1));
registerAction('try', button => {
  const response = $('#try');
  response.hidden = !response.hidden;
  button.setAttribute('aria-expanded', !response.hidden);
  if (!response.hidden) $('#answer-step').focus();
});
onChange('drill-topic', field => {
  drillPack = paper2Packs.find(pack => pack.id === field.value);
  drillIndex = 0;
  $('#paper2-drill').innerHTML = sourceDrill();
});
