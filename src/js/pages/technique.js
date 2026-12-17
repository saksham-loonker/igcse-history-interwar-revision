/* Exam technique: how the exam is assessed, the analytical moves behind A* answers,
   sentence-level upgrades, paragraph anatomy, timing and must-know evidence. Data: data/syllabus.js, data/reference.js */

function techniquePage() {
  const anatomy = [
    ['1 · Point', 'Answer the question directly in your first sentence. Use the question’s own words.', 'Britain and France’s own decisions were more important than the lack of an army.'],
    ['2 · Evidence', 'Two or three precise facts — dates, names, numbers. Precision is how examiners recognise knowledge.', 'Oil was left out of sanctions in November 1935, the Suez Canal stayed open, and in December the Hoare–Laval Plan offered Italy two-thirds of Abyssinia.'],
    ['3 · Explain', 'Show the mechanism: HOW does this evidence prove your point? Use “this meant that … so …”.', 'This meant that Italy could still supply its army in East Africa, so sanctions that could have stopped the invasion were never used.'],
    ['4 · Link', 'Tie it back to the question and, in (c), weigh it.', 'This shows the failure was one of will rather than of means, which makes it more important than the lack of a League army.']
  ];
  const timing = [['Paper 1 part (a)', '6 min'], ['Paper 1 part (b)', '11 min'], ['Paper 1 part (c)', '20 min (plan for 2)'], ['One Paper 1 question', '40 min'], ['Paper 2 reading time', '≈ 15 min'], ['Paper 2 writing', '≈ 1 min per mark']];
  const levels = [
    'Part (a): credit for each relevant point and for supporting detail — precision beats length.',
    'Part (b): Level 4 (6) = TWO reasons explained; Level 3 (4–5) = one explained; Level 2 = reasons identified or described.',
    'Part (c): Level 5 (10) = both sides explained AND evaluated; Level 4 (7–9) = both sides explained; Level 3 (4–6) = one side explained.',
    'The jump from Level 4 to Level 5 is the conclusion: it must explain WHY one side outweighs the other — a summary is not evaluation.'
  ];
  return title('Exam technique', 'What the examiners reward, and how to write it.', 'AO1 · AO2 · AO3') +
    block('2027–28 exam intelligence', `<p class="lead">${E(examIntel.headline)}</p><dl class="spec">${examIntel.facts.map(([k, d]) => `<div><dt>${E(k)}</dt><dd>${E(d)}</dd></div>`).join('')}</dl>`) +
    block('How the IGCSE is assessed', `<div class="tiles">${syllabusMeta.papers.map(([n, m, d]) => `<article class="panel"><h4>${E(n)}</h4><p class="mono">${E(m)}</p><p>${E(d)}</p></article>`).join('')}</div>`) +
    block('Assessment objectives — what marks are actually for', `<div class="panel">${defs(syllabusMeta.aos)}<p class="note">AO2 (explanation and judgement) is the largest objective, and two-thirds of Paper 1. Knowing facts is necessary; <strong>using</strong> them to explain and judge is what earns the top grades.</p></div>`) +
    block('Command words', `<div class="panel">${defs(syllabusMeta.commandWords)}</div>`) +
    block('Level descriptors in one place', `<div class="panel">${textList(levels)}</div>`) +
    block('Quality of ideas — eight analytical moves', `<p>These are what make an answer <em>well-reasoned</em> rather than merely accurate. Use at least one in every (c) conclusion.</p><div class="tiles">${ideaMoves.map(([n, d, ex]) => `<article class="panel"><h4>${E(n)}</h4><p>${E(d)}</p><p class="sample">${E(ex)}</p></article>`).join('')}</div>`) +
    block('Quality of writing — sentence upgrades', `<div class="panel">${upgrades.map(([n, weak, strong]) => `<div class="definition"><dt><strong>${E(n)}</strong></dt><dd><span class="muted">Weak:</span> ${E(weak)}<br><span class="status">Strong:</span> ${E(strong)}</dd></div>`).join('')}</div>`) +
    block('Anatomy of a top-level paragraph', `<div class="panel">${anatomy.map(([n, d, ex]) => `<div class="definition"><dt><strong>${E(n)}</strong></dt><dd>${E(d)}<br><span class="sample">${E(ex)}</span></dd></div>`).join('')}</div>`) +
    block('Planning a (c) answer in two minutes', `<div class="panel">${textList(['Underline the key word (fair, success, main reason, inevitable, more than) and write your definition of it.', 'Write AGREE: two factors with one piece of evidence each.', 'Write DISAGREE: one or two factors with evidence.', 'Choose your analytical move for the judgement (pattern, constant, counterfactual, short versus long term).', 'Write the judgement sentence FIRST, then make the essay lead to it.'], 'ol')}</div>`) +
    block('Sentence starters', `<div class="grid">${panel('Part (a)', textList(sentenceStarters.a))}${panel('Part (b)', textList(sentenceStarters.b))}${panel('Part (c)', textList(sentenceStarters.c))}</div>`) +
    block('Timing at exam pace', `<div class="panel">${defs(timing)}</div>`) +
    block('Must-know evidence', `<div class="panel">${textList(mustKnow)}</div>`) +
    block('Exam-day checklist', `<div class="panel">${textList(examChecklist, 'ol')}</div>`);
}

registerPage('technique', { label: 'Exam technique', render: techniquePage });
registerPage('toolkit', { nav: false, render: techniquePage }); // old bookmarks
