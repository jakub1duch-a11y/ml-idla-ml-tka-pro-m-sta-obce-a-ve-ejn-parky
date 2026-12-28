// MLŽIDLA.cz • Data shared by the homepage and the HTML pre-renderer.
// Published reference media (r02) and the seven verified product records.
export const models = [
  ['BENDY','mlzitko-bendy','/media/studio/bendy-studio.webp','Zakřivené mlžítko BENDY s mlhou pod horním obloukem','Krátký oblouk přivádí mlhu ze strany nad okraj pěšiny. Hodí se i tam, kde potřebujete ponechat střed cesty volný.',[['BENDY RADIUS 60',3],['BENDY RADIUS 76',5]]],
  ['STÉBLO','mlzitko-steblo','/media/optimized/486dbd1bb_mlzitko-steblo-katalog2.webp','Nerezové mlžítko STÉBLO s dlouhým obloukem','U lavičky může stát jedno stéblo. Podél delší promenády lze stejný tvar opakovat a vytvořit mlžnou alej.',[['STÉBLO 42',5],['STÉBLO 50',5]]],
  ['AURA GARDEN','aura-mlzitko','/media/optimized/3bd7f70e9_MlitkoAURA-zahradnimlzidlo.webp','Mlžítko AURA GARDEN s kruhovou hlavicí na sloupku','Vodorovný prstenec vymezuje místo pro osvěžení na terase nebo v zahradě. Při výběru zohledněte šířku volné plochy.',[['AURA 700',5],['AURA 900',6]]],
  ['LINEA','linea-mlzitko','/media/optimized/6af16b6a9_linea-rezidencni-mlzeni.webp','Přímé nerezové sloupky LINEA u terasy','Rovný sloupek se vejde do úzkého pásu mezi záhonem a chodníkem. Trysky směřují do prostoru vedle něj.',[['LINEA TR 50',4],['LINEA TR 60',4],['LINEA TR 76',3],['LINEA JA 70',3]]],
  ['Y-ARMIST','y-armist-tr60','/media/optimized/3063e3653_MlzitkoY-ARMISTTR60_3.webp','Mlžítko Y-ARMIST se dvěma šikmými rameny','Dvě ramena míří na opačné strany. Jedním sloupkem tak můžete rozdělit mlhu do dvou směrů.',[['Y-ARMIST TR60',4]]],
  ['TEEPEE','teepee','/media/optimized/ebbd577b1_07_teepee_brno_portrait.webp','Trojnožka TEEPEE na náměstí v Brně','Volně stojící trojnožka nabízí místo k osvěžení na náměstí nebo při letní akci. Umístění zvolíme podle pohybu návštěvníků.',[['TEEPEE 50',6],['TEEPEE 60',10]]],
  ['GATE','mlzna-brana-gate','/media/optimized/7687747c7_MlznabranaGATE70V.webp','Průchozí nerezová mlžná brána GATE','Brána vede mlhu shora přes cestu. Pro návrh potřebujeme znát volnou šířku průchodu a polohu přívodu vody.',[['GATE 60 2115',4],['GATE 60 2130',7],['GATE 76 2130',6]]]
];
export const clips = [
  ['nemojov-slunce','BENDY v Nemojově','Oblouk nerezového mlžítka BENDY rozprašuje vodu nad trávníkem v soukromé zahradě.','/reference/bendy-nemojov'],
  ['nemojov-vecer','Večerní mlžení v Nemojově','V protisvětle je vidět, jak se mlha rozptyluje mezi keři.','/reference/bendy-nemojov'],
  ['jicin-namesti','BENDY v Jičíně','Mlžítko na Valdštejnově náměstí v historickém centru Jičína.','/reference/bendy-jicinske-namesti'],
  ['zoo-mlha','Mlžné sochy v Zoo Praha','Detail jemné vodní mlhy mezi stromy v pražské zoologické zahradě.','/blog/zoo-praha-mlzitka-sest-nerezovych-soch']
].map(([key,title,description,href])=>({title,description,href,poster:'/media/reference-stills/r02/'+key+'.webp',src:'/media/reference-videos/r02/'+key+'.mp4'}));
export const headline='Mlžítka, mlžné brány a mlžné sochy';
export const intro='V Trutnově navrhujeme a vyrábíme nerezová mlžítka pro města, školy i zahrady. Vyberte si podle toho, kde se lidé zastavují a kudy procházejí.';
export const guide=[
 ['Mlžítko k lavičce nebo na terasu','Na okraji chodníku stačí jeden sloupek. Před výběrem si všimněte, odkud obvykle fouká, aby mlha mířila do volného prostoru a nesmáčela sezení.','/zahradni-mlzitka','Mlžítka do zahrady'],
 ['Mlžné brány a mlžiště','U vstupu na koupaliště mohou lidé projít mlžnou bránou. Na širším náměstí lze rozmístit několik prvků a vytvořit mlžiště, kterým se dá projít i které lze obejít.','/mlzne-brany','Prohlédnout mlžné brány'],
 ['Mlžné sochy na míru','Tvar může vycházet z příběhu místa. V Polné má mlžící prvek podobu mrkve. Do pražské zoo jsme vyrobili šest nerezových soch.','/zakazkova-mlzitka','Návrh mlžné sochy']
];
const origin='https://mlzidla.cz';
export const homeMeta={
 title:headline+' pro města i zahrady',
 description:'Česká nerezová mlžítka a mlžné prvky od HolmTec. Porovnejte modely, spotřebu vody a videa z realizací. Navrhneme mlžnou bránu nebo sochu pro váš prostor.',
 canonicalPath:'/',image:clips[0].poster,robots:'index, follow, max-image-preview:large, max-video-preview:-1',
 keywords:'mlžítka, mlžítko, mlžné prvky, mlžné sochy, mlžné brány, mlžiště, mlhoviště, mlžící prvek, MLŽIDLA.cz',
 jsonLd:{'@context':'https://schema.org','@graph':[
 {'@type':'WebPage','@id':origin+'/#uvod',url:origin+'/',name:headline,inLanguage:'cs-CZ',description:intro,primaryImageOfPage:{'@type':'ImageObject',contentUrl:origin+clips[0].poster,caption:clips[0].description}},
 {'@type':'ItemList',name:'Vybraná mlžítka a mlžné brány',itemListElement:models.map(([name,slug,image],i)=>({'@type':'ListItem',position:i+1,item:{'@type':'WebPage',name,url:origin+'/produkt/'+slug,image:origin+image}}))}
 ]}
};
