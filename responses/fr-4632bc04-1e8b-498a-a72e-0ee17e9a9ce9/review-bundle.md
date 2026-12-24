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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-0390e07c-5232-4cca-9e3f-e27be4a882da

- inputSha256: `319a1a68c16060afb1b407bc9ac3c7dd002c06a8dd98881520bdd20eb39c4af0`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-78768a8689465dd99a200a69 (context), flemish-heritage-decree-2013/p-fa4777b5085532e6885425d3 (cited), flemish-heritage-decree-2013/p-1ec706e0c4d6ad30dbc56401 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0390e07c-5232-4cca-9e3f-e27be4a882da","kind":"obligation","title":"Intrusive archaeological preliminary investigation: approved method","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-fa4777b5085532e6885425d3","versionId":"1349472","versionStart":"2019-04-01","quote":"Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk."}],"actor":{"text":"Person carrying out intrusive archaeological preliminary investigation","evidenceIds":["e1"]},"action":{"text":"Follow the proposed execution method in the authorisation application, applicable agency or recognised municipality conditions and code of good practice.","evidenceIds":["e1"]},"limitations":["Unreviewed research from archived Art. 5.4.7; version 1349472 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2

- inputSha256: `6d43f545b157e70347a6012e0e9914bb2fe360715d4659eab5a57a88ab3f4c6f`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (cited), mvp-contractor-information-sheet/p-6d43f853bcb9d9c7fe0c44c9 (cited), mvp-contractor-information-sheet/p-617bd647639864e56b3e205a (cited), mvp-contractor-information-sheet/p-dac76564cedcc262e0f06524 (context), mvp-contractor-information-sheet/p-5ab7db4e0789ee47e0ddde69 (cited), mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2","kind":"obligation","title":"Mijn VerbouwPremie contractor information sheet (published 1 June 2026): for most categories of works the contractor fills in a contractor certificate after the works and hands it to the customer; the certificate is filled in by the contractor who carries out the works, which may be a subcontractor; other proof such as product labels or reports is the customer's responsibility, and the certificates are required only for a premium application, not for a renovation loan application","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven."},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar"},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn."},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL."},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-9cfea8d849d31da31e8a450b","quote":"Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-617bd647639864e56b3e205a","quote":"aannemersattest i.v.m. plaatsing nieuwe isolatie3:"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-6d43f853bcb9d9c7fe0c44c9","quote":"aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:"}],"actor":{"text":"The contractor who carries out the works, which may be a subcontractor.","evidenceIds":["e3"]},"action":{"text":"After the works, fills in the contractor certificate for the category of works and gives it to the customer, who adds it to the premium application.","evidenceIds":["e1","e5"]},"conditions":[{"text":"Certificate forms are listed per category, among others roof or attic floor insulation, outer wall insulation, basement or floor insulation and new windows and doors.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Other proof (labels, reports) is the customer's responsibility; the contractor may support the customer.","evidenceIds":["e2"]}],"exceptions":[{"text":"The certificates marked with footnote 3 are required only for a Mijn VerbouwPremie application, not for a Mijn VerbouwLening application.","evidenceIds":["e4"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The sheet links to separate certificate forms by URL. Follow-up 10 December 2026: the forms for roof, floor and outer-wall insulation, heat pumps (residential and non-residential), heat pump boilers, asbestos roof removal, windows and doors and solar water heaters are archived (mvp-contractor-certificate-*, separate propositions); they were not compared with the sheet's links.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-42c30640-9b6a-449e-963c-26a169f598cd

- inputSha256: `5e59ae8d8e4662e8a9a753a34c3b3e1e07314c0f60c55d599b9fdc39b09ce96b`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-1fa3d34a6c0cf57977360e8d (context), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (cited), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42c30640-9b6a-449e-963c-26a169f598cd","kind":"obligation","title":"Protected property listed works: permission or prior notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit"},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt"},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen"},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"tenzij ze zijn vrijgesteld in een beheersplan"},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd"},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-d0b4bff087e168931329fbce","versionId":"1501691","versionStart":"2024-06-01","quote":"is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;"},{"id":"e8","sourceId":"flemish-heritage-decree-2013","passageId":"p-d0b4bff087e168931329fbce","versionId":"1501691","versionStart":"2024-06-01","quote":"Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:"},{"id":"e9","sourceId":"flemish-heritage-decree-2013","passageId":"p-d0b4bff087e168931329fbce","versionId":"1501691","versionStart":"2024-06-01","quote":"is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;"}],"actor":{"text":"Persons proposing listed or protection-decision works on protected property","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Obtain heritage authorisation or, for acts in protected town or village views, make prior notification to the municipality when the specified other permits are not required.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Listed or protection-decision acts for which neither an environmental permit nor any of the specified forest or nature authorisations is required.","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Exemption in a management plan approved under article 8.1.1.","evidenceIds":["e4","e6"]},{"text":"Article 6.4.5: for cultural goods and heritage elements immovable by destination in a protected monument that are also protected as a masterpiece, article 6.4.4 permission or advice is not required for acts on those goods; permission to move them remains required.","evidenceIds":["e7","e8","e9"]}],"limitations":["Unreviewed research from archived Art. 6.4.4; version 1546587 (2026-07-23T00:00:00 to ?); batch P1-015 package rq-b393637ee9b3060dd9c6dd5e9594f0bd. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-47456ae6-6bf0-4a48-90cd-ce4974ee86a6

- inputSha256: `49d159faae96d821ddcdca4b4513aa1e3278301e6081260eb13fde55afbaf5c2`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-e4c3a4f87020307858e646a3 (cited), mvp-contractor-information-sheet/p-e9aeaad294d0285faeac63b4 (cited), mvp-contractor-information-sheet/p-da2df13f6fb33d3ddcd407e3 (cited), mvp-contractor-information-sheet/p-9cfea8d849d31da31e8a450b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47456ae6-6bf0-4a48-90cd-ce4974ee86a6","kind":"obligation","title":"Mijn VerbouwPremie / Mijn VerbouwLening contractor information sheet (published 1 June 2026): a quote supporting a customer's application must state the contractor's address, company data and VAT number, the quote number and date, the site address and customer contact data, prices excluding and including VAT, the technical and energy properties of the materials or appliance and, for roof, outer wall, floor, windows and doors, the areas to be renovated; costs are split per category of works and, as far as possible, per sub-work, with insulation, glazing and asbestos removal separate from other renovation work","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Offertes zijn nodig om"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"een aanvraag Mijn VerbouwPremie te ondersteunen als de facturen niet voldoende gedetailleerd zijn."},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Welke informatie moet verplicht op de offerte staan?"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"uw adres- en bedrijfsgegevens en btw-nummer"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"offertenummer en -datum"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"werfadres en (contact)gegevens van uw klant(en)"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"prijzen excl. en incl. btw"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"de technische en energetische eigenschappen van de te gebruiken materialen (bv. isolatie) en/of van het te plaatsen"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"de oppervlakte(n) van de te renoveren constructies (bij dak, buitenmuur, vloer, ramen en deuren)"},{"id":"e10","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Betreft de offerte meerdere categorieën van werken, splits de kosten dan op per categorie van werken."},{"id":"e11","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en"},{"id":"e12","sourceId":"mvp-contractor-information-sheet","passageId":"p-e9aeaad294d0285faeac63b4","quote":"een Mijn VerbouwLening aan te vragen"},{"id":"e13","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"werfinrichting -gebruik van containers, stellingen en hoogtewerkers"},{"id":"e14","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"parkeerverbod"},{"id":"e15","sourceId":"mvp-contractor-information-sheet","passageId":"p-e4c3a4f87020307858e646a3","quote":"Dit informatieblad maakt u wegwijs in de"},{"id":"e16","sourceId":"mvp-contractor-information-sheet","passageId":"p-da2df13f6fb33d3ddcd407e3","quote":"door de aannemer (aan 6% btw) te huren materiaal om de werken uit te voeren"}],"actor":{"text":"The contractor whose customer applies for Mijn VerbouwLening or Mijn VerbouwPremie.","evidenceIds":["e15"]},"action":{"text":"Issues a quote that states the mandatory items the sheet lists.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"A quote is needed to apply for Mijn VerbouwLening, and to support a Mijn VerbouwPremie application where the invoices are not detailed enough.","evidenceIds":["e1","e2","e12"]},{"text":"Where several categories of works are in one quote, costs are split per category; within a category, as far as possible per sub-work, and insulation, glazing or asbestos removal costs are split from other renovation work.","evidenceIds":["e10","e11"]},{"text":"Site set-up (containers, scaffolding, aerial work platforms), equipment the contractor hires (at 6 % VAT) to carry out the works and parking bans are named as possibly eligible costs to be stated separately.","evidenceIds":["e13","e16","e14"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The list is the agency's description of what a quote 'must' contain for the application to be handled; it is not a statutory content rule for quotes in general (general invoice and consumer rules are elsewhere and were not read).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4

- inputSha256: `e93805a854cdffe7af36efde92e1af51fc382fa367275feb1ac1cb75f270aa7b`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-59d8f5a76b1ccc8e8ee6c2ca (context), flemish-heritage-decree-2013/p-969d98eb88b14458c4603427 (cited), flemish-heritage-decree-2013/p-c346ea6f00868d0223edb87c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4","kind":"prohibition","title":"Archaeological investigation or artefact recovery authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-969d98eb88b14458c4603427","versionId":"1349464","versionStart":"2019-04-01","quote":"Het is verboden zonder toelating van het agentschap of in voorkomend geval van de erkende onroerenderfgoedgemeente een archeologisch vooronderzoek met ingreep in de bodem, een archeologische opgraving of graafwerken uit te voeren met de bedoeling archeologische sites op te sporen en vrij te leggen of archeologische artefacten uit hun originele context te verwijderen."}],"actor":{"text":"Person carrying out intrusive archaeological investigation, excavation or specified digging","evidenceIds":["e1"]},"action":{"text":"Obtain authorisation from the agency or recognised heritage municipality as applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Archaeological purpose described in the provision; not a blanket rule for all construction digging.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Art. 5.1.3; version 1349464 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-496e5b3c-98a7-422e-bb49-086c469c521a

- inputSha256: `7b6af4a47f36e98002a3a12b348c5b864243a2825531cdbb93711406f5501b23`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-496e5b3c-98a7-422e-bb49-086c469c521a","kind":"obligation","title":"Ministerial decree of 25 February 2026 art. 2, 1°, g)–i), items 1–9: heat-pump quality validation and partial application-file data requirements under Energiebesluit art. 6.4.1/1/1","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"bevatten samen minstens:"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"1) de datum waarop de warmtepomp werd geplaatst;"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"3) de soort, het merk en het type van de geplaatste warmtepomp;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"4) het thermisch vermogen van de geplaatste warmtepomp;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen"},{"sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:","id":"e17"}],"actor":{"text":"The contractor who fills in and signs the certificate, together with the applicant (application form, invoices and other proof).","evidenceIds":["e3"]},"action":{"text":"For the specified premium route, the application form, contractor's signed certificate, invoices and other proof together contain items 1–9: installation date, costs, kind/brand/type, thermal power, applicable electric compressor or gas input power, sole-central-heating declaration for air-to-water, applicable label or efficiency proof, and validator certification number. This is a partial checklist, not all dossier requirements.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Validator of the installation quality: certificate of competence under art. 8.5.1, § 1, 6° of the Energiebesluit for air-to-water, hybrid and air-to-air heat pumps; 6° or 7° for ground-source heat pumps.","evidenceIds":["e1","e2"]},{"text":"The certificates of competence of art. 8.5.1, § 1 of the Energiebesluit are voluntary; 6° covers installing heat pumps other than shallow geothermal systems and 7° heat recovery by shallow geothermal systems.","evidenceIds":["e14","e15","e16"]},{"text":"Applies to the specific energy-premium route under art. 6.4.1/1/1 and the heat pumps covered by art. 2, 1°; not a universal obligation for every installation, housing scheme or customer. Applicant eligibility and date must be determined separately.","evidenceIds":["e17","e1","e2","e3","e14"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Items 10) to 16) of the list (technical sheet for air-to-air units, sole-heating and 55 °C declarations, replacement of electric resistance heating, areas without a gas network, validator certificate declaration, refrigerant) are in the following passage p-64acc00a6cb6cabdeb957933, outside this batch; they were read for context but not cited. Follow-up 10 December 2026: art. 8.5.1, § 1 of the Energiebesluit (flemish-energy-decree-2010, version from 8 January 2026) is quoted for what 6° and 7° cover; how the certificates are issued (§§ 2 to 7, seven-year validity) was read but not turned into claims.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","Art. 2 items 10–16 are separate requirements; cross-check existing lk-99bd0fe1-42a0-466c-849c-52d017d18fbd and lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1 before representing a complete checklist. The housing-premium route requires separate review; no general certification mandate."]}
```

## lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72

- inputSha256: `5d4ad55aa8a1b8bd11246ae2091cb4ba05776552e6b000287e9087eaadeea500`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-5851df158ca50db84d3e2603 (context), flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (cited), flemish-heritage-decree-2013/p-c935197ffa0a20ffb6494412 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72","kind":"obligation","title":"Deferred intrusive preliminary investigation: note notification","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-5f334df279dbd3f3f7469f33","versionId":"1349480","versionStart":"2019-04-01","quote":"Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Notify agency or recognised heritage municipality of the note after completion of intrusive preliminary investigation.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For parcels in multiple municipalities notify agency.","evidenceIds":["e1","e2"]}],"timing":[{"text":"After completion.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.16; version 1349480 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-662d19409f7ba5adf5b9fa4c7367f369. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination."]}
```

## lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1

- inputSha256: `a4b3ff5ff2c858829969fb639e7f8e004ba3842985cf1ea239a66a2c62d098bd`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (cited), mvp-technical-ministerial-decree-2026/p-d2ce736bf1a1c320abb08c75 (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (context), eu-space-heater-energy-labelling-regulation-811-2013/p-2928962c9debe07e05ffe779 (context), eu-space-heater-energy-labelling-regulation-811-2013/p-4ae78f30e0408e3636616760 (cited), eu-space-heater-energy-labelling-regulation-811-2013/p-6b0036df3de498e8edde146c (context), eu-space-heater-energy-labelling-regulation-811-2013/p-991d66d7a7de8d4b036dfd58 (context), eu-space-heater-energy-labelling-regulation-811-2013/p-7797db7034d65a09fb7ba485 (cited), eu-space-heater-energy-labelling-regulation-811-2013/p-a9dbe9bec59dbc1b5ab3a622 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1","kind":"threshold","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), art. 2, 1°, a)-f) and annex 1 (from 1 March 2026): for the energy premium an air-to-water heat pump is the only central heating of the dwelling or building; a hybrid air-to-water heat pump combines a new electric air-to-water heat pump with a new or existing gas condensing boiler on the same emitters and a common control; an air-to-air heat pump may not be used for active cooling (a cooling function must be irreversibly disabled; software limits do not count) unless it is the only central heating and the building is fully fossil-free on the application date; heat pumps meet the annex 1 minimum per output class (ground-source label A++ up to 70 kW and 150 % ≤ ηs above; air-to-water label A+ up to 70 kW and 123 % ≤ ηs above; air-to-air label A+ up to 12 kW and 137 % ≤ ηs above, or 160 % without a combined label; hybrid package 110 % ≤ ηs) and heat is emitted at no more than 55 °C","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling"},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;"},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is"},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"volledig fossielvrij is op de datum van de premieaanvraag;"},{"id":"e7","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;"},{"id":"e8","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;"},{"id":"e9","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"2. Lucht/water A+ A+ 123% <= Ns*"},{"id":"e10","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"3. Lucht/lucht A+ 137% <= Ns**"},{"id":"e11","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***"},{"id":"e12","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns"},{"id":"e13","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie."},{"id":"e14","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:"},{"id":"e15","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"Minimaal Europees productlabel voor"},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW"},{"id":"e17","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"1.Geothermisch A++ A++ 150% <= Ns*"},{"id":"e18","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-4ae78f30e0408e3636616760","quote":"ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW"},{"id":"e19","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-7797db7034d65a09fb7ba485","quote":"Seizoensgebonden energie-efficiëntieklasse voor ruimteverwarming van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen"},{"id":"e20","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-7797db7034d65a09fb7ba485","quote":"A++ | 150 ≤ ηs < 175"},{"id":"e21","sourceId":"eu-space-heater-energy-labelling-regulation-811-2013","passageId":"p-7797db7034d65a09fb7ba485","quote":"A+ | 123 ≤ ηs < 150"}],"actor":{"text":"The heat pump for which a Mijn VerbouwPremie energy premium under art. 6.4.1/1/1 of the Energiebesluit is requested (in practice its installer and the applicant).","evidenceIds":["e14"]},"action":{"text":"Meets the technical requirements of art. 2, 1°: sole central heating (air-to-water), the hybrid configuration, no active cooling for air-to-air units except as sole central heating in a fossil-free building, annex 1 minimum efficiency and a maximum emission temperature of 55 °C.","evidenceIds":["e1","e2","e3","e5","e7","e8"]},"conditions":[{"text":"Irreversible disabling of cooling can only be shown by 'reversible' not being a product option or the unit being non-reversible as standard; software or other temporary limits do not count.","evidenceIds":["e3","e4"]},{"text":"The exception for active cooling requires the air-to-air heat pump to be the sole central heating and the building to be fully fossil-free on the premium application date.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Annex 1 minimum European label or seasonal space-heating efficiency, by heat pump output (columns ≤ 12 kW, > 12 kW and ≤ 70 kW, > 70 kW): ground-source A++, A++, 150 % ≤ ηs; air-to-water A+, A+, 123 % ≤ ηs; air-to-air A+ up to 12 kW and 137 % ≤ ηs above (the row shows one label and two efficiency cells), or 160 % ≤ ηs where no EU label for the outdoor/indoor combination exists; hybrid air-to-water package 110 % ≤ ηs in every column, solar thermal not counted. Maximum emission temperature 55 °C.","evidenceIds":["e8","e9","e10","e11","e12","e13","e15","e16","e17"]},{"text":"Context from Regulation (EU) No 811/2013 as published: its labels cover space heaters and packages up to 70 kW, and for low-temperature heat pumps class A+ starts at ηs 123 % and A++ at 150 %, the values the > 70 kW column uses for air-to-water and ground-source heat pumps.","evidenceIds":["e18","e19","e20","e21"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Follow-up 10 December 2026: the table header and row 1 (passage p-ecff76706f78f9991acda914) were read. The columns are heat pump output classes (≤ 12 kW, > 12 kW and ≤ 70 kW, > 70 kW), not building types; the earlier reading of 123 % and 137 % as general minima was corrected to label requirements up to 70 kW (12 kW for air-to-air units) and efficiency requirements above. The air-to-air row is read from the extraction's cell order. Regulation 811/2013 (eu-space-heater-energy-labelling-regulation-811-2013) is archived as published; its amendments and the label rules for air-to-air units (Regulation 626/2011, not archived) were not checked.","The premium amounts and the categories of applicants are in art. 6.4.1/1/1 of the Energiebesluit (flemish-energy-decree-2010); they are not part of this proposition.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9

- inputSha256: `9233af993b1917d5792af7a429a8e8970deb80dc3bcb816d87a597af5b195da0`
- dependencyDigests: `{}`
- passages: mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (cited), mvp-technical-ministerial-decree-2026/p-dc7c9fee2e9b01a0c8fd64f6 (cited), mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9","kind":"amendment","title":"Ministerial decree of 25 February 2026 (Mijn VerbouwPremie), arts. 7 to 9 and preamble: the decree enters into force on 1 March 2026 (art. 9) and repeals the ministerial decree of 26 June 2025 on the rules and technical requirements of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 and 6.4.1/5/1 of the Energiebesluit (art. 7), whose provisions remain applicable to premium applications made before 1 March 2026 (art. 8); the preamble explains that the government decree of 19 December 2025 applies to applications from 1 March 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten"},{"id":"e2","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026."},{"id":"e3","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-dc7c9fee2e9b01a0c8fd64f6","versionId":"1539774","quote":"van toepassing zijn op aanvragen vanaf 1 maart 2026."},{"id":"e4","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-dc7c9fee2e9b01a0c8fd64f6","versionId":"1539774","quote":"Bijgevolg moet dit ministerieel besluit in werking treden op 1 maart 2026 en voorafgaand gepubliceerd worden."},{"id":"e5","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven."},{"id":"e6","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-2c44e5eada698716c7a4b1b3","versionId":"1539783","versionStart":"2026-03-01","quote":"Dit besluit treedt in werking op 1 maart 2026."}],"actor":{"text":"Applicants for the Mijn VerbouwPremie energy premium (and the agency deciding on them).","evidenceIds":["e2"]},"action":{"text":"Applications made before 1 March 2026 keep the technical rules of the ministerial decree of 26 June 2025; applications from 1 March 2026 fall under this decree.","evidenceIds":["e1","e2","e3","e5"]},"timing":[{"text":"Cut-off: the date of the premium application, 1 March 2026; the decree is meant to enter into force on 1 March 2026.","evidenceIds":["e2","e3","e4"]},{"text":"Art. 9: the decree enters into force on 1 March 2026; art. 7 repeals the ministerial decree of 26 June 2025 from that date.","evidenceIds":["e5","e6"]}],"limitations":["Source: Flemish ministerial decree of 25 February 2026 on the rules and technical requirements under the Energiebesluit of 19 November 2010 and art. 5.189 of the Besluit Vlaamse Codex Wonen van 2021 (Mijn VerbouwPremie), Codex Vlaanderen open data, as archived (SHA-256 905c71fa…0e0436); Codex dates the cited article versions from 1 March 2026 with no end date. The authentic Belgian Official Gazette text and any later amendment were not verified.","Follow-up 10 December 2026: the repeal article (art. 7) and the entry-into-force article (art. 9) are now cited. The ministerial decree of 26 June 2025 is archived as flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 (Gazette text): its art. 6 repealed the ministerial decree of 20 May 2022, its art. 7 kept that decree for applications made before 1 July 2025 and its art. 8 put it in force on 1 July 2025. The 2026 decree does not repeal the ministerial decree of 28 June 2022 under the Besluit Vlaamse Codex Wonen (see lk-35558040). Art. 5 (the Flemish Energy and Climate Agency may set interpretation guidelines for the technical requirements) was read and not turned into a proposition.","For a contractor this means the certificate content and technical rules that apply depend on the customer's application date, not on the date of the works.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-c9cb0632-ec43-47af-bb9a-64318653bf61

- inputSha256: `0f248730115290d10a97dacc8a4959346b85fdb6ee013d63336386415a2a37d6`
- dependencyDigests: `{}`
- passages: mvp-contractor-information-sheet/p-24d9ab76b87a7c7c2a095898 (context), mvp-contractor-information-sheet/p-17a9caa4c2727b2d91e48879 (cited), mvp-contractor-information-sheet/p-ff0e18942ace00ab83b606d5 (context), mvp-contractor-information-sheet/p-dac76564cedcc262e0f06524 (context), mvp-contractor-information-sheet/p-5ab7db4e0789ee47e0ddde69 (cited), mvp-contractor-information-sheet/p-80f5a5893488f50f5bd450a2 (context), mvp-guidance-heat-pump/p-a368c615cde2faa6a35632cf (context), mvp-guidance-heat-pump/p-b03c2375566a5d3c82f5fb81 (cited), mvp-guidance-heat-pump/p-fcebdeac8779e3b4ee6eb8d4 (context), flemish-energy-decree-2010/p-53cc2d1c60b9a94265eddfb6 (context), flemish-energy-decree-2010/p-5deac2a72663e3285c32b6ec (cited), flemish-energy-decree-2010/p-51982e1c55cac822aa1c2207 (context), mvp-technical-ministerial-decree-2026/p-0239bd4a3f5e7803c12a6240 (context), mvp-technical-ministerial-decree-2026/p-0606e474f00fe97d63a01b4a (cited), mvp-technical-ministerial-decree-2026/p-64acc00a6cb6cabdeb957933 (context), mvp-technical-ministerial-decree-2026/p-ecff76706f78f9991acda914 (cited), mvp-technical-ministerial-decree-2026/p-d2ce736bf1a1c320abb08c75 (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c9cb0632-ec43-47af-bb9a-64318653bf61","kind":"obligation","title":"Mijn VerbouwPremie contractor information sheet of 1 June 2026: conditional heat-pump certification and product-label guidance, subject to binding technical regime and output classes","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"de warmtepomp moet geïnstalleerd worden/zijn door een RESCERT-installateur. Beschikt u zelf niet over de juiste"},{"id":"e2","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"certificatie, moet u de installatie laten valideren door een RESCERT-installateur."},{"id":"e3","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"geothermische warmtepompen met een Europees productlabel A++ of beter"},{"id":"e4","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"lucht-waterwarmtepompen met een Europees productlabel van A+ of beter"},{"id":"e5","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"nieuwe lucht-waterwarmtepomp en nieuwe regeling) met een pakketlabel 110% ≤ Ns"},{"id":"e6","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"lucht-luchtwarmtepompen zonder actieve koeling (aircofunctie) of waarvan de actieve koelfunctie"},{"id":"e7","sourceId":"mvp-contractor-information-sheet","passageId":"p-17a9caa4c2727b2d91e48879","quote":"enige centrale verwarming voor het hele woongebouw en het woongebouw is fossielvrij"},{"id":"e8","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"Europees productlabel van het toestel (tenzij hybride lucht-waterwarmtepomp)"},{"id":"e9","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"in geval van hybride lucht-waterwarmtepomp: Europees pakketlabel van het toestel. Bestaat er geen"},{"id":"e10","sourceId":"mvp-contractor-information-sheet","passageId":"p-5ab7db4e0789ee47e0ddde69","quote":"De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn."},{"id":"e11","sourceId":"mvp-guidance-heat-pump","passageId":"p-b03c2375566a5d3c82f5fb81","quote":"voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen"},{"id":"e12","sourceId":"mvp-guidance-heat-pump","passageId":"p-b03c2375566a5d3c82f5fb81","quote":"voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:"},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-5deac2a72663e3285c32b6ec","versionId":"1536406","versionStart":"2026-01-08","quote":"7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen"},{"id":"e16","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn."},{"id":"e17","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;"},{"id":"e18","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is"},{"id":"e19","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"volledig fossielvrij is op de datum van de premieaanvraag;"},{"id":"e20","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"2. Lucht/water A+ A+ 123% <= Ns*"},{"id":"e21","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"3. Lucht/lucht A+ 137% <= Ns**"},{"id":"e22","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***"},{"id":"e23","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-d2ce736bf1a1c320abb08c75","versionId":"1539784","versionStart":"2026-03-01","quote":"waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns"},{"id":"e24","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW"},{"id":"e25","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-ecff76706f78f9991acda914","versionId":"1539784","versionStart":"2026-03-01","quote":"1.Geothermisch A++ A++ 150% <= Ns*"},{"id":"e26","sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-0606e474f00fe97d63a01b4a","versionId":"1539776","versionStart":"2026-03-01","quote":"De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:"}],"actor":{"text":"The contractor installing a heat pump for which the customer applies for Mijn VerbouwPremie.","evidenceIds":["e1","e10"]},"action":{"text":"The agency sheet instructs a contractor lacking the appropriate certification to arrange installation-quality validation by a certified installer and to complete the contractor certificate. Binding art. 2 requires the applicable certificate of competence of the validator for the specified premium route; distinguish the installer, certificate signatory and validator.","evidenceIds":["e1","e2","e10","e11","e12","e13","e14","e15","e26"]},"conditions":[{"text":"Product proof: the EU product label (or, for a hybrid air-to-water heat pump, the EU package label) of the appliance.","evidenceIds":["e8","e9"]},{"text":"The agency's heat pump page names the RESCert lists of certified installers for heat pumps and for shallow geothermal systems; the Energiebesluit sets voluntary certificates of competence for installing heat pumps (art. 8.5.1, § 1, 6°) and shallow geothermal heat recovery systems (7°).","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"For the binding art. 2 energy-premium route, an air-to-air heat pump cannot actively cool unless the sole central heating and fully fossil-free building conditions are met at application date. Otherwise active cooling must be absent or irreversibly disabled; software or temporary limits do not count.","evidenceIds":["e16","e17","e18","e19","e6","e7"]}],"quantities":[{"text":"The information sheet's label examples are conditional on the applicable annex 1 output classes: ground-source A++ up to 70 kW, air-to-water A+ up to 70 kW; higher output uses seasonal efficiency criteria (150% and 123% respectively). Air-to-air A+ up to 12 kW; above 12 kW the annex lists efficiency 137%, and 160% where no combined outdoor/indoor product label exists. Hybrid package efficiency at least 110%. Do not apply labels without output classification.","evidenceIds":["e3","e4","e5","e6","e7","e20","e21","e22","e23","e24","e25"]}],"limitations":["Source: Flemish 'Informatieblad aannemers' for Mijn VerbouwPremie (MVP) and Mijn VerbouwLening (MVL), quotes, invoices and certificates, marked 'gepubliceerd op 1-jun-26', as archived (SHA-256 96b5ee5d…ed9b0). It is agency guidance (INSTRUCTION), not law; the binding conditions are in the Energiebesluit of 19 November 2010 (archived as flemish-energy-decree-2010), the Besluit Vlaamse Codex Wonen van 2021 and the ministerial decrees, and the guidance itself points to the agency web pages for the most recent information. Whether the sheet is still current on 9 December 2026 was not verified.","The binding requirements are in art. 2 of the ministerial decree of 25 February 2026 and its annex 1 (lk-5f137c2a, lk-496e5b3c), which phrase the validator requirement as a certificate of competence under art. 8.5.1, § 1, 6° or 7° of the Energiebesluit. Follow-up 10 December 2026: the heat pump guidance page (mvp-guidance-heat-pump) links RESCert to those two categories, but no archived legal text names RESCert. The sheet's labels are those of annex 1 for heat pumps up to 70 kW (up to 12 kW for air-to-air units); above those outputs the decree sets a minimum seasonal efficiency instead (lk-5f137c2a).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.","Binding art. 2 and annex 1 evidence constrains this guidance; see lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1 for the distinct technical requirements. Annex interpretation and post-February application scope still require independent review; this is not a general statutory installer certification duty or an eligibility decision."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-decree-2013 p-78768a8689465dd99a200a69 (context by lk-0390e07c-5232-4cca-9e3f-e27be4a882da)

```text
Als het onmogelijk of juridisch, economisch of maatschappelijk onwenselijk is om voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden een archeologisch vooronderzoek met ingreep in de bodem uit te voeren, meldt de erkende archeoloog de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem bij het agentschap of in voorkomend geval bij de erkende onroerenderfgoedgemeente in de vorm van een archeologienota overeenkomstig onderafdeling 7 en volgt verder de procedure omschreven in die onderafdeling.
Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
```

### flemish-heritage-decree-2013 p-fa4777b5085532e6885425d3 (cited by lk-0390e07c-5232-4cca-9e3f-e27be4a882da)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de voorgestelde uitvoeringswijze in de aanvraag tot toelating, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-1ec706e0c4d6ad30dbc56401 (context by lk-0390e07c-5232-4cca-9e3f-e27be4a882da)

```text
Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
2° de resultaten van het archeologisch vooronderzoek;
3° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
4° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
5° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
6° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek en de archeologische opgraving.
De archeologienota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### mvp-contractor-information-sheet p-9cfea8d849d31da31e8a450b (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-47456ae6-6bf0-4a48-90cd-ce4974ee86a6)

```text
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de toegepaste materialen (bv. isolatie/hoogrendementsglas) en/of
van de geplaatste installatie (bv. warmtepomp(boiler)), zoals specifiek vermeld bij elke categorie van werken.1
• de oppervlakte(n) van de gerenoveerde constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de factuur. Is dat niet mogelijk, verwijs op de factuur dan naar de gedetailleerde
offerte en vermeld offertenummer en -datum.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie op volgens de deelwerken die
uitgevoerd werden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en andere renovatiewerken in
één categorie van werken (vb. dak) op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) gehuurd materiaal om de werken uit te voeren
o parkeerverbod
• Vul de vereiste attesten correct in. De MVP-aanvraag moet altijd vergezeld worden van een (of meerdere) correct
ingevulde aannemersattesten (zie ‘Attesten’).
ATTESTEN EN ANDERE BEWIJSSTUKKEN
Naast facturen (en eventueel offertes), moet uw klant ook attesten en (soms) andere technische bewijsstukken aan zijn
aanvraag MVP toevoegen.
```

### mvp-contractor-information-sheet p-6d43f853bcb9d9c7fe0c44c9 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2)

```text
Voor de meeste categorieën van werken moet u na de werken een aannemersattest invullen en aan uw klant afgeven.
Soms zijn ook andere bewijsstukken (bv. labels, rapporten) nodig, die de verantwoordelijkheid zijn van uw klant, maar
waarbij u uw klant kunt ondersteunen. Daarom werden ook die bewijsstukken toegevoegd aan het onderstaande
overzicht. Daar waar de bewijslast bij uw klant ligt, werd dit zo gespecifieerd.
Dak- of zoldervloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe dak- of zoldervloerisolat ie3:
https://assets.vlaanderen.be/image/upload/v1770632352/repositories-
prd/Attest__dak_2026_Invulbaar_ccjcfy.pdf
aannemersattest i.v.m. asbestverwijdering bij gelijktijdige plaatsing van nieuwe
isolatie3 4: https://assets.vlaanderen.be/image/upload/v1772529724/repositories-
prd/Attest_asbestverwijdering_2025_p7hc6m.pdf
3
Enkel vereist bij een aanvraag MVP, niet bij een aanvraag MVL.
4
Als u of een werknemer van u asbest verwijdert, bent u onderhavig aan de veiligheidsplichten inzake asbest. Zie
https://www.asbestfonds.be/nl/topics/voor-professionals voor meer informatie. U bent onder andere verplicht om de werken tijdig
te melden bij de bevoegde instanties. Zie https://www.asbestfonds.be/nl/topics/voor-professionals/regionale-regels-rond-asbest.
instructies voor aannemers SNELSTARTKAART 2/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
```

### mvp-contractor-information-sheet p-617bd647639864e56b3e205a (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2)

```text
offertes, facturen en attesten Mijn VerbouwLening (MVL)
Buitenmuurisolatie
• aannemersattest i.v.m. plaatsing nieuwe buitenmuurisolatie3:
https://assets.vlaanderen.be/image/upload/v1772527625/repositories-
prd/Attest_buitenmuurisolatie_juli_2025_klgntd.pdf
Kelder- of vloerisolatie
• aannemersattest i.v.m. plaatsing nieuwe isolatie3:
https://assets.vlaanderen.be/image/upload/v1770632419/repositories-
prd/Attest__vloerisolatie_2026_Invulbaar_phjjdu.pdf
Ramen en deuren
• aannemersattest i.v.m. plaatsing nieuwe ramen en deuren 3:
https://assets.vlaanderen.be/image/upload/v1770629293/repositories-prd/Attest__ramen-
deuren_2026_Invulbaar_hq50rk.pdf
• in geval van niet-vergunningsplichtige werken en er worden/werden ramen vervangen in droge ruimtes:
o Voor de premieaanvraag: factuur (en eventueel offerte) die bewijst dat u nieuwe ramen met ventilatieroosters
plaatste. Voor de lening: teken van intentie dat men aan de ventilatie-eisen zal voldoen, bv. door de raamroosters
op te nemen in de offerte van de ramen.
o of, als u geen nieuwe ramen met ventilatieroosters zal plaatsen/plaatste, kunt u uw klant erop wijzen dat hij een
bewijs van ventilatiesysteem zal moeten bezorgen (via factuur, meetrapport of nr. EPB-aangifte en foto
voorblad EPB) of een EPC waaruit voldoende ventilatie blijkt. Voor de lening: teken van intentie dat men aan de
```

### mvp-contractor-information-sheet p-dac76564cedcc262e0f06524 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
ventilatie-eisen zal voldoen, door een aparte offerte voor het ventilatiesysteem.
Het bewijs dat bestaande (en behouden) ventilatieroosters aan de minimumeisen voldoen is ook de
verantwoordelijkheid van de aanvrager.
Voor meer informatie over de ventilatie-eisen bij plaatsing ramen en deuren:
▪ https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/mijn-verbouwpremie-voor-
ramen-en-deuren/ventilatievoorwaarden-mijn-verbouwpremie
▪ https://www.vlaanderen.be/epb-pedia/epb-plichtig-toepassing-en-eisen/epb-eisen/ventilatie-eisen
Elektriciteit en sanitair
• indien van toepassing: bewijs dat de elektrische installatie AREI-conform is via een geldig keuringsattest3
o dat van toepassing is op de woning waarvoor de aanvraag MVP gebeurt,
o dat dateert van na de elektriciteitswerken en van voor de aanvraagdatum MVP,
o dat aangeeft dat de elektrische installatie conform het AREI is
o uitgeschreven is door een erkend keuringsorgaan
Warmtepompboiler
• aannemersattest i.v.m. de warmtepompboiler3:
https://assets.vlaanderen.be/image/upload/v1772528163/Attest_warmtepompboiler_bn4bu8.pdf
• Europees productlabel van het toestel (indien reeds gekend ook voor aanvraag MVL)
Warmtepomp
• aannemersattest i.v.m. de warmtepomp3:
o in een woongebouw: https://assets.vlaanderen.be/image/upload/v1772529604/repositories-
```

### mvp-contractor-information-sheet p-5ab7db4e0789ee47e0ddde69 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
prd/Attest_warmtepomp_woongebouw_08_2025_k4xzwg.pdf
o in een niet-woongebouw (voor aanvragen MVP t/m 28/02/2026):
https://assets.vlaanderen.be/image/upload/v1757931612/repositories-prd/Attest_warmtepomp_niet-
woongebouw_08_2025_cedt2k.pdf
• Europees productlabel van het toestel (tenzij hybride lucht-waterwarmtepomp) (indiens reeds gekend ook voor
aanvraag MVL)
• in geval van hybride lucht-waterwarmtepomp: Europees pakketlabel van het toestel. Bestaat er geen
pakketlabel van de combinatie gascondensatieketel+luchtwaterwarmtepomp in kwestie, dan kunt u als aannemer
instructies voor aannemers SNELSTARTKAART 3/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
aan de fabrikant vragen er een op te maken (bv. via de website https://tool.label-pack-a-
plus.eu/packagelabel/spaceheater/calculateprefheatpump)
• indien van toepassing: productfiche en eventueel aankoopfactuur van de uitschakelingsoptie, als bewijs dat de
warmtepomp niet (meer) actief kan koelen (geen airconditioning)
• indien van toepassing -en de verantwoordelijkheid van uw klant: bewijs dat de warmtepomp de enige centrale
verwarming is, als bewijs dat het toestel actief mag koelen (wel airconditioning)
Aandachtspunten
• De aannemer die de werken uitvoert, vult het aannemersattest in. Het kan dus ook de onderaannemer zijn.
```

### mvp-contractor-information-sheet p-80f5a5893488f50f5bd450a2 (context by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
• U mag het aannemersattest digitaal of op papier invullen. Gebruik hoofdletters als u het formulier niet digitaal
invult. Als u een komma ziet staan in de invulvelden, vult u tot twee cijfers na de komma in.
• U bent als aannemer verplicht het aannemersattest te ondertekenen of af te stempelen, anders is het niet geldig.
• Het invullen van deze attesten en het opstellen van correcte en voldoende gedetailleerde offertes en facturen
behoort tot de normale, professionele dienstverlening van aannemers naar hun klanten toe. Het getuigt van een
goede praktijk dat deze activiteiten in de kosten inbegrepen zijn.
U vindt de aannemersattesten ook terug op de website van Mijn VerbouwPremie:
https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie/attesten-voor-de-aannemer.
instructies voor aannemers SNELSTARTKAART 4/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
BIJLAGE
Hierna vindt u voor elke categorie van werken een (niet exhaustief) overzicht van de deelwerken die wel en niet in
aanmerking komen voor MVL/MVP. Voor elke categorie van werken vermeldt u best de technische details (energetische
waarden, labels…) op de offertes en facturen. Welke details dat precies zijn, staat ook vermeld in de onderstaande tabel.
Dak
KOMT IN AANMERKING
enkel werken aan het dak van (in)direct verwarmde ruimtes
isolatiewerken:
```

### mvp-contractor-information-sheet p-da2df13f6fb33d3ddcd407e3 (cited by lk-2562eeb2-ccad-4bed-b1b4-3b0f37c586e2, lk-47456ae6-6bf0-4a48-90cd-ce4974ee86a6)

```text
o werfinrichting -gebruik van containers, stellingen en hoogtewerkers
o door de aannemer (aan 6% btw) te huren materiaal om de werken uit te voeren
o parkeerverbod
1
Meer details hierover vindt u in het overzicht in Bijlage (‘technische info sterk aangeraden om te vermelden op de offerte/factuur’
van elke categorie van werken) op blz. 5 van dit instructieblad.
2
Een niet-exhaustief overzicht van de deelwerken per categorie van werken vindt u in bijlage van dit instructieblad.
instructies voor aannemers SNELSTARTKAART 1/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
FACTUREN
Waarvoor dienen de facturen?
Facturen zijn nodig om:
• een (stuk van) Mijn VerbouwLening uitbetaald te krijgen
• Mijn VerbouwPremie aan te vragen (max. 2 jaar oud, min. €1.000 excl. btw).
Welke informatie moet de factuur verplicht vermelden?
• uw adres- en bedrijfsgegevens en btw-nummer
• factuurnummer en -datum
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-42c30640-9b6a-449e-963c-26a169f598cd)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-42c30640-9b6a-449e-963c-26a169f598cd)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-42c30640-9b6a-449e-963c-26a169f598cd)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-1fa3d34a6c0cf57977360e8d (context by lk-42c30640-9b6a-449e-963c-26a169f598cd)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° premies toekennen voor werkzaamheden aan of in beschermde goederen en in erfgoedlandschappen;
2° meerjarenpremieovereenkomsten sluiten voor grote en langdurige werken aan of in beschermd onroerend erfgoed en erfgoedlandschappen;
3° ...
4° premies toekennen voor beheer van beschermd onroerend erfgoed en erfgoedlandschappen;
5° premies toekennen voor het beheer van onroerend erfgoed waarvoor een beheersplan is goedgekeurd overeenkomstig artikel 8.1.1;
6° premies toekennen voor maatregelen ten behoeve van de cultuurhistorische landschapszorg, opgenomen in een goedgekeurd actieprogramma onroerend erfgoed;
7° premies toekennen voor archeologisch vooronderzoek met ingreep in de bodem bij vergunningsplichtige ingrepen in de bodem;
8° premies toekennen bij een buitensporige directe kost van de verplicht uit te voeren archeologische opgraving zoals opgenomen in de archeologienota of de nota waarvan akte is genomen;
9° premies toekennen bij een buitensporige directe kost van het verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-d0b4bff087e168931329fbce (cited by lk-42c30640-9b6a-449e-963c-26a169f598cd)

```text
De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:
1° is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;
2° is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;
3° kunnen voor handelingen aan die goederen geen premies of subsidies op basis van hoofdstuk 10 van dit decreet worden toegekend en kan geen belasting-vermindering worden verleend als vermeld in artikel 145/36 van het Wetboek van de inkomstenbelastingen 1992.
```

### flemish-heritage-decree-2013 p-195bf4a666d85a9101e82877 (context by lk-42c30640-9b6a-449e-963c-26a169f598cd)

```text
In dit decreet wordt verstaan onder :
1° administratieve overheid : de federale overheidsbedrijven, het Vlaamse Gewest, de openbare instellingen die ervan afhangen, de publiekrechtelijke en privaatrechtelijke instellingen die belast zijn met taken van openbaar nut en de andere besturen die onderworpen zijn aan het administratief toezicht van het Vlaamse Gewest;
2° agentschap : de entiteit die door de Vlaamse Regering belast is met de beleidsvoorbereiding, de beleidsuitvoering, de beleidsmonitoring en de beleidsevaluatie inzake onroerend erfgoed;
3° ...;
4° archeologie : het bestuderen van overblijfselen en voorwerpen of een ander spoor van menselijk bestaan in het verleden, alsook de bestaansomgeving van de mens, waarvan het behoud en de bestudering bijdragen tot het reconstrueren van de bestaansgeschiedenis van de mensheid en haar relatie tot de natuurlijke omgeving en ten aanzien waarvan opgravingen, ontdekkingen en andere methoden van onderzoek betreffende de mensheid en haar omgeving betekenisvolle bronnen van informatie zijn;
5° archeologisch artefact : een roerend goed dat van algemeen belang is wegens de archeologische erfgoedwaarde;
6° archeologisch ensemble : het geheel van archeologische artefacten en onderzoeksdocumenten afkomstig van een archeologisch onderzoek;
7° archeologisch onderzoek : het gebruik van technieken en methoden waarmee archeologische sites, archeologische zones of delen ervan worden opgespoord en onderzocht met inbegrip van archeologisch vooronderzoek en archeologische opgravingen;
8° archeologisch vooronderzoek : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust archeologische artefacten en archeologische sites worden opgespoord en gewaardeerd zonder de erfgoedwaarden in situ wezenlijk aan te tasten, te onderscheiden in archeologisch vooronderzoek met ingreep in de bodem met mogelijks enig effect op de erfgoedwaarden in situ zoals de aanleg van proefsleuven, proefputten, vlakken of andere intrusieve methoden met grondverzet en archeologisch vooronderzoek zonder ingreep in de bodem zonder aanwending van grondwerkzaamheden of activiteiten die enig effect hebben op de erfgoedwaarden in situ. Voorbeelden van archeologisch vooronderzoek zonder ingreep in de bodem zijn veldprospectie, luchtfotografische prospectie, geofysische prospectie en archivalisch onderzoek;
9° archeologische opgraving : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust de ondergrondse, aan de oppervlakte of onder water aanwezige archeologische artefacten en archeologische sites worden opgespoord, vrijgelegd en door opgraving worden onderzocht en waarbij de archeologische artefacten en onderzoeksdocumenten archeologische ensembles vormen;
10° archeologische site : een onroerend goed dat ondergronds, aan de oppervlakte of onder water aanwezig is, met inbegrip van de archeologische artefacten die er integrerend deel van uitmaken, van algemeen belang wegens de archeologische erfgoedwaarde;
11° archeologische zone : zone waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid archeologische waarde heeft;
12° archeoloog : een natuurlijke persoon of rechtspersoon die archeologisch vooronderzoek of archeologische opgravingen uitvoert;
13° beheer : het geheel van maatregelen, werkzaamheden en handelingen die erop gericht zijn de erfgoedwaarden van een onroerend goed in stand te houden of te herstellen;
14° beschermd cultuurhistorisch landschap : een cultuurhistorisch landschap dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;
16° beschermd monument : een monument dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
17° beschermd stads- of dorpsgezicht : een stads- of dorpsgezicht dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
18° beschermde archeologische site : een archeologische site die voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
19° ...;
```

### mvp-contractor-information-sheet p-e4c3a4f87020307858e646a3 (cited by lk-47456ae6-6bf0-4a48-90cd-ce4974ee86a6)

```text
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
WAARVOOR DIENT DIT INFORMATIEBLAD?
Doel
Wanneer een klant van u een aanvraag indient voor Mijn VerbouwLening (MVL)/Mijn VerbouwPremie (MVP), moet hij
stavingsstukken voorleggen om zijn aanvraag te ondersteunen. Dit informatieblad maakt u wegwijs in de
stavingsstukken die u als aannemer moet bezorgen, zoals de offertes, facturen en technische attesten.
Goede praktijken
• In elke categorie van werken gelden een aantal voorwaarden om aanspraak te kunnen maken op MVL/MVP. Denk
maar aan de Rd-waarde van dakisolatie, de Ug-waarde van beglazing, de energie-efficiëntie van een warmtepomp,
enz. Informeer uw klanten goed over deze voorwaarden.
• Voeg zoveel mogelijk details aan uw offertes en facturen toe. Hoe meer details, hoe sneller de aanvraag van uw
klant behandeld kan worden.
• Als u meerdere categorieën van werken (zoals bepaald bij MVL en MVP) in eenzelfde offerte of factuur opneemt, is
het belangrijk dat u de kosten duidelijk opsplitst.
Meer informatie
Op deze webpagina’s vindt u steeds de recentste informatie:
• Mijn VerbouwLening: https://www.vlaanderen.be/lenen-voor-een-woning/mijn-verbouwlening
• Mijn VerbouwPremie: https://www.vlaanderen.be/premies-voor-renovatie/mijn-verbouwpremie
• Vind het energiehuis van uw werf: https://mijnenergiehuis.be/#energyhous-map-section
```

### mvp-contractor-information-sheet p-e9aeaad294d0285faeac63b4 (cited by lk-47456ae6-6bf0-4a48-90cd-ce4974ee86a6)

```text
OFFERTES
Waarvoor dienen de offertes?
Offertes zijn nodig om
• een Mijn VerbouwLening aan te vragen
• een aanvraag Mijn VerbouwPremie te ondersteunen als de facturen niet voldoende gedetailleerd zijn.
Welke informatie moet verplicht op de offerte staan?
• uw adres- en bedrijfsgegevens en btw-nummer
• offertenummer en -datum
• werfadres en (contact)gegevens van uw klant(en)
• prijzen excl. en incl. btw
• de technische en energetische eigenschappen van de te gebruiken materialen (bv. isolatie) en/of van het te plaatsen
toestel.1
• de oppervlakte(n) van de te renoveren constructies (bij dak, buitenmuur, vloer, ramen en deuren)
Aandachtspunten
• Vermeld zoveel mogelijk details op de offerte.
• Betreft de offerte meerdere categorieën van werken, splits de kosten dan op per categorie van werken.
• Splits (in de mate van het mogelijke) voor elke categorie van werken de informatie, inclusief de kostprijs, op volgens
de deelwerken die uitgevoerd zullen worden.2 Splits de kostprijs voor isolatie/beglazing/(asbestverwijdering) en
andere renovatiewerken op.
• Mogelijke kosten die ook in aanmerking komen en apart te vermelden zijn:
```

### flemish-heritage-decree-2013 p-59d8f5a76b1ccc8e8ee6c2ca (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Iedereen die voor eigen rekening of als tussenpersoon een geïnventariseerd goed, overeenkomstig artikel 4.1.1, verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de onderhandse of authentieke akte dat het onroerend goed opgenomen is in een van de vastgestelde inventarissen, vermeld in artikel 4.1.1, en de rechtsgevolgen die aan de opname verbonden zijn door een verwijzing naar hoofdstuk 4 van dit decreet in de akte op te nemen.
Als de instrumenterend ambtenaar een onderhandse akte in een authentieke akte dient op te nemen, waarbij de eerste niet beantwoordt aan de voorschriften van het eerste lid, dan wijst hij de partijen bij de opmaak van de akte op het eerste lid.
De Vlaamse Regering kan de nadere regels voor de informatieplicht bepalen.
```

### flemish-heritage-decree-2013 p-969d98eb88b14458c4603427 (cited by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
Het is verboden zonder toelating van het agentschap of in voorkomend geval van de erkende onroerenderfgoedgemeente een archeologisch vooronderzoek met ingreep in de bodem, een archeologische opgraving of graafwerken uit te voeren met de bedoeling archeologische sites op te sporen en vrij te leggen of archeologische artefacten uit hun originele context te verwijderen.
```

### flemish-heritage-decree-2013 p-c346ea6f00868d0223edb87c (context by lk-48fa3b47-2d7b-48cf-835a-8be8b71e26a4)

```text
De aanvrager van een omgevingsvergunning voor stedenbouwkundige handelingen met ingreep in de bodem of van een omgevingsvergunning voor het verkavelen van gronden stelt een erkend archeoloog aan in de gevallen, vermeld in artikel 5.4.1 en 5.4.2 om een archeologienota waarvan akte is genomen te verkrijgen.
De archeologienota waarvan akte is genomen of de gemelde archeologienota wordt toegevoegd bij de aanvraag van omgevingsvergunning voor stedenbouwkundige handelingen of de omgevingsvergunning voor het verkavelen van gronden.
Als bij de aanvraag een gemelde archeologienota is toegevoegd, bezorgt de aanvrager de archeologienota waarvan akte is genomen aan de vergunningverlenende overheid voor het verstrijken van de vervaltermijnen, vermeld in artikel 32, § 1, § 2 en § 3, artikel 46, § 1, en artikel 66, § 1, § 2, § 2/1 en § 3, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### mvp-technical-ministerial-decree-2026 p-0239bd4a3f5e7803c12a6240 (context by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### mvp-technical-ministerial-decree-2026 p-0606e474f00fe97d63a01b4a (cited by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
De technische eisen en nadere regels, vermeld in artikel 6.4.1/1/1, achtste en negende lid van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010:
a) de lucht-waterwarmtepomp inclusief eventuele geïntegreerde weerstandsverwarming voor legionellabescherming is de enige centrale verwarming voor de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw;
b) de hybride lucht-waterwarmtepomp is de combinatie van een nieuwe elektrische lucht-waterwarmtepomp die minstens gebruikt wordt voor ruimteverwarming, met een nieuwe of bestaande gascondensatieketel, aangesloten op hetzelfde afgiftesysteem, die beiden worden aangestuurd met een gemeenschappelijke regeling die de opwekker of opwekkers met het beste rendement selecteert;
c) de lucht-luchtwarmtepomp kan niet worden gebruikt voor actieve koeling. Als de lucht-luchtwarmtepomp over een actieve koelfunctie beschikt, moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn. Dit kan enkel aangetoond worden doordat 'omkeerbaar' een productoptie is die niet voorzien werd in de lucht-luchtwarmtepomp of de lucht-luchtwarmtepomp standaard niet omkeerbaar is. Als zijnde onomkeerbaar wordt niet beschouwd een softwarematige of andere tijdelijke manier van begrenzing;
d) in afwijking van 1°, c), mag de lucht-luchtwarmtepomp enkel gebruikt worden voor actieve koeling als deze lucht-luchtwarmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de lucht-luchtwarmtepomp wordt geplaatst en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw waar de warmtepomp wordt geplaatst volledig fossielvrij is op de datum van de premieaanvraag;
e) de warmtepomp voldoet aan de minimale energie-efficiëntie eisen, zoals bepaald in bijlage 1 bij dit besluit;
f) de warmteafgifte moet gebeuren via een systeem met een maximale afgiftetemperatuur van 55° C;
g) de persoon die de kwaliteitsvolle uitvoering van de lucht-waterwarmtepomp, hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, §1, 6°, van het Energiebesluit van 19 november 2010;
h) de persoon die de kwaliteitsvolle uitvoering van de geothermische warmtepomp valideert moet beschikken over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepomp werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepomp;
3) de soort, het merk en het type van de geplaatste warmtepomp;
4) het thermisch vermogen van de geplaatste warmtepomp;
5) in geval van elektrische warmtepompen: het elektrisch compressorvermogen;
6) in geval van gaswarmtepompen: het geïnstalleerd gasvermogen;
7) voor lucht-waterwarmtepompen: een verklaring dat de warmtepomp de enige centrale verwarming is voor het gebouw;
8) voor warmtepompen geplaatst in een premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: het Europees productlabel, Europese productfiche of het Europees pakketlabel met de minimale seizoensgebonden energie-efficiëntie of een bewijs van de minimale energie-efficiëntie, zoals vermeld in bijlage 1 bij dit besluit;
9) het certificeringsnummer van de persoon die de kwaliteitsvolle uitvoering van de installatie valideert, vermeld op het certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010, zoals vermeld in 1°, g) en h);
```

### mvp-technical-ministerial-decree-2026 p-64acc00a6cb6cabdeb957933 (context by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
10) voor lucht-lucht warmtepompen, in voorkomend geval: de technische fiche waarop wordt aangetoond dat de lucht-luchtwarmtepomp niet kan worden gebruikt voor actieve koeling, zoals vermeld in 1°, c);
11) voor lucht-lucht warmtepompen waarvan de koelfunctie niet onomkeerbaar is uitgeschakeld: een verklaring dat de warmtepomp de enige centrale verwarming is in de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw en de premiewoning, woongebouw, collectief woongebouw of nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw geen fossiele brandstoffen gebruikt, wat kan worden aangetoond door, onder andere maar niet gelimiteerd tot, een bewijsstuk dat de installatie voor gebruik van fossiele brandstof permanent werd verwijderd zoals, in geval van verwarming met stookolie, een attest van buitengebruikstelling van de stookolietank conform de toepasselijke VLAREM regelgeving of in het geval van een gasaansluiting, een bewijsstuk dat de gasaansluiting werd verzegeld of verwijderd;
12) een verklaring dat de warmteafgifte gebeurt via een systeem met een maximale afgiftetemperatuur van 55° C;
13) in voorkomend geval: een verklaring dat de warmtepomp werd geïnstalleerd ter vervanging van de bestaande elektrische weerstandsverwarming in een premiewoning, nieuwe premiewoning, woongebouw, nieuw woongebouw, collectief woongebouw of nieuw collectief woongebouw die op het elektriciteitsdistributienet is aangesloten met toepassing van het uitsluitend nachttarief;
14) in voorkomend geval en voor een geothermische, lucht-water of lucht-lucht warmtepomp: een verklaring dat de warmtepomp werd geïnstalleerd in een gebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken;
15) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de installatie valideert beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 6° of 7°, van het Energiebesluit van 19 november 2010;
16) het koelmiddel van de geplaatste warmtepomp.
2° wat betreft de warmtepompboiler, vermeld in artikel 6.4.1/1/1, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
a) de warmtepompboiler beschikt over een Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties van A+ of beter;
b) voor een woongebouw of collectief woongebouw komt de gelijktijdige installatie van meerdere warmtepompboilers in aanmerking;
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de warmtepompboiler werd geplaatst;
2) de kostprijs van het materiaal en de plaatsing van de warmtepompboiler;
3) het merk en het type van de warmtepompboiler;
4) het thermisch vermogen van de warmtepompboiler;
5) het elektrisch compressorvermogen van de warmtepompboiler;
6) het aantal liter van het opslagvat;
7) het Europees productlabel toegekend volgens de Gedelegeerde Verordening 812/2013 betreffende energie-etikettering van waterverwarmingstoestellen, warmwatertanks en pakketten van waterverwarmingstoestellen en zonne-energie-installaties;
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen;
9) het type koelmiddel van de warmtepompboiler.
```

### flemish-energy-decree-2010 p-53cc2d1c60b9a94265eddfb6 (context by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
§6. Voor de controle op de voorwaarden tot deelname aan het centraal examen en de erkenningsvoorwaarden voor energiedeskundigen worden de volgende categorieën van persoonsgegevens verwerkt in de energieprestatiecertificatendatabank:
1° de identificatiegegevens van de energiedeskundige;
2° de datum van betaling van de retributie voor deelname aan het centraal examen;
3° de inschrijvingsdatum voor het centraal examen;
4° de datum van het examenresultaat;
5° het examenresultaat.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming, van de gegevens die opgenomen worden in de Energieprestatiecertificatendatabank.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden passende technische en organisatorische maatregelen gehandhaafd zodat de verwerking voldoet aan de vereisten van de algemene verordening gegevensbescherming en de bescherming van de rechten van de betrokkenen wordt gewaarborgd. Daarbij worden de passende technische en organisatorische maatregelen genomen om een overeenkomstig het risico afgestemd beveiligingsniveau te waarborgen conform artikel 32 van de algemene verordening gegevensbescherming.
Voor de verwerkingen van de persoonsgegevens van de betrokkenen worden de gepaste technische en organisatorische maatregelen tegen onbevoegde of onrechtmatige verwerking genomen en wordt op regelmatige basis de geschiktheid van die veiligheidsmaatregelen geëvalueerd en waar nodig aangepast.
Het VEKA neemt passende maatregelen opdat de betrokkenen overeenkomstig artikel 12 van de algemene verordening gegevensbescherming in een beknopte, transparante, begrijpelijke en gemakkelijk toegankelijke vorm en in duidelijke en eenvoudige taal toegang heeft tot de noodzakelijke informatie en communicatie in verband met de verwerking van zijn persoonsgegevens.
Bij de verwerking van de persoonsgegevens van de betrokkenen worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De betrokkenen bij de verwerking van de persoonsgegevens in het kader van het centraal examen zijn de energiedeskundigen.
Voor de verwerking van de persoonsgegevens, vermeld in het eerste lid, geldt een bewaartermijn van vijf jaar na het einde van de erkenning als energiedeskundige.
```

### flemish-energy-decree-2010 p-5deac2a72663e3285c32b6ec (cited by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
§1. Om de kwaliteit van aannemers en installateurs te garanderen wordt er op vrijwillige basis respectievelijk een certificaat van bekwaamheid ingevoerd voor de volgende categorieën van werken:
1° de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen;
1°/1 de installatie van fotovoltaïsche zonne-energiesystemen, inclusief de integratie in en op dakbedekkingen en met inbegrip van de opslag van energie, waaronder de opslag in thuisbatterijen, en oplaadpunten die vraagsturing mogelijk maken;
2° de installatie van thermische zonne-energiesystemen voor de productie van sanitair warm water, inclusief de integratie in en op dakbedekkingen;
3° de installatie van thermische zonne-energiesystemen voor de gecombineerde productie van sanitair warm water en verwarming, inclusief de integratie in en op dakbedekkingen;
4° de installatie van een biomassakachel voor gedecentraliseerde verwarming;
5° de installatie van een biomassaketel voor de productie van sanitair warm water of verwarming;
6° de installatie van warmtepompen, met uitzondering van ondiepe geothermische systemen, als vermeld in 7°;
7° de installatie van systemen voor de warmteterugwinning door ondiepe geothermische systemen op voorwaarde dat boringen zoals vermeld in artikel 6, 7°, van het VLAREL worden uitgevoerd door een erkend boorbedrijf;
8° de plaatsing van binnenmuurisolatie.
```

### flemish-energy-decree-2010 p-51982e1c55cac822aa1c2207 (context by lk-496e5b3c-98a7-422e-bb49-086c469c521a, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
§ 2. Het certificaat van bekwaamheid, vermeld in paragraaf 1, mogen alleen worden uitgereikt door een organisatie die daartoe door de minister is gemachtigd.
De certificaten die overeenkomstig de criteria van de richtlijn (EU) 2018/2001 werden uitgevaardigd door een door een ander gewest of een andere Europese lidstaat daarvoor gemachtigde instantie, zijn gelijkwaardig aan een certificaat van bekwaamheid dat werd afgeleverd door de instantie, vermeld in het eerste lid.
```

### flemish-heritage-decree-2013 p-5851df158ca50db84d3e2603 (context by lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-5f334df279dbd3f3f7469f33 (cited by lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente. Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap.
Die nota bevat minstens de volgende gegevens:
1° de resultaten van het archeologisch vooronderzoek met ingreep in de bodem;
2° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
3° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
4° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
5° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving.
De nota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de nota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-c935197ffa0a20ffb6494412 (context by lk-4baedb0c-4cdc-44a7-a8c0-112f40c34b72)

```text
De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk.
Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### mvp-technical-ministerial-decree-2026 p-ecff76706f78f9991acda914 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
* Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
* Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
* Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
Minimaal Europees productlabel voor
ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp <= 12 kW > 12kW & <= 70 kW > 70 kW
1.Geothermisch A++ A++ 150% <= Ns*
```

### mvp-technical-ministerial-decree-2026 p-d2ce736bf1a1c320abb08c75 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
2. Lucht/water A+ A+ 123% <= Ns*
3. Lucht/lucht A+ 137% <= Ns**
137% <= Ns**
4. Hybride lucht/water 110% <= Ns*** 110% <= Ns*** 110% <= Ns***
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
*** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is de minimumeis voor verwarming 160% <= Ns waarin Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche die bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1, lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9, lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-2928962c9debe07e05ffe779 (context by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
(11) | Voor het vaststellen van de eisen inzake ecologisch ontwerp, moet de op het etiket te vermelden informatie worden verkregen door middel van betrouwbare, nauwkeurige en reproduceerbare methoden die beantwoorden aan erkende moderne meet- en berekeningstechnieken, met inbegrip van, voor zover beschikbaar, geharmoniseerde normen die door Europese normalisatie-instanties zijn opgesteld op verzoek van de Commissie, in overeenstemming met de procedures bepaald in Richtlijn 98/34/EG van het Europees Parlement en de Raad van 22 juni 1998 betreffende een informatieprocedure op het gebied van normen en technische voorschriften en regels betreffende de diensten van de informatiemaatschappĳ (4).
(12) | In deze verordening moeten een eenvormig ontwerp en een eenduidige inhoud van de productetiketten voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen worden gespecificeerd.
(13) | Voorts moeten in deze verordening eisen worden vastgesteld voor de productkaart en de technische documentatie van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen.
(14) | Daarnaast moeten bij deze verordening eisen worden vastgesteld voor de informatie die moet worden verstrekt bij elke vorm van verkoop op afstand van ruimteverwarmingstoestellen en combinatieverwarmingstoestellen, alsook in de reclame en het technisch promotiemateriaal voor deze verwarmingstoestellen.
(15) | Naast de bij deze verordening bepaalde productetiketten en de productkaarten voor onafhankelijk werkende ruimteverwarmingstoestellen en voor combinatieverwarmingstoestellen, moeten op de productkaarten van de leveranciers gebaseerde etiketten en productkaarten voor pakketten waarborgen dat de eindgebruiker een gemakkelijke toegang heeft tot informatie over de energieprestatie van pakketten van verwarmingstoestellen in combinatie met zonne-energie-installaties en/of temperatuurregelaars. Dergelijke pakketten kunnen de meest efficiënte klasse A+++ bereiken.
(16) | Het is passend deze verordening te herzien in het licht van de technologische vooruitgang,
HEEFT DE VOLGENDE VERORDENING VASTGESTELD:
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-4ae78f30e0408e3636616760 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
Artikel 1
Onderwerp en toepassingsgebied
1. Bij deze verordening worden eisen vastgesteld voor de energie-etikettering van en het verstrekken van aanvullende productinformatie voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen met een nominale warmteafgifte van ≤ 70 kW, pakketten van ruimteverwarmingstoestellen ≤ 70 kW, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen ≤ 70 kW, met temperatuurregelaars en zonne-energie-installaties.
2. Deze verordening is niet van toepassing op:
a) | verwarmingstoestellen die specifiek zijn ontworpen om te werken op gasvormige of vloeibare brandstoffen die voornamelijk zijn geproduceerd uit biomassa;
b) | verwarmingstoestellen die gebruikmaken van vaste brandstoffen;
c) | verwarmingstoestellen die binnen de werkingssfeer vallen van Richtlijn 2010/75/EU van het Europees Parlement en de Raad (5);
d) | verwarmingstoestellen die uitsluitend warmte opwekken voor het verstrekken van warm drinkwater en warm water voor sanitaire toepassingen;
e) | verwarmingstoestellen voor het opwarmen en distribueren van gasvormige media voor warmteoverdracht zoals damp of lucht;
f) | ruimteverwarmingstoestellen met warmtekrachtkoppeling met een maximaal elektrisch vermogen van 50 kW of hoger.
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-6b0036df3de498e8edde146c (context by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
Artikel 2
Definities
In aanvulling op de in artikel 2 van Richtlijn 2010/30/EG vastgestelde definities gelden voor de doeleinden van deze verordening de volgende definities:
1. „verwarmingstoestel”: een ruimteverwarmingstoestel of een combinatieverwarmingstoestel;
2. „ruimteverwarmingstoestel”: een toestel dat
a) | warmte levert aan een centraal verwarmingssysteem dat is gevuld met water, om de binnentemperatuur in een gesloten ruimte, zoals een gebouw, een woning, een verblijfplaats of een kamer op een gewenst niveau te brengen en te handhaven, en
b) | uitgerust is met één of meerdere warmtegeneratoren;
3. „combinatieverwarmingstoestel”: een ruimteverwarmingstoestel dat ook is ontworpen om warmte te leveren voor warm drinkwater of warm water voor sanitaire doeleinden op bepaalde temperaturen, in bepaalde hoeveelheden en aan bepaalde debieten met bepaalde tussenpozen, en dat gekoppeld is aan een externe voorziening van drinkwater of water voor sanitaire doeleinden;
4. „centraal verwarmingssysteem op basis van water”: een systeem dat water als middel voor de warmteoverdracht gebruikt om centraal opgewekte warmte te distribueren over warmtelichamen voor ruimteverwarming in gebouwen, of delen daarvan;
5. „warmtegenerator”: het onderdeel van een verwarmingstoestel dat de warmte genereert via een of meerdere van de volgende processen:
a) | verbranding van fossiele brandstoffen en/of biobrandstoffen;
b) | gebruik van het joule-effect in verwarmingselementen met elektrische weerstand;
c) | opvangen van omgevingswarmte uit een luchtbron, waterbron of grondbron, en/of afvalwarmte;
6. „nominale warmteafgifte” (Prated): de aangegeven warmteafgifte van het verwarmingstoestel bij het voorzien van ruimteverwarming onder nominale standaardomstandigheden, uitgedrukt in kW; voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp zijn de nominale standaardomstandigheden voor het vaststellen van de nominale warmteafgifte de referentieontwerpvoorwaarden, als bepaald in bijlage VII, tabel 10;
7. „nominale standaardomstandigheden”: de functioneringsomstandigheden van verwarmingstoestellen onder gemiddelde klimaatomstandigheden voor de vaststelling van de nominale warmteafgifte, de seizoensgebonden energie-efficiëntie voor ruimteverwarming, de energie-efficiëntie voor waterverwarming en het geluidsvermogensniveau;
8. „biomassa”: de biologisch afbreekbare fractie van producten, afvalstoffen en residuen van biologische herkomst uit de landbouw (met inbegrip van plantaardige en dierlijke stoffen), de bosbouw en aanverwante bedrijfstakken, alsmede de biologisch afbreekbare fractie van industrieel en huishoudelijk afval;
9. „biobrandstof”: een gasvormige of vloeibare brandstof die gewonnen is uit biomassa;
10. „fossiele brandstof”: een gasvormige of vloeibare brandstof van fossiele oorsprong;
11. „ruimteverwarmingstoestel met warmtekrachtkoppeling”: een toestel dat in een enkel proces zowel warmte als elektriciteit genereert;
12. „temperatuurregelaar”: het apparaat dat met de eindgebruiker communiceert ten aanzien van de waarden en tijden van de gewenste binnentemperatuur en dat relevante gegevens levert aan een interface van het verwarmingstoestel, zoals een centrale verwerkingseenheid, om de binnentemperatuur/-temperaturen te helpen regelen;
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-991d66d7a7de8d4b036dfd58 (context by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
| Definities in verband met zonne-energie-installaties: 69. | „jaarlijks aandeel van niet uit zonne-energie verkregen warmte”(Qnonsol ): het jaarlijkse aandeel elektriciteit (uitgedrukt in kWh in termen van primaire energie) en/of brandstoffen (uitgedrukt in kWh in termen van GCV) in de output van nuttige warmte van een pakket bestaande uit een combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, waarbij rekening wordt gehouden met de jaarlijkse hoeveelheid warmte die door de zonnecollector wordt opgevangen en met het warmteverlies van de warmwatertank op zonne-energie; 70. | „apertuuroppervlak van de collector” (Asol ), in het kader van afbeeldingen 1 tot en met 4 in bijlage IV wordt hiernaar verwezen als "collectorgrootte": het maximale bestraalde oppervlak waardoor ongeconcentreerde zonnestraling de collector binnenkomt, uitgedrukt in m2; 71. | „collectorefficiëntie” (ηcol ): de efficiëntie van de zonnecollector bij een temperatuurverschil tussen de zonnecollector en de omgevingslucht van 40 K en een totale zonnestraling van 1 000 W/m2, uitgedrukt in %; 72. | „warmhoudverlies” (S): het verwarmingsvermogen dat een warmwatertank op zonne-energie bij bepaalde water- en omgevingstemperaturen verliest, uitgedrukt in W; 73. | „opslagvolume” (V), in het kader van afbeeldingen 1 tot en met 4 in bijlage IV wordt hiernaar verwezen als "tankvolume", het nominale volume van een warmwatertank op zonne-energie, uitgedrukt in liter of m3; 74. | „supplementair elektriciteitsverbruik” (Qaux ), in het kader van afbeelding 5 in bijlage IV wordt hiernaar verwezen als "supplementaire stroom": het jaarlijkse elektriciteitsverbruik van een systeem uitsluitend op zonne-energie dat is toe te schrijven aan het energieverbruik van de pomp en het energieverbruik in stand-by-stand, uitgedrukt in kWh in termen van eindverbruik van energie; 75. | „energieverbruik van de pomp” (solpump): het nominale elektriciteitsverbruik van de pomp in het collectorcircuit van een systeem op zonne-energie, uitgedrukt in W; 76. | „energieverbruik in stand-by-stand” (solstandby): het nominale elektriciteitsverbruik van een systeem uitsluitend op zonne-energie wanneer de pomp en de warmtegenerator niet werken, uitgedrukt in W;
| Overige definities: 77. „gemiddelde klimaatomstandigheden”, "koudere klimaatomstandigheden" en "warmere klimaatomstandigheden": de omstandigheden op het gebied van temperatuur en totale zonnestraling die kenmerkend zijn voor respectievelijk de stad Straatsburg, de stad Helsinki en de stad Athene; 78. „typeaanduiding”: de doorgaans alfanumerieke code waarmee een specifiek model van ruimteverwarmingstoestel, combinatieverwarmingstoestel, temperatuurregelaar, zonne-energie-installatie, pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie of pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie wordt onderscheiden van andere modellen met hetzelfde handelsmerk, dezelfde leveranciersnaam of dezelfde handelaarsnaam.
(1) PB L 315 van 14.11.2012, blz. 1.
(2) PB L 390 van 31.12.2004, blz. 24.
BIJLAGE II
Energie-efficiëntieklassen
1. SEIZOENSGEBONDEN ENERGIE-EFFICIËNTIEKLASSEN VOOR RUIMTEVERWARMING
De seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming van een verwarmingstoestel, met uitzondering van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen, worden bepaald op basis van de seizoensgebonden energie-efficiëntie voor ruimteverwarming, zoals aangegeven in tabel 1.
De seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen wordt bepaald op basis de seizoensgebonden energie-efficiëntie, zoals aangegeven in tabel 2.
De seizoensgebonden energie-efficiëntie voor ruimteverwarming van een verwarmingstoestel wordt berekend volgens de punten 3 en 4 van bijlage VII, voor ruimteverwarmingstoestellen met warmtepomp, combinatieverwarmingstoestellen met warmtepomp en lagetemperatuur-warmtepompen onder gemiddelde klimaatomstandigheden.
Tabel 1
Seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming van verwarmingstoestellen, met uitzondering van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen
Seizoensgebonden energie-efficiëntieklasse voor ruimteverwarming | Seizoensgebonden energie-efficiëntie voor ruimteverwarming ηs in %
A+++ | ηs ≥ 150
A++ | 125 ≤ ηs < 150
A+ | 98 ≤ ηs < 125
A | 90 ≤ ηs < 98
B | 82 ≤ ηs < 90
C | 75 ≤ ηs < 82
D | 36 ≤ ηs < 75
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-7797db7034d65a09fb7ba485 (cited by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
E | 34 ≤ ηs < 36
F | 30 ≤ ηs < 34
G | ηs < 30
Tabel 2
Seizoensgebonden energie-efficiëntieklasse voor ruimteverwarming van lagetemperatuur-warmtepompen en ruimteverwarmingstoestellen met warmtepomp voor lagetemperatuur-toepassingen
Seizoensgebonden energie-efficiëntieklasse voor ruimteverwarming | Seizoensgebonden energie-efficiëntie voor ruimteverwarming ηs in %
A+++ | ηs ≥ 175
A++ | 150 ≤ ηs < 175
A+ | 123 ≤ ηs < 150
A | 115 ≤ ηs < 123
B | 107 ≤ ηs < 115
C | 100 ≤ ηs < 107
D | 61 ≤ ηs < 100
E | 59 ≤ ηs < 61
F | 55 ≤ ηs < 59
G | ηs < 55
2. ENERGIE-EFFICIËNTIEKLASSEN VOOR WATERVERWARMING
De energie-efficiëntieklasse voor waterverwarming van combinatieverwarmingstoestellen wordt bepaald op basis van de energie-efficiëntie voor waterverwarming van deze toestellen, zoals aangegeven in tabel 3.
De energie-efficiëntie voor waterverwarming van een combinatieverwarmingstoestel wordt berekend volgens punt 5 van bijlage VII.
Tabel 3
```

### eu-space-heater-energy-labelling-regulation-811-2013 p-a9dbe9bec59dbc1b5ab3a622 (context by lk-5f137c2a-e16a-4e31-959b-4bb75355dcd1)

```text
Energie-efficiëntieklassen voor waterverwarming van combinatieverwarmingstoestellen, ingedeeld volgens opgegeven capaciteitsprofielen, ηwh in %
| 3XS | XXS | XS | S | M | L | XL | XXL
A+++ | ηwh ≥ 62 | ηwh ≥ 62 | ηwh ≥ 69 | ηwh ≥ 90 | ηwh ≥ 163 | ηwh ≥ 188 | ηwh ≥ 200 | ηwh ≥ 213
A++ | 53 ≤ ηwh < 62 | 53 ≤ ηwh < 62 | 61 ≤ ηwh < 69 | 72 ≤ ηwh < 90 | 130 ≤ ηwh < 163 | 150 ≤ ηwh < 188 | 160 ≤ ηwh < 200 | 170 ≤ ηwh < 213
A+ | 44 ≤ ηwh < 53 | 44 ≤ ηwh < 53 | 53 ≤ ηwh < 61 | 55 ≤ ηwh < 72 | 100 ≤ ηwh < 130 | 115 ≤ ηwh < 150 | 123 ≤ ηwh < 160 | 131 ≤ ηwh < 170
A | 35 ≤ ηwh < 44 | 35 ≤ ηwh < 44 | 38 ≤ ηwh < 53 | 38 ≤ ηwh < 55 | 65 ≤ ηwh < 100 | 75 ≤ ηwh < 115 | 80 ≤ ηwh < 123 | 85 ≤ ηwh < 131
B | 32 ≤ ηwh < 35 | 32 ≤ ηwh < 35 | 35 ≤ ηwh < 38 | 35 ≤ ηwh < 38 | 39 ≤ ηwh < 65 | 50 ≤ ηwh < 75 | 55 ≤ ηwh < 80 | 60 ≤ ηwh < 85
C | 29 ≤ ηwh < 32 | 29 ≤ ηwh < 32 | 32 ≤ ηwh < 35 | 32 ≤ ηwh < 35 | 36 ≤ ηwh < 39 | 37 ≤ ηwh < 50 | 38 ≤ ηwh < 55 | 40 ≤ ηwh < 60
D | 26 ≤ ηwh < 29 | 26 ≤ ηwh < 29 | 29 ≤ ηwh < 32 | 29 ≤ ηwh < 32 | 33 ≤ ηwh < 36 | 34 ≤ ηwh < 37 | 35 ≤ ηwh < 38 | 36 ≤ ηwh < 40
E | 22 ≤ ηwh < 26 | 23 ≤ ηwh < 26 | 26 ≤ ηwh < 29 | 26 ≤ ηwh < 29 | 30 ≤ ηwh < 33 | 30 ≤ ηwh < 34 | 30 ≤ ηwh < 35 | 32 ≤ ηwh < 36
F | 19 ≤ ηwh < 22 | 20 ≤ ηwh < 23 | 23 ≤ ηwh < 26 | 23 ≤ ηwh < 26 | 27 ≤ ηwh < 30 | 27 ≤ ηwh < 30 | 27 ≤ ηwh < 30 | 28 ≤ ηwh < 32
G | ηwh < 19 | ηwh < 20 | ηwh < 23 | ηwh < 23 | ηwh < 27 | ηwh < 27 | ηwh < 27 | ηwh < 28
3. ENERGIE-EFFICIËNTIEKLASSEN VAN WARMWATERTANKS OP ZONNE-ENERGIE, INDIEN (ONDERDEEL VAN) EEN ZONNE-ENERGIE-INSTALLATIE
De energie-efficiëntieklasse van een warmwatertank op zonne-energie, indien (onderdeel van) een zonne-energie-installatie, wordt bepaald op basis van het warmhoudverlies van de tank, zoals aangegeven in tabel 4.
Tabel 4
Energie-efficiëntieklassen van warmwatertanks op zonne-energie, indien (onderdeel van) een zonne-energie-installatie
Energie-efficiëntieklasse | Warmhoudverlies S in Watt, met opslagvolume V in liter
A+ | [image: Formula]
A | [image: Formula]
B | [image: Formula]
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-dc7c9fee2e9b01a0c8fd64f6 (cited by lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- de Bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20;
- het Energiedecreet van 8 mei 2009, artikel 7.5.1, het laatst gewijzigd bij het decreet van 19 april 2024, artikel 8.2.1, artikel 8.4.1, gewijzigd bij het decreet van 20 december 2013, artikel 8.7.1, gewijzigd bij het decreet van 4 juni 2021 en artikel 12.6.1, ingevoegd bij het decreet van 19 november 2021 en gewijzigd bij de decreten van 23 december 2022 en 19 april 2024;
- de Vlaamse Codex Wonen van 2021, artikel 5.75, eerste lid, en artikel 5.75/1, §1;
- het Energiebesluit van 19 november 2010, artikel 6.4.1/1/1, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 19 december 2025, artikel 6.4.1/2, §2, ingevoegd bij het besluit van de Vlaamse Regering van 3 mei 2025 en gewijzigd bij de besluiten van de Vlaamse Regering van 3 mei 2024 en 19 december 2025 en artikel 6/4.1/1/4, §2, zesde lid, ingevoegd bij het besluit van de Vlaamse Regering van 16 juni 2023;
- het Besluit Vlaamse Codex Wonen van 2021, artikel 5.189, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 19 december 2025;
- het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, artikel 3, tweede lid, 7°, gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Inspectie van Financiën heeft advies gegeven op 27 januari 2026.
- Er is een verzoek om spoedbehandeling ingediend, gemotiveerd door de omstandigheid dat de wijzigingen die worden aangebracht aan de regelgeving van de Mijn VerbouwPremie door het besluit van de Vlaamse Regering van 19 december 2025 van toepassing zijn op aanvragen vanaf 1 maart 2026. Dit ontwerp van ministerieel besluit past de nadere regels en technische vereisten uit het ministerieel besluit van 26 juni 2025 aan aan de gewijzigde situatie vanaf 1 maart 2026. Bijgevolg moet dit ministerieel besluit in werking treden op 1 maart 2026 en voorafgaand gepubliceerd worden. Dit is niet meer mogelijk indien het advies binnen de bij artikel 84, §1, eerste lid, 2°, van de gecoördineerde wetten voorgeschreven termijn wordt verstrekt. De Raad van State heeft advies 78.874/1 gegeven op 12 februari 2026, met toepassing van artikel 84, §1, eerste lid, 3°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
DE VLAAMSE MINISTER VAN WONEN, ENERGIE EN KLIMAAT, TOERISME EN JEUGD BESLUIT:
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-contractor-information-sheet p-24d9ab76b87a7c7c2a095898 (context by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
- plaatsen kerdidoeken
- plaatsen/vernieuwen kranen
- plaatsen/vervangen douchedeur
- handgrepen en verankerde douchezitjes
- afwerking van de muren (ook niet van de douche) en vloer (inc. vloer- en wandtegels)
- afbraakwerken oude badkamer
- plaatsing regenwaterinstallatie (ondergrondse put, pomp, leidingen)
- warmwaterboilers
instructies voor aannemers SNELSTARTKAART 8/9
OFFERTES, FACTUREN EN ATTESTEN gepubliceerd op 1-jun-26
INFORMATIEBLAD AANNEMERS Mijn VerbouwPremie (MVP)
offertes, facturen en attesten Mijn VerbouwLening (MVL)
- bubbelbaden, stoomdouches, badliften
- badkamermeubelen en –accessoires
- installatie/aankoop van waterverzachters
- septische putten
- verplaatsbare bovengrondse wateropvangsystemen (bv. regenton)
- epoxybehandeling van bestaande leidingen
- badkamerventilatie
- plaatsing van chape
```

### mvp-contractor-information-sheet p-17a9caa4c2727b2d91e48879 (cited by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
- bronwaterpomp incl eventuele diepteboringen
- alternatieve wateropvangsystemen in bovengrondse vaten met pompsysteem
- bij afvoeren is een behandeling met epoxy van bestaande leidingen en afvoeren niet voldoende
- gasleidingen
- IBA (Individuele Behandeling van Afvalwater)
Warmtepomp
KOMT IN AANMERKING
de warmtepomp moet geïnstalleerd worden/zijn door een RESCERT-installateur. Beschikt u zelf niet over de juiste
certificatie, moet u de installatie laten valideren door een RESCERT-installateur.
- werken nodig voor installatie en werking van toestel: warmtepomp + toebehoren, montage (incl. boringen),
thermostaten of regelaars
- warmtepomp mag actief koelen, behalve toestellen enkel of hoofdzakelijk bestemd voor airco
- lucht-luchtwarmtepompen zonder actieve koeling (aircofunctie) of waarvan de actieve koelfunctie
onomkeerbaar werd uitgeschakeld
- lucht-luchtwarmtepompen met actieve koeling (aircofunctie), maar enkel op voorwaarde dat het gaat om de
enige centrale verwarming voor het hele woongebouw en het woongebouw is fossielvrij
- geothermische warmtepompen met een Europees productlabel A++ of beter
- lucht-waterwarmtepompen met een Europees productlabel van A+ of beter
- hybride lucht-waterwarmtepompen (combinatie van (bestaande/nieuwe) gascondensatieketel samen met
nieuwe lucht-waterwarmtepomp en nieuwe regeling) met een pakketlabel 110% ≤ Ns
```

### mvp-contractor-information-sheet p-ff0e18942ace00ab83b606d5 (context by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
- lucht-luchtwarmtepompen met een Europees productlabel A+ of beter
KOMT NIET IN AANMERKING
- warmtepompen die niet voldoen aan de voorwaarde hierboven vermeld
- vervanging of plaatsing van aparte onderdelen van een warmtepomp
- voorbereidingswerken / kosten voor verwijderen van bestaande installatie5
- kosten voor de aankoop en plaatsing van het afgiftesysteem (bv. radiatoren en vloerverwarming) 5
- tweedehands warmtepomp
TECHNISCHE INFO STERK AANGERADEN OM TE VERMELDEN OP DE OFFERTE/FACTUUR
- merk en type, productlabel en/of minimale energie-efficiëntie voor verwarming, COP en thermisch vermogen
Warmtepompboiler
KOMT IN AANMERKING
Installatie die warmte uit de lucht haalt en afgeeft aan sanitair warm water (niet voor ruimteverwarming),
- bestaande uit een opslagvat of boiler, zonnecollectoren, een naverwarmingstoestel en leidingen
- met een Europees productlabel van A+ of beter
- en dat beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan
thermische opslag te doen.
Afgiftesystemen
Voorbereidende werken nodig voor de installatie van de warmtepomp
KOMT NIET IN AANMERKING
- vervanging of plaatsing van aparte onderdelen van een warmtepompboiler
```

### mvp-guidance-heat-pump p-a368c615cde2faa6a35632cf (context by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
Gebouwen waarvoor u een premie kunt krijgen
Het gebouw moet aan een van deze voorwaarden voldoen:
Het gebouw was vóór 1 januari 2014 aangesloten op het elektriciteitsdistributienet.
De omgevingsvergunning voor stedenbouwkundige handelingen werd meer dan 5 jaar vóór de datum van de eindfactuur verleend. Het gebouw moet ook voldoen aan de geldende EPB-eisen en de EPB-aangifte moet op tijd zijn ingediend. Is de EPB-aangifte niet tijdig ingediend, dan mag de administratieve geldboete voor het niet naleven van de EPB-eisen niet meer dan 250 euro bedragen. Daarnaast moet:
het gebouw voldoen aan de EPB-eisen die erop van toepassing zijn;
de EPB-aangifte tijdig zijn ingediend. Is dat niet gebeurd, dan moet de administratieve geldboete voor het niet naleven van de EPB-eisen minder dan 250 euro bedragen.
Niet-woongebouwen komen voor aanvragen vanaf 1 maart 2026 niet meer in aanmerking voor Mijn VerbouwPremie.
```

### mvp-guidance-heat-pump p-b03c2375566a5d3c82f5fb81 (cited by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
Voorwaarden
Algemene voorwaarden
De werken waarvoor u de premie aanvraagt zijn volledig uitgevoerd en u heeft hiervan een eindfactuur.
U kunt voor dezelfde woning maar één keer om de 10 jaar een premie voor een warmtepomp krijgen. Premies die u eerder van Fluvius kreeg, tellen ook mee.
De termijn van 10 jaar geldt voor dezelfde aanvrager en dezelfde woning. Dat betekent:
Heeft de woning een nieuwe eigenaar of investeerder? Dan kan die een premie aanvragen, ook als de termijn van 10 jaar nog niet voorbij is.
Wilt u als eigenaar of investeerder een warmtepomp plaatsen in een andere woning of een ander gebouw? Dan kunt u daarvoor ook binnen die termijn een premie aanvragen.
De warmtepomp staat in voor ruimteverwarming, eventueel in combinatie met productie van sanitair warm water en zwembadverwarming.
De lucht-waterwarmtepomp is de enige centrale verwarming (open definitie) voor het gebouw (open definitie) .
Een lucht-luchtwarmtepomp die actief kan koelen, komt enkel in aanmerking voor een premie
als die de enige centrale verwarming (open definitie) is voor het woongebouw
en als het woongebouw op de datum van de premieaanvraag volledig fossielvrij (open definitie) is.
Zijn deze voorwaarden niet voldaan? Dan moet de actieve koelfunctie onomkeerbaar uitgeschakeld zijn.
U laat de plaatsing uitvoeren door een aannemer. Eventueel kunt u bepaalde werken zelf uitvoeren onder begeleiding van een aannemer die voor de uiteindelijke plaatsing instaat.
De installatie of de validatie van de installatie van de warmtepomp moet gebeuren door een Rescert-installateur (open definitie) die minstens over één van onderstaande certificaten beschikt:
voor de lucht-waterwarmtepomp, de hybride lucht-waterwarmtepomp of de lucht-luchtwarmtepomp: lijst van gecertificeerde installateurs (RESCert) voor warmtepompen
voor de geothermische warmtepomp: lijst van gecertificeerde installateurs voor ondiepe geothermische systemen of lijst van gecertificeerde installateurs (RESCert) voor warmtepompen.
Voorwaarde energie-efficiëntie
De warmteafgiftetemperatuur van het systeem bedraagt maximaal 55°C.
Voor de energie-efficiëntie bij warmtepompen in woningen en appartementen kijken we naar het productlabel of het pakketlabel.
```

### mvp-guidance-heat-pump p-fcebdeac8779e3b4ee6eb8d4 (context by lk-c9cb0632-ec43-47af-bb9a-64318653bf61)

```text
Een geothermische warmtepomp, lucht-luchtwarmtepomp en lucht-waterwarmtepomp hebben een productlabel. Ze hebben maar 1 opwekker voor warmte, maar kunnen wel 2 verschillende functies hebben (ruimteverwarming en sanitair warm water). Zo’n productlabel bestaat uit een etiket (met kleurenbalkjes en een letter) en een productkaart (met meer detailinfo). Het etiket volstaat hier om de energie-efficiëntie aan te tonen.
een geothermische warmtepomp moet een Europees productlabel (open definitie) A++ of beter hebben voor verwarming
een lucht-luchtwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming. Een lucht-luchtwarmtepomp waarvoor geen Europees productlabel voor de combinatie van de binnen- en buitenunit beschikbaar is, moet voldoen aan de minimale energie-efficiëntie eisen voor niet-woongebouwen voor verwarming
een lucht-waterwarmtepomp moet een Europees productlabel A+ of beter hebben voor verwarming
Een hybride lucht-waterwarmtepomp werkt samen met een gascondensatieketel en heeft een pakketlabel. Hier zijn dus twee verschillende opwerkkers voor warmte. Het pakketlabel geldt dus voor de combinatie van de gascondensatieketel en de lucht-waterwarmtepomp. Het pakketlabel bestaat ook uit een etiket (met kleurenbalkjes) en een productkaart met meer informatie. Bij een hybride warmtepomp volstaat het etiket niet, maar is ook de productkaart nodig. Het etiket geeft onvoldoende informatie, omdat dit enkel het label en niet de seizoensgebonden energie-efficiëntie vermeldt. U vindt een voorbeeld van een pakketlabel en productkaart op de pagina ‘Pakketlabel voor verwarmings- en warmwatertoestellen’
een hybride lucht-waterwarmtepomp moet een pakketlabel (open definitie) hebben met een minimale seizoensgebonden energie-efficiëntie ( Ns (open definitie) ) van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem voor sanitair warm water mag niet worden meegerekend. U voegt de productkaart van het pakketlabel van de hybride warmtepomp aan de premieaanvraag toe.
De energie-efficiëntie bij warmtepompen in niet-woongebouwen:
de warmtepomp moet voldoen aan de minimale seizoensgebonden energie-efficiëntie (Ns) zoals hieronder vermeld. De seizoensgebonden energie-efficiëntie wordt berekend als COP (open definitie) /2,5, waarbij COP (open definitie) de prestatiecoëfficiënt is.
Minimum-eis voor verwarming
bij warmtepomp
met vermogen ≤ 12 kW (open definitie) bij warmtepomp
met >12 kW (open definitie) en ≤ 70 kW (open definitie) bij warmtepomp
met > 70 kW (open definitie)
Geothermisch 150% ≤ Ns 150% ≤ Ns 150% ≤ Ns
Lucht-lucht
160% ≤ Ns
137% ≤ Ns
137% ≤ Ns
Lucht-water
123% ≤ Ns 123% ≤ Ns 123% ≤ Ns
```

