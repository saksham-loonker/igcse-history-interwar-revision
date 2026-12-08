/* Self-test: shuffled Paper 1 questions with a level-based self-assessment and a saved trend chart. */

const scoreLog = readStore('scores', []);
let quiz = [], quizPosition = 0, quizRun = new Map(), quizPart = '';

/* Each check maps to a level descriptor, so the score reflects the mark scheme rather than effort. */
const quizChecks = {
  a: ['I made at least three separate relevant points.', 'Each point has a precise detail (date, number, name or place).', 'I did not waste time explaining.'],
  b: ['I gave two DIFFERENT reasons, in separate paragraphs.', 'Each reason is supported by specific evidence.', 'Each paragraph explains HOW the reason caused the outcome (“this meant … so …”).', 'I answered the exact question, not the topic in general.'],
  c: ['My introduction defines the key word and states my line.', 'I developed at least one paragraph AGREEING, with specific evidence.', 'I developed at least one paragraph DISAGREEING, with specific evidence.', 'Every paragraph explains its link back to the question.', 'My conclusion weighs the sides and says WHY one is stronger (not just a summary).']
};

function newQuiz() {
  quiz = shuffle(bank.map((m, i) => [m, i]).filter(([m]) => !quizPart || m.part === quizPart).map(([, i]) => i));
  quizPosition = 0; quizRun = new Map();
}

function scoreChart() {
  if (!scoreLog.length) return '<p class="muted">Save a self-assessment to start the chart.</p>';
  const recent = scoreLog.slice(-20);
  const x = i => recent.length === 1 ? 58 : 55 + i * (460 / (recent.length - 1));
  const y = n => 110 - n * 0.88;
  const points = recent.map(([n], i) => [x(i), y(n), n]);
  return `<svg class="chart" viewBox="0 0 550 138" role="img" aria-label="Self-assessment trend, most recent ${recent.length} scores">
 ${[0, 50, 100].map(n => `<line x1="55" y1="${y(n)}" x2="515" y2="${y(n)}" stroke="var(--line)"/><text x="2" y="${y(n) + 3}" fill="var(--dim)" font-size="11">${n}%</text>`).join('')}
 <polyline fill="none" stroke="var(--political)" stroke-width="2" points="${points.map(([px, py]) => px + ',' + py).join(' ')}"/>
 ${points.map(([px, py, n], i) => `<circle cx="${px}" cy="${py}" r="3.5" fill="var(--political)"><title>Attempt ${i + 1}: ${n}%</title></circle>`).join('')}
 </svg><p class="muted">Latest attempt ${recent.at(-1)[0]}% · ${scoreLog.length} saved self-assessments</p>`;
}

function quizPage() {
  if (!quiz.length) newQuiz();
  const model = bank[quiz[quizPosition]];
  const checks = quizChecks[model.part];
  const current = quizRun.get(quizPosition) || {};
  return title('Self-test', 'Write an answer, compare it with the model, then mark yourself against the level criteria') +
    `<div class="panel"><div class="controls"><label for="quiz-part">Parts</label><select id="quiz-part"><option value="">All parts</option>${['a', 'b', 'c'].map(k => `<option value="${k}" ${k === quizPart ? 'selected' : ''}>Part (${k}) only</option>`).join('')}</select><button data-do="new-quiz">Shuffle new set</button><span class="mono muted">${quizPosition + 1} / ${quiz.length} · ${quizRun.size} saved in this set</span></div>
 <div class="section">${exercise('quiz', model.q + ' [' + maxMark[model.part] + ']', answerText(model))}</div>
 ${fold('Hint: the 2-minute plan', textList(model.plan))}
 <fieldset class="quiz-rubric"><legend>Self-assessment — tick only what is clearly true</legend>${checks.map((k, i) => `<label><input type="checkbox" value="${i}" ${current.checks?.includes(String(i)) ? 'checked' : ''}> ${E(k)}</label>`).join('')}</fieldset>
 <div class="controls"><button data-do="prev-quiz" ${quizPosition === 0 ? 'disabled' : ''}>Previous</button><button data-do="score" class="primary" ${current.saved ? 'disabled' : ''}>${current.saved ? 'Score saved' : 'Save self-assessment'}</button><button data-do="next-quiz" ${quizPosition === quiz.length - 1 ? 'disabled' : ''}>Next</button></div><p id="quiz-status" class="status" aria-live="polite"></p></div>
 ${block('Self-assessment trend', `<div id="trend" class="panel">${scoreChart()}</div>`)}`;
}

function saveQuiz() {
  const boxes = [...main.querySelectorAll('.quiz-rubric input')];
  const ticks = boxes.filter(x => x.checked).map(x => x.value);
  const grade = Math.round(100 * ticks.length / boxes.length);
  scoreLog.push([grade, Date.now()]); writeStore('scores', scoreLog);
  quizRun.set(quizPosition, { ...quizRun.get(quizPosition), checks: ticks, saved: true });
  $('[data-do=score]').disabled = true; $('[data-do=score]').textContent = 'Score saved';
  $('#trend').innerHTML = scoreChart();
  const model = bank[quiz[quizPosition]];
  const advice = model.part === 'c' && !(ticks.includes('1') && ticks.includes('2')) ? ' One-sided answers are capped at 6/10 — fix that first.' : model.part === 'c' && !ticks.includes('4') ? ' Your next step is an evaluative conclusion: say why one side outweighs the other.' : model.part === 'b' && !ticks.includes('2') ? ' Your next step: add a “so / this meant that” sentence to each paragraph.' : '';
  $('#quiz-status').textContent = `Saved ${ticks.length} / ${boxes.length} checks.${advice}`;
}

registerPage('quiz', { label: 'Self-test', render: quizPage, after: () => { $('#answer-quiz').value = quizRun.get(quizPosition)?.answer || ''; } });
registerAction('new-quiz', () => { newQuiz(); render(); });
registerAction('prev-quiz', () => { quizPosition--; render(); });
registerAction('next-quiz', () => { quizPosition++; render(); });
registerAction('score', saveQuiz);
onChange('quiz-part', field => { quizPart = field.value; newQuiz(); render(); });
onInput('answer-quiz', field => { quizRun.set(quizPosition, { ...quizRun.get(quizPosition), answer: field.value }); });
