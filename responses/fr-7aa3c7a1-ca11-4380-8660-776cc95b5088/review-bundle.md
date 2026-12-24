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
  "seconds": 13.1,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 5a72f4bb713551d65060a460020d11c81f8ea6be"
 }
]
```

## lk-09e87024-0adc-432d-903d-2f18640b0fe0

- inputSha256: `3cbc0ba4ecfc21d2aba08e37b6a136fdf4fbd8a841e4ef0d50642d340430b077`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-61f8ea6441524262bcf766f9 (context), flemish-single-desk-premiums-decree-2022-02-04/p-8737384beab149d8bd673e1c (cited), flemish-single-desk-premiums-decree-2022-02-04/p-028db72101fd64b00df505dc (cited), flemish-single-desk-premiums-decree-2022-02-04/p-f2bc968ac6351988d572301e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09e87024-0adc-432d-903d-2f18640b0fe0","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 9 (Energy Decision art. 6.4.1/1 in its 2022 wording): premiums per m² for insulation and glazing of dwellings placed by a contractor, with minimum thermal values, capped at 40% of eligible costs excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid"},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden door een persoon die beschikt over een certificaat van bekwaamheid"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-028db72101fd64b00df505dc","quote":"de eindfacturen van de investeringen in enerzijds dak- of zoldervloerisolatie of muurisolatie en anderzijds asbestverwijdering liggen niet meer dan twaalf maanden uit elkaar;"},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-028db72101fd64b00df505dc","quote":"2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021."},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8737384beab149d8bd673e1c","quote":"De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw."}],"actor":{"text":"The investor who applies for the premium.","evidenceIds":["e1"]},"action":{"text":"May receive a premium per m² for roof or attic floor insulation, cavity-wall insulation, external or internal wall insulation, floor or cellar-ceiling insulation and glazing newly placed by a contractor.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The works concern existing dwellings and residential buildings, or other buildings wholly or partly converted into them, in the Flemish Region.","evidenceIds":["e1"]},{"text":"Internal wall insulation: the works are supervised by an architect, or placed by a contractor whose manager or an employee holds the certificate of competence; if the contractor does not hold it, a person who does must validate the quality of the work.","evidenceIds":["e8","e9"]},{"text":"The asbestos increases require that the final invoices for insulation and asbestos removal are at most twelve months apart and that the first final invoice is dated 1 January 2021 or later.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Per m²: roof or attic floor EUR 4 (Rd at least 4.5 m²K/W); cavity wall EUR 5 (materials, techniques and installers meet the technical specifications); outside of an external wall EUR 30 (Rd at least 3); inside of an external wall EUR 15 (at least 2); floor or cellar ceiling EUR 6 (at least 2); glazing EUR 16 (U at most 1.0 W/m²K).","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Each premium is capped at 40% of the eligible investment costs, excluding VAT.","evidenceIds":["e12"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Increases for customers on the exclusive night tariff and for asbestos removal, and lower amounts for final invoices up to 31 December 2020, are in the cited article but not stated in full.","Checked on 10 December 2026 against the saved texts: the Energy Decision as archived (flemish-energy-decree-2010) now reads differently. Art. 6.4.1/1 (article version from 1 January 2026) keeps 4, 5, 30, 15, 6 and 16 euro per m² and the 40% ceiling only for requests filed before 1 July 2025; for requests filed from 1 July 2025 to 28 February 2026 it gives 8, 5, 15, 10, 6 and 30 euro per m², with surface limits, a 20% ceiling and higher amounts for owner-occupiers within income limits; it lists no amount for later requests.","Split on 23 December 2026 from lk-64e1ed08-c35a-472c-8d89-ee43384e5269; this record states only insulation and glazing (art. 9; art. 6.4.1/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-64e1ed08-c35a-472c-8d89-ee43384e5269","evidenceIds":["e1"],"note":"Atomic successor: insulation and glazing (art. 9; art. 6.4.1/1)."}]}
```

## lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72

- inputSha256: `25bf74509e34335bacbbf21841bf83a5968d6d58f893428a6bab641df50099bb`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72","kind":"obligation","title":"Pellet silo: airtight silo, or fuel storage room airtight from the rest of the building and ventilated to the outside","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- ofwel moet de silo luchtdicht zijn;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns pellet silos and fuel storage rooms within chapter 4 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Ensure either the silo is airtight or the fuel storage room is airtight relative to the rest of the building and ventilated outdoors directly or by ducts to prevent toxic gas accumulation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e4"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Point 4.6.3 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e12"]}],"limitations":["Point 4.6.3.3.2 and 4.9; the alternative is not a general permission to omit other safety measures. Verify current requirements and professional design.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the scope of chapter 4 (point 4.2 and art. 1) and its start on 1 July 2022 are now conditions, and each claim cites only its own quotations."]}
```

## lk-28fa8957-012d-4d6f-8e85-db22ca80d695

- inputSha256: `df9ff836ed8961bc11ec51acf9bef8bc1b24a97f78220b117754774cc3ff349a`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-edceb24f1bbd94dae9296874 (context), flemish-single-desk-premiums-decree-2022-02-04/p-4acd3ff82dcc79a686f5f91f (cited), flemish-single-desk-premiums-decree-2022-02-04/p-6478303d359629789875e008 (context), flemish-energy-decree-2010/p-e27e703488a684083de6f732 (context), flemish-energy-decree-2010/p-3f251584f34cf0615c8f2f3f (cited), flemish-energy-decree-2010/p-e7e35217be8bdd125da67a49 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-28fa8957-012d-4d6f-8e85-db22ca80d695","kind":"threshold","title":"Flemish single-desk premiums decree of 4 February 2022, art. 23 (Energy Decision art. 6.4.1/6 in its 2022 wording): application rules for the energy premiums. Single desk for arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1; building at least 15 years old for arts. 6.4.1/1 and 6.4.1/5; grid connection before 2014 or a permit older than five years for arts. 6.4.1/1/1, 6.4.1/1/2 and 6.4.1/5/1; application after the final invoice, invoices of the last 24 months, at least 1000 euro per category","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"kunnen alleen worden aangevraagd via het unieke loket"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;"},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten."},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden"},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket"},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data."},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5."},{"id":"e15","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:"},{"id":"e16","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009."},{"id":"e17","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e18","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4acd3ff82dcc79a686f5f91f","quote":"De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-3f251584f34cf0615c8f2f3f","versionId":"1527401","versionStart":"2025-07-01","versionEnd":"2026-12-31","quote":"De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:\n1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;\n2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006."}],"actor":{"text":"The investor requesting a Flemish energy premium.","evidenceIds":["e1"]},"action":{"text":"Requests the premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 only through the single desk, and the premiums of arts. 6.4.1/1 to 6.4.1/5/2, § 1 only after the final invoice for the works has been drawn up.","evidenceIds":["e12","e17"]},"conditions":[{"text":"Premiums of arts. 6.4.1/1 and 6.4.1/5: the building is at least 15 years old on the application date, checked by the date of connection to the electricity distribution grid or the most recent data of the FPS Finance; in a dispute the older of the two dates counts.","evidenceIds":["e13"]},{"text":"A rebuild does not qualify for the premiums of arts. 6.4.1/1, 6.4.1/1/4 and 6.4.1/5.","evidenceIds":["e14"]},{"text":"Premiums of arts. 6.4.1/1/1, 6.4.1/1/2 and 6.4.1/5/1: the building was connected to the electricity distribution grid before 1 January 2014, or the planning permit was granted more than five years before the date of the final invoice, the building meets the EPB requirements that apply to it and the EPB declaration was filed in time.","evidenceIds":["e15","e4","e16"]}],"exceptions":[{"text":"The same investor cannot apply again for the same category of works on the same building for five years after the application date of a granted premium of art. 6.4.1/1 or 6.4.1/5, and for ten years after that of a granted premium of art. 6.4.1/1/1 or 6.4.1/5/1.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 are paid only for invoices dated in the 24 months before the application date.","evidenceIds":["e18"]},{"text":"This is the wording as replaced in 2022. A later version of art. 6.4.1/6 has another age rule: the archived Energy Decision (version from 1 July 2025) requires, for the premiums of arts. 6.4.1/1 and 6.4.1/5, a building connected to the grid or first used before 1 January 2006. From which date the 15-year rule stopped applying is not established here.","evidenceIds":["e13","e19"]}],"quantities":[{"text":"Premium never above the invoice amount excluding VAT; eligible investment at least 1000 euro excluding VAT per category.","evidenceIds":["e10","e11"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Checked on 10 December 2026 against the saved texts: Energy Decision art. 6.4.1/6 as archived (flemish-energy-decree-2010, article version from 1 July 2025 to 31 December 2026; another version starts on 1 January 2027) no longer has the 15-year rule: the premiums of arts. 6.4.1/1 and 6.4.1/5 go only to buildings connected to the electricity distribution grid before 1 January 2006, or first taken into use before that date according to FPS Finance data. § 1 now also names art. 6.4.1/1/4, and the second condition for arts. 6.4.1/1/1, 6.4.1/1/2 and 6.4.1/5/1 accepts an EPB fine below 250 euro instead of naming the EPB declaration. The rebuild exclusion, the five- and ten-year waiting periods, the final-invoice rule, the 24-month invoice window, the invoice-amount ceiling and the 1000-euro minimum read the same.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-single-desk-premiums-decree-2022-02-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: each application rule now names the premiums it covers, and the version period is stated."]}
```

## lk-33da59a3-4f82-48a5-b687-7b995771d11a

- inputSha256: `5c1af4924cdb0d174ee469b841fadf35a7ffff6e4e7a06ce97f940ab1900e1f3`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-33da59a3-4f82-48a5-b687-7b995771d11a","kind":"prohibition","title":"Permitted lines and ducts in large boiler rooms and fuel storage rooms","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Elke andere leiding is verboden in deze stookafdelingen."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the rule concerns boiler rooms and fuel storage rooms within chapter 4 of annex 7.","evidenceIds":["e1"]},"action":{"text":"Lines for gas, fluids, solids, electricity or electromagnetic waves, and ventilation, flue and combustion-air ducts, are allowed only if they serve solely the operation of the equipment installed in these heating departments. Every other line is prohibited.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e5"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Boiler rooms with combustion appliances having aggregate combustion input at least 75 kW, and fuel storage rooms.","evidenceIds":["e1"]}],"exceptions":[{"text":"Water and water drainage pipes are permitted.","evidenceIds":["e3"]},{"text":"Point 4.7 is not applicable where the building application was filed before 1 July 2022.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e13"]}],"limitations":["Point 4.7 and 4.9; verify the exact scope of the annex and service categories.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the scope of chapter 4 (point 4.2 and art. 1) and its start on 1 July 2022 are now conditions, and each claim cites only its own quotations."]}
```

## lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e

- inputSha256: `3e3f28288eed3163e04454b8d8b43a8b3ded844690310d4965177887015a39ed`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-548792c22869b91fb5037903 (context), flemish-energy-decree-2010/p-340f1787b5a6bce02506ad24 (cited), flemish-energy-decree-2010/p-e750025e269678049f07e8e4 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cefacaada930cd3bad7bd654 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-decree-2010/p-215ae05d9965497802c88c0a (context), flemish-energy-decree-2010/p-893a202e173824c08b9cbd68 (cited), flemish-energy-decree-2010/p-648b5d0470274538d4c83dad (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-f04ab4c63b1255d2da98e5bb (context), flemish-energy-decree-2010/p-0d7a0b9896860f2767e4af8a (context), flemish-energy-decree-2010/p-813471889569088b03547deb (cited), flemish-energy-decree-2010/p-c12a49528e75f9a0859180ea (context), flemish-energy-decree-2010/p-9dd578607033d0c805071eff (context), flemish-energy-decree-2010/p-09cbbac20817ce33b3c1fb25 (cited), flemish-energy-decree-2010/p-f8e4c49a6ceae211c344beb7 (context), flemish-energy-decree-2010/p-5f0b638e9bafb0b6ca4932b1 (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (cited), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-a7789b74068464c27b073368 (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (cited), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (context), flemish-energy-decree-2010/p-0b75e7832d44e4e17136701f (context), flemish-energy-decree-2010/p-c8c22825c5901228700013bb (cited), flemish-energy-decree-2010/p-bb395840a5aba82816657dca (context), flemish-energy-decree-2010/p-6c7b806b5c9da7a25684c2b7 (context), flemish-energy-decree-2010/p-d7f10e3f5ed7f7517edec9e2 (cited), flemish-energy-decree-2010/p-6dcf9f3166849e51f554d76b (context), flemish-energy-decree-2010/p-99fe2fa32788d88b11a7d188 (context), flemish-energy-decree-2010/p-3519dac65fe6aacaac2e171b (cited), flemish-energy-decree-2010/p-0307b6c0903f1b4851a35497 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e","kind":"deadline","title":"Flemish Energiebesluit art. 6.4.1/6, § 5, first paragraph (version from 1 January 2027): the premiums of arts. 6.4.1/1 to 6.4.1/5/1 can only be applied for after the final invoice for the works has been issued; several of these premiums are closed to new applications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt."},{"id":"e2","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e3","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."},{"id":"e4","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-cb907779d5159db7e3920032","quote":"Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede \"6.4.1/5/2, § 1,\" vervangen door de zinsnede \"6.4.1/5/1,\"."},{"id":"e5","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal."},{"id":"e7","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-340f1787b5a6bce02506ad24","versionId":"1545978","versionStart":"2027-01-01","quote":"De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-893a202e173824c08b9cbd68","versionId":"1536065","versionStart":"2026-01-01","quote":"Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-648b5d0470274538d4c83dad","versionId":"1536065","versionStart":"2026-01-01","quote":"2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-813471889569088b03547deb","versionId":"1536071","versionStart":"2026-01-01","quote":"Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-09cbbac20817ce33b3c1fb25","versionId":"1508095","versionStart":"2025-01-01","quote":"1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-09cbbac20817ce33b3c1fb25","versionId":"1508095","versionStart":"2025-01-01","quote":"De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie."},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-2f36d55dfde4a6ae2872574a","versionId":"1536094","versionStart":"2026-01-01","quote":"§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd."},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;"},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken."},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie"},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-c8c22825c5901228700013bb","versionId":"1454224","versionStart":"2022-09-10","quote":"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e22","sourceId":"flemish-energy-decree-2010","passageId":"p-d7f10e3f5ed7f7517edec9e2","versionId":"1536097","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e23","sourceId":"flemish-energy-decree-2010","passageId":"p-3519dac65fe6aacaac2e171b","versionId":"1536098","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e24","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-4392e24cce9dc9abb9732827","versionId":"1536094","versionStart":"2026-01-01","quote":"Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021."}],"actor":{"text":"Applicant for a premium of arts. 6.4.1/1 to 6.4.1/5/1: in most of these articles the investor who applies for it (for example art. 6.4.1/1, § 1); for works on common parts of apartment buildings with an association of co-owners, the premiums of arts. 6.4.1/1 and 6.4.1/1/1 go to that association (art. 6.4.1/2, § 2).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Apply for the premiums of arts. 6.4.1/1 to 6.4.1/5/1 only after the final invoice for the works has been issued","evidenceIds":["e1","e4"]},"exceptions":[{"text":"For applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027, arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 keep applying (art. 66 of the decree of 29 May 2026).","evidenceIds":["e3"]},{"text":"By way of derogation from § 5, the premium of art. 6.4.1/1/6 can be applied for on an invoice for material that the investor bought and placed himself (§ 5/1, kept unchanged in this version). That premium can only be paid for invoices dated 1 July 2022 to 30 June 2024 and can be applied for up to 24 months after the invoice date (§ 5/1, last paragraph), so the derogation can no longer be used for applications after 30 June 2026 and has no effect for applications under this version from 1 January 2027.","evidenceIds":["e6","e8"]}],"timing":[{"text":"After final invoice","evidenceIds":["e1"]},{"text":"This version applies from 1 January 2027 (art. 69 of the decree of 29 May 2026, which brings its arts. 17, 18 and 26 into force on that date). In it, art. 18 of that decree replaced '6.4.1/5/2, § 1,' with '6.4.1/5/1,' in this paragraph, while art. 17 repeals art. 6.4.1/5/2, §§ 1, 2 and 4; the rule therefore no longer names a premium of art. 6.4.1/5/2.","evidenceIds":["e2","e4","e5","e7"]},{"text":"The rule matters only where a premium in the range can still be applied for. Art. 6.4.1/1 (version from 1 January 2026) sets premium amounts and caps only for applications submitted up to 28 February 2026; it sets no rate of its own for later applications. For investments in the common parts of residential buildings, art. 6.4.1/2, § 2 (version from 1 January 2026) applies the premiums of art. 6.4.1/1, § 2 to applications filed from 1 March 2026 and gives no end date, so for those applications the rule still has effect.","evidenceIds":["e11","e24"]},{"text":"Art. 6.4.1/1/1 (version from 1 January 2026) sets amounts for several categories for applications submitted from 1 March 2026 to 31 December 2027; for those premiums the rule still has effect under this version.","evidenceIds":["e12"]},{"text":"Art. 6.4.1/1/2 (version from 1 January 2025, rooftop photovoltaic installation) sets amounts only for installations commissioned from 1 January 2021 to 31 December 2023, and the premium must be applied for, on pain of inadmissibility, together with the notification of the installation within three months of commissioning, so no new application is possible.","evidenceIds":["e13","e14"]},{"text":"Art. 6.4.1/1/3 (total-renovation voucher): no new vouchers can be activated from 1 January 2021 (art. 6.4.1/1/4, § 4, first paragraph).","evidenceIds":["e15"]},{"text":"Art. 6.4.1/1/4 (version from 1 January 2026, deep-renovation premium) requires a starting EPC not older than 2019 and dated no later than 31 December 2025; within five years of that EPC (for certificates of 2019 or 2020: from 1 January 2021) the applicant must hold a new valid EPC drawn up from 2 January 2024, and the payment request is filed with the distribution system operator no later than twelve months after that five-year period, so payment requests remain possible after 2026. Its § 5 limits premiums to which the application procedure of the article as in force on 1 January 2025 applies to applications up to 30 June 2026.","evidenceIds":["e16","e17","e18","e19","e25"]},{"text":"Art. 6.4.1/1/5 covers only investments carried out and invoiced from 1 January 2021 to 31 December 2024 and is payable only for invoices dated in the 24 months before the application date, so it cannot be obtained for an application made more than 24 months after 31 December 2024. Art. 6.4.1/1/6 is payable only for invoices dated 1 July 2022 to 30 June 2024 and can be applied for up to 24 months after the invoice date (§ 5/1 of this article), so no application under it is possible after 30 June 2026.","evidenceIds":["e20","e21","e8"]},{"text":"The premiums of arts. 6.4.1/5 and 6.4.1/5/1 (buildings other than dwellings and residential buildings) can each be applied for at the latest up to 28 February 2026.","evidenceIds":["e22","e23"]}],"limitations":["Successor of lk-c9514efe-219f-4eb4-8e4a-cd52f5c43a3d for publisher version 1545978 (from 2027-01-01), the version that replaces the one the earlier proposition quotes. Change: the rule no longer names art. 6.4.1/5/2, § 1; from the same date art. 17 of the amending decree repeals art. 6.4.1/5/2, § 1 (the interior lighting premium for non-residential buildings), § 2 (the premium for an investment shown by an energy study or audit) and § 4; §§ 1 and 2 show no text in the Codex future version, while § 3 (asbestos roof removal with new solar panels) remains. Re-check of 9 December 2026: docs/legal-knowledge/research-results/version-recheck-2026-12-09.md. Amending act: Flemish government decree of 29 May 2026 on various energy and climate provisions (Gazette 10 July 2026, numac 2026005059), read on 9 December 2026.","The application periods come from one archived version of each article (arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/2, 6.4.1/5 and 6.4.1/5/1); no later version is archived and the decree of 29 May 2026 does not amend them. On those texts these routes remain open in the range: art. 6.4.1/1/1 (applications up to 31 December 2027), the premiums for common parts of residential buildings under art. 6.4.1/2, § 2 (applications from 1 March 2026) and payment requests under art. 6.4.1/1/4. Arts. 6.4.1/3 and 6.4.1/4 show no text in the archived version. Whether supplements of total-renovation vouchers activated before 2021 can still be paid is UNKNOWN. The twin record for the version before 2027 is lk-c9514efe-219f-4eb4-8e4a-cd52f5c43a3d.","Version dates are publisher metadata, not verified legal applicability. Verify the authentic amending act and its commencement before relying on this; empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-energy-climate-amending-decree-2026-05-29 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the route for common parts of residential buildings and the start of the five-year period for certificates of 2019 and 2020 are now stated."]}
```

## lk-6151b72a-c291-41ba-99b0-febad2804ce7

- inputSha256: `5ded93eace2cfe6f2a80e896248db6f1ca451a635404404bb01850bd4cd59722`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (context), flemish-single-desk-premiums-decree-2022-02-04/p-6ce5dd2390983c235d4ca200 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-1a60af34109104b553abeeed (context), flemish-energy-decree-2010/p-5f2f75c60ef4b257fa83f0a1 (context), flemish-energy-decree-2010/p-00af2ccf78e3347a516ed916 (cited), flemish-energy-decree-2010/p-1a0a3b769c70f93de90eae32 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-energy-climate-amending-decree-2026-05-29/p-d4008760a7613849a8f92e98 (context), flemish-energy-climate-amending-decree-2026-05-29/p-1ba85ef08a11d2f6708239f4 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-b4c1b17f3920475d6ff06b0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6151b72a-c291-41ba-99b0-febad2804ce7","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 22 (Energy Decision art. 6.4.1/5/2, § 1): premium of at most 20,000 euro for energy-efficient indoor lighting by a contractor in non-residential buildings at least 15 years old","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-00af2ccf78e3347a516ed916","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer."},{"id":"e6","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e7","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-1ba85ef08a11d2f6708239f4","quote":"Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027."}],"actor":{"text":"Investors in buildings other than dwellings, housing units or residential buildings in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"May receive from the electricity distribution system operator a premium for the energy-efficient adaptation of indoor lighting carried out by a contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building is connected to the electricity distribution grid and at least 15 years old on the application date.","evidenceIds":["e3"]},{"text":"The minister sets the amount of the premium from the technical performance and the installed power.","evidenceIds":["e4"]}],"timing":[{"text":"In the archived Energy Decision § 1 still reads this way in the version from 1 January to 31 December 2026. It is repealed from 1 January 2027 (decree of 29 May 2026, art. 17); applications made before that date keep the earlier text (art. 66).","evidenceIds":["e5","e6","e7","e8"]}],"quantities":[{"text":"At most EUR 20,000.","evidenceIds":["e2"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","The ministerial rules on technical requirements and amounts were not read.","Split on 23 December 2026 from lk-6b97a075-4b9c-4480-98af-c3eda83964c4; this record states only the indoor lighting premium (§ 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6b97a075-4b9c-4480-98af-c3eda83964c4","evidenceIds":["e1"],"note":"Atomic successor: the indoor lighting premium (§ 1)."}]}
```

## lk-64b49540-c033-409d-b884-0088894ec8db

- inputSha256: `2815cb1e760968ae88fd03332c7c624ea32176e1354293d8e6394b562bb5d87e`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-64b49540-c033-409d-b884-0088894ec8db","kind":"obligation","title":"Pellet silos: safety sign at the entrance of the fuel storage room on restricted access and ventilation before entry","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the entrance of a fuel storage room under the special provisions for pellet silos (annex 7, point 4.6.3.3).","evidenceIds":["e1"]},"action":{"text":"A specific sign at the entrance of the fuel storage room states these safety rules: access is reserved for authorised persons; before entry the room must be ventilated so that a dangerous concentration of toxic gases is avoided.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e4"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Point 4.6.3 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e12"]}],"limitations":["Point 4.6.3.3.2 and 4.9. This does not establish a safe-entry procedure, exposure limit or ventilation duration.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-676edbe6-cd0f-418c-8688-1902333a20ba

- inputSha256: `c7ba5f0ee3a9ec8cd171bc92ed3ae73ecdc63a00e47e15b8d9cc1b1ee788d51f`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-028db72101fd64b00df505dc (context), flemish-single-desk-premiums-decree-2022-02-04/p-f2bc968ac6351988d572301e (cited), flemish-single-desk-premiums-decree-2022-02-04/p-b9cd39c7cb6bbdc5f7bddb17 (context), flemish-single-desk-premiums-decree-2022-02-04/p-c0daac3fe1c0bba65b42e340 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-d138e31253dc5e1ef661247a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-676edbe6-cd0f-418c-8688-1902333a20ba","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 10 (Energy Decision art. 6.4.1/1/1 in its 2022 wording): premiums for solar collectors, heat pumps and heat-pump boilers placed by a contractor in dwellings, capped at 40% of eligible costs excluding VAT","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"een premie van 550 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 2750 euro per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw en begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste geothermische warmtepomp"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp"},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-c0daac3fe1c0bba65b42e340","quote":"De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-c0daac3fe1c0bba65b42e340","quote":"zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 2250 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-f2bc968ac6351988d572301e","quote":"/ 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"}],"actor":{"text":"The investor who applies for the premium.","evidenceIds":["e1"]},"action":{"text":"May receive a premium for a solar thermal collector system for hot water, a geothermal, air-water or air-air heat pump, or a heat-pump boiler, newly placed by a contractor.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The works concern existing dwellings and residential buildings, or other buildings wholly or partly converted into them, in the Flemish Region.","evidenceIds":["e1"]}],"exceptions":[{"text":"Premiums for a solar thermal collector system and for a heat-pump boiler cannot be combined. Premiums for a geothermal heat pump, an air-water heat pump and a heat-pump boiler can be combined only if the heat-pump boiler is placed before the heat pump.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Solar thermal collectors: EUR 550 per m² of aperture, at most EUR 2,750 per dwelling and 40% of the eligible costs excluding VAT.","evidenceIds":["e2"]},{"text":"Basic amounts per dwelling: geothermal heat pump EUR 4,000, air-water heat pump EUR 2,250, air-air heat pump EUR 300, each capped at 40% of the eligible costs excluding VAT.","evidenceIds":["e9","e10","e11"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Higher amounts for the exclusive night tariff, for replacing electric resistance heating or an area without a gas grid, and for residents and landlords who meet the housing-code criteria (50% ceiling) are in the cited passages but not stated in full. Hybrid heat pumps were added by art. 11. Lower air-water amounts applied to final invoices up to 31 December 2021.","Checked on 10 December 2026 against the saved texts: in the Energy Decision as archived (flemish-energy-decree-2010), art. 6.4.1/1/1 (version from 1 January 2026) sets its amounts by request date, the solar-collector premium only for requests before 1 July 2025 and some heat-pump rows up to 31 December 2027. The rule that solar-collector and heat-pump-boiler premiums cannot be combined is still there.","Split on 23 December 2026 from lk-64e1ed08-c35a-472c-8d89-ee43384e5269; this record states only solar collectors, heat pumps and heat-pump boilers (art. 10; art. 6.4.1/1/1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-64e1ed08-c35a-472c-8d89-ee43384e5269","evidenceIds":["e1"],"note":"Atomic successor: solar collectors, heat pumps and heat-pump boilers (art. 10; art. 6.4.1/1/1)."}]}
```

## lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28

- inputSha256: `5ea52ec425af4d3566457301e4ee19074d2f1924857b55d7b228e2376ada9404`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (cited), fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (context), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28","kind":"obligation","title":"Automatic cutoff of gas-fired boiler room energy supply","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW"},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof"},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling."},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:"},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;"},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;"},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-2b875e301a928e0600cc0a97","quote":"- hetzij in open lucht."},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e11","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e12","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e13","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e14","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e15","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the energy supply of a gas-fuelled boiler room.","evidenceIds":["e3"]},"action":{"text":"The energy supply (electricity and fuel) of the boiler room is equipped with an automatic shutdown. The automatic shutdown of the fuel supply is ensured by a solenoid valve, placed in the boiler room where the gas supply line enters or in the open air.","evidenceIds":["e3","e4","e7","e8"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e9"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"The boiler room contains combustion appliances with a cumulative combustion input of at least 75 kW (point 4.5).","evidenceIds":["e1"]},{"text":"The boiler room is supplied with gaseous fuel (point 4.5.2).","evidenceIds":["e2"]}],"exceptions":[{"text":"For buildings whose building application was submitted before 1 July 2022, point 4.5.2.1 applies only to boiler rooms in which one or more combustion appliances were installed or modernised from 1 July 2022 (point 4.9).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e15"]}],"quantities":[{"text":"Threshold: cumulative combustion input of at least 75 kW.","evidenceIds":["e1"]}],"limitations":["Point 4.5.2.1. The location of the valve is also recorded in lk-af0a5504-9bc5-43a8-88ae-70646327bd19, and what triggers the shutdown (point 4.5.2.3) in lk-9d842d55-f914-4555-907d-9084fca6c153.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only; verify authentic publication, permit date, applicable building and annex classification, derogations and amendments. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","Point 4.9 transition explicitly recorded.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## lk-79d6267b-5dee-412a-9b15-7b8944f007d2

- inputSha256: `a16bac8a67fde1188fb2fa8b27c4b36a24e1a0fb51576940da8b67d690dbf9db`
- dependencyDigests: `{}`
- passages: royal-decree-2014-02-11/p-f912da2f754f71af75f9143b (context), royal-decree-2014-02-11/p-2e8ae3f48a88e0b23afd6aae (cited), royal-decree-2014-02-11/p-6308b1783fcaa4e9c3dc3a29 (context), welfare-act-1996/p-0a8f45901d2b6dd94223209b (context), welfare-act-1996/p-08e7192b9c52777d0f568d10 (cited), welfare-act-1996/p-d8919dc1c0c81555db9cadb4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79d6267b-5dee-412a-9b15-7b8944f007d2","kind":"obligation","title":"Royal decree 11 February 2014 art. 16, second and third sentences: the registration device used on the site must allow registration through one of the means of art. 3, 1°, 2°, 4° and 5°, and may also allow the means of art. 3, 3°","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3"},{"id":"e2","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen"},{"id":"e3","sourceId":"royal-decree-2014-02-11","passageId":"p-2e8ae3f48a88e0b23afd6aae","quote":"Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel."},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-08e7192b9c52777d0f568d10","quote":"De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet"}],"actor":{"text":"Art. 16 itself names no duty-bearer for the device. Under Welfare Act art. 31quater § 2 (wording shown with an in-force date of 1 January 2027), the persons of § 1 (the construction management in charge of execution, and the contractors and subcontractors it engages) are responsible for the delivery, placement and proper functioning of the registration device on the site.","evidenceIds":["e4","e5"]},"action":{"text":"The registration device used on the site must make it possible to register through one of the means referred to in art. 3, 1°, 2°, 4° and 5° of the royal decree; it may also allow registration through the means of art. 3, 3°.","evidenceIds":["e1","e2","e3"]},"limitations":["Read from the archived Justel consolidated text of the royal decree of 11 February 2014, updated only to 19 December 2022. The royal decree of 16 September 2026 and the Programme Act of 30 May 2026 (arrival and departure registration from 1 January 2027) are not reflected; the project's register records that the 2026 decree removes anticipatory registration and makes RSZ's receipt timestamp the registration time. Verify the version in force for each date.","Research proposition only, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Reading of 'een van': the Dutch text requires that the device make registration possible 'via een van de ... bedoelde middelen' (through one of the means of art. 3, 1°, 2°, 4° and 5°). The original record read this as accepting all four means; the Dutch wording alone does not settle whether the device must accept each of the four means or whether any one of them is enough, and the French text is not archived, so that reading is left open. The means of art. 3, 3° are optional ('mag ook').","The duty-bearer is taken from Welfare Act art. 31quater § 2, whose wording the archived consolidation marks as inserted with effect from 1 January 2027 (footnote 3, Programme Act of 30 May 2026 art. 125); the wording before that date is not archived. How this duty relates to the contractor's check of compatible means in art. 15 of the royal decree (a neighbouring passage) was not analysed here.","Carried over from the original record (2026-12-10): from 1 January 2027 the Welfare Act, art. 31sexies, § 2, last paragraph (inserted by art. 127 of the Programme Act of 30 May 2026, read in the consolidated welfare-act-1996), provides that, where the registration means used on the site is the online application of social security, every person presenting at the site must have a registration means of their own, by derogation from the preceding paragraphs of § 2; art. 16 implements § 2, so how its duty to inform co-contractors applies where the online application is the means is not settled by the texts read. Art. 16 itself is not amended by the royal decree of 16 September 2026.","Split from lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4: this record keeps the requirement on the registration device (art. 16, second and third sentences); the duty to inform co-contractors is lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from royal-decree-2014-02-11 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: one quotation was completed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c766ebe0-024d-46ec-b9d8-30a11bd647e4","evidenceIds":["e1","e3"],"note":"Atomic successor holding the second and third sentences of art. 16 (requirement on the registration device); the duty to inform co-contractors is split off as lk-ed6caa74-1fba-4b8b-a4b3-dd548df5523b."}]}
```

## lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35

- inputSha256: `cb6491f679e0c942ab6f2890628df776e32e6a8d76e21c51c344173d96ea3985`
- dependencyDigests: `{}`
- passages: fire-safety-royal-decree-1994/p-78eef66e950c559626319777 (context), fire-safety-royal-decree-1994/p-c9132d78cf8069fe6fb3f442 (cited), fire-safety-royal-decree-1994/p-8ae280be87ceb59a7c68ba7c (cited), fire-safety-royal-decree-1994/p-b9dca0cac0892553208bed84 (context), fire-safety-royal-decree-1994/p-3263ada213a4e01118f846d1 (cited), fire-safety-royal-decree-1994/p-2b875e301a928e0600cc0a97 (context), fire-safety-royal-decree-1994/p-097bcd5d7ec882c4a7d2202b (cited), fire-safety-royal-decree-1994/p-3ef6aee48e5bf3bcc7717fc2 (cited), fire-safety-royal-decree-1994/p-926f7104e483401b3cace260 (context), fire-safety-royal-decree-1994/p-cf0feb19503e93013f112731 (cited), fire-safety-royal-decree-1994/p-82402def7f88840bbc03af64 (context), fire-safety-royal-decree-1994/p-91b384087c9ead6fedf813f5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35","kind":"obligation","title":"Indoor pellet silo placement","jurisdiction":"BE","regulatoryIds":["REG-632154b9-1590-46b5-90ea-d48b126b1246"],"evidence":[{"id":"e1","sourceId":"fire-safety-royal-decree-1994","passageId":"p-c9132d78cf8069fe6fb3f442","quote":"De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt."},{"id":"e2","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3263ada213a4e01118f846d1","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit."},{"id":"e3","sourceId":"fire-safety-royal-decree-1994","passageId":"p-8ae280be87ceb59a7c68ba7c","quote":"Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:"},{"id":"e4","sourceId":"fire-safety-royal-decree-1994","passageId":"p-097bcd5d7ec882c4a7d2202b","quote":"- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing."},{"id":"e5","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de op te richten gebouwen;"},{"id":"e6","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding."},{"id":"e7","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"De basisnormen zijn niet van toepassing op bestaande gebouwen."},{"id":"e8","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;"},{"id":"e9","sourceId":"fire-safety-royal-decree-1994","passageId":"p-cf0feb19503e93013f112731","quote":"- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998."},{"id":"e10","sourceId":"fire-safety-royal-decree-1994","passageId":"p-3ef6aee48e5bf3bcc7717fc2","quote":"(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>"}],"actor":{"text":"Not named in the text; the requirement concerns the storage of pellets.","evidenceIds":["e1"]},"action":{"text":"Pellets are stored in silos. Inside the building the silos must be placed in a fuel storage room; that room may itself be used as a silo (custom silo).","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to heating departments referred to in point 5.1.2.2 of annexes 2/1, 3/1 and 4/1 (annex 7, point 4.2); that point is archived only as an image, so which installations it covers stays unknown. Point 4.2 does not refer to industrial buildings under annex 6.","evidenceIds":["e2"]},{"text":"The annexes apply only to buildings to be constructed and to extensions of existing buildings, limited to the extension (art. 1); they do not apply to existing buildings, that is high and medium-high buildings whose building application was submitted before 26 May 1995 and low buildings whose building application was submitted before 1 January 1998.","evidenceIds":["e5","e6","e7","e8","e9"]}],"exceptions":[{"text":"Point 4.6.3 does not apply to buildings whose building application was submitted before 1 July 2022 (point 4.9).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Chapter 4 of annex 7 was inserted by the royal decree of 20 May 2022 (art. 52), in force from 1 July 2022; point 4.9 sets the derogations for buildings whose building application was submitted before that date.","evidenceIds":["e10"]}],"limitations":["Point 4.6.3.3 and 4.9; additional loading and toxic-gas requirements remain distinct.","Annexes 1, 2/1, 3/1 and 4/1 are archived only as images, so the content of point 5.1.2.2 and the definitions of heating department (stookafdeling), boiler room (stooklokaal) and fuel storage room are UNKNOWN here. The royal decree of 20 May 2022 is not archived; its date of effect rests on the consolidation footnote. Regional rules may add requirements.","Archived text only. Verify authentic publication, applicable version, building and permit classification, referenced standards and other derogations. Not an executable rule; empty arrays do not establish absence of conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from fire-safety-royal-decree-1994 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: scope of chapter 4 (point 4.2, art. 1 and the start on 1 July 2022) is stated as conditions and timing, and each claim cites only the quotations that support it."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-single-desk-premiums-decree-2022-02-04 p-61f8ea6441524262bcf766f9 (context by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
Art. 8. Artikel 6.4.1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 29 november 2013, wordt vervangen door wat volgt:
"Art. 6.4.1. § 1. Elke elektriciteitsdistributienetbeheerder verleent de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 2, van dit besluit. De beheerder van het plaatselijk vervoernet van elektriciteit verleent investeringssteun als vermeld in artikel 6.4.1/5/2, § 3, van dit besluit. De steun in deze onderafdeling wordt door de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit verleend onder de voorwaarden, vermeld in de Verordening 1407/2013/EU.
§ 2. De begrippen en definities, vermeld in de volgende artikelen van de Vlaamse Codex Wonen van 2021 en het Besluit Vlaamse Codex Wonen van 2021, zijn van toepassing op artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1 van dit besluit:
1° de definitie van renovatie, vermeld in artikel 1.3, § 1, eerste lid, 41°, van de Vlaamse Codex Wonen van 2021;
2° de definitie van een woning, vermeld in artikel 1.3, § 1, eerste lid, 66°, van de Vlaamse Codex Wonen van 2021;
3° de definitie van een nieuwe premiewoning, vermeld in artikel 1.2, 86°, van het Besluit Vlaamse Codex Wonen van 2021;
4° de definitie van een premiewoning, vermeld in artikel 1.2, 105°, van het Besluit Vlaamse Codex Wonen van 2021;
5° de definitie van aanvraagdatum, vermeld in artikel 5.186, 1°, van het Besluit Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8737384beab149d8bd673e1c (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0)

```text
Art. 9. Artikel 6.4.1/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016, en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 18 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;
4° een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8°, van dit besluit. Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden door een persoon die beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8° van dit besluit;
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen ingediend tot en met 31 december 2025:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 tot en met 31 december 2022. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Opdat de verwijdering van asbest, vermeld in het vijfde en zesde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
```

### flemish-single-desk-premiums-decree-2022-02-04 p-028db72101fd64b00df505dc (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
1° de eindfacturen van de investeringen in enerzijds dak- of zoldervloerisolatie of muurisolatie en anderzijds asbestverwijdering liggen niet meer dan twaalf maanden uit elkaar;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-f2bc968ac6351988d572301e (cited by lk-09e87024-0adc-432d-903d-2f18640b0fe0, lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 10. Artikel 6.4.1/1/1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 29 november 2013, vervangen bij het besluit van de Vlaamse Regering van 15 juli 2016 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/1/1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 550 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 2750 euro per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw en begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste geothermische warmtepomp, volgens de volgende criteria:
criterium premie
/ 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 4800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 8000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten
3° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 2250 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 2700 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 4500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
/ 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
```

### fire-safety-royal-decree-1994 p-c9132d78cf8069fe6fb3f442 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
- ventilatie-uitrustingen die enkel de stookafdeling bedienen.
4.6.2 Opslagruimtes voor vloeibare brandstof
Voor brandstofopslagruimtes gelden de voorschriften van titel 5 "Opslagplaatsen voor ontvlambare vloeistoffen" van boek III van de codex over het welzijn op het werk.
Deze voorschriften gelden ook voor brandstofopslagruimtes in gebouwen waar geen arbeidsplaatsen zijn, mits volgende wijzigingen:
- artikel III.5-8 en punt 2.1 van bijlage III.5-1, die verwijzen naar de voorschriften van artikel 52 van het Algemeen reglement op de arbeidsbescherming (ARAB), zijn niet van toepassing;
- de beheerder van het gebouw houdt de verslagen van de beproevingen en dichtheidsonderzoeken ter beschikking van de met het toezicht belaste ambtenaren.
4.6.3 Opslagruimtes voor vaste brandstof
4.6.3.1 Bescherming tegen vlamterugslag
Het transportsysteem tussen het stooklokaal en de brandstofopslagruimte is uitgerust met een geschikte uitrusting die de terugslag van vlammen vermijdt om de brandverspreiding te voorkomen.
4.6.3.2 Opslagruimte voor een grote hoeveelheid brandstof
In brandstofopslagruimtes waarvan de capaciteit zodanig is dat de totale brandlast van de brandstofopslagruimte groter is dan 187,5 GJ :
- moeten de toestellen minstens van categorie 3 zijn (toestellen die ontworpen zijn om een normaal beschermingsniveau te bieden in een omgeving die weinig waarschijnlijk explosief is en waar een dergelijk gevaar van korte duur is) overeenkomstig de ATEX-reglementering;
- moeten de elektrische toestellen minstens IP 54 zijn.
Bovendien, moeten deze brandstofopslagruimtes toegankelijk zijn om de brandweer in staat te stellen tussen te komen en de brandstof af te voeren nadat de brand is geblust.
4.6.3.3 Bijzondere bepalingen voor pelletsilo's
De pellets worden opgeslagen in silo's. In het gebouw moeten deze silo's opgesteld worden in een brandstofopslagruimte. De brandstofopslagruimte kan ook meteen als silo (silo op maat) worden gebruikt.
4.6.3.3.1 Laden van de silo's
Bij pneumatisch vullen mag er geen sprake zijn van overdruk of onderdruk in een silo. Het is noodzakelijk om de silo uit te rusten met minstens één aansluiting voor het inblazen van de pellets en één aansluiting voor het aanzuigen.
De transportleidingen en hun ophangingen moeten uit staal zijn en zijn verbonden met de hoofdaardingsklem door een hoofdequipotentiale geleider overeenkomstig het Algemeen reglement op de elektrische installaties (A.R.E.I.).
4.6.3.3.2 Bescherming tegen giftige gassen
```

### fire-safety-royal-decree-1994 p-8ae280be87ceb59a7c68ba7c (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Door het ontgassen van pellets en storingen in het verbrandingstoestel kunnen giftige gassen, zoals koolstofmonoxide, in de silo vrijkomen. Eén van de volgende twee bepalingen is derhalve van toepassing:
- ofwel moet de silo luchtdicht zijn;
- ofwel moet de brandstofopslagruimte luchtdicht ten opzichte van de rest van het gebouw en naar buiten verlucht zijn, hetzij rechtstreeks, hetzij via een kanaalstelsel, om de opeenhoping van giftige gassen te voorkomen.
Bij de ingang van de brandstofopslagruimte wijst een specifieke signalisatie op de veiligheidsvoorschriften:
- de toegang tot de brandstofopslagruimte is voorbehouden voor bevoegde personen;
- alvorens de brandstofopslagruimte te betreden, moet deze zodanig worden verlucht zodat een gevaarlijke concentratie van giftige gassen wordt vermeden.
4.7 Leidingen en kanalen in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW en brandstofopslagruimtes
Leidingen voor gas, fluïda, vaste stoffen, elektriciteit of elektromagnetische golven en ventilatie-, rook- en verbrandingsluchttoevoerkanalen zijn alleen toegelaten als zij slechts dienen voor de werking van de uitrustingen die in deze stookafdelingen geïnstalleerd zijn.
Water- en waterafvoerleidingen zijn toegelaten in deze stookafdelingen.
Elke andere leiding is verboden in deze stookafdelingen.
4.8 Rook- en verbrandingsluchttoevoerkanalen
De rookkanalen:
1. Hetzij dezelfde brandweerstand hebben als vereist is voor de technische kokers;
2. Hetzij worden ze in een eigen technische koker geplaatst;
3. Hetzij worden ze in een technische koker die gedeeld wordt met andere leidingen en kanalen, maar daarvan gescheiden is door een wand EI 30.
In de gevallen 2 en 3 mogen de verbrandingsluchttoevoerkanalen in dezelfde koker of deel van koker worden geplaatst als de rookkanalen.
Het ontwerp, de installatie en de uitvoering van de rook- en verbrandingsluchttoevoerkanalen voldoen aan de regels van goed vakmanschap en aan de geldende normen terzake.
De doorvoeringen van brandwerende wanden door rook- en verbrandingsluchttoevoerkanalen die ontworpen en uitgevoerd zijn volgens de regels van goed vakmanschap en aan de geldende normen terzake, worden verondersteld te voldoen aan de voorschriften van punt 3.1 van de bijlagen 2/1, 3/1 en 4/1.
4.9 Afwijkende bepalingen
Voor de gebouwen waarvoor de aanvraag voor de bouw werd ingediend vóór 1 juli 2022, gelden de volgende afwijkende bepalingen:
```

### fire-safety-royal-decree-1994 p-097bcd5d7ec882c4a7d2202b (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
- Punt 4.3: Niet van toepassing op verbrandingstoestellen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.1 en 4.6.1: Niet van toepassing op uitrustingen die vóór 1 juli 2022 zijn geïnstalleerd;
- Punten 4.5.2.1, 4.5.2.3 en 4.5.2.4: Enkel van toepassing op stooklokalen waarin één of meerdere verbrandingstoestellen geïnstalleerd of gemoderniseerd werden vanaf 1 juli 2022;
- Punten 4.5.2.2, 4.6.2, 4.6.3 en 4.7: Niet van toepassing.]5
[6 5 GROENDAKEN
5.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de groendaken moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
5.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de groendaken bedoeld in het punt 8.1 van de bijlage 5/1 en het punt 6.6 van de bijlage 6 van dit besluit.
(Beeld niet opgenomen om technische redenen, zie B.St. van 23-06-2022, p. 52273)
5.3 Substraatlaag.
De substraatlaag is minimum 3 cm dik.
Indien de substraatlaag een dikte heeft van minder dan of gelijk aan 10 cm, bevat het substraat maximum 20% organische stoffen (in massapercentage).
Indien de substraatlaag niet voldoet aan de in de eerste twee leden vermelde vereisten, kan deze substraatlaag toch toegepast worden mits de laag behoort tot klasse BROOF (t1) volgens een test conform de norm CEN/TS 1187 onder een hoek van 15° in droge toestand en zonder plantenbegroeiing.
In industriegebouwen mag de dikte van de substraatlaag niet meer dan 10 cm bedragen.
5.4 Compartimentering van de groendaken.
De groendaken worden opgedeeld in compartimenten met een maximale lengte van 40 m.
```

### fire-safety-royal-decree-1994 p-b9dca0cac0892553208bed84 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
De specifieke eisen betreffende de interventiewegen hangen af van het beveiligingstype van de parkeerbouwlaag.
3.8.1.1 Beveiligingstype "RWA"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer:
- ofwel rechtstreeks gebeuren;
- ofwel via ten hoogste één ander deelcompartiment.
3.8.1.2 Beveiligingstype "Sprinkler"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling, de uitgang van de parking of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.3 Beveiligingstype "Ventilatieopening"
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
Ter hoogte van het getroffen deelcompartiment moet de toegang tot dit deelcompartiment vanaf deze helling of de ingang van de parking bestemd voor de tussenkomst van de brandweer rechtstreeks zijn.
3.8.1.4 Beveiligingstype "RWA & Sprinkler" of "Open"
```

### fire-safety-royal-decree-1994 p-3263ada213a4e01118f846d1 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
De interventie van de brandweer moet kunnen gebeuren:
- ofwel via een helling zonder parkeerzones voor voertuigen;
- ofwel via een uitgang van de parking (cf. punt 3.7.1);
- ofwel rechtstreeks vanaf de ingang van de parking bestemd voor de tussenkomst van de brandweer (cf. punt 7.2 van de bijlage 1).
De deelcompartimentering is niet van toepassing op de parkings van het beveiligingstype "RWA & Sprinkler" of "Open" (cf. punt 3.3.5).
3.8.2 Centrale controle- en bedieningspost
Bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer geeft een signalisatie die duidelijk zichtbaar en herkenbaar is voor de brandweer, aan of de parking beschikt over een centrale controle- en bedieningspost en de plaats ervan in het gebouw.
3.8.3 Plannen van de parking
Een exemplaar van de plannen van de parking (inplanting, plannen, doorsnedes, ...) is ter beschikking van de brandweer in de centrale controle- en bedieningspost, of als het niet over een dergelijke post beschikt, bij elke ingang van de parking bestemd voor de tussenkomst van de brandweer.
De beschermingsmiddelen, blusmiddelen en interventiewegen zijn aangegeven op die plannen.]4
[5 4 DE STOOKAFDELINGEN
4.1 Voorwerp
Dit hoofdstuk bepaalt de voorwaarden waaraan het ontwerp, de bouw en de inrichting van de stookafdelingen moeten voldoen om:
a) het ontstaan, de ontwikkeling en de voortplanting van brand te voorkomen;
b) de veiligheid van de aanwezigen te waarborgen;
c) preventief het ingrijpen van de brandweer te vergemakkelijken.
4.2 Toepassingsgebied
De bepalingen van dit hoofdstuk zijn van toepassing op de stookafdelingen bedoeld in het punt 5.1.2.2 van de bijlagen 2/1, 3/1 en 4/1 van dit besluit.
4.3 Algemeen
Verbrandingstoestellen mogen niet worden geïnstalleerd in trappenhuizen en evacuatiewegen.
```

### fire-safety-royal-decree-1994 p-2b875e301a928e0600cc0a97 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
4.4 Installaties voor opslag en drukreductie van vloeibaar petroleumgas
De installaties voor opslag en drukreductie van vloeibaar petroleumgas, gebruikt voor de verwarming van het gebouw en de productie van warm water, liggen buiten het gebouw.
Dit voorschrift is niet van toepassing op de individuele tweedetrapsdrukregelaar(s) onmiddellijk vóór het verbrandingstoestel van een installatie met dubbele ontspanning die voldoet aan de voorschriften van de norm NBN D 51-006.
4.5 Stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW
4.5.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de stooklokalen met verbrandingstoestellen met een gecumuleerd verbrandingsdebiet groter dan of gelijk aan 75 kW :
- toestellen die rechtstreeks betrokken zijn bij de werking van de verbrandingstoestellen, zoals laders, inrichtingen voor het behandelen van de as en individuele tweedetrapsdrukregelaars bedoeld in de uitzondering opgenomen in punt 4.4;
- elektrische toestellen bestemd voor de centrale verwarming of voor de productie van warm water, zoals elektrische warmtepompen, elektrische ketels en elektrische warmwatertoestellen;
- toestellen die deel uitmaken van de centrale verwarmingsinstallatie of van de installatie voor het aanmaken van warm water, zoals pomp, circulatiepompen, hydrofoorgroep, warmtewisselaar, warmwateraccumulator, toestel voor de brandstofbehandeling (voorverwarmer, filter, pomp, ... ), watermeter en elektriciteitsbord dat enkel de stookafdeling bedient;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
- ventilatie-uitrustingen die enkel de stookafdeling bedienen;
- uitrustingen voor de behandeling van water, zoals filter en waterverzachter.
4.5.2 Stooklokalen die gevoed worden met gasvormige brandstof
4.5.2.1 De energietoevoer (elektrisch en brandstof) van het stooklokaal is uitgerust met een automatische uitschakeling.
De automatische uitschakeling van de brandstoftoevoer wordt verzekerd door een magneetafsluiter die zich bevindt:
- hetzij in het stooklokaal waar de gastoevoerleiding binnenkomt;
- hetzij in open lucht.
4.5.2.2 Het stooklokaal is voorzien van twee verluchtingsopeningen, één bovenaan, de andere onderaan, elk met een doorsnede van minstens 4 dm2. Deze verluchtingsopeningen verbinden het stooklokaal met de open lucht, hetzij rechtstreeks, hetzij via een kanaalstelsel. Bovendien:
- als de brandstof lichter is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
```

### fire-safety-royal-decree-1994 p-3ef6aee48e5bf3bcc7717fc2 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Aan weerskanten van de grens van het compartiment is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de grens van het compartiment (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de grens van het compartiment, dan is he gelijk aan de hoogte ervan.
5.5 Scheiding tussen de groendaken en de aangrenzende gebouwen.
Aan weerskanten van de middenas is de hoogte van de omliggende vegetatie lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de middenas (zie bijlage 1 "Terminologie").
Indien er een wand E 30 is op de middenas, dan is he gelijk aan de hoogte ervan.
5.6 Lichtkoepels, ventilators, rookafvoerbuizen of openingen in de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de rand van de opening (zie bijlage 1 "Terminologie").
Indien de opening verhoogd is door wanden E 30, dan is he gelijk aan hun hoogte.
5.7 Vensters, ventilators, rookafvoerbuizen of openingen die ingebouwd zijn in de gevels die uitgeven op de groendaken.
De hoogte van de omliggende vegetatie is lager dan of gelijk aan de grens van de omliggende vegetatie die berekend werd ten opzichte van de opening in de gevel (zie bijlage 1 "Terminologie"), zowel loodrecht als parallel met de gevel.
Indien de opening een steunmuur E 30 heeft, dan is he gelijk aan de hoogte ervan.
5.8 Niet-brandbare strook.
Indien er een strook is langs de grens van het compartiment, de middenas of de opening waarin geen vegetatie mag zijn omdat de grens van de omliggende vegetatie er negatief of te klein is, dan moet deze strook gerealiseerd worden in materialen van minimum klasse A2FL-s2.]6
----------
(1)<KB 2016-12-07/20, art. 93, 009; Inwerkingtreding : 01-04-2017>
(2)<KB 2022-05-20/16, art. 49, 010; Inwerkingtreding : 01-07-2022>
(3)<KB 2022-05-20/16, art. 50, 010; Inwerkingtreding : 01-07-2022>
(4)<KB 2022-05-20/16, art. 51, 010; Inwerkingtreding : 01-07-2022>
(5)<KB 2022-05-20/16, art. 52, 010; Inwerkingtreding : 01-07-2022>
(6)<KB 2022-05-20/16, art. 53, 010; Inwerkingtreding : 01-07-2022>
```

### fire-safety-royal-decree-1994 p-926f7104e483401b3cace260 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Tekst
```

### fire-safety-royal-decree-1994 p-cf0feb19503e93013f112731 (cited by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Artikel 1. <KB 2003-04-04/58, art. 1, 005; Inwerkingtreding : 04-04-2003> De technische specificaties die opgenomen zijn in de bijlagen van dit besluit zijn van toepassing op :
- de op te richten gebouwen;
- de uitbreidingen aan bestaande gebouwen maar beperkt tot het gedeelte van de uitbreiding.
De basisnormen zijn niet van toepassing op bestaande gebouwen.
Als " bestaande gebouwen " worden beschouwd :
- de hoge en middelhoge gebouwen waarvoor de bouwaanvraag werd ingediend vóór 26 mei 1995;
- de lage gebouwen waarvoor de bouwaanvraag werd ingediend vóór 1 januari 1998.
```

### fire-safety-royal-decree-1994 p-82402def7f88840bbc03af64 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Art. 2.Deze technische specificaties zijn van toepassing op alle [1 ...]1 gebouwen zoals gedefinieerd in de bijlagen bij dit besluit ongeacht hun bestemming.
[1 Ongeacht of een technische specificatie een versoepeling of een verzwaring van de eis inzake brandveiligheid inhoudt, geldt dat een gebouw wordt verondersteld eveneens aan bepaalde technische specificaties te voldoen indien dit gebouw aan de overeenstemmende technische specificaties voldoet die van toepassing zijn op een willekeurig gebouw van dezelfde categorie waarvoor de aanvraag voor de bouw later werd ingediend.]1
----------
(1)<KB 2016-12-07/20, art. 2, 009; Inwerkingtreding : 01-04-2017>
```

### fire-safety-royal-decree-1994 p-91b384087c9ead6fedf813f5 (context by lk-28ae2a09-0bc4-4a68-a529-b91cfe68cf72, lk-33da59a3-4f82-48a5-b687-7b995771d11a, lk-64b49540-c033-409d-b884-0088894ec8db, lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
Handtekening
Gegeven te Brussel, 7 juli 1994.
ALBERT
Van Koningswege :
De Minister van Binnenlandse Zaken,
L. TOBBACK
De Minister van Wetenschapsbeleid en van Infrastructuur,
J.-M. DEHOUSSE
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### flemish-single-desk-premiums-decree-2022-02-04 p-edceb24f1bbd94dae9296874 (context by lk-28fa8957-012d-4d6f-8e85-db22ca80d695)

```text
De investeringssteun is afhankelijk van de berekende terugverdientermijn in de energiestudie of energieaudit die door de beheerder van het plaatselijk vervoernet van elektriciteit is goedgekeurd. Bij nieuwe installaties of uitbreidingen worden enkel de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht, met een totaal jaarlijks maximum van 200.000 euro per eindafnemer en per site. De afnemer die eigenaar, vruchtgebruiker, huurder of verhuurder is van andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit, moet de energiestudie of energieaudit, alvorens de investering uit te voeren, ter goedkeuring voorleggen aan de beheerder van het plaatselijk vervoernet van elektriciteit. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie of de terugverdientermijn verkeerd is berekend in de energiestudie of energieaudit, wordt de steun toegekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing en de gecorrigeerde terugverdientermijn. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk aan twee jaar, wordt de premie niet toegekend. De minister kan de hoogte van de investeringssteun nader bepalen afhankelijk van de goedgekeurde terugverdientermijn.
De investeringssteun kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
§ 5. De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw. Elke individuele premie, vermeld in paragraaf 2, 3 en 4, kan nooit hoger zijn dan het factuurbedrag exclusief btw.
De premies, vermeld in paragraaf 1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de datum van de indiening van de aanvraag.
De premies, vermeld in paragraaf 2 en 4, worden pas uitbetaald als de facturen voor de uitgevoerde investeringen die zijn aangegeven in de energiestudie of energieaudit, worden voorgelegd. Die facturen moeten gedateerd zijn na de datum van de uitvoering van de energieaudit of de energiestudie en mogen daarenboven maximaal één jaar oud zijn op de datum van de indiening van de factuur.
§ 6. In afwijking van paragraaf 1, 2, 3 en 4 wordt de premie niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4acd3ff82dcc79a686f5f91f (cited by lk-28fa8957-012d-4d6f-8e85-db22ca80d695)

```text
Art. 23. Artikel 6.4.1/6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/6. § 1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
§ 2. De gebouwen, vermeld artikel 6.4.1/1 en 6.4.1/5, moeten minstens 15 jaar oud zijn op de aanvraagdatum om in aanmerking te komen voor de premies, vermeld in artikel 6.4.1/1 en 6.4.1/5. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die twee data.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
§ 3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
§ 4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, of aan investeerders in gebouwen in eilandwerking, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
§ 5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§ 6. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6478303d359629789875e008 (context by lk-28fa8957-012d-4d6f-8e85-db22ca80d695)

```text
Art. 24. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt een artikel 6.4.1/6/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/6/1. In afwijking van artikel 6.4.1/1, eerste lid, 1° tot en met 6°, worden voor de categorieën van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 6°, de tegemoetkomingen, vermeld in artikel 5.191 van het Besluit Vlaamse Codex Wonen van 2021, toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden uitgevoerd in een woongebouw, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5° ;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021.
In afwijking van het eerste lid komen de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, wel in aanmerking voor de premie, vermeld in artikel 6.4.1/1, eerste lid, 6°, als niet voldaan is aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010, voor zover de plaatsing van de nieuwe oppervlaktebeglazing niet vergunningsplichtig is of niet onderworpen aan de meldingsplicht, conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
De verhogingen, vermeld in artikel 6.4.1/1, derde, vierde, vijfde en zesde lid, worden ook toegekend aan:
1° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 1° tot en met 5°, uitgevoerd in een woongebouw;
2° de bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187 van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, eerste lid, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw;
3° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 1° tot en met 5°, uitgevoerd in een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht;
4° de verhuurders, vermeld in artikel 5.186, eerste lid, 8° van het Besluit Vlaamse Codex Wonen van 2021, met uitzondering van de energiebesparende werken, vermeld in artikel 6.4.1/1, 6°, uitgevoerd in de gemeenschappelijke delen van een woongebouw in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht.
In dit artikel wordt verstaan onder gemeenschappelijke delen: de delen van een woongebouw die niet tot het privatieve gedeelte van een wooneenheid of niet-residentiële eenheid behoren.".
```

### flemish-energy-decree-2010 p-e27e703488a684083de6f732 (context by lk-28fa8957-012d-4d6f-8e85-db22ca80d695)

```text
§1. De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden aangevraagd via het unieke loket, vermeld in artikel 1 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.
```

### flemish-energy-decree-2010 p-3f251584f34cf0615c8f2f3f (cited by lk-28fa8957-012d-4d6f-8e85-db22ca80d695)

```text
§2. De premies, vermeld in artikel 6.4.1/1 en 6.4.1/5, worden alleen verleend aan gebouwen, vermeld in deze onderafdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn vóór 1 januari 2006 aangesloten op het elektriciteitsdistributienet;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking voor de premies, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/4 en artikel 6.4.1/5.
De premies, vermeld in artikel 6.4.1/1/1, 6.4.1/1/2 en 6.4.1/5/1, worden alleen verleend aan de gebouwen, vermeld in deze afdeling, die voldoen aan een van de volgende voorwaarden:
1° ze zijn aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar voor de datum van de eindfactuur verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
```

### flemish-energy-decree-2010 p-e7e35217be8bdd125da67a49 (context by lk-28fa8957-012d-4d6f-8e85-db22ca80d695)

```text
§3. De premies, vermeld in artikel 6.4.1/1, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
De premies, vermeld in artikel 6.4.1/5, eerste lid, 2°, 3° en 4°, worden beschouwd als één categorie van werkzaamheden en kunnen slechts in eenzelfde premieaanvraag worden aangevraagd.
Gedurende een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1 en 6.4.1/5, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
Gedurende een periode van tien jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag van een premie, vermeld in artikel 6.4.1/1/1 en 6.4.1/5/1, kan dezelfde investeerder voor dezelfde categorie van werken waarvoor een premie is toegekend, niet opnieuw een premie aanvragen voor hetzelfde gebouw.
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-340f1787b5a6bce02506ad24 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e750025e269678049f07e8e4 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-d4008760a7613849a8f92e98 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 65. Artikel 36 van het decreet van 27 februari 2026 houdende diverse bepalingen inzake energie en klimaat treedt in werking op 1 september 2026.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-1ba85ef08a11d2f6708239f4 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 66. Artikel 6.4.1/5/2 en artikel 6.4.1/6 van het Energiebesluit van 19 november 2010, zoals van kracht op 31 december 2026, blijven van toepassing op de aanvragen op grond van artikel 6.4.1/5/2, § 1, § 2 en § 4 die zijn aangevraagd vóór 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-b4c1b17f3920475d6ff06b0f (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 67. Artikel 7.4.4, § 1, eerste lid, laatste zin van het Energiebesluit van 19 november 2010, zoals van kracht vóór de datum van de inwerkingtreding van artikel 25, 2° van dit besluit, blijft van toepassing op projecten waarvoor de steunaanvragen voor de datum van de inwerkingtreding van artikel 25, 2° van dit besluit zijn ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cefacaada930cd3bad7bd654 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Art. 19. In artikel 6.4.1/6/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 juni 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 4 maart 2025 en 12 december 2025 worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt vervangen door wat volgt:
"Om in aanmerking te komen voor de tegemoetkomingen, vermeld in artikel 6.4.1/8, bedraagt het inkomen van de afnemer niet meer dan:
1° 29.220 euro voor een alleenstaande;
2° 43.820 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per bijkomende persoon ten laste;
3° 43.820 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.";
2° het derde lid wordt vervangen door wat volgt:
"De bedragen, vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer, vermeld in artikel 5.187, vijfde en zesde lid, van het Besluit Vlaamse Codex Wonen van 2021.";
3° het vierde lid wordt opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e, lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

### flemish-energy-decree-2010 p-648b5d0470274538d4c83dad (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6 euro/m2 begrensd op 75 m2
6° een premie voor nieuwe oppervlaktebeglazing die een aannemer heeft geplaatst, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 16 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 30 euro/m2 begrensd op 20 m2
De premies, vermeld in het eerste lid, worden op de volgende wijze begrensd:
1° voor premieaanvragen ingediend tot en met 30 juni 2025: 40% van de in aanmerking komende investeringskosten, exclusief btw;
2° voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026: 20% van de in aanmerking komende investeringskosten, exclusief btw.
Voor huishoudelijke afnemers die zijn aangesloten op het elektriciteitsdistributienet met toepassing van het uitsluitend nachttarief, zijn de volgende verhogingen van toepassing op eindfacturen vanaf 1 januari 2021 en premieaanvragen die vóór 1 juli 2025 zijn ingediend:
1° de premie, vermeld in het eerste lid, 1°, wordt verhoogd met 2 euro per m2;
2° de premie, vermeld in het eerste lid, 2°, wordt verhoogd met 2,5 euro per m2;
3° de premie, vermeld in het eerste lid, 3°, wordt verhoogd met 15 euro per m2;
4° de premie, vermeld in het eerste lid, 4°, wordt verhoogd met 7,5 euro per m2;
5° de premie, vermeld in het eerste lid, 5°, wordt verhoogd met 3 euro per m2;
6° de premie, vermeld in het eerste lid, 6°, wordt verhoogd met 8 euro per m2.
De som van de premie, vermeld in het eerste lid, en de verhoging, vermeld in het derde lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021. De som van de premie, vermeld in het eerste lid, 1°, de verhoging, vermeld in het derde lid, 1°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De verhoging is van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend. De som van de premie, vermeld in het eerste lid, 3°, de verhoging, vermeld in het derde lid, 3°, in voorkomend geval, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
Als de plaatsing van de nieuwe oppervlaktebeglazing, vermeld in het eerste lid, 6°, gepaard gaat met de vervanging van buitenschrijnwerk, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend ook voldaan aan tenminste een van de volgende eisen:
1° de luchttoevoereisen, vermeld in bijlage IX, die bij dit besluit is gevoegd, voor de woonkamers, slaapkamers, studeerkamers, speelkamers of analoge ruimten waarin het buitenschrijnwerk wordt geplaatst;
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
...
```

### flemish-energy-decree-2010 p-f04ab4c63b1255d2da98e5bb (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
2° de minimale ventilatievoorzieningen, vermeld in deel IX.2 van bijlage 18/4 van het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten, de certificering van aannemers en installateurs en de renovatieverplichting.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, vijfde en zesde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, of de uitvoerders respectievelijk plaatsers van de werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het vijfde en zesde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het vijfde lid, koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister bepaalt met welk bewijsstuk de aanvrager aantoont dat voldaan is aan de eisen, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-0d7a0b9896860f2767e4af8a (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§2. In afwijking van paragraaf 1, eerste en tweede lid, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend voor eigenaars-bewoners van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021 en als voldaan is aan de voorwaarden, vermeld in artikel 5.188 van het voormelde besluit:
1° de premie, vermeld in paragraaf 1, eerste lid, 1°, verdubbeld;
2° de premie, vermeld in paragraaf 1, eerste lid, 2° tot en met 5°, met 50% verhoogd,
3° de premie, vermeld in paragraaf 1, eerste lid, 6°, verhoogd tot 64 euro/m2.
De premies, vermeld in het eerste lid, worden begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw.
De overige voorwaarden, vermeld in paragraaf 1, blijven van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-813471889569088b03547deb (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e; excerpt; retrieve the complete passage with source.passages)

```text
[... 1682 characters before]
ndsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die in een gebied liggen waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 8000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend
4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 3600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die in een gebied liggen waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 6000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 
[... 1301 characters after]
```

### flemish-energy-decree-2010 p-c12a49528e75f9a0859180ea (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 2000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 2400 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 1500 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 2250 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 800 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die voor 1 juli 2025 zijn ingediend 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 30 juni 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 30 juni 2025 600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend
300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 450 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede rij) die vóór 1 juli 2025 zijn ingediend
900 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-energy-decree-2010 p-9dd578607033d0c805071eff (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§ 2. De meetapparatuur, vermeld in paragraaf 1, de meetopstelling en de toegepaste meetprocedures voldoen aan de ter zake geldende internationale en nationale normen.
```

### flemish-energy-decree-2010 p-09cbbac20817ce33b3c1fb25 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, wordt door de elektriciteitsdistributienetbeheerder een premie verleend voor een door een aannemer nieuwe op een dak geplaatste fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van 10 kVA volgens de volgende criteria:
datum van indienstname premie
1/1/2021-31/12/2022 300 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 150 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 75 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
Per gebouw kan maar één premie voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie mag gedurende een periode van minstens vijftien jaar na de indienstname niet worden verplaatst naar een ander perceel.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als voldaan is aan een van de volgende voorwaarden:
1° het gebouw is aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De premie, vermeld in het eerste lid, is begrensd tot 40% van de investeringskosten, exclusief btw, vermeld op de betreffende facturen.
De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie. De premie kan alleen worden toegekend als er binnen de termijn, vermeld in artikel 3.1.52, § 1, vijfde lid of artikel 12.3.36, op het toegangspunt een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst. De datum van de indienstname van de fotovoltaïsche installatie bepaalt de premiebedragen en de premievoorwaarden die van toepassing zijn.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor investeringen met eindfactuur vanaf 2021 en voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties, moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van fotovoltaïsche zonnepanelen. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-f8e4c49a6ceae211c344beb7 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§ 2. ...
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-a7789b74068464c27b073368 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
premieaanvragen die vanaf 1 juli 2025 zijn ingediend 1200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in dit artikel, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het achtste lid.
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-0b75e7832d44e4e17136701f (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
De minister kan nadere regels vaststellen betreffende de indeling van biogasinstallaties en verbrandingsinstallaties die gebruik maken van gemengde inputstromen, en legt het betreffende ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
Het VEKA gebruikt voor haar berekening de berekeningsmethodiek en de parameters, zoals bepaald in bijlage III/2.
Voor projecten die ook groenestroomcertificaten ontvangen, wordt eerst de onrendabele top en bandingfactor voor de toekenning van warmtekrachtcertificaten berekend zonder steun via de groenestroomcertificaten. Indien de onrendabele top niet volledig gedekt wordt door de toekenning van warmtekrachtcertificaten, wordt vervolgens de onrendabele top en bandingfactor voor de toekenning van groenestroomcertificaten berekend.
Een aanvraag om bijkomende representatieve projectcategorieën toe te voegen, kan ingediend worden bij het VEKA. Het VEKA stelt daarvoor een aanvraagformulier ter beschikking.
```

### flemish-energy-decree-2010 p-c8c22825c5901228700013bb (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
De elektriciteitsdistributienetbeheerder geeft voor investeringen die zijn uitgevoerd en gefactureerd vanaf 1 januari 2021 tot en met 31 december 2024 een premie aan de investeerder in de installatie van apparaten die de bestaande apparatuur bij accumulatieverwarming, elektrische boilers en warmtepompen sturen om het eigenverbruik in bijna-realtime te verhogen, elektrische belastingen te verschuiven naar perioden waarin er een overvloed aan elektriciteit wordt geproduceerd of het energieverbruik van de afnemer te verminderen.
De premie bedraagt 50% van het factuurbedrag voor het sturingsapparaat, vermeld in het eerste lid, met een maximum van 400 euro.
Per EAN-code kan maximaal één premie, als vermeld in het eerste lid, worden toegekend.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in dit artikel moeten voldoen om in aanmerking te komen voor de premie, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-bb395840a5aba82816657dca (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Op initiatief en onder de verantwoordelijkheid van de exploitant stellen aanvaarde energiedeskundigen het energieplan en de energiestudie op. De exploitant stelt de energiedeskundigen alle nodige informatie ter beschikking en verleent de nodige medewerking.
```

### flemish-energy-decree-2010 p-6c7b806b5c9da7a25684c2b7 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Aan de investeerder die een niet-commerciële instelling of coöperatieve vennootschap is en die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie voor nieuwe isolatie die een aannemer aan de buitenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2
4° een premie voor nieuwe isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° ...;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
```

### flemish-energy-decree-2010 p-d7f10e3f5ed7f7517edec9e2 (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, derde en vierde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het derde en vierde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het derde en vierde lid koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
```

### flemish-energy-decree-2010 p-6dcf9f3166849e51f554d76b (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 200 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
datum eindfactuur datum premieaanvraag type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
/ / geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
tot en met 31 december 2021 / lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
vanaf 1 januari 2022 Tot en met 30 juni 2025 lucht-waterwarmtepomp 1) tot en met 10 kW: 3000 euro
2) hoger dan 10 kW tot en met 25 kW: 3000 euro + 600 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 12.000 euro + 460 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 21.200 euro + 320 euro * (vermogen-45)
```

### flemish-energy-decree-2010 p-99fe2fa32788d88b11a7d188 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
Vanaf 1 januari 2022 Tot en met 30 juni 2025 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 2000 euro
2) hoger dan 10 kW tot en met 25 kW: 2000 euro + 400 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 8000 euro + 307,5 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 14.150 euro + 212,5 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 17.337,5 euro + 145 euro * (vermogen-60)
6) hoger dan 100 kW: 23.137,5 euro + 80 euro * (vermogen-100) met een maximum van 31.250 euro
/ Vanaf 1 juli 2025 tot en met 28 februari 2026 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
3° een premie voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium vermogen premie
premieaanvragen die vanaf 1 juli 2022 zijn ingediend tot en met 2 kW 900 euro per geplaatste warmtepompboiler
hoger dan 2 kW 900 euro + 180 euro * (vermogen-2) met een maximum van 11.340 euro per geplaatste warmtepompboiler
Als de warmtepomp, vermeld in het eerste lid, 2°, wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw of collectief woongebouw, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken wordt:
1° de premie en, in voorkomend geval, het maximum, vermeld in het eerste lid, 2°, verdubbeld voor premieaanvragen ingediend tot en met 30 juni 2025;
2° de premie voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026 met 50% verhoogd.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw. De verdubbeling, vermeld in het tweede lid wordt eveneens beperkt tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
```

### flemish-energy-decree-2010 p-3519dac65fe6aacaac2e171b (cited by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp , een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid worden de premies, vermeld in het eerste lid, 1°, 2° en 3°, niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het zesde lid.
```

### flemish-energy-decree-2010 p-0307b6c0903f1b4851a35497 (context by lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e)

```text
§1. Kortingsbonnen als vermeld in artikel 6.4.1/4 die voorafgaand aan de inwerkingtreding van het besluit van de Vlaamse Regering van 4 maart 2025 tot wijziging van het Energiebesluit van 19 november 2010, wat betreft de premie voor de aankoop of verhuur van energiezuinige huishoudtoestellen, vermeld in artikel 6.4.1/4 van het voormelde besluit en wat betreft de verbouwlening, vermeld in artikel 7.9.2/0/7 e.v. van het voormelde besluit werden uitgegeven behouden hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze werden uitgeven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8486f8462bd69beb9967c27f (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
";
2° in het vierde lid wordt de zinsnede "of een lucht-waterwarmtepomp" vervangen door de zinsnede ", een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 21, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6ce5dd2390983c235d4ca200 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7; excerpt; retrieve the complete passage with source.passages)

```text
Art. 22. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/2 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/2. § 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data.
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar. In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht. De elektriciteitsdistributienetbeheerder voert een administratieve controle uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. Het VEKA voert steekproefsgewijs inhoudelijke en technische controles uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. De elektriciteitsdistributienetbeheerder houdt bij het verdere 
[... 5788 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1a60af34109104b553abeeed (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
§ 4. De beheerder van het plaatselijk vervoernet van elektriciteit verleent aan investeerders in andere gebouwen dan woningen, wooneenheden, woongebouwen of collectieve woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit of die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn plaatselijk vervoernet van elektriciteit, investeringssteun voor energiebesparende werkzaamheden in de gebouwen in kwestie, als die gebouwen in het Vlaamse Gewest liggen.
De investeringssteun kan alleen worden toegekend als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie, als de investering een terugverdientermijn heeft die langer is dan twee jaar en als de investering ook daadwerkelijk is uitgevoerd.
```

### flemish-energy-decree-2010 p-5f2f75c60ef4b257fa83f0a1 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
...
```

### flemish-energy-decree-2010 p-00af2ccf78e3347a516ed916 (cited by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste
van de twee data.
```

### flemish-energy-decree-2010 p-1a0a3b769c70f93de90eae32 (context by lk-6151b72a-c291-41ba-99b0-febad2804ce7)

```text
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premie-activatie als vermeld in het tweede lid, minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie, vermeld in het eerste lid, wordt geactiveerd zodra de investeerder de aanvraag indient en voordat de investering, vermeld in het eerste lid, is uitgevoerd. Om in aanmerking te komen voor de premie, moet de investeerder bij de activatie van de premie een uitgevoerde energiestudie of energieaudit voorleggen. De elektriciteitsdistributienetbeheerder kan een administratieve controle uitvoeren op de energiestudies of de energieaudits die bij een premie-activatie zijn gevoegd. Het VEKA voert na de premie-activatie inhoudelijke en technische controles uit op de premievoorwaarden en op de energiestudies of de energieaudits die bij de premie-activatie zijn gevoegd. Het VEKA beslist, na ontvangst van het ontvankelijke aanvraagdossier, of de investeerder in aanmerking kan komen voor de premie en brengt de aanvrager hiervan op de hoogte.
De aanvraag tot uitbetaling van de premie wordt ingediend nadat de investering is uitgevoerd. Bij de aanvraag tot uitbetaling van de premie worden facturen als bewijs van uitvoering van de investering door de aanvrager ingediend. Enkel investeringen die volledig worden uitgevoerd na de datum van de goedkeuring van de premie-activatie door het VEKA komen in aanmerking voor een definitieve toekenning van de premie. Investeringen in warmte-krachtkoppeling komen niet in aanmerking.
De premie, vermeld in het eerste lid, wordt berekend als een percentage van de meerkosten van de investering ten opzichte van de standaardinvestering. Bij een vervangingsinvestering wordt het louter vervangen van de bestaande situatie gezien als de standaardinvestering, en bedragen de meerkosten de extra kosten die gemaakt worden om meer energiebesparing te realiseren of energie-efficiëntie te verhogen ten opzichte van een standaard vervanging. Bij een nieuwe installatie wordt de volledige investering beschouwd als meerkosten. De premie, vermeld in het eerste lid, is afhankelijk van de berekende interne rentevoet van de maatregel in de energiestudie of energieaudit. Het steunpercentage bedraagt (13 - IRR) * 20 % van de meerkost van de investering, waar 0% steun wordt gegeven bij een investering met een IRR van 13% of hoger en maximaal 60% steun wordt gegeven bij een IRR van 10% of lager. De premie, vermeld in het eerste lid, bedraagt maximaal 100.000 euro per investering met een maximaal cumulatief plafond van 100.000 euro voor drie opeenvolgende belastingjaren per eindafnemer. Als na controle blijkt dat de IRR of de meerkosten verkeerd zijn berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde IRR of de meerkosten. Als na controle blijkt dat de interne rentevoet groter is dan of gelijk is aan 13%, wordt de premie tot 0 euro teruggebracht. De tijd tussen de goedkeuring van de premie-activatie door het VEKA en de aanvraag tot uitbetaling van de premie mag maximaal twee jaar bedragen. Bij een langere tijd tussen de goedkeuring van de premie-activatie door het VEKAen de aanvraag tot uitbetaling van de premie wordt de premie tot nul euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de interne rentevoet en de finale energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-b9cd39c7cb6bbdc5f7bddb17 (context by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
premieaanvragen tot en met 31 december 2025 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het eerste lid worden aan bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid, van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 7°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning en die in het Vlaamse Gewest liggen:
1° een premie van 660 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water. De premie wordt beperkt tot 3300 euro per premiewoning of nieuwe premiewoning en begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw;
2° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste geothermische warmtepomp, volgens de volgende criteria:
criterium premie
/ 6400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 9600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 3600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 5400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
/ 480 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 720 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning of nieuwe premiewoning voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
premieaanvragen tot en met 31 december 2025 360 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning of nieuwe premiewoning van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 540 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c0daac3fe1c0bba65b42e340 (cited by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp,een lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp.
In afwijking van het eerste lid, 3°, zijn volgende premiebedragen en premievoorwaarden van toepassing voor investeringen met eindfactuur tot en met 31 december 2021:
1° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 1500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 1800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het derde lid, 1°, zijn volgende premiebedragen en premievoorwaarden van toepassing voor investeringen met eindfactuur tot en met 31 december 2021 voor bewoners, vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid, van het Besluit Vlaamse Codex Wonen van 2021, en de verhuurders, vermeld in artikel 5.186, eerste lid, 7°, van het Besluit Vlaamse Codex Wonen van 2021:
1° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
/ 1800 euro begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of plaatsing in een premiewoning of nieuwe premiewoning gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 31 december 2025 3600 euro begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
In afwijking van het eerste lid, 5° en het tweede lid, 5°, moet de nieuw geplaatste warmtepompboiler niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen voor investeringen met eindfacturen tot en met 31 december 2020.
In het geval van een nieuwe gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler in een woongebouw worden de in het eerste en vierde lid van dit artikel vermelde maximumpremies toegekend per wooneenheid of niet-residentiële eenheid in het woongebouw die gebruik maken van deze gemeenschappelijke zonneboiler, warmtepomp of warmtepompboiler en per wooneenheid of niet-residentiële eenheid begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw, die betrekking hebben op de wooneenheid of niet-residentiële eenheid in het woongebouw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste en tweede lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in dit artikel, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-d138e31253dc5e1ef661247a (context by lk-676edbe6-cd0f-418c-8688-1902333a20ba)

```text
Art. 11.[1 In artikel 6.4.1/1/1 van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt een punt 3/1° ingevoegd dat luidt als volgt:
"3/1° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste hybride lucht-waterwarmtepomp, volgens de volgende criteria:
datum eindfactuur criterium premie
Tot en met 31 december 2021 / 800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 960 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 1600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 / 2000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 2400 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 / 1500 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 31 december 2025 1800 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 vervanging elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen tot en met 31 december 2025 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
";
2° in het tweede lid wordt een punt 3/1° ingevoegd dat luidt als volgt:
"3/1° een premie per premiewoning of nieuwe premiewoning, voor een door een aannemer nieuw geplaatste hybride lucht-waterwarmtepomp, volgens de volgende criteria:
datum eindfactuur criterium premie
Tot en met 31 december 2021 / 960 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Tot en met 31 december 2021 vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning, voor premieaanvragen tot en met 31 december 2025 1920 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2022 tot en met 31 december 2023 / 3200 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
```

### fire-safety-royal-decree-1994 p-78eef66e950c559626319777 (context by lk-77c74e56-3bb9-49bc-8cb1-6f820de55c28, lk-7cfa99fa-5385-4a54-b2d1-ecf3f890ce35)

```text
- bevindt de onderrand van de onderste verluchtingsopening zich op minder dan 30 cm van het laagste punt van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de bovenste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen neerwaartse helling hebben.
- als de brandstof zwaarder is dan lucht:
- bevindt de bovenrand van de bovenste verluchtingsopening zich op minder dan 30 cm van het hoogste punt van het stooklokaal;
- bevindt de onderrand van de onderste verluchtingsopening zich gelijk met de vloer van het stooklokaal;
- mag het kanaal of het kanaalstelsel van de onderste verluchtingsopening die het stooklokaal met de buitenlucht verbindt, geen opwaartse helling hebben;
- mogen de vloeren van de lokalen die aan het stooklokaal grenzen en daarmee in verbinding staan, zich niet op een lager peil dan dat van de vloer van het stooklokaal bevinden.
De verluchtingsopeningen mogen uitgerust worden met gemotoriseerde verluchtingskleppen.
4.5.2.3 De automatische uitschakeling van de energietoevoer en de opening van de eventuele gemotoriseerde verluchtingskleppen wordt als volgt bevolen:
- automatisch bij de detectie van een gaslek in het stooklokaal ;
- automatisch bij de detectie van een brand in het stooklokaal;
- automatisch bij een defect aan de energiebron, de voeding of de bediening (toestel met positieve veiligheid).
4.5.2.4 Bovendien, moet het mogelijk zijn om de energietoevoer (elektrisch en brandstof) manueel uit te schakelen via een bediening gelegen buiten het stooklokaal.
De manuele uitschakeling van de brandstoftoevoer wordt verzekerd door een handmatig bediende sectioneerkraan voorzien in de gastoevoer naar de stookafdeling, zodat de gastoevoer van buiten de stookafdeling, op een bereikbare plaats buiten het gebouw of een ruimte binnen het gebouw waartoe men toegang heeft zonder sleutel, op een afstand van maximum 20 van de stookafdeling, zonder hulpmiddelen kan worden bediend in geval van nood.
De kraan van de gasmeter of tussengasmeter kan de functie van deze sectioneerkraan vervullen indien aan bovenstaande voorwaarden voldaan is.
4.6 Brandstofopslagruimtes
4.6.1 Toegelaten uitrustingen
Alleen de volgende uitrustingen zijn toegelaten in de brandstofopslagruimtes:
- uitrustingen voor de opslag of het vervoer van brandstoffen;
- taakgerichte uitrustingen, zoals kunstlicht en gasmeter, en de veiligheidsuitrustingen, zoals de brandbestrijdingsmiddelen, die enkel de stookafdeling bedienen;
```

### royal-decree-2014-02-11 p-f912da2f754f71af75f9143b (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 15. De meldingsplichtige aannemer moet zich ervan vergewissen dat de opdrachtgever, de vertegenwoordiger van het openbaar bestuur bij een overheidsopdracht, de bouwdirectie belast met het ontwerp, de bouwdirectie belast met de controle op de uitvoering en de coördinator inzake veiligheid en gezondheid in het bezit zijn van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient hij er hun een te bezorgen of contractueel te bepalen dat hij de registratie zal uitvoeren via een andere automatische registratiewijze.
```

### royal-decree-2014-02-11 p-2e8ae3f48a88e0b23afd6aae (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 16. Elke in artikel 31sexies, § 2, van voornoemde wet van 4 augustus 1996 bedoelde persoon dient zijn medecontractant contractueel te informeren over de soorten registratiemiddelen bedoeld in artikel 3, die op de arbeidsplaats kunnen worden gebruikt. Het op de arbeidsplaats gebruikte registratieapparaat dient het mogelijk te maken te registreren via een van de in artikel 3, 1°, 2°, 4° en 5° bedoelde middelen. Het mag ook de registratie mogelijk maken via het in artikel 3, 3° bedoelde middel.
HOOFDSTUK 5. - Uitvoering van artikel 31septies, derde lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### royal-decree-2014-02-11 p-6308b1783fcaa4e9c3dc3a29 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 17. Er wordt door de Rijksdienst voor Sociale Zekerheid een beveiligde elektronische applicatie ter beschikking gesteld op de portaalsite van de sociale zekerheid om :
1° de in artikel 31bis, § 1, eerste lid, 1°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van hun eigen werknemers te raadplegen;
2° de in artikel 31bis, § 1, eerste lid, 2° en 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de hen betreffende sociale persoonsgegevens te raadplegen;
3° de in artikel 31bis, § 1, eerste lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
4° de in artikel 31septies, derde lid, 3°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen;
5° de in artikel 31septies, derde lid, 4° tot 6°, van voornoemde wet van 4 augustus 1996 bedoelde personen in staat te stellen de sociale persoonsgegevens van de op de arbeidsplaats aanwezige personen te raadplegen.
Het gebruik van die applicatie gebeurt met naleving hetzij van het gebruikersreglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door ondernemingen en hun lasthebbers, hetzij van het gebruikers reglement voor de toegang tot en het gebruik van het informaticasysteem van de federale overheid en de openbare instellingen van sociale zekerheid door burgers en hun lasthebbers.
HOOFDSTUK 6. - Slotbepalingen
```

### welfare-act-1996 p-0a8f45901d2b6dd94223209b (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
§ 3. [3 Na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]3, bepaalt de Koning, bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaraan het registratiesysteem moet beantwoorden inzonderheid :
1° de eigenschappen van het systeem;
2° de nadere regels betreffende het bijhouden van het systeem;
3° de inlichtingen die het systeem moet bevatten betreffende de op te nemen gegevens;
4° de nadere regels voor het doorsturen van de gegevens, inzonderheid het tijdstip van doorsturen;
5° de verschillende registratiemiddelen en hun technische specificaties die toegelaten zijn om zich te registreren;
6° welke gegevens niet moeten geregistreerd worden indien ze reeds op elektronische wijze elders beschikbaar zijn voor de overheid en gebruikt kunnen worden in het kader van deze wet.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 8, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2018-12-21/49, art. 53, 037; Inwerkingtreding : 01-10-2018>
(3)<W 2022-12-26/33, art. 6, 044; Inwerkingtreding : 25-02-2023>
(4)<W 2026-05-30/01, art. 124, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-08e7192b9c52777d0f568d10 (cited by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31quater.[1 § 1. De bouwdirectie belast met de uitvoering stelt het registratiesysteem ter beschikking van de aannemers waarop zij een beroep doet, tenzij er onderling werd overeengekomen dat de aannemer een andere gelijkwaardige registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toepast.
Elke aannemer op wie de bouwdirectie belast met de uitvoering een beroep doet is ertoe gehouden het door deze bouwdirectie belast met de uitvoering ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een aannemer bedoeld in het tweede lid een beroep doet is ertoe gehouden het hem door de aannemer ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
Elke onderaannemer op wie een onderaannemer bedoeld in het derde lid of op wie elke volgende onderaannemer een beroep doet is ertoe gehouden het hem door de onderaannemer waarmee hij een overeenkomst heeft gesloten ter beschikking gestelde registratiesysteem te gebruiken en het ter beschikking te stellen van de onderaannemers waarop hij een beroep doet, of de registratiewijze bedoeld in artikel 31ter, § 1, eerste lid, 2°, toe te passen.
§ 2. [3 De in paragraaf 1 bedoelde personen zijn verantwoordelijk voor de levering, de plaatsing en de goede werking van het registratieapparaat op de tijdelijke of mobiele bouwplaats.]3
[3 ...]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2, de maatregelen bedoeld in deze paragraaf nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 9, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 7, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 125, 051; Inwerkingtreding : 01-01-2027>
```

### welfare-act-1996 p-d8919dc1c0c81555db9cadb4 (context by lk-79d6267b-5dee-412a-9b15-7b8944f007d2)

```text
Art. 31quinquies.[1 Elke aannemer en elke onderaannemer zorgt er voor dat de in artikel 31ter, § 2, eerste lid, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en [3 onmiddellijk worden]3 doorgestuurd naar de gegevensbank.
Elke aannemer of onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
[3 Elke aannemer en elke onderaannemer neemt de nodige maatregelen opdat elke persoon die in zijn opdracht de tijdelijke of mobiele bouwplaats betreedt, zich kan registreren, vooraleer deze bouwplaats te betreden of te verlaten.]3
De Koning kan, [2 na advies van de Gegevensbeschermingsautoriteit, overeenkomstig artikel 36, lid 4, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG en de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens]2 en bij een besluit vastgesteld na overleg in de Ministerraad, de maatregelen bedoeld in het tweede lid nader bepalen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 10, 026; Inwerkingtreding : 01-04-2014>
(2)<W 2022-12-26/33, art. 8, 044; Inwerkingtreding : 25-02-2023>
(3)<W 2026-05-30/01, art. 126, 051; Inwerkingtreding : 01-01-2027>
```

