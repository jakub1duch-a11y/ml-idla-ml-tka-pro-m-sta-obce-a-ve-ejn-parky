# MLŽIDLA / Ambient editorial + schematic simulator (R01)

Použít pro technické stránky s názorným modelem (vítr, řízení, proudění). Nezaměnit se simulací CFD ani projekčním výpočtem.

- Pain: nejistota směru a rozptylu mlhy. Person: správce, architekt, zákazník. Promise: vidět vliv podmínek, ne garance dosahu.
- 3 roviny: ambient petrol gradient + jemná mřížka; skutečný snímek v samostatném media frame; čitelný text a CTA mimo video. Bez generativního redraw loga a produktu. Opakovaně používat existující Logo a schválené foto/video; nikdy nemíchat návrh a realizaci.
- Střídat tmavou ambient plochu, světlé editorial bloky, tmavý model, reálné záběry. Jedna myšlenka na sekci, jedna primární akce. Text max 56ch. Mobilní přirozený tok bez dlouhého pinu.
- Simulační rozhraní: popisy a skutečné ovladače vždy v HTML, model izolovaný SVG. Hodnoty ovladačů jsou ilustrační, ne skutečné měření ani doporučení. Uvést, že nejde o geometrii výrobku, dimenzování ani připojené zařízení.
- Native range, skupiny s aria-labelledby, aria-pressed, viditelný focus, 44 px hit targets. Obousměrné přepínání boku/shora, reset, žádné automatické odeslání. Tlačítka ovládají model, ne zařízení.
- Motion jen dekorativní transform, bez JS/viditelné statické prvky, reduced-motion i site-wide still; vypnout mimo viewport, video s posterem a user-play podle kontextu, bez nových balíčků. Současný React/Vite/GSAP, žádný upgrade závislostí bez zdůvodnění a testu.
- QA: 320/390/768/1440, CTA, klávesnice, všechny ovladače a mezní hodnoty, failed media, reduced + manual still, žádný runtime error nebo overflow. Build, soukromá větev, checkpoint; publikace samostatně schválená.
