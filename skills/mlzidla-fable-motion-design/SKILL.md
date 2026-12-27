---
name: mlzidla-fable-motion-design
description: Pravidla pro přístupné a přesné scroll animace, hero sekce, interaktivní galerie a produktový motion design na MLŽIDLA.cz v Base44/React. Používat také při práci s návrhy modelu Fable 5.2 nebo agenty Base44.
version: 1.0
---

# MLŽIDLA · Motion design, vizuální rytmus a Fable

## Úloha modelu / agenta
- Fable 5.2 nebo jiný generativní agent slouží k návrhu storyboardu, CSS/React prototypu, kreativní animace a variant rozhraní. Konkrétní dostupnost modelu ověř v používaném nástroji; nepřisuzuj mu autorství bez doloženého běhu.
- Agent Base44 pro obchodní nabídky není automaticky agentem pro úpravu veřejného webu. Jeho výstup podléhá stejné kontrole jako jakákoli kreativní reference.
- Každá implementace musí mít oddělenou pracovní větev, build, preview a schválení před merge / publikací.

## Důkaz před efektem
1. Vezmi produkt, slug a jeho schválený obraz z Base44 Admin / MLŽNÉHO DISKU.
2. Zachovej geometrii výrobku, počet trysek, patku, povrch a proporce beze změny. AI nesmí domalovat jinou konstrukci.
3. Rozlišuj původ médií interně; na webu používej pravdivý kontext sekce bez opakovaných štítků, v nabídkách návrh výslovně označ.
4. Nepublikuj nabídky, ceny ani interní výrobní data do veřejného webu.

## Vzorové motion bloky
- **Hero arrive**: jeden nenápadný úvodní pohyb fotografie (scale 1.045 → 1, opacity 0.82 → 1, max. 1.2 s); text a CTA musejí být čitelné ihned. Hero obrázek je LCP, nedávej mu lazy-loading.
- **Product story**: při prvním scrollu jemný nástup sekce (translateY 16–20 px, opacity minimálně 0.9 → 1, 0.45–0.7 s). Žádný text nesmí zůstat skrytý při vypnutém JavaScriptu.
- **Carousel discoverability**: po prvním dosažení slideru jednou jemně posuň vpřed a zpět; okamžitě přeruš při dotyku, drag, kliknutí na navigaci nebo klávesové akci. Trvalá šipka, indikátor počtu a text „Posuňte galerii do stran“.
- **Ambient mist**: mlha jen v dekorativní vrstvě za skutečnou fotografií, nikdy nesimulovat trysky na nesprávném místě ani nepřekrývat CTA.
- **Video**: statický poster před spuštěním; jen u videa skutečně ovládaného návštěvníkem ponech přístupné ovládání mimo prezentační obraz; přehrávání pozastavit mimo viewport. Žádný autoplay se zvukem.

## Přístupnost a výkon
- Vše respektuje prefers-reduced-motion; bez pohybu zůstává stejný obsah a ovládání.
- Navigace šipkami, swipe, klávesnicí a indikace pozice. Fokus má viditelný outline, dotykové cíle aspoň 44×44 px.
- Zásadní údaje (H1, popis, CTA, parametry) musí existovat v čitelném HTML.
- Zachovej kontrast na fotografii, breakpointy, image aspect-ratio a prostor pro captions.
- Vyhnout se scroll hijackingu, nekonečným autorotacím a animacím mnoha velkých obrázků současně.
- Optimalizuj LCP/CLS/INP, reálně testuj mobil i desktop.

## Workflow Base44
1. Zkontroluj existující komponenty Home2026, ProductPhotoGallery, MistSceneSelector, PdVisualGalleryCompact a PdDescription, neopakuj jejich funkce.
2. Navrhni pouze zlepšení s jasným účelem: orientace, porozumění produktu, důvěra, poptávka.
3. Implementuj v pracovní větvi; spustit npm run build.
4. Zkontroluj desktop / mobil, porovnej geometrii každého výrobku s MASTER referencí.
5. Vytvoř checkpoint. Merge a publikace až po kontrole a výslovném schválení.

## Schválené hodnoty
- Intro 700–1200 ms, reveal 420–700 ms, karta hover 180–300 ms.
- Transform a opacity před nákladným filter blur; pohyby do 20–48 px, scale max cca 1.05.
- Brand používá navy, cyan, mist, white, skutečné logo MLŽIDLA a fotografický přístup.


## R03 – poslední schválený provozní směr
Před prací načti skills/mlzidla-merlin-fable-workflow/SKILL.md; R03 je novější než historické ukázky. Nepoužívej nepotvrzené produktové renderování ani hromadné změny; Fable 5.2 ověř v pickeru a pracuj po jedné dávce.

## R37.6 — přirozený obraz a filmové řemeslo (27.12.2026)
- MLŽIDLA je výrobková značka, HolmTec s.r.o. její výrobce. Na webu přirozeně míchej ověřené fotografie, filmy a fotorealistické návrhy přesně podle produktového MASTERu; žádné automatické štítky, popisné texty, počítadla či play/pause přes prezentační scénu. Skutečnou realizaci lze vyzdvihnout, návrh nevydávej za existující instalaci. Označení návrhu je povinné v nabídkách, interní evidenci a při nejasném kontextu.
- Film: nejprve ověřený model a zdroje, pak scéna a měřítko, dráha kamery (slider, dolly, jeřáb, detail), světlo a jemné odrazy. Blender previz, skutečný render / kompozice, web a social export; z jedné fotky jen 2,5D nebo domodelovaný návrh, skutečný sken vyžaduje více pohledů. Prototyp AR není výrobní MASTER. Původní média nikdy nepřepisuj. Chladivý přechod krátký a subtilní, bez stroboskopu, ne termografické měření; čísla jen z doložených měření.
- Dvě verze: čistý film pro web bez rušivých overlayů, samostatný social film s vlastní českou typografií, motion trackingem a maskováním textu pohybující se postavou/produktem (plné a obrysové písmo), nikoli kopie cizí předlohy. Zachovej produkt, návaznost, kvalitu a omezený pohyb. Funkční simulátor, galerie a konverzní CTA mimo scénu ponech použitelné.
- Vyprávění AI: pomoc s pochopením zadání, variantami, vizualizací, komunikací a přípravou výrobních podkladů; materiál, konstrukce a kvalita pod odbornou kontrolou lidí. Netvrď neověřenou automatizaci strojů. Výrobní fotografie citlivě čistit, výrobek a skutečnou událost neměnit.
- Výstupy ukládej do existující ověřené produktové složky se zdrojovým odkazem, revizí, MASTER stavem, posterem, web/social soubory a editovatelným zdrojem. Žádné hromadné generování, merge ani publikace bez samostatného schválení.

## R37.7 — BENDY a kamera prostoru (27.12.2026)
- Radek vybral pouze dvě hlavní zákaznické možnosti BENDY: zahradní (Nemojov), městská (Jičín). Delší horní rameno je individuální úprava městské varianty pouze po posouzení konstrukce, kotvení a bezpečnosti. Starší SINGLE/RADIUS S,M,L/FIELD záznamy neměň ani nepřiřazuj odhadem. Interní podklady R300 a R213 nejsou schválené výrobní CAD; rozpory průměr/tloušťka/počet trysek ověřit.
- Schválený estetický etalon mlhy: 6s parkový film BENDY + TEEPEE, dvě sedící osoby vzadu, https://drive.google.com/file/d/1jJ_XbxUZCQaN_vxqvJzTQEJjstRXIrxD/view. Jemný, rozptýlený průsvitný vodní aerosol, slunce a realistické stíny; ne těžké oblaky, proudy, termografie nebo garance sucha. Předlohou estetiky, nikoli měřením či důkazem skutečné instalace.
- Kamera: široký dronový celek → sestup a slider/dolly → blízký detail lidí a produktu, přirozený rack focus a decentní rozostření vzdáleného pozadí. Při scrollu fokus přesně na sdělovanou vlastnost. Lidé musí mít skutečný přirozený pohyb: ruce, hlava, pohledy, reakce, úsměv. Zkouška s pouze pohybem kamery nad fotkou není finální film. Prostorový Blender previz je technická orientační kostra, ne hotová vizualizace skenu.
- Zdrojové balíčky a výstupy: https://drive.google.com/drive/folders/1btLRHHoOGFWYz99RVKg0xqMgO1-aWWiA ; R03 rozdělení MUSE: Jakub fotorealistický prostor a přirozený pohyb lidí, Spike postprodukce a typografická social varianta. Výsledky vracejí Merlinovi. Bez Fable kreditů a bez publikace bez schválení.

## R37.8 — společná webová filmová produkce
Načti `skills/cinematic-web-production/SKILL.md` před dalším návrhem nebo implementací motion. Schválený vlastní postup vychází z GSAP/Animaxxing/Three.js a z veřejně doložených příkladů Uberdesigner, nezávisle na cizí identitě; podrobný průzkum a zadání Fable: https://docs.google.com/document/d/12jRCRvpAmc8xXNpoCnM9zTaOLh4hO7qtlGuudsR73TE/edit. Důsledně odděluj hotové komponenty od návrhů. V této větvi je první ScrollFilmStage: reálné klipy BENDY (Jičín a Nemojov) skutečně řízené časem videa dle scrollu přes GSAP ScrollTrigger, statický mobilní a reduced-motion fallback. Živý 3D park a animace osob dosud nejsou finální; nevydávat za hotové. Nepoužívej neověřenou 3D geometrii a bez schválení nepublikuj.
