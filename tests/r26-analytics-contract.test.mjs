import test from 'node:test';
import assert from 'node:assert/strict';
import {publicAnalyticsUrl,hasPublicAnalyticsConsent,validLeadId,createLeadTracker} from '../src/lib/analyticsContract.js';
const ID='0123456789abcdef01234567', ID2='0123456789abcdef01234568';
function storage(){const m=new Map();return {get length(){return m.size;},key:i=>[...m.keys()][i],getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};}
const good='https://mlzidla.cz/poptavka?model=mrak-1414&pouziti=mesta&utm_source=facebook';
test('allow only real public domain, not preview, admin or lookalike',()=>{
 assert.deepEqual(publicAnalyticsUrl(good),{href:'https://mlzidla.cz/poptavka?utm_source=facebook',path:'/poptavka',origin:'https://mlzidla.cz'});
 for(const url of ['https://preview.base44.app/','http://127.0.0.1:4173/','https://mlzidla.cz.evil.com/','https://mlzidla.cz/admin-login','https://mlzidla.cz/admin','https://mlzidla.cz/portal','https://mlzidla.cz/oauth/consent']) assert.equal(publicAnalyticsUrl(url),null,url);
});
test('exclude internal offers, search analytics, project and connection paths',()=>{
 for(const path of ['/obrazove-nabidky','/obchodni-nabidky','/search-analytics','/vyvoj-systemu','/muj-projekt','/connect','/muj-projekt/']) assert.equal(publicAnalyticsUrl('https://mlzidla.cz'+path),null,path);
 assert.ok(publicAnalyticsUrl('https://mlzidla.cz/katalog-mlzitek'));
 assert.ok(publicAnalyticsUrl('https://mlzidla.cz/poptavka'));
});
test('block free/PII query including names, emails, phone and encoded request',()=>{
 for(const x of ['?jmeno=Jan','?email=user%40example.org','?telefon=123456789','?zprava=Soukrome','?utm_source=user%40example.org'])assert.equal(publicAnalyticsUrl('https://mlzidla.cz/poptavka'+x),null);
});
test('no consent or unavailable storage means no analytics',()=>{
 const s=storage();assert.equal(hasPublicAnalyticsConsent(s,good),false); s.setItem('cookie_consent','essential');assert.equal(hasPublicAnalyticsConsent(s,good),false);s.setItem('cookie_consent','accepted');assert.equal(hasPublicAnalyticsConsent(s,good),true);assert.equal(hasPublicAnalyticsConsent(s,'https://preview.base44.app/'),false);assert.equal(hasPublicAnalyticsConsent({getItem(){throw Error()}},good),false);
});
test('only opaque confirmed ID shapes',()=>{assert.equal(validLeadId(ID),ID);assert.equal(validLeadId(''), '');assert.equal(validLeadId('a@b.cz'),'');});
test('one successful client event per confirmed ID including concurrent retries and reload',async()=>{
 const s=storage(),events=[],ads=[];const cfg={canTrack:()=>true,emit:async(n,p)=>{events.push([n,p]);return true;},sendAds:p=>ads.push(p),storage:()=>s};
 const track=createLeadTracker(cfg);
 const args={id:ID,properties:{lead_type:'home'},score:100};
 await Promise.all([track(args),track(args)]);
 await createLeadTracker(cfg)(args);
 await track({...args,id:ID2});
 assert.equal(events.length,2);assert.equal(ads.length,2);assert.deepEqual(ads[0],{transactionId:ID,value:1}); assert.equal(events[0][1].lead_id,ID);
});
test('no event/Ads for denied consent and unconfirmed record',async()=>{
 let count=0;const tracker=createLeadTracker({canTrack:()=>false,emit:async()=>{count++;return true},sendAds:()=>count++});assert.equal(await tracker({id:ID,properties:{},score:100}),false);assert.equal(count,0);
 const permitted=createLeadTracker({canTrack:()=>true,emit:async()=>{count++;return true},sendAds:()=>count++});assert.equal(await permitted({id:'',properties:{},score:100}),false);assert.equal(count,0);
});
test('failed emission may retry, never sends uncoupled Ads',async()=>{
 let ok=false,count=0,ads=0;const tr=createLeadTracker({canTrack:()=>true,emit:async()=>{count++;return ok},sendAds:()=>ads++});assert.equal(await tr({id:ID,properties:{},score:100}),false);assert.equal(ads,0);ok=true;assert.equal(await tr({id:ID,properties:{},score:100}),true);assert.equal(ads,1);assert.equal(count,2);
});
test('consent withdrawn during asynchronous dispatch: no Ads',async()=>{
 let ok=true,ads=0;const tr=createLeadTracker({canTrack:()=>ok,emit:async()=>{ok=false;return true},sendAds:()=>ads++});await tr({id:ID,properties:{},score:100});assert.equal(ads,0);
});
test('cooperation counts separately as lower score; no direct Ads conversion',async()=>{
 let e=0,a=0;const tr=createLeadTracker({canTrack:()=>true,emit:async()=>{e++;return true},sendAds:()=>a++});await tr({id:ID,properties:{lead_type:'spolupráce'},score:60});assert.equal(e,1);assert.equal(a,0);
});
