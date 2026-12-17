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
  "seconds": 8.9,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-19bd8f80-7298-40cc-9b26-75c5faabbe41

- inputSha256: `c1dbcc92517a6442486a43c95da625f48ec690722d5cea93d4560eb5910c2de8`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-6c0c7adaef059283fb6f4001 (context), eu-regulation-2017-1151/p-068f8659df61f56cf42c599c (cited), eu-regulation-2017-1151/p-985b0346b20edfac7765f1fa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-19bd8f80-7298-40cc-9b26-75c5faabbe41","kind":"obligation","title":"Regulation 2017/1151 article 5: OBD information for type approval","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-068f8659df61f56cf42c599c","quote":"gedetailleerde schriftelijke informatie met een volledige beschrijving van de functionele kenmerken van het OBD-systeem, inclusief een lijst van alle relevante delen van het emissiebeheersingssysteem van het voertuig die door het OBD-systeem worden bewaakt;"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-068f8659df61f56cf42c599c","quote":"een beschrijving van de storingsindicator die door het OBD-systeem wordt gebruikt om de bestuurder van het voertuig op een fout te attenderen;"}],"actor":{"text":"Vehicle manufacturer applying for emissions type approval.","evidenceIds":["e1"]},"action":{"text":"Supply written OBD functional information, list of monitored emission-control parts and malfunction indicator description.","evidenceIds":["e1","e2"]},"limitations":["Article 5(3)(b)–(c). Type-approval evidence supplied to the authority; not a new periodic paperwork requirement for fleet operators.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-1e5c4c67-b3d4-4aeb-ae89-f3a06b375d55

- inputSha256: `5e22a25663848daf28a331adc4b9b916f31fa559cf11fd6f8884df356af1ee2c`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-068f8659df61f56cf42c599c (context), eu-regulation-2017-1151/p-985b0346b20edfac7765f1fa (cited), eu-regulation-2017-1151/p-4f1673e76e323e3ff05a8d87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e5c4c67-b3d4-4aeb-ae89-f3a06b375d55","kind":"obligation","title":"Regulation 2017/1151 article 5: anti-tampering documentation","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-985b0346b20edfac7765f1fa","quote":"een beschrijving van de maatregelen die zijn genomen om manipulatie en modificatie van de emissiebeheersingssystemen, met inbegrip van de emissiebeheersingscomputer, de kilometerteller en de registratie van de afgelegde afstand te voorkomen volgens de voorschriften van de bijlagen XI en XVI;"}],"actor":{"text":"Vehicle manufacturer applying for emissions type approval.","evidenceIds":["e1"]},"action":{"text":"Describe measures preventing manipulation and modification of emission-control systems, computer, odometer and distance records in accordance with Annexes XI and XVI.","evidenceIds":["e1"]},"limitations":["Article 5(3)(f). The evidence describes the manufacturer documentation requirement, not a standalone Belgian offence definition or driver duty.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40006

- inputSha256: `b52140fdf7c48e0575f7a4dde91a3aa5560c69a1da35386f0a324c88c8fd2b7d`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7d2b9981612978f39d39d562 (context), eu-regulation-2017-1151/p-51e0c51b45d7d5fc88bc8041 (cited), eu-regulation-2017-1151/p-c107fecebc17d7a9fa898bdc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40006","kind":"amendment","title":"Historical joint testing alternative for vehicle versions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-51e0c51b45d7d5fc88bc8041","quote":"Als alternatief voor de onder criteria h), i) en j) kunnen voor de voertuigen die tot dezelfde uitvoering behoren alle tests voor het berekenen van de CO2-emissies, het elektriciteitsverbruik en het brandstofverbruik gezamenlijk worden verricht volgens bijlage XXI, subbijlage 6, bij Verordening (EU) 2017/1151."}],"actor":{"text":"EU legislature","evidenceIds":["e1"]},"action":{"text":"The amendment to Directive 2007/46/EC introduced an alternative permitting joint tests for CO2 emissions, electricity consumption and fuel consumption for vehicles of the same version under Annex XXI sub-annex 6.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Historical amending provision; verify successor legislation before use.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-46c1ed85-1f24-4d86-bc77-8a3956b40008

- inputSha256: `1a4df6c0857ef7b8282d53d3ceecf75f5ab2de5a5a38d088f16fd523173d0272`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-9e17d0ae7b3f9eb6aa93ac51 (context), eu-regulation-2017-1151/p-246faa5a94716bf2297a6cde (cited), eu-regulation-2017-1151/p-f6d58bc4c3621ed3df714fb2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-46c1ed85-1f24-4d86-bc77-8a3956b40008","kind":"amendment","title":"Historical vehicle version mass matrix","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-246faa5a94716bf2297a6cde","quote":"massa van elke uitvoering (er moet een matrix worden opgesteld):"}],"actor":{"text":"EU legislature","evidenceIds":["e1"]},"action":{"text":"The amended information-document mass field calls for a matrix of the mass of each version.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical approval, test and certificate provisions, not direct routine construction fleet-operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Historical amendment to Directive 2007/46/EC; verify current information document requirements.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-487df410-fbff-4569-8696-a96d0a7fbd42

- inputSha256: `4093442d8926f545fb6246da1e9fbf905e7e3aeb2d026daa988cab26df9a389f`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-bdf17718585285035a3e3f53 (context), eu-regulation-2017-1151/p-e1e9dcb427c56e27e5053c97 (cited), eu-regulation-2017-1151/p-6c0c7adaef059283fb6f4001 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-487df410-fbff-4569-8696-a96d0a7fbd42","kind":"obligation","title":"EU 2017/1151 article 4: unencrypted OBD in-use performance data","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e1e9dcb427c56e27e5053c97","quote":"Gegevens over de prestaties tijdens het gebruik die overeenkomstig punt 1 van aanhangsel 1 van bijlage XI door een OBD-systeem van het voertuig moeten worden opgeslagen en gerapporteerd, worden door de fabrikant ongecodeerd ter beschikking gesteld van nationale autoriteiten en onafhankelijke marktdeelnemers."}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Make the specified in-use performance data available unencrypted to national authorities and independent operators.","evidenceIds":["e1"]},"conditions":[{"text":"Data required to be stored and reported under Annex XI Appendix 1 point 1.","evidenceIds":["e1"]}],"limitations":["Article 4(6). Does not confer a general right for Flie to remotely retrieve all OBD information or process location/employee data.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63

- inputSha256: `1adb84e5135098ecb995e568b976ff5e07d51dc92219716475069c7cf2b53f96`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-2c201bc6717476bea12388a2 (context), eu-regulation-2017-1151/p-2e5220d1c50b8882a341b64c (cited), eu-regulation-2017-1151/p-94fcce970da7b60693133074 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63","kind":"exception","title":"Regulation 2017/1151 article 15: Euro 6e to Euro 6e-bis transition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-2e5220d1c50b8882a341b64c","quote":"is geen nieuwe typegoedkeuring vereist indien de fabrikant aan de typegoedkeuringsinstantie verklaart dat de naleving van de voorschriften van emissienorm „Euro 6e-bis” gewaarborgd wordt."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-2e5220d1c50b8882a341b64c","quote":"Er zijn voorschriften die geen verband houden met het testen van het voertuig, waaronder vereiste verklaringen en gegevensvoorschriften, die van toepassing zijn."}],"actor":{"text":"Manufacturer applying for Euro 6e-bis approval of a type with existing valid Euro 6e type approval.","evidenceIds":["e1"]},"action":{"text":"Apply the specific exemption from new type approval if the manufacturer declares compliance to the authority; non-testing requirements remain applicable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Existing valid Euro 6e approval and application under Euro 6e-bis; manufacturer declaration of compliance.","evidenceIds":["e1"]}],"limitations":["Article 15(13). Do not use this as evidence that an individual vehicle automatically changes emissions class or meets a Belgian low-emission zone rule. Verify exact type approval and registration documents.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-743ac94e-59ca-4fdc-984f-fce84a2a260e

- inputSha256: `c074e36a9ab07d1cda32216af8ea18b50213c57b264e09e9b0dac2e151d3c011`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-82715ff07f6f34e5e7213727 (context), eu-regulation-2017-1151/p-3954f6f691d2c19b961af515 (cited), eu-regulation-2017-1151/p-5e3e0b3bdaf8e8e36970a7bc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-743ac94e-59ca-4fdc-984f-fce84a2a260e","kind":"obligation","title":"Regulation 2017/1151 Annex I: OBD-compatible replacement part information","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-3954f6f691d2c19b961af515","quote":"De voertuigfabrikant moet de volgende aanvullende informatie verstrekken om de fabricage van OBD-compatibele vervangings- of onderhoudsonderdelen en van diagnose- en testapparatuur mogelijk te maken."}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Provide additional information enabling manufacture of OBD-compatible replacement or maintenance parts and diagnostic or test equipment.","evidenceIds":["e1"]},"limitations":["Annex I Appendix 3 point 3.2.12.2.7.6. Read subordinate information fields; not a guarantee of unrestricted public access or a fleet operator filing duty.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e24d9d3-508a-469b-9193-2b12f13e2d03

- inputSha256: `559338412ed86bdd8b75b1c8f39ed824c2574f74f6457a0e16cca1d5f2ce86d3`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-7b6188dc5f929b40aaa90f4f (context), eu-regulation-2017-1151/p-c00f0f8b5b1752291a78121a (cited), eu-regulation-2017-1151/p-bdf17718585285035a3e3f53 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e24d9d3-508a-469b-9193-2b12f13e2d03","kind":"obligation","title":"Regulation 2017/1151 article 3: lifetime emission control design","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-c00f0f8b5b1752291a78121a","quote":"De fabrikant neemt technische maatregelen om ervoor te zorgen dat de uitlaat- en verdampingsemissies overeenkomstig deze verordening tijdens de normale levensduur van het voertuig en onder normale gebruiksomstandigheden effectief worden beperkt."}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Take technical measures for effective limitation of exhaust and evaporative emissions in accordance with the regulation.","evidenceIds":["e1"]},"conditions":[{"text":"Normal vehicle lifetime and normal conditions of use.","evidenceIds":["e1"]}],"limitations":["Article 3(5). Manufacturer design duty, not a maintenance obligation imposed by this paragraph on a construction company operating a fleet.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e103

- inputSha256: `58e18ed0f8a4f7e4a99d394455b179b4c4068dd95fc993b6556941eaed1b7784`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-f8d61ee6c98e226edc5dbc1d (context), eu-regulation-2017-1151/p-d0747c2c4a81aae742ca7182 (cited), eu-regulation-2017-1151/p-b5e8517c9ba9d4b27ca53a99 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e103","kind":"reference","title":"Regulation 2017/1151 Article 2: non-fuel exhaust-treatment reagent","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-d0747c2c4a81aae742ca7182","quote":"elk ander product dan brandstof dat aan boord van het voertuig is opgeslagen en op vraag van het systeem voor emissiebeheersing aan het uitlaatgasnabehandelingssysteem wordt verstrekt;"}],"actor":{"text":"Actor identifying an exhaust-treatment reagent.","evidenceIds":["e1"]},"action":{"text":"Distinguish a non-fuel product stored on board and supplied to exhaust aftertreatment on demand from the emissions control system.","evidenceIds":["e1"]},"limitations":["Article 2 point 27. Definition only; assess separately any warnings, replenishment, emissions or maintenance obligations.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e104

- inputSha256: `0d04f3694feff355a57d59591e62d9e00d8bbbb652752a55119a724cf92f9a57`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-d0747c2c4a81aae742ca7182 (context), eu-regulation-2017-1151/p-b5e8517c9ba9d4b27ca53a99 (cited), eu-regulation-2017-1151/p-8f3061e41f0f1113c1244c60 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e104","kind":"reference","title":"Regulation 2017/1151 Article 2: small manufacturer definition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-b5e8517c9ba9d4b27ca53a99","quote":"een fabrikant die wereldwijd minder dan 10 000 eenheden heeft geproduceerd voor het jaar voorafgaand aan dat waarvoor de typegoedkeuring is verleend, en:"},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-b5e8517c9ba9d4b27ca53a99","quote":"geen deel uitmaakt van een groep onderling verbonden fabrikanten, of"},{"id":"e3","sourceId":"eu-regulation-2017-1151","passageId":"p-b5e8517c9ba9d4b27ca53a99","quote":"deel uitmaakt van een groep onderling verbonden fabrikanten die wereldwijd minder dan 10 000 eenheden heeft geproduceerd voor het jaar voorafgaand aan dat waarvoor de typegoedkeuring is verleend, of"},{"id":"e4","sourceId":"eu-regulation-2017-1151","passageId":"p-b5e8517c9ba9d4b27ca53a99","quote":"deel uitmaakt van een groep onderling verbonden fabrikanten, maar zijn eigen productiefaciliteiten en een eigen ontwerpcentrum beheert;"}],"actor":{"text":"Actor assessing manufacturer status for type approval.","evidenceIds":["e1"]},"action":{"text":"Apply the worldwide production threshold and at least one of the specified group-status conditions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"No connected manufacturer group, qualifying group production below the threshold, or group membership with own production facilities and design centre.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Year preceding the year for which approval is granted.","evidenceIds":["e1"]}],"quantities":[{"text":"Fewer than 10,000 units worldwide.","evidenceIds":["e1"]}],"limitations":["Article 2 point 32; definitions of own production facilities and design centre also apply. A small construction company is not thereby a small vehicle manufacturer.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e105

- inputSha256: `91dde4fbbf853a782ba6078b3bf85729a944a955b2a6c0ed7ddb6033aaf566ed`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-b5e8517c9ba9d4b27ca53a99 (context), eu-regulation-2017-1151/p-8f3061e41f0f1113c1244c60 (cited), eu-regulation-2017-1151/p-35843028f4aa60c138c1b6cc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e105","kind":"reference","title":"Regulation 2017/1151 Article 2: very small manufacturer definition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-8f3061e41f0f1113c1244c60","quote":"een kleine fabrikant in de zin van punt 32 die voor het jaar voorafgaand aan dat waarvoor typegoedkeuring wordt verleend, minder dan 1 000 voertuigen in de Unie heeft geregistreerd;"}],"actor":{"text":"Actor determining whether a vehicle manufacturer qualifies as very small.","evidenceIds":["e1"]},"action":{"text":"Apply both the small manufacturer definition and the additional Union vehicle registration threshold.","evidenceIds":["e1"]},"conditions":[{"text":"Must qualify as small manufacturer under point 32.","evidenceIds":["e1"]}],"timing":[{"text":"Year preceding the year for which type approval is granted.","evidenceIds":["e1"]}],"quantities":[{"text":"Fewer than 1,000 vehicles registered in the Union.","evidenceIds":["e1"]}],"limitations":["Article 2 point 32quater. This is a manufacturer classification, not a fleet-size exemption for a construction company.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e108

- inputSha256: `1a75a39fe56b9d5334b58efa2c36e1a2c5b0e32b9035909c75298b51362f0581`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-8470037994d9c71bd5bd07ce (context), eu-regulation-2017-1151/p-f548c9657348e5a26b4c7ae7 (cited), eu-regulation-2017-1151/p-261b5efcac6535c19b980920 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e108","kind":"reference","title":"Regulation 2017/1151 Article 15: historical nonconforming new vehicle restrictions","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-f548c9657348e5a26b4c7ae7","quote":"beschouwen de nationale instanties de certificaten van overeenstemming van nieuwe voertuigen die niet aan de voorschriften van deze verordening voldoen, als niet langer geldig voor de toepassing van artikel 26 van Richtlijn 2007/46/EG, en verbieden zij de registratie, de verkoop of het in het verkeer brengen van dergelijke voertuigen, om redenen die verband houden met emissies of brandstofgebruik."}],"actor":{"text":"National authority applying the historical transition for new vehicles.","evidenceIds":["e1"]},"action":{"text":"Distinguish the transitional prohibition on registration, sale or entry into service of nonconforming new vehicles from a general ban on existing vehicles.","evidenceIds":["e1"]},"limitations":["Article 15(3), historical transition beginning in 2018 or 2019 depending on category. The dates and superseding framework must be verified before applying to a particular vehicle; not a current blanket ban.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8e5c4d2a-b671-4af0-9c12-134aa490e109

- inputSha256: `744febd347aa88de7a2f4ca13a8270f5e01b58661b51a47ca03f866d86317089`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-261b5efcac6535c19b980920 (context), eu-regulation-2017-1151/p-2c201bc6717476bea12388a2 (cited), eu-regulation-2017-1151/p-2e5220d1c50b8882a341b64c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8e5c4d2a-b671-4af0-9c12-134aa490e109","kind":"reference","title":"Regulation 2017/1151 Article 15: historical OBFCM type approval transition","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-2c201bc6717476bea12388a2","quote":"weigeren de nationale instanties EG-typegoedkeuring of nationale typegoedkeuring te verlenen voor nieuwe voertuigtypen die niet aan artikel 4 bis voldoen, om redenen die verband houden met emissies of brandstofverbruik."}],"actor":{"text":"National authority applying the historical Article 4bis transition.","evidenceIds":["e1"]},"action":{"text":"Distinguish the requirement to refuse type approval of covered new vehicle types not meeting Article 4bis from owner-level obligations.","evidenceIds":["e1"]},"limitations":["Article 15(9), category-dependent dates beginning 2020 or 2021; separate new-vehicle registration and sale transitions beginning 2021 or 2022. Verify scope and operative date in the original, not an automatic duty to retrofit existing fleet vehicles.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0001

- inputSha256: `ce1feb33600709a9fc8af4156543a5372f8f4ad2863dc39f63fa7c17ad9544f4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-88798b6919e0e6942d166ada (context), eu-regulation-2017-1151/p-9e92b900d9fd5221e74341c9 (cited), eu-regulation-2017-1151/p-9f1f36d3443fbd67328fcee9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0001","kind":"reference","title":"Regulation 2017/1151 Annex I: combined bifuel and flexfuel test requirements","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-9e92b900d9fd5221e74341c9","quote":"Wanneer een bifuelvoertuig met een flexfuelvoertuig wordt gecombineerd, zijn beide testvoorschriften van toepassing."}],"actor":{"text":"Actor assessing type-approval test applicability.","evidenceIds":["e1"]},"action":{"text":"Apply both relevant test requirements where the specified combined fuel configurations occur.","evidenceIds":["e1"]},"limitations":["Annex I test applicability table footnote 3. Read the entire table for the relevant fuel and vehicle technology; not an ordinary fleet inspection duty.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-9a8b7337-7ff9-4e99-bcd7-93a968fc3c5a

- inputSha256: `c816e95749aced547298195dd34c6b1a9ab9b3e4fcaa42f579afefad0ab72505`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-4dcdfac01936816e85e23a9c (context), eu-regulation-2017-1151/p-a396a702bc81399cefef21e5 (cited), eu-regulation-2017-1151/p-a74db5f227dd76f5d327d5f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9a8b7337-7ff9-4e99-bcd7-93a968fc3c5a","kind":"reference","title":"EU 2017/1151 Annex I: extra flexfuel type approval requirements","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a396a702bc81399cefef21e5","quote":"De extra voorschriften voor het verlenen van typegoedkeuring voor flexfuelvoertuigen zijn die van punt 5.8 van VN-Reglement nr. 154."}],"actor":{"text":"Actors seeking or granting flexfuel vehicle type approval.","evidenceIds":["e1"]},"action":{"text":"Resolve UN Regulation 154 point 5.8 as the referenced extra type-approval requirements.","evidenceIds":["e1"]},"limitations":["Annex I point 1.2. Technical reference; not a Belgian LEZ access rule or an obligation for ordinary fleet operators.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac2000a

- inputSha256: `852e3fba5d36fa3ed45e0b020e1ea15faa06ce32217283122ba288cadb467eca`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-6192dfe80d87899647d750d8 (context), eu-regulation-2017-1151/p-acc1197a59fabf9ac5d9600a (cited), eu-regulation-2017-1151/p-1474ec327ef1874fe7de8636 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac2000a","kind":"reference","title":"OBD in-use performance requirements","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-acc1197a59fabf9ac5d9600a","quote":"De prestatievoorschriften tijdens het gebruik zijn gespecificeerd in aanhangsel 1."}],"actor":{"text":"OBD system approval and verification operator","evidenceIds":["e1"]},"action":{"text":"Consult Appendix 1 for the in-use performance requirements; applicable definitions, requirements and tests are specified in the referenced UN Regulation 154 provisions.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac2000b

- inputSha256: `14a6b44fe6588868e88584370f1cd62e196d1db250f142c75216c87d118ac54e`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-1474ec327ef1874fe7de8636 (context), eu-regulation-2017-1151/p-23e7bfb06d634ff95ab90446 (cited), eu-regulation-2017-1151/p-27041a101d93c7125b40712c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac2000b","kind":"exception","title":"OBD less frequent input signal monitoring exception","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-23e7bfb06d634ff95ab90446","quote":"Indien de bemonstering van een computerinputonderdeel voor controledoeleinden minder frequent is, kan het signaal van het onderdeel in plaats daarvan bij elke bemonstering worden beoordeeld."}],"actor":{"text":"OBD monitoring system designer","evidenceIds":["e1"]},"action":{"text":"If a computer input component is sampled less frequently for control purposes, its signal may instead be evaluated at each sample.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b19c3a84-527e-4e31-bf65-1408eac2000c

- inputSha256: `e4d3c732ede194d92bcfcbe9ef47606727b41dbf087dc28a04ceb25548027983`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-acc1197a59fabf9ac5d9600a (context), eu-regulation-2017-1151/p-1474ec327ef1874fe7de8636 (cited), eu-regulation-2017-1151/p-23e7bfb06d634ff95ab90446 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b19c3a84-527e-4e31-bf65-1408eac2000c","kind":"obligation","title":"OBD reporting tie-break for identical monitoring ratios","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-1474ec327ef1874fe7de8636","quote":"Als twee of meer specifieke bewakingsfuncties een identieke verhouding hebben, worden voor het specifieke onderdeel de overeenkomstige teller en noemer voor de specifieke bewakingsfunctie met de hoogste noemer gemeld."}],"actor":{"text":"OBD monitoring system designer","evidenceIds":["e1"]},"action":{"text":"If multiple specific monitoring functions have identical ratios, report the numerator and denominator for the function with the highest denominator for that component.","evidenceIds":["e1"]},"limitations":["Archived Dutch consolidation of 13 August 2026. Technical RDE testing, data evaluation or type approval requirements, not routine construction-company fleet operator obligations. Verify authentic current law, applicability, referenced standards and transitional provisions.","Unreviewed research; no effective period established. Empty claim arrays are not proof of no conditions or exceptions."]}
```

## lk-b7c6b39d-cc83-4f15-89a6-b989c638d4c9

- inputSha256: `ac11935714066fc1465531dcc2480c89d4995968a3173b600c68dd85c7df3895`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-e1e9dcb427c56e27e5053c97 (context), eu-regulation-2017-1151/p-6c0c7adaef059283fb6f4001 (cited), eu-regulation-2017-1151/p-068f8659df61f56cf42c599c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b7c6b39d-cc83-4f15-89a6-b989c638d4c9","kind":"obligation","title":"EU 2017/1151 article 4 bis: consumption measuring instrument specification","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-6c0c7adaef059283fb6f4001","quote":"Het instrument voor de meting van het brandstof- en/of elektriciteitsverbruik moet voldoen aan bijlage XXII."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-6c0c7adaef059283fb6f4001","quote":"extern oplaadbare hybride elektrische voertuigen (OCV-HEV's) die door elektriciteit en een van de onder 1) genoemde brandstoffen worden aangedreven."}],"actor":{"text":"Manufacturer of vehicles covered by article 4 bis.","evidenceIds":["e2"]},"action":{"text":"Ensure the fuel/electricity consumption measuring instrument complies with Annex XXII.","evidenceIds":["e1"]},"conditions":[{"text":"The listed externally chargeable hybrid vehicles are one covered group; verify all categories and powertrains in article 4 bis.","evidenceIds":["e2"]}],"limitations":["Article 4 bis also covers specified combustion-only and non-externally chargeable hybrid vehicles. Verify M1/N1/N2 scope and transition dates. No duty to collect employee-level telemetry.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-cd84ab31-bf28-4dcf-80f3-13c173cba8a2

- inputSha256: `5ebe4a7d580a0ece05a27e47563356d1cb2520842e94ffea1a4383a40d0a8dca`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-a396a702bc81399cefef21e5 (context), eu-regulation-2017-1151/p-a74db5f227dd76f5d327d5f7 (cited), eu-regulation-2017-1151/p-1d2c5c3756dc25edbab05b3a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd84ab31-bf28-4dcf-80f3-13c173cba8a2","kind":"obligation","title":"Regulation 2017/1151 Annex I: protection of odometer integrity","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-a74db5f227dd76f5d327d5f7","quote":"De fabrikanten passen systematische manipulatiebestrijdingsstrategieën en schrijfbeveiliging toe om de integriteit van de kilometerstand te beschermen."},{"id":"e2","sourceId":"eu-regulation-2017-1151","passageId":"p-a74db5f227dd76f5d327d5f7","quote":"Methoden die een afdoende mate van manipulatiebeveiliging bieden, worden door de goedkeuringsinstantie goedgekeurd."}],"actor":{"text":"Vehicle manufacturer.","evidenceIds":["e1"]},"action":{"text":"Apply systematic anti-tampering strategies and write protection to safeguard odometer integrity; methods providing adequate protection are subject to approval by the approval authority.","evidenceIds":["e1","e2"]},"limitations":["Annex I point 2.3.2. Manufacturer design and approval requirement; not a new independent fleet-operator software requirement.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f27f1139-e513-45a6-8d46-95ef7c778056

- inputSha256: `b08579883d7870dfffba5f984fab4b0ce1324ad1068ed9a2d57b1d772c982631`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-985b0346b20edfac7765f1fa (context), eu-regulation-2017-1151/p-4f1673e76e323e3ff05a8d87 (cited), eu-regulation-2017-1151/p-e9a61836ac44f5ecc2c261fb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f27f1139-e513-45a6-8d46-95ef7c778056","kind":"obligation","title":"Regulation 2017/1151 article 5: extended emission strategy file retention","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-4f1673e76e323e3ff05a8d87","quote":"Het uitgebreide documentatiepakket wordt door de goedkeuringsinstantie van een kenmerk voorzien en gedateerd en wordt gedurende ten minste tien jaar na het verlenen van de goedkeuring door die instantie bewaard."}],"actor":{"text":"Type-approval authority.","evidenceIds":["e1"]},"action":{"text":"Assign a reference to and date the extended documentation package and retain it.","evidenceIds":["e1"]},"timing":[{"text":"At least ten years following approval.","evidenceIds":["e1"]}],"limitations":["Article 5(11). Retention is the authority's duty; distinguish the manufacturer's obligation to supply the extended package.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b

- inputSha256: `922d328b701fb0b9cec6e7806fc3aadfa90a57e3ad68f50395be011dabec9dc4`
- dependencyDigests: `{}`
- passages: eu-regulation-2017-1151/p-bdf17718585285035a3e3f53 (context), eu-regulation-2017-1151/p-e1e9dcb427c56e27e5053c97 (cited), eu-regulation-2017-1151/p-6c0c7adaef059283fb6f4001 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b","kind":"obligation","title":"EU 2017/1151 article 4: manufacturer equips vehicles with OBD","jurisdiction":"EU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"eu-regulation-2017-1151","passageId":"p-e1e9dcb427c56e27e5053c97","quote":"De fabrikant zorgt ervoor dat alle voertuigen met een OBD-systeem zijn uitgerust."}],"actor":{"text":"Vehicle manufacturer within the regulation's type-approval scope.","evidenceIds":["e1"]},"action":{"text":"Ensure vehicles are equipped with an OBD system.","evidenceIds":["e1"]},"limitations":["Article 4(1). This is a type-approval obligation, not a requirement for a construction employer to purchase a scan tool or monitor workers.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-regulation-2017-1151 p-6c0c7adaef059283fb6f4001 (cited by lk-19bd8f80-7298-40cc-9b26-75c5faabbe41, lk-487df410-fbff-4569-8696-a96d0a7fbd42, lk-b7c6b39d-cc83-4f15-89a6-b989c638d4c9, lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b)

```text
Artikel 4 bis
Voorschriften voor typegoedkeuring wat instrumenten voor de meting van het brandstof- en/of elektriciteitsverbruik betreft
▼M5
De fabrikant zorgt ervoor dat de volgende voertuigen van de categorieën M1, N1 en N2 zijn uitgerust met een instrument voor het bepalen, opslaan en ter beschikking stellen van gegevens over de hoeveelheid brandstof en/of elektriciteit die voor de werking van het voertuig wordt gebruikt:
▼M3
1.
puur-ICE-voertuigen en niet-extern oplaadbare hybride elektrische voertuigen NOVC-HEV's) die uitsluitend door minerale diesel, biodiesel, benzine of ethanol of door een combinatie van die brandstoffen worden aangedreven;
2.
extern oplaadbare hybride elektrische voertuigen (OCV-HEV's) die door elektriciteit en een van de onder 1) genoemde brandstoffen worden aangedreven.
Het instrument voor de meting van het brandstof- en/of elektriciteitsverbruik moet voldoen aan bijlage XXII.
▼B
```

### eu-regulation-2017-1151 p-068f8659df61f56cf42c599c (cited by lk-19bd8f80-7298-40cc-9b26-75c5faabbe41, lk-1e5c4c67-b3d4-4aeb-ae89-f3a06b375d55, lk-b7c6b39d-cc83-4f15-89a6-b989c638d4c9)

```text
Artikel 5
▼M5
Aanvraag voor EG-typegoedkeuring van een voertuig wat emissies betreft
1.
De fabrikant dient bij de goedkeuringsinstantie een aanvraag in voor de EG-typegoedkeuring van een voertuig wat emissies betreft.
▼B
2.
De in lid 1 bedoelde aanvraag wordt opgesteld volgens het model van het inlichtingenformulier in aanhangsel 3 van bijlage I.
3.
Voorts verstrekt de fabrikant de volgende informatie:
▼M5
a)
in het geval van voertuigen met elektrische-ontstekingsmotor, een verklaring van de fabrikant over het minimumpercentage ontstekingsfouten op het totale aantal ontstekingspogingen waardoor de emissies de OBD-drempelwaarden van tabel 4A van punt 6.8.2 van VN-Reglement nr. 154 zouden overschrijden indien dat percentage vanaf de start van een test van type 1 zoals geselecteerd voor demonstratie volgens bijlage C5 van VN-Reglement nr. 154, aanwezig was geweest, of dat tot oververhitting van de katalysator of katalysatoren zou kunnen leiden met onherstelbare schade tot gevolg;
▼B
b)
gedetailleerde schriftelijke informatie met een volledige beschrijving van de functionele kenmerken van het OBD-systeem, inclusief een lijst van alle relevante delen van het emissiebeheersingssysteem van het voertuig die door het OBD-systeem worden bewaakt;
c)
een beschrijving van de storingsindicator die door het OBD-systeem wordt gebruikt om de bestuurder van het voertuig op een fout te attenderen;
▼M5
d)
```

### eu-regulation-2017-1151 p-985b0346b20edfac7765f1fa (cited by lk-19bd8f80-7298-40cc-9b26-75c5faabbe41, lk-1e5c4c67-b3d4-4aeb-ae89-f3a06b375d55, lk-f27f1139-e513-45a6-8d46-95ef7c778056)

```text
een verklaring van de fabrikant dat het OBD-systeem onder alle redelijkerwijs te verwachten rijomstandigheden aan de bepalingen inzake prestaties tijdens het gebruik van punt 1 van aanhangsel 1 van bijlage XI bij deze verordening voldoet;
e)
een plan met een beschrijving van de gedetailleerde technische criteria en de rechtvaardiging voor het verhogen van de teller en de noemer van elke bewakingsfunctie die aan de voorschriften van bijlage C5, aanhangsel 1, punten 7.2 en 7.3, bij VN-Reglement nr. 154 moet voldoen, alsook voor het bevriezen van tellers, noemers en de algemene noemer onder de in bijlage C5, aanhangsel 1, punt 7.7, bij VN-Reglement nr. 154 genoemde voorwaarden;
f)
een beschrijving van de maatregelen die zijn genomen om manipulatie en modificatie van de emissiebeheersingssystemen, met inbegrip van de emissiebeheersingscomputer, de kilometerteller en de registratie van de afgelegde afstand te voorkomen volgens de voorschriften van de bijlagen XI en XVI;
g)
indien van toepassing, de kenmerken van de voertuigenfamilie zoals bedoeld in punt 6.8.1 van VN-Reglement nr. 154;
▼B
h)
eventueel afschriften van andere typegoedkeuringen met de gegevens die nodig zijn voor de uitbreiding van goedkeuringen en de vaststelling van verslechteringsfactoren.
4.
Voor de toepassing van lid 3, onder d), gebruikt de fabrikant het model van het certificaat van naleving van de OBD-prestatievoorschriften tijdens het gebruik in aanhangsel 7 van bijlage I.
5.
Voor de toepassing van lid 3, onder e), stelt de goedkeuringsinstantie die de goedkeuring verleent, de in dat punt genoemde informatie op verzoek ter beschikking van de goedkeuringsinstanties of de Commissie.
►M5
Voor de toepassing van lid 3, punten d) en e), keuren goedkeuringsinstanties een voertuig niet goed als de door de fabrikant verstrekte informatie niet aan de voorschriften van punt 1 van aanhangsel 1 van bijlage XI voldoet.
Bijlage C5, aanhangsel 1, punten 7.2, 7.3 en 7.7, bij VN-Reglement nr. 154 is van toepassing onder alle redelijkerwijs te verwachten rijomstandigheden.
◄
Bij de beoordeling van de uitvoering van de voorschriften in die punten houden de goedkeuringsinstanties rekening met de stand van de technologie.
7.
```

### eu-regulation-2017-1151 p-4f1673e76e323e3ff05a8d87 (cited by lk-1e5c4c67-b3d4-4aeb-ae89-f3a06b375d55, lk-f27f1139-e513-45a6-8d46-95ef7c778056)

```text
Voor de toepassing van lid 3, onder f), omvatten de maatregelen die zijn genomen om het manipuleren of modificeren van de emissiebeheersingscomputer te voorkomen, een voorziening voor updating met behulp van een door de fabrikant goedgekeurd programma of een door hem goedgekeurde kalibratie.
8.
Voor de tests in figuur I.2.4 van bijlage I stelt de fabrikant een voor het goed te keuren type representatief voertuig ter beschikking van de technische dienst die verantwoordelijk is voor de typegoedkeuringstests.
9.
De aanvraag om typegoedkeuring van monofuel-, bifuel- en flexfuelvoertuigen voldoet aan de extra voorschriften in de punten 1.1 en 1.2 van bijlage I.
10.
Wijzigingen van het merk van een systeem, onderdeel of technische eenheid na typegoedkeuring, maken de typegoedkeuring niet automatisch ongeldig, tenzij de oorspronkelijke kenmerken of technische parameters ervan zodanig worden gewijzigd dat de functionaliteit van de motor of het systeem voor verontreinigingsbeheersing wordt beïnvloed.
▼M1
11.
Om de goedkeuringsinstanties in staat te stellen de juiste werking van aanvullende emissiestrategieën te beoordelen, rekening houdend met het verbod op manipulatie-instrumenten van artikel 5, lid 2, van Verordening (EG) nr. 715/2007, verstrekt de fabrikant tevens een uitgebreid documentatiepakket zoals beschreven in bijlage I, aanhangsel 3a, van deze verordening.
▼M5
Voor voertuigen die worden goedgekeurd volgens de letters EB en EC zoals gedefinieerd in bijlage I, aanhangsel 6, tabel 1, voert de fabrikant een indicator (AES-melding of -timer) in om aan te geven wanneer een voertuig in AES-modus in plaats van in BES-modus actief is. De indicator wordt via de seriële poort van een standaarddiagnoseconnector beschikbaar gesteld op basis van een verzoek van een generisch scanapparaat. De ingeschakelde AES is te identificeren via het formele documentatiepakket.
▼M3
Het uitgebreide documentatiepakket wordt door de goedkeuringsinstantie van een kenmerk voorzien en gedateerd en wordt gedurende ten minste tien jaar na het verlenen van de goedkeuring door die instantie bewaard.
▼M3
Op verzoek van de fabrikant verricht de goedkeuringsinstantie een voorlopige beoordeling van de aanvullende emissiestrategie voor nieuwe voertuigtypen. In dat geval wordt de desbetreffende documentatie tussen twee en twaalf maanden voor het begin van de typegoedkeuringsprocedure aan de typegoedkeuringsinstantie verstrekt.
De goedkeuringsinstantie verricht een voorlopige beoordeling op basis van het in bijlage I, aanhangsel 3a, punt b), beschreven uitgebreide documentatiepakket dat door de fabrikant is verstrekt. De goedkeuringsinstantie verricht de beoordeling volgens de in bijlage I, aanhangsel 3b, beschreven methode. In uitzonderlijke en naar behoren gemotiveerde gevallen mag de goedkeuringsinstantie van die methode afwijken.
De voorlopige beoordeling van de aanvullende emissiestrategie door nieuwe voertuigtypen blijft gedurende 18 maanden geldig met het oog op de typegoedkeuring. Die periode kan met twaalf maanden worden verlengd indien de fabrikant aan de goedkeuringsinstantie aantoont dat er geen nieuwe technologieën op de markt beschikbaar zijn gekomen die de voorlopige beoordeling van de aanvullende emissiestrategie zouden veranderen.
▼M5
De goedkeuringsinstantie kan de werking van AES testen.
```

### eu-regulation-2017-1151 p-7d2b9981612978f39d39d562 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40006)

```text
„6.6. Banden en wielen
6.6.1. Band/wielcombinatie(s)
6.6.1.1. Assen
6.6.1.1.1. As 1: …
6.6.1.1.1.1. Bandenmaataanduiding: …
6.6.1.1.1.2. Belastingsindex: …
6.6.1.1.1.3. Snelheidscategoriesymbool (r)
6.6.1.1.1.4. Velgmaat(of -maten): …
6.6.1.1.1.5. Offset(s): …
6.6.1.1.2. As 2: …
6.6.1.1.2.1. Bandenmaataanduiding: …
6.6.1.1.2.2. Belastingsindex: …
6.6.1.1.2.3. Snelheidscategoriesymbool: …
6.6.1.1.2.4. Velgmaat (of -maten): …
6.6.1.1.2.5. Offset(s): …
enz.
6.6.1.2. Eventueel reservewiel: …
6.6.2. Boven- en ondergrenzen van de afrolstralen
6.6.2.1. As 1: … mm
6.6.2.2. As 2: … mm
```

### eu-regulation-2017-1151 p-51e0c51b45d7d5fc88bc8041 (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40006)

```text
6.6.2.3. As 3: …mm
6.6.2.4. As 4: …mm
enz.
6.6.3. Door de fabrikant van het voertuig aanbevolen bandenspanning: … kPa
6.6.4. Door de fabrikant aanbevolen ketting/band/wielcombinatie op de voor- en/of achteras die geschikt is voor het type voertuig: …
6.6.5. Korte beschrijving van het reservewiel voor tijdelijk gebruik (indien aanwezig): …”;
rr)
punt 9.1 wordt vervangen door:
„9.1. Type carrosserie met gebruikmaking van de in deel C van bijlage II bij Richtlijn 2007/46/EG gedefinieerde codes: …”;
ss)
punt 9.9.2.1 wordt vervangen door:
„9.9.2.1. Type en beschrijving van de voorziening: …”.
Wijzigingen van bijlage II bij Richtlijn 2007/46/EG
2) Bijlage II wordt als volgt gewijzigd:
a)
Aan het einde van de twee punten 1.3.1 en 3.3.1 van deel B van bijlage II, waarin de criteria voor „voertuiguitvoeringen” voor voertuigen van respectievelijk de klassen M1 en N1 worden gedefinieerd, moet de volgende tekst worden toegevoegd:
„ Als alternatief voor de onder criteria h), i) en j) kunnen voor de voertuigen die tot dezelfde uitvoering behoren alle tests voor het berekenen van de CO2-emissies, het elektriciteitsverbruik en het brandstofverbruik gezamenlijk worden verricht volgens bijlage XXI, subbijlage 6, bij Verordening (EU) 2017/1151.”;
b)
de volgende tekst wordt toegevoegd aan het einde van bijlage II, deel B, punt 3.3.1:
„k) het bestaan van een uniek pakket innoverende technologie, zoals beschreven in artikel 12 van Verordening (EU) nr. 510/2011 ( *3 ).
```

### eu-regulation-2017-1151 p-c107fecebc17d7a9fa898bdc (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40006)

```text
Wijzigingen van bijlage III bij Richtlijn 2007/46/EG
3) Bijlage III bij Richtlijn 2007/46/EG wordt als volgt gewijzigd:
a)
de punten 3 tot en met 3.1.1 worden vervangen door:
„3. AANDRIJVINGSENERGIEOMZETTER (k)
3.1. Fabrikant van de aandrijvingsenergieomzetter(s): …
3.1.1. Code van de fabrikant (zoals vermeld op de aandrijvingsenergieomzetter) of ander identificatiemiddel: …”;
b)
punt 3.2.1.8 wordt vervangen door:
„3.2.1.8. Nominaal motorvermogen (n): … kW bij … min–1 (volgens fabrieksopgave)”;
c)
de punten 3.2.12.2 tot en met 3.2.12.2.1 worden vervangen door:
„3.2.12.2. Systemen voor verontreinigingsbeheersing (indien niet elders vermeld)
3.2.12.2.1. Katalysator”;
d)
punt 3.2.12.2.1.11 wordt geschrapt;
e)
de punten 3.2.12.2.1.11.6. tot en met 3.2.12.2.1.11.7 worden geschrapt.
f)
punt 3.2.12.2.2 wordt vervangen door het volgende nieuwe punt:
```

### eu-regulation-2017-1151 p-9e17d0ae7b3f9eb6aa93ac51 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40008)

```text
Alle voertuigen
Batterij, volledig elektrisch
1.9.2009
1.1.2011
31.8.2019
ZY
n.v.t.
n.v.t.
Alle voertuigen
Batterij, volledig elektrisch
1.9.2009
1.1.2011
31.8.2019
ZZ
n.v.t.
n.v.t.
Alle voertuigen met een certificaat overeenkomstig punt 2.1.1 van bijlage I
PI, CI
1.9.2009
1.1.2011
```

### eu-regulation-2017-1151 p-246faa5a94716bf2297a6cde (cited by lk-46c1ed85-1f24-4d86-bc77-8a3956b40008)

```text
31.8.2019”.
BIJLAGE XVIII
BIJZONDERE BEPALINGEN BETREFFENDE DE BIJLAGEN I, II, III, VIII EN IX BIJ RICHTLIJN 2007/46/EG VAN DE RAAD
Wijzigingen van bijlage I bij Richtlijn 2007/46/EG
1) Bijlage I bij Richtlijn 2007/46/EG wordt als volgt gewijzigd:
a)
punt 2.6.1 wordt vervangen door:
„2.6.1. Verdeling van deze massa over de assen en, in het geval van een oplegger, een aanhangwagen met stijve dissel of een middenasaanhangwagen, de massa op het koppelpunt:
a)
minimum en maximum voor elke variant: …
b)
massa van elke uitvoering (er moet een matrix worden opgesteld): …”;
b)
de punten 3 tot en met 3.1.1 worden vervangen door:
„3. AANDRIJVINGSENERGIEOMZETTER (k)
3.1. Fabrikant van de aandrijvingsenergieomzetter(s): …
3.1.1. Code van de fabrikant (zoals vermeld op de aandrijvingsenergieomzetter) of ander identificatiemiddel: …”;
c)
punt 3.2.1.8 wordt vervangen door:
„3.2.1.8. Nominaal motorvermogen (n): … kW bij … min–1 (volgens fabrieksopgave)”;
```

### eu-regulation-2017-1151 p-f6d58bc4c3621ed3df714fb2 (context by lk-46c1ed85-1f24-4d86-bc77-8a3956b40008)

```text
d)
Het volgende nieuwe punt 3.2.2.1.1 wordt toegevoegd:
„3.2.2.1.1. RON, loodvrij: …”;
e)
punt 3.2.4.2.1 wordt vervangen door:
„3.2.4.2.1. Beschrijving van het systeem (common rail/inspuiteenheid/distributiepomp enz.): …”;
f)
punt 3.2.4.2.3 wordt vervangen door:
„3.2.4.2.3. Inspuit-/toevoerpomp”;
g)
punt 3.2.4.2.4 wordt vervangen door:
„3.2.4.2.4. Besturing van de motortoerentalbegrenzing”;
h)
punt 3.2.4.2.9.3 wordt vervangen door:
„3.2.4.2.9.3. Beschrijving van het systeem”;
i)
het volgende nieuwe punt 3.2.4.2.9.3.1.1 wordt toegevoegd:
„3.2.4.2.9.3.1.1. Versie van de ECU-software: …”;
j)
de punten 3.2.4.2.9.3.6. tot en met 3.2.4.2.9.3.8 worden vervangen door:
```

### eu-regulation-2017-1151 p-bdf17718585285035a3e3f53 (context by lk-487df410-fbff-4569-8696-a96d0a7fbd42, lk-8e24d9d3-508a-469b-9193-2b12f13e2d03, lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b)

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

### eu-regulation-2017-1151 p-e1e9dcb427c56e27e5053c97 (cited by lk-487df410-fbff-4569-8696-a96d0a7fbd42, lk-b7c6b39d-cc83-4f15-89a6-b989c638d4c9, lk-f3f13f4d-2ffa-4f7f-988a-b8fc47692b9b)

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

### eu-regulation-2017-1151 p-2c201bc6717476bea12388a2 (cited by lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63, lk-8e5c4d2a-b671-4af0-9c12-134aa490e109)

```text
worden duurzaamheidsdemonstraties waarbij de eerste test van type 1/I tot drie jaar na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 vastgestelde data overeenkomstig bijlage VII bij Verordening (EG) nr. 692/2008 is verricht en afgerond, door de goedkeuringsinstanties als gelijkwaardig erkend voor de naleving van de voorschriften van bijlage VII bij deze verordening.
▼M3
Voor de toepassing van dit punt geldt de mogelijkheid om testresultaten van overeenkomstig Verordening (EG) nr. 692/2008 verrichte en afgeronde procedures te gebruiken, alleen voor voertuigen van een WLTP-interpolatiefamilie die aan de uitbreidingsvoorschriften van punt 3.3.1 van bijlage I bij Verordening (EG) nr. 692/2008 voldoen.
▼B
6.
Om een eerlijke behandeling van eerder bestaande typegoedkeuringen te waarborgen, onderzoekt de Commissie welke gevolgen hoofdstuk V van Richtlijn 2007/46/EG heeft voor de toepassing van deze verordening.
▼M1
7.
Tot vijf jaar en vier maanden na de in artikel 10, leden 4 en 5, van Verordening (EG) nr. 715/2007 vermelde data zijn de voorschriften van bijlage IIIA, punt 2.1, niet van toepassing op typegoedkeuringen met betrekking tot emissies die krachtens Verordening (EG) nr. 715/2007 zijn verleend aan kleine fabrikanten zoals gedefinieerd in artikel 2, punt 32. In de periode tussen drie jaar en vijf jaar en vier maanden na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 vermelde data en tussen vier jaar en vijf jaar en vier maanden na de in artikel 10, lid 5, van Verordening (EG) nr. 715/2007 vermelde data houden kleine fabrikanten toezicht op de RDE-waarden van hun voertuigen en brengen zij daarover verslag uit.
▼M3
8.
Deel B van bijlage II is van toepassing op voertuigen van de categorieën M1 en M2 en categorie N1, klasse I, die zijn gebaseerd op typen die zijn goedgekeurd vanaf 1 januari 2019, en op voertuigen van categorie N1, klassen II en III, en categorie N2 die zijn gebaseerd op typen die zijn goedgekeurd vanaf 1 september 2019. Dat deel is ook van toepassing op alle voertuigen die zijn geregistreerd vanaf 1 september 2019 voor de categorieën M1 en M2 en categorie N1, klasse I, en op alle voertuigen die zijn geregistreerd vanaf 1 september 2020 voor categorie N1, klassen II en III, en categorie N2. In alle andere gevallen is deel A van bijlage II van toepassing.
9.
Met ingang van 1 januari 2020 voor de in artikel 4 bis bedoelde voertuigen van categorie M1, en categorie N1, klasse I, en met ingang van 1 januari 2021 voor de in artikel 4 bis bedoelde voertuigen van categorie N1, klassen II en III, weigeren de nationale instanties EG-typegoedkeuring of nationale typegoedkeuring te verlenen voor nieuwe voertuigtypen die niet aan artikel 4 bis voldoen, om redenen die verband houden met emissies of brandstofverbruik.
Met ingang van 1 januari 2021 voor de in artikel 4 bis bedoelde voertuigen van categorie M1, en categorie N1, klasse I, en met ingang van 1 januari 2022 voor de in artikel 4 bis bedoelde voertuigen van categorie N1, klassen II en III, verbieden de nationale instanties de registratie, de verkoop of het in het verkeer brengen van nieuwe voertuig die niet aan dat artikel voldoen.
10.
Met ingang van 1 september 2019 verbieden de nationale instanties de registratie, de verkoop of het in het verkeer brengen van nieuwe voertuigen die niet voldoen aan bijlage IX bij Richtlijn 2007/46/EG, zoals gewijzigd bij Verordening (EU) 2018/1832 ( 8 ).
Voor alle voertuigen die tussen 1 januari en 31 augustus 2019 worden geregistreerd op basis van nieuwe typegoedkeuringen die in dezelfde periode zijn verleend en waarvoor de in bijlage IX bij Richtlijn 2007/46/EG, zoals gewijzigd bij Verordening (EU) 2018/1832, vermelde informatie nog niet in het conformiteitscertificaat is opgenomen, stelt de fabrikant deze informatie op verzoek van een geaccrediteerd laboratorium of een technische dienst binnen vijf werkdagen kosteloos ter beschikking voor de doeleinden van tests overeenkomstig bijlage II.
11.
De voorschriften van artikel 4 bis zijn niet van toepassing op typegoedkeuringen die zijn verleend aan kleine fabrikanten.
```

### eu-regulation-2017-1151 p-2e5220d1c50b8882a341b64c (cited by lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63, lk-8e5c4d2a-b671-4af0-9c12-134aa490e109)

```text
▼M5
12.
Voor voertuigtypen met een bestaande geldige typegoedkeuring afgegeven vóór 1 september 2023 is geen nieuwe typegoedkeuring vereist indien de fabrikant aan de typegoedkeuringsinstantie verklaart dat de naleving van de voorschriften van deze verordening wordt gewaarborgd. Er zijn voorschriften die geen verband houden met het testen van het voertuig, waaronder vereiste verklaringen en gegevensvoorschriften, die van toepassing zijn.
13.
Voor voertuigtypen met een bestaande overeenkomstig emissienorm „Euro 6e” ( 9 ) afgegeven geldige typegoedkeuring waarvoor een fabrikant goedkeuring aanvraagt overeenkomstig emissienorm „Euro 6e-bis” (9) is geen nieuwe typegoedkeuring vereist indien de fabrikant aan de typegoedkeuringsinstantie verklaart dat de naleving van de voorschriften van emissienorm „Euro 6e-bis” gewaarborgd wordt. Er zijn voorschriften die geen verband houden met het testen van het voertuig, waaronder vereiste verklaringen en gegevensvoorschriften, die van toepassing zijn.
14.
Voor voertuigtypen met een bestaande overeenkomstig emissienorm „Euro 6e-bis” afgegeven geldige typegoedkeuring waarvoor een fabrikant goedkeuring aanvraagt overeenkomstig emissienorm „Euro 6e-bis-FCM” (9) is geen nieuwe typegoedkeuring vereist indien de fabrikant aan de typegoedkeuringsinstantie verklaart dat de naleving van de voorschriften van emissienorm „Euro 6e-bis-FCM” gewaarborgd wordt. Er zijn voorschriften die geen verband houden met het testen van het voertuig, waaronder vereiste verklaringen en gegevensvoorschriften, die van toepassing zijn.
▼B
```

### eu-regulation-2017-1151 p-94fcce970da7b60693133074 (context by lk-62b7a56f-5a8b-46c1-8c31-f21efb296b63)

```text
Artikel 16
Wijziging van Richtlijn 2007/46/EG
Richtlijn 2007/46/EG wordt gewijzigd overeenkomstig bijlage XVII bij deze verordening.
```

### eu-regulation-2017-1151 p-82715ff07f6f34e5e7213727 (context by lk-743ac94e-59ca-4fdc-984f-fce84a2a260e)

```text
3.2.12.2.7.2.
Lijst en doel van alle onderdelen die door het OBD-systeem worden bewaakt: …
3.2.12.2.7.3.
Beschrijving in woorden (algemene werkingsprincipes) voor:
3.2.12.2.7.3.1
Elektrische-ontstekingsmotoren:
3.2.12.2.7.3.1.1.
Bewaking van de katalysator: …
3.2.12.2.7.3.1.2.
Detectie van ontstekingsfouten: …
3.2.12.2.7.3.1.3.
Bewaking van de zuurstofsensor: …
3.2.12.2.7.3.1.4.
Andere door het OBD-systeem bewaakte onderdelen: …
3.2.12.2.7.3.2.
Compressieontstekingsmotoren
3.2.12.2.7.3.2.1.
Bewaking van de katalysator: …
3.2.12.2.7.3.2.2.
Bewaking van de deeltjesvanger: …
```

### eu-regulation-2017-1151 p-3954f6f691d2c19b961af515 (cited by lk-743ac94e-59ca-4fdc-984f-fce84a2a260e)

```text
3.2.12.2.7.3.2.3.
Bewaking van het elektronisch brandstofsysteem: …
3.2.12.2.7.3.2.5.
Andere door het OBD-systeem bewaakte onderdelen: …
3.2.12.2.7.4.
Criteria voor activering van de storingsindicator (MI) (vast aantal rijcycli of statistische methode): …
3.2.12.2.7.5.
Lijst van alle gebruikte OBD-uitvoercodes en -formaten (met telkens een verklaring): …
3.2.12.2.7.6.
De voertuigfabrikant moet de volgende aanvullende informatie verstrekken om de fabricage van OBD-compatibele vervangings- of onderhoudsonderdelen en van diagnose- en testapparatuur mogelijk te maken.
3.2.12.2.7.6.1.
Een beschrijving van het type en het aantal voorconditioneringscycli of van andere voorconditioneringsmethoden waaraan het voertuig bij de eerste typegoedkeuring is onderworpen en van de reden voor het gebruik ervan.
3.2.12.2.7.6.2.
Een beschrijving van het type OBD-demonstratiecyclus waaraan het voertuig bij de eerste typegoedkeuring is onderworpen met betrekking tot het onderdeel dat door het OBD-systeem wordt bewaakt.
3.2.12.2.7.6.3.
Een uitvoerige beschrijving van alle onderdelen die met een sensor worden gemeten in het kader van de strategie voor foutenopsporing en activering van de storingsindicator (vast aantal rijcycli of statistische methode), met inbegrip van een lijst van relevante secundaire parameters voor de sensormeting van elk door het OBD-systeem bewaakt onderdeel. Een lijst van alle OBD-uitvoercodes en -formaten (met telkens een verklaring) die worden gebruikt voor afzonderlijke, emissiegerelateerde onderdelen van de aandrijflijn en voor afzonderlijke, niet-emissiegerelateerde onderdelen, voor zover de bewaking van het onderdeel wordt gebruikt om te bepalen wanneer de storingsindicator wordt geactiveerd, inclusief met name een uitvoerige toelichting op de in modus $05 Test ID $21 tot FF, en in modus $06 verstrekte gegevens.
In het geval van voertuigtypen die gebruikmaken van een communicatielink volgens ISO 15765-4 „Road vehicles — Diagnostics on Controller Area Network (CAN) — Part 4: requirements for emissions-related systems”, moet voor elke bewaakte ID van het OBD-systeem een uitvoerige toelichting worden gegeven op de in modus $06 Test ID $00 tot FF verstrekte gegevens.
3.2.12.2.7.6.4.
De hierboven gevraagde informatie kan worden verstrekt door onderstaande tabel in te vullen:
3.2.12.2.7.6.4.1.
```

### eu-regulation-2017-1151 p-5e3e0b3bdaf8e8e36970a7bc (context by lk-743ac94e-59ca-4fdc-984f-fce84a2a260e)

```text
Lichte bedrijfsvoertuigen
Onderdeel
Foutcode
Bewakingsstrategie
Foutdetectiecriteria
MI-activeringscriteria
Secundaire parameters
Voorconditionering
Demonstratietest
Katalysator
P0420
Signalen van de zuurstofsensoren 1 en 2
Verschil tussen de signalen van sensor 1 en 2
3e cyclus
Toerentalbelasting van de motor, A/F-modus, katalysatortemperatuur
Twee cycli van type 1
Soort 1
3.2.12.2.8.
Ander systeem: …
3.2.12.2.8.2.
```

### eu-regulation-2017-1151 p-7b6188dc5f929b40aaa90f4f (context by lk-8e24d9d3-508a-469b-9193-2b12f13e2d03)

```text
Artikel 3
Typegoedkeuringsvoorschriften
▼M5
1.
Om EG-typegoedkeuring te verkrijgen wat emissies betreft, toont de fabrikant aan dat de voertuigen aan de voorschriften van deze verordening voldoen wanneer zij overeenkomstig de testprocedures in de bijlagen IIIA tot en met VIII, XI, XVI, XX, XXI en XXII worden getest. De fabrikant waarborgt tevens dat de referentiebrandstoffen aan de specificaties in bijlage IX voldoen.
▼B
2.
Voertuigen worden onderworpen aan de tests in figuur I.2.4 van bijlage I.
▼M5
In alle verwijzingen naar VN-Reglement nr. 154 zijn alleen de met de Europese Unie verband houdende voorschriften zoals gekenmerkt door niveau 1A van toepassing. Verwijzingen in VN-Reglement nr. 154 naar„gereguleerde emissies” worden begrepen als verwijzingen naar„verontreinigende emissies” in deze verordening.
▼B
3.
Als alternatief voor de voorschriften van de bijlagen II, V tot en met VIII, XI, XVI en XXI kunnen kleine fabrikanten EG-typegoedkeuring aanvragen voor een voertuigtype dat door een instantie van een derde land werd goedgekeurd op basis van de wetgevingshandelingen in punt 2.1 van bijlage I.
▼M5
De emissietests met het oog op de technische keuring van bijlage IV en de tests van het brandstofverbruik en de CO2-emissies van bijlage XXI zijn vereist om uit hoofde van dit lid EG-typegoedkeuring te verkrijgen wat emissies van het voertuig betreft.
▼B
De goedkeuringsinstantie stelt de Commissie in kennis van de omstandigheden van elke typegoedkeuring die uit hoofde van dit lid is verleend.
4.
In de punten 2.2 en 2.3 van bijlage I zijn specifieke voorschriften voor brandstoftankinlaten en elektronische systeembeveiliging opgenomen.
5.
```

### eu-regulation-2017-1151 p-c00f0f8b5b1752291a78121a (cited by lk-8e24d9d3-508a-469b-9193-2b12f13e2d03)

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

### eu-regulation-2017-1151 p-f8d61ee6c98e226edc5dbc1d (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e103)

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

### eu-regulation-2017-1151 p-d0747c2c4a81aae742ca7182 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e103, lk-8e5c4d2a-b671-4af0-9c12-134aa490e104)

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

### eu-regulation-2017-1151 p-b5e8517c9ba9d4b27ca53a99 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e103, lk-8e5c4d2a-b671-4af0-9c12-134aa490e104, lk-8e5c4d2a-b671-4af0-9c12-134aa490e105)

```text
29)
„ontstekingsfout” : het niet ontbranden van het mengsel in de cilinder van een elektrische-ontstekingsmotor door het ontbreken van een vonk, gebrekkige brandstofdosering, slechte compressie of andere oorzaken;
30)
„koudstartsysteem of -voorziening” : systeem dat het lucht-brandstofmengsel in de motor tijdelijk verrijkt om het starten te vergemakkelijken;
31)
„vermogensafnamehandeling of -voorziening” : een door de motor aangedreven voorziening waarmee in het voertuig gemonteerde hulpapparatuur van energie wordt voorzien;
▼M1
32)
„kleine fabrikant” :
een fabrikant die wereldwijd minder dan 10 000 eenheden heeft geproduceerd voor het jaar voorafgaand aan dat waarvoor de typegoedkeuring is verleend, en:
a)
geen deel uitmaakt van een groep onderling verbonden fabrikanten, of
b)
deel uitmaakt van een groep onderling verbonden fabrikanten die wereldwijd minder dan 10 000 eenheden heeft geproduceerd voor het jaar voorafgaand aan dat waarvoor de typegoedkeuring is verleend, of
c)
deel uitmaakt van een groep onderling verbonden fabrikanten, maar zijn eigen productiefaciliteiten en een eigen ontwerpcentrum beheert;
▼M1
32 bis)
„eigen productiefaciliteiten” : een productie- of assemblagefabriek die door de fabrikant wordt gebruikt voor het voor die fabrikant produceren of assembleren van nieuwe voertuigen, met inbegrip van voor de uitvoer bestemde voertuigen;
32 ter)
```

### eu-regulation-2017-1151 p-8f3061e41f0f1113c1244c60 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e104, lk-8e5c4d2a-b671-4af0-9c12-134aa490e105)

```text
„eigen ontwerpcentrum” : een faciliteit waar het volledige voertuig wordt ontworpen en ontwikkeld en die door de fabrikant wordt beheerd en gebruikt;
32 quater)
„zeer kleine fabrikant” : een kleine fabrikant in de zin van punt 32 die voor het jaar voorafgaand aan dat waarvoor typegoedkeuring wordt verleend, minder dan 1 000 voertuigen in de Unie heeft geregistreerd;
▼M2 —————
▼M3
33)
„puur-ICE-voertuig” : voertuig waarbij alle aandrijfenergieomzetters interne verbrandingsmotoren (internal combustion engines — ICE's) zijn;
▼B
34)
„puur elektrisch voertuig” (PEV) : een voertuig met een aandrijflijn die uitsluitend elektrische machines als aandrijfenergieomzetters en uitsluitend oplaadbare elektrische-energieopslagsystemen als aandrijfenergieopslagsystemen omvat;
35)
„brandstofcel” : een energieomzetter die chemische energie (input) omzet in elektrische energie (output) of omgekeerd;
36)
„brandstofcelvoertuig” (FCV) : een voertuig met een aandrijflijn die uitsluitend een of meer brandstofcellen en elektrische machines als aandrijfenergieomzetters omvat;
37)
„nettovermogen” : het vermogen dat op een testbank wordt vastgesteld aan het uiteinde van de krukas of het equivalent ervan bij het overeenkomstige motortoerental, met hulpapparatuur, getest overeenkomstig bijlage XX (Meting van het nettovermogen en het maximumvermogen gedurende 30 minuten van de elektrische aandrijflijn) en bepaald onder atmosferische referentieomstandigheden;
▼M3
38)
„nominaal motorvermogen” (Prated) : maximaal nettovermogen van de motor in kW, gemeten volgens de voorschriften van bijlage XX;
▼B
```

### eu-regulation-2017-1151 p-35843028f4aa60c138c1b6cc (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e105)

```text
39)
„maximumvermogen gedurende 30 minuten” : het maximale nettovermogen, vastgesteld overeenkomstig punt 5.3.2 van VN/ECE-Reglement nr. 85 ( 4 ), dat een elektrische aandrijving bij gelijkstroomspanning kan leveren;
40)
„koudstart” : in het kader van de bewaking van de verhouding van de prestaties tijdens het gebruik van OBD-bewakingsfuncties, een motorkoelmiddeltemperatuur (of gelijkwaardige temperatuur) bij het starten van de motor van 35 °C of minder en maximaal 7 °C hoger dan de omgevingstemperatuur, indien bekend;
41)
„emissies onder reële rijomstandigheden” (RDE) : de emissies van een voertuig onder normale gebruiksomstandigheden;
42)
„draagbaar emissiemeetsysteem” (PEMS) : draagbaar emissiemeetsysteem dat voldoet aan de voorschriften van aanhangsel 1 van bijlage IIIA;
43)
„primaire emissiestrategie” : een emissiestrategie die over het hele toerental- en belastingsbereik van het voertuig actief is, tenzij een aanvullende emissiestrategie is geactiveerd;
44)
„aanvullende emissiestrategie” : een emissiestrategie die naar aanleiding van een specifieke reeks omgevings- of bedrijfsomstandigheden actief wordt en een primaire emissiestrategie vervangt of wijzigt met een specifiek doeleinde, en die alleen operationeel blijft zolang deze omstandigheden zich voordoen;
▼M3
45)
„brandstoftanksysteem” : systeem voor de opslag van brandstof, bestaande uit de brandstoftank, de brandstofvuller, de tankdop en de brandstofpomp, wanneer die in of op de brandstoftank gemonteerd is;
46)
„permeabiliteitsfactor” (PF) : de factor die bepaald wordt op basis van de koolwaterstofverliezen gedurende een periode en die gebruikt wordt om de definitieve verdampingsemissies te bepalen;
47)
„eenlagige niet-metalen tank” : een brandstoftank gebouwd met één laag niet-metalen materiaal, met inbegrip van gefluoreerde/gesulfoneerde materialen;
48)
```

### eu-regulation-2017-1151 p-8470037994d9c71bd5bd07ce (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e108)

```text
Artikel 12
Bestuursrechtelijke bepalingen voor de EG-typegoedkeuring van een vervangingsvoorziening voor verontreinigingsbeheersing als technische eenheid
1.
Wanneer aan alle desbetreffende voorschriften is voldaan, verleent de goedkeuringsinstantie EG-typegoedkeuring voor een vervangingsvoorziening voor verontreinigingsbeheersing als technische eenheid en kent zij een typegoedkeuringsnummer toe volgens het in bijlage VII bij Richtlijn 2007/46/EG beschreven nummeringssysteem.
De goedkeuringsinstantie mag hetzelfde nummer niet aan een ander type vervangingsvoorziening voor verontreinigingsbeheersing toekennen.
Het goedgekeurde type vervangingsvoorziening voor verontreinigingsbeheersing mag wel onder hetzelfde typegoedkeuringsnummer op een aantal verschillende voertuigtypen worden gebruikt.
2.
Voor de toepassing van lid 1 geeft de goedkeuringsinstantie een EG-typegoedkeuringscertificaat af, dat is opgesteld volgens het model in aanhangsel 2 van bijlage XIII.
3.
Indien de aanvrager van de typegoedkeuring aan de goedkeuringsinstantie of de technische dienst kan aantonen dat de vervangingsvoorziening voor verontreinigingsbeheersing van een type is dat in punt 2.3 van het addendum bij aanhangsel 4 van bijlage I is aangegeven, hoeft voor het verlenen van een typegoedkeuring de naleving van de voorschriften van punt 4 van bijlage XIII niet te worden gecontroleerd.
▼M5 —————
▼B
```

### eu-regulation-2017-1151 p-f548c9657348e5a26b4c7ae7 (cited by lk-8e5c4d2a-b671-4af0-9c12-134aa490e108)

```text
Artikel 15
Overgangsbepalingen
1.
Fabrikanten mogen tot en met 31 augustus 2017 voor voertuigen van de categorieën M1, M2 en N1, klasse I, en tot en met 31 augustus 2018 voor voertuigen van categorie N1, klassen II en III, en van categorie N2, verzoeken om typegoedkeuring krachtens deze verordening. Indien een dergelijk verzoek niet wordt ingediend, is Verordening (EG) nr. 692/2008 van toepassing.
▼M2
2.
Met ingang van 1 september 2017 voor voertuigen van de categorieën M1, M2 en N1, klasse I, en met ingang van 1 september 2018 voor voertuigen van categorie N1, klassen II en III, en van categorie N2, weigeren de nationale instanties EG-typegoedkeuring of nationale typegoedkeuring te verlenen voor nieuwe voertuigtypen die niet aan de voorschriften van deze verordening voldoen, om redenen die verband houden met emissies of brandstofverbruik.
▼M3
Met ingang van 1 september 2019 weigeren de nationale instanties EG-typegoedkeuring of nationale typegoedkeuring te verlenen voor nieuwe voertuigtypen die niet aan de voorschriften van bijlage VI voldoen, om redenen die verband houden met emissies of brandstofverbruik. Op verzoek van de fabrikant mag tot en met 31 augustus 2019 de in bijlage 7 bij VN/ECE-Reglement nr. 83 beschreven testprocedure voor verdampingsemissies of de in bijlage VI bij Verordening (EG) nr. 692/2008 beschreven testprocedure voor verdampingsemissies nog worden gebruikt met het oog op typegoedkeuring krachtens deze verordening.
▼M2
3.
Met ingang van 1 september 2018 voor voertuigen van de categorieën M1, M2 en N1, klasse I, en met ingang van 1 september 2019 voor voertuigen van categorie N1, klassen II en III, en van categorie N2, beschouwen de nationale instanties de certificaten van overeenstemming van nieuwe voertuigen die niet aan de voorschriften van deze verordening voldoen, als niet langer geldig voor de toepassing van artikel 26 van Richtlijn 2007/46/EG, en verbieden zij de registratie, de verkoop of het in het verkeer brengen van dergelijke voertuigen, om redenen die verband houden met emissies of brandstofgebruik.
Voor nieuwe voertuigen die vóór 1 september 2019 worden geregistreerd, kan op verzoek van de fabrikant de testprocedure voor verdampingsemissies zoals vastgesteld in bijlage 7 bij VN/ECE-Reglement nr. 83, in plaats van de procedure zoals vastgesteld in bijlage VI bij deze verordening, worden toegepast met het oog op de bepaling van de verdampingsemissies van het voertuig.
▼M3
Met uitzondering van voertuigen die overeenkomstig de procedure van bijlage VI bij Verordening (EG) nr. 692/2008 zijn goedgekeurd voor verdampingsemissies, verbieden de nationale instanties met ingang van 1 september 2019 de registratie, de verkoop of het in het verkeer brengen van nieuwe voertuigen die niet aan bijlage VI bij deze verordening voldoen.
▼B
4.
De volgende bepalingen gelden tot drie jaar na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 genoemde data voor nieuwe voertuigtypen en tot vier jaar na in artikel 10, lid 5, van die verordening genoemde data voor nieuwe voertuigen:
▼M1
a)
```

### eu-regulation-2017-1151 p-261b5efcac6535c19b980920 (context by lk-8e5c4d2a-b671-4af0-9c12-134aa490e108, lk-8e5c4d2a-b671-4af0-9c12-134aa490e109)

```text
de voorschriften van bijlage IIIA, punt 2.1, zijn niet van toepassing, met uitzondering van de voorschriften voor het deeltjesaantal (PN);
▼B
b)
de voorschriften van bijlage IIIA met uitzondering van die van punt 2.1, met inbegrip van de voorschriften inzake de uit te voeren RDE-tests en de te registreren en beschikbaar te maken gegevens, zijn alleen van toepassing op nieuwe typegoedkeuringen die krachtens Verordening (EG) nr. 715/2007 zijn verleend vanaf 27 juli 2017;
c)
de voorschriften van bijlage IIIA zijn niet van toepassing op typegoedkeuringen die zijn verleend aan kleine fabrikanten.
▼M3 —————
▼M1
Indien voor een voertuig vóór 1 september 2017, bij voertuigen van categorie M en categorie N1, klasse I, of vóór 1 september 2018 bij voertuigen van categorie N1, klassen II en III, en categorie N2, typegoedkeuring is verleend krachtens de voorschriften van Verordening (EG) nr. 715/2007 en de uitvoeringshandelingen daarvan, wordt dat voertuig niet geacht onder een nieuw type te vallen voor de toepassing van de eerste alinea. Dit geldt ook voor nieuwe typen die uit het oorspronkelijke type zijn gecreëerd, indien dat uitsluitend is gebeurd vanwege de toepassing van de nieuwe definitie van het type in artikel 2, punt 1, van deze verordening. In die gevallen wordt de toepassing van deze alinea vermeld in deel II.5 Opmerkingen van het EG-typegoedkeuringscertificaat, zoals vastgesteld in bijlage I, aanhangsel 4, van Verordening (EU) 2017/1151, met een verwijzing naar de vorige typegoedkeuring;
▼B
5.
Tot 8 jaar na de data in artikel 10, lid 4, van Verordening (EG) nr. 715/2007:
▼M2
a)
worden tests van type 1/I die tot drie jaar na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 vastgestelde data overeenkomstig bijlage III bij Verordening (EG) nr. 692/2008 zijn verricht, door de goedkeuringsinstantie erkend voor de productie van slecht functionerende of defecte onderdelen voor het nabootsen van storingen om de voorschriften van bijlage XI bij deze verordening te beoordelen;
▼M3
b)
worden, ten aanzien van voertuigen van een WLTP-interpolatiefamilie die aan de uitbreidingsvoorschriften van punt 3.1.4 van bijlage I bij Verordening (EG) nr. 692/2008 voldoen, procedures die tot 3 jaar na de in artikel 10, lid 4, van Verordening (EG) nr. 715/2007 vermelde data overeenkomstig punt 3.13 van bijlage III bij Verordening (EG) nr. 692/2008 zijn verricht, door de goedkeuringsinstantie aanvaard voor de naleving van de voorschriften van bijlage XXI, subbijlage 6, aanhangsel 1, bij deze verordening;
▼M2
c)
```

### eu-regulation-2017-1151 p-88798b6919e0e6942d166ada (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0001)

```text
Ja
Ja
Ja
Ja
Ja
Ja
Ja
Ja
OBFCM
Ja
—
—
—
—
—
—
Ja
(beide brandstoffen)
Ja
Ja
```

### eu-regulation-2017-1151 p-9e92b900d9fd5221e74341c9 (cited by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0001)

```text
—
—
(1)
Specifieke testprocedures voor waterstofvoertuigen en flexfuelvoertuigen op biodiesel worden later vastgesteld
(2)
De grenswaarden voor deeltjesmassa en deeltjesaantal en de respectieve meetprocedures zijn alleen van toepassing op voertuigen met motoren met directe inspuiting.
(3)
Wanneer een bifuelvoertuig met een flexfuelvoertuig wordt gecombineerd, zijn beide testvoorschriften van toepassing.
(4)
Als het voertuig op waterstof loopt, worden alleen NOx-emissies bepaald.
(5)
De grenswaarden voor deeltjesmassa en deeltjesaantal en de respectieve meetprocedures zijn niet van toepassing.
(6)
De RDE-test die het deeltjesaantal meet, is alleen van toepassing op voertuigen waarvoor Euro 6 PN-emissiegrenswaarden zijn vastgesteld in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007.
(7)
Zie voor de toepasselijkheid van gemeten bestanddelen op brandstoffen en voertuigtechnologie en derhalve op meetprocedures de emissiegrenswaarden zoals vastgesteld in tabel 2 van bijlage I bij Verordening (EG) nr. 715/2007.
(8)
Een eigenlijke test is mogelijk niet nodig, zie VN-Reglement nr. 24 voor nadere informatie.
▼M6
(9)
```

### eu-regulation-2017-1151 p-9f1f36d3443fbd67328fcee9 (context by lk-91d405dc-19ac-4f2d-98a3-08bbd1bc0001)

```text
Als het voertuig op waterstof loopt, wordt alleen het brandstofverbruik bepaald.
(10)
Het meten van CO2-emissies is niet vereist.
3. UITBREIDING VAN TYPEGOEDKEURINGEN
3.1. Uitbreidingen in verband met de uitlaatemissies (tests van type 1 en type 2 en OBFCM)
3.1.1. De typegoedkeuring wordt uitgebreid tot voertuigen die voldoen aan de voorschriften van punt 7.4 van VN-Reglement nr. 154. De verontreinigende emissies voldoen aan de in bijlage I, tabel 2, bij Verordening (EG) nr. 715/2007 vastgestelde grenswaarden.
3.2. Uitbreiding in verband met verdampingsemissies (test van type 4)
3.2.1. Voor overeenkomstig bijlage 6 bij VN/ECE-Reglement nr. 83 [NEDC, 1 dag] of de bijlage bij Verordening (EU) 2017/1221 [NEDC, 2 dagen] verrichte tests wordt de typegoedkeuring uitgebreid tot voertuigen met een systeem ter beheersing van de verdampingsemissies die aan de volgende voorwaarden voldoen:
3.2.1.1. het basisprincipe van de dosering van het brandstof/luchtmengsel is gelijk;
3.2.1.2. de vorm van de brandstoftank is identiek en het materiaal van de brandstoftank en vloeibare-brandstofslangen zijn technisch equivalent;
3.2.1.3. het meest ongunstige voertuig met betrekking tot de dwarsdoorsnede en de approximatieve lengte van de slangen wordt getest. De technische dienst die met de typegoedkeuringstests is belast, beslist of niet-identieke damp/vloeistofscheiders worden geaccepteerd;
3.2.1.4. de inhoud van de brandstoftank mag ten hoogste ± 10 % variëren;
3.2.1.5. de afstelling van de tankontlastklep is identiek;
3.2.1.6. de opslagmethode voor de brandstofdamp is identiek, d.w.z. vorm en inhoud van het opvangapparaat, opslagmedium, luchtfilter (voor zover dit wordt gebruikt ter beheersing van de verdampingsemissie) enz.;
3.2.1.7. de methode voor het afzuigen van de opgeslagen damp is identiek (bv. luchtstroom, beginpunt of afzuigvolume gedurende de voorconditioneringscyclus);
3.2.1.8. de methode voor het dichten en ontluchten van het brandstofdoseersysteem is identiek.
3.2.2. Voor overeenkomstig bijlage VI [WLTP, 2 dagen] verrichte tests wordt de typegoedkeuring uitgebreid tot voertuigen die tot een goedgekeurde verdampingsemissiefamilie behoren zoals gedefinieerd in punt 6.6.3 van VN-Reglement nr. 154.
3.3. Uitbreiding in verband met de duurzaamheid van voorzieningen voor verontreinigingsbeheersing (test van type 5)
3.3.1. De verslechteringsfactoren worden uitgebreid tot verschillende voertuigen en voertuigtypen, mits aan de voorschriften van punt 7.6. van VN-Reglement nr. 154 is voldaan.
3.4. Uitbreiding in verband met OBD
```

### eu-regulation-2017-1151 p-4dcdfac01936816e85e23a9c (context by lk-9a8b7337-7ff9-4e99-bcd7-93a968fc3c5a)

```text
Aanhangsel 2
Model van het EG-typegoedkeuringscertificaat
Aanhangsel 3
Voorbeeld van EG-typegoedkeuringsmerk
Bijlage XIV
—
BIJLAGE XV
—
BIJLAGE XVI
Voorschriften voor voertuigen die gebruikmaken van een reagens voor het uitlaatgasnabehandelingssysteem
BIJLAGE XVII
Wijzigingen van Verordening (EG) nr. 692/2008
BIJLAGE XVIII
Wijzigingen van Richtlijn 2007/46/EG
BIJLAGE XIX
Wijzigingen van Verordening (EU) nr. 1230/2012
BIJLAGE XX
Meting van het nettovermogen en het maximumvermogen gedurende 30 minuten van elektrische aandrijvingen
BIJLAGE XXI
Procedure voor emissietests van type 1
```

### eu-regulation-2017-1151 p-a396a702bc81399cefef21e5 (cited by lk-9a8b7337-7ff9-4e99-bcd7-93a968fc3c5a, lk-cd84ab31-bf28-4dcf-80f3-13c173cba8a2)

```text
BIJLAGE XXII
Instrumenten voor de meting van het brandstof- en/of elektriciteitsverbruik aan boord van het voertuig
▼B
BIJLAGE I
BESTUURSRECHTELIJKE BEPALINGEN VOOR EG-TYPEGOEDKEURING
1. EXTRA VOORSCHRIFTEN VOOR HET VERLENEN VAN EG-TYPEGOEDKEURING
1.1. Extra voorschriften voor mono- en bifuelvoertuigen op gas
▼M5
1.1.1. De extra voorschriften voor het verlenen van typegoedkeuring voor monofuelvoertuigen op gas en bifuelvoertuigen op gas zijn die van punt 5.9. van VN-Reglement nr. 154. De verwijzing naar het informatiedocument in punt 5.9.1. van VN-Reglement nr. 154 wordt gelezen als een verwijzing naar aanhangsel 3 van bijlage I bij deze verordening.
1.2. Extra voorschriften voor flexfuelvoertuigen
De extra voorschriften voor het verlenen van typegoedkeuring voor flexfuelvoertuigen zijn die van punt 5.8 van VN-Reglement nr. 154.
2. EXTRA TECHNISCHE VOORSCHRIFTEN EN TESTS
2.1. Kleine fabrikanten
2.1.1. Lijst van wetgevingshandelingen zoals bedoeld in artikel 3, lid 3:
Wetgevingshandeling
Voorschriften
The California Code of Regulations, titel 13, punten 1961(a) en 1961(b)(1)(C)(1), van toepassing op voertuigen van modeljaar 2001 en later, 1968,1, 1968,2, 1968,5, 1976 en 1975, uitgegeven door Barclay’s Publishing.
Typegoedkeuring moet worden verleend krachtens de California Code of Regulations van toepassing op het recentste modeljaar van het lichte bedrijfsvoertuig.
2.2. Brandstoftankinlaten
2.2.1. De voorschriften voor brandstoftankinlaten zijn die van de punten 6.1.5 en 6.1.6 van VN-Reglement nr. 154.
```

### eu-regulation-2017-1151 p-a74db5f227dd76f5d327d5f7 (cited by lk-9a8b7337-7ff9-4e99-bcd7-93a968fc3c5a, lk-cd84ab31-bf28-4dcf-80f3-13c173cba8a2)

```text
2.3. Bepalingen inzake de veiligheid van elektronische systemen
2.3.1. De voorschriften voor de veiligheid van elektronische systemen van punt 6.1.7 van VN-Reglement nr. 154 moeten worden nageleefd. De doeltreffende toepassing van deze strategieën om de emissiebeheersingssystemen te beveiligen kan worden getest tijdens de typegoedkeuring en/of het markttoezicht.
2.3.2. De fabrikanten zorgen ervoor dat herprogrammering van de kilometerstand, het boordnetwerk of enige regeleenheid in de aandrijflijn en indien aanwezig de zendeenheid voor gegevensuitwisseling op afstand onmogelijk is. De fabrikanten passen systematische manipulatiebestrijdingsstrategieën en schrijfbeveiliging toe om de integriteit van de kilometerstand te beschermen. Methoden die een afdoende mate van manipulatiebeveiliging bieden, worden door de goedkeuringsinstantie goedgekeurd. De doeltreffende toepassing van deze strategieën om de kilometerteller te beveiligen, kan worden getest tijdens de typegoedkeuring en/of het markttoezicht.
2.4. Toepassing van tests
2.4.1. Figuur I.2.4 illustreert de toepassing van de tests voor de typegoedkeuring van een voertuig. De specifieke testprocedures zijn beschreven in de bijlagen II, IIIA, IV, V, VI, VII, VIII, XI, XVI, XX, XXI en XXII.
Figuur I.2.4
Toepassing van de testvoorschriften voor typegoedkeuring en uitbreidingen
Voertuigcategorie
Voertuigen met elektrischeontstekingsmotor, inclusief hybriden (1) (2)
Voertuigen met compressieontstekingsmotor, inclusief hybriden
Puur elektrische voertuigen
Waterstofcelvoertuigen
Monofuel
Bifuel (3)
Flexfuel (3)
Monofuel
Referentiebrandstof
Benzine
Lpg
Aardgas/ biomethaan
```

### eu-regulation-2017-1151 p-6192dfe80d87899647d750d8 (context by lk-b19c3a84-527e-4e31-bf65-1408eac2000a)

```text
Bij nationale geschillen over het zwavelgehalte moet een beroep worden gedaan op hetzij EN ISO 20846, hetzij EN ISO 20884 overeenkomstig de verwijzing in de nationale bijlage bij EN 228.
(4)
Het eigenlijke zwavelgehalte van de voor de test van type 6 gebruikte brandstof rapporteren.
(5)
Ethanol die aan de specificatie van EN 15376 voldoet, is de enige zuurstofhoudende verbinding die opzettelijk aan deze referentiebrandstof moet worden toegevoegd.
(6)
Het gehalte aan loodvrije benzine mag worden bepaald als 100 min de som van het percentage water en alcoholen.
(7)
Fosfor-, ijzer-, mangaan- of loodhoudende verbindingen mogen niet opzettelijk aan deze referentiebrandstof worden toegevoegd.
BIJLAGE X
Gereserveerd
▼M5
BIJLAGE XI
Boorddiagnosesystemen (obd-systemen) voor motorvoertuigen
1. INLEIDING
1.1. In deze bijlage worden de functionele aspecten van boorddiagnosesystemen (OBD-systemen) ter beheersing van de emissies van motorvoertuigen beschreven.
2. ALGEMENE EISEN
Voor deze bijlage gelden de voorschriften voor OBD-systemen in punt 6.8 van VN-Reglement nr. 154.
3. ADMINISTRATIEVE BEPALINGEN BETREFFENDE GEBREKEN VAN OBD-SYSTEMEN
3.1. De administratieve bepalingen voor gebreken van OBD-systemen zoals vermeld in artikel 6, lid 2, zijn die van punt 4 van bijlage C5 bij VN-Reglement nr. 154, met de volgende uitzonderingen:
```

### eu-regulation-2017-1151 p-acc1197a59fabf9ac5d9600a (cited by lk-b19c3a84-527e-4e31-bf65-1408eac2000a, lk-b19c3a84-527e-4e31-bf65-1408eac2000c)

```text
3.2. De verwijzing naar de „OBD-grenswaarden” in punt 4.2.2 van bijlage C5 bij VN-Reglement nr. 154 wordt gelezen als een verwijzing naar de OBD-grenswaarden in tabel 4A van punt 6.8.2 van VN-Reglement nr. 154.
3.3. Punt 4.6, tweede alinea, van bijlage C5 bij VN-Reglement nr. 154 wordt als volgt gelezen:
„De typegoedkeuringsinstantie deelt haar beslissing mee om een verzoek in verband met een gebrek te accepteren overeenkomstig artikel 6, lid 2.”.
4. TECHNISCHE VEREISTEN
Voor deze bijlage gelden de definities, voorschriften en tests voor OBD-systemen in de punten 3.10, 4, 5.10, 6.8 en bijlage C5 bij VN-Reglement nr. 154. De prestatievoorschriften tijdens het gebruik zijn gespecificeerd in aanhangsel 1.
Aanhangsel 1
PRESTATIES TIJDENS HET GEBRUIK
1.1. Algemene voorschriften
De technische voorschriften en specificaties zijn die van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83, met de in de punten 1.1.1 tot en met 1.1.6 beschreven uitzonderingen en extra voorschriften.
1.1.1. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.5, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
Voor nieuwe typegoedkeuringen en nieuwe voertuigen geldt tot drie jaar na de in artikel 10, leden 4 en 5, van Verordening (EG) nr. 715/2007 genoemde data een IUPR van ten minste 0,1 voor de in punt 3.3.4.7 van bijlage 11 bij VN/ECE-Reglement nr. 83 voorgeschreven bewakingsfunctie.
1.1.2. De voorschriften van bijlage 11, aanhangsel 1, punt 7.1.7, bij VN/ECE-Reglement nr. 83 worden als volgt gelezen:
De fabrikant toont tegenover de goedkeuringsinstantie en, op verzoek, tegenover de Commissie aan dat alle bewakingsfuncties die overeenkomstig bijlage 11, aanhangsel 1, punt 7.6, bij VN/ECE-Reglement nr. 83 door het OBD-systeem moeten worden gemeld, aan deze statistische voorwaarden voldoen, zulks uiterlijk 18 maanden nadat het eerste voertuigtype met IUPR binnen een OBD-familie in de handel is gebracht en vervolgens om de 18 maanden. Daartoe moet voor OBD-families met meer dan 1 000 registraties in de Unie, die tijdens de bemonsteringsperiode worden bemonsterd, de in bijlage II beschreven procedure worden toegepast, onverminderd bijlage 11, aanhangsel 1, punt 7.1.9, bij VN/ECE-Reglement nr. 83.
Behalve de voorschriften van bijlage II en ongeacht het resultaat van de in punt 2 van bijlage II beschreven controle, past de instantie die de goedkeuring heeft verleend, de in aanhangsel 1 van bijlage II beschreven controle van de conformiteit tijdens het gebruik voor IUPR toe in een passend aantal willekeurig bepaalde gevallen. „In een passend aantal willekeurig bepaalde gevallen” wil zeggen dat deze maatregel een afschrikkingseffect heeft op niet-naleving van de voorschriften van punt 3 van deze bijlage of op het verstrekken van gemanipuleerde, valse of niet-representatieve gegevens voor de controle. Als geen bijzondere omstandigheden gelden en geen bijzondere omstandigheden door de typegoedkeuringsinstanties kunnen worden aangetoond, wordt de aselecte toepassing van de controle van de conformiteit tijdens het gebruik op 5 % van de OBD-families waarvoor typegoedkeuring is verleend, toereikend geacht voor de naleving van dit voorschrift. Daartoe kunnen de typegoedkeuringsinstanties regelingen treffen met de fabrikant om dubbele tests van een bepaalde OBD-familie te beperken, zolang deze regelingen geen afbreuk doen aan het afschrikkingseffect van de controle van de conformiteit tijdens het gebruik door de typegoedkeuringsinstantie zelf op niet-naleving van de voorschriften van punt 3 van deze bijlage. Gegevens die in het kader van monitoringtestprogramma’s door de lidstaten zijn verzameld, mogen voor de controles van de conformiteit tijdens het gebruik worden aangewend. Op verzoek verstrekken de typegoedkeuringsinstanties de Commissie en andere typegoedkeuringsinstanties gegevens over de uitgevoerde controles en aselecte controles van de conformiteit tijdens het gebruik, inclusief over de toegepaste methoden om te bepalen in welke gevallen de aselecte controle van de conformiteit tijdens het gebruik wordt uitgevoerd.
1.1.3. Niet-naleving van de voorschriften van bijlage 11, aanhangsel 1, punt 7.1.6, bij VN/ECE-Reglement nr. 83, vastgesteld door in punt 1.1.2 van dit aanhangsel of in bijlage 11, aanhangsel 1, punt 7.1.9, van VN/ECE-Reglement nr. 83 beschreven tests, wordt beschouwd als inbreuk waarvoor de in artikel 13 van Verordening (EG) nr. 715/2007 vermelde sancties worden opgelegd. Dit belet niet dat dergelijke sancties ook kunnen worden getroffen bij andere inbreuken op andere bepalingen van Verordening (EG) nr. 715/2007 of van deze verordening, waarin niet uitdrukkelijk naar artikel 13 van Verordening (EG) nr. 715/2007 wordt verwezen.
1.1.4. Bijlage 11, aanhangsel 1, punt 7.6.1, bij VN/ECE-Reglement nr. 83 wordt vervangen door:
„7.6.1.
Het OBD-systeem maakt overeenkomstig de in punt 6.5.3.2, onder a), van bijlage C5 bij VN-Reglement nr. 154 melding van het aantal ontstekingscycli en de algemene noemer, alsook van de afzonderlijke tellers en noemers voor de volgende bewakingsfuncties, als die overeenkomstig deze bijlage op het voertuig aanwezig moeten zijn:
a)
katalysatoren (afzonderlijke melding voor elke cilinderrij);
```

### eu-regulation-2017-1151 p-1474ec327ef1874fe7de8636 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac2000a, lk-b19c3a84-527e-4e31-bf65-1408eac2000b, lk-b19c3a84-527e-4e31-bf65-1408eac2000c)

```text
b)
zuurstof-/uitlaatgassensoren, inclusief secundaire zuurstofsensoren (afzonderlijke melding voor elke sensor);
c)
verdampingssysteem;
d)
EGR-systeem;
e)
VVT-systeem;
f)
secundaire-luchtsysteem;
g)
deeltjesvanger/-filter:
h)
NOx-nabehandelingssysteem (bv. NOx-absorberende inrichting, NOx-systeem met reagens/katalysator);
i)
compressordrukregelsysteem.”
1.1.5. Punt 7.6.2 van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83 wordt als volgt gelezen:
„7.6.2.
Voor specifieke onderdelen of systemen met meervoudige bewakingsfuncties, waarvan overeenkomstig dit punt melding moet worden gemaakt (bv. de zuurstofsensor van cilinderrij 1 kan meerdere bewakingsfuncties hebben voor sensorrespons of andere sensorkenmerken), volgt het OBD-systeem afzonderlijk de tellers en noemers voor elke specifieke bewakingsfunctie, maar maakt het alleen melding van de overeenkomstige teller en noemer voor de specifieke bewakingsfunctie met de laagste getalverhouding. Als twee of meer specifieke bewakingsfuncties een identieke verhouding hebben, worden voor het specifieke onderdeel de overeenkomstige teller en noemer voor de specifieke bewakingsfunctie met de hoogste noemer gemeld.”.
1.1.6. Naast de voorschriften van punt 7.6.2 van aanhangsel 1 van bijlage 11 bij VN/ECE-Reglement nr. 83 is het volgende van toepassing:
```

### eu-regulation-2017-1151 p-23e7bfb06d634ff95ab90446 (cited by lk-b19c3a84-527e-4e31-bf65-1408eac2000b, lk-b19c3a84-527e-4e31-bf65-1408eac2000c)

```text
„Tellers en noemers voor specifieke bewakingsfuncties van onderdelen of systemen die voortdurend controleren op kortsluiting of open stroomkringen zijn vrijgesteld van rapportage.
In deze context betekent „voortdurend” dat de bewaking altijd is ingeschakeld en dat de bemonsteringsfrequentie van het voor de bewaking gebruikte signaal niet minder dan twee monsters per seconde mag bedragen, en dat de aan- of afwezigheid van de voor de bewaking relevante fout binnen 15 seconden moet zijn vastgesteld.
Indien de bemonstering van een computerinputonderdeel voor controledoeleinden minder frequent is, kan het signaal van het onderdeel in plaats daarvan bij elke bemonstering worden beoordeeld.
Een outputcomponent/-systeem hoeft niet te worden geactiveerd om enkel en alleen die outputcomponent of dat outputsysteem te bewaken.”.
▼B
BIJLAGE XII
▼M3
TYPEGOEDKEURING VAN VOERTUIGEN UITGERUST MET ECO-INNOVATIES EN BEPALING VAN DE CO2-EMISSIES EN HET BRANDSTOFVERBRUIK VAN VOERTUIGEN DIE VOOR MEERFASENTYPEGOEDKEURING OF INDIVIDUELE GOEDKEURING VAN EEN VOERTUIG TER BESCHIKKING WORDEN GESTELD
▼B
1. TYPEGOEDKEURING VAN VOERTUIGEN UITGERUST MET ECO-INNOVATIES
1.1. Een fabrikant die de CO2-emissiebesparingen die uit een of meer in een voertuig ingebouwde eco-innovaties voortvloeien, wenst te gebruiken om in aanmerking te komen voor een verlaging van zijn gemiddelde specifieke CO2-emissies, dient overeenkomstig artikel 11, lid 1, van Uitvoeringsverordening (EU) nr. 725/2011 voor voertuigen van categorie M1 of overeenkomstig artikel 11, lid 1, van Uitvoeringsverordening (EU) nr. 427/2014 voor voertuigen van categorie N1 bij een goedkeuringsinstantie een aanvraag voor een EG-typegoedkeuringscertificaat in voor het voertuig dat met de eco-innovatie is uitgerust.
1.2. De CO2-emissiebesparingen van het met een eco-innovatie uitgeruste voertuig worden met het oog op de typegoedkeuring bepaald aan de hand van de procedure en testmethode die overeenkomstig artikel 10 van Uitvoeringsverordening (EU) nr. 725/2011 voor voertuigen van categorie M1 of overeenkomstig artikel 10 van Uitvoeringsverordening (EU) nr. 427/2014 voor voertuigen van categorie N1 worden vermeld in het besluit van de Commissie tot goedkeuring van de eco-innovatie.
1.3. De uitvoering van de nodige tests voor het bepalen van de uit de eco-innovaties voortvloeiende CO2-emissiebesparingen laat onverlet dat moet worden aangetoond dat de eco-innovaties voldoen aan de technische voorschriften van Richtlijn 2007/46/EG, indien van toepassing.
▼M3 —————
▼M5
2. BEPALING VAN DE CO2-EMISSIES EN HET BRANDSTOFVERBRUIK VAN VOERTUIGEN DIE VOOR MEERFASENTYPEGOEDKEURING OF INDIVIDUELE GOEDKEURING VAN EEN VOERTUIG TER BESCHIKKING WORDEN GESTELD
2.1. Voor het bepalen van de CO2-emissies en het brandstofverbruik van een voertuig dat voor meerfasentypegoedkeuring zoals gedefinieerd in artikel 3, punt 8, van Verordening (EU) 2018/858 ter beschikking wordt gesteld, zijn de procedures van bijlage XXI van toepassing. Naar keuze van de fabrikant en ongeacht de technisch toelaatbare maximummassa in beladen toestand kan het alternatief van de punten 2.2 tot en met 2.6 evenwel worden gebruikt indien het basisvoertuig incompleet is.
2.2. Er wordt een wegbelastingmatrixfamilie, als gedefinieerd in punt 6.3.4. van VN-Reglement nr. 154, opgericht op basis van de parameters van een representatief meerfasenvoertuig overeenkomstig punt 4.2.1.4 van bijlage B4 bij VN-Reglement nr. 154.
2.3. De fabrikant van het basisvoertuig berekent de wegbelastingcoëfficiënten van voertuigen HM en LM van een wegbelastingmatrixfamilie zoals vastgesteld in punt 5 van bijlage B4 bij VN-Reglement nr. 154, en bepaalt de CO2-emissie en het brandstofverbruik van beide voertuigen in een test van type 1. De fabrikant van het basisvoertuig stelt een berekeningsinstrument ter beschikking om op basis van de parameters van voltooide voertuigen het definitieve brandstofverbruik en de CO2-waarden zoals vastgesteld in bijlage B7 bij VN-Reglement nr. 154 vast te stellen.
2.4. De berekening van de wegbelasting en rijweerstand voor een individueel meerfasenvoertuig wordt verricht overeenkomstig punt 5.1 van bijlage B4 bij VN-Reglement nr. 154.
```

### eu-regulation-2017-1151 p-27041a101d93c7125b40712c (context by lk-b19c3a84-527e-4e31-bf65-1408eac2000b)

```text
2.5. De definitieve waarden voor brandstofverbruik en CO2 moeten worden berekend door de fabrikant van de laatste fase, op basis van de parameters van het voltooide voertuig zoals vastgesteld in punt 3.2.4 van bijlage B7 bij VN-Reglement nr. 154 en met gebruikmaking van het door de fabrikant van het basisvoertuig geleverde instrument.
2.6. De fabrikant van het voltooide voertuig neemt de informatie van de voltooide voertuigen op in het conformiteitscertificaat en voegt de informatie van de basisvoertuigen daaraan toe overeenkomstig Uitvoeringsverordening (EU) 2020/683 van de Commissie.
2.7. Bij meerfasenvoertuigen die voor individuele goedkeuring ter beschikking worden gesteld, bevat het individuele goedkeuringscertificaat de volgende informatie:
a)
de CO2-emissies, gemeten volgens de in de punten 2.1 tot en met 2.6 beschreven methode;
b)
de massa van het voltooide voertuig in rijklare toestand;
c)
de identificatiecode volgens het type, de variant en de uitvoering van het basisvoertuig;
d)
het typegoedkeuringsnummer van het basisvoertuig, inclusief het uitbreidingsnummer;
e)
de naam en het adres van de fabrikant van het basisvoertuig;
f)
de massa van het basisvoertuig in rijklare toestand.
2.8. Bij meerfasentypegoedkeuringen of individuele goedkeuringen van een voertuig waarbij het basisvoertuig een compleet voertuig is met een geldig conformiteitscertificaat, raadpleegt de fabrikant van de laatste fase de fabrikant van het basisvoertuig voor het vaststellen van de nieuwe CO2-waarde overeenkomstig de CO2-interpolatie door middel van de juiste gegevens van het voltooide voertuig, of berekent hij de nieuwe CO2-waarde op basis van de parameters van het voltooide voertuig zoals aangegeven in punt 3.2.4 van bijlage B7 bij VN-Reglement nr. 154, en met het in punt 2.3 gemelde instrument dat de fabrikant van het basisvoertuig heeft verstrekt. Indien het instrument niet beschikbaar is of de CO2-interpolatie niet mogelijk is, wordt de CO2-waarde van voertuig High van het basisvoertuig gebruikt, met instemming van de typegoedkeuringsinstantie.
▼B
BIJLAGE XIII
EG-TYPEGOEDKEURING VAN VERVANGINGSVOORZIENINGEN VOOR VERONTREINIGINGSBEHEERSING ALS TECHNISCHE EENHEID
1. INLEIDING
```

### eu-regulation-2017-1151 p-1d2c5c3756dc25edbab05b3a (context by lk-cd84ab31-bf28-4dcf-80f3-13c173cba8a2)

```text
Waterstof (ICE)
Benzine
Benzine
Benzine
Benzine
Diesel
Benzine
—
Waterstof (brandstofcel)
Lpg
Aardgas/ biomethaan
Waterstof
(ICE) (4)
Ethanol (E85)
Test van type 1 (7)
Ja
Ja (5)
Ja (5)
Ja (4)
Ja
```

### eu-regulation-2017-1151 p-e9a61836ac44f5ecc2c261fb (context by lk-f27f1139-e513-45a6-8d46-95ef7c778056)

```text
▼M5
Het Forum voor uitwisseling van informatie over handhaving stelt jaarlijks een lijst op van de AES die door de typegoedkeuringsinstanties niet-aanvaardbaar werden geacht, die door de Commissie uiterlijk eind maart van het volgende jaar openbaar wordt gemaakt, indien er AES waren die niet-aanvaardbaar werden geacht.
De fabrikant verstrekt aan de typegoedkeuringsinstantie een formeel documentatiepakket zoals bedoeld in aanhangsel 3a van bijlage I, dat informatie over AES/BES bevat op basis waarvan een onafhankelijke tester kan vaststellen welke gemeten emissies toe te schrijven zijn aan een AES- of BES-strategie of mogelijk veroorzaakt worden door een manipulatie-instrument. Het formele documentatiepakket wordt op verzoek beschikbaar gesteld aan alle typegoedkeuringsinstanties, technische diensten, markttoezichtautoriteiten, derden en de Commissie.
Voertuigen van de categorie M1 of N1 worden goedgekeurd volgens emissieletters EA, EB of EC zoals gespecificeerd in bijlage I, aanhangsel 6, tabel 1, rekening houdend met de gebruiksfactoren zoals bepaald in overeenstemming met de waarden in tabel A8.App5/1 van punt 3.2. van bijlage XXI.
▼M1 —————
▼M5
12.
De fabrikant verstrekt aan de typegoedkeuringsinstantie die de typegoedkeuring met betrekking tot emissies krachtens deze verordening heeft verleend („de verlenende typegoedkeuringsinstantie”) een pakket over testtransparantie, dat alle nodige informatie bevat om de tests overeenkomstig punt 5.9 van bijlage II te kunnen uitvoeren.
Zodra het elektronische platform voor ISC klaar is, uploadt de fabrikant ook alle vereiste gegevens voor al zijn voertuigen naar het platform. De informatie in de transparantielijsten is beperkt tot de voorgeschreven informatie zoals vereist bij aanhangsel 5 van bijlage II.
▼B
```

