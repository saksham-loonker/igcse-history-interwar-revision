function eventLink(e,isCause){
 const other=isCause?e[0]:e[1];
 return `${jump(other)} <span>${E(e[2])} ${E(e[3])}</span>`;
}
const levelList = links => {
 let html='';
 for(let i=0;i<links.length;i+=6){
  html+=`<ol start="${i+1}">${links.slice(i,i+6).map(l=>`<li>${l}</li>`).join('')}</ol>`;
 }
 return html;
};
function eventCard(c){
 const before=incoming(c.id), after=outgoing(c.id);
 const end=c.id==='abyssinia';
 const supplement=cardContext[c.id]||{};
 const effects=[...(supplement.effects||[]).map(E),...after.map(e=>eventLink(e,false))];
 if(end) effects.push('A member state had lost control of its capital, and the League’s sanctions had been lifted. This made the loss of credibility visible by July 1936.');
 const causes=[...(supplement.causes||[]).map(E),...before.map(e=>eventLink(e,true))];
 const fallback=E(c.significance)+' '+E(c.change);
 return `<article id="card-${c.id}"><details><summary><span class="event-head"><b>${E(c.title)}</b><span class="date">${E(c.date)}</span>${badges(c.themes)}</span></summary><div class="event-body">
 <p class="meta muted">${E(c.place)} · TEXTBOOK PP. ${E(c.pages)}</p><p><strong>People and groups</strong> ${E(c.people)}</p><p>${E(c.summary)}</p>
 <details><summary>Facts and textbook details</summary><div class="event-body">${list(c.facts.map(E))}</div></details>
 <div class="split">${block('Causes, in order of importance',levelList(causes))}${block('Consequences, in order of importance',levelList(effects.length?effects:[fallback]))}</div>
 ${block('Why it matters',`<p>${E(c.significance)}</p>`)}${block('Change and continuity',`<p>${E(c.change)}</p>`)}
 ${block('Key terms',`<dl>${c.terms.map(([key,def])=>`<div class="definition"><dt><strong>${E(key)}</strong></dt><dd>${E(def)}</dd></div>`).join('')}</dl>`)}
 ${block('Before and after',`<p><strong>Before</strong> ${before.length?eventLink(before[0],true):E(c.facts[0])}</p><p><strong>After</strong> ${after.length?eventLink(after[0],false):supplement.after?jump(supplement.after[0])+' '+E(supplement.after[1]):end?'July 1936 is the final historical point in this guide.':E(c.change)}</p>`)}
 ${block('Question angles',list(c.angles.map((s,i)=>`<strong>Paper 1(${'abc'[i]})</strong> ${E(s)}`).concat('<strong>Paper 2 enquiry</strong> '+E(c.source))))}
 <button data-do="review" data-id="${c.id}" aria-pressed="${reviewed.has(c.id)}">${reviewed.has(c.id)?'Reviewed · undo':'Mark as reviewed'}</button>
 </div></details></article>`;
}
function events(){
 return title(topics[topic].title,topics[topic].summary)+`<div class="controls"><span id="review-count" class="status" aria-live="polite"></span><button data-do="expand">Open all cards</button><button data-do="collapse">Close all cards</button></div><div class="event-list">${rows().map(eventCard).join('')}</div>`;
}
function updateCount(){
 const p=$('#review-count');
 if(p)p.textContent=`${rows().filter(c=>reviewed.has(c.id)).length} / ${rows().length} reviewed`;
}

registerPage('events', {
  label: 'Event cards',
  render: events,
  after: updateCount,
  open(id) {
    const card = $('#card-' + id);
    if (!card) return;
    card.querySelector('details').open = true;
    card.scrollIntoView({ block: 'start' });
    card.querySelector('summary').focus({ preventScroll: true });
  }
});
registerAction('review', b => {
  const id = b.dataset.id;
  toggleSet(reviewed, id); writeStore('reviewed', [...reviewed]);
  b.textContent = reviewed.has(id) ? 'Reviewed · undo' : 'Mark as reviewed'; b.setAttribute('aria-pressed', reviewed.has(id)); updateCount();
});
registerAction('expand', () => main.querySelectorAll('article[id] > details').forEach(d => d.open = true));
registerAction('collapse', () => main.querySelectorAll('article[id] > details').forEach(d => d.open = false));
