const { chromium } = require('C:/Users/enzoc/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs = require('node:fs');
const path = require('node:path');
const out = __dirname;
(async () => {
 const browser = await chromium.launch({headless:true,executablePath:'C:/Users/enzoc/AppData/Local/ms-playwright/chromium-1217/chrome-win64/chrome.exe'});
 const results = [];
 const sizes = process.argv.includes('--baseline') ? [[1440,900]] : [[1440,900],[1366,768],[1920,1080],[390,844],[375,667],[360,640],[320,568],[844,390],[768,1024],[568,320]];
 for (const [width,height] of sizes) {
  const context = await browser.newContext({viewport:{width,height}, deviceScaleFactor:1});
  const page = await context.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
  await page.goto(`http://127.0.0.1:8766/${process.argv.includes('--baseline')?'index.html':'linkbio2.html'}`,{waitUntil:'load'});
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(process.argv.includes('--baseline')?5500:1800);
  const metrics = await page.evaluate(() => {
   const rect = el => { const r=el.getBoundingClientRect(); const s=getComputedStyle(el); return {tag:el.tagName,text:(el.innerText||el.getAttribute('aria-label')||'').trim().slice(0,110),href:el.getAttribute('href'),x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),visible:s.visibility!=='hidden'&&s.display!=='none'&&r.width>0&&r.height>0,inside:r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1};};
   return {viewport:[innerWidth,innerHeight],scroll:[document.documentElement.scrollWidth,document.documentElement.scrollHeight],headings:[...document.querySelectorAll('h1,h2')].map(rect),controls:[...document.querySelectorAll('a,button')].map(rect),images:[...document.images].map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0})),fonts:[...document.fonts].map(f=>({family:f.family,status:f.status})),gsap:window.gsap?.version};
  });
  const name=`${process.argv.includes('--baseline')?'portfolio':'linkbio'}-${width}x${height}`;
  await page.screenshot({path:path.join(out,name+'.png')});
  results.push({name,...metrics,errors});
  if(!process.argv.includes('--baseline')&&width===1440){
   await page.mouse.move(width*.80,height*.42);
   await page.waitForTimeout(450);
   await page.screenshot({path:path.join(out,'linkbio2-hover.png')});
   await page.keyboard.press('Tab');
   results.push({name:'keyboard-first',active:await page.evaluate(()=>({tag:document.activeElement.tagName,text:document.activeElement.innerText,outline:getComputedStyle(document.activeElement).outlineStyle}))});
  }
  await context.close();
 }
 if(!process.argv.includes('--baseline')) for(const mode of ['reduced','nojs','blocked-gsap']){
  const context=await browser.newContext({viewport:{width:390,height:844},javaScriptEnabled:mode!=='nojs',reducedMotion:mode==='reduced'?'reduce':'no-preference'});
  const page=await context.newPage();
  if(mode==='blocked-gsap') await page.route('**/gsap.min.js',r=>r.abort());
  await page.goto('http://127.0.0.1:8766/linkbio2.html',{waitUntil:'load'});
  await page.waitForTimeout(1200);
  results.push({name:mode,controls:await page.locator('a,button').evaluateAll(els=>els.map(e=>({text:e.innerText,visible:getComputedStyle(e).visibility!=='hidden'&&Number(getComputedStyle(e).opacity)>0&&e.getBoundingClientRect().width>0}))),animations:await page.evaluate(()=>document.getAnimations().map(a=>({state:a.playState,name:a.animationName}))) });
  await page.screenshot({path:path.join(out,`linkbio2-${mode}.png`)});
  await context.close();
 }
 await browser.close();
 fs.writeFileSync(path.join(out,process.argv.includes('--baseline')?'baseline.json':'qa-results.json'),JSON.stringify(results,null,2));
 console.log(JSON.stringify(results.map(r => ({name:r.name,viewport:r.viewport,scroll:r.scroll,gsap:r.gsap,errors:r.errors,outside:r.controls?.filter(c=>c.visible&&!c.inside),unloaded:r.images?.filter(i=>!i.loaded),controls:r.controls?.filter(c=>c.visible).length,animations:r.animations,active:r.active})),null,2));
})().catch(e=>{console.error(e);process.exitCode=1;});
