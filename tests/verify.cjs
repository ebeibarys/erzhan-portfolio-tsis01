const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),results=[];
const url=process.env.PORTFOLIO_URL||'http://127.0.0.1:4174/';
async function check(browser,id,fn){try{await fn();results.push({browser,id,result:'PASS'})}catch(e){results.push({browser,id,result:'FAIL',detail:e.message})}}
(async()=>{
 for(const channel of ['msedge','chrome']){
  const browser=await chromium.launch({channel,headless:true});
  const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url,{waitUntil:'networkidle'});
  await check(channel,'TC-01',async()=>{assert.equal(await page.locator('h1').count(),1);assert.match(await page.locator('body').innerText(),/Erzhan Beibarys/);assert.doesNotMatch(await page.locator('body').innerText(),/Zhaksylyk|Bibar1s|24B\d+/i)});
  await check(channel,'TC-02',async()=>{const x=await page.evaluate(()=>Object.values(PORTFOLIO_COPY).map(x=>Object.keys(x).sort().join(',')));assert.equal(new Set(x).size,1)});
  for(const language of ['en','kk','ru']){
   await page.locator(`[data-lang=${language}]`).click();
   await check(channel,'TC-03-'+language,async()=>{assert.equal(await page.locator('html').getAttribute('lang'),language);assert.equal(await page.title(),await page.evaluate(x=>PORTFOLIO_COPY[x].title,language));assert.equal(await page.locator(`[data-lang=${language}]`).getAttribute('aria-pressed'),'true');assert.equal(await page.evaluate(()=>[...document.querySelectorAll('[data-text]')].every(x=>x.textContent===PORTFOLIO_COPY[document.documentElement.lang][x.dataset.text])),true)});
   for(const width of [320,375,768,1440]){
    await page.setViewportSize({width,height:1000});
    await check(channel,`TC-04-${language}-${width}`,async()=>{assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);assert.ok(await page.locator('h1').evaluate(x=>parseFloat(getComputedStyle(x).fontSize))>=40);assert.equal(await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].every(x=>document.querySelector(x.getAttribute('href')))),true)});
    if(channel==='msedge'&&[375,1440].includes(width))await page.screenshot({path:path.join(root,'evidence',`${width===375?'mobile':'desktop'}-${language}.png`),fullPage:true});
   }
  }
  await page.setViewportSize({width:1440,height:1000});
  await check(channel,'TC-05',async()=>{await page.goto(url+'#lab');await page.locator('[data-lang=kk]').click();assert.equal(new URL(page.url()).hash,'#lab');assert.equal(await page.locator('[data-lang=kk]').evaluate(x=>x===document.activeElement),true);await page.reload();assert.equal(await page.locator('html').getAttribute('lang'),'kk')});
  await check(channel,'TC-06',async()=>{await page.evaluate(()=>localStorage.setItem('erzhan.portfolio.locale','__proto__'));await page.reload();assert.equal(await page.locator('html').getAttribute('lang'),'en')});
  await check(channel,'TC-07',async()=>{let requests=0;const listener=()=>requests++;page.on('request',listener);for(const step of ['Logic','Data','Client']){await page.locator(`[data-step=${step}]`).click();assert.equal(await page.locator(`[data-step=${step}]`).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('[data-detail-title]').innerText(),await page.evaluate(s=>PORTFOLIO_COPY.en['detail'+s+'Title'],step))}page.off('request',listener);assert.equal(requests,0)});
  await check(channel,'TC-08',async()=>{await page.goto(url);await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement.className),'skip');await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement.id),'main')});
  await check(channel,'TC-09',async()=>{await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('.signal').evaluate(x=>getComputedStyle(x).animationName),'none');assert.equal(await page.locator('html').evaluate(x=>getComputedStyle(x).scrollBehavior),'auto')});
  await check(channel,'TC-10',async()=>{assert.equal(await page.locator('form,input,[type=password],iframe').count(),0);assert.ok(await page.locator('a[href="https://github.com/ebeibarys"]').count()>=1);assert.equal(errors.length,0)});
  const restricted=await browser.newContext();await restricted.route('**/cdn.jsdelivr.net/**',r=>r.abort());await restricted.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage denied')}})});const blocked=await restricted.newPage();await blocked.goto(url,{waitUntil:'networkidle'});
  await check(channel,'TC-11',async()=>{await blocked.locator('[data-lang=ru]').click();assert.equal(await blocked.locator('html').getAttribute('lang'),'ru');assert.ok(await blocked.locator('h1').evaluate(x=>parseFloat(getComputedStyle(x).fontSize))>40)});
  const nojs=await browser.newContext({javaScriptEnabled:false});const fallback=await nojs.newPage();await fallback.goto(url);await check(channel,'TC-12',async()=>{assert.match(await fallback.locator('h1').innerText(),/Small details/);assert.equal(await fallback.locator('.languages').isVisible(),false);assert.equal(await fallback.locator('.steps').isVisible(),false);await fallback.locator('nav a[href="#contact"]').click();assert.equal(new URL(fallback.url()).hash,'#contact')});
  await browser.close();
 }
 const output={checkedAtUTC:new Date().toISOString(),url,results,note:'Local automated checks only. Human usability, screen-reader and teacher feedback remain pending. No hosted launch or Lighthouse claim is implied.'};
 fs.writeFileSync(path.join(root,'evidence','tests.json'),JSON.stringify(output,null,2));
 console.log(JSON.stringify({passed:results.filter(x=>x.result==='PASS').length,failed:results.filter(x=>x.result==='FAIL')},null,2));
 if(results.some(x=>x.result==='FAIL'))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
