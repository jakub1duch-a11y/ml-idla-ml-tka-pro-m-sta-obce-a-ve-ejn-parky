import test from 'node:test';
import assert from 'node:assert/strict';
import {buildCustomerReceipt,RECEIPT_BRAND} from '../base44/shared/customerReceipt.mjs';

const fixture={entity:'Poptavka',id:'abcdef123456',to:'demo@example.invalid',fields:{product:'AURA 700',quantity:2,water:'ready_at_location',surface:'paving',visualization:true,attachmentCount:2}};
test('branded multipart receipt for persisted structured values',()=>{
  const r=buildCustomerReceipt(fixture);
  for(const v of ['AURA 700','2 ks','Připraven na místě','Dlažba','Požadována','obvykle se Vám ozveme do 24 hodin'.replace(/^o/,'O'),'IČO 27486893','DIČ CZ27486893','vložka 21897','https://mlzidla.cz/gdpr'])assert.ok(r.text.includes(v),v);
  assert.ok(r.html.includes(RECEIPT_BRAND.logo));
  assert.ok(r.html.includes('Potvrzení přijetí není cenovou nabídkou ani objednávkou'));
  assert.ok(!r.html.includes('/admin')&&!r.html.includes('docs.google.com'));
  assert.equal((r.text.match(/Dobrý den,/g)||[]).length,1);
  assert.match(r.raw,/^[A-Za-z0-9_-]+$/);
  const mime=Buffer.from(r.raw,'base64url').toString('utf8');
  assert.match(mime,/To: demo@example\.invalid\r\n/);
  assert.match(mime,/Message-ID: <web-receipt-Poptavka-abcdef123456@mlzidla\.cz>/);
  assert.match(mime,/multipart\/alternative/);
  assert.equal(r.messageId,buildCustomerReceipt(fixture).messageId);
  assert.equal(r.raw,buildCustomerReceipt(fixture).raw);
});
test('unverified address never receives free-form message, names or links',()=>{
  const r=buildCustomerReceipt({...fixture,fields:{product:'https://evil.invalid',verifiedSummary:'VERY PRIVATE',zprava:'OTHER SECRET',email:'someone@example.invalid',installation:'constructor',surface:'<img onerror=alert(1)>',attachmentCount:9}});
  for(const v of ['VERY PRIVATE','OTHER SECRET','someone@example.invalid','evil.invalid','onerror','constructor'])assert.ok(!r.html.includes(v)&&!r.text.includes(v),v);
  assert.match(r.text,/Vaše zadání bylo přijato/);
});
test('verified optional summary is rendered as escaped text, never raw markup',()=>{
 const r=buildCustomerReceipt({...fixture,verifiedRecipient:true,fields:{verifiedSummary:'<script>alert(1)</script>\r\nBcc: other@example.invalid'}});
 assert.ok(r.html.includes('&lt;script&gt;'));
 assert.ok(!r.html.includes('<script>'));
 const mime=Buffer.from(r.raw,'base64url').toString('utf8');
 assert.ok(!mime.includes('\r\nBcc:'));
});
test('invalid headers, ids, or recipients fail closed',()=>{
 for(const patch of [{to:'a@b.cz\r\nBcc: x@y.cz'},{to:'a@b.cz,c@d.cz'},{to:'a@b.cz '},{id:'a\r\nCc:'},{entity:'Unknown'},{id:'__--'}])assert.throws(()=>buildCustomerReceipt({...fixture,...patch}));
});
test('generic contact receipt only uses allowlisted lookup labels',()=>{
 const r=buildCustomerReceipt({entity:'ContactInquiry',id:'contactABC',to:'demo@example.invalid',fields:{service:'rental',scope:'event',quantity:NaN,visualization:'true',verifiedSummary:'PRIVATE'}});
 assert.ok(r.text.includes('Pronájem')&&r.text.includes('Akce'));
 assert.ok(!r.text.includes('PRIVATE')&&!r.text.includes('Počet kusů')&&!r.text.includes('Vizualizace'));
 assert.notEqual(r.messageId,buildCustomerReceipt({...fixture,id:'contactABC'}).messageId);
});
