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
  "seconds": 8.0,
  "detail": "run by the remote factory executor at 188db5b8b1583c4389ee0ed095fa7843f45e8a08"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.2,
  "detail": "run by the remote factory executor at 188db5b8b1583c4389ee0ed095fa7843f45e8a08"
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

### eu-regulation-2017-1151 p-638c1b53e52a90a2ae077d32 (cited by lk-0a91a450-b6e8-47d1-92d3-5112195c3a01, lk-0a91a450-b6e8-47d1-92d3-5112195c3a02, lk-0a91a450-b6e8-47d1-92d3-5112195c3a03, lk-0a91a450-b6e8-47d1-92d3-5112195c3a04, lk-0a91a450-b6e8-47d1-92d3-5112195c3a05)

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

### eu-regulation-2017-1151 p-35b7f3ce7e71d09285ef19f6 (context by lk-0a91a450-b6e8-47d1-92d3-5112195c3a02, lk-0a91a450-b6e8-47d1-92d3-5112195c3a03, lk-0a91a450-b6e8-47d1-92d3-5112195c3a04, lk-0a91a450-b6e8-47d1-92d3-5112195c3a05, lk-155492b5-4a27-443e-aa7f-092a98fc7db2)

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

### eu-regulation-2017-1151 p-7d09f4dc2a5c8fd29d7878eb (cited by lk-0d7b10a7-36ed-4988-93a4-9f2215fb7a2c, lk-1f3a198e-2d97-46ba-939a-42db10af91c8)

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

### eu-regulation-2017-1151 p-d782bda559cfdca8470262e1 (cited by lk-0d7b10a7-36ed-4988-93a4-9f2215fb7a2c, lk-1f3a198e-2d97-46ba-939a-42db10af91c8)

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

### eu-regulation-2017-1151 p-95cb865d766fac8ff59cde14 (context by lk-0d7b10a7-36ed-4988-93a4-9f2215fb7a2c)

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

### eu-regulation-2017-1151 p-47d2d878fccf43b52b061c1f (cited by lk-155492b5-4a27-443e-aa7f-092a98fc7db2)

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

### eu-regulation-2017-1151 p-1a0e515ba4f8b872dffec72d (context by lk-155492b5-4a27-443e-aa7f-092a98fc7db2)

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

### eu-regulation-2017-1151 p-e00877e1dc0a2e2eeded6063 (context by lk-1f3a198e-2d97-46ba-939a-42db10af91c8; excerpt; retrieve the complete passage with source.passages)

```text
Indien een voltooid voertuig of een meerfasenvoertuig voor speciale doeleinden wordt getest en het resultaat van de test lager is dan de toepasselijke emissiegrenswaarde, wordt het voertuig beschouwd als geslaagd voor de ISC-familie voor de toepassing van punt 5.10.3.
Indien het resultaat van de test van een voltooid voertuig of een meerfasenvoertuig voor speciale doeleinden de toepasselijke grenswaarde overschrijdt maar niet hoger is dan 1,3 maal die toepasselijke grenswaarde, beoordeelt de tester of dat voertuig voldoet aan de waarden in tabel 3. Niet-naleving van die waarden moet worden gemeld bij de typegoedkeuringsinstantie die goedkeuring verleent. Indien het voertuig niet aan die waarden voldoet, onderzoekt de typegoedkeuringsinstantie die goedkeuring verleent de reden daarvoor en neemt zij passende maatregelen ten aanzien van de fabrikant van het voltooide voertuig of het meerfasenvoertuig voor speciale doeleinden om de conformiteit te herstellen, waaronder de intrekking van de typegoedkeuring. Indien het voertuig aan de waarden in tabel 3 voldoet, wordt het voertuig voor de toepassing van punt 6.1 gemarkeerd voor de ISC-familie.
Indien het resultaat van de test meer dan 1,3 maal de toepasselijke grenswaarde bedraagt, wordt het voertuig voor de toepassing van punt 6.1 aangemerkt als niet-geslaagd voor de ISC-familie, maar niet als uitschieter voor de desbetreffende ISC-familie. Indien het voltooide voertuig of het meerfasenvoertuig voor speciale doeleinden niet aan de waarden in tabel 3 voldoet, wordt dit gemeld bij de typegoedkeuringsinstantie die goedkeuring verleent, die vervolgens onderzoek doet naar de reden daarvoor en passende maatregelen neemt ten aanzien van de fabrikant van het voltooide voertuig of het meerfasenvoertuig voor speciale doeleinden om de conformiteit te herstellen, waaronder de intrekking van de typegoedkeuring.
6. BEOORDELING VAN DE NALEVING
6.1. Binnen 10 werkdagen na het einde van de ISC-tests voor de in punt 5.10.5 bedoelde steekproef begint de typegoedkeuringsinstantie die goedkeuring verleent een gedetailleerd onderzoek met de fabrikant teneinde te bepalen of de ISC-familie (of een deel daarvan) voldoet aan de ISC-voorschriften en of corrigerende maatregelen vereist zijn. Voor meerfasenvoertuigen of voertuigen voor speciale doeleinden verricht de typegoedkeuringsinstantie die typegoedkeuring verleent eveneens gedetailleerde onderzoeken indien er ten minste drie defecte voertuigen met hetzelfde defect of vijf gemarkeerde voertuigen in de ISC-familie zijn geconstateerd, zoals vermeld in punt 5.10.6.
6.2. De typegoedkeuringsinstantie die goedkeuring verleent, zorgt ervoor dat er voldoende middelen beschikbaar zijn om de kosten van de nalevingsbeoordeling te dekken. Onverminderd de nationale wetgeving worden de vergoedingen van die kosten door de typegoedkeuringsinstantie die goedkeuring verleent in rekening gebracht aan de fabrikant. Dergelijke vergoedingen moeten alle tests en audits dekken die nodig zijn voor het voltooien van de beoordeling van de naleving.
6.3. Op verzoek van de fabrikant kan de typegoedkeuringsinstantie die goedkeuring verleent het onderzoek uitbreiden naar voertuigen van dezelfde fabrikant die al in het verkeer zijn en tot andere ISC-families behoren, maar waarvan het waarschijnlijk is dat zij dezelfde defecten vertonen.
6.4. Het gedetailleerde onderzoek mag niet langer dan 60 werkdagen duren vanaf het begin van het onderzoek door de typegoedkeuringsinstantie die goedkeuring verleent. De typegoedkeuringsinstantie die goedkeuring verleent kan aanvullende ISC-tests verrichten, om te bepalen waarom voertuigen tijdens de oorspronkelijke ISC-tests niet zijn geslaagd. De aanvullende tests moeten worden uitgevoerd onder vergelijkbare omstandigheden als die van de oorspronkelijke niet-geslaagde ISC-tests.
Op verzoek van de typegoedkeuringsinstantie die goedkeuring verleent, verstrekt de fabrikant aanvullende informatie, waaruit met name blijkt wat de mogelijke oorzaken van de negatieve resultaten zijn, welke delen van de familie getroffen kunnen zijn, of andere families getroffen kunnen zijn, of, in voorkomend geval, waarom het probleem dat tijdens de oorspronkelijke ISC-tests het negatieve resultaat heeft veroorzaakt, geen verband houdt met de conformiteit tijdens het gebruik. De fabrikant wordt de mogelijkheid geboden om aan te tonen dat aan de bepalingen inzake de conformiteit tijdens het gebruik is voldaan.
6.5. Binnen de in punt 6.4 vastgestelde termijn neemt de typegoedkeuringsinstantie die typegoedkeuring verleent een besluit over de naleving of niet-naleving. In geval van niet-naleving stelt de typegoedkeuringsinstantie die typegoedkeuring verleent corrigerende maatregelen voor de ISC-familie vast overeenkomstig punt 7. Zij stelt de fabrikant daarvan in kennis.
7. CORRIGERENDE MAATREGELEN
7.1. Binnen 45 werkdagen na het in punt 6.5 bedoelde besluit over de naleving of niet-naleving stelt de fabrikant een plan van corrigerende maatregelen op en dient hij dat in bij de typegoedkeuringsinstantie die goedkeuring verleent. Die termijn kan met maximaal 30 werkdagen worden verlengd indien de fabrikant bij de typegoedkeuringsinstantie die goedkeuring verleent, aantoont dat hij meer tijd nodig heeft om het geval van niet-naleving te onderzoeken.
7.2. De door de typegoedkeuringsinstantie die goedkeuring verleent opgelegde corrigerende maatregelen moeten degelijk opgezette en noodzakelijke tests omvatten op onderdelen en voertuigen teneinde de effectiviteit en duurzaamheid van de corrigerende maatregelen aan te tonen.
7.3. De fabrikant moet het plan van corrigerende maatregelen een unieke identificatienaam of een uniek identificatienummer toekennen. Het plan van corrigerende maatregelen moet ten minste het volgende omvatten:
a)
een beschrijving van elk voertuigemissietype waarop het plan van corrigerende maatregelen betrekking heeft;
b)
een beschrijving van de specifieke modificaties, aanpassingen, reparaties, correcties, bijstellingen of an
[... 421 more characters]
```

