export const MULTI_UNIT_POLICY = 'Při poptávce více kusů můžeme připravit individuální, cenově výhodnější řešení.';
export const PRICE_POLICY = MULTI_UNIT_POLICY + ' Konkrétní cenu potvrdíme až na základě nezávazné poptávky z webového formuláře.';
export function priceQuestion(text) {
  return /(?:^|[^\p{L}])(?:cena|ceny|ceně|cenu|cenou|ceník|cenov\p{L}*|slev\p{L}*|rozpoč\p{L}*|cost|price|discount)(?:$|[^\p{L}])|kolik\s+(?:stojí|kč|eur|zaplat)|[€$]|Kč/iu.test(String(text || ''));
}
export function safeAdvisorReply(text) {
  const value = String(text || '');
  const currency = /(?:\d[\d\s.,]*\s*(?:Kč|CZK|EUR|USD|€|\$)|(?:Kč|CZK|EUR|USD|€|\$)\s*\d)/iu;
  const discount = /\d+(?:[.,]\d+)?\s*%[^.\n]{0,35}(?:slev|cen|zvýhodn)|(?:slev|zvýhodn)[^.\n]{0,35}\d+(?:[.,]\d+)?\s*%|(?:garantuj|zaruč|dostanete|poskytneme)[^.\n]{0,50}(?:slev|nižší cenu)/iu;
  return currency.test(value) || discount.test(value) ? PRICE_POLICY : value;
}
