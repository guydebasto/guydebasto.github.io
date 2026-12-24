// Five charts, one drawing function. Each row is [year, value]; the grey line runs up to `from`, the tie line after it.
{
const G={
vat:{from:2024,base:'Scale starts at 500,000',min:500000,max:575000,mark:[2025,'VAT begins, January 2025'],show:[2016,2021,2024,2025,2026],low:[2021,2026],ticks:[2016,2020,2024,2026],
 d:[[2016,570552],[2017,570140],[2018,567658],[2019,565520],[2020,559915],[2021,550364],[2022,560522],[2023,568384],[2024,566132],[2025,550328],[2026,523006]],f:v=>v.toLocaleString('en-GB')},
nhs:{from:2019,min:0,max:8,show:[2010,2019,2023,2025.83],low:[],ticks:[2010,2015,2020,2025],
 d:[[2010,2.46],[2011,2.42],[2012,2.63],[2013,2.94],[2014,3.17],[2015,3.53],[2016,3.83],[2017,4],[2018,4.28],[2019,4.57],[2020,4.59],[2021,6.07],[2022,7.2],[2023,7.61],[2024,7.46],[2025,7.29],[2025.83,7.4]],f:v=>v.toFixed(1)+'m'},
vote:{from:2019,min:0,max:85,show:[1979,1992,2001,2019,2024],low:[2001,2024],ticks:[1979,1992,2001,2019,2024],
 d:[[1979,76],[1983,72.7],[1987,75.3],[1992,77.7],[1997,71.4],[2001,59.4],[2005,61.4],[2010,65.1],[2015,66.2],[2017,68.8],[2019,67.3],[2024,59.7]],f:v=>v+'%'},
power:{from:2012,min:0,max:60,show:[2012,2020,2021,2025],low:[2021],ticks:[2012,2016,2020,2025],
 d:[[2012,11.33],[2013,14.85],[2014,19.08],[2015,24.6],[2016,24.47],[2017,29.24],[2018,33],[2019,36.6],[2020,43.07],[2021,39.78],[2022,41.61],[2023,46.49],[2024,50.71],[2025,51.82]],f:v=>v.toFixed(1)+'%'},
births:{from:2012,min:0,max:800000,show:[2012,2020,2025],low:[],ticks:[2012,2015,2020,2025],
 d:[[2012,729674],[2013,698512],[2014,695233],[2015,697852],[2016,696271],[2017,679106],[2018,657076],[2019,640370],[2020,613936],[2021,624828],[2022,605479],[2023,591072],[2024,594677],[2025,585396]],f:v=>v.toLocaleString('en-GB')}};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.chart').forEach(box=>{
 const k=box.dataset.g,c=G[k],n=c.d.length,s=c.d.findIndex(p=>p[0]===c.from),y0=c.d[0][0],y1=c.d[n-1][0],label=box.textContent.trim();let seen=still,was=0;
 const draw=play=>{
  const W=box.clientWidth,small=W<600,H=small?320:430,L=small?14:28,R=W-(small?30:44),T=c.mark?70:44,B=H-44;
  const x=a=>L+(a-y0)/(y1-y0)*(R-L),y=v=>B-(v-c.min)/(c.max-c.min)*(B-T),pts=d=>d.map(([a,v])=>x(a)+','+y(v)).join(' '),val=a=>c.d.find(p=>p[0]===a)[1];
  const when=i=>i<=s?(s?i/s:0):(s?1.05:0)+1.5*(i-s)/(n-1-s);
  const up=i=>i>0&&i<n-1&&(k==='power'||k==='nhs')&&c.d[i][0]!==2023&&!c.low.includes(c.d[i][0]);
  const labels=c.d.map(([a,v],i)=>!c.show.includes(a)||small&&(a===2025&&k==='vat'||a===2023)?'':`<text class="v${a<c.from?' q':''}" style="--t:${when(i).toFixed(2)}s" x="${x(a)+(i===0?-L/2:i===n-1?(small?18:30):a===2025?18:small&&a===2024?-12:up(i)?-6:0)}" y="${y(v)+(c.low.includes(a)?30:a===2025&&k==='vat'?-4:i===0&&k==='power'?(small?-40:-26):-16)}" text-anchor="${i===0||a===2025&&i<n-1||k==='power'&&a===2021?'start':i===n-1||up(i)?'end':'middle'}">${c.f(v)}</text>`).join('');
  const years=(small||c.d.length!==y1-y0+1?c.ticks:c.d.map(p=>p[0])).map(a=>`<text x="${a===y0?0:x(a)}" y="${H-10}" text-anchor="${a===y0?'start':k==='vote'&&small&&a===2019?'end':'middle'}">${a}</text>`).join('');
  const m=c.mark?`<line x1="${x(c.mark[0])}" x2="${x(c.mark[0])}" y1="34" y2="${y(val(c.mark[0]))-8}" class="mk"/><text x="${x(c.mark[0])}" y="24" text-anchor="${small?'end':'middle'}" class="b">${c.mark[1]}</text>`:'';
  box.innerHTML=`<svg class="${play?'play':''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${label}">
  <line x1="0" x2="${W}" y1="${B}" y2="${B}" class="ax"/>${c.base?`<text x="0" y="${B-10}" class="b">${c.base}</text>`:''}${m}${s?`<polyline class="old" pathLength="1" points="${pts(c.d.slice(0,s+1))}" fill="none" stroke-width="${small?2:3}" stroke-linejoin="round"/>`:''}
  <polyline class="new${s?'':' only'}" pathLength="1" points="${pts(c.d.slice(s))}" fill="none" stroke="#ffd23f" stroke-width="${small?3:5}" stroke-linejoin="round"/>${labels}${years}</svg>`};
 new ResizeObserver(()=>{if(box.clientWidth&&box.clientWidth!==was){was=box.clientWidth;draw(false);if(!seen)box.firstChild.style.opacity=0}}).observe(box);
 if(still)return;
 new IntersectionObserver((e,o)=>{if(e.some(i=>i.isIntersecting)){o.disconnect();seen=true;draw(true)}},{threshold:.45}).observe(box);
 const again=box.parentNode.querySelector('.again');again.hidden=false;again.addEventListener('click',()=>{seen=true;draw(true)});
});
const car=document.getElementById('car'),items=[...car.children],prev=document.getElementById('prev'),next=document.getElementById('next'),count=document.getElementById('count');let at=-1;
const fit=()=>{car.style.height=items[Math.max(at,0)].firstElementChild.offsetHeight+'px'};
const mark=()=>{const i=Math.max(0,Math.min(items.length-1,Math.round(car.scrollLeft/car.clientWidth)));if(i===at)return;at=i;count.textContent=`Graph ${i+1} of ${items.length}`;prev.setAttribute('aria-disabled',!i);next.setAttribute('aria-disabled',i===items.length-1);fit()};
const go=i=>car.scrollTo({left:i*car.clientWidth,behavior:still?'auto':'smooth'});
document.getElementById('ctl').hidden=false;const tap=d=>()=>go(Math.max(0,Math.min(items.length-1,at+d)));prev.addEventListener('click',tap(-1));next.addEventListener('click',tap(1));
car.addEventListener('scroll',mark,{passive:true});car.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(Math.max(0,Math.min(items.length-1,at+d)))}});
let cw=car.clientWidth;new ResizeObserver(()=>{if(car.clientWidth!==cw){cw=car.clientWidth;car.scrollLeft=at*cw}fit()}).observe(items[0].firstElementChild);items.forEach(l=>new ResizeObserver(fit).observe(l.firstElementChild));
const link=()=>{const i=items.findIndex(l=>l.id&&'#'+l.id===location.hash);if(i<0)return;car.scrollTo({left:i*car.clientWidth,behavior:'instant'});document.getElementById('graphs').scrollIntoView({behavior:'instant'});mark()};
mark();link();addEventListener('hashchange',link);addEventListener('load',link);
}
