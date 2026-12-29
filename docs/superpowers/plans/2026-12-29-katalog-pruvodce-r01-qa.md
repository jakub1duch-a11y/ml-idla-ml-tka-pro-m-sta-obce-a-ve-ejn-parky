# QA — HEKR katalogový průvodce R01 — 29.12.2026

- Vite build: PASS, výstup index.html ověřen. Cílený ESLint pro nové/upravené soubory: PASS.
- 3/3 zdrojové testy PASS; aktivní katalog je Kolekce na /katalog-mlzitek.
- Chromium 1440, 390 a 320 px: nový blok viditelný, šest odkazů, proklik city na /pruvodce-vyberem?prostor=city#doporuceni; šířka dokumentu = šířka viewportu.
- Izolovaný browser test se syntetickými produktovými záznamy: všech šest prostředí na desktopu (city/garden/school/sport/gastro/event), city na 390 a 320 px; vždy tři platné karty, CTA nezávazné poptávky viditelné, žádný horizontální přetečení. Produkční API a analytika nebyly při testu kontaktovány; požadavky nahrazeny syntetickou odpovědí. Živý backend a skutečné doporučené produkty tím nejsou ověřeny.
- Video /media/reference-videos/mrak-zahrada-hero.mp4: HTTP 200 video/mp4 1 886 673 B, poster HTTP 200 image/jpeg. Chromium přehrálo 1920×1080, muted=true, currentTime >0.15 s.
- Předchozí izolované spuštění s neobslouženým API vykazovalo 404 a CSP WebAssembly; nejedná se o bezpečnostní audit. CSP nezměněna. Žádné skutečné odeslání poptávky.
- Revize zůstává neveřejná, bez merge/deploy. Finální vizuální a obsahová kontrola skutečného live backendu před případným nasazením.
