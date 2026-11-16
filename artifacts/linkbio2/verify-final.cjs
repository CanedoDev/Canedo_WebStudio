const {chromium}=require('C:/Users/enzoc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs');const path=require('node:path');
(async()=>{let browser;try{
 browser=await chromium.launch({headless:true,executablePath:'C:/Users/enzoc/AppData/Local/ms-playwright/chromium-1217/chrome-win64/chrome.exe'});
 const results=[];
 for(const [w,h] of [[1440,900],[390,844],[320,568],[844,390],[568,320]]){
  const context=await browser.newContext({viewport:{width:w,height:h}});const page=await context.newPage();const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  await page.goto('http://127.0.0.1:8766/linkbio2.html',{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1550);
  const state=await page.evaluate(()=>{
   const nav=document.querySelector('.connections').getBoundingClientRect(),copy=document.querySelector('.intro-copy').getBoundingClientRect();
   const controls=[...document.querySelectorAll('a,button:not([hidden])')].map(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return{text:el.innerText,href:el.getAttribute('href'),rect:[r.x,r.y,r.width,r.height],opacity:s.opacity,visible:s.visibility!=='hidden'&&r.width>0&&r.height>0,inside:r.left>=0&&r.right<=innerWidth+.5&&r.top>=0&&r.bottom<=innerHeight+.5}});
   return{viewport:[innerWidth,innerHeight],scroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],controls,copyOverlapsNav:innerWidth<=760&&innerHeight>500&&copy.bottom>nav.top,gsap:gsap.version,images:[...document.images].every(i=>i.complete&&i.naturalWidth>0),titleOpacity:getComputedStyle(document.querySelector('h1')).opacity};});
  await page.screenshot({path:path.join(__dirname,`final-${w}x${h}.png`)});
  if(w===1440){await page.locator('.connect-primary').hover();await page.waitForTimeout(250);await page.screenshot({path:path.join(__dirname,'final-hover.png')});await page.locator('.motion-toggle').click();state.pause=await page.evaluate(()=>({pressed:document.querySelector('.motion-toggle').getAttribute('aria-pressed'),animations:document.getAnimations().map(a=>a.playState)}));await page.locator('.motion-toggle').click();state.resume=await page.locator('.motion-toggle').getAttribute('aria-pressed');await page.keyboard.press('Tab');state.focus=await page.evaluate(()=>({tag:document.activeElement.tagName,outline:getComputedStyle(document.activeElement).outlineStyle}));}
  results.push({name:`${w}x${h}`,...state,errors});await context.close();
 }
 for(const mode of ['reduced','nojs','blocked-gsap']){
  const context=await browser.newContext({viewport:{width:390,height:844},javaScriptEnabled:mode!=='nojs',reducedMotion:mode==='reduced'?'reduce':'no-preference'});const page=await context.newPage();if(mode==='blocked-gsap')await page.route('**/gsap.min.js',r=>r.abort());await page.goto('http://127.0.0.1:8766/linkbio2.html',{waitUntil:'load'});await page.waitForTimeout(1400);results.push({name:mode,...await page.evaluate(()=>({links:[...document.querySelectorAll('.connect')].map(e=>({text:e.innerText,visible:getComputedStyle(e).opacity==='1'&&getComputedStyle(e).visibility!=='hidden'})),animations:document.getAnimations().map(a=>a.playState)}))});await context.close();
 }
 fs.writeFileSync(path.join(__dirname,'final-results.json'),JSON.stringify(results,null,2));console.log(JSON.stringify(results.map(r=>({...r,controls:r.controls?.map(c=>({text:c.text,inside:c.inside,visible:c.visible,opacity:c.opacity}))})),null,2));
 }finally{if(browser)await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
