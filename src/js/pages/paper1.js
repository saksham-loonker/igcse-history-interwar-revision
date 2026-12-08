/* Paper 1 — structured questions: technique, model answers and mark ladders. Data: data/paper1.js */

let part = 'a', questionIndex = -1, annotations = false, contrast = false, p1Focus = '';
const maxMark = { a: 4, b: 6, c: 10 };
const topMark = { a: '4 / 4', b: 'Level 4 · 6 / 6', c: 'Level 5 · 10 / 10' };
const p1Timing = { a: '≈ 6 minutes', b: '≈ 11 minutes', c: '≈ 20 minutes (2 of them planning)' };

/** Render a model answer as paragraphs; annotated view shows the AO and role of each sentence. */
function answerHtml(model) {
  return model.answer.map(para => `<p class="para">${para.map(([ao, label, s]) => `${annotations ? `<span class="anno">${E(ao)} · ${E(label)}</span> ` : ''}${E(s)}`).join(' ')}</p>`).join('');
}
const answerText = model => model.answer.map(p => p.map(r => r[2]).join(' ')).join('\n\n');

function adviceBlock(key) {
  const tips = {
    a: ['Four short points, each with a precise detail (date, number, name, place). A point + its supporting detail is how marks are earned.',
      'Cover the whole question: if it names two things (e.g. the Saar AND Danzig), give detail on both.',
      'No “because”: explaining earns nothing here and costs time you need for (c).',
      'Openers: “One term was …”, “In addition …”, “Another feature was …”.'],
    b: ['Two paragraphs, one reason each, and make the reasons genuinely different (e.g. political vs economic, or short-term trigger vs long-term cause).',
      'Each paragraph: name the reason → prove it with specific evidence → explain HOW it caused the outcome (“this meant that … so …”).',
      'Test every paragraph: have I said why my evidence made the event happen? If not, it is description (Level 2).',
      'No introduction or conclusion needed — they earn nothing in (b).'],
    c: ['Spend 2 minutes planning: write the criterion, one line per side, and your judgement BEFORE writing.',
      'Introduction (2 sentences): define the key word in the question and state your line, e.g. “I agree only to a limited extent, because …”.',
      'At least one fully developed paragraph on each side. Two on your stronger side is ideal.',
      'Conclusion = evaluation, not summary: say which side is stronger and WHY (scale, duration, a counterfactual, a factor that was always present cannot explain change).',
      'A one-sided answer is capped at Level 3 (6/10), however good it is.']
  }[key];
  return block(`Technique — Part (${key}) · ${p1Timing[key]}`, `<div class="panel"><p>${E(p1Technique[key])}</p><ol>${tips.map(t => `<li>${E(t)}</li>`).join('')}</ol></div>`);
}

function paper1() {
  const focusOptions = syllabus.flatMap(k => k.focus.map(f => [f.id, f.q]));
  const options = bank.map((m, i) => [m, i]).filter(([m]) => m.part === part && (!p1Focus || m.focus === p1Focus));
  if (!options.length) return paper1Shell('<p class="note">No practice question for this focus point at this part yet — choose another part or focus point.</p>', focusOptions);
  const model = bank[questionIndex]?.part === part && options.some(([, i]) => i === questionIndex) ? bank[questionIndex] : options[0][0];
  const card = cardIndex[model.card];
  const body = `<div class="controls"><label for="model-question">Question</label><select id="model-question" class="wide">${options.map(([m, i]) => `<option value="${i}" ${m === model ? 'selected' : ''}>${E(m.q)}</option>`).join('')}</select></div>
  <div class="controls"><button data-do="annotations" aria-pressed="${annotations}">Annotated view (AO labels)</button><button data-do="contrast" aria-pressed="${contrast}">Show weaker answer</button></div>
  <div class="comparison">${panel(topMark[part], `<p><strong>${E(model.q)} [${maxMark[part]}]</strong></p>
    ${fold('2-minute plan', textList(model.plan))}
    ${answerHtml(model)}
    <h4>Why this reaches the top</h4><p>${E(model.why)}</p>
    ${contrast ? `<div class="note"><h4>Weaker answer</h4><p>${E(model.weak)}</p></div>` : ''}
    <div class="controls"><button data-do="copy">Copy answer</button>${card ? jump(model.card, 'Read the event card') : ''}<button data-view="quiz">Practise in Self-test</button></div>`)}
  ${panel('Mark scheme ladder', `<p class="muted">Paraphrased from Cambridge generic level descriptors. The example column shows what each level looks like for a typical question.</p>${ladder(p1Levels[part])}`)}</div>`;
  return paper1Shell(body, focusOptions);
}

function paper1Shell(body, focusOptions) {
  return title('Paper 1 · Structured questions', '2 hours · 60 marks · 40% of the IGCSE · AO1 33% / AO2 67%') +
    `<p>Answer <strong>two</strong> questions from Section A (Core) and <strong>one</strong> from Section B (Depth Study). Each question is (a) 4 + (b) 6 + (c) 10 = 20 marks, so allow about 40 minutes per question. Two-thirds of the marks are for AO2 — explanation and judgement — which is why (b) and (c) decide your grade.</p>
  <div class="section tabs" aria-label="Question parts">${['a', 'b', 'c'].map(key => `<button data-do="part" data-part="${key}" aria-pressed="${key === part}">Part (${key}) · ${maxMark[key]} marks</button>`).join('')}</div>
  ${adviceBlock(part)}
  <div class="controls"><label for="p1-focus">Filter by syllabus focus point</label><select id="p1-focus" class="wide"><option value="">All focus points</option>${focusOptions.map(([id, q]) => `<option value="${id}" ${id === p1Focus ? 'selected' : ''}>${E(q)}</option>`).join('')}</select></div>
  ${body}`;
}

registerPage('paper1', {
  label: 'Paper 1',
  render: paper1,
  open(id) { const i = Number(id); if (bank[i]) { part = bank[i].part; questionIndex = i; render(); } }
});
registerAction('part', b => { part = b.dataset.part; questionIndex = -1; render(); });
registerAction('annotations', () => { annotations = !annotations; render(); $('[data-do=annotations]').focus(); });
registerAction('contrast', () => { contrast = !contrast; render(); $('[data-do=contrast]')?.focus(); });
onChange('model-question', field => { questionIndex = Number(field.value); render(); $('#model-question').focus(); });
onChange('p1-focus', field => { p1Focus = field.value; questionIndex = -1; render(); $('#p1-focus').focus(); });
