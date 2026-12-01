# MLŽIDLA Work R05 – Windsor.ai: ověření a rozhodnutí
Datum 29. 11. 2026. Doplněk k MLZIDLA_WORK_R05_WHATSAPP_INQUIRY.md.

## Zjištěný stav
- Konektorový katalog Windsor.ai obsahoval 359 položek, žádnou s názvem/ID WhatsApp Business nebo Base44.
- Připojeno 9 účtů: GA4 (3, včetně MLŽIDLA.cz), Google Sheets (2, včetně evidence 0_BT_Poptávky), Instagram @mlzidla (1), Search Console (3).
- Instagram konektor nabízí tabulku Messages: conversation_id, message_id, message_timestamp, message_text, message_from_id, message_to_id a message_attachments. Zda existující autorizace umožňuje číst zprávy, nebylo možné ověřit.
- Read test Instagram Direct a GA4 od Windsor.ai odmítnut: tarif Free umožňuje 1 účet, 9 připojených účtů; čtení pozastaveno. Nejde o nulový počet zpráv ani o zjištěnou chybu Meta klienta.
- Nebyly nalezeny žádné aktivní/plánované exportní úlohy; Google Sheets destination má existující OAuth credential, Supabase destination žádnou credential. Exporty se konfigurují v dashboardu.
- Twilio je v katalogu, žádný účet připojen, WhatsApp data nelze ověřit. Neaktivovat novou službu ani měnit tarif.

## Architektura bez nové licence (doporučená)
1. Base44 formulář zůstává jediným potvrzením poptávky, 0_BT_Poptávky hlavním zdrojem původního BT.
2. WhatsApp pro skutečné zprávy: autorizovat stávající firemní WhatsApp Business Platform a připravit podepsaný webhook podle R05. Windsor není náhradou tohoto webhooku.
3. Instagram Direct: pokud bude platné čtení (po rozhodnutí o tarifu/účtech), zpracovávat pouze schválený MLŽIDLA účet, deduplikační klíč message_id, vazbu na conversation_id a čas. Před importem do Base44 ověřit souhlas, oprávněnou identitu a spárování s BT; žádné automatické nabídky nebo odpovědi. Vycházet z dokumentovaného limitu Windsor/Meta: text pouze 20 posledních zpráv každé konverzace. Nepovažovat za úplný archiv.
4. GA4 a Search Console: marketingová data a anonymní zdroj návštěvy, kliknutí WhatsApp není doručení zprávy ani poptávka. Bez osobních údajů v analytice. Upřednostnit již existující přímé Google konektory, pokud poskytují požadovaná data.
5. Pokud uživatel schválí využití placeného Windsor tarifu nebo změnu připojených účtů, ověřit opět data a navrhnout export výhradně do nového staging listu/úložiště. Naplánované exporty mohou přepisovat odpovídající řádky: nikdy nepoužívat hlavní list BT, CN nebo jiná chráněná data jako cíl. Realizovat deduplikaci a audit před následnou synchronizací.
6. Neměnit účty, tarif nebo data, neaktivovat placené integrace, nepublikovat. Stav: příprava, blokace přístupu.

