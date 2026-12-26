> Zdrojový scénář R05 (NÁVRH). Pro web použij R04.1 jako novější standard: nepublikovat bez schválení, nepřebírat neověřené „zdarma“, ověřit cílovou trasu. Skutečné zobrazení simulátoru není reálná instalace.

# MLŽIDLA.cz · Filmový příběh & Scénář ukázky „Mlha ve větru + Webový simulátor“ (R05 · NÁVRH)

- **Stav:** `NÁVRH / NEPUBLIKOVAT` (Gate G6 — čeká na schválení Radka)
- **Značka:** **MLŽIDLA.cz** (`brand-guard-mlzidla`)
- **Živá cílová URL simulátoru:** `https://mlzidla.cz/aplikace/mlha-ve-vetru.html#vitr` *(zachovat příběhovou stránku `/mlha-ve-vetru`)*
- **Autorizované vstupy (100 % autentické, bez falešného AI UI):**
  - Reálný záznam simulátoru: `MLZIDLA_Mlha_ve_vetru_R04_Film_16x9_15s_NAVRH.mp4` (`14ZKfVoVynPpj2SHrPQrW2C_-PHHWcutC`)
  - Reálné mobilní snímky simulátoru (`V prostoru 1,8 m/s Na východ` a `3D 3,8 m/s Na jih`): `1PtjNZVeWxj5PX7_wiAh6FAmardmIT7Sl`, `1EzarJ4dtgYdkCm0ykqsl38Y1GyohkbRD`, `1thzH69S7gWFsTRL-SSoD-K_WGjWasqUO`
  - Originální bílé PNG logo **mlžidla** (bez `.cz`) z `01_LOGA_A_FAVICONY`.

---

## 1. Filmový scénář — 16:9 Master Film (24 s · `1920×1080 @ 30 fps`)

| Akt / Čas | Obraz (Co divák vidí) | Titulek na obrazovce | Zvuk / Voiceover (volitelný) | Web / GSAP Video Trigger chování |
| :--- | :--- | :--- | :--- | :--- |
| **Akt 1 · 0–4 s**<br>Problém & Hook | Deep Teal `#0E4D57` filmový vstup, originální bílé logo **mlžidla**, jemný fade-in. | *„Léto ve městě. Vítr mění směr každou chvíli.“*<br>Podtitul: *„Podívejte se předem, jak se bude chovat mlha na vašem místě.“* | Jemný stereofonní šum letního vánku (fade-in). | Autoplay při vstupu do viewportu (`>= 35 %`), `userPaused` lock aktivní. |
| **Akt 2 · 4–12 s**<br>Důkaz v prostoru | Skutečný záznam simulátoru `STÉBLO 42` v parku: `Bezvětří 0 m/s` → `Vítr 3 m/s východ` → `obrat 2 m/s západ`. | Původní čisté popisky směru větru ze simulátoru. | Stereofonní zvuk větru (L↔R) + jemné syčení nízkotlaké mlhy. | Real `<video>` s posterem WebP (`<= 320 kB`), pauza mimo viewport. |
| **Akt 3 · 12–18 s**<br>Skutečný simulátor (2 režimy) | Minimalistický split-screen se **2 reálnými screenshoty aplikace** (`V prostoru · 1,8 m/s` a `3D · 3,8 m/s`) + přehled 3 režimů (*V prostoru · Půdorys · 3D*). | *„Vyzkoušejte si směr a sílu větru v reálném čase.“* | Klidný ambient větru; bez rušivé hudby. | GSAP ScrollTrigger jemný reveal + klikatelný odkaz na simulátor. |
| **Akt 4 · 18–24 s**<br>Finální CTA Endcard | Čistý Deep Teal závěr, originální logo **mlžidla**, hlavní tyrkysové CTA tlačítko + nabídka vizualizace zdarma. | *„Vyzkoušejte simulátor mlhy ve větru“*<br>**`mlzidla.cz/aplikace/mlha-ve-vetru.html#vitr`**<br>*Nezávazná vizualizace + nabídka: `mlzidla.cz/poptavka`* | Plynulý audio fade-out (1,2 s). | Přímé přesměrování bez falešných tlačítek, `NÁVRH / VIZUALIZACE`. |

---

## 2. Vertikální střih — Reels / Stories 9:16 (15 s · `1080×1920`, Meta Safe Zone)

- **0–8 s:** Centrálně oříznutý skutečný záběr `STÉBLO 42` v parku při obratu větru (okamžitý vizuální hook v 0–2 s bez statického loga na začátku).
- **8–15 s:** Dvojice reálných náhledů mobilního simulátoru (`V prostoru` + `3D`) nad spodní **35% Meta Safe Zone** + jasná výzva **`Spustit simulátor → mlzidla.cz`**.

---

## 3. Doporučené doprovodné texty pro web a sociální sítě

- **Webová sekce (nad videem):** *„Nevíte, kam vítr odnese mlhu na vašem náměstí nebo v parku? Vyzkoušejte si náš interaktivní simulátor v režimu V prostoru, Půdorys i 3D přímo na webu — nebo si nechte zdarma a nezávazně připravit profesionální vizualizaci i s cenovou nabídkou.“*
- **IG / FB Reels popisek:** *„Kam fouká vítr, tam míří mlha. 🌬️ Vyzkoušejte si chování nízkotlakého mlžítka přímo ve svém prohlížeči (režim V prostoru, Půdorys i 3D) 👉 https://mlzidla.cz/aplikace/mlha-ve-vetru.html#vitr — Chcete vidět mlžítko přímo na vašem místě? Nechte si vypracovat profesionální vizualizaci i s cenovou nabídkou nezávazně a zdarma: https://mlzidla.cz/poptavka“*
