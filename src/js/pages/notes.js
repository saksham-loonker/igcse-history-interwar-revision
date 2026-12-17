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
  return title(k.kq, 'Revision notes organised by the official focus points — every Paper 1 question is set on one of these.', `KQ ${syllabus.indexOf(k) + 1} · ${k.focus.length} focus points`) +
    `<p class="note">${E(syllabusMeta.scopeNote)}</p>` +
    block('Specified content (what can be examined)', `<div class="panel">${textList(k.specified)}</div>`) +
    block('Focus points', `<div class="controls">${k.focus.map(f => `<button class="linkbtn" data-do="scroll-focus" data-id="${f.id}">${E(f.q)}</button>`).join('')}</div>` + k.focus.map(focusNote).join('')) +
    block('How historians see it — use a view to sharpen your judgement', `<p class="muted">Paper 1 does not require historians. But naming a view and then testing it with evidence is a fast way to show the examiner you are evaluating, not listing.</p><div class="views">${(historians[k.topic] || []).map(([who, when, claim, use]) => `<article><h4>${E(who)}</h4><span class="mono">${E(when)}</span><blockquote>${E(claim)}</blockquote><p class="use">${E(use)}</p></article>`).join('')}</div>`) +
    block('Drill this key question', `<div class="controls"><button class="primary" data-do="recall-scope" data-id="${k.topic}">Recall drill · ${E(k.kq)}</button><button data-view="paper1">Paper 1 model answers</button><button data-view="quiz">Self-test</button></div>`) +
    `<div class="controls"><span class="muted">Switch key question:</span>${syllabus.map(s => `<button data-topic="${s.topic}" data-view="notes" ${s.topic === topic ? 'aria-pressed="true"' : ''}>${E(s.kq)}</button>`).join('')}</div>`;
}

registerPage('notes', { label: 'Revision notes', render: notesPage });
registerAction('scroll-focus', b => { $('#focus-' + b.dataset.id)?.scrollIntoView({ block: 'start' }); });
