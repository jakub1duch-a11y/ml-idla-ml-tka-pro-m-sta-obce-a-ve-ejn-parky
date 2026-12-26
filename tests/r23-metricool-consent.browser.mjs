// No real analytics request is sent. Run after production build + vite preview.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:4173';
assert.equal(new URL(origin).hostname,'127.0.0.1','Consent tests run only against isolated preview');
const browser=await chromium.launch({args:['--no-sandbox']});
const analyticsHosts=/\b(metricool\.com|googletagmanager\.com|google-analytics\.com|doubleclick\.net|googleadservices\.com|facebook\.net|facebook\.com)$/i;
const results=[];
async function withPage(scenario, prior, verify) {
  const ctx=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'});
  const metrics=[];
  await ctx.route('**/*',async r=>{
    const url=new URL(r.request().url());
    if (url.hostname==='tracker.metricool.com') { metrics.push(url.pathname); return r.abort(); }
    if (analyticsHosts.test(url.hostname)) return r.abort();
    if (!['GET','HEAD','OPTIONS'].includes(r.request().method())) return r.abort();
    if(url.hostname==='127.0.0.1' && url.pathname.startsWith('/api/')) return r.abort();
    return r.continue();
  });
  const page=await ctx.newPage();
  if (prior) await page.addInitScript(({key,value})=>{if(!sessionStorage.getItem('qa_seeded')){localStorage.setItem(key,value);sessionStorage.setItem('qa_seeded','1')}},prior);
  await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
  await page.locator('.architecture-site h1').first().waitFor({timeout:20000});
  await verify(page,metrics);
  results.push({scenario,blockedMetricoolRequests:metrics.length,passed:true});
  await ctx.close();
}
const wait=async page=>page.waitForTimeout(500);
const reopen=async page=>{await page.evaluate(()=>window.dispatchEvent(new CustomEvent('mlzidla:open-cookie-settings')));await page.getByRole('button',{name:'Pouze nezbytné',exact:true}).waitFor();};
try {
 await withPage('unknown then deny then reload',null,async(page,metrics)=>{
   await wait(page); assert.equal(metrics.length,0,'before consent');
   await page.getByRole('button',{name:'Pouze nezbytné',exact:true}).click();
   await wait(page); assert.equal(metrics.length,0,'essential only');
   await page.reload();await page.locator('.architecture-site h1').first().waitFor();await wait(page);assert.equal(metrics.length,0,'deny persists');
 });
 await withPage('accept then revoke then reload',null,async(page,metrics)=>{
   await wait(page); assert.equal(metrics.length,0);
   await page.getByRole('button',{name:'Přijmout vše',exact:true}).click();await wait(page);assert.equal(metrics.length,1,'one blocked request after accept');
   await page.reload();await page.locator('.architecture-site h1').first().waitFor();await wait(page);assert.equal(metrics.length,2,'one per new document with persisted consent');
   await reopen(page);
   await page.getByRole('button',{name:'Pouze nezbytné',exact:true}).click();await wait(page);assert.equal(metrics.length,2,'revocation triggers no additional request');
   await page.reload();await page.locator('.architecture-site h1').first().waitFor();await wait(page);assert.equal(metrics.length,2,'revocation persists');
 });
 await withPage('legacy accepted without explicit Metricool scope',{key:'cookie_consent',value:'accepted'},async(page,metrics)=>{
   await wait(page);assert.equal(metrics.length,0,'prior consent did not disclose Metricool');
   await page.getByRole('button',{name:'Přijmout vše',exact:true}).click();await wait(page);assert.equal(metrics.length,1,'renewed and informed consent');
 });
} finally { await browser.close(); }
console.log(JSON.stringify(results,null,2));
