# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 10.8,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at f19423d19468d1b5d9597fa7b3e38cb725795f25"
 }
]
```

## lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a

- inputSha256: `0f2e3e0c8d3d8de2b19173cfd67da9773d2b662e649ebc4b9a2f8c8940e66be5`
- dependencyDigests: `{}`
- passages: p-fbb004fdc46020524e617224 (context), p-b21c28c8e75ebf0f37dcfc9d (cited), p-d46b4cb1dd5127f2324400a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2409cbcb-bcfc-4552-b76c-19db5fb5695a","kind":"obligation","title":"REACH Annex I 0.7 — exposure scenarios attached to supplied SDS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b21c28c8e75ebf0f37dcfc9d","quote":"Indien de stof in de handel wordt gebracht, worden de toepasselijke blootstellingsscenario's, met inbegrip van de risicobeheersmaatregelen en operationele omstandigheden, overeenkomstig bijlage II in een bijlage bij het veiligheidsinformatieblad vermeld."}],"actor":{"text":"Manufacturer or importer preparing applicable exposure scenarios for a substance placed on the market.","evidenceIds":["e1"]},"action":{"text":"Include applicable exposure scenarios, risk-management measures and operational conditions in an annex to the safety data sheet.","evidenceIds":["e1"]},"conditions":[{"text":"Applicable exposure scenarios; substance placed on the market.","evidenceIds":["e1"]}],"limitations":["Read Article 31(7), Article 14 and Annex II together; this does not require exposure scenarios for every SDS irrespective of applicability.","Actual locator: Annex I, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-acfabdc2-e8bf-4693-809e-56c566168a60

- inputSha256: `160dee6feaa46be31e8c4165f6622781e43bf83cca41449dec33f2dadc37c351`
- dependencyDigests: `{}`
- passages: p-512d94607573df79108bb092 (context), p-ed4bf9216d9c5365b9f37521 (cited), p-8703571373963c5e50a73403 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-acfabdc2-e8bf-4693-809e-56c566168a60","kind":"reference","title":"REACH Annex II 0.1.1 — safety data sheet compilation scope","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ed4bf9216d9c5365b9f37521","quote":"Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt."}],"actor":{"text":"Supplier compiling a safety data sheet under Article 31.","evidenceIds":["e1"]},"action":{"text":"Apply Annex II compilation requirements.","evidenceIds":["e1"]},"conditions":[{"text":"Safety data sheet supplied for a substance or mixture pursuant to Article 31.","evidenceIds":["e1"]}],"limitations":["Annex II introduction; it does not by itself trigger a requirement to supply a sheet. The index's Article 135 label is not the legal citation.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-596c8184-ccab-4527-9e90-d5cf23b79eb5

- inputSha256: `dbcc34da5e7fa0e418c9eea4e2bd10982c3dedbb48d8ac5d61dda7de0c1723a2`
- dependencyDigests: `{}`
- passages: p-ed4bf9216d9c5365b9f37521 (context), p-8703571373963c5e50a73403 (cited), p-847365c0b6b7cf4bcbbe2c88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-596c8184-ccab-4527-9e90-d5cf23b79eb5","kind":"obligation","title":"REACH Annex II 0.2.5 — safety data sheet version identification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven."},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging."}],"actor":{"text":"Supplier compiling or revising a safety data sheet.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Show the compilation date on page one. For revisions identify the replaced version and draw recipients' attention to changes in section 16 unless indicated elsewhere.","evidenceIds":["e1","e2","e3"]},"limitations":["The version metadata alone does not establish that the SDS is legally current. Article 31(9) governs update triggers and distribution.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-e2db8334-46c5-4e1f-b272-f366663c2454

- inputSha256: `32978a07abc29255621228549b1df63ca9058ca420e38f7d2cdba83cc6984324`
- dependencyDigests: `{}`
- passages: p-ed4bf9216d9c5365b9f37521 (context), p-8703571373963c5e50a73403 (cited), p-847365c0b6b7cf4bcbbe2c88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e2db8334-46c5-4e1f-b272-f366663c2454","kind":"obligation","title":"REACH Annex II 0.4 — no blank safety data sheet subsections","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"Het veiligheidsinformatieblad mag geen blanco punten bevatten."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Include required applicable and available information in the relevant Part B subsections; leave no blank subsections.","evidenceIds":["e1","e2"]},"limitations":["A nonblank section is not proof of completeness or correctness; distinguish unavailable information from not-applicable information.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-bab95e9a-bd04-452a-8da5-d61079ef3482

- inputSha256: `89687e184fd1518f9a70803d3bff7ddd5ab762c4503cb47076dadeb0e1ecd68d`
- dependencyDigests: `{}`
- passages: p-8703571373963c5e50a73403 (context), p-847365c0b6b7cf4bcbbe2c88 (cited), p-127c37fec4b6ef97ddaf44bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bab95e9a-bd04-452a-8da5-d61079ef3482","kind":"obligation","title":"REACH Annex II 1.1 — seven-day registration-number response","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt."}],"actor":{"text":"Distributor or downstream-user supplier relying on the permitted omission of the individual registrant portion of a joint registration number.","evidenceIds":["e1"]},"action":{"text":"Supply the complete registration number to the enforcement authority or, if unavailable, forward the request to the supplier and simultaneously inform the authority.","evidenceIds":["e1"]},"conditions":[{"text":"Request received directly from authority or forwarded by recipient; permitted omission conditions apply.","evidenceIds":["e1"]}],"timing":[{"text":"Within seven days of the request.","evidenceIds":["e1"]}],"limitations":["Verify full Annex II 1.1 conditions for omission, and Article 39; not a universal seven-day deadline for all REACH requests.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0

- inputSha256: `f79d16f61c2e0f797dd58c6b00d279e4ac2657e768858e579115f270e77dfb3c`
- dependencyDigests: `{}`
- passages: p-8703571373963c5e50a73403 (context), p-847365c0b6b7cf4bcbbe2c88 (cited), p-127c37fec4b6ef97ddaf44bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c7dccb2c-a0d8-4500-9c70-4c297c1e3ac0","kind":"obligation","title":"REACH Annex II 1.2 — identified and advised-against uses","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen)."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-847365c0b6b7cf4bcbbe2c88","quote":"Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Describe relevant identified uses; where applicable state uses advised against and reasons.","evidenceIds":["e1","e2"]},"limitations":["The advised-against list need not be exhaustive. Match identified uses with the chemical safety report and exposure scenarios when required.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-2d26baee-df96-453a-88ee-2652b5b67ee1

- inputSha256: `5c8f7c98dd180fd9c28baddf9a3480b5752a1cd6574a99f2004f0a689b91d474`
- dependencyDigests: `{}`
- passages: p-847365c0b6b7cf4bcbbe2c88 (context), p-127c37fec4b6ef97ddaf44bc (cited), p-445f1858b1bc87a4159a881d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2d26baee-df96-453a-88ee-2652b5b67ee1","kind":"obligation","title":"REACH Annex II 1.3 — supplier identification and contact details","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-127c37fec4b6ef97ddaf44bc","quote":"De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-127c37fec4b6ef97ddaf44bc","quote":"Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"Identify the supplier and state full address, telephone and email of the competent person responsible for the sheet.","evidenceIds":["e1","e2"]},"limitations":["Additional requirements may apply to an appointed responsible person or registered supplier. Do not treat contact validation as legal approval.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3

- inputSha256: `761258b4eca33724a7e31fa7f30f6e43653f935e1d617ce19db9fae17d55ad53`
- dependencyDigests: `{}`
- passages: p-9c882505038fc60521b4c28c (context), p-d3577b4ca0b9a45932bc6a66 (cited), p-cba08d1badd0503cace5f551 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6d1afe1e-ece2-4648-84b2-965609b5fbe3","kind":"obligation","title":"REACH Annex II 8.1.1 — applicable national exposure limits","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"Indien beschikbaar moeten voor de stof of voor elk van de stoffen in het mengsel de volgende nationale grenswaarden, alsook de rechtsgrondslag van elk van die grenswaarden, worden vermeld die momenteel van toepassing zijn in de lidstaat waar het veiligheidsinformatieblad wordt verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"Bij de vermelding van de grenswaarden voor beroepsmatige blootstelling moet de in rubriek 3 gespecificeerde chemische identiteit worden gebruikt."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1","e2"]},"action":{"text":"State applicable national limit values and their legal basis where available, using the section 3 chemical identity for occupational exposure limits.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Member State where the SDS is supplied; limit values available.","evidenceIds":["e1","e2"]}],"limitations":["Consult the full list of exposure and biological limit categories and current Belgian law; do not infer actual numeric limits from this passage.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58

- inputSha256: `37288e2857dbfe380c428bb96713272daee6fd6351b9b113a4bb8b458a6127bf`
- dependencyDigests: `{}`
- passages: p-cba08d1badd0503cace5f551 (context), p-736cec6fbf22529b53010540 (cited), p-879cce99687c45e438f1ae11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-11d4fd1e-f401-41e6-b12d-e7ee859d5e58","kind":"obligation","title":"REACH Annex II 8.2.2 — hand protection information in safety data sheets","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"Specificeer — afhankelijk van het gevaar dat met de stof of het mengsel verbonden is en het risico van contact, alsook met betrekking tot de hoeveelheid en de duur van blootstelling van de huid — duidelijk het soort handschoenen dat bij het werken met de stof of het mengsel moet worden gedragen, met inbegrip van:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"het soort materiaal en de dikte,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"de typische of minimumdoorbraaktijd van het handschoenmateriaal."}],"actor":{"text":"Supplier compiling the safety data sheet.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Specify the appropriate glove type, including material, thickness and typical or minimum breakthrough time.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Depends on hazard, contact risk and amount and duration of skin exposure.","evidenceIds":["e1","e2","e3"]}],"limitations":["Annex II section 8.2.2(b)(i), not Article 135. Information requirement on supplier, not a universal glove specification; site PPE selection requires a separate workplace assessment.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48

- inputSha256: `12a5cb61bc2610ade428918b6a7192bba795d68a4c6958ad1c2081963e467e3c`
- dependencyDigests: `{}`
- passages: p-cba08d1badd0503cace5f551 (context), p-736cec6fbf22529b53010540 (cited), p-879cce99687c45e438f1ae11 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed7d6a53-727d-46c5-983d-1a3b6b318c48","kind":"obligation","title":"REACH Annex II 8.2.2(c) — respiratory protection information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-736cec6fbf22529b53010540","quote":"Specificeer voor gassen, dampen, nevel of stof, afhankelijk van het gevaar en het risico van blootstelling, het soort te gebruiken beschermingsmiddel, zoals luchtzuiverende ademhalingstoestellen met vermelding van het eigenlijke zuiverende element (patroon of filterbus), doeltreffende deeltjesfilters en doeltreffende maskers, of onafhankelijke ademhalingsapparatuur."}],"actor":{"text":"Supplier compiling a safety data sheet.","evidenceIds":["e1"]},"action":{"text":"Specify respiratory protection type for gases, vapours, mist or dust, including the relevant filtering element or equipment where appropriate.","evidenceIds":["e1"]},"conditions":[{"text":"Based on hazard and exposure risk.","evidenceIds":["e1"]}],"limitations":["Annex II 8.2.2(c), not Article 135. This is a supplier information duty; actual worker protection depends on the workplace assessment.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-fbb004fdc46020524e617224 (context by lk-2409cbcb)

```text
2.
een beoordeling van de gevaren van fysisch-chemische eigenschappen voor de gezondheid van de mens;
3.
een beoordeling van de gevaren voor het milieu;
4.
een PBT- en zPzB-beoordeling.
0.6.2. Overeenkomstig de hoofdstukken 5 en 6 van deze bijlage omvat de chemischeveiligheidsbeoordeling in de in punt 0.6.3 bedoelde gevallen ook de volgende stappen 5 en 6:
5.
een beoordeling van de blootstelling
5.1.
de opstelling van blootstellingsscenario's (of de vaststelling van passende gebruiks- en blootstellingscategorieën, indien opportuun);
5.2.
het schatten van de blootstelling;
6.
een risicokarakterisering.
▼M51
0.6.3. Indien de fabrikant of importeur op grond van de stappen 1 tot en met 4 concludeert dat de stof of, in voorkomend geval, nanovormen daarvan voldoet of voldoen aan de criteria voor een van de volgende gevarenklassen of -categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 of als PBT of zPzB moet of moeten worden beschouwd, moet de chemischeveiligheidsbeoordeling overeenkomstig de hoofdstukken 5 en 6 van deze bijlage ook de stappen 5 en 6 omvatten:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
```

### eu-reach-regulation-1907-2006 p-b21c28c8e75ebf0f37dcfc9d (cited by lk-2409cbcb)

```text
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼M10
0.6.4. Een samenvatting van alle relevante informatie die bij de behandeling van de bovengenoemde punten is gebruikt, wordt opgenomen in de desbetreffende rubriek van het chemischeveiligheidsrapport (zie hoofdstuk 7).
▼C1
0.7. Het belangrijkste onderdeel van het gedeelte van het chemischeveiligheidsrapport over de blootstelling is de beschrijving van de blootstellingsscenario's die van toepassing zijn bij vervaardiging door de fabrikant, bij eigen gebruik door de fabrikant of de importeur alsmede van de blootstellingsscenario's die de fabrikant of importeur aanbevelen voor het geïdentificeerde gebruik.
Een blootstellingsscenario is de reeks voorwaarden waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze reeksen voorwaarden bevatten een beschrijving van zowel de risicobeheersmaatregelen als de operationele omstandigheden die de fabrikant of importeur heeft toegepast en die hij downstreamgebruikers aanbeveelt toe te passen.
Indien de stof in de handel wordt gebracht, worden de toepasselijke blootstellingsscenario's, met inbegrip van de risicobeheersmaatregelen en operationele omstandigheden, overeenkomstig bijlage II in een bijlage bij het veiligheidsinformatieblad vermeld.
0.8. Hoe gedetailleerd een blootstellingsscenario moet worden beschreven, zal per geval sterk verschillen en is afhankelijk van het gebruik van een stof, de gevaarlijke eigenschappen ervan en de hoeveelheid informatie waarover de fabrikant of importeur beschikt. In blootstellingsscenario's kunnen de passende risicobeheersmaatregelen voor verschillende afzonderlijke processen of gebruiksvormen van een stof worden beschreven. Een blootstellingsscenario kan zodoende een breed scala van processen of gebruiksvormen bestrijken. Naar blootstellingsscenario's die een groot aantal verschillende processen of gebruiken omvatten, kan worden verwezen onder de benaming blootstellingscategorieën. In het vervolg van deze bijlage I en bijlage II omvat de term „blootstellingsscenario” tevens eventuele blootstellingscategorieën.
0.9. Wanneer informatie overeenkomstig bijlage XI niet noodzakelijk is, wordt dit feit in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld en wordt daarbij verwezen naar de motivering in het technisch dossier. Het feit dat geen informatie vereist is, wordt ook in het veiligheidsinformatieblad vermeld.
0.10. De risico's die samenhangen met specifieke effecten, zoals de aantasting van de ozonlaag, het vermogen tot vorming van fotochemische ozon, sterke geuren en bederf, waarvoor de procedures van de punten 1 tot en met 6 niet uitvoerbaar zijn, worden per geval beoordeeld en de fabrikant of importeur geeft in het chemischeveiligheidsrapport een volledige beschrijving en motivering van deze beoordelingen en een samenvatting in het veiligheidsinformatieblad.
0.11. Bij de beoordeling van het risico dat verbonden is aan het gebruik van een of meerdere stoffen in een specifiek ►M3 mengsel ◄ (bijvoorbeeld een legering) wordt rekening gehouden met de wijze waarop de samenstellende stoffen in de chemische matrix zijn gebonden.
▼M51
0.11 bis. Indien de chemischeveiligheidsbeoordeling betrekking heeft op nanovormen, moet een passende meeteenheid voor de beoordeling en presentatie van de resultaten van de stappen 1 tot en met 6 van de in de punten 0.6.1 en 0.6.2 beschreven chemischeveiligheidsbeoordeling worden overwogen, en moet de motivering daarvan in het chemischeveiligheidsrapport worden vermeld en in het veiligheidsinformatieblad worden samengevat. De voorkeur gaat daarbij uit naar een presentatie met behulp van meerdere meeteenheden, waaronder een meeteenheid naar massa. Indien mogelijk, wordt een methode voor de onderlinge omrekening aangegeven.
▼C1
0.12. Wanneer de in deze bijlage beschreven methoden niet geschikt zijn, worden in het chemischeveiligheidsrapport de gebruikte alternatieve methoden gedetailleerd beschreven en gemotiveerd.
0.13. In deel A van het chemischeveiligheidsrapport wordt een verklaring opgenomen dat de in de desbetreffende blootstellingsscenario's voor het eigen gebruik van de fabrikant of importeur geschetste risicobeheersmaatregelen door de fabrikant of importeur worden toegepast en dat de blootstellingsscenario's voor het geïdentificeerde gebruik worden meegedeeld aan de distributeurs en downstreamgebruikers in het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-d46b4cb1dd5127f2324400a5 (context by lk-2409cbcb)

```text
1. BEOORDELING VAN DE GEVAREN VOOR DE GEZONDHEID VAN DE MENS
1.0. Inleiding
▼M10
1.0.1. De beoordeling van de gevaren voor de gezondheid van de mens is bedoeld om de indeling van een stof overeenkomstig Verordening (EG) nr. 1272/2008 te bepalen en om de blootstellingsniveaus te bepalen die bij de blootstelling van de mens aan de stof niet mogen worden overschreden. Dit blootstellingsniveau wordt de afgeleide dosis zonder effect (derived no-effect level — DNEL) genoemd.
1.0.2. Bij de beoordeling van de gevaren voor de menselijke gezondheid wordt gekeken naar het toxicokinetisch profiel (met name absorptie, metabolisme, distributie en eliminatie) van de stof en van de volgende groepen van effecten:
1)
acute effecten zoals acute toxiciteit, irritatie en corrosiviteit;
2)
sensibilisering;
3)
toxiciteit bij herhaalde toediening, en
4)
CMR-effecten (kankerverwekkendheid, mutageniteit voor kiemcellen en voortplantingstoxiciteit).
Op basis van alle beschikbare informatie wordt indien nodig ook naar andere effecten gekeken.
▼C1
1.0.3. De beoordeling van de gevaren omvat de volgende vier stappen:
stap 1
:
evaluatie van andere informatie dan over de mens;
stap 2
```

### eu-reach-regulation-1907-2006 p-512d94607573df79108bb092 (context by lk-acfabdc2)

```text
9.1. Titel van blootstellingsscenario 1
9.1.1. Blootstellingsscenario
9.1.2. Beoordeling van de blootstelling
9.2. Titel van blootstellingsscenario 2
9.2.1. Blootstellingsscenario
9.2.2. Beoordeling van de blootstelling
enz.
10. KARAKTERISERING VAN DE RISICO'S
10.1. Titel van blootstellingsscenario 1
10.1.1. Gezondheid van de mens
10.1.1.1. Werknemers
10.1.1.2. Consumenten
10.1.1.3. Indirecte blootstelling van de mens via het milieu
10.1.2. Milieu
10.1.2.1. Aquatisch compartiment (inclusief sediment)
10.1.2.2. Terrestrisch compartiment
10.1.2.3. Luchtcompartiment
10.1.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
10.2. Titel van blootstellingsscenario 2
10.2.1. Gezondheid van de mens
```

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (cited by lk-acfabdc2, lk-596c8184, lk-e2db8334)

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

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (cited by lk-acfabdc2, lk-596c8184, lk-e2db8334, lk-bab95e9a, lk-c7dccb2c; excerpt, full text: grep docs/legal-knowledge/generated/sources/eu-reach-regulation-1907-2006.md)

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
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of nationale regelgeving van toepassing is. Punt 14.7 beveelt aan om essentiële informatie over de indeling op te nemen wanneer een dergelijke lading in bulk wordt vervoerd overeenkomstig de desbetreffende instrumenten van de IMO. Schepen die olie of brandstofolie, als omschreven in bijlage I bij het Marpol-Verdrag ( 33 ), in bulk vervoeren of stookolie bunkeren, moeten vóór het laden worden voorzien van een “material safety data sheet” overeenkomstig de resolutie “Recommendations for Material Safety Data Sheets (MSDS) for MARPOL Annex I Oil Cargo and Oil Fuel” (MSC.286(86)) van de Maritieme Veiligheidscommissie van de IMO. Met het oog op een geharmoniseerd veiligheidsinformatieblad voor maritiem en niet-maritiem gebruik mogen de aanvullende bepalingen van Resolutie MSC.286(86) daarom in voorkomend geval bij het vervoer over zee van ladingen en mariene stookolie die onder bijlage I bij Marpol vallen, worden opgenomen in de veiligheidsi
[... 380 characters after]
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (cited by lk-596c8184, lk-e2db8334, lk-bab95e9a, lk-c7dccb2c, lk-2d26baee)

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

### eu-reach-regulation-1907-2006 p-127c37fec4b6ef97ddaf44bc (cited by lk-bab95e9a, lk-c7dccb2c, lk-2d26baee)

```text
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
De verstrekker van het veiligheidsinformatieblad, of het nu de fabrikant, de importeur, de enige vertegenwoordiger, de downstreamgebruiker of de distributeur is, moet worden geïdentificeerd. Vermeld het volledige adres en het telefoonnummer van de verstrekker, evenals een e-mailadres van een bevoegde persoon die voor het veiligheidsinformatieblad verantwoordelijk is.
Wanneer de verstrekker niet gevestigd is in de lidstaat waar de stof of het mengsel in de handel wordt gebracht en hij voor die lidstaat een verantwoordelijke persoon heeft aangewezen, moet ook het volledige adres en het telefoonnummer van die verantwoordelijke persoon worden vermeld.
Wanneer een enige vertegenwoordiger werd aangewezen, mogen eveneens de contactgegevens van de fabrikant of formuleerder van buiten de Unie worden verstrekt.
Voor registranten moet de informatie over de leverancier van het veiligheidsinformatieblad en, in voorkomend geval, over de leverancier van de stof of het mengsel overeenkomen met de in de registratie gegeven informatie over de identiteit van de fabrikant, de importeur of de enige vertegenwoordiger.
1.4. Telefoonnummer voor noodgevallen
Verwijs naar diensten voor informatie in noodgevallen. Wanneer er een officieel adviesorgaan bestaat in de lidstaat waar de stof of het mengsel in de handel wordt gebracht (dat kan het orgaan zijn dat verantwoordelijk is voor het ontvangen van informatie in verband met de gezondheid van artikel 45 van Verordening (EG) nr. 1272/2008), moet het telefoonnummer daarvan worden vermeld, en kan dat volstaan. Wanneer de beschikbaarheid van dergelijke diensten om eender welke reden beperkt is, zoals bijvoorbeeld door openingstijden, of wanneer er beperkingen zijn wat het soort informatie betreft dat wordt verstrekt, moet dat duidelijk worden vermeld.
2. RUBRIEK 2: Identificatie van de gevaren
In deze rubriek van het veiligheidsinformatieblad worden de gevaren van de stof of het mengsel en de passende waarschuwingen voor die gevaren beschreven.
2.1. Indeling van de stof of het mengsel
Voor de indeling van een stof of een mengsel moeten de indelingscriteria van Verordening (EG) nr. 1272/2008 worden toegepast. Wanneer de leverancier voor opname in de inventaris van indelingen en etiketteringen informatie over de stof heeft verstrekt overeenkomstig artikel 40 van Verordening (EG) nr. 1272/2008 of die informatie heeft verstrekt als onderdeel van een registratie op grond van deze verordening, moet in het veiligheidsinformatieblad dezelfde indeling worden vermeld.
Indien het mengsel niet voldoet aan de indelingscriteria overeenkomstig Verordening (EG) nr. 1272/2008, moet dat duidelijk worden vermeld.
Informatie over de stoffen in het mengsel moet in punt 3.2 worden vermeld.
Indien de indeling, met inbegrip van de gevarenaanduidingen, niet volledig is uitgeschreven, moet worden verwezen naar rubriek 16, waar de volledige tekst van elke indeling, met inbegrip van elke gevarenaanduiding, moet worden vermeld.
De belangrijkste nadelige fysische, gezondheids- en milieueffecten moeten in de rubrieken 9 tot en met 12 van het veiligheidsinformatieblad worden opgenomen en zodanig worden geformuleerd dat een leek de gevaren van de stof of het mengsel kan identificeren.
2.2. Etiketteringselementen
Overeenkomstig Verordening (EG) nr. 1272/2008 moeten, volgens de indeling, minstens de volgende elementen op het etiket voorkomen: gevarenpictogram(men), signaalwoord(en), gevarenaanduiding(en) en veiligheidsaanbeveling(en). Een grafische reproductie van het hele gevarenpictogram in zwart-wit of een grafische reproductie van alleen het symbool mag worden gebruikt in de plaats van het kleurenpictogram van Verordening (EG) nr. 1272/2008.
De passende etiketteringselementen moeten overeenkomstig artikel 25, leden 1 tot en met 6, en artikel 32, lid 6, van Verordening (EG) nr. 1272/2008 worden verstrekt.
2.3. Andere gevaren
Vermeld informatie over het feit of de stof voldoet aan de criteria voor persistente, bioaccumulerende en toxische of zeer persistente en zeer bioaccumulerende stoffen overeenkomstig bijlage XIII, of de stof is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst van stoffen met hormoonontregelende eigenschappen, en of de stof een stof is die overeenkomstig de criteria van Gedelegeerde Verordening (EU) 2017/2100 van de Commissie ( 35 ) of Verordening (EU) 2018/605 van de Commissie ( 36 ) als een stof met hormoonontregelende eigenschappen is aangemerkt. Vermeld voor mengsels informatie voor elke stof die in het mengsel aanwezig is in een concentratie die gelijk is aan of hoger is dan 0,1 gewichtsprocent.
```

### eu-reach-regulation-1907-2006 p-445f1858b1bc87a4159a881d (context by lk-2d26baee)

```text
Verstrek informatie over andere gevaren die geen indeling tot gevolg hebben, maar die het algemene gevaar van de stof of het mengsel kunnen vergroten, zoals de vorming van luchtvervuilende stoffen tijdens het harden of verwerken, stofvorming, explosieve eigenschappen die niet voldoen aan de indelingscriteria van deel 2, punt 2.1, van bijlage I bij Verordening (EG) nr. 1272/2008, gevaar van stofexplosie, kruisgevoeligheid, verstikking, bevriezing, eventuele hoge geur- of smaakkracht, of milieueffecten zoals gevaren voor in de bodem levende organismen of het fotochemische vermogen tot ozonvorming. Bij gevaar voor een stofexplosie is de vermelding “Kan een explosief mengsel van stof en lucht vormen” gepast.
3. RUBRIEK 3: Samenstelling en informatie over de bestanddelen
In deze rubriek van het veiligheidsinformatieblad wordt de chemische identiteit van het (de) ingrediënt(en) van de stof of het mengsel beschreven, alsook de onzuiverheden en stabiliserende additieven zoals hieronder uiteengezet. Vermeld passende en beschikbare veiligheidsinformatie over oppervlaktechemie.
3.1. Stoffen
Verstrek de chemische identiteit van het hoofdbestanddeel van de stof door ten minste de productidentificatie of een van de andere identificatiemiddelen uit punt 1.1 te vermelden.
De chemische identiteit van eventuele onzuiverheden, stabiliserende additieven, of individuele bestanddelen die niet het hoofdbestanddeel zijn, en die zelf zijn ingedeeld en tot de indeling van de stof bijdragen, moet als volgt worden verstrekt:
a)
de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008;
b)
wanneer de productidentificatie niet beschikbaar is, een van de andere namen (triviale naam, handelsnaam, afkorting) of identificatienummers.
De specifieke concentratiegrens, de M-factor en de acute toxiciteitsschatting voor stoffen die zijn opgenomen in deel 3 van bijlage VI bij Verordening (EG) nr. 1272/2008 of zijn vastgesteld overeenkomstig bijlage I bij die verordening, moeten worden vermeld indien zij beschikbaar zijn.
Als de stof geregistreerd is en een nanovorm omvat, moeten de deeltjeskenmerken die de in bijlage VI beschreven nanovorm specificeren, worden vermeld.
Als de stof niet geregistreerd is, maar het veiligheidsinformatieblad nanovormen bestrijkt waarvan de deeltjeskenmerken gevolgen hebben voor de veiligheid van de stof, moeten die kenmerken worden vermeld.
Leveranciers van stoffen kunnen ervoor kiezen daarnaast ook alle bestanddelen, waaronder ook niet-ingedeelde bestanddelen, te vermelden.
In dit punt kan ook informatie over stoffen met meerdere bestanddelen worden verstrekt.
3.2. Mengsels
Voor ten minste alle stoffen waarnaar in de punten 3.2.1 of 3.2.2 wordt verwezen, moet de productidentificatie worden vermeld, alsook de concentratie of het concentratiebereik en de indeling. Leveranciers van mengsels kunnen ervoor kiezen daarnaast alle stoffen in het mengsel te vermelden, waaronder ook stoffen die niet aan de indelingscriteria voldoen. Aan de hand van deze informatie moet de afnemer gemakkelijk de gevaren van de stoffen in het mengsel kunnen identificeren. De gevaren van het mengsel zelf moeten in rubriek 2 worden vermeld.
De concentraties van de stoffen in een mengsel moeten op een van de volgende wijzen worden beschreven:
a)
exacte percentages in afnemende volgorde per massa of volume, wanneer dat technisch mogelijk is;
```

### eu-reach-regulation-1907-2006 p-9c882505038fc60521b4c28c (context by lk-6d1afe1e)

```text
b)
Maatregelen voor het beheersen van de gevolgen van:
i)
weersomstandigheden;
ii)
omgevingsdruk;
iii)
temperatuur;
iv)
zonlicht;
v)
vochtgehalte, en
vi)
trillingen;
c)
Hoe de stof of het mengsel intact te houden door gebruik te maken van:
i)
stabilisatoren, en
ii)
antioxidanten;
```

### eu-reach-regulation-1907-2006 p-d3577b4ca0b9a45932bc6a66 (cited by lk-6d1afe1e)

```text
d)
Ander advies zoals:
i)
ventilatievereisten;
ii)
specifieke ontwerpen voor opslagruimten of -vaten (inclusief tussenschotten en ventilatie);
iii)
indien relevant, maximale hoeveelheid die in bepaalde omstandigheden mag worden opgeslagen, en
iv)
compatibele verpakkingen.
7.3. Specifiek eindgebruik
Voor stoffen en mengsels die voor specifiek eindgebruik zijn ontworpen, moeten gedetailleerde en praktische aanbevelingen worden geformuleerd voor het in punt 1.2 bedoelde geïdentificeerde gebruik. Indien een blootstellingsscenario is bijgevoegd, kan daarnaar worden verwezen; zo niet moet de informatie overeenkomstig de punten 7.1 en 7.2 worden verstrekt. Indien een actor in de toeleveringsketen voor het mengsel een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat het veiligheidsinformatieblad en de blootstellingsscenario’s overeenkomen met het chemischeveiligheidsrapport voor het mengsel in plaats van met de chemischeveiligheidsrapporten voor elke stof in het mengsel. Wanneer er specifieke richtsnoeren voor de industrie of de sector bestaan, kan daarnaar in detail worden verwezen (met vermelding van de bron en de datum van afgifte van de richtsnoeren).
8. RUBRIEK 8: Maatregelen ter beheersing van blootstelling/persoonlijke bescherming
In deze rubriek van het veiligheidsinformatieblad moeten de toepasselijke grenswaarden voor beroepsmatige blootstelling en de nodige risicobeheersingsmaatregelen worden beschreven.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in deze rubriek van het veiligheidsinformatieblad overeenstemmen met de informatie die in het chemischeveiligheidsrapport voor het geïdentificeerde gebruik is gegeven en met de blootstellingsscenario’s met de beschrijving van de risicobeheersing van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
8.1. Controleparameters
8.1.1. Indien beschikbaar moeten voor de stof of voor elk van de stoffen in het mengsel de volgende nationale grenswaarden, alsook de rechtsgrondslag van elk van die grenswaarden, worden vermeld die momenteel van toepassing zijn in de lidstaat waar het veiligheidsinformatieblad wordt verstrekt. Bij de vermelding van de grenswaarden voor beroepsmatige blootstelling moet de in rubriek 3 gespecificeerde chemische identiteit worden gebruikt.
8.1.1.1. de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie voor beroepsmatige blootstelling overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU van de Commissie ( 37 );
8.1.1.2. de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie overeenkomstig Richtlijn 2004/37/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.3. alle andere nationale grenswaarden voor beroepsmatige blootstelling;
```

### eu-reach-regulation-1907-2006 p-cba08d1badd0503cace5f551 (context by lk-6d1afe1e, lk-11d4fd1e, lk-ed7d6a53)

```text
8.1.1.4. de nationale biologische grenswaarden die overeenstemmen met de biologische grenswaarden van de Unie overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.5. alle andere nationale biologische grenswaarden.
8.1.2. Verstrek minstens voor de meest relevante stoffen informatie over de huidige aanbevolen monitoringprocedures.
8.1.3. Indien bij het beoogde gebruik van de stof of het mengsel luchtvervuilende stoffen worden gevormd, moeten daarvoor toepasselijke grenswaarden voor beroepsmatige blootstelling en/of biologische grenswaarden worden vermeld.
8.1.4. Indien een chemischeveiligheidsrapport vereist is, of een DNEL overeenkomstig punt 1.4 van bijlage I dan wel een PNEC overeenkomstig punt 3.3 van bijlage I beschikbaar is, moeten de relevante DNEL’s en PNEC’s voor de stof worden gegeven voor de blootstellingsscenario’s van het chemischeveiligheidsrapport die in de bijlage bij het veiligheidsinformatieblad zijn beschreven.
8.1.5. Indien de stoffen of mengsels voor beheersingsdoeleinden in groepen worden ingedeeld (“control banding”) om beslissingen te nemen over risicobeheersmaatregelen in verband met specifiek gebruik, moeten voldoende details worden verstrekt om een doeltreffend risicobeheer mogelijk te maken. De context en de beperkingen van de specifieke aanbeveling om de stoffen of mengsels voor beheersingsdoeleinden in groepen in te delen, moeten worden toegelicht.
8.2. Maatregelen ter beheersing van blootstelling
De informatie waarnaar in dit punt wordt gevraagd, moet worden verstrekt tenzij een blootstellingsscenario met die informatie bij het veiligheidsinformatieblad is gevoegd.
Wanneer de leverancier heeft afgezien van een test krachtens rubriek 3 van bijlage XI, moet hij de specifieke gebruiksomstandigheden vermelden die verantwoorden waarom van de test werd afgezien.
Wanneer een stof is geregistreerd als een (locatiegebonden of vervoerd) geïsoleerd tussenproduct, moet de leverancier verklaren dat dit veiligheidsinformatieblad in overeenstemming is met de specifieke voorwaarden die de registratie overeenkomstig artikel 17 of 18 rechtvaardigen.
8.2.1. Passende technische maatregelen
De beschrijving van passende maatregelen ter beheersing van blootstelling moet verband houden met het geïdentificeerde gebruik van de stof of het mengsel bedoeld in punt 1.2. Deze informatie moet volstaan om het de werkgever mogelijk te maken in voorkomend geval een beoordeling uit te voeren van het risico voor de veiligheid van de gezondheid van de werknemers ingevolge de aanwezigheid van de stof of het mengsel overeenkomstig de artikelen 4 tot en met 6 van Richtlijn 98/24/EG en de artikelen 3 tot en met 5 van Richtlijn 2004/37/EG.
Deze informatie moet een aanvulling vormen op de reeds in rubriek 7 verstrekte gegevens.
8.2.2. Individuele beschermingsmaatregelen, zoals persoonlijke beschermingsmiddelen
8.2.2.1. De informatie over het gebruik van persoonlijke beschermingsmiddelen moet in overeenstemming zijn met goede beroepsmatige hygiënepraktijken en samengaan met andere beheersingsmaatregelen, zoals technische maatregelen, ventilatie en isolatie. In voorkomend geval moet worden verwezen naar rubriek 5 voor specifiek advies inzake persoonlijke beschermingsmiddelen tegen vuur/chemische stoffen.
8.2.2.2. Rekening houdend met Verordening (EU) 2016/425 van het Europees Parlement en de Raad ( 38 ) en verwijzend naar de desbetreffende CEN-normen, moeten gedetailleerde specificaties worden verstrekt over welk beschermingsmiddel doeltreffende en geschikte bescherming biedt, zoals:
a)
Bescherming van de ogen/het gezicht
Het vereiste soort bescherming van de ogen/het gezicht moet worden vastgesteld op grond van het gevaar dat de stof of het mengsel inhoudt en van het risico van contact, zoals veiligheidsbrillen, veiligheidsstofbrillen, gezichtsschermen.
b)
```

### eu-reach-regulation-1907-2006 p-736cec6fbf22529b53010540 (cited by lk-11d4fd1e, lk-ed7d6a53)

```text
Bescherming van de huid
i)
Bescherming van de handen
Specificeer — afhankelijk van het gevaar dat met de stof of het mengsel verbonden is en het risico van contact, alsook met betrekking tot de hoeveelheid en de duur van blootstelling van de huid — duidelijk het soort handschoenen dat bij het werken met de stof of het mengsel moet worden gedragen, met inbegrip van:
—
het soort materiaal en de dikte,
—
de typische of minimumdoorbraaktijd van het handschoenmateriaal.
Vermeld zo nodig extra maatregelen voor de bescherming van de handen.
ii)
Andere maatregelen
Specificeer, indien andere lichaamsdelen dan de handen moeten worden beschermd, het soort en de kwaliteit van de vereiste beschermingsmiddelen — zoals kaphandschoenen, laarzen, overalls — afhankelijk van de gevaren die met de stof of het mengsel verbonden zijn en het risico van contact.
Vermeld zo nodig extra maatregelen voor de bescherming van de huid en specifieke hygiënische maatregelen.
c)
Bescherming van de ademhalingswegen
Specificeer voor gassen, dampen, nevel of stof, afhankelijk van het gevaar en het risico van blootstelling, het soort te gebruiken beschermingsmiddel, zoals luchtzuiverende ademhalingstoestellen met vermelding van het eigenlijke zuiverende element (patroon of filterbus), doeltreffende deeltjesfilters en doeltreffende maskers, of onafhankelijke ademhalingsapparatuur.
d)
Thermische gevaren
Wanneer wordt vermeld dat voor materialen die een thermisch gevaar inhouden beschermingsmiddelen moeten worden gedragen, moet bijzondere aandacht worden besteed aan de constructie van het persoonlijke beschermingsmiddel.
8.2.3. Beheersing van milieublootstelling
```

### eu-reach-regulation-1907-2006 p-879cce99687c45e438f1ae11 (context by lk-11d4fd1e, lk-ed7d6a53)

```text
Verstrek de informatie die de werkgever nodig heeft om zijn verplichtingen in verband met de Uniewetgeving inzake milieubescherming na te komen.
Indien een chemischeveiligheidsrapport vereist is, moet voor de blootstellingsscenario’s als beschreven in de bijlage bij het veiligheidsinformatieblad een samenvatting worden verstrekt van de risicobeheersmaatregelen die de blootstelling van het milieu aan de stof naar behoren beheersen.
9. RUBRIEK 9: Fysische en chemische eigenschappen
Vermeld indien relevant in deze rubriek van het veiligheidsinformatieblad de empirische gegevens met betrekking tot de stof of het mengsel. Artikel 8, lid 2, van Verordening (EG) nr. 1272/2008 is van toepassing.
Verstrek, opdat de juiste beheersingsmaatregelen kunnen worden genomen, alle relevante informatie over de stof of het mengsel. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
Ingeval de informatie niet geldt voor het mengsel als geheel, moet duidelijk worden vermeld op welke stof in het mengsel de informatie betrekking heeft.
De gerapporteerde eigenschappen moeten duidelijk worden geïdentificeerd en gerapporteerd in de passende meeteenheden. De bepalingsmethode moet worden vermeld, met inbegrip van de meet- en referentieomstandigheden, indien dat relevant is voor de interpretatie van de getalwaarde. Tenzij anders bepaald, zijn de standaardomstandigheden van temperatuur en druk respectievelijk 20 °C en 101,3 kPa.
De in de punten 9.1 en 9.2 genoemde eigenschappen kunnen in de vorm van een lijst worden gepresenteerd. Indien dat passend wordt geacht, kan de volgorde van de eigenschappen in de punten verschillend zijn.
9.1. Informatie over fysische en chemische basiseigenschappen
Elk veiligheidsinformatieblad moet de hieronder genoemde eigenschappen vermelden. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moet dat duidelijk worden aangegeven, zo mogelijk met vermelding van de redenen daarvoor.
a)
Fysische toestand
Vermeld de fysische toestand (gas, vloeistof of vaste stof), bij voorkeur onder standaardomstandigheden van temperatuur en druk.
De definities van de termen gas, vloeistof en vaste stof in punt 1.0 van bijlage I bij Verordening (EG) nr. 1272/2008 zijn van toepassing.
b)
Kleur
Vermeld de kleur van de stof of het mengsel zoals geleverd.
Wanneer één veiligheidsinformatieblad wordt gebruikt voor varianten van een mengsel die verschillende kleuren kunnen hebben, kan de term “verschillende” worden gebruikt om de kleur te beschrijven.
c)
Geur
```

