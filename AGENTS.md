# AGENTS.md

## Project Context

This is a Base44 app repository. Treat it as user-owned application code, keep changes focused on the user's request, and preserve existing project conventions.

Start with `README.md` for local setup, environment variables, and publish workflow.

## MLŽIDLA × Superpowers — závazné workflow

- Před změnou architektury používat Superpowers: brainstorming → schválená specifikace → writing-plans → TDD → verification-before-completion → PR review.
- Vždy samostatná pracovní větev, bez merge do main bez náhledu a schválení správcem. Žádné neprověřené změny ostrých dat.
- Obchodní Google konektory musí prokazatelně používat `meduna@holmtec.cz`; nesprávný nebo neověřený účet zablokuje archivaci a synchronizaci.
- Veřejná nabídková cena pochází z `Kalkulace mlžítka 2026`, sloupec H dané varianty; partner/interní ceny jsou neveřejné a bez fallbacku do veřejného výstupu.
- Canva: originální editovatelná brand šablona a samostatný list SUPLA; přesná geometrie podle lidsky ověřeného MASTER pro konkrétní variantu.
- E-mail připravovat jako koncept ke kontrole, bez automatického odeslání.
- Dokud ChatGPT Sites neposkytne ověřené API, nepovažovat exportní nebo ruční import za živou synchronizaci.
- Pro přehled aktuálních blokací číst `docs/MLZIDLA_CANVA_SITES_INTEGRATION_STATUS.md`.

## Base44 References

- CLI overview: https://docs.base44.com/developers/references/cli/get-started/overview.md
- Agent skills: https://docs.base44.com/developers/backend/overview/skills.md

If your agent supports Agent Skills, install or update Base44 skills before Base44-specific work:

```bash
npx skills add base44/skills
```

## Key Files

- `src/`: frontend application source.
- `src/api/base44Client.js`: frontend Base44 SDK client.
- `vite.config.js`: Vite config and Base44 Vite plugin setup.
- `.env.local`: local-only environment values; never commit secrets.

## Working Notes

- Use `base44 dev` as the default local development command when you need the local Base44 backend. It can run the backend and frontend together.
- When docs or code mention the frontend being started automatically, that usually means the Base44 project config includes `site.serveCommand`, for example `"serveCommand": "npm run dev"` in `base44/config.jsonc`.
- Use `npm run dev` only for frontend-only work against the hosted Base44 backend.
- Prefer the existing Base44 CLI workflow over adding new npm scripts for Base44-specific tasks.
- Reuse the existing SDK client and Vite plugin patterns before adding new Base44 integration paths.
- **NON-NEGOTIABLE VISUAL QUALITY GATE:** Before any MLŽIDLA product visual, animated product, 3D, Canva offer, Google Stitch design handoff or ChatGPT Sites dashboard image is created or reused, read `docs/MLZIDLA_VERIFIED_PRODUCT_BRAND_WORKFLOW.md`. Use the exact product MASTER referenced by the Base44 admin record and approved MLŽNÝ DISK technical source. Never invent/bend/replace geometry, nozzles, profile, anchors or product family. A missing or unverified MASTER must block product-accurate image generation and client publication, not trigger a lookalike. Reuse the real on-site `MlzidlaLogoSvg`/brand assets; never AI-redraw the logo. Apply the same requirements to automated sync. Never approve or publish unreviewed AI product assets.
- Run the relevant checks from `package.json` before finishing code changes.
- Deployment policy: NO DEFAULT PUBLISH. Private branch and verified exact revision; separate human approval before production publish.
- For any public MLŽIDLA.cz web-design, UX, navigation, hero, footer, product-presentation, Smart Cooling or motion-graphics work, read and apply `skills/mlzidla-scrollcraft-astra/SKILL.md` before editing. Prioritize readability, navigation clarity, mobile ergonomics and product truth before decorative motion.
- For Figma webdesign, animated sections, blur/focus transitions, scroll-triggered content, sliders, interactive media, 3D/Spline concepts, prototyping or Figma-to-Base44 conversion, also read and apply `skills/mlzidla-figma-motion-design/SKILL.md`.
- Keep both MLŽIDLA design skills synchronized for agent runtimes in `.claude/skills/`, `.agents/skills/` and `agent/skills/` whenever their rules change.
- In the Base44 cloud sandbox, do NOT run project-level `base44 deploy`, `site deploy`, entity push, function deploy, or similar CLI deployment commands. Sandbox writes auto-commit and the platform ships/syncs them automatically. After changes, run the production build and relevant targeted checks, allow the auto-commit to land, and create/verify a checkpoint when appropriate.
## Mobilní obrázky a synchronizace MLŽIDLA (2026-11-14)

- Ve všech webových, Canva a e-mailových fotoblocích zajisti responzivní zobrazení: max-width:100%, height:auto; v e-mailu inline styly a kontejner do 600 px. Mobilní obrázky pod sebou bez deformace produktu.
- Ověř šířky 320, 375 a 430 px, desktop, čitelnost CTA a alternativní texty.
- Při úpravě Gmail konceptů zachovej vložené CID obrázky a přílohy; pokud je API neumí bezpečně zachovat, nepřepisuj koncept destruktivně.
- Potvrzené změny synchronizuj pouze přes ověřené konektory Base44, Obchodní centrum, Sheets/Drive, Gmail, HubSpot a Canva, s mapováním ID, auditním logem, idempotencí a řešením konfliktů. Dokumentace sama není funkční synchronizace.
- Bez schválení správce neposílej e-maily, neprováděj merge ani produkční nasazení.


## Jednotná identita a obchodní fotobloky (2026-11-14)

- Při každé změně e-mailové šablony, webové prezentace, Canva nabídky nebo CRM výstupu dodržuj `docs/MLZIDLA_BRAND_OMNICHANNEL_WORKFLOW.md`.
- Zachovej profesionální HTML fotobloky a ověř jejich čitelnost i celé fotografie na mobilu; respektuj aktuální schválené brand soubory.
- Po schválené změně koordinuj kontrolované aktualizace navazujících aplikací, bez předstírání automatické synchronizace a bez neověřeného publikování.

## ChatGPT MCP a projektové prostředí Codexu

- Pro připojení a ověření firemních MCP nástrojů, dostupnost projektových dovedností a subagentů použij `docs/MLZIDLA_CHATGPT_MCP_CODEX.md`.


## MERLIN/Fable R03
Read skills/mlzidla-merlin-fable-workflow/SKILL.md and docs/MLZIDLA_MERLIN_FABLE_UPGRADE_R03.md before editor work. R03 has priority over contradictory historical rules. One small batch; A1 #9 then R24.1 retest then ReferenceStory.

## MLŽIDLA cinematic standard R29
Před úpravou produktových detailů, hero, motion, simulátoru, obrazového průvodce nebo magazínu načti skills/mlzidla-cinematic-product-previs/SKILL.md. Ověřená geometrie, skutečné podklady, přístupnost a schválení přesné revize mají přednost před staršími konfliktními marketingovými tvrzeními.

## HEKR Workspace R02 / HOME R07 (31.12.2026)
Aktuální interní provoz a release gate: `docs/standards/WORKSPACE_RELEASE_GOVERNANCE_R02.md`. Tento doplněk má přednost před rozpornými historickými doporučeními; není oprávněním k publikaci, placené generaci, externímu odeslání ani novému OAuth.
- Jeden kanonický případ, stabilní zdrojový klíč/revize, aktivní vlastník a audit. MERLIN/Radek je jediný pověřený koordinátor autoritativního BT/CRM/kanonických Workspace složek. HEKR/ATLAS připravuje a kontroluje, specialista jen přidělený díl; žádný druhý BT, přepsání schváleného originálu nebo falešný ACK.
- Oddělit PŘIPRAVENO, QA, SCHVÁLENO K PŘEDÁNÍ, PŘEVZATO, NASAZENO/ODESLÁNO. Jakub schvaluje přesný balíček a předání; zákaznické odeslání, release i náklad každý samostatně. Bez konkrétního oprávnění pouze koncept, ne Send.
- Interní Workspace URL/ID, CRM/BT a interní ceny, OAuth/tokeny, neveřejné podklady a zákaznická data nepatří do src/public, klientských chunků, statických manifestů ani veřejných uploadů. Autorizovaný backend a allowlist jen po prokázání přístupu; noindex ani admin UI nejsou bezpečnost. Kontroluj skutečný bundle.
- HOME R07: skutečný schválený produkt a varianta, aktuální logo, saténový broušený nerez, tmavý strukturovaný petrol a čisté světlé plochy, návrh/realizace rozlišeny; bez šachty, fake trysek, placeného kroku bez souhlasu. Nativní 2560×1440 kvalitní hero stále HOLD do vizuální a formátové přejímky; žádné FHD mezinasazení ani upscale vydaný za 2K.
- Žádné automatické vydání nové revize, překrývající se merge nebo skutečné testovací odeslání/poptávka. Preview, checkpoint, targeted + full QA; schválení přesné revize a samostatná produkční publikace. Billing blokace není důvod k platbě nebo zvýšení tarifu.
