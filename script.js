if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  addEventListener('pointermove',e=>{
    document.body.style.setProperty('--x',e.clientX/innerWidth*100+'%');
    document.body.style.setProperty('--y',e.clientY/innerHeight*100+'%');
  });
}
const works=document.querySelector('.works');
if(works && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('js');
  const seen=new IntersectionObserver(list=>list.forEach(e=>{
    if(e.isIntersecting){e.target.querySelectorAll('.reveal').forEach(el=>el.classList.add('in-view'));seen.unobserve(e.target)}
  }),{threshold:.2});
  works.querySelectorAll('.work').forEach(el=>seen.observe(el));
  const draw=()=>{const r=works.getBoundingClientRect();works.style.setProperty('--p',Math.min(1,Math.max(0,(innerHeight*.75-r.top)/r.height)))};
  addEventListener('scroll',draw,{passive:true});addEventListener('resize',draw);draw();
}
