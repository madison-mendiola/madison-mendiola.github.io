const {t,e}=window.CFB,svg=document.getElementById('cfb'),info=document.getElementById('info'),pick=document.getElementById('conf');
const make=(n,a)=>{const x=document.createElementNS('http://www.w3.org/2000/svg',n);for(const k in a)x.setAttribute(k,a[k]);svg.appendChild(x);return x};
const lines=make('g',{}),dots={};
function show(id){
  lines.textContent='';const opp=[];
  e.forEach(([a,b])=>{if(a!==id&&b!==id)return;const o=a===id?b:a;opp.push(t[o][0]);
    const l=document.createElementNS('http://www.w3.org/2000/svg','line');
    [['x1',t[id][3]],['y1',t[id][4]],['x2',t[o][3]],['y2',t[o][4]]].forEach(([k,v])=>l.setAttribute(k,v));lines.appendChild(l)});
  const [name,conf,wins]=t[id];
  info.textContent=`${name} (${conf}): ${wins} wins, ${opp.length} opponents mapped. Played: ${opp.sort().join(', ')}.`;
}
Object.keys(t).sort((a,b)=>t[a][0].localeCompare(t[b][0])).forEach(id=>{
  const d=make('circle',{cx:t[id][3],cy:t[id][4],r:6,tabindex:0,'aria-label':t[id][0]});dots[id]=d;
  ['pointerenter','click','focus'].forEach(v=>d.addEventListener(v,()=>show(id)));
});
[...new Set(Object.values(t).map(x=>x[1]))].sort().forEach(c=>pick.add(new Option(c,c)));
pick.onchange=()=>{lines.textContent='';info.textContent='Hover over or tap a school.';
  for(const id in dots)dots[id].classList.toggle('dim',pick.value!==''&&t[id][1]!==pick.value)};
