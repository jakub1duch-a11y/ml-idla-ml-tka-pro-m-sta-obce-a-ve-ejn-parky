# MLŽIDLA V3 — produktové video / Scrollcraft (návrh pro Work)
Stav: koncept 29.11.2026; NEPUBLIKOVAT. Main bez změn. Navazuje na skills/mlzidla-scrollcraft-astra a skills/mlzidla-figma-motion-design a docs/MLZIDLA_VERIFIED_PRODUCT_BRAND_WORKFLOW.md.

## Storyboard a návrhy textů
| Produkt | Kapitola | Nadpis | Médium |
|---|---|---|---|
| BENDY 60 | 1 | Osvěžení v pohybu | celek v provozu |
| BENDY 60 | 2 | Jemná mlha v zeleni | detail skutečné mlhy |
| BENDY 60 | 3 | Tvar, který patří do prostoru | reálná instalace |
| GATE | 1 | Vstupte do jemné mlhy | skutečná brána |
| GATE | 2 | Osvěžení na cestě | průchod / provoz |
| MRAK | 1 | Oblak pro letní dny | skutečný MRAK |
| MRAK | 2 | Osvěžení tam, kde trávíme čas | ověřená realizace |
| AURA | 1 | Mlha v lehkém kruhu | ověřená geometrie |
| AURA | 2 | Prostor pro osvěžení | širší záběr |

Každá kapitola má vlastní střídající se texty, maximálně 3–4 kroky na sticky scénu. BENDY může mít tři oddělené video sekce; ostatní dle dostupnosti schválených záběrů. Pod nimi ponechat technické informace, varianty, montáž, galerii, CTA Navrhnout řešení. Produktový grid zůstává studiový. Neměnit ceny, parametry, canonical, H1 ani stávající formulář. Popisky hero zarovnat do bloku s rozumnou šířkou; na úzkém displeji nepřipustit velké mezery.

## Implementace
- Ověřit aktivní renderer /produkt/:slug, PdHero, ProductHero, productDetailConfig, curatedProductMedia, productMediaGuard a MASTER registry. Připojit připravený PdVideoStory pouze ke správnému rendereru, za H1 a před technickou částí, ne zdvojovat hero.
- Média výhradně ze schválené Admin → Média, dvojice produkt/varianta a MASTER. Návrhy videí nejsou již schválené. Záznamy realizací, přesnou školku a souhlasy osob včetně dětí ověřit před zveřejněním. Žádné surové nahrávky do veřejného GitHubu.
- Schéma scény: id, title, text, src, poster, approved; serverový adapter předá jen média ověřená pro konkrétní slug a variantu. Žádné univerzální náhradní video. Chybí-li schválené medium, vynechat scénu. Texty jako HTML, ne vypálené do video.
- Progresivní poster, H.264 MP4, muted/playsInline, bez zvuku, ořez bez ztráty geometrie, lazy načtení, pause mimo viewport, omezení dat. Mobil bez dlouhého pinu, přirozený scroll, žádný scroll hijack. Existující globální GSAP/Lenis neměnit.
- Work: připravit 6–12 s smyčky podle záběrů, webové kopie zmenšit (cílově 720p mobil, 1080p desktop pokud přínos), samostatný poster. Ověřit rotaci zdrojů; většina je na výšku. Na desktopu použít vertikální video vedle textu místo násilného ořezu.
- Kontrola: 320/375/430 px, desktop, klávesnice, reduced motion, data saver, offline fallback, pauza, kontrast, správné varianty, navigace a CTA, jeden H1, nezměněný katalog. npm run build, lint a relevantní kontroly; preview a schválení, teprve potom merge/publikace přes ověřený Base44 dashboard (app ID dle projektové dokumentace). Žádné deploy nyní.
- Stav: součást je izolovaný prototyp, nezapojený do veřejných tras; build a ověření integrace zůstávají pro Work. Není připravený k produkčnímu nasazení bez těchto kroků.
