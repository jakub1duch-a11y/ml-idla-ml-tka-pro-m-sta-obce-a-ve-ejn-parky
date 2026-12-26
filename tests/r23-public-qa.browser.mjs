// R23: run after npm run build and vite preview; no POSTs or live mutations.
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:4173';
const local = new URL(origin).hostname === '127.0.0.1';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const routes = ['/', '/mlha-ve-vetru', '/poptavka', '/smart-ovladani', '/katalog-mlzitek'];
const failures = [], results = [];
try {
  for (const width of [320,390,1440]) {
    const context = await browser.newContext({ viewport:{width,height:844}, reducedMotion:'reduce', serviceWorkers:'block' });
    const page = await context.newPage();
    await page.route('**/*', async r => {
      const u = new URL(r.request().url());
      if (!['GET','HEAD','OPTIONS'].includes(r.request().method())) return r.abort();
      if (/(^|\.)(google-analytics\.com|googletagmanager\.com|metricool\.com|facebook\.net|facebook\.com)$/.test(u.hostname)) return r.abort();
      if (local && u.hostname==='127.0.0.1' && u.pathname.startsWith('/api/')) {
        const response=await r.fetch({url:'https://mlzidla.cz'+u.pathname+u.search});
        return r.fulfill({response});
      }
      return r.continue();
    });
    for (const path of routes) {
      try {
        await page.goto(origin+path,{waitUntil:'domcontentloaded'});
        await page.locator('.architecture-site h1').first().waitFor({timeout:20000});
        await page.evaluate(() => document.fonts.ready);
        const dom = await page.evaluate(() => {
          const cta = document.querySelector('#home-hero-title')?.parentElement.querySelector('a[href="/poptavka"]');
          const video = document.querySelector('#home-hero-title')?.closest('section')?.querySelector('video');
          const rect = cta?.getBoundingClientRect();
          return { h1:document.querySelector('.architecture-site h1')?.textContent?.trim(), scrollWidth:document.documentElement.scrollWidth, viewport:innerWidth, ctaRight:rect?.right, ctaLeft:rect?.left, videoPaused:video?.paused, videoPoster:video?.poster, brokenImages:[...document.images].filter(e=>e.complete&&!e.naturalWidth&&e.currentSrc&&e.width>1&&e.height>1).map(e=>e.currentSrc) };
        });
        assert.ok(dom.h1, 'Visible heading');
        assert.ok(dom.scrollWidth<=dom.viewport, 'No horizontal page overflow');
        if (path === '/') {
          assert.ok(dom.ctaRight<=width+1 && dom.ctaLeft>=0, 'Primary CTA fully visible, even at 320px');
          assert.ok(dom.videoPaused && dom.videoPoster, 'Reduced-motion playback paused; poster supplied');
        }
        if (width===390 && ['/', '/smart-ovladani','/mlha-ve-vetru','/poptavka'].includes(path)) {
          // Wait for entry motion to settle before measuring actual contrast.
          await page.waitForTimeout(1000);
          const axe=await new AxeBuilder({page}).analyze();
          const blocking=axe.violations.filter(v=>['aria-prohibited-attr','color-contrast','region','heading-order','landmark-complementary-is-top-level'].includes(v.id));
          assert.deepEqual(blocking.map(v=>[v.id,v.nodes.map(n=>n.target)]),[],'R23 regression: contrast/landmark/heading/ARIA');
        }
        results.push({width,path,...dom});
      } catch(err) { failures.push({width,path,error:err.message}); }
    }
    await page.unrouteAll({behavior:'ignoreErrors'}); await context.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify({passed:results,failures},null,2));
assert.deepEqual(failures,[]);
