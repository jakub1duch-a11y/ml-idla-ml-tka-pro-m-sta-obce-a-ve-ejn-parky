import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
test('Project form binds campaign selection, displays selected product and anchors attachments',()=>{
 const source=fs.readFileSync(new URL('../src/pages/Poptavka.jsx',import.meta.url),'utf8');
 assert.match(source,/resolveInquiryIntent\(searchParams\)/);
 assert.match(source,/value=\{form\.produkt\}[^>]*onChange=\{change\('produkt'\)\}/);
 assert.match(source,/id="prilohy"/);
 assert.match(source,/service_type: form\.produkt/);
});
