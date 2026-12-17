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
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 41d6192caf668b87d2aef58d8a2210aed1e79879"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 41d6192caf668b87d2aef58d8a2210aed1e79879"
 }
]
```

## lk-0a91a450-b6e8-47d1-92d3-5112195c3a08

- inputSha256: `5c33c8cf553595ace7e344a03a25486a947620c53837863e6d776f3fc503a8b3`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b65c88b5df0cda91f6e03bf9 (context), eu-regulation-2017-1151/p-5f0c71ff457eb4d2346831d9 (cited), eu-regulation-2017-1151/p-2cc73947faef92d9f29eb6a6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0a91a450-b6e8-47d1-92d3-5112195c3a08","kind":"reference","title":"Regulation 2017/1151 Annex IIIA: declared maximum RDE values","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5f0c71ff457eb4d2346831d9","quote":"„aangegeven maximale RDE-waarden”: de emissiewaarden, die noodzakelijkerwijs lager moeten zijn dan de toepasselijke emissiegrenswaarden, facultatief door de fabrikant kunnen worden aangegeven en worden gebruikt om de naleving van lagere emissiegrenswaarde te controleren."}],"actor":{"text":"Vehicle manufacturer and conformity assessor.","evidenceIds":["e1"]},"action":{"text":"Distinguish optional declared maximum RDE values from applicable emission limits; declared values are lower and are used to verify compliance with lower limits.","evidenceIds":["e1"]},"limitations":["Annex IIIA point 2.1.2. Definition only; apply operative requirements separately. No automatic Belgian LEZ classification or roadworthiness determination.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50001

- inputSha256: `2bb481e8a248f2cddf523913f79e61a5142229616e8ef6400fff3694af61fcb5`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-9f970190d49df625b4eed39b (context), eu-regulation-2017-1151/p-bfb7bd7b9db390fcfc587000 (cited), eu-regulation-2017-1151/p-59ac53fac59dc328dc806d49 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50001","kind":"exception","title":"Grouping vehicle emissions types into PEMS families","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-bfb7bd7b9db390fcfc587000","quote":"De voertuigfabrikant mag verschillende voertuigemissietypen samenvoegen om een “PEMS-testfamilie” te vormen overeenkomstig de voorschriften van punt 3.3.1 van dit aanhangsel, die moet worden gevalideerd overeenkomstig de voorschriften van punt 3.4."}],"actor":{"text":"Vehicle manufacturer","evidenceIds":["e1"]},"action":{"text":"May group different emissions types into a PEMS test family instead of testing every emissions type individually, subject to family and validation criteria.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50002

- inputSha256: `b0a423ac79f381488a580bf67d6cc50ac13e1361312e0ec19b40eac7a6e427e6`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-59ac53fac59dc328dc806d49 (context), eu-regulation-2017-1151/p-5d3f93e55ca218ebc993f6c3 (cited), eu-regulation-2017-1151/p-b703a4b47eb1701577798303 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50002","kind":"obligation","title":"Validation of extended PEMS test families","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-5d3f93e55ca218ebc993f6c3","quote":"Een bestaande PEMS-testfamilie mag worden uitgebreid door toevoeging van nieuwe voertuigemissietypen. De uitgebreide PEMS-testfamilie en de validatie ervan moeten ook aan de voorschriften van de punten 3.3 en 3.4 voldoen. Hiervoor kunnen PEMS-tests van meer voertuigen nodig zijn om de uitgebreide PEMS-testfamilie te valideren overeenkomstig punt 3.4."}],"actor":{"text":"Vehicle manufacturer extending a PEMS test family","evidenceIds":["e1"]},"action":{"text":"Ensure expanded family and validation comply with points 3.3 and 3.4; additional PEMS vehicle tests may be needed.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50003

- inputSha256: `90fc71f1c37e4164066b2375a103678868471205ab9e65ab99ce9ef98c90a097`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5d3f93e55ca218ebc993f6c3 (context), eu-regulation-2017-1151/p-b703a4b47eb1701577798303 (cited), eu-regulation-2017-1151/p-a44bd7bddf9c83d7b440f6ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50003","kind":"obligation","title":"Representative vehicle for PEMS family validation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b703a4b47eb1701577798303","quote":"De voertuigfabrikant stelt de typegoedkeuringsinstantie een representatief voertuig van de PEMS-testfamilie ter beschikking. Het voertuig wordt onderworpen aan een PEMS-test die wordt verricht door een technische dienst om aan te tonen dat het representatieve voertuig voldoet aan de voorschriften van deze bijlage."}],"actor":{"text":"Vehicle manufacturer and technical service","evidenceIds":["e1"]},"action":{"text":"Make a representative family vehicle available to the approval authority and have it tested by a technical service to demonstrate compliance.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6a1eae84-117c-4aeb-a773-3d507bf50004

- inputSha256: `a2e9ff2715653e2d0734a6155e57c7787622d5a73458c2867e102dd9fce93751`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-5d3f93e55ca218ebc993f6c3 (context), eu-regulation-2017-1151/p-b703a4b47eb1701577798303 (cited), eu-regulation-2017-1151/p-a44bd7bddf9c83d7b440f6ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6a1eae84-117c-4aeb-a773-3d507bf50004","kind":"obligation","title":"Selection and documentation of additional PEMS vehicles","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b703a4b47eb1701577798303","quote":"De typegoedkeuringsinstantie kiest bijkomende voertuigen overeenkomstig de voorschriften van punt 3.4.3 voor PEMS-tests die worden verricht door een technische dienst om aan te tonen dat de gekozen voertuigen voldoen aan de voorschriften van deze bijlage. De technische criteria voor de keuze van een bijkomend voertuig overeenkomstig punt 3.4.3 worden geregistreerd samen met de testresultaten."}],"actor":{"text":"Type approval authority and technical service","evidenceIds":["e1"]},"action":{"text":"Select additional vehicles in accordance with point 3.4.3 for technical-service testing and record the selection criteria with test results.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Manufacturer, approval or testing provision, not a direct routine duty for a construction company operating a vehicle. Verify exact annex, authentic amendments, scope, referenced tables, procedures and transitional provisions.","Research only; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6ac863fc-875e-4e72-a1c9-30ca9e48000b

- inputSha256: `a81166f8e01b0b29234734b5be2422e8ec7967dd44a0e8fae50cb094e1327fc9`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-087b5777ebbd67a9ef9eb17a (context), eu-regulation-2017-1151/p-adf506ba81d24b0a035b9945 (cited), eu-regulation-2017-1151/p-297dc6cb4c43de65e2e27423 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6ac863fc-875e-4e72-a1c9-30ca9e48000b","kind":"obligation","title":"Public access to RDE type-approval information","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-adf506ba81d24b0a035b9945","quote":"De fabrikant zorgt ervoor dat de in punt 7.7.2.2.1 vermelde informatie kosteloos beschikbaar is op een openbaar toegankelijke website waarbij de gebruiker zich niet hoeft te identificeren of registreren. De fabrikant stelt de Commissie en de typegoedkeuringsinstanties in kennis van het adres van de website."}],"actor":{"text":"Vehicle manufacturer","evidenceIds":["e1"]},"action":{"text":"Make information specified in point 7.7.2.2.1 freely available on a publicly accessible website without identification or registration and notify the Commission and type approval authorities of the website address.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0001

- inputSha256: `31b88de2c3af6b3eb8f08829753d714a5b7a572546fa2b4a6ad3d43b0ec1a26d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b703a4b47eb1701577798303 (context), eu-regulation-2017-1151/p-a44bd7bddf9c83d7b440f6ad (cited), eu-regulation-2017-1151/p-ba7e0e48265d3d28b05a742d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0001","kind":"obligation","title":"PEMS family driven axle coverage","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a44bd7bddf9c83d7b440f6ad","quote":"Voor de test wordt ten minste één voertuig voor elke configuratie van aangedreven assen gekozen indien dergelijke voertuigen tot de PEMS-testfamilie behoren."}],"actor":{"text":"Vehicle manufacturer and approval test selection","evidenceIds":["e1"]},"action":{"text":"Select at least one vehicle for each driven-axle configuration represented in the PEMS test family.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0002

- inputSha256: `ba8657d5771c4211820c6373d72fba6256a0ad20b68b348dcbffea2fc2e37212`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b703a4b47eb1701577798303 (context), eu-regulation-2017-1151/p-a44bd7bddf9c83d7b440f6ad (cited), eu-regulation-2017-1151/p-ba7e0e48265d3d28b05a742d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0002","kind":"obligation","title":"PEMS family warm-start test","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a44bd7bddf9c83d7b440f6ad","quote":"Ten minste één voertuig in de PEMS-testfamilie moet worden getest met een warme start."}],"actor":{"text":"PEMS family test selection","evidenceIds":["e1"]},"action":{"text":"Test at least one vehicle in the PEMS test family with a warm start.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0003

- inputSha256: `2fb15956cced3a7366073746e699a618e3e8fb2d3b41a69e18e802c5a0ee0068`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a44bd7bddf9c83d7b440f6ad (context), eu-regulation-2017-1151/p-ba7e0e48265d3d28b05a742d (cited), eu-regulation-2017-1151/p-08a12801b0401fb0fc0d79a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0003","kind":"obligation","title":"PEMS test family description submission","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-ba7e0e48265d3d28b05a742d","quote":"De voertuigfabrikant geeft een volledige beschrijving van de PEMS-testfamilie, die de technische criteria als beschreven in punt 3.3.1.2 omvat, en dient deze in bij de typegoedkeuringsinstantie."}],"actor":{"text":"Vehicle manufacturer","evidenceIds":["e1"]},"action":{"text":"Submit a complete description of the PEMS test family including the technical criteria in point 3.3.1.2 to the type approval authority.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0004

- inputSha256: `b6d2a7a79e73a445985d91c309f55d70ae73eef3d79e45e8ac028ad63cc6958e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a44bd7bddf9c83d7b440f6ad (context), eu-regulation-2017-1151/p-ba7e0e48265d3d28b05a742d (cited), eu-regulation-2017-1151/p-08a12801b0401fb0fc0d79a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0004","kind":"obligation","title":"PEMS family approval inventory","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-ba7e0e48265d3d28b05a742d","quote":"De typegoedkeuringsinstantie en de voertuigfabrikant houden op basis van emissietypegoedkeuringsnummers een lijst bij van voertuigemissietypen die deel uitmaken van een PEMS-testfamilie. Voor elk emissietype moeten ook alle overeenkomstige combinaties van voertuigtypegoedkeuringsnummers, typen, varianten en uitvoeringen zoals omschreven in de delen 0.10 en 0.2 van het EG-conformiteitscertificaat van het voertuig worden verstrekt."}],"actor":{"text":"Vehicle manufacturer and type approval authority","evidenceIds":["e1"]},"action":{"text":"Maintain a list of vehicle emissions types belonging to a PEMS test family based on emissions type approval numbers and supply corresponding combinations of approval numbers, types, variants and versions.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test, calibration or certificate provisions, not a direct routine duty for construction-company fleet operators. Verify authentic current law, applicable vehicle categories, precise annex, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e107

- inputSha256: `da4f9dd292c6a2f542cbf6db0978f38d9cfcc0e8ffd9237de07699594627148a`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-c00f0f8b5b1752291a78121a (context), eu-regulation-2017-1151/p-bdf17718585285035a3e3f53 (cited), eu-regulation-2017-1151/p-e1e9dcb427c56e27e5053c97 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e107","kind":"obligation","title":"Regulation 2017/1151 Article 3: validated PEMS test family","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-bdf17718585285035a3e3f53","quote":"Een typegoedkeuring krachtens Verordening (EG) nr. 715/2007 mag slechts worden afgegeven indien het voertuig deel uitmaakt van een gevalideerde PEMS-testfamilie overeenkomstig punt 3.3 van bijlage IIIA."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-bdf17718585285035a3e3f53","quote":"De voorschriften van bijlage IIIA zijn niet van toepassing op krachtens Verordening (EG) nr. 715/2007 aan zeer kleine fabrikanten met betrekking tot emissies verleende typegoedkeuringen."}],"actor":{"text":"Type-approval authority assessing a covered vehicle type.","evidenceIds":["e1"]},"action":{"text":"Require membership in a validated PEMS test family under Annex IIIA point 3.3, subject to applicable scope exceptions.","evidenceIds":["e1"]},"exceptions":[{"text":"Annex IIIA does not apply to the specified emissions approvals granted to very small manufacturers.","evidenceIds":["e2"]}],"limitations":["Article 3(11). Read the entire provision, applicable amendments, manufacturer definition and other approval conditions; no general exemption from all emissions rules.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba02

- inputSha256: `76ab2a8ecb4c7dd2dba26f405e7fe554b171ea87e220e0f9fbfd847f2bcfba1e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-277c3a2a972ad1e8480da581 (context), eu-regulation-2017-1151/p-9f970190d49df625b4eed39b (cited), eu-regulation-2017-1151/p-bfb7bd7b9db390fcfc587000 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba02","kind":"obligation","title":"RDE limits and manufacturer certificate","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-9f970190d49df625b4eed39b","quote":"Voor voertuigtypen waarvoor typegoedkeuring is verleend overeenkomstig deze bijlage mogen de volgens deze bijlage berekende definitieve RDE-emissieresultaten in eender welke in overeenstemming met de voorschriften van deze bijlage verrichte RDE-test niet hoger zijn dan eender welke van de relevante Euro 6-emissiegrenswaarden in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007. De fabrikant bevestigt de naleving van deze verordening door het invullen van het in aanhangsel 12 vermelde RDE-certificaat."}],"actor":{"text":"Manufacturer of vehicle types approved under the RDE annex","evidenceIds":["e1"]},"action":{"text":"Ensure final RDE results do not exceed relevant Euro 6 emission limits in Regulation 715/2007 Annex I Table 2 and certify compliance using Appendix 12.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval or laboratory procedure, not a routine construction fleet obligation. Verify precise annex, tables, vehicle category, cited instruments, exceptions, transitional measures and authentic publications before applying.","No final applicability or effective period established; not executable. Empty claim arrays are not proof that no conditions or exceptions exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-b65c88b5df0cda91f6e03bf9 (context by lk-0a91a450-b6e8-47d1-92d3-5112195c3a08)

```text
—
boorddiagnose („On-Board Diagnostics”)
PEMS
—
draagbaar emissiemeetsysteem („Portable Emissions Measurement System”)
RPA
—
relatieve positieve versnelling („Relative Positive Acceleration”)
SEE
—
standaardfout van de schatting („Standard Error of Estimate”)
THC:
—
totaal aan koolwaterstoffen („Total HydroCarbons”)
VIN
—
voertuigidentificatienummer
WLTC
—
wereldwijd geharmoniseerde testcyclus voor lichte voertuigen („Worldwide Harmonised Light vehicles Test Cycle”)
```

### eu-regulation-2017-1151 p-5f0c71ff457eb4d2346831d9 (cited by lk-0a91a450-b6e8-47d1-92d3-5112195c3a08)

```text
2. DEFINITIES
2.1.
Voor de toepassing van deze bijlage wordt met betrekking tot algemene zaken verstaan onder:
2.1.1.
„voertuigtype met betrekking tot de emissies onder reële rijomstandigheden”: een groep voertuigen die niet van elkaar verschillen wat de criteria voor het vormen van een „PEMS-testfamilie”, zoals gedefinieerd in punt 3.3.1;
2.1.2.
„aangegeven maximale RDE-waarden”: de emissiewaarden, die noodzakelijkerwijs lager moeten zijn dan de toepasselijke emissiegrenswaarden, facultatief door de fabrikant kunnen worden aangegeven en worden gebruikt om de naleving van lagere emissiegrenswaarde te controleren.
2.2.
Voor de toepassing van deze bijlage wordt met betrekking tot testapparatuur verstaan onder:
2.2.1.
„nauwkeurigheid”: het verschil tussen een gemeten waarde en een tot een nationale of internationale norm traceerbare referentiewaarde; beschrijft de juistheid van een resultaat (figuur 1);
2.2.2.
„adapter”: in de context van deze bijlage mechanische onderdelen die het mogelijk maken om het voertuig aan te sluiten op een gangbare of gestandaardiseerde connector van een meetinstrument;
2.2.3.
„analysator”: een meetinstrument dat geen deel uitmaakt van het voertuig, maar is geïnstalleerd om de concentratie of de hoeveelheid verontreinigende gassen of deeltjes te bepalen;
2.2.4.
„Kalibratie”: het proces waarbij de respons van een meetsysteem zo wordt ingesteld dat de output ervan overeenstemt met een reeks referentiesignalen.
2.2.5.
„kalibratiegas”: een gasmengsel dat wordt gebruikt om gasanalysatoren te kalibreren;
2.2.6.
```

### eu-regulation-2017-1151 p-2cc73947faef92d9f29eb6a6 (context by lk-0a91a450-b6e8-47d1-92d3-5112195c3a08)

```text
„reactietijd”: het tijdverschil tussen de verandering van het op het referentiepunt te meten bestanddeel en een systeemrespons van 10 % van de eindwaarde (t10), waarbij de bemonsteringssonde het referentiepunt is (figuur 2);
2.2.7.
„volledige schaal”: het volledige bereik van een analysator, debietmeetinstrument of sensor zoals aangegeven door de fabrikant of het hoogste bereik dat wordt gebruikt voor de specifieke test;
2.2.8.
„koolwaterstofresponsfactor” van een bepaalde soort koolwaterstof: de verhouding tussen de afgelezen waarde van een vlamionisatiedetector (FID) en de concentratie van de desbetreffende soort koolwaterstof in de referentiegascilinder, uitgedrukt als ppmC1;
2.2.9.
„groot onderhoud”: de aanpassing, reparatie of vervanging van een onderdeel of module waardoor de nauwkeurigheid van een meting kan worden beïnvloed;
2.2.10.
„ruis”: twee keer het kwadratisch gemiddelde van tien standaardafwijkingen, elk berekend aan de hand van de nulresponsen gemeten bij een constante frequentie van een meervoud van 1,0 Hz voor de duur van 30 seconden;
2.2.11.
„andere koolwaterstoffen dan methaan” (NMHC): de totale koolwaterstoffen (THC) met uitzondering van methaan (CH4);
2.2.12.
„precisie”: de mate waarin herhaalde metingen onder onveranderde omstandigheden dezelfde resultaten opleveren (figuur 1);
2.2.13.
„afgelezen waarde”: de numerieke waarde die wordt weergegeven door een analysator, debietmeetinstrument, sensor of ander meetinstrument dat wordt gebruikt bij metingen van emissies van voertuigen;
2.2.14.
„referentiewaarde”: een tot een nationale norm traceerbare waarde (figuur 1);
2.2.15.
„responstijd” (t90): tijdverschil tussen de verandering van het te meten bestanddeel op het referentiepunt en een systeemrespons van 90 % van de eindwaarde (t90) met de bemonsteringssonde als referentiepunt, waarbij de verandering van het gemeten bestanddeel ten minste 60 % van het volledige schaalbereik (FS) bedraagt en in minder dan 0,1 s plaatsvindt. De systeemresponstijd bestaat uit de reactietijd tot aan het systeem en de stijgtijd van het systeem zoals afgebeeld in figuur 2;
2.2.16.
```

### eu-regulation-2017-1151 p-9f970190d49df625b4eed39b (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50001, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba02)

```text
hetzij wanneer de verbrandingsmotor voor het laatst wordt gestopt;
—
het voertuig stopt en de snelheid is lager dan of gelijk aan 1 km/h voor OVC-HEV’s en NOVC-HEV’s die de test beëindigen met een uitgeschakelde verbrandingsmotor;
Figuur 5
Definitie einde test
2.6.7.
„validering van het PEMS”: het proces ter beoordeling op een rollenbank van de correcte installatie en werking binnen de opgegeven nauwkeurigheidsgrenzen van een draagbaar emissiemeetsysteem en de juistheid van de uitlaatgasmassadebietmetingen die zijn verkregen met een of meer niet-traceerbare uitlaatgasmassadebietmeters of berekend aan de hand van sensoren of ECU-signalen.
3. ALGEMENE VOORSCHRIFTEN
3.1. Nalevingsvoorschriften
Voor voertuigtypen waarvoor typegoedkeuring is verleend overeenkomstig deze bijlage mogen de volgens deze bijlage berekende definitieve RDE-emissieresultaten in eender welke in overeenstemming met de voorschriften van deze bijlage verrichte RDE-test niet hoger zijn dan eender welke van de relevante Euro 6-emissiegrenswaarden in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007. De fabrikant bevestigt de naleving van deze verordening door het invullen van het in aanhangsel 12 vermelde RDE-certificaat.
De fabrikant kan verklaren dat aan lagere emissiegrenswaarden wordt voldaan door hetzij voor NOX, hetzij voor PN, hetzij voor beide lagere waarden, de zogeheten „aangegeven maximale RDE-waarden”, aan te geven in het RDE-certificaat van de fabrikant in aanhangsel 12 en in het certificaat van overeenstemming van elk voertuig. Deze aangegeven maximale RDE-waarden worden gebruikt om te controleren of auto’s de voorschriften naleven waar van toepassing, bijvoorbeeld voor tests die worden verricht tijdens controles van de conformiteit tijdens het gebruik en het markttoezicht.
De RDE-prestaties worden aangetoond door de PEMS-testfamilie op de weg aan de nodige tests te onderwerpen met haar normale rijpatronen, onder normale omstandigheden en met een normale lading. De nodige tests moet representatief zijn voor voertuigen die worden gebruikt op hun echte routes en met hun normale lading. Aan de voorschriften inzake emissiegrenswaarden moet worden voldaan voor de stadscyclus en de volledige PEMS-rit.
De bij deze bijlage voorgeschreven RDE-tests vestigen een vermoeden van conformiteit. Het vermoeden van conformiteit kan opnieuw worden beoordeeld door aanvullende RDE-tests. De nalevingscontrole wordt verricht overeenkomstig de voorschriften voor de conformiteit tijdens het gebruik.
3.2. Facilitering van PEMS-tests
De lidstaten zorgen ervoor dat voertuigen met een PEMS kunnen worden getest op de openbare weg, met inachtneming van de procedures van hun eigen nationale recht en van de plaatselijke verkeerswetgeving en veiligheidsvoorschriften.
De fabrikanten zorgen ervoor dat voertuigen door met een PEMS kunnen worden getest Dit betekent onder meer:
a)
de uitlaatpijp zo bouwen dat bemonstering van de uitlaat wordt vergemakkelijkt, of geschikte adapters voor uitlaatpijpen beschikbaar stellen voor tests door de instanties;
b)
indien de bouw van de uitlaatpijp de bemonstering van de uitlaat niet vergemakkelijkt, bieden fabrikanten onafhankelijke partijen ook de mogelijkheid om adapters te kopen of te huren via hun netwerk voor reserveonderdelen of onderhoudsapparaten (bv. RMI-portaal), via erkende dealers of via een contactpunt op de vermelde openbaar toegankelijke website;
```

### eu-regulation-2017-1151 p-bfb7bd7b9db390fcfc587000 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50001, lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba02)

```text
c)
beschikbare richtsnoeren online aanbieden, zonder vereiste om zich te registreren of in te loggen, over hoe een PEMS op voertuigen kan worden aangesloten;
d)
toegang bieden tot ECU-signalen die relevant zijn voor deze bijlage, zoals vermeld in tabel A4/1 van aanhangsel 4; en
e)
de nodige administratieve regelingen treffen.
3.3. Keuze van voertuigen voor PEMS-tests
▼M6
PEMS-tests zijn niet verplicht voor elk “ voertuigtype wat emissies betreft ”. De voertuigfabrikant mag verschillende voertuigemissietypen samenvoegen om een “PEMS-testfamilie” te vormen overeenkomstig de voorschriften van punt 3.3.1 van dit aanhangsel, die moet worden gevalideerd overeenkomstig de voorschriften van punt 3.4.
▼M5
Symbolen, parameters en eenheden
N
—
aantal voertuigemissietypen
NT
—
minimumaantal voertuigemissietypen
PMRH
—
hoogste vermogen per gewichtseenheid van alle voertuigen in de PEMS-testfamilie
```

### eu-regulation-2017-1151 p-59ac53fac59dc328dc806d49 (context by lk-6a1eae84-117c-4aeb-a773-3d507bf50001, lk-6a1eae84-117c-4aeb-a773-3d507bf50002)

```text
PMRL
—
laagste vermogen per gewichtseenheid van alle voertuigen in de PEMS-testfamilie
V_eng_max
—
maximaal motorvolume van alle voertuigen in de PEMS-testfamilie
3.3.1. Samenstelling van een PEMS-testfamilie
Een PEMS-testfamilie bestaat uit afgewerkte voertuigen van een fabrikant met soortgelijke emissiekenmerken. Voertuigemissietypen kunnen slechts in een PEMS-testfamilie worden opgenomen voor zover de voertuigen in een PEMS-testfamilie identiek zijn wat betreft de kenmerken voor elk van de onderstaande administratieve en technische criteria.
3.3.1.1. Administratieve criteria
a)
De goedkeuringsinstantie die de emissietypegoedkeuring verleent overeenkomstig deze bijlage („instantie”).
b)
De fabrikant die de emissietypegoedkeuring overeenkomstig deze bijlage heeft ontvangen („fabrikant”).
3.3.1.2. Technische criteria
a)
Type aandrijving (bv. verbrandingsmotor, NOVC-HEV, OVC-HEV)
b)
Soort(en) brandstof(fen) (bv. benzine, diesel, lpg, aardgas). Bifuel- en flexfuelvoertuigen kunnen in één groep worden opgenomen met andere voertuigen waarmee zij één van de brandstofsoorten gemeen hebben.
c)
Verbrandingsproces (bv. tweetakt, viertakt)
```

### eu-regulation-2017-1151 p-5d3f93e55ca218ebc993f6c3 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50002, lk-6a1eae84-117c-4aeb-a773-3d507bf50003, lk-6a1eae84-117c-4aeb-a773-3d507bf50004)

```text
d)
Aantal cilinders
e)
Configuratie van het cilinderblok (bv. in lijn, in V, stervormig, horizontaal tegenover elkaar liggend)
f)
Cilinderinhoud
De voertuigfabrikant stelt een waarde vast voor V_eng_max (= maximale cilinderinhoud van alle voertuigen in de PEMS-testfamilie). De cilinderinhoud van de voertuigen in de PEMS-testfamilie mag niet meer dan –22 % van V_eng_max afwijken indien V_eng_max ≥ 1500 ccm en niet meer dan –32 % van V_eng_max indien V_eng_max < 1500 ccm.
g)
Type brandstoftoevoer (bv. indirecte, directe of gecombineerde inspuiting)
h)
Type koelsysteem (bv. lucht, water, olie)
i)
Aanzuigsysteem zoals natuurlijke aanzuiging, drukvulling, type drukvulling (bv. extern, enkele of meervoudige turbo, variabele geometrie)
j)
Typen en volgorde van uitlaatgasnabehandelingssystemen (bv. driewegkatalysator, oxidatiekatalysator, lean NOX-vanger, SCR, lean NOX-katalysator, deeltjesvanger)
k)
Uitlaatgasrecirculatie (met of zonder, intern/extern, gekoeld of niet-gekoeld, lage/hoge druk)
3.3.1.3. Uitbreiding van een PEMS-testfamilie
Een bestaande PEMS-testfamilie mag worden uitgebreid door toevoeging van nieuwe voertuigemissietypen. De uitgebreide PEMS-testfamilie en de validatie ervan moeten ook aan de voorschriften van de punten 3.3 en 3.4 voldoen. Hiervoor kunnen PEMS-tests van meer voertuigen nodig zijn om de uitgebreide PEMS-testfamilie te valideren overeenkomstig punt 3.4.
3.3.1.4. Definitie alternatieve PEMS-testfamilie
```

### eu-regulation-2017-1151 p-b703a4b47eb1701577798303 (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50002, lk-6a1eae84-117c-4aeb-a773-3d507bf50003, lk-6a1eae84-117c-4aeb-a773-3d507bf50004, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0001, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0002)

```text
Als alternatief voor de bepalingen van de punten 3.3.1.1 en 3.3.1.2 kan de voertuigfabrikant een PEMS-testfamilie definiëren die identiek is aan een enkel voertuigemissietype of een enkele WLTP IP-familie. In dat geval hoeft slechts één voertuig van de familie te worden getest, in een warme of koude test, dat de instantie naar eigen goeddunken mag kiezen, en hoeft de PEMS-testfamilie niet te worden gevalideerd zoals in punt 3.4.
3.4. Validering van een PEMS-testfamilie
3.4.1. Algemene voorschriften voor de validering van een PEMS-testfamilie
3.4.1.1. De voertuigfabrikant stelt de typegoedkeuringsinstantie een representatief voertuig van de PEMS-testfamilie ter beschikking. Het voertuig wordt onderworpen aan een PEMS-test die wordt verricht door een technische dienst om aan te tonen dat het representatieve voertuig voldoet aan de voorschriften van deze bijlage.
3.4.1.2. De typegoedkeuringsinstantie kiest bijkomende voertuigen overeenkomstig de voorschriften van punt 3.4.3 voor PEMS-tests die worden verricht door een technische dienst om aan te tonen dat de gekozen voertuigen voldoen aan de voorschriften van deze bijlage. De technische criteria voor de keuze van een bijkomend voertuig overeenkomstig punt 3.4.3 worden geregistreerd samen met de testresultaten.
3.4.1.3. Met toestemming van de typegoedkeuringsinstantie kan een PEMS-test door een andere exploitant ook worden verricht onder toezicht van een technische dienst, mits ten minste de in de punten 3.4.3.2 en 3.4.3.6 voorgeschreven voertuigtests en in totaal ten minste 50 % van de voorgeschreven PEMS-tests voor de validatie van de PEMS-testfamilie worden verricht door een technische dienst. In een dergelijk geval blijft de technische dienst verantwoordelijk voor de correcte uitvoering van alle PEMS-tests overeenkomstig de voorschriften van deze bijlage.
3.4.1.4. Het resultaat van een PEMS-test van een specifiek voertuig mag worden gebruikt voor de validatie van verschillende PEMS-testfamilies onder de volgende voorwaarden:
—
de voertuigen in alle te valideren PEMS-testfamilies worden goedgekeurd door één enkele autoriteit overeenkomstig deze bijlage en deze autoriteit stemt in met het gebruik van de PEMS-test van het voertuig in kwestie voor de validatie van verschillende PEMS-testfamilies;
—
elke te valideren PEMS-testfamilie omvat een voertuigemissietype dat het specifieke voertuig omvat.
3.4.2.
Voor elke validatie worden de geldende verantwoordelijkheden geacht te worden gedragen door de fabrikant van de voertuigen in de desbetreffende familie, ongeacht of deze fabrikant betrokken is geweest bij de PEMS-test van het specifieke voertuigemissietype.
3.4.3.
Keuze van voertuigen voor PEMS-tests bij de validering van een PEMS-testfamilie
Bij de keuze van voertuigen uit een PEMS-testfamilie moet ervoor worden gezorgd dat de volgende voor verontreinigende emissies relevante technische kenmerken door een PEMS-test worden bestreken. Eén specifiek voor de test gekozen voertuig kan representatief zijn voor verschillende technische kenmerken. Voor de validatie van een PEMS-testfamilie worden op de volgende wijze voertuigen voor de PEMS-tests gekozen:
3.4.3.1.
Voor elke brandstoffencombinatie (bv. benzine-lpg, benzine-aardgas, alleen benzine), waarop sommige voertuigen van de PEMS-testfamilie kunnen rijden, moet ten minste één voertuig dat op deze brandstoffencombinatie kan rijden, worden gekozen voor PEMS-tests.
3.4.3.2.
De fabrikant vermeldt een PMRH-waarde (= hoogste vermogen per gewichtseenheid van alle voertuigen in de PEMS-testfamilie) en een PMRL-waarde (= laagste vermogen per gewichtseenheid van alle voertuigen in de PEMS-testfamilie). Voor de tests wordt ten minste één voertuigconfiguratie die representatief is voor de gespecificeerde PMRH en één voertuigconfiguratie die representatief is voor de gespecificeerde PMRL van een PEMS-testfamilie gekozen. De vermogen-massaverhouding van een voertuig mag niet meer dan 5 % afwijken van de voorgeschreven waarde voor PMRH of PMRL, opdat het voertuig als representatief voor deze waarde wordt beschouwd.
```

### eu-regulation-2017-1151 p-a44bd7bddf9c83d7b440f6ad (cited by lk-6a1eae84-117c-4aeb-a773-3d507bf50003, lk-6a1eae84-117c-4aeb-a773-3d507bf50004, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0001, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0002, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0003, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0004)

```text
3.4.3.3.
Voor de tests wordt ten minste één voertuig voor elk in voertuigen van de PEMS-testfamilie toegepast transmissietype (bv. handgeschakeld, automatisch, DCT) gekozen.
3.4.3.4.
Voor de test wordt ten minste één voertuig voor elke configuratie van aangedreven assen gekozen indien dergelijke voertuigen tot de PEMS-testfamilie behoren.
3.4.3.5.
Voor elke in een voertuig van de PEMS-testfamilie voorkomende cilinderhoud wordt ten minste één representatief voertuig getest.
3.4.3.6.
Ten minste één voertuig in de PEMS-testfamilie moet worden getest met een warme start.
3.4.3.7.
Onverminderd het bepaalde in de punten 3.4.3.1 tot en met 3.4.3.6 wordt voor de test ten minste het volgende aantal voertuigemissietypen van een gegeven PEMS-testfamilie gekozen:
Aantal voertuigemissietypen in een PEMS-testfamilie (N)
Minimumaantal van voor PEMS-tests met koude start gekozen voertuigemissietypen (NT)
Minimumaantal van voor PEMS-tests met warme start gekozen voertuigemissietypen
1
1
1 (1)
van 2 tot en met 4
2
1
van 5 tot en met 7
```

### eu-regulation-2017-1151 p-087b5777ebbd67a9ef9eb17a (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000b)

```text
De geldigheid van de rit wordt als volgt in een procedure van drie stappen beoordeeld:
STAP A: de rit voldoet aan de algemene voorschriften, randvoorwaarden, voorschriften voor de rit en het bedrijf en de specificaties voor smeerolie, brandstof en reagentia zoals gedefinieerd in de delen 5 en 6 van aanhangsel 10;
STAP B: de rit voldoet aan de voorschriften van aanhangsel 9.
STAP C: de rit voldoet aan de voorschriften van aanhangsel 8.
De stappen van de procedure worden weergegeven in figuur 6.
Indien aan een of meer van bovenstaande voorschriften niet is voldaan, wordt de rit ongeldig verklaard.
Figuur 6
Beoordeling van de geldigheid van de rit — Schema (d.w.z. niet alle gegevens zijn opgenomen in de stappen in de figuur, zie de relevante aanhangsels voor die gegevens)
7.3.
Om de gegevensintegriteit te bewaren, is het niet toegestaan om gegevens van verschillende RDE-ritten te combineren in één gegevensreeks of om gegevens van een RDE-rit te wijzigen of te verwijderen, behalve in uitdrukkelijk in deze bijlage genoemde gevallen.
7.4.
De emissieresultaten worden berekend met behulp van de methoden beschreven in de aanhangsels 7 en 11. De emissieberekeningen worden gemaakt tussen het begin van de test en het einde van de test.
7.5.
De uitgebreide factor voor deze bijlage wordt ingesteld op 1.6. Als gedurende een bepaald tijdsinterval de omgevingsomstandigheden zijn uitgebreid in de zin van punt 5.1, worden voor het betrokken tijdsinterval de overeenkomstig aanhangsel 7 berekende verontreinigende emissies gedeeld door een uitbreidingsfactor. Deze bepaling is niet van toepassing op CO2-emissies.
7.6.
Emissies van verontreinigende gassen en deeltjesaantalemissies tijdens de koude start, zoals gedefinieerd in punt 2.6.1, moeten worden opgenomen in de normale beoordeling volgens de aanhangsels 7 en 11.
Indien het voertuig gedurende de laatste drie uren vóór de test was geconditioneerd bij een gemiddelde temperatuur die binnen de uitgebreide bandbreedte valt overeenkomstig punt 5.1, dan zijn de bepalingen van punt 7.5 van toepassing op gegevens die zijn verzameld tijdens de koudestartperiode, zelfs indien de omgevingsomstandigheden van de test niet binnen de uitgebreide temperatuurbandbreedte vallen.
7.7.
Rapportage van gegevens
7.7.1. Algemeen
```

### eu-regulation-2017-1151 p-adf506ba81d24b0a035b9945 (cited by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000b)

```text
Alle gegevens van een RDE-test worden geregistreerd overeenkomstig de door de Commissie verstrekte gegevensuitwisselings- en gegevensrapportagedossiers ( 27 ).
7.7.2. Rapportering en verspreiding van informatie over RDE-typegoedkeuringstests
7.7.2.1. De fabrikant verschaft de goedkeuringsinstantie een technisch rapport. Het technische rapport bestaat uit 4 items:
i)
het gegevensuitwisselingsdossier;
ii)
het rapportagedossier;
iii)
de beschrijving van het voertuig en de motor zoals beschreven in aanhangsel 4 van bijlage I bij Verordening (EU) 2017/1151;
iv)
beeldmateriaal (foto’s en/of video’s) van de installatie van het PEMS in het geteste voertuig. Het aantal afbeeldingen en de kwaliteit ervan de moeten voldoende zijn om het voertuig te kunnen identificeren en om te beoordelen of bij de installatie van de hoofdeenheid van het PEMS, de EFM, de GNSS-antenne en het weerstation de aanbevelingen van de instrumentenfabrikanten en de algemene goede praktijken van PEMS-tests zijn gevolgd.
7.7.2.2. De fabrikant zorgt ervoor dat de in punt 7.7.2.2.1 vermelde informatie kosteloos beschikbaar is op een openbaar toegankelijke website waarbij de gebruiker zich niet hoeft te identificeren of registreren. De fabrikant stelt de Commissie en de typegoedkeuringsinstanties in kennis van het adres van de website.
7.7.2.2.1. Op de website moet het mogelijk zijn in de onderliggende databank een zoekopdracht met joker te verrichten op basis van een of meer van de volgende elementen:
merkt, type, variant, uitvoering, handelsbenaming of typegoedkeuringsnummer zoals vermeld in het conformiteitscertificaat overeenkomstig bijlage IX bij Richtlijn 2007/46/EG of bijlage VIII bij Uitvoeringsverordening (EU) 2020/683 van de Commissie.
Onderstaande informatie moet voor elk voertuig via een zoekopdracht te vinden zijn:
—
het identificatiekenmerk van de PEMS-familie waartoe dat voertuig behoort, overeenkomstig transparantielijst 2 in bijlage II, aanhangsel 5, tabel 1;
—
de aangegeven maximale RDE-waarden zoals vermeld in punt 48.2 van het certificaat van overeenstemming, zoals beschreven in bijlage VIII bij Uitvoeringsverordening (EU) 2020/683 van de Commissie.
7.7.2.3. Op verzoek stelt de fabrikant aan elke derde en aan de Commissie het in punt 7.7.2.1 bedoelde technische rapport kosteloos binnen 10 dagen ter beschikking. Op verzoek stelt de fabrikant het in punt 7.7.2.1 bedoelde technische verslag eveneens ter beschikking aan anderen tegen een redelijke en evenredige vergoeding, die een verzoeker met een gerechtvaardigd belang er niet van weerhoudt om de informatie in kwestie op te vragen en die niet meer bedraagt dan de interne kosten van de instantie om de gevraagde informatie beschikbaar te stellen.
```

### eu-regulation-2017-1151 p-297dc6cb4c43de65e2e27423 (context by lk-6ac863fc-875e-4e72-a1c9-30ca9e48000b)

```text
Op verzoek stelt de typegoedkeuringsinstantie de in de punten 7.7.2.1 en 7.7.2.2 genoemde informatie binnen 10 dagen kosteloos ter beschikking aan derden of aan de Commissie. De typegoedkeuringsinstantie stelt op verzoek eveneens de in de punten 7.7.2.1 en 7.7.2.2 genoemde informatie ter beschikking aan anderen tegen een redelijke en evenredige vergoeding, die een verzoeker met een gerechtvaardigd belang er niet van weerhoudt om de informatie in kwestie op te vragen en die niet meer bedraagt dan de interne kosten van de instantie om de gevraagde informatie beschikbaar te stellen.
▼M6
Aanhangsel 1
Wanneer naar “draagbaar emissiemeetsysteem” of “PEMS” wordt verwezen, zijn de voorschriften van bijlage 4 bij VN-Reglement nr. 168 ( 28 ) van toepassing.
▼M5
Aanhangsel 2
Voorbehouden
Aanhangsel 3
Voorbehouden
Aanhangsel 4
Testprocedure voor het testen van voertuigemissies met een draagbaar emissiemeetsysteem (PEMS)
Testprocedure voor het testen van voertuigemissies met een draagbaar emissiemeetsysteem (PEMS)
1. INLEIDING
Dit aanhangsel geeft een beschrijving van de testprocedure ter bepaling van de verontreinigende emissies van lichte personen- en bedrijfsvoertuigen met behulp van een draagbaar emissiemeetsysteem.
2. SYMBOLEN, PARAMETERS EN EENHEDEN
p e
—
druk na leegpompen [kPa]
qvs
—
```

### eu-regulation-2017-1151 p-ba7e0e48265d3d28b05a742d (cited by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0001, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0002, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0003, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0004)

```text
3
1
van 8 tot en met 10
4
1
van 11 tot en met 49
NT = 3 + 0,1 × N (2)
2
meer dan 49
NT = 0,15 × N (2)
3
(1)
NT wordt afgerond tot op het eerstvolgende hogere gehele getal
(2)
Wanneer een PEMS-testfamilie uit slechts een voertuigemissietype bestaat, beslist de typegoedkeuringsinstantie of het voertuig wordt getest met warme of koude start.
3.5. Rapportage voor typegoedkeuring
3.5.1. De voertuigfabrikant geeft een volledige beschrijving van de PEMS-testfamilie, die de technische criteria als beschreven in punt 3.3.1.2 omvat, en dient deze in bij de typegoedkeuringsinstantie.
3.5.2. De fabrikant verleent een uniek identificatienummer van het formaat MS-OEM-X-Y aan de PEMS-testfamilie en deelt dit mee aan de typegoedkeuringsinstantie. Hierbij staat MS voor het nummer van de lidstaat die de EG-typegoedkeuring heeft verleend ( 24 ), OEM voor de fabrikant (drie letters), X voor het volgnummer van de oorspronkelijke PEMS-testfamilie en Y voor de variabele van de verlengingen (beginnend met 0 voor een PEMS-testfamilie die nog niet is uitgebreid).
3.5.3. De typegoedkeuringsinstantie en de voertuigfabrikant houden op basis van emissietypegoedkeuringsnummers een lijst bij van voertuigemissietypen die deel uitmaken van een PEMS-testfamilie. Voor elk emissietype moeten ook alle overeenkomstige combinaties van voertuigtypegoedkeuringsnummers, typen, varianten en uitvoeringen zoals omschreven in de delen 0.10 en 0.2 van het EG-conformiteitscertificaat van het voertuig worden verstrekt.
3.5.4. De typegoedkeuringsinstantie en de voertuigfabrikant houden een lijst bij van voertuigemissietypen die zijn gekozen voor PEMS-tests teneinde een PEMS-testfamilie te valideren overeenkomstig punt 3.4, die ook de nodige informatie bevat over de wijze waarop aan de selectiecriteria van punt 3.4.3 is voldaan. In deze lijst wordt ook vermeld of de bepalingen van punt 3.4.1.3 voor een bepaalde PEMS-test zijn toegepast.
```

### eu-regulation-2017-1151 p-08a12801b0401fb0fc0d79a5 (context by lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0003, lk-6e9a43c2-67f1-46f2-a4d8-918f65ad0004)

```text
3.6. Afrondingsvoorschriften:
Afronding van de gegevens in het gegevensuitwisselingsdossier zoals gedefinieerd in aanhangsel 7, deel 10, is niet toegestaan. In het voorbewerkingsdossier mogen de gegevens worden afgerond tot dezelfde grootteorde als de nauwkeurigheid van de meting van een respectieve parameter.
De tussentijdse en eindresultaten van de emissietest zoals berekend in aanhangsel 11 moeten in één stap worden afgerond op het aantal cijfers achter de komma dat is vermeld in de toepasselijke emissienorm plus één extra significant cijfer. Eerdere stappen in de berekeningen mogen niet worden afgerond.
4. PRESTATIEVOORSCHRIFTEN VOOR INSTRUMENTEN
De instrumenten die worden gebruikt voor RDE-tests moeten voldoen aan de voorschriften in aanhangsel 5. Op verzoek van de instanties toont de tester aan dat de gebruikte instrumenten voldoen aan de voorschriften van aanhangsel 5.
5. TESTOMSTANDIGHEDEN
Alleen RDE-tests die aan de voorschriften van dit deel voldoen, worden als geldig aanvaard. Tests die worden verricht buiten de in dit deel gespecificeerde testomstandigheden worden als ongeldig beschouwd, tenzij anders vermeld.
5.1. Omgevingsomstandigheden
De test wordt uitgevoerd onder de in dit deel vastgestelde omgevingsomstandigheden. De omgevingsomstandigheden worden „uitgebreid” wanneer ten minste een van de omstandigheden ten aanzien van de temperatuur of hoogte wordt uitgebreid. De factor voor uitgebreide omstandigheden zoals gedefinieerd in punt 7.5 wordt slechts éénmaal toegepast, zelfs indien beide omstandigheden in dezelfde periode worden uitgebreid. Onverminderd de inleidende alinea van dit deel, geldt dat indien een deel van de test of de gehele test buiten de uitgebreide omstandigheden is verricht, de test slechts ongeldig is indien de definitieve emissies zoals berekend in aanhangsel 11 hoger zijn dan de toepasselijke emissiegrenswaarden. Deze voorwaarden luiden als volgt:
Voor typegoedkeuringen met de letters EA in bijlage I, aanhangsel 6, tabel 1:
Gematigde hoogteomstandigheden:
hoogte van niet meer dan 700 meter boven de zeespiegel.
Uitgebreide hoogteomstandigheden:
hoogte van meer dan 700 meter boven de zeespiegel en niet meer dan 1300 meter boven de zeespiegel.
Gematigde temperatuursomstandigheden:
minstens 273,15 K (0 °C) en hoogstens 303,15 K (30 °C).
Uitgebreide temperatuursomstandigheden:
minstens 266,15 K (–7 °C) en minder dan 273,15 K (0 °C) of meer dan 303,15 K (30 °C) en hoogstens 308,15 K (35 °C).
Voor typegoedkeuringen met de letters EB en EC in bijlage I, aanhangsel 6, tabel 1:
Gematigde hoogteomstandigheden:
```

### eu-regulation-2017-1151 p-c00f0f8b5b1752291a78121a (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e107)

```text
De fabrikant neemt technische maatregelen om ervoor te zorgen dat de uitlaat- en verdampingsemissies overeenkomstig deze verordening tijdens de normale levensduur van het voertuig en onder normale gebruiksomstandigheden effectief worden beperkt.
Deze maatregelen houden onder meer in dat de in de emissiebeheersingssystemen gebruikte slangen, dichtingen en verbindingen zodanig zijn geconstrueerd dat zij beantwoorden aan de doelstellingen van het originele ontwerp.
6.
De fabrikant zorgt ervoor dat de resultaten van de emissietest onder de in deze verordening gespecificeerde testomstandigheden aan de toepasselijke grenswaarde voldoen.
▼M5
7.
Monofuelvoertuigen op gas worden bij de test van type 1 op variaties in de samenstelling van hetzij lpg, hetzij aardgas/biomethaan getest zoals beschreven in bijlage B6 bij VN-Reglement nr. 154 betreffende verontreinigende emissies, met de brandstof die gebruikt wordt voor de meting van het nettovermogen overeenkomstig bijlage XX bij deze verordening.
Bifuelvoertuigen op gas worden getest met benzine en hetzij lpg, hetzij aardgas/biomethaan. De tests op lpg of aardgas/biomethaan worden uitgevoerd op variaties in de samenstelling van het lpg of aardgas/biomethaan, zoals beschreven in bijlage B6 bij VN-Reglement nr. 154 betreffende verontreinigende emissies, met de brandstof die gebruikt wordt voor de meting van het nettovermogen overeenkomstig bijlage XX bij deze verordening.
▼B
8.
Voor de in aanhangsel 1 van bijlage IV beschreven test van type 2, bij normaal stationair motortoerental, wordt het maximaal toelaatbare koolmonoxidegehalte van de uitlaatgassen opgegeven door de voertuigfabrikant. Dat gehalte mag echter niet meer dan 0,3 vol. % bedragen.
Bij hoog stationair motortoerental mag het koolmonoxidegehalte van de uitlaatgassen niet meer dan 0,2 vol. % bedragen, waarbij het toerental ten minste 2 000 min–1 bedraagt en Lambda gelijk is aan 1 ± 0,03 of in overeenstemming is met de fabrieksopgave.
9.
Voor de in bijlage V beschreven test van type 3 zorgt de fabrikant ervoor dat het ventilatiesysteem van de motor geen emissie van cartergassen in de atmosfeer toelaat.
10.
De in bijlage VIII beschreven test van type 6 om emissies bij lage temperatuur te meten, is niet van toepassing op dieselvoertuigen.
▼M5 —————
▼B
De fabrikant verstrekt de goedkeuringsinstantie tevens informatie over de werkingsstrategie van het uitlaatgasrecirculatiesysteem (EGR), inclusief de werking bij lage temperatuur.
Deze informatie bevat een beschrijving van de eventuele effecten op de emissies.
```

### eu-regulation-2017-1151 p-bdf17718585285035a3e3f53 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e107)

```text
▼M5 —————
▼B
Op verzoek van de Commissie verstrekt de goedkeuringsinstantie informatie over de prestaties van de NOx-nabehandelingssystemen en het EGR-systeem bij lage temperatuur.
▼M5
11.
De fabrikant zorgt ervoor dat, tijdens de normale levensduur van een voertuig waarvoor typegoedkeuring is verleend krachtens Verordening (EG) nr. 715/2007, de uiteindelijke RDE-emissieresultaten zoals bepaald overeenkomstig bijlage IIIA en uitgestoten tijdens eender welke test van type 1a die overeenkomstig die bijlage is verricht, de daarin vastgelegde emissiegrenswaarden voor NOx en PN niet overschrijden.
Een typegoedkeuring krachtens Verordening (EG) nr. 715/2007 mag slechts worden afgegeven indien het voertuig deel uitmaakt van een gevalideerde PEMS-testfamilie overeenkomstig punt 3.3 van bijlage IIIA.
▼M1
De voorschriften van bijlage IIIA zijn niet van toepassing op krachtens Verordening (EG) nr. 715/2007 aan zeer kleine fabrikanten met betrekking tot emissies verleende typegoedkeuringen.
▼B
```

### eu-regulation-2017-1151 p-e1e9dcb427c56e27e5053c97 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e107)

```text
Artikel 4
Voorschriften voor typegoedkeuring wat het OBD-systeem betreft
1.
De fabrikant zorgt ervoor dat alle voertuigen met een OBD-systeem zijn uitgerust.
2.
Het OBD-systeem is zo ontworpen, geconstrueerd en in het voertuig geïnstalleerd dat het tijdens de hele levensduur van het voertuig typen verslechteringen of storingen kan identificeren.
3.
Het OBD-systeem voldoet onder normale gebruiksomstandigheden aan de voorschriften van deze verordening.
▼M5
4.
Bij een test met een defect onderdeel overeenkomstig bijlage C5, aanhangsel 1, bij VN-Reglement nr. 154 moet de storingsindicator van het OBD-systeem worden geactiveerd.
De storingsindicator van het OBD-systeem kan tijdens deze test ook actief worden bij emissieniveaus onder de in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154 aangegeven OBD-drempelwaarden.
5.
De fabrikant zorgt ervoor dat het OBD-systeem onder alle redelijkerwijs te verwachten rijomstandigheden aan de prestatievoorschriften tijdens het gebruik in punt 1 van aanhangsel 1 van bijlage XI voldoet.
6.
Gegevens over de prestaties tijdens het gebruik die overeenkomstig punt 1 van aanhangsel 1 van bijlage XI door een OBD-systeem van het voertuig moeten worden opgeslagen en gerapporteerd, worden door de fabrikant ongecodeerd ter beschikking gesteld van nationale autoriteiten en onafhankelijke marktdeelnemers.
▼M3
```

### eu-regulation-2017-1151 p-277c3a2a972ad1e8480da581 (context by lk-c3a9c1b2-6d3e-4a81-91bb-6029c3cfba02)

```text
Voor de toepassing van deze bijlage wordt met betrekking tot de testprocedure verstaan onder:
2.6.1.
„PEMS-rit met koude start”: een rit waarbij het voertuig vóór de test wordt geconditioneerd zoals beschreven in punt 5.3.2;
2.6.2.
„PEMS-rit met warme start”: een rit waarbij het voertuig vóór de test niet wordt geconditioneerd zoals beschreven in punt 5.3.2., maar met een warme motor met een koelmiddeltemperatuur van meer dan 70 °C. Als de koelmiddeltemperatuur niet kan worden gemeten, mag op verzoek van de fabrikant en met goedkeuring van de goedkeuringsinstantie de motorolietemperatuur worden gebruikt in plaats van de koelmiddeltemperatuur;
2.6.3.
„periodiek regenererend systeem”: een voorziening voor verontreinigende-emissiebeheersing (bv. katalysator, deeltjesvanger) die een periodieke regeneratie vergt;
2.6.4.
„reagens”: elk ander product dan brandstof dat aan boord van het voertuig is opgeslagen en op vraag van het systeem voor emissiebeheersing aan het uitlaatgasnabehandelingssysteem wordt verstrekt;
2.6.5.
„begin test”: (figuur 4) wat zich het eerste voordoet van de volgende situaties:
—
hetzij wanneer de verbrandingsmotor voor het eerst wordt gestart;
—
hetzij wanneer het voertuig voor het eerst in beweging komt met een snelheid van meer dan 1 km/h voor OVC-HEV’s en NOVC-HEV’s;
Figuur 4
Definitie begin test
2.6.6.
„einde test”: (figuur 5) het voertuig heeft de rit voltooid, en wat zich het laatste voordoet van de volgende situaties:
—
```

