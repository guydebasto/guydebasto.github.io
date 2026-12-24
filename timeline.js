{
 const L=document.getElementById('line'),I=L.querySelector('.in'),Y=[...L.querySelectorAll('.y')],E=[...L.querySelectorAll('.y li')];
 L.classList.add('on');let q=0;
 const go=()=>{q=0;const m=innerHeight*.55,t=I.getBoundingClientRect().top,end=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
  L.style.setProperty('--p',end?I.offsetHeight:Math.max(0,m-t));
  let n=0;Y.forEach((y,i)=>{if(y.getBoundingClientRect().top<=(innerWidth<760?m:innerHeight*.22))n=i});if(end)n=Y.length-1;L.dataset.y=n;L.style.setProperty("--n",n);
  E.forEach(e=>{const t=e.getBoundingClientRect().top;e.classList.toggle('hit',end||t<=m);t<innerHeight*.8&&e.classList.add('near')})};
 const ask=()=>{q||(q=requestAnimationFrame(go))};
 addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);go();
}
