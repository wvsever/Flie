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
  "seconds": 9.6,
  "detail": "run by the remote factory executor at 9da5bb62f9ca8654e83c671d2e3c5bf8f92c802e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 9da5bb62f9ca8654e83c671d2e3c5bf8f92c802e"
 }
]
```

## lk-596c8184-ccab-4527-9e90-d5cf23b79eb5

- inputSha256: `4ecd37434c16a36ad5dafd1aabfe1ad0f5f9c0f793bb591a17fd97e595085f2b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ed4bf9216d9c5365b9f37521 (context), eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (cited), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-596c8184-ccab-4527-9e90-d5cf23b79eb5","kind":"obligation","title":"REACH Annex II 0.2.5: date, revision marking and change notice on the safety data sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging."}],"actor":{"text":"Supplier compiling or revising a safety data sheet.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must state on the first page the date on which the safety data sheet was compiled. For a revised safety data sheet, must state on the first page the date of compilation marked as \"Revision: (date)\" and one or more indications of which version is replaced, such as a version number, a revision number or the date of supersession. When a revised version is provided to recipients, must bring the changes to their attention in section 16.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Revision date, revision marking and indication of the replaced version: only for revised safety data sheets.","evidenceIds":["e3"]},{"text":"Notice of the changes: when the sheet has been revised and the new, revised version is provided to recipients.","evidenceIds":["e2"]}],"exceptions":[{"text":"The changes need not be brought to attention in section 16 if they are indicated elsewhere.","evidenceIds":["e2"]}],"limitations":["The version metadata alone does not establish that the SDS is legally current. Article 31(9) governs update triggers and distribution.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc

- inputSha256: `fcee207df94f3138f99f1630d98772f6c1d1677f623e635d5f8db5ad3234bb4d`
- dependencyDigests: `{"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32": "87ee726a4af675e603247f83e27fe21b7233dc1e90d20f4c72db2993d72e0ba7", "lk-f7738340-e560-4d7a-9232-113c839d0115": "498e62343884a3892d6cfc24870946d0c37c868374cbff583d406678c6ae206b"}`
- passages: eu-reach-regulation-1907-2006/p-b24307b2de743611584f52ee (context), eu-reach-regulation-1907-2006/p-5c7a6b0b5a2585121cf54f8d (cited), eu-reach-regulation-1907-2006/p-47766ef72cf4b5a7667e94d4 (context), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context), eu-reach-regulation-1907-2006/p-ca5978705e2a22911784e130 (cited), eu-reach-regulation-1907-2006/p-5cdce40254c4a95eda91574f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc","kind":"obligation","title":"REACH Annex XVII entry 74: diisocyanate training records and renewal","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"Het succesvol voltooien van de in de punten 4 en 5 bedoelde opleiding moet door de werkgever of de zelfstandige worden gedocumenteerd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-5c7a6b0b5a2585121cf54f8d","quote":"De opleiding wordt ten minste om de vijf jaar vernieuwd."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ca5978705e2a22911784e130","quote":"de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid."}],"actor":{"text":"Employer or self-employed person subject to entry 74 training requirements.","evidenceIds":["e1"]},"action":{"text":"Document successful completion of the training in points 4 and 5.","evidenceIds":["e1"]},"conditions":[{"text":"Industrial or professional use covered by entry 74 point 1, for which the concentration exception does not apply (0.1% by weight or more, individually or in combination).","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Renew training at least every five years.","evidenceIds":["e2"]}],"limitations":["Entry 74 point 8. This retains completion documentation and the renewal interval as linked training-record requirements; a further atomic split would require a separately verified need. A verified combined concentration below 0.1% by weight does not trigger point 1 training; unknown composition is not an exception. Supports evidence and reminders without automatic job blocking.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-e3d1db20-1294-4f85-87fb-b8797cb21f32","evidenceIds":["e3","e4","e5"],"note":"Point 1 supplies the professional-use training trigger."},{"type":"DEPENDS_ON","target":"lk-f7738340-e560-4d7a-9232-113c839d0115","evidenceIds":["e1"],"note":"Point 8 documents completion of the application-specific training referred to in points 4 and 5."}]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000008

- inputSha256: `fac46101bf12374c27739093375cd8e14c7d86ccf6bbef88abdf4fde148c1e5a`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-896480c431fec6334b315ba4 (context), eu-construction-products-regulation-2024-3110/p-4165880951fa00a7df63522f (cited), eu-construction-products-regulation-2024-3110/p-5236589dc87ccf647c690b31 (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-a8ffc179d337468bf7e7e557 (context), eu-construction-products-regulation-2024-3110/p-95fbf393b2ba41d0552d96a8 (cited), eu-construction-products-regulation-2024-3110/p-473e6802876bd2bc83f6a2d1 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000008","kind":"reference","title":"CPR Annex IV, point 2.1: the instructions for use and safety information must cover safety during transport, installation, de-installation, maintenance, dismantling and demolition","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"de potentiële risico’s die het product en elk redelijkerwijs voorzienbaar verkeerd gebruik ervan met zich meebrengen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"aanwijzingen voor de montage, installatie en aansluiting, inclusief tekeningen, diagrammen en, indien relevant, de wijze van bevestiging aan andere producten en delen van bouwwerken;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"aanwijzingen voor veilige bediening en veilig onderhoud, met inbegrip van de beschermingsmaatregelen die tijdens die handelingen moeten worden getroffen;"},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"indien nodig, aanwijzingen voor de opleiding van de installateurs of gebruikers;"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-4165880951fa00a7df63522f","quote":"Veiligheid tijdens het vervoer, de installatie, de de-installatie, het onderhoud, de ontmanteling en de sloop:"},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-95fbf393b2ba41d0552d96a8","quote":"1. Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie worden verstrekt met betrekking tot bouwproducten die onder een geharmoniseerde technische specificatie of een Europese technische beoordeling vallen. De inhoud van de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie is opgenomen in bijlage IV."},{"id":"e10","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e11","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer, who must ensure that the product is accompanied by the information referred to in Annex IV.","evidenceIds":["e6"]},"action":{"text":"Must include, for safety during transport, installation, de-installation, maintenance, dismantling and demolition: (a) the potential risks posed by the product and by any reasonably foreseeable misuse of it; (b) instructions for assembly, installation and connection, including drawings, diagrams and, where relevant, the means of attachment to other products and parts of construction works; (c) instructions for safe operation and maintenance, including the protective measures to be taken during those operations; (d) where necessary, instructions for the training of installers or users; (e) information on what to do in case of product defects or accidents.","evidenceIds":["e6","e7","e1","e2","e3","e4","e5"]},"conditions":[{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough for the Chapter III duties of economic operators (Article 20(1)). Article 9(1) describes the second case more broadly, as products covered by a European technical assessment.","evidenceIds":["e8","e9"]}],"timing":[{"text":"When making the product available on the market.","evidenceIds":["e6"]},{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e10","e11"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. Annex IV and Article 9 apply from 7 January 2025 and Article 22 from 8 January 2026 (Article 96), but under Article 95(9) these dates do not by themselves start the manufacturer's duty for a product family. How Article 95(9) applies to a product CE-marked solely on the basis of a European technical assessment is also UNKNOWN.","The importer has its own duty to ensure that the Annex IV information accompanies the product (Article 24(3)); that duty is outside this record. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","The rules on language (Article 22(6)) and on the form of the information (Article 91(2)) are outside this record.","Point 2.1 is one part of Annex IV; the other points are outside this record. Annex IV is not Article 96, although the archive index labels its passages so.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the risks of the product itself and all phases of point 2.1 were added, and the manufacturer duty, the product scope and the family-specific start were given evidence from Articles 9(1), 20(1), 22(6) and 95(9). Not yet independently reviewed."]}
```

## lk-891cfb40-5a92-49f9-ae0c-000000000009

- inputSha256: `72aa3af91df88ef1e90becb97db17d32062180de139ad6078b9fdcd116d591e2`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-4165880951fa00a7df63522f (context), eu-construction-products-regulation-2024-3110/p-5236589dc87ccf647c690b31 (cited), eu-construction-products-regulation-2024-3110/p-0feb32dcce5dee00c22c0c53 (context), eu-construction-products-regulation-2024-3110/p-4a5f43c6d8d146dc04d6abe7 (context), eu-construction-products-regulation-2024-3110/p-7b6fac3248b1310607b1d59e (cited), eu-construction-products-regulation-2024-3110/p-1124c7816862a4b1c03d93b1 (context), eu-construction-products-regulation-2024-3110/p-7722e71ec22463df2ae39136 (context), eu-construction-products-regulation-2024-3110/p-03b40845f39c9fa6a288216c (cited), eu-construction-products-regulation-2024-3110/p-5067b230d2c4acb54322596e (context), eu-construction-products-regulation-2024-3110/p-a8ffc179d337468bf7e7e557 (context), eu-construction-products-regulation-2024-3110/p-95fbf393b2ba41d0552d96a8 (cited), eu-construction-products-regulation-2024-3110/p-473e6802876bd2bc83f6a2d1 (context), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-891cfb40-5a92-49f9-ae0c-000000000009","kind":"reference","title":"CPR Annex IV, point 2.3: the instructions for use and safety information must cover the maintenance needed to preserve the performance of the product during its service life","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"een beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruikers moeten verrichten, alsook de in acht te nemen preventieve onderhoudsmaatregelen;"},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"het type en de frequentie van de inspecties en onderhoudswerkzaamheden die om veiligheids- en duurzaamheidsredenen vereist zijn en, waar nodig, de onderdelen die aan slijtage onderhevig zijn en de criteria voor de vervanging ervan;"},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7b6fac3248b1310607b1d59e","quote":"6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"Onderhoudsbehoeften met het oog op het behoud van de prestaties van het product gedurende de levensduur ervan:"},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-5236589dc87ccf647c690b31","quote":"informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-03b40845f39c9fa6a288216c","quote":"De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-95fbf393b2ba41d0552d96a8","quote":"1. Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie worden verstrekt met betrekking tot bouwproducten die onder een geharmoniseerde technische specificatie of een Europese technische beoordeling vallen. De inhoud van de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie is opgenomen in bijlage IV."},{"id":"e8","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e9","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer, who must ensure that the product is accompanied by the information referred to in Annex IV.","evidenceIds":["e3"]},"action":{"text":"Must include, on the maintenance needs for preserving the performance of the product during its service life: (a) a description of the adjustment and maintenance work to be carried out by users and the preventive maintenance measures to be observed; (b) the type and frequency of the inspections and maintenance required for safety and durability reasons and, where necessary, the parts subject to wear and the criteria for replacing them; (c) information on what to do in case of product defects or accidents.","evidenceIds":["e3","e4","e1","e2","e5"]},"conditions":[{"text":"The product is covered by a harmonised technical specification, OR it has been CE-marked on the basis of a European technical assessment; either one is enough for the Chapter III duties of economic operators (Article 20(1)). Article 9(1) describes the second case more broadly, as products covered by a European technical assessment.","evidenceIds":["e6","e7"]}],"timing":[{"text":"When making the product available on the market.","evidenceIds":["e3"]},{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e8","e9"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. Annex IV and Article 9 apply from 7 January 2025 and Article 22 from 8 January 2026 (Article 96), but under Article 95(9) these dates do not by themselves start the manufacturer's duty for a product family. How Article 95(9) applies to a product CE-marked solely on the basis of a European technical assessment is also UNKNOWN.","The importer has its own duty to ensure that the Annex IV information accompanies the product (Article 24(3)); that duty is outside this record. A construction company that only buys or installs products is not automatically an economic operator; its actual role must be established.","The rules on language (Article 22(6)) and on the form of the information (Article 91(2)) are outside this record.","\"Where necessary\" in point (b) qualifies only the parts subject to wear and their replacement criteria. Point 2.3 is one part of Annex IV; the other points are outside this record. Annex IV is not Article 96, although the archive index labels its passages so.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im3): the safety and durability ground and the reach of \"where necessary\" were corrected, point (c) was added, and the manufacturer duty, the product scope and the family-specific start were given evidence. Not yet independently reviewed."]}
```

## lk-a62bc821-b31c-46c5-853a-718bdf3e448b

- inputSha256: `9004489dda4de9bc8720b48638bb1b675abf6f3e43f692aba648bcf432f8aef6`
- dependencyDigests: `{}`
- passages: eu-construction-products-regulation-2024-3110/p-d27db463c9c43826ba194f26 (cited), eu-construction-products-regulation-2024-3110/p-7f6ff00a4480a3f58230b268 (cited), eu-construction-products-regulation-2024-3110/p-8901699a91abd21595c31ecf (context), eu-construction-products-regulation-2024-3110/p-06b0e81a3f5c756883303ca1 (context), eu-construction-products-regulation-2024-3110/p-218c780402d675e28306fef8 (cited), eu-construction-products-regulation-2024-3110/p-b00b697c73e5c88ab1c28501 (context), eu-construction-products-regulation-2024-3110/p-a0e7fd422e46bd34110ee851 (cited), eu-construction-products-regulation-2024-3110/p-d092721a41fab0b38bc03787 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a62bc821-b31c-46c5-853a-718bdf3e448b","kind":"obligation","title":"CPR Article 15(1): the declaration must follow the Annex V model, state performance for the essential characteristics and, where product requirements apply, state that they have been met","jurisdiction":"EU","regulatoryIds":["REG-f70b5d3d-5a4e-41e4-8a41-a7d3e07d4ac4"],"evidence":[{"id":"e1","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"1. De prestatie- en conformiteitsverklaring wordt opgesteld volgens het model in bijlage V. In de prestatie- en conformiteitsverklaring worden de prestaties van producten geformuleerd met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties of het Europees beoordelingsdocument."},{"id":"e2","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-218c780402d675e28306fef8","quote":"1. Wanneer een product onder een overeenkomstig de artikelen 5 of 6 vastgestelde geharmoniseerde technische specificatie valt, wordt de fabrikant onderworpen aan het toepasselijke beoordelings- en controlesysteem van bijlage IX en stelt hij een prestatie- en conformiteitsverklaring op voordat een dergelijk product in de handel wordt gebracht."},{"id":"e3","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-218c780402d675e28306fef8","quote":"De fabrikant van een product dat niet onder een geharmoniseerde technische specificatie valt, kan een prestatie- en conformiteitsverklaring afgeven overeenkomstig het desbetreffende Europese beoordelingsdocument en de Europese technische beoordeling."},{"id":"e4","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-7f6ff00a4480a3f58230b268","quote":"Wanneer overeenkomstig artikel 7 gespecificeerde productvereisten van toepassing zijn, wordt in de prestatie- en conformiteitsverklaring vermeld dat is aangetoond dat aan die eisen is voldaan."},{"id":"e5","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-d27db463c9c43826ba194f26","quote":"In afwijking van artikel 13, lid 1, mag een fabrikant besluiten de toepasselijke beoordeling en verificatie van de conformiteit van het product met de toepasselijke productvereisten niet te ondergaan en een prestatie- en conformiteitsverklaring niet op te stellen wanneer een van de volgende situaties van toepassing is:\na)\nhet product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:\ni)\nhet is vervaardigd in een niet-seriematig productieproces;\nii)\nhet is geproduceerd in verband met een specifieke bestelling;\niii)\nhet is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en\niv)\nhet voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;\nb)\nhet product is vervaardigd op een uitsluitend voor monumentenzorg geschikte manier in een niet-seriematig productieproces voor de deugdelijke renovatie van bouwwerken die als onderdeel van een als waardevol aangemerkt gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn, overeenkomstig de toepasselijke nationale regels."},{"id":"e6","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld."},{"id":"e7","sourceId":"eu-construction-products-regulation-2024-3110","passageId":"p-a0e7fd422e46bd34110ee851","quote":"Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt."}],"actor":{"text":"Manufacturer that draws up the declaration of performance and conformity. Article 15(1) itself names no actor; Article 13(1) makes the manufacturer draw it up, or lets it do so for a product not covered by a harmonised technical specification.","evidenceIds":["e2","e3"]},"action":{"text":"Must draw up the declaration according to the model in Annex V; must express the performance of the product in relation to its essential characteristics in accordance with the relevant harmonised technical specifications or the European assessment document; and, where product requirements specified under Article 7 apply, must state in the declaration that compliance with them has been demonstrated.","evidenceIds":["e1","e4"]},"conditions":[{"text":"A declaration of performance and conformity is drawn up.","evidenceIds":["e1","e2","e3"]},{"text":"For the statement on product requirements only: product requirements specified in accordance with Article 7 apply to the product.","evidenceIds":["e4"]}],"exceptions":[{"text":"Article 14: the manufacturer may decide not to draw up a declaration when one of these situations applies: the product is individually manufactured or custom-made and meets all of these conditions: made in a non-series production process, made for a specific order, installed in one single identified construction work by a manufacturer who is also responsible for the safe incorporation of the product into it, and compliant with the applicable national rules under the supervision of those designated as responsible for safe execution of the works; or it is made in a non-series process in a way suited exclusively to heritage conservation, for the proper renovation of officially protected construction works.","evidenceIds":["e5"]}],"timing":[{"text":"Article 95(9): the requirements and obligations for economic operators in Chapters I to III apply to a product family, or to a product category within it, only from one year after the adoption of the implementing act under Article 5(8) (making a harmonised standard mandatory) or under Article 6(1) that covers that family or category, unless that act sets a later application date. Economic operators may choose to apply those harmonised technical specifications earlier, from their entry into force, by following the procedure that leads to a declaration of performance and conformity.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Dutch text of Regulation (EU) 2024/3110 as published in the Official Journal; package rq-fe90abdb231098dfe13292eeb1992892. Corrigenda and amending acts are not archived, so later changes are not excluded. The English wording is a translation.","Covers paragraph 1 only. Article 15 also requires environmental sustainability performance (paragraphs 2 and 3) and the characteristics that must always be declared (paragraph 3), allows no marking other than the CE marking on the declaration (paragraph 4), and requires the information under Articles 31 or 33 of Regulation (EC) No 1907/2006 (REACH) to be supplied with it (paragraph 6). The fields of the Annex V model are not listed here.","UNKNOWN: the start date for any particular product family or category. No implementing act under Article 5(8) or 6(1) is archived. The general application date in Article 96 (8 January 2026) does not by itself start these duties for a product family. Products still placed on the market under Regulation (EU) No 305/2011 are outside this record.","No executable rule. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im2): the statement on product requirements, the evidence for the actor, the Article 14 exemption and the Article 95(9) timing were added, and the title was narrowed to paragraph 1. Not yet independently reviewed."]}
```

## lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005

- inputSha256: `cbd637db699324f0a258410cb308e5a9e10e0ef90a9e415595b998c43bba1b42`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context), eu-f-gas-regulation-2024-573/p-f763ed612c1144db7bea341e (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005","kind":"prohibition","title":"Placing on the market of stationary air-to-water split systems up to 12 kW with F-gases of GWP 150 or more prohibited from 2027","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;"},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2027"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"},{"id":"e16","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN"},{"id":"e17","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;"},{"id":"e18","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f763ed612c1144db7bea341e","quote":"“mobiel”: is gewoonlijk in beweging tijdens de werking;"},{"id":"e19","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;"},{"id":"e20","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"}],"actor":{"text":"Undertaking placing the air-to-water split systems on the Union market (Article 3(6)), including an undertaking that releases them for free circulation in the Union or uses manufactured equipment for its own purposes. Import as such is a wider notion (Article 3(7) also counts temporary storage and special customs procedures).","evidenceIds":["e3","e11","e19"]},"action":{"text":"Do not place on the market, from 1 January 2027, stationary air-to-water split systems with a rated capacity of up to and including 12 kW that contain or rely for their functioning on fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(b)).","evidenceIds":["e1","e2","e3","e13","e16"]},"conditions":[{"text":"Only stationary equipment is covered: the point stands in Annex IV under the heading 'STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN', and 'stationary' means normally not in motion during operation (Article 3(20); it also covers air conditioning for buildings that can be moved from one room to another). Mobile equipment, normally in motion during operation (Article 3(21)), is outside this point.","evidenceIds":["e16","e17","e18"]},{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(b), under the point 9 heading for split air-conditioning equipment and heat pumps, covers air-to-water split systems with a rated capacity up to and including 12 kW and a GWP of 150 or more (inclusive).","evidenceIds":["e15","e1","e13"]},{"text":"Annex IV footnote (1) treats as 'split' (category 9), and subjects to the same requirements, in the Dutch text 'vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen'. The words 'met twee luchtkanalen' (with two air ducts) can qualify only the air-conditioning equipment or also the heat pumps. The archived context points to the second reading (double-duct heat pumps and double-duct air conditioners): point 8, under the heading for stationary equipment, separately lists self-contained heat pumps, which would be left without object if every fixed heat pump were split. The exact reach stays unknown on the archived Dutch text alone.","evidenceIds":["e14","e13","e16","e20"]},{"text":"The Article 11(1) prohibition covers the listed products, including their parts, and equipment.","evidenceIds":["e3"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(b) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2027 (not yet reached on 23 December 2026). From 1 January 2035, point 9(d) prohibits split systems up to and including 12 kW containing any F-gas (lk-b3f6e8d1-a37b-4ce2-9d81-b6c21f3a0007).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Commission Implementing Regulation (EU) 2026/2486 is an unread source: it is listed in the project's acquisition list (docs/texts-to-download.md) as concerning indoor-installed monoblock heat pumps, but it is not archived. Whether it exempts any equipment from point 9(b), and its scope, conditions, period and labelling, stay unknown. No other Article 11(5) implementing act for point 9(b) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Annex IV footnote (1) was read against the archived Dutch text only; no other language version is archived, so whether 'met twee luchtkanalen' also qualifies the heat pumps stays unknown (same open question in lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008).","Source: archived Dutch consolidated text of Regulation (EU) 2024/573 of 20 February 2024 (EUR-Lex consolidation, with corrigenda markers C2 and C3); the authentic Official Journal text and any later amendments or corrigenda are not archived and stay unknown. Check gas classification (Annex I, II, VI) and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-23: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions and the point 9 heading; added the footnote 1 split classification, the Article 11(1) military, repair-parts, unlawful-placing and one-year proof rules, the Article 11(2) ecodesign and Article 11(5) implementing-act exemptions with Article 12(2) and 12(15) labelling, the Article 3(42) definition, the unarchived Implementing Regulation (EU) 2026/2486 as unknown and the separate Article 13(19) commissioning rule.","LR5 improvement 2026-12-23 (second correction): limited to stationary equipment, footnote 1 stated as an open reading instead of covering all fixed heat pumps, import narrowed to release for free circulation, unread Implementing Regulation moved from exceptions to limitations."]}
```

## lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41

- inputSha256: `9d19b4a3e3b9232d4ec33fd1c6c9faef35b310360dd04fe54651f9dbd053ab55`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-0af1664dffb62965cb24ed4f (cited), eu-reach-regulation-1907-2006/p-11d6848d4380a24be99c45ca (cited), eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (cited), eu-reach-regulation-1907-2006/p-25c2ae73cf1bf74c7f0de471 (context), eu-reach-regulation-1907-2006/p-f0bbf8f74fd1c0b2606ad83a (context), eu-reach-regulation-1907-2006/p-57d42c3879418cbfc643f090 (cited), eu-reach-regulation-1907-2006/p-72b6beb7119c954917e072f6 (context), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (cited), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41","kind":"threshold","title":"REACH Annex XVII Appendix 7(1)(a): a required asbestos label must be at least 5 cm high and 2.5 cm wide","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11d6848d4380a24be99c45ca","quote":"het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0af1664dffb62965cb24ed4f","quote":"Op asbest bevattende voorwerpen of op hun verpakking moet het hierna omschreven etiket zijn aangebracht:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-57d42c3879418cbfc643f090","quote":"3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage."},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld."}],"actor":{"text":"Suppliers of articles containing asbestos fibres where a derogation of entry 6 allows the placing on the market.","evidenceIds":["e3"]},"action":{"text":"Where the Appendix 7 label is required, the label must follow the model and be at least 5 cm high and 2.5 cm wide.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Entry 6 point 3: placing on the market and use of articles containing these fibres under the entry 6 exceptions may be allowed only if suppliers ensure, before placing on the market, that the articles are labelled in accordance with Appendix 7.","evidenceIds":["e3"]},{"text":"The label is affixed to the article containing asbestos or to its packaging.","evidenceIds":["e2"]}],"exceptions":[{"text":"Point 2(b): where an article has asbestos-based parts, a label on those parts is enough. No label is required if the small size or unsuitable packaging makes it impossible to affix a label to the part.","evidenceIds":["e4"]},{"text":"Point 4, unpackaged articles: where a label, tag or direct print cannot reasonably be applied, for example because of the limited size of the article, the point 3.1 information is given in an accompanying notice instead.","evidenceIds":["e5"]}],"quantities":[{"text":"Minimum height 5 cm and minimum width 2.5 cm.","evidenceIds":["e1"]}],"limitations":["Appendix 7 point 1(a) only, read with entry 6 point 3. The other requirements of Appendix 7 (colours, warning text, crocidolite wording, placement, packaging, language and additional safety advice) are not stated here. A label gives no permission to market, use or reuse asbestos; entry 6 point 1 prohibits this apart from its exceptions. Whether Belgium allows any such marketing was not verified.","Article 67(1) separately exempts scientific research and development (record lk-8c75521e-6cd8-4ae0-9d0d-cd1016f51840).","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Correction of 23 December 2026: read in the archived Dutch consolidation of 22 June 2026 (version 069.002), which states that it has no legal force. The authentic Official Journal texts of the regulation and its amendments were not read."]}
```

## lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005

- inputSha256: `1a0ceaf1c0be512385ae563c97f4d126075b0fbff39fd683fa3ce6fa1b7910f8`
- dependencyDigests: `{}`
- passages: eu-cyber-resilience-act-2024-2847/p-ce4a6f566c1dcc4e210af04e (context), eu-cyber-resilience-act-2024-2847/p-932661a36c657c87d0cd444c (cited), eu-cyber-resilience-act-2024-2847/p-53a46caedf7d5db92c1c4d9f (context), eu-cyber-resilience-act-2024-2847/p-6750d9992e113273747a6a66 (context), eu-cyber-resilience-act-2024-2847/p-b6516009617b218514f78b9a (cited), eu-cyber-resilience-act-2024-2847/p-5c2c7843493d81204bde08b6 (context), eu-cyber-resilience-act-2024-2847/p-548a313d2e8b270ceb546eb7 (context), eu-cyber-resilience-act-2024-2847/p-25fc9ee2be5eec6d93d7b4b7 (cited), eu-cyber-resilience-act-2024-2847/p-5fa4fd6b0aa9b82ac95b1ef5 (context), eu-cyber-resilience-act-2024-2847/p-3b488b4dd223d28584ceeb1e (context), eu-cyber-resilience-act-2024-2847/p-3ea3848bfd46c583fe14ae28 (cited), eu-cyber-resilience-act-2024-2847/p-90b34054b794b3e4673b4c87 (cited), eu-cyber-resilience-act-2024-2847/p-527f15ce20b8758644038fb2 (context), eu-cyber-resilience-act-2024-2847/p-ba1646247e866b97c7381d0d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005","kind":"obligation","title":"Cyber Resilience Act Annex I, part II, point 8: available security updates must be distributed without delay, free of charge (unless otherwise agreed with a business user for a tailor-made product) and with advice to users; from 11 December 2027","jurisdiction":"EU","regulatoryIds":["REG-08eb28ef-900f-4ffa-bde0-51784be06bad"],"evidence":[{"id":"e1","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld"},{"id":"e2","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen."},{"id":"e3","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat"},{"id":"e4","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-b6516009617b218514f78b9a","quote":"“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;"},{"id":"e5","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-932661a36c657c87d0cd444c","quote":"ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld en — tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat — kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen."},{"id":"e6","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-25fc9ee2be5eec6d93d7b4b7","quote":"Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt."},{"id":"e7","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-3ea3848bfd46c583fe14ae28","quote":"Deze verordening is van toepassing met ingang van 11 december 2027."},{"id":"e8","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-90b34054b794b3e4673b4c87","quote":"Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026."},{"id":"e9","sourceId":"eu-cyber-resilience-act-2024-2847","passageId":"p-ba1646247e866b97c7381d0d","quote":"Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd."}],"actor":{"text":"Manufacturer: the person who develops or manufactures products with digital elements, or has them designed, developed or manufactured, and markets them under its own name or trademark, for payment, through monetisation or free of charge.","evidenceIds":["e4"]},"action":{"text":"Must ensure that available security updates that address identified security issues are distributed without delay and free of charge, accompanied by advisory messages with the relevant information for users, including on any action to be taken.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Security updates are available to address identified security issues.","evidenceIds":["e1","e5"]},{"text":"The manufacturer must meet the vulnerability-handling requirements of Annex I, part II, when placing the product on the market and during the support period (Article 13(8)).","evidenceIds":["e6"]}],"exceptions":[{"text":"Only to \"free of charge\": a manufacturer and a business user may agree otherwise for a tailor-made product with digital elements. The clause stands between \"without delay\" and \"free of charge\"; the duties to distribute without delay and to add advice are not affected.","evidenceIds":["e3","e5"]}],"timing":[{"text":"Without delay (onverwijld) once the updates are available; the text gives no number of days.","evidenceIds":["e1","e5"]},{"text":"Applies from 11 December 2027, the general application date; this requirement is not among the provisions that apply earlier (Article 71(2)).","evidenceIds":["e7","e8"]},{"text":"For products placed on the market before 11 December 2027, the requirements apply only if the product is substantially modified from that date (Article 69(2)).","evidenceIds":["e9"]}],"limitations":["Read in the archived Dutch consolidated text of Regulation (EU) 2024/2847 (source eu-cyber-resilience-act-2024-2847, with corrigenda C1 and C2). The authentic Official Journal text, delegated and implementing acts and any later amendment are not archived and were not read.","The length of the support period and the period during which issued updates must remain available (Article 13(8) and (9)) are not restated.","The product scope of Article 2 and its exclusions are not restated. Whether Flie is a covered product, or who would be its manufacturer, is not decided. Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): point 8 was quoted as one continuous passage, the agreement with a business user was limited to \"free of charge\", and the application date and transition were added. Not yet independently reviewed."]}
```

## lk-bf284f5c-2b18-45f1-bf56-000000000001

- inputSha256: `a9c5ee17e5772bc69ded51c769692c7114e903fa1bce738dcf89832f96fb0b2a`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7f20964fac466c180cf8beac (context), eu-clp-regulation-1272-2008/p-4858eb448e92a5557dd8b977 (cited), eu-clp-regulation-1272-2008/p-f0820b479ce8cfc03bd5bf42 (context), eu-clp-regulation-1272-2008/p-d0f41771cba642cd320a7318 (context), eu-clp-regulation-1272-2008/p-42af2978fd14645258f6be37 (cited), eu-clp-regulation-1272-2008/p-8e8b133d626665d0406ae3b0 (context), eu-clp-regulation-1272-2008/p-61cd2a31e9b52b3136954791 (context), eu-clp-regulation-1272-2008/p-d96e06a8aeaa6bdf07a449d1 (cited), eu-clp-regulation-1272-2008/p-6cae4502e68066d33c1d5a58 (context), eu-clp-regulation-1272-2008/p-258151f0bea1dd32bd5e8320 (context), eu-clp-regulation-1272-2008/p-b2b3ae4700b06d86d9453d8a (cited), eu-clp-regulation-1272-2008/p-dc5fee5e8938c8fafc83f917 (context), eu-clp-regulation-1272-2008/p-2a56ff8fe43e2b4a656e3d66 (context), eu-clp-regulation-1272-2008/p-7335a09750685a3b206c495c (cited), eu-clp-regulation-1272-2008/p-c8aedc3091adc5e3fb52947f (context), eu-clp-regulation-1272-2008/p-aa26902f8ad12e68300d6829 (cited), eu-clp-regulation-1272-2008/p-98d75ac565ee3794e32b435b (context), eu-clp-regulation-1272-2008/p-01ada545e75ab6959d61d9e9 (context), eu-clp-regulation-1272-2008/p-8fe3897055308980fe61eea9 (cited), eu-clp-regulation-1272-2008/p-2372e2f90b6ff4e88ff1d0c6 (context), eu-clp-regulation-1272-2008/p-b6da3914aba2e8f2ef022249 (context), eu-clp-regulation-1272-2008/p-fe7d606871564549a6b095a3 (cited), eu-clp-regulation-1272-2008/p-be0633f716eaf9637aada202 (context), eu-clp-regulation-1272-2008/p-245c0898b0b47fbb345ce186 (context), eu-clp-regulation-1272-2008/p-d146310f1f6688d219cf0aa9 (cited), eu-clp-regulation-1272-2008/p-9c820443c607e016e306e9c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf284f5c-2b18-45f1-bf56-000000000001","kind":"reference","title":"CLP Annex IV: P371 (\"In case of major fire and large quantities:\") is listed for oxidising liquids and oxidising solids category 1 and desensitised explosives category 4, and is used in the combination P371 + P380 + P375","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4858eb448e92a5557dd8b977","quote":"P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-42af2978fd14645258f6be37","quote":"26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;"},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d96e06a8aeaa6bdf07a449d1","quote":"4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen."},{"id":"e4","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4858eb448e92a5557dd8b977","quote":"Oxiderende vaste stoffen (afdeling 2.14) | 1\nOngevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4"},{"id":"e5","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-b2b3ae4700b06d86d9453d8a","quote":"P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1\nOxiderende vaste stoffen (afdeling 2.14) | 1\nOngevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4"},{"id":"e6","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7335a09750685a3b206c495c","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378"},{"id":"e7","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-aa26902f8ad12e68300d6829","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378"},{"id":"e8","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-8fe3897055308980fe61eea9","quote":"Veiligheidsaanbevelingen i.v.m. reactie | P370+ P380+ P375 | P370+ P380+ P375 | P370+ P380+ P375 | P371+ P380 + P375"},{"id":"e9","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fe7d606871564549a6b095a3","quote":"3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel."},{"id":"e10","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-d146310f1f6688d219cf0aa9","quote":"1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld."}],"actor":{"text":"Supplier: the manufacturer, importer, downstream user or distributor that places the substance or mixture on the market (Art. 2(26)); it must have a hazardous product labelled before doing so (Art. 4(4)).","evidenceIds":["e2","e3"]},"action":{"text":"P371 is only an opening phrase. Annex IV lists it for the classes in the conditions and lists, for the same classes, the combined statement P371 + P380 + P375 (in case of major fire and large quantities: evacuate; fight the fire remotely because of the risk of explosion). The Annex I label tables for these classes give only that combination for P371. The supplier uses it on the label where it is selected for the product.","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The product is classified as an oxidising liquid (section 2.13) category 1, an oxidising solid (section 2.14) category 1 or a desensitised explosive (section 2.17) category 4.","evidenceIds":["e1","e4"]},{"text":"The statement is chosen for the label with the Annex IV part 1 criteria, taking account of the hazard statements and the intended or identified uses (Art. 22(3)); a statement that is clearly redundant or clearly unnecessary for the product or packaging is left off the label (Art. 28(1)).","evidenceIds":["e9","e10"]}],"limitations":["Read in the archived Dutch consolidated text of 1 July 2026 (source eu-clp-regulation-1272-2008; research package rq-c5a7249c2798dea292e377bc81780f5d). That copy states that it is for information only and not legally binding. The authentic Official Journal texts of the Regulation and of the acts amending Annex IV are not archived and were not read.","The archive labels Annex IV passages \"Art. 62\" by inheritance; the actual place is Annex IV. Not an automatic chemical classification, workplace safety instruction, risk assessment or executable rule; the product-specific label and safety data sheet decide which statements apply to a product. Empty arrays do not establish absence of conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): the complete P371 entry was quoted and the combination P371 + P380 + P375 was added. Not yet independently reviewed."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (context by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5)

```text
10.2.1.1. Werknemers
10.2.1.2. Consumenten
10.2.1.3. Indirecte blootstelling van mensen via het milieu
10.2.2. Milieu
10.2.2.1. Aquatisch compartiment (inclusief sediment)
10.2.2.2. Terrestrisch compartiment
10.2.2.3. Luchtcompartiment
10.2.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
enz.
10.x. Algehele blootstelling (gecombineerd voor alle relevante bronnen waar de stof wordt uitgestoten/vrijkomt)
10.x.1 Gezondheid van de mens (gecombineerd voor alle blootstellingsrouten)
10.x.1.1.
10.x.2 Milieu (gecombineerd voor alle emissiebronnen)
10.x.2.1.
▼M58
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
DEEL A
0.1. Inleiding
0.1.1. Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt.
```

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (cited by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5; excerpt; retrieve the complete passage with source.passages)

```text
[... 1120 characters before]
voorlichten over de gevaren van een stof of mengsel en informatie moet verstrekken over hoe de stof of het mengsel veilig kan worden opgeslagen, gehanteerd en verwijderd.
0.2.2. De informatie die in veiligheidsinformatiebladen wordt verstrekt, moet ook voldoen aan de voorschriften van Richtlijn 98/24/EG. Het veiligheidsinformatieblad moet met name werkgevers in staat stellen na te gaan of er gevaarlijke chemische agentia op de werkplek aanwezig zijn en de eventuele risico’s van het gebruik ervan voor de veiligheid en de gezondheid van de werknemers te beoordelen.
0.2.3. De informatie in het veiligheidsinformatieblad moet duidelijk en beknopt zijn. Het veiligheidsinformatieblad moet worden opgesteld door een bevoegde persoon, die rekening houdt met de specifieke behoeften en kennis van het gebruikerspubliek, voor zover die bekend zijn. Leveranciers van stoffen en mengsels moeten ervoor zorgen dat die bevoegde personen de juiste opleiding, en ook bijscholing, krijgen.
0.2.4. In het veiligheidsinformatieblad moet eenvoudige, duidelijke en precieze taal worden gebruikt en moeten jargon, acroniemen en afkortingen worden vermeden. Vermeldingen zoals “kan gevaarlijk zijn”, “geen gevolgen voor de gezondheid”, “veilig in de meeste gebruiksomstandigheden”, “ongevaarlijk” of andere vermeldingen die erop wijzen dat de stof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, met inbegrip van de bijlagen, moeten worden genummerd en moeten ofwel een aanduiding bevatten van de lengte van het veiligheidsinformatieblad (zoals “blz. 1 van 3”) ofwel een aanduiding of er nog een bladzijde volgt (zoals “Vervolg op de volgende bladzijde” of “Einde van het veiligheidsinformatieblad”).
0.4. Inhoud van het veiligheidsinformatieblad
De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd. Het veiligheidsinformatieblad mag geen blanco punten bevatten.
0.5. Andere informatievoorschriften
In bepaalde gevallen kan het, gezien de zeer diverse eigenschappen van stoffen en mengsels, nodig zijn in de desbetreffende punten aanvullende relevante en beschikbare informatie te vermelden.
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of
[... 1327 characters after]
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (context by lk-596c8184-ccab-4527-9e90-d5cf23b79eb5)

```text
1. RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
In deze rubriek van het veiligheidsinformatieblad wordt voorgeschreven hoe de stof of het mengsel moet worden geïdentificeerd en hoe de geïdentificeerde vormen van gebruik, de naam van de leverancier van de stof of het mengsel en de contactgegevens van de leverancier van de stof of het mengsel, inclusief contactgegevens voor noodgevallen, in het veiligheidsinformatieblad moeten worden verstrekt.
1.1. Productidentificatie
Verstrek de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008 wanneer het een stof betreft, en overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008 wanneer het een mengsel betreft, en zoals vermeld op het etiket in de officiële taal/talen van de lidstaat/lidstaten wanneer de stof of het mengsel in de handel is gebracht, tenzij de betrokken lidstaat/lidstaten anders bepaalt/bepalen.
Voor registratieplichtige stoffen moet de productidentificatie overeenkomen met de in de registratie opgegeven productidentificatie en moet het krachtens artikel 20, lid 3, van deze verordening toegekende registratienummer eveneens worden vermeld. Er mogen aanvullende identificaties worden verstrekt, ook als ze niet zijn gebruikt in de registratie.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Er mag één veiligheidsinformatieblad worden verstrekt voor meer dan één stof of mengsel wanneer de informatie in dat veiligheidsinformatieblad voldoet aan de voorschriften van deze bijlage voor elk van die stoffen of mengsels.
Wanneer verschillende vormen van een stof worden behandeld in één veiligheidsinformatieblad, wordt de desbetreffende informatie voor elke vorm opgenomen, waarbij duidelijk wordt aangegeven welke informatie verband houdt met welke vorm. Als alternatief kan per vorm of per groep vormen een afzonderlijk veiligheidsinformatieblad worden opgesteld.
Als het veiligheidsinformatieblad betrekking heeft op een of meer nanovormen of stoffen die nanovormen omvatten, wordt dit aangegeven met het woord “nanovorm”.
Andere identificatiemiddelen
Eventueel mogen ook andere namen of synoniemen waarmee de stof of het mengsel is geëtiketteerd of waaronder het algemeen bekend is, worden verstrekt.
Wanneer het mengsel een unieke formule-identificatie (UFI) heeft overeenkomstig deel A, punt 5, van bijlage VIII bij Verordening (EG) nr. 1272/2008 en die UFI in het veiligheidsinformatieblad wordt vermeld, wordt de UFI in dit punt vermeld.
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen).
Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-b24307b2de743611584f52ee (context by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

```text
5. Onderdelen van de opleiding:
a) een basisopleiding, met inbegrip van online-opleiding, over:
— de chemische samenstelling van diisocyanaten;
— de toxicologische risico’s (waaronder acute toxiciteit);
— blootstelling aan diisocyanaten;
— grenswaarden voor beroepsmatige blootstelling;
— hoe sensibilisatie zich kan ontwikkelen;
— geur als indicatie van gevaar;
— het verband tussen vluchtigheid en risico’s;
— de viscositeit, de temperatuur en het moleculair gewicht van diisocyanaten;
— persoonlijke hygiëne;
— de benodigde persoonlijke beschermingsmiddelen, met instructies over het correcte gebruik en de beperkingen daarvan;
— de risico’s bij contact met de huid en blootstelling via inademing;
— het verband tussen de gekozen toepassing en de risico’s;
— huid- en ademhalingsbescherming;
— ventilatie;
— schoonmaken, lekkages, onderhoud;
— verwijdering van lege verpakkingen;
— bescherming van omstanders;
— het onderscheiden van de kritieke stadia in de omgang met het materiaal;
```

### eu-reach-regulation-1907-2006 p-5c7a6b0b5a2585121cf54f8d (cited by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

```text
— specifieke nationale codesystemen (indien van toepassing);
— veiligheid door gedrag;
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid;
b) opleiding op een middelhoog niveau, met inbegrip van onlineopleiding, over:
— aanvullende gedragsgerelateerde aspecten;
— onderhoud;
— veranderingsmanagement;
— evaluatie van bestaande veiligheidsvoorschriften;
— het verband tussen de gekozen toepassing en de risico’s;
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid;
c) opleiding op een hoger niveau, met inbegrip van onlineopleiding, over:
— alle benodigde aanvullende certificering voor de behandelde specifieke toepassingen;
— spuiten buiten een spuitcabine;
— open hantering van hete of warme formuleringen (> 45 °C);
— certificaten of schriftelijke stukken die aantonen dat een opleiding met succes is voltooid.
6. De opleiding moet voldoen aan de eisen van de lidstaat waar de industriële of beroepsmatige gebruiker(s) actief is/zijn. De lidstaten mogen hun eigen nationale voorschriften betreffende het gebruik van de stoffen of mengsels toepassen of blijven toepassen mits aan de in de punten 4 en 5 vastgestelde minimumvoorschriften wordt voldaan.
7. De in punt 2, onder b), genoemde leverancier zorgt ervoor dat de ontvangers opleidingsmateriaal en cursussen overeenkomstig de punten 4 en 5 krijgen in een officiële taal van de lidstaat waar de stof(fen) of het/de mengsel(s) worden geleverd. De opleiding is afgestemd op de specifieke kenmerken van de geleverde producten, waaronder de samenstelling, de verpakking en het ontwerp daarvan.
8. Het succesvol voltooien van de in de punten 4 en 5 bedoelde opleiding moet door de werkgever of de zelfstandige worden gedocumenteerd. De opleiding wordt ten minste om de vijf jaar vernieuwd.
9. De lidstaten nemen in hun verslagen uit hoofde van artikel 117, lid 1, de volgende informatie op:
a) alle eventueel door hen gestelde opleidingseisen en andere risicobeheersmaatregelen in verband met het industrieel en beroepsmatig gebruik van diisocyanaten waarin de nationale wetgeving voorziet;
```

### eu-reach-regulation-1907-2006 p-47766ef72cf4b5a7667e94d4 (context by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

```text
b) het jaarlijkse aantal gemelde en erkende, aan diisocyanaten gerelateerde gevallen van beroepsastma en van beroepsaandoeningen van de luchtwegen en de huid;
c) de nationale grenzen voor beroepsmatige blootstelling voor diisocyanaten, in voorkomend geval;
d) informatie over handhavingsactiviteiten met betrekking tot deze beperking.
10. Deze beperking geldt onverminderd andere wetgeving van de Unie inzake de bescherming van de veiligheid en de gezondheid van werknemers op de werkplek.
▼M60
75.
Stoffen die:
a) in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 zijn ingedeeld:
— als kankerverwekkende stof, categorie 1A, 1B of 2, of mutageen voor geslachtscellen, categorie 1A, 1B of 2, behalve als de indeling van die stoffen uitsluitend is gebaseerd op de gevolgen van blootstelling door inademing;
— als voor de voortplanting giftig, categorie 1A, 1B of 2, behalve als de indeling van die stoffen uitsluitend is gebaseerd op de gevolgen van blootstelling door inademing;
— als huidallergeen van categorie 1, 1A of 1B;
— als bijtend voor de huid categorie 1, 1A, 1B of 1C, of irriterend voor de huid, categorie 2;
— wegens ernstig oogletsel, categorie 1 of irriterend voor de ogen, categorie 2, en/of
b) in bijlage II bij Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad (*22) zijn opgenomen, en/of
c) met een voorwaarde in ten minste een van de kolommen g, h en i van de tabel in bijlage IV bij Verordening (EG) nr. 1223/2009 zijn opgenomen, en/of
d) in aanhangsel 13 bij deze bijlage zijn genoemd.
De aanvullende voorschriften in de punten 7 en 8 van kolom 2 van deze vermelding zijn van toepassing op alle voor tatoeagedoeleinden te gebruiken mengsels, ongeacht of zij een stof bevatten die onder a) tot en met d) van deze vermelding valt.
1. Mogen niet in de handel worden gebracht in mengsels voor tatoeagedoeleinden, en mengsels die dergelijke stoffen bevatten, mogen niet voor tatoeagedoeleinden worden gebruikt na 4 januari 2022 indien de stof(fen) in kwestie aanwezig is(zijn) of indien de volgende omstandigheden zich voordoen:
a) in het geval van een stof die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is ingedeeld als kankerverwekkende stof van categorie 1A, 1B of 2, of als voor geslachtscellen mutagene stof van categorie 1A, 1B of 2, de concentratie van die stof in het mengsel gelijk is aan of groter is dan 0,00005 gewichtspercent;
b) in het geval van een stof die in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 is ingedeeld als giftig voor de voortplanting, categorie 1A, 1B of 2, de concentratie van die stof in het mengsel gelijk is aan of groter is dan 0,001 gewichtspercent;
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

### eu-reach-regulation-1907-2006 p-ca5978705e2a22911784e130 (cited by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

```text
5. Punt 1, onder b), is niet van toepassing op wegwerptextielwaren. Onder „wegwerptextielwaren” worden textielwaren verstaan die zijn ontworpen om slechts eenmaal of voor een beperkte tijdsduur te worden gebruikt en niet zijn bestemd voor later gebruik voor dezelfde of een vergelijkbare toepassing.
6. De punten 1 en 2 zijn van toepassing onverminderd de toepassing van eventuele strengere beperkingen die in deze bijlage of in andere toepasselijke wetgeving van de Unie zijn opgenomen.
7. De Commissie herziet de vrijstelling van punt 3, onder d), en, indien zij dat passend acht, wijzigt dat punt dienovereenkomstig.
(*) Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51).
(**) Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1).
▼M53
73. (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol
Mono-, di- of tri-O-(alkyl)-derivaten daarvan (TDFA's)
1. Mogen niet in de handel worden gebracht voor levering aan het grote publiek na 2 januari 2021, afzonderlijk of in combinatie, in een concentratie gelijk aan of groter dan 2 ppb op basis van het gewicht van de organische oplosmiddelen bevattende mengsels, in sprayproducten.
2. Voor de toepassing van deze vermelding wordt onder „sprayproducten” verstaan: aerosolen, pompsprays en verstuivers die in de handel worden gebracht voor spraytoepassingen voor het waterdicht maken of impregneren.
3. Onverminderd de toepassing van andere EU-bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels moet op de verpakking van sprayproducten die (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of TDFA's bevatten in combinatie met organische oplosmiddelen als bedoeld in punt 1 en die in de handel worden gebracht voor professioneel gebruik duidelijk leesbaar en onuitwisbaar zijn vermeld: „Uitsluitend bestemd voor professionele gebruikers” en „Dodelijk bij inademing” met een afbeelding van het pictogram GHS06.
4. Punt 2.3 van het veiligheidsinformatieblad bevat de volgende informatie: „mengsels van (3,3,4,4,5,5,6,6,7,7,8,8,8-tridecafluoroctyl)silaantriol en/of elk van de mono-, di- of tri-O-(alkyl)-derivaten daarvan in een concentratie gelijk aan of groter dan 2 ppb en organische oplosmiddelen in sprayproducten zijn alleen bedoeld voor professionele gebruikers en worden gemarkeerd met het opschrift „Dodelijk bij inademing”.”
5. Onder de in de punten 1, 3 en 4 bedoelde organische oplosmiddelen vallen ook organische oplosmiddelen gebruikt als aerosoldrijfgas.
▼M59
74. Diisocyanaten, O=C=N-R-N=C=O, waarbij R een alifatische of aromatische koolwaterstofeenheid van onbepaalde lengte is
1. Mogen na 24 augustus 2023 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik worden gebruikt, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
b) de werkgever of de zelfstandige ervoor zorgt dat industriële of beroepsmatige gebruikers vóór het gebruik van de stof(fen) of mengsel(s) met succes een opleiding over het veilig gebruik van diisocyanaten hebben voltooid.
2. Mogen na 24 februari 2022 niet als stoffen als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik in de handel worden gebracht, tenzij:
a) de concentratie aan diisocyanaten, afzonderlijk en in combinaties, lager is dan 0,1 gewichtsprocent, of
```

### eu-reach-regulation-1907-2006 p-5cdce40254c4a95eda91574f (context by lk-5a26ab8f-fbd2-4648-84cf-c01e8adcffcc)

```text
b) de leverancier ervoor zorgt dat de ontvanger van de stof(fen) of mengsel(s) wordt voorzien van informatie over de voorschriften als bedoeld in punt 1, onder b), en dat op de verpakking, duidelijk te onderscheiden van de overige informatie op het etiket, de volgende tekst wordt aangebracht: “per 24 augustus 2023 moet voor industrieel of beroepsmatig gebruik een passende opleiding zijn voltooid”.
3. Voor de toepassing van deze vermelding wordt onder “industriële en beroepsmatige gebruiker(s)” verstaan: alle werknemers en zelfstandigen die met diisocyanaten als zodanig, als bestanddeel in andere stoffen of in mengsels voor industrieel en beroepsmatig gebruik werken, of toezicht houden op deze taken.
4. De in punt 1, onder b), bedoelde opleiding omvat de instructies over het onder controle houden van de blootstelling aan diisocyanaten via de huid en de luchtwegen op de werkplek, onverminderd eventuele nationale grenswaarden voor beroepsmatige blootstelling of andere passende risicobeheersmaatregelen op nationaal niveau. De opleiding wordt gegeven door een deskundige op het gebied van veiligheid en gezondheid op het werk die de benodigde competenties via een relevante beroepsopleiding heeft opgedaan. De opleiding omvat ten minste:
a) de in punt 5, onder a), genoemde opleidingsonderdelen voor alle vormen van industrieel en beroepsmatig gebruik;
b) de in punt 5, onder a) en b), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— omgang met open mengsels bij omgevingstemperatuur (met inbegrip van schuimtunnels);
— spuiten in een geventileerde spuitcabine;
— aanbrengen met roller;
— aanbrengen met kwast;
— aanbrengen door onderdompeling en gieten;
— mechanische nabehandeling (bv. snijden) van niet volledig uitgeharde artikelen die niet meer warm zijn;
— schoonmaken en afval;
— alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen;
c) de in punt 5, onder a), b) en c), genoemde opleidingsonderdelen voor de volgende vormen van gebruik:
— werken met niet volledig uitgeharde artikelen (bv. pas uitgehard, nog warm);
— toepassingen in gieterijen;
— onderhoud en reparaties waarvoor toegang tot apparatuur nodig is;
— open hantering van warme of hete formuleringen (> 45 °C);
— spuiten in de open lucht, met beperkte of alleen natuurlijke ventilatie (hieronder vallen ook grote bedrijfshallen) en hoogenergetische spuitprocessen (bv. schuim, elastomeren),
— en alle andere toepassingen waarbij zich vergelijkbare blootstelling via de huid en/of door inademing kan voordoen.
```

### eu-construction-products-regulation-2024-3110 p-896480c431fec6334b315ba4 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008)

```text
naam;
b)
postadres;
c)
telefoonnummer;
d)
e-mailadres;
e)
website, indien beschikbaar.
1.4.
Indien anders dan punt 1.3, contactgegevens van de fabrikant of gemachtigde die zich bezighoudt met:
a)
informatie over installatie, onderhoud, gebruik, ontmanteling en sloop;
b)
informatie over de risico’s;
c)
kennisgeving in geval van productgebreken.
1.5.
Contactgegevens van het productcontactpunt voor de bouw in de lidstaat waar het product op de markt wordt aangeboden.
2. Gebruiksaanwijzingen en veiligheidsinformatie
```

### eu-construction-products-regulation-2024-3110 p-4165880951fa00a7df63522f (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
2.1.
Veiligheid tijdens het vervoer, de installatie, de de-installatie, het onderhoud, de ontmanteling en de sloop:
a)
de potentiële risico’s die het product en elk redelijkerwijs voorzienbaar verkeerd gebruik ervan met zich meebrengen;
b)
aanwijzingen voor de montage, installatie en aansluiting, inclusief tekeningen, diagrammen en, indien relevant, de wijze van bevestiging aan andere producten en delen van bouwwerken;
c)
aanwijzingen voor veilige bediening en veilig onderhoud, met inbegrip van de beschermingsmaatregelen die tijdens die handelingen moeten worden getroffen;
d)
indien nodig, aanwijzingen voor de opleiding van de installateurs of gebruikers;
e)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen.
2.2.
Compatibiliteit en integratie in systemen of kits:
a)
de compatibiliteit met andere materialen of producten, ongeacht of die onder deze verordening vallen;
b)
de elektrische en elektromagnetische compatibiliteit;
c)
de compatibiliteit van de software;
```

### eu-construction-products-regulation-2024-3110 p-5236589dc87ccf647c690b31 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
d)
de integratie in systemen of kits.
2.3.
Onderhoudsbehoeften met het oog op het behoud van de prestaties van het product gedurende de levensduur ervan:
a)
een beschrijving van de afstellings- en onderhoudswerkzaamheden die de gebruikers moeten verrichten, alsook de in acht te nemen preventieve onderhoudsmaatregelen;
b)
het type en de frequentie van de inspecties en onderhoudswerkzaamheden die om veiligheids- en duurzaamheidsredenen vereist zijn en, waar nodig, de onderdelen die aan slijtage onderhevig zijn en de criteria voor de vervanging ervan;
c)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen.
2.4.
Veiligheid tijdens het gebruik:
a)
aanwijzingen inzake de door de gebruiker te nemen beschermingsmaatregelen, waaronder, indien passend, de persoonlijke-beschermingsuitrusting waarin moet worden voorzien;
b)
aanwijzingen voor een veilig gebruik van het product, met inbegrip van de beschermingsmaatregelen die bij het gebruik ervan moeten worden getroffen;
c)
informatie over wat er moet worden gedaan in geval van productgebreken of ongevallen tijdens het gebruik ervan.
2.5.
Opleiding en andere vereisten waaraan noodzakelijkerwijs moet worden voldaan voor een veilig gebruik.
```

### eu-construction-products-regulation-2024-3110 p-4a5f43c6d8d146dc04d6abe7 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 22
Verplichtingen van fabrikanten
1. Wanneer de fabrikant een product in de handel brengt, bepaalt hij het producttype, met inachtneming van de grenzen die daarvoor door de definitie in artikel 3, punt 27, zijn vastgesteld. De fabrikant zorgt ervoor dat de prestaties van het product worden beoordeeld, zowel met betrekking tot de verplichte essentiële kenmerken als met betrekking tot de essentiële kenmerken die moeten worden aangegeven. Indien het product onder productvereisten valt die zijn vastgesteld in gedelegeerde handelingen zoals bedoeld in artikel 7, lid 1, zorgt de fabrikant ervoor dat het product ook overeenkomstig die vereisten is ontworpen en vervaardigd.
Een natuurlijke of rechtspersoon die een product vervaardigt met gebruikmaking van 3D-printen, moet, wanneer hij het in de handel brengt, voldoen aan de verplichtingen die rusten op fabrikanten. De verplichtingen omvatten, maar zijn niet beperkt tot, het gebruik van passende 3D-datasets, het gebruik van materialen die in overeenstemming zijn met de toepasselijke procedures uit hoofde van deze verordening, en de verificatie van de compatibiliteit van de 3D-datasets, het printmateriaal en de printtechnologie die worden gebruikt.
2. Wanneer de conformiteit van een product met de toepasselijke eisen en de prestaties ervan met betrekking tot de in lid 1 van dit artikel bedoelde essentiële kenmerken zijn aangetoond overeenkomstig het toepasselijke beoordelings- en verificatiesysteem of de toepasselijke beoordelings- en verificatiesystemen van bijlage IX, stelt de fabrikant een prestatie- en conformiteitsverklaring op overeenkomstig de artikelen 13 tot en met 15, brengt hij de CE-markering aan overeenkomstig de artikelen 17 en 18 en, indien van toepassing, zorgt hij voor de beschikbaarheid van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, zoals bedoeld in lid 8 van dit artikel, en brengt hij de etikettering aan op grond van lid 9 van dit artikel.
3. De fabrikant stelt, als basis voor de prestatie- en conformiteitsverklaring, technische documentatie op waarin hij het volgende vermeldt:
a)
het aangegeven gebruik, dat binnen de reikwijdte van het toepasselijke beoogde gebruik valt;
b)
alle relevante elementen die nodig zijn om de prestaties en conformiteit aan te tonen;
c)
informatie over de procedures die ingesteld zijn zoals bedoeld in lid 4 van dit artikel;
d)
informatie over het toepasselijke systeem of de toepasselijke systemen zoals vermeld in bijlage IX;
e)
indien relevant, informatie over de toepassing van vereenvoudigde procedures die worden toegepast overeenkomstig de artikelen 59 tot en met 61, en
f)
de berekening van de prestaties inzake ecologische duurzaamheid met betrekking tot essentiële kenmerken zoals bedoeld in artikel 15, lid 2.
4. De fabrikant zorgt ervoor dat er procedures worden ingesteld om ervoor te zorgen dat producten hun aangegeven prestaties leveren en blijven voldoen aan deze verordening. Het productontwerp, met inbegrip van 3D-datasets, de productieprocessen en de gebruikte materialen moeten passend zijn. Wanneer het product wordt vervaardigd in een seriematig productieproces, zorgt de fabrikant ervoor dat er procedures zijn ingesteld om ervoor te zorgen dat het zijn aangegeven prestaties behoudt en dat het blijft voldoen aan deze verordening. Wijzigingen in het productontwerp, met inbegrip van 3D-datasets, het productieproces en het gebruikte materiaal moeten passend zijn. Er wordt terdege rekening gehouden met wijzigingen in de toepasselijke geharmoniseerde technische specificaties en, indien die de prestaties of conformiteit van het product beïnvloeden, geven zij aanleiding tot een nieuwe beoordeling overeenkomstig de desbetreffende beoordelingsprocedure.
Indien dat voor de nauwkeurigheid, betrouwbaarheid en bestendigheid van de aangegeven prestaties en van de conformiteit van een product passend wordt geacht, voert de fabrikant steekproeven uit op in de handel gebrachte of op de markt aangeboden producten en voert hij een onderzoek naar en houdt hij zo nodig een register bij van klachten, non-conforme producten en teruggeroepen producten, waarbij hij de importeurs en distributeurs daarvan op de hoogte houdt.
```

### eu-construction-products-regulation-2024-3110 p-7b6fac3248b1310607b1d59e (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
5. De fabrikant zorgt ervoor dat op zijn producten een fabrieksspecifieke unieke identificatiecode van het producttype en, indien beschikbaar, een partij- of serienummer worden aangebracht dat gemakkelijk zichtbaar en leesbaar is voor de gebruikers. Indien dat wegens de aard van het product onmogelijk is, wordt de vereiste informatie op een aangebracht etiket, op de verpakking of, indien ook dat niet mogelijk is, in een bij het product gevoegd document vermeld.
De fabrikant vermeldt op dezelfde wijze als beschreven in de eerste alinea op het product “Alleen voor professioneel gebruik” indien het gebruik ervan deskundigheid vereist, en toont het etiket aan klanten voordat zij door een verkoopovereenkomst gebonden zijn, ook in het geval van verkoop op afstand. Producten die niet zijn voorzien van de vermelding “Alleen voor professioneel gebruik” worden geacht ook bestemd te zijn voor niet-professionele gebruikers en consumenten in de zin van deze verordening en Verordening (EU) 2023/988.
De fabrikant toont klanten, voordat zij door een verkoopovereenkomst gebonden zijn, op zichtbare wijze de informatie die op grond van deze verordening moet worden vermeld, ook in het geval van verkoop op afstand.
6. Bij het op de markt aanbieden van een product zorgt de fabrikant ervoor dat het vergezeld gaat van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie zoals bedoeld in bijlage IV in een door de betrokken lidstaat te bepalen taal of, bij ontstentenis daarvan, in een taal die de gebruikers gemakkelijk kunnen begrijpen.
7. Uiterlijk 18 maanden na de datum van inwerkingtreding van de in artikel 75, lid 1, bedoelde gedelegeerde handeling stelt de fabrikant een in artikel 76 bedoeld digitaal productpaspoort beschikbaar via het in artikel 75 bedoelde systeem voor een digitaal productpaspoort voor de bouw, verbonden met een gegevensdrager zoals bedoeld in artikel 18, lid 2, punt g).
8. Om voor de beschikbaarheid te zorgen van reserveonderdelen die niet algemeen op de markt verkrijgbaar zijn, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen teneinde deze verordening aan te vullen door voor bepaalde productfamilies en -categorieën fabrikanten de verplichting op te leggen specifieke reserveonderdelen die niet algemeen beschikbaar zijn voor de producten die zij in de handel brengen, op de markt aan te bieden.
De verplichting die is vastgelegd in de in de eerste alinea van dit lid bedoelde gedelegeerde handelingen geldt voor een periode van tien jaar nadat het laatste product van het type in kwestie in de handel is gebracht, tenzij in de gedelegeerde handeling een andere periode is vastgesteld.
Fabrikanten op wie de in de eerste alinea vastgestelde verplichting van toepassing is, bieden de reserveonderdelen aan met een redelijk korte leveringsperiode, tegen een redelijke en niet-discriminerende prijs, en stellen het publiek daarvan in kennis.
9. Om transparantie voor gebruikers te waarborgen en duurzame producten te bevorderen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door specifieke etiketteringsvoorschriften inzake ecologische duurzaamheid vast te stellen voor bepaalde productfamilies en -categorieën wanneer aan de volgende voorwaarden is voldaan:
a)
het product wordt doorgaans door consumenten gekozen of gekocht, en
b)
het product heeft over zijn gehele levenscyclus geen significant verschillende algemene milieuprestaties afhankelijk van de installatie ervan.
De etikettering is gebaseerd op de prestaties van het product, zoals beoordeeld overeenkomstig artikel 5, lid 1, of artikel 6, lid 1, en bevat consumentvriendelijke informatie die voor niet-deskundigen begrijpelijk is.
10. In de in lid 9 bedoelde gedelegeerde handelingen wordt bepaald hoe de fabrikant het etiket moet aanbrengen, door het volgende te specificeren:
a)
de inhoud van het etiket;
b)
de opmaak van het etiket, rekening houdend met de zichtbaarheid en leesbaarheid ervan;
c)
```

### eu-construction-products-regulation-2024-3110 p-1124c7816862a4b1c03d93b1 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
de wijze waarop het etiket moet worden getoond aan klanten, ook in het geval van verkoop op afstand;
d)
indien passend, de elektronische middelen die moeten worden gebruikt om etiketten te genereren.
11. Een fabrikant die van mening is of redenen heeft om aan te nemen dat een door hem in de handel gebracht product niet conform zijn aangegeven prestaties is of niet aan de eisen van deze verordening voldoet, neemt onmiddellijk de nodige corrigerende maatregelen om ervoor te zorgen dat dat wel het geval is of het product zo nodig uit de handel te nemen of terug te roepen. Wanneer het probleem verband houdt met een geleverde component of een extern verleende dienst, stelt de fabrikant de leverancier of dienstverlener en de bevoegde nationale autoriteit van de fabrikant daarvan in kennis.
12. Indien het product een risico vormt, stelt de fabrikant alle gemachtigden, importeurs, distributeurs, fulfilmentdienstverleners en onlinemarktplaatsen die bij de distributie betrokken zijn, alsook de bevoegde nationale autoriteiten van de lidstaten waar de fabrikant of — voor zover hem bekend — andere marktdeelnemers het product op de markt hebben aangeboden zonder onnodige vertraging en ten laatste binnen drie werkdagen daarvan in kennis. De fabrikant verstrekt daartoe alle nuttige details en specificeert met name het type non-conformiteit, de frequentie van de ongevallen of incidenten en de genomen of aanbevolen corrigerende maatregelen. In geval van risico’s die worden veroorzaakt door producten die al in handen zijn van een eindgebruiker of consument die niet rechtstreeks kan worden geïdentificeerd of benaderd, verspreidt de fabrikant informatie over passende maatregelen om de risico’s weg te nemen of, indien dat niet mogelijk is, te beperken, via de media en andere passende kanalen, waarbij een zo breed mogelijk bereik wordt gewaarborgd. In geval van een ernstig risico moet de fabrikant het product op eigen kosten uit de handel nemen en terugroepen.
```

### eu-construction-products-regulation-2024-3110 p-7722e71ec22463df2ae39136 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 19
Andere markeringen en prestatieclaims
1. Andere markeringen dan de CE-markering, met inbegrip van particuliere merktekens, mogen alleen op een product worden aangebracht indien zij niet aangeven dat de prestaties van het product met betrekking tot essentiële kenmerken die onder toepasselijke geharmoniseerde technische specificaties vallen, moesten worden beoordeeld op een andere wijze dan die welke in deze verordening is vastgesteld.
Op een product mogen officieel erkende EN ISO 14024-milieukeuren van type I worden aangebracht indien zij voldoen aan het vereiste van de eerste alinea.
2. Op een product mogen markeringen die zijn toegestaan overeenkomstig lid 1 en andere markeringen waarin de Uniewetgeving voorziet, worden aangebracht, mits die de zichtbaarheid, leesbaarheid en betekenis van de CE-markering niet schaden.
3. Wanneer een product onder een geharmoniseerde technische specificatie valt, moet een claim van een marktdeelnemer over de prestaties van het product die betrekking heeft op een essentieel kenmerk dat onder die geharmoniseerde technische specificatie valt, voldoen aan de beoordelingsmethode voor dat specifieke essentiële kenmerk zoals vastgelegd in de geharmoniseerde technische specificaties.
4. Wanneer een product onder geharmoniseerde technische specificaties valt, mogen claims over de prestaties ervan met betrekking tot de essentiële kenmerken die in die geharmoniseerde technische specificaties zijn vastgesteld, alleen elders dan in de prestatie- en conformiteitsverklaring bijkomend worden verstrekt indien zij al in de prestatie- en conformiteitsverklaring worden verstrekt.
De eerste alinea geldt niet voor situaties waarin overeenkomstig artikel 14 geen prestatie- en conformiteitsverklaring is opgesteld.
HOOFDSTUK III
VERPLICHTINGEN EN RECHTEN VAN MARKTDEELNEMERS
```

### eu-construction-products-regulation-2024-3110 p-03b40845f39c9fa6a288216c (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 20
Verplichtingen van alle marktdeelnemers
1. De verplichtingen van marktdeelnemers uit hoofde van dit hoofdstuk zijn alleen van toepassing op producten die onder een geharmoniseerde technische specificatie vallen of op producten die op basis van een Europese technische beoordeling een CE-markering hebben gekregen.
2. Een marktdeelnemer neemt alle nodige maatregelen om te zorgen voor de voortdurende naleving van deze verordening. Wanneer de niet-naleving door de marktdeelnemer of non-conformiteit van een product is vastgesteld en een markttoezichtautoriteit overeenkomstig artikel 65, lid 1, om corrigerende maatregelen heeft verzocht, dient de marktdeelnemer bij die autoriteit voortgangsverslagen in totdat die autoriteit besluit dat de corrigerende maatregel kan worden beëindigd.
3. Op verzoek van een bevoegde nationale autoriteit maakt een marktdeelnemer aan die autoriteit elke marktdeelnemer of andere actor bekend:
a)
die aan die marktdeelnemer een product, met inbegrip van componenten of reserveonderdelen van producten, heeft geleverd, en de omvang van die levering, of die aan hem een dienst heeft verleend die onder deze verordening valt;
b)
aan wie die marktdeelnemer een product, met inbegrip van componenten of reserveonderdelen van producten, heeft geleverd, en de omvang van die levering, of aan wie hij een dienst heeft verleend die onder deze verordening valt.
Bij het bekendmaken van de in de eerste alinea bedoelde marktdeelnemers of andere actoren stelt een marktdeelnemer de bevoegde nationale autoriteit in kennis van minstens het volgende:
a)
de contactgegevens, met inbegrip van adressen en e-mailadressen, van die marktdeelnemers of actoren;
b)
de belasting- en bedrijfsregistratienummers van die marktdeelnemers of actoren.
4. Een marktdeelnemer houdt alle in dit hoofdstuk bedoelde documentatie en informatie ter beschikking van de bevoegde nationale autoriteiten gedurende een periode van tien jaar nadat de marktdeelnemer het product of de dienst in kwestie heeft geleverd dan wel tien jaar na de levering ervan aan hem, tenzij de documenten of informatie beschikbaar zijn gesteld via het in artikel 76 bedoelde digitale productpaspoort. Een marktdeelnemer legt de documentatie en informatie binnen tien dagen na ontvangst van het verzoek van een bevoegde nationale autoriteit over.
5. Een marktdeelnemer kan zich in zijn respectieve nationale systeem dat overeenkomstig artikel 71, lid 5, is opgezet, registreren.
Een marktdeelnemer stelt aan consumenten en gebruikers communicatiekanalen ter beschikking, met inbegrip van telefoonnummers, e-mailadressen of specifieke rubrieken van zijn website, waarmee zij elk ongeval, elk ander incident of elk veiligheidsprobleem dat zij met het product hebben ondervonden, kunnen melden.
6. Wanneer een marktdeelnemer van mening is dat een non-conform product een risico vormt voor de gezondheid en veiligheid van personen of voor het milieu, stelt hij de bevoegde nationale autoriteiten van de lidstaten waar hij het product op de markt heeft aangeboden daarvan onmiddellijk in kennis, waarbij hij met name de non-conformiteit en alle genomen corrigerende maatregelen uitvoerig omschrijft. Een marktdeelnemer kan de bevoegde nationale autoriteiten in kennis stellen van elke andere waarschijnlijke inbreuk op deze verordening waarvan hij kennis krijgt, van de non-conformiteit en van alle genomen corrigerende maatregelen.
7. Een marktdeelnemer is aansprakelijk voor inbreuken op dit artikel of op de artikelen in dit hoofdstuk die betrekking hebben op zijn activiteiten, overeenkomstig het nationale recht inzake contractuele en niet-contractuele aansprakelijkheid.
```

### eu-construction-products-regulation-2024-3110 p-5067b230d2c4acb54322596e (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 21
Rechten van fabrikanten
1. Een fabrikant heeft het recht om van zijn leveranciers en dienstverleners om de informatie te verzoeken die nodig is met betrekking tot hun producten om aan zijn verplichtingen uit hoofde van deze verordening te voldoen.
2. Indien de fabrikant onderworpen is aan taken van derden die door een aangemelde instantie worden uitgevoerd, heeft de fabrikant het recht zijn leveranciers of dienstverleners te verzoeken dat zij die aangemelde instantie toegang verlenen tot hun documentatie en tot hun bedrijfsruimten, voor zover de aangemelde instantie die toegang nodig heeft om haar taken uit te voeren.
3. De in lid 1 vastgestelde rechten zijn ook van toepassing op een fabrikant die een gebruikt of geherproduceerd product in de handel brengt ten aanzien van de leverancier van het gebruikte product, met inbegrip van de de-installateur, indien van toepassing. De vereiste informatie kan informatie omvatten over het eerdere gebruik van het product en over het proces van de de-installatie ervan, maar is daar niet toe beperkt.
4. Een fabrikant heeft het recht zijn leveranciers en dienstverleners te verzoeken om de uit hoofde van artikel 15, lid 2, vereiste gegevens en berekeningen met betrekking tot de gedane leveringen of geleverde diensten, met inbegrip van de nodige valideringsverslagen die door een aangemelde instantie zijn afgegeven.
```

### eu-construction-products-regulation-2024-3110 p-a8ffc179d337468bf7e7e557 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 8
Gemeenschappelijke specificaties die een vermoeden van conformiteit verlenen
1. De Commissie kan uitvoeringshandelingen vaststellen tot vaststelling van gemeenschappelijke specificaties die een alternatief middel zijn om aan de overeenkomstig artikel 7, lid 1, vastgestelde productvereisten te voldoen.
Die uitvoeringshandelingen worden alleen vastgesteld indien aan de volgende voorwaarden is voldaan:
a)
de Commissie heeft op grond van artikel 7, lid 3, een of meer Europese normalisatieorganisaties verzocht een vrijwillige geharmoniseerde norm voor de productvereisten op te stellen en:
i)
het verzoek is niet aanvaard, of
ii)
de vrijwillige geharmoniseerde norm waarop dat verzoek betrekking heeft, wordt niet binnen de overeenkomstig artikel 10, lid 1, van Verordening (EU) nr. 1025/2012 vastgestelde termijn geleverd, of
iii)
de vrijwillige geharmoniseerde norm voldoet niet aan het verzoek; alsook
b)
er is geen referentienummer van vrijwillige geharmoniseerde normen voor de productvereisten bekendgemaakt in het Publicatieblad van de Europese Unie overeenkomstig Verordening (EU) nr. 1025/2012 en een dergelijk referentienummer zal naar verwachting niet binnen een redelijke termijn worden bekendgemaakt.
Die uitvoeringshandelingen worden vastgesteld overeenkomstig de in artikel 90, lid 3, bedoelde onderzoeksprocedure.
2. Alvorens een in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling op te stellen, stelt de Commissie het in artikel 22 van Verordening (EU) nr. 1025/2012 bedoelde comité ervan in kennis dat zij van oordeel is dat aan de voorwaarden van lid 1 van dit artikel is voldaan.
3. Bij het opstellen van de in lid 1 van dit artikel bedoelde ontwerpuitvoeringshandeling houdt de Commissie rekening met de standpunten van de relevante instanties en van de deskundigengroep voor het acquis bouwproductenverordening en raadpleegt zij naar behoren alle relevante organisaties van belanghebbenden die financiering van de Unie ontvangen uit hoofde van Verordening (EU) nr. 1025/2012.
4. Een product dat overeenstemt met de gemeenschappelijke specificaties die zijn vastgesteld bij de in lid 1 van dit artikel bedoelde uitvoeringshandelingen, of delen daarvan, wordt geacht in overeenstemming te zijn met de productvereisten die zijn vastgesteld in de in artikel 7, lid 1, bedoelde gedelegeerde handelingen die onder die gemeenschappelijke specificaties of delen daarvan vallen.
5. De Commissie trekt de in lid 1 van dit artikel bedoelde uitvoeringshandelingen of delen daarvan in die betrekking hebben op dezelfde productvereisten als die welke vallen onder een vrijwillige geharmoniseerde norm waarvan het referentienummer overeenkomstig artikel 7, lid 5 of lid 6, in het Publicatieblad van de Europese Unie is bekendgemaakt.
6. Wanneer een lidstaat of het Europees Parlement van oordeel is dat een gemeenschappelijke specificatie niet volledig voldoet aan de productvereisten die zijn vastgesteld in de in artikel 7, lid 1, bedoelde gedelegeerde handelingen, stelt die lidstaat of het Parlement de Commissie daarvan in kennis, met een gedetailleerde toelichting. De Commissie beoordeelt die gedetailleerde toelichting en kan de uitvoeringshandeling tot vaststelling van de gemeenschappelijke specificatie in kwestie indien nodig wijzigen.
```

### eu-construction-products-regulation-2024-3110 p-95fbf393b2ba41d0552d96a8 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 9
Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie
1. Algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie worden verstrekt met betrekking tot bouwproducten die onder een geharmoniseerde technische specificatie of een Europese technische beoordeling vallen. De inhoud van de algemene productinformatie, de gebruiksaanwijzingen en de veiligheidsinformatie is opgenomen in bijlage IV.
2. In het kader van het in artikel 5, lid 2, bedoelde normalisatieverzoek kan de Commissie de Europese normalisatieorganisatie ook verzoeken richtsnoeren, met inbegrip van technische details, uit te vaardigen die nodig zijn voor het opstellen van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie overeenkomstig bijlage IV.
3. Indien de Commissie van oordeel is dat de richtsnoeren die de Europese normalisatieorganisatie op grond van lid 2 van dit artikel voor een specifieke productfamilie of -categorie heeft uitgevaardigd, geen adequate en homogene uitvoering van lid 1 van dit artikel waarborgen, is de Commissie bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door regels vast te stellen voor de verstrekking van algemene productinformatie, gebruiksaanwijzingen en veiligheidsinformatie voor de respectieve productfamilie of -categorie.
4. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van bijlage IV teneinde die aan te passen aan de technische vooruitgang en nieuwe informatiebehoeften.
```

### eu-construction-products-regulation-2024-3110 p-473e6802876bd2bc83f6a2d1 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
Artikel 10
Beoordelings- en verificatiesystemen
1. De beoordeling en verificatie van de prestaties van een product met betrekking tot de essentiële kenmerken ervan, zoals beschreven in de geharmoniseerde technische specificaties die zijn vastgesteld overeenkomstig de artikelen 5 en 6 of in de in artikel 31 bedoelde Europese beoordelingsdocumenten, of van de conformiteit van het product met de overeenkomstig artikel 7 vastgestelde productvereisten, worden uitgevoerd overeenkomstig een of meer van de in bijlage IX opgenomen systemen.
2. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om deze verordening aan te vullen door voor elke productfamilie of -categorie het toepasselijke beoordelings- en verificatiesysteem vast te stellen uit de in bijlage IX bedoelde systemen. In die gedelegeerde handelingen kunnen verschillende beoordelings- en verificatiesystemen worden vastgesteld binnen dezelfde productfamilie of -categorie, waarbij onderscheid wordt gemaakt naar essentiële kenmerken of productvereisten. De beoordelings- en verificatiesystemen worden vastgesteld voordat de geharmoniseerde technische specificaties of de Europese beoordelingsdocumenten van toepassing worden.
3. In de overeenkomstig lid 2 vastgestelde gedelegeerde handelingen wordt rekening gehouden met de beoogde gebruiken, de potentiële schade als gevolg van productgebreken, de gevoeligheid van het product voor prestatievariaties volgens de productieomstandigheden, de waarschijnlijkheid van fouten tijdens de vervaardiging ervan en de mogelijkheid om fabricagefouten gemakkelijk op te sporen. Die gedelegeerde handelingen worden afgestemd op de respectieve productfamilies of -categorieën en minimaliseren de lasten voor de fabrikanten, waarbij een hoog niveau van bescherming van de gezondheid en de veiligheid van personen en een hoog niveau van bescherming van het milieu worden gewaarborgd.
4. De Commissie is bevoegd om overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen tot wijziging van bijlage IX om:
a)
aanvullende beoordelings- en verificatiesystemen in te voeren waar dat nodig is om zich aan te passen aan de technische vooruitgang, of
b)
de bestaande beoordelings- en verificatiesystemen te wijzigen om systematische niet-naleving door aangemelde instanties of fabrikanten tegen te gaan en de toepassing van de daarin vervatte vereisten of verplichtingen te harmoniseren, zonder dat een in een systeem omschreven taak wordt toegevoegd of geschrapt.
Bij de vaststelling van gedelegeerde handelingen uit hoofde van punt a) mag de Commissie geen aanvullende systemen invoeren die strengere verplichtingen voor marktdeelnemers inhouden dan die van systeem 1+. Bovendien kan de Commissie dergelijke aanvullende systemen alleen invoeren wanneer duidelijk is dat de richtsnoeren voor de toepassing van de bestaande systemen ontoereikend zijn gebleken.
```

### eu-construction-products-regulation-2024-3110 p-b00b697c73e5c88ab1c28501 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009, lk-a62bc821-b31c-46c5-853a-718bdf3e448b)

```text
Artikel 94
Intrekking
Verordening (EU) nr. 305/2011 wordt ingetrokken met ingang van 8 januari 2026, met uitzondering van artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van die verordening en de bijlagen III en V daarbij, die worden ingetrokken met ingang van 8 januari 2040.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar deze verordening en worden gelezen volgens de in bijlage XI bij deze verordening opgenomen concordantietabel.
```

### eu-construction-products-regulation-2024-3110 p-a0e7fd422e46bd34110ee851 (cited by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009, lk-a62bc821-b31c-46c5-853a-718bdf3e448b)

```text
Artikel 95
Afwijkingen en overgangsbepalingen
1. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen productcontactpunten voor de bouw worden ook geacht te zijn aangewezen uit hoofde van deze verordening.
2. Uit hoofde van Verordening (EU) nr. 305/2011 aangewezen of aangemelde TBI’s en aangemelde instanties worden ook geacht te zijn aangewezen of aangemeld uit hoofde van deze verordening. Zij worden echter opnieuw beoordeeld en aangewezen door de aanwijzende lidstaten in overeenstemming met hun periodieke herbeoordelingscyclus en uiterlijk op 8 januari 2030. De bezwaarprocedure van artikel 51, lid 5, van deze verordening is van toepassing.
3. Geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die op 8 januari 2026 van kracht zijn, blijven uit hoofde van Verordening (EU) nr. 305/2011 geldig totdat ze door de Commissie of anderszins worden ingetrokken.
4. Europese beoordelingsdocumenten waarvan de referentienummers uiterlijk op 8 januari 2026 in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, blijven geldig tot 9 januari 2031, tenzij ze om andere redenen zijn vervallen. Producten worden niet in de handel gebracht op basis van Europese technische beoordelingen die na 9 januari 2036 overeenkomstig die Europese beoordelingsdocumenten zijn afgegeven.
5. Wanneer een overeenkomstig artikel 5, lid 8, of artikel 6, lid 1, van deze verordening vastgestelde geharmoniseerde technische specificatie betrekking heeft op hetzelfde product en hetzelfde beoogde gebruik als een Europees beoordelingsdocument waarvan het referentienummer is opgenomen in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst, wordt het Europees beoordelingsdocument niet langer gebruikt voor de toepassing van deze verordening en worden producten niet in de handel gebracht op basis van Europese technische beoordelingen die overeenkomstig dat Europees beoordelingsdocument zijn afgegeven.
6. Europese technische beoordelingen die zijn afgegeven op grond van Europese beoordelingsdocumenten waarvan de referentienummers op 8 januari 2026 niet in de overeenkomstig artikel 22 van Verordening (EU) nr. 305/2011 bekendgemaakte lijst zijn opgenomen, worden behandeld als verzoeken om Europese technische beoordeling in het kader van deze verordening. De administratieve overdracht vindt voor de fabrikant kosteloos plaats.
7. Certificaten, testverslagen en Europese technische beoordelingen die uit hoofde van Verordening (EU) nr. 305/2011 zijn afgegeven, kunnen worden gebruikt als technische basis om aan te tonen dat een product aan deze verordening voldoet wanneer het producttype overeenkomt met een producttype uit hoofde van deze verordening, en wanneer de vereisten en beoordelingsmethoden geldig zijn in het licht van de toepasselijke geharmoniseerde technische specificatie of het toepasselijke Europese beoordelingsdocument. Dergelijke documenten kunnen onder de voorwaarden van artikel 62 van deze verordening, die op overeenkomstige wijze worden toegepast, worden erkend.
8. Artikel 2, de artikelen 4 tot en met 9, de artikelen 11 tot en met 18, de artikelen 27 en 28, de artikelen 36 tot en met 40, de artikelen 47 tot en met 49, de artikelen 52 en 53, artikel 55, en de artikelen 60 tot en met 64 van Verordening (EU) nr. 305/2011 zijn alleen van toepassing op producten die onder de in lid 3 van dit artikel bedoelde normen vallen of op producten die onder de in lid 4 van dit artikel bedoelde Europese beoordelingsdocumenten vallen.
Voor de toepassing van artikel 5, lid 7, artikel 6, lid 1, en artikel 31, lid 2, van deze verordening worden geharmoniseerde normen waarvan de referentienummers zijn opgenomen in de overeenkomstig artikel 17, lid 5, van Verordening (EU) nr. 305/2011 bekendgemaakte lijst en die niet zijn ingetrokken, behandeld als geharmoniseerde prestatienormen.
9. De in de hoofdstukken I tot en met III vastgestelde vereisten en verplichtingen voor marktdeelnemers zijn alleen van toepassing op een bepaalde productfamilie of een bepaalde productcategorie binnen een dergelijke familie vanaf één jaar na de datum van vaststelling van een in artikel 5, lid 8, bedoelde uitvoeringshandeling die een geharmoniseerde norm verplicht stelt of een in artikel 6, lid 1, bedoelde uitvoeringshandeling die betrekking heeft op die productfamilie of -categorie, tenzij in de uitvoeringshandeling een latere toepassingsdatum is vastgesteld. Marktdeelnemers kunnen er niettemin voor kiezen die geharmoniseerde technische specificaties vanaf de inwerkingtreding ervan toe te passen door de procedure te volgen die tot een prestatie- en conformiteitsverklaring leidt.
10. Uiterlijk één jaar na de datum van toepassing van vereisten en verplichtingen met betrekking tot een bepaalde productfamilie of -categorie zoals bedoeld in lid 9 van dit artikel, schrapt de Commissie de referentienummers van geharmoniseerde normen en Europese beoordelingsdocumenten of delen daarvan, die overeenkomstig artikel 17, lid 5, en artikel 22 van Verordening (EU) nr. 305/2011 zijn bekendgemaakt, uit het Publicatieblad van de Europese Unie indien ze betrekking hebben op dezelfde productfamilie of -categorie.
```

### eu-construction-products-regulation-2024-3110 p-d092721a41fab0b38bc03787 (context by lk-891cfb40-5a92-49f9-ae0c-000000000008, lk-891cfb40-5a92-49f9-ae0c-000000000009, lk-a62bc821-b31c-46c5-853a-718bdf3e448b)

```text
Artikel 96
Inwerkingtreding
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 8 januari 2026, met uitzondering van de artikelen 1 tot en met artikel 4, artikel 5, leden 1 tot en met 7, artikel 7, lid 1, artikel 9, artikel 10, artikel 12, lid 1, eerste alinea, artikel 16, lid 3, artikel 37, lid 4, artikel 63, artikel 89 en artikel 90, en bijlagen I, II, III, IV, VII, IX en X daarbij, die van toepassing zijn met ingang van 7 januari 2025, en artikel 92, dat van toepassing is met ingang van 8 januari 2027.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Straatsburg, 27 november 2024.
Voor het Europees Parlement
De voorzitter
R. METSOLA
Voor de Raad
De voorzitter
BÓKA J.
(1) PB C 75 van 28.2.2023, blz. 159.
(2) Standpunt van het Europees Parlement van 10 april 2024 (nog niet in het Publicatieblad bekendgemaakt) en besluit van de Raad van 5 november 2024.
(3) Verordening (EU) nr. 305/2011 van het Europees Parlement en de Raad van 9 maart 2011 tot vaststelling van geharmoniseerde voorwaarden voor het verhandelen van bouwproducten en tot intrekking van Richtlijn 89/106/EEG van de Raad (PB L 88 van 4.4.2011, blz. 5).
(4) PB C 474 van 24.11.2021, blz. 41.
(5) Richtlijn 2014/35/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van elektrisch materiaal bestemd voor gebruik binnen bepaalde spanningsgrenzen (PB L 96 van 29.3.2014, blz. 357).
(6) Richtlijn 2014/30/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake elektromagnetische compatibiliteit (PB L 96 van 29.3.2014, blz. 79).
(7) Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62).
(8) Richtlijn 2001/95/EG van het Europees Parlement en de Raad van 3 december 2001 inzake algemene productveiligheid (PB L 11 van 15.1.2002, blz. 4).
```

### eu-construction-products-regulation-2024-3110 p-0feb32dcce5dee00c22c0c53 (context by lk-891cfb40-5a92-49f9-ae0c-000000000009)

```text
2.6.
Risicobeperkingsmogelijkheden die verder gaan dan de punten 2.1 tot en met 2.5.
2.7.
Aanbevelingen voor:
a)
de reparatie van een product;
b)
de de-installatie van een product;
c)
het hergebruik van een product;
d)
de herproductie van een product;
e)
de recycling van een product;
f)
het veilig storten van een product.
2.8.
Indien toepasselijk, informatie over de prestaties van het product, gemeten aan de hand van de “gevolgen voor de klimaatverandering — totaal”, zoals bedoeld in bijlage II, punt a), en “toxiciteit voor de mens, kanker”, zoals bedoeld in bijlage II, punt q).
3.
De over de in punt 2 genoemde elementen verstrekte informatie volstaat, zowel kwantitatief als kwalitatief, om ervoor te zorgen dat potentiële kopers met kennis van zaken beslissingen kunnen nemen alvorens tot aankoop over te gaan, en omvat onder meer informatie over de benodigde hoeveelheid, de installatie, het gebruik, het onderhoud, de demontage, het hergebruik en de recycling van het desbetreffende product. De informatie kan alle tekeningen, diagrammen, beschrijvingen en toelichtingen bevatten die nodig zijn om de informatie te begrijpen.
```

### eu-construction-products-regulation-2024-3110 p-d27db463c9c43826ba194f26 (cited by lk-a62bc821-b31c-46c5-853a-718bdf3e448b)

```text
Artikel 14
Vrijstellingen van het opstellen van een prestatie- en conformiteitsverklaring
In afwijking van artikel 13, lid 1, mag een fabrikant besluiten de toepasselijke beoordeling en verificatie van de conformiteit van het product met de toepasselijke productvereisten niet te ondergaan en een prestatie- en conformiteitsverklaring niet op te stellen wanneer een van de volgende situaties van toepassing is:
a)
het product is afzonderlijk of als maatwerk vervaardigd en voldoet aan alle volgende voorwaarden:
i)
het is vervaardigd in een niet-seriematig productieproces;
ii)
het is geproduceerd in verband met een specifieke bestelling;
iii)
het is in één enkel geïdentificeerd bouwwerk geïnstalleerd door een fabrikant die ook verantwoordelijk is voor de veilige verwerking van het product in het bouwwerk, en
iv)
het voldoet aan de toepasselijke nationale regels en het staat onder het toezicht van diegenen die uit hoofde van die regels als verantwoordelijken voor de veilige uitvoering van de bouwwerken zijn aangewezen;
b)
het product is vervaardigd op een uitsluitend voor monumentenzorg geschikte manier in een niet-seriematig productieproces voor de deugdelijke renovatie van bouwwerken die als onderdeel van een als waardevol aangemerkt gebied of vanwege hun bijzondere architecturale of historische waarde, officieel beschermd zijn, overeenkomstig de toepasselijke nationale regels.
```

### eu-construction-products-regulation-2024-3110 p-7f6ff00a4480a3f58230b268 (cited by lk-a62bc821-b31c-46c5-853a-718bdf3e448b)

```text
Artikel 15
Inhoud van de prestatie- en conformiteitsverklaring
1. De prestatie- en conformiteitsverklaring wordt opgesteld volgens het model in bijlage V. In de prestatie- en conformiteitsverklaring worden de prestaties van producten geformuleerd met betrekking tot hun essentiële kenmerken overeenkomstig de relevante geharmoniseerde technische specificaties of het Europees beoordelingsdocument.
Wanneer overeenkomstig artikel 7 gespecificeerde productvereisten van toepassing zijn, wordt in de prestatie- en conformiteitsverklaring vermeld dat is aangetoond dat aan die eisen is voldaan.
2. De prestatie- en conformiteitsverklaring bevat de prestaties inzake ecologische duurzaamheid van het product gedurende de levenscyclus met betrekking tot de in bijlage II vermelde vooraf bepaalde essentiële milieukenmerken voor de aangegeven kenmerken. De prestaties omvatten de gebruikte of waarschijnlijk te gebruiken verpakking en worden berekend aan de hand van de meest recente versie van de software die gratis beschikbaar is op de website van de Commissie.
Updates van de in de eerste alinea bedoelde software worden één jaar na de bekendmaking ervan verplicht voor de toepassing van deze verordening. Dergelijke software-updates kunnen vanaf de datum van bekendmaking vrijwillig worden toegepast.
3. De prestatie- en conformiteitsverklaring heeft ten minste betrekking op de prestaties van een product gedurende de levenscyclus met betrekking tot de volgende essentiële kenmerken:
a)
de essentiële kenmerken in de punten a) tot en met d) van bijlage II, vanaf 8 januari 2026;
b)
de essentiële kenmerken in de punten e) tot en met m) van bijlage II, vanaf 9 januari 2030;
c)
de essentiële kenmerken in de punten n) tot en met s) van bijlage II, vanaf 9 januari 2032.
De prestatie- en conformiteitsverklaring heeft ook betrekking op de essentiële kenmerken die altijd moeten worden aangegeven, zoals bepaald in de overeenkomstig artikel 5, lid 5, vastgestelde gedelegeerde handelingen.
4. Op de prestatie- en conformiteitsverklaring mag geen andere markering dan de CE-markering worden aangebracht.
5. De Commissie is bevoegd overeenkomstig artikel 89 gedelegeerde handelingen vast te stellen om het model in bijlage V te wijzigen teneinde het aan te passen aan de technische vooruitgang met betrekking tot nieuwe informatiebehoeften, de naleving van de in de artikelen 76 en 77 vastgestelde vereisten inzake digitale productpaspoorten te vergemakkelijken en interoperabiliteit en correcte integratie met het systeem voor een digitaal productpaspoort voor de bouw overeenkomstig artikel 75 te waarborgen.
6. De informatie zoals bedoeld in artikel 31 of in voorkomend geval, in artikel 33 van Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad (27), wordt samen met de prestatie- en conformiteitsverklaring verstrekt.
```

### eu-construction-products-regulation-2024-3110 p-8901699a91abd21595c31ecf (context by lk-a62bc821-b31c-46c5-853a-718bdf3e448b)

```text
Artikel 16
Verstrekken van de prestatie- en conformiteitsverklaring
1. De fabrikant verstrekt langs elektronische weg een kopie van de prestatie- en conformiteitsverklaring van elk product dat op de markt wordt aangeboden, tenzij de verklaring is opgenomen in een digitaal productpaspoort dat voldoet aan de voorwaarden van artikel 76 en beschikbaar is via het overeenkomstig artikel 75 opgezette systeem voor een digitaal productpaspoort voor de bouw.
Indien echter een partij van hetzelfde product aan een enkele gebruiker wordt geleverd, mag die vergezeld gaan van één enkel exemplaar van de prestatie- en conformiteitsverklaring.
2. In afwijking van lid 1 van dit artikel mag een fabrikant de in artikel 13, lid 1, bedoelde prestatie- en conformiteitsverklaring beschikbaar stellen op een website, mits de fabrikant aan alle volgende voorwaarden voldoet:
a)
hij zorgt ervoor dat de inhoud van de prestatie- en conformiteitsverklaring op de website beschikbaar wordt gesteld in een elektronisch formaat dat niet kan worden gewijzigd;
b)
hij verstrekt de prestatie- en conformiteitsverklaring in een voor mensen leesbaar en machineleesbaar formaat en hij biedt de mogelijkheid aan om een exemplaar te downloaden in een algemeen leesbaar formaat;
c)
hij zorgt ervoor dat de website waar de prestatie- en conformiteitsverklaring ter beschikking wordt gesteld, wordt gecontroleerd en onderhouden, zodat de website en de prestatie- en conformiteitsverklaringen continu beschikbaar zijn voor ontvangers van het bouwproduct;
d)
hij zorgt ervoor dat de afnemers van bouwproducten kosteloos toegang hebben tot de prestatie- en conformiteitsverklaring;
e)
hij verstrekt instructies aan de afnemers van bouwproducten over de manier om toegang te krijgen tot de website en tot de prestatie- en conformiteitsverklaringen voor dergelijke producten die op die website beschikbaar zijn;
f)
hij voorziet in een link tussen het product en de prestatie- en conformiteitsverklaring ervoor, via de unieke identificatiecode van het producttype; fabrikanten mogen gebruikmaken van een gegevensdrager, met inbegrip van een permalink, om de link te verstrekken, mits aan punt a) is voldaan.
3. In het kader van het in artikel 5, lid 2, bedoelde normalisatieverzoek kan de Commissie de Europese normalisatieorganisatie ook verzoeken richtsnoeren uit te vaardigen om te zorgen voor interoperabiliteit tussen de voor mensen leesbare en machineleesbare formaten zoals bedoeld in lid 2, punt b), van dit artikel.
4. De fabrikant verstrekt de prestatie- en conformiteitsverklaring, of maakt die beschikbaar in een productpaspoort overeenkomstig lid 1 of op een website overeenkomstig lid 2, in de taal of talen zoals vereist door elk van de lidstaten waar de fabrikant voornemens is het product op de markt aan te bieden. Een andere marktdeelnemer die het product van die fabrikant aanbiedt in om het even welke andere lidstaat, zorgt voor de beschikbaarheid van een vertaling of vertalingen van de prestatie- en conformiteitsverklaring in de door de andere lidstaat vereiste talen, samen met het originele exemplaar.
```

### eu-construction-products-regulation-2024-3110 p-06b0e81a3f5c756883303ca1 (context by lk-a62bc821-b31c-46c5-853a-718bdf3e448b)

```text
Artikel 12
Verband met ander Unierecht
1. Om dubbele beoordeling van dezelfde aspecten van de gezondheid en veiligheid van personen of de bescherming van het milieu met betrekking tot producten te voorkomen, is de Commissie bevoegd deze verordening aan te vullen door middel van overeenkomstig artikel 89 vastgestelde gedelegeerde handelingen door de voorwaarden vast te stellen waaronder de verplichtingen in verband met de beoordeling van de prestaties van een product of de naleving van bepaalde productvereisten, met inbegrip van de gelijkwaardigheid van de uit hoofde van deze verordening vereiste beoordelings- en verificatiesystemen en de verplichtingen met betrekking tot de algemene productinformatie, de gebruiksaanwijzingen en de eisen inzake veiligheidsinformatie, kunnen worden vervuld door te voldoen aan verplichtingen uit hoofde van ander Unierecht.
De in de eerste alinea bedoelde voorwaarden staan niet toe dat productveiligheidsniveaus worden vastgesteld die minder streng zijn dan die welke overeenkomstig deze verordening zijn vastgesteld.
2. In geval van strijdigheid tussen deze verordening en Verordening (EU) 2024/1781, alsook Verordening (EU) nr. 1025/2012, hebben de relevante bepalingen van deze verordening voorrang.
HOOFDSTUK II
PROCEDURE, VERKLARINGEN EN MARKERINGEN
```

### eu-construction-products-regulation-2024-3110 p-218c780402d675e28306fef8 (cited by lk-a62bc821-b31c-46c5-853a-718bdf3e448b)

```text
Artikel 13
Prestatie- en conformiteitsverklaring
1. Wanneer een product onder een overeenkomstig de artikelen 5 of 6 vastgestelde geharmoniseerde technische specificatie valt, wordt de fabrikant onderworpen aan het toepasselijke beoordelings- en controlesysteem van bijlage IX en stelt hij een prestatie- en conformiteitsverklaring op voordat een dergelijk product in de handel wordt gebracht. Wanneer een product onder een overeenkomstig artikel 7 vastgestelde geharmoniseerde technische specificatie valt, controleert de fabrikant ook of het product voldoet aan de toepasselijke productvereisten die in gedelegeerde handelingen zijn gespecificeerd. De fabrikant van een product dat niet onder een geharmoniseerde technische specificatie valt, kan een prestatie- en conformiteitsverklaring afgeven overeenkomstig het desbetreffende Europese beoordelingsdocument en de Europese technische beoordeling.
2. Door de prestatie- en conformiteitsverklaring op te stellen, neemt de fabrikant de verantwoordelijkheid op zich voor de conformiteit van het product met de aangegeven prestaties ervan en met alle toepasselijke productvereisten en wordt hij aansprakelijk overeenkomstig de Uniewetgeving en de nationale wetgeving inzake contractuele en niet-contractuele aansprakelijkheid. Zonder objectieve aanwijzingen voor het tegendeel gaan de lidstaten ervan uit dat de door de fabrikant opgestelde prestatie- en conformiteitsverklaring nauwkeurig en betrouwbaar is.
In geval van non-conformiteit of het ontbreken van een prestatie- en conformiteitsverklaring wanneer een dergelijke verklaring vereist is, mag het product niet op de markt worden aangeboden.
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
12) Vensters voor particuliere woningen die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
13) Andere vensters die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2008
14) Schoeisel dat in bijlage I opgenomen gefluoreerde broeikasgassen bevat.
4 juli 2006
15) Banden die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
16) Ééncomponentschuimen die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen.
4 juli 2008
17) Schuimen:
a) Geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2020
b) Ander schuim dan geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevat, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2023
c) Soorten schuim die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen.
1 januari 2033
18) Aerosolen die in de handel worden gebracht om aan het grote publiek voor amusements- of decoratiedoeleinden te worden verkocht, zoals opgenomen in punt 40 van bijlage XVII bij Verordening (EG) nr. 1907/2006, en signaalhoornen die HFK’s met een GWP van 150 of meer bevatten.
4 juli 2009
19) Technische aerosolen:
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
“commercieel gebruik”: gebruik voor het opslaan, uitstallen of de distributie van producten in de detailhandel en catering die te koop zijn voor eindgebruikers;
30)
“brandbeveiligingsapparatuur”: de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen; dat omvat brandblussers;
31)
“organische rankinecyclus”: cyclus die condenseerbare stoffen bevat, waarbij warmte van een warmtebron wordt omgezet in kracht om elektrische of mechanische energie op te wekken;
32)
“militaire apparatuur”: voor specifiek militaire doeleinden bedoelde wapens, munitie en materieel die nodig zijn voor de bescherming van de wezenlijke veiligheidsbelangen van de lidstaten;
33)
“elektrische schakelinrichtingen”: schakeltoestellen en de combinatie van dergelijke toestellen, met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en omzetting van elektrische energie;
34)
“koelsysteem met centraal opgestelde compressoren”: systeem met twee of meer parallel werkende compressoren, die op een of meer gemeenschappelijke condensors en op een aantal koeltoestellen zoals vriestoonkasten, vrieskasten en diepvriezers, of gekoelde opslagruimten, zijn aangesloten;
35)
“primair koelmiddelcircuit van cascadesystemen”: het primair circuit van een indirect middentemperatuursysteem waarbij een combinatie van twee of meer afzonderlijke koelmiddelcircuits in serie verbonden zijn zodat het bovenste systeem de condensorwarmte van het onderste systeem absorbeert;
36)
“gebruik”: met betrekking tot gefluoreerde broeikasgassen, het gebruikmaken van die stoffen bij de productie, het onderhoud of de service, inclusief de navulling, van producten en apparatuur, of bij andere in deze verordening bedoelde activiteiten en processen;
37)
“vestiging binnen de Unie”: met betrekking tot een natuurlijke persoon, dat die persoon zijn of haar gewone verblijfplaats in de Unie heeft, en met betrekking tot een rechtspersoon, dat die in de Unie een vaste inrichting heeft zoals bedoeld in artikel 5, punt 32), van Verordening (EU) nr. 952/2013;
38)
“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;
39)
```

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;
40)
“klimaatregeling”: het proces waarbij lucht wordt behandeld om aan de eisen van een ruimte te voldoen door middel van de regeling van luchttemperatuur, -vochtigheid, -reinheid of -verdeling;
41)
“warmtepomp”: apparatuur die omgevingswarmte en/of restwarmte uit lucht-, water- of bodembronnen gebruikt om warmte of koelte te produceren, op basis van een of meerdere onderling verbonden onderdelen die een gesloten koelcircuit vormen waar een koelmiddel doorheen stroomt om warmte te onttrekken en vrij te geven;
42)
“veiligheidseisen”: voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden, onder meer wanneer een product dat of apparatuur die die stoffen bevat zich op een specifieke plaats van beoogd gebruik bevindt vanwege locatie- en toepassingsspecifieke kenmerken die zijn vastgesteld in:
a)
het recht van de Unie of het nationale recht, of
b)
een niet-juridisch bindende handeling met technische documentatie of normen die moeten worden toegepast om de veiligheid op de specifieke locatie te waarborgen, op voorwaarde dat die in overeenstemming zijn met het toepasselijke Unie- of nationale recht;
43)
“koeling”: het proces waarbij de temperatuur van een product, stof, systeem of ander voorwerp wordt gehandhaafd of verlaagd;
44)
“chiller”: een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden;
45)
“schuimpaneel”: een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;
46)
“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof.
HOOFDSTUK II
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
a) die HFK’s bevatten met een GWP van 150 of meer, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen of indien die voor medische toepassingen worden gebruikt;
1 januari 2018
b) die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen of indien die voor medische toepassingen worden gebruikt.
1 januari 2030
20) Producten voor persoonlijke verzorging (bijv. mousse, crèmes, schuim, vloeistoffen of sprays) die gefluoreerde broeikasgassen bevatten.
1 januari 2025
21) Apparatuur voor het koelen van de huid die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat of nodig heeft voor haar werking, behalve indien die voor medische toepassingen wordt gebruikt.
1 januari 2025
(1)
Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen.
Punt 1 is van toepassing op niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast, en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
BIJLAGE V
Productierechten voor het in de handel brengen van fluorkoolwaterstoffen
De in artikel 14, lid 3, bedoelde productierechten voor fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalenten, voor elke producent worden als volgt berekend:
a)
voor de periode 1 januari 2025 tot 31 december 2028, 60 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
```

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (context by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
b)
voor de periode 1 januari 2029 tot 31 december 2033, 30 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
c)
voor de periode 1 januari 2034 tot 31 december 2035, 20 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
d)
voor de periode 1 januari 2036 en daarna, 15 % van het jaargemiddelde van zijn productie in de periode 2011-2013.
BIJLAGE VI
Methode voor de berekening van het in artikel 3, lid 1, bedoelde GWP van een mengsel
Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn.
Σ (stof X % × GWP) + (stof Y % × GWP) + … (stof N % × GWP), waarbij % de gewichtsbijdrage is met een tolerantie in gewicht van +/- 1 %.
Bijvoorbeeld: toepassing van de formule op een gasmengsel bestaande uit 60 % dimethylether, 10 % HKF-152a en 30 % isobutaan:
Σ (60 % × 1) + (10 % × 124) + (30 % × 0)
Totaal GWP = 13,0
Het GWP van de volgende niet-gefluoreerde stoffen wordt gebruikt om het GWP van mengsels te berekenen. Voor andere stoffen die niet in deze bijlage zijn opgenomen, is de standaardwaarde 0 van toepassing. Alleen emissieve componenten die in grote lijnen dezelfde functie vervullen, zijn relevant voor de berekening van het GWP.
Stof
GWP 100 (1)
Triviale naam
Industriële benaming
Molecuulformule
methaan
```

### eu-f-gas-regulation-2024-573 p-f763ed612c1144db7bea341e (cited by lk-ad71b2e3-a37b-4ce2-9d81-b6c21f3a0005)

```text
“nieuw geproduceerde stof”: een stof die niet eerder is gebruikt;
20)
“stationair”: is gewoonlijk niet in beweging tijdens de werking; ook van toepassing op klimaatregelingsapparatuur voor gebouwen die van de ene kamer naar de andere kan worden verplaatst;
21)
“mobiel”: is gewoonlijk in beweging tijdens de werking;
22)
“ééncomponentschuim”: een schuimsamenstelling in één spuitbus in een vloeibare toestand die niet gereageerd heeft of gedeeltelijk gereageerd heeft, en die uitzet en verhardt wanneer zij de spuitbus verlaat;
23)
“koelwagen”: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
24)
“koelaanhangwagen”: een voertuig dat bestemd en gebouwd is om door een wegvoertuig of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
25)
“licht koelvoertuig”: een motorvoertuig met een gewicht van niet meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
26)
“lekkagedetectiesysteem”: een gekalibreerd mechanisch, elektrisch of elektronisch toestel om lekkage van gefluoreerde broeikasgassen op te sporen dat, bij detectie, de exploitant waarschuwt;
27)
“onderneming”: elke natuurlijke persoon of rechtspersoon die een in deze verordening bedoelde activiteit uitoefent;
28)
“grondstof”: elk in bijlage I of II vermeld gefluoreerd broeikasgas die van chemische samenstelling verandert tĳdens een proces waarbĳ de oorspronkelijke samenstelling ervan volledig wordt omgezet, en waarvan de emissies onbeduidend zijn;
29)
```

### eu-reach-regulation-1907-2006 p-0af1664dffb62965cb24ed4f (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
(Het residu dat wordt verkregen bij de destillatie van bij hoge temperatuur verkregen koolteer. Een zwarte vaste stof met een verwekingstraject van bij benadering 30 °C tot 180 °C. Bestaat voornamelijk uit een complex mengsel van aromatische koolwaterstoffen met drie of meer gecondenseerde ringen.)
648-055-00-5
266-028-2
65996-93-2
▼M49
Cyproconazool (ISO); (2RS,3RS;2RS,3SR)-2-(4-chloorfenyl)-3-cyclopropyl-1-(1H-1,2,4-triazool-1-yl)butaan-2-ol
650-032-00-X
—
94361-06-5
▼M61
dibutylbis(pentaan-2,4-dionato-O,O’)tin
650-056-00-0
245-152-0
22673-19-4
▼C1
Aanhangsel 7
Bijzondere bepalingen betreffende de etikettering van voorwerpen die asbest bevatten
1.
Op asbest bevattende voorwerpen of op hun verpakking moet het hierna omschreven etiket zijn aangebracht:
a)
```

### eu-reach-regulation-1907-2006 p-11d6848d4380a24be99c45ca (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;
b)
het bestaat uit twee delen
—
het bovendeel (h1 = 40 % H) bevat een witte letter „a” tegen een zwarte achtergrond,
—
het benedendeel (h2 = 60 % H) bevat de zwarte en/of witte standaardtekst tegen een rode achtergrond en moet goed leesbaar zijn;
c)
indien het voorwerp crocidoliet bevat, moet de uitdrukking „bevat asbest” van de standaardtekst worden vervangen door de volgende uitdrukking: bevat „crocidoliet/blauwe asbest”.
De lidstaten kunnen van het bepaalde in de eerste alinea de voorwerpen uitsluiten die bestemd zijn om op hun grondgebied in de handel te worden gebracht. Het etiket moet niettemin de vermelding „bevat asbest” behelzen;
d)
indien voor de etikettering gebruik wordt gemaakt van een rechtstreekse opdruk op het voorwerp, is één met de achtergrond contrasterende kleur voldoende.
Tekst van het beeld
h1 = 40 % H
a
Witte letter „a” tegen een zwarte achtergrond
H
VOORZICHTIG BEVAT ASBEST
h2 = 60 % H
Het inademen van asbeststof is schadelijk voor de gezondheid
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-25c2ae73cf1bf74c7f0de471 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
(R)-1-(ethylcarbamoyl)ethyl-carbanilaat; (2R)-1-(ethylamino)-1-oxopropaan-2-yl fenylcarbamaat
616-223-00-7
240-286-6
16118-49-3
▼M73
N-(2-nitrofenyl)fosforzuurtriamide
616-238-00-9
477-690-9
874819-71-3
Reactiemassa van 3-(difluormethyl)-1-methyl-N-[(1RS,4SR,9RS)-1,2,3,4-tetrahydro-9-isopropyl-1,4-methanonaftaleen-5-yl]pyrazool-4-carboxamide en 3-(difluormethyl)-1-methyl-N-[(1RS,4SR,9SR)-1,2,3,4-tetrahydro-9-isopropyl-1,4-methanonaftaleen-5-yl]pyrazool-4-carboxamide [> 78 % syn-isomeer < 15 % anti-isomeer relatief gehalte]; isopyrazam
616-240-00-X
—
881685-58-1
▼M69
Bis(α,α-dimethylbenzyl)peroxide
617-006-00-X
201-279-3
80-43-3
▼M26
Pek, koolteer, hoge temperatuur;
```

### eu-reach-regulation-1907-2006 p-f0bbf8f74fd1c0b2606ad83a (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
CAS-nr. 126-72-7
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
5. Benzeen
CAS-nr. 71-43-2
EG-nr. 200-753-7
1. Mag niet worden gebruikt in speelgoed of onderdelen van speelgoed indien de concentratie aan vrij benzeen groter is dan 5 mg/kg (0,0005 %) van het gewicht van het stuk speelgoed of onderdeel van het speelgoed.
2. Speelgoed en onderdelen van speelgoed die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
3. Mag niet in de handel worden gebracht of worden gebruikt:
— als stof,
— als bestanddeel van andere stoffen of van mengsels, in een concentratie van 0,1 gewichtsprocent of meer.
4. Punt 3 is echter niet van toepassing op:
a) brandstoffen die onder Richtlijn 98/70/EG vallen;
b) stoffen en mengsels die bestemd zijn om te worden gebruikt in industriële procedés waarbij geen grotere benzeenemissie kan plaatsvinden dan is voorzien in de bestaande wetgeving; ►M33
c) aardgas dat voor consumenten in de handel wordt gebracht, voor zover de concentratie aan benzeen lager blijft dan 0,1 volumeprocent. ◄
6. Asbestvezels
a) Crocidoliet
CAS-nr. 12001-28-4
b) Amosiet
CAS-nr. 12172-73-5
```

### eu-reach-regulation-1907-2006 p-57d42c3879418cbfc643f090 (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
c) Anthofylliet
CAS-nr. 77536-67-5
d) Actinoliet
CAS-nr. 77536-66-4
e) Tremoliet
CAS-nr. 77536-68-6
f) Chrysotiel
CAS-nr. 12001-29-5
CAS-nr. 132207-32-0
►M37
1. De vervaardiging, het in de handel brengen en het gebruik van deze vezels en van voorwerpen en mengsels waaraan deze vezels opzettelijk zijn toegevoegd, zijn verboden.
Indien echter voor het gebruik van chrysotiel bevattende diafragma's voor elektrolyse-installaties die op 13 juli 2016 in gebruik waren, vrijstelling was verleend door een lidstaat overeenkomstig de versie van dit punt die tot die datum gold, is de eerste alinea tot 1 juli 2025 niet van toepassing op het gebruik in die installaties van dergelijke diafragma's of uitsluitend voor het onderhoud van dergelijke diafragma's gebruikt chrysotiel, mits dit gebruik plaatsvindt in overeenstemming met de overeenkomstig Richtlijn 2010/75/EU van het Europees Parlement en de Raad (*17) vastgestelde vergunningsvoorwaarden.
Elke downstreamgebruiker die van een dergelijke vrijstelling gebruikmaakt, moet uiterlijk op 31 januari van ieder kalenderjaar aan de lidstaat op het grondgebied waarvan de betrokken elektrolyse-installatie zich bevindt, een verslag toezenden waarin de hoeveelheid chrysotiel wordt vermeld die op grond van de vrijstelling in diafragma's wordt gebruikt. De lidstaat moet een afschrift daarvan aan de Europese Commissie toezenden.
Wanneer een lidstaat met het oog op de bescherming van de gezondheid en veiligheid van werknemers verlangt dat downstreamgebruikers chrysotiel in de lucht monitoren, moeten de resultaten daarvan in dat verslag worden opgenomen. ◄
2. Het gebruik van voorwerpen die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, blijft toegestaan totdat zij worden verwijderd of aan vervanging toe zijn. De lidstaten mogen echter om redenen van gezondheidsbescherming het gebruik van dergelijke voorwerpen beperken, verbieden of aan bepaalde voorwaarden onderwerpen voordat deze worden verwijderd of aan vervanging toe zijn.
De lidstaten mogen het in de handel brengen van voorwerpen in hun geheel die de in punt 1 genoemde asbestvezels bevatten en die al vóór 1 januari 2005 geïnstalleerd en/of in bedrijf waren, toestaan onder bepaalde voorwaarden waardoor een hoog beschermingsniveau voor de menselijke gezondheid gewaarborgd is. De lidstaten delen die nationale maatregelen uiterlijk op 1 juni 2011 aan de Commissie mee. De Commissie maakt deze informatie openbaar.
3. Onverminderd de toepassing van andere communautaire bepalingen betreffende de indeling, verpakking en etikettering van stoffen en mengsels mag het in de handel brengen en het gebruik van voorwerpen die deze vezels bevatten, voor de bovengenoemde uitzonderingen slechts worden toegestaan indien de leveranciers er vóór het in de handel brengen voor zorgen dat deze voorwerpen zijn geëtiketteerd overeenkomstig aanhangsel 7 van deze bijlage.
7. Tris(aziridinyl)fosfineoxide
CAS-nr. 545-55-1
EG-nr. 208-892-5
```

### eu-reach-regulation-1907-2006 p-72b6beb7119c954917e072f6 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
1. Mag niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
8. Polybroombifenylen (pbb’s)
CAS-nr. 59536-65-1
1. Mogen niet worden gebruikt in textielartikelen die bestemd zijn om in contact te komen met de huid, bijvoorbeeld kleding, onderkleding en linnengoed.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht.
9.
a) Panamapoeder
(Quillaja saponaria) en derivaten daarvan die saponinen bevatten
CAS-nr. 68990-67-0
EG-nr. 273-620-4
b) Poeder van de wortels van Helleborus viridis en Helleborus niger
c) Poeder van de wortels van de witte nieswortel (Veratrum album) en de zwarte nieswortel (Veratrum nigrum)
d) Benzidine en/of derivaten daarvan
CAS-nr. 92-87-5
EG-nr. 202-199-1
e) o-Nitrobenzaldehyd
CAS-nr. 552-89-6
EG-nr. 209-025-3
f) Houtstof
```

### eu-reach-regulation-1907-2006 p-6d2ed8c1b0b2e833933b0abf (cited by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
van een stevig aan de verpakking bevestigde label, of
—
dient de etikettering rechtstreeks op de verpakking te worden gedrukt.
3.3. Asbest bevattende voorwerpen die uitsluitend in plastic of op soortgelijke wijze zijn verpakt, worden beschouwd als in verpakking aangeboden voorwerpen en dienen overeenkomstig punt 3.2 te worden geëtiketteerd. Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
4.
Etikettering van asbest bevattende voorwerpen die onverpakt worden aangeboden
Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van
—
een stevig op het asbest bevattende voorwerp aangebracht etiket,
—
een stevig aan het voorwerp bevestigde label, of
—
een rechtstreekse opdruk op het voorwerp,
of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
5.
Onverminderd de communautaire voorschriften inzake veiligheid en hygiëne op de arbeidsplaats dienen aan het etiket op het voorwerp dat bij het gebruik kan worden verwerkt of bewerkt, alle veiligheidsvoorschriften te worden toegevoegd die voor het betrokken voorwerp van toepassing kunnen zijn, met name de volgende veiligheidsvoorschriften:
—
werk zo mogelijk in de open lucht of in een goed geventileerde ruimte;
—
bij voorkeur handwerktuigen of werktuigen met lage snelheden gebruiken, die zo nodig zijn voorzien van een geschikte stofvanger. Wanneer werktuigen met hoge snelheden worden gebruikt, moeten deze altijd van een stofvanger zijn voorzien;
```

### eu-reach-regulation-1907-2006 p-539a17e2a2a472051f5a97a5 (context by lk-b69d8a60-91d3-4c56-bbcd-4b8ee50f6d41)

```text
—
zo mogelijk vóór het zagen of boren bevochtigen;
—
afval bevochtigen, in een vat doen dat goed wordt gesloten en veilig verwijderen.
6.
De etikettering van een voor huishoudelijk gebruik bestemd voorwerp voor zover dat niet onder punt 5 valt, en bij het gebruik waarvan asbestvezels vrij kunnen komen, moet zo nodig het volgende veiligheidsvoorschrift vermelden: „in geval van slijtage vervangen”.
7.
De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht.
Aanhangsel 8
▼M5
Vermelding 43 — Azokleurstoffen — Lijst van aromatische amines
▼C1
Lijst van aromatische amines
CAS-nummer
Catalogusnummer
EG-nummer
Stoffen
1
92-67-1
612-072-00-6
```

### eu-cyber-resilience-act-2024-2847 p-ce4a6f566c1dcc4e210af04e (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
uitsluitend persoons- of andere gegevens verwerken die toereikend en ter zake dienend zijn en beperkt zijn tot wat noodzakelijk is met betrekking tot het beoogde doel van het product met digitale elementen (minimale gegevensverwerking);
h)
de beschikbaarheid van essentiële en basisfuncties beschermen, ook na een incident, onder meer door middel van weerbaarheids- en beperkingsmaatregelen tegen denial of serviceaanvallen;
i)
de negatieve impact van de producten zelf of van verbonden apparaten op de beschikbaarheid van diensten die door andere apparaten of netwerken worden geleverd, tot een minimum beperken;
j)
worden ontworpen, ontwikkeld en geproduceerd om kwetsbaarheden voor aanvallen, met inbegrip van externe interfaces, te beperken;
k)
worden ontworpen, ontwikkeld en geproduceerd om de gevolgen van een incident te beperken met behulp van passende mechanismen en technieken om uitbuiting te beperken;
l)
beveiligingsgerelateerde informatie verstrekken door relevante interne activiteiten te registreren en te monitoren, met inbegrip van de toegang tot of wijziging van gegevens, diensten of functies, met een opt-outmechanisme voor de gebruiker;
m)
gebruikers de mogelijkheid bieden om alle gegevens en instellingen veilig en gemakkelijk permanent te verwijderen en, indien die gegevens naar andere producten of systemen kunnen worden overgedragen, ervoor zorgen dat dat op een veilige manier gebeurt.
Deel II Vereisten inzake de respons op kwetsbaarheden
Fabrikanten van producten met digitale elementen moeten:
1)
kwetsbaarheden en componenten in producten met digitale elementen vaststellen en documenteren, onder meer door een softwarestuklijst op te stellen in een algemeen gebruikt en machineleesbaar formaat waarin ten minste de afhankelijkheden van de producten op het hoogste niveau worden aangegeven;
2)
in verband met de risico’s die verbonden zijn aan producten met digitale elementen, kwetsbaarheden onverwijld aanpakken en verhelpen, onder meer door beveiligingsupdates te verstrekken; indien technisch haalbaar moeten nieuwe beveiligingsupdates afzonderlijk van de functionaliteitsupdates worden verstrekt;
3)
```

### eu-cyber-resilience-act-2024-2847 p-932661a36c657c87d0cd444c (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
de beveiliging van het product met digitale elementen op doeltreffende en regelmatige wijze testen en evalueren;
4)
zodra een beveiligingsupdate beschikbaar is gesteld, informatie delen en openbaar maken over verholpen kwetsbaarheden, met inbegrip van een beschrijving van de kwetsbaarheden, informatie aan de hand waarvan gebruikers het betreffende product met digitale elementen kunnen identificeren, de gevolgen van de kwetsbaarheden, de ernst ervan en duidelijke en toegankelijke informatie die gebruikers helpt de kwetsbaarheden te verhelpen; in naar behoren gemotiveerde gevallen kunnen fabrikanten, wanneer zij van mening zijn dat de beveiligingsrisico’s van openbaarmaking zwaarder wegen dan de beveiligingsvoordelen, het openbaar maken van informatie over een verholpen kwetsbaarheid uitstellen totdat de gebruikers de mogelijkheid hebben gekregen de desbetreffende patch uit te voeren;
5)
een beleid inzake gecoördineerde openbaarmaking van kwetsbaarheden invoeren en handhaven;
6)
maatregelen nemen om het delen van informatie over potentiële kwetsbaarheden in hun product met digitale elementen en in componenten van derden in dat product te vergemakkelijken, onder meer door een contactadres te verstrekken voor de melding van de kwetsbaarheden die in het product met digitale elementen zijn ontdekt;
7)
voorzien in mechanismen om updates voor producten met digitale elementen veilig te verspreiden om ervoor te zorgen dat kwetsbaarheden tijdig en, waar van toepassing voor beveiligingsupdates, automatisch worden verholpen of beperkt;
8)
ervoor zorgen dat, wanneer er beveiligingsupdates beschikbaar zijn om vastgestelde beveiligingsproblemen aan te pakken, die onverwijld en — tenzij anders overeengekomen tussen een fabrikant en een zakelijke gebruiker met betrekking tot een product met digitale elementen op maat — kosteloos worden verspreid, vergezeld van adviezen met relevante informatie voor gebruikers, onder meer over eventueel te nemen maatregelen.
BIJLAGE II
INFORMATIE EN INSTRUCTIES VOOR DE GEBRUIKER
Het product met digitale elementen gaat ten minste vergezeld van:
1.
de naam, de geregistreerde handelsnaam of het geregistreerde merk van de fabrikant, en het postadres, het e-mailadres of een ander digitaal communicatiemiddel alsook, indien beschikbaar, de website waarop contact met de fabrikant kan worden opgenomen;
2.
het centraal contactpunt waar informatie over kwetsbaarheden van het product met digitale elementen kan worden gemeld en ontvangen, en waar het beleid van de fabrikant inzake gecoördineerde openbaarmaking van kwetsbaarheden kan worden gevonden;
3.
naam en type en eventuele aanvullende informatie die de unieke identificatie van het product met digitale elementen mogelijk maakt;
```

### eu-cyber-resilience-act-2024-2847 p-53a46caedf7d5db92c1c4d9f (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
4.
het beoogde doel van het product met digitale elementen, met inbegrip van de door de fabrikant geboden beveiligingsomgeving, alsook de essentiële functies en informatie over de beveiligingseigenschappen van het product;
5.
elke bekende of voorzienbare omstandigheid die verband houdt met het gebruik van het product met digitale elementen overeenkomstig het beoogde doel ervan of in een situatie van redelijkerwijs voorzienbaar verkeerd gebruik, die tot significante cyberbeveiligingsrisico’s kan leiden;
6.
indien van toepassing, het internetadres waarop de EU-conformiteitsverklaring kan worden geraadpleegd;
7.
het soort technische beveiligingsondersteuning dat door de fabrikant wordt aangeboden en de einddatum van de ondersteuningsperiode tijdens welke gebruikers kunnen verwachten dat kwetsbaarheden worden aangepakt en zij beveiligingsupdates ontvangen;
8.
gedetailleerde instructies of een internetadres met betrekking tot dergelijke gedetailleerde instructies en informatie over:
a)
de nodige maatregelen tijdens de eerste inbedrijfstelling en gedurende de hele levensduur van het product met digitale elementen om een veilig gebruik ervan te waarborgen;
b)
hoe veranderingen in het product met digitale elementen van invloed kunnen zijn op de beveiliging van gegevens;
c)
hoe veiligheidsrelevante updates kunnen worden geïnstalleerd;
d)
de veilige buitenbedrijfstelling van het product met digitale elementen, met inbegrip van informatie over de wijze waarop gebruikersgegevens veilig kunnen worden verwijderd;
e)
hoe de standaardinstelling die de automatische installatie van beveiligingsupdates mogelijk maakt, zoals voorgeschreven in deel I, punt 2, c), van bijlage I, kan worden uitgeschakeld;
```

### eu-cyber-resilience-act-2024-2847 p-6750d9992e113273747a6a66 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“product met digitale elementen”: een software- of hardwareproduct en zijn oplossingen voor gegevensverwerking op afstand, met inbegrip van software- of hardwarecomponenten die afzonderlijk in de handel worden gebracht;
2)
“gegevensverwerking op afstand”: gegevensverwerking vanop een afstand waarvoor de software is ontworpen en ontwikkeld door de fabrikant of onder de verantwoordelijkheid van de fabrikant, en bij gebreke waarvan het product met digitale elementen een van zijn functies niet zou kunnen vervullen;
3)
“cyberbeveiliging”: cyberbeveiliging zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/881;
4)
“software”: het deel van een elektronisch informatiesysteem dat uit computercode bestaat;
5)
“hardware”: een fysiek elektronisch informatiesysteem, of delen daarvan, dat digitale gegevens kan verwerken, opslaan of verzenden;
6)
“component”: software of hardware die bedoeld is om in een elektronisch informatiesysteem te worden geïntegreerd;
7)
“elektronisch informatiesysteem”: een systeem, met inbegrip van elektrische of elektronische apparatuur, dat digitale gegevens kan verwerken, opslaan of verzenden;
8)
“logische verbinding”: een virtuele weergave van een gegevensverbinding die wordt geïmplementeerd via een software-interface;
9)
```

### eu-cyber-resilience-act-2024-2847 p-b6516009617b218514f78b9a (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
“fysieke verbinding”: een verbinding tussen elektronische informatiesystemen of componenten die met behulp van fysieke middelen tot stand wordt gebracht, onder meer via elektrische, optische of mechanische interfaces, draden of radiogolven;
10)
“indirecte verbinding”: een verbinding met een apparaat of netwerk die niet direct plaatsvindt, maar eerder als onderdeel van een groter systeem dat een directe verbinding kan maken met dat apparaat of netwerk;
11)
“endpoint”: een apparaat dat op een netwerk is aangesloten en als toegangspunt tot dat netwerk fungeert;
12)
“marktdeelnemer”: de fabrikant, de gemachtigde vertegenwoordiger, de importeur, de distributeur of een andere natuurlijke of rechtspersoon op wie overeenkomstig deze verordening verplichtingen van toepassing zijn ten aanzien van de vervaardiging van producten met digitale elementen of het op de markt aanbieden van producten met digitale elementen;
13)
“fabrikant”: een natuurlijke of rechtspersoon die producten met digitale elementen ontwikkelt of vervaardigt of die producten met digitale elementen laat ontwerpen, ontwikkelen of vervaardigen, en die onder zijn naam of merk tegen betaling, met een verdienmodel of gratis in de handel brengt;
14)
“opensourcesoftwaresteward”: een rechtspersoon die geen fabrikant is en die als oogmerk of doelstelling heeft om systematisch en duurzaam ondersteuning te verlenen voor de ontwikkeling van specifieke producten met digitale elementen die als vrije en opensourcesoftware kunnen worden aangemerkt en voor handelsactiviteiten bestemd zijn, en die de levensvatbaarheid van die producten waarborgt;
15)
“gemachtigde vertegenwoordiger”: een in de Unie gevestigde natuurlijke of rechtspersoon die schriftelijk door een fabrikant is gemachtigd om namens hem specifieke taken te vervullen;
16)
“importeur”: een in de Unie gevestigde natuurlijke of rechtspersoon die een product met digitale elementen in de handel brengt dat de naam of het merk van een buiten de Unie gevestigde natuurlijke of rechtspersoon draagt;
17)
“distributeur”: een andere natuurlijke of rechtspersoon in de toeleveringsketen dan de fabrikant of de importeur, die een product met digitale elementen in de Unie op de markt aanbiedt zonder de eigenschappen daarvan te beïnvloeden;
18)
“consument”: een natuurlijke persoon die handelt met doeleinden die geen verband houden met de handels-, bedrijfs-, ambachts- of beroepsactiviteit van die persoon;
19)
```

### eu-cyber-resilience-act-2024-2847 p-5c2c7843493d81204bde08b6 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
“micro-ondernemingen”, “kleine ondernemingen” en “middelgrote ondernemingen”: respectievelijk micro-ondernemingen, kleine ondernemingen en middelgrote ondernemingen zoals gedefinieerd in de bijlage bij Aanbeveling 2003/361/EG;
20)
“ondersteuningsperiode”: de periode gedurende welke een fabrikant ervoor moet zorgen dat kwetsbaarheden van een product met digitale elementen doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt;
21)
“in de handel brengen”: een product met digitale elementen voor het eerst in de Unie op de markt aanbieden;
22)
“op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een product met digitale elementen met het oog op distributie of gebruik op de markt van de Unie;
23)
“beoogde doel”: het gebruik waarvoor een product met digitale elementen door de fabrikant is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
24)
“redelijkerwijs voorzienbaar gebruik”: gebruik dat niet noodzakelijk het beoogde doel is dat door de fabrikant in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt, maar dat waarschijnlijk voortvloeit uit redelijkerwijs voorzienbaar menselijk gedrag of redelijkerwijs voorzienbare technische handelingen of interacties;
25)
“redelijkerwijs voorzienbaar verkeerd gebruik”: het gebruik van een product met digitale elementen op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of de redelijkerwijs voorzienbare interactie met andere systemen;
26)
“aanmeldende autoriteit”: de nationale autoriteit die verantwoordelijk is voor het opzetten en uitvoeren van de noodzakelijke procedures voor de beoordeling, aanwijzing en aanmelding van de conformiteitsbeoordelingsinstanties en de monitoring daarvan;
27)
“conformiteitsbeoordeling”: het proces waarbij wordt nagegaan of aan de essentiële cyberbeveiligingsvereisten van bijlage I is voldaan;
28)
“conformiteitsbeoordelingsinstantie”: een conformiteitsbeoordelingsinstantie zoals gedefinieerd in artikel 2, punt 13, van Verordening (EG) nr. 765/2008;
29)
```

### eu-cyber-resilience-act-2024-2847 p-548a313d2e8b270ceb546eb7 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Artikel 12
AI-systemen met een hoog risico
1.
Onverminderd de in artikel 15 van Verordening (EU) 2024/1689 vastgestelde vereisten inzake nauwkeurigheid en robuustheid worden producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die op grond van artikel 6 van die verordening als AI-systemen met een hoog risico worden aangemerkt, geacht in overeenstemming te zijn met de in artikel 15 van die verordening vastgestelde cyberbeveiligingsvereisten indien:
a)
die producten voldoen aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I;
b)
de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, en
c)
in de krachtens deze verordening afgegeven EU-conformiteitsverklaring wordt aangetoond dat het krachtens artikel 15 van Verordening (EU) 2024/1689 vereiste niveau van bescherming van de cyberbeveiliging wordt bereikt.
2.
Op de in lid 1 van dit artikel bedoelde producten met digitale elementen en cyberbeveiligingsvereisten is de relevante conformiteitsbeoordelingsprocedure als voorgeschreven in artikel 43 van Verordening (EU) 2024/1689 van toepassing. Ten behoeve van die beoordeling zijn aangemelde instanties die uit hoofde van Verordening (EU) 2024/1689 bevoegd zijn om de conformiteit van de AI-systemen met een hoog risico te controleren, ook bevoegd om de conformiteit van AI-systemen met een hoog risico die binnen het toepassingsgebied van deze verordening vallen met de vereisten van bijlage I bij deze verordening te controleren, mits de naleving door die aangemelde instanties van de vereisten van artikel 39 van deze verordening in het kader van de aanmeldingsprocedure uit hoofde van Verordening (EU) 2024/1689 is beoordeeld.
3.
In afwijking van lid 2 van dit artikel zijn belangrijke producten met digitale elementen die zijn opgenomen in bijlage III bij deze verordening, die worden onderworpen aan de in artikel 32, lid 2, punten a) en b), en lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures en kritieke producten met digitale elementen die zijn opgenomen in bijlage IV bij deze verordening waarvoor een Europees cyberbeveiligingscertificaat op grond van artikel 8, lid 1, van deze verordening moet worden verkregen, of, bij gebreke daarvan, die worden onderworpen aan de in artikel 32, lid 3, van deze verordening bedoelde conformiteitsbeoordelingsprocedures, en die ook worden aangemerkt als AI-systemen met een hoog risico op grond van artikel 6 van Verordening (EU) 2024/1689, en waarop de in bijlage VI bij Verordening (EU) 2024/1689 bedoelde conformiteitsbeoordelingsprocedure op basis van interne controle van toepassing is, onderworpen aan de conformiteitsbeoordelingsprocedures waarin deze verordening voorziet voor zover het de essentiële cyberbeveiligingsvereisten van deze verordening betreft.
4.
Fabrikanten van in lid 1 van dit artikel bedoelde producten met digitale elementen kunnen deelnemen aan de in artikel 57 van Verordening (EU) 2024/1689 bedoelde AI-testomgeving voor regelgeving.
HOOFDSTUK II
VERPLICHTINGEN VAN MARKTDEELNEMERS EN BEPALINGEN IN VERBAND MET VRIJE EN OPENSOURCESOFTware
```

### eu-cyber-resilience-act-2024-2847 p-25fc9ee2be5eec6d93d7b4b7 (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005; excerpt; retrieve the complete passage with source.passages)

```text
[... 2826 characters before]
tie van van derden afkomstige componenten in producten met digitale elementen, zodat die componenten de cyberbeveiliging van het product met digitale elementen niet in gevaar brengen, ook bij integratie van componenten van vrije en opensourcesoftware die niet in het kader van een handelsactiviteit op de markt worden aangeboden.
6.
Bij de vaststelling van een kwetsbaarheid in een component, met inbegrip van een opensourcecomponent, die in het product met digitale elementen is geïntegreerd, melden fabrikanten de kwetsbaarheid aan de persoon of entiteit die de component vervaardigt of onderhoudt, en pakken onverwijld de kwetsbaarheid aan en verhelpen die in overeenstemming met de vereisten inzake de respons op kwetsbaarheden van deel II van bijlage I. Wanneer fabrikanten een wijziging van software of hardware hebben ontwikkeld om de kwetsbaarheid van die component aan te pakken, delen zij de desbetreffende code of documentatie met de persoon of entiteit die de component vervaardigt of onderhoudt, indien passend in een machineleesbaar formaat.
7.
De fabrikanten documenteren systematisch, op een wijze die in verhouding staat tot de aard en de cyberbeveiligingsrisico’s, relevante cyberbeveiligingsaspecten met betrekking tot de producten met digitale elementen, met inbegrip van kwetsbaarheden waarvan zij kennisnemen en alle relevante informatie die door derden wordt verstrekt, en werken, indien van toepassing, de beoordeling van de cyberbeveiligingsrisico’s van de producten bij.
8.
Fabrikanten zorgen ervoor, wanneer zij een product met digitale elementen in de handel brengen en gedurende de ondersteuningsperiode, dat de kwetsbaarheden van dat product, met inbegrip van de componenten daarvan, doeltreffend en in overeenstemming met de essentiële cyberbeveiligingsvereisten van deel II van bijlage I worden aangepakt.
Fabrikanten bepalen de ondersteuningsperiode op zodanige wijze dat die de verwachte gebruiksduur van het product weerspiegelt, waarbij met name rekening wordt gehouden met redelijke verwachtingen van de gebruikers, de aard van het product, met inbegrip van het beoogde doel van het product, en het relevante Unierecht dat de levensduur van producten met digitale elementen bepaalt. Bij het bepalen van de ondersteuningsperiode kunnen fabrikanten ook rekening houden met de ondersteuningsperioden voor producten met digitale elementen met een soortgelijke functionaliteit die door andere fabrikanten in de handel worden gebracht, de beschikbaarheid van de operationele omgeving, de ondersteuningsperioden voor geïntegreerde componenten die kernfuncties leveren en afkomstig zijn van derden, alsook relevante richtsnoeren van de op grond van artikel 52, lid 15, opgerichte speciale administratievesamenwerkingsgroep (ADCO) en de Commissie. De aangelegenheden waarmee rekening moet worden gehouden om de ondersteuningsperiode te bepalen, worden op zodanige wijze in aanmerking genomen dat de evenredigheid wordt gewaarborgd.
Onverminderd de tweede alinea bedraagt de ondersteuningsperiode ten minste vijf jaar. Wanneer het product met digitale elementen naar verwachting minder dan vijf jaar in gebruik zal zijn, stemt de ondersteuningsperiode overeen met de verwachte gebruiksduur.
```

### eu-cyber-resilience-act-2024-2847 p-5fa4fd6b0aa9b82ac95b1ef5 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Rekening houdend met de ADCO-aanbevelingen als bedoeld in artikel 52, lid 16, kan de Commissie overeenkomstig artikel 61 gedelegeerde handelingen vaststellen ter aanvulling van deze verordening door de minimale ondersteuningsperiode voor specifieke productcategorieën te specificeren wanneer uit de markttoezichtgegevens blijkt dat de ondersteuningsperioden ontoereikend zijn.
Fabrikanten nemen de informatie die in aanmerking is genomen om de ondersteuningsperiode van een product met digitale elementen te bepalen, op in de in bijlage VII beschreven technische documentatie.
Fabrikanten beschikken over passende beleidslijnen en procedures, met inbegrip van een gecoördineerd beleid inzake openbaarmaking van kwetsbaarheden, als bedoeld in deel II, punt 5, van bijlage I om potentiële kwetsbaarheden in het product met digitale elementen die door interne of externe bronnen zijn gemeld, te behandelen en te verhelpen.
9.
Fabrikanten zorgen ervoor dat elke beveiligingsupdate, als bedoeld in deel II, punt 8, van bijlage I, die tijdens de ondersteuningsperiode ter beschikking van de gebruikers is gesteld, na afgifte ten minste gedurende tien jaar beschikbaar blijft, of gedurende de rest van de ondersteuningsperiode, indien die langer is.
10.
Wanneer een fabrikant opeenvolgende ingrijpend gewijzigde versies van een softwareproduct in de handel heeft gebracht, mag die fabrikant ervoor zorgen dat alleen voor de laatst in de handel gebrachte versie aan het essentiële cyberbeveiligingsvereiste van deel II, punt 2, van bijlage I wordt voldaan, mits de gebruikers van de eerder in de handel gebrachte versies kosteloos toegang hebben tot de laatst in de handel gebrachte versie en geen extra kosten hoeven te maken voor de aanpassing van de hardware- en softwareomgeving waarin zij de oorspronkelijke versie van dat product gebruiken.
11.
Fabrikanten kunnen openbare softwarearchieven bijhouden om de toegang van gebruikers tot historische versies te verbeteren. In die gevallen worden gebruikers duidelijk en op gemakkelijk toegankelijke wijze geïnformeerd over de risico’s in verband met het gebruik van niet-ondersteunde software.
12.
Alvorens een product met digitale elementen in de handel te brengen, stellen fabrikanten de in artikel 31 bedoelde technische documentatie op.
Zij voeren de in artikel 32 bedoelde gekozen conformiteitsbeoordelingsprocedures uit of laten die uitvoeren.
Wanneer met die conformiteitsbeoordelingsprocedure is aangetoond dat het product met digitale elementen voldoet aan de essentiële cyberbeveiligingsvereisten van deel I van bijlage I en dat de door de fabrikant ingestelde processen voldoen aan de essentiële cyberbeveiligingsvereisten van deel II van bijlage I, stellen de fabrikanten de EU-conformiteitsverklaring op overeenkomstig artikel 28 en brengen zij de CE-markering aan overeenkomstig artikel 30.
13.
Fabrikanten houden de technische documentatie en de EU-conformiteitsverklaring gedurende ten minste tien jaar nadat het product met digitale elementen in de handel is gebracht of gedurende de ondersteuningsperiode indien die langer is, ter beschikking van de markttoezichtautoriteiten.
14.
Fabrikanten voeren procedures in om de conformiteit met deze verordening te waarborgen van producten met digitale elementen die deel uitmaken van een productiereeks. Fabrikanten houden naar behoren rekening met veranderingen in het ontwikkelings- en productieproces of in het ontwerp of de kenmerken van het product met digitale elementen en met wijzigingen in de in artikel 27 bedoelde geharmoniseerde normen, Europese cyberbeveiligingscertificeringsregelingen of gemeenschappelijke specificaties waarnaar wordt verwezen in de conformiteitsverklaring van het product met digitale elementen of op grond waarvan de conformiteit van het product wordt geverifieerd.
15.
Fabrikanten zorgen ervoor dat op hun producten met digitale elementen een type-, partij- of serienummer, dan wel een ander identificatiemiddel is aangebracht, of wanneer dat niet mogelijk is, dat die informatie op de verpakking ervan of in een bij het product met digitale elementen gevoegd document is vermeld.
16.
```

### eu-cyber-resilience-act-2024-2847 p-3b488b4dd223d28584ceeb1e (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Artikel 70
Evaluatie en toetsing
1.
Uiterlijk op 11 december 2030 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Die verslagen worden openbaar gemaakt.
2.
Uiterlijk op 11 september 2028 dient de Commissie, na raadpleging van Enisa en het CSIRT-netwerk, bij het Europees Parlement en de Raad een verslag in met een beoordeling van de doeltreffendheid van het in artikel 16 bedoelde centrale meldingsplatform en van het effect van de toepassing van de in artikel 16, lid 2, bedoelde cyberbeveiligingsgerelateerde redenen door de als coördinatoren aangewezen CSIRT’s op de doeltreffendheid van het centrale meldingsplatform wat de tijdige verspreiding van ontvangen meldingen naar andere relevante CSIRT’s betreft.
```

### eu-cyber-resilience-act-2024-2847 p-3ea3848bfd46c583fe14ae28 (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Artikel 71
Inwerkingtreding en toepassing
1.
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2.
Deze verordening is van toepassing met ingang van 11 december 2027.
```

### eu-cyber-resilience-act-2024-2847 p-90b34054b794b3e4673b4c87 (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Artikel 14 is evenwel van toepassing met ingang van 11 september 2026, en hoofdstuk IV (de artikelen 35 tot en met 51) is van toepassing met ingang van 11 juni 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
ESSENTIËLE CYBERBEVEILIGINGSVEREISTEN
Deel I Cyberbeveiligingsvereisten met betrekking tot de eigenschappen van producten met digitale elementen
1) Producten met digitale elementen worden zodanig ontworpen, ontwikkeld en geproduceerd dat zij een passend cyberbeveiligingsniveau op basis van de risico’s waarborgen.
2) Op basis van de in artikel 13, lid 2, bedoelde beoordeling van cyberbeveiligingsrisico’s en indien van toepassing, moeten producten met digitale elementen:
a)
op de markt worden aangeboden zonder bekende uitbuitbare kwetsbaarheden;
b)
op de markt worden aangeboden met een standaard beveiligde configuratie, tenzij anders overeengekomen tussen de fabrikant en de zakelijke gebruiker met betrekking tot een product met digitale elementen op maat, met inbegrip van de mogelijkheid om het product in zijn oorspronkelijke toestand te herstellen;
c)
garanderen dat kwetsbaarheden kunnen worden aangepakt door middel van beveiligingsupdates, waaronder, indien van toepassing, door automatische beveiligingsupdates die worden geïnstalleerd binnen een passende termijn en die als standaardinstelling zijn ingeschakeld, met een duidelijk en gebruiksvriendelijk opt-outmechanisme, door de melding van beschikbare updates aan gebruikers, en door de mogelijkheid om die tijdelijk uit te stellen;
d)
zorgen voor bescherming tegen ongeoorloofde toegang door middel van passende controlemechanismen, met inbegrip van maar niet beperkt tot authenticatie-, identiteits- of toegangsbeheersystemen, en melding maken van eventuele ongeoorloofde toegang;
e)
de vertrouwelijkheid van opgeslagen, verzonden of anderszins verwerkte persoonsgegevens of andere gegevens beschermen, bijvoorbeeld door relevante inactieve gegevens of gegevens in overdracht met behulp van geavanceerde mechanismen te versleutelen, en door andere technische middelen te gebruiken;
f)
de integriteit van opgeslagen, verzonden of anderszins verwerkte gegevens, persoonsgegevens of andere gegevens, commando’s, programma’s en configuraties beschermen tegen manipulatie of wijziging die niet door de gebruiker is toegestaan, en melding maken van beschadiging;
g)
```

### eu-cyber-resilience-act-2024-2847 p-527f15ce20b8758644038fb2 (context by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
x
”
```

### eu-cyber-resilience-act-2024-2847 p-ba1646247e866b97c7381d0d (cited by lk-b813ec4a-0c9d-4ad2-91b5-ade8b4e10005)

```text
Artikel 69
Overgangsbepalingen
1.
Certificaten van EU-typeonderzoek en goedkeuringsbesluiten die zijn afgegeven met betrekking tot cyberbeveiligingsvereisten voor onder andere harmonisatiewetgeving van de Unie dan deze verordening vallende producten met digitale elementen, blijven geldig tot en met 11 juni 2028, tenzij zij vóór die datum vervallen, of tenzij anders bepaald in dergelijke andere harmonisatiewetgeving van de Unie, in welk geval zij geldig blijven als bedoeld in die wetgeving.
2.
Voor producten met digitale elementen die vóór 11 december 2027 in de handel zijn gebracht, gelden de vereisten van deze verordening alleen indien die producten vanaf die datum ingrijpend worden gewijzigd.
3.
In afwijking van lid 2 van dit artikel zijn de in artikel 14 vastgestelde verplichtingen van toepassing op alle producten met digitale elementen die binnen het toepassingsgebied van deze verordening vallen en die vóór 11 december 2027 in de handel zijn gebracht.
```

### eu-clp-regulation-1272-2008 p-7f20964fac466c180cf8beac (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
P360 | Verontreinigde kleding en huid onmiddellijk met veel water afspoelen en pas daarna kleding uittrekken. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4
P361 | Verontreinigde kleding onmiddellijk uittrekken. | Ontvlambare vloeistoffen (sectie 2.6) | 1, 2, 3
Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
P362 | Verontreinigde kleding uittrekken. | Acute dermale toxiciteit (sectie 3.1) | 4
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
P363 | Verontreinigde kleding wassen alvorens deze opnieuw te gebruiken. | Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
▼M4
P364 | En wassen alvorens deze opnieuw te gebruiken. | Acute dermale toxiciteit (sectie 3.1) | 1, 2, 3, 4
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼M19
P370 | In geval van brand: | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Oxiderende gassen (afdeling 2.4) | 1
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
```

### eu-clp-regulation-1272-2008 p-4858eb448e92a5557dd8b977 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 | In geval van grote brand en grote hoeveelheden: | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P372 | Ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P373 | NIET blussen wanneer het vuur de ontplofbare stoffen bereikt. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
▼M12 —————
```

### eu-clp-regulation-1272-2008 p-f0820b479ce8cfc03bd5bf42 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
▼M19
P375 | Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B
Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Organische peroxiden (afdeling 2.15) | Type B
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P376 | Het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M19
P377 | Brand door lekkend gas: niet blussen, tenzij het lek veilig gedicht kan worden. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
▼M12
P378 | Blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot …De fabrikant/leverancier moet geschikte middelen specificeren
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
```

### eu-clp-regulation-1272-2008 p-d0f41771cba642cd320a7318 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 2
Definities
Voor de toepassing van deze verordening gelden de volgende definities:
1. „gevarenklasse”: de aard van het fysische, gezondheids- of milieugevaar;
2. „gevarencategorie”: onderverdeling naar de ernst van het gevaar binnen elke gevarenklasse aan de hand van criteria;
3. „gevarenpictogram”: grafische voorstelling bestaande uit een symbool en andere grafische elementen zoals een kader, een achtergrondpatroon of -kleur, bedoeld om specifieke informatie over het betrokken gevaar te verstrekken;
4. „signaalwoord”: woord ter aanduiding van de relatieve ernst van het gevaar, teneinde de lezer voor een mogelijk gevaar te waarschuwen; de volgende twee niveaus worden onderscheiden:
a) „gevaar”: signaalwoord ter aanduiding van de ernstigere gevarencategorieën;
b) „waarschuwing”: signaalwoord ter aanduiding van de minder ernstige gevarencategorieën;
5. „gevarenaanduiding”: een woordcombinatie die geldt voor een gevarenklasse en -categorie, die de aard van de gevaren van een gevaarlijke stof of een gevaarlijk mengsel omschrijft en, in voorkomend geval, de ernst van het gevaar;
6. „veiligheidsaanbeveling”: een woordcombinatie die omschrijft welke de aanbevolen maatregelen zijn om de schadelijke gevolgen van blootstelling aan een gevaarlijke stof of een gevaarlijk mengsel bij gebruik of verwijdering daarvan zo klein mogelijk te maken of te voorkomen;
7. „stof”: een chemisch element en de verbindingen ervan, zoals zij voorkomen in natuurlijke toestand of bij de vervaardiging ontstaan, met inbegrip van alle additieven die nodig zijn voor het behoud van de stabiliteit ervan en alle onzuiverheden ten gevolge van het toegepaste procedé, doch met uitzondering van elk oplosmiddel dat kan worden afgescheiden zonder aantasting van de stabiliteit van de stof of wijziging van de samenstelling ervan;
8. „mengsel”: een mengsel of oplossing bestaande uit twee of meer stoffen;
9. „voorwerp”: een object waaraan tijdens de productie een speciale vorm, oppervlak of patroon wordt gegeven waardoor zijn functie in hogere mate wordt bepaald dan door zijn chemische samenstelling;
10. „producent van een voorwerp”: elke natuurlijke of rechtspersoon die een voorwerp in de Gemeenschap produceert of assembleert;
11. „polymeer”: een stof die bestaat uit moleculen welke worden gekenmerkt door een opeenvolging van een of meer soorten monomeereenheden. Die moleculen moeten over een reeks molecuulgewichten verdeeld zijn, waarbij de verschillen in molecuulgewicht in de eerste plaats het gevolg zijn van verschillen in het aantal monomeereenheden. Een polymeer bevat het volgende:
a) een gewichtsmeerderheid van moleculen die bestaan uit ten minste drie monomeereenheden die op covalente wijze aan ten minste een andere monomeereenheid of andere reactieve stof zijn gebonden;
b) minder dan een gewichtsmeerderheid aan moleculen van hetzelfde molecuulgewicht.
In deze definitie betekent „monomeereenheid” de gereageerde vorm van een monomeer in een polymeer;
12. „monomeer”: een stof die covalente bindingen kan vormen door herhaalde koppeling van soortgelijke of ongelijke moleculen onder de voorwaarden van de voor dat proces gebruikte polymerisatiereactie;
```

### eu-clp-regulation-1272-2008 p-42af2978fd14645258f6be37 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
13. „registrant”: de fabrikant, of importeur van een stof, dan wel de producent of importeur van een voorwerp, die een registratie voor een stof indient overeenkomstig Verordening (EG) nr. 1907/2006;
14. „vervaardiging”: productie of extractie van stoffen in natuurlijke toestand;
15. „fabrikant”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die in de Gemeenschap een stof vervaardigt;
16. „invoer”: het binnen het douanegebied van de Gemeenschap brengen;
17. „importeur”: een in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon die voor de invoer verantwoordelijk is;
18. „in de handel brengen”: het aan een derde leveren of beschikbaar stellen, ongeacht of dit tegen betaling dan wel om niet geschiedt. Invoer wordt beschouwd als in de handel brengen;
19. „downstreamgebruiker”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met uitzondering van de fabrikant en de importeur, die een stof als zodanig, of in een mengsel, gebruikt bij zijn industriële activiteiten of beroepsactiviteiten. Distributeurs en consumenten zijn geen downstreamgebruikers. Wederimporteurs die vrijgesteld zijn krachtens artikel 2, lid 7, onder c), van Verordening (EG) nr. 1907/2006, worden als downstreamgebruikers beschouwd;
20. „distributeur”: elke in de Gemeenschap gevestigde natuurlijke persoon of rechtspersoon, met inbegrip van detailhandelaren, die een stof, als zodanig of in een mengsel, uitsluitend bewaart en in de handel brengt ten behoeve van derden;
21. „tussenproduct”: een stof die vervaardigd wordt voor en verbruikt wordt in of gebruikt wordt voor een chemische reactie, om omgezet te worden in een andere stof (hierna „synthese” genoemd);
22. „niet-geïsoleerd tussenproduct”: een tussenproduct dat tijdens de synthese niet opzettelijk wordt verwijderd (behalve voor bemonstering) uit de apparatuur waarin de synthese plaatsvindt. Deze apparatuur omvat het reactievat, de bijbehorende apparatuur en alle apparatuur waar de stof of stoffen tijdens een continue stroming of een batchprocedé doorheen gaan alsook het buizenstelsel voor de overbrenging van het ene vat naar het andere ten behoeve van de volgende reactiestap, maar omvat niet de tanks of andere vaten waarin de stof of stoffen na de vervaardiging worden bewaard;
23. „Agentschap”: het Europees Agentschap voor chemische stoffen, opgericht bij Verordening (EG) nr. 1907/2006;
24. „bevoegde instantie”: de instantie, instanties of organen die de lidstaten hebben aangewezen om de uit deze verordening voortvloeiende verplichtingen uit te voeren;
25. „gebruik”: elke vorm van verwerking, formulering, consumptie, opslag, bewaring, behandeling, overbrenging in containers, overbrenging van de ene container naar de andere, vermenging, vervaardiging van een voorwerp of elke andere toepassing;
26. „leverancier”: een fabrikant, importeur, downstreamgebruiker of distributeur die een stof als zodanig, of in een mengsel, of een mengsel in de handel brengt;
27. „metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden. Voor de toepassing van deze verordening worden metaallegeringen als mengsels beschouwd;
28. „UN RTDG”: aanbevelingen van de Verenigde Naties over het vervoer van gevaarlijke goederen;
29. „informatieverstrekker”: de fabrikant of importeur, dan wel de groep fabrikanten of importeurs die informatie verstrekt aan het Agentschap;
30. „wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: wetenschappelijke proefneming, analyse of chemisch onderzoek in gecontroleerde omstandigheden;
31. „ondergrens”: grenswaarde voor ingedeelde verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, boven welke zij mede bepalen of de stof, respectievelijk het mengsel moet worden ingedeeld;
32. „concentratiegrens”: drempel voor verontreinigingen, additieven of afzonderlijke bestanddelen van een stof of een mengsel, die doorslaggevend kan zijn voor de indeling van de stof, respectievelijk het mengsel;
```

### eu-clp-regulation-1272-2008 p-8e8b133d626665d0406ae3b0 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
33. „onderverdeling”: onderscheid binnen gevarenklassen op basis van de blootstellingsroute of de aard van de effecten;
34. „M-factor”: een vermenigvuldigingsfactor. Deze is van toepassing op de concentratie van een stof die ingedeeld is als gevaarlijk voor het aquatisch milieu, acuut categorie 1 of chronisch categorie 1, en die gebruikt wordt om middels de sommatiemethode de indeling te bepalen van een mengsel waarin de stof aanwezig is;
35. „pakket”: het volledige verpakkingsproduct, bestaande uit de verpakking en de inhoud;
36. „verpakking”: een of meer houders en andere onderdelen of materialen die nodig zijn om de inhoud te bevatten en andere veiligheidsfuncties te vervullen;
37. „tussenverpakking”: verpakkingsmiddel tussen de binnenverpakkingen of de voorwerpen en de buitenverpakking;
▼M37
38. “acutetoxiciteitsschattingen”: numerieke waarden die worden gebruikt om stoffen en mengsels in te delen in een van de vier acutetoxiciteitscategorieën op basis van de orale of dermale blootstellingsroute of blootstellingsroute via inademing;
39. “gegevensdrager”: een streepjescode die, een tweedimensionaal symbool dat of een ander medium voor het automatisch identificeren en lezen van gegevens dat met een apparaat kan worden gelezen;
40. “navulling”: handeling waarbij een consument of een professionele gebruiker een verpakking vult met een gevaarlijke stof die of een gevaarlijk mengsel dat door een leverancier wordt aangeboden in het kader van een handelsactiviteit, al dan niet tegen betaling;
41. “navulpunt”: een plaats waar een leverancier gevaarlijke stoffen of mengsels aanbiedt die consumenten of professionele gebruikers door middel van navulling kunnen kopen, ofwel handmatig ofwel door middel van automatische of semi-automatische apparatuur.
▼B
```

### eu-clp-regulation-1272-2008 p-61cd2a31e9b52b3136954791 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 3
Gevaarlijke stoffen en mengsels en specificatie van de gevarenklassen
Een stof of mengsel waarvoor de criteria voor fysische gevaren, gezondheidsgevaren of milieugevaren van de delen 2 tot en met 5 van bijlage I vervuld zijn, is gevaarlijk en wordt ingedeeld in de toepasselijke gevarenklassen van die bijlage.
Indien in bijlage I de gevarenklassen onderverdeeld zijn op grond van de blootstellingsroute of de aard van de effecten, wordt de stof of het mengsel volgens die onderverdeling ingedeeld.
```

### eu-clp-regulation-1272-2008 p-d96e06a8aeaa6bdf07a449d1 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 4
Algemene indelings-, etiketterings- en verpakkingsverplichtingen
1. Fabrikanten, importeurs en downstreamgebruikers delen stoffen en mengsels in overeenkomstig titel II alvorens zij ze in de handel brengen.
2. Onverminderd de in lid 1 bedoelde verplichtingen, delen fabrikanten, producenten van voorwerpen en importeurs stoffen die niet op de markt verkrijgbaar zijn in overeenkomstig titel II:
a) indien een stof op grond van artikel 6, artikel 7, lid 1 of lid 5, artikel 17 of artikel 18 van Verordening (EG) nr. 1907/2006 moet worden geregistreerd;
b) indien een stof op grond van artikel 7, lid 2, of artikel 9 van Verordening (EG) nr. 1907/2006 moet worden aangemeld.
▼M37
3. Indien voor een stof een geharmoniseerde indeling en etikettering overeenkomstig titel V geldt op grond van een vermelding in deel 3 van bijlage VI wordt de stof overeenkomstig die vermelding ingedeeld en wordt de indeling van de stof overeenkomstig titel II voor de onder die vermelding vallende gevarenklassen, onderverdelingen, of vormen of fysische toestanden niet bepaald.
De geharmoniseerde indeling van die stof is van toepassing op alle vormen of fysische toestanden ervan, tenzij een vermelding in deel 3 van bijlage VI bepaalt dat een geharmoniseerde indeling van toepassing is op een specifieke vorm of fysische toestand van die stof.
Wanneer de stof echter ook binnen een of meer gevarenklassen of onderverdelingen daarvan valt of zich in een vorm of fysische toestand bevindt die niet onder een vermelding in bijlage VI, deel 3, valt, wordt voor die gevarenklassen, onderverdelingen en vormen of fysische toestanden de indeling van die stof bepaald overeenkomstig titel II.
▼B
4. Indien een stof of mengsel als gevaarlijk is ingedeeld, zorgen de leveranciers ervoor dat die stof of dat mengsel geëtiketteerd en verpakt wordt overeenkomstig de titels III en IV voordat zij het in de handel brengen.
5. Bij het vervullen van hun verantwoordelijkheden als bedoeld in lid 4, kunnen distributeurs de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald.
6. Bij het vervullen van hun verantwoordelijkheden als bedoeld in de leden 1 en 4, kunnen downstreamgebruikers de indeling van een stof of mengsel gebruiken zoals die overeenkomstig titel II door een actor in de toeleveringsketen is bepaald, mits zij de samenstelling van de stof of het mengsel niet wijzigen.
7. Een mengsel als bedoeld in bijlage II, deel 2, dat een stof bevat die als gevaarlijk is ingedeeld, mag niet in de handel worden gebracht, tenzij het overeenkomstig titel III is geëtiketteerd.
8. Voor de toepassing van deze verordening worden de in bijlage I, punt 2.1, bedoelde voorwerpen ingedeeld, geëtiketteerd en verpakt overeenkomstig de voorschriften voor stoffen en mengsels, voordat zij in de handel worden gebracht.
9. Leveranciers in een toeleveringsketen werken samen om aan de indelings-, etiketterings- en verpakkingsverplichtingen van deze verordening te voldoen.
10. Stoffen en mengsels worden uitsluitend in de handel gebracht indien zij voldoen aan deze verordening.
▼M37
11. Een stof of mengsel wordt alleen in de handel gebracht als een in de Unie gevestigde leverancier die op het etiket wordt vermeld, tijdens een industriële of beroepsactiviteit voldoet aan de voorschriften van deze verordening met betrekking tot de desbetreffende stoffen of het desbetreffende mengsel.
```

### eu-clp-regulation-1272-2008 p-6cae4502e68066d33c1d5a58 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
▼B
TITEL II
GEVARENINDELING
HOOFDSTUK 1
Inventarisatie en bestudering van informatie
```

### eu-clp-regulation-1272-2008 p-258151f0bea1dd32bd5e8320 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Huidirritatie (sectie 3.2) | 2
Huidsensibilisatie (sectie 3.4) | 1, 1A, 1B
▼B
P370 + P376 | In geval van brand: het lek dichten als dat veilig gedaan kan worden. | Oxiderende gassen (afdeling 2.4) | 1
▼M12
P370 + P378 | In geval van brand: blussen met … | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien water het risico vergroot. … De fabrikant/leverancier moet geschikte middelen specificeren.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen C, D, E, F
▼M12
P301 + P330 + P331 | NA INSLIKKEN: de mond spoelen. GEEN braken opwekken. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
P302 + P335 + P334 | BIJ CONTACT MET DE HUID: losse deeltjes van de huid afvegen. In koud water onderdompelen [of nat verband aanbrengen]. | Pyrofore vaste stoffen (afdeling 2.10) | 1 | — de tekst tussen vierkante haakjes moet gebruikt worden voor pyrofore vaste stoffen
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — alleen „In koud water onderdompelen” gebruiken. De tekst tussen vierkante haakjes moet niet worden gebruikt.
P303 + P361 + P353 | BIJ CONTACT MET DE HUID (of het haar): verontreinigde kleding onmiddellijk uittrekken. Huid met water afspoelen [of afdouchen]. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — de tekst tussen vierkante haakjes moet worden opgenomen wanneer de fabrikant/leverancier dit van toepassing acht voor de specifieke chemische stof.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-b2b3ae4700b06d86d9453d8a (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
P305 + P351 + P338 | BIJ CONTACT MET DE OGEN: voorzichtig afspoelen met water gedurende een aantal minuten; contactlenzen verwijderen, indien mogelijk; blijven spoelen. | Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
▼M12 —————
▼M19
P370 + P380 + P375 | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Ontplofbare stoffen (afdeling 2.1) | Subklasse 1.4 | — voor ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3
P371 + P380 + P375 | In geval van grote brand en grote hoeveelheden: evacueren. Op afstand blussen in verband met ontploffingsgevaar. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 4
▼M12
P370 + P372 + P380 + P373 | In geval van brand: ontploffingsgevaar. Evacueren. NIET blussen wanneer het vuur de ontplofbare stoffen bereikt | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3 en 1.5
Subklasse 1.4 | — met uitzondering van ontplofbare stoffen van subklasse 1.4 (compatibiliteitsgroep S) in transportverpakking.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Type A
Organische peroxiden (afdeling 2.15) | Type A
P370 + P380 + P375 + [P378] | In geval van brand: evacueren. Op afstand blussen in verband met ontploffingsgevaar. [Blussen met …]. | Zelfontledende stoffen en mengsels (afdeling 2.8) | Type B | — de tekst tussen vierkante haakjes moet gebruikt worden indien water het risico vergroot. …De fabrikant/leverancier moet geschikte middelen specificeren.
Organische peroxiden (afdeling 2.15) | Type B
▼B
Tabel 6.4
Voorzorgsmaatregelen i.v.m. opslag
```

### eu-clp-regulation-1272-2008 p-dc5fee5e8938c8fafc83f917 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Code | Voorzorgsmaatregelen i.v.m. opslag | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P401 | Overeenkomstig … bewaren. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | … De fabrikant/leverancier moet de toepasselijke plaatselijke/regionale/nationale/internationale voorschriften specificeren.
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼B
P402 | Op een droge plaats bewaren. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P403 | Op een goed geventileerde plaats bewaren. | Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Oxiderende gassen (afdeling 2.4) | 1
Gassen onder druk (afdeling 2.5) | Samengeperst gas
Vloeibaar gemaakt gas
Sterk gekoeld vloeibaar gas
Opgelost gas
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — met uitzondering van temperatuurgereguleerde zelfontledende stoffen en mengsels of organische peroxiden aangezien condensatie en daaropvolgend bevriezing kan optreden.
Organische peroxiden (afdeling 2.15)
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de stof of het mengsel vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-2a56ff8fe43e2b4a656e3d66 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
c) bekend is dat de stof of het mengsel in water oplosbaar is en dan een stabiel mengsel vormt.
2.13. Oxiderende vloeistoffen
2.13.1. Definitie
Onder „oxiderende vloeistoffen” worden verstaan vloeibare stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen.
2.13.2. Indelingscriteria
2.13.2.1. Een oxiderende vloeistof wordt overeenkomstig tabel 2.13.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test O.2 in deel III, onderafdeling 34.4.2, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria.
Tabel 2.13.1.
Criteria voor oxiderende vloeistoffen
Categorie | Criteria
1 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose spontaan ontbranden; of die in een massaverhouding van 1:1 gemengd met cellulose een lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 50 % perchloorzuur en cellulose in een massaverhouding van 1:1.
2 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose een gelijke of lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 40 % natriumchloraatoplossing in water en cellulose in een massaverhouding van 1:1; en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 1:1 gemengd met cellulose een gelijke of lagere gemiddelde tijdsduur voor de drukverhoging vertonen dan een mengsel van 65 % salpeterzuuroplossing in water en cellulose in een massaverhouding van 1:1; en niet aan de criteria voor de categorieën 1 en 2 voldoen.
2.13.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.13.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.13.2.
Etiketteringselementen voor oxiderende vloeistoffen
Indeling | Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
```

### eu-clp-regulation-1272-2008 p-7335a09750685a3b206c495c (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Gevarenaanduiding | H271: Kan brand veroorzaken of bevorderen; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.13.4. Aanvullende overwegingen bij de indeling
2.13.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.13.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.13.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.13.4.4. Als stoffen of mengsels een drukverhoging veroorzaken (te hoog of te laag) als gevolg van chemische reacties die niet typerend zijn voor de oxiderende eigenschappen van de stof of het mengsel, wordt de test in deel III, onderafdeling 34.4.2, van de ►M4 UN RTDG ◄ , Manual of Tests and Criteria herhaald met een inerte stof, zoals diatomiet (kieselgoer), in plaats van de cellulose teneinde meer duidelijkheid te krijgen over de aard van de reactie en na te gaan of er sprake is van vals-positieve resultaten.
2.14. Oxiderende vaste stoffen
2.14.1. Definitie
Onder „oxiderende vaste stoffen” worden verstaan vaste stoffen en mengsels die, zonder dat zij zelf brandbaar hoeven te zijn, gewoonlijk door het afstaan van zuurstof, de verbranding van ander materiaal kunnen veroorzaken of bevorderen.
2.14.2. Indelingscriteria
2.14.2.1. ►M12 Een oxiderende vaste stof wordt overeenkomstig tabel 2.14.1 in een van de drie categorieën van deze klasse ingedeeld aan de hand van test O.1 in deel III, onderafdeling 34.4.1, of test O.3 in deel III, onderafdeling 34.4.3 van de UN RTDG, Manual of Tests and Criteria: ◄
▼M12
Tabel 2.14.1.
```

### eu-clp-regulation-1272-2008 p-c8aedc3091adc5e3fb52947f (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Criteria voor oxiderende vaste stoffen
Categorie | Criteria bij gebruik van test O.1 | Criteria bij gebruik van test O.3
1 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:2. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 3:1.
2 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 2:3, en niet aan de criteria voor categorie 1 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:1, en niet aan de criteria voor categorie 1 voldoen.
3 | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of lagere gemiddelde brandduur vertonen dan een mengsel van kaliumbromaat en cellulose in een massaverhouding van 3:7, en niet aan de criteria voor de categorieën 1 en 2 voldoen. | Stoffen en mengsels die in een massaverhouding van 4:1 of 1:1 gemengd met cellulose een gelijke of grotere gemiddelde verbrandingssnelheid vertonen dan een mengsel van calciumperoxide en cellulose in een massaverhouding van 1:2, en niet aan de criteria voor de categorieën 1 en 2 voldoen.
▼B
Noot 1:
Sommige oxiderende vaste stoffen leveren ook onder bepaalde omstandigheden ontploffingsgevaar op (wanneer zij in grote hoeveelheden worden bewaard). Sommige soorten ammoniumnitraat leveren bij extreme omstandigheden ontploffingsgevaar op; dit gevaar kan worden beoordeeld met de „Resistance to detonation test” ►M12 (IMSBC-code (International Maritime Solid Bulk Cargoes Code, IMO), aanhangsel 2, punt 5) ◄ . Op het veiligheidsinformatieblad moet relevante informatie worden gegeven.
Noot 2:
De test wordt uitgevoerd op de stof of het mengsel in de aangeboden fysische vorm. Als een bepaalde chemische stof bijvoorbeeld voor levering of opslag wordt aangeboden in een andere fysische vorm dan degene waarin zij is getest en het waarschijnlijk wordt geacht dat deze vorm gevolgen voor de resultaten van de stof in een indelingstest heeft, wordt de stof ook in de nieuwe vorm getest.
2.14.3. Voorlichting over de gevaren
Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.14.2 vermelde etiketteringselementen gebruikt.
▼M12
Tabel 2.14.2.
Etiketteringselementen voor oxiderende vaste stoffen
| Categorie 1 | Categorie 2 | Categorie 3
GHS-pictogrammen | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing
Gevarenaanduiding | H271: Kan brand of ontploffingen veroorzaken; sterk oxiderend | H272: Kan brand bevorderen; oxyderend | H272: Kan brand bevorderen; oxyderend
Veiligheidsaanbevelingen i.v.m. preventie | P210 P220 P280 P283 | P210 P220 P280 | P210 P220 P280
```

### eu-clp-regulation-1272-2008 p-aa26902f8ad12e68300d6829 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Veiligheidsaanbevelingen i.v.m. reactie | P306 + P360 P371 + P380 + P375 P370 + P378 | P370 + P378 | P370 + P378
Veiligheidsaanbevelingen i.v.m. opslag | P420
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501 | P501
▼B
2.14.4. Aanvullende overwegingen bij de indeling
2.14.4.1. Voor organische stoffen en mengsels is de indelingsprocedure voor deze klasse niet van toepassing als:
a) de stof of het mengsel geen zuurstof, fluor of chloor bevat; of
b) de stof of het mengsel zuurstof, fluor of chloor bevat en deze elementen uitsluitend chemisch gebonden zijn aan koolstof of waterstof.
2.14.4.2. Voor anorganische stoffen of mengsels is de indelingsprocedure voor deze klasse niet van toepassing als zij geen zuurstof- of halogeenatomen bevatten.
2.14.4.3. Als de testresultaten afwijken van de bestaande ervaring met de verwerking en het gebruik van stoffen of mengsels, die uitwijst dat zij oxiderend zijn, weegt de evaluatie op grond van bestaande ervaring zwaarder dan de testresultaten.
2.15. Organische peroxiden
2.15.1. Definitie
2.15.1.1. Onder „organische peroxiden” worden verstaan vloeibare of vaste organische stoffen die het bivalente structuurelement -O-O- bevatten en als derivaten van waterstofperoxide kunnen worden beschouwd, waarin één of beide waterstofatomen vervangen zijn door organische radicalen. Hieronder worden ook begrepen organische peroxidemengsels (samenstellingen) die ten minste één organisch peroxide bevatten. Organische peroxiden zijn stoffen en mengsels die thermisch instabiel zijn en vatbaar zijn voor exotherme zelfversnellende ontleding. Daarnaast kunnen zij een of meer van de volgende eigenschappen bezitten:
i) vatbaar zijn voor explosieve ontleding;
ii) snel verbranden;
iii) schok- of wrijvingsgevoelig zijn;
iv) gevaarlijk reageren met andere stoffen.
2.15.1.2. Organische peroxiden worden geacht explosieve eigenschappen te hebben wanneer laboratoriumproeven uitwijzen dat het mengsel (de formulering) kan detoneren, snel explosief kan verbranden of bij verwarming onder opsluiting een heftige reactie kan vertonen.
2.15.2. Indelingscriteria
2.15.2.1. Indeling in deze klasse wordt overwogen voor alle organische peroxiden, tenzij zij:
```

### eu-clp-regulation-1272-2008 p-98d75ac565ee3794e32b435b (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
a) niet meer dan 1,0 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij niet meer dan 1,0 % waterstofperoxide bevatten; of
b) niet meer dan 0,5 % beschikbare zuurstof afkomstig van de organische peroxiden bevatten, wanneer zij meer dan 1,0 %, maar niet meer dan 7,0 % waterstofperoxide bevatten.
Opmerking
Het beschikbare zuurstofgehalte ( %) van een organisch peroxidemengsel wordt gegeven door de formule:
[image: image]
waarbij:
ni | = | het aantal peroxygroepen per molecuul organisch peroxide i;
ci | = | de concentratie (gewichtspercent) van organisch peroxide i;
mi | = | de molecuulmassa van organisch peroxide i.
2.15.2.2. Organische peroxiden worden volgens de volgende principes ingedeeld in een van de zeven categorieën (typen A tot en met G) van deze klasse:
a) organische peroxiden die in de verpakking kunnen detoneren of snel explosief kunnen verbranden, worden ingedeeld als organisch peroxide van TYPE A;
b) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren of snel explosief kunnen verbranden, maar wel onder invloed van warmte in de verpakking kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE B;
c) organische peroxiden met explosieve eigenschappen die in de verpakking niet kunnen detoneren, snel explosief kunnen verbranden of onder invloed van warmte kunnen ontploffen, worden ingedeeld als organisch peroxide van TYPE C;
d) organische peroxiden die bij laboratoriumproeven:
i) gedeeltelijk detoneren, niet snel explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
ii) in het geheel niet detoneren, langzaam explosief verbranden en bij verwarming onder opsluiting geen heftige reactie vertonen; of
iii) in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een matige reactie vertonen,
worden ingedeeld als organisch peroxide van TYPE D;
e) organische peroxiden die bij laboratoriumproeven in het geheel niet detoneren of explosief verbranden en bij verwarming onder opsluiting een geringe of geen reactie vertonen, worden ingedeeld als organisch peroxide van TYPE E;
f) organische peroxiden die bij laboratoriumproeven niet onder invloed van cavitatie detoneren, in het geheel niet explosief verbranden, een geringe of geen reactie vertonen bij verwarming onder opsluiting en een gering of geen explosief vermogen bezitten, worden ingedeeld als organisch peroxide van TYPE F;
```

### eu-clp-regulation-1272-2008 p-01ada545e75ab6959d61d9e9 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
▼M4
Noot:
Op stoffen of mengsels die zijn ingedeeld als bijtend voor metalen doch niet als bijtend voor de huid en/of de ogen zijn de in punt 1.3.6 beschreven etiketteringsvoorschriften van toepassing.
▼B
2.16.4. Aanvullende overwegingen bij de indeling
2.16.4.1. De corrosiesnelheid kan worden gemeten volgens de testmethode van deel III, onderafdeling 37.4, van de ►M4 UN RTDG ◄ , Manual of tests and Criteria. De monsters die voor de test worden gebruikt, bestaan uit de volgende materialen:
a) voor de test op staal, de typen:
— S235JR + CR (1.0037 resp.St 37-2),
— S275J2G3 + CR (1.0144 resp. St 44-3), ISO 3574 zoals gewijzigd, Unified Numbering System (UNS) G 10200, of SAE 1020;
b) voor de test op aluminium: de niet-geanodiseerde typen 7075-T6 of AZ5GU-T6.
▼M19
2.17. Ongevoelig gemaakte ontplofbare stoffen
2.17.1. Definities en algemene overwegingen
2.17.1.1. | Ongevoelig gemaakte ontplofbare stoffen zijn vaste of vloeibare ontplofbare stoffen of mengsels die zijn geflegmatiseerd om hun explosieve eigenschappen zodanig te onderdrukken dat er geen gevaar van massaexplosie is en dat zij niet te snel branden, waardoor zij niet in de gevarenklasse „Ontplofbare stoffen” hoeven worden ingedeeld (zie ook punt 2.1.4.1, derde alinea) ( 13 )
2.17.1.2. | Onder de gevarenklasse ontplofbare stoffen vallen: a) vaste ongevoelig gemaakte ontplofbare stoffen: ontplofbare stoffen en mengsels die met water of alcohol worden bevochtigd of met andere stoffen worden verdund tot een vast homogeen mengsel om hun explosieve eigenschappen te onderdrukken; OPMERKING: Ongevoeligmaking door vorming van hydraten van de stoffen is hierbij inbegrepen. b) vloeibare ongevoelig gemaakte ontplofbare stoffen: ontplofbare stoffen en mengsels die worden opgelost of in suspensie gebracht in water of een andere vloeistof om een homogeen vloeistofmengsel te vormen om hun explosieve eigenschappen te onderdrukken.
2.17.2. Indelingscriteria
2.17.2.1. | Ontplofbare stoffen die ongevoelig zijn gemaakt kunnen in deze klasse worden ingedeeld tenzij in die toestand: a) het de bedoeling is een praktisch explosief of pyrotechnisch effect te produceren; b) er een gevaar voor massa-explosie bestaat volgens testseries 6a) of 6b) of de gecorrigeerde brandsnelheid volgens de in deel V, deel 51.4 van de UN Recommendations on the Transport of Dangerous Goods beschreven brandsnelheidstest groter is dan 1 200 kg/min, of c) de exotherme ontledingsenergie lager is dan 300 J/g. NOOT 1: Stoffen of mengsels die in ongevoelig gemaakte staat voldoen aan criterium a) of b), worden ingedeeld als ontplofbare stoffen (zie afdeling 2.1). Stoffen of mengsels die voldoen aan criterium c), kunnen vallen binnen het toepassingsgebied van andere fysische gevarenklassen. NOOT 2: De exotherme ontledingsenergie kan worden geschat met een geschikte calorimetrische techniek (zie deel 20, onderafdeling 20.3.3.3, van deel II van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria).
2.17.2.2. | Ongevoelig gemaakte ontplofbare stoffen worden in een van de vier categorieën van deze klasse ingedeeld en verpakt voor levering en gebruik op grond van de gecorrigeerde brandsnelheid (Ac), waarbij de brandsnelheid wordt bepaald aan de hand van de in deel V, onderafdeling 51.4, van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria beschreven brandsnelheidstest „burning rate test (external fire)” volgens tabel 2.17.1: Tabel 2.17.1 Criteria voor ongevoelig gemaakte ontplofbare stoffen Categorie | Criteria 1 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 300 kg/min maar niet meer dan 1 200 kg/min 2 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 140 kg/min maar minder dan 300 kg/min 3 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) gelijk aan of groter dan 60 kg/min maar minder dan 140 kg/min 4 | Ongevoelig gemaakte ontplofbare stoffen met gecorrigeerde brandsnelheid (Ac) van minder dan 60 kg/min Noot 1: Ongevoelig gemaakte ontplofbare stoffen moeten zo worden voorbereid dat zij homogeen blijven en niet gaan scheiden tijdens normale opslag en verwerking, met name als zij door middel van bevochtiging ongevoelig zijn gemaakt. De fabrikant/leverancier moet daarom in het veiligheidsinformatieblad informatie verstrekken over de houdbaarheid en over manieren om de ongevoeligheid te verifiëren. Onder bepaalde omstandigheden kan het gehalte aan ongevoeligheidsagentia (bv. flegmatisator, bevochtigingsmiddel of behandeling) tijdens levering en gebruik afnemen, en kan het gevaar van de ongevoelig gemaakte ontplofbare stof toenemen. Bovendien moet het veiligheidsinformatieblad aanbevelingen bevatten voor het vermijden van het gevaar op brand, luchtdrukwerking of scherfwerking wanneer de stof of het mengsel niet voldoende ongevoelig gemaakt is. Noot 2: De explosieve eigenschappen van ongevoelig gemaakte ontplofbare stoffen worden bepaald aan de hand van testserie 2 van de UN Recommendations on the Transport of Dangerous Goods, Manual of Tests and Criteria, en worden vermeld op het veiligheidsinformatieblad. Noot 3: Wat opslag, levering en gebruik betreft, vallen ongevoelig gemaakte ontplofbare stoffen niet tevens onder afdelingen 2.1 (ontvlambare stoffen), 2.6 (ontvlambare vloeistoffen) en 2.7 (ontvlambare vaste stoffen).
2.17.3. Voorlichting over de gevaren
Voor vaste of vloeibare stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 2.17.2 vermelde etiketteringselementen gebruikt.
```

### eu-clp-regulation-1272-2008 p-8fe3897055308980fe61eea9 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Tabel 2.17.2
Etiketteringselementen voor ongevoelig gemaakte ontplofbare stoffen
| Categorie 1 | Categorie 2 | Categorie 3 | Categorie 4
GHS-pictogram | [image: image] | [image: image] | [image: image] | [image: image]
Signaalwoord | Gevaar | Gevaar | Waarschuwing | Waarschuwing
Gevarenaanduiding | H206: Gevaar voor brand, luchtdrukwerking of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H207: Gevaar voor brand of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H207: Gevaar voor brand of scherfwerking; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd | H208: Gevaar voor brand; toegenomen ontploffingsgevaar als de ongevoeligheidsagens wordt verminderd
Veiligheidsaanbeveling Preventie | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280 | P210 P212 P230 P233 P280
Veiligheidsaanbevelingen i.v.m. reactie | P370+ P380+ P375 | P370+ P380+ P375 | P370+ P380+ P375 | P371+ P380 + P375
Veiligheidsaanbeveling i.v.m. opslag | P401 | P401 | P401 | P401
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501 | P501 | P501
2.17.4. Aanvullende overwegingen bij de indeling
[image: image]
Tekst van het beeld
Nee
Is de exotherme ontledingsenergie minder dan 300 J/g ?
Ontplofbaar
subklasse 1.1
Ontplofbaar
subklasse 1.1
Gevarenklasse "Ontplofbare stoffen" (zie de criteria in punt 2.1)
```

### eu-clp-regulation-1272-2008 p-2372e2f90b6ff4e88ff1d0c6 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Ja
Nee
Niet ingedeeld als ongevoelig gemaakte ontplofbare stof
Valt mogelijk binnen het toepassingsgebied van andere fysische gevarenklassen
Ja
Ja
Gevaar
Gevaar
Ja
Is het resultaat een massaexplosie?
Test 6(a), 6(b)
Bevat de stof/het mengsel een ontplofbare stof of mengsel die/dat is geflegmatiseerd om de ontplofbare eigenschappen te onderdrukken?
Is de stof/het mengsel vast of vloeibaar?
Nee
Ja
Nee
AC &gt; 1 200 kg/min?
Is het resultaat een massaexplosie?
Brandsnelheidstest
(deel V, onderafdeling 51.4)
```

### eu-clp-regulation-1272-2008 p-b6da3914aba2e8f2ef022249 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 21
Gevarenaanduidingen
1. Op het etiket worden de toepasselijke gevarenaanduidingen vermeld overeenkomstig de indeling van de gevaarlijke stof of het gevaarlijk mengsel.
2. Voor elke indeling zijn de toepasselijke gevarenaanduidingen aangegeven in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. Indien een stof in bijlage VI, deel 3, is opgenomen, wordt de gevarenaanduiding voor elke specifieke indeling onder de vermelding in dat deel op het etiket gebruikt, samen met de in lid 2 bedoelde gevarenaanduidingen voor elke andere indeling die niet onder de bedoelde vermelding valt.
4. De te gebruiken gevarenaanduidingen staan vermeld in bijlage III.
```

### eu-clp-regulation-1272-2008 p-fe7d606871564549a6b095a3 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 22
Veiligheidsaanbevelingen
1. Op het etiket worden de toepasselijke veiligheidsaanbevelingen vermeld.
2. De veiligheidsaanbevelingen worden gekozen uit die welke zijn vermeld in de tabellen met de etiketteringselementen voor elke gevarenklasse in bijlage I, delen 2 tot en met 5.
3. De veiligheidsaanbevelingen worden gekozen aan de hand van de criteria in bijlage IV, deel 1, met inachtneming van de gevarenaanduidingen en de beoogde of geïdentificeerde vormen van gebruik van de stof of het mengsel.
4. De te gebruiken veiligheidsaanbevelingen staan vermeld in bijlage IV, deel 2.
```

### eu-clp-regulation-1272-2008 p-be0633f716eaf9637aada202 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 23
Afwijkingen van de van de etiketteringsvoorschriften in bijzondere gevallen
De specifieke etiketteringsvoorschriften van bijlage I, punt 1.3, gelden voor:
a) verplaatsbare gasflessen;
b) gasflessen bedoeld voor propaan, butaan of vloeibaar petroleumgas;
c) aërosolen en van een vaste verstuiver voorziene houders die stoffen of mengsels bevatten die als gevaarlijk bij aspiratie zijn ingedeeld;
d) metalen in massieve vorm, legeringen, mengsels die polymeren bevatten, mengsels die elastomeren bevatten;
e) ontplofbare stoffen als bedoeld in bijlage I, punt 2.1, die in de handel worden gebracht met het oog op hun explosieve of pyrotechnische eigenschappen;
▼M12
f) stoffen en mengsels die zijn ingedeeld als bijtend voor metalen, maar niet zijn ingedeeld voor huidcorrosie of ernstig oogletsel (categorie 1);
▼M37
g) munitie als gedefinieerd in artikel 1, lid 1, punt 3), van Richtlijn (EU) 2021/555 van het Europees Parlement en de Raad ( 3 ), tenzij het een voorwerp is dat binnen het toepassingsgebied van artikel 4, lid 8, van de onderhavige verordening valt.
▼B
```

### eu-clp-regulation-1272-2008 p-245c0898b0b47fbb345ce186 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 27
Voorrangsbeginselen voor gevarenaanduidingen
Indien een stof of mengsel in verscheidene gevarenklassen of in verscheidene onderverdelingen van een gevarenklasse is ingedeeld, worden op het etiket alle uit de indeling voortvloeiende gevarenaanduidingen aangebracht, tenzij dat onmiskenbaar leidt tot dubbele of overbodige aanduidingen.
```

### eu-clp-regulation-1272-2008 p-d146310f1f6688d219cf0aa9 (cited by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 28
Voorrangsbeginselen voor veiligheidsaanbevelingen
1. Indien de keuze van de veiligheidsaanbevelingen ertoe leidt dat bepaalde veiligheidsaanbevelingen duidelijk overbodig dan wel voor de stof, het mengsel of de verpakking in kwestie duidelijk onnodig zijn, worden die veiligheidsaanbevelingen niet op het etiket vermeld.
2. Indien de stof of het mengsel aan het publiek wordt aangeboden, wordt één veiligheidsaanbeveling betreffende de verwijdering van die stof of dat mengsel alsook betreffende de verwijdering van de verpakking, op het etiket vermeld, tenzij dit niet vereist is uit hoofde van artikel 22 van deze verordening.
In alle andere gevallen zijn veiligheidsaanbevelingen betreffende verwijdering niet vereist als duidelijk is dat de verwijdering van de stof of het mengsel of de verpakking geen gevaar voor de gezondheid van de mens of voor het milieu oplevert.
3. Op het etiket worden niet meer dan zes veiligheidsaanbevelingen vermeld, tenzij dat nodig is om de aard en de ernst van de gevaren aan te geven.
```

### eu-clp-regulation-1272-2008 p-9c820443c607e016e306e9c1 (context by lk-bf284f5c-2b18-45f1-bf56-000000000001)

```text
Artikel 29
Vrijstelling van de voorschriften voor het etiketteren en verpakken
▼M37
1. Indien de vorm van de verpakking van die aard is, of de verpakking dermate klein is, dat onmogelijk kan worden voldaan aan de in artikel 31 vastgestelde voorschriften voor een etiket gesteld in de officiële talen van de lidstaat waar de stof of het mengsel in de handel wordt gebracht, worden de etiketteringselementen als bedoeld in artikel 17, lid 1, verstrekt overeenkomstig punt 1.5.1 van bijlage I.
▼B
2. Indien niet alle informatie op het etiket kan worden verstrekt zoals in lid 1 is vermeld, mag de informatie op het etiket worden beperkt overeenkomstig bijlage I, afdeling 1.5.2.
▼M37
3. Indien een gevaarlijke stof of gevaarlijk mengsel als bedoeld in deel 5 van bijlage II aan het publiek wordt aangeboden zonder verpakking, wordt de etiketteringsinformatie verstrekt overeenkomstig de bepaling die in dat deel naar die stof of dat mengsel verwijst.
▼B
4. Voor bepaalde als gevaarlijk voor het milieu ingedeelde mengsels kan in uitzonderingen op bepaalde voorschriften inzake milieuetikettering of in specifieke voorschriften met betrekking tot milieuetikettering worden voorzien overeenkomstig de in artikel 53 bedoelde procedure, indien een beperking van de milieueffecten kan worden aangetoond. Die uitzonderingen of specifieke voorschriften worden omschreven in bijlage II, deel 2.
▼M21
4 bis.
Wanneer de indiener krachtens bijlage VIII een unieke formule-identificatie creëert, kan de indiener ervoor kiezen deze niet op te nemen in de aanvullende informatie op het etiket, maar op een andere manier te vermelden die op grond van deel A, punt 5, van die bijlage is toegestaan.
▼M37
4 ter.
In afwijking van artikel 17, lid 1, is het etiketteringsvoorschrift van dat artikel niet van toepassing op de verpakking van munitie die is bestemd voor gebruik door de strijdkrachten, indien etikettering overeenkomstig dat voorschrift een onaanvaardbaar veiligheidsrisico voor de munitie, het militair personeel of het burgerpersoneel zou inhouden en er niet voor voldoende camouflage kan worden gezorgd.
In het in de eerste alinea van dit lid bedoelde geval verstrekken fabrikanten, importeurs en downstreamgebruikers aan de strijdkrachten het veiligheidsinformatieblad of, indien er geen veiligheidsinformatieblad vereist is, een kopie van de etiketteringselementen zoals bepaald in artikel 17.
▼B
5. De Commissie kan het Agentschap verzoeken nadere ontwerpen voor vrijstelling van de etiketterings- en verpakkingsvoorschriften op te stellen en die aan haar voor te leggen.
▼M37
```

