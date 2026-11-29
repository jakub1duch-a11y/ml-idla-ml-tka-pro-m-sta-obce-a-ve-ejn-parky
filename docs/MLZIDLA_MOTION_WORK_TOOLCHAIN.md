# MLŽIDLA — motion nástroje pro Work

Instalace do vývojové větve PR #151; bez merge a bez produkčního nasazení.

- GSAP 3.15.0, ScrollTrigger, ScrollSmoother, Flip, SplitText: ověřená dostupnost z již používaného npm balíčku. ScrollSmoother zůstává pouze dostupným pluginem. Nenapojovat paralelně s Lenis; případnou změnu scroll engine testovat samostatně.
- Oficiálních osm GSAP skills (greensock/gsap-skills, commit `aed9cfd3277740755f6bfc1155c7aa645403b760`, MIT) je zavedených do stávajících adresářů agentů.
- Stávající Base44 CLI/SDK/sandbox skills jsou zachovány. Doplněny jsou oficiální frontend a platform skills (base44/skills, commit `fc0a48482b313944b622ed25dfb13977f03df429`, MIT), aby měl Work k dispozici pokyny odpovídající skutečnému frameworku Vite SPA. Neprovádět deploy z cloud sandboxu.
- Dev-only: Playwright 1.65.1, axe-core/playwright 4.10.2, Lighthouse CI 0.15.1 (Lighthouse 12.6.1). Přesné verze kvůli kompatibilitě s Node 20.19 v existujícím CI. Novější axe a Lighthouse CI vyžadují Node 22. Produkční balíky neinstalovat znovu.

## Obnovení v čistém Work checkoutu

```sh
npm ci
npx playwright install chromium
npm run framework:check
node --test tests/heroMotionTypography.test.mjs tests/heroVideoSequence.test.mjs
npm run lint
npm run build
```

Playwright a Lighthouse CLI používat proti lokálnímu buildu nebo ověřenému vývojovému náhledu, nikoli proti neověřenému produkčnímu backendu. Chromium se v aktuálním prostředí nepodařilo stáhnout (CDN blokace), systémový wrapper Chromium nemá binární soubor. E2E/axe a Lighthouse měření proto čekají na Work s funkčním Chromium; samotná instalace npm knihoven není důkaz průchodu testů webu. Na vhodném Node 22+ prostředí posoudit update testovacích nástrojů a jejich transitivních závislostí.

Před úpravou hero či detailů viz `MLZIDLA_PRODUCT_VIDEO_SCROLLCRAFT_WORK.md`, schválený MASTER a stávající Scrollcraft/Figma skills. Pravidla přístupu k médiím a produkčního schválení zůstávají nezměněna.
