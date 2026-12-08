function acronymTable(rows){
 return `<div class="panel">${rows.map(([k,n,d])=>`<div class="definition"><dt><strong>${E(k)} — ${E(n)}</strong></dt><dd>${E(d)}</dd></div>`).join('')}</div>`;
}
function reference(){
 return title('Reference','Fourteen Points, every clause of Versailles, key terms, phrase banks and textbook source index')+
 block('Wilson’s Fourteen Points — all fourteen',`<div class="panel"><ol>${fourteenPoints.map(([n,t,d])=>`<li><strong>${E(n)}. ${E(t)}</strong> — ${E(d)}</li>`).join('')}</ol></div>`)+
 block('The Treaty of Versailles — every clause',`<div class="panel">${versaillesClauses.map(([h,d])=>`<div class="definition"><dt><strong>${E(h)}</strong></dt><dd>${E(d)}</dd></div>`).join('')}</div>`)+
 appendixBlocks();
}
function appendixBlocks(){
 const sourceIndex=[
  ['Peace treaties · text sources 1–4','Clemenceau on losses, Wilson in Congress, Lloyd George in Bristol and London. Compare what speakers ask their audiences to accept.',['france','points','britain']],
  ['Peace treaties · text sources 5–7','Carr on French concessions, Watt on Wilson’s compromise and Lloyd George defending the outcome to MPs. Test satisfaction against terms actually gained.',['paris','guarantee','mandates']],
  ['Peace treaties · text sources 8–13','Compare the Reichstag speaker and British journalist with Foch and Poincaré, then House’s diary and Wilson’s public defence.',['germans','fairness']],
  ['League · sources 1–2 and figures 2.1–2.10','Use Article 16 for promises, Steven Waugh for a favourable view of 1920s cooperation, and Corfu and Vilna as tests.',['founding','enforcement','corfu','vilna']],
  ['League · sources 3–5 and figures 2.11–2.18','Cannon and colleagues stress the Depression, Lytton reports on Chinese territory and Walsh stresses the precedent created by Japan. Compare what they are each trying to explain.',['depression','manchuria','lytton','disarm']],
  ['League · sources 6–8 and figures 2.19–2.21','Selassie emphasises member choices, R. J. and J. Owen stress the lack of combined force and Jack Watson emphasises Britain and France plus absent powers. Use the historian extracts only for the historical claims through 1936.',['walwal','invasion','abyssinia']]
 ];
 const reviewPrompts=[
  ['Peace settlements · pp. 21–22','Explain each leader’s motives before comparing what each gained. Describe military and territorial terms with specific facts. Explain German objections, compare reparations with war guilt, then judge fairness. Revisit what the other treaties had in common and how the successor states were formed.',['paris','versailles','germans','reparations','saint','fairness']],
  ['League · pp. 41–42','Describe the Council, Court and aims. Explain how membership, the decision rule and the lack of troops affected enforcement. Use examples of agency work and disputes. Compare the effects of the Depression, Manchuria, disarmament and Abyssinia. Build a case both for and against the importance of US absence.',['organs','enforcement','refugees','depression','disarm','abyssinia']],
  ['Role and viewpoint exercises','Try arguing from the perspective of a Ruhr industrial worker, Danzig shopkeeper, Saar miner or Rhineland farmer. Compare a Budapest exporter with a Czech writer, a Viennese official or a Bulgarian officer. For the League, compare an American war widow, Russian communist, French border resident and German businessman.',['germans','borders','saint','trianon','neuilly','members']]
 ];
 return block('PEAL',`<div class="panel">${list(['Point: answer the question with one specific argument.','Evidence: give a relevant fact, such as a date, event, name or statistic.','Analysis: explain the mechanism or significance of the evidence.','Link: show how the reasoning answers the question.'].map(E),'ol')}</div>`)+
 block('Causal language bank',`<div class="panel">${list(['This was precipitated by …','As a direct consequence of …','This created the conditions for …','This undermined …','This emboldened …','This exposed the weakness of …'].map(E))}<p>After the phrase, name the mechanism. For example, “The decision undermined the embargo because it allowed ships carrying Italian supplies to keep using Suez.”</p></div>`)+
 block('Judgement phrases',`<div class="panel">${list(['To a large extent, X, because [primary reason], although [counterpoint].','Partially, X, as [evidence for], yet [evidence against] suggests otherwise.','Only to a limited extent, X, because [reason it mostly fails].','The statement holds true in [specific context] but not in [other context] because …'].map(E))}</div>`)+
 block('Transitions',`<div class="panel">${list(['Add: furthermore, in addition, moreover.','Contrast: however, conversely, nevertheless, on the other hand.','Cause: consequently, as a result, this in turn.','Conclude: ultimately, on balance, overall.'].map(E))}</div>`)+
 block('Textbook review',reviewPrompts.map(([name,d,ids])=>panel(name,`<p>${E(d)}</p><div class="controls">${ids.map(id=>jump(id)).join('')}</div>`)).join(''))+
 block('Textbook source index',sourceIndex.map(([name,d,ids])=>`<details><summary>${E(name)}</summary><div class="event-body"><p>${E(d)}</p><div class="controls">${ids.map(id=>jump(id)).join('')}</div></div></details>`).join(''))+
 block('Dates and wording to use',`<div class="panel">${list(['The Kapp Putsch was in March 1920. The Munich Putsch was in November 1923.','The Rentenmark entered circulation in November 1923.','Lausanne was signed on 24 July 1923. The separate straits convention maintained limits on Turkish fortification until the 1936 Montreux Convention.','The Saar vote was held in January 1935. The return to Germany took effect in March.','The Washington naval talks were convened by the United States. The League’s own broader disarmament work continued separately.','Avoid saying Abyssinia was literally the only independent African country. Liberia was also independent.'].map(E))}</div>`)+
 block('Cambridge references',`<div class="panel">${list([
 ['0470 syllabus and series information','https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-history-0470/'],
 ['0977 syllabus and series information','https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-history-9-1-0977/'],
 ['Paper 1 published marking examples','https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/0470_w25_ms_12.pdf'],
 ['Paper 2 official specimen paper','https://www.cambridgeinternational.org/Images/649604-2024-specimen-paper-2.pdf'],
 ['Paper 2 official specimen mark scheme','https://www.cambridgeinternational.org/Images/649598-2024-specimen-paper-2-mark-scheme.pdf']
 ].map(([label,url])=>`<a href="${url}">${E(label)}</a>`))}</div>`);
}

registerPage('detail', { label: 'Reference', render: reference });
// Old bookmarks
registerPage('appendix', { nav: false, render: reference });
