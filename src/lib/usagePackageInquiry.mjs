// Use existing inquiry form and its explicit produkt/zprava intent; no extra flow or submission.
export function usagePackageInquiryUrl(set, categoryTitle) {
  const names = set.items.map(item => item.name || item.slug);
  const items = set.items.map(item => `${item.name || item.slug} (${item.slug})`);
  const product = `SET ${set.name} – ${names.join(' + ')}`;
  const message = [`Mám zájem o návrh sestavy „${set.name}“.`, `Typ prostoru: ${categoryTitle}`, `Vybrané typy mlžítek: ${items.join(' + ')}`, 'Prosím o doporučení počtu prvků, rozmístění a cenu podle konkrétního prostoru.'].join('\n');
  return `/poptavka?${new URLSearchParams({ produkt: product, zprava: message })}`;
}
