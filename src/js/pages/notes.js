/* Revision notes: the official key questions and focus points, each with an argued summary,
   must-know evidence, both sides, a model judgement, traps, linked cards and practice questions. Data: data/syllabus.js */

function focusNote(f) {
  const questions = bank.map((m, i) => [m, i]).filter(([m]) => m.focus === f.id);
  const done = f.cards.filter(id => reviewed.has(id)).length;
  return `<article class="panel" id="focus-${f.id}">
  <h3>${E(f.q)}</h3>
  <p class="lead">${E(f.big)}</p>
  <h4>Must-know evidence</h4>${textList(f.know)}
  <div class="grid">${panel('One side', `<p>${E(f.agree)}</p>`)}${panel('The other side', `<p>${E(f.disagree)}</p>`)}</div>
  <p class="note"><strong>Judgement:</strong> ${E(f.judge)}</p>
  <h4>Traps that cost marks</h4>${textList(f.traps)}
  <div class="controls"><span class="mono muted">Event cards ${done} / ${f.cards.length} reviewed</span>${f.cards.map(id => jump(id)).join('')}</div>
  ${questions.length ? `<div class="controls"><span class="mono muted">Practice</span>${questions.map(([m, i]) => `<button class="linkbtn" data-view="paper1" data-id="${i}">(${m.part}) ${E(m.q.length > 70 ? m.q.slice(0, 68) + '…' : m.q)}</button>`).join('')}</div>` : ''}
  </article>`;
}

function notesPage() {
  const k = syllabus.find(s => s.topic === topic) || syllabus[0];
  return title('Revision notes · ' + k.kq, 'Organised by the official syllabus focus points — every Paper 1 question is set on one of these') +
    `<p class="note">${E(syllabusMeta.scopeNote)}</p>` +
    block('Specified content (what can be examined)', `<div class="panel">${textList(k.specified)}</div>`) +
    block('Focus points', `<div class="controls">${k.focus.map(f => `<button class="linkbtn" data-do="scroll-focus" data-id="${f.id}">${E(f.q)}</button>`).join('')}</div>` + k.focus.map(focusNote).join('')) +
    `<div class="controls"><span class="muted">Switch key question:</span>${syllabus.map(s => `<button data-topic="${s.topic}" data-view="notes" ${s.topic === topic ? 'aria-pressed="true"' : ''}>${E(s.kq)}</button>`).join('')}</div>`;
}

registerPage('notes', { label: 'Revision notes', render: notesPage });
registerAction('scroll-focus', b => { $('#focus-' + b.dataset.id)?.scrollIntoView({ block: 'start' }); });
