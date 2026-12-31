
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import {prepareInquiryDraft,peekInquiryDraft,clearInquiryDraft,buildSpatialInquiryQuery,operatingInquiryDescription} from '../src/lib/inquiryHandoff.js';
test('selected spatial configuration preserves exact selection and marker',()=>{
 const q=new URLSearchParams(buildSpatialInquiryQuery('teepee','Dvojice & průchod',2));
 assert.deepEqual(Object.fromEntries(q),{produkt:'teepee',sestava:'1',pocet:'2',rozmisteni:'Dvojice & průchod'});
});
test('advisor handoff remains in transient memory and is explicitly cleared',()=>{
 const msg='QA synthetic, qa@example.invalid';
 prepareInquiryDraft('AI návrh projektu',msg); assert.equal(peekInquiryDraft().message,msg);
 assert.equal(peekInquiryDraft().message,msg); // React strict-mode initializers can repeat.
 clearInquiryDraft();assert.equal(peekInquiryDraft(),null);
 const source=read('src/pages/Poradce.jsx','utf8');
 assert.match(source,/prepareInquiryDraft\('AI návrh projektu',summary\);\s*navigate\('\/poptavka'\)/);
 assert.doesNotMatch(source,/encodeURIComponent\(summary\)/);
});
test('operating model keeps valid preferences and rejects malformed numeric data',()=>{
 const params=new URLSearchParams('rezim=interval&doba_h=8&mlzeni_min=5&pauza_min=0&spotreba_model_l=20-50');
 const result=operatingInquiryDescription(params);
 for(const s of ['Intervalové mlžení','8 h','5 min','0 min','20–50 l','nikoli garantované'])assert.ok(result.includes(s),s);
 assert.equal(operatingInquiryDescription(new URLSearchParams('rezim=constructor')), '');
 assert.doesNotMatch(operatingInquiryDescription(new URLSearchParams('rezim=continuous&doba_h=999&mlzeni_min=abc&spotreba_model_l=99-1')),/999|abc|99–1/);
 const sessions=operatingInquiryDescription(new URLSearchParams('rezim=sessions&doba_h=2&pocet_spusteni=8&mlzeni_min=3&pauza_min=9'));assert.match(sessions,/Počet spuštění: 8/);assert.doesNotMatch(sessions,/Pauza/);
});
test('review receives the configuration, SEO is canonical and frontend avoids blank submission',()=>{
 const source=read('src/pages/Poptavka.jsx','utf8');
 assert.match(source,/setSEO\(story \? SEO_PAGES.navrhDoProstoru : SEO_PAGES.poptavka\)/);
 assert.match(source,/operatingDescription,\s*'Konečné/);
 assert.match(source,/<textarea readOnly value=\{assemblyDescription\}/);
 assert.match(source,/space.address.trim\(\)/);
});
test('synthetic submission actual frontend contract: validation, failure, retry, deduplication and success; no network',async()=>{
const P=read('src/pages/Poptavka.jsx','utf8'), W=read('src/components/forms/webIntake.js','utf8'),A=read('src/components/forms/InquiryAttachments.jsx','utf8'),S=read('src/components/forms/ProjectSpaceFields.jsx','utf8'),R=read('src/components/forms/ReviewForm.jsx','utf8');
const submit=P.match(/  const submit = async \(event\) => \{[\s\S]*?\n  \};\n\n  if \(story\)/)?.[0].split('\n\n  if (story)')[0]; const vars=A.match(/const MAX = [\s\S]*?(?=export function useInquiryAttachments)/)?.[0], attach=A.match(/export async function uploadInquiryAttachments[\s\S]*?(?=export default function InquiryAttachments)/)?.[0].replace('export ',''); const space=S.match(/export const SPACE_TYPES=[\s\S]*?(?=export function PointPicker)/)?.[0].replaceAll('export ',''); assert.ok(submit&&vars&&attach&&space); assert.match(R,/dialog\.current\.showModal\(\)/); assert.match(R,/if \(lock\.current\) return;/); assert.match(R,/if \(!form\.reportValidity\(\)\) return;/);
const invokes=[],uploads=[],analytics=[],nav=[],errors=[],stored=new Map();let response;
const file={name:'synteticky.pdf',size:3,lastModified:1,arrayBuffer:async()=>new Uint8Array([1,2,3]).buffer};
const ctx={crypto:webcrypto,TextEncoder, console:{error(){},warn(){}},sessionStorage:{getItem:k=>stored.get(k)||null,setItem:(k,v)=>stored.set(k,v)}, base44:{integrations:{Core:{UploadFile:async({file})=>{uploads.push(file.name);return {file_url:'https://mock.invalid/'+file.name}}}},functions:{invoke:async(name,p)=>{invokes.push({name,p});return response}},entities:{ARSession:{filter:async()=>{throw Error('unexpected AR')}}}},form:{jmeno:'QA Fiktivni',email:'qa@example.invalid',telefon:'',firma:'QA',produkt:'',zprava:'Test prostoru'},space:{type:'park',address:'Fiktivni mesto',point:{lat:50,lng:15}},briefDescription:'Účel / způsob využití: test\nPředstava řízení mlžení: test',attachments:{files:[file]},assembly:null,mrakVariantName:'',useGoogleContact:false,googleContact:{email:'',name:'',imageUrl:''},contactConfirmed:true,privacyConsent:false,assemblyDescription:'',arSession:'',setSending:()=>{},setError:v=>errors.push(v),trackInquirySubmitted:(...a)=>analytics.push(a),navigate:x=>nav.push(x),story:true,storyDraft:{draft:true}}; vm.createContext(ctx);
vm.runInContext(vars+attach+space+W.replace(/^import.*\n/gm,'').replace(/export async function /g,'async function ')+'\n'+submit+'\nglobalThis.runSubmit=submit;',ctx);
await ctx.runSubmit({preventDefault(){}});assert.equal(invokes.length,0);assert.equal(uploads.length,0);assert.equal(nav.length,0);
ctx.privacyConsent=true;ctx.form.jmeno='  ';await ctx.runSubmit({preventDefault(){}});assert.equal(invokes.length,0);assert.equal(uploads.length,0);ctx.form.jmeno='QA Fiktivni';
response={data:{ok:false}};await ctx.runSubmit({preventDefault(){}});assert.equal(invokes.length,1);assert.equal(nav.length,0);assert.equal(ctx.storyDraft.draft,true);
response={data:{ok:true,inquiry:{id:'qa-only'}}};await ctx.runSubmit({preventDefault(){}});assert.equal(invokes.length,2);assert.equal(invokes[0].p.web_id,invokes[1].p.web_id);const p=invokes[1].p;assert.equal(invokes[1].name,'submitPoptavka');assert.equal(p.source,'project');assert.equal(p.installation_location,'Fiktivni mesto');assert.equal(p.space_type,'park');assert.equal(p.privacy_contact_consent,true);assert.equal(p.contact_confirmed_by_user,true);assert.ok(p.zprava.includes('Typ prostoru: Park / veřejná zeleň'));assert.ok(p.zprava.includes('Mapový bod (GPS): 50.00000, 15.00000'));assert.ok(p.zprava.includes('Představa řízení mlžení: test'));assert.ok(p.zprava.includes('Přiložené projektové podklady: 1'));assert.equal(p.attachment_names[0],file.name);assert.equal(p.attachment_urls[0],'https://mock.invalid/synteticky.pdf');assert.equal(p.photo_count,0);assert.equal(nav[0],'/dekujeme?zdroj=poptavka');assert.equal(ctx.storyDraft,null);
await ctx.runSubmit({preventDefault(){}});assert.equal(invokes.length,2);assert.equal(uploads.length,1);assert.ok([...stored].every(([k,v])=>/^mlz-intake:[a-f0-9]{64}$/.test(k)&&Object.keys(JSON.parse(v)).sort().join(',')==='at,id'));assert.ok(analytics.length>=1);
});

