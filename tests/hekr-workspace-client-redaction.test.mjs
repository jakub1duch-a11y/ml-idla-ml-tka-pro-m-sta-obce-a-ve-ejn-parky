import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {PIPELINE_CASES,PIPELINE_STAGES} from '../src/data/adminPipelineSnapshot.js';
import {buildAdminLiveCases} from '../src/lib/adminPipelineLive.mjs';

const internal = new Set(['e55b92eea5','07c302bce3','6d9d54eedc','e5ee5ce16c','4738606bc7','2821edddc1','67b9f7e285','3050a57ea3']);
// Two previously public-intended project PDFs now require a request: Drive ACL could not be verified.
const projectDocsWithUnverifiedAccess = new Set(['18ece828ae','af1d83df1b']);
const publicIntent = new Set(['19c7635052']);
const urls = /https?:\/\/(?:drive\.google\.com\/(?:drive\/folders|file\/d)\/|docs\.google\.com\/(?:document|spreadsheets|presentation)\/d\/|chatgpt\.com\/space\/)([A-Za-z0-9_-]+)/g;
function scan(dir){
 const found=new Set();
 const walk=p=>{
  for(const name of readdirSync(p)){
   const f=join(p,name);
   if(statSync(f).isDirectory())walk(f);
   else if(/\.(?:js|jsx|mjs|ts|tsx|html|json|css)$/.test(f)){
    for(const m of readFileSync(f,'utf8').matchAll(urls))
      found.add(createHash('sha256').update(m[1]).digest('hex').slice(0,10));
   }
  }
 };
 walk(dir);return found;
}
test('historical BT records and private sheet URL are not bundled in client data module',()=>{
 assert.deepEqual(PIPELINE_CASES,[]);
 assert.equal(PIPELINE_STAGES.length,5);
 const module=readFileSync('src/data/adminPipelineSnapshot.js','utf8');
 assert.doesNotMatch(module,/PIPELINE_SHEET_URL|gmail:|customer:|offerPrice:|basePrice:/);
 const page=readFileSync('src/pages/admin/AdminUnifiedPipeline.jsx','utf8');
 assert.match(page,/base44\.entities\.ProjectOrder\.list/);
 assert.match(page,/buildAdminLiveCases\(rows\)/);
 assert.match(page,/HOLD/);
 assert.doesNotMatch(page,/PIPELINE_SHEET_URL|PIPELINE_SHEET_PREVIEW_URL|<iframe/);
});
test('existing live mapping uses only passed rows and preserves dedupe, closed/test exclusion and uncertainty',()=>{
 const fixture={id:'synthetic-1',quote_number:'CN-FAKE-1',client_company:'Synthetic company',project_name:'Synthetic project',product_name:'Synthetic item',status:'approved',total_price:12345,updated_date:'2026-01-01',quote_pdf_url:'https://example.invalid/synthetic.pdf',drive_case_folder_url:'https://example.invalid/synthetic-folder'};
 const rows=[fixture,{...fixture,id:'duplicate'},{...fixture,id:'another',quote_number:'CN-FAKE-2',status:'completed'},{...fixture,id:'third',quote_number:'CN-FAKE-3',project_name:'ghost test'},{...fixture,id:null}];
 const result=buildAdminLiveCases(rows);
 assert.equal(result.length,1);assert.equal(result[0].source,'live');assert.equal(result[0].bt,'CN-FAKE-1');assert.equal(result[0].stage,'offer');assert.equal(result[0].amountUnclassified,12345);assert.equal(result[0].offerPrice,null);assert.equal(result[0].finalPrice,null);assert.equal(result[0].orderUrl,fixture.quote_pdf_url);assert.equal(result[0].folderUrl,fixture.drive_case_folder_url);assert.deepEqual(buildAdminLiveCases(undefined),[]);
});
test('private document HOLD is a non-link and cannot implicitly select credentials',()=>{
 const hold=readFileSync('src/components/admin/WorkspaceDocumentHold.jsx','utf8');assert.match(hold,/role="status"/);assert.match(hold,/HOLD/);assert.doesNotMatch(hold,/href=|<a\b|<iframe|window\.open/);
});
test('source and production bundle exclude 8 internal Workspace URL IDs and 2 unverified project PDF IDs, preserving the remaining public-intended reference',()=>{
 for(const root of ['src','public','dist']){
  const found=scan(root);
  for(const id of internal)assert.equal(found.has(id),false,'Internal Workspace ID still present in '+root);
  for(const id of projectDocsWithUnverifiedAccess)assert.equal(found.has(id),false,'Unverified project PDF ID still present in '+root);
  if(root==='dist')for(const id of publicIntent)assert.equal(found.has(id),true,'Public-intended reference unexpectedly removed');
 }
});
