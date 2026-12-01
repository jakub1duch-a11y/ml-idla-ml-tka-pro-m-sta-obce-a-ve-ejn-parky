import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeQuantity, getInquiryChannel, inquiryHref, buildInquiryDetails, mergeInquirySummary, priceQuestion, safeAdvisorReply, PRICE_POLICY, MULTI_UNIT_POLICY } from '../src/lib/inquiryAssistant.js';

test('quantity is a positive integer, never guessed', () => {
  for (const value of ['', '0', '-2', '2.5', '2e3', '  ', '10001', null]) assert.equal(normalizeQuantity(value), null);
  assert.equal(normalizeQuantity('3'), 3);
  assert.equal(normalizeQuantity(1), 1);
});
test('only allowlisted navigation source and product path, no private URL data', () => {
  assert.equal(getInquiryChannel('whatsapp'), 'whatsapp_link');
  assert.equal(getInquiryChannel('poradce'), 'advisor_form');
  assert.equal(getInquiryChannel('other'), 'website_form');
  assert.equal(inquiryHref('/produkt/Linea-ce', 'whatsapp'), '/poptavka?zdroj=whatsapp&produkt=Linea-ce');
  assert.equal(inquiryHref('/admin/client', 'poradce'), '/poptavka?zdroj=poradce');
  assert.equal(inquiryHref('/produkt/test?email=secret', 'whatsapp'), '/poptavka?zdroj=whatsapp');
});
test('details distinguish unknown quantity and verified schema options', () => {
  const result = buildInquiryDetails({ quantity:'3', location:' Praha ', space:'park', water:'ready_at_location' });
  assert.match(result.summary, /Počet kusů: 3/);
  assert.match(result.summary, /Praha/);
  assert.deepEqual(result.fields, {quantity:3, installation_location:'Praha', water_connection_state:'ready_at_location'});
  const unknown = buildInquiryDetails({quantity:'',location:'Brno',water:'bogus'});
  assert.match(unknown.summary, /zatím neurčen/);
  assert.deepEqual(unknown.fields,{installation_location:'Brno'});
});
test('applying details twice updates rather than duplicates; preserves hand-edited text', () => {
  assert.equal(mergeInquirySummary('Vlastní text', '', 'Dotaz A'), 'Vlastní text\n\nDotaz A');
  assert.equal(mergeInquirySummary('Vlastní text\n\nDotaz A', 'Dotaz A', 'Dotaz B'), 'Vlastní text\n\nDotaz B');
  assert.equal(mergeInquirySummary('Vlastní text\n\nDotaz A ručně upravený', 'Dotaz A', 'Dotaz B'), 'Vlastní text\n\nDotaz A ručně upravený\n\nDotaz B');
  assert.equal(mergeInquirySummary('Dotaz A', 'Dotaz A', 'Dotaz A'), 'Dotaz A');
});
test('commercial questions use no-quote response, not a price or discount promise', () => {
  for (const query of ['Kolik stojí 3 kusy?', 'Máte slevu?', 'Jaká cena?', 'prosím cenovou nabídku', 'kolik Kč']) assert.equal(priceQuestion(query), true);
  assert.equal(priceQuestion('Jaký máte průtok vody?'),false);
  assert.equal(safeAdvisorReply('Cena je 15 000 Kč.'), PRICE_POLICY);
  assert.equal(safeAdvisorReply('Dostanete 20 % slevu.'),PRICE_POLICY);
  assert.equal(safeAdvisorReply('Výška je 2400 mm.'),'Výška je 2400 mm.');
  assert.match(MULTI_UNIT_POLICY, /můžeme/);
  assert.match(PRICE_POLICY, /nezávazné poptávky/);
});
