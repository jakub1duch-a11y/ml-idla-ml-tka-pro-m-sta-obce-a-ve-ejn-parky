// Public editorial navigation. No prices, live control or customer records.
export const JOURNEY_SEO = {
  projectPlanning: {title:'Plánování projektu mlžítek | MLŽIDLA.cz',description:'Připravte podklady pro návrh mlžítek: typ prostoru, požadované využití, vodu, řízení a další kroky projektu.',keywords:'návrh mlžítek, plánování mlhoviště, projekt mlžení',canonicalPath:'/planovani-projektu',robots:'index, follow'},
  mistLab: {title:'Mlha ve větru – interaktivní model | MLŽIDLA.cz',description:'Názorný model vlivu větru, teploty a vlhkosti na vodní mlhu. Vzdělávací simulace, nikoli výpočet skutečného dosahu.',keywords:'vodní mlha, vítr, odpařování, simulace mlhy',canonicalPath:'/mlha-ve-vetru',robots:'index, follow'},
  visualGuides: {title:'Obrazové průvodce mlžením | MLŽIDLA.cz',description:'Přehled obrazových průvodců k výběru mlžítka, technologii, řízení, přípravě projektu, péči a odborným návodům.',keywords:'mlžítka návody, obrazový průvodce, údržba mlžítek',canonicalPath:'/obrazove-navody',robots:'index, follow'},
};
export const JOURNEY_LINKS = {
  plan:{path:'/planovani-projektu',kicker:'01 / Návrh',title:'Připravte svůj projekt',text:'Ujasněte si prostor, využití a požadavky na provoz.',cta:'Začít plánovat'},
  mist:{path:'/mlha-ve-vetru',kicker:'02 / Poznání',title:'Jak se pohybuje mlha',text:'Vyzkoušejte názorný model počasí a proudění.',cta:'Otevřít simulaci'},
  guides:{path:'/obrazove-navody',kicker:'03 / Podpora',title:'Obrazové průvodce',text:'Princip technologie, řízení a podklady pro odbornou montáž.',cta:'Prohlédnout průvodce'},
  catalog:{path:'/katalog-mlzitek',kicker:'Produkty',title:'Kolekce mlžítek',text:'Vyberte model a prohlédněte jeho provedení.',cta:'Otevřít katalog'},
  controls:{path:'/smart-ovladani',kicker:'Technologie',title:'Řízení HolmTec',text:'Jednoduché intervaly a volitelné chytré ovládání.',cta:'Porovnat možnosti'},
  references:{path:'/reference',kicker:'Praxe',title:'Skutečné realizace',text:'Inspirace z instalovaných projektů.',cta:'Prohlédnout realizace'},
  downloads:{path:'/ke-stazeni',kicker:'Projektanti',title:'Technické podklady',text:'Dostupné dokumenty podle konkrétního modelu.',cta:'Otevřít podklady'},
};
export function journeyFor(path){
  if(path==='/') return []; // The active homepage has its own prominent entry section.
  if(/^\/(produkt|produkt2)\//.test(path)) return ['plan','controls','guides'];
  if(/^\/(reference|blog)(\/|$)/.test(path)) return ['catalog','plan','mist'];
  if(/^\/(kategorie\/|mlzitka-pro-mesta-obce|mestske-mlzitka|zahradni-mlzitka|zakazkova-mlzitka|rezidencni-mlzeni|katalog-mlzitek|kolekce\/|mlzne-brany|mlhoviste)/.test(path)) return ['plan','references','controls'];
  if(['/jak-to-funguje','/vodni-mlha','/smart-ovladani','/kalkulacka'].includes(path)) return ['mist','guides','plan'];
  if(['/podpora','/o-nas','/servis-udrzba','/uprava-vody','/ke-stazeni'].includes(path)) return ['guides','downloads','plan'].filter(k=>JOURNEY_LINKS[k].path!==path);
  return [];
}
