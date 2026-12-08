let mapOptions = {theme:'',arrows:false,categories:new Set(),expanded:new Set(),root:true};
function mindmap(){
 return title('Mindmap',topics[topic].title)+`<div class="controls"><button id="causal" data-do="causal" aria-pressed="${mapOptions.arrows}">Toggle causal arrows</button><button data-do="filter-map" aria-expanded="${!!mapOptions.theme}">Toggle theme filter</button><select id="map-theme" aria-label="Filter map by theme" ${mapOptions.theme?'':'hidden'}><option value="">All themes</option>${themes.map(t=>`<option value="${t}" ${t===mapOptions.theme?'selected':''}>${t}</option>`).join('')}</select><button data-do="zoom-in" aria-label="Zoom in">+</button><button data-do="zoom-out" aria-label="Zoom out">−</button><button data-do="fit-map">Fit all</button></div><p class="muted">Drag to pan. Scroll or use the buttons to zoom. Select a node to open or close its branches.</p><div class="map-shell"><svg id="mind" aria-label="Interactive topic mindmap"><defs><marker id="arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L8,3 L0,6 Z" fill="var(--date)"/></marker></defs><g id="world"></g></svg></div><div id="map-info" class="map-info panel" aria-live="polite">Select a node to read its event summary.</div>`;
}
const camera={x:20,y:10,z:1};
let bounds={w:800,h:500};
let pan=null, suppressClick=false;
function cameraApply(){
 const world=$('#world');
 if(world)world.setAttribute('transform',`translate(${camera.x},${camera.y}) scale(${camera.z})`);
}
function fitMap(){
 const svg=$('#mind');
 if(!svg)return;
 camera.z=Math.min(1,(svg.clientWidth-24)/bounds.w,(svg.clientHeight-24)/bounds.h);
 camera.x=12; camera.y=Math.max(12,(svg.clientHeight-bounds.h*camera.z)/2);
 cameraApply();
}
function zoomMap(factor,cx,cy){
 const svg=$('#mind');
 if(!svg)return;
 cx??=svg.clientWidth/2;cy??=svg.clientHeight/2;
 const z=Math.max(.17,Math.min(2.8,camera.z*factor));
 camera.x=cx-(cx-camera.x)*z/camera.z;
 camera.y=cy-(cy-camera.y)*z/camera.z;
 camera.z=z;cameraApply();
}
const clip=(s,n)=>s.length>n?s.slice(0,n-1)+'…':s;
function renderMap(recenter=false){
 const svg=$('#mind'); if(!svg)return;
 const world=$('#world');
 const filtered=mapOptions.root?rows().filter(c=>!mapOptions.theme||c.themes.includes(mapOptions.theme)):[];
 let y=25,width=570;
 const positions={}, nodes=[], wires=[], arrows=[];
 function addNode(key,card,x,y,w,label,kind,t,desc){
  nodes.push(`<g class="map-node" role="button" tabindex="0" data-node="${key}" data-card="${card||''}" data-desc="${E(desc||'')}" ${tone(t)} transform="translate(${x} ${y})" aria-label="${E(label)}"><title>${E(desc||label)}</title><rect x="0" y="-15" width="${w}" height="30" rx="2"></rect><text class="${kind?'small':''}" x="9" y="5">${E(clip(label,Math.floor(w/(kind?6.8:8.1))-1))}</text></g>`);
 }
 function wire(x1,y1,x2,y2){
  const middle=(x1+x2)/2;
  wires.push(`<path class="treewire" d="M ${x1},${y1} C ${middle},${y1} ${middle},${y2} ${x2},${y2}"/>`);
 }
 filtered.forEach(c=>{
  const first=y;
  positions[c.id]=y;
  addNode(c.id,c.id,270,y,270,c.title,false,c.themes[0],c.summary);
  y+=44;
  if(!mapOptions.expanded.has(c.id))return;
  width=Math.max(width,815);
  const sets=[
   ['Causes',incoming(c.id).map(e=>[cardIndex[e[0]].title,e[2]]).concat(incoming(c.id).length?[]:[['Background',c.facts[0]]])],
   ['Consequences',outgoing(c.id).map(e=>[cardIndex[e[1]].title,e[2]]).concat(outgoing(c.id).length?[]:[['Significance',c.significance]])],
   ['Key people',c.people.split(';').map(n=>[n.trim(),c.summary])],
   ['Themes',c.themes.map(t=>[t,c.significance])]
  ];
  sets.forEach(([label,details],i)=>{
   const key=c.id+'-'+i,start=y;
   wire(540,first,592,y);
   addNode(key,c.id,592,y,170,label+' ('+details.length+')',true,c.themes[0],c.summary);
   y+=36;
   if(!mapOptions.categories.has(key))return;
   width=Math.max(width,1230);
   details.forEach(([name,desc],j)=>{
    wire(762,start,809,y);
    addNode(key+'-'+j,c.id,809,y,385,name,true,c.themes[0],desc); y+=36;
   });
  });
 });
 const rootY=55;
 addNode('root','',14,rootY,215,topics[topic].title,false,'date',topics[topic].summary);
 filtered.forEach(c=>wire(229,rootY,270,positions[c.id]));
 if(mapOptions.arrows){
  edges.forEach(([a,b,m],i)=>{
   if(!positions[a]||!positions[b])return;
   const start=positions[a],end=positions[b],x=255-(i%6)*19;
   arrows.push(`<path class="arrowwire" marker-end="url(#arrowhead)" d="M270,${start} C${x},${start} ${x},${end} 267,${end}"><title>${E(cardIndex[a].title+' → '+cardIndex[b].title+': '+m)}</title></path>`);
  });
 }
 bounds={w:width,h:Math.max(125,y+8)};
 world.innerHTML=wires.join('')+arrows.join('')+nodes.join('');
 recenter?fitMap():cameraApply();
}
function mapInfo(node){
 const item=cardIndex[node.dataset.card];
 $('#map-info').innerHTML=`<h3>${E(item?item.title:topics[topic].title)}</h3><p>${E(node.dataset.desc)}</p>`+(item?`<div class="controls">${jump(item.id,'Open event card')}</div>`:'');
}
function mapClick(node){
 const key=node.dataset.node;
 mapInfo(node);
 if(key==='root'){mapOptions.root=!mapOptions.root;renderMap(true);}
 else if(key in cardIndex){toggleSet(mapOptions.expanded,key);renderMap();}
 else if(key.split('-').length===2){toggleSet(mapOptions.categories,key);renderMap();}
 $('#mind').querySelector(`[data-node="${key}"]`)?.focus({preventScroll:true});
}
function wireMap(){
 const svg=$('#mind');renderMap();
 camera.x=15;camera.y=18;camera.z=Math.min(1,(svg.clientWidth-24)/565);cameraApply();
 svg.addEventListener('wheel',event=>{
  event.preventDefault();
  const r=svg.getBoundingClientRect();
  zoomMap(event.deltaY<0?1.13:1/1.13,event.clientX-r.left,event.clientY-r.top);
 },{passive:false});
 svg.addEventListener('pointerdown',e=>{
  if(e.target.closest('.map-node')||e.button!==0)return;
  suppressClick=false;
  pan={x:e.clientX,y:e.clientY,originX:camera.x,originY:camera.y};
  svg.setPointerCapture(e.pointerId);svg.classList.add('drag');
 });
 svg.addEventListener('pointermove',e=>{
  if(!pan)return;
  const dx=e.clientX-pan.x,dy=e.clientY-pan.y;
  if(Math.abs(dx)+Math.abs(dy)>3)suppressClick=true;
  camera.x=pan.originX+dx;camera.y=pan.originY+dy;cameraApply();
 });
 for(const name of ['pointerup','pointercancel']) svg.addEventListener(name,()=>{pan=null;svg.classList.remove('drag');setTimeout(()=>suppressClick=false,0);});
 svg.addEventListener('click',e=>{const node=e.target.closest('.map-node');if(node&&!suppressClick)mapClick(node);});
 svg.addEventListener('focusin',e=>{if(e.target.matches('.map-node'))mapInfo(e.target);});
 svg.addEventListener('keydown',e=>{
  const node=e.target.closest('.map-node');
  if(node&&['Enter',' '].includes(e.key)){e.preventDefault();mapClick(node);}
 });
}

registerPage('map', { label: 'Mindmap', render: mindmap, after: wireMap });
registerAction('topic-changed', () => { mapOptions.theme = ''; });
registerAction('causal', b => { mapOptions.arrows = !mapOptions.arrows; b.setAttribute('aria-pressed', mapOptions.arrows); renderMap(); });
registerAction('filter-map', b => {
  const filter = $('#map-theme'); filter.hidden = !filter.hidden; b.setAttribute('aria-expanded', !filter.hidden);
  if (filter.hidden) { filter.value = ''; mapOptions.theme = ''; renderMap(true); } else filter.focus();
});
registerAction('zoom-in', () => zoomMap(1.3));
registerAction('zoom-out', () => zoomMap(1 / 1.3));
registerAction('fit-map', fitMap);
onChange('map-theme', field => { mapOptions.theme = field.value; renderMap(true); });
