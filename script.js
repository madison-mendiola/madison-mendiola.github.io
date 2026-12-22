if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  addEventListener('pointermove',e=>{
    document.body.style.setProperty('--x',e.clientX/innerWidth*100+'%');
    document.body.style.setProperty('--y',e.clientY/innerHeight*100+'%');
  });
}
