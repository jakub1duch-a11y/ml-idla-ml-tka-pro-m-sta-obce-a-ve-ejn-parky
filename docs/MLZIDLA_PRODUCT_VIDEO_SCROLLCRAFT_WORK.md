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

## Doplnění druhé série médií (29.11.)
Předběžná vizuální kontrola tří snímků z každého nového klipu: celkem 18 nahrávek v obou sériích. Zdroje zůstávají mimo veřejný GitHub.
- LINEA: samostatná zahradní sekce; návrh nadpisů „Čistá linie v zeleni“ → „Jemné osvěžení zahrady“. Dodaný klip má již vložený nadpis; pro nové HTML titulky preferovat čistý originál.
- ZOO Praha: čtyři související záběry skutečného prostoru a mlžení, kandidát na samostatnou referenci a produktový detail až po potvrzení MASTER varianty. Střídat celek a interakci návštěvníků, ne čtyři podobné sekce. Návrhy „Osvěžení na cestě za zážitky“ a „Mlha mezi stromy“. Prověřit souhlas s publikací identifikovatelných osob.
- Klip se siluetou květinového tvaru při západu slunce: výrazný kandidát na filmové hero nebo detail mlžné sochy; přesný produkt nepotvrzen, nezaměňovat s MRAK/AURA. Návrh „Mlha jako součást krajiny“.
- Dva širokoúhlé pohledy na veřejný prostor (náměstí, osázený pobytový prostor): kandidáti na atmosférické sekce Použití / městské prostory, ne na důkaz konkrétní instalace. Ověřit původ, zda jde o vizualizaci, a práva; označit jako vizualizaci, pokud se potvrdí.
- Zachovat rozlišení mezi skutečnou realizací, vizualizací a výrobkem. Před napojením všech médií ověřit přesný slug, variantu, práva a původ. Žádný merge ani nasazení do obnovení práce ve Worku.

## Upřesnění majitele – varianty MRAK
Majitel upřesnil, že první tři videa v jeho poslední sérii zobrazují MRAK 1414; v dalších je MRAK 2424 i MRAK 1413. Jde o potvrzení výskytu variant, nikoli jednoznačné mapování souborů (pořadí příloh se může lišit). Při importu identifikovat konkrétní klip a časový úsek podle MASTER; pokud jsou varianty v jednom klipu, oddělit jejich úseky nebo použít klip jako společnou referenci bez záměny produktů. Každé variantě připravit samostatný storyboard a připojit správnou realizaci. MRAK 2424 potvrzen majitelem jako přítomný v Zoo Praha. Bez změny produkce.
