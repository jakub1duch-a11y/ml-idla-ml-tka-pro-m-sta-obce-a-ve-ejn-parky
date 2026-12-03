# MLŽIDLA — audit GitHub nástrojů pro motion / UX / UI
Datum: 29.11.2026. Stav: návrh pro Work; bez nasazení, žádné nové placené služby. Zdroj: package.json main a skutečné soubory projektu; veřejné upstream README a dokumentace.

## Zjištěný stav
React 18, Vite 6, GSAP ^3.15.0, Lenis ^1.3.26, framer-motion ^11.16.4, embla-carousel-react ^8.5.2, Swiper ^14.2.0, Radix primitives, Tailwind 3.4, three/R3F, lucide-react. Jde o deklarované závislosti, nikoli ověření běžícího produkčního buildu.
- HomeGsapMotion.jsx: GSAP reveal, parallax, progress, pointer; gsap.context cleanup.
- useGateScroll.js: lokální instance Lenis + ScrollTrigger, scrub a pin; před sjednocením ověřit, zda se nekříží s jinou instancí a zda je reduced-motion opravdu bez pin/scrub.
- PdScrollGallery.jsx: existující produktová scroll galerie, GSAP + Framer Motion, Base44 MediaFile/VisualizationAsset, lightbox. Použít jako výchozí bod pro integraci; nezdvojovat galerii, ověřit správu médií, pauzu, načítání, ovládání klávesnicí.
- PdVideoStory.jsx (draft větev): izolovaný prototyp pro filmové kapitoly, vlastní jemný mist reveal. Není připojen k rendereru.

## Výběr upstreamů
| Priorita | Repozitář / URL | Rozhodnutí a použití |
|---|---|---|
| P0 | https://github.com/greensock/GSAP | Již deklarován. ScrollTrigger pro scrub/pin a střídání kapitol, timeline, SplitText jen pro krátké nadpisy; zachovat přístupný text. Flip pro přechody karet jen kde dává smysl. |
| P0 | https://github.com/darkroomengineering/lenis | Již deklarován. Jedna instance smooth scroll, pokud je potřeba; napojení na GSAP ticker, cleanup. ScrollSmoother je alternativa, ne další paralelní engine. Nativní scroll na mobilu/reduced motion. |
| P0 | https://github.com/motiondivision/motion | Již framer-motion. Mikrointerakce, hover, dialogy a přítomnost; nepřidávat současně balíček motion ani neanimovat stejné vlastnosti GSAP i Motion. |
| P0 | https://github.com/radix-ui/primitives | Již deklarováno. Ovládání dialogů, dropdownů, tabů, přístupnost; zachovat vlastní brand. |
| P0 | https://github.com/davidjerleke/embla-carousel | Již deklarováno. Touch swipe, galerie fotografií a videí s ovládáním; nezdvojovat Swiper v rámci jednoho modulu. |
| P1 | https://github.com/greensock/gsap-skills | Oficiální vývojové pokyny k timeline, ScrollTrigger, React, pluginům a výkonu; doporučeno pro Work. Bez frontendové závislosti. |
| P1 | https://github.com/greensock/react | @gsap/react useGSAP pro scoped cleanup; volitelné, existující gsap.context je dostačující, nepřepisovat rutinně. |
| P1 | https://github.com/microsoft/playwright + https://github.com/dequelabs/axe-core | Dev-only: 320/375/430/1440px, klávesnice, menu, video, formulář, reduced motion. Automatický audit není sám důkaz plné přístupnosti. |
| P1 | https://github.com/GoogleChrome/lighthouse-ci | Dev-only: regresní rozpočet LCP/CLS, rychlost, SEO, přístupnost. Bez automatického deploye; testovat lokální build nebo správné preview. |
| P1 | https://github.com/base44/skills | Oficiální Base44 vývojové instrukce; sandbox flavor podle způsobu vývoje, neprovádět deploy/push z Base44 cloud sandboxu. |
| P2 | https://github.com/shadcn-ui/ui | Selektivní zdroj komponent; ověřit komponenty.json, existující Tailwind 3 a React 18. Neprovádět init ani migraci celého UI. |
| P2 | https://github.com/DavidHDev/react-bits | Inspirace AnimatedContent, BlurText, media transitions; jen cílený komponent po kontrole licence, závislostí, kvality a kompatibility. Žádný import celého katalogu. |
| P2 | https://github.com/magicuidesign/magicui | Inspirace TextAnimate a drobné efekty. Použít stávající Motion/GSAP, neinstalovat duplicitní motion engine ani generické vizuály. |
| P2 | https://github.com/GoogleChrome/web-vitals | Volitelně měření reálného Web Vitals výkonu, pouze s existujícím schváleným analytickým workflow. |
| Odložit | Three / R3F, nový WebGL, další scroll engine | Stávající 3D knihovny ponechat pro ověřený konfigurátor; mlhu a video přechody řešit CSS + GSAP. Žádný další smooth-scroll engine nebo obecný redesign kit. |

## Doporučená implementace
1. Rozdělit motion mezi GSAP (scroll, filmová timeline, text reveal) a Motion (UI mikrointerakce). Jedna scroll instance; žádný listener navíc bez cleanup. Používat gsap.matchMedia pro desktop, mobil, reduced motion.
2. Signature MLŽIDLA: CSS jemná mlžná maska mezi filmy, vrstvený obraz, jeden dominantní text na pohled, 3–4 scroll kroky; ne překreslovat skutečnou mlhu. Střídavé titulky v HTML, CTA vždy dostupné. Typografie a barvy V3, originální brand, studio grid beze změny.
3. Použít standardní Radix prvky a Embla tam, kde je potřeba swipe; 44px ovládání, focus, Escape, kontrast. Žádný nový globální stylový reset.
4. Testy: přesný produkt/varianta, video jen když aktivní, poster před videem, paused mimo viewport, data saver, CPU/network throttling, skutečný mobil, klávesnice, reduced motion, navigace a poptávka. Lighthouse na stejné konfiguraci před/po, několik měření; cíle LCP <= 2.5 s, CLS <= 0.1 jako orientační, bez tvrzení o skutečných výsledcích.

## Instalace v Work (po checkoutu a kontrole lockfile)
- Ověřit runtime Node, lockfile, npm view / peerDependencies, licence a security advisories. Není nutno instalovat existující závislosti znovu izolovaně.
- Oficiální skills: podle dokumentace https://github.com/greensock/gsap-skills a https://github.com/base44/skills; inspect/pin revizi před převzetím a instalovat pouze relevantní skills.
- Volitelné: npm install @gsap/react (jen při refaktoru na useGSAP).
- Dev-only: npm install -D @playwright/test @axe-core/playwright @lhci/cli; npx playwright install chromium. Nejdříve ověřit verze kompatibilní s runtime.
- Aktualizovat lockfile společně s package.json, vytvořit cílený testovací commit, spustit npm run build / lint / framework:check a preview. Žádné automatické merge/deploy.
- Stav dnes: upstreamy prověřeny podle oficiálních README/dokumentace, stávající zdrojový kód zkontrolován; nové npm balíčky ani skills zatím nejsou nainstalovány v projektu. Instalace a ověření jsou naplánovány na Work podle odloženého nasazení.
