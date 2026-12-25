// Browser verification for R21: run after npm run build and vite preview.
// All non-GET/HEAD/OPTIONS network calls are blocked. No inquiries are submitted.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { ROUTE_MAP, LOCALE_CONFIG, SUPPORTED_LOCALES } from '../src/lib/i18n.js';
import { getLocalizedPage } from '../src/lib/localized-content.js';
const origin=process.env.QA_ORIGIN || 'http://127.0.0.1:4173';
const local=new URL(origin).hostname==='127.0.0.1';
const browser=await chromium.launch({args:['--no-sandbox']});
const errors=[];const results=[];
const languages=SUPPORTED_LOCALES.filter(locale=>locale!=='cs');
const routeRecords=Object.entries(ROUTE_MAP).flatMap(([routeKey,paths])=>languages.map(locale=>({locale,routeKey,path:paths[locale]})));
const screenSizes=[{width:390,height:844,all:true},{width:320,height:568,all:false},{width:1440,height:900,all:false}];
async function prepare(page){
  await page.route('**/*',async r=>{
    const u=new URL(r.request().url());
    if(!['GET','HEAD','OPTIONS'].includes(r.request().method())) return r.abort();
    if(/(^|\.)(google-analytics\.com|googletagmanager\.com|metricool\.com|facebook\.net|facebook\.com)$/.test(u.hostname)) return r.abort();
    if(local && u.hostname==='127.0.0.1' && u.pathname.startsWith('/api/')){
      const response=await r.fetch({url:'https://mlzidla.cz'+u.pathname+u.search});
      return r.fulfill({response});
    }
    return r.continue();
  });
}
async function checkPage(page,rec,width){
  const p=getLocalizedPage(rec.routeKey,rec.locale);
  const response=await page.goto(origin+rec.path,{waitUntil:'domcontentloaded',timeout:20000});
  assert.equal(response.status(),200);
  await page.locator('.architecture-site h1').first().waitFor({timeout:20000});
  await page.waitForFunction(({title,lang})=>document.title===title&&document.documentElement.lang===lang,{title:p.title+' | MLŽIDLA.cz',lang:LOCALE_CONFIG[rec.locale].htmlLang});
  const dom=await page.evaluate(()=>{
    const canonical=document.querySelector('link[rel="canonical"]')?.href;
    return {heading:document.querySelector('.architecture-site h1')?.textContent?.trim(),description:document.querySelector('meta[name=description]')?.content,canonical,alternates:[...document.querySelectorAll('link[rel=alternate][hreflang]')].map(e=>[e.hreflang,e.href]),links:[...document.querySelectorAll('.architecture-site main a[href]')].map(e=>e.getAttribute('href')),forms:document.querySelectorAll('.architecture-site form').length,invalidForm:[...document.querySelectorAll('.architecture-site form')].some(f=>f.checkValidity()||!f.querySelector('button[type=submit]')?.disabled),overflow:document.documentElement.scrollWidth>innerWidth};
  });
  assert.equal(dom.heading,p.heading,'H1');
  assert.equal(dom.description,p.description,'description');
  assert.equal(dom.canonical,'https://mlzidla.cz'+rec.path,'canonical');
  assert.deepEqual(dom.alternates.map(a=>[a[0],a[1].replace(/\/$/,'')]).sort(),p.alternates.map(a=>[a.hreflang,('https://mlzidla.cz'+a.path).replace(/\/$/,'')]).sort(),'hreflang');
  assert.ok(dom.links.includes(ROUTE_MAP[rec.routeKey==='inquiry'?'contact':'inquiry'][rec.locale]),'CTA');
  const expectedForm=['contact','inquiry'].includes(rec.routeKey);
  assert.equal(dom.forms,expectedForm?1:0,'form count');
  if (expectedForm) assert.equal(dom.invalidForm,false,'empty form must be invalid and submit disabled');
  assert.equal(dom.overflow,false,'horizontal overflow');
  results.push([width,rec.path]);
}
try{
  for(const s of screenSizes){
    const records=s.all?routeRecords:routeRecords.filter(r=>['home','inquiry','faq'].includes(r.routeKey));
    await Promise.all(Array.from({length:5},async(_,i)=>{
      const ctx=await browser.newContext({viewport:{width:s.width,height:s.height},reducedMotion:'reduce',serviceWorkers:'block'});
      const page=await ctx.newPage(); await prepare(page);
      for(const rec of records.filter((_,idx)=>idx%5===i)){
        try{await checkPage(page,rec,s.width)}catch(error){errors.push({width:s.width,path:rec.path,error:error.message})}
      }
      await page.unrouteAll({ behavior: 'ignoreErrors' });
      await ctx.close();
    }));
    console.log('locale width',s.width,'passed',results.filter(x=>x[0]===s.width).length,'of',records.length);
  }
  for(const width of [320,390,1440]){
    const ctx=await browser.newContext({viewport:{width,height:844},reducedMotion:'reduce',serviceWorkers:'block'});
    const page=await ctx.newPage();await prepare(page);
    for(const alias of ['/produkt/mlzna-spirala','/produkt/spirala']){
      try{
        await page.goto(origin+alias+'?utm_source=newsletter&utm_campaign=r21#parametry',{waitUntil:'domcontentloaded',timeout:20000});
        await page.locator('.architecture-site h1').first().waitFor({timeout:20000});
        assert.match((await page.locator('.architecture-site h1').first().innerText()).trim(),/^SPIRÁLA$/i);
        const url=new URL(page.url());
        assert.equal(decodeURIComponent(url.pathname),'/produkt/mlzna-spirála');
        assert.equal(url.searchParams.get('utm_source'),'newsletter');
        assert.equal(url.searchParams.get('utm_campaign'),'r21');
        assert.equal(url.hash,'#parametry');
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://mlzidla.cz/produkt/mlzna-spirála');
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
        results.push([width,alias]);
      }catch(error){errors.push({width,path:alias,error:error.message})}
    }
    // Existing CZ navigation, collection, product and inquiry smoke. The server
    // phase-2 redirect is deliberately not simulated. These are client routes.
    for(const entry of [
      ['/',/Ochlazení, které má tvar/i,null],
      ['/kolekce/mrak',/Čtyři tvary. Jeden mlžný oblak./i,null],
      ['/mlha-ve-vetru',/Vítr mění příběh mlhy/i,null],
      ['/smart-ovladani',/Mlha ve správnou chvíli/i,null],
      ['/poptavka',/Poptat mlžítko/i,null],
      ['/faq',/Odpovědi, servis a technická pomoc/i,'/podpora'],
      ['/produkt/mlzitko-bendy',/BENDY/i,null],
      ['/produkt/tepee-vodni-mlha?utm_source=newsletter#parametry',/TEEPEE/i,'/produkt/teepee'],
      ['/produkt/mrak?utm_source=newsletter#parametry',/MRAK/i,'/produkt/mlzny-mrak-1414'],
      ['/gate70?utm_source=newsletter#parametry',/GATE/i,'/produkt/mlzna-brana-gate']
    ]){
      if(width!==390) continue;
      const [path,heading,target]=entry;
      try{
        await page.goto(origin+path,{waitUntil:'domcontentloaded',timeout:20000});
        await page.locator('.architecture-site h1').first().waitFor({timeout:20000});
        assert.match((await page.locator('.architecture-site h1').first().innerText()).trim(),heading);
        if(target) assert.equal(decodeURIComponent(new URL(page.url()).pathname),target);
        if(path.includes('utm_source')) {
          assert.equal(new URL(page.url()).searchParams.get('utm_source'),'newsletter');
          assert.equal(new URL(page.url()).hash,'#parametry');
        }
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
        if(path==='/poptavka') assert.ok(await page.locator('form').count()>0);
        results.push([width,path]);
      }catch(error){errors.push({width,path,error:error.message})}
    }
    await page.unrouteAll({ behavior: 'ignoreErrors' });
    await ctx.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify({pass:results.length,fail:errors.length,errors},null,2));
if(errors.length) process.exitCode=1;
