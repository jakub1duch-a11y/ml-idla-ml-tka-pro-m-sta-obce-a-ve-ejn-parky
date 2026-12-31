import { test } from 'node:test';
import assert from 'node:assert/strict';
import { usagePackageInquiryUrl } from '../src/lib/usagePackageInquiry.mjs';
import { resolveInquiryIntent } from '../src/lib/inquiryIntent.js';
test('Selected assembly + both product identities survive inquiry query', () => {
 const set={name:'Zahradní dvojice',items:[{name:'BENDY',slug:'mlzitko-bendy'},{name:'LINEA',slug:'linea-mlzitko'}]};
 const url=new URL(usagePackageInquiryUrl(set,'Zahrady a terasy'),'https://mlzidla.cz');
 assert.equal(url.pathname,'/poptavka');
 const {product,message}=resolveInquiryIntent(url.searchParams);
 assert.equal(product,'SET Zahradní dvojice – BENDY + LINEA');
 assert.match(message,/Zahrady a terasy/);assert.match(message,/BENDY \(mlzitko-bendy\)/);assert.match(message,/LINEA \(linea-mlzitko\)/);
 assert.match(message,/doporučení počtu prvků/);
 assert.equal(url.searchParams.has('sestava'),false); // does not invent quantities or dimensions.
});
test('Preserves Czech characters, embedded ampersands and exact mixed-case slug',()=>{
 const url=new URL(usagePackageInquiryUrl({name:'Vstup & průchod',items:[{name:'LINEA CE',slug:'Linea-ce'},{slug:'mlzna-spirála'}]},'Hotely'),'https://mlzidla.cz');
 assert.match(url.searchParams.get('zprava'),/LINEA CE \(Linea-ce\)/);assert.match(url.searchParams.get('zprava'),/mlzna-spirála/);assert.match(url.searchParams.get('produkt'),/Vstup & průchod/);
});
