function home(){
 return `<section class="hero"><canvas id="hero-art" aria-hidden="true"></canvas><div class="eyebrow">Cambridge IGCSE · 0470 / 0977</div><h1>The interwar<br>years</h1><span class="date">1919–1936</span><p>Learn the events, connect the evidence and practise writing for Papers 1 and 2.</p></section>
 <div class="section-heading"><h2>Topic overview</h2><button data-do="print">Print</button></div>
 <div class="section grid">${Object.entries(topics).map(([id,t])=>{
   const all=cards.filter(c=>c.topic===id), done=all.filter(c=>reviewed.has(c.id)).length;
   return `<article class="tile"><span class="date">${t.period}</span><h3>${t.title}</h3><p>${t.summary}</p><small>${t.question}</small>${list(t.outline.map(E))}<progress class="progress" max="${all.length}" value="${done}" aria-label="${E(t.title)} progress"></progress><span class="mono muted">${done} / ${all.length} reviewed</span><div class="controls"><button class="primary" data-topic="${id}" data-view="events">Open event cards</button><button data-topic="${id}" data-view="map">Mindmap</button></div></article>`;
 }).join('')}</div>
 ${block('Search all event cards',`<div class="search"><input type="search" id="search" placeholder="Search an event, person, place or term" aria-label="Search all event cards"></div><div id="search-results" class="results" aria-live="polite"></div>`)}
 ${block('Start here',`<div class="panel">${textList(['Revision notes — the official focus points, each with the argument, the evidence and a model judgement.','Event cards, Mindmap, Timeline and Link maps — learn and connect the knowledge.','Exam technique — what earns marks, and the analytical moves behind A* answers.','Paper 1 and Paper 2 — model answers, mark-scheme ladders and a Versailles practice paper (the prescribed source topic in November 2027).','Self-test and Timer — practise under exam conditions.'],'ol')}</div>`)}
 ${block('Scope',`<p>${E(syllabusMeta.scopeNote)}</p><p>Historical coverage ends with Abyssinia in July 1936. Textbook references use the printed page numbers.</p>`)}`;
}
function search(q){
 const words=q.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
 const results=$('#search-results');
 if(!words.length){results.innerHTML='';return;}
 const hits=cards.filter(c=>words.every(w=>JSON.stringify(c).toLocaleLowerCase().includes(w)));
 results.innerHTML=`<p class="muted">${hits.length} matching event cards</p>`+hits.map(c=>`<button class="result" data-event="${c.id}">${E(c.title)} <span class="date">${E(c.date)}</span></button>`).join('');
}
function drawHero(){
 const canvas=$('#hero-art');
 if(!canvas)return;
 const context=canvas.getContext('2d');
 const ratio=devicePixelRatio || 1;
 const {width,height}=canvas.getBoundingClientRect();
 if(!width||!height)return;
 canvas.width=width*ratio; canvas.height=height*ratio;
 context.scale(ratio,ratio);
 const colors=getComputedStyle(document.documentElement);
 const clr=name=>colors.getPropertyValue(name).trim();
 context.strokeStyle=clr('--line');context.lineWidth=1;
 for(let x=0;x<width;x+=23){context.beginPath();context.moveTo(x,0);context.lineTo(x,height);context.stroke();}
 for(let y=0;y<height;y+=23){context.beginPath();context.moveTo(0,y);context.lineTo(width,y);context.stroke();}
 const key=[['1919',.19,.48],['1923',.39,.32],['1929',.57,.62],['1931',.68,.44],['1936',.86,.31]];
 context.strokeStyle=clr('--strong');
 context.beginPath();key.forEach(([,x,y],i)=>i?context.lineTo(x*width,y*height):context.moveTo(x*width,y*height));context.stroke();
 key.forEach(([year,x0,y0],i)=>{
  const x=x0*width,y=y0*height;
  context.strokeStyle=clr('--strong');context.strokeRect(x-10,y-10,20,20);
  context.fillStyle=clr(i===key.length-1?'--military':'--date');context.fillRect(x-3,y-3,6,6);
  context.font='12px monospace';context.fillText(year,x+13,y-12);
 });
}

registerPage('home', { label: 'Overview', render: home, after: drawHero });
onInput('search', field => search(field.value));
window.addEventListener('resize', () => { if (view === 'home') drawHero(); });
