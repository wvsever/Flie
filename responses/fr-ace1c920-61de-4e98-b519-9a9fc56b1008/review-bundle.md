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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-1371d51a-2d59-457b-8a55-6dd1db3e8b01

- inputSha256: `d5c6b3c906b7a4d5e6afdbee82fc47d25118585f9a472f3035b7c345a3bfa02e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2cd658a793c5a167cdc3974e (context), eu-reach-regulation-1907-2006/p-c3cd61274064efa836b6d3ce (cited), eu-reach-regulation-1907-2006/p-4db9c99500d9c9e775069044 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1371d51a-2d59-457b-8a55-6dd1db3e8b01","kind":"exception","title":"REACH Annex VIII 8.6.1 — available longer-duration toxicity study adaptation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c3cd61274064efa836b6d3ce","quote":"Het onderzoek naar toxiciteit op korte termijn (28 dagen) behoeft niet te worden uitgevoerd:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c3cd61274064efa836b6d3ce","quote":"indien er een betrouwbaar onderzoek naar subchronische (90 dagen) of chronische toxiciteit beschikbaar is of door de registrant wordt voorgesteld, mits er gebruik wordt gemaakt van een geschikte soort, dosering, oplosmiddel en toedieningsweg, of"}],"actor":{"text":"Registrant subject to Annex VIII 8.6.1.","evidenceIds":["e1","e2"]},"action":{"text":"May omit the short-term repeated-dose toxicity study under the specified longer-study adaptation.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Reliable subchronic or chronic toxicity study available or proposed; suitable species, dose, solvent and administration route.","evidenceIds":["e1","e2"]}],"limitations":["This is one alternative adaptation; evaluate the complete endpoint conditions and scientific suitability independently.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-2eed0ebd-3322-42fa-ac54-0978e2996560

- inputSha256: `99b1b5186e3de7448dd4ed8cf3143498c5a9a7b73e5f281fcffbceb136ee8d11`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-aef2bd0f275847af20e4ac0a (context), eu-reach-regulation-1907-2006/p-420b4f367535e713705a79a9 (cited), eu-reach-regulation-1907-2006/p-c91441e0c578e5526eb9b56f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2eed0ebd-3322-42fa-ac54-0978e2996560","kind":"obligation","title":"REACH Annex XVII appendix 15: laboratory qualifications for polymer degradability","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-420b4f367535e713705a79a9","quote":"De tests worden uitgevoerd door laboratoria die voldoen aan de beginselen van goede laboratoriumpraktijken van Richtlijn 2004/10/EG of aan andere internationale normen die door de Commissie of het Agentschap als gelijkwaardig zijn erkend, of die volgens ISO 17025 zijn geaccrediteerd."}],"actor":{"text":"Actor commissioning or performing degradability tests under appendix 15.","evidenceIds":["e1"]},"action":{"text":"Use laboratories meeting one of the specified qualification routes.","evidenceIds":["e1"]},"conditions":[{"text":"Good laboratory practice, recognized equivalent international standards, or ISO 17025 accreditation.","evidenceIds":["e1"]}],"limitations":["Appendix 15 introductory provision for entry 78. A procurement assessor can request existing evidence; this is not a general requirement for every installer to commission tests.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-3b47155d-a694-4b13-949f-2a14c3ce1c3e

- inputSha256: `5ec879fe8d53b665b00dba6c1e245ba6385b1785512551edc663584d170567b2`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-09a73b5aed3876a33ebf00b5 (context), eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (cited), eu-reach-regulation-1907-2006/p-939719c836acafbb0f91108a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3b47155d-a694-4b13-949f-2a14c3ce1c3e","kind":"obligation","title":"REACH Annex VIII 9.3 — further bioaccumulation information","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dede98c3056100e460ae1afa","quote":"Er moet nadere informatie over bioaccumulatie worden gegenereerd indien aanvullende informatie over bioaccumulatie als bedoeld in punt 3.2.2 van bijlage XIII, nodig is om overeenkomstig punt 2.1 van die bijlage de PBT- of zPzB-eigenschappen van de stof te beoordelen."}],"actor":{"text":"Registrant assessing PBT or vPvB properties under Annex VIII.","evidenceIds":["e1"]},"action":{"text":"Generate further bioaccumulation information where necessary for the specified Annex XIII assessment.","evidenceIds":["e1"]},"conditions":[{"text":"Additional bioaccumulation information necessary under Annex XIII 3.2.2 and 2.1.","evidenceIds":["e1"]}],"limitations":["Check Annex XIII and the procedure for proposing further tests; this proposition does not classify the substance.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-4706e635-fdc1-483d-80e9-7720f2a0a36f

- inputSha256: `0a3130830b246dd2663fabaf665e632be17ca2e8cfdf8d647369443d04a75f7f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-09a73b5aed3876a33ebf00b5 (context), eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (cited), eu-reach-regulation-1907-2006/p-939719c836acafbb0f91108a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4706e635-fdc1-483d-80e9-7720f2a0a36f","kind":"prohibition","title":"REACH Annex VIII 9.3.1 — limitations on adsorption screening waiver","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dede98c3056100e460ae1afa","quote":"Er mag niet uitsluitend op basis van een lage octanol/waterverdelingscoëfficiënt van het onderzoek worden afgezien, tenzij de adsorptieve eigenschappen van de stof uitsluitend het gevolg zijn van lipofiliciteit."}],"actor":{"text":"Registrant considering omission of adsorption/desorption screening.","evidenceIds":["e1"]},"action":{"text":"Do not omit screening solely on a low octanol/water partition coefficient unless adsorption properties are exclusively due to lipophilicity.","evidenceIds":["e1"]},"conditions":[{"text":"Annex VIII 9.3.1 adaptation based on low partition coefficient.","evidenceIds":["e1"]}],"limitations":["Read nanoform-specific justification requirements and other adaptation grounds; scientific assessment is required.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-62112adb-1749-439b-8bee-7e27de4eb1a2

- inputSha256: `d47e2765bbf7ec966b24ce8015e984cb99ebcaced6c5e7eeb563f4e6c7c05516`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-63fa6c07bddc502675191b28 (context), eu-reach-regulation-1907-2006/p-ffac74a9c3cc024d0f44c934 (cited), eu-reach-regulation-1907-2006/p-895945b8f8ff1cd1dadba9f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62112adb-1749-439b-8bee-7e27de4eb1a2","kind":"obligation","title":"REACH Annex XI 1.5 — grouping and read-across","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ffac74a9c3cc024d0f44c934","quote":"Het groepsconcept kan alleen worden toegepast indien de fysisch-chemische eigenschappen, de effecten op de gezondheid van de mens en de milieueffecten of het uiteindelijk lot in het milieu uit de gegevens inzake een referentiestof binnen de groep door interpolatie naar andere stoffen van de groep kunnen worden voorspeld"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ffac74a9c3cc024d0f44c934","quote":"Om verschillende nanovormen van dezelfde stof te kunnen groeperen, kunnen de gelijkenissen in moleculaire structuur op zich niet worden beschouwd als voldoende motivering."}],"actor":{"text":"Registrant using grouping or read-across.","evidenceIds":["e1","e2"]},"action":{"text":"Apply grouping only where prediction from reference substance data is possible as specified; do not rely solely on molecular structural similarity to justify grouping nanoforms.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Grouping or read-across adaptation proposed.","evidenceIds":["e1","e2"]}],"limitations":["Requires scientific justification and compliance with the remaining Annex XI 1.5 criteria.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-7032aef6-7734-49e1-9e7f-86e546e4fb32

- inputSha256: `166fde9cf1ccff959e5a4d67b7d4b8f78d5fcf7692c7dff300affb28b18edc1b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2ded03b26e1e9686a2509685 (context), eu-reach-regulation-1907-2006/p-fc5ada96f9fdb64e3a0892ff (cited), eu-reach-regulation-1907-2006/p-64bd1e16640c3686599edbeb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7032aef6-7734-49e1-9e7f-86e546e4fb32","kind":"obligation","title":"REACH Annex VII — reasons for specific information adaptations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fc5ada96f9fdb64e3a0892ff","quote":"Indien wordt voldaan aan de voorwaarden waaronder krachtens kolom 2 van deze bijlage aanpassing is toegestaan, dient de registrant in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden dat dit het geval is en welke de redenen voor elke aanpassing zijn."}],"actor":{"text":"Registrant using an Annex VII column 2 adaptation.","evidenceIds":["e1"]},"action":{"text":"Clearly record that the applicable adaptation conditions are satisfied and the reasons for each adaptation in the relevant dossier sections.","evidenceIds":["e1"]},"conditions":[{"text":"Annex VII column 2 adaptation conditions satisfied.","evidenceIds":["e1"]}],"limitations":["Check the applicable endpoint-specific criteria and current version of Annex VII. Recording a justification is not proof of scientific adequacy.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-71e54d93-25b8-46ae-a0c7-62e6010ff09b

- inputSha256: `6a31a571f1d4b8567696a958b58b92d0b38421581c2b25d73006e0fe9b978790`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ffac74a9c3cc024d0f44c934 (context), eu-reach-regulation-1907-2006/p-895945b8f8ff1cd1dadba9f7 (cited), eu-reach-regulation-1907-2006/p-60658d1af0f79b212f61a757 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-71e54d93-25b8-46ae-a0c7-62e6010ff09b","kind":"obligation","title":"REACH Annex XI 1.5 — read-across supporting documentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895945b8f8ff1cd1dadba9f7","quote":"In alle gevallen moet er voldoende en betrouwbare documentatie van de toegepaste methode worden verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895945b8f8ff1cd1dadba9f7","quote":"een uitgebreide onderzoekssamenvatting van elk brononderzoek dat bij de aanpassing is gebruikt;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895945b8f8ff1cd1dadba9f7","quote":"een verklaring waarom de eigenschappen van de geregistreerde stof voorspeld kunnen worden op grond van die van andere stoffen in de groep;"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895945b8f8ff1cd1dadba9f7","quote":"ondersteunende informatie om een dergelijke verklaring voor het voorspellen van eigenschappen wetenschappelijk te rechtvaardigen."}],"actor":{"text":"Registrant relying on grouping or read-across.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Provide sufficient reliable documentation, robust source-study summaries, prediction explanation and scientific supporting information.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Read-across or grouping used as an adaptation.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Completeness of documentation alone does not demonstrate scientific validity.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-809edf67-443a-4d6d-846d-00839cca346e

- inputSha256: `15f4052d1d069cae75821e8f4a84971c3215f6bb161d965ad16c4dcd651761d0`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7fb3614fd7ea4ea12309375b (context), eu-reach-regulation-1907-2006/p-c7de85b590750f027c9acddc (cited), eu-reach-regulation-1907-2006/p-a712226ad5b8597363f13c70 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-809edf67-443a-4d6d-846d-00839cca346e","kind":"obligation","title":"REACH Annex XI 1.1.3 — historical human data","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c7de85b590750f027c9acddc","quote":"Er moet rekening worden gehouden met historische gegevens over de mens, bijvoorbeeld gegevens betreffende epidemiologisch onderzoek bij blootgestelde populaties, over de blootstelling bij ongevallen of tijdens de beroepsuitoefening, en betreffende klinisch onderzoek."}],"actor":{"text":"Registrant evaluating historical human data for adaptation of standard testing.","evidenceIds":["e1"]},"action":{"text":"Take historical human data into account, including epidemiological, accidental or occupational exposure and clinical studies.","evidenceIds":["e1"]},"limitations":["Annex XI 1.1.3; sufficiency of evidence depends on the criteria that follow. No requirement for construction companies to collect employee medical data is inferred.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8cf10c52-6c8c-4c48-bfeb-3b2468014082

- inputSha256: `0506c464317b8ddb0d8acdb8b34b3696ce41b79a33a24dd9f194463357fd9063`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-60658d1af0f79b212f61a757 (context), eu-reach-regulation-1907-2006/p-9234c19e03f7be0cdc55de03 (cited), eu-reach-regulation-1907-2006/p-20be1faa4da3e2d8bfb0271c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8cf10c52-6c8c-4c48-bfeb-3b2468014082","kind":"obligation","title":"REACH Annex XI 3.3 — communication of specific use conditions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9234c19e03f7be0cdc55de03","quote":"De specifieke gebruiksomstandigheden moeten overeenkomstig artikel 31 of artikel 32, naargelang het geval, via de toeleveringsketen worden medegedeeld."}],"actor":{"text":"Relevant actor communicating specific conditions of use under Annex XI section 3.","evidenceIds":["e1"]},"action":{"text":"Communicate specific conditions of use through the supply chain under Article 31 or 32 as applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Exposure-based adaptation and relevant specific conditions of use.","evidenceIds":["e1"]}],"limitations":["Check the applicable Article 31 or 32 communication mechanism and actual conditions.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-a8f4d11b-736a-4df5-b6d4-48ea48e399cd

- inputSha256: `a561c70a222bec2880f43a70bb3d3230e5158bbebc97c8355d5ae9bf52d43d95`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2ded03b26e1e9686a2509685 (context), eu-reach-regulation-1907-2006/p-fc5ada96f9fdb64e3a0892ff (cited), eu-reach-regulation-1907-2006/p-64bd1e16640c3686599edbeb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a8f4d11b-736a-4df5-b6d4-48ea48e399cd","kind":"obligation","title":"REACH Annex VII — reasons for omission outside specified adaptations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fc5ada96f9fdb64e3a0892ff","quote":"Wanneer informatie voor bepaalde eindpunten niet wordt verstrekt om andere dan de in kolom 2 van deze bijlage of in bijlage XI vermelde redenen, moet ook duidelijk worden vermeld dat dit het geval is en welke de redenen daarvoor zijn."}],"actor":{"text":"Registrant omitting endpoint information on grounds other than the specified adaptation rules.","evidenceIds":["e1"]},"action":{"text":"Clearly state that information has been omitted and explain the reasons.","evidenceIds":["e1"]},"conditions":[{"text":"Omission for reasons other than Annex VII column 2 or Annex XI.","evidenceIds":["e1"]}],"limitations":["Disclosure is not equivalent to permission to omit required information.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec104

- inputSha256: `6fb4a84aefefdf8135b4914969a36a2c426a5ca6ff70cfe3827eb9aa7b6ba224`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c91441e0c578e5526eb9b56f (context), eu-reach-regulation-1907-2006/p-f827b5d2a43ee3bc0dfdfa49 (cited), eu-reach-regulation-1907-2006/p-1426703a63227477e715d4b5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec104","kind":"obligation","title":"REACH Annex XVII Appendix 15: group 4 biodegradability test comparability","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f827b5d2a43ee3bc0dfdfa49","quote":"Voor testmethoden van groep 4 is voorafgaande aanpassing van het entmateriaal niet toegestaan."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-f827b5d2a43ee3bc0dfdfa49","quote":"De vorm, afmetingen en oppervlakte van het referentiemateriaal moeten vergelijkbaar zijn met die van het testmateriaal."}],"actor":{"text":"Laboratory conducting group 4 polymer degradability tests.","evidenceIds":["e1"]},"action":{"text":"Do not pre-adapt inoculum and use reference material with comparable shape, dimensions and surface.","evidenceIds":["e1","e2"]},"limitations":["Appendix 15 point 1.4.3. Apply the specified test method, controls and endpoint criteria. Test procedure only; not a contractor laboratory testing obligation.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec105

- inputSha256: `d8677181173376c41ba1672b7ef0698d6cc93d7c473caa274f9918f2f9fc401c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-1426703a63227477e715d4b5 (context), eu-reach-regulation-1907-2006/p-0d9855d6998b9265b4cbc4cb (cited), eu-reach-regulation-1907-2006/p-3e4534acd7e5c19f7e6eb952 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec105","kind":"obligation","title":"REACH Annex XVII Appendix 15: agricultural and horticultural polymer testing compartments","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0d9855d6998b9265b4cbc4cb","quote":"Wanneer testmethoden van groep 4 of groep 5 worden gebruikt, wordt de afbreekbaarheid van polymeren in andere producten voor landbouw- of tuinbouwtoepassingen dan de in punt 2.1 bedoelde bemestingsproducten aangetoond in ten minste twee als volgt te kiezen milieucompartimenten:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0d9855d6998b9265b4cbc4cb","quote":"compartiment 1: zoet, estuarien of zeewater;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-0d9855d6998b9265b4cbc4cb","quote":"compartiment 2: bodem."}],"actor":{"text":"Actor demonstrating degradability for the specified agricultural or horticultural product polymers.","evidenceIds":["e1"]},"action":{"text":"For group 4 or 5 test methods, demonstrate degradability in at least the two prescribed environmental compartments.","evidenceIds":["e1","e2","e3"]},"quantities":[{"text":"At least two compartments: fresh, estuarine or marine water and soil.","evidenceIds":["e1","e2","e3"]}],"limitations":["Appendix 15 point 2.2. Excludes fertilising products specified in point 2.1; apply modified pass criteria and product working periods separately. Relevant to specialist landscaping procurement, not all construction products.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec106

- inputSha256: `cc52404e9694e06501c40e4c06e9bd493a424523f918f92c758528bbd16720d1`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-601b8133e150b6d31fbefa30 (context), eu-reach-regulation-1907-2006/p-b45e56f81d512582bf34cd0d (cited), eu-reach-regulation-1907-2006/p-88cc053aced62055cc98f4f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec106","kind":"obligation","title":"REACH Annex XVII Appendix 15: multiple-polymer degradation evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b45e56f81d512582bf34cd0d","quote":"Wanneer het testmateriaal meer dan één polymeer bevat en er testmethoden van de groepen 1, 2 of 3 worden gebruikt om de afbraak aan te tonen, moet de afbraak van elk van de polymeren op een van de volgende wijzen worden aangetoond:"}],"actor":{"text":"Actor demonstrating polymer degradation under Appendix 15.","evidenceIds":["e1"]},"action":{"text":"Demonstrate degradation of each polymer in multi-polymer test material through one of the specified approaches.","evidenceIds":["e1"]},"conditions":[{"text":"Test material contains multiple polymers and test methods from groups 1, 2 or 3 are used.","evidenceIds":["e1"]}],"limitations":["Appendix 15 test-material provisions. Read both permissible evidence approaches and their criteria in the original. Do not equate aggregate degradation with proof that every polymer meets the applicable criteria.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd

- inputSha256: `8c9c7819eb91c460adcf46daaabc56471071bb510cf1eedab3e2c04f88bba902`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-aef2bd0f275847af20e4ac0a (context), eu-reach-regulation-1907-2006/p-420b4f367535e713705a79a9 (cited), eu-reach-regulation-1907-2006/p-c91441e0c578e5526eb9b56f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd","kind":"reference","title":"REACH Annex XVII appendix 14: alternative formaldehyde test evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-420b4f367535e713705a79a9","quote":"Indien gegevens van een testmethode onder de hierboven uiteengezette referentieomstandigheden ontbreken of ongeschikt zijn voor het meten van het formaldehyde die uit een bepaald voorwerp vrijkomt, mogen er gegevens worden gebruikt die zijn verkregen met een testmethode onder niet-referentieomstandigheden, mits er een wetenschappelijk verantwoorde correlatie bestaat tussen de resultaten van de gebruikte testmethode en de referentieomstandigheden."}],"actor":{"text":"Actor assessing formaldehyde emissions from articles under entry 77.","evidenceIds":["e1"]},"action":{"text":"Accept non-reference-condition test data only within the stated qualification and with scientifically justified correlation to the reference conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Reference-condition data unavailable or unsuitable for the particular article.","evidenceIds":["e1"]}],"limitations":["Appendix 14 point 1. Not unconditional acceptance of a manufacturer's alternative test report. Check the original reference conditions and correlation evidence.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b157fa01-7477-4dce-9914-8fb58c40b7fb

- inputSha256: `2874e2356beb3d8a0f34307d2261e414ee3c4479bdcd7dd78af6ac4f961edb4a`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-d71506be484c3e8124b2382f (context), eu-reach-regulation-1907-2006/p-e520974aedb1bdbbfd02197a (cited), eu-reach-regulation-1907-2006/p-4d14e1ce149b75435d1f1fdd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b157fa01-7477-4dce-9914-8fb58c40b7fb","kind":"obligation","title":"REACH Annex VI — registration information by tonnage","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e520974aedb1bdbbfd02197a","quote":"De standaardinformatie voor de laagste hoeveelheidsklasse wordt in bijlage VII vermeld en telkens wanneer een nieuwe hoeveelheidsklasse wordt bereikt, moeten de voorschriften van de desbetreffende bijlage worden toegevoegd."}],"actor":{"text":"Registrant subject to Annexes VI–XI.","evidenceIds":["e1"]},"action":{"text":"Add the applicable information requirements as a new tonnage band is reached.","evidenceIds":["e1"]},"conditions":[{"text":"A new applicable tonnage band is reached.","evidenceIds":["e1"]}],"limitations":["Annex VI introductory explanation, not Article 135. Check Articles 10 and 12, Annexes VII–XI, exemptions and permitted adaptations.","Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b7491f8d-0616-41d3-90e9-5e2685a298a2

- inputSha256: `af934d7f0200c1461dee3d4421743a1c04e3e5a41cf55b11a2df7546e3074448`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7c2d441c69ebf359f9bb91b3 (context), eu-reach-regulation-1907-2006/p-a6a40486e541519474a88047 (cited), eu-reach-regulation-1907-2006/p-09a73b5aed3876a33ebf00b5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7491f8d-0616-41d3-90e9-5e2685a298a2","kind":"prohibition","title":"REACH Annex VIII 9.1.3 — nanoform short-term fish testing restriction","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a6a40486e541519474a88047","quote":"Voor nanovormen mag niet van het onderzoek worden afgezien uitsluitend op grond van een zeer slechte oplosbaarheid in water."}],"actor":{"text":"Registrant evaluating short-term fish toxicity testing for nanoforms.","evidenceIds":["e1"]},"action":{"text":"Do not waive the study solely because of very low water solubility.","evidenceIds":["e1"]},"conditions":[{"text":"Nanoform; Annex VIII 9.1.3 testing adaptation considered.","evidenceIds":["e1"]}],"limitations":["Other adaptation grounds may apply; verify nanoform-specific scientific evidence and full endpoint requirements.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-bc10f9a4-028e-4e31-bb49-efc538c51af6

- inputSha256: `5a7be8b38496885e526f546e6791240e425febad4489ede14303e131c393022b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c7de85b590750f027c9acddc (context), eu-reach-regulation-1907-2006/p-a712226ad5b8597363f13c70 (cited), eu-reach-regulation-1907-2006/p-63fa6c07bddc502675191b28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc10f9a4-028e-4e31-bb49-efc538c51af6","kind":"obligation","title":"REACH Annex XI 1.2 — weight-of-evidence justification","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a712226ad5b8597363f13c70","quote":"Er is voldoende bewijskracht als informatie uit verschillende onafhankelijke bronnen die ieder afzonderlijk onvoldoende zouden zijn door middel van een met redenen omklede motivering zo worden gecombineerd dat het mogelijk wordt een conclusie te trekken over de informatie-eis."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a712226ad5b8597363f13c70","quote":"Indien er voldoende bewijskracht is, wordt aan de informatie-eis voldaan. Bijgevolg moet worden afgezien van verdere proeven op gewervelde dieren en kan worden afgezien van verdere proeven waarbij geen gewervelde dieren betrokken zijn."}],"actor":{"text":"Registrant relying on weight of evidence.","evidenceIds":["e1","e2"]},"action":{"text":"Combine independent information sources with reasoned justification sufficient to conclude on the information requirement; when sufficient, omit further vertebrate tests and potentially other tests.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Weight of evidence sufficient to satisfy the information requirement.","evidenceIds":["e1","e2"]}],"limitations":["Scientific adequacy requires expert assessment; this is not a blanket exemption from testing.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-bd73fc3a-3ca4-48f4-93e6-4158db4d3568

- inputSha256: `5f22b4ecf3b1a4aa014d9de85347125ac71abdb9989db3eb05014c3879f51d85`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-b8d68370460d854d6e0a9933 (context), eu-reach-regulation-1907-2006/p-7fb3614fd7ea4ea12309375b (cited), eu-reach-regulation-1907-2006/p-c7de85b590750f027c9acddc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bd73fc3a-3ca4-48f4-93e6-4158db4d3568","kind":"obligation","title":"REACH Annex XI 1.1 — temporal limitation of existing-data adaptations","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-7fb3614fd7ea4ea12309375b","quote":"Gegevens die vanaf 1 juni 2008 worden gegenereerd, worden niet als bestaande gegevens beschouwd en zijn niet onderworpen aan de in dit punt 1.1 vastgestelde algemene aanpassingsregels."}],"actor":{"text":"Registrant considering an Annex XI 1.1 existing-data adaptation.","evidenceIds":["e1"]},"action":{"text":"Do not treat data generated from 1 June 2008 onward as existing data for the general adaptation rules in section 1.1.","evidenceIds":["e1"]},"conditions":[{"text":"Annex XI 1.1 existing-data adaptation considered.","evidenceIds":["e1"]}],"limitations":["This date is specific to Annex XI 1.1; do not extend it to other adaptations or data-sharing rules.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-c0ec9d13-1a55-46b4-a5b1-dbf99ea7caa3

- inputSha256: `c06f2780e9ed92eb6bf3efee8bf4fef5be99095371e7be7bb7d546f4858ac90c`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a6a40486e541519474a88047 (context), eu-reach-regulation-1907-2006/p-09a73b5aed3876a33ebf00b5 (cited), eu-reach-regulation-1907-2006/p-dede98c3056100e460ae1afa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c0ec9d13-1a55-46b4-a5b1-dbf99ea7caa3","kind":"exception","title":"REACH Annex VIII 9.1.4 — activated sludge testing adaptation for absence of emissions","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-09a73b5aed3876a33ebf00b5","quote":"Het onderzoek behoeft niet te worden uitgevoerd:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-09a73b5aed3876a33ebf00b5","quote":"indien er geen emissies zijn naar de rioolzuiveringsinstallatie, of"}],"actor":{"text":"Registrant subject to Annex VIII 9.1.4.","evidenceIds":["e1","e2"]},"action":{"text":"May omit the activated sludge respiration inhibition study on the stated no-emissions ground.","evidenceIds":["e1","e2"]},"conditions":[{"text":"No emissions to the sewage treatment plant.","evidenceIds":["e1","e2"]}],"limitations":["Confirm exposure and emission evidence; not a general exemption from wastewater or environmental obligations.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-d6e8f39c-53d1-4279-b9a0-14428f0100b6

- inputSha256: `4822b870d29f0d871c10720ffadc32c67b5f3c9906a09efff2ed46272ce59c2f`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-895945b8f8ff1cd1dadba9f7 (context), eu-reach-regulation-1907-2006/p-60658d1af0f79b212f61a757 (cited), eu-reach-regulation-1907-2006/p-9234c19e03f7be0cdc55de03 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d6e8f39c-53d1-4279-b9a0-14428f0100b6","kind":"obligation","title":"REACH Annex XI 3.2 — documented exposure-based adaptation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-60658d1af0f79b212f61a757","quote":"In alle gevallen moet er een adequate motivering en documentatie worden verstrekt."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-60658d1af0f79b212f61a757","quote":"De motivering moet steunen op een grondige en strikte beoordeling van de blootstelling overeenkomstig punt 5 van bijlage I en voldoen aan een van de volgende criteria:"}],"actor":{"text":"Manufacturer or importer relying on an exposure-based testing adaptation.","evidenceIds":["e1","e2"]},"action":{"text":"Provide adequate justification and documentation based on rigorous Annex I section 5 exposure assessment and satisfy an applicable criterion in Annex XI 3.2.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Exposure-based adaptation under Annex XI section 3.","evidenceIds":["e1","e2"]}],"limitations":["Read all alternative criteria and cumulative conditions in 3.2; no automatic exemption follows from low exposure.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-da120f31-7731-44b9-9eb3-b68b273845fe

- inputSha256: `ccf12b7c2b513c1a378aa9dc9c0a5cbf6e4fa851839dc796e10a3d18b91301b7`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-ffac74a9c3cc024d0f44c934 (context), eu-reach-regulation-1907-2006/p-895945b8f8ff1cd1dadba9f7 (cited), eu-reach-regulation-1907-2006/p-60658d1af0f79b212f61a757 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-da120f31-7731-44b9-9eb3-b68b273845fe","kind":"obligation","title":"REACH Annex XI section 2 — technical impossibility of testing","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895945b8f8ff1cd1dadba9f7","quote":"Testen voor een specifiek eindpunt mag achterwege worden gelaten wanneer het vanwege de eigenschappen van de stof technisch niet mogelijk is het onderzoek uit te voeren"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-895945b8f8ff1cd1dadba9f7","quote":"De aanwijzingen in de richtsnoeren voor de in artikel 13, lid 3, bedoelde testmethoden, meer in het bijzonder ten aanzien van de technische beperkingen van een specifieke methode, dienen altijd in acht te worden genomen."}],"actor":{"text":"Registrant seeking to omit an endpoint test.","evidenceIds":["e1","e2"]},"action":{"text":"Omit the specific test only where substance properties make testing technically impossible; observe applicable test-method guidance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Technical impossibility attributable to substance properties.","evidenceIds":["e1","e2"]}],"limitations":["Expense or inconvenience alone is not established by this text as a technical-impossibility justification.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-ea98b215-ec3b-48fc-9d54-3ff2a877a4b1

- inputSha256: `8086fe4979d4894ad476a447284c453e8b85e1c7333e347ab8460bb59ae0b275`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c7de85b590750f027c9acddc (context), eu-reach-regulation-1907-2006/p-a712226ad5b8597363f13c70 (cited), eu-reach-regulation-1907-2006/p-63fa6c07bddc502675191b28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ea98b215-ec3b-48fc-9d54-3ff2a877a4b1","kind":"obligation","title":"REACH Annex XI 1.2 — weight-of-evidence documentation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a712226ad5b8597363f13c70","quote":"In alle gevallen moet de verstrekte informatie toereikend zijn voor de indeling, etikettering en/of risicobeoordeling en moet adequate en betrouwbare documentatie worden verstrekt, met inbegrip van:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a712226ad5b8597363f13c70","quote":"uitgebreide onderzoekssamenvattingen van de als informatiebron gebruikte onderzoeken;"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a712226ad5b8597363f13c70","quote":"een motivering waarin wordt uitgelegd waarom de informatiebronnen samen een conclusie over de informatieverplichting mogelijk maken."}],"actor":{"text":"Registrant relying on weight of evidence.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Supply adequate and reliable documentation including robust study summaries and justification of the combined evidence.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Weight-of-evidence adaptation.","evidenceIds":["e1","e2","e3"]}],"limitations":["Assess the underlying evidence and endpoint-specific information requirement independently.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f0d95e8c-f5b3-4f69-87f2-4e704f59d691

- inputSha256: `c4b4e97636bac0f3b4c695538b577d68c7e487a4077e280af0a8e47f5f313bf4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-a712226ad5b8597363f13c70 (context), eu-reach-regulation-1907-2006/p-63fa6c07bddc502675191b28 (cited), eu-reach-regulation-1907-2006/p-ffac74a9c3cc024d0f44c934 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0d95e8c-f5b3-4f69-87f2-4e704f59d691","kind":"obligation","title":"REACH Annex XI 1.4 — negative in vitro result confirmation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-63fa6c07bddc502675191b28","quote":"Indien de resultaten van het gebruik van dergelijke in-vitro methoden niet op een bepaalde gevaarlijke eigenschap wijzen, dient de relevante test om het negatieve resultaat te bevestigen desalniettemin op het niveau van de desbetreffende hoeveelheidsklasse te worden uitgevoerd, tenzij de test overeenkomstig de bijlagen VII tot en met X of de overige regels in deze bijlage niet verplicht is."}],"actor":{"text":"Registrant using in vitro results.","evidenceIds":["e1"]},"action":{"text":"Perform the relevant confirmatory test at the applicable tonnage level unless the test is not required under the identified annexes or other Annex XI rules.","evidenceIds":["e1"]},"conditions":[{"text":"Negative in vitro result; confirmatory test otherwise required.","evidenceIds":["e1"]}],"limitations":["Annex XI 1.4 also provides conditions for omitting confirmation; verify all conditions and endpoint-specific provisions.","Actual locator: Annex XI or XII as titled, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-f2d75610-8966-4f92-912d-1f5508a424d7

- inputSha256: `f41cdab444b30aaae4f1f9096599de0c385dfac5facaf280d640bed2d04e0294`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-2ded03b26e1e9686a2509685 (context), eu-reach-regulation-1907-2006/p-fc5ada96f9fdb64e3a0892ff (cited), eu-reach-regulation-1907-2006/p-64bd1e16640c3686599edbeb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2d75610-8966-4f92-912d-1f5508a424d7","kind":"obligation","title":"REACH Annex VII — review existing evidence before new tests","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-fc5ada96f9fdb64e3a0892ff","quote":"Voordat er nieuwe testen worden uitgevoerd om de in deze bijlage vermelde eigenschappen te bepalen, moeten alle beschikbare in-vitro gegevens, in-vivo gegevens, historische gegevens betreffende de mens, gegevens van geldige (Q)SAR's en gegevens van structureel verwante stoffen („read-across”-aanpak) worden beoordeeld."}],"actor":{"text":"Registrant planning new tests for Annex VII properties.","evidenceIds":["e1"]},"action":{"text":"Assess all available specified sources of evidence before conducting new tests.","evidenceIds":["e1"]},"conditions":[{"text":"New testing for properties covered by Annex VII is contemplated.","evidenceIds":["e1"]}],"limitations":["Check Article 25, Annex XI and endpoint-specific provisions; this does not establish that new testing is always unnecessary.","Actual locator: annex identified in title, not mechanical Art. 135 index label. Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."]}
```

## lk-fa76f274-8117-4664-98aa-b53cbf0e2751

- inputSha256: `2cf19f9ba1415faf696ef757cfaaffce821475e04680a192b0f048196f5c2ddc`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-420b4f367535e713705a79a9 (context), eu-reach-regulation-1907-2006/p-c91441e0c578e5526eb9b56f (cited), eu-reach-regulation-1907-2006/p-f827b5d2a43ee3bc0dfdfa49 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fa76f274-8117-4664-98aa-b53cbf0e2751","kind":"threshold","title":"REACH Annex XVII appendix 15: group 3 polymer degradability test criteria","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c91441e0c578e5526eb9b56f","quote":"De voorafgaande aanpassing van het entmateriaal als bedoeld in het T4-testrichtsnoer is niet toegestaan."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c91441e0c578e5526eb9b56f","quote":"Slagingscriteria: ≥ 70 % mineralisatie"}],"actor":{"text":"Actor using the group 3 T4 method to demonstrate degradability.","evidenceIds":["e1","e2"]},"action":{"text":"Do not pre-adapt the inoculum; apply the group 3 mineralisation criterion.","evidenceIds":["e1","e2"]},"quantities":[{"text":"At least 70% mineralisation.","evidenceIds":["e2"]}],"limitations":["Appendix 15 points 1.3.2–1.3.3. Full criterion includes measurement by oxygen consumption or carbon dioxide evolution within 14 days. Read complete test protocol; no blanket claim of biodegradability based on marketing language.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-2cd658a793c5a167cdc3974e (context by lk-1371d51a-2d59-457b-8a55-6dd1db3e8b01)

```text
8.4. In de volgende gevallen hoeft het in de punten 8.4.2 en 8.4.3. bedoelde onderzoek niet te worden uitgevoerd:
— er zijn voldoende gegevens beschikbaar van het overeenkomstige in-vivo-onderzoek (wat punt 8.4.2 betreft, namelijk in-vivo-onderzoek naar chromosoomafwijkingen (of micronucleus) en, wat punt 8.4.3 betreft, in-vivo-onderzoek naar genmutatie bij zoogdieren);
— het is bekend dat de stof mutageen in geslachtscellen is en voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast;
— het is bekend dat de stof genotoxisch carcinogeen is, voldoet aan de criteria voor indeling in zowel de gevarenklasse mutageniteit in geslachtscellen, categorie 1A, 1B of 2, als in de gevarenklasse kankerverwekkendheid, categorie 1A of 1B, en er worden passende risicobeheersmaatregelen toegepast.
— In geval van een positief resultaat van het in-vitro-onderzoek naar genotoxiciteit als bedoeld in bijlage VII of deze bijlage, dat aanleiding geeft tot bezorgdheid, stelt de registrant een passend in-vivo-onderzoek voor als bedoeld in bijlage IX, punt 8.4, of stelt het Agentschap dit onderzoek verplicht. Het in-vivo-onderzoek moet gericht zijn op de bezorgdheid betreffende chromosoomafwijkingen en/of genmutatie, indien van toepassing.
— Indien een in punt 8.4.2 of 8.4.3 bedoelde in-vitromutageniteitsstudie niet van toepassing is op de stof, verstrekt de registrant een motivering en stelt hij een passend in-vivo-onderzoek voor als bedoeld in bijlage IX, punt 8.4.4, of stelt het Agentschap dit onderzoek verplicht. Het in-vivo-onderzoek moet gericht zijn op de bezorgdheid betreffende chromosoomafwijkingen en/of genmutatie, indien van toepassing.
◄
►M70
8.4.2. In-vitro-onderzoek naar chromosoomafwijkingen bij zoogdieren of in-vitro-micronucleusonderzoek bij zoogdieren ◄
►M70 ◄
8.4.3. In-vitro onderzoek naar genmutatie bij zoogdiercellen, indien het resultaat van het onderzoek van bijlage VII, punt 8.4.1, en bijlage VIII, punt 8.4.2, negatief is.
►M70 ◄
8.4. Wanneer het resultaat van een van de onderzoeken naar gentoxiciteit als bedoeld in bijlage VII of VIII positief is, moet een adequaat in-vivo onderzoek naar mutageniteit worden overwogen.
▼M51
8.5. Acute toxiciteit
8.5. In het algemeen behoeft er geen onderzoek te worden uitgevoerd:
— indien de stof voor huidcorrosie is ingedeeld.
Voor andere stoffen dan gassen moet naast de orale route (bijlage VII, punt 8.5.1), of de inademing (punt 8.5.2 van deze bijlage) voor nanovormen, de in bijlage VII, punt 8.5.1, en de punten 8.5.2 en 8.5.3 van deze bijlage vermelde informatie voor minstens één andere route worden verstrekt. De keuze van die route zal afhangen van de aard van de stof en de te verwachten menselijke blootstellingsroute. Indien er slechts één blootstellingsroute is, behoeft alleen informatie voor die route te worden verstrekt.
▼M36
8.5.2. Bij inademing
```

### eu-reach-regulation-1907-2006 p-c3cd61274064efa836b6d3ce (cited by lk-1371d51a-2d59-457b-8a55-6dd1db3e8b01)

```text
8.5.2. Een test met inademing is geschikt indien, rekening houdend met de dampspanning van de stof en/of de mogelijke blootstelling aan aerosolen, deeltjes of druppels met inhaleerbare afmetingen, de blootstelling van de mens via inademing te verwachten valt.
8.5.3. Via de huid
8.5.3. Onderzoek via de huid is geschikt indien:
1. inademing van de stof onwaarschijnlijk is, en
2. huidcontact tijdens de vervaardiging en/of gebruik van de stof te verwachten is, en
3. de fysisch-chemische en toxicologische eigenschappen wijzen op een mogelijke significante absorptie via de huid.
Onderzoek via de huid behoeft niet te worden uitgevoerd indien:
— de stof niet voldoet aan de criteria voor indeling als acuut toxisch of STOT SE (specifieke doelorgaantoxiciteit eenmalige blootstelling) langs orale weg, en
— er bij in-vivo-onderzoek met blootstelling via de huid geen systemische effecten (bv. huidirritatie, sensibilisering van de huid) zijn waargenomen of, bij het ontbreken van in-vivo-onderzoek langs orale weg, er op basis van methoden zonder proeven (bv. read-across, QSAR-studies) geen systemische effecten na blootstelling via de huid worden verwacht.
▼C1
8.6. Toxiciteit bij herhaalde toediening
▼M51
8.6.1. Onderzoek naar toxiciteit bij herhaalde toediening op korte termijn (28 dagen), één soort, mannetjes en vrouwtjes, meest relevante toedieningsweg, gelet op de te verwachten route voor blootstelling van de mens.
8.6.1. Het onderzoek naar toxiciteit op korte termijn (28 dagen) behoeft niet te worden uitgevoerd:
►M64
— indien er een betrouwbaar onderzoek naar subchronische (90 dagen) of chronische toxiciteit beschikbaar is of door de registrant wordt voorgesteld, mits er gebruik wordt gemaakt van een geschikte soort, dosering, oplosmiddel en toedieningsweg, of
◄
— indien een stof onmiddellijk uiteenvalt en er voldoende gegevens beschikbaar zijn over de splitsingsproducten, of
— indien relevante blootstelling van de mens kan worden uitgesloten overeenkomstig bijlage XI, punt 3.
De geschikte toedieningsweg dient op basis van de volgende overwegingen te worden gekozen:
```

### eu-reach-regulation-1907-2006 p-4db9c99500d9c9e775069044 (context by lk-1371d51a-2d59-457b-8a55-6dd1db3e8b01)

```text
een test met toediening via de huid is geschikt:
— indien inademing van de stof onwaarschijnlijk is, en
— indien huidcontact tijdens de vervaardiging en/of gebruik van de stof te verwachten is, en
— indien de fysisch-chemische en toxicologische eigenschappen wijzen op een mogelijke significante absorptie via de huid;
een test met inademing is geschikt indien, rekening houdend met de dampspanning van de stof en/of de mogelijke blootstelling aan aerosolen, deeltjes of druppels met inhaleerbare afmetingen, de blootstelling van de mens via inademing te verwachten valt.
Voor nanovormen zonder hoge oplossingssnelheid in biologische media moet het onderzoek toxicokinetisch onderzoek omvatten naar onder meer de herstelperiode en, in voorkomend geval, de verwijdering uit de longen (“lung clearance”). Toxicokinetische onderzoeken hoeven niet te worden uitgevoerd indien reeds gelijkwaardige toxicokinetische informatie over de nanovorm beschikbaar is.
Het onderzoek naar subchronische toxiciteit (90 dagen) (bijlage IX, punt 8.6.2) wordt door de registrant voorgesteld of kan door het Agentschap verplicht worden gesteld indien:
de frequentie en de duur van de blootstelling van de mens erop wijzen dat een onderzoek op langere termijn relevant is,
en aan een van de volgende voorwaarden wordt voldaan:
— andere beschikbare gegevens erop wijzen dat de stof wellicht een gevaarlijke eigenschap heeft die niet bij een onderzoek naar toxiciteit op korte termijn kan worden gesignaleerd, of
— uit adequaat opgezet toxicokinetisch onderzoek blijkt dat er sprake is van accumulatie van de stof of de metabolieten ervan in bepaalde weefsels of organen, die wellicht bij een onderzoek naar toxiciteit op korte termijn niet zou worden gesignaleerd, maar die na langdurige blootstelling tot schadelijke effecten zou kunnen leiden
►M70 Andere onderzoeken worden door de registrant voorgesteld of kan het Agentschap verplicht stellen: ◄
Een onderzoek naar subchronische toxiciteit (90 dagen) (bijlage IX, punt 8.6.2) wordt door de registrant voorgesteld: indien de frequentie en de duur van de blootstelling van de mens erop wijzen dat een onderzoek op langere termijn relevant is,
en indien aan een van de volgende voorwaarden wordt voldaan:
— andere beschikbare gegevens wijzen erop dat de stof wellicht een gevaarlijke eigenschap heeft die niet bij een onderzoek naar toxiciteit op korte termijn kan worden gesignaleerd, of
— uit adequaat opgezet toxicokinetisch onderzoek blijkt dat er sprake is van accumulatie van de stof of de metabolieten ervan in bepaalde weefsels of organen, die wellicht bij een onderzoek naar toxiciteit op korte termijn niet zou worden gesignaleerd, maar die na langdurige blootstelling tot schadelijke effecten zou kunnen leiden.
Andere onderzoeken worden door de registrant voorgesteld of kunnen overeenkomstig artikel 40 of 41 door het Agentschap verplicht worden gesteld:
— indien bij het onderzoek van 28 of 90 dagen geen NOAEL kan worden vastgesteld, tenzij de NOAEL niet kan worden vastgesteld omdat er geen sprake is van schadelijke toxische effecten, of
— indien er sprake is van toxiciteit die bijzonder zorgwekkend is (bijvoorbeeld ernstige/hevige effecten), of
— indien er aanwijzingen zijn voor een effect waarover onvoldoende gegevens beschikbaar zijn voor een toxicologische en/of risicokarakterisering. In dergelijke gevallen kan het ook raadzamer zijn specifiek toxicologisch onderzoek uit te voeren dat op de bestudering van deze effecten (bijvoorbeeld immunotoxiciteit, neurotoxiciteit en, met name voor nanovormen, indirecte gentoxiciteit) is afgestemd, of
```

### eu-reach-regulation-1907-2006 p-aef2bd0f275847af20e4ac0a (context by lk-2eed0ebd-3322-42fa-ac54-0978e2996560, lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd)

```text
Aanhangsel 14
1. Meting van in de binnenlucht vrijkomende formaldehyde uit voorwerpen als bedoeld in punt 1, eerste alinea, van vermelding 77
De formaldehyde die vrijkomt uit de in punt 1, eerste alinea, van vermelding 77 bedoelde voorwerpen, wordt gemeten in de lucht van een testruimte onder de volgende cumulatieve referentieomstandigheden:
a)
de temperatuur in de testruimte is (23 ± 0,5) 0C;
b)
de relatieve luchtvochtigheid in de testruimte is (45 ± 3) %;
c)
de belastingsfactor, uitgedrukt als de verhouding tussen het totale oppervlak van het geteste voorwerp en het volume van de testruimte, is (1 ± 0,02) m2/m3. Deze belastingsfactor geldt voor het testen van panelen op houtbasis; voor ander materiaal of andere producten mogen, indien een dergelijke belastingsfactor onder voorzienbare gebruiksomstandigheden duidelijk niet realistisch is, belastingsfactoren overeenkomstig punt 4.2.2 van norm EN 16516 ( *1 ) worden gebruikt;
d)
de luchtverversingsnelheid in de testruimte is (1 ± 0,05) h-1;
e)
er wordt een passende analysemethode voor het meten van de formaldehydeconcentratie in de testruimte gebruikt;
f)
er wordt een passende bemonsteringsmethode voor de gesteste voorwerpen gebruikt;
g)
de formaldehydeconcentratie in de lucht van de testruimte wordt gedurende de test ten minste tweemaal per dag gemeten, met ten minste een interval van drie uur tussen twee opeenvolgende bemonsteringen; de meting wordt herhaald totdat voldoende gegevens beschikbaar zijn om de evenwichtsconcentratie te bepalen;
h)
de test duurt lang genoeg om de evenwichtsconcentratie te kunnen bepalen, en niet langer dan 28 dagen;
i)
```

### eu-reach-regulation-1907-2006 p-420b4f367535e713705a79a9 (cited by lk-2eed0ebd-3322-42fa-ac54-0978e2996560, lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd, lk-fa76f274-8117-4664-98aa-b53cbf0e2751)

```text
de gemeten evenwichtsconcentratie formaldehyde in de testruimte wordt gebruikt om te beoordelen of er is voldaan aan de grenswaarde voor formaldehyde die vrijkomt uit voorwerpen als bedoeld in punt 1, eerste alinea, van vermelding 77.
Indien gegevens van een testmethode onder de hierboven uiteengezette referentieomstandigheden ontbreken of ongeschikt zijn voor het meten van het formaldehyde die uit een bepaald voorwerp vrijkomt, mogen er gegevens worden gebruikt die zijn verkregen met een testmethode onder niet-referentieomstandigheden, mits er een wetenschappelijk verantwoorde correlatie bestaat tussen de resultaten van de gebruikte testmethode en de referentieomstandigheden.
2. Meting van de formaldehydeconcentratie in het interieur van voertuigen als bedoeld in punt 2, eerste alinea, van vermelding 77
Voor wegvoertuigen, met inbegrip van vrachtwagens en bussen, wordt de formaldehydeconcentratie in omgevingsmodus gemeten onder de in ISO 12219-1 ( *2 ) of ISO 12219-10 ( *3 ) uiteengezette omstandigheden, en wordt de gemeten concentratie gebruikt om te beoordelen of er is voldaan aan de in punt 2, eerste alinea, van vermelding 77 bedoelde grenswaarde.
▼M75
Aanhangsel 15
Vermelding 78 — Regels voor het aantonen van de afbreekbaarheid
In dit aanhangsel zijn de regels opgenomen voor het aantonen van de afbreekbaarheid van polymeren voor de toepassing van vermelding 78, specifiek wat betreft de toegestane testmethoden en de slagingscriteria voor tests volgens die methoden. De testmethoden zijn ontworpen om de biotische afbraak te meten, hoewel niet kan worden uitgesloten dat tijdens de test ook enige abiotische afbraak plaatsvindt die de testresultaten beïnvloedt.
De tests worden uitgevoerd door laboratoria die voldoen aan de beginselen van goede laboratoriumpraktijken van Richtlijn 2004/10/EG of aan andere internationale normen die door de Commissie of het Agentschap als gelijkwaardig zijn erkend, of die volgens ISO 17025 zijn geaccrediteerd.
1. Testmethoden
De toegestane testmethoden zijn ingedeeld in vijf groepen, op basis van de opzet ervan en de principes die eraan ten grondslag liggen. Indien aan de slagingscriteria wordt voldaan bij een test volgens een van de toegestane testmethoden in de groepen 1 tot en met 3, is daarmee afdoende aangetoond dat het polymeer of de polymeren in het geteste materiaal dat/die aan de test is/zijn onderworpen, afbreekbaar is/zijn en daarmee uitgesloten van het toepassingsgebied van vermelding 78. Wanneer tests van groep 4 of groep 5 worden gebruikt om de afbreekbaarheid van polymeren voor andere vormen van gebruik dan in de land- en tuinbouw aan te tonen, moet in drie als volgt te kiezen milieucompartimenten aan de slagingscriteria worden voldaan:
compartiment 1: zoet, estuarien of zeewater;
compartiment 2:
a)
zoetwatersediment, sediment van estuaria of marien sediment, of
b)
grensvlakken tussen zoet, estuarien of zeewater en bijbehorend sediment;
compartiment 3: bodem.
1.1. Groep 1. Methoden voor screeningstests en slagingscriteria voor het aantonen van gemakkelijke biologische afbreekbaarheid
1.1.1. Toegestane testmethoden in groep 1:
```

### eu-reach-regulation-1907-2006 p-c91441e0c578e5526eb9b56f (cited by lk-2eed0ebd-3322-42fa-ac54-0978e2996560, lk-aa7b0e32-5622-4c61-a901-a426bfdec104, lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd, lk-fa76f274-8117-4664-98aa-b53cbf0e2751)

```text
T1.
“Gemakkelijke biologische afbreekbaarheid” (OESO-testrichtsnoer 301, methoden B, C, D, en F)
T2.
“Gemakkelijke biologische afbreekbaarheid — CO2 in gesloten vaten (gasruimtetest)” (OESO-testrichtsnoer 310).
1.1.2. Slagingscriteria: 60 % mineralisatie, over een periode van 28 dagen gemeten als CO2-ontwikkeling of O2-verbruik. Aan het tiendagenvenstervereiste, zoals vermeld in de T1- en T2-testrichtsnoeren, hoeft niet te worden voldaan.
1.2. Groep 2. Gewijzigde en verbeterde methoden voor screeningstests en slagingscriteria voor het aantonen van gemakkelijke biologische afbreekbaarheid
1.2.1. Toegestane testmethoden in groep 2:
T1.
“Gemakkelijke biologische afbreekbaarheid” (OESO-testrichtsnoer 301, methoden B, C, D, en F);
T2.
“Gemakkelijke biologische afbreekbaarheid — CO2 in gesloten vaten (gasruimtetest)” (OESO-testrichtsnoer 310);
T3.
“Biologische afbreekbaarheid in zeewater” (OESO-testrichtsnoer 306).
1.2.2. 2-verbruik (alleen toegestaan voor T1- en T2-tests) of CO2-ontwikkeling. Aan het tiendagenvenstervereiste als bedoeld in de T1- en T2-testrichtsnoeren hoeft niet te worden voldaan.
1.3. Groep 3. Methode voor screeningstests en slagingscriteria voor het aantonen van inherente afbreekbaarheid
1.3.1. Toegestane testmethode in groep 3:
T4.
“Inherente biologische afbreekbaarheid: gewijzigde MITI-test (II)” (OESO 302C).
1.3.2. De voorafgaande aanpassing van het entmateriaal als bedoeld in het T4-testrichtsnoer is niet toegestaan.
1.3.3. Slagingscriteria: ≥ 70 % mineralisatie, gemeten als O2-verbruik of CO2-ontwikkeling binnen 14 dagen.
```

### eu-reach-regulation-1907-2006 p-09a73b5aed3876a33ebf00b5 (cited by lk-3b47155d-a694-4b13-949f-2a14c3ce1c3e, lk-4706e635-fdc1-483d-80e9-7720f2a0a36f, lk-b7491f8d-0616-41d3-90e9-5e2685a298a2, lk-c0ec9d13-1a55-46b4-a5b1-dbf99ea7caa3)

```text
— indien de stof slecht oplosbaar is in water (minder dan 1 mg/l), of
— voor nanovormen met een lage oplossingssnelheid in de relevante testmedia.
▼M51
9.1.4. Onderzoek naar ademhalingsremming met actief slib
9.1.4. Het onderzoek behoeft niet te worden uitgevoerd:
— indien er geen emissies zijn naar de rioolzuiveringsinstallatie, of
— indien mitigerende factoren erop wijzen dat microbiële toxiciteit onwaarschijnlijk is, bijvoorbeeld indien de stof zeer slecht in water oplosbaar is, of
— indien gebleken is dat de stof gemakkelijk biologisch afbreekbaar is en de gebruikte testconcentraties binnen het concentratiebereik liggen dat kan worden verwacht in het water dat in een rioolwaterzuiveringsinstallatie terechtkomt.
Voor nanovormen mag niet van het onderzoek worden afgezien uitsluitend op grond van een zeer slechte oplosbaarheid in water.
Het onderzoek kan worden vervangen door een test op remming van de nitrificatie als uit de beschikbare gegevens blijkt dat de stof naar verwachting de groei of functie van micro-organismen, in het bijzonder in nitrificerende bacteriën, zal remmen.
9.2. Afbraak
►M70
9.2. Nadere informatie over de afbraak wordt verkregen of nadere tests op afbreekbaarheid als beschreven in bijlage IX, worden voorgesteld indien uit de overeenkomstig bijlage I uitgevoerde chemischeveiligheidsbeoordeling blijkt dat de afbraak van de stof nader moet worden onderzocht. Dat zou bijvoorbeeld het geval kunnen zijn indien aanvullende informatie over afbraak als bedoeld in punt 3.2.1 van bijlage XIII, nodig is om overeenkomstig punt 2.1 van die bijlage de PBT- of zPzB-eigenschappen van de stof te beoordelen.
Voor nanovormen die niet oplosbaar zijn en geen hoge oplossingssnelheid hebben, moet bij deze test(s) de morfologische transformatie (bv. onomkeerbare veranderingen in de grootte, vorm en oppervlakte-eigenschappen van deeltjes, coatingverlies), chemische transformatie (bv. oxidatie, reductie) en overige abiotische afbraak (bv. fotolyse) in aanmerking worden genomen.
De keuze van de geschikte test(s) wordt bepaald op basis van de resultaten van de chemischeveiligheidsbeoordeling.
Indien voor het genereren van aanvullende informatie verdere tests overeenkomstig bijlage IX noodzakelijk zijn, stelt de registrant dergelijke tests voor of kan het Agentschap deze verplicht stellen. ◄
9.2.2. Abiotisch
9.2.2.1. Hydrolyse als functie van de pH
►M70
9.2.2.1. In de volgende gevallen hoeft het onderzoek niet te worden uitgevoerd:
```

### eu-reach-regulation-1907-2006 p-dede98c3056100e460ae1afa (cited by lk-3b47155d-a694-4b13-949f-2a14c3ce1c3e, lk-4706e635-fdc1-483d-80e9-7720f2a0a36f, lk-c0ec9d13-1a55-46b4-a5b1-dbf99ea7caa3)

```text
— indien de stof gemakkelijk biologisch afbreekbaar is;
— indien de stof zeer slecht oplosbaar in water is;
— indien de stof op basis van de structuur geen chemische groepen heeft die kunnen hydrolyseren.
Voor nanovormen mag niet van het onderzoek worden afgezien uitsluitend op grond van een zeer slechte oplosbaarheid in water. ◄
▼C1
9.3. Uiteindelijk lot en gedrag in het milieu
►M70
9.3. Er moet nadere informatie over bioaccumulatie worden gegenereerd indien aanvullende informatie over bioaccumulatie als bedoeld in punt 3.2.2 van bijlage XIII, nodig is om overeenkomstig punt 2.1 van die bijlage de PBT- of zPzB-eigenschappen van de stof te beoordelen.
Indien voor het genereren van aanvullende informatie verdere tests overeenkomstig bijlage IX of X noodzakelijk zijn, stelt de registrant dergelijke tests voor of kan het Agentschap deze verplicht stellen. ◄
▼M51
9.3.1. Screening op adsorptie/desorptie
9.3.1. Het onderzoek behoeft niet te worden uitgevoerd:
— indien op basis van de fysisch-chemische eigenschappen van de stof kan worden verwacht dat deze een gering adsorptievermogen heeft (bijvoorbeeld indien de stof een lage verdelingscoëfficiënt octanol/water heeft), of
— indien de stof en de relevante afbraakproducten ervan snel uiteenvallen.
►M64 Er mag niet uitsluitend op basis van een lage octanol/waterverdelingscoëfficiënt van het onderzoek worden afgezien, tenzij de adsorptieve eigenschappen van de stof uitsluitend het gevolg zijn van lipofiliciteit. Zo mag er bijvoorbeeld niet uitsluitend op basis van een lage octanol/waterverdelingscoëfficiënt van het onderzoek worden afgezien indien de stof bij een omgevings-pH (pH 4-9) oppervlakteactief of ioniseerbaar is. ◄
Voor nanovormen moet bij gebruik van een fysisch-chemische eigenschap (bv. verdelingscoëfficiënt octanol/water) als reden om van het onderzoek af te zien, een passende onderbouwing worden gegeven van de relevantie van die eigenschap voor het geringe adsorptievermogen.
▼C1
BIJLAGE IX
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 100 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD ( 63 )
De registrant moet, overeenkomstig artikel 12, lid 1, onder d), een voorstel en een tijdschema indienen om te voldoen aan de informatievereisten van deze bijlage.
```

### eu-reach-regulation-1907-2006 p-939719c836acafbb0f91108a (context by lk-3b47155d-a694-4b13-949f-2a14c3ce1c3e, lk-4706e635-fdc1-483d-80e9-7720f2a0a36f)

```text
In kolom 1 van deze bijlage wordt de standaardinformatie vermeld die overeenkomstig artikel 12, lid 1, onder d), verplicht is voor alle stoffen die in hoeveelheden van 100 ton of meer worden vervaardigd of ingevoerd. De krachtens kolom 1 van deze bijlage verplichte informatie vormt derhalve een aanvulling op de krachtens kolom 1 van de bijlagen VII en VIII verplichte informatie. Eventuele andere beschikbare relevante fysisch-chemische, toxicologische en ecotoxicologische informatie moet worden vermeld. In kolom 2 van deze bijlage worden specifieke regels vermeld voor de gevallen waarin de registrant mag voorstellen de verplichte standaardinformatie weg te laten, door andere informatie te vervangen, in een latere fase in te dienen of anderszins aan te passen. Indien wordt voldaan aan de voorwaarden waaronder krachtens kolom 2 van deze bijlage aanpassing mag worden voorgesteld, dient de registrant in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden dat dit het geval is en welke de redenen voor elk voorstel tot aanpassing zijn.
▼M51
Onverminderd de voor andere vormen ingediende informatie, moet alle relevante fysisch-chemische, toxicologische en ecotoxicologische informatie een karakterisering van de geteste nanovorm en de testomstandigheden omvatten. Wanneer QSAR's worden gebruikt of bewijs op een andere wijze dan door testen is verkregen, moet een motivering worden verstrekt, evenals een beschrijving van het bereik aan kenmerken/eigenschappen van de nanovormen waarop het bewijs kan worden toegepast.
▼C1
Naast deze specifieke regels mag een registrant ook voorstellen de in kolom 1 van deze bijlage vermelde verplichte standaardinformatie aan te passen aan de hand van de in bijlage XI vermelde algemene regels. Ook in dat geval dient hij in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden welke de redenen zijn voor een eventueel besluit om aanpassingen van de standaardinformatie voor te stellen, waarbij hij naar de desbetreffende specifieke regel(s) van kolom 2 of van bijlage XI verwijst ( 64 ).
Voordat er nieuwe testen worden uitgevoerd om de in deze bijlage vermelde eigenschappen te bepalen, moeten alle beschikbare in-vitro gegevens, in-vivo gegevens, historische gegevens betreffende de mens, gegevens van geldige (Q)SAR's en gegevens van structureel verwante stoffen („read-across”-aanpak) worden beoordeeld. In-vivo onderzoek met corrosieve stoffen in concentraties/dosisniveaus die corrosie veroorzaken, dienen te worden vermeden. Vóór het onderzoek dienen naast deze bijlage de nadere richtsnoeren inzake teststrategieën te worden geraadpleegd.
▼M64
Wanneer de onderzoeksopzet van een testmethode enige flexibiliteit biedt, bijvoorbeeld met betrekking tot de keuze van de dosisniveaus, moet de gekozen onderzoeksopzet waarborgen dat de verkregen gegevens toereikend zijn voor gevarenidentificatie en risicobeoordeling. Daartoe worden tests uitgevoerd bij voldoende hoge dosisniveaus. Indien de keuze van de dosis (concentratie) wordt beperkt door de fysisch-chemische eigenschappen of de biologische effecten van de teststof, moet dit worden gemotiveerd.
▼C1
Wanneer voor bepaalde eindpunten wordt voorgesteld informatie niet te verstrekken om andere dan de in kolom 2 van deze bijlage of in bijlage XI vermelde redenen, moet ook duidelijk worden vermeld dat dit het geval is en welke de redenen zijn.
7. INFORMATIE OVER DE FYSISCH-CHEMISCHE EIGENSCHAPPEN VAN DE STOF
KOLOM 1
VERPLICHTE STANDAARDINFORMATIE
KOLOM 2
SPECIFIEKE REGELS VOOR AANPASSING VAN DE VOORSCHRIFTEN VAN KOLOM 1
7.15. Stabiliteit in organische oplosmiddelen en identiteit van relevante afbraakproducten
Alleen vereist indien de stabiliteit van de stof van cruciaal belang wordt geacht.
7.15. Het onderzoek behoeft niet te worden uitgevoerd indien de stof anorganisch is.
7.16. Dissociatieconstante
7.16. Het onderzoek behoeft niet te worden uitgevoerd:
```

### eu-reach-regulation-1907-2006 p-63fa6c07bddc502675191b28 (cited by lk-62112adb-1749-439b-8bee-7e27de4eb1a2, lk-bc10f9a4-028e-4e31-bb49-efc538c51af6, lk-ea98b215-ec3b-48fc-9d54-3ff2a877a4b1, lk-f0d95e8c-f5b3-4f69-87f2-4e704f59d691)

```text
—
de stof valt binnen het toepassingsgebied van het (Q)SAR-model;
—
de resultaten zijn geschikt voor de indeling en etikettering en/of de risicobeoordeling, en
—
er wordt voldoende en betrouwbare documentatie van de toegepaste methode verstrekt.
Het Agentschap ontwikkelt en verstrekt in samenwerking met de Commissie, de lidstaten en belanghebbende partijen richtsnoeren voor de beoordeling of een (Q)SAR aan deze voorwaarden voldoet en geeft voorbeelden.
Indien er nanovormen onder de registratie vallen, moeten in de hierboven uiteengezette werkwijze nanovormen afzonderlijk in aanmerking worden genomen.
▼C1
1.4. In-vitro methoden
De resultaten van geschikte in-vitro methoden kunnen wijzen op de aanwezigheid van een bepaalde gevaarlijke eigenschap of kunnen van belang zijn om inzicht in een mechanisme te verwerven, hetgeen belangrijk kan zijn voor de beoordeling. Met „geschikt” wordt in dit verband bedoeld dat zij voldoende ontwikkeld zijn volgens internationaal overeengekomen ontwikkelingscriteria voor onderzoek (bv. de European Centre for Validation of Alternative Testing Methods (ECVAM)-criteria voor de opname van een test in het prevalideringsproces). Afhankelijk van de mogelijke risico's kan een directe bevestiging nodig zijn die meer onderzoek vereist dan in bijlagen VII of VIII voor de desbetreffende hoeveelheidsklasse worden vermeld, of een voorstel voor bevestiging dat meer onderzoek vereist dan in bijlagen IX of X voor de desbetreffende hoeveelheidsklasse worden vermeld.
Indien de resultaten van het gebruik van dergelijke in-vitro methoden niet op een bepaalde gevaarlijke eigenschap wijzen, dient de relevante test om het negatieve resultaat te bevestigen desalniettemin op het niveau van de desbetreffende hoeveelheidsklasse te worden uitgevoerd, tenzij de test overeenkomstig de bijlagen VII tot en met X of de overige regels in deze bijlage niet verplicht is.
▼M51
Van een dergelijke bevestiging mag worden afgezien indien aan de volgende voorwaarden wordt voldaan:
1)
de resultaten zijn verkregen middels een in-vitromethode waarvan de wetenschappelijke geldigheid is aangetoond door een valideringsonderzoek volgens internationaal aanvaarde valideringsbeginselen;
2)
de resultaten zijn geschikt voor de indeling en etikettering en/of de risicobeoordeling, en
3)
er wordt voldoende en betrouwbare documentatie van de toegepaste methode verstrekt.
```

### eu-reach-regulation-1907-2006 p-ffac74a9c3cc024d0f44c934 (cited by lk-62112adb-1749-439b-8bee-7e27de4eb1a2, lk-71e54d93-25b8-46ae-a0c7-62e6010ff09b, lk-da120f31-7731-44b9-9eb3-b68b273845fe, lk-f0d95e8c-f5b3-4f69-87f2-4e704f59d691)

```text
Indien er nanovormen onder de registratie vallen, moeten in de in de punten 1, 2 en 3 uiteengezette werkwijze nanovormen afzonderlijk in aanmerking worden genomen.
▼C1
1.5. Groepering van stoffen en „read-across”-aanpak
▼M64
Stoffen waarvan te verwachten valt dat de fysisch-chemische, toxicologische en ecotoxicologische eigenschappen vergelijkbaar zijn of ten gevolge van structurele gelijkenissen een regelmatig patroon volgen, kunnen als een groep of categorie stoffen worden beschouwd. Het groepsconcept kan alleen worden toegepast indien de fysisch-chemische eigenschappen, de effecten op de gezondheid van de mens en de milieueffecten of het uiteindelijk lot in het milieu uit de gegevens inzake een referentiestof binnen de groep door interpolatie naar andere stoffen van de groep kunnen worden voorspeld (“read-across”-aanpak). Daardoor behoeft niet elke stof voor elk eindpunt te worden getest.
Indien er nanovormen onder de registratie vallen, moeten in de hierboven uiteengezette werkwijze nanovormen afzonderlijk in aanmerking worden genomen. Om verschillende nanovormen van dezelfde stof te kunnen groeperen, kunnen de gelijkenissen in moleculaire structuur op zich niet worden beschouwd als voldoende motivering.
Indien nanovormen die onder een registratie vallen, gegroepeerd worden of samen met andere vormen, met inbegrip van andere nanovormen, van de stof in dezelfde registratie in een “categorie” worden opgenomen, zijn de bovenstaande verplichtingen op dezelfde wijze van toepassing.
De gelijkenissen kunnen op een van de volgende wijzen worden gebaseerd:
1)
een gemeenschappelijke functionele groep;
2)
gemeenschappelijke precursoren en/of de waarschijnlijkheid van gemeenschappelijke afbraakproducten via fysische en biologische processen die leiden tot structureel vergelijkbare chemische stoffen;
3)
een constant patroon in de verandering van de potentie van de eigenschappen bij het doorlopen van de categorie.
De structurele gelijkenis van UVCB-stoffen moet worden vastgesteld op basis van de structurele gelijkenissen van de bestanddelen, de concentratie van deze bestanddelen en de variabiliteit van de concentratie van deze bestanddelen. Indien kan worden aangetoond dat de identificatie van alle afzonderlijke bestanddelen technisch niet mogelijk of praktisch moeilijk haalbaar is, kan de structurele gelijkenis met andere middelen worden aangetoond om een kwantitatieve en kwalitatieve vergelijking van de werkelijke samenstelling van de stoffen mogelijk te maken.
Indien het groepsconcept wordt toegepast, moeten de stoffen op deze basis worden ingedeeld en geëtiketteerd.
In alle gevallen moeten de resultaten:
—
geschikt zijn voor de indeling en etikettering en de risicobeoordeling,
—
```

### eu-reach-regulation-1907-2006 p-895945b8f8ff1cd1dadba9f7 (cited by lk-62112adb-1749-439b-8bee-7e27de4eb1a2, lk-71e54d93-25b8-46ae-a0c7-62e6010ff09b, lk-d6e8f39c-53d1-4279-b9a0-14428f0100b6, lk-da120f31-7731-44b9-9eb3-b68b273845fe)

```text
op adequate en betrouwbare wijze de belangrijkste parameters bestrijken die in het desbetreffende onderzoek aan bod komen en die normaliter voor een bepaalde informatie-eis moeten worden uitgevoerd;
—
een blootstellingsduur bestrijken die vergelijkbaar is met of langer is dan het overeenkomstige onderzoek dat normaliter moet worden uitgevoerd voor een bepaalde informatie-eis indien de blootstellingsduur een relevante parameter is.
In alle gevallen moet er voldoende en betrouwbare documentatie van de toegepaste methode worden verstrekt. De documentatie moet het volgende omvatten:
—
een uitgebreide onderzoekssamenvatting van elk brononderzoek dat bij de aanpassing is gebruikt;
—
een verklaring waarom de eigenschappen van de geregistreerde stof voorspeld kunnen worden op grond van die van andere stoffen in de groep;
—
ondersteunende informatie om een dergelijke verklaring voor het voorspellen van eigenschappen wetenschappelijk te rechtvaardigen.
▼C1
2. TESTEN IS TECHNISCH NIET MOGELIJK
Testen voor een specifiek eindpunt mag achterwege worden gelaten wanneer het vanwege de eigenschappen van de stof technisch niet mogelijk is het onderzoek uit te voeren, bijvoorbeeld omdat zeer vluchtige, zeer reactieve of instabiele stoffen niet kunnen worden gebruikt, omdat menging van de stof met water brand- of ontploffingsgevaar kan veroorzaken of omdat de voor bepaalde onderzoeken vereiste radioactieve labeling van een stof onmogelijk is. De aanwijzingen in de richtsnoeren voor de in artikel 13, lid 3, bedoelde testmethoden, meer in het bijzonder ten aanzien van de technische beperkingen van een specifieke methode, dienen altijd in acht te worden genomen.
▼M4
3. ONDERZOEK OP MAAT OP BASIS VAN DE BLOOTSTELLING AAN DE STOF
▼M64
3.1.
Onderzoek overeenkomstig punt 8.7 van bijlage VIII en overeenkomstig bijlage IX en bijlage X mag op basis van de in het chemische veiligheidsrapport ontwikkelde blootstellingsscenario’s achterwege worden gelaten. Tests overeenkomstig punt 8.6.1 van bijlage VIII mogen alleen achterwege worden gelaten voor registranten die minder dan 100 ton per jaar per fabrikant of importeur produceren, op basis van het/de in het chemische veiligheidsrapport ontwikkelde blootstellingsscenario(“s).
▼M4
3.2.
```

### eu-reach-regulation-1907-2006 p-2ded03b26e1e9686a2509685 (context by lk-7032aef6-7734-49e1-9e7f-86e546e4fb32, lk-a8f4d11b-736a-4df5-b6d4-48ea48e399cd, lk-f2d75610-8966-4f92-912d-1f5508a424d7)

```text
b)
via de huid en/of
c)
door inademing
6.2.2. Blootstelling van het milieu
a)
water en/of
b)
lucht en/of
c)
vaste afvalstoffen en/of
d)
bodem
6.3. Blootstellingspatroon
a)
accidenteel/niet frequent en/of
b)
incidenteel en/of
c)
voortdurend/frequent
```

### eu-reach-regulation-1907-2006 p-fc5ada96f9fdb64e3a0892ff (cited by lk-7032aef6-7734-49e1-9e7f-86e546e4fb32, lk-a8f4d11b-736a-4df5-b6d4-48ea48e399cd, lk-f2d75610-8966-4f92-912d-1f5508a424d7)

```text
BIJLAGE VII
VERPLICHTE STANDAARDINFORMATIE VOOR STOFFEN DIE IN HOEVEELHEDEN VAN 1 TON OF MEER WORDEN VERVAARDIGD OF INGEVOERD ( 59 )
In kolom 1 van deze bijlage wordt de standaardinformatie vermeld die verplicht is voor:
a)
niet-geleidelijk geïntegreerde stoffen die in hoeveelheden van 1 tot 10 ton worden vervaardigd of ingevoerd;
b)
geleidelijk geïntegreerde stoffen die in hoeveelheden van 1 tot 10 ton worden vervaardigd of ingevoerd en die overeenkomstig artikel 12, lid 1, onder a) en b), voldoen aan de criteria van bijlage III; en
c)
stoffen die in hoeveelheden van 10 ton of meer worden vervaardigd of ingevoerd.
Eventuele andere beschikbare relevante fysisch-chemische, toxicologische en ecotoxicologische informatie moet worden vermeld. Voor stoffen die niet aan de criteria van bijlage III voldoen, volstaan de fysisch-chemische vereisten van punt 7 van deze bijlage.
In kolom 2 van deze bijlage worden specifieke regels vermeld voor de gevallen waarin de verplichte standaardinformatie mag worden weggelaten, door andere informatie mag worden vervangen, in een andere fase mag worden ingediend of anderszins mag worden aangepast. Indien wordt voldaan aan de voorwaarden waaronder krachtens kolom 2 van deze bijlage aanpassing is toegestaan, dient de registrant in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden dat dit het geval is en welke de redenen voor elke aanpassing zijn.
▼M51
Onverminderd de voor andere vormen ingediende informatie, moet alle relevante fysisch-chemische, toxicologische en ecotoxicologische informatie een karakterisering van de geteste nanovorm en de testomstandigheden omvatten. Wanneer QSAR's worden gebruikt of bewijs op een andere wijze dan door testen is verkregen, moet een motivering worden verstrekt, evenals een beschrijving van het bereik aan kenmerken/eigenschappen van de nanovormen waarop het bewijs kan worden toegepast.
▼C1
Naast deze specifieke regels mag een registrant de in kolom 1 van deze bijlage vermelde verplichte standaardinformatie ook aanpassen aan de hand van de in bijlage XI vermelde algemene regels, met uitzondering van punt 3 betreffende het weglaten van testen op basis van blootstelling aan de stof. Ook in dat geval dient hij in de desbetreffende rubrieken van het registratiedossier duidelijk te vermelden welke de redenen zijn voor een eventueel besluit om de standaardinformatie aan te passen, waarbij hij naar de desbetreffende specifieke regel(s) van kolom 2 of van bijlage XI verwijst ( 60 ).
Voordat er nieuwe testen worden uitgevoerd om de in deze bijlage vermelde eigenschappen te bepalen, moeten alle beschikbare in-vitro gegevens, in-vivo gegevens, historische gegevens betreffende de mens, gegevens van geldige (Q)SAR's en gegevens van structureel verwante stoffen („read-across”-aanpak) worden beoordeeld. In-vivo onderzoek met corrosieve stoffen in concentraties/dosisniveaus die corrosie veroorzaken, dienen te worden vermeden. Vóór het testen dienen naast deze bijlage de nadere richtsnoeren inzake teststrategieën te worden geraadpleegd.
▼M64
Wanneer de onderzoeksopzet van een testmethode enige flexibiliteit biedt, bijvoorbeeld met betrekking tot de keuze van de dosisniveaus, moet de gekozen onderzoeksopzet waarborgen dat de verkregen gegevens toereikend zijn voor gevarenidentificatie en risicobeoordeling. Daartoe worden tests uitgevoerd bij voldoende hoge dosisniveaus. Indien de keuze van de dosis (concentratie) wordt beperkt door de fysisch-chemische eigenschappen of de biologische effecten van de teststof, moet dit worden gemotiveerd.
▼C1
Wanneer informatie voor bepaalde eindpunten niet wordt verstrekt om andere dan de in kolom 2 van deze bijlage of in bijlage XI vermelde redenen, moet ook duidelijk worden vermeld dat dit het geval is en welke de redenen daarvoor zijn.
```

### eu-reach-regulation-1907-2006 p-64bd1e16640c3686599edbeb (context by lk-7032aef6-7734-49e1-9e7f-86e546e4fb32, lk-a8f4d11b-736a-4df5-b6d4-48ea48e399cd, lk-f2d75610-8966-4f92-912d-1f5508a424d7)

```text
7. INFORMATIE OVER DE FYSISCH-CHEMISCHE EIGENSCHAPPEN VAN DE STOF
KOLOM 1
VERPLICHTE STANDAARDINFORMATIE
KOLOM 2
SPECIFIEKE REGELS VOOR AANPASSING VAN DE VOORSCHRIFTEN VAN KOLOM 1
7.1. Toestand van de stof bij 20 °C en 101,3 kPa
7.2. Smelt-/vriespunt
7.2. Het onderzoek behoeft niet te worden uitgevoerd beneden de ondergrens van -20 °C.
7.3. Kookpunt
7.3. Het onderzoek behoeft niet te worden uitgevoerd:
— voor gassen; of
— voor vaste stoffen die een smeltpunt boven 300 °C hebben of die uiteenvallen voordat zij koken. In deze gevallen mag het kookpunt onder verlaagde druk worden geschat of gemeten; of
— voor stoffen die uiteenvallen voordat zij koken (bijvoorbeeld auto-oxidatie, herrangschikking, afbraak, ontleding).
7.4. Relatieve dichtheid
7.4. Het onderzoek behoeft niet te worden uitgevoerd:
— indien de stof alleen in oplossing in een specifiek oplosmiddel stabiel is en de dichtheid van de oplossing vergelijkbaar is met die van het oplosmiddel. In deze gevallen volstaat de vermelding of de dichtheid van de oplossing hoger of lager is dan de dichtheid van het oplosmiddel; of
— indien de stof een gas is. In dit geval dient op grond van het molecuulgewicht en de ideale gaswetten een schatting op basis van een berekening te worden gemaakt.
7.5. Dampspanning
7.5. Het onderzoek behoeft niet te worden uitgevoerd'indien het smeltpunt boven 300 °C ligt.
Indien het smeltpunt tussen 200 °C en 300 °C ligt, volstaat een grenswaarde op basis van meting of een erkende berekeningsmethode.
```

### eu-reach-regulation-1907-2006 p-60658d1af0f79b212f61a757 (cited by lk-71e54d93-25b8-46ae-a0c7-62e6010ff09b, lk-8cf10c52-6c8c-4c48-bfeb-3b2468014082, lk-d6e8f39c-53d1-4279-b9a0-14428f0100b6, lk-da120f31-7731-44b9-9eb3-b68b273845fe)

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

### eu-reach-regulation-1907-2006 p-7fb3614fd7ea4ea12309375b (cited by lk-809edf67-443a-4d6d-846d-00839cca346e, lk-bd73fc3a-3ca4-48f4-93e6-4158db4d3568)

```text
1. ONDERZOEK LIJKT VANUIT WETENSCHAPPELIJK OOGPUNT NIET NODIG
1.1. Gebruik van bestaande gegevens
▼M64
Gegevens die vanaf 1 juni 2008 worden gegenereerd, worden niet als bestaande gegevens beschouwd en zijn niet onderworpen aan de in dit punt 1.1 vastgestelde algemene aanpassingsregels.
▼M64
1.1.1. Gegevens over de fysisch-chemische eigenschappen die afkomstig zijn van experimenten die niet overeenkomstig de in artikel 13, lid 3, bedoelde testmethoden zijn uitgevoerd.
▼C1
De gegevens worden beschouwd als gelijkwaardig aan gegevens die afkomstig zijn van de desbetreffende in artikel 13, lid 3, bedoelde testmethoden, indien aan de volgende voorwaarden wordt voldaan:
1.
zij zijn geschikt voor de indeling en etikettering en/of de risicobeoordeling;
2.
er wordt voldoende documentatie verstrekt om de geschiktheid van het onderzoek te kunnen beoordelen;
3.
de gegevens zijn geldig voor het onderzochte eindpunt en het onderzoek biedt aanvaardbare kwaliteitsgaranties.
1.1.2. Gegevens over de eigenschappen met betrekking tot de gezondheid van de mens en het milieu, die afkomstig zijn van experimenten die niet overeenkomstig de GLP of de in artikel 13, lid 3, bedoelde testmethoden zijn uitgevoerd.
De gegevens worden beschouwd als gelijkwaardig aan gegevens die afkomstig zijn van de desbetreffende in artikel 13, lid 3, bedoelde testmethoden, indien aan de volgende voorwaarden wordt voldaan:
1.
zij zijn geschikt voor de indeling en etikettering en/of de risicobeoordeling;
2.
de sleutelparameters die bij de desbetreffende in artikel 13, lid 3, bedoelde testmethoden moeten worden onderzocht, worden op afdoende en betrouwbare wijze bestreken;
```

### eu-reach-regulation-1907-2006 p-c7de85b590750f027c9acddc (cited by lk-809edf67-443a-4d6d-846d-00839cca346e, lk-bc10f9a4-028e-4e31-bb49-efc538c51af6, lk-bd73fc3a-3ca4-48f4-93e6-4158db4d3568, lk-ea98b215-ec3b-48fc-9d54-3ff2a877a4b1)

```text
3.
indien de blootstellingsduur een relevante parameter is, is deze vergelijkbaar met of langer dan de blootstellingsduur bij de desbetreffende in artikel 13, lid 3, bedoelde testmethoden; en
4.
er wordt voldoende en betrouwbare documentatie van het onderzoek verstrekt.
▼M51
1.1.3. Historische gegevens met betrekking tot de mens
Er moet rekening worden gehouden met historische gegevens over de mens, bijvoorbeeld gegevens betreffende epidemiologisch onderzoek bij blootgestelde populaties, over de blootstelling bij ongevallen of tijdens de beroepsuitoefening, en betreffende klinisch onderzoek.
De weging van de gegevens voor een specifiek gezondheidseffect is onder andere afhankelijk van de aard van de analyse, de bestreken parameters en de omvang en specificiteit van de respons en derhalve de voorspelbaarheid van het effect. Criteria om te beoordelen in hoeverre de gegevens toereikend zijn, zijn onder meer:
(1)
een correcte selectie en karakterisering van de blootgestelde groep(en) en de controlegroep(en);
(2)
een adequate karakterisering van de blootstelling;
(3)
een voldoende langdurige follow-up voor het optreden van ziekte;
(4)
een juiste methode voor de waarneming van een effect;
(5)
een correcte inachtneming van systematische fouten en storende factoren, en
(6)
een redelijke statistische betrouwbaarheid om de conclusie te rechtvaardigen.
```

### eu-reach-regulation-1907-2006 p-a712226ad5b8597363f13c70 (cited by lk-809edf67-443a-4d6d-846d-00839cca346e, lk-bc10f9a4-028e-4e31-bb49-efc538c51af6, lk-ea98b215-ec3b-48fc-9d54-3ff2a877a4b1, lk-f0d95e8c-f5b3-4f69-87f2-4e704f59d691)

```text
In alle gevallen moet er voldoende en betrouwbare documentatie worden verstrekt.
Indien er nanovormen onder de registratie vallen, moeten in de hierboven uiteengezette werkwijze nanovormen afzonderlijk in aanmerking worden genomen.
▼M51
1.2. Bewijskracht
▼M64
Er is voldoende bewijskracht als informatie uit verschillende onafhankelijke bronnen die ieder afzonderlijk onvoldoende zouden zijn door middel van een met redenen omklede motivering zo worden gecombineerd dat het mogelijk wordt een conclusie te trekken over de informatie-eis. Bij de motivering moet rekening worden gehouden met de informatie die anders zou worden verkregen uit het onderzoek dat normaliter in verband met deze informatie-eis zou worden uitgevoerd.
Recentelijk ontwikkelde testmethoden die nog niet in de in artikel 13, lid 3, bedoelde testmethoden zijn opgenomen, kunnen ook voldoende bewijskracht leveren, als de met redenen omklede motivering leidt tot de conclusie dat zij de informatie verstrekken op grond waarvan een conclusie over de informatie-eis getrokken kan worden.
De bewijskracht kan leiden tot de conclusie dat een stof al dan niet een bepaalde eigenschap bezit.
Indien er voldoende bewijskracht is, wordt aan de informatie-eis voldaan. Bijgevolg moet worden afgezien van verdere proeven op gewervelde dieren en kan worden afgezien van verdere proeven waarbij geen gewervelde dieren betrokken zijn.
In alle gevallen moet de verstrekte informatie toereikend zijn voor de indeling, etikettering en/of risicobeoordeling en moet adequate en betrouwbare documentatie worden verstrekt, met inbegrip van:
—
uitgebreide onderzoekssamenvattingen van de als informatiebron gebruikte onderzoeken;
—
een motivering waarin wordt uitgelegd waarom de informatiebronnen samen een conclusie over de informatieverplichting mogelijk maken.
Indien er nanovormen onder de registratie vallen, moeten in de hierboven uiteengezette werkwijze nanovormen afzonderlijk in aanmerking worden genomen.
▼M51
1.3. Kwalitatieve en kwantitatieve structuur-activiteitrelaties ((Q)SAR)
De resultaten van geldige kwalitatieve of kwantitatieve structuuractiviteitrelatiemodellen ((Q)SAR's) kunnen wijzen op de aan- of afwezigheid van een bepaalde gevaarlijke eigenschap. De resultaten van (Q)SAR's kunnen in plaats van een test worden gebruikt indien aan de volgende voorwaarden wordt voldaan:
—
de resultaten zijn afgeleid van een (Q)SAR-model waarvan de wetenschappelijke juistheid is aangetoond;
```

### eu-reach-regulation-1907-2006 p-9234c19e03f7be0cdc55de03 (cited by lk-8cf10c52-6c8c-4c48-bfeb-3b2468014082, lk-d6e8f39c-53d1-4279-b9a0-14428f0100b6)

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

### eu-reach-regulation-1907-2006 p-20be1faa4da3e2d8bfb0271c (context by lk-8cf10c52-6c8c-4c48-bfeb-3b2468014082)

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

### eu-reach-regulation-1907-2006 p-f827b5d2a43ee3bc0dfdfa49 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec104, lk-fa76f274-8117-4664-98aa-b53cbf0e2751)

```text
1.4. Groep 4. Methoden voor screeningstests en slagingscriteria voor het aantonen van afbreekbaarheid ten opzichte van een referentiemateriaal
1.4.1. Toegestane testmethoden in groep 4:
T5.
“Beoordeling van de totale aerobe biologische afbreekbaarheid van kunststofmaterialen in een waterige omgeving — Methode door analyse van afgegeven kooldioxide” (EN ISO 14852:2021);
T6.
“Beoordeling van de totale aerobe biologische afbreekbaarheid van kunststofmaterialen in een waterige omgeving — Methode met bepaling van het zuurstofverbruik in een gesloten respirometer” (EN ISO 14851:2019);
T7.
“Kunststoffen — Bepaling van aerobe biologische afbreekbaarheid van niet-drijvende kunststofmaterialen in een zeewater-zandsedimentinterface — Methode door analyse van vrijgekomen kooldioxide” (EN ISO 19679:2020);
T8.
“Kunststoffen — Bepaling van aerobe biologische afbreekbaarheid van niet-drijvende kunststof materialen in een zeewater-zandsedimentinterface — Methode met bepaling van het zuurstofverbruik in een gesloten respirometer” (EN ISO 18830:2016);
T9.
“Kunststoffen — Bepaling van de totale aerobe biologische afbreekbaarheid van kunststofmaterialen in de bodem door het meten van het zuurstofverbruik met een respirometer of het gehalte van vrijgekomen kooldioxide” (EN ISO 17556: 2019);
T10.
“Kunststoffen — Bepaling van aerobe biologische afbreekbaarheid van niet-drijvende materialen die zijn blootgesteld aan zeewatersediment — Methode door analyse van vrijgekomen kooldioxide” (ISO 22404:2019).
1.4.2. Bij de toepassing van T7 en T8 moet rekening worden gehouden met de specificaties van ISO 22403:2020 “Kunststoffen — Beoordeling van de intrinsieke biologische afbreekbaarheid van materialen die in mesofiele aerobe laboratoriumomstandigheden aan marien entmateriaal zijn blootgesteld — Beproevingsmethoden en eisen”.
1.4.3. Voor testmethoden van groep 4 is voorafgaande aanpassing van het entmateriaal niet toegestaan. Het resultaat wordt gerapporteerd als het maximale afbraakniveau zoals bepaald aan de hand van de plateaufase van de afbraakcurve, of als de hoogste waarde indien het plateau niet is bereikt. De vorm, afmetingen en oppervlakte van het referentiemateriaal moeten vergelijkbaar zijn met die van het testmateriaal. De volgende materialen mogen als referentiematerialen worden gebruikt:
—
positieve controles: biologisch afbreekbare materialen zoals microkristallijn cellulosepoeder, asvrije cellulosefilters of poly-β-hydroxyboterzuur;
—
negatieve controles: niet biologisch afbreekbare polymeren zoals polyethyleen of polystyreen.
```

### eu-reach-regulation-1907-2006 p-1426703a63227477e715d4b5 (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec104, lk-aa7b0e32-5622-4c61-a901-a426bfdec105)

```text
1.4.4. Slagingscriteria: uiteindelijke afbraak van ≥ 90 % ten opzichte van de afbraak van het referentiemateriaal binnen:
—
zes maanden bij aquatische tests, of
—
24 maanden bij bodem- of sedimenttests of tests op het grensvlak tussen water en sediment.
1.5. Groep 5. Simulatietestmethoden en slagingscriteria voor het aantonen van afbreekbaarheid onder relevante milieuomstandigheden
1.5.1. Toegestane testmethoden in groep 5:
T11.
“Aerobe en anaerobe omzetting in de bodem” (OESO-testrichtsnoer 307)
T12.
“Aerobe en anaerobe omzetting in aquatische sedimentsystemen” (OESO-testrichtsnoer 308)
T13.
“Aerobe mineralisatie in oppervlaktewater — Simulatietest voor biologische afbraak” (OESO-testrichtsnoer 309)
1.5.2. De vereiste testtemperaturen bedragen 12 °C voor zoet/estuarien water, zoetwatersediment/sediment van estuarien water en bodem, en 9 °C voor zeewater en marien sediment, omdat dit de gemiddelde temperaturen voor die compartimenten in de Unie zijn.
1.5.3. Slagingscriteria:
—
de halfwaardetijd in zeewater, zoet water of estuarien water is korter dan 60 dagen;
—
de halfwaardetijd in marien sediment, zoetwatersediment of sediment van estuaria is korter dan 180 dagen;
—
```

### eu-reach-regulation-1907-2006 p-0d9855d6998b9265b4cbc4cb (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec105)

```text
de halfwaardetijd in de bodem is korter dan 180 dagen.
2. Specifieke vereisten voor het aantonen van de afbreekbaarheid van polymeren in producten voor landbouw- en tuinbouwtoepassingen
2.1. Bemestingsproducten die polymeren bevatten die fungeren als coatingmiddelen of het waterhoudend vermogen of de bevochtigbaarheid van het product verhogen
De afbreekbaarheid van polymeren die fungeren als coatingmiddelen of het waterhoudend vermogen of de bevochtigbaarheid verhogen in bemestingsproducten, zoals gedefinieerd in artikel 2, punt 1), van Verordening (EU) 2019/1009, die niet binnen het toepassingsgebied van die verordening vallen, wordt aangetoond overeenkomstig de in artikel 42, lid 6, van die verordening bedoelde gedelegeerde handelingen. Indien dergelijke gedelegeerde handelingen ontbreken, mogen dergelijke polymeren na 17 oktober 2028 niet in de handel worden gebracht in bemestingsproducten die niet binnen het toepassingsgebied van Verordening (EU) 2019/1009 vallen.
2.2. Andere landbouw- en tuinbouwproducten dan de in punt 2.1 bedoelde bemestingsproducten
Wanneer testmethoden van groep 4 of groep 5 worden gebruikt, wordt de afbreekbaarheid van polymeren in andere producten voor landbouw- of tuinbouwtoepassingen dan de in punt 2.1 bedoelde bemestingsproducten aangetoond in ten minste twee als volgt te kiezen milieucompartimenten:
compartiment 1: zoet, estuarien of zeewater;
compartiment 2: bodem.
Om voor de toepassing van vermelding 78 als afbreekbaar te worden beschouwd, moet een polymeer in een ander product voor landbouw- of tuinbouwtoepassingen dan een in punt 2.1 bedoeld bemestingsproduct binnen de volgende perioden een afbraak van 90 % bereiken:
a)
bodem: binnen 48 maanden na het einde van de werkingsperiode van het desbetreffende product; de werkingsperiode is de tijd na de toepassing van het product, gedurende welke het product zijn werking uitoefent;
b)
water:
i)
binnen twaalf maanden plus de werkingsperiode van het product, indien testmethoden van groep 4 worden gebruikt, of
ii)
binnen 16 maanden plus de werkingsperiode van het product, indien testmethoden van groep 5 worden gebruikt.
Daartoe worden de slagingscriteria voor de testmethoden van de groepen 4 en 5 gewijzigd om het afbraakpercentage (voor groep 4) of de halfwaardetijd (voor groep 5) aan te geven dat/die aan het einde van de standaardtestduur moet worden waargenomen om aan de in de vorige alinea genoemde voorwaarden te voldoen.
De gewijzigde slagingscriteria voor de testmethoden van de groepen 4 en 5 zijn respectievelijk opgenomen in tabel A en tabel B.
Tabel A
```

### eu-reach-regulation-1907-2006 p-3e4534acd7e5c19f7e6eb952 (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec105)

```text
Slagingscriteria voor groep 4-tests voor polymeren in producten voor landbouw- of tuinbouwtoepassingen, vermeld aan de hand van de duur van de werkingsperiode (WP) en het type test
Testmethode
Beoordeeld criterium
Slagingscriterium (WP = 0)
Slagingscriterium (WP = één maand)
Slagingscriterium (WP = twee maanden)
Slagingscriterium (WP = drie maanden)
Slagingscriterium (WP = zes maanden)
Slagingscriterium (WP = negen maanden)
T9 (bodem)
beoogde afbraak na 24 maanden
≥ 68,4 %
≥ 67,6 %
≥ 66,9 %
≥ 66,2 %
≥ 64,1 %
≥ 62,1 %
T5 en T6
(oppervlaktewater)
beoogde afbraak na zes maanden
```

### eu-reach-regulation-1907-2006 p-601b8133e150b6d31fbefa30 (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec106)

```text
voor T9 en T11:
λΤ9/T11 = ln(0,1)/-t90,T9/T11
voor T5 en T6:
λΤ5/T6 = ln(0,1)/-t90,T5/T6
voor T13:
λΤ13 = ln(0,1)/-t90,T13
t
90
de 90 %-afbraaktijd is, berekend als:
voor T9 en T11:
t90,T9/T11 = c*(48 + WP)
voor T5 en T6:
t90,T5/T6 = c*(12 + WP)
voor T13:
t90,T13 = c*(16 + WP)
WPde werkingsperiode is, uitgedrukt in maanden.
3. Specifieke vereisten voor het bij afbreekbaarheidstests te gebruiken testmateriaal
De test wordt uitgevoerd op een testmateriaal bestaande uit een polymeer dat of polymeren die deel uitmaken van deeltjes of daarop een continue oppervlaktecoating vormen (“polymeerdeeltjes”) die qua samenstelling, vorm, grootte en oppervlakte vergelijkbaar zijn met de polymeerdeeltjes in het product of, indien dit technisch niet haalbaar is, met de polymeerdeeltjes die worden verwijderd of die in het milieu vrijkomen.
In afwijking van de eerste alinea mogen polymeren die voor inkapseling worden gebruikt, worden getest in een van de volgende vormen:
—
```

### eu-reach-regulation-1907-2006 p-b45e56f81d512582bf34cd0d (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec106)

```text
in de vorm zoals die in de handel wordt gebracht;
—
in de vorm van een geïsoleerde coating;
—
in de vorm zoals die in de handel wordt gebracht, waarbij de organische kern van het materiaal wordt vervangen door een inert materiaal zoals glas.
Het testmateriaal moet een dikte hebben die vergelijkbaar is met die van de vaste polymeercoating van het deeltje zoals dat in de handel wordt gebracht. Wanneer de afbraak wordt beoordeeld ten opzichte van een referentiemateriaal, zoals bedoeld in punt 1.4.3, moeten de vorm, de grootte en het oppervlak van het referentiemateriaal vergelijkbaar zijn met die van het testmateriaal.
Wanneer het testmateriaal meer dan één polymeer bevat en er testmethoden van de groepen 1, 2 of 3 worden gebruikt om de afbraak aan te tonen, moet de afbraak van elk van de polymeren op een van de volgende wijzen worden aangetoond:
—
de afbraak van het testmateriaal en van elk polymeer in het testmateriaal afzonderlijk testen aan de hand van de in dit aanhangsel vastgestelde toegestane testmethoden en slagingscriteria;
—
de afbraak van het testmateriaal testen aan de hand van de in dit aanhangsel vastgestelde toegestane testmethoden en slagingscriteria, en tijdens het testen met een passend middel aantonen dat alle polymeren in het testmateriaal bijdragen tot de tijdens de tests waargenomen afbraak en dat elk polymeer voldoet aan de slagingscriteria voor de desbetreffende toegestane testmethode zoals in dit aanhangsel vastgesteld.
Indien het testmateriaal uit één polymeer bestaat, maar andere niet-polymere organische stoffen bevat in een concentratie van meer dan 10 gewichtsprocent van het testmateriaal, en er testmethoden van de groepen 1, 2 of 3 worden gebruikt om de afbraak aan te tonen, gelden de volgende voorwaarden:
—
de afbraak van het testmateriaal en van elk polymeer in het testmateriaal wordt afzonderlijk getest aan de hand van de in dit aanhangsel vastgestelde toegestane testmethoden en slagingscriteria;
—
de afbraak van het testmateriaal wordt getest aan de hand van de in dit aanhangsel vastgestelde toegestane testmethoden en slagingscriteria, en tijdens het testen wordt met een passend middel aangetoond dat het polymeer bijdraagt tot de tijdens de tests waargenomen afbraak van het testmateriaal en voldoet aan de slagingscriteria voor de desbetreffende toegestane testmethode zoals in dit aanhangsel vastgesteld.
Aanhangsel 16
Vermelding 78 — Regels voor het aantonen van de oplosbaarheid
In dit aanhangsel zijn de toegestane testmethoden en de testvoorwaarden opgenomen waarmee voor de toepassing van vermelding 78 kan worden aangetoond dat een polymeer oplosbaar is. De tests worden uitgevoerd door laboratoria die voldoen aan de beginselen van goede laboratoriumpraktijken van Richtlijn 2004/10/EG of aan andere internationale normen die door de Commissie of het Agentschap als gelijkwaardig zijn erkend, of die volgens ISO 17025 zijn geaccrediteerd.
Toegestane testmethoden:
```

### eu-reach-regulation-1907-2006 p-88cc053aced62055cc98f4f6 (context by lk-aa7b0e32-5622-4c61-a901-a426bfdec106)

```text
1.
OESO-richtsnoer 120
2.
OESO-richtsnoer 105
De test wordt uitgevoerd op een testmateriaal bestaande uit een polymeer dat of polymeren die deel uitmaken van deeltjes of daarop een continue oppervlaktecoating vormen (“polymeerdeeltjes”) die qua samenstelling, vorm, grootte en oppervlakte vergelijkbaar zijn met de polymeerdeeltjes in het product of, indien dit technisch niet haalbaar is, met de polymeerdeeltjes die worden verwijderd of die in het milieu vrijkomen.
In afwijking van de derde alinea wordt, voor polymeerdeeltjes die afmetingen van meer dan 0,25 mm in alle richtingen hebben of die een lengte-diameterverhouding van meer dan 3 hebben en langer zijn dan 0,25 mm, de grootte van de testen polymeerdeeltjes overeenkomstig OESO-richtsnoer 120 verminderd zodat de afmeting van het polymeerdeeltje in ten minste één richting, of, voor polymeerdeeltjes met een lengte-diameterverhouding van meer dan 3, de lengte van het polymeerdeeltje, tussen 0,125 en 0,25 mm ligt. Voor polymeerdeeltjes die naast een of meer polymeren ook anorganische stoffen bevatten, zoals polymeerdeeltjes die met anorganische stoffen zijn ingekapseld of polymeerdeeltjes waarbij een polymeer op een anorganische drager is geënt, volstaat het om aan te tonen dat het polymeer voldoet aan het slagingscriterium. Daartoe is het toegestaan de oplosbaarheid van het polymeer of de polymeren te testen vóór de vorming van de polymeerdeeltjes.
Voor de oplosbaarheidstest gelden de volgende voorwaarden:
—
temperatuur 20 °C
—
pH 7
—
dosering: 10 g/1 000 ml
—
duur van de test: 24 uur
Slagingscriterium: oplosbaarheid > 2 g/l.
( 1 ) PB L 159 van 29.6.1996, blz. 1.
( 2 ) PB L 114 van 27.4.2006, blz. 9.
( 3 ) PB L 183 van 29.6.1989, blz. 1. Richtlijn gewijzigd bij Verordening (EG) nr. 1882/2003 van het Europees Parlement en de Raad (PB L 289 van 31.10.2003, blz. 1).
( 4 ) PB L 257 van 10.10.1996, blz. 26. Richtlijn laatstelijk gewijzigd bij Verordening (EG) nr. 166/2006 van het Europees Parlement en de Raad (PB L 33 van 4.2.2006, blz. 1).
```

### eu-reach-regulation-1907-2006 p-d71506be484c3e8124b2382f (context by lk-b157fa01-7477-4dce-9914-8fb58c40b7fb)

```text
Glyceriden, C10-18
85665-33-4
BIJLAGE V
VRIJSTELLINGEN VAN DE REGISTRATIEPLICHT OVEREENKOMSTIG ARTIKEL 2, LID 7, ONDER b)
1. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de blootstelling van een andere stof of een ander voorwerp aan omgevingsfactoren zoals lucht, vocht, micro-organismen of zonlicht.
2. Stoffen die ontstaan bij een chemische reactie die optreedt als gevolg van de opslag van een andere stof, een ander ►M3 mengsel ◄ of een ander voorwerp.
3. Stoffen die ontstaan bij een chemische reactie die optreedt bij het eindgebruik van andere stoffen, ►M3 mengsels ◄ of voorwerpen en die niet als zodanig worden vervaardigd, worden ingevoerd of in de handel worden gebracht.
4. Stoffen die niet als zodanig worden vervaardigd, worden ingevoerd of in de handel worden gebracht en ontstaan bij een chemische reactie die optreedt wanneer:
a)
een stabilisator, kleurstof, smaakstof, antioxidant, vulmiddel, oplosmiddel, draagstof, oppervlakteactieve stof, weekmaker, corrosieremmer, antischuimmiddel, dispergeermiddel, neerslagremmer, droogmiddel, bindmiddel, emulgator, de-emulgator, ontwateringsmiddel, klontermiddel, adhesiebevorderaar, stromingsmodificator, pH-neutralisator, complexvormer, stollingsmiddel, uitvlokkingsmiddel, brandvertrager, smeermiddel, chelaatvormer of reagens voor kwaliteitsbeheersing functioneert zoals de bedoeling is, of
b)
een stof die uitsluitend bedoeld is om een specifiek fysisch-chemisch kenmerk toe te voegen, functioneert zoals de bedoeling is.
5. Bijproducten, tenzij deze als zodanig worden ingevoerd of in de handel worden gebracht.
6. Hydraten van een stof of gehydrateerde ionen, gevormd door de combinatie van een stof met water, mits de stof is geregistreerd door de fabrikant of importeur die van deze vrijstelling gebruikmaakt.
7. De volgende in de natuur voorkomende stoffen, indien zij niet chemisch worden gewijzigd:
Mineralen, ertsen, ertsconcentraten, ruw en bewerkt aardgas, ruwe olie, steenkool.
8. Niet in punt 7 genoemde in de natuur voorkomende stoffen, indien zij niet chemisch worden gewijzigd, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig ►M3 Verordening (EG) nr. 1272/2008 ◄ voldoen of tenzij zij persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn volgens de criteria van bijlage XIII of tenzij zij minstens twee jaar eerder geïdentificeerd zijn overeenkomstig artikel 59, lid 1, als stoffen die aanleiding geven tot een gelijk niveau van bezorgdheid als bedoeld in artikel 57, onder f).
9. De volgende uit natuurlijke bronnen gewonnen stoffen, indien zij niet chemisch worden gewijzigd, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen, met uitzondering van degene die uitsluitend als ontvlambaar [R10], als irriterend voor de huid [R38] of irriterend voor de ogen [R36] worden ingedeeld voldoen of tenzij zij persistent, bioaccumulerend en toxisch of zeer persistent en zeer bioaccumulerend zijn volgens de criteria van bijlage XIII of tenzij zij minstens twee jaar eerder geïdentificeerd zijn overeenkomstig artikel 59, lid 1, als stoffen die aanleiding geven tot een gelijk niveau van bezorgdheid als bedoeld in artikel 57, onder f):
Plantaardige vetten, plantaardige oliën, plantaardige wassen; dierlijke vetten, dierlijke oliën, dierlijke wassen; vetzuren van C6 tot C24 en hun kalium-, natrium-, calcium- en magnesiumzouten; glycerol.
10. De volgende stoffen, indien zij niet chemisch worden gewijzigd:
```

### eu-reach-regulation-1907-2006 p-e520974aedb1bdbbfd02197a (cited by lk-b157fa01-7477-4dce-9914-8fb58c40b7fb)

```text
Vloeibaar petroleumgas, aardgascondensaat, procesgassen en componenten daarvan, cokes, cementklinker, magnesia.
11. De volgende stoffen, tenzij zij aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen en mits zij geen bestanddelen bevatten die aan de criteria voor de indeling als gevaarlijk overeenkomstig Richtlijn 67/548/EEG voldoen en die aanwezig zijn in hogere concentraties dan de laagste van de toepasselijke concentratiegrenswaarden zoals vermeld in Richtlijn 1999/45/EG of concentratiegrenswaarde zoals vermeld in bijlage I bij Richtlijn 67/548/EEG, tenzij met afdoende wetenschappelijke experimentele gegevens is aangetoond dat deze bestanddelen gedurende de hele levenscyclus van de stof niet beschikbaar zijn en van deze gegevens is vastgesteld dat ze adequaat en betrouwbaar zijn:
Glas, keramiekfritten.
▼M55
12. Compost, biogas en digestaat.
▼M2
13. Waterstof en zuurstof.
▼C1
BIJLAGE VI
IN ARTIKEL 10 BEDOELDE IN TE DIENEN INFORMATIE
▼M51
TOELICHTING INZAKE HET VOLDOEN AAN DE VOORSCHRIFTEN VAN DE BIJLAGEN VI TOT EN MET XI
In de bijlagen VI tot en met XI wordt gespecificeerd welke informatie moet worden ingediend met het oog op registratie en beoordeling overeenkomstig de artikelen 10, 12 en 13, 40, 41 en 46. De standaardinformatie voor de laagste hoeveelheidsklasse wordt in bijlage VII vermeld en telkens wanneer een nieuwe hoeveelheidsklasse wordt bereikt, moeten de voorschriften van de desbetreffende bijlage worden toegevoegd. Afhankelijk van de hoeveelheidsklasse, het gebruik en de blootstelling zal voor elke registratie verschillen welke informatie precies moet worden ingediend. De bijlagen moeten derhalve als één geheel en in samenhang met de algehele verplichtingen inzake registratie, evaluatie en zorgvuldigheidsplicht worden beschouwd.
Een stof wordt overeenkomstig artikel 3, lid 1, gedefinieerd en overeenkomstig punt 2 van deze bijlage geïdentificeerd. Een stof wordt altijd in ten minste één vorm vervaardigd of ingevoerd. Een stof kan ook in meer dan een vorm voorkomen.
Voor alle nanovormen die onder de registratie vallen, moeten bepaalde specifieke informatie-elementen worden verstrekt. Nanovormen moeten overeenkomstig deze bijlage worden gekarakteriseerd. De registrant moet motiveren waarom de in de gezamenlijke registratie verstrekte informatie, die voldoet aan de informatie-eisen voor de geregistreerde stoffen met nanovormen, geschikt is om de nanovormen te beoordelen. Informatie die relevant is voor het voldoen aan de informatie-eisen voor een dergelijke stof kan ook afzonderlijk worden ingediend door individuele registranten, indien zulks gerechtvaardigd is overeenkomstig artikel 11, lid 3.
Voor een of meer informatie-eisen kan meer dan één gegevensverzameling vereist zijn in het geval er significante verschillen zijn met betrekking tot eigenschappen die relevant zijn voor beoordeling en beheersing van gevaren, blootstellingen en risico's van nanovormen. De informatie moet zodanig worden gerapporteerd dat duidelijk is welke informatie in de gezamenlijke registratie betrekking heeft op welke nanovorm van de stof.
De in bijlage XI, punt 1.5, bedoelde methodieken moeten, voor zover technisch en wetenschappelijk onderbouwd, binnen een registratiedossier worden gebruikt wanneer twee of meer vormen van een stof „gegroepeerd” worden ten behoeve van een of meer, of zelfs alle, informatie-eisen.
De specifieke eisen voor nanovormen gelden onverminderd de eisen die van toepassing zijn op andere vormen van een stof.
Definitie van een nanovorm en een verzameling van vergelijkbare nanovormen:
Op basis van de aanbeveling van de Commissie van 18 oktober 2011 inzake de definitie van nanomateriaal ( 58 ) is een nanovorm een vorm van een natuurlijke of geproduceerde stof die uit deeltjes bestaat, hetzij in ongebonden toestand of als een aggregaat of agglomeraat en waarvan minstens 50 % van de deeltjes in de gekwantificeerde grootteverdeling een of meer externe dimensies bezitten binnen het bereik van 1 tot 100 nm, bij afwijking ook met inbegrip van fullerenen, grafeenvlokken en enkelwandige koolstofnanobuizen met een of meer externe dimensies beneden 1 nm.
```

### eu-reach-regulation-1907-2006 p-4d14e1ce149b75435d1f1fdd (context by lk-b157fa01-7477-4dce-9914-8fb58c40b7fb)

```text
In dit verband wordt onder „deeltje” een miniem stukje materiaal met afgebakende fysieke grenzen verstaan; onder „agglomeraat” wordt een verzameling los met elkaar verbonden deeltjes of aggregaten verstaan waarvan de totale externe oppervlakte overeenkomt met de som van de oppervlakten van de individuele componenten, en onder „aggregraat” een deeltje dat uit sterk verbonden of gefuseerde deeltjes bestaat.
Een nanovorm wordt gekarakteriseerd overeenkomstig punt 2.4 hieronder. Een stof kan een of meer verschillende nanovormen hebben, op basis van verschillen met betrekking tot de in de punten 2.4.2 tot en met 2.4.5 bedoelde parameters.
Een „verzameling van vergelijkbare nanovormen” is een overeenkomstig punt 2.4 gekarakteriseerde groep nanovormen, waarbij de duidelijk gedefinieerde grenswaarden voor de in de punten 2.4.2 tot en met 2.4.5 genoemde parameters van de afzonderlijke nanovormen binnen de verzameling het nog steeds mogelijk maken te concluderen dat de beoordeling van de gevaren, de blootstelling en de risico's van deze nanovormen gezamenlijk kan worden uitgevoerd. Er moet een motivering worden verstrekt die aantoont dat een variatie binnen deze grenzen geen gevolgen heeft voor de beoordeling van de gevaren, de blootstelling en de risico's van de vergelijkbare nanovormen binnen de verzameling. Een nanovorm kan slechts tot één verzameling van vergelijkbare nanovormen behoren.
Wanneer in de andere bijlagen naar de term „nanovorm” wordt verwezen, wordt daarmee een nanovorm of, indien gedefinieerd, een verzameling van vergelijkbare nanovormen bedoeld, zoals in deze bijlage gedefinieerd.
STAP 1 — VERZAMEL DE BESTAANDE INFORMATIE EN GEBRUIK DEZE GEZAMENLIJK
De registrant moet alle bestaande en beschikbare testgegevens over de te registreren stof verzamelen, hetgeen inhoudt dat in de literatuur naar relevante informatie over de stof wordt gezocht.
Wanneer dit mogelijk is, moeten registraties overeenkomstig artikel 11 of artikel 19 gezamenlijk worden ingediend. Daardoor kunnen testgegevens gezamenlijk worden gebruikt, zodat onnodige testen worden vermeden en de kosten worden beperkt. De registrant moet ook alle andere beschikbare en relevante informatie over de stof, met inbegrip van alle nanovormen van de stof die onder de registratie vallen, verzamelen, ongeacht of voor een specifieke hoeveelheidsklasse bepaalde eindpunten moeten worden getest. Hieronder valt informatie uit alternatieve bronnen (bv. van (Q)SAR's, interpolatiegegevens van andere stoffen, in-vivo- en in-vitrotesten, epidemiologische gegevens) die kunnen bijdragen tot het vaststellen van de aan- of afwezigheid van gevaarlijke eigenschappen van de stof en die in bepaalde gevallen de resultaten van dierproeven kunnen vervangen.
Vervolgens moet informatie over blootstelling, gebruik en risicobeheersmaatregelen overeenkomstig artikel 10 en deze bijlage worden verzameld. Uitgaande van al deze informatie samen zal de registrant kunnen bepalen of er nog meer informatie gegenereerd moet worden.
▼C1
STAP 2 — BEPAAL DE BENODIGDE INFORMATIE
De registrant moet nagaan welke informatie voor de registratie nodig is. Allereerst moet aan de hand van de hoeveelheid worden vastgesteld welke bijlage of bijlagen relevant zijn. In deze bijlagen worden de eisen voor de standaardinformatie vermeld, maar ze moeten worden beschouwd in samenhang met deze bijlage, die mogelijkheden biedt om van de standaardbenadering af te wijken indien dit kan worden gemotiveerd. Met name informatie over blootstelling, gebruik en risicobeheersmaatregelen moet in deze fase in de beschouwingen worden betrokken om te bepalen welke informatie voor de stof nodig is.
▼M51
STAP 3 — SIGNALEER DE LACUNES IN DE INFORMATIE
De registrant moet vervolgens de voor de stof benodigde informatie vergelijken met de reeds beschikbare informatie en vaststellen in hoeverre de thans beschikbare informatie kan worden toegepast op alle nanovormen die onder de registratie vallen, en nagaan waar er lacunes zijn.
Het is belangrijk in deze fase ervoor te zorgen dat de beschikbare gegevens relevant zijn en kwalitatief volstaan om aan de voorschriften te voldoen.
STAP 4 — GENEREER NIEUWE GEGEVENS/STEL EEN TESTSTRATEGIE VOOR
In sommige gevallen zal het niet nodig zijn nieuwe gegevens te genereren. Wanneer echter een lacune in de informatie moet worden opgevuld, moeten afhankelijk van de hoeveelheid nieuwe gegevens worden gegenereerd (bijlagen VII en VIII) of een teststrategie worden voorgesteld (bijlagen IX en X). Nieuwe proeven op gewervelde dieren mogen alleen als laatste redmiddel worden uitgevoerd of voorgesteld, wanneer alle andere gegevensbronnen zijn uitgeput.
De hierboven uiteengezette werkwijze is ook van toepassing indien er een lacune is in de beschikbare informatie voor een of meer nanovormen van de stof die in het gezamenlijk ingediende registratiedossier zijn opgenomen.
In sommige gevallen kunnen de in de bijlagen VII tot en met XI vermelde voorschriften vereisen dat bepaalde testen vóór of als aanvulling op de standaardvoorschriften worden uitgevoerd.
OPMERKINGEN
```

### eu-reach-regulation-1907-2006 p-7c2d441c69ebf359f9bb91b3 (context by lk-b7491f8d-0616-41d3-90e9-5e2685a298a2)

```text
— indien de blootstellingsroute die bij het oorspronkelijke onderzoek bij herhaalde toediening is gebruikt, niet geschikt is voor de verwachte route voor blootstelling van de mens en extrapolatie van de ene route naar de andere niet mogelijk is, of
— indien er specifieke zorg omtrent de blootstelling bestaat (bijvoorbeeld bij gebruik in consumentenproducten dat leidt tot blootstellingsniveaus die in de buurt liggen van de doses waarbij toxiciteit bij de mens te verwachten valt), of
— indien effecten die zijn aangetoond bij stoffen die qua molecuulstructuur duidelijk verwant zijn met de onderzochte stof, bij het onderzoek van 28 of 90 dagen niet zijn waargenomen.
▼C1
8.7. Giftigheid voor de voortplanting
▼M70
8.7.1. Screening op voortplanting-/ontwikkelingstoxiciteit (OESO-testrichtsnoer 421 of 422); er wordt de voorkeur gegeven aan ratten. De toedieningsweg is oraal als de stof een vaste of vloeibare stof is, en inademing als de stof een gas is; indien dat wetenschappelijk gerechtvaardigd is, bijvoorbeeld wanneer er bewijs is van gelijkwaardige of hogere systemische blootstelling via een andere relevante route voor blootstelling van de mens of routespecifieke toxiciteit, mag van de voorschriften worden afgeweken.
8.7.1. In de volgende gevallen hoeft dit onderzoek niet te worden uitgevoerd:
— het is bekend dat de stof genotoxisch carcinogeen is, voldoet aan de criteria voor indeling in zowel de gevarenklasse mutageniteit in geslachtscellen, categorie 1A, 1B of 2, als in de gevarenklasse kankerverwekkendheid, categorie 1A of 1B, en passende risicobeheersmaatregelen worden toegepast;
— het is bekend dat de stof mutageen voor geslachtscellen is en voldoet aan de criteria voor indeling in de gevarenklasse mutageniteit in geslachtscellen, categorie 1A of 1B, en er worden passende risicobeheersmaatregelen toegepast;
— relevante blootstelling van de mens kan worden uitgesloten overeenkomstig bijlage XI, punt 3;
— een onderzoek naar prenatale ontwikkelingstoxiciteit (OESO-testrichtsnoer 414) als bedoeld in punt 8.7.2 van bijlage IX, of een uitgebreid onderzoek naar de voortplantingstoxiciteit met één generatie (OESO-testrichtsnoer 443) als bedoeld in punt 8.7.3 van bijlage IX, is beschikbaar of wordt door de registrant voorgesteld; of er is een onderzoek naar voortplantingstoxiciteit over twee generaties (OESO-richtsnoer 416) beschikbaar;
— een stof waarvan bekend is dat deze een schadelijk effect op de seksuele functie of de vruchtbaarheid heeft en voldoet aan de criteria voor indeling in de gevarenklasse voortplantingstoxiciteit, categorie 1A of 1B: kan de vruchtbaarheid schaden (H360F), en de beschikbare gegevens zijn toereikend om een degelijk onderbouwde risicobeoordeling te ondersteunen;
— van een stof is bekend deze ontwikkelingstoxiciteit teweegbrengt en voldoet aan de criteria voor indeling in de gevarenklasse voortplantingstoxiciteit, categorie 1A of 1B: kan het ongeboren kind schaden (H360D), en de beschikbare gegevens zijn geschikt om een degelijk onderbouwde risicobeoordeling te ondersteunen.
— In geval van ernstige bezorgdheid over mogelijke schadelijke effecten voor de seksuele functie, de vruchtbaarheid of de ontwikkeling stelt de registrant in plaats van het screeningonderzoek (OESO-richtsnoer 421 of 422) een uitgebreid onderzoek naar voortplantingstoxiciteit met één generatie (OESO-testrichtsnoer 443) als bedoeld in punt 8.7.3 van bijlage IX, of een onderzoek naar prenatale ontwikkelingstoxiciteit (OESO-testrichtsnoer 414) als bedoeld in punt 8.7.2 van bijlage IX, voor om deze problemen aan te pakken, of kan het Agentschap dit onderzoek verplicht stellen. Deze ernstige bezorgdheid heeft onder meer betrekking op:
— schadelijke effecten voor de seksuele functie, de vruchtbaarheid of de ontwikkeling op basis van beschikbare informatie die niet voldoet aan de criteria voor indeling als voortplantingstoxiciteit van categorie 1A of 1B;
— mogelijke ontwikkelings- of voortplantingstoxiciteit van de stof, voorspeld op basis van informatie over structureel verwante stoffen, (Q)SAR-schattingen of in-vitromethoden.
▼M51
8.8. Toxicokinetiek
8.8.1. Beoordeling van het toxicokinetisch gedrag van de stof voor zover dit uit de relevante beschikbare informatie kan worden afgeleid
```

### eu-reach-regulation-1907-2006 p-a6a40486e541519474a88047 (cited by lk-b7491f8d-0616-41d3-90e9-5e2685a298a2, lk-c0ec9d13-1a55-46b4-a5b1-dbf99ea7caa3)

```text
►M70 Voor nanovormen die geen hoge oplossingssnelheid in biologische media hebben, moet door de registrant een toxicokinetisch onderzoek worden voorgesteld of kan het Agentschap een dergelijk onderzoek verplicht stellen indien een dergelijke beoordeling niet kan worden uitgevoerd aan de hand van relevante beschikbare informatie, met inbegrip van het overeenkomstig punt 8.6.1 uitgevoerde onderzoek. ◄
De keuze van het onderzoek zal afhangen van de resterende lacunes in de informatie en de resultaten van de chemischeveiligheidsbeoordeling.
▼C1
9. ECOTOXICOLOGISCHE INFORMATIE
KOLOM 1
VERPLICHTE STANDAARDINFORMATIE
KOLOM 2
SPECIFIEKE REGELS VOOR AANPASSING VAN DE VOORSCHRIFTEN VAN KOLOM 1
▼M70
9.1. Toxiciteit in aquatische milieu
9.1. Naast onderzoek naar de toxiciteit in aquatisch milieu op korte termijn, wordt door de registrant onderzoek naar de toxiciteit op lange termijn als bedoeld in punt 9.1 van bijlage IX, voorgesteld of kan het Agentschap dit onderzoek verplicht stellen indien uit de overeenkomstig bijlage I uitgevoerde chemischeveiligheidsbeoordeling blijkt dat de effecten op in het water levende organismen nader moeten worden onderzocht, bijvoorbeeld wanneer nadere informatie voor de verfijning van de PNEC of over de toxiciteit als bedoeld in bijlage XIII, punt 3.2.3, nodig zou zijn om de PBT- of zPzB-eigenschappen van de stof te beoordelen.
De keuze van de geschikte test(s) wordt bepaald op basis van de resultaten van de chemischeveiligheidsbeoordeling.
▼M70
9.1.3. Onderzoek naar toxiciteit op korte termijn bij vissen
9.1.3. In de volgende gevallen hoeft het onderzoek niet te worden uitgevoerd:
— indien er factoren op wijzen dat toxiciteit in aquatisch milieu op korte termijn onwaarschijnlijk is, bijvoorbeeld indien de stof zeer slecht oplosbaar in water is, of indien het onwaarschijnlijk is dat de stof biologische membranen zal passeren;
— indien er een onderzoek naar toxiciteit op lange termijn bij vissen beschikbaar is.
— Voor nanovormen mag niet van het onderzoek worden afgezien uitsluitend op grond van een zeer slechte oplosbaarheid in water.
— De registrant kan een onderzoek naar toxiciteit op lange termijn in plaats van korte termijn voorstellen.
— Het in punt 9.1.6 van bijlage IX bedoelde onderzoek naar toxiciteit op lange termijn bij vissen wordt door de registrant voorgesteld of kan het Agentschap verplicht stellen wanneer het onwaarschijnlijk is dat het onderzoek naar toxiciteit op korte termijn een werkelijke maatstaf voor de intrinsieke toxiciteit in aquatisch milieu van de stof kan opleveren, bijvoorbeeld:
```

### eu-reach-regulation-1907-2006 p-b8d68370460d854d6e0a9933 (context by lk-bd73fc3a-3ca4-48f4-93e6-4158db4d3568)

```text
De keuze van de geschikte test(s) wordt bepaald op basis van de resultaten van de chemischeveiligheidsbeoordeling. ◄
9.6.1. Toxiciteit op lange termijn of giftigheid voor de voortplanting bij vogels
9.6.1. Er moet zorgvuldig worden afgewogen of onderzoek nodig is, gelet op het feit dat over zoogdieren in deze hoeveelheidscategorie enorm veel gegevens beschikbaar zijn.
10. DETECTIE- EN ANALYSEMETHODEN
Op verzoek dient een beschrijving van de analysemethoden te worden verstrekt voor de relevante compartimenten waarvoor onderzoek met behulp van de betrokken analysemethode is uitgevoerd. Indien de analysemethoden niet beschikbaar zijn, dient hiervoor een motivering te worden gegeven.
BIJLAGE XI
ALGEMENE REGELS VOOR DE AANPASSING VAN DE STANDAARDTESTREGELING VAN DE BIJLAGEN VII TOT EN MET X
De bijlagen VII tot en met X bevatten de informatievereisten voor alle stoffen die worden vervaardigd of ingevoerd in hoeveelheden van:
—
1 ton of meer overeenkomstig artikel 12, lid 1, onder a),
—
10 ton of meer overeenkomstig artikel 12, lid 1, onder c),
—
100 ton of meer overeenkomstig artikel 12, lid 1, onder d), en
—
1 000 ton of meer overeenkomstig artikel 12, lid 1, onder e).
Naast de in kolom 2 van de bijlagen VII tot en met X vermelde specifieke regels mag een registrant de standaardtestregeling ook overeenkomstig de in punt 1 van deze bijlage vermelde algemene regels aanpassen. Bij de beoordeling van het dossier kan het Agentschap deze aanpassingen van de standaardtestregeling beoordelen.
▼M51
De specifieke eisen in deze bijlage voor nanovormen laten de eisen die van toepassing zijn op andere vormen van een stof onverlet.
▼C1
```

