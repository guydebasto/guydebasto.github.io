{const c=document.getElementById('copy');
 c&&c.addEventListener('click',()=>{Promise.resolve().then(()=>navigator.clipboard.writeText(c.dataset.addr)).then(()=>{c.textContent='Copied';setTimeout(()=>c.textContent='Copy address',2000)}).catch(()=>{c.textContent='Copying is blocked here, please select the address'})});}
