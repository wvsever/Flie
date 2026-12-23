# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 11.9,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 85f8d88495a317c1e77cb2837ce205e73eaac3e0"
 }
]
```

## lk-8c6b445d-f12e-4aad-af6e-d56410d2124f

- inputSha256: `74a67730b9c36fafebd398f40301e6b1114a44f7133033d0515455b72738e3ee`
- dependencyDigests: `{}`
- passages: brussels-waste-ordinance-2012/p-c4807afbed5de3b76dc71944 (context), brussels-waste-ordinance-2012/p-6851eea2764721a8d88cc797 (cited), brussels-waste-ordinance-2012/p-cb346d00e59f519d6c0ea120 (context), brussels-waste-ordinance-2012/p-75c0b581a9b93328a0154995 (context), brussels-waste-ordinance-2012/p-3b8f94cb458b2d0b28989772 (cited), brussels-waste-ordinance-2012/p-2df0c30a37aee0ecbe453c45 (context), brussels-brudalex-2016/p-7014d11d38f98b9a4337408a (cited), brussels-brudalex-2016/p-0c57958f912cae5e3441d6a4 (cited), brussels-brudalex-2016/p-887e64be3229d9eb1b766b4e (context), brussels-brudalex-2016/p-8d5c30a57414b56fb17ec0c0 (context), brussels-brudalex-2016/p-338f855cc5e11c0f08ac1a33 (cited), brussels-brudalex-2016/p-9c52a37bce94901285631853 (context), eu-waste-shipment-regulation-1013-2006/p-80fda6c2029a4e19f19df35c (context), eu-waste-shipment-regulation-1013-2006/p-1234cc0eedf213a5f7b1124c (cited), eu-waste-shipment-regulation-1013-2006/p-45dd7612e5682776c49a3f80 (context), eu-waste-shipment-regulation-2024-1157/p-5d08b7f2e8df18291425e34c (context), eu-waste-shipment-regulation-2024-1157/p-b0359583b6644b44de92a93e (cited), eu-waste-shipment-regulation-2024-1157/p-ce0337dd67a64af81d18d154 (cited), eu-waste-shipment-regulation-2024-1157/p-888e7ea9f33b2cd601a23d53 (context), eu-waste-shipment-regulation-2024-1157/p-ac33eb32f6e538fc939251cb (context), eu-waste-shipment-regulation-2024-1157/p-a78e2701c43b894d5a50e105 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-8c6b445d-f12e-4aad-af6e-d56410d2124f","kind":"obligation","title":"Brussels waste ordinance arts. 28 and 46: hazardous waste must be traceable from production to final destination; a traceability document must be issued on transfer and receipt of hazardous waste and accompany it during transport, with the data of annex I B of Regulation (EC) No 1013/2006; the Government may add data, set the model and retention period and extend the duty to non-hazardous non-household waste","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-waste-ordinance-2012","passageId":"p-6851eea2764721a8d88cc797","quote":"Een traceerbaarheidsdocument moet afgeleverd worden bij overdracht en ontvangst van gevaarlijke afvalstoffen en dient hen te vergezellen tijdens hun vervoer."},{"id":"e2","sourceId":"brussels-waste-ordinance-2012","passageId":"p-6851eea2764721a8d88cc797","quote":"Dit traceerbaarheidsdocument bevat de toepasselijke gegevens die voorgeschreven worden in bijlage I B van Verordening (EG) nr. 1013/2006."},{"id":"e3","sourceId":"brussels-waste-ordinance-2012","passageId":"p-6851eea2764721a8d88cc797","quote":"De Regering kan met name de bijkomende gegevens bepalen die het traceerbaarheidsdocument daarnaast dient te bevatten, alsook zijn model, zijn bewaartermijn, de gevallen waarin het aan [1 Leefmilieu Brussel]1 moet worden overgedragen en de overdrachtmodaliteiten."},{"id":"e4","sourceId":"brussels-waste-ordinance-2012","passageId":"p-6851eea2764721a8d88cc797","quote":"De Regering kan de in paragraaf 1 bedoelde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn."},{"id":"e5","sourceId":"brussels-waste-ordinance-2012","passageId":"p-3b8f94cb458b2d0b28989772","quote":"met inbegrip van maatregelen ter waarborging van de traceerbaarheid vanaf de productie tot aan de eindbestemming"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:\n1. samenstelling en fysische eigenschappen van de afvalstof;\n2. type en aantal verpakkingen;\n3. speciale instructies voor het vervoer indien van toepassing."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument."},{"id":"e9","sourceId":"brussels-brudalex-2016","passageId":"p-0c57958f912cae5e3441d6a4","quote":"In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit."},{"id":"e10","sourceId":"brussels-brudalex-2016","passageId":"p-7014d11d38f98b9a4337408a","quote":"De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming."},{"id":"e11","sourceId":"brussels-brudalex-2016","passageId":"p-338f855cc5e11c0f08ac1a33","quote":"vergezelt een voldoende ingevuld traceerbaarheidsdocument steeds het vervoer van afvalstoffen."},{"id":"e12","sourceId":"brussels-brudalex-2016","passageId":"p-338f855cc5e11c0f08ac1a33","quote":"Het traceerbaarheidsdocument, volledig ingevuld, is aanwezig in het vervoersmiddel of kan onmiddellijk ter beschikking gesteld worden van de overheden die belast zijn met het uitvoeren van controles."},{"id":"e13","sourceId":"brussels-brudalex-2016","passageId":"p-338f855cc5e11c0f08ac1a33","quote":"Het traceerbaarheidsdocument wordt ingevuld en ondertekend vóór het vervoer van de afvalstoffen aanvangt, door:\n- de afvalstoffenhouder die zijn eigen afvalstoffen vervoert of laat vervoeren, of\n- de inzamelaar, handelaar of makelaar."},{"id":"e14","sourceId":"eu-waste-shipment-regulation-1013-2006","passageId":"p-1234cc0eedf213a5f7b1124c","quote":"BIJLAGE I B\n[image: Image 5] Tekst van het beeld\nVervoersdocument voor grensoverschrijdende afvaloverbrengingen EU"},{"id":"e15","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-b0359583b6644b44de92a93e","quote":"1. Verordening (EG) nr. 1013/2006 wordt ingetrokken met ingang van 20 mei 2024.\n2. De bepalingen van Verordening (EG) nr. 1013/2006 blijven evenwel van toepassing tot en met 21 mei 2026, met uitzondering van:"},{"id":"e16","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-b0359583b6644b44de92a93e","quote":"8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII."},{"id":"e17","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-ce0337dd67a64af81d18d154","quote":"2. Zij is van toepassing met ingang van 21 mei 2026."},{"id":"e18","sourceId":"eu-waste-shipment-regulation-2024-1157","passageId":"p-a78e2701c43b894d5a50e105","quote":"Bijlage I A, I B en I C | Bijlage I A, I B en I C"}],"actor":{"text":"Whoever hands over or receives hazardous waste, such as a contractor handing hazardous demolition waste to a collector.","evidenceIds":["e1"]},"action":{"text":"A traceability document must be issued on transfer and receipt of hazardous waste and must accompany the waste during transport.","evidenceIds":["e1"]},"conditions":[{"text":"The document contains the applicable data required by annex I B of Regulation (EC) No 1013/2006; the Government may add data and set its model, retention period and when it must be sent to Brussels Environment.","evidenceIds":["e2","e3"]},{"text":"Production, collection, transport, storage and treatment of hazardous waste must include measures ensuring traceability from production to final destination.","evidenceIds":["e5"]},{"text":"Brudalex art. 1.4 sets the minimum data of the traceability document: nine items for any traceability document (§ 1) and, for hazardous waste, also the composition and physical properties of the waste, the type and number of packages and any special transport instructions (§ 2); an invoice carrying these data can serve as the document (§ 3).","evidenceIds":["e6","e7","e8"]},{"text":"Brudalex art. 1.5: a sufficiently completed traceability document always accompanies the transport of waste, apart from the cases of § 2; it is in the vehicle or immediately available to inspectors, and it is completed and signed before transport starts by the holder that transports or has its own waste transported, or by the collector, dealer or broker.","evidenceIds":["e11","e12","e13"]},{"text":"Annex I B of Regulation 1013/2006, to which art. 46 refers, is the movement document for transboundary shipments of waste. For a transboundary shipment Brudalex accepts the documents required by that regulation as the traceability document (art. 1.4, § 5).","evidenceIds":["e14","e9"]}],"exceptions":[{"text":"The Government may extend the duty to non-household non-hazardous waste. Brudalex does so: traceability under art. 46 is ensured by the traceability document, which has its own data list for non-hazardous waste; household waste is outside it until a permitted installation or undertaking accepts it (arts. 1.3 and 1.4, § 1).","evidenceIds":["e4","e10","e6"]}],"timing":[{"text":"Regulation 1013/2006 was repealed from 20 May 2024 but stayed applicable, with exceptions, until 21 May 2026; Regulation (EU) 2024/1157 applies from 21 May 2026, and references to the repealed regulation are read according to its correlation table, which matches annexes I A, I B and I C of the old regulation to annexes I A, I B and I C of the new one.","evidenceIds":["e15","e17","e16","e18"]}],"limitations":["Research package rq-66c1fdbe306dc206e4b53e2a2ff91a8a (batch P1-104). Source: Brussels ordinance of 14 June 2012 on waste, Dutch consolidated text (Justel) with amendments up to 18 February 2025 as archived; whether a later amendment changed the quoted wording on 9 December 2026 was not verified.","Read for the follow-up of 10 December 2026: Brudalex arts. 1.3 to 1.6 (archived Justel consolidation brussels-brudalex-2016, text updated to 13 February 2025), annex I B of Regulation 1013/2006 (eu-waste-shipment-regulation-1013-2006, as published in 2006, not consolidated; the form is image text in the copy) and arts. 85 and 86 and annex XIII of Regulation 2024/1157 (eu-waste-shipment-regulation-2024-1157). Annex I B of Regulation 2024/1157 is only images in the archived copy and was not read, so whether its fields differ from the 2006 form was not verified; art. 46 and Brudalex still name Regulation 1013/2006. The exemptions from carrying the document during transport (art. 1.5, § 2, for example a holder taking at most 500 kg of its own waste to a collection or treatment installation) were read but not detailed. Flie must not generate an official traceability document; it may at most keep a copy or the company's own data alongside it.","Research proposition only; no executable rule and not legal advice. Empty claim collections mean nothing was recorded, not that no further conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-961e32ba-885d-4f41-9116-372707b2af12

- inputSha256: `dddc96e8ea7ee99a97bc6a7fdeefd743e1afe3092c8c998fb1bd15b1dfecc8f0`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7bac1a1bcb0ae9756961a79f (context), brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (cited), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-961e32ba-885d-4f41-9116-372707b2af12","kind":"prohibition","title":"Brudalex art. 4.9.2 (in force from 1 August 2025): mixing batches of soil or recycled aggregates of different environmental quality, or with other materials, with the aim or result of making the mixed batch eligible for a use not allowed for the unmixed batches is prohibited; soils or aggregates may undergo physical, chemical or biological treatment to meet chapter 9","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef5ecd1f1d70991cfc21d3e0","quote":"Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef5ecd1f1d70991cfc21d3e0","quote":"§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-ef5ecd1f1d70991cfc21d3e0","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Anyone handling batches of excavated soil or recycled aggregates in the Brussels-Capital Region (earthworks contractor, soil treatment centre, client).","evidenceIds":["e1"]},"action":{"text":"Does not mix batches of different environmental quality, or with other materials, so that the mix qualifies for a use the separate batches would not.","evidenceIds":["e1"]},"exceptions":[{"text":"Physical, chemical or biological treatment to meet the chapter's conditions is allowed.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by the decree of 24 October 2024, in force on 1 August 2025.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","A batch (partij) is at most 5,000 tonnes of homogeneous environmental quality (art. 1.1, 50°, separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-9f6b910c-49be-439a-91a8-ada3ca35be7b

- inputSha256: `ebed26201cd62d5e66707fbcd7f477fc51af3ae24990b63db81f84aa1ac80af8`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-7dd31382994bb1b5a799163f (context), brussels-brudalex-2016/p-9ce88e7f7a492fa2aa7e3b95 (cited), brussels-brudalex-2016/p-4a925b773632311443dfadba (cited), brussels-brudalex-2016/p-5a1911a582d60d5db9e05b73 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f6b910c-49be-439a-91a8-ada3ca35be7b","kind":"definition","title":"Brudalex art. 5.3 § 1 (2016 amendment of the Brussels risk-activity list of 17 December 2009), rubric 47 row as printed: stores of non-hazardous waste not covered by other rubrics with a storage area above 2,000 m² (sub-rubric B, class 1B) are listed, but stores of non-hazardous inert waste are not considered risk activities","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9ce88e7f7a492fa2aa7e3b95","quote":"Art. 5.3. Wijziging van het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten\n§ 1. De rubrieken nr. 22, nr. 33, nr. 45, nr. 46, en nr. 103 van de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden respectievelijk vervangen door volgende rubrieken:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-4a925b773632311443dfadba","quote":"47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van de opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte:"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4a925b773632311443dfadba","quote":"Niet gevaarlijke afvalstoffen (opslagplaats) Worden niet als risicoactiviteiten beschouwd : de opslagplaatsen van niet gevaarlijke inerte afvalstoffen"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4a925b773632311443dfadba","quote":"B van meer dan 2000 m"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a store of non-hazardous waste in the Brussels-Capital Region (for example a contractor's depot for inert construction and demolition waste), and the holder of the land where it is run.","evidenceIds":["e2","e3"]},"action":{"text":"Determines whether the store is a risk activity under rubric 47 as printed in the art. 5.3 table.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Store of non-hazardous waste not covered by other rubrics; the row shows only sub-rubric B, storage area above 2,000 m².","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"Stores of non-hazardous inert waste are not considered risk activities.","evidenceIds":["e3"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Storage area above 2,000 m² (sub-rubric B).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.3 is an amending provision of the decree of 17 December 2009 listing risk activities under the Brussels soil ordinance; this record states the row as inserted in 2016. The consolidated risk-activity list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list.","Reading of the table: § 1 names rubrics 22, 33, 45, 46 and 103 as replaced, yet the replacement table also prints rows for rubrics 41.2 and 47; this record states the rubric 47 row as printed. The row shows only sub-rubric B, which suggests that smaller (class 2) stores of 100 to 2,000 m² are not on the risk list; the text does not say so in words and this record does not decide it. 'Inert' is not defined in the quoted row.","The consequences of a risk activity under the Brussels soil ordinance of 5 March 2009 (soil investigations at start, end or transfer) and the classification consequences under the environmental-permits ordinance are not read here.","LR5 improvement 2026-12-16: split from lk-0a5376fc-9b02-4ee0-884a-451e652c02c2 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined four independently amendable rows of the risk-activity list (rubrics 22, 45.3, 47 and 51); the MINOR CURRENCY finding is handled by keeping the list currency UNKNOWN (legalValidity.applicationUntil) and phrasing the title as the row inserted by art. 5.3. This record holds only the rubric 47 row.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e5"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e5","e6"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.3 only amended the Brussels Government decree of 17 December 2009 listing risk activities (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0a5376fc-9b02-4ee0-884a-451e652c02c2","evidenceIds":["e1","e3"],"note":"Atomic successor: rubric 47 row of the risk-activity list as printed in the Brudalex art. 5.3 § 1 table."}]}
```

## lk-a3e9bd53-e4d7-4502-be54-3908c44683f1

- inputSha256: `7fcb96a53b1c97c2b0bd9eb54327b46e21ab160b44809b1e3354b825d2cea66e`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-6b51ba7687993a64173090cb (context), brussels-brudalex-2016/p-c875d6dc755d0f76a6fa7af6 (cited), brussels-brudalex-2016/p-e0ae56c2d3660ab939ebfab0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a3e9bd53-e4d7-4502-be54-3908c44683f1","kind":"obligation","title":"Brudalex art. 3.1.1 (registration, version of 23 June 2022): a person acting as carrier of waste, or as collector, dealer or broker of non-hazardous waste, registers under the environmental-permits ordinance and title III; a waste producer carrying its own waste to an accessory collection facility of art. 3.5.15, or carrying its own waste in a quantity not exceeding 500 kg, need not register as carrier; holders of a permit for a non-hazardous waste collection or treatment facility and operators of an art. 3.5.15 facility need not register for collection on their own site","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-c875d6dc755d0f76a6fa7af6","quote":"§ 1. Laat zich registreren volgens de voorwaarden van de ordonnantie milieuvergunningen en de voorwaarden van de huidige titel, de persoon die activiteiten uitoefent als:\n1° vervoerder van afvalstoffen, met uitzondering van:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-c875d6dc755d0f76a6fa7af6","quote":"a) de afvalstoffenproducent die zijn eigen afvalstoffen vervoert naar een inzamelinrichting zoals omschreven in artikel 3.5.15. of;\nb) de afvalstoffenproducent die zijn eigen afvalstoffen vervoert voor zover de hoeveelheid niet groter is dan 500 kg;\n2° inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-c875d6dc755d0f76a6fa7af6","quote":"§ 2. Is niet onderworpen aan de registratie voor de inzamelactiviteit die plaats vindt op zijn site:\n1° de houder van een milieuvergunning voor een inzamel- en/of een verwerkingsinrichting van niet gevaarlijke afvalstoffen;\n2° de uitbater van een inzamelinrichting vallend onder artikel 3.5.15 ]1."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-c875d6dc755d0f76a6fa7af6","quote":"(1)<BESL 2022-06-23/14, art. 1.16, 005; Inwerkingtreding : 08-08-2022>"}],"actor":{"text":"A person transporting waste in the Brussels-Capital Region, or collecting, dealing in or brokering non-hazardous waste; for example a contractor carrying construction and demolition waste.","evidenceIds":["e1","e2"]},"action":{"text":"Registers under the environmental-permits ordinance and the conditions of Brudalex title III before carrying waste or acting as collector, dealer or broker of non-hazardous waste.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A waste producer carrying its own waste to an accessory collection facility of art. 3.5.15 does not register as carrier.","evidenceIds":["e2"]},{"text":"A waste producer carrying its own waste does not register as carrier as long as the quantity is not more than 500 kg.","evidenceIds":["e2"]},{"text":"A holder of an environmental permit for a non-hazardous waste collection and/or treatment facility, and the operator of an art. 3.5.15 facility, need not register for collection taking place on their own site.","evidenceIds":["e3"]}],"timing":[{"text":"Wording replaced by the decree of 23 June 2022, in force on 8 August 2022.","evidenceIds":["e4"]}],"quantities":[{"text":"Own waste of not more than 500 kg (the passage does not say whether per transport).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether this wording is in force on 9 December 2026 was not verified.","Collectors, dealers and brokers of hazardous waste fall under chapter 2 of title III (approval and insurance, art. 3.2.8), not read in full; the 500 kg threshold is read as applying to each transport, which the text does not state.","Arts. 3.1.2 to 3.1.6 (same archived source) were read for the second opinion and are not quoted: art. 3.1.2 requires approval (erkenning) for collectors, dealers and brokers of hazardous waste; the applicant conditions of art. 3.1.3 (registration in the Crossroads Bank for Enterprises, no relevant conviction in the last ten years) do not apply to carriers; the application uses the Bruxelles Environnement form (art. 3.1.4). The procedure in the permits ordinance was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c

- inputSha256: `6c0da298db0b58a47221c18e648bb2c515ea8a4e71de735155b853791abbc2ee`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9ce88e7f7a492fa2aa7e3b95 (context), brussels-brudalex-2016/p-4a925b773632311443dfadba (cited), brussels-brudalex-2016/p-5a1911a582d60d5db9e05b73 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c","kind":"definition","title":"Brudalex art. 5.3 § 2 (2016 amendment of the Brussels risk-activity list of 17 December 2009), rubric 51 as added: waste collection installations, including the storage of that waste and except installations under rubrics 44 and 220, with a capacity above 1,000 and up to 100,000 t/year (sub-rubric B, class 1B) are listed, but collection installations exclusively for non-hazardous waste, household waste or waste electrical and electronic equipment are not considered risk activities","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-4a925b773632311443dfadba","quote":"§ 2. De volgende rubriek wordt toegevoegd in de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-4a925b773632311443dfadba","quote":"51 Inzamelinrichting van afvalstoffen, met inbegrip van de opslag van deze afvalstoffen en met uitzondering van inrichtingen die onder rubrieken 44 en 220 vallen, met een capaciteit:"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4a925b773632311443dfadba","quote":"Worden niet als risicoactiviteiten beschouwd: de inzamelinrichting uitsluitend bestemd voor niet gevaarlijke afvalstoffen, huishoudelijke afvalstoffen of afgedankte elektrische en elektronische apparatuur"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-4a925b773632311443dfadba","quote":"B van meer dan 1000 tot en met 100.000 t/jaar"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a waste collection installation in the Brussels-Capital Region (for example a contractor's container park collecting construction waste from third parties), and the holder of the land where it is run.","evidenceIds":["e2","e3"]},"action":{"text":"Determines whether the collection installation is a risk activity under rubric 51, added to the list by Brudalex art. 5.3 § 2.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Waste collection installation, including storage of the collected waste, not under rubrics 44 or 220; the row shows only sub-rubric B, above 1,000 and up to 100,000 t/year.","evidenceIds":["e2","e4"]}],"exceptions":[{"text":"Collection installations exclusively for non-hazardous waste, household waste or waste electrical and electronic equipment are not considered risk activities.","evidenceIds":["e3"]}],"timing":[{"text":"Added by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Above 1,000 and up to 100,000 t/year (sub-rubric B).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.3 § 2 is an amending provision (adding a rubric) of the decree of 17 December 2009 listing risk activities under the Brussels soil ordinance; this record states the row as inserted in 2016. The consolidated risk-activity list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list.","Reading of the table: the row shows only sub-rubric B, which suggests that smaller (class 2) collection installations up to 1,000 t/year are not on the risk list; the text does not say so in words and this record does not decide it. Rubrics 44 (sorting and preparation for reuse) and 220 are excluded from rubric 51 and not read here.","The consequences of a risk activity under the Brussels soil ordinance of 5 March 2009 (soil investigations at start, end or transfer) and the classification consequences under the environmental-permits ordinance are not read here.","LR5 improvement 2026-12-16: split from lk-0a5376fc-9b02-4ee0-884a-451e652c02c2 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined four independently amendable rows of the risk-activity list (rubrics 22, 45.3, 47 and 51); the MINOR CURRENCY finding is handled by keeping the list currency UNKNOWN (legalValidity.applicationUntil) and phrasing the title as the row inserted by art. 5.3. This record holds only the rubric 51 row.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e5"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e5","e6"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.3 only amended the Brussels Government decree of 17 December 2009 listing risk activities (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0a5376fc-9b02-4ee0-884a-451e652c02c2","evidenceIds":["e1","e3"],"note":"Atomic successor: rubric 51 row added to the risk-activity list by Brudalex art. 5.3 § 2."}]}
```

## lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df

- inputSha256: `c4eb0600486cc925cefd181e5b3e6513012ae87b1e9435fa3d2bd1ab7968fb3a`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9579f9329d1047f194dfcd99 (context), brussels-brudalex-2016/p-fa382d4d313919620bff90c8 (cited), brussels-brudalex-2016/p-895a0d6ef656bb76996426f5 (context), brussels-brudalex-2016/p-22d6367c346d1230dc2b645c (context), brussels-brudalex-2016/p-d8133f9b5bb48f3aa4ca2009 (cited), brussels-brudalex-2016/p-9e1b1028128622acbb289bf6 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df","kind":"threshold","title":"Brudalex art. 5.1 § 1 (2016 replacement of rubrics of the Brussels classified-installations list of 4 March 1999), rubric 51 as inserted: a waste collection installation, including storage of that waste and except installations under rubrics 44 and 220, is class 2 up to 1,000 t/year and class 1B above 1,000 and up to 100,000 t/year","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen\n§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-d8133f9b5bb48f3aa4ca2009","quote":"51 Inzamelinrichting van afvalstoffen, met inbegrip van de opslag van deze afvalstoffen en met uitzondering van de inrichtingen die onder rubrieken 44 en 220 vallen, met een capaciteit: Installations de collecte de déchets, y compris le dépôt de ces déchets et à l'exception des installations reprises aux rubriques 44 et 220, d'une capacité : Déchets (collecte)\nAfvalstoffen (inzameling)\nA tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2\nB van meer dan 1000 tot en met 100.000 t/jaar B supérieure à 1000 et jusqu' à 100.000 t/an 1B"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a waste collection installation in the Brussels-Capital Region (for example a contractor's container park collecting waste from third parties).","evidenceIds":["e2"]},"action":{"text":"Treats the installation as a classified installation of class 2 (up to 1,000 t/year) or class 1B (above 1,000 and up to 100,000 t/year).","evidenceIds":["e2"]},"conditions":[{"text":"Waste collection installation including storage: sub-rubric A up to 1,000 t/year class 2; sub-rubric B above 1,000 and up to 100,000 t/year class 1B.","evidenceIds":["e2"]}],"exceptions":[{"text":"Installations under rubrics 44 (sorting and preparation for reuse) and 220 are excluded.","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e3","e4"]}],"quantities":[{"text":"1,000 t/year and 100,000 t/year.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.1 is an amending provision: it replaced rubrics of the annex to the Brussels Government decree of 4 March 1999 listing classified installations of classes IB, IC, ID, II and III under art. 4 of the environmental-permits ordinance of 5 June 1997; this record states the row as inserted in 2016. The consolidated classification list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list. The permit or declaration consequences of each class (permits ordinance of 5 June 1997) are not read here.","Above 100,000 t/year the row sets no class; this record does not decide that case. Whether a temporary store or installation on a building or demolition worksite is a separate classified installation or part of the rubric 28 worksite (which includes installations of other rubrics, with listed exceptions; see lk-51093f40-687c-4f16-88f8-18d92426e728) is not resolved.","LR5 improvement 2026-12-16: split from lk-38f9f27b-e868-4e46-a059-01a3750168f8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined the classification rows of several independently amendable rubrics (22, 45.1, 47, 48, 51); the MINOR CURRENCY finding (reviewer b) is handled by keeping the list currency UNKNOWN and phrasing the title as the row inserted by art. 5.1. Values re-checked against the art. 5.1 table. This record holds only row 51.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e3"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e3","e4"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.1 only amended the Brussels Government decree of 4 March 1999 listing classified installations (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-38f9f27b-e868-4e46-a059-01a3750168f8","evidenceIds":["e1","e2"],"note":"Atomic successor: rubric 51 (waste collection installations) of the classification list as inserted by Brudalex art. 5.1 § 1."}]}
```

## lk-af2562de-94e3-4296-9389-7013a199709a

- inputSha256: `840c4bff05bea3220bc19d0904c3d5d0a97a9f55e4493e05284524aef9982a3b`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (context), brussels-brudalex-2016/p-9479798557988f5e681afbaa (cited), brussels-brudalex-2016/p-96bfe3910bfccad5f3425b61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-af2562de-94e3-4296-9389-7013a199709a","kind":"threshold","title":"Brudalex art. 4.8.7 (future law from 13 August 2027, quality of recycled aggregates): mixing a batch of recycled aggregates with waste or better-quality materials to meet the quality conditions is prohibited; each batch meets the leaching limits for heavy metals (no leaching test needed if the total concentration meets the annex 22 limit) and the other annex 22 limits, specific PAH limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand (exempt from the mineral-oil total limit), residential-zone intervention values of the soil ordinance for suspected contaminants not in annex 22, and at most 5.0 cm³/kg dry matter floating, 1.0% non-floating and 2.0% glass physical contaminants; aggregates in direct contact with groundwater meet the soil ordinance's remediation standards instead","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"Art. 4.8.7.TOEKOMSTIG_RECHT.\n[1 Kwaliteit\n§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:\n1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;\n2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;\n3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;\n4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;\n5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:\na. vlottende verontreinigingen: 5,0 cm3/kg droge stof;\nb. niet-vlottende verontreinigingen: 1,0 % (massa/massa);\nc. glas: 2,0 % (massa/massa)."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-9479798557988f5e681afbaa","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"}],"actor":{"text":"Producer (crusher operator) of a batch of recycled aggregates for use in the Brussels-Capital Region.","evidenceIds":["e2"]},"action":{"text":"Ensures that each batch meets the cumulative quality conditions without mixing it with waste or better-quality materials to reach them.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Heavy metals meet the leaching limits of annex 22 (no leaching test if the total concentration meets the annex limit); other contaminants are below annex 22 limits; PAH-specific limits for asphalt granulate, recycled bituminous granulate and asphalt screening sand, which need not meet the mineral-oil total limit; suspected or known contaminants not in annex 22 meet the residential-zone intervention values of the soil ordinance.","evidenceIds":["e2"]}],"exceptions":[{"text":"Aggregates used in direct contact with groundwater meet the soil ordinance's remediation standards instead of § 2, points 1-4.","evidenceIds":["e3"]}],"timing":[{"text":"Future law (TOEKOMSTIG_RECHT), in force from 13 August 2027.","evidenceIds":["e1","e4"]}],"quantities":[{"text":"Physical contaminants at most: floating 5.0 cm³/kg dry matter; non-floating 1.0% (mass/mass); glass 2.0% (mass/mass).","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Future law: applies from 13 August 2027, not on 9 December 2026. Annex 22 (limit values) was not read; the minister may adapt it by ministerial decree (§ 4).","Point 4 contains an editing artefact in the archived text ('op basis; vervangen door, van eerdere onderzoeken'); the reading here follows the evident sense.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9

- inputSha256: `674ffaca8b2df377e029e979f01c433bf861f05a89d6e65f8d567a8c1cbd2e2c`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ef5ecd1f1d70991cfc21d3e0 (context), brussels-brudalex-2016/p-ef9d29db7e7167192a2b30fb (cited), brussels-brudalex-2016/p-7b1bebdb0842629d66cd451d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9","kind":"obligation","title":"Brudalex art. 4.9.3 (in force from 1 August 2025): an irregularity under chapter 9 found by a soil-pollution expert is reported within five working days to a registered soil management organisation, which reports irregularities it finds within five working days to Bruxelles Environnement; where soils or recycled aggregates are used in or on the soil contrary to chapter 9, the parcel is entered in category 0 of the soil-status inventory (unless already in category 4) and the material is removed under the soil ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"Art. 4.9.3. [1 § 1. Een door een bodemverontreinigings-deskundige vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan een geregistreerde beheerorganisatie.\nEen door een geregistreerde beheerorganisatie vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan Leefmilieu Brussel."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"§ 2. Indien gronden of gerecycleerde granulaten in of op de bodem gebruikt worden in tegenstrijd met de bepalingen van dit hoofdstuk, wordt het betrokken perceel ingeschreven in categorie 0 van de inventaris van de bodemtoestand, tenzij het reeds ingeschreven is in categorie 4.\nHet verwijderen van deze gronden of gerecycleerde granulaten gebeurt overeenkomstig de bepalingen van de ordonnantie bodem.]1"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-ef9d29db7e7167192a2b30fb","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>"}],"actor":{"text":"Soil-pollution experts and registered soil management organisations; the consequence in § 2 falls on the parcel where soil or aggregates were wrongly used.","evidenceIds":["e1","e2"]},"action":{"text":"Report irregularities under chapter 9 within five working days (expert to the management organisation, organisation to Bruxelles Environnement).","evidenceIds":["e1"]},"conditions":[{"text":"Unlawful use in or on the soil leads to entry of the parcel in category 0 of the soil-status inventory, unless already in category 4, and removal of the material under the soil ordinance.","evidenceIds":["e2"]}],"timing":[{"text":"Five working days for each report; in force from 1 August 2025.","evidenceIds":["e1","e3"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Chapter 9 of title IV (soils and recycled aggregates used in or on the soil) was inserted by the decree of 24 October 2024, art. 3, in force on 1 August 2025 per the archived notes. Whether this wording is in force unchanged on 9 December 2026 was not verified.","The legal effects of category 0 under the soil ordinance (for example investigation duties on sale or permit) were not read here; who pays for removal is not stated in the passage.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-b464250a-40bc-47bb-9e3a-7333517e24bd

- inputSha256: `05e742a316d6da1b5d5ec8dc52e7a3b24725d803a50d3676024724eb4f0f22ac`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-9579f9329d1047f194dfcd99 (context), brussels-brudalex-2016/p-fa382d4d313919620bff90c8 (cited), brussels-brudalex-2016/p-895a0d6ef656bb76996426f5 (context), brussels-brudalex-2016/p-22d6367c346d1230dc2b645c (cited), brussels-brudalex-2016/p-d8133f9b5bb48f3aa4ca2009 (context), brussels-brudalex-2016/p-09ba135e98446bd488384955 (context), brussels-brudalex-2016/p-4dfcdd07287c93158e825a6c (cited), brussels-brudalex-2016/p-e7ba63b6da01b9ecd1bc4f86 (context), brussels-brudalex-2016/p-59896b1a2d4b984ec4b76cdc (context), brussels-brudalex-2016/p-399537f03865a96254ff067e (cited), brussels-brudalex-2016/p-231e5160194f169022a34734 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b464250a-40bc-47bb-9e3a-7333517e24bd","kind":"threshold","title":"Brudalex art. 5.1 § 1 (2016 replacement of rubrics of the Brussels classified-installations list of 4 March 1999), rubric 45.1 as inserted: a store of hazardous waste not covered by other rubrics is class 2 for a total storage area from 1 to 5 m² and class 1B above 5 m²","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-fa382d4d313919620bff90c8","quote":"Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen\n§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-22d6367c346d1230dc2b645c","quote":"45.1 Opslagplaatsen voor gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets dangereux (dépôt) Gevaarlijke afvalstoffen (opslag)\nA van 1 tot en met 5 m A comprise entre 1 et 5 m 2\nB van meer dan 5 m B supérieure à 5 m 1B"},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-4dfcdd07287c93158e825a6c","quote":"Publicatie: 13 januari 2017\nNummer: 2016031801\nbladzijde: 1806\nDossiernummer: 2016-12-01/33\nInwerkingtreding : 23 januari 2017"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-399537f03865a96254ff067e","quote":"Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad."}],"actor":{"text":"Operator of a store of hazardous waste in the Brussels-Capital Region (for example a contractor's depot keeping hazardous construction waste), and only where no other rubric covers the store.","evidenceIds":["e2"]},"action":{"text":"Treats the store as a classified installation of class 2 (1 to 5 m²) or class 1B (above 5 m²).","evidenceIds":["e2"]},"conditions":[{"text":"Store of hazardous waste not covered by other rubrics: sub-rubric A from 1 to 5 m² class 2; sub-rubric B above 5 m² class 1B.","evidenceIds":["e2"]}],"exceptions":[{"text":"Stores covered by other rubrics are excluded (for example liquid hazardous waste, rubrics 45.2 and 45.3, and WEEE, rubric 45.4, in the same table).","evidenceIds":["e2"]}],"timing":[{"text":"Inserted by Brudalex, in force from 23 January 2017 (ten days after publication on 13 January 2017).","evidenceIds":["e3","e4"]}],"quantities":[{"text":"1 m² and 5 m² total storage area.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 5.1 is an amending provision: it replaced rubrics of the annex to the Brussels Government decree of 4 March 1999 listing classified installations of classes IB, IC, ID, II and III under art. 4 of the environmental-permits ordinance of 5 June 1997; this record states the row as inserted in 2016. The consolidated classification list is not archived; whether the row still reads so on 16 December 2026 is UNKNOWN, and the record does not present it as the current list. The permit or declaration consequences of each class (permits ordinance of 5 June 1997) are not read here.","Whether a temporary store or installation on a building or demolition worksite is a separate classified installation or part of the rubric 28 worksite (which includes installations of other rubrics, with listed exceptions; see lk-51093f40-687c-4f16-88f8-18d92426e728) is not resolved.","LR5 improvement 2026-12-16: split from lk-38f9f27b-e868-4e46-a059-01a3750168f8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a and -b, finding f1 ATOMICITY) found that it joined the classification rows of several independently amendable rubrics (22, 45.1, 47, 48, 51); the MINOR CURRENCY finding (reviewer b) is handled by keeping the list currency UNKNOWN and phrasing the title as the row inserted by art. 5.1. Values re-checked against the art. 5.1 table. This record holds only row 45.1.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"publication":{"status":"KNOWN","value":"2017-01-13","evidenceIds":["e3"],"note":"Justel header: published 13 January 2017."},"entryIntoForce":{"status":"KNOWN","value":"2017-01-23","evidenceIds":["e3","e4"],"note":"Art. 5.7 § 1: in force ten days after publication; Justel gives 23 January 2017."},"applicationUntil":{"status":"UNKNOWN","note":"Art. 5.1 only amended the Brussels Government decree of 4 March 1999 listing classified installations (consolidated list); the consolidated list is not archived, so whether this row still reads so on 16 December 2026, or was amended or replaced, is unknown."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-38f9f27b-e868-4e46-a059-01a3750168f8","evidenceIds":["e1","e2"],"note":"Atomic successor: rubric 45.1 (hazardous-waste stores) of the classification list as inserted by Brudalex art. 5.1 § 1."}]}
```

## lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa

- inputSha256: `6b31a990cf78117c70020c98f3dbc953a134229b2e9b4abce9e7fb251ecacce1`
- dependencyDigests: `{}`
- passages: brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","kind":"obligation","title":"Brudalex art. 4.8.1 (recycled aggregates, inserted by the decree of 24 October 2024): chapter 8 covers recycled aggregates used durably either bound in another material by a binder that prevents mixing with and leaching to soil or groundwater, or unbound without mixing with the soil, in which case they must cause no soil or groundwater pollution, not contact run-off or groundwater, stay clearly distinguishable and separately removable, have a stabilising or load-bearing function, and have a functional thickness justified in the planning or environmental permit application or standard specifications; other applications need a written request to Bruxelles Environnement (30 days to decide); temporary use on a worksite is allowed if the aggregates meet sections 4 and 5, the use is functionally necessary and described in the permit or worksite authorisation application, lasts at most three non-renewable years and the aggregates are fully removed at the end","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:\n1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;\n2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;\n3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;\n4. ze hebben een stabiliserende of dragende functie voor de constructie;\n5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;\n6. deze voorwaarden worden vermeld in het typebestek indien aanwezig."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:\n1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;\n2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;\n3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;\n4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden."}],"actor":{"text":"Producers and users of recycled aggregates in the Brussels-Capital Region: crusher operators, contractors, designers and clients applying recycled aggregates in a construction.","evidenceIds":["e1"]},"action":{"text":"Use recycled aggregates durably only bound in another material or unbound under the § 3 conditions, ask Bruxelles Environnement in writing for any other application, and keep temporary worksite use within the § 5 limits.","evidenceIds":["e1","e3","e4","e5"]},"conditions":[{"text":"Bound use: the binder prevents the aggregates from mixing with and leaching to soil or groundwater, and the binder itself does not mix or leach.","evidenceIds":["e2"]},{"text":"Unbound use (cumulative): no soil or groundwater pollution; no contact with run-off or groundwater, the paving or cover sheds water away; clearly distinguishable and separately removable when the function ends; stabilising or load-bearing function for the construction; functional thickness justified in the planning or environmental permit application or standard specifications; conditions stated in the standard specifications if any.","evidenceIds":["e3"]},{"text":"Temporary worksite use: the aggregates meet sections 4 and 5 of the chapter; the use is functionally necessary and clearly described in the planning permit, environmental permit or worksite authorisation application; limited to the worksite's duration and at most three years.","evidenceIds":["e5"]}],"exceptions":[{"text":"Another application is possible on a written request to Bruxelles Environnement with a detailed description and a justification that it causes no soil or groundwater pollution.","evidenceIds":["e4"]}],"timing":[{"text":"Bruxelles Environnement decides on a request for another application within 30 days.","evidenceIds":["e4"]},{"text":"Temporary worksite use for at most three years, not renewable; full removal at the end of the worksite and at the latest three years after placing.","evidenceIds":["e5"]}],"quantities":[{"text":"Maximum three years of temporary use.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Art. 4.8.1 was inserted by the decree of 24 October 2024 (art. 2); the note after the article in the archive reads 'Inwerkingtreding : 01-08-2025' (block after the passage, not quoted), while other parts of chapter 8 (for example arts. 4.8.4, 4.8.7, 4.8.8) are future law from 13 August 2027. Whether art. 4.8.1 is in force on 9 December 2026 was not verified against the Moniteur.","§ 6 (aggregates used under chapter 9) and § 7 (titles I and III apply) are not covered; sections 4 and 5 of chapter 8 were only partly read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-waste-ordinance-2012 p-c4807afbed5de3b76dc71944 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 45.§ 1. Worden geacht een afvalstoffenregister bij te houden :
1° de personen die afvalverwerkingsactiviteiten verrichten;
2° de producenten van gevaarlijke afvalstoffen;
3° de inzamelaars van gevaarlijke afvalstoffen;
4° de vervoerders van gevaarlijke afvalstoffen;
5° de handelaars in gevaarlijke afvalstoffen;
6° de makelaars in gevaarlijke afvalstoffen;
7° de personen die de Regering aanduidt.
§ 2. [2 Het register vermeldt in chronologische volgorde minstens de volgende elementen :
1° de hoeveelheid, aard, oorsprong van die afvalstoffen en de hoeveelheid producten en materialen die verkregen zijn door voorbereiding voor hergebruik, recycling of andere handelingen voor nuttige toepassing, en
2° voor zover van toepassing, bestemming, inzamelingsfrequentie, wijze van vervoer en geplande methode van verwerking van die afvalstoffen.]2
De Regering bepaalt het model van het register en kan voorzien dat het nog bijkomende informatie dient te bevatten.
§ 3. De gegevens van het register worden minstens vijf jaar lang bijgehouden.
De bewijsstukken omtrent het beheer van de afvalstoffen worden op verzoek van de bevoegde overheid of van een voorgaande houder overgelegd [2 via de krachtens paragraaf 6 op te zetten elektronische registers waar passend,]2.
§ 4. De Regering kan de modaliteiten en de regelmaat van de bezorging van alle of een deel van de gegevens van het register aan [1 Leefmilieu Brussel]1 bepalen.
§ 5. De Regering kan de bij paragraaf 1 tot 4 beoogde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn.
[2 § 6. De Regering zet een elektronisch register of gecoördineerde registers op om de gegevens over de in paragraaf 2 bedoelde gevaarlijke afvalstoffen te registreren, voor het Brussels Hoofdstedelijk Gewest. De Regering kan dergelijke registers voor andere afvalstromen opzetten, met name die afvalstromen waarvoor doelstellingen in de wetgevingshandelingen van de Unie zijn vastgesteld. De Regering maakt gebruik van de gegevens over afval die worden gerapporteerd door de industriële exploitanten in het Europees register inzake de uitstoot en overbrenging van verontreinigende stoffen, dat is ingesteld bij Verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad.]2
----------
(1)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
(2)<ORD 2021-05-06/01, art. 25, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-waste-ordinance-2012 p-6851eea2764721a8d88cc797 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 46.§ 1. Een traceerbaarheidsdocument moet afgeleverd worden bij overdracht en ontvangst van gevaarlijke afvalstoffen en dient hen te vergezellen tijdens hun vervoer. Dit traceerbaarheidsdocument bevat de toepasselijke gegevens die voorgeschreven worden in bijlage I B van Verordening (EG) nr. 1013/2006.
De Regering kan met name de bijkomende gegevens bepalen die het traceerbaarheidsdocument daarnaast dient te bevatten, alsook zijn model, zijn bewaartermijn, de gevallen waarin het aan [1 Leefmilieu Brussel]1 moet worden overgedragen en de overdrachtmodaliteiten.
§ 2. De Regering kan de in paragraaf 1 bedoelde verplichtingen uitbreiden tot niet-huishoudelijke afvalstoffen die geen gevaarlijke afvalstoffen zijn.
----------
(1)<ORD 2018-05-03/03, art. 3, 007; Inwerkingtreding : 24-05-2018>
Afdeling 2. - Opsporing en vaststelling van de misdrijven
```

### brussels-waste-ordinance-2012 p-cb346d00e59f519d6c0ea120 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 47. § 1. In overeenstemming met de bepalingen van hoofdstuk II van de ordonnantie van 25 maart 1999, worden aan passende periodieke inspecties onderworpen :
1° de producenten van gevaarlijke afvalstoffen en hun inrichtingen;
2° de personen die afvalverwerkingsactiviteiten verrichten en hun inrichtingen;
3° de inzamelaars en hun inrichtingen;
4° de vervoerders en hun inrichtingen;
5° de handelaars en hun inrichtingen;
6° de makelaars en hun inrichtingen;
7° de inrichtingen of de personen die de Regering aanduidt.
§ 2. - De inspecties betreffende inzamelings- en vervoershandelingen hebben met name betrekking op de oorsprong, de aard, de samenstelling, de hoeveelheid en de bestemming van de ingezamelde en vervoerde afvalstoffen.
Afdeling 3. - Strafrechtelijke sancties
```

### brussels-waste-ordinance-2012 p-75c0b581a9b93328a0154995 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 27. De Regering kan :
1° bepaalde categorieën van afvalstoffen wegens hun aard, hun samenstelling, hun oorsprong, hun hoeveelheid en hun wijze van beheer aan bepaalde bijzondere voorschriften onderwerpen;
2° het vervoer van afvalstoffen reglementeren;
3° de regels en technieken van afvalpreventie en -beheer reglementeren;
4° voorafgaande voorwaarden en verplichtingen inherent aan de afvalbeheeroperaties bepalen.
Afdeling 2. - Bepalingen eigen aan bepaalde categorieën van afvalstoffen
Onderafdeling 1. - Gevaarlijke afvalstoffen
```

### brussels-waste-ordinance-2012 p-3b8f94cb458b2d0b28989772 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 28. De productie, de inzameling en het vervoer van gevaarlijk afval, alsmede de opslag en verwerking ervan, moet plaatsvinden onder omstandigheden waarbij bescherming van het milieu en de menselijke gezondheid wordt geboden met inachtneming van de bepalingen van artikel 17, met inbegrip van maatregelen ter waarborging van de traceerbaarheid vanaf de productie tot aan de eindbestemming en toezicht op gevaarlijke afvalstoffen ter voldoening aan de vereisten van hoofdstuk 9.
```

### brussels-waste-ordinance-2012 p-2df0c30a37aee0ecbe453c45 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 29.§ 1. Het is verboden om gevaarlijke afvalstoffen te mengen met andere categorieën gevaarlijke afvalstoffen alsook met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan.
[1 Indien gevaarlijke afvalstoffen in strijd met dit artikel op onrechtmatige wijze gemengd zijn, moet er een scheiding uitgevoerd worden, onverminderd artikel 50, wanneer dat technisch haalbaar is en noodzakelijk om te voldoen aan artikel 17.
Wanneer er geen scheiding vereist is op grond van het tweede lid, moet het gemengd afval verwerkt worden in een faciliteit die beschikt over een vergunning overeenkomstig artikel 37 om dat mengsel te verwerken.]1
§ 2. In afwijking van paragraaf 1, eerste lid, kan toegestaan worden dat er wordt gemengd, op voorwaarde dat :
1° het mengen in overeenstemming met de in de milieuvergunning of aangifte bepaalde voorwaarden gebeurt;
2° de bepalingen van artikel 17 worden nageleefd en de negatieve gevolgen van het afvalbeheer op de menselijke gezondheid en het milieu niet worden vergroot;
3° de handeling in kwestie in overeenstemming is met de beste beschikbare technieken; en
4° het mengen tot doel heeft om de veiligheid van de nuttige toepassing of verwijdering te verbeteren.
----------
(1)<ORD 2021-05-06/01, art. 18, 008; Inwerkingtreding : 22-05-2021>
```

### brussels-brudalex-2016 p-7014d11d38f98b9a4337408a (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 1.3. De traceerbaarheid van afvalstoffen in de zin van artikel 46 van de ordonnantie afvalstoffen wordt gegarandeerd door het traceerbaarheidsdocument. Deze traceerbaarheid is niet van toepassing voor afvalstoffen afkomstig van huishoudens totdat deze worden aanvaard voor inzameling, verwijdering of nuttige toepassing door een vergunde installatie of onderneming.
```

### brussels-brudalex-2016 p-0c57958f912cae5e3441d6a4 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 1.4.Traceerbaarheidsdocument
§ 1. Het traceerbaarheidsdocument voor niet gevaarlijke afvalstoffen bevat minstens de volgende gegevens:
1. datum van vervoer, afgifte of indien van toepassing de frequentie van ophaling;
2. naam, adres en ondernemingsnummer van de afvalstoffenhouder en het adres van inontvangstneming van de afvalstoffen, indien verschillend;
3. naam, adres en registratie- of erkenningsnummer van de inzamelaar, handelaar of makelaar, indien van toepassing;
4. naam, adres en registratienummer van de vervoerder(s), indien van toepassing;
5. naam, ondernemingsnummer en adres van de uitbatingszetel van de onderneming waar de afvalstoffen worden afgegeven;
6. aard van de verwerking in overeenstemming met de in bijlagen 1 en 2 van de ordonnantie afvalstoffen opgenomen lijsten (D- of R-code);
7. hoeveelheid in ton, kg, mü of indien van toepassing de verzamelstaat van de opgehaalde hoeveelheden;
8. omschrijving van de afvalstoffen;
9. de code van de afvalstoffenlijst.
§ 2. Aanvullend bij de gegevens van § 1, bevat het traceerbaarheidsdocument voor gevaarlijke afvalstoffen de volgende gegevens:
1. samenstelling en fysische eigenschappen van de afvalstof;
2. type en aantal verpakkingen;
3. speciale instructies voor het vervoer indien van toepassing.
§ 3. De factuur die de gegevens van vorige paragrafen 1 en 2 bevat, kan gelden als traceerbaarheidsdocument.
§ 4. Het Instituut kan een model van het traceerbaarheidsdocument ter beschikking stellen aan het publiek.
[1 § 5. 1. In het geval van een grensoverschrijdende overbrenging van afvalstoffen zoals bedoeld in de Verordening (EG) nr. 1013/2006 gelden de door deze verordening opgelegde documenten als traceerbaarheidsdocument in de zin van dit besluit.
2. In het geval van een overbrenging van dierlijke bijproducten, met uitzondering van keukenafval en etensresten van categorie 3, geldt het handelsdocument zoals bedoeld in bijlage VIII, hoofdstuk III, punt 6 van de Verordening (EU) nr. 142/2011 als traceerbaarheidsdocument in de zin van dit besluit.]1
[2 § 6. In afwijking van de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gerecycleerde granulaten met een beoogd gebruik niet in of op de bodem, de gegevens vermeld in de conformiteitsverklaring zoals vastgelegd in artikelen 4.8.15 en 4.8.16 van huidig besluit en bevestigd in het afgeleverd granulatenbeheerrapport.
```

### brussels-brudalex-2016 p-887e64be3229d9eb1b766b4e (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
§ 7. Aanvullend bij de gegevens van paragrafen 1 en 2, bevat het traceerbaarheidsdocument voor gronden en gerecycleerde granulaten met een beoogd gebruik in of op de bodem, in voorkomend geval, de volgende gegevens:
1. de referentie en de datum van de goedkeuring van het technisch verslag en de grondverzettoelating;
2. de referentie en de datum van de gelijkvormigheidsverklaring van het sanerings- of risicobeheersvoorstel;
3. de referentie en de datum van de melding tot behandeling van beperkte duur.]2
----------
(1)<BESL 2022-06-23/14, art. 1.4, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-8d5c30a57414b56fb17ec0c0 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 1.2.Toepassingsgebied
§ 1. Dit besluit regelt het beheer van afvalstoffen.
§ 2. Dit besluit voorziet in de omzetting van de volgende richtlijnen:
1. richtlijn 2006/66/EG van het Europees Parlement en de Raad van 6 september 2006 inzake batterijen en accu's, alsook afgedankte batterijen en accu's en tot intrekking van richtlijn 91/157/EEG;
2. richtlijn 2000/53/EG van het Europees Parlement en de Raad van 18 september 2000 betreffende afgedankte voertuigen;
3. richtlijn 2012/19/EU van het Europees Parlement en de Raad van 4 juli 2012 betreffende afgedankte elektrische en elektronische apparatuur (AEEA);
4. richtlijn 2008/98/EG van het Europees Parlement en de Raad betreffende afvalstoffen en tot intrekking van een aantal richtlijnen.
[1 5. artikelen 4 en 8 van de richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu.
6. artikel 16.2, lid 2, c) van de richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water.]1
----------
(1)<BESL 2022-06-23/14, art. 1.3, 005; Inwerkingtreding : 08-08-2022>
HOOFDSTUK 2. - Traceerbaarheid, register en rapportage
Afdeling 1. [1 Bepalingen betreffende de traceerbaarheid van afvalstoffen en materialen]1
----------
(1)<BESL 2024-10-24/16, art. 1.2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-338f855cc5e11c0f08ac1a33 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Art. 1.5.Traceerbaarheid tijdens vervoer
§ 1. Uitgezonderd de gevallen voorzien in § 2, vergezelt een voldoende ingevuld traceerbaarheidsdocument steeds het vervoer van afvalstoffen.
§ 2. In de volgende gevallen kan het vervoer van afvalstoffen gebeuren zonder een traceerbaarheidsdocument:
1. [1 de inzameling in één ophaalronde bij de eerste producenten op voorwaarde dat de lijst van ophaalpunten beschikbaar is in het voertuig:
- van niet gevaarlijke afvalstoffen, of
- van keukenafval en etensresten van categorie 3]1;
2. de inzameling van marktafval en afvalstoffen afkomstig van het reinigen van riolen in één ophaalronde;
3. het vervoer van afvalstoffen onderworpen aan de uitgebreide producentenverantwoordelijkheid door de kleinhandelaar naar zijn uitbatingszetel;
4. het vervoer door de persoon die geen uitbater van een inzamel- of verwerkingsinrichting is, van zijn eigen afvalstoffen naar:
- [1 een inzamel- of verwerkingsinrichting van afvalstoffen voor zover de vervoerde hoeveelheid afvalstoffen niet groter is dan 500 kg en de afvalstoffen geen dierlijke bijproducten of afgeleide producten zijn bedoeld in Verordening (EG) nr. 1069/2009, of]1
- een inrichting zoals bepaald in artikel 3.5.15.
[1 5. het vervoer van mest tussen twee plaatsen op hetzelfde agrarische bedrijf.]1
§ 3. Het traceerbaarheidsdocument, volledig ingevuld, is aanwezig in het vervoersmiddel of kan onmiddellijk ter beschikking gesteld worden van de overheden die belast zijn met het uitvoeren van controles.
Bij gebruik van een traceerbaarheidsdocument in elektronische vorm, worden dit document en de ondersteunende software voorafgaand goedgekeurd door het Instituut.
§ 4. [1 ...]1
§ 5. Het traceerbaarheidsdocument wordt ingevuld en ondertekend vóór het vervoer van de afvalstoffen aanvangt, door:
- de afvalstoffenhouder die zijn eigen afvalstoffen vervoert of laat vervoeren, of
- de inzamelaar, handelaar of makelaar.
Hij is verantwoordelijk voor het opvolgen van het document en bewaart het volledig ingevulde document.
Het document wordt overhandigd aan de vervoerder.
```

### brussels-brudalex-2016 p-9c52a37bce94901285631853 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
[2 § 6. Het traceerbaarheidsdocument van gerecycleerde granulaten wordt ingevuld en ondertekend, vóór het vervoer aanvangt, door de producent van de gerecycleerde granulaten.
Hij is verantwoordelijk voor het aanmelden van het document in het digitaal platform van de geregistreerde beheerorganisatie waarbij hij is aangesloten.
Het document wordt overhandigd aan de vervoerder.]2
----------
(1)<BESL 2022-06-23/14, art. 1.5, 005; Inwerkingtreding : 08-08-2022>
(2)<BESL 2024-10-24/16, art. 1.4, 006; Inwerkingtreding : 01-08-2025>
```

### eu-waste-shipment-regulation-1013-2006 p-80fda6c2029a4e19f19df35c (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
5.2 H5.2 Organische peroxiden
6.1 H6.1 (Acuut) giftige stoffen
6.2 H6.2 Infectueuze stoffen
8 H8 Corrosieve stoffen
9 H10 Afscheiding van giftige gassen bij aanraking met lucht of water
9 H11 Toxisch (vertraagd of chronisch)
9 H12 Ecotoxisch
9 H13 Stoffen die na verwijdering op een of andere wijze een andere stof doen ontstaan (bv. een uitlogingsproduct) welke een van de hierboven genoemde eigenschappen bezit
VERVOERSWIJZE (vak 8)
R = over de weg (road)
T = per trein (train/rail)
S = over zee (sea)
A = per vliegtuig (air)
W = over binnenwateren (inland waterways)
FYSIEKE VORM (vak 13)
1. Poederig/poeder
2. Vast
3. Brei/pasta
4. Slurrie
5. Vloeibaar
```

### eu-waste-shipment-regulation-1013-2006 p-1234cc0eedf213a5f7b1124c (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
6. Gasvormig
7. Andere (specificeren)
Nadere informatie, in het bijzonder over afvalstoffencodes (vak 14), d.w.z. over de bijlagen VIII en IX bij het Verdrag van Bazel, de OESO-codes en de Y-codes, is te vinden in het „Guidance/Instruction Manual”, dat verkrijgbaar is bij het OESO-secretariaat en bij het secretariaat van het Verdrag van Bazel.
BIJLAGE I B
[image: Image 5] Tekst van het beeld
Vervoersdocument voor grensoverschrijdende afvaloverbrengingen EU
1. Correspondeert met kennisgeving nr.:
2. Volgnummer/totaal aantal overbrengingen:
3. Exporteur - Kennisgever
Registratienr.:
Registratienr.:
Naam:
Adres:
Contactpersoon:
Tel.:
Fax:
E-mail:
4. Importeur — Ontvanger
Naam:
Adres:
```

### eu-waste-shipment-regulation-1013-2006 p-45dd7612e5682776c49a3f80 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Contactpersoon:
Tel.:
Fax:
E-mail:
5. Feitelijke hoeveelheid:
kg:
liter:
6. Feitelijke overbrengingsdatum:
7. Verpakking
type(s) (1):
Aantal verpakkingen:
Bijzondere voorzorgsmaatregelen (2):
Ja
Neen
8 a) Eerste vervoerder (3):
Registratienr.:
Naam:
Adres:
Tel.:
Fax:
```

### eu-waste-shipment-regulation-2024-1157 p-5d08b7f2e8df18291425e34c (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Artikel 84
Evaluatie
Uiterlijk op 31 december 2035 voert de Commissie, rekening houdend met onder meer de overeenkomstig artikel 73 opgestelde verslagen en de in artikel 62, lid 5, bedoelde evaluatie, een evaluatie uit van deze verordening, en meldt zij de resultaten daarvan aan het Europees Parlement en de Raad, vergezeld van een wetgevingsvoorstel indien de Commissie dat passend acht.
Tijdens haar evaluatie en als onderdeel van haar verslag beoordeelt de Commissie met name:
a) | de efficiëntie van de procedure voor voorafgaande schriftelijke kennisgeving en toestemming zoals bedoeld in titel II, hoofdstuk 1, en met name de bijbehorende termijnen in de artikelen 8, 14, 15 en 16, onder meer door een analyse van elementen zoals het aantal bezwaren en toestemmingen, en de tijd tussen de indiening en een besluit over een kennisgeving. De Commissie kan daartoe gebruikmaken van gegevens die zijn opgeslagen in de in artikel 27 bedoelde systemen;
b) | of de bekendmaking van gegevens over de overbrenging van afvalstoffen overeenkomstig artikel 21 voldoende transparantie biedt, met name door te analyseren of en waarom de namen van de inrichtingen op de plaats van bestemming door de bevoegde autoriteiten of personen die de overbrenging regelen, op grond van de wetgeving van de Unie en de nationale wetgeving als vertrouwelijk werden beschouwd;
c) | of deze verordening voldoende bijdraagt aan klimaatneutraliteit, de totstandbrenging van een circulaire economie en het tot nul terugbrengen van verontreiniging, rekening houdend met de verslagen en gegevens die zijn gepubliceerd door de relevante agentschappen van de Unie.
Tijdens haar evaluatie en als onderdeel van haar verslag beoordeelt de Commissie bovendien of het beginsel van gelijkheid in het Unierecht is geëerbiedigd, evalueert zij in dat verband mogelijke gevolgen voor het concurrentievermogen op een lidstaat en neemt zij waar nodig corrigerende maatregelen.
```

### eu-waste-shipment-regulation-2024-1157 p-b0359583b6644b44de92a93e (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Artikel 85
Intrekking en overgangsbepalingen
1. Verordening (EG) nr. 1013/2006 wordt ingetrokken met ingang van 20 mei 2024.
2. De bepalingen van Verordening (EG) nr. 1013/2006 blijven evenwel van toepassing tot en met 21 mei 2026, met uitzondering van:
a) | artikel 30, dat niet langer van toepassing is vanaf 20 mei 2024;
b) | artikel 37, dat van toepassing blijft tot en met 21 mei 2027;
c) | artikel 51, dat van toepassing blijft tot 31 december 2025.
3. Verordening (EG) nr. 1013/2006 blijft ook van toepassing op overbrengingen waarvan overeenkomstig artikel 4 van die verordening kennis is gegeven en waarvoor de bevoegde autoriteit van bestemming vóór 21 mei 2026 een ontvangstbevestiging heeft gegeven overeenkomstig artikel 8 van die verordening. Op die overbrengingen zijn de bepalingen van deze verordening niet van toepassing.
4. Verordening (EG) nr. 1418/2007 (47) wordt ingetrokken met ingang van 21 mei 2027.
5. De nuttige toepassing of verwijdering van afvalstoffen in een overbrenging waarvoor de betrokken bevoegde autoriteiten overeenkomstig artikel 9 van Verordening (EG) nr. 1013/2006 toestemming hebben gegeven, dienen uiterlijk één jaar na 21 mei 2026 te zijn voltooid.
6. Overbrengingen waarvoor de betrokken bevoegde autoriteiten overeenkomstig artikel 14, lid 2, van Verordening (EG) nr. 1013/2006 toestemming hebben gegeven, dienen uiterlijk drie jaar na 21 mei 2026 te zijn voltooid.
7. Een goedkeuring vooraf van een inrichting overeenkomstig artikel 14 van Verordening (EG) nr. 1013/2006 is niet langer geldig vanaf uiterlijk vijf jaar na 20 mei 2024.
8. Verwijzingen naar de ingetrokken Verordening (EG) nr. 1013/2006 gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in bijlage XIII.
```

### eu-waste-shipment-regulation-2024-1157 p-ce0337dd67a64af81d18d154 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Artikel 86
Inwerkingtreding en toepassing
1. Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Zij is van toepassing met ingang van 21 mei 2026.
3. Met betrekking tot de volgende bepalingen gelden evenwel de volgende toepassingsdatums:
a) | artikel 83, punten 4), 5) en 6), is van toepassing met ingang van 20 augustus 2020;
b) | artikel 2, lid 2, punt i), artikel 7, lid 10, artikel 11, lid 5, artikel 14, lid 3, artikel 15, lid 6, artikel 18, lid 15, artikel 27, leden 2 en 5, artikel 29, leden 3 en 6, artikel 31, de artikelen 41 tot en met 43, artikel 45, artikel 51, lid 7, artikel 61, lid 7, artikel 66 en 79 tot en met 82 en artikel 83, punten 1) tot en met 3), zijn van toepassing met ingang van 20 mei 2024;
c) | artikel 39, lid 1, punt d), is van toepassing met ingang van 21 november 2026;
d) | artikel 38, lid 2, punt b), artikel 40, artikel 44, lid 2, punt a), en de artikelen 46 en 47 zijn van toepassing met ingang van 21 mei 2027, behalve artikel 40, lid 3, punt b), dat van toepassing is met ingang van 21 mei 2026;
e) | artikel 73 is van toepassing met ingang van 1 januari 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 11 april 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
H. LAHBIB
(1) PB C 275 van 18.7.2022, blz. 95.
(2) Standpunt van het Europees Parlement van 27 februari 2024 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 25 maart 2024.
```

### eu-waste-shipment-regulation-2024-1157 p-888e7ea9f33b2cd601a23d53 (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
(3) Richtlijn 2008/98/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende afvalstoffen en tot intrekking van een aantal richtlijnen (PB L 312 van 22.11.2008, blz. 3).
(4) Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen (PB L 190 van 12.7.2006, blz. 1).
(5) PB L 39 van 16.2.1993, blz. 3.
(6) Besluit 93/98/EEG van de Raad van 1 februari 1993 betreffende de sluiting namens de Gemeenschap van het Verdrag inzake de beheersing van de grensoverschrijdende overbrenging van gevaarlijke afvalstoffen en de verwijdering ervan (Verdrag van Bazel) (PB L 39 van 16.2.1993, blz. 1).
(7) Wijziging van het Verdrag van Bazel (“wijziging betreffende het verbod”), vastgesteld bij Besluit III/1 van de partijen bij het Verdrag van Bazel.
(8) Besluit 97/640/EG van de Raad van 22 september 1997 inzake de goedkeuring namens de Gemeenschap van de wijziging van het Verdrag inzake de beheersing van de grensoverschrijdende overbrenging van gevaarlijke afvalstoffen en de verwijdering ervan (Verdrag van Bazel) als vastgelegd in Besluit III/1 van de Conferentie der partijen (PB L 272 van 4.10.1997, blz. 45) en Verordening (EG) nr. 120/97 van de Raad van 20 januari 1997 tot wijziging van Verordening (EEG) nr. 259/93 betreffende toezicht en controle op de overbrenging van afvalstoffen binnen, naar en uit de Europese Gemeenschap (PB L 22 van 24.1.1997, blz. 14).
(9) OESO/LEGAL/0266.
(10) Verordening (EG) nr. 1069/2009 van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van gezondheidsvoorschriften inzake niet voor menselijke consumptie bestemde dierlijke bijproducten en afgeleide producten en tot intrekking van Verordening (EG) nr. 1774/2002 (verordening dierlijke bijproducten) (PB L 300 van 14.11.2009, blz. 1).
(11) Verordening (EU) nr. 1257/2013 van het Europees Parlement en de Raad van 20 november 2013 inzake scheepsrecycling, en tot wijziging van Verordening (EG) nr. 1013/2006 en van Richtlijn 2009/16/EG (PB L 330 van 10.12.2013, blz. 1).
(12) Verordening (EU) 2019/1021 van het Europees Parlement en de Raad van 20 juni 2019 betreffende persistente organische verontreinigende stoffen (PB L 169 van 25.6.2019, blz. 45).
(13) Verordening (EU) 2021/1119 van het Europees Parlement en de Raad van 30 juni 2021 tot vaststelling van een kader voor de verwezenlijking van klimaatneutraliteit, en tot wijziging van Verordening (EG) nr. 401/2009 en Verordening (EU) 2018/1999 (“Europese klimaatwet”) (PB L 243 van 9.7.2021, blz. 1).
(14) Richtlijn 1999/31/EG van de Raad van 26 april 1999 betreffende het storten van afvalstoffen (PB L 182 van 16.7.1999, blz. 1).
(15) Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) (PB L 334 van 17.12.2010, blz. 17).
(16) Verordening (EU) 2020/1056 van het Europees Parlement en de Raad van 15 juli 2020 inzake elektronische informatie over goederenvervoer (PB L 249 van 31.7.2020, blz. 33).
(17) Verordening (EU) 2022/2399 van het Europees Parlement en de Raad van 23 november 2022 tot instelling van de éénloketomgeving van de Europese Unie voor de douane en tot wijziging van Verordening (EU) nr. 952/2013 (PB L 317 van 9.12.2022, blz. 1).
(18) PB L 124 van 17.5.2005, blz. 4.
(19) Richtlijn 2003/4/EG van het Europees Parlement en de Raad van 28 januari 2003 inzake de toegang van het publiek tot milieu-informatie en tot intrekking van Richtlijn 90/313/EEG van de Raad (PB L 41 van 14.2.2003, blz. 26).
(20) Richtlijn 94/62/EG van het Europees Parlement en de Raad van 20 december 1994 betreffende verpakking en verpakkingsafval (PB L 365 van 31.12.1994, blz. 10).
(21) Richtlijn (EU) 2019/904 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de vermindering van de effecten van bepaalde kunststofproducten op het milieu (PB L 155 van 12.6.2019, blz. 1).
(22) Verordening (EU) 2023/2055 van de Commissie van 25 september 2023 tot wijziging van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (Reach) wat betreft synthetische polymeermicrodeeltjes (PB L 238 van 27.9.2023, blz. 67).
```

### eu-waste-shipment-regulation-2024-1157 p-ac33eb32f6e538fc939251cb (context by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Artikel 63 | —
```

### eu-waste-shipment-regulation-2024-1157 p-a78e2701c43b894d5a50e105 (cited by lk-8c6b445d-f12e-4aad-af6e-d56410d2124f)

```text
Artikel 64 | Artikel 86
Bijlage I A, I B en I C | Bijlage I A, I B en I C
Bijlage II | Bijlage II
Bijlage III | Bijlage III
Bijlage III A | Bijlage III A
Bijlage III B | Bijlage III B
Bijlage IV | Bijlage IV
Bijlage IV A | —
Bijlage V | Bijlage V
Bijlage VI | Bijlage VI
Bijlage VII | Bijlage VII
— | Bijlage VIII
— | Bijlage IX, deel 1
Bijlage VIII | Bijlage IX, deel 2
— | Bijlage X
Bijlage IX | Bijlage XI
— | Bijlage XII
— | Bijlage XIII
ELI: http://data.europa.eu/eli/reg/2024/1157/oj
ISSN 1977-0758 (electronic edition)
```

### brussels-brudalex-2016 p-7bac1a1bcb0ae9756961a79f (context by lk-961e32ba-885d-4f41-9116-372707b2af12)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Voorwaarden voor gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef5ecd1f1d70991cfc21d3e0 (cited by lk-961e32ba-885d-4f41-9116-372707b2af12, lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9)

```text
Art. 4.9.2. [1 § 1. Het is verboden om verschillende partijen gronden of gerecycleerde granulaten met een verschillende milieuhygiënische kwaliteit, of met andere materialen, te mengen met als doel of resultaat voor de gemengde partij een gebruik in aanmerking te laten komen die voor de niet-gemengde partijen niet is toegestaan.
§ 2. Om aan de voorwaarden van dit hoofdstuk te voldoen, kunnen gronden of gerecycleerde granulaten een fysische, chemische of biologische behandeling ondergaan.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ef9d29db7e7167192a2b30fb (cited by lk-961e32ba-885d-4f41-9116-372707b2af12, lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9)

```text
Art. 4.9.3. [1 § 1. Een door een bodemverontreinigings-deskundige vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan een geregistreerde beheerorganisatie.
Een door een geregistreerde beheerorganisatie vastgestelde onregelmatigheid met betrekking tot dit hoofdstuk, wordt binnen een termijn van vijf werkdagen aangegeven aan Leefmilieu Brussel.
§ 2. Indien gronden of gerecycleerde granulaten in of op de bodem gebruikt worden in tegenstrijd met de bepalingen van dit hoofdstuk, wordt het betrokken perceel ingeschreven in categorie 0 van de inventaris van de bodemtoestand, tenzij het reeds ingeschreven is in categorie 4.
Het verwijderen van deze gronden of gerecycleerde granulaten gebeurt overeenkomstig de bepalingen van de ordonnantie bodem.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
Onderafdeling 2. [1 - Algemeen gebruik]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-7dd31382994bb1b5a799163f (context by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b)

```text
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/
Mot-clé
41.1 Composteercentra met een capaciteit: Centres de compostage d'une capacité : Compostage/
Biométhanisation
Composteren/
Biomethaniseren
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
41.2 Biomethaniseercentra Centres de biométhanisation 1B
§ 3. De rubrieken n° 80 en nr. 81 in de bijlage I bij het besluit van 20 mei 1999 van de Brusselse Hoofdstedelijke Regering tot verplichting van het inwinnen van het advies van de Brusselse Hoofdstedelijke Dienst voor Brandweer en Dringende Medische Hulp voor bepaalde ingedeelde inrichtingen worden geschrapt.
```

### brussels-brudalex-2016 p-9ce88e7f7a492fa2aa7e3b95 (cited by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c)

```text
Art. 5.3. Wijziging van het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten
§ 1. De rubrieken nr. 22, nr. 33, nr. 45, nr. 46, en nr. 103 van de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden respectievelijk vervangen door volgende rubrieken:
Nr. Rubriek/
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/Mot-clé Beperking Limitations
22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage sur le site est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag) Worden niet als risicoactiveiten beschouwd : de opslagplaatsen voor en de verwerking van slib en/of uitgegraven grond die de interventienormen niet overschrijden Ne sont pas considérées comme activité à risque : les dépôts de et le traitement de boues et/ou de terres excavées ne dépassant pas les normes d'intervention
22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage sur le site est supérieure à 100 m 1B
22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 à 1000 t/an 1B
33 Inrichtingen voor het schoonmaken en herconditioneren van vaten, containers en tanken die gevaarlijke stoffen hebben bevat (stoffen gekarakteriseerd door een gevaarseigenschap " H") Installations pour le nettoyage et le reconditionnement de fûts, conteneurs et citernes ayant contenu des substances dangereuses (substances caractérisées par une mention de danger "H" ) 1B Citernes (nettoyage)/
Tanken (schoonmaak) Zijn risicoactiviteiten als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont des activités à risque si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
41.2 Biomethaniseercentra Centres de biométhanisation 1B Compostage/
Biométhanisation
Composteren/
Biomethaniseren Worden niet als risicoactiveiten beschouwd : de biomethaniseercentra die enkel afvalstoffen of producten van plantaardige oorsprong verwerken Ne sont pas considérées comme activité à risque : les centres de biométhanisation ne traitant que des déchets ou des produits d'origine végétale
45.1 Opslagplaatsen voor gevaarlijke afvalstoffen, met uitzondering van de opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage sur le site est : Déchets dangereux (dépôt) Gevaarlijke afvalstoffen (opslag)
B van meer dan 5 m B supérieure à 5 m 1B
45.2 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen met een vlampunt lager dan of gelijk aan 21° C met een capaciteit : Dépôts de déchets dangereux liquides dont le point d'éclair est inférieur à 21° C d'une capacité : Déchets dangereux liquides inflammables (dépôt) Ontvlambare vloeibare gevaarlijke afvalstoffen (opslag) Worden uitsluitend als risicoactiviteiten beschouwd: de opslagplaatsen van vloeibare gevaarlijke ontvlambare afvalstoffen als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont exclusivement considérés comme activités à risque : les dépôts de déchets dangereux liquides inflammables si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
B van meer dan 500 l B supérieure à 500 l 1B
45.3 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen niet opgenomen in rubriek 45.2 met een capaciteit : Dépôts de déchets dangereux liquides à l'exception du dépôt repris à la rubrique 45.2 d'une capacité : Déchets dangereux liquides (dépôt) Vloeibare gevaarlijke afvalstoffen (opslag) Worden uitsluitend als risicoactiviteiten beschouwd: de opslagplaatsen van vloeibare gevaarlijke afvalstoffen van meer dan 2000 liter en als de bedoelde substanties volgens de CLP-verordening geklasseerd zijn als producten die een risico of een gevaar voor de gezondheid inhouden, anders dan corrosief en irriterend, of voor het leefmilieu, anders dan voor de ozonlaag* Sont exclusivement considérés comme activités à risque : les dépôts de déchets dangereux liquides de plus de 2000 litres et si les substances visées sont classées selon le règlement CLP comme présentant un risque ou un danger envers la santé autre que corrosif et irritant, ou envers l'environnement autre que pour la couche d'ozone*
```

### brussels-brudalex-2016 p-4a925b773632311443dfadba (cited by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c)

```text
A van 100 tot en met 5.000 l A comprise entre 100 et 5.000 l 2
B van meer dan 5.000 l B supérieure à 5.000 l 1B
46 Inrichtingen of uitrustingen voor de verwerking van gevaarlijke afvalstoffen, met uitzondering van de inrichtingen die onder andere rubrieken vallen Installations ou équipements pour le traitement de déchets dangereux à l'exception des installations reprises à d'autres rubriques 1B Déchets dangereux (traitement)
Gevaarlijke afvalstoffen (verwerking) Worden niet als risicoactiviteiten beschouwd: apparaten voor de distillatie van gebruikte solventen met een totale capaciteit lager dan 250 liter en enkel bestemd voor de behandeling van solventen afkomstig van de inrichting. Ne sont pas considérées comme des activités à risque : appareils de distillation de solvants usagés d'une capacité totale inférieure à 250 litres et destinés exclusivement au traitement des solvants provenant de l'établissement
47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van de opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets non dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage sur le site est : Déchets non dangereux (dépôt)
Niet gevaarlijke afvalstoffen (opslagplaats) Worden niet als risicoactiviteiten beschouwd : de opslagplaatsen van niet gevaarlijke inerte afvalstoffen Ne sont pas considérés comme des activités à risque : les dépôts de déchets non dangereux inertes
B van meer dan 2000 m B supérieure à 2000 m 1B
103 - Inrichtingen voor de winning van ruwe non-ferrometalen uit erts of ertsconcentraat of een ander materiaal (met uitzondering van afvalstoffen) met metallurgische of elektrolytische processen met een capaciteit van minder dan of gelijk aan 100.000 t/jaar ruwe non-ferrometalen;- Inrichtingen voor het roosten en sinteren van ertsen - Installations destinées à la production de métaux bruts non ferreux à partir de minerais ou de concentrés de minerais ou autre matériau (à l'exception de déchets) selon des procédés métallurgiques ou électrolytiques et dont la capacité est inférieure ou égale à 100.000 t/an de métaux bruts non ferreux;- Installations de calcination et de frittage de minerais métalliques 1B Minerais (traitement)
Erts (bewerking)
§ 2. De volgende rubriek wordt toegevoegd in de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten:
Nr. Rubriek/
N° rubrique Benaming Dénomination Klasse/Classe Sleutelwoord/Mot-clé Beperking Limitations
51 Inzamelinrichting van afvalstoffen, met inbegrip van de opslag van deze afvalstoffen en met uitzondering van inrichtingen die onder rubrieken 44 en 220 vallen, met een capaciteit: Installation de collecte de déchets, y compris le dépôt de ces déchets et à l'exception des installations reprises sous rubriques 44 et 220, d'une capacité : Déchets (collecte)
Afvalstoffen
(inzameling) Worden niet als risicoactiviteiten beschouwd: de inzamelinrichting uitsluitend bestemd voor niet gevaarlijke afvalstoffen, huishoudelijke afvalstoffen of afgedankte elektrische en elektronische apparatuur Ne sont pas considérées comme activité à risque : les installations de collecte destinées exclusivement aux déchets non dangereux, déchets ménagers ou déchets d'équipements électriques et électroniques
B van meer dan 1000 tot en met 100.000 t/jaar B supérieure à 1000 et jusqu' à 100.000 t/an 1B
§ 3. De rubrieken nr. 80 en nr. 81 in de bijlage bij het besluit van 17 december 2009 van de Brusselse Hoofdstedelijke Regering tot vaststelling van de lijst van de risicoactiviteiten worden geschrapt.
HOOFDSTUK 2. - Opheffingsbepalingen
Afdeling 1. - Gedeeltelijke opheffing
```

### brussels-brudalex-2016 p-5a1911a582d60d5db9e05b73 (context by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c)

```text
Art. 5.4. De artikelen 15 en 16 van het besluit van 21 november 2002 van de Brusselse Hoofdstedelijke Regering betreffende de verbranding van afval worden opgeheven bij het van kracht worden van huidig besluit.
Afdeling 2. - Volledige opheffing
```

### brussels-brudalex-2016 p-09ba135e98446bd488384955 (context by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c, lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2016120133
Naar boven
Naar boven
```

### brussels-brudalex-2016 p-4dfcdd07287c93158e825a6c (cited by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c, lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
Titel
2016031801
1 DECEMBER 2016. - Besluit van de Regering van het Brussels Hoofdstedelijk Gewest betreffende het beheer van afvalstoffen(NOTA : Raadpleging van vroegere versies vanaf 13-01-2017 en tekstbijwerking tot 13-02-2025)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 13 januari 2017
Nummer: 2016031801
bladzijde: 1806
Dossiernummer: 2016-12-01/33
Inwerkingtreding : 23 januari 2017
Deze tekst heeft de volgende teksten gewijzigd:
1991031297 1991031298 1991031302 1994031479 1994031480 2002031210 2002031400 2005031186 2012031589 2012031590 1997031061 2003031060 1999031285 2010031002 2004031194 1999031224
5 gearchiveerde versies
13 uitvoeringbesluiten
```

### brussels-brudalex-2016 p-e7ba63b6da01b9ecd1bc4f86 (context by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c, lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
Inhoudstafel
TITEL I. - Algemene bepalingen
HOOFDSTUK 1. - Definities en toepassingsgebied
```

### brussels-brudalex-2016 p-59896b1a2d4b984ec4b76cdc (context by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c, lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
Art. 5.6. Het besluit van de Brusselse Hoofdstedelijke Regering van 30 januari 1997 betreffende het afvalregister wordt opgeheven op 1 januari 2018.
HOOFDSTUK 3. - Overgangs- en slotbepalingen
Afdeling 1. - Inwerkingtreding
```

### brussels-brudalex-2016 p-399537f03865a96254ff067e (cited by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c, lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
Art. 5.7. § 1 Huidig besluit treedt in werking 10 dagen na zijn publicatie in het Belgisch Staatsblad.
§ 2. Artikel 1.8 treedt in werking op 1 januari 2018.
§ 3. Met uitzondering van artikel 4.2.3 dat inwerkingtreedt 10 dagen na publicatie van huidig besluit in het Belgisch Staatsblad, treedt titel IV, hoofdstuk II in op1 januari 2019.
```

### brussels-brudalex-2016 p-231e5160194f169022a34734 (context by lk-9f6b910c-49be-439a-91a8-ada3ca35be7b, lk-a6b3fb3d-9b51-471c-a643-1ec5dff54b3c, lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
Art. 5.8. Huidige registraties en erkenningen
§ 1. De persoon die geregistreerd is als vervoerder van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als vervoerder.
§ 2. De persoon die geregistreerd is als ophaler van niet-gevaarlijke niet-huishoudelijke afvalstoffen volgens de bepalingen van het besluit van de Brusselse Hoofdstedelijke Regering van 21 juni 2012 betreffende de registratie van ophalers en vervoerders van niet-gevaarlijke niet-huishoudelijke afvalstoffen, wordt van rechtswege geregistreerd als inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 3. De houder van een erkenning die werd afgeleverd volgens de bepalingen van:
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van gevaarlijke afvalstoffen;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van afvaloliën;
- het besluit van 19 september 1991 van de Executieve van het Brussels Hoofdstedelijk Gewest houdende regeling van de verwijdering van PCB's;
wordt van rechtswege erkend als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen voor de duurtijd zoals bepaald in zijn huidige erkenningbesluit.
§ 4. De in paragraaf 1 en 2 bedoelde geregistreerde persoon en de houder van de erkenning bedoeld in paragraaf 3 oefenen hun activiteit uit conform aan huidig besluit, niettegenstaande tegenstrijdige bepalingen opgenomen in hun registratie of erkenning.
§ 5. De houder van de erkenning bekomen in het kader van het besluit van 3 juni 2004 van de Brusselse Hoofdstedelijke Regering betreffende de beheerders van afgedankte elektrische en elektronische apparatuur, stuurt het formulier van bijlage 9, volledig ingevuld, op aan het Instituut.
```

### brussels-brudalex-2016 p-6b51ba7687993a64173090cb (context by lk-a3e9bd53-e4d7-4502-be54-3908c44683f1)

```text
Art. 2.4.82. [1 § 1. Vanaf uiterlijk 1 januari 2023 verzekert de producent dat de consumenten en de professionele gebruikers, in het bijzonder door middel van voorlichtingscampagnes, volledig ingelicht worden:
1° over de inzameling- en recyclagesystemen die hen ter beschikking gesteld worden;
2° over hun rol bij de inzameling en de verwerking van afgedankte matrassen.
§ 2. De producent ziet toe op de doeltreffendheid en de veiligheid van de inzameling en verwerking van afgedankte matrassen, met name via sensibiliseringsacties ten behoeve van de inzameling- en verwerkingsoperatoren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 1.15, 005; Inwerkingtreding : 08-08-2022>
TITEL III. - Bepalingen betreffende afvalbeheeroperaties en -operatoren
HOOFDSTUK 1. - Registratie, erkenning en milieuvergunning gebonden aan afvalbeheeroperaties
Afdeling 1. - Algemene bepalingen
```

### brussels-brudalex-2016 p-c875d6dc755d0f76a6fa7af6 (cited by lk-a3e9bd53-e4d7-4502-be54-3908c44683f1)

```text
Art. 3.1.1.[1 Registratie
§ 1. Laat zich registreren volgens de voorwaarden van de ordonnantie milieuvergunningen en de voorwaarden van de huidige titel, de persoon die activiteiten uitoefent als:
1° vervoerder van afvalstoffen, met uitzondering van:
a) de afvalstoffenproducent die zijn eigen afvalstoffen vervoert naar een inzamelinrichting zoals omschreven in artikel 3.5.15. of;
b) de afvalstoffenproducent die zijn eigen afvalstoffen vervoert voor zover de hoeveelheid niet groter is dan 500 kg;
2° inzamelaar, handelaar of makelaar van niet gevaarlijke afvalstoffen.
§ 2. Is niet onderworpen aan de registratie voor de inzamelactiviteit die plaats vindt op zijn site:
1° de houder van een milieuvergunning voor een inzamel- en/of een verwerkingsinrichting van niet gevaarlijke afvalstoffen;
2° de uitbater van een inzamelinrichting vallend onder artikel 3.5.15 ]1.
----------
(1)<BESL 2022-06-23/14, art. 1.16, 005; Inwerkingtreding : 08-08-2022>
```

### brussels-brudalex-2016 p-e0ae56c2d3660ab939ebfab0 (context by lk-a3e9bd53-e4d7-4502-be54-3908c44683f1)

```text
Art. 3.1.2.[1 Erkenning
§ 1. Laat zich erkennen volgens de voorwaarden van de ordonnantie milieuvergunningen en de voorwaarden van de huidige titel, de natuurlijke of rechtspersoon die activiteiten uitoefent als inzamelaar, handelaar of makelaar van gevaarlijke afvalstoffen.
§ 2. Is niet onderworpen aan de erkenning voor de inzamelactiviteit die plaats vindt op zijn site:
1° de houder van een milieuvergunning voor een inzamel- en/of een verwerkingsinrichting van gevaarlijke afvalstoffen;
2° de uitbater van een inzamelinrichting vallend onder artikel 3.5.15 ]1.
----------
(1)<BESL 2022-06-23/14, art. 1.17, 005; Inwerkingtreding : 08-08-2022>
Afdeling 2. - Gemeenschappelijke bepalingen voor de registratie-, erkenning- en milieuvergunningsaanvraagprocedures
```

### brussels-brudalex-2016 p-9579f9329d1047f194dfcd99 (context by lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
Art. 4.9.23. [1 Registratie van rechtswege
De grondbeheerorganisaties die in het bezit zijn van een registratie of een gelijkwaardige titel verstrekt in een ander Gewest worden van rechtswege geregistreerd indien ze de voorwaarden van het besluit respecteren.
De grondbeheerorganisaties die van rechtswege geregistreerd willen worden, melden dit aan Leefmilieu Brussel.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
TITEL V. - Wijzigings-, opheffings-, overgangs- en slotbepalingen
HOOFDSTUK 1. - Wijzigingsbepalingen
```

### brussels-brudalex-2016 p-fa382d4d313919620bff90c8 (cited by lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
Art. 5.1. Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen
§ 1. De rubrieken nr. 22, nr 28, nr. 33, nr. 41, nr. 44, nr. 45, nr. 46, nr. 47, nr. 48, nr. 49, nr. 50, nr. 51 en nr.103 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden respectievelijk door volgende rubrieken vervangen:
Nr. Rubriek/
N° rubrique Benamingen Dénomination Klasse/Classe Sleutelwoord/Mot-clé
22.1 Opslagplaatsen voor slib met een voor opslag bestemde totale oppervlakte tot en met 100 m Dépôts de boues dont la surface totale destinée au stockage est inférieure ou égale à 100 m 1C Boues, terres excavées (dépôt)/Slib, uitgegraven grond (opslag)
22.2 Opslagplaatsen voor slib en/of uitgegraven grond met een voor opslag bestemde totale oppervlakte van meer dan 100 m Dépôts de boues et/ou de terres excavées dont la surface totale destinée au stockage est supérieure à 100 m 1B
22.3 Verwerkingsinrichting, met inbegrip van de inzameling, van slib en/of uitgegraven grond Installation de traitement, y compris la collecte, de boues et/ou de terres excavées Boues, terres excavées (verwerking)/Slib, uitgegraven grond (traitement)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
28.1 Werf voor:
- de bouw, de verbouwing of de afbraak van gebouwen buiten het openbare wegennet of kunstwerken waarbij installaties worden gebruikt met een totale drijfkracht van meer dan 50 kW;
- de verbouwing of afbraak met een bruto oppervlakte van meer dan 500 m van een gebouw, een kunstwerk of een leiding waarvan de bouwvergunning is afgeleverd voor 1 oktober 1998;
met inbegrip van de inrichtingen begrepen in andere rubrieken met uitzondering van :
- de in-situ afvalverwijderingsinrichting,
- de opslagplaats voor springstoffen,
- saneringswerven Chantier de :
- construction, transformation ou démolition de bâtiments hors voirie ou d'ouvrages d'art mettant en oeuvre des installations ayant une force motrice totale de plus de 50 kW ;
- transformation ou démolition d'une surface brute de plus de 500 m d'un bâtiment, d'un ouvrage d'art ou d'une conduite, dont le permis d'urbanisme autorisant la construction a été délivré avant le 1er octobre 1998 ;
y compris les installations reprises à d'autres rubriques à l'exception de :
- l'élimination de déchets in-situ,
```

### brussels-brudalex-2016 p-895a0d6ef656bb76996426f5 (context by lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
- dépôt d'explosifs,
- chantiers d'assainissement
- 3 Chantiers/Werven
28.2 Rioolrenovatiewerven met kousmethode waarbij gebruik gemaakt wordt van polymeer (met uitzondering van herstellen van aftakleidingen) Chantiers de chemisage ou coating des égouts, utilisant des polymères (à l'exception des chantiers relatifs à la réfection des branchements) 3
33 Inrichtingen voor het schoonmaken en herconditioneren van vaten, containers en tanken die gevaarlijke stoffen hebben bevat (stoffen gekarakteriseerd door een gevaarseigenschap " H") Installations pour le nettoyage et le reconditionnement de fûts, conteneurs et citernes ayant contenu des substances dangereuses (substances caractérisées par une mention de danger "H" ) 1B Citernes (nettoyage)/Tanken (schoonmaak)
41.1 Composteercentra met een capaciteit: Centres de compostage d'une capacité : Compostage/
Biométhanisation
Composteren/
Biomethaniseren
A van 10 tot en met 1000 t/jaar A de 10 à 1000 t/an 2
B van meer dan 1000 t/jaar B supérieure à 1000 t/an 1B
41.2 Biomethaniseercentra Centres de biométhanisation 1B
44 Inrichtingen voor het sorteren en/of voor het voorbereiden met het oog op hergebruik van afvalstoffen met een capaciteit: Installations de tri et/ou de préparation en vue du réemploi des déchets d'une capacité : Déchets
(Centre de tri/
Réemploi)
Afvalstoffen (Sorteercentrum/
Hergebruik)
A tot en met 10 t/jaar A inférieure ou égale à 10 t/an 3
B van meer dan 10 tot en met 1000 t/jaar B supérieure à 10 et jusqu'à 1000 t/an 2
C van meer dan 1000 tot en met 100.000 t/jaar C supérieure à 1000 et jusqu'à 100.000 t/an 1B
```

### brussels-brudalex-2016 p-22d6367c346d1230dc2b645c (cited by lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
45.1 Opslagplaatsen voor gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets dangereux (dépôt) Gevaarlijke afvalstoffen (opslag)
A van 1 tot en met 5 m A comprise entre 1 et 5 m 2
B van meer dan 5 m B supérieure à 5 m 1B
45.2 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen met een vlampunt lager dan of gelijk aan 21° C met een capaciteit : Dépôts de déchets dangereux liquides dont le point d'éclair est inférieur à 21° C d'une capacité : Déchets dangereux liquides inflammables (dépôt) Ontvlambare vloeibare gevaarlijke afvalstoffen (opslag)
A van 50 tot en met 500 l A comprise entre 50 et 500 l 2
B van meer dan 500 l B supérieure à 500 l 1B
45.3 Opslagplaatsen voor vloeibare gevaarlijke afvalstoffen niet opgenomen in rubriek 45.2 met een capaciteit : Dépôts de déchets dangereux liquides non repris à la rubrique 45.2 d'une capacité : Déchets dangereux liquides (dépôt) Vloeibare gevaarlijke afvalstoffen (opslag)
A van 100 tot en met 5.000 l A comprise entre 100 et 5.000 l 2
B van meer dan 5.000 l B supérieure à 5.000 l 1B
45.4 Opslagplaatsen voor afgedankte elektrische en elektronische apparatuur met een voor opslag bestemde totale oppervlakte Dépôts de déchets d'équipements électriques et électroniques d'une superficie totale destinée au stockage : DEEE (dépôt)
AEEA (opslag)
A - van 5 tot en met 25 m A - entre 5 et 25 m ; 3
B van meer dan 25 m B supérieure à 25 m 1B
46 Inrichtingen of uitrusting voor de verwerking van gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder andere rubrieken vallen Installations ou équipements pour le traitement de déchets dangereux à l'exception des installations reprises à d'autres rubriques 1B Déchets dangereux (traitement)
Gevaarlijke afvalstoffen (verwerking)
47 Opslagplaatsen voor niet gevaarlijke afvalstoffen, met uitzondering van opslagplaatsen die onder andere rubrieken vallen, met een voor opslag bestemde totale oppervlakte: Dépôts de déchets non dangereux, à l'exception des dépôts repris à d'autres rubriques, dont la surface totale destinée au stockage est : Déchets non dangereux (dépôt)
Niet gevaarlijke afvalstoffen (opslagplaats)
A van 100 tot en met 2000 m A comprise entre 100 et 2000 m 2
B van meer dan 2000 m B supérieure à 2000 m 1B
48 Inrichtingen of uitrustingen voor de mechanische verwerking van niet gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder rubriek 44 vallen, met een totale drijfkracht: Installations ou équipements pour le traitement mécanique de déchets non dangereux, à l'exception des installations reprises à la rubrique 44, dont la force motrice totale est : Déchets non dangereux (traitement mécanique)
```

### brussels-brudalex-2016 p-d8133f9b5bb48f3aa4ca2009 (cited by lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df, lk-b464250a-40bc-47bb-9e3a-7333517e24bd)

```text
Niet gevaarlijke afvalstoffen (mechanische verwerking)
A van 2 tot en met 20 kW A comprise entre 2 et 20 kW 2
B van meer dan 20 kW B supérieure à 20 kW 1B
49 Inrichtingen of uitrustingen voor de verwerking van niet gevaarlijke afvalstoffen, met uitzondering van inrichtingen die onder andere rubrieken vallen, met een capaciteit van : Installations ou équipements pour le traitement de déchets non dangereux, à l'exception des installations reprises à d'autres rubriques, d'une capacité Déchets non dangereux (traitement)
Niet gevaarlijke afvalstoffen (verwerking)
A. 0 tot 100 t/jaar A de 0 à 100 t/an 2
B. van meer dan 100 t/jaar B supérieure à 100 t/an 1B
50 Verbrandingsinrichtingen van niet gevaarlijke afvalstoffen met een capaciteit kleiner dan of gelijk aan 12 t/dag Installations d'incinération de déchets non dangereux d'une capacité inférieure ou égale à 12 t/jour 1B Déchets non dangereux (incinération)
Niet gevaarlijke afvalstoffen (verbranding)
51 Inzamelinrichting van afvalstoffen, met inbegrip van de opslag van deze afvalstoffen en met uitzondering van de inrichtingen die onder rubrieken 44 en 220 vallen, met een capaciteit: Installations de collecte de déchets, y compris le dépôt de ces déchets et à l'exception des installations reprises aux rubriques 44 et 220, d'une capacité : Déchets (collecte)
Afvalstoffen (inzameling)
A tot en met 1000 t/jaar A inférieure ou égale à 1000 t/an 2
B van meer dan 1000 tot en met 100.000 t/jaar B supérieure à 1000 et jusqu' à 100.000 t/an 1B
103 - Inrichtingen voor de winning van ruwe non-ferrometalen uit erts of ertsconcentraat of een ander materiaal (met uitzondering van afvalstoffen) met metallurgische of elektrolytische processen met een capaciteit van minder dan of gelijk aan 100.000 t/jaar ruwe non-ferrometalen;
- Inrichtingen voor het roosten en sinteren van ertsen - Installations destinées à la production de métaux bruts non ferreux à partir de minerais ou de concentrés de minerais ou autre matériau (à l'exception des déchets) selon des procédés métallurgiques ou électrolytiques et dont la capacité est inférieure ou égale à 100.000 t/an de métaux bruts non ferreux ;
- Installations de calcination et de frittage de minerais métalliques 1B Minerais (traitement)
(bewerking)
§ 2. De volgende rubriek wordt toegevoegd in de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de lijst van de inrichtingen van klasse IB, 1C, 1D, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen :
Nr. Rubriek/
N° rubrique Benamingen Dénomination Klasse/Classe Sleutelwoord/Mot-clé
```

### brussels-brudalex-2016 p-9e1b1028128622acbb289bf6 (context by lk-af1fda79-cea0-4bdb-a7d0-e6f4a6f029df)

```text
178 Gebruik van valoriseerbare materialen Utilisation de matériaux valorisables 1D Matériaux valorisables/
valoriseerbare materialen
§ 3. De rubrieken nr. 80 en nr. 81 van de bijlage van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen worden geschrapt.
```

### brussels-brudalex-2016 p-e9c3a053333f978c381ad1ee (context by lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.6.TOEKOMSTIG_RECHT.
[1 Algemene voorwaarden
§ 1. De breker voldoet aan artikel 3.5.2.
§ 2. De uitbater van de breker is steeds aangesloten bij een geregistreerde beheerorganisatie.
§ 3. De uitbater van de breker beschikt over voldoende en gekwalificeerd personeel om:
1. asbest en andere gevaarlijke stoffen te herkennen;
2. doeltreffend in te staan voor het toezicht op en de controle van de productie van gerecycleerde granulaten.
§ 4. De uitbater van de breker beschikt over het certificaat, zoals vermeld in artikel 4.8.28, voor de productie van gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Afdeling 4.TOEKOMSTIG_RECHT.
[1 - Voorwaarden voor gebruik van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 1.TOEKOMSTIG_RECHT.
[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-9479798557988f5e681afbaa (cited by lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.7.TOEKOMSTIG_RECHT.
[1 Kwaliteit
§ 1. Het is verboden om een partij gerecycleerde granulaten te mengen met afvalstoffen of met materialen van een betere kwaliteit om aan de voorwaarden bepaald in punten 1 tot en met 5 van paragraaf 2 te voldoen.
§ 2. Elke partij gerecycleerde granulaten voldoet aan de volgende cumulatieve voorwaarden:
1. de concentraties van de zware metalen voldoen aan de uitloognormen zoals opgenomen in de tabel van bijlage 22. Echter, wanneer de totaalconcentratie de norm uit deze bijlage respecteert, is de uitloogproef niet vereist;
2. de concentraties van de overige verontreinigingen zijn lager dan de normen van bijlage 22;
3. de totaalconcentraties van de polycyclische aromatische koolwaterstoffen (PAK) voor de stromen asfaltgranulaat, gerecycleerde bitumineuze granulaten en zeefzand van asfalt wijken af van het hierboven vermeld punt 2. De specifieke normen voor de PAK's zijn van toepassing. Daarenboven dienen deze drie stromen niet te voldoen aan de norm betreffende de totaalconcentratie van minerale oliën zoals opgenomen in bijlage 22;
4. de verontreinigingen waarvan de uitbater de aanwezigheid vermoedt of waarvan hij, op basis; vervangen door, van eerdere onderzoeken, zelfcontrole of inventarissen, kennis heeft, én die niet opgenomen zijn in de tabel van bijlage 22, dienen te voldoen aan de interventienormen voor woonzone van de ordonnantie bodem;
5. bevat maximaal de volgende gehalten aan fysische verontreinigingen:
a. vlottende verontreinigingen: 5,0 cm3/kg droge stof;
b. niet-vlottende verontreinigingen: 1,0 % (massa/massa);
c. glas: 2,0 % (massa/massa).
§ 3. In afwijking op de voorwaarden van § 2 punten 1 tot en met 4, respecteren de gerecycleerde granulaten die gebruikt worden in direct contact met het grondwater de saneringsnormen van de ordonnantie bodem.
§ 4. De minister kan de tabel van bijlage 22 aanpassen aan de technische en wetenschappelijke vooruitgang of aan wijzigingen in Europese of regionale regelgevingen via een ministerieel besluit.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-96bfe3910bfccad5f3425b61 (context by lk-af2562de-94e3-4296-9389-7013a199709a)

```text
Art. 4.8.8.TOEKOMSTIG_RECHT.
[1 Gebruik
§ 1. Het gebruik van gerecycleerde granulaten in een "Bijzondere zone", zoals bepaald in bijlage 3 van het besluit van de Brusselse Hoofdstedelijke Regering van 29 maart 2018 tot vaststelling van de interventienormen en saneringsnormen, is verboden.
§ 2. De dikte van de aangebrachte laag van gerecycleerde granulaten is beperkt tot het strikt noodzakelijke in het kader van het bouwproject.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 2.TOEKOMSTIG_RECHT.
[1 - Controle van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-7b1bebdb0842629d66cd451d (context by lk-b23e82bb-f9ea-40c3-8e2f-baa7a1bfeae9)

```text
Art. 4.9.4. [1 Gronden, of gerecycleerde granulaten, waarvan de concentraties aan verontreinigingen lager of gelijk zijn dan de sanerings normen van de ordonnantie bodem, kunnen in of op de bodem, of in een ander materiaal zoals bepaald door artikel 4.8.1 § 1, 1., gebruikt worden.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 3, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa)

```text
Art. 4.7.14. [1 Inrichting voor de verwerking door desinfectie
§ 1. De inrichting voor verwerking door desinfectie voldoet minimum aan de volgende vereisten:
1. de reductie van het aantal micro-organismen, gemeten door telling van de levensvatbare aerobe bacterieflora, is gelijk aan of hoger dan 5 log10;
2. het monster omvat geen specifieke bacteriële indicatoren zoals enterobacteriën, Staphylococcus aureus, Pseudomonas aeruginosa, en andere indicator micro-organismes als daartoe aanleiding is;
3. indien de wijziging van het uitzicht van de afvalstoffen wordt veroorzaakt door vermaling, heeft minstens 80 % van het verwerkte afval een granulometrie kleiner dan 30 mm.
§ 2. De inrichting voor de verwerking door desinfectie is uitgerust met middelen voor continue controle van het goede procesverloop. Een alarmsysteem meldt alle onregelmatigheden. In het geval van een onregelmatigheid en/of wanneer het resultaat van de verwerking door desinfectie niet gegarandeerd kan worden, wordt de afvalstoffen verwerkt als risicohoudende afvalstoffen van de zorg.
§ 3. In de inrichting voor de verwerking door desinfectie mogen enkel risicohoudende afvalstoffen van de zorg worden gehanteerd die verpakt zijn conform bijlage 18.
§ 4. De verwerking door desinfectie van risicohoudende afvalstoffen van de zorg vindt plaats binnen een termijn die toelaat dat alle gevaar en hinder voor het leefmilieu en de volksgezondheid vermeden wordt.
§ 5. Er wordt een register van verwerking van risicohoudende afvalstoffen van de zorg bijgehouden. Voor elke cyclus van de verwerking door desinfectie vermeldt het:
1. de registratie van gedetailleerde gegevens betreffende de kritieke parameters voor beheersing van de behandeling;
2. het verslag van de vastgestelde technische problemen en de eventueel uitgevoerde herstellingen.
De gegevens worden geregistreerd voor elke cyclus en bijgehouden op zodanige manier dat de exploitant en de bevoegde overheid de werking van de inrichting kunnen controleren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 7, 005; Inwerkingtreding : 29-07-2023>
HOOFDSTUK 8. [1 - Gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa)

```text
Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:
1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;
2. zich niet vermengen met de bodem.
§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater.
§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:
1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;
2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;
3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;
4. ze hebben een stabiliserende of dragende functie voor de constructie;
5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;
6. deze voorwaarden worden vermeld in het typebestek indien aanwezig.
§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren.
§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:
1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;
2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;
3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;
4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden.
§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9.
§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-88fa75306343117f24b960be (context by lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

