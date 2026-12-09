# MLŽIDLA.cz · ChatGPT MCP a projektové dovednosti Codexu

Ověřeno 9. 12. 2026. Tento návod popisuje konfiguraci a kontrolu. Přístup k aplikacím vychází z oprávnění konkrétního účtu a prostředí.

| Potřeba | Kde se nastavuje | Jak ověřit |
|---|---|---|
| Nástroje pro ChatGPT Work | Plugins → Add custom MCP server | V novém chatu vybrat plugin přes `@`, zkontrolovat seznam nástrojů a zavolat neškodný nástroj pro čtení. |
| Opakovatelný postup projektu | `.agents/skills/<název>/SKILL.md` | Otevřít repozitář v Codexu a vyvolat dovednost podle názvu. |
| Specializovaný agent projektu | `.codex/agents/<název>.toml` | V Codexu pracujícím v repozitáři výslovně vyžádat daného agenta. |
| Společné dovednosti pro ChatGPT Work a Codex | Samostatně sestavený a nainstalovaný plugin | V konkrétním hostiteli ověřit dostupnost dovednosti i každého potřebného nástroje. |

## Připojení MCP do ChatGPT

1. V aktuálním rozhraní otevřít Plugins → **Add custom MCP server**. Nastavit veřejný HTTPS MCP endpoint nebo Secure MCP Tunnel a autentizaci. Aktuální rozhraní nevyžaduje předchozí zapnutí Developer Mode. Starší správa aplikací má vlastní postup.
2. Zkontrolovat objevené nástroje a oprávnění. V ChatGPT Work lze podle oficiálního quickstartu testovat osobní plugin, pokud to danému účtu a prostředí dovoluje nastavení. Sdílené firemní nasazení a plnou podporu MCP ověřit podle plánu Business nebo Enterprise/Edu a pravidel administrátora. Úspěšné vytvoření osobního pluginu nezaručuje dostupnost konkrétních zápisových akcí.
3. Vyvolat konkrétní nástroj s kontrolním zadáním pouze pro čtení. U firemních Google dat ověřit účet `meduna@holmtec.cz` a jediné očekávané místo čtení. Zápis testovat jen v povoleném prostředí s ověřenou identitou a jedním dohledatelným záznamem. U obchodních nabídek platí schvalovací brána a zákaz automatického odesílání.
4. MCP přenáší nástroje. Připojení endpointu samo nenačte `.agents/skills`, `AGENTS.md` ani `.codex/agents` z GitHubu. Pro sdílení postupu zabalit dovednosti jako součást pluginu. Samotný archiv `.skill` není MCP server ani plugin.

Oficiální zdroje: [Add custom MCP server](https://developers.openai.com/api/docs/guides/custom-mcp-server), [ChatGPT Help Center – oprávnění a správa](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), [Plugins quickstart](https://developers.openai.com/plugins/quickstart), [vývoj a balení pluginů](https://developers.openai.com/plugins).

## Práce v repozitáři

- `AGENTS.md` stanoví kontext, zdroje a pravidla. Codex hledá projektové dovednosti v `.agents/skills` od pracovního adresáře k kořeni repozitáře. Při shodě názvů si neslučuje instrukce jednotlivých dovedností. Pro GSAP používat [gsap-performance](../.agents/skills/gsap-performance/SKILL.md) a příslušnou produktovou/designovou dovednost.
- Příklad zadání: „Použij `gsap-performance`. Prověř detail STÉBLO na mobilu, omezený pohyb a odstranění ScrollTriggerů při změně trasy.“ Pro nezávislou kontrolu lze výslovně vyžádat `mlzidla_review`. Jde o konfiguraci Codexu, kterou je nutné ověřit v hostiteli s podporou subagentů.
- Codex podporuje MCP tabulky `[mcp_servers.<název>]` v uživatelském `~/.codex/config.toml` a v důvěryhodném projektu také v `.codex/config.toml`. Konfiguraci připojení a autentizaci držet ve vhodném prostředí. Tokeny, soukromé URL a klientské secrets nedávat do repozitáře. Připojení v Codexu a v ChatGPT Work ověřovat samostatně.
- Balení GSAP dovednosti bez technické datové doložky: `python utils/package_skill.py .agents/skills/gsap-performance dist --profile general`. Výchozí profil zachovává kontrolu technických podkladů. Balík zkontrolovat před předáním.

Oficiální zdroje: [lokální dovednosti](https://learn.chatgpt.com/docs/build-skills), [subagenti](https://learn.chatgpt.com/docs/agent-configuration/subagents), [MCP v Codexu](https://learn.chatgpt.com/docs/extend/mcp?surface=cli).
