# MLŽIDLA — Cinematic Hero / Motion Typography R01

Zdroj design pravidel: `skills/mlzidla-figma-motion-design/SKILL.md` a
`skills/mlzidla-scrollcraft-astra/SKILL.md`. Návrh propojuje
video ZOO Praha, skutečnou typografii a nenápadnou scroll animaci.

Figma pracovní soubor: https://www.figma.com/design/xKZNF5q5U13XfIz50Ax0Uc
(Soubor existuje; editovatelné vrstvy se kvůli MCP Starter limitu nepodařilo vytvořit,
takže není zatím hotovým Figma storyboardem.)

## Stavy

1. **Start 0–120 ms:** tmavé navy pozadí; video se zpřístupní až po
   `loadeddata`, bez cizí fotografie před ním. Nadpis je součástí HTML H1.
2. **Reveal 120–1000 ms:** jednotlivá slova nadpisu nastupují po 90 ms
   (opacity, translateY 26 px, blur 10→0); popisek po 620 ms.
   Brand a badge nastupují kratším nezávislým náběhem.
3. **Scroll 0–100 % Hero:** nadpis odjíždí nahoru maximálně o 72 px,
   jemně mizí při opouštění sekce, video se zatmavuje a dolní linka
   ukazuje průchod scénou. Není použit scroll hijacking.
4. **Další sekce:** nadpisy „Designová mlžítka“, „Jak mlžení funguje“
   a „HolmTec“ vstupují do viewportu krátkým blur→focus pohybem.
5. **Mobil a přístupnost:** stejný obsah, menší geometrie,
   `prefers-reduced-motion` bez skrývání textu a bez pohybu.
   CTA zůstává ovladatelné myší, dotykem i klávesnicí.

## Mapování do kódu

- `src/components/CinematicReferenceHero.jsx`: video, parallax a scroll-progress.
- `src/components/home/new/CinematicTextReveal.jsx`: animace jednotlivých slov H1.
- `src/lib/hero-motion-tokens.js`: parametry pro synchronizaci s Figmou.
- `src/components/home/new/HomeEditorialSections.jsx`: scroll reveal pod Hero.
- `tests/heroMotionTypography.test.mjs`: kontrola textu a časování.

Před produkčním nasazením ověřit zvlášť desktop, mobil, pomalé spojení,
snížený pohyb, přechod mezi videi a soulad umístění textu s logem.
