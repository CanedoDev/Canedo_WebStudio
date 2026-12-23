document.addEventListener('DOMContentLoaded',()=>{
 const en=new URL(location.href).searchParams.get('lang')==='en';
 const section=document.querySelector('#sobre-mim');
 section?.classList.toggle('is-english',en);
 if(section)section.lang=en?'en':'pt-BR';
 document.querySelectorAll('#sobre-mim [data-en]').forEach(el=>{if(en)el.textContent=el.dataset.en});
 document.querySelectorAll('#sobre-mim [data-en-alt]').forEach(el=>{if(en)el.alt=el.dataset.enAlt});
 document.querySelectorAll('[data-reveal-portrait]').forEach(box=>{
  const layer=box.querySelector('.about-shutters'),count=12;
  for(let i=0;i<count;i++){const e=document.createElement('i');e.className='about-shutter';e.style.top=(i/count*100)+'%';e.style.backgroundPosition='center '+(i/(count-1)*100)+'%';layer.append(e)}
  let raf=0,lastY=.5;
  const cover=()=>{if(raf){cancelAnimationFrame(raf);raf=0}layer.querySelectorAll('.about-shutter').forEach((s,i)=>s.style.transform='translateX('+((i%2?1:-1)*110)+'%)')};
  const reveal=ev=>{const r=box.getBoundingClientRect(),y=Math.max(0,Math.min(1,(ev.clientY-r.top)/r.height));lastY=y;if(raf)return;raf=requestAnimationFrame(()=>{layer.querySelectorAll('.about-shutter').forEach((s,i)=>{const d=Math.abs(i/(count-1)-lastY);s.style.transform=d<.2?'translateX(0)':'translateX('+((i%2?1:-1)*110)+'%)'});raf=0})};
  cover();box.addEventListener('pointermove',reveal,{passive:true});box.addEventListener('pointerdown',reveal,{passive:true});box.addEventListener('pointerleave',cover);box.addEventListener('pointercancel',cover);
 });
});
