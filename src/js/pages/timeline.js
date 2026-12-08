function timeline(){
 return title('Timeline',topics[topic].title)+`<div class="controls"><button class="primary" id="play" data-do="play">Play</button><p class="muted">Pause at each event for three seconds. Select an event to open its card.</p></div><div class="timeline" aria-label="Events in date order">${rows().map(c=>`<button type="button" class="time-node" data-event="${c.id}" ${tone(c.themes[0])}><span class="date">${E(c.date)}</span><strong>${E(c.title)}</strong></button>`).join('')}</div><div id="timeline-preview" class="panel timeline-preview" aria-live="polite"></div>`;
}
let playPosition = 0, timelineId;
function timelinePreview(btn,scroll=false){
 if(!btn)return;
 $('.time-node.active')?.classList.remove('active');
 btn.classList.add('active');
 const c=cardIndex[btn.dataset.event];
 if(!c)return;
 $('#timeline-preview').innerHTML=`<span class="date">${E(c.date)}</span><h3>${E(c.title)}</h3><p>${E(c.summary)}</p>`;
 if(scroll){const rail=$('.timeline');rail.scrollTo({left:btn.offsetLeft-rail.firstElementChild.offsetLeft-(rail.clientWidth-btn.offsetWidth)/2,behavior:'smooth'});}
}
function stopTimeline(){
 clearInterval(timelineId);timelineId=null;
 if($('#play'))$('#play').textContent='Play';
}
function startTimeline(){
 if(timelineId){stopTimeline();return;}
 const buttons=[...main.querySelectorAll('.time-node')];
 const tick=()=>{
  if(playPosition>=buttons.length){stopTimeline();playPosition=0;return;}
  timelinePreview(buttons[playPosition++],true);
 };
 $('#play').textContent='Pause';tick();timelineId=setInterval(tick,3000);
}

registerPage('timeline', {
  label: 'Timeline',
  render: timeline,
  after: () => timelinePreview($('.time-node')),
  leave: () => { stopTimeline(); playPosition = 0; }
});
registerAction('play', startTimeline);
// On touch screens the first tap previews a node; the second tap opens its card.
registerAction('before-click', b => {
  if (b.classList.contains('time-node') && matchMedia('(hover:none)').matches) {
    const active = b.classList.contains('active'); timelinePreview(b);
    if (!active) return false;
  }
});
main.addEventListener('pointerover', event => {
  if (view !== 'timeline' || timelineId) return;
  const node = event.target.closest('.time-node');
  if (node) timelinePreview(node);
});
main.addEventListener('focusin', event => {
  if (view === 'timeline' && event.target.matches('.time-node') && !timelineId) timelinePreview(event.target);
});
