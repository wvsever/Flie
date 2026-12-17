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
  "seconds": 27.6,
  "detail": "run by the remote factory executor at 39b51a047e99e7ee868ce9ef1e4a9b10374c2ca1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 39b51a047e99e7ee868ce9ef1e4a9b10374c2ca1"
 }
]
```

## lk-0a91a450-b6e8-47d1-92d3-5112195c3a01

- inputSha256: `90c744fdf1a07aee3cc11a9a95d4ad3ef56dbfc948ad0178e05709073a99ffc8`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-abdba9996d917f04a8e02737 (context), eu-regulation-2017-1151/p-3d8a0f766d719aae624f957b (cited), eu-regulation-2017-1151/p-638c1b53e52a90a2ae077d32 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a91a450-b6e8-47d1-92d3-5112195c3a01","kind":"obligation","title":"Regulation 2017/1151 Annex II: emissions warranty claims reporting","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3d8a0f766d719aae624f957b","quote":"Als onderdeel van de voor de ISC-controles verstrekte informatie brengt elke fabrikant bij de typegoedkeuringsinstantie die goedkeuring verleent verslag uit over emissiegerelateerde garantieclaims en eventuele emissiegerelateerde reparatiewerkzaamheden die onder de garantie vallen en die tijdens servicebeurten worden verricht of geregistreerd"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-3d8a0f766d719aae624f957b","quote":"De ISC-rapporten worden ten minste eens per jaar ingediend voor elke ISC-familie voor de periode waarin de ISC-controles worden verricht, overeenkomstig artikel 9, lid 3."}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Report emissions-related warranty claims and warranty repair work to the granting approval authority as part of ISC information.","evidenceIds":["e1"]},"timing":[{"text":"ISC reports at least annually for each family during the ISC control period.","evidenceIds":["e2"]}],"limitations":["Annex II point 4. Format agreed at approval and additional data fields apply. Not a general reporting duty for construction-company fleet owners.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0a91a450-b6e8-47d1-92d3-5112195c3a02

- inputSha256: `8c77f0c198c74097f02a1d82480e6fa7f90134e6272c7462fae381808cbef912`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3d8a0f766d719aae624f957b (context), eu-regulation-2017-1151/p-638c1b53e52a90a2ae077d32 (cited), eu-regulation-2017-1151/p-35b7f3ce7e71d09285ef19f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a91a450-b6e8-47d1-92d3-5112195c3a02","kind":"obligation","title":"Regulation 2017/1151 Annex II: annual manufacturer ISC verification","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-638c1b53e52a90a2ae077d32","quote":"De typegoedkeuringsinstantie die goedkeuring verleent, verifieert de door de fabrikant verrichte ISC-controles jaarlijks."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-638c1b53e52a90a2ae077d32","quote":"De typegoedkeuringsinstantie die goedkeuring verleent, kan ook de door derden verrichte ISC-controles verifiëren."}],"actor":{"text":"Granting type-approval authority.","evidenceIds":["e1"]},"action":{"text":"Verify manufacturer ISC controls.","evidenceIds":["e1"]},"exceptions":[{"text":"May also verify third-party ISC controls.","evidenceIds":["e2"]}],"timing":[{"text":"Annually.","evidenceIds":["e1"]}],"limitations":["Annex II point 5.1. Verification is based on information including the detailed Appendix 3 report; distinguish from ordinary vehicle inspections.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0a91a450-b6e8-47d1-92d3-5112195c3a03

- inputSha256: `6d298c158f99eb579c603a0646d8e8b1fe7194850fc56ed83a63d15af40f2f8a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3d8a0f766d719aae624f957b (context), eu-regulation-2017-1151/p-638c1b53e52a90a2ae077d32 (cited), eu-regulation-2017-1151/p-35b7f3ce7e71d09285ef19f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a91a450-b6e8-47d1-92d3-5112195c3a03","kind":"prohibition","title":"Regulation 2017/1151 Annex II: premature publication of ISC test data","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-638c1b53e52a90a2ae077d32","quote":"De testresultaten, met inbegrip van de gedetailleerde gegevens voor alle geteste voertuigen, mogen alleen publiekelijk bekend worden gemaakt nadat de typegoedkeuringsinstantie die typegoedkeuring verleent het jaarlijkse rapport of de resultaten van een individuele ISC-procedure bekend heeft gemaakt, of nadat de statistische procedure (zie punt 5.10) is gesloten zonder een resultaat te hebben opgeleverd."}],"actor":{"text":"Actors publishing ISC test results.","evidenceIds":["e1"]},"action":{"text":"Do not publicly disclose the covered results before one of the specified publication or closure events.","evidenceIds":["e1"]},"conditions":[{"text":"Authority annual report or individual ISC procedure results published, or statistical procedure closed without a result.","evidenceIds":["e1"]}],"limitations":["Annex II point 5.2. Separate attribution requirements apply to results of tests by other actors. No general ban on public emissions information.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0a91a450-b6e8-47d1-92d3-5112195c3a04

- inputSha256: `3fc47b37ae2945a2b7392bdde6068c2f0c9377e87c7f6b4e52b16c2083daeea7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3d8a0f766d719aae624f957b (context), eu-regulation-2017-1151/p-638c1b53e52a90a2ae077d32 (cited), eu-regulation-2017-1151/p-35b7f3ce7e71d09285ef19f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a91a450-b6e8-47d1-92d3-5112195c3a04","kind":"deadline","title":"Regulation 2017/1151 Annex II: manufacturer ISC interval","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-638c1b53e52a90a2ae077d32","quote":"De tijdsperiode tussen het begin van twee controles van de conformiteit tijdens het gebruik door de fabrikant van een bepaalde ISC-familie mag niet meer dan 24 maanden bedragen."}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Keep the interval between the starts of two ISC controls for a given ISC family within the prescribed maximum.","evidenceIds":["e1"]},"timing":[{"text":"Maximum 24 months between starts.","evidenceIds":["e1"]}],"limitations":["Annex II point 5.4. This is a manufacturer family-level test cadence, not an individual vehicle roadworthiness inspection interval.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0a91a450-b6e8-47d1-92d3-5112195c3a05

- inputSha256: `8f5e17c006adaf18f0cd196e54df4ec2de3ffa8c124f2953fe5b79bab1437d73`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3d8a0f766d719aae624f957b (context), eu-regulation-2017-1151/p-638c1b53e52a90a2ae077d32 (cited), eu-regulation-2017-1151/p-35b7f3ce7e71d09285ef19f6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a91a450-b6e8-47d1-92d3-5112195c3a05","kind":"threshold","title":"Regulation 2017/1151 Annex II: annual authority ISC coverage","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-638c1b53e52a90a2ae077d32","quote":"Elke typegoedkeuringsinstantie die goedkeuring verleent voert de tests van zowel type 1 als type 1a uit op ten minste 5 % van de ISC-families per fabrikant per jaar of op ten minste twee ISC-families per fabrikant per jaar, indien beschikbaar."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-638c1b53e52a90a2ae077d32","quote":"Het voorschrift van het testen van ten minste 5 % of ten minste twee ISC-families per fabrikant per jaar is niet van toepassing op kleine fabrikanten."}],"actor":{"text":"Granting type-approval authority.","evidenceIds":["e1"]},"action":{"text":"Conduct both type 1 and type 1a tests at the specified family coverage.","evidenceIds":["e1"]},"exceptions":[{"text":"Minimum coverage rule does not apply to small manufacturers.","evidenceIds":["e2"]}],"timing":[{"text":"Per manufacturer per year.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 5% of ISC families or at least two ISC families if available.","evidenceIds":["e1"]}],"limitations":["Annex II point 5.4. Verify definition of small manufacturer and applicable risk-assessment requirements. Not a fleet sample-size obligation.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0a91a450-b6e8-47d1-92d3-5112195c3a06

- inputSha256: `6da25a83b0fd19ecae2445026002ca4dcd8881f4c63c643f5a222212d54aa0cf`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-153d211fb8e3347ba2b62ce6 (context), eu-regulation-2017-1151/p-8adba7d7fb52664bf9bb7d09 (cited), eu-regulation-2017-1151/p-67224d1e473e32a7fe788b59 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a91a450-b6e8-47d1-92d3-5112195c3a06","kind":"threshold","title":"Regulation 2017/1151 Annex II Appendix 2: type 4 vehicle age","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-8adba7d7fb52664bf9bb7d09","quote":"voertuigen die een test van type 4 ondergaan, moeten ten minste 12 maanden oud zijn;"}],"actor":{"text":"Actor selecting vehicles for ISC type 4 testing.","evidenceIds":["e1"]},"action":{"text":"Select vehicles meeting the minimum age condition.","evidenceIds":["e1"]},"quantities":[{"text":"At least 12 months old.","evidenceIds":["e1"]}],"limitations":["Annex II Appendix 2. Applies to ISC evaporative emissions tests, not the age at which all vehicles must receive periodic roadworthiness inspection.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0a91a450-b6e8-47d1-92d3-5112195c3a07

- inputSha256: `e2bb7fb50cd290f259aac7e8996077a71752e7b9950ac65ee0f64345643d55c7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-67224d1e473e32a7fe788b59 (context), eu-regulation-2017-1151/p-45b0a72857fcdd86b610a2d0 (cited), eu-regulation-2017-1151/p-dbde56a7ed65e8ad17d42827 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a91a450-b6e8-47d1-92d3-5112195c3a07","kind":"obligation","title":"Regulation 2017/1151 Annex II Appendix 3: vehicle identification in ISC results","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-45b0a72857fcdd86b610a2d0","quote":"identificatie van de in het programma opgenomen voertuigen (al dan niet getest). De identificatie moet de tabel in aanhangsel 1 omvatten, zonder de vertrouwelijke stukken;"}],"actor":{"text":"Actor preparing the detailed ISC report.","evidenceIds":["e1"]},"action":{"text":"Identify vehicles included in the programme, including those not tested, using the Appendix 1 table excluding confidential material.","evidenceIds":["e1"]},"limitations":["Annex II Appendix 3 point 13(i). Distinguish the detailed report from confidential information and separately regulated public disclosure. Not an ordinary fleet register requirement.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-0d7b10a7-36ed-4988-93a4-9f2215fb7a2c

- inputSha256: `16d1294624cc72c469c32f38df06520ca70402624ccf58b884d7f5f09ea2afce`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7d09f4dc2a5c8fd29d7878eb (context), eu-regulation-2017-1151/p-d782bda559cfdca8470262e1 (cited), eu-regulation-2017-1151/p-95cb865d766fac8ff59cde14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0d7b10a7-36ed-4988-93a4-9f2215fb7a2c","kind":"obligation","title":"Regulation 2017/1151 Annex II: corrective repair certificate for vehicle owner","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d782bda559cfdca8470262e1","quote":"De reparaties en modificaties of toevoegingen van nieuwe onderdelen worden vermeld op een certificaat dat aan de eigenaar van het voertuig verstrekt wordt, en waarop het nummer van het corrigerende plan wordt vermeld."}],"actor":{"text":"Actor responsible for documenting repairs under the corrective plan.","evidenceIds":["e1"]},"action":{"text":"Provide a certificate to the vehicle owner listing repairs, modifications or additions of new parts and the corrective plan number.","evidenceIds":["e1"]},"conditions":[{"text":"Corrective measures under the approved plan.","evidenceIds":["e1"]}],"limitations":["Annex II point 7.12. The vehicle owner receives the certificate; the quoted provision does not assign an independent statutory retention period to that owner. Relevant as fleet documentation evidence.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-155492b5-4a27-443e-aa7f-092a98fc7db2

- inputSha256: `39f5d2c19426579bff458c333ff6b54babed929a679ce8d737c00e5419b22524`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-35b7f3ce7e71d09285ef19f6 (context), eu-regulation-2017-1151/p-47d2d878fccf43b52b061c1f (cited), eu-regulation-2017-1151/p-1a0e515ba4f8b872dffec72d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-155492b5-4a27-443e-aa7f-092a98fc7db2","kind":"deadline","title":"EU 2017/1151 Annex II: test transparency information platform upload","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-47d2d878fccf43b52b061c1f","quote":"Zodra het in de eerste alinea vermelde elektronische platform beschikbaar is, uploadt de typegoedkeuringsinstantie die emissietypegoedkeuring verleent de informatie in de tabellen 1 en 2 van aanhangsel 5 op dit platform, binnen vijf werkdagen na ontvangst van die informatie."}],"actor":{"text":"Emissions type-approval granting authority.","evidenceIds":["e1"]},"action":{"text":"Upload Appendix 5 tables 1 and 2 to the electronic platform.","evidenceIds":["e1"]},"conditions":[{"text":"Once the electronic platform is available.","evidenceIds":["e1"]}],"timing":[{"text":"Within five working days of receiving the information.","evidenceIds":["e1"]}],"limitations":["Annex II point 5.9. This deadline belongs to the approval authority, not a construction fleet owner; platform availability and current provisions need verification.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-1f3a198e-2d97-46ba-939a-42db10af91c8

- inputSha256: `ef8e97eb42b2a64ca4eef4d8c758f5610b48b547b4fdc30ec062fee28f968ea1`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e00877e1dc0a2e2eeded6063 (context), eu-regulation-2017-1151/p-7d09f4dc2a5c8fd29d7878eb (cited), eu-regulation-2017-1151/p-d782bda559cfdca8470262e1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1f3a198e-2d97-46ba-939a-42db10af91c8","kind":"deadline","title":"Regulation 2017/1151 Annex II: corrective plan approval and resubmission","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-7d09f4dc2a5c8fd29d7878eb","quote":"Binnen 15 werkdagen na ontvangst van het voorgestelde plan van corrigerende maatregelen keurt de typegoedkeuringsinstantie die goedkeuring verleent het plan goed of vereist zij een nieuw plan overeenkomstig punt 7.5."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-7d09f4dc2a5c8fd29d7878eb","quote":"Indien de typegoedkeuringsinstantie die goedkeuring verleent het plan van corrigerende maatregelen niet goedkeurt, stelt de fabrikant binnen 20 dagen na kennisgeving van de beslissing van de typegoedkeuringsinstantie die goedkeuring verleent een nieuw plan op en dient hij dat in bij de typegoedkeuringsinstantie die goedkeuring verleent."}],"actor":{"text":"Granting approval authority and manufacturer.","evidenceIds":["e1","e2"]},"action":{"text":"Authority approves or requests a new corrective plan; manufacturer submits a new plan if approval is refused.","evidenceIds":["e1","e2"]},"timing":[{"text":"Authority: within 15 working days of proposed plan receipt.","evidenceIds":["e1"]},{"text":"Manufacturer: within 20 days following notification of refusal.","evidenceIds":["e2"]}],"limitations":["Annex II points 7.4–7.5. Distinguish calendar days from working days; no general consumer repair deadline follows from these periods.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-2349d5a3-4bed-43b4-8dd3-3503a82ca511

- inputSha256: `3ae47de8d256cbb69d2027b950845414ad66a170522121f51a5109fd272036b0`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b52c59f7e5de0d41b1662ff6 (context), eu-regulation-2017-1151/p-e00877e1dc0a2e2eeded6063 (cited), eu-regulation-2017-1151/p-7d09f4dc2a5c8fd29d7878eb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2349d5a3-4bed-43b4-8dd3-3503a82ca511","kind":"deadline","title":"Regulation 2017/1151 Annex II: ISC detailed investigation deadlines","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e00877e1dc0a2e2eeded6063","quote":"Binnen 10 werkdagen na het einde van de ISC-tests voor de in punt 5.10.5 bedoelde steekproef begint de typegoedkeuringsinstantie die goedkeuring verleent een gedetailleerd onderzoek met de fabrikant teneinde te bepalen of de ISC-familie (of een deel daarvan) voldoet aan de ISC-voorschriften en of corrigerende maatregelen vereist zijn."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-e00877e1dc0a2e2eeded6063","quote":"Het gedetailleerde onderzoek mag niet langer dan 60 werkdagen duren vanaf het begin van het onderzoek door de typegoedkeuringsinstantie die goedkeuring verleent."}],"actor":{"text":"Granting type-approval authority.","evidenceIds":["e1"]},"action":{"text":"Begin and complete a detailed conformity investigation with the manufacturer within the prescribed time limits.","evidenceIds":["e1","e2"]},"timing":[{"text":"Begin within ten working days after the specified sample tests end.","evidenceIds":["e1"]},{"text":"Maximum duration 60 working days from the start of investigation.","evidenceIds":["e2"]}],"limitations":["Annex II points 6.1 and 6.4. Separate multi-stage/special-purpose trigger conditions apply. Not a deadline imposed on a fleet owner.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-390d2473-978a-49b9-a981-983772ef4547

- inputSha256: `78d60f5fde51db072a3d5c21e0da911d3e7fbb01911848b49d6de9b90c88b0a7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-638c1b53e52a90a2ae077d32 (context), eu-regulation-2017-1151/p-35b7f3ce7e71d09285ef19f6 (cited), eu-regulation-2017-1151/p-47d2d878fccf43b52b061c1f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-390d2473-978a-49b9-a981-983772ef4547","kind":"obligation","title":"EU 2017/1151 Annex II: maintenance evidence for ISC test vehicles","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-35b7f3ce7e71d09285ef19f6","quote":"De geselecteerde voertuigen moeten vergezeld gaan van een onderhoudsboekje waaruit blijkt dat het voertuig goed is onderhouden en dat de door de fabrikant aanbevolen onderhoudsbeurten zijn uitgevoerd, en dat alleen oorspronkelijke onderdelen zijn gebruikt voor de vervanging van emissiegerelateerde onderdelen."}],"actor":{"text":"Actors selecting vehicles for in-service conformity (ISC) testing.","evidenceIds":["e1"]},"action":{"text":"Ensure selected vehicles are accompanied by a maintenance record showing proper maintenance, manufacturer-recommended servicing and original replacement parts for emission-related components.","evidenceIds":["e1"]},"conditions":[{"text":"Vehicles selected for ISC testing.","evidenceIds":["e1"]}],"limitations":["Annex II point 5.7.1, test-selection criterion only; not a universal obligation for construction-company vehicles to use original parts or follow this ISC procedure.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-89722657-4cd7-41e7-9e03-3d078b810da7

- inputSha256: `d0160a0987c3bfa4613bf5938dfb3881944f030d4031ee96d88ec23539f55448`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e58ba2a6f092cfb9e72bb4a7 (context), eu-regulation-2017-1151/p-0374ceced96da71a5290af8e (cited), eu-regulation-2017-1151/p-b52c59f7e5de0d41b1662ff6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-89722657-4cd7-41e7-9e03-3d078b810da7","kind":"threshold","title":"Regulation 2017/1151 Annex II: moderate and extreme ISC outliers","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-0374ceced96da71a5290af8e","quote":"Een emissietestresultaat wordt beschouwd als een gematigde uitschieter indien het resultaat gelijk is aan of groter is dan 1,3 maal de toepasselijke emissiegrenswaarde. Indien er twee van dergelijke uitschieters in een steekproef aanwezig zijn, wordt een negatief oordeel geveld."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-0374ceced96da71a5290af8e","quote":"Een emissietestresultaat wordt beschouwd als een extreme uitschieter indien het resultaat gelijk is aan of groter is dan 2,5 maal de toepasselijke emissiegrenswaarde. Indien er één van dergelijke uitschieters in een steekproef aanwezig is, wordt een negatief oordeel geveld."}],"actor":{"text":"ISC conformity assessors.","evidenceIds":["e1","e2"]},"action":{"text":"Issue a negative sample judgment when the specified outlier criterion is met.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Two moderate outliers at least 1.3 times the applicable limit.","evidenceIds":["e1"]},{"text":"One extreme outlier at least 2.5 times the applicable limit.","evidenceIds":["e2"]}],"limitations":["Annex II point 5.10.4. Read the rest of points 5.10.3–5.10.6, including multi-stage vehicles; these are statistical conformity criteria, not Belgian roadworthiness thresholds.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8c44e719-9197-4a2d-bfd0-9787256bc4ee

- inputSha256: `0b064a223e1bf1012d1c749710878190a1a4d27bc41f8955df009821825f47c2`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1a0e515ba4f8b872dffec72d (context), eu-regulation-2017-1151/p-e58ba2a6f092cfb9e72bb4a7 (cited), eu-regulation-2017-1151/p-0374ceced96da71a5290af8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c44e719-9197-4a2d-bfd0-9787256bc4ee","kind":"threshold","title":"Regulation 2017/1151 Annex II: ISC sample sizes for type 1 and 1a","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e58ba2a6f092cfb9e72bb4a7","quote":"De minimale steekproefgrootte voor een positief resultaat is drie voertuigen, en de maximale cumulatieve steekproefgrootte is tien voertuigen voor de test van type 1 en type 1a."}],"actor":{"text":"Actors conducting in-service conformity (ISC) assessment.","evidenceIds":["e1"]},"action":{"text":"Use the specified statistical sample-size bounds for type 1 and 1a tests.","evidenceIds":["e1"]},"conditions":[{"text":"Positive result; tests of type 1 or 1a.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum three vehicles for a positive result; maximum cumulative sample ten vehicles.","evidenceIds":["e1"]}],"limitations":["Annex II point 5.10.1. Not a fleet sample-size obligation; read the separate type 4/6 procedure and decision diagrams.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e102

- inputSha256: `cd0279f6139d6b69b87ffbb3a1a5e855fd7f9fdd2c3546a1fb4f27b68e61abe7`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-32f1957a2b8bb5fb1b66459d (context), eu-regulation-2017-1151/p-f8d61ee6c98e226edc5dbc1d (cited), eu-regulation-2017-1151/p-d0747c2c4a81aae742ca7182 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e102","kind":"reference","title":"Regulation 2017/1151 Article 2: test vehicle maintenance condition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-f8d61ee6c98e226edc5dbc1d","quote":"dat het voertuig voldoet aan de criteria voor aanvaarding van een geselecteerd voertuig, zoals vastgesteld in aanhangsel 1 van bijlage II;"}],"actor":{"text":"Actor assessing an in-service conformity test vehicle.","evidenceIds":["e1"]},"action":{"text":"Interpret the defined condition of proper maintenance and use by reference to the Annex II Appendix 1 acceptance criteria.","evidenceIds":["e1"]},"limitations":["Article 2 point 17. This definition concerns test vehicle selection, not the general Belgian maintenance duties of vehicle owners.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac20003

- inputSha256: `1c69c53b818ec2137f1d06f08fd3db8e493680ff39b54162b2524c620a70d8fd`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-3f496516555d31698927bc3f (context), eu-regulation-2017-1151/p-07d5cbb764c6d236a2ad40c3 (cited), eu-regulation-2017-1151/p-96104057898c0ef9f9e2b0b1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac20003","kind":"obligation","title":"ISC and market surveillance CO2 reference curve data","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-07d5cbb764c6d236a2ad40c3","quote":"Voor ISC-tests of markttoezichttests worden de afstandsspecifieke CO2-emissies waarmee in dit punt rekening moet worden gehouden om de referentiecurve te bepalen, verkregen van het certificaat van overeenstemming voor het individuele voertuig."}],"actor":{"text":"RDE evaluator performing in-service conformity or market surveillance testing","evidenceIds":["e1"]},"action":{"text":"Obtain distance-specific CO2 emissions for the reference curve from the individual vehicle certificate of conformity.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-bb586471-9f62-4f3b-8ab5-074da5df6ac4

- inputSha256: `17d501d5f807f2893bf8a4649cb80a45032b5e74718aa8465e66948992290ff4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7d09f4dc2a5c8fd29d7878eb (context), eu-regulation-2017-1151/p-d782bda559cfdca8470262e1 (cited), eu-regulation-2017-1151/p-95cb865d766fac8ff59cde14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bb586471-9f62-4f3b-8ab5-074da5df6ac4","kind":"deadline","title":"Regulation 2017/1151 Annex II: recall campaign reporting cadence","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d782bda559cfdca8470262e1","quote":"De fabrikant moet een kopie bijhouden van alle correspondentie met de consumenten van de betrokken voertuigen met betrekking tot het plan van corrigerende maatregelen."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-d782bda559cfdca8470262e1","quote":"De fabrikant dient die gegevens over de terugroepcampagne elke twee maanden in bij de typegoedkeuringsinstantie die goedkeuring verleent, de typegoedkeuringsinstanties van elke lidstaat en de Commissie."}],"actor":{"text":"Manufacturer.","evidenceIds":["e1"]},"action":{"text":"Retain consumer correspondence and submit recall campaign data to the granting authority, Member State approval authorities and Commission.","evidenceIds":["e1","e2"]},"timing":[{"text":"Every two months for campaign reporting.","evidenceIds":["e2"]}],"limitations":["Annex II point 7.10. Read the complete data field requirements; not a fleet operator reporting cadence.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bcd1f6c2-e794-4e39-b35f-8b5a9c8b30af

- inputSha256: `f82917a40c76da32c8a08fc33670fadae56f7f1811348a3cdf03838d03f126fa`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7d09f4dc2a5c8fd29d7878eb (context), eu-regulation-2017-1151/p-d782bda559cfdca8470262e1 (cited), eu-regulation-2017-1151/p-95cb865d766fac8ff59cde14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bcd1f6c2-e794-4e39-b35f-8b5a9c8b30af","kind":"obligation","title":"Regulation 2017/1151 Annex II: corrective plan implementation and repair records","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d782bda559cfdca8470262e1","quote":"De fabrikant is verantwoordelijk voor de uitvoering van het goedgekeurde plan van corrigerende maatregelen in alle lidstaten en voor de registratie van elk teruggeroepen en gerepareerd voertuig en van de garage die de reparatie heeft uitgevoerd."}],"actor":{"text":"Manufacturer.","evidenceIds":["e1"]},"action":{"text":"Implement the approved corrective plan in all Member States and record each recalled and repaired vehicle and the repair workshop.","evidenceIds":["e1"]},"limitations":["Annex II point 7.9. Manufacturer recall responsibility, not a new recordkeeping obligation on every fleet owner.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-bf213273-5c0e-4e42-af44-5f37b0830789

- inputSha256: `b71956b5c65ea2e28090c8acedab0a90e8b8cb82d27d1c9f2aba39f38be15217`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1e31a668af46d98e77d58ff2 (context), eu-regulation-2017-1151/p-9094039314552eed4facbce4 (cited), eu-regulation-2017-1151/p-3f69d238df85eeb07a2f6540 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bf213273-5c0e-4e42-af44-5f37b0830789","kind":"obligation","title":"Regulation 2017/1151 article 9: notification of in-service conformity failure","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-9094039314552eed4facbce4","quote":"Indien een typegoedkeuringsinstantie, een technische dienst, de Commissie of een derde heeft vastgesteld dat een familie voor conformiteit tijdens het gebruik bij de controle van de conformiteit tijdens het gebruik wordt afgekeurd, stelt zij de verlenende typegoedkeuringsinstantie daarvan onverwijld in kennis overeenkomstig artikel 54, lid 1, van Verordening (EU) 2018/858."}],"actor":{"text":"Type-approval authority, technical service, Commission or third party that establishes the specified in-service conformity failure.","evidenceIds":["e1"]},"action":{"text":"Notify the granting type-approval authority in accordance with Article 54(1) of Regulation 2018/858.","evidenceIds":["e1"]},"conditions":[{"text":"Established failure of an in-service conformity family during the conformity check.","evidenceIds":["e1"]}],"timing":[{"text":"Without delay.","evidenceIds":["e1"]}],"limitations":["Article 9(7). This is a conformity-testing notification, not a report of every vehicle malfunction by an ordinary driver.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-c6834e3a-61be-4057-a229-c827b17f1b3e

- inputSha256: `ef819880f94eaabc5c0d7aa669897a212fcd764b7a588ae5d673c0f201489bb4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7d09f4dc2a5c8fd29d7878eb (context), eu-regulation-2017-1151/p-d782bda559cfdca8470262e1 (cited), eu-regulation-2017-1151/p-95cb865d766fac8ff59cde14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c6834e3a-61be-4057-a229-c827b17f1b3e","kind":"threshold","title":"Regulation 2017/1151 Annex II: Member State corrective campaign coverage","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d782bda559cfdca8470262e1","quote":"De lidstaten treffen maatregelen om ervoor te zorgen dat het goedgekeurde plan van corrigerende maatregelen binnen twee jaar op ten minste 90 % van de getroffen voertuigen die op hun grondgebied zijn ingeschreven, wordt toegepast."}],"actor":{"text":"Member States.","evidenceIds":["e1"]},"action":{"text":"Take measures to ensure implementation of the approved corrective plan for the specified share of affected vehicles registered in their territory.","evidenceIds":["e1"]},"timing":[{"text":"Within two years.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 90% of affected vehicles registered in the Member State.","evidenceIds":["e1"]}],"limitations":["Annex II point 7.11. Member State campaign coverage target, not a permission for individual owners to ignore a recall.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f557bd19-bad5-4eab-85e9-b83314c77ad2

- inputSha256: `b3b9c2ab02b7a4ac7a8adaf21d88430ed8a910d59774c409cc768275b2edd9f4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1a0e515ba4f8b872dffec72d (context), eu-regulation-2017-1151/p-e58ba2a6f092cfb9e72bb4a7 (cited), eu-regulation-2017-1151/p-0374ceced96da71a5290af8e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f557bd19-bad5-4eab-85e9-b83314c77ad2","kind":"deadline","title":"Regulation 2017/1151 Annex II: closing unresolved statistical ISC folders","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e58ba2a6f092cfb9e72bb4a7","quote":"Indien er echter geen resultaat is bereikt binnen 12 maanden na de opening van een statistische folder, sluit de typegoedkeuringsinstantie die goedkeuring verleent de statistische folder, tenzij zij besluit om de tests voor die statistische folder binnen de daaropvolgende zes maanden te voltooien."}],"actor":{"text":"Granting type-approval authority.","evidenceIds":["e1"]},"action":{"text":"Close unresolved statistical folder unless choosing to finish tests in the specified extension.","evidenceIds":["e1"]},"conditions":[{"text":"No positive or negative result reached within 12 months of opening.","evidenceIds":["e1"]}],"exceptions":[{"text":"Authority may decide to complete the tests within the following six months.","evidenceIds":["e1"]}],"timing":[{"text":"12 months from opening, with possible subsequent six-month completion period.","evidenceIds":["e1"]}],"limitations":["Annex II point 5.10.1. Applies to a statistical procedure, not a deadline for ordinary vehicle repair.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-abdba9996d917f04a8e02737 (context by lk-0a91a450-b6e8-47d1-92d3-5112195c3a01)

```text
x,xx
▼M5 —————
▼M5
2.3.6.
Aangetoonde procedures voor alternatieve tests van de conformiteit van de productie, waar van toepassing:
Lektest
:
Alternatieve drukken en/of tijd of alternatieve testprocedures
Ontluchtingstest
:
Alternatieve druk en/of tijd of alternatieve testprocedures
Ontlaadtest
:
Alternatieve stroom of testprocedure
Afgedichte tank
:
Alternatieve testprocedures
▼M5
BIJLAGE II
Methode voor de conformiteit tijdens het gebruik
```

### eu-regulation-2017-1151 p-3d8a0f766d719aae624f957b (cited by lk-0a91a450-b6e8-47d1-92d3-5112195c3a01, lk-0a91a450-b6e8-47d1-92d3-5112195c3a02, lk-0a91a450-b6e8-47d1-92d3-5112195c3a03, lk-0a91a450-b6e8-47d1-92d3-5112195c3a04, lk-0a91a450-b6e8-47d1-92d3-5112195c3a05)

```text
1. INLEIDING
Deze bijlage bevat de ISC-methode voor de controle van naleving van de emissiegrenswaarden voor uitlaatgasemissies (met inbegrip van die bij lage temperatuur) en verdampingsemissies gedurende de normale levensduur van het voertuig.
2. BESCHRIJVING VAN HET PROCES
Figuur 1
Illustratie van het ISC-proces (waarbij TIGV verwijst naar de typegoedkeuringsinstantie die goedkeuring verleent en OEM naar de oorspronkelijke fabrikant, en andere actoren zijn gedefinieerd als: TGI verwijst naar een andere typegoedkeuringsinstantie dan die welke de relevante typegoedkeuring verleent, TS verwijst naar technische dienst, EC naar de Commissie en derden die aan de voorschriften van Uitvoeringsverordening (EU) 2022/163 voldoen)
3. DEFINITIE ISC-FAMILIE
Een ISC-familie bestaat uit de volgende voertuigen:
a)
voor uitlaatemissies (tests van type 1, type 1a en type 6): de voertuigen die binnen de PEMS-testfamilie vallen, zoals beschreven in bijlage IIIA, punt 3.3;
b)
voor verdampingsemissies (test van type 4): de voertuigen die binnen de verdampingsemissiefamilie vallen, zoals beschreven in punt 6.6.3 van VN-Reglement nr. 154.
4. INFORMATIEVERZAMELING EN INITIËLE RISICOBEOORDELING
De typegoedkeuringsinstantie die goedkeuring verleent en andere actoren verzamelen informatie over mogelijke gevallen van niet-naleving door emissies die relevant is voor de beslissing welke ISC-families in een bepaald jaar worden gecontroleerd. Zij houden in het bijzonder rekening met de informatie waarin voertuigtypen worden aangeduid met hoge emissies onder reële rijomstandigheden. Die informatie wordt verkregen met geschikte methoden, waaronder teledetectie, vereenvoudigde boordmonitoringsystemen voor emissies (SEMS) en tests met PEMS. Het aantal en de relevantie van de tijdens de tests waargenomen overtredingen kunnen worden gebruikt bij het bepalen van de prioriteit bij ISC-tests.
Als onderdeel van de voor de ISC-controles verstrekte informatie brengt elke fabrikant bij de typegoedkeuringsinstantie die goedkeuring verleent verslag uit over emissiegerelateerde garantieclaims en eventuele emissiegerelateerde reparatiewerkzaamheden die onder de garantie vallen en die tijdens servicebeurten worden verricht of geregistreerd, volgens een door de typegoedkeuringsinstantie die goedkeuring verleent en de fabrikant bij de typegoedkeuring overeengekomen formaat. De informatie bevat details over de frequentie en aard van fouten voor emissiegerelateerde onderdelen en systemen van de ISC-familie. De ISC-rapporten worden ten minste eens per jaar ingediend voor elke ISC-familie voor de periode waarin de ISC-controles worden verricht, overeenkomstig artikel 9, lid 3. De ISC-rapporten worden op verzoek beschikbaar gesteld.
Op basis van de in de eerste en tweede alinea bedoelde informatie voert de typegoedkeuringsinstantie die goedkeuring verleent een initiële beoordeling uit van het risico dat een ISC-familie de ISC-voorschriften niet naleeft, en zij besluit op basis daarvan welke families worden getest en welke testtypen worden verricht volgens de ISC-bepalingen. Daarnaast kan een typegoedkeuringsinstantie die goedkeuring verleent willekeurig ISC-families voor tests selecteren.
Andere actoren houden rekening met de overeenkomstig het eerste lid verzamelde informatie om de prioriteiten voor het testen te bepalen. Daarnaast kunnen zij willekeurig ISC-families voor tests selecteren.
5. ISC-TEST
De fabrikant verricht ISC-tests voor uitlaatemissies, waaronder ten minste de test van type 1 voor alle ISC-families. De fabrikant kan eveneens tests van type 1a, type 4 en van type 6 verrichten voor alle of sommige ISC-families. De fabrikant meldt alle resultaten van de ISC-tests bij de typegoedkeuringsinstantie die goedkeuring verleent, via het in punt 5.9 beschreven elektronisch platform voor de conformiteit tijdens het gebruik, of met behulp van andere passende middelen indien dit niet mogelijk is.
De typegoedkeuringsinstantie die goedkeuring verleent, controleert een passend aantal ISC-families per jaar, zoals vermeld in punt 5.4. De typegoedkeuringsinstantie die goedkeuring verleent, dient alle resultaten van de ISC-tests in op het in punt 5.9 beschreven elektronisch platform voor de conformiteit tijdens het gebruik.
Andere actoren kunnen elk jaar test verrichten van eender welk aantal ISC-families. Zij melden alle resultaten van de ISC-tests bij de typegoedkeuringsinstantie die goedkeuring verleent, via het in punt 5.9 beschreven elektronisch platform voor de conformiteit tijdens het gebruik, of met behulp van andere passende middelen indien dit niet mogelijk is.
```

### eu-regulation-2017-1151 p-638c1b53e52a90a2ae077d32 (cited by lk-0a91a450-b6e8-47d1-92d3-5112195c3a01, lk-0a91a450-b6e8-47d1-92d3-5112195c3a02, lk-0a91a450-b6e8-47d1-92d3-5112195c3a03, lk-0a91a450-b6e8-47d1-92d3-5112195c3a04, lk-0a91a450-b6e8-47d1-92d3-5112195c3a05, lk-390d2473-978a-49b9-a981-983772ef4547)

```text
5.1. Kwaliteitsborging van de tests
De typegoedkeuringsinstantie die goedkeuring verleent, verifieert de door de fabrikant verrichte ISC-controles jaarlijks. De typegoedkeuringsinstantie die goedkeuring verleent, kan ook de door derden verrichte ISC-controles verifiëren. Die verificatie wordt gebaseerd op de informatie die wordt verstrekt door de fabrikanten, of door derden, waarbij ten minste het gedetailleerde ISC-rapport overeenkomstig aanhangsel 3 moet worden inbegrepen. De typegoedkeuringsinstantie die goedkeuring verleent, kan van de fabrikanten of van derden vereisen dat zij aanvullende informatie indienen.
5.2. Bekendmaking van testresultaten
Zodra de resultaten van de nalevingsbeoordeling en de corrigerende maatregelen voor een bepaalde ISC-familie beschikbaar worden, deelt de typegoedkeuringsinstantie die goedkeuring verleent die resultaten mee aan andere actoren die de testresultaten voor die familie hebben verstrekt.
De testresultaten, met inbegrip van de gedetailleerde gegevens voor alle geteste voertuigen, mogen alleen publiekelijk bekend worden gemaakt nadat de typegoedkeuringsinstantie die typegoedkeuring verleent het jaarlijkse rapport of de resultaten van een individuele ISC-procedure bekend heeft gemaakt, of nadat de statistische procedure (zie punt 5.10) is gesloten zonder een resultaat te hebben opgeleverd. Indien de resultaten van de door andere actoren uitgevoerde ISC-tests worden bekendgemaakt, moet worden gerefereerd aan het jaarlijkse rapport van de typegoedkeuringsinstantie die die resultaten heeft overlegd.
5.3. Soorten tests
ISC-tests mogen alleen worden verricht op voertuigen die zijn geselecteerd overeenkomstig aanhangsel 1.
ISC-tests met de test van type 1 moeten worden verricht overeenkomstig bijlage XXI.
ISC-tests met de test van type 1a moeten worden verricht overeenkomstig bijlage XXA, tests van type 4 moeten worden verricht overeenkomstig aanhangsel 2 en tests van type 6 moeten worden verricht overeenkomstig bijlage VIII.
5.4. Frequentie en toepassingsgebied van ISC-tests
De tijdsperiode tussen het begin van twee controles van de conformiteit tijdens het gebruik door de fabrikant van een bepaalde ISC-familie mag niet meer dan 24 maanden bedragen.
De frequentie waarmee de typegoedkeuringsinstantie die goedkeuring verleent de ISC-tests verricht, moet worden bepaald op basis van een risicobeoordelingsmethode die overeenstemt met de internationale norm ISO 31000:2018 — Risk Management — Principles and guidelines, en die de resultaten van de initiële beoordeling volgens punt 4 omvat.
Elke typegoedkeuringsinstantie die goedkeuring verleent voert de tests van zowel type 1 als type 1a uit op ten minste 5 % van de ISC-families per fabrikant per jaar of op ten minste twee ISC-families per fabrikant per jaar, indien beschikbaar. Het voorschrift van het testen van ten minste 5 % of ten minste twee ISC-families per fabrikant per jaar is niet van toepassing op kleine fabrikanten. De typegoedkeuringsinstantie die goedkeuring verleent, zorgt voor een zo breed mogelijke dekking van de ISC-families en de voertuigleeftijd in een bepaalde familie voor de conformiteit tijdens het gebruik, ter waarborging van de conformiteit volgens artikel 9, lid 3. De typegoedkeuringsinstantie die goedkeuring verleent, moet de statistische procedure die zij voor elke ISC-familie heeft ingeleid, binnen 12 maanden voltooien.
Voor de tests van type 4 en type 6 gelden geen voorschriften inzake minimumfrequentie.
5.5. Financiering voor ISC-tests door de typegoedkeuringsinstanties die goedkeuring verlenen
De typegoedkeuringsinstantie die goedkeuring verleent, zorgt ervoor dat er voldoende middelen beschikbaar zijn om de kosten van de tests voor de conformiteit tijdens het gebruik te dekken. Onverminderd de nationale wetgeving worden de vergoedingen van die kosten door de typegoedkeuringsinstantie die goedkeuring verleent in rekening gebracht aan de fabrikant. Die vergoedingen moeten de ISC-tests dekken van tot 5 % van de families voor de conformiteit van de productie per fabrikant per jaar of van ten minste twee ISC-families per fabrikant per jaar.
5.6. Testplan
Bij het verrichten van tests voor de controle van de conformiteit tijdens het gebruik stelt de typegoedkeuringsinstantie die goedkeuring verleent een testplan op. In het geval van tests van type 1a moet dat testplan tests omvatten voor de controle van ISC-naleving onder een uitgebreide reeks omstandigheden, overeenkomstig bijlage IIIA.
5.7. Keuze van voertuigen voor ISC-tests
De verzamelde informatie moet voldoende uitgebreid zijn om te waarborgen dat de prestatie tijdens het gebruik kan worden beoordeeld wanneer het voertuig op de juiste manier wordt onderhouden en gebruikt. De tabellen in aanhangsel 1 worden gebruikt om te beslissen of het voertuig voor ISC-tests kan worden gekozen. Tijdens de controle aan de hand van de tabellen in aanhangsel 1 kunnen sommige voertuigen als defect worden aangemerkt en niet tijdens ISC-tests worden getest, wanneer er aanwijzingen zijn dat delen van het emissiebeheersingssysteem beschadigd waren.
```

### eu-regulation-2017-1151 p-35b7f3ce7e71d09285ef19f6 (cited by lk-0a91a450-b6e8-47d1-92d3-5112195c3a02, lk-0a91a450-b6e8-47d1-92d3-5112195c3a03, lk-0a91a450-b6e8-47d1-92d3-5112195c3a04, lk-0a91a450-b6e8-47d1-92d3-5112195c3a05, lk-155492b5-4a27-443e-aa7f-092a98fc7db2, lk-390d2473-978a-49b9-a981-983772ef4547)

```text
Hetzelfde voertuig kan worden gebruikt voor het verrichten van meerdere tests van verschillende typen (type 1, type 1a, type 4, type 6) en voor de rapportage daarvan, maar voor de statistische procedure mag alleen rekening worden gehouden met de eerste geldige test van elk type.
5.7.1. Algemene voorschriften
Het voertuig moet behoren tot een ISC-familie zoals beschreven in punt 3 en moet voldoen aan de in de tabel in aanhangsel 1 opgenomen controles. Het voertuig moet in de Unie geregistreerd zijn en ten minste 90 % van de rijtijd van het voertuig moet in de Unie hebben plaatsgevonden. De emissietests mogen in een andere geografische locatie worden verricht dan die waar de voertuigen zijn geselecteerd. In het geval van ISC-tests die worden verricht door de fabrikant, met de instemming van de typegoedkeuringsinstantie die goedkeuring verleent, kunnen in een derde land geregistreerde voertuigen worden getest indien zij tot dezelfde ISC-familie behoren en vergezeld gaan van een certificaat van overeenstemming.
De geselecteerde voertuigen moeten vergezeld gaan van een onderhoudsboekje waaruit blijkt dat het voertuig goed is onderhouden en dat de door de fabrikant aanbevolen onderhoudsbeurten zijn uitgevoerd, en dat alleen oorspronkelijke onderdelen zijn gebruikt voor de vervanging van emissiegerelateerde onderdelen.
Indien voertuigen tekenen vertonen van misbruik, verkeerd gebruik dat de emissieprestaties ervan kan beïnvloeden, manipulatie of omstandigheden die kunnen leiden tot onveilig gebruik, dan moeten die voertuigen van de tests voor de controle van de conformiteit worden uitgesloten.
Er mogen geen aerodynamische aanpassingen aan de voertuigen zijn aangebracht die niet kunnen worden verwijderd voor de tests.
Een voertuig mag niet voor de tests voor de controle van de conformiteit worden geselecteerd indien uit de computergegevens blijkt dat het heeft gereden nadat een foutcode was opgeslagen en er niet overeenkomstig de voertuigspecificaties een reparatie is uitgevoerd.
Een voertuig wordt van de test voor de controle van de conformiteit uitgesloten indien de brandstof uit de brandstoftank niet voldoet aan de toepasselijke normen van Richtlijn 98/70/EG van het Europees Parlement en de Raad ( 21 ) of er aanwijzingen voor of registraties van het gebruik van verkeerde brandstof bestaan.
5.7.2. Onderzoek en onderhoud van het voertuig
Voorafgaand aan of na afloop van de ISC-tests moeten de diagnose van gebreken en de normale onderhoudswerkzaamheden die nodig zijn overeenkomstig aanhangsel 1 worden uitgevoerd voor de voertuigen die voor tests zijn aanvaard.
De volgende controles moeten worden uitgevoerd: OBD-controles (voor of na de tests), visuele controles van eventuele brandende storingsindicatorlichten, controle van de integriteit van het luchtfilter, alle aandrijfriemen, alle vloeistofniveaus, de radiatordop, de tankdop, alle vacuüm- en brandstofsysteemslangen en de elektrische bedrading voor het nabehandelingssysteem; de ontsteking, de brandstofdosering en de onderdelen van het systeem voor verontreinigingsbeheersing worden gecontroleerd op onjuiste afstelling en/of manipulatie.
Indien het voertuig minder dan 800 km van een geplande onderhoudsbeurt verwijderd is, moet die onderhoudsbeurt worden uitgevoerd.
Voor de test van type 4 wordt de sproeivloeistof van de ruitenwissers verwijderd en vervangen met heet water.
Er wordt een brandstofmonster genomen en bewaard overeenkomstig de voorschriften van bijlage IIIA, voor verdere analyse indien de test niet wordt doorstaan.
Alle fouten moeten worden geregistreerd. Wanneer de fout betrekking heeft op de voorzieningen voor verontreinigingsbeheersing moet het voertuig als defect worden gemeld en mag het niet meer voor verdere tests worden gebruikt, maar moet de fout in aanmerking worden genomen bij de overeenkomstig punt 6.1 uitgevoerde nalevingsbeoordeling.
5.8. Steekproefgrootte
Bij de toepassing van de in punt 5.10 voor de test van type 1 gedefinieerde statistische procedure stellen de fabrikanten het aantal monsterreeksen vast op basis van het jaarlijkse verkoopvolume van een in gebruik zijnde familie in de Unie, zoals aangegeven in de volgende tabel:
Tabel 1
Aantal monsterreeksen voor ISC-tests met test van type 1
Registraties van voertuigen in de Unie per kalenderjaar tijdens de bemonsteringsperiode
```

### eu-regulation-2017-1151 p-153d211fb8e3347ba2b62ce6 (context by lk-0a91a450-b6e8-47d1-92d3-5112195c3a06)

```text
23
Alle controles die OBD-verbindingen vereisen, voor en/of na de tests
24
Kalibratieonderdeelnummer en controlesom van de bedieningsmodule van de aandrijflijn
x
25
Boorddiagnose (voor of na de emissietest)
Lees de diagnostische foutcodes en druk de foutenregistratie af
x
26
OBD Service Mode 09 opvragen (voor of na de emissietest)
Lees Service Mode 09. Registreer de informatie
x
27
OBD Service Mode 07 opvragen (voor of na de emissietest)
Lees Service Mode 07. Registreer de informatie
Opmerkingen voor: reparatie/vervanging van onderdelen/voertuigdeelnummers
Aanhangsel 2
Isc-testvoorschriften voor de test van type 4
ISC-tests van type 4 worden verricht overeenkomstig bijlage VI (of bijlage VI bij Verordening (EG) nr. 692/2008, indien van toepassing), met de volgende uitzonderingen:
```

### eu-regulation-2017-1151 p-8adba7d7fb52664bf9bb7d09 (cited by lk-0a91a450-b6e8-47d1-92d3-5112195c3a06)

```text
—
voertuigen die een test van type 4 ondergaan, moeten ten minste 12 maanden oud zijn;
—
de koolstofhouder wordt als verouderd beschouwd en de verouderingsprocedure van de koolstofhouder op de testbank wordt derhalve niet uitgevoerd;
—
de koolstofhouder wordt buiten het voertuig geladen, volgens de in bijlage VI beschreven procedure, en wordt verwijderd en op het voertuig gemonteerd volgens de reparatie-instructies van de fabrikant. Er wordt een FID-snuffeltest (met resultaten onder 100 ppm bij 20 °C) zo dicht mogelijk bij de koolstofhouder verricht voor en na de belading om te bevestigen dat de koolstofhouder op de juiste wijze is gemonteerd;
—
de brandstoftank wordt als verouderd beschouwd en er wordt derhalve geen permeabiliteitsfactor toegevoegd aan de berekening van het resultaat van de test van type 4.
Aanhangsel 3
ISC-Rapport
De volgende gegevens moeten in het gedetailleerde ISC-rapport worden vermeld:
1.
testdatum;
2.
uniek nummer van het ISC-rapport;
3.
datum van goedkeuring door gemachtigde vertegenwoordiger;
4.
datum van doorgifte aan TIGV of upload naar elektronisch platform;
5.
```

### eu-regulation-2017-1151 p-67224d1e473e32a7fe788b59 (context by lk-0a91a450-b6e8-47d1-92d3-5112195c3a06, lk-0a91a450-b6e8-47d1-92d3-5112195c3a07)

```text
naam en adres van de fabrikant;
6.
naam, adres, telefoon- en faxnummer en e-mailadres van het verantwoordelijke testlaboratorium;
7.
naam van de voertuigmodellen in het testplan;
8.
in voorkomend geval, de lijst van voertuigtypen waarop de informatie van de fabrikant betrekking heeft, d.w.z. voor uitlaatemissies de in gebruik zijnde voertuigfamilie;
9.
de typegoedkeuringsnummers die op deze voertuigtypen binnen de familie van toepassing zijn, in voorkomend geval met inbegrip van de nummers van alle uitbreidingen en correcties achteraf/terugroepingen (substantiële wijzigingen);
10.
nadere gegevens over uitbreidingen van die typegoedkeuringen en over correcties achteraf of terugroepingen voor de voertuigen waarop de informatie van de fabrikant betrekking heeft (indien de goedkeuringsinstantie daarom verzoekt);
11.
de periode waarin de informatie is vergaard;
12.
de ISC-controleprocedure, met inbegrip van, waar van toepassing:
i)
de methode om de voertuigen te traceren;
ii)
voertuigselectie- en -verwerpingscriteria (met inbegrip van de antwoorden op de tabel in aanhangsel 1, waaronder foto’s);
iii)
```

### eu-regulation-2017-1151 p-45b0a72857fcdd86b610a2d0 (cited by lk-0a91a450-b6e8-47d1-92d3-5112195c3a07)

```text
de voor het programma gehanteerde testtypen en -procedures;
iv)
het geografische gebied (de geografische gebieden) waar de fabrikant zijn informatie heeft verzameld;
v)
aantal monsterreeksen en het toegepaste bemonsteringsschema;
13.
de resultaten van de ISC-procedure, met inbegrip van:
i)
identificatie van de in het programma opgenomen voertuigen (al dan niet getest). De identificatie moet de tabel in aanhangsel 1 omvatten, zonder de vertrouwelijke stukken;
ii)
testgegevens voor uitlaatemissies:
—
specificaties van de in de test gebruikte brandstof (bv. referentiebrandstof of in de handel verkrijgbare brandstof);
—
testomstandigheden (temperatuur, vochtigheidsgraad, traagheidsmassa van de rollenbank);
—
instelling van de rollenbank (bv. wegbelasting, instelling van het vermogen);
—
testresultaten en de berekening van slagen/niet slagen;
iii)
```

### eu-regulation-2017-1151 p-dbde56a7ed65e8ad17d42827 (context by lk-0a91a450-b6e8-47d1-92d3-5112195c3a07)

```text
testgegevens voor verdampingsemissies:
—
specificaties van de in de test gebruikte brandstof (bv. referentiebrandstof of in de handel verkrijgbare brandstof);
—
testomstandigheden (temperatuur, vochtigheidsgraad, traagheidsmassa van de rollenbank);
—
instelling van de rollenbank (bv. wegbelasting, instelling van het vermogen);
—
testresultaten en de berekening van slagen/niet slagen.
Aanhangsel 4
Jaarlijks ISC-rapport door de typegoedkeuringsinstantie die goedkeuring verleent
TITEL
A. Kort overzicht en voornaamste conclusies
B. Door de fabrikant in het voorgaande jaar verrichte ISC-activiteiten:
1) verzamelen van informatie door de fabrikant
2) ISC-tests (met inbegrip van planning en selectie van geteste families, en eindresultaten van de tests)
C. Door de andere actoren in het voorgaande jaar verrichte ISC-activiteiten:
3) informatieverzameling en risicobeoordeling
4) ISC-tests (met inbegrip van planning en selectie van geteste families, en eindresultaten van de tests)
D. Door typegoedkeuringsinstantie die goedkeuring verleent in het voorgaande jaar verrichte ISC-activiteiten:
```

### eu-regulation-2017-1151 p-7d09f4dc2a5c8fd29d7878eb (cited by lk-0d7b10a7-36ed-4988-93a4-9f2215fb7a2c, lk-1f3a198e-2d97-46ba-939a-42db10af91c8, lk-2349d5a3-4bed-43b4-8dd3-3503a82ca511, lk-bb586471-9f62-4f3b-8ab5-074da5df6ac4, lk-bcd1f6c2-e794-4e39-b35f-8b5a9c8b30af, lk-c6834e3a-61be-4057-a229-c827b17f1b3e)

```text
d)
indien van toepassing, een beschrijving van de juiste wijze van onderhoud of gebruik die de fabrikant als voorwaarde stelt om voor reparatie in het kader van het plan van corrigerende maatregelen in aanmerking te komen, alsmede een uiteenzetting van de redenen om een dergelijke voorwaarde te stellen;
e)
een beschrijving van de procedure die door de voertuigeigenaar moet worden gevolgd om de non-conformiteit te laten corrigeren. Deze beschrijving behelst ook een datum met ingang waarvan de corrigerende maatregelen kunnen worden genomen, de geschatte tijd die de garage nodig heeft om de reparatie uit te voeren en de plaats waar dat kan gebeuren;
f)
een voorbeeld van de informatie die aan de voertuigeigenaar wordt verstrekt;
g)
een korte beschrijving van het systeem dat de fabrikant zal toepassen om een toereikende levering van onderdelen of systemen voor de uitvoering van de corrigerende maatregelen te waarborgen, met inbegrip van informatie over wanneer een toereikende levering van de voor de toepassing van de corrigerende maatregelen benodigde onderdelen, software of systemen beschikbaar zal zijn;
h)
een voorbeeld van alle instructies die moeten worden toegezonden aan degenen die de reparatie zullen moeten uitvoeren;
i)
een beschrijving van het effect van de voorgestelde corrigerende maatregelen op de emissies, het brandstofverbruik, het rijgedrag en de veiligheid van elk voertuigemissietype waarop het plan van corrigerende maatregelen betrekking heeft, vergezeld van gegevens en technische studies;
j)
indien het plan van corrigerende maatregelen een terugroepactie omvat, moet bij de typegoedkeuringsinstantie die goedkeuring verleent een beschrijving van de methode voor de registratie van de reparaties worden ingediend. Indien een label wordt gebruikt, moet daarvan een model worden overgelegd.
Voor de toepassing van punt d) mogen geen voorwaarden ten aanzien van het onderhoud of het gebruik worden gesteld indien er geen aantoonbaar verband bestaat met de non-conformiteit en de corrigerende maatregelen.
7.4. De reparatie moet snel worden uitgevoerd binnen een redelijke termijn na ontvangst voor reparatie door de fabrikant. Binnen 15 werkdagen na ontvangst van het voorgestelde plan van corrigerende maatregelen keurt de typegoedkeuringsinstantie die goedkeuring verleent het plan goed of vereist zij een nieuw plan overeenkomstig punt 7.5.
7.5. Indien de typegoedkeuringsinstantie die goedkeuring verleent het plan van corrigerende maatregelen niet goedkeurt, stelt de fabrikant binnen 20 dagen na kennisgeving van de beslissing van de typegoedkeuringsinstantie die goedkeuring verleent een nieuw plan op en dient hij dat in bij de typegoedkeuringsinstantie die goedkeuring verleent.
7.6. Indien de typegoedkeuringsinstantie die goedkeuring verleent het door de fabrikant ingediende tweede plan niet goedkeurt, neemt zij passende maatregelen overeenkomstig artikel 53 van Verordening (EU) 2018/858, waaronder, indien noodzakelijk, de intrekking van de typegoedkeuring.
7.7. De typegoedkeuringsinstantie die goedkeuring verleent, stelt alle lidstaten en de Commissie binnen 5 dagen in kennis van haar besluit inzake corrigerende maatregelen.
7.8. De corrigerende maatregelen zijn van toepassing op alle voertuigen in de ISC-familie (of andere door de fabrikant geïdentificeerde families overeenkomstig punt 6.2) waarvan het waarschijnlijk is dat zij door hetzelfde defect zijn getroffen. De typegoedkeuringsinstantie die goedkeuring verleent, beslist of het noodzakelijk is de typegoedkeuring te wijzigen.
```

### eu-regulation-2017-1151 p-d782bda559cfdca8470262e1 (cited by lk-0d7b10a7-36ed-4988-93a4-9f2215fb7a2c, lk-1f3a198e-2d97-46ba-939a-42db10af91c8, lk-bb586471-9f62-4f3b-8ab5-074da5df6ac4, lk-bcd1f6c2-e794-4e39-b35f-8b5a9c8b30af, lk-c6834e3a-61be-4057-a229-c827b17f1b3e)

```text
7.9. De fabrikant is verantwoordelijk voor de uitvoering van het goedgekeurde plan van corrigerende maatregelen in alle lidstaten en voor de registratie van elk teruggeroepen en gerepareerd voertuig en van de garage die de reparatie heeft uitgevoerd.
7.10. De fabrikant moet een kopie bijhouden van alle correspondentie met de consumenten van de betrokken voertuigen met betrekking tot het plan van corrigerende maatregelen. Ook moet hij gegevens over de terugroepcampagne bijhouden, waaronder het totale aantal getroffen voertuigen per lidstaat en het totale aantal reeds teruggeroepen voertuigen per lidstaat, alsook een toelichting van eventuele vertraging bij de toepassing van de corrigerende maatregelen. De fabrikant dient die gegevens over de terugroepcampagne elke twee maanden in bij de typegoedkeuringsinstantie die goedkeuring verleent, de typegoedkeuringsinstanties van elke lidstaat en de Commissie.
7.11. De lidstaten treffen maatregelen om ervoor te zorgen dat het goedgekeurde plan van corrigerende maatregelen binnen twee jaar op ten minste 90 % van de getroffen voertuigen die op hun grondgebied zijn ingeschreven, wordt toegepast.
7.12. De reparaties en modificaties of toevoegingen van nieuwe onderdelen worden vermeld op een certificaat dat aan de eigenaar van het voertuig verstrekt wordt, en waarop het nummer van het corrigerende plan wordt vermeld.
8. JAARLIJKS RAPPORT DOOR DE TYPEGOEDKEURINGSINSTANTIE DIE GOEDKEURING VERLEENT
Ten laatste op 31 maart van elk jaar maakt de typegoedkeuringsinstantie die goedkeuring verleent een verslag met de resultaten van alle afgeronde ISC-onderzoeken van het voorgaande jaar beschikbaar op een publiek toegankelijke website, zonder dat daarvoor kosten worden gerekend of dat de gebruiker zich moet identificeren of aanmelden. Indien sommige ISC-onderzoeken van het voorgaande jaar op die datum nog steeds open zijn, worden de resultaten ervan gepubliceerd zodra die onderzoeken zijn afgerond. Het verslag moet ten minste de in aanhangsel 4 opgenomen elementen bevatten.
Aanhangsel 1
Criteria voor de voertuigselectie en de beslissing over het niet-slagen van voertuigen
Het voertuigonderzoek wordt gebruikt om voertuigen in goede staat van onderhoud en gebruik te selecteren voor ISC-tests. Voertuigen die aan een of meer van onderstaande uitsluitingscriteria voldoen, worden uitgesloten van de tests of gerepareerd en dan geselecteerd.
Selectie van voertuigen voor de conformiteitscontrole van emissies tijdens het gebruik
Vertrouwelijk
Datum:
x
Naam van onderzoeker:
x
Plaats van de test:
x
Land van registratie (alleen EU-landen):
x
x = uitsluitingscriteria
```

### eu-regulation-2017-1151 p-95cb865d766fac8ff59cde14 (context by lk-0d7b10a7-36ed-4988-93a4-9f2215fb7a2c, lk-bb586471-9f62-4f3b-8ab5-074da5df6ac4, lk-bcd1f6c2-e794-4e39-b35f-8b5a9c8b30af, lk-c6834e3a-61be-4057-a229-c827b17f1b3e)

```text
X = gecontroleerd en gerapporteerd
Voertuigkenmerken
Nummer van de kentekenplaat:
x
x
Kilometerstand en ouderdom van het voertuig:
Het voertuig moet voldoen aan de regels inzake kilometerstand en ouderdom in artikel 9, anders kan het niet worden geselecteerd. De ouderdom van het voertuig wordt berekend vanaf de datum van eerste registratie.
x
Datum van eerste registratie:
x
VIN:
x
x
Emissieklasse en -kenmerk:
x
Land van registratie:
Het voertuig moet in de Unie zijn geregistreerd
x
x
VMS-transponder:
```

### eu-regulation-2017-1151 p-47d2d878fccf43b52b061c1f (cited by lk-155492b5-4a27-443e-aa7f-092a98fc7db2, lk-390d2473-978a-49b9-a981-983772ef4547)

```text
Aantal monsterreeksen (voor tests van type 1)
maximaal 100 000
1
100 001 tot en met 200 000
2
meer dan 200 000
3
Elke monsterreeks moet een voldoende aantal voertuigtypen omvatten om ervoor te zorgen dat ten minste 20 % van de totale registraties voor deze PEMS-familie in Europa in het voorgaande jaar wordt vertegenwoordigd. Indien dezelfde PEMS-familie wordt gedeeld door meerdere merken, moeten alle merken worden getest. Wanneer voor een familie meer dan één monsterreeks moet worden getest, moeten in de tweede en de derde monsterreeks voertuigen worden geselecteerd die worden gebruikt in andere omgevings- en of typische gebruiksomstandigheden dan de voertuigen die voor de eerste monsterreeks werden geselecteerd.
5.9. Gebruik van het elektronisch platform voor conformiteit tijdens het gebruik en toegang tot voor tests vereiste gegevens
De Commissie richt een elektronisch platform op ten behoeve van de uitwisseling van gegevens tussen fabrikanten en andere actoren enerzijds en de typegoedkeuringsinstantie die goedkeuring verleent anderzijds en van de beslissing of een monster is geslaagd of niet.
De fabrikant vult het pakket over testtransparantie in zoals bedoeld in artikel 5, lid 12, in het formaat dat is aangegeven in aanhangsel 5, tabellen 1 en 2, en in tabel 2 in dit punt, en dient het in bij de typegoedkeuringsinstantie die emissietypegoedkeuring verleent. Tabel 2 van aanhangsel 5 wordt gebruikt voor de selectie van voertuigen uit dezelfde familie voor tests, en biedt met tabel 1 van aanhangsel 5 voldoende informatie om de voertuigen te kunnen testen.
Zodra het in de eerste alinea vermelde elektronische platform beschikbaar is, uploadt de typegoedkeuringsinstantie die emissietypegoedkeuring verleent de informatie in de tabellen 1 en 2 van aanhangsel 5 op dit platform, binnen vijf werkdagen na ontvangst van die informatie.
Alle informatie in de tabellen 1 en 2 van aanhangsel 5 moet gratis en in elektronische vorm toegankelijk zijn voor het publiek.
De volgende informatie moet eveneens deel uitmaken van het pakket over testtransparantie en moet binnen vijf dagen na het verzoek van andere actoren kosteloos door de fabrikant worden verstrekt.
Tabel 2
Gevoelige informatie
ID
Bron
Beschrijving
1.
```

### eu-regulation-2017-1151 p-1a0e515ba4f8b872dffec72d (context by lk-155492b5-4a27-443e-aa7f-092a98fc7db2, lk-8c44e719-9197-4a2d-bfd0-9787256bc4ee, lk-f557bd19-bad5-4eab-85e9-b83314c77ad2)

```text
Speciale procedure voor de ombouw van voertuigen (van 4WD tot 2WD) voor tests op de dynamometer, indien beschikbaar
Zoals gedefinieerd in punt 2.4.2.4. van bijlage B6 bij VN-Reglement nr. 154
2.
Instructies voor de rollenbankmodus, indien beschikbaar
Hoe de rollenbankmodus kan worden geselecteerd op dezelfde wijze als tijdens de typegoedkeuringstests
3.
Tijdens de typegoedkeuringstest gebruikte uitrolmodus
Indien het voertuig over een uitrolmodus beschikt, instructies voor het selecteren van deze modus
4.
Ontladingsprocedure van de accu (OVC-HEV’s, PEV’s)
OEM-procedure voor ontlading van de batterij voor de preparatie van OVC-HEV’s voor de tests met ladingbehoud, en voor opladen van de batterij voor PEV’s
5.
Procedure voor het uitschakelen van alle hulpapparatuur
Indien gebruikt tijdens de typegoedkeuringstests
6.
Procedure voor het meten van stroom en spanning van alle REESS met behulp van externe uitrusting
Zoals gedefinieerd in aanhangsel 3 van bijlage B8 bij VN-Reglement nr. 154
Om de stroom en de spanning onafhankelijk van de aan boord van het voertuig beschikbare gegevens te meten, voorziet de OEM in een procedure, een beschrijving van de toegangspunten voor stroom en spanning en een lijst van instrumenten die worden gebruikt om stroom en spanning te meten tijdens de typegoedkeuring
5.10. Statistische procedure
5.10.1. Algemeen
```

### eu-regulation-2017-1151 p-e00877e1dc0a2e2eeded6063 (cited by lk-1f3a198e-2d97-46ba-939a-42db10af91c8, lk-2349d5a3-4bed-43b4-8dd3-3503a82ca511; excerpt; retrieve the complete passage with source.passages)

```text
[... 412 characters before]
chrijdt maar niet hoger is dan 1,3 maal die toepasselijke grenswaarde, beoordeelt de tester of dat voertuig voldoet aan de waarden in tabel 3. Niet-naleving van die waarden moet worden gemeld bij de typegoedkeuringsinstantie die goedkeuring verleent. Indien het voertuig niet aan die waarden voldoet, onderzoekt de typegoedkeuringsinstantie die goedkeuring verleent de reden daarvoor en neemt zij passende maatregelen ten aanzien van de fabrikant van het voltooide voertuig of het meerfasenvoertuig voor speciale doeleinden om de conformiteit te herstellen, waaronder de intrekking van de typegoedkeuring. Indien het voertuig aan de waarden in tabel 3 voldoet, wordt het voertuig voor de toepassing van punt 6.1 gemarkeerd voor de ISC-familie.
Indien het resultaat van de test meer dan 1,3 maal de toepasselijke grenswaarde bedraagt, wordt het voertuig voor de toepassing van punt 6.1 aangemerkt als niet-geslaagd voor de ISC-familie, maar niet als uitschieter voor de desbetreffende ISC-familie. Indien het voltooide voertuig of het meerfasenvoertuig voor speciale doeleinden niet aan de waarden in tabel 3 voldoet, wordt dit gemeld bij de typegoedkeuringsinstantie die goedkeuring verleent, die vervolgens onderzoek doet naar de reden daarvoor en passende maatregelen neemt ten aanzien van de fabrikant van het voltooide voertuig of het meerfasenvoertuig voor speciale doeleinden om de conformiteit te herstellen, waaronder de intrekking van de typegoedkeuring.
6. BEOORDELING VAN DE NALEVING
6.1. Binnen 10 werkdagen na het einde van de ISC-tests voor de in punt 5.10.5 bedoelde steekproef begint de typegoedkeuringsinstantie die goedkeuring verleent een gedetailleerd onderzoek met de fabrikant teneinde te bepalen of de ISC-familie (of een deel daarvan) voldoet aan de ISC-voorschriften en of corrigerende maatregelen vereist zijn. Voor meerfasenvoertuigen of voertuigen voor speciale doeleinden verricht de typegoedkeuringsinstantie die typegoedkeuring verleent eveneens gedetailleerde onderzoeken indien er ten minste drie defecte voertuigen met hetzelfde defect of vijf gemarkeerde voertuigen in de ISC-familie zijn geconstateerd, zoals vermeld in punt 5.10.6.
6.2. De typegoedkeuringsinstantie die goedkeuring verleent, zorgt ervoor dat er voldoende middelen beschikbaar zijn om de kosten van de nalevingsbeoordeling te dekken. Onverminderd de nationale wetgeving worden de vergoedingen van die kosten door de typegoedkeuringsinstantie die goedkeuring verleent in rekening gebracht aan de fabrikant. Dergelijke vergoedingen moeten alle tests en audits dekken die nodig zijn voor het voltooien van de beoordeling van de naleving.
6.3. Op verzoek van de fabrikant kan de typegoedkeuringsinstantie die goedkeuring verleent het onderzoek uitbreiden naar voertuigen van dezelfde fabrikant die al in het verkeer zijn en tot andere ISC-families behoren, maar waarvan het waarschijnlijk is dat zij dezelfde defecten vertonen.
6.4. Het gedetailleerde onderzoek mag niet langer dan 60 werkdagen duren vanaf het begin van het onderzoek door de typegoedkeuringsinstantie die goedkeuring verleent. De typegoedkeuringsinstantie die goedkeuring verleent kan aanvullende ISC-tests verrichten, om te bepalen waarom voertuigen tijdens de oorspronkelijke ISC-tests niet zijn geslaagd. De aanvullende tests moeten worden uitgevoerd onder vergelijkbare omstandigheden als die van de oorspronkelijke niet-geslaagde ISC-tests.
Op verzoek van de typegoedkeuringsinstantie die goedkeuring verleent, verstrekt de fabrikant aanvullende informatie, waaruit met name blijkt wat de mogelijke oorzaken van de negatieve resultaten zijn, welke delen van de familie getroffen kunnen zijn, of andere families getroffen kunnen zijn, of, in voorkomend geval, waarom het probleem dat tijdens de oorspronkelijke ISC-tests het negatieve resultaat heeft veroorzaakt, geen verband houdt met de conformiteit tijdens het gebruik. De fabrikant wordt de mogelijkheid geboden om aan te tonen dat aan de bepalingen inzake de conformiteit tijdens het gebruik is voldaan.
6.5. Binnen de in punt 6.4 vastgestelde termijn neemt de typegoedkeuringsinstantie die typegoedkeuring verleent een besluit over de naleving of niet-naleving. In geval van niet-naleving stelt de typegoedkeuringsinstantie die typegoedkeuring verleent corrigerende maatregelen voor de ISC-familie vast overeenkomstig punt 7. Zij stelt de fabrikant daarvan in kennis.
7. CORRIGERENDE MAATREGELEN
7.1. Binnen 45 werkdagen na het in punt 6.5 bedoelde besluit over de naleving of niet-naleving stelt de fabrikant een plan van corrigerende maatregelen op en dient hij d
[... 1416 characters after]
```

### eu-regulation-2017-1151 p-b52c59f7e5de0d41b1662ff6 (context by lk-2349d5a3-4bed-43b4-8dd3-3503a82ca511, lk-89722657-4cd7-41e7-9e03-3d078b810da7)

```text
—
er zijn twee negatieve oordelen met gematigde uitschieters;
—
er is een negatief oordeel met een extreme uitschieters.
Indien geen oordeel wordt bereikt, blijft de statistische procedure open en worden er verdere resultaten in opgenomen totdat er een oordeel is bereikt of totdat de procedure wordt gesloten overeenkomstig punt 5.10.1.
Figuur 2
Oordeelschema voor de statistische procedure voor voertuigen die zijn gebaseerd op met ingang van 1 januari 2020 goedgekeurde typen (ONB. staat voor onbepaald).
Figuur 2.a
Oordeelschema voor de statistische procedure voor tot 31 december 2019 goedgekeurde voertuigtypen (ONB. staat voor onbepaald).
5.10.6. ISC voor voltooide voertuigen en meerfasenvoertuigen voor speciale doeleinden
De fabrikant van het basisvoertuig bepaalt de toegestane waarden voor de in tabel 3 vermelde parameters. De toegestane parameterwaarden voor elke familie worden geregistreerd in het inlichtingenformulier van de emissietypegoedkeuring (zie bijlage I, aanhangsel 3) en in transparantielijst 1 van aanhangsel 5. Het is de fabrikant in de laatste fase alleen toegestaan om de emissiewaarden van het basisvoertuig te gebruiken indien het voltooide voertuig binnen de toegestane parameterwaarden blijft. Voor elk uiteindelijk voertuig worden de parameterwaarden geregistreerd in het conformiteitscertificaat.
Tabel 3
Toegestane parameterwaarden voor het gebruik van de basisvoertuigemissiewaarden voor meerfasenvoertuigen en meerfasenvoertuigen voor speciale doeleinden.
Parameterwaarden
Toegestane waarden van – tot
Feitelijke massa van het uiteindelijke voertuig (in kg)
Technisch toelaatbare maximummassa van het uiteindelijke voertuig in beladen toestand (in kg)
Frontale oppervlak van het uiteindelijke voertuig (in cm2)
Rolweerstand (kg/t)
Uitstekende frontale oppervlak van de luchtinlaat van de grille aan de voorkant (in cm2)
```

### eu-regulation-2017-1151 p-e58ba2a6f092cfb9e72bb4a7 (cited by lk-89722657-4cd7-41e7-9e03-3d078b810da7, lk-8c44e719-9197-4a2d-bfd0-9787256bc4ee, lk-f557bd19-bad5-4eab-85e9-b83314c77ad2; excerpt; retrieve the complete passage with source.passages)

```text
De controle van de conformiteit tijdens het gebruik wordt gebaseerd op een statistische methode aan de hand van de algemene beginselen van sequentiële bemonstering voor keuring op basis van eigenschappen. De minimale steekproefgrootte voor een positief resultaat is drie voertuigen, en de maximale cumulatieve steekproefgrootte is tien voertuigen voor de test van type 1 en type 1a.
Voor de tests van type 4 en type 6 kan een vereenvoudigde methode worden gebruikt, waarbij de steekproef bestaat uit drie voertuigen, waarbij een negatief resultaat inhoudt dat alle drie de voertuigen niet voor de test slagen en een positief resultaat dat alle drie de voertuigen wel voor de test slagen. In gevallen waarin twee van de drie voertuigen al dan niet voor de test zijn geslaagd, kan de typegoedkeuringsinstantie beslissen of zij verdere tests verricht, of dat zij overgaat tot de nalevingsbeoordeling overeenkomstig punt 6.1.
De testresultaten mogen niet met verslechteringsfactoren worden vermenigvuldigd.
Voor voertuigen waarvoor in punt 48.2 van het conformiteitscertificaat zoals beschreven in bijlage VIII bij Verordening (EU) 2020/683 maximale RDE-waarden zijn aangegeven die lager zijn dan de emissiegrenswaarden in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007, moet de conformiteit worden gecontroleerd met die aangegeven maximale RDE-waarden. Indien blijkt dat het monster niet voldoet aan de aangegeven maximale RDE-waarden, moet de typegoedkeuringsinstantie die goedkeuring verleent van de fabrikant corrigerende maatregelen vereisen.
Voorafgaand aan de uitvoering van de eerste ISC-test stellen de fabrikant, of andere actoren, de typegoedkeuringsinstantie die goedkeuring verleent in kennis van het voornemen om test voor de conformiteit tijdens het gebruik van een bepaalde voertuigfamilie uit te voeren. Na die kennisgeving opent de typegoedkeuringsinstantie die goedkeuring verleent een nieuwe statistische folder voor de verwerking van de resultaten voor elke relevante combinatie van de volgende parameters voor die specifieke partij/dat collectief van partijen: voertuigfamilie, emissietesttype en verontreinigende stof. Voor elke relevante combinatie van die parameters wordt een aparte statistische procedure geopend.
De typegoedkeuringsinstantie die goedkeuring verleent, neemt alleen de door de desbetreffende partij ingediende resultaten op in elke statistische folder. De typegoedkeuringsinstantie die goedkeuring verleent, houdt een register bij van het aantal verrichte tests, het aantal geslaagde en niet geslaagde tests en gegevens die noodzakelijk zijn voor de ondersteuning van de statistische procedure.
Hoewel er tegelijkertijd meer dan één open statistische procedure mag lopen voor een bepaalde combinatie van testtype en voertuigfamilie, mag een partij slechts aan één open statistische procedure testresultaten verstrekken voor een bepaalde combinatie van testtype en voertuigfamilie. Elke test wordt eenmalig gerapporteerd en alle tests (geldig, ongeldig, positief/negatief resultaat, enz.) moeten worden gerapporteerd.
Elke statistische ISC-procedure blijft open tot er een resultaat is bereikt in de vorm van een positief of negatief oordeel voor een steekproef overeenkomstig punt 5.10.5. Indien er echter geen resultaat is bereikt binnen 12 maanden na de opening van een statistische folder, sluit de typegoedkeuringsinstantie die goedkeuring verleent de statistische folder, tenzij zij besluit om de tests voor die statistische folder binnen de daaropvolgende zes maanden te voltooien.
De hierboven beschreven functies worden rechtstreeks in het elektronische platform uitgevoerd zodra de relevante functies beschikbaar zijn.
5.10.2. Bundelen van ISC-resultaten
De testresultaten van andere actoren kunnen worden gebundeld voor een gemeenschappelijke statistische procedure. Voor het samenbundelen van testresultaten is schriftelijke toestemming vereist van alle betrokken partijen die testresultaten verstrekken voor de bundeling van resultaten, en de typegoedkeuringsinstanties, en het elektronische platform waar beschikbaar, moeten voorafgaand aan het begin van de tests van het samenbundelen van de resultaten in kennis worden gesteld. Een van de partijen wordt als leider van de bundeling aangewezen en is verantwoordelijk voor de gegevensrapportage en de communicatie met de typegoedkeuringsinstantie die typegoedkeuring verleent.
5.10.3. Positief oordeel/Negatief oordeel/Ongeldig testresultaat voor één test
Het resultaat van een ISC-emissietest wordt als „positief” voor een of meer verontreinigende stoffen beschouwd wanneer het emissieresultaat gelijk is aan of lager is dan de emissiegrenswaarde die voor dat testtype is vastgesteld in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007.
Het resultaat van een ISC-emissietest wordt als „negatief” voor een of meer verontreinigende stoffen beschouwd wanneer het emissieresultaat hoger is dan de overeenkomstige emissiegrenswaarde voor dat testtype. Bij elk negatief testresultaat neemt de statistische teller voor „f” 
[... 1205 characters after]
```

### eu-regulation-2017-1151 p-0374ceced96da71a5290af8e (cited by lk-89722657-4cd7-41e7-9e03-3d078b810da7, lk-8c44e719-9197-4a2d-bfd0-9787256bc4ee, lk-f557bd19-bad5-4eab-85e9-b83314c77ad2)

```text
Een emissietestresultaat wordt beschouwd als een lichte uitschieter indien het resultaat groter is dan de toepasselijke emissiegrenswaarde maar kleiner is dan 1,3 maal de toepasselijke emissiegrenswaarde. De aanwezigheid van een lichte uitschieter telt alleen mee in het aantal negatieve resultaten in punt 5.10.5.
Een emissietestresultaat wordt beschouwd als een gematigde uitschieter indien het resultaat gelijk is aan of groter is dan 1,3 maal de toepasselijke emissiegrenswaarde. Indien er twee van dergelijke uitschieters in een steekproef aanwezig zijn, wordt een negatief oordeel geveld.
Een emissietestresultaat wordt beschouwd als een extreme uitschieter indien het resultaat gelijk is aan of groter is dan 2,5 maal de toepasselijke emissiegrenswaarde. Indien er één van dergelijke uitschieters in een steekproef aanwezig is, wordt een negatief oordeel geveld. In dat geval wordt het nummer van de kentekenplaat van het voertuig meegedeeld aan de fabrikant en aan de typegoedkeuringsinstantie die goedkeuring verleent. Voertuigeigenaren worden voorafgaand aan de tests van deze mogelijkheid op de hoogte gebracht.
5.10.5. Positief/negatief oordeel voor een steekproef
In het kader van een negatief/positief oordeel over de steekproef is „p” de teller van positieve (geslaagde) resultaten en „f” de teller van negatieve (niet-geslaagde) resultaten. Bij elk positief testresultaat neemt de teller „p” met 1 toe en bij elk negatief testresultaat neemt de teller „f” met 1 toe voor de desbetreffende open statistische procedure.
Nadat zij de geldige emissietestresultaten van een open instantie in de statistische procedure heeft opgenomen, verricht de typegoedkeuringsinstantie het volgende:
—
de cumulatieve steekproefgrootte „n” voor die instantie actualiseren om het totale aantal geldige emissietests dat in de statistische procedure is opgenomen, te weerspiegelen;
—
na een evaluatie van de resultaten, de teller van positieve resultaten „p” en de teller van negatieve resultaten „f” actualiseren;
—
het aantal extreme en gematigde uitschieters in de streekproef berekenen overeenkomstig punt 5.10.4;
—
volgens onderstaande procedure controleren of een oordeel is bereikt.
Het oordeel hangt af van de cumulatieve steekproefgrootte „n”, de tellers „p” en „f” voor positieve en negatieve resultaten en het aantal gematigde en/of extreme uitschieters in de steekproef. Voor het positieve of negatieve oordeel over een ISC-monster gebruikt de typegoedkeuringsinstantie die goedkeuring verleent het schema in figuur 2 voor voertuigen die zijn gebaseerd op met ingang van 1 januari 2020 goedgekeurde typen, en het schema in figuur 2.a voor voertuigen die zijn gebaseerd op tot en met 31 december 2019 goedgekeurde typen. De schema’s geven aan welke oordelen moeten worden geveld voor een bepaalde cumulatieve steekproefgrootte „n” en de teller „f” voor negatieve resultaten.
Voor een statistische procedure voor een bepaalde combinatie van voertuigenfamilie, emissietesttype en verontreinigende stof zijn twee oordelen mogelijk:
De steekproef is geslaagd wanneer het toepasselijke schema in figuur 2 of figuur 2.a een positief resultaat aangeeft voor de huidige cumulatieve steekproefgrootte „n” en de teller „f” van negatieve resultaten;
De steekproef is niet geslaagd wanneer voor een bepaalde cumulatieve steekproefgrootte n ten minste een van de volgende voorwaarden is vervuld:
—
het toepasselijke schema in figuur 2 of figuur 2.a geeft een negatief oordeel aan voor de huidige cumulatieve steekproefgrootte „n” en de teller „f” van negatieve resultaten;
```

### eu-regulation-2017-1151 p-32f1957a2b8bb5fb1b66459d (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e102)

```text
afmetingen en vorm;
h)
thermische beveiliging;
▼M5
i)
vereist reagens (indien van toepassing);
▼B
9)
„monofuelvoertuig” : voertuig dat ontworpen is om in de eerste plaats op één type brandstof rijden;
▼M5
10)
„monofuelvoertuig op gas” : monofuelvoertuig dat in de eerste plaats op lpg, aardgas/biomethaan of waterstof rijdt, maar dat ook een benzinetank mag hebben voor noodgevallen of alleen voor het starten van de motor, op voorwaarde dat de inhoud van deze tank niet meer dan 15 l bedraagt;
11)
„bifuelvoertuig” : voertuig met twee afzonderlijke brandstofopslagsystemen dat volgens het ontwerp meestal in de eerste plaats op slechts één brandstof tegelijkertijd rijdt;
▼M3
12)
„bifuelvoertuig op gas” : bifuelvoertuig met als twee brandstoffen benzine (benzinemodus) en hetzij lpg, hetzij aardgas/biomethaan, hetzij waterstof;
▼B
13)
„flexfuelvoertuig” : voertuig met één brandstofopslagsysteem dat op verschillende mengsels van twee of meer brandstoffen kan rijden;
```

### eu-regulation-2017-1151 p-f8d61ee6c98e226edc5dbc1d (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e102)

```text
14)
„flexfuelvoertuig op ethanol” : flexfuelvoertuig dat zowel op benzine als op een mengsel van benzine en ethanol met maximaal 85 % ethanol (E85) kan rijden;
15)
„flexfuelvoertuig op biodiesel” : flexfuelvoertuig dat zowel op minerale diesel als op een mengsel van minerale diesel en biodiesel kan rijden;
16)
„hybride elektrisch voertuig” (HEV) : een hybride voertuig waarbij een van de energieomzetters voor de aandrijving een elektrische machine is;
▼M5
17)
„in goede staat van onderhoud en gebruik” : betekent, in verband met een testvoertuig, dat het voertuig voldoet aan de criteria voor aanvaarding van een geselecteerd voertuig, zoals vastgesteld in aanhangsel 1 van bijlage II;
▼B
18)
„systeem voor emissiebeheersing” : in verband met het OBD-systeem, het elektronische motormanagement en alle emissiegerelateerde onderdelen van het uitlaat- en het verdampingssysteem die ingangssignalen leveren aan of uitgangssignalen ontvangen van het motormanagement;
19)
„storingsindicator” (MI) : optische of akoestische indicator die de bestuurder van het voertuig duidelijk op de hoogte brengt van een storing in een van de emissiegerelateerde onderdelen die op het OBD-systeem zijn aangesloten, of in het OBD-systeem zelf;
▼M5
20)
„storing” : een fout in een emissiegerelateerd onderdeel of systeem die ertoe kan leiden dat de emissies de drempelwaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154 overschrijden of een situatie waarin het OBD-systeem niet aan de fundamentele bewakingsvoorschriften van bijlage C5 bij VN-Reglement nr. 154 kan voldoen;
▼B
21)
„secundaire lucht” : lucht die door middel van een pomp, aanzuigklep of ander systeem in het uitlaatsysteem wordt gebracht en die de oxidatie van koolwaterstoffen en CO in de uitlaatgasstroom moet bevorderen;
```

### eu-regulation-2017-1151 p-d0747c2c4a81aae742ca7182 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e102)

```text
▼M5
22)
„rijcyclus” : in verband met OBD-systemen van voertuigen, contact aan, een rijmodus waarin een eventuele storing aan het licht zou komen, en contact uit;
▼M5 —————
▼M5
23 bis)
„derde” : een derde die voldoet aan de voorschriften van Uitvoeringsverordening (EU) 2022/163 van de Commissie ( 3 );
▼B
24)
„gebrek” : betekent, in verband met het OBD-systeem, dat een of twee afzonderlijke onderdelen of systemen die worden bewaakt, tijdelijke of permanente bedrijfskenmerken vertonen die afbreuk doen aan de voor het overige doelmatige OBD-bewaking van die onderdelen of systemen, of niet aan alle andere nader beschreven voorschriften voor OBD-systemen voldoen;
▼M5
25)
„verslechterde vervangingsvoorziening voor verontreinigingsbeheersing” : een voorziening voor verontreinigingsbeheersing zoals gedefinieerd in artikel 3, punt 11, van Verordening (EG) nr. 715/2007, die in zulke mate verouderd of kunstmatig verslechterd is dat zij aan de voorschriften van punt 1 van aanhangsel 1 van bijlage C4 bij VN-Reglement nr. 154 voldoet;
▼B
26)
„OBD-informatie van het voertuig” : informatie met betrekking tot een boorddiagnosesysteem voor een elektronisch systeem in het voertuig;
27)
„reagens” : elk ander product dan brandstof dat aan boord van het voertuig is opgeslagen en op vraag van het systeem voor emissiebeheersing aan het uitlaatgasnabehandelingssysteem wordt verstrekt;
28)
„massa in rijklare toestand” : de massa van het voertuig met de brandstoftank(s) gevuld tot ten minste 90 % van zijn (hun) inhoud, met inbegrip van de massa van de bestuurder, brandstof en vloeistoffen, voorzien van de standaarduitrusting volgens de specificaties van de fabrikant en, wanneer het voertuig daarmee is uitgerust, de massa van de carrosserie, de cabine, de koppelinrichting, het (de) reservewiel(en) en het gereedschap;
```

### eu-regulation-2017-1151 p-3f496516555d31698927bc3f (context by lk-b19c3a84-527e-4e31-bf65-1408eac20003)

```text
De momentane CO2-emissies die worden berekend overeenkomstig aanhangsel 7 worden geïntegreerd met behulp van een methode met een voortschrijdend gemiddeldenvenster, gebaseerd op de CO2-referentiemassa.
Het gebruik van de CO2-massa wordt geïllustreerd in figuur A8/2. Het berekeningsprincipe is als volgt: de afstandsspecifieke CO2-massa-emissies van de RDE worden niet berekend voor de volledige gegevensreeks, maar voor subreeksen van de volledige gegevensreeks. De lengte van deze subreeksen wordt zo bepaald dat zij altijd overeenkomt met dezelfde fractie CO2-massa die wordt uitgestoten door het voertuig tijdens de toepasselijke WLTC-test (in voorkomend geval nadat alle nodige correcties, bv. ATCT, zijn toegepast). De berekeningen van de voortschrijdende gemiddelden worden uitgevoerd met een tijdsinterval Δt dat overeenstemt met de gegevensbemonsteringsfrequentie. Die subreeksen die worden gebruikt om de CO2-emissies op de weg en de gemiddelde snelheid van het voertuig te berekenen worden in de volgende punten „gemiddeldenvensters” genoemd. De in dit punt beschreven berekening moet worden gebruikt vanaf het eerste gegevenspunt (vooruit), zoals te zien in figuur A8/1.
De volgende gegevens worden niet in aanmerking genomen bij de berekening van de CO2-massa, de afstand en de gemiddelde voertuigsnelheid in elk gemiddeldenvenster:
de periodieke controle van de instrumenten en/of na controles van het nulpuntsverloop;
grondsnelheid van het voertuig < 1 km/h.
De berekening begint wanneer de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is en omvat perioden waarin wordt gereden, maar geen CO2 wordt uitgestoten en waarin de grondsnelheid van het voertuig hoger dan of gelijk aan 1 km/h is.
De massa-emissies MCO2,j worden bepaald door de overeenkomstig aanhangsel 7 berekende momentane emissies te integreren in g/s.
Figuur A8/1
Voertuigsnelheid als functie van de tijd — Gemiddelde voertuigemissies als functie van de tijd, vanaf het eerste gemiddeldenvenster
Figuur A8/2
Definitie van op CO2-massa gebaseerde gemiddeldenvensters
De duur (t 2,j – t 1,j ) van het je gemiddeldenvenster wordt berekend met de formule:
M CO2 (t 2,j ) – M CO2 (t 1,j ) ≥ M CO2,ref
Waarbij:
M CO 2(t i,j ) de CO2-massa is, gemeten tussen de start van de test en tijdstip t i,j , [g];
M CO2,ref de CO2-referentiemassa is (de helft van de gedurende de toepasselijke WLTC-test door het voertuig uitgestoten CO2-massa).
Tijdens de typegoedkeuring worden de CO2-waarden van de WLTP-test van het individuele voertuig, die zijn verkregen in overeenstemming met VN-Reglement nr. 154, met inbegrip van alle nodige correcties, als CO2-referentiewaarde genomen.
Voor ISC-tests of markttoezichttests wordt de CO2-referentiemassa verkregen van het certificaat van overeenstemming ( 29 ) voor het individuele voertuig. Voor OVC-HEV-voertuigen wordt de waarde verkregen van de WLTP-test met ladingbehoud.
t 2,j zodanig wordt gekozen dat:
M CO 2 (t 2,j – Δt) – M CO 2 (t 1,j ) < M CO2,ref ≤ M CO 2 (t 2,j ) – M CO 2 (t 1,j )
```

### eu-regulation-2017-1151 p-07d5cbb764c6d236a2ad40c3 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac20003)

```text
Daarbij is Δt de gegevensbemonsteringsperiode.
De CO2-massa’s
in de vensters worden berekend door de overeenkomstig aanhangsel 7 berekende momentane emissies te integreren.
3.2. Berekening van vensterparameters
—
De volgende gegevens moeten worden berekend voor elk venster dat is vastgesteld overeenkomstig punt 3.1: de voor de afstand specifieke CO2-emissies MCO2,d,j;
—
de gemiddelde voertuigsnelheid
4. EVALUATIE VAN DE VENSTERS
4.1. Inleiding
De dynamische referentieomstandigheden van het testvoertuig worden gebaseerd op de CO2-emissies van het voertuig en de gemiddelde snelheid gemeten tijdens de typegoedkeuring bij de WLTP-test en aangeduid als „karakteristieke CO2-curve van het voertuig”.
4.2.
Referentiepunten voor karakteristieke CO2-curve
Tijdens de typegoedkeuring worden de waarden ontleend aan de CO2-waarden tijdens de WLTP-test van het individuele voertuig, die zijn verkregen in overeenstemming met VN-Reglement nr. 154, met inbegrip van alle nodige correcties.
Voor ISC-tests of markttoezichttests worden de afstandsspecifieke CO2-emissies waarmee in dit punt rekening moet worden gehouden om de referentiecurve te bepalen, verkregen van het certificaat van overeenstemming voor het individuele voertuig.
De referentiepunten P1, P2 en P3 die vereist zijn om de karakteristieke CO2-curve vast te stellen, worden als volgt vastgesteld:
4.2.1.
Punt P1
(gemiddelde snelheid van de lagesnelheidsfase van de WLTP-cyclus)
= CO2-emissies van het voertuig gedurende de lagesnelheidsfase van de WLTP-test [g/km]
```

### eu-regulation-2017-1151 p-96104057898c0ef9f9e2b0b1 (context by lk-b19c3a84-527e-4e31-bf65-1408eac20003)

```text
4.2.2.
Punt P2
(gemiddelde snelheid van de hogesnelheidsfase van de WLTP-cyclus)
= CO2-emissies van het voertuig gedurende de hogesnelheidsfase van de WLTP-test [g/km]
4.2.3.
Punt P3
(gemiddelde snelheid van de fase „extra hoog toerental” van de WLTP-cyclus)
= CO2-emissies van het voertuig gedurende de extra-hogesnelheidsfase van de WLTP-test [g/km]
4.3.
Definitie karakteristieke CO2-curve
Met behulp van de in punt 4.2 gedefinieerde referentiepunten worden de emissies van de karakteristieke CO2-curve berekend als een functie van de gemiddelde snelheid met gebruikmaking van twee lineaire secties (P1, P2) en (P2, P3). Sectie (P2, P3) is beperkt tot 145 km/h op de as „voertuigsnelheid”. De karakteristieke curve wordt gedefinieerd door de volgende formules:
Voor sectie (P 1,P 2:
waarbij:
en:
Voor sectie (P 2,P 3:
waarbij:
en:
Figuur A8/3
Karakteristieke CO2-curve van het voertuig en toleranties voor ICE-voertuigen en NOVC-HEV’s
Figuur A8/4:
```

### eu-regulation-2017-1151 p-1e31a668af46d98e77d58ff2 (context by lk-bf213273-5c0e-4e42-af44-5f37b0830789)

```text
Artikel 9
▼M5
Conformiteit tijdens het gebruik
1.
Maatregelen om de conformiteit tijdens het gebruik te garanderen van voertuigen waarvoor typegoedkeuring is verleend krachtens deze verordening, worden genomen overeenkomstig de in artikel 31 van Verordening (EU) 2018/858, bijlage IV bij Verordening (EU) 2018/858 en bijlage II bij deze verordening bedoelde regelingen inzake de overeenstemming van de productie.
▼M3
2.
Met de controles van de conformiteit tijdens het gebruik kan worden bevestigd dat de uitlaat- en verdampingsemissies in reële rijomstandigheden tijdens de normale levensduur van de voertuigen effectief worden beperkt.
3.
De conformiteit tijdens het gebruik wordt overeenkomstig aanhangsel 1 van bijlage II gecontroleerd bij voertuigen in goede staat van onderhoud en gebruik, tussen het moment waarop het voertuig 15 000 km heeft afgelegd of, als dat later is, zes maanden oud is en het moment waarop het 100 000 km heeft afgelegd of, als dat eerder is, 5 jaar oud is. De conformiteit tijdens het gebruik betreffende verdampingsemissies wordt overeenkomstig aanhangsel 1 van bijlage II gecontroleerd bij voertuigen in goede staat van onderhoud en gebruik, tussen het moment waarop het voertuig 30 000 km heeft afgelegd of, als dat later is, twaalf maanden oud is en het moment waarop het 100 000 km heeft afgelegd of, als dat eerder is, 5 jaar oud is.
De voorschriften voor de controles van de conformiteit tijdens het gebruik zijn van toepassing tot vijf jaar nadat het laatste conformiteitscertificaat of het laatste individuele goedkeuringscertificaat is verleend voor voertuigen van die familie voor conformiteit tijdens het gebruik.
4.
De controles van de conformiteit tijdens het gebruik zijn niet verplicht als er binnen de familie voor conformiteit tijdens het gebruik in het voorgaande jaar in de Unie minder dan voertuigen zijn verkocht. ►M5 Voor die families verstrekt de fabrikant de goedkeuringsinstantie een verslag van alle emissiegerelateerde garantieclaims en relevante reparaties zoals beschreven in punt 4 van bijlage II. ◄ Dergelijke families voor conformiteit tijdens het gebruik kunnen toch worden geselecteerd voor tests overeenkomstig bijlage II.
▼M5
5.
De fabrikant en de verlenende typegoedkeuringsinstantie verrichten controles tijdens het gebruik overeenkomstig bijlage II. Andere typegoedkeuringsinstanties, technische diensten, de Commissie en derden kunnen delen van de controles tijdens het gebruik verrichten overeenkomstig bijlage II. De gegevens die nodig zijn om dergelijke controles te verrichten, zijn geregeld bij Uitvoeringsverordening 2022/163 van de Commissie ( 6 ) en bijlage II bij deze verordening.
▼M3
6.
De verlenende goedkeuringsinstantie besluit, na de naleving te hebben beoordeeld, of een familie al dan niet voldoet aan de bepalingen betreffende de conformiteit tijdens het gebruik en keurt het plan van corrigerende maatregelen goed dat de fabrikant overeenkomstig bijlage II heeft voorgelegd.
▼M5
```

### eu-regulation-2017-1151 p-9094039314552eed4facbce4 (cited by lk-bf213273-5c0e-4e42-af44-5f37b0830789)

```text
7.
Indien een typegoedkeuringsinstantie, een technische dienst, de Commissie of een derde heeft vastgesteld dat een familie voor conformiteit tijdens het gebruik bij de controle van de conformiteit tijdens het gebruik wordt afgekeurd, stelt zij de verlenende typegoedkeuringsinstantie daarvan onverwijld in kennis overeenkomstig artikel 54, lid 1, van Verordening (EU) 2018/858.
Na die kennisgeving deelt de verlenende goedkeuringsinstantie, met inachtneming van het bepaalde in artikel 54, lid 5, van Verordening (EU) 2018/858, de fabrikant mee dat een familie voor conformiteit tijdens het gebruik bij de controles van de conformiteit tijdens het gebruik is afgekeurd en dat de procedures van de punten 6 en 7 van bijlage II moeten worden gevolgd.
Als de verlenende goedkeuringsinstantie vaststelt dat geen overeenstemming kan worden bereikt met een typegoedkeuringsinstantie die heeft vastgesteld dat een familie voor conformiteit tijdens het gebruik bij de controles van de conformiteit tijdens het gebruik is afgekeurd, wordt de procedure van artikel 54, lid 5, van Verordening (EU) 2018/858 ingeleid.
8.
In aanvulling op de leden 1 tot en met 7 zijn de volgende voorschriften van toepassing op voertuigen waarvoor typegoedkeuring overeenkomstig bijlage II wordt verleend.
a)
In het geval van voertuigen die voor meerfasetypegoedkeuring, zoals gedefinieerd in artikel 3, punt 8, van Verordening (EU) 2018/858, ter beschikking worden gesteld, wordt de conformiteit tijdens het gebruik gecontroleerd overeenkomstig de bepalingen voor meerfasegoedkeuring in punt 5.10.6 van bijlage II bij deze verordening;
b)
Dit artikel is niet van toepassing op lijkwagens zoals gespecificeerd in aanhangsel 1 van deel III van bijlage II bij Verordening (EU) 2018/858, gepantserde voertuigen zoals gedefinieerd in aanhangsel 2 van deel III van bijlage II bij Verordening (EU) 2018/858 en voor rolstoelen toegankelijke voertuigen zoals gedefinieerd in aanhangsel 3 van deel III van bijlage II bij Verordening (EU) 2018/858. Van alle andere voertuigen voor speciale doeleinden, zoals gedefinieerd in aanhangsel 4 van deel III van bijlage II bij Verordening (EU) 2018/858, wordt de conformiteit tijdens het gebruik gecontroleerd overeenkomstig de voorschriften voor meerfasetypegoedkeuring in bijlage II bij deze verordening.
▼B
```

### eu-regulation-2017-1151 p-3f69d238df85eeb07a2f6540 (context by lk-bf213273-5c0e-4e42-af44-5f37b0830789)

```text
Artikel 10
Voorzieningen voor verontreinigingsbeheersing
▼M5
1.
De fabrikant ziet erop toe dat voor vervangingsvoorzieningen voor verontreinigingsbeheersing die bestemd zijn om te worden gemonteerd op voertuigen met EG-typegoedkeuring die binnen het toepassingsgebied van Verordening (EG) nr. 715/2007 vallen, EG-typegoedkeuring wordt verleend als technische eenheid in de zin van artikel 10, lid 2, van Richtlijn 2007/46/EG, overeenkomstig de artikelen 12 en 13 van en bijlage XIII bij deze verordening.
Katalysatoren en deeltjesfilters worden voor de toepassing van deze verordening als voorzieningen voor verontreinigingsbeheersing beschouwd.
Aan de relevante voorschriften wordt geacht te zijn voldaan indien de vervangingsvoorzieningen voor verontreinigingsbeheersing zijn goedgekeurd krachtens VN/ECE-Reglement nr. 103 ( 7 ).
▼B
2.
Originele vervangingsvoorzieningen voor verontreinigingsbeheersing van het type dat onder punt 2.3 van het addendum bij aanhangsel 4 van bijlage I valt die bestemd zijn voor montage op een voertuig waarnaar in het desbetreffende typegoedkeuringsdocument wordt verwezen, hoeven niet in overeenstemming te zijn met bijlage XIII, op voorwaarde dat zij aan de voorschriften van de punten 2.1 en 2.2 van die bijlage voldoen.
3.
De fabrikant zorgt ervoor dat op de originele voorzieningen voor verontreinigingsbeheersing identificatiemerktekens zijn aangebracht.
4.
De in lid 3 bedoelde identificatiemerktekens omvatten het volgende:
a)
de naam of het handelsmerk van de voertuig- of motorfabrikant;
b)
het merk en het identificatienummer van het originele systeem voor verontreinigingsbeheersing, zoals aangegeven in de in bijlage I, aanhangsel 3, punt 3.2.12.2 bedoelde informatie.
```

