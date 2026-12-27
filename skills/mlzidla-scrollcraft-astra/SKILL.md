---
name: mlzidla-scrollcraft-astra
description: Navrhovat a upravovat web MLŽIDLA.cz podle principů Astra/Scrollcraft: vrstvená prostorová kompozice, scroll-depth, řízená typografie, motion graphics, reference-first design, vysoká čitelnost, přehledná navigace a obchodní filtr Pain–Person–Promise. Použít při redesignu homepage, hero sekcí, produktových landing pages, smart řízení, realizací, footeru, mobilní navigace a kampaní.
version: 1.1
---

# MLŽIDLA Scrollcraft / Astra

Cíl: vytvořit moderní prémiový web, který nepůsobí jako generická AI šablona. Každá stránka musí být vizuálně specifická pro MLŽIDLA®, zachovat technickou pravdivost produktu a zároveň vést uživatele ke konkrétnímu obchodnímu kroku.

## 1. Nejdřív Pain – Person – Promise

Před návrhem každé sekce pojmenuj:
- Pain: problém návštěvníka, například přehřáté náměstí, nekomfortní terasa, složité řízení nebo nejistota při výběru.
- Person: konkrétní publikum, například město/obec, architekt, správce areálu, gastro nebo rezidenční zákazník.
- Promise: jediný hlavní výsledek, který MLŽIDLA slibují, například chytré ochlazení prostoru bez čerpadla nebo rychlý návrh řešení pro konkrétní místo.

Pokud sekce neumí podpořit alespoň jednu z těchto tří částí, zjednoduš ji nebo odstraň.

## 2. Reference-first design

- Nezačínej generickou představou „moderního webu“. Nejprve použij reálné fotografie, videa, produktové reference, realizace a existující brand MLŽIDLA.
- Každou inspiraci převeď do vlastního systému značky; nekopíruj cizí identitu.
- Pro produktové vizuály platí absolutní ochrana geometrie: neměnit proporce, počet ramen/trubek, trysky, patku, ukotvení ani materiál.

## 3. Vrstvy místo plochého layoutu

Každý klíčový hero nebo prezentační blok skládej minimálně ze tří vizuálních rovin:
1. ambient/background: foto, video, světlo, mlha, textura;
2. subject/product: produkt nebo dominantní objekt;
3. information/UI: typografie, CTA, data, štítky, progress.

Vrstvy se při scrollu nebo pointer interakci pohybují rozdílnou rychlostí. Rozdíly mají být jemné; cílem je prostorovost, ne efekt pro efekt.

## 4. Scrollcraft pravidla

- Desktop hero může mít delší řízený scroll; mobilní hero drž typicky kolem 180–220vh.
- Sticky scéna má vyprávět 3–4 jasné kroky. Jeden krok = jedna myšlenka.
- Text, vizuál a CTA se nesmí překrývat tak, aby byla zhoršená čitelnost.
- Animuj opacity, translate, scale, clip/mask a parallax před složitými 3D efekty.
- Respektuj prefers-reduced-motion a pomalé připojení.
- Video používej progresivně: poster první, video až následně. Nezhoršuj LCP kvůli dekoraci.

## 5. Typografie a spacing

- Jedna dominantní věta na viewport.
- Nadpisy mají mít silnou hierarchii a dostatek negativního prostoru.
- Nepoužívej současně mnoho font sizes a dekorativních stylů.
- Microcopy musí být zákaznická; interní výrazy jako „hero animace“, „component“, „section“ se na veřejném webu nezobrazují.
- CTA má vždy pojmenovat užitek nebo další krok: „Navrhnout řešení“, „Vizualizovat v prostoru“, „Získat cenu“, „Prohlédnout realizace“.

## 6. Motion graphics pro MLŽIDLA

Motion má vysvětlovat skutečný systém:
- přívod vody → filtr → chytrý ventil → průtok/senzor → mlžítko → jemná mlha;
- teplota/čas/senzor → SUPLA/TUYA → spuštění zóny;
- městský prostor před/po ochlazení;
- montáž: skrytá patka a přívod vody pod povrchem.

Preferuj krátké editovatelné sekvence a webové animace. Pro komplexní 3D nebo filmové scény použij externí video/3D nástroj, ale výsledek musí zůstat v souladu s reálným produktem.

## 7. Struktura homepage

Doporučený tok:
1. Hero: hlavní promise + produkt v reálném prostoru + hlavní CTA.
2. Důkaz: realizace, města, reference.
3. Segmentace publika: města/architekti/komerční/rezidence.
4. Princip fungování: jasná vizuální demonstrace mlhy a systému.
5. Smart řízení: SUPLA/TUYA, scénáře, spotřeba/průtok.
6. Produkty: reálné produktové karty bez vymyšlených variant.
7. Realizace a důvěryhodnost.
8. Proces spolupráce a jednoduchá poptávka.

## 8. Kontrola kvality před dokončením

Zkontroluj:
- Je během prvních 5 sekund jasné, co MLŽIDLA nabízí a komu?
- Je produkt skutečný a geometricky věrný?
- Jsou vrstvy vizuálně odlišné, ale ne rušivé?
- Je mobilní scroll kratší než desktop a bez zbytečných překryvů?
- Má každý blok jednu hlavní myšlenku?
- Je CTA viditelné bez dlouhého hledání?
- Funguje reduced-motion fallback?
- Nedochází k regresi Core Web Vitals?
- Nepůsobí sekce jako generická AI šablona?

Pokud některý bod neprojde, návrh není hotový.

## 9. Čitelnost, kontrast a hierarchie textu

- Na tmavých plochách nepoužívej důležité texty s příliš nízkou opacity. Primární obsah drž přibližně na white/80–100, sekundární text typicky alespoň white/65–75; dekorativní metadata mohou být slabší.
- Na světlém pozadí preferuj slate-950/slate-900 pro nadpisy a slate-600 až slate-700 pro běžný text. Vyhýbej se slate-400 u delších odstavců.
- Delší odstavce drž přibližně do 60–68 znaků na řádek, na mobilu zhruba 34–42 znaků.
- CTA, důležité hodnoty a stavové informace nesmí spoléhat jen na barvu; podpor je ikonou, štítkem nebo textem.
- Při překryvu textu přes foto nebo video vždy používej lokální gradient/backdrop vrstvu; nespoléhej na konkrétní jas jediné fotografie.

## 10. Navigace, mobil a footer

- Desktop navigaci drž na 5–7 hlavních položkách. Sekundární obsah seskup do logických menu místo řady samostatných položek.
- Mobilní navigace musí mít jasné skupiny: Produkty, Použití, Technologie / Smart, Inspirace / Reference, Podpora / Kontakt.
- Dotykové cíle minimálně 44 × 44 px a dostatečné mezery mezi akcemi.
- Footer má fungovat jako orientační mapa webu: produkty, řešení, inspirace, podpora, kontakt a důvěryhodnost.
- Bezpečnostní značení udržuj malé a věcné. Používej kompaktní ShieldCheck ikonu a text typu „Zabezpečené připojení / Kontrola odkazu“ bez dojmu neexistující certifikace nebo partnerství.
- Ve footeru nepoužívej klíčové kontaktní a právní údaje s kontrastem, který je na mobilu obtížně čitelný.

## 11. Animace funkce mlžítka a PEVEKO / SUPLA

Interaktivní technické animace musí vysvětlovat skutečný tok systému, ne jen dekorovat stránku:

1. vodovodní řád / přívod vody;
2. filtrace;
3. PEVEKO nebo jiný projektově zvolený chytrý ventil;
4. volitelný snímač průtoku / stavové měření;
5. řídicí logika SUPLA / scénář času, teploty nebo senzoru;
6. mlžítko;
7. jemná mlha a ochlazovaná pobytová zóna.

Pro prezentaci ventilu PEVEKO používej jen funkce ověřené pro konkrétní sestavu. Nezobrazuj záložní napájení, senzory, vzdálený dohled nebo automatické havarijní uzavření jako univerzální vlastnost všech variant. Animace má umožnit stav OTEVŘENO / ZAVŘENO, směr průtoku, aktivní zónu a vazbu na příkaz ze smart řízení. U reduced-motion zobraz statické schéma se stejnou informační hodnotou.

## 12. Implementační priorita

Při úpravách MLŽIDLA.cz postupuj v tomto pořadí:
1. čitelnost a kontrast;
2. informační hierarchie a navigace;
3. mobilní ergonomie;
4. produktová pravdivost;
5. interaktivita a motion;
6. dekorativní efekty.

Efekt, který snižuje čitelnost nebo výkon, se nepoužije ani tehdy, když působí vizuálně atraktivně.

## Zdroj metodiky

Principy byly odvozeny z workflow prezentovaného ve videu „GPT-6 Astra Kills AI Website Slop“ / ukázkách Astra webdesignu: reference-first návrh, Scrollcraft, vrstvení, scroll depth, typografie, spacing a filtr Pain–Person–Promise. Pro MLŽIDLA jsou rozšířeny o ochranu produktové věrnosti, výkon, přístupnost, čitelnost, navigační ergonomii, technické animace a obchodní CTA.

## MLŽIDLA · Ověření technických dat před designem a animací

- Pro produktovou animaci, render, vizuál, popisek nebo technické tvrzení používej pouze ověřený konkrétní produkt a revizi ze schváleného technického listu, CAD MASTERu nebo doloženého měření. Zaznamenej zdroj, revizi a jednotku.
- **Use null when unknown; do not infer.** Neodvozuj z fotografie ani ilustrace počet a směr trysek, rozměry, tlak, průtok, dosah mlhy ani míru ochlazení. V interním návrhu označ údaj „k ověření“; v zákaznickém výstupu neuváděj nedoložené hodnoty a nepoužívej neověřenou geometrii jako produktový MASTER.
- Dekorativní přechod nebo abstraktní mlha technické vstupy nepotřebují, pokud nic netvrdí o skutečném produktu. Proudění popisuj pravdivě jako názorný efekt, nikoli měření; nepřidávej štítky do dekorativní animace. Bez doložených trysek neukazuj ilustrační emisi jako skutečný výstup výrobku.
- Hodnoty časování animace jsou designové parametry, ne parametry výrobku. FPS a Core Web Vitals uváděj jako naměřené jen s doloženým testem.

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
