---
name: free-first-lab
description: Vyber a otestuj bezplatné nebo open-source alternativy pro 3D, motion, grafiku, UX, tisk a marketingové workflow před placenou službou.
---
# FREE-FIRST LAB R37 (2026-12-16)

Schválená metodika výběru nástrojů; uvedené kandidáty je nutné individuálně ověřit, nejde o potvrzené funkční integrace.

## Postup
1. Definuj požadovaný výsledek, stávající referenční řešení a měřitelná kritéria kvality.
2. Vyhledej primární dokumentaci a upstream repozitáře. Eviduj autora, aktuální verzi/SHA, licenci softwaru, modelů, fontů i médií, komerční práva, export, podporu, limity, hosting, hardware a údržbu.
3. Neinstaluj neověřený kód, nepovoluj nové scopes, neaktivuj placené funkce. Pracuj izolovaně, bez produkčních dat.
4. Vytvoř nejmenší reprodukovatelný prototyp a porovnej stejný vstup a výstup s dosavadním postupem. Měř vizuální shodu, přístupnost, přesnost, rychlost, velikost souboru, reprodukovatelnost a celkové náklady; čas uváděj pouze měřený.
5. Ulož revizi, zdroj, test, log, náhled, omezení a další krok. Stav návrh / ověřený prototyp / schváleno. Netestované oblasti neprohlašuj za splněné.

## Fronta praktických pilotů
- FREE-01: Blender → GLB → Three.js / React Three Fiber jako alternativa interaktivní 3D prezentace. Ověř originální geometrii, mobilní orbit, reduced motion a export. https://www.blender.org/ https://threejs.org/ https://r3f.docs.pmnd.rs/
- FREE-02: procedurální mlha v Blenderu a webová ilustrace větru. Nejde o kalibrovaný fyzikální model; ověř vizuální shodu, výkon a ovládání.
- FREE-03: Penpot, Inkscape, Krita, Scribus, HTML/SVG šablony. Ověř českou sazbu, původní loga, tiskový export, spadávku dle tiskárny a práva k médiím. https://penpot.app/ https://inkscape.org/ https://krita.org/ https://www.scribus.net/
- FREE-04: GSAP, Motion, Three.js, Storybook a Playwright; využij existující stack, testuj lifecycle, reduced motion, klávesnici, kontrast, 320/390/768/1440 a výkon. https://gsap.com/ https://motion.dev/ https://storybook.js.org/ https://playwright.dev/
- FREE-05: MJML, Lighthouse, SiteOne Crawler, Search Console, Umami/Matomo, Apps Script; ověř náklady hostingu, práva a souhlas, minimalizuj osobní údaje. E-maily pouze koncepty. https://mjml.io/ https://developer.chrome.com/docs/lighthouse/ https://developers.google.com/apps-script

## Akceptace
- Chybí-li licence, schválené assety, technické podklady či oprávnění, zůstaň u označeného návrhu.
- Bez skutečného srovnávacího testu netvrď shodnou kvalitu. Bez ověřeného ceníku netvrď nulové náklady.
- Zachovej schvalování, původní loga a produktovou geometrii. Žádné automatické publikování, odesílání, produkční deploy ani placené akce.
