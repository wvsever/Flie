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
  "seconds": 14.9,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.5,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44

- inputSha256: `3f7470f4c80b573fe8fb9e32cfd265f45da0383df69cca9d919f5114642a84f5`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44","kind":"obligation","title":"REACH Article 31(3)(c) — requested safety sheet for mixture with occupational exposure limit substance","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:"}],"actor":{"text":"Supplier of a mixture not classified as hazardous within Article 31(3).","evidenceIds":["e1","e2"]},"action":{"text":"Provide an Annex II safety data sheet on the recipient's request if the mixture contains a substance with a Community occupational exposure limit.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Recipient requests the sheet; mixture contains a substance with a Community occupational exposure limit; mixture meets Article 31(3) introductory conditions.","evidenceIds":["e1","e2"]}],"limitations":["The introductory conditions and request are in Article 31(3), preceding passage; check applicable exposure limits and the full paragraph. Other triggers in points (a) and (b) are separate.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b

- inputSha256: `be55e844cddb29301cff158c1a8ae8e00dad50eb74291d12b2bf6518f0ada65f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-24609967f83c1cfcca4b56ac (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (cited), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b","kind":"obligation","title":"REACH Article 31(1)(b) — safety data sheet for PBT or vPvB substances","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2c07e7517fbd8b506c025bb2","quote":"indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of"}],"actor":{"text":"Supplier of a substance meeting the Annex XIII PBT or vPvB criteria.","evidenceIds":["e1","e2"]},"action":{"text":"Provide the recipient with an Annex II safety data sheet.","evidenceIds":["e1","e2"]},"conditions":[{"text":"PBT or vPvB substance under Annex XIII.","evidenceIds":["e1","e2"]}],"limitations":["Verify the substance and applicable Annex XIII criteria; distinguish substance and mixture requirements.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a

- inputSha256: `aff6c889f249970be584f342b7a0fe06ddaa27db453f8eabf0b82fea33b7b20f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (context), eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (cited), eu-reach-regulation-1907-2006/p-296eff7ee8ef4f3eb03a5fcb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a","kind":"obligation","title":"REACH Annex II 11.1.1 and 11.1.4 — reasons for nonclassification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Voor elke gevarenklasse of onderverdeling daarvan moet informatie worden verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-3fedf88ea9421417e85d8bb9","quote":"Wanneer niet is voldaan aan de indelingscriteria voor een specifieke gevarenklasse, moet informatie voor onderbouwing van die conclusie worden verstrekt."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2"]},"action":{"text":"Provide information for each hazard class or subdivision and substantiate a conclusion that classification criteria are not met.","evidenceIds":["e1","e2"]},"limitations":["Read 11.1.1 in full for distinctions between unavailable, inadequate and adequate data that do not meet classification criteria. No classification decision can be derived solely from this proposition.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c2909afd-338b-44c8-8af7-273e319704f6

- inputSha256: `0c36d7ed0e6efe336a5ae1c94c117632ec780160c049a5bd16e6c49a19702b35`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-11c76841433d476c57d25e21 (context), eu-reach-regulation-1907-2006/p-93ef8c9a4a2a462bdb1f3f68 (cited), eu-reach-regulation-1907-2006/p-80249697ee5a09094aa80c15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c2909afd-338b-44c8-8af7-273e319704f6","kind":"obligation","title":"REACH Annex II 15.1 — authorisation restrictions and conditions in SDS","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-93ef8c9a4a2a462bdb1f3f68","quote":"Wanneer de stof of het mengsel als behandeld in dit veiligheidsinformatieblad aan specifieke bepalingen van de Unie inzake bescherming van de menselijke gezondheid en het milieu is onderworpen (zoals krachtens titel VII verleende autorisaties of krachtens titel VIII opgelegde beperkingen), moeten deze worden vermeld."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-93ef8c9a4a2a462bdb1f3f68","quote":"Indien een op grond van titel VII verleende autorisatie aan een downstreamgebruiker van de stof of het mengsel voorwaarden of monitoringregelingen oplegt, moeten deze worden vermeld."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2"]},"action":{"text":"State applicable specific EU human-health and environmental provisions, including authorisations and restrictions, and any downstream-user conditions or monitoring arrangements imposed by an authorisation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Relevant specific provisions apply; authorisation conditions or monitoring arrangements where imposed.","evidenceIds":["e1","e2"]}],"limitations":["Verify current Annex XIV/XVII entries and the actual authorisation decision; the SDS is not the authorisation itself.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c8a93f09-a450-4926-bbb0-25dc8df1f491

- inputSha256: `252023cce0bd136fe9f997bf498ae9cedd45b92c34d2c1a4c39040e11759ab33`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a4ae69ab529365ecac9676c7 (context), eu-reach-regulation-1907-2006/p-11c76841433d476c57d25e21 (cited), eu-reach-regulation-1907-2006/p-93ef8c9a4a2a462bdb1f3f68 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8a93f09-a450-4926-bbb0-25dc8df1f491","kind":"obligation","title":"REACH Annex II 13.1 — waste treatment and contaminated packaging","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"specificeert afvalverwerkingsrecipiënten en -methoden, met inbegrip van de passende afvalverwerkingsmethoden voor zowel de stof en het mengsel als de verontreinigde verpakking (bijvoorbeeld verbranding, recycling, storten);"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"specificeert de fysische/chemische eigenschappen die van invloed kunnen zijn op de afvalverwerkingsopties;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"ontmoedigt de lozing van afvalwater in het milieu;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"vermeldt in voorkomend geval speciale voorzorgsmaatregelen voor een aanbevolen afvalverwerkingsoptie."},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"Er wordt verwezen naar eventuele bepalingen van de Unie inzake afval; indien deze ontbreken, wordt verwezen naar relevante nationale of regionale bepalingen."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Specify waste treatment containers and methods for the substance or mixture and contaminated packaging; relevant properties and precautions; discourage wastewater discharge and refer to applicable waste provisions.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["SDS content is not a waste permit, waste classification or permission to discharge; check Belgian regional waste rules separately.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-d9ee77bd-4b86-42d7-923d-e043e95129b8

- inputSha256: `fad02b976574728faddfd40c724135ccb13f546e01496cadfe394d291ce60d96`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-60658d1af0f79b212f61a757 (context), eu-reach-regulation-1907-2006/p-9234c19e03f7be0cdc55de03 (cited), eu-reach-regulation-1907-2006/p-20be1faa4da3e2d8bfb0271c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d9ee77bd-4b86-42d7-923d-e043e95129b8","kind":"obligation","title":"REACH Annex XII step 1 — exposure scenarios for uncovered uses","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9234c19e03f7be0cdc55de03","quote":"De downstreamgebruiker ontwikkelt overeenkomstig bijlage I, punt 5, blootstellingsscenario's voor de gebruiken die niet vermeld zijn in het veiligheidsinformatieblad dat hem is verstrekt."}],"actor":{"text":"Downstream user conducting an Annex XII chemical safety assessment.","evidenceIds":["e1"]},"action":{"text":"Develop Annex I section 5 exposure scenarios for uses not listed in the supplied safety data sheet.","evidenceIds":["e1"]},"conditions":[{"text":"Uses not covered by supplied SDS; Annex XII assessment applies.","evidenceIds":["e1"]}],"limitations":["Article 37 determines the relevant duties and exemptions; the proposition does not imply that every uncovered use requires a report.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8

- inputSha256: `237982b50c179cdcd5938b2e1f6cee95c8b4af9f82f0fc731459593ba778557c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-81bb997819a7f96ab48ebc8f (context), eu-reach-regulation-1907-2006/p-34dc636b313514263b5e8708 (cited), eu-reach-regulation-1907-2006/p-ccac7937966882ee11c6cfd9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8","kind":"prohibition","title":"REACH Annex XVII entry 1 — polychlorinated terphenyl restrictions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Polychloorterfenylen (pct’s)"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"Mogen niet in de handel worden gebracht of worden gebruikt:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-34dc636b313514263b5e8708","quote":"in mengsels, met inbegrip van afgewerkte oliën, of in apparaten, in een concentratie van meer dan 50 mg/kg (0,005 gewichtsprocent)."}],"actor":{"text":"Actor placing polychlorinated terphenyls on the market or using them in mixtures or equipment.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not market or use the covered mixtures or equipment above the stated concentration limit.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Annex XVII entry 1 covers the substance in mixtures (including waste oils) or equipment.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"More than 50 mg/kg (0.005% by weight).","evidenceIds":["e1","e2","e3"]}],"limitations":["Entry 1 also prohibits marketing or use as a substance. Check the general export-related provision and Article 67 exceptions; do not confuse PCT with PCB.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-e94010bb-082c-41d9-b2e1-4d55c4f86723

- inputSha256: `7ac83802f4ae5315dd8ab36c23778359a913829c20ca85edd03750bc018bfe49`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a4ae69ab529365ecac9676c7 (context), eu-reach-regulation-1907-2006/p-11c76841433d476c57d25e21 (cited), eu-reach-regulation-1907-2006/p-93ef8c9a4a2a462bdb1f3f68 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e94010bb-082c-41d9-b2e1-4d55c4f86723","kind":"obligation","title":"REACH Annex II section 14 — transport classification information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-11c76841433d476c57d25e21","quote":"Vermeld in deze rubriek van het veiligheidsinformatieblad essentiële informatie over de indeling voor het vervoer/de verzending over de weg, per spoor, over zee, via de binnenwateren of via de lucht van in rubriek 1 vermelde stoffen of mengsels. Wanneer deze informatie niet beschikbaar is of niet relevant is, moet dat worden vermeld."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"Include essential transport classification information for the listed substance or mixture across relevant transport modes, and disclose unavailable or irrelevant information.","evidenceIds":["e1"]},"limitations":["Consult the relevant transport agreement and its current edition. SDS section 14 does not itself establish full ADR compliance.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f25df2d9-184d-4c60-99cc-33d4239b8a81

- inputSha256: `0d4415606296cdca1898d7f9de12e9fe94d107ae1a3edbf22b5bc0c59d70a524`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7bcb613fb53ea509d4aa879b (context), eu-reach-regulation-1907-2006/p-f39ceeea96378d640f295354 (cited), eu-reach-regulation-1907-2006/p-3fedf88ea9421417e85d8bb9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f25df2d9-184d-4c60-99cc-33d4239b8a81","kind":"obligation","title":"REACH Annex II 10.6 — hazardous decomposition products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f39ceeea96378d640f295354","quote":"Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad."}],"actor":{"text":"Supplier compiling a safety data sheet under REACH Annex II.","evidenceIds":["e1"]},"action":{"text":"State known and reasonably foreseeable hazardous decomposition products arising during use, storage, release and heating; include hazardous combustion products in section 5.","evidenceIds":["e1"]},"limitations":["Document-content requirement; does not establish a product-specific decomposition or fire hazard.","Actual locator: Annex II, not the mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8

- inputSha256: `3b887b72dff58dc515daf4a1c56f991a8221ae4fcc991c5911eff78a741b04cc`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-60658d1af0f79b212f61a757 (context), eu-reach-regulation-1907-2006/p-9234c19e03f7be0cdc55de03 (cited), eu-reach-regulation-1907-2006/p-20be1faa4da3e2d8bfb0271c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8","kind":"obligation","title":"REACH Annex XII — downstream chemical safety assessment supplier information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9234c19e03f7be0cdc55de03","quote":"Bij de uitvoering van een chemischeveiligheidsbeoordeling en de opstelling van het chemischeveiligheidsrapport, dienen downstreamgebruikers rekening te houden met de informatie die zij van de leverancier van de chemische stof overeenkomstig artikelen 31 en 32 van deze verordening hebben ontvangen."}],"actor":{"text":"Downstream user performing a chemical safety assessment and preparing a chemical safety report.","evidenceIds":["e1"]},"action":{"text":"Take account of supplier information received under Articles 31 and 32.","evidenceIds":["e1"]},"conditions":[{"text":"Downstream chemical safety assessment and report being prepared.","evidenceIds":["e1"]}],"limitations":["Determine whether a report is required under Article 37 and whether supplier information is adequate.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited by lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context by lk-8f7e14cd-3a4b-4dcf-ace9-3db5c8115c44, lk-b362e9cb-7eab-4790-8d81-5d6ef8d5f04b)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-f39ceeea96378d640f295354 (cited by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a, lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

```text
10.6. Gevaarlijke ontledingsproducten
Vermeld bekende en redelijkerwijs te verwachten gevaarlijke ontledingsproducten die bij gebruik, opslag, lozing en verhitting worden geproduceerd. Gevaarlijke verbrandingsproducten moeten worden opgenomen in rubriek 5 van het veiligheidsinformatieblad.
11. RUBRIEK 11: Toxicologische informatie
Deze rubriek van het veiligheidsinformatieblad is hoofdzakelijk bedoeld voor gebruik door medici, professionals inzake veiligheid en gezondheid op het werk en toxicologen. Verstrek een beknopte maar volledige en begrijpelijke beschrijving van de verschillende toxicologische (gezondheids)effecten, alsook de beschikbare gegevens die voor de vaststelling van die effecten werden gebruikt, en in voorkomend geval eveneens informatie over toxicokinetiek, metabolisme en verspreiding. De informatie in deze rubriek moet overeenkomen met de informatie die is verstrekt in de/het eventueel vereiste registratie en/of chemischeveiligheidsrapport en met de indeling van de stof of het mengsel.
11.1. Informatie over gevarenklassen als omschreven in Verordening (EG) nr. 1272/2008
Verstrek informatie over de volgende relevante gevarenklassen:
a)
acute toxiciteit;
b)
huidcorrosie/-irritatie;
c)
ernstig oogletsel/oogirritatie;
d)
sensibilisatie van de luchtwegen/de huid;
e)
mutageniteit in geslachtscellen;
f)
carcinogeniteit;
g)
giftigheid voor de voortplanting;
```

### eu-reach-regulation-1907-2006 p-3fedf88ea9421417e85d8bb9 (cited by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a, lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

```text
h)
STOT bij eenmalige blootstelling;
i)
STOT bij herhaalde blootstelling;
j)
gevaar bij inademing.
Deze gevaren moeten op het veiligheidsinformatieblad altijd worden vermeld.
Voor registratieplichtige stoffen worden korte samenvattingen van de informatie die is afgeleid van de toepassing van de bijlagen VII tot en met XI opgenomen, en waar nodig eveneens een verwijzing naar de gebruikte testmethoden. Voor registratieplichtige stoffen omvat de informatie tevens het resultaat van de vergelijking van de beschikbare gegevens met de criteria in Verordening (EG) nr. 1272/2008 voor CMR, categorieën 1A en 1B, overeenkomstig punt 1.3.1 van bijlage I bij deze verordening.
11.1.1.
Voor elke gevarenklasse of onderverdeling daarvan moet informatie worden verstrekt. Wanneer wordt vermeld dat de stof of het mengsel niet is ingedeeld voor een specifieke gevarenklasse of onderverdeling daarvan, moet op het veiligheidsinformatieblad duidelijk worden vermeld of dat toe te schrijven is aan een gebrek aan gegevens, de technische onmogelijkheid om de gegevens te verkrijgen, geen afdoende gegevens of afdoende gegevens die niet volstaan voor indeling; in het laatste geval moet op het veiligheidsinformatieblad worden gespecificeerd: “gebaseerd op beschikbare gegevens; aan de indelingscriteria is niet voldaan.”.
11.1.2.
De gegevens die in dit punt worden vermeld moeten betrekking hebben op de stof of het mengsel zoals die in de handel worden gebracht. Voor een mengsel moeten de gegevens de toxicologische eigenschappen van het mengsel als geheel beschrijven, behalve wanneer artikel 6, lid 3, van Verordening (EG) nr. 1272/2008 van toepassing is. Indien beschikbaar moeten eveneens de relevante toxicologische eigenschappen van de gevaarlijke stoffen in een mengsel worden verstrekt, zoals de LD50, acute toxiciteitsschattingen of LC50.
11.1.3.
Wanneer er over de stof of het mengsel een groot aantal testgegevens bestaan, kan het nodig zijn de resultaten van de gebruikte kritische studies samen te vatten, bijvoorbeeld per blootstellingsroute.
11.1.4.
Wanneer niet is voldaan aan de indelingscriteria voor een specifieke gevarenklasse, moet informatie voor onderbouwing van die conclusie worden verstrekt.
11.1.5.
Informatie over waarschijnlijke blootstellingsrouten
Verstrek informatie over waarschijnlijke blootstellingsrouten en de effecten van de stof of het mengsel via elke mogelijke blootstellingsroute: inslikken, inademen of contact met de huid of de ogen. Indien de gezondheidseffecten niet bekend zijn, moet dat worden vermeld.
11.1.6.
```

### eu-reach-regulation-1907-2006 p-296eff7ee8ef4f3eb03a5fcb (context by lk-bc7a8418-d815-43d9-a866-c7b5ca1bce2a)

```text
Symptomen die verband houden met de fysische, chemische en toxicologische eigenschappen
Beschrijf mogelijke schadelijke effecten voor de gezondheid en de symptomen die verband houden met blootstelling aan de stof of het mengsel en de ingrediënten of bekende bijproducten daarvan. Verstrek de beschikbare informatie over de symptomen die verband houden met de fysische, chemische en toxicologische eigenschappen van de stof of het mengsel na blootstelling. Beschrijf de eerste symptomen bij lage blootstelling tot de gevolgen van ernstige blootstelling, zoals “kan hoofdpijn en duizeligheid veroorzaken, gevolgd door flauwvallen of bewusteloosheid; grote dosissen kunnen tot coma en de dood leiden”.
11.1.7.
Uitgestelde en onmiddellijke effecten alsook chronische effecten van kortstondige en langdurige blootstelling
Verstrek informatie over de eventuele uitgestelde of onmiddellijke effecten die mogen worden verwacht na kortstondige of langdurige blootstelling. Verstrek eveneens informatie over acute en chronische gezondheidseffecten in verband met blootstelling van de mens aan de stof of het mengsel. Wanneer gegevens over gezondheidseffecten bij de mens niet beschikbaar zijn, moet de informatie over de experimentele gegevens worden samengevat, waarbij ofwel de gegevens over gezondheidseffecten bij dieren en de diersoorten dan wel de in-vitrotests en de celtypes duidelijk worden geïdentificeerd. Vermeld of de toxicologische gegevens op gegevens over gezondheidseffecten bij mensen of dieren dan wel op in-vitrotests zijn gebaseerd.
11.1.8.
Interactieve effecten
Vermeld informatie over interacties wanneer die relevant en beschikbaar is.
11.1.9.
Gebrek aan specifieke gegevens
Het is niet altijd mogelijk informatie over de gevaren van een stof of een mengsel te verkrijgen. Wanneer er geen gegevens over de specifieke stof of het specifieke mengsel beschikbaar zijn, mogen in voorkomend geval gegevens over soortgelijke stoffen of mengsels worden gebruikt, op voorwaarde dat de relevante soortgelijke stof of het relevante soortgelijke mengsel is vermeld. Wanneer specifieke gegevens niet worden gebruikt, of wanneer er geen gegevens beschikbaar zijn, moet dat duidelijk worden vermeld.
11.1.10.
Mengsels
Wanneer een mengsel niet op zijn gezondheidseffecten als geheel is getest, moet voor een bepaald gezondheidseffect relevante informatie over in rubriek 3 opgenomen relevante stoffen worden verstrekt.
11.1.11.
Informatie over het mengsel versus informatie over de stof
11.1.11.1. De stoffen in een mengsel kunnen in het lichaam op elkaar inwerken, wat resulteert in verschillende graden van absorptie, metabolisme en excretie. Bijgevolg kan de toxische werking veranderen en kan de totale toxiciteit van het mengsel verschillen van die van de stoffen die het bevat. Daarmee moet rekening worden gehouden bij de verstrekking van toxicologische informatie in dit punt van het veiligheidsinformatieblad.
11.1.11.2. Er moet worden overwogen of de concentratie van elke stof voldoende is om bij te dragen tot de algemene gezondheidseffecten van het mengsel. De informatie over toxische effecten moet voor elke stof worden verstrekt, behalve in de volgende gevallen:
a)
wanneer dezelfde informatie vaker voorkomt moet die voor het hele mengsel slechts één keer worden vermeld (bijvoorbeeld wanneer twee stoffen allebei braken en diarree veroorzaken);
```

### eu-reach-regulation-1907-2006 p-11c76841433d476c57d25e21 (cited by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491, lk-e94010bb-082c-41d9-b2e1-4d55c4f86723)

```text
a)
specificeert afvalverwerkingsrecipiënten en -methoden, met inbegrip van de passende afvalverwerkingsmethoden voor zowel de stof en het mengsel als de verontreinigde verpakking (bijvoorbeeld verbranding, recycling, storten);
b)
specificeert de fysische/chemische eigenschappen die van invloed kunnen zijn op de afvalverwerkingsopties;
c)
ontmoedigt de lozing van afvalwater in het milieu;
d)
vermeldt in voorkomend geval speciale voorzorgsmaatregelen voor een aanbevolen afvalverwerkingsoptie.
Er wordt verwezen naar eventuele bepalingen van de Unie inzake afval; indien deze ontbreken, wordt verwezen naar relevante nationale of regionale bepalingen.
14. RUBRIEK 14: Informatie met betrekking tot het vervoer
Vermeld in deze rubriek van het veiligheidsinformatieblad essentiële informatie over de indeling voor het vervoer/de verzending over de weg, per spoor, over zee, via de binnenwateren of via de lucht van in rubriek 1 vermelde stoffen of mengsels. Wanneer deze informatie niet beschikbaar is of niet relevant is, moet dat worden vermeld.
Verstrek in deze rubriek in voorkomend geval informatie over de transportclassificatie voor elk van de volgende internationale overeenkomsten waarmee uitvoering wordt gegeven aan de modelreglementen van de VN voor specifieke vervoerswijzen: de Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR), het Reglement betreffende het internationale spoorwegvervoer van gevaarlijke goederen (RID) en het Europees Verdrag inzake het internationale vervoer van gevaarlijke goederen over de binnenwateren (ADN), die alle drie ten uitvoer zijn gelegd bij Richtlijn 2008/68/EG van het Europees Parlement en de Raad ( 41 ), alsook de International Maritime Dangerous Goods (IMDG) Code ( 42 ) voor het vervoer van verpakte goederen en de desbetreffende IMO-codes voor het vervoer van bulkgoederen over zee ( 43 ), en de Technische instructies voor de veiligheid van het luchtvervoer van gevaarlijke goederen (ICAO TI) ( 44 ).
14.1. VN-nummer of ID-nummer
Verstrek het VN-nummer of het ID-nummer (d.w.z. het uit vier cijfers bestaande identificatienummer van de stof, het mengsel of het voorwerp, voorafgegaan door de letters “VN” of “ID”) van de modelreglementen van de VN, de IMDG, de ADR, het RID, het ADN of de ICAO TI.
14.2. Juiste ladingnaam overeenkomstig de modelreglementen van de VN
Verstrek de juiste ladingnaam overeenkomstig kolom 2 (“Naam en beschrijving”) van tabel A van hoofdstuk 3.2 (Lijst van gevaarlijke goederen) van de modelreglementen van de VN, in de ADR, in het RID en in de tabellen A en C van hoofdstuk 3.2 van het ADN in voorkomend geval aangevuld met de technische benaming tussen haakjes, tenzij die in punt 1.1 als productidentificatie is vermeld. Als het VN-nummer en de juiste ladingnaam in verschillende vervoerswijzen ongewijzigd blijven, hoeft deze informatie niet te worden herhaald. Wat het zeevervoer betreft, moet in voorkomend geval naast de juiste ladingnaam de technische benaming worden aangegeven van te vervoeren goederen die onder de IMDG-code vallen.
14.3. Transportgevarenklasse(n)
Vermeld de transportgevarenklasse (en secundaire risico’s) waarin de stoffen of de mengsels overeenkomstig de modelreglementen van de VN zijn ingedeeld op grond van het belangrijkste gevaar dat zij inhouden. Vermeld bij vervoer over land de transportgevarenklasse (en secundaire risico’s) waarin de stoffen of de mengsels overeenkomstig de ADR, het RID en het ADN zijn ingedeeld op grond van het belangrijkste gevaar dat zij inhouden.
14.4. Verpakkingsgroep
Vermeld in voorkomend geval het verpakkingsgroepnummer overeenkomstig de modelreglementen van de VN, zoals vereist door de modelreglementen van de VN, de ADR, het RID en het ADN. Het verpakkingsgroepnummer wordt aan bepaalde stoffen toegekend afhankelijk van de ernst van het gevaar dat zij inhouden.
```

### eu-reach-regulation-1907-2006 p-93ef8c9a4a2a462bdb1f3f68 (cited by lk-c2909afd-338b-44c8-8af7-273e319704f6, lk-c8a93f09-a450-4926-bbb0-25dc8df1f491, lk-e94010bb-082c-41d9-b2e1-4d55c4f86723)

```text
14.5. Milieugevaren
Vermeld of de stof of het mengsel gevaarlijk is voor het milieu volgens de criteria van de modelreglementen van de VN (zoals overgenomen in de ADR, het RID en het ADN) en of de stof of het mengsel volgens de IMDG-code en de procedures voor reactie in noodgevallen voor schepen die gevaarlijke goederen vervoeren mariene verontreiniging veroorzaakt. Wanneer vervoer van de stof of het mengsel in tankschepen over de binnenwateren is toegestaan of de bedoeling is, moet worden vermeld of de stof of het mengsel volgens het ADN slechts in tankschepen gevaarlijk is voor het milieu.
14.6. Bijzondere voorzorgen voor de gebruiker
Vermeld voor alle relevante vervoerswijzen eventuele speciale voorzorgsmaatregelen die een gebruiker moet of zou moeten nemen of waarvan hij op de hoogte moet of zou moeten zijn met betrekking tot het vervoer of de verplaatsing binnen of buiten zijn bedrijfsterrein.
14.7. Zeevervoer in bulk overeenkomstig IMO-instrumenten
Dit punt is alleen van toepassing wanneer een lading bedoeld is om in bulk te worden vervoerd overeenkomstig instrumenten van de IMO: hoofdstuk VI of hoofdstuk VII van Solas ( 45 ), bijlage II of bijlage V bij Marpol, de IBC-code ( 46 ), de IMSBC-code ( 47 ), en de IGC-code ( 48 ) of de eerdere versies ervan, namelijk de EGC-code ( 49 ) of de GC-code ( 50 ).
Verstrek voor vloeibare bulkladingen de productnaam (wanneer die verschilt van die in punt 1.1) zoals voorgeschreven door het vervoersbewijs en overeenkomstig de naam die wordt gebruikt in de lijst van productnamen in hoofdstuk 17 of 18 van de IBC-code of de laatste editie van de circulaire van de Commissie voor de bescherming van het mariene milieu (MEPC) van de IMO ( 51 ). Vermeld de vereiste scheepscategorie en de verontreinigingscategorie, alsmede de IMO-risicoklasse overeenkomstig punt 3, B, onder a), van bijlage I bij Richtlijn 2002/59/EG van het Europees Parlement en de Raad ( 52 ).
Verstrek voor vaste goederen in bulk de bulkgoederenvervoersnaam. Vermeld of de lading al dan niet wordt beschouwd als schadelijk voor het mariene milieu (HME) overeenkomstig bijlage V bij Marpol, of zij een materiaal betreft dat alleen in bulk gevaarlijk is (MHB) ( 53 ) overeenkomstig de IMSBC-code, en als welke vrachtgroep zij volgens de IMSBC moet worden beschouwd.
Verstrek voor ladingen vloeibaar gemaakt gas in bulk de productnaam en het scheepstype die zijn vereist volgens de IGC-code of de eerdere versies daarvan, namelijk de EGC-code of de GC-code.
15. RUBRIEK 15: Regelgeving
Vermeld in deze rubriek de overige informatie betreffende de toepasselijke wetgeving voor de stof of het mengsel die niet reeds op het veiligheidsinformatieblad is verstrekt (zoals welke verordening of richtlijn van toepassing is op de stof of het mengsel: Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen ( 54 ), Verordening (EG) nr. 850/2004 van het Europees Parlement en de Raad van 29 april 2004 betreffende persistente organische verontreinigende stoffen en tot wijziging van Richtlijn 79/117/EEG ( 55 ) of Verordening (EG) nr. 649/2012 van het Europees Parlement en de Raad van 4 juli 2012 betreffende de in- en uitvoer van gevaarlijke chemische stoffen ( 56 )).
15.1. Specifieke veiligheids-, gezondheids- en milieureglementen en -wetgeving voor de stof of het mengsel
Verstrek informatie over relevante bepalingen van de Unie inzake veiligheid, gezondheid en milieu (bijvoorbeeld Seveso-categorie/in bijlage I bij Richtlijn 96/82/EG van de Raad ( 57 ) genoemde stoffen) of nationale informatie over de wettelijke status van de stof of het mengsel (inclusief de stoffen in het mengsel), alsook advies over de maatregelen die de afnemer ingevolge deze bepalingen moet nemen. Vermeld de nationale wetten van de desbetreffende lidstaten ter uitvoering van deze bepalingen en eventuele andere nationale maatregelen die relevant kunnen zijn.
Wanneer de stof of het mengsel als behandeld in dit veiligheidsinformatieblad aan specifieke bepalingen van de Unie inzake bescherming van de menselijke gezondheid en het milieu is onderworpen (zoals krachtens titel VII verleende autorisaties of krachtens titel VIII opgelegde beperkingen), moeten deze worden vermeld. Indien een op grond van titel VII verleende autorisatie aan een downstreamgebruiker van de stof of het mengsel voorwaarden of monitoringregelingen oplegt, moeten deze worden vermeld.
15.2. Chemischeveiligheidsbeoordeling
Vermeld in dit punt van het veiligheidsinformatieblad of de leverancier voor de stof of het mengsel een chemischeveiligheidsbeoordeling heeft uitgevoerd.
16. RUBRIEK 16: Overige informatie
Neem in deze rubriek van het veiligheidsinformatieblad informatie op die niet voorkomt in de rubrieken 1 tot en met 15, met inbegrip van informatie over de herziening van het veiligheidsinformatieblad, zoals:
a)
in het geval van een herzien veiligheidsinformatieblad, een duidelijke vermelding van waar in de vorige versie van het veiligheidsinformatieblad veranderingen zijn aangebracht, tenzij een dergelijke vermelding elders in het veiligheidsinformatieblad voorkomt, met zo nodig uitleg bij de veranderingen. Een leverancier van een stof of een mengsel moet op verzoek een verklaring voor de veranderingen kunnen verstrekken;
```

### eu-reach-regulation-1907-2006 p-80249697ee5a09094aa80c15 (context by lk-c2909afd-338b-44c8-8af7-273e319704f6)

```text
b)
een verklarende lijst van de afkortingen en acroniemen die in het veiligheidsinformatieblad worden gebruikt;
c)
belangrijke literatuurreferenties en gegevensbronnen;
d)
voor mengsels, een indicatie welke van de in artikel 9 van Verordening (EG) nr. 1272/2008 vermelde methoden voor de evaluatie van de informatie voor de indeling is gebruikt;
e)
een lijst van relevante gevarenaanduidingen en/of voorzorgsmaatregelen. Schrijf de tekst van waarschuwingen die in de rubrieken 2 tot en met 15 niet voluit zijn vermeld, hier voluit;
f)
advies over passende opleiding voor werknemers om de bescherming van de gezondheid en het milieu te garanderen.
DEEL B
Het veiligheidsinformatieblad moet overeenkomstig artikel 31, lid 6, de volgende 16 rubrieken bevatten, alsook de vermelde punten, met uitzondering van rubriek 3, waar alleen punt 3.1 of punt 3.2 in voorkomend geval moet worden ingevuld:
RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
1.1. Productidentificatie
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
1.3. Details betreffende de verstrekker van het veiligheidsinformatieblad
1.4. Telefoonnummer voor noodgevallen
RUBRIEK 2: Identificatie van de gevaren
2.1. Indeling van de stof of het mengsel
2.2. Etiketteringselementen
```

### eu-reach-regulation-1907-2006 p-a4ae69ab529365ecac9676c7 (context by lk-c8a93f09-a450-4926-bbb0-25dc8df1f491, lk-e94010bb-082c-41d9-b2e1-4d55c4f86723)

```text
Wanneer geen experimentele gegevens beschikbaar zijn, moet de leverancier nagaan of betrouwbare en relevante informatie uit modellen kan worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.3. Bioaccumulatie
Bioaccumulatie is het vermogen van de stof of van bepaalde stoffen in een mengsel om zich in biota te accumuleren en uiteindelijk in de voedselketen te worden opgenomen. Testresultaten die relevant zijn voor het beoordelen van de bioaccumulatie moeten worden verstrekt, met vermelding van de verdelingscoëfficiënt octanol/water (Kow) en de bioconcentratiefactor (BCF), of van andere relevante parameters in verband met bioaccumulatie, indien beschikbaar.
Wanneer geen experimentele gegevens beschikbaar zijn, moet worden nagegaan of modelvoorspellingen kunnen worden verstrekt.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.4. Mobiliteit in de bodem
Mobiliteit in de bodem is het vermogen van de stof of de bestanddelen van een mengsel om, indien zij in het milieu terechtkomen, door natuurkrachten te worden getransporteerd naar het grondwater of tot op een afstand van de plaats waar zij zijn vrijgekomen. Vermeld indien beschikbaar de mogelijke mobiliteit in de bodem. Informatie over mobiliteit in de bodem kan worden verzameld uit relevante mobiliteitsgegevens zoals studies over adsorptie of uitspoeling, bekende of voorspelde verspreiding over milieucompartimenten, of oppervlaktespanning. Zo kan bijvoorbeeld de adsorptiecoëfficiënt van de bodem (Koc) worden voorspeld aan de hand van de Kow. Uitspoeling en mobiliteit kunnen met modellen worden voorspeld.
Voor zover beschikbaar en relevant moet de informatie worden verstrekt voor elke individuele stof in het mengsel die overeenkomstig de voorschriften in rubriek 3 van het veiligheidsinformatieblad moet worden vermeld.
12.5. Resultaten van PBT- en zPzB-beoordeling
Indien een chemischeveiligheidsrapport vereist is, moeten de resultaten van de PBT- en zPzB-beoordeling als vermeld in het chemischeveiligheidsrapport worden verstrekt.
12.6. Hormoonontregelende eigenschappen
Vermeld voor de stoffen waarvan in punt 2.3 is vastgesteld dat zij hormoonontregelende eigenschappen hebben, informatie over schadelijke milieueffecten van die hormoonontregelende eigenschappen, voor zover beschikbaar. Die informatie moet bestaan uit korte samenvattingen van de informatie die voortvloeit uit de toepassing van de beoordelingscriteria in de desbetreffende verordeningen (Verordeningen ((EG) nr. 1907/2006, (EU) 2017/2100 en (EU) 2018/605) en die relevant is voor de beoordeling van hormoonontregelende eigenschappen voor het milieu.
12.7. Andere schadelijke effecten
Vermeld indien beschikbaar informatie over andere schadelijke milieueffecten, bijvoorbeeld het milieutraject (blootstelling), vermogen tot vorming van fotochemische ozon, ozonafbrekend vermogen of aardopwarmingspotentieel.
13. RUBRIEK 13: Instructies voor verwijdering
Deze rubriek van het veiligheidsinformatieblad bevat informatie over een passend afvalbeheer voor de stof of het mengsel en/of de recipiënt om de lidstaat waar het veiligheidsinformatieblad wordt verstrekt te helpen om veilige en milieuvriendelijke afvalbeheersopties vast te stellen die in overeenstemming zijn met de vereisten van Richtlijn 2008/98/EG van het Europees Parlement en de Raad ( 40 ). De informatie in rubriek 8 moet worden aangevuld met relevante informatie voor de veiligheid van personen die het afval verwijderen of verwerken.
Indien een chemischeveiligheidsrapport vereist is en een analyse van de afvalfase is uitgevoerd, moet de informatie over afvalbeheermaatregelen overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
13.1. Afvalverwerkingsmethoden
Dit punt van het veiligheidsinformatieblad:
```

### eu-reach-regulation-1907-2006 p-60658d1af0f79b212f61a757 (context by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8, lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

```text
In alle gevallen moet er een adequate motivering en documentatie worden verstrekt. De motivering moet steunen op een grondige en strikte beoordeling van de blootstelling overeenkomstig punt 5 van bijlage I en voldoen aan een van de volgende criteria:
a)
de fabrikant of importeur toont aan en staaft dat aan alle onderstaande voorwaarden wordt voldaan:
i)
de resultaten van de beoordeling van de blootstelling, waarin elke relevante blootstelling gedurende de hele levenscyclus van de stof aan de orde komt, tonen aan dat er in geen enkel scenario van de fabricage en geen enkel geïdentificeerd gebruik als bedoeld in punt 3.5 van bijlage VI sprake is van een significante blootstelling;
▼M64
ii)
uit de resultaten van beschikbare onderzoeksgegevens voor de betrokken stof kan een DNEL of PNEC worden afgeleid, waarbij volledig rekening wordt gehouden met de verhoogde onzekerheid ten gevolge van het schrappen van de informatieverplichting, en deze DNEL of PNEC is zowel voor de te schrappen informatieverplichting als met het oog op de risicobeoordeling relevant en adequaat. Daartoe wordt, onverminderd kolom 2 van de punten 8.6 en 8.7 van de bijlagen IX en X, een DNEL dat is afgeleid van een onderzoek naar toxiciteit bij herhaalde toediening over 28 dagen niet geschikt geacht om een onderzoek naar toxiciteit bij herhaalde toediening over 90 dagen achterwege te laten, en wordt een DNEL op basis van een screeningstest voor voortplantingstoxiciteit/ontwikkelingstoxiciteit niet geschikt geacht om een onderzoek naar prenatale ontwikkelingstoxiciteit of een uitgebreid onderzoek naar de voortplantingstoxiciteit van één generatie achterwege te laten.
▼M4
iii)
uit een vergelijking van de afgeleide DNEL of PNEC met de resultaten van de beoordeling van de blootstelling blijkt dat de blootstelling in alle gevallen duidelijk onder de afgeleide DNEL of PNEC ligt;
b)
wanneer de stof niet in een voorwerp is opgenomen, toont de fabrikant of importeur aan en staaft hij voor alle relevante scenario’s dat gedurende de hele levenscyclus strikt gecontroleerde voorwaarden van toepassing zijn zoals die in artikel 18, lid 4, onder a) tot en met f), worden gespecificeerd;
c)
wanneer de stof in een voorwerp is opgenomen waarin deze permanent in een matrix wordt verankerd of anderszins met technische middelen strikt wordt ingeperkt, wordt aangetoond en gestaafd dat aan alle onderstaande voorwaarden wordt voldaan:
i)
de stof komt gedurende zijn hele levenscyclus niet vrij;
ii)
de kans dat werknemers of het grote publiek of het milieu onder normale of redelijkerwijs te voorziene gebruiksomstandigheden aan de stof worden blootgesteld, is te verwaarlozen, en
iii)
```

### eu-reach-regulation-1907-2006 p-9234c19e03f7be0cdc55de03 (cited by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8, lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

```text
de stof wordt gedurende alle fabricage- en productiefasen met inbegrip van de afvalverwerking van de stof gedurende deze fasen overeenkomstig de in artikel 18, lid 4, onder a) tot en met f), gespecificeerde voorwaarden verwerkt.
3.3.
De specifieke gebruiksomstandigheden moeten overeenkomstig artikel 31 of artikel 32, naargelang het geval, via de toeleveringsketen worden medegedeeld.
▼C1
BIJLAGE XII
ALGEMENE REGELS VOOR DE BEOORDELING VAN STOFFEN EN DE OPSTELLING VAN CHEMISCHEVEILIGHEIDSRAPPORTEN DOOR DOWNSTREAMGEBRUIKERS
▼M51
INLEIDING
Deze bijlage beschrijft hoe downstreamgebruikers moeten beoordelen en documenteren dat de risico's die voortvloeien uit de stoffen die ze gebruiken voldoende beheerst worden tijdens een gebruik dat niet vermeld is op het veiligheidsinformatieblad dat aan hen is verstrekt en hoe andere gebruikers verderop in de toeleveringsketen de risico's afdoende kunnen beheersen. De beoordeling moet de levenscyclus van de stof bestrijken, vanaf de ontvangst door de downstreamgebruiker voor diens eigen gebruik en voor de geïdentificeerde gebruiken verderop in de toeleveringsketen. De beoordeling heeft betrekking op het gebruik van de stof als dusdanig, in een mengsel of in een voorwerp.
De beoordeling moet ook betrekking hebben op alle nanovormen die onder de registratie vallen. De motiveringen en conclusies uit de beoordeling moeten relevant zijn voor de nanovormen, vanaf de ontvangst daarvan door de downstreamgebruiker voor diens eigen gebruik en voor de geïdentificeerde gebruiken verderop in de toeleveringsketen.
Bij de uitvoering van een chemischeveiligheidsbeoordeling en de opstelling van het chemischeveiligheidsrapport, dienen downstreamgebruikers rekening te houden met de informatie die zij van de leverancier van de chemische stof overeenkomstig artikelen 31 en 32 van deze verordening hebben ontvangen.
Indien nanovormen van de stof door hun eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken, moet een passende meeteenheid voor de beoordeling en presentatie van de resultaten van de stappen 1 tot en met 6 van de in de punten 0.6.1 en 0.6.2 beschreven chemischeveiligheidsbeoordeling worden overwogen, en moet de motivering daarvan in het chemischeveiligheidsrapport worden vermeld en in het veiligheidsinformatieblad worden samengevat. De voorkeur gaat daarbij uit naar een presentatie met behulp van meerdere meeteenheden, waarbij ervoor wordt gezorgd dat er informatie op basis van meeteenheden naar massa beschikbaar is.
Wanneer overeenkomstig andere communautaire wetgeving uitgevoerde beoordelingen (bijvoorbeeld risicobeoordelingen die krachtens Verordening (EEG) nr. 793/93 zijn uitgevoerd) beschikbaar en relevant zijn, dient hiermee rekening te worden gehouden in de chemischeveiligheidsbeoordeling en dient dit tot uiting te komen in het chemischeveiligheidsrapport. Wanneer van dergelijke beoordelingen wordt afgeweken, moet hier een motivering voor worden gegeven. Met beoordelingen die overeenkomstig andere internationale en nationale programma's zijn uitgevoerd, kan ook rekening worden gehouden.
De procedure die de downstreamgebruiker bij de uitvoering van de chemischeveiligheidsbeoordeling en de opstelling van het chemischeveiligheidsrapport volgt, omvat de volgende drie stappen:
▼C1
STAP 1: ONTWIKKELING VAN BLOOTSTELLINGSSCENARIO'S
De downstreamgebruiker ontwikkelt overeenkomstig bijlage I, punt 5, blootstellingsscenario's voor de gebruiken die niet vermeld zijn in het veiligheidsinformatieblad dat hem is verstrekt.
STAP 2: ZO NODIG EEN VERFIJNING VAN DE BEOORDELING VAN DE GEVAREN DOOR DE LEVERANCIER
Indien de downstreamgebruikers de beoordeling van de gevaren en de PBT-beoordeling in het veiligheidsinformatieblad geschikt acht, is geen verdere gevaren-, PBT- en zPzB-beoordeling meer nodig. In dat geval gebruikt hij de relevante gegevens van de informatie die de leverancier voor de karakterisering van het risico heeft verstrekt. Dit wordt vermeld in het chemischeveiligheidsrapport.
▼M51
```

### eu-reach-regulation-1907-2006 p-20be1faa4da3e2d8bfb0271c (context by lk-d9ee77bd-4b86-42d7-923d-e043e95129b8, lk-f3a5fdc1-8c68-4f9c-9e45-8b354cc50cf8)

```text
Indien nanovormen van de stof door zijn eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken, moet de beoordeling betrekking hebben op de gevaren-, PBT- en zPzB-beoordeling van de nanovorm(en) zoals gebruikt.
▼C1
Indien de downstreamgebruiker de beoordeling in het hem verstrekte veiligheidsinformatieblad niet geschikt acht, voert hij de naar zijn inzicht toepasselijke beoordeling uit overeenkomstig de punten 1 tot en met 4 van bijlage I.
▼M51
Wanneer de downstreamgebruiker van oordeel is dat voor de opstelling van zijn chemischeveiligheidsrapport meer informatie nodig is dan die welke de leverancier heeft verstrekt, dient de downstreamgebruiker die informatie te verzamelen. Indien deze informatie alleen kan worden verkregen door de uitvoering van proeven op gewervelde dieren, moet hij bij het Agentschap een voorstel voor een teststrategie indienen overeenkomstig artikel 38. Hij legt daarin uit waarom hij aanvullende informatie nodig acht. In afwachting van de resultaten van de aanvullende proeven legt hij in zijn chemischeveiligheidsrapport vast welke risicobeheersmaatregelen hij toepast om het onderzochte risico te beheersen. De hierboven genoemde vastlegging heeft ook betrekking op alle nanovormen die door zijn eigen gebruik of door de geïdentificeerde gebruiken verderop in de toeleveringsketen worden bestreken. Die informatie moet relevant zijn voor de nanovormen.
▼C1
Na afloop van het aanvullende onderzoek past de downstreamgebruiker waar nodig het chemischeveiligheidsrapport en het eventueel vereiste veiligheidsinformatieblad aan.
STAP 3: KARAKTERISERING VAN HET RISICO
Voor elk nieuw blootstellingsscenario wordt een karakterisering van het risico uitgevoerd overeenkomstig bijlage I, punt 6. De karakterisering van het risico wordt in de desbetreffende rubriek van het chemischeveiligheidsrapport vermeld en wordt in de desbetreffende rubrieken van het veiligheidsinformatieblad samengevat.
Bij de opstelling van blootstellingsscenario's zullen voorlopige veronderstellingen over de operationele omstandigheden en de risicobeheersmaatregelen moeten worden gemaakt. Indien de voorlopige veronderstellingen leiden tot een risicokarakterisering die wijst op een onvoldoende bescherming van de gezondheid van de mens en het milieu, dient het proces te worden herhaald met een of meerdere gewijzigde factoren, totdat een voldoende beheersing kan worden aangetoond. Zulks kan aanvullende informatie over het gevaar of de blootstelling vereisen of een passende wijziging van het proces, de operationele omstandigheden of de risicobeheersmaatregelen. Daarom kan herhaling nodig zijn enerzijds bij de ontwikkeling en herziening van de (initiële) blootstellingsscenario's, waarbij het gaat om de ontwikkeling en toepassing of aanbeveling van risicobeheersmaatregelen, en anderzijds vanwege de noodzaak om nadere informatie te genereren voor de definitieve blootstellingsscenario's. Het genereren van nadere informatie is bedoeld om tot een exactere risicokarakterisering te komen, gebaseerd op een verfijning van de beoordeling van de gevaren of van de blootstelling.
De downstreamgebruiker dient een chemischeveiligheidsrapport op te stellen waarin hij zijn chemischeveiligheidsbeoordeling in detail uiteenzet door gebruikmaking van deel B, rubrieken 9 en 10, van de indeling als bedoeld in bijlage I, punt 7, en, zo nodig, van de overige rubrieken daarvan.
In deel A van het chemischeveiligheidsrapport wordt een verklaring opgenomen dat de in de desbetreffende blootstellingsscenario's voor het eigen gebruik van de fabrikant of importeur vermelde risicobeheersmaatregelen door de fabrikant of importeur worden toegepast en dat de in de blootstellingsscenario's voor het geïdentificeerde gebruik vermelde risicobeheersmaatregelen aan alle bekende gebruikers verderop in de toeleveringsketen worden meegedeeld.
▼M11
BIJLAGE XIII
CRITERIA TER IDENTIFICATIE VAN PERSISTENTE, BIOACCUMULERENDE EN TOXISCHE STOFFEN EN ZEER PERSISTENTE EN ZEER BIOACCUMULERENDE STOFFEN
Deze bijlage bevat de criteria ter identificatie van persistente, bioaccumulerende en toxische stoffen (PBT-stoffen) en zeer persistente en zeer bioaccumulerende stoffen (zPzB-stoffen), alsmede de informatie die in overweging moet worden genomen bij het beoordelen van de P-, B- en T-eigenschappen van een stof.
Voor de identificatie van PBT-stoffen en zPzB-stoffen wordt de bewijskracht bepaald met behulp van het oordeel van deskundigen, door alle relevante en beschikbare informatie in punt 3.2 te vergelijken met de in punt 1 bedoelde criteria. Dat geldt in het bijzonder indien de in punt 1 bedoelde criteria niet rechtstreeks op de beschikbare informatie kunnen worden toegepast.
Het bepalen van de bewijskracht houdt in dat alle beschikbare relevante informatie over de identificatie van een PBT- of een zPzB-stof in samenhang wordt beschouwd, bijvoorbeeld de resultaten van monitoring en modellering, geschikte in-vitrotests, relevante gegevens over effecten bij dieren, informatie afkomstig uit de categoriebenadering (groepering, „read-across”), (Q)SAR-resultaten, gegevens over effecten bij mensen, zoals gegevens over beroepsmatige blootstelling en gegevens uit ongevallendatabanken, epidemiologische en klinische studies en goed gedocumenteerde casusverslagen en waarnemingen. Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Bij de bepaling van de bewijskracht worden alle beschikbare resultaten, ongeacht de conclusies waartoe deze afzonderlijk kunnen leiden, meegenomen.
De informatie die gebruikt wordt bij de beoordeling van de PBT/zPzB-eigenschappen moet gebaseerd zijn op onder relevante omstandigheden verkregen gegevens.
Bij de identificatie dient ook rekening te worden gehouden met de PBT/zPzB-eigenschappen van relevante bestanddelen en relevante omzettings- en/of afbraakproducten van een stof.
```

### eu-reach-regulation-1907-2006 p-81bb997819a7f96ab48ebc8f (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
Deze bijlage beschrijft de informatie die aan bod kan komen in een sociaaleconomische analyse (SEA) als bedoeld in artikel 62, lid 5, onder a), die ingediend wordt samen met een aanvraag voor autorisatie of in verband met een voorgestelde beperking als bedoeld in artikel 68, lid 6, onder b).
Het Agentschap stelt richtsnoeren op voor de opstelling van SEA's. SEA's, of bijdragen daartoe, worden ingediend in de overeenkomstig artikel 111 door het Agentschap gespecificeerde indeling.
De mate waarin de SEA ingaat op details en het toepassingsgebied van de SEA, of van de bijdragen daartoe, is een verantwoordelijkheid van de aanvrager voor autorisatie of, in het geval van een voorgestelde beperking, van de belanghebbende partij. In de verstrekte informatie kunnen de sociaaleconomisch gevolgen op elk niveau aan bod komen.
Een SEA kan betrekking hebben op:
—
de gevolgen van het toekennen of het weigeren van een autorisatie voor de aanvragers, of, in het geval van een voorgestelde beperking, voor het bedrijfsleven (bijvoorbeeld fabrikanten en importeurs). De gevolgen voor alle andere actoren in de toeleveringsketen, de downstreamgebruikers en de gelieerde bedrijven, de commerciële gevolgen voor investeringen, onderzoek en ontwikkeling, innovatie, eenmalige en exploitatiekosten (naleving, overgangsregelingen, wijzigingen in bestaande processen, rapportage- en toezichtsystemen, installatie van nieuwe technologie, enz.), rekening houdend met algemene trends op de markt en in de technologie;
—
de gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking, voor de consument. Voorbeelden zijn: productprijzen, wijzigingen van de samenstelling, kwaliteit of prestaties van een product, productaanbod, keuze voor de consument en gevolgen voor de gezondheid en het milieu, voor zover die voor de consument relevant zijn;
—
de sociale gevolgen van het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Bijvoorbeeld: werkzekerheid en werkgelegenheid;
—
beschikbaarheid, geschiktheid en technische haalbaarheid van alternatieve stoffen en/of technieken, en de economische gevolgen daarvan, informatie over het tempo van en de kans op technologische veranderingen in de betrokken sectoren. Voor een aanvraag voor autorisatie: de sociale en/of economische gevolgen van het gebruik van beschikbare alternatieven;
—
ruimere gevolgen voor de handel, het concurrentievermogen en de economische ontwikkeling (met name voor kleine en middelgrote ondernemingen en voor derde landen) door het toekennen of het weigeren van een autorisatie, of van een voorgestelde beperking. Hierbij kunnen plaatselijke, regionale, nationale of internationale aspecten worden bekeken;
—
voor een voorgestelde beperking, de voorstellen voor andere al dan niet regelgevende maatregelen waarmee het doel van de voorgestelde beperking zou kunnen worden bereikt (rekening houdend met de bestaande wetgeving). Dit houdt een beoordeling in van de doeltreffendheid en van de kosten van alternatieve risicobeheersmaatregelen;
—
voor een voorgestelde beperking of geweigerde autorisatie, de voordelen voor de gezondheid en het milieu en de sociale en economische baten van de voorgestelde beperking. Bijvoorbeeld: gezondheid van de werknemers, milieuprestaties en spreiding van deze voordelen, vanuit bijvoorbeeld geografisch oogpunt of per bevolkingsgroep;
—
in een SEA kunnen ook andere kwesties aan bod komen die aanvragers of belanghebbende partijen relevant vinden.
```

### eu-reach-regulation-1907-2006 p-34dc636b313514263b5e8708 (cited by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
BIJLAGE XVII
▼M5
BEPERKINGEN OP DE VERVAARDIGING, HET IN DE HANDEL BRENGEN EN HET GEBRUIK VAN BEPAALDE GEVAARLIJKE STOFFEN, MENGSELS EN VOORWERPEN
Voor stoffen die in deze bijlage zijn opgenomen omdat hiervoor beperkingen waren vastgesteld in Richtlijn 76/769/EEG (de vermeldingen 1 tot en met 58) gelden de beperkingen niet voor de opslag, bewaring, behandeling, overbrenging in recipiënten of overbrenging van de ene recipiënt naar de andere van die stoffen met het oog op uitvoer, tenzij de vervaardiging van die stoffen verboden is.
Kolom 1
Benaming van de stof of groep van stoffen of van het mengsel
Kolom 2
Beperkingsvoorwaarden
1. Polychloorterfenylen (pct’s)
Mogen niet in de handel worden gebracht of worden gebruikt:
— als stof,
— in mengsels, met inbegrip van afgewerkte oliën, of in apparaten, in een concentratie van meer dan 50 mg/kg (0,005 gewichtsprocent).
2. Chlooretheen (vinylchloride)
CAS-nr. 75-01-4
EG-nr. 200-831-0
Mag niet worden gebruikt als drijfgas in spuitbussen voor welk gebruik dan ook.
Spuitbussen die de stof als drijfgas bevatten, mogen niet in de handel worden gebracht.
▼M6
►M3
3. Vloeibare stoffen of mengsels ►M3 — ◄ of waarvoor de criteria van een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008 vervuld zijn:
```

### eu-reach-regulation-1907-2006 p-ccac7937966882ee11c6cfd9 (context by lk-e63a1027-ef58-41d1-b7b3-41c23cd90fd8)

```text
a) de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b) de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c) gevarenklasse 4.1;
d) gevarenklasse 5.1. ◄
1. Mogen niet worden gebruikt:
— in siervoorwerpen bestemd om licht- of kleureffecten te verkrijgen door verschillende fasen, bijvoorbeeld in sfeerlampen en asbakken,
— in scherts- en fopartikelen,
— in spelen voor een of meer personen of in alle voorwerpen die bestemd zijn om als zodanig te worden gebruikt, zelfs als deze fungeren als siervoorwerp.
2. Voorwerpen die niet met punt 1 in overeenstemming zijn, mogen niet in de handel worden gebracht. ►M61
3. Mogen niet in de handel worden gebracht als zij een kleurstof bevatten, tenzij dat om fiscale redenen vereist is, of een geurstof of beide, en als zij:
— als brandstof kunnen worden gebruikt in decoratieve olielampen die bestemd zijn voor het grote publiek, en
— gevaarlijk zijn bij inademing en met H304 worden gekenmerkt.
◄
4. Decoratieve olielampen die voor het grote publiek bestemd zijn mogen slechts in de handel worden gebracht indien zij voldoen aan de door het Europees Comité voor Normalisatie (CEN) vastgestelde Europese norm inzake decoratieve olielampen (EN 14059). ►M61
5. Onverminderd de toepassing van andere bepalingen van de Unie inzake de indeling, etikettering en verpakking van stoffen en mengsels moeten de leveranciers ervoor zorgen dat de producten, voordat zij in de handel worden gebracht, aan de volgende voorschriften voldoen:
a) lampoliën die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten zichtbaar, leesbaar en onuitwisbaar de volgende vermeldingen dragen: “Lampen die met deze vloeistof gevuld zijn buiten het bereik van kinderen houden”; en, uiterlijk op 1 december 2010, “Een klein slokje lampolie — of nog maar zuigen aan de pit van lampen — kan levensbedreigende longschade tot gevolg hebben”;
b) aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, moeten uiterlijk op 1 december 2010 leesbaar en onuitwisbaar de volgende vermelding dragen: “Een klein slokje aanmaakvloeistof kan levensbedreigende longschade tot gevolg hebben”;
c) lampoliën en aanmaakvloeistoffen voor barbecues die met H304 worden gekenmerkt en voor het grote publiek bestemd zijn, worden uiterlijk op 1 december 2010 verpakt in zwarte ondoorzichtige recipiënten van maximaal 1 liter. ◄ ►M61 ◄ ►M61 ◄
▼M5
4. Tris(2,3-dibroompropyl)fosfaat
```

### eu-reach-regulation-1907-2006 p-7bcb613fb53ea509d4aa879b (context by lk-f25df2d9-184d-4c60-99cc-33d4239b8a81)

```text
j)
redoxpotentiaal;
k)
mogelijkheid tot radicaalvorming;
l)
fotokatalytische eigenschappen.
Vermeld andere fysische en chemische parameters indien dat relevant is voor het veilige gebruik van de stof of het mengsel.
10. RUBRIEK 10: Stabiliteit en reactiviteit
In deze rubriek van het veiligheidsinformatieblad moet de stabiliteit van de stof of het mengsel worden beschreven, alsook de mogelijkheid van gevaarlijke reacties die zich onder bepaalde gebruiksomstandigheden en ook bij het vrijkomen in het milieu kunnen voordoen; in voorkomend geval moet naar de gebruikte testmethoden worden verwezen. Wanneer wordt vermeld dat een specifieke eigenschap niet van toepassing is of er over een specifieke eigenschap geen informatie beschikbaar is, moeten de redenen daarvoor worden aangegeven.
10.1. Reactiviteit
10.1.1. Beschrijf de reactiviteitsgevaren van de stof of het mengsel. Verstrek specifieke testgegevens voor de stof of het hele mengsel wanneer die beschikbaar zijn. De informatie kan echter ook op algemene gegevens voor de categorie of soort stof of mengsel zijn gebaseerd wanneer dergelijke gegevens het verwachte gevaar van de stof of het mengsel correct weergeven.
10.1.2. Wanneer voor mengsels geen gegevens beschikbaar zijn, moeten gegevens over de stoffen in het mengsel worden verstrekt. Bij de vaststelling van incompatibele producten moet rekening worden gehouden met de stoffen, recipiënten en verontreinigingen waaraan de stof of het mengsel tijdens het vervoer, de opslag of het gebruik kan worden blootgesteld.
10.2. Chemische stabiliteit
Vermeld of de stof of het mengsel bij normale atmosferische omstandigheden en verwachte temperatuur en druk bij opslag en hantering stabiel of onstabiel is. Beschrijf stabilisatoren die worden of misschien moeten worden gebruikt om de stof of het mengsel chemisch stabiel te houden. Vermeld de mogelijke implicatie voor de veiligheid van een verandering in fysisch voorkomen van de stof of het mengsel. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de houdbaarheid en instructies over de wijze waarop de desensibilisatie moet worden gecontroleerd, en vermeld dat het verwijderen van het ongevoeligheidsagens het product tot een ontplofbare stof maakt.
10.3. Mogelijke gevaarlijke reacties
Vermeld in voorkomend geval of de stof of het mengsel kan reageren of polymeriseren, waarbij overdruk of overtollige hitte vrijkomt of andere gevaarlijke omstandigheden worden gecreëerd. Beschrijf de omstandigheden waarin zich gevaarlijke reacties kunnen voordoen.
10.4. Te vermijden omstandigheden
Vermeld omstandigheden zoals temperatuur, druk, licht, schokken, ontladingen van statische elektriciteit, trillingen of andere vormen van fysische belasting die tot een gevaarlijke situatie kunnen leiden (“te vermijden omstandigheden”), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren. Geef voor ongevoelig gemaakte ontplofbare stoffen informatie over de maatregelen die moeten worden genomen om de onbedoelde verwijdering van het ongevoeligheidsagens te voorkomen, en vermeld de te vermijden omstandigheden indien de stof of het mengsel onvoldoende ongevoelig is gemaakt.
10.5. Chemisch op elkaar inwerkende materialen
Vermeld groepen van stoffen of mengsels of specifieke stoffen, zoals water, lucht, zuren, basen of oxiderende stoffen, waarmee de stof of het mengsel kan reageren waardoor een gevaarlijke situatie ontstaat (zoals een ontploffing, het vrijkomen van giftige of ontvlambare materialen, of het vrijkomen van zeer grote hitte), in voorkomend geval met een korte beschrijving van de maatregelen die moeten worden genomen om de met dergelijke gevaren verbonden risico’s te beheren.
```

