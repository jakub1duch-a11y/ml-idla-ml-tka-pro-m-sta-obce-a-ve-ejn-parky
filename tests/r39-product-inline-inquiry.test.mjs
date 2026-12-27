import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(p, 'utf8');
test('all standard product pages offer the shared inline quantity and controls before the advanced configurator',()=>{
 const page=read('src/components/produkt/simple/ProductPage.jsx');
 assert.match(page, /<KruhConfigurator\s+product=\{product\}[\s\S]*?quantity=\{quantity\}[\s\S]*?onQuantity=\{setQuantity\}[\s\S]*?control=\{control\}[\s\S]*?onControl=\{setControl\}[\s\S]*?onInquiry=\{openInquiry\}/);
 assert.ok(page.indexOf('<KruhConfigurator') < page.indexOf('<AvenueConfigurator'));
 assert.match(page, /<KruhInquiryDialog[\s\S]*?quantity=\{quantity\} control=\{control\}/);
});
test('customer labels clarify self-managed control and automatic SMART operation while keeping stable values',()=>{
 const cfg=read('src/components/produkt/kruh/KruhConfigurator.jsx');
 assert.match(cfg, /label: 'Ruční', displayLabel: 'Pouze mlžítko \(řízení si zajistíme sami\)'/);
 assert.match(cfg, /label: 'SMART SUPLA', displayLabel: 'SMART SUPLA – automatické řízení'/);
 assert.match(cfg, /Doporučeno pro města/);
 assert.match(cfg, /\{displayLabel \|\| label\}/);
 const dlg=read('src/components/produkt/kruh/KruhInquiryDialog.jsx');
 assert.match(dlg, /\{displayLabel \|\| label\}/);
 assert.match(dlg, /Ovládání – \{controlDisplay\}/);
});

test('every product FAQ presents optional sunlight sensing without guaranteeing a dry surface', async()=>{
 const {getPublicProductFaq}=await import('../src/lib/publicProductFaq.js');
 const items=getPublicProductFaq({slug:'mlzitko-steblo',faq_items:[{question:'První?',answer:'Ano.'},{question:'Druhá?',answer:'Ano.'},{question:'Třetí?',answer:'Ano.'}]});
 const f=items.find(i=>/slunečního svitu/.test(i.question));
 assert.ok(f,'sunlight FAQ missing');
 assert.match(f.answer,/přerušit/); assert.match(f.answer,/nelze zaručit/);
 assert.match(read('src/pages/Podpora.jsx'),/SUNLIGHT_MIST_FAQ/);
 assert.match(read('src/components/smart-ovladani/SmartSensorsSection.jsx'),/slunečního svitu/);
});

test('scroll film resynchronizes the reused decoded video after active chapter changes',()=>{
 const s=read('src/components/motion/useScrollFilm.js');
 assert.match(s,/useEffect\(\(\) => \{\s*if \(enabled\) update\(\);\s*\}, \[enabled, index, update\]\)/);
});
