# MLŽIDLA.cz – HEKR HOME R053 (neveřejný návrh)
Úkol: zkrátit první cestu na produkt, zlepšit kompozici HOME, zachovat ověřené vazby a letní obrazový dojem.
Větev: preview/merlin-home-ostrev-r052 (6b3315a81515be6d24ac8b6e). Výchozí revize 9129bf3db52749442134f9d68b814aa61728f6bc, checkpoint 6b342c203fa1da51827f51b3. Žádné sloučení, nasazení ani schválení nových produktových masterů.

## Příběh a změny
Hero OSTREV R052 → výběr devíti produktových řad + katalog → skutečné realizace → tři kompaktní kategorie míst → technologie → volně posuvná návrhová galerie → letní střih → novinky a poptávka.
Větší nadpis, lokální stín neztmavuje celý produkt; poster first + výslovný přepínač pohybu, mobilní formát. Bez připínání dlouhé svislé cesty, přirozený scroll. Odkazy produktů a poptávky nezměněny. Před/po při 1363 × 936: začátek výběru produktů 1741 → 936 px (-805 px). Katalogový náhled zobrazuje celou siluetu, ne na úkor čitelnosti.

## Manifest obrazů
- Úvod OSTREV: již existující `public/media/home-ostrev-r052/{desktop,mobile}.{mp4,webp}` (návrhová vizualizace, ne potvrzená realizace ani technický master). Ponecháno bez překreslení, poster jako fallback.
- BENDY Jičín: `public/media/reference-stills/r02/jicin-namesti.webp` + odpovídající film `public/media/reference-videos/r02/jicin-namesti.mp4`, skutečný záběr se slunečným náměstím. Vybraný místo makro záběru v domácím katalogu. Záběry Nemojov, MŠ Šiškova a rodinná zahrada z již existujícího R02 zdroje, jejich názvy a routy beze změny.
- TEEPEE: EXISTUJÍCÍ katalogový náhled `b1f25ad63_MlzitkoTeepee-trojnozka-mlzitko.png`, mapovaný ve `src/lib/productPageMedia.js`, zobrazený bez deformace (contain). Není nově schválenou geometrií. Oblačné video/stills z Nového Města na Moravě už nejsou použity na HOME, neupravena skutečná dokumentace ani produktová stránka. Nevyměňujeme počasí v autentickém záběru.
- Ostatní řady a scény míst: zdrojové cesty v `src/components/home/r35/homeFilmData.js`, původní hotové obrazy a odkazy, odlišeny návrhy, katalogové pohledy a realizace. Žádné nové generování.
- VIVA novinka: HOME kompaktní režim použije původní `public/media/editorial/viva-detail-r06.webp` (návrh, neutrální studio) namísto šedivé zahrady, blogový původní obrázek beze změny.
- Vizuály se neposuzují jako uvolnění konstrukce. Dále platí schválené zdroje produktu a label.

## Ověření
Chromium v Base44 sandboxu 320×740, 390×844, 768×1024, 1440×900. Bez vodorovného overflow dokumentu; CTA na mobilu v prvním viewportu; všech 10 odkazů, klávesnicí dva kroky k TEEPEE a návrat ke STÉBLO, TEEPEE 1024×1024 dekódováno a contain, reduced-motion bez úvodního videa. Všechny tři kategorie dekódovány 1920×1080. Soukromý vzdálený náhled v Chrome: skutečná navigace na #h35-produkty, ruční vypínač pohybu odstraní hero video a opětovné povolení obnoví. Nový hero, mobil, produktový výběr a kategorie vizuálně zkontrolovány. Žádný reálný lead ani odeslání.
V lokálním dev serveru jde nadále o existující upozornění CSP/Tailwind, WebAssembly a app-state SDK bez backendového náhledu; nepřipisovat je tomuto HOME diffu. Nejde o fyzický mobil ani formální Core Web Vitals audit. Build volitelné generování GIF přes ffmpeg může běžet jen s dostupnou binárkou.

## Ochrana a další krok
Poptávkové mosty, consent, brand, SEO, funkce, ceny, routy, produktové záznamy, main a ostrý web beze změny. Ke schválení je nutný konkrétní konečný checkpoint a lidský náhled. Případná Blender animace TEEPEE je oddělený pilot; nepřidána do HOME bez prověření modelu a souhlasu s daným renderem.
