const viewer=document.querySelector('.viewer');
if(viewer){
 const plates=Array.from(document.querySelectorAll('.plate')),photo=viewer.querySelector('img'),box=viewer.querySelector('.window'),zoom=viewer.querySelector('[data-zoom]');
 let active=0;
 function openPlate(index){
  active=(index+plates.length)%plates.length;
  const original=plates[active].querySelector('img');
  photo.src=original.src;photo.alt=original.alt;
  viewer.querySelector('span').textContent=(active+1)+' / '+plates.length+'   ·   '+photo.alt;
  box.classList.remove('large');zoom.textContent='+';
  if(!viewer.open)viewer.showModal();
 }
 function resize(){
  const big=box.classList.toggle('large');
  zoom.textContent=big?'−':'+';
  box.scrollLeft=(box.scrollWidth-box.clientWidth)/2;
  box.scrollTop=(box.scrollHeight-box.clientHeight)/2;
 }
 plates.forEach((p,i)=>p.onclick=e=>{e.preventDefault();openPlate(i)});
 zoom.onclick=resize;photo.onclick=resize;
 viewer.querySelector('[data-prev]').onclick=()=>openPlate(active-1);
 viewer.querySelector('[data-next]').onclick=()=>openPlate(active+1);
 viewer.querySelector('[data-close]').onclick=()=>viewer.close();
 viewer.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();openPlate(active+(e.key==='ArrowRight'?1:-1))}};
}
if(location.protocol==='file:')document.querySelectorAll('a[href]').forEach(a=>{if(a.pathname.endsWith('/'))a.pathname+='index.html'});
const hero=document.querySelector('.hero');
if(hero){
 const cards=Array.from(document.querySelectorAll('.card')),slides=Array.from(hero.querySelectorAll('.feature')),count=hero.querySelector('.count');
 let current=0,start;
 function show(step){
  current=(current+step+slides.length)%slides.length;
  slides.forEach((el,i)=>{el.hidden=i!==current;const im=el.querySelector('img');if(i===current&&!im.src)im.src=im.dataset.src});
  count.textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  hero.querySelector('.bar').style.width=100*(current+1)/slides.length+'%';
 }
 hero.querySelector('.prev').onclick=()=>show(-1);hero.querySelector('.forward').onclick=()=>show(1);
 hero.ontouchstart=e=>start=e.touches[0].clientX;
 hero.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)show(dx<0?1:-1)};
 document.addEventListener('keydown',e=>{if(scrollY<innerHeight*.55&&['ArrowRight','ArrowLeft'].includes(e.key))show(e.key==='ArrowRight'?1:-1)});
 document.querySelectorAll('.tabs button').forEach(btn=>btn.onclick=()=>{
  document.getElementById('items').className=btn.dataset.mode;
  document.querySelectorAll('.tabs button').forEach(b=>{b.classList.toggle('on',btn===b);b.setAttribute('aria-pressed',btn===b)});
 });
 function redirect(){
  const key=location.hash.slice(1),target=cards.find(a=>a.dataset.id===key);
  if(target)location.replace(target.href);
  if(key==='about')location.replace(document.querySelector('nav a[data-about]').href);
 }
 redirect();window.addEventListener('hashchange',redirect);
}
const progress=document.querySelector('.progress');
if(progress){
 function update(){progress.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'}
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
}
