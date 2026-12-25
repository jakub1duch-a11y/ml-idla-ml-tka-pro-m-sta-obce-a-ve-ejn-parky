// Run the built private preview locally: npm run preview -- --port 4173
// node tests/mistlab-r20.browser.mjs (read-only GET/HEAD/OPTIONS network)
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const base=process.env.MISTLAB_BASE_URL||'http://127.0.0.1:4173';
let pass=0,fail=0;
function check(name,condition,detail=''){if(condition){console.log('PASS',name);pass++}else{console.log('FAIL',name,detail);fail++}}
for(const viewport of [{width:390,height:844},{width:1440,height:900},{width:320,height:568}]){
 const page=await browser.newPage({viewport,isMobile:viewport.width<800,hasTouch:viewport.width<800});
 const errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',r=>['GET','HEAD','OPTIONS'].includes(r.request().method())?r.continue():r.abort());
 try{
 await page.goto(base+'/mlha-ve-vetru',{waitUntil:'domcontentloaded',timeout:45000});
 await page.getByRole('heading',{name:'Vítr mění příběh mlhy.'}).waitFor({timeout:20000});
 const w=viewport.width, tag=w+'px';
 // Dismiss only the test browser's cookie overlay, with network writes blocked.
 const consent=page.getByRole('button',{name:'Pouze nezbytné',exact:true});
 if(await consent.count())await consent.click();
 const cta=await page.locator('.mist-r20-actions a').evaluateAll(nodes=>nodes.map(el=>{const r=el.getBoundingClientRect();return {text:el.textContent,href:el.getAttribute('href'),top:r.top,bottom:r.bottom,left:r.left,right:r.right,background:getComputedStyle(el).backgroundColor}}));
 check(tag+' CTA distinct destinations + colors',cta.length===2&&cta[0].href==='/aplikace/mlha-ve-vetru.html#vitr'&&cta[1].href==='#mist-model'&&cta[0].background!==cta[1].background,JSON.stringify(cta));
 const gap=w<800?cta[1].top-cta[0].bottom:cta[1].left-cta[0].right;
 check(tag+' CTA gap >=12px',gap>=11.5,gap);
 const body=await page.evaluate(()=>({cw:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth}));
 check(tag+' no horizontal overflow',body.sw<=body.cw+1,JSON.stringify(body));
 check(tag+' reset and animate controls removed',await page.getByRole('button',{name:/Animovat|Obnovit výchozí podmínky|Pozastavit/}).count()===0);
 await page.screenshot({path:'/tmp/mist-r20-'+w+'-hero.jpg',type:'jpeg',quality:75});
 await page.getByRole('link',{name:'Model proudění níže',exact:true}).click();
 await page.waitForTimeout(500);
 check(tag+' hero model link scrolls to named section',await page.evaluate(()=>location.hash==='#mist-model'));
 await page.locator('.mist-r20-stage').evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-125,behavior:'instant'}));
 await page.waitForTimeout(500);
 const stage=page.locator('.mist-r20-stage');
 await stage.waitFor({state:'visible'});
 await page.waitForFunction(()=>document.querySelector('.mist-r20-stage')?.dataset.motion==='active',{},{timeout:4000});
 const top=await stage.getAttribute('data-view');
 check(tag+' initial top view',top==='top',top);
 check(tag+' animation starts in view',await stage.getAttribute('data-motion')==='active'&&await page.locator('.mist-r20-flow').count()===18);
 const firstAnim=await page.locator('.mist-r20-flow').first().evaluate(el=>({name:getComputedStyle(el).animationName,iterations:getComputedStyle(el).animationIterationCount}));
 check(tag+' animation finite 3×1.4s',firstAnim.name==='mist-r20-flow'&&firstAnim.iterations==='3',JSON.stringify(firstAnim));
 await page.screenshot({path:'/tmp/mist-r20-'+w+'-model.jpg',type:'jpeg',quality:75});
 await page.locator('[data-mist-chapter="side"]').evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-window.innerHeight*.32,behavior:'instant'}));
 await page.waitForTimeout(450);
 check(tag+' scroll changes to side',await stage.getAttribute('data-view')==='side',await stage.getAttribute('data-view'));
 const btn=page.getByRole('button',{name:'Shora',exact:true}); 
 await btn.click();
 check(tag+' manual top override',await stage.getAttribute('data-view')==='top');
 await page.evaluate(()=>window.scrollBy(0,8));await page.waitForTimeout(250);
 check(tag+' manual override persists in chapter',await stage.getAttribute('data-view')==='top');
 await page.getByRole('button',{name:'Z boku',exact:true}).click();
 check(tag+' manual side works',await stage.getAttribute('data-view')==='side');
 const d0=await page.locator('.mist-r20-diagram g[opacity] path').first().getAttribute('d');
 await page.getByRole('slider',{name:/Síla větru/}).fill('3');
 const d1=await page.locator('.mist-r20-diagram g[opacity] path').first().getAttribute('d');
 check(tag+' wind changes model',d0!==d1);
 await page.getByRole('combobox',{name:'Směr proudění'}).selectOption('180');
 const d2=await page.locator('.mist-r20-diagram g[opacity] path').first().getAttribute('d');
 check(tag+' direction changes model',d1!==d2);
 const o0=await page.locator('.mist-r20-diagram g[opacity]').getAttribute('opacity');
 await page.getByRole('slider',{name:/Teplota/}).fill('38');
 await page.getByRole('slider',{name:/Relativní vlhkost/}).fill('90');
 const o1=await page.locator('.mist-r20-diagram g[opacity]').getAttribute('opacity');
 check(tag+' air controls update model',o0!==o1);
 const link=page.getByRole('link',{name:'Navrhnout řešení pro mé místo',exact:true});
 const href=await link.getAttribute('href');
 check(tag+' context-prefilled inquiry unchanged',href.startsWith('/poptavka?')&&new URL(href,base).searchParams.get('zprava').includes('simulátor proudění mlhy'));
 await page.screenshot({path:'/tmp/mist-r20-'+w+'-side.jpg',type:'jpeg',quality:75});
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(300);
 check(tag+' reduced motion stops animation',await stage.getAttribute('data-motion')==='static'||await page.locator('.mist-r20-flow').first().evaluate(el=>getComputedStyle(el).animationName==='none'));
 console.log(tag+' page errors (known baseline CSP warning only):',errors);
 check(tag+' no new page errors',errors.every(e=>e.includes('WebAssembly.instantiate')&&e.includes('Content Security')));
 }catch(e){console.log('FAIL',viewport.width+' test error',String(e));fail++}
 finally{await page.close()}
}
await browser.close();
console.log('RESULT',pass,fail);
process.exitCode=fail?1:0;
