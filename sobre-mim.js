// Abertura (#sobre): troca o idioma já na execução do script, antes de o SplitText do gsap.js dividir o texto.
if(new URL(location.href).searchParams.get('lang')==='en'){
 const intro=document.querySelector('#sobre');
 if(intro){intro.lang='en';intro.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset.en});}
}
document.addEventListener('DOMContentLoaded',()=>{
 const en=new URL(location.href).searchParams.get('lang')==='en';
 const section=document.querySelector('#sobre-mim');
 section?.classList.toggle('is-english',en);
 if(section)section.lang=en?'en':'pt-BR';
 document.querySelectorAll('#sobre-mim [data-en]').forEach(el=>{if(en)el.textContent=el.dataset.en});
 document.querySelectorAll('#sobre-mim [data-en-alt]').forEach(el=>{if(en)el.alt=el.dataset.enAlt});
 setupAboutReveal(section);
});

// Entrada automática da seção Sobre mim: uma cortina em faixas se abre sozinha ao rolar até o retrato.
// Sem GSAP, com movimento reduzido ou se o JS falhar, nada é criado nem escondido: foto e textos ficam visíveis.
function setupAboutReveal(section){
 const box=section?.querySelector('[data-reveal-portrait]');
 const layer=box?.querySelector('.about-shutters');
 const gsap=window.gsap;
 if(!box||!layer||!gsap||matchMedia('(prefers-reduced-motion: reduce)').matches)return;

 const title=section.querySelector('.about-title');
 const name=section.querySelector('.about-name');
 const count=12;
 const slats=[];
 for(let i=0;i<count;i++){
  const slat=document.createElement('i');
  slat.className='about-shutter';
  slat.style.top=(i/count*100)+'%';
  layer.append(slat);
  slats.push(slat);
 }
 // Estado inicial oculto aplicado só agora, junto com a cortina, e desfeito pela própria timeline.
 gsap.set(title,{autoAlpha:0,y:28});
 gsap.set(name,{autoAlpha:0});

 let played=false;
 const play=()=>{
  if(played)return;
  played=true;
  gsap.timeline({onComplete:()=>layer.remove()})
   .to(slats,{xPercent:i=>i%2?110:-110,duration:1.1,ease:'power3.inOut',stagger:{each:.06}},0)
   .to(title,{autoAlpha:1,y:0,duration:.8,ease:'power2.out'},.35)
   .to(name,{autoAlpha:1,duration:.9,ease:'power2.out'},.7);
 };

 if(window.ScrollTrigger){
  const st=ScrollTrigger.create({trigger:box,start:'top 85%',once:true,onEnter:play});
  if(st.isActive||st.progress>0)play();
 }else if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){io.disconnect();play();}
  },{threshold:.2});
  io.observe(box);
 }else{
  play();
 }
}
