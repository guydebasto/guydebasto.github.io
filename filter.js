{
 const fb=[...document.querySelectorAll('.filters button')],rows=[...document.querySelectorAll('.arch li[data-topic]')],c=document.getElementById('count');
 rows.forEach((r,i)=>r.style.viewTransitionName='a'+i);
 const show=f=>{let n=0;rows.forEach(r=>{const v=f==='all'||r.dataset.topic.split(' ').includes(f);r.hidden=!v;if(v)n++});c.textContent=n+(n===1?' article':' articles')};
 fb.forEach(b=>b.addEventListener('click',()=>{const go=()=>{fb.forEach(x=>x.setAttribute('aria-pressed',x===b));show(b.dataset.f)};document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(go):go();history.replaceState(null,'','#'+b.dataset.f)}));
 const h=location.hash.slice(1),b0=fb.find(b=>b.dataset.f===h);
 if(b0){fb.forEach(x=>x.setAttribute('aria-pressed',x===b0));show(h);if(performance.getEntriesByType('navigation')[0]?.type!=='back_forward')document.querySelector('.filters').scrollIntoView()}else show('all');
}
