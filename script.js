const root=document.documentElement,btn=document.getElementById('theme');
function set(d){root.classList.toggle('dark',d);btn.textContent=d?'☀':'☾'}
let saved;try{saved=localStorage.getItem('theme')}catch(e){}
set(saved==='dark');
btn.onclick=()=>{const d=!root.classList.contains('dark');set(d);try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}};
