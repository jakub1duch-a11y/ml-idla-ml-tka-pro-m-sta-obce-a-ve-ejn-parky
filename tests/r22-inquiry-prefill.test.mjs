import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
test('Project form binds campaign selection, displays selected product and anchors attachments',()=>{
 const source=fs.readFileSync(new URL('../src/pages/Poptavka.jsx',import.meta.url),'utf8');
 assert.match(source,/resolveInquiryIntent\(searchParams\)/);
 assert.match(source,/value=\{form\.produkt\}[^>]*onChange=\{change\('produkt'\)\}/);
 const fields=fs.readFileSync(new URL('../src/components/forms/ProjectSpaceFields.jsx',import.meta.url),'utf8');
 assert.match(source,/<ProjectSpaceFields value=\{space\} onChange=\{setSpace\} attachments=\{attachments\} disabled=\{sending\}\/>/);
 assert.match(fields,/id="prilohy"[\s\S]*?<InquiryAttachments attachments=\{attachments\} disabled=\{disabled\}/);
 assert.match(source,/window\.location\.hash === '#prilohy'/);
 assert.match(source,/document\.getElementById\('prilohy'\)\?\.scrollIntoView/);
 assert.match(source,/const searchParams = embedded \|\| story \? new URLSearchParams\(\) : routeSearchParams/);
 assert.match(source,/service_type: form\.produkt/);
});
import {resolveInquiryIntent} from '../src/lib/inquiryIntent.js';
test('Legacy campaign aliases are visible and described; explicit product wins',()=>{
 for(const [alias,product] of [['teepee','teepee'],['gate','mlzna-brana-gate'],['linea','linea-mlzitko']]){
 const result=resolveInquiryIntent(new URLSearchParams('reseni='+alias+'&utm_source=newsletter'));
 assert.equal(result.product,product);assert.ok(result.message.startsWith('Mám zájem'));
 }
 assert.deepEqual(resolveInquiryIntent(new URLSearchParams('produkt=SUPLA+START&reseni=teepee&zprava=Test')), {product:'SUPLA START',message:'Test'});
 assert.deepEqual(resolveInquiryIntent(new URLSearchParams('reseni=__proto__')),{product:'',message:''});
 assert.deepEqual(resolveInquiryIntent(new URLSearchParams()),{product:'',message:''});
});
