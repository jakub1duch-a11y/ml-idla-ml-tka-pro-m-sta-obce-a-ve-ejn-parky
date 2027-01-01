import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {transform} from 'esbuild';
import {pathToFileURL} from 'node:url';
import {resolveOfferQuantities,automaticOfferVisualGate} from '../base44/shared/offerQuantityGuard.mjs';

const cases=[
 ['Diana', {text:'1 ks MRAK 2424 pro školní dvůr včetně montáže'},[1]],
 ['bare model', {text:'MRAK 2424'},[1]],
 ['model dimension', {text:'MRAK 2424 2400 × 2400 mm'},[1]],
 ['explicit four', {text:'4 ks MRAK 2424'},[4]],
 ['two alternatives', {text:'4 ks nebo 5 ks TEEPEE 50'},[4,5]],
 ['LINEA TR60', {text:'LINEA TR60'},[1]],
 ['confirmed form', {text:'LINEA TR60',structuredQuantity:3,structuredConfirmed:true},[3]],
 ['conflicting form', {text:'5 ks LINEA',structuredQuantity:3,structuredConfirmed:true},[]],
 ['out of range', {text:'2424 ks MRAK 2424'},[]],
 ['words', {text:'jeden kus MRAK 2424'},[1]],
 ['multiplication', {text:'2× MRAK 2424'},[2]],
 ['fraction', {text:'1,5 ks MRAK 2424'},[]],
 ['zero', {text:'0 ks MRAK 2424'},[]],
 ['negative', {text:'-3 ks MRAK 2424'},[]],
 ['invalid form', {text:'MRAK 2424',structuredQuantity:2.5,structuredConfirmed:true},[]],
 ['multiple conflicting form', {text:'2 ks nebo 3 ks MRAK 2424',structuredQuantity:2,structuredConfirmed:true},[]],
 ['five alternatives HOLD', {text:'1 ks, 2 ks, 3 ks, 4 ks, 5 ks MRAK'},[]],
];
for(const [name,input,expected] of cases) test('quantity: '+name,()=>assert.deepEqual(resolveOfferQuantities(input).quantities,expected));
test('visual gate: missing master',()=>assert.deepEqual(automaticOfferVisualGate({visual_master_verified:false}),{allowed:false,reason:'MASTER_NOT_VERIFIED'}));
test('visual gate: verified master still requires separate approval',()=>assert.deepEqual(automaticOfferVisualGate({visual_master_verified:true}),{allowed:false,reason:'SEPARATE_APPROVAL_REQUIRED'}));

const path=new URL('../base44/functions/autoDraftOfferFromInquiry/entry.ts',import.meta.url);
let source=await readFile(path,'utf8');
source=source.replace(/import \{ createClientFromRequest \} from '[^']+';/, 'const createClientFromRequest = globalThis.__hekrStubClient;');
source=source.replace(/import \{ CUSTOM_COST_KEYS[^\n]+?from '[^']+';/, 'const { CUSTOM_COST_KEYS, estimateCustomConceptPricing, findPricingForProduct, findVolumePricing, findSmartControlPricing }=globalThis.__hekrPricing;');
source=source.replace("'../../shared/offerQuantityGuard.mjs'",JSON.stringify(new URL('../base44/shared/offerQuantityGuard.mjs',import.meta.url).href));
const compiled=await transform(source,{loader:'ts',format:'esm',target:'es2022'});
let handler;globalThis.Deno={serve(fn){handler=fn;}};
globalThis.__hekrPricing={CUSTOM_COST_KEYS:[],estimateCustomConceptPricing:async()=>({matched:false}),findPricingForProduct:async()=>({matched:true,offer_price_ex_vat:64750,sheet_key:'MRAK 13R 2424',source:'mock verified catalog'}),findVolumePricing:async()=>({2:123050,3:173900}),findSmartControlPricing:async()=>({complete_supla_ex_vat:39000,complete_supla_inc_vat:47190,source:'mock'})};
let ctx;
globalThis.__hekrStubClient=()=>ctx.client;
await import('data:text/javascript;base64,'+Buffer.from(compiled.code).toString('base64'));
assert.equal(typeof handler,'function');
function fixture({text='1 ks MRAK 2424 pro školní dvůr včetně montáže',quantity=1,request_type='standard',role='admin',existing=[],price=64750}={}){
 let calls={ai:0,image:0,email:0,writes:[]};
 const record={id:'synthetic-diana-01',jmeno:'TEST Diana',produkt:'mlzny-mrak-2424',quantity,request_type,zprava:text};
 const product={id:'synthetic-product',name:'MRAK 2424',slug:'mlzny-mrak-2424',price_from:64750,visual_master_verified:false,material:'AISI 316L'};
 globalThis.__hekrPricing.findPricingForProduct=async()=>price?({matched:true,offer_price_ex_vat:price,sheet_key:'MRAK 13R 2424',source:'mock verified catalog'}):({matched:false});
 const entityWrite=(name)=>(async(data)=>{calls.writes.push({name,data});return {id:'mock-'+name,...data};});
 const client={auth:{me:async()=>({role})},asServiceRole:{entities:{
 Poptavka:{get:async()=>record,update:async(id,data)=>entityWrite('Poptavka.update')(data)},
 ContactInquiry:{get:async()=>null},
 OfferAsset:{filter:async()=>[],create:async()=>{throw Error('OfferAsset must not be written');}},
 ProjectOrder:{filter:async()=>existing,create:entityWrite('ProjectOrder.create'),update:async(id,data)=>entityWrite('ProjectOrder.update')(data)},
 Product:{list:async()=>[product]},
 OfferVariant:{create:entityWrite('OfferVariant.create')},
 VisualizationAsset:{create:async()=>{throw Error('Visualization must not be written');}}
 },integrations:{Core:{InvokeLLM:async()=>{calls.ai++;return {product_mode:'catalog',product_id:product.id,product_name:'MRAK 2424',audience_variant:'city_public',project_title:'TEST školní dvůr',client_summary:'TEST',solution_summary:'TEST',space_analysis:'TEST',visual_scene:'TEST',requested_quantity:2424,requested_variants:['MRAK 2424'],requested_quantities:[2424]};},GenerateImage:async()=>{calls.image++;throw Error('Paid generation forbidden in test');}}}},functions:{invoke:async()=>{calls.email++;throw Error('email forbidden in test');}}};
 return {client,calls};
}
async function run(options={}){ctx=fixture(options);const response=await handler(new Request('https://test.invalid',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({inquiry_id:'synthetic-diana-01'})}));return {status:response.status,body:await response.json(),calls:ctx.calls};}
test('real handler mock: Diana AI hallucinates 2424, result one unit and installation HOLD',async()=>{const r=await run();assert.equal(r.status,200);assert.equal(r.body.requested_quantity,1);assert.equal(r.body.requested_variants[0].quantity,1);assert.equal(r.body.requested_variants[0].price,64750);assert.equal(r.body.pricing_status,'manual_required');assert.equal(r.body.installation_price,null);assert.equal(r.body.visual_gate.reason,'MASTER_NOT_VERIFIED');assert.equal(r.calls.image,0);assert.equal(r.calls.email,0);assert.equal(r.body.offer_variants.length,1);assert.equal(r.body.offer_variants[0].price_status,'manual_required');});
test('real handler mock: 2 and 3 variants preserve catalog volume price',async()=>{const r=await run({text:'2 ks a 3 ks MRAK 2424'});assert.equal(r.status,200);assert.deepEqual(r.body.requested_variants.map(x=>[x.quantity,x.price]),[[2,123050],[3,173900]]);assert.equal(r.calls.image+r.calls.email,0);});
test('real handler mock: invalid quantity blocks before LLM or write',async()=>{const r=await run({text:'2424 ks MRAK'});assert.equal(r.status,422);assert.equal(r.calls.ai+r.calls.image+r.calls.email+r.calls.writes.length,0);});
test('real handler mock: missing price stays manual HOLD',async()=>{const r=await run({text:'1 ks MRAK 2424',price:0});assert.equal(r.status,200);assert.equal(r.body.pricing_status,'manual_required');assert.equal(r.body.requested_variants[0].price,0);assert.equal(r.calls.image+r.calls.email,0);});
test('real handler mock: duplicate reuses existing order, no new writes',async()=>{const r=await run({existing:[{id:'existing-mock',product_slug:'mlzny-mrak-2424'}]});assert.equal(r.status,200);assert.equal(r.body.reused,true);assert.equal(r.calls.ai+r.calls.image+r.calls.email+r.calls.writes.length,0);});
test('real handler mock: unauthorized role denied before writes',async()=>{const r=await run({role:'user'});assert.equal(r.status,403);assert.equal(r.calls.ai+r.calls.image+r.calls.email+r.calls.writes.length,0);});

