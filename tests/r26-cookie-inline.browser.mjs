// Isolated browser QA; no real conversions or customer submissions.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const origin=process.env.QA_ORIGIN||'http://127.0.0.1:4173';
assert.equal(new URL(origin).hostname,'127.0.0.1');
const browser=await chromium.launch({args:['--no-sandbox']});
const results=[];
try{
 for(const width of [320,390,1440]){
   for(const choice of ['Pouze nezbytné','Přijmout vše']){
    const ctx=await browser.newContext({viewport:{width,height:900},serviceWorkers:'block',reducedMotion:'reduce'});let hits=0;
    await ctx.route('**/*',async r=>{const u=new URL(r.request().url());if(/(?:^|\.)(metricool\.com|googletagmanager\.com|google-analytics\.com|doubleclick\.net|googleadservices\.com|facebook\.net|facebook\.com)$/.test(u.hostname)){hits++;return r.abort();}if(!['GET','HEAD','OPTIONS'].includes(r.request().method()))return r.abort();if(u.hostname==='127.0.0.1'&&u.pathname.startsWith('/api/'))return r.abort();return r.continue();});
    const p=await ctx.newPage();await p.goto(origin+'/',{waitUntil:'domcontentloaded'});await p.locator('#home-hero-title').waitFor({timeout:20000});
    const card=p.locator('#mlz-cookie-hero-slot .mlz-cookie-inline');await card.waitFor({timeout:15000});
    assert.equal(await card.count(),1);
    const box=await card.boundingBox(); assert.ok(box.width<=width,'cookie card within viewport width');
    assert.equal(await card.evaluate(x=>getComputedStyle(x).position),'relative');
    for(const label of ['Pouze nezbytné','Přijmout vše']){const b=await card.getByRole('button',{name:label,exact:true}).boundingBox();assert.ok(b.height>=44);}
    await card.getByRole('button',{name:choice,exact:true}).click();
    await card.waitFor({state:'detached',timeout:5000});
    await p.reload({waitUntil:'domcontentloaded'});await p.locator('#home-hero-title').waitFor();
    assert.equal(await p.locator('.mlz-cookie-inline').count(),0,'choice persists after reload');
    assert.equal(hits,0,'preview must not send analytics, even after consent');
    await p.evaluate(()=>window.dispatchEvent(new Event('mlzidla:open-cookie-settings')));
    const open=p.locator('.mlz-cookie-inline');await open.waitFor({timeout:5000});
    await open.getByRole('button',{name:'Pouze nezbytné',exact:true}).click();await open.waitFor({state:'detached',timeout:5000});
    results.push({width,choice,passed:true,blockedAnalyticsRequests:hits});await ctx.close();
   }
 }
}finally{await browser.close();}
console.log(JSON.stringify(results,null,2));
