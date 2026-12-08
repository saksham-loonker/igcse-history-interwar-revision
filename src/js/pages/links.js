function linkMap(){
 const t=topics[topic];
 return title('Link maps',t.title)+
 block('Causal chains',t.chains.map(ids=>`<div class="panel">${levelList(ids.slice(1).map((b,i)=>{
  const a=ids[i],e=edges.find(x=>x[0]===a&&x[1]===b);
  return `${jump(a)} → ${jump(b)} <br>${E(e[2])} ${E(e[3])}`;
 }))}</div>`).join(''))+
 block('How to use these chains',`<div class="panel"><ul>${['Name the mechanism after every arrow: “A led to B because …”, never “A then B”.','A chain is an argument, not a timeline: use it to structure a Part (c) paragraph or to answer “which was more important”.','Pick the two links that carry the most weight and develop them fully; do not just list every link.','Finish a chain with a judgement: “This made X more important than Y because …”.','Cross-theme cards (Versailles, the Ruhr, Manchuria, Abyssinia) make the strongest chains because each links three or more themes.'].map(s=>`<li>${E(s)}</li>`).join('')}</ul></div>`)+
 block('Themes that overlap',`<div class="panel"><p>${E(t.web)}</p></div>`)+
 block('Comparison pairs',`<div class="tiles">${t.pairs.map(([a,b,s,d])=>`<article class="panel"><div class="controls">${jump(a)} ${jump(b)}</div><p><strong>Similarity</strong> ${E(s)}</p><p><strong>Difference</strong> ${E(d)}</p></article>`).join('')}</div>`)+
 block('Judgement bank',judgements[topic].map(([q,ap,ae,aa,bp,be,ba,j])=>`<details><summary>${E(q)}</summary><div class="event-body"><div class="grid">${panel('Side A',judgementSide(ap,ae,aa))}${panel('Side B',judgementSide(bp,be,ba))}</div><p class="note">${E(j)}</p></div></details>`).join(''));
}
function judgementSide(p,e,a){
 return `<p><strong>Point</strong> ${E(p)}</p><p><strong>Evidence</strong> ${E(e)}</p><p><strong>Explanation</strong> ${E(a)}</p>`;
}

registerPage('links', { label: 'Link maps', render: linkMap });
