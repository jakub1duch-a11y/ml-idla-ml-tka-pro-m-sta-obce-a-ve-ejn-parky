import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(p, 'utf8');
test('product hero and footer open the same KRUH-style quick inquiry with product slug', () => {
 const page=read('src/components/produkt/simple/ProductPage.jsx');
 assert.match(page, /KruhInquiryDialog open=\{inquiryOpen\}/);
 assert.match(page, /ProductSalesHero.*onInquiry=\{openInquiry\}/);
 assert.match(page, /ProductSalesChapters.*onInquiry=\{openInquiry\}/);
 assert.match(page, /ProductNextStep.*onInquiry=\{openInquiry\}/);
 const dlg=read('src/components/produkt/kruh/KruhInquiryDialog.jsx');
 assert.match(dlg, /produkt: product.slug/);
 assert.match(dlg, /quantity,/);
 assert.match(dlg, /privacy_contact_consent: consent/);
 assert.match(dlg, /trackInquirySubmitted\('poptavka', product.slug, created\?\.id/);
});
test('selected GATE variant passed directly; advanced configuration remains available',()=>{
 const gate=read('src/components/produkt/new/GateVariantHero.jsx');
 assert.match(gate, /onInquiry\(current.name\)/);
 const page=read('src/components/produkt/simple/ProductPage.jsx');
 assert.match(page, /onConfigure=\{toConfigurator\}/);
 assert.match(page, /AvenueConfigurator product=\{product\} selectedVariant=\{variant\} onVariantChange=\{setVariant\}/);
});
