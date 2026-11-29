# MLŽIDLA Work R05 – WhatsApp a průvodce poptávkou

Datum: 29. 11. 2026. Zadání schváleno Radkem pro Work. Nasazení až po kontrole a samostatném schválení.

## Schválený zákaznický scénář
- Z produktového detailu nebo WhatsApp panelu lze otevřít /poptavka s předvoleným produktem a zdrojem navigace. Předání osobních údajů nebo textu chatu v URL není povoleno.
- Průvodce nabízí produkt (stávající výběr), počet kusů, místo, typ prostoru a stav vody. Neznámý počet zůstává výslovně neurčený v textu; quantity_confirmed=false odlišuje historickou výchozí hodnotu 1 od skutečně zadaného počtu. Údaje se vkládají do editovatelné poptávky, zákazník je kontroluje a potvrzuje kontakt a souhlas.
- Více kusů: „Při poptávce více kusů můžeme připravit individuální, cenově výhodnější řešení. Konkrétní cenu potvrdíme až na základě nezávazné poptávky z webového formuláře.“
- Poradce neposkytuje ceny, procenta slev, garantované rozpočty, interní ceny ani automaticky odesílané nabídky. Běžné cenové dotazy zpracuje bez AI volání; filtr výstupů je doplňková kontrola, ne absolutní záruka proti všem variantám generovaného textu. Stávající produktové parametry a ceny se nemění.
- Poptavka.inquiry_channel označuje původ navigace: website_form, whatsapp_link, advisor_form. Neprokazuje doručení zprávy. contact_source nadále označuje ruční/Google kontaktní údaje.
- WebAdvisorLead se ukládá pouze jako konzultační kontakt, nikdy sám nezakládá Poptavka. Pro cenovou nabídku je nutné odeslat /poptavka.
- Obchodník potvrdí cenu podle platné Kalkulace mlžítka 2026, zachová původní BT, připraví koncept dle workflow; žádné automatické odeslání.

## WhatsApp – příjem skutečné komunikace (připravený adaptér, nikoli aktivní integrace)
Aktuální widget používá wa.me na firemní číslo (+420 774 700 390). Otevření odkazu ani neodeslaný text nezakládá záznam o komunikaci. Sent seznam sender profiles při kontrole vrátil 0; přístup k firemnímu WhatsApp Business Account a schválené číslo nebyly potvrzeny. Obchodní centrum Base44 vrací u schémat 403; návrh nepředpokládá jeho datové entity ani tajné klíče.

Další krok po ověření firemního účtu a oprávnění:
1. Ověřit Meta WhatsApp Business Platform či stávající schváleného providera, WABA ID a Phone Number ID odpovídající firemnímu číslu, náklady a podmínky bez aktivace placeného účtu. Tajemství jen do Base44 server secrets; nikdy do GitHubu.
2. Připravit HTTPS callback v izolované vývojové větvi. GET ověření challenge s ověřovacím tokenem; POST validace podpisu z raw bytes přes parseVerifiedWhatsAppWebhook v base44/shared/whatsappInbound.mjs. Limit velikosti, audit bez osobních údajů. Bez konfigurace fail closed. Statusy doručení nejsou příchozí zprávy.
3. Zřídit admin-only záznam WhatsApp komunikace se stabilním provider_message_id, phone number ID, sender WA ID, časem, směrem, typem, textem, případně media_id. Zabezpečit vynucenou unikátnost (atomický upsert, případně schválené úložiště s unikátním indexem); prosté filter+create nestačí při souběhu. Nevracet úspěch před trvalým uložením, opakované webhooky nesmějí vytvářet duplicity. Samotný adaptér deduplikuje pouze uvnitř jedné dávky, ne napříč doručeními. Nepřipojovat přílohy automaticky.
4. Spojit zprávu s existující poptávkou nebo zakázkou pouze po potvrzení zákazníka a projektu (telefon normalizovat; jeden telefon může patřit více BT). Bez jednoznačné vazby stav k ověření, bez nového BT. Původní BT z 0_BT_Poptávky zůstává hlavním identifikátorem. Nevyžadovat umělou částku ani nevytvářet Deal jen kvůli WhatsApp zprávě.
5. V adminu zobrazit kanál, čas, zprávy u původního BT, stav nepřiřazeno/přiřazeno. Přístup jen schváleným rolím, retenční pravidla, odstranění údajů dle zásad firmy, kontrola přístupu k fotkám. Rozlišit komunikaci z webového odkazu od obecných příchozích zpráv; bez důkazu o původu netvrdit zdroj web.
6. E2E test na testovacím účtu: validní/nesprávný podpis, status-only, jiné WABA/číslo, opakované i souběžné doručení, neznámý/záměnný kontakt, fotopříloha, schválený BT, mobilní náhled, žádné automatické odchozí zprávy. Ověřit že zápis je viditelný v obchodním centru. Bez tohoto testu neaktivovat.
   
Oficiální dokumentace: https://developers.facebook.com/docs/graph-api/webhooks/getting-started/webhooks-for-whatsapp/ a https://developers.facebook.com/docs/graph-api/webhooks/getting-started/ .

## Ověřovací brána
- node --test tests/inquiryAssistant.test.mjs tests/whatsappInbound.test.mjs
- frontend build a náhled GitHub CI; mobil 320/375/430 px, desktop, ověřit formulář bez skutečných zákaznických dat a produkčního zápisu.
- Změny pouze PR do main; neaktivovat webhook ani nepřepisovat produkční schémata bez ověření a schválení.
