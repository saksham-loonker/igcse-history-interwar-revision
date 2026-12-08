function sourceTile(letter){
 const [id,prov,excerpt]=sources.find(s=>s[0]===letter);
 return `<article class="panel source"><strong>Source ${id}</strong><span class="mono">${E(prov)}</span><p>${E(excerpt)}</p></article>`;
}
function versaillesPaper(){
 return block('Versailles practice paper — prescribed topic (40 marks, 1 h 45)',`<p>Read all six sources first, then answer the five parts. The questions and bands are written for this pack and follow the specimen mark totals (7, 8, 8, 8, 9).</p>
 <details><summary>Read Sources A–F</summary><div class="event-body tiles">${versaillesSources.map(([id,prov,excerpt])=>`<article class="panel source"><strong>Source ${id}</strong><span class="mono">${E(prov)}</span>${id==='C'?`<img class="cartoon" src="${dysonImage}" alt="${E(excerpt)}">`:''}<p>${E(excerpt)}</p></article>`).join('')}</div></details>
 ${versaillesMock.map(([part,mark,q,answer,levels])=>`<details><summary>Part (${part}) · ${mark} marks</summary><div class="event-body"><p><strong>${E(q)}</strong></p>${exercise('ves-'+part,'Write your answer',answer)}<details><summary>Mark scheme and examples</summary><div class="event-body">${ladder(levels)}</div></details></div></details>`).join('')}`);
}
function manchuriaSource(){
 const {provenance,excerpt,url,question,model}=manchuriaPractice;
 return `<section class="section">
 <h3 id="manchuria-source" tabindex="-1">Manchuria source (League — skills practice)</h3>
 <article class="panel source">
  <h4>The creation of Manchukuo</h4>
  <span class="mono">${E(provenance)}</span>
  <p>The League sent the Lytton Commission to investigate after Japan began occupying Manchuria in 1931. In the extract, “the present regime” refers to the government of Manchukuo.</p>
  <p><q>${E(excerpt)}</q></p>
  <p><a href="${E(url)}">Read page 97 of the Lytton Report</a></p>
 </article>
 <div class="panel">${exercise('manchuria',question,model)}</div>
 </section>`;
}
let step = 0;
function paper2(){
 const [name,letter,prompt,model]=drills[step];
 return title('Paper 2 · Document questions','1 hour 45 minutes · 40 marks · 30% of the IGCSE · AO3 80% / AO1 20%')+
 `<div class="section">
 <p><a href="#paper2/manchuria-source">Jump to the Manchuria source</a></p>
 <p>One question with five parts, based on up to seven sources on the <strong>prescribed topic</strong> for your exam series. Four-fifths of the marks are for handling sources (AO3); your own knowledge (AO1) is used to <em>interpret and test</em> the sources, never as a replacement for them. Spend about 15 minutes reading all the sources and their provenance before writing — roughly 1 minute per mark after that.</p>
 </div>
 <div class="note"><strong>Prescribed topics (Option B, 2027–28 syllabus):</strong> ${E(syllabusMeta.prescribed.join(' · '))}. Versailles is examined in <strong>November 2027</strong> (and March 2027 in India) — the Versailles practice paper below is the priority.</div>`+
 manchuriaSource()+
 p2TypesBlock()+
 block('Before you answer — interrogate the provenance',`<div class="panel">${textList(provenanceChecks,'ol')}</div>`)+
 block('Versailles context bank — dates that explain purpose',`<div class="panel"><p class="muted">“Why was this published at this time?” is answered with the date. Learn these and match each source to its moment.</p>${defs(versaillesContext)}</div>`)+
 versaillesPaper()+
 block('Skill drills — PRICY and WHIRL',`<p><strong>PRICY</strong> — Purpose · Reliability · Interpretation · Context · Your knowledge / audience. <strong>WHIRL</strong> — What it shows · How much information · Is it reliable · Relate · Link (evaluate). These drills use the Abyssinia pack below.</p><div class="panel section"><span class="meta muted">Step ${step+1} of ${drills.length}</span><h3>${E(name)}</h3><p>${E(prompt)}</p><div class="controls"><button data-do="step-back" ${step===0?'disabled':''}>Previous</button><button data-do="try" aria-expanded="false">Try it</button><button data-do="step-next" ${step===drills.length-1?'disabled':''}>Next</button></div><div id="try" class="section" hidden>${sourceTile(letter)}${exercise('step','Your response',model)}</div></div>`)+
 block('Abyssinia source pack (League — skills practice)',`<p class="muted">The textbook’s own extracts (Sources 1, 3, 4, 6, 7 and 8), quoted verbatim.</p><div class="tiles section">${sources.map(s=>sourceTile(s[0])).join('')}</div>`)+
 block('Abyssinia question types — models and level examples',p2.map(([name,q,a,l],i)=>fold(name,`<p><strong>${E(q)}</strong></p><p>${E(p2Instructions[i])}</p>${exercise('abys-'+i,'Your answer',a)}<div class="comparison">${panel(i===4?'Level 4 model':'Model answer',`<p class="model-text">${E(a)}</p>`)}${panel('Level bands',ladder(l))}</div>`)).join(''));
}
function p2TypesBlock(){
 return block('The question types — how to reach the top level',p2Types.map(([type,tests,top,frame,trap])=>fold(type,`<p><strong>What it tests:</strong> ${E(tests)}</p><p><strong>Top level:</strong> ${E(top)}</p><p class="note"><strong>Frame:</strong> ${E(frame)}</p><p><strong>Trap:</strong> ${E(trap)}</p>`)).join(''));
}

registerPage('paper2', {
 label: 'Paper 2',
 render: paper2,
 open(id) {
  if (id !== 'manchuria-source') return;
  const heading = $('#manchuria-source');
  heading.scrollIntoView({ block: 'start' });
  heading.focus({ preventScroll: true });
 }
});
registerAction('step-back', () => { step--; render(); $('[data-do=try]').focus(); });
registerAction('step-next', () => { step++; render(); $('[data-do=try]').focus(); });
registerAction('try', b => {
  const el = $('#try'); el.hidden = !el.hidden; b.setAttribute('aria-expanded', !el.hidden);
  if (!el.hidden) $('#answer-step').focus();
});
