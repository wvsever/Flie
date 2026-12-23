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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007

- inputSha256: `1195ebb9e3bdb51206e9f4e2dde750b2f86db0c569b33a5ec65a816065e8504d`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-e60dff5f537b72c9c446f65b (context), eu-driving-times-regulation-561-2006/p-aad2f7fedae942cb597b69da (cited), eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007","kind":"threshold","title":"International goods transport mass threshold","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-aad2f7fedae942cb597b69da","quote":"met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt"}],"actor":{"text":"Goods transport operation","evidenceIds":["e1"]},"action":{"text":"Falls within the mass-based scope limb for international transport or cabotage, subject to exclusions.","evidenceIds":["e1"]},"conditions":[{"text":"International goods transport or cabotage; maximum permissible mass including trailer or semi-trailer.","evidenceIds":["e1"]}],"timing":[{"text":"From 1 July 2026; strictly above 2.5 tonnes.","evidenceIds":["e1"]}],"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007

- inputSha256: `8dc281b847924fdab38f9bc0ba61ff1f91e3731b34acaffca56b10d859a0ae61`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (cited), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007","kind":"deadline","title":"Compensating reduced weekly rest","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Compensate any reduction in weekly rest with equivalent uninterrupted rest.","evidenceIds":["e1"]},"timing":[{"text":"Before end of third week after week concerned.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b

- inputSha256: `88069e51e0c4828517bd3661869ae6ba8b7854debcaca662d215cb6349ce9f82`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-d4f7fe687f7fd7a1768902ed (context), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (cited), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b","kind":"obligation","title":"Driving break","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6bbf35cc84010e87882d6657","quote":"Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten"}],"actor":{"text":"Driver subject to the regulation","evidenceIds":["e1","e2"]},"action":{"text":"Take uninterrupted break or qualifying split break unless taking rest.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Rest or split break of at least 15 then 30 minutes; separate passenger and multi-manning provisions require review.","evidenceIds":["e1","e2"]}],"timing":[{"text":"After 4.5 hours of driving; at least 45 minutes.","evidenceIds":["e1","e2"]}],"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003

- inputSha256: `8ebcec193decd8afd31cc874bc02349cfd416669b0d8fe2799a21c59a09cfdb9`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (cited), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003","kind":"definition","title":"Driving break excludes other work","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-5037a783b310e8cc0e78f73a","quote":"„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;"}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"A break is a period during which driving and other work are not permitted and which is used exclusively for recuperation.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-a83c907e-e25a-4b13-8c40-8df9b31c0007

- inputSha256: `1854553cae4c1c13e9f71c6b2c46e675f3088e5b908ea50cb6bff1ecedb95be5`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (cited), eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a83c907e-e25a-4b13-8c40-8df9b31c0007","kind":"obligation","title":"Daily driving rest window","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Complete a new daily rest within 24 hours of previous daily or weekly rest.","evidenceIds":["e1"]},"timing":[{"text":"Within 24 hours; separate multi-manning and passenger transport derogations require review.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007

- inputSha256: `b4d1ebb76494d9617ba349aefef44a7382745983684d6f5a8a1c3535d27fb830`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-c4e0ba37c246db2f8ff62221 (context), eu-driving-times-regulation-561-2006/p-fe02e3bd2085c3b741d9608b (cited), eu-driving-times-regulation-561-2006/p-6dc1967ce4e34520ac468825 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007","kind":"prohibition","title":"Driving-time double sanction or proceeding","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-fe02e3bd2085c3b741d9608b","quote":"Geen enkele inbreuk op deze verordening en op Verordening (EU) nr. 165/2014 mag aan meer dan één sanctie of procedure onderworpen worden."}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Do not subject same infringement of Regulation 561/2006 or 165/2014 to more than one sanction or proceeding.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009

- inputSha256: `b7490098f92bdf7785eb0ee9aa8c914cd389bd5462537e7d103d8e9608e1a1f5`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-692f602701e8a677534ade7b (context), eu-driving-times-regulation-561-2006/p-d4f7fe687f7fd7a1768902ed (cited), eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009","kind":"threshold","title":"Daily driving time","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d4f7fe687f7fd7a1768902ed","quote":"De dagelijkse rijtijd mag niet meer bedragen dan negen uur."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-d4f7fe687f7fd7a1768902ed","quote":"De dagelijkse rijtijd mag echter worden verlengd tot ten hoogste tien uur, doch niet meer dan twee keer in een week."}],"actor":{"text":"Driver subject to the regulation","evidenceIds":["e1","e2"]},"action":{"text":"Limit daily driving time to nine hours, with limited extension.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Up to ten hours at most twice per week.","evidenceIds":["e1","e2"]}],"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009

- inputSha256: `dca8ae0667408c883fd37c379fa7df4dfbbac6d513626cc89aa191e3c53b7d92`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-a694eb58040964469d49c634 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (cited), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009","kind":"obligation","title":"Document exceptional deviation for safe stopping","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-09a4cf69ec9516bcb5d89211","quote":"De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster."}],"actor":{"text":"Driver deviating under Article 12 to reach a suitable stopping place","evidenceIds":["e1","e2"]},"action":{"text":"Manually record nature and reason of deviation on record sheet, tachograph printout or duty roster.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Road safety not jeopardized; deviation only as necessary to safeguard persons, vehicle or load.","evidenceIds":["e1","e2"]}],"timing":[{"text":"By arrival at suitable stopping place.","evidenceIds":["e1","e2"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f5c2a876-a39d-4c72-9b56-8e21d4f9a008

- inputSha256: `f2f801f383e91d6652971d42cfd8f8313ad6e02771656c236562b59112f49b1b`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-f9c0a2e986dd59ee5e9ad13e (context), eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (cited), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5c2a876-a39d-4c72-9b56-8e21d4f9a008","kind":"exception","title":"Craft and tools transport exemption","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of"},{"id":"e3","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,"},{"id":"e4","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6569e28506651d81ff2aa429","quote":"en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;"}],"actor":{"text":"Driver transporting professional tools or artisan-made goods","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Transport falls outside Regulation 561/2006 under Article 3(a bis) if all conditions apply.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Vehicle or combination with a permissible maximum mass of not more than 7.5 tonnes; professional tools/equipment/machinery needed by driver or artisan-made goods; within 100 km of undertaking base; driving not main activity; not for hire or reward. Read authentic text for precise syntactic scope.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-f6a28e30-a16b-46c8-8d3f-7c9e24b10003

- inputSha256: `b00287fb11957d021be5451055b30d3b8c1689a0c3a48d68377a9478dccbeaf1`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-b4c562f964167e98419e6f45 (context), eu-driving-times-regulation-561-2006/p-8d96c1641e3841350bc57929 (cited), eu-driving-times-regulation-561-2006/p-ce5e81358f8ce5add6295ef0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6a28e30-a16b-46c8-8d3f-7c9e24b10003","kind":"obligation","title":"Driving uncovered vehicle to covered vehicle","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-8d96c1641e3841350bc57929","quote":"Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze verordening valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze verordening valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als „andere werkzaamheden”."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Count driving an out-of-scope vehicle to or from an in-scope vehicle away from home or normal operating centre as other work.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-driving-times-regulation-561-2006 p-e60dff5f537b72c9c446f65b (context by lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007)

```text
Artikel 1
Deze verordening geeft voorschriften voor de rijtijden, de onderbrekingen en de rusttijden van bestuurders in het wegvervoer van goederen en personen, met als doel de voorwaarden voor concurrentie tussen verschillende wijzen van vervoer over land te harmoniseren, met name met betrekking tot de wegvervoersector, en ter verbetering van de werkomstandigheden en de verkeersveiligheid. De verordening heeft tevens tot doel betere controle en handhaving door de lidstaten en betere arbeidsomstandigheden in de wegvervoerssector te bevorderen.
```

### eu-driving-times-regulation-561-2006 p-aad2f7fedae942cb597b69da (cited by lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007)

```text
Artikel 2
1.
Deze verordening is van toepassing op wegvervoer:
a)
van goederen waarbij de toegestane maximummassa van de voertuigen, dat van de aanhangwagens of opleggers inbegrepen, meer dan 3,5 ton bedraagt; of
▼M3
a bis)
met ingang van 1 juli 2026, van goederen in het internationale vervoer of bij cabotage, waarbij de toegestane maximummassa van het voertuig, dat van aanhangwagens of opleggers inbegrepen, meer dan 2,5 ton bedraagt, of
▼B
b)
van personen door voertuigen die zijn gebouwd of permanent zijn toegerust om meer dan negen personen, de bestuurder daaronder begrepen, te kunnen vervoeren en die daartoe zijn bestemd.
2.
Deze verordening is, ongeacht het land waar het voertuig is ingeschreven, van toepassing op wegvervoer dat plaatsvindt:
a)
uitsluitend binnen de Gemeenschap; of
b)
tussen de Gemeenschap, Zwitserland en de landen die partij zijn bij de Overeenkomst betreffende de Europese Economische Ruimte.
3.
De AETR is, in plaats van deze verordening, van toepassing op internationale vervoersactiviteiten over de weg die gedeeltelijk buiten de in lid 2 gedefinieerde gebieden plaatsvinden, met:
a)
```

### eu-driving-times-regulation-561-2006 p-f9c0a2e986dd59ee5e9ad13e (context by lk-1d823eb7-a39d-4c72-9b56-8e21d4f9a007, lk-f5c2a876-a39d-4c72-9b56-8e21d4f9a008)

```text
voertuigen die zijn ingeschreven in de Gemeenschap of in landen die overeenkomstsluitende partij zijn bij de AETR, voor de gehele rit.
b)
voertuigen die zijn ingeschreven in een derde land dat geen overeenkomstsluitende partij is bij de AETR, alleen voor het gedeelte van de rit dat plaatsvindt op het grondgebied van de Gemeenschap of van landen die overeenkomstsluitende partij zijn bij de AETR.
De bepalingen van de AETR dienen in overeenstemming gebracht te worden met de bepalingen van deze verordening, opdat de belangrijkste bepalingen van deze verordening, middels de AETR, van toepassing zouden zijn op zulke voertuigen voor enig deel van de rit dat wordt afgelegd binnen de Gemeenschap.
```

### eu-driving-times-regulation-561-2006 p-4455dd00a60f7c85e5ad38fe (context by lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
twee normale wekelijkse rusttijden, of
b)
één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur.
Een wekelijkse rusttijd mag niet later beginnen dan aan het einde van zes perioden van 24 uur te rekenen vanaf het einde van de vorige wekelijkse rusttijd.
In afwijking van de eerste alinea mag een bestuurder die internationaal goederenvervoer verricht, buiten de lidstaat van vestiging twee opeenvolgende verkorte wekelijkse rusttijden nemen, op voorwaarde dat de bestuurder in een willekeurige periode van vier opeenvolgende weken ten minste vier wekelijkse rusttijden neemt, waarvan er ten minste twee normale wekelijkse rusttijden zijn.
Voor de toepassing van dit lid wordt een bestuurder geacht internationaal vervoer te verrichten indien de bestuurder de twee opeenvolgende verkorte wekelijkse rusttijden begint buiten de lidstaat van de vestiging van de werkgever en buiten het land van de woonplaats van de bestuurder.
▼M1
6 bis.
►M4 In afwijking van lid 6 mag een bestuurder die eenmalig ongeregeld personenvervoer verricht, de wekelijkse rusttijd voor maximaal twaalf opeenvolgende perioden van 24 uur na een vorige normale wekelijkse rusttijd uitstellen, mits: ◄
▼M4 —————
▼M1
b)
de bestuurder na gebruikmaking van de afwijking:
i)
hetzij twee normale wekelijkse rusttijden neemt,
ii)
hetzij één normale wekelijkse rusttijd en één verkorte wekelijkse rusttijd van ten minste 24 uur. De verkorting moet evenwel worden gecompenseerd door een equivalente ononderbroken periode van rust die voor het einde van de derde week na het einde van de afwijkende periode moet worden genomen;
c)
na 1 januari 2014 het betreffende voertuig is uitgerust met controleapparatuur die voldoet aan de eisen die worden genoemd in bijlage I B bij Verordening (EEG) nr. 3821/85, en
d)
```

### eu-driving-times-regulation-561-2006 p-e617ee7b741313f1d1130d7b (cited by lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007)

```text
na 1 januari 2014 het betreffende voertuig, indien de rit wordt afgelegd tussen 22.00 en 6.00 uur, dubbel bemand is, of de in artikel 7 bedoelde rijperiode beperkt is tot drie uur.
De Commissie volgt nauwlettend welk gebruik van deze afwijking wordt gemaakt om ervoor te zorgen dat de zeer strikte voorwaarden inzake verkeersveiligheid in acht worden genomen, in het bijzonder door te controleren dat de totale bij elkaar opgetelde rijtijd gedurende de periode die onder de afwijking valt, niet buitensporig is. Uiterlijk op 4 december 2012 stelt de Commissie een verslag op waarin de gevolgen van de afwijking voor de verkeersveiligheid alsmede de sociale aspecten ervan worden geëvalueerd. Als de Commissie dit aangewezen acht, doet zij een voorstel tot desbetreffende wijziging van deze verordening.
▼M4
De Commissie onderzoekt de opties voor digitalisering van het in artikel 16, lid 4, bedoelde reisblad in de context van bredere digitaliseringsinspanningen in de wegvervoerssector.
▼M3
6 ter.
Iedere reductie van wekelijkse rusttijden wordt gecompenseerd door een equivalente periode van rust die voor het einde van de derde week na de betrokken week en bloc moet worden genomen.
Indien twee verkorte wekelijkse rusttijden overeenkomstig de derde alinea van lid 6 opeenvolgend worden genomen, wordt de volgende wekelijkse rusttijd voorafgegaan door een rusttijd ter compensatie van die twee verkorte wekelijkse rusttijden.
▼B
7.
Rust die wordt genomen ter compensatie van een verkorte wekelijkse rusttijd moet aansluitend op een andere rusttijd van ten minste negen uur worden genomen.
▼M3
8.
De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen. Zij worden genomen in een passend gendervriendelijk verblijf met geschikte slaapfaciliteiten en sanitaire voorzieningen.
Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt.
▼M3
8 bis.
Vervoersondernemingen plannen het werk van de bestuurders zodanig dat zij binnen elke periode van vier opeenvolgende weken kunnen terugkeren naar de exploitatievestiging van de werkgever waar de bestuurder normaal gesproken gestationeerd is en waar zijn normale wekelijkse rusttijd begint in de lidstaat van vestiging van de werkgever, of naar zijn woonplaats, zodat hij ten minste één normale wekelijkse rusttijd of een wekelijkse rusttijd van meer dan 45 uur ter compensatie van een verkorte wekelijkse rusttijd kan nemen.
Indien de bestuurder echter twee opeenvolgende verkorte wekelijkse rusttijden heeft genomen overeenkomstig lid 6, plant de vervoersonderneming het werk van de bestuurder zodanig dat de bestuurder vóór het begin van de normale wekelijkse rusttijd van meer dan 45 uur die ter compensatie wordt genomen, kan terugkeren.
De onderneming licht toe hoe zij die verplichting vervult en houdt de documentatie bij op haar zetel om deze op verzoek ter beschikking te kunnen stellen van de controleautoriteiten.
```

### eu-driving-times-regulation-561-2006 p-031606a623d029d7b553eb17 (context by lk-59b2e0da-0c9d-4ad2-91b5-ade8b4e10007)

```text
▼B
9.
Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide.
▼M3
10.
Uiterlijk 21 augustus 2022 beoordeelt de Commissie of meer passende regels kunnen worden vastgesteld ten aanzien van bestuurders die ongeregeld personenvervoer verrichten, zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, en brengt daarvan verslag uit aan het Parlement en aan de Raad.
```

### eu-driving-times-regulation-561-2006 p-d4f7fe687f7fd7a1768902ed (cited by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b, lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009)

```text
Artikel 6
1.
De dagelijkse rijtijd mag niet meer bedragen dan negen uur.
De dagelijkse rijtijd mag echter worden verlengd tot ten hoogste tien uur, doch niet meer dan twee keer in een week.
2.
De wekelijkse rijtijd mag niet meer bedragen dan 56 uur, waarbij de maximale wekelijkse arbeidstijd als gedefinieerd in Richtlijn 2002/15/EG niet mag worden overschreden.
3.
De totale bij elkaar opgetelde rijtijd gedurende twee opeenvolgende weken mag niet meer bedragen dan 90 uur.
4.
De dagelijkse en wekelijkse rijtijd omvat alle rijtijd binnen het grondgebied van de Gemeenschap of van een derde land.
▼M3
5.
De bestuurder registreert als „andere werkzaamheden” alle tijd besteed volgens de omschrijving in artikel 4, onder e), en alle tijd die hij heeft besteed aan het besturen van een voertuig voor commerciële activiteiten die buiten de werkingssfeer van deze verordening vallen, en registreert alle perioden van „beschikbaarheid” volgens de definitie van artikel 3, onder b), van Richtlijn 2002/15/EG overeenkomstig artikel 34, lid 5, onder b), punt iii), van Verordening (EU) nr. 165/2014 van het Europees Parlement en van de Raad ( 2 ). Deze registratie gebeurt manueel op een registratieblad of een afdruk of door gebruik van handmatige invoerfaciliteiten op het controleapparaat.
▼B
```

### eu-driving-times-regulation-561-2006 p-6bbf35cc84010e87882d6657 (cited by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007, lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009)

```text
Artikel 7
Na een rijperiode van vier en een half uur neemt de bestuurder een aaneengesloten onderbreking van ten minste vijfenveertig minuten, tenzij hij een rusttijd neemt.
Deze onderbreking kan worden vervangen door een onderbreking van ten minste 15 minuten gevolgd door een onderbreking van ten minste 30 minuten die elk zodanig tijdens de periode worden ingelast, dat aan de bepalingen van de eerste alinea wordt voldaan.
▼M4
Voor een bestuurder in het ongeregeld personenvervoer kan de in de eerste alinea bedoelde onderbreking ook worden vervangen door twee onderbrekingen van ten minste 15 minuten elk, verdeeld over de in de eerste alinea bedoelde rijperiode, op een wijze die voldoet aan de bepalingen van de eerste alinea.
▼M3
Een bestuurder die deel uitmaakt van een meervoudige bemanning kan een onderbreking van 45 minuten nemen in een voertuig dat door een andere bestuurder wordt bestuurd, mits de bestuurder die de onderbreking neemt, de bestuurder die het voertuig bestuurt, niet behulpzaam is.
▼B
```

### eu-driving-times-regulation-561-2006 p-049ebe81938ca8b78a3398aa (cited by lk-7a843e16-a39d-4c72-9b56-8e21d4f9a00b, lk-a83c907e-e25a-4b13-8c40-8df9b31c0007)

```text
Artikel 8
1.
Een bestuurder moet dagelijkse en wekelijkse rusttijden nemen.
2.
Binnen elke periode van 24 uur na het einde van de voorafgaande dagelijkse of wekelijkse rusttijd moet een bestuurder een nieuwe dagelijkse rusttijd genomen hebben.
Indien het gedeelte van de dagelijkse rusttijd dat binnen die periode van 24 uur valt ten minste negen doch niet meer dan elf uur bedraagt, wordt deze dagelijkse rusttijd als een verkorte dagelijkse rusttijd aangemerkt.
▼M4
2 bis.
Mits de verkeersveiligheid en de arbeidsomstandigheden van de bestuurder niet in gevaar worden gebracht, mag een bestuurder die eenmalig ongeregeld personenvervoer met een duur van ten minste zes opeenvolgende perioden van 24 uur verricht, afwijken van lid 2, eerste alinea, door de dagelijkse rusttijd één keer te nemen binnen maximaal 25 uur na het einde van de vorige dagelijkse of wekelijkse rusttijd, op voorwaarde dat de totale bij elkaar opgetelde rijtijd voor die dag niet meer dan 7 uur bedraagt. Onder dezelfde voorwaarden mag die afwijking twee keer worden gebruikt voor eenmalig ongeregeld personenvervoer met een duur van ten minste acht opeenvolgende perioden van 24 uur. Het gebruik van die afwijking laat de maximale arbeidstijd uit hoofde van het toepasselijke recht onverlet.
▼B
3.
Een dagelijkse rusttijd mag worden verlengd tot een normale wekelijkse rusttijd of een verkorte wekelijkse rusttijd.
4.
Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben.
5.
In afwijking van lid 2 geldt dat een bestuurder die deel uitmaakt van een meervoudige bemanning, een nieuwe dagelijkse rusttijd van ten minste 9 uur moet hebben genomen binnen 30 uur na het einde van een dagelijkse of wekelijkse rusttijd.
▼M3
6.
Per periode van twee opeenvolgende weken neemt een bestuurder ten minste:
a)
```

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (context by lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003, lk-f5c2a876-a39d-4c72-9b56-8e21d4f9a008)

```text
speciaal voor medische doeleinden gebruikte voertuigen;
f)
voertuigen die speciaal zijn uitgerust voor reparaties en wegslepen, binnen een straal van 100 km rond hun standplaats;
g)
voertuigen die op de weg worden beproefd met het oog op de technische ontwikkeling, reparatie of onderhoud, en nieuwe of vernieuwde voertuigen die nog niet in gebruik zijn genomen;
h)
voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;
▼M3
h bis)
voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;
▼B
i)
commerciële voertuigen die krachtens de wetgeving van de lidstaat waar ermee wordt gereden een historisch statuut hebben, en die voor niet-commercieel vervoer van personen of goederen worden gebruikt.
```

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (cited by lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003)

```text
Artikel 4
Voor de toepassing van deze verordening gelden de volgende definities:
a)
„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;
b)
„voertuig”: motorrijtuig, trekker, aanhangwagen of oplegger of een combinatie van deze voertuigen, zoals hierna omschreven:
—
„motorrijtuig”: ieder voertuig, gewoonlijk gebruikt voor het vervoer van personen of goederen, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„trekker”: ieder voertuig, in het bijzonder gebouwd voor het trekken, duwen of in beweging brengen van aanhangwagens, opleggers, werktuigen of machines, dat zich op eigen kracht over de weg beweegt, niet zijnde een voertuig dat zich permanent langs spoorstaven beweegt;
—
„aanhangwagen”: ieder voertuig, bestemd om aan een motorrijtuig of aan een trekker te worden gekoppeld;
—
„oplegger”: een aanhangwagen welke geen vooras heeft en op zodanige wijze aan de trekker of het motorrijtuig wordt gekoppeld dat een belangrijk deel van zijn eigen gewicht en van het gewicht van zijn lading door de trekker of het motorrijtuig wordt gedragen;
c)
„bestuurder”: iedere persoon die het voertuig bestuurt, zelfs gedurende een korte periode, of die zich in het voertuig bevindt is om het, als onderdeel van zijn verplichtingen, zonodig te kunnen besturen;
d)
„onderbreking”: elke periode waarin de bestuurder niet mag rijden en ook geen andere werkzaamheden mag verrichten en die uitsluitend dient om te rusten;
e)
„andere werkzaamheden”: alle activiteiten die worden gedefinieerd als arbeidstijd in artikel 3, onder a), van Richtlijn 2002/15/EG, behalve „rijden”, met inbegrip van alle werkzaamheden voor dezelfde of voor een andere werkgever in of buiten de vervoerssector;
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (context by lk-a2d8c3f1-a6c2-48f1-9bd3-d1e7a3b20003)

```text
f)
„rust”: iedere ononderbroken periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken;
g)
„dagelijkse rusttijd”: de dagelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale dagelijkse rusttijd” en een „verkorte dagelijkse rusttijd” omvat;
—
„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;
—
„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;
h)
„wekelijkse rusttijd”: een wekelijkse periode waarin een bestuurder vrijelijk over zijn tijd kan beschikken, en die een „normale wekelijkse rusttijd” en een „verkorte wekelijkse rusttijd” omvat:
—
„normale wekelijkse rusttijd”: een periode van rust van ten minste 45 uur;
—
„verkorte wekelijkse rusttijd”: een periode van rust van minder dan 45 uur die, onder de voorwaarden van artikel 8, lid 6, kan worden bekort tot minimaal 24 achtereenvolgende uren;
i)
„week”: de periode tussen 00.00 uur op maandag en 24.00 uur op zondag;
j)
„rijtijd”: de duur van de rijactiviteit zoals geregistreerd:
—
automatisch of semi-automatisch door het controleapparaat zoals bepaald in bijlage I en I B van Verordening (EEG) nr. 3821/85; of
```

### eu-driving-times-regulation-561-2006 p-c4e0ba37c246db2f8ff62221 (context by lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007)

```text
Artikel 18
De lidstaten stellen de nodige maatregelen voor de uitvoering van deze verordening vast.
```

### eu-driving-times-regulation-561-2006 p-fe02e3bd2085c3b741d9608b (cited by lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007)

```text
Artikel 19
▼M3
1.
De lidstaten stellen regelgeving vast inzake sancties voor inbreuken op deze verordening en op Verordening (EU) nr. 165/2014 en nemen alle maatregelen die noodzakelijk zijn voor de uitvoering ervan. Die sancties dienen doeltreffend en in verhouding met de ernst van de inbreuken te zijn, zoals vermeld in bijlage III bij Richtlijn 2006/22/EG van het Europees Parlement en de Raad ( 8 ), evenals een afschrikkende werking te hebben en niet-discriminerend te zijn. Geen enkele inbreuk op deze verordening en op Verordening (EU) nr. 165/2014 mag aan meer dan één sanctie of procedure onderworpen worden. De lidstaten stellen de Commissie in kennis van deze regels en maatregelen, samen met de op nationaal niveau gekozen methode en criteria voor de beoordeling van de evenredigheid. De lidstaten delen eventuele latere wijzigingen die van invloed zijn op de bepalingen onmiddellijk mee. De Commissie stelt de lidstaten in kennis van deze regels en maatregelen en van eventuele wijzigingen daarvan. De Commissie zorgt ervoor dat deze informatie in alle officiële talen van de Unie wordt bekendgemaakt op een speciale openbare website met gedetailleerde informatie over dergelijke sancties die van toepassing zijn in de lidstaten van de Unie.
▼M4
2.
De lidstaten zorgen ervoor dat de bevoegde autoriteiten een sanctie kunnen opleggen aan een onderneming en/of bestuurder voor een inbreuk op deze verordening of op Verordening (EU) nr. 165/2014 die zij op hun grondgebied vaststellen en waarvoor nog geen sanctie is opgelegd, ook wanneer die inbreuk is begaan op het grondgebied van een andere lidstaat of van een derde land.
▼B
Wanneer een inbreuk wordt vastgesteld:
—
die niet is begaan op het grondgebied van de betrokken lidstaat, en
—
die is begaan door een onderneming die in een andere lidstaat of een derde land is gevestigd, of door een bestuurder wiens plaats van tewerkstelling zich aldaar bevindt,
kan een lidstaat, bij wijze van uitzondering, tot 1 januari 2009, in plaats van een sanctie op te leggen, de feiten aangaande de inbreuk ter kennis brengen van de bevoegde instantie van de lidstaat of het derde land waar de onderneming gevestigd is of waar zich de plaats van tewerkstelling van de bestuurder bevindt.
3.
Wanneer een lidstaat voor een bepaalde inbreuk een procedure instelt of een sanctie oplegt, verstrekt hij de bestuurder een schriftelijk bewijs daarvan.
4.
De lidstaten zien erop toe dat er een systeem van evenredige sancties, waaronder eventueel financiële sancties, van kracht is voor inbreuken op deze verordening of Verordening (EEG) nr. 3821/85 door ondernemingen, of door de daarbij betrokken afzenders expediteurs, bevrachters, touroperators, hoofd‐ en onderaannemers en uitzendbureaus voor chauffeurs.
```

### eu-driving-times-regulation-561-2006 p-6dc1967ce4e34520ac468825 (context by lk-b72a98d1-73d2-48b6-9fa1-fc7ab2e10007)

```text
Artikel 20
1.
De bestuurder moet alle bewijzen die een lidstaat met betrekking tot sancties of het instellen van een procedure heeft verstrekt, bewaren totdat dezelfde inbreuk op deze verordening niet langer tot een tweede procedure of sanctie uit hoofde van de verordening kan leiden.
2.
De bestuurder legt de in lid 1 bedoelde bewijzen op verzoek over.
3.
Een bestuurder die in dienst is bij of ter beschikking gesteld wordt van meer dan één vervoersonderneming, moet elke onderneming de informatie verschaffen die deze nodig heeft om te voldoen aan hoofdstuk II.
```

### eu-driving-times-regulation-561-2006 p-692f602701e8a677534ade7b (context by lk-b745e90c-a39d-4c72-9b56-8e21d4f9a009)

```text
Artikel 5
1.
De minimumleeftijd van conducteurs wordt vastgesteld op 18 jaar.
2.
De minimumleeftijd van bijrijders wordt vastgesteld op 18 jaar. Lidstaten mogen echter de minimumleeftijd voor bijrijders verlagen tot 16 jaar, op voorwaarde dat:
a)
het wegvervoer plaatsvindt binnen een lidstaat en binnen een straal van 50 km rondom de standplaats van het voertuig, met inbegrip van het grondgebied van de gemeenten waarvan het centrum binnen deze straal ligt;
b)
de verlaging geschiedt met het oog op de beroepsopleiding; en
c)
dit plaatsvindt conform de nationale arbeidswetgeving van de betreffende lidstaat.
```

### eu-driving-times-regulation-561-2006 p-a694eb58040964469d49c634 (context by lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009)

```text
Artikel 11
Elke lidstaat kan voor wegvervoer dat geheel op zijn grondgebied plaatsvindt langere minimumonderbrekingen en ‐rusttijden of kortere maximumrijtijd opleggen dan die welke zijn vastgelegd in de artikelen 6 tot en met 9. In dergelijk geval houdt de lidstaat rekening met de toepasselijke collectieve of andere overeenkomsten tussen de sociale partners. Deze verordening blijft evenwel van toepassing op bestuurders die deelnemen aan internationale vervoersactiviteiten.
```

### eu-driving-times-regulation-561-2006 p-09a4cf69ec9516bcb5d89211 (cited by lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009)

```text
Artikel 12
Mits de verkeersveiligheid niet in gevaar komt en teneinde een geschikte stopplaats te kunnen bereiken, mag de bestuurder afwijken van de artikelen 6 tot en met 9, voorzover zulks nodig is om de veiligheid van personen, van het voertuig of van zijn lading te waarborgen. De bestuurder moet uiterlijk bij aankomst op een geschikte stopplaats aard en reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
▼M3
Mits de verkeersveiligheid niet in gevaar komt, mag de bestuurder in uitzonderlijke omstandigheden ook afwijken van artikel 6, leden 1 en 2, en artikel 8, lid 2, door de dagelijkse en wekelijkse rijtijd met maximaal één uur te overschrijden om de exploitatievestiging van de werkgever of zijn woonplaats te kunnen bereiken voor het nemen van een wekelijkse rusttijd.
De bestuurder mag, onder dezelfde omstandigheden, de dagelijkse en wekelijkse rijtijd met maximaal twee uur overschrijden, op voorwaarde dat onmiddellijk vóór het extra rijden een aaneengesloten onderbreking van 30 minuten is genomen, om de exploitatievestiging van de werkgever of de woonplaats van de bestuurder te bereiken met het oog op het nemen van een normale wekelijkse rusttijd.
De bestuurder moet uiterlijk bij aankomst op de bestemming of op de geschikte stopplaats de reden van een dergelijke afwijking met de hand aantekenen op het registratieblad of op een afdruk van zijn controleapparaat of in het dienstrooster.
Iedere verlenging van de rijtijd wordt gecompenseerd door een equivalente periode van rust, die voor het einde van de derde week na de betrokken week en bloc in combinatie met een rusttijd moet worden genomen.
▼B
```

### eu-driving-times-regulation-561-2006 p-bc58449cd239f4a6ffd73dcd (context by lk-c39f11a7-e25a-4b13-8c40-8df9b31c0009)

```text
Artikel 13
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:
a)
voertuigen van, of zonder bestuurder gehuurd door, de overheid voor wegvervoer dat de particuliere vervoersondernemingen niet beconcurreert;
b)
voertuigen voor goederenvervoer van, of zonder bestuurder gehuurd door landbouw‐, tuinbouw‐, bosbouw‐, veeteelt of visserijbedrijven die in het kader van hun eigen bedrijvigheid worden gebruikt voor ritten binnen een straal van 100 km rond de vestigingsplaats van het bedrijf;
c)
land‐ en bosbouwtrekkers die worden gebruikt voor land‐ of bosbouwwerkzaamheden, binnen een straal van 100 km rond de vestigingsplaats van het bedrijf dat deze voertuigen bezit, huurt of least;
▼M2
d)
voertuigen of combinaties van voertuigen met een toegestane maximummasse van ten hoogste 7,5 ton, die worden gebruikt door leveranciers van de universele dienst als gedefinieed in artikel 2, lid 13, van Richtlijn 97/67/EG van het Europees Parlement en de Raad van 15 december 1997 betreffende gemeenschappelijke regels voor de ontwikkeling van de interne markt voor postdiensten in de Gemeenschap en de verbetering van de kwaliteit van de dienst ( 4 ) voor het bezorgen van goederen in het kader van de universele dienst.
▼B
Deze voertuigen mogen alleen binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf worden gebruikt en op voorwaarde dat dit vervoer niet de hoofdactiviteit van de bestuurder is;
▼M3
e)
voertuigen die uitsluitend worden gebruikt op eilanden of regio’s die geïsoleerd zijn van de rest van het nationale grondgebied met een oppervlakte van maximaal 2 300 km2 en die niet met de rest van het nationale grondgebied zijn verbonden door een brug, een wad of een tunnel, geschikt voor het verkeer van motorvoertuigen, en die niet grenzen aan een andere lidstaat;
▼B
f)
voor goederenvervoer gebruikte voertuigen, binnen een straal van ►M2 100 km ◄ rond de vestigingsplaats van het bedrijf, die worden aangedreven met aardgas of LPG of elektriciteit, met een toegestane maximummassa, met inbegrip van de massa van de aanhangwagens of opleggers, van niet meer dan 7,5 ton;
```

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (cited by lk-f5c2a876-a39d-4c72-9b56-8e21d4f9a008)

```text
Artikel 3
Deze verordening is niet van toepassing op wegvervoer door:
a)
voertuigen die gebruikt worden voor geregelde diensten van personenvervoer over een traject van niet meer dan 50 km;
▼M3
a bis)
voertuigen of een samenstel van voertuigen met een toegestane maximummassa van niet meer dan 7,5 ton die gebruikt worden voor:
i)
het vervoer van materiaal, uitrusting of machines die de bestuurder nodig heeft voor de uitoefening van zijn beroep, of
ii)
voor het leveren van goederen die op ambachtelijke wijze zijn vervaardigd,
en die enkel binnen een straal van 100 km rond de vestigingsplaats van de onderneming worden geleverd en op voorwaarde dat het besturen van het voertuig niet de hoofdactiviteit van de bestuurder is en waarbij het vervoer niet voor rekening van derden gebeurt;
▼B
b)
voertuigen waarvan de toegestane maximumsnelheid niet meer dan 40 km per uur bedraagt;
c)
voertuigen van, of zonder bestuurder gehuurd door, de strijdkrachten, civiele bescherming, brandweer en korpsen voor de handhaving van de openbare orde voorzover het vervoer plaatsvindt in het kader van de taak waarmee deze organen zijn belast en onder hun controle valt;
d)
voertuigen, met inbegrip van voertuigen gebruikt bij niet-commerciële vervoersoperaties met betrekking tot humanitaire hulp, die gebruikt worden in noodsituaties of voor reddingsoperaties;
e)
```

### eu-driving-times-regulation-561-2006 p-b4c562f964167e98419e6f45 (context by lk-f6a28e30-a16b-46c8-8d3f-7c9e24b10003)

```text
3.
Alle gecertificeerde parkeerterreinen kunnen aangeven dat zij volgens de normen en procedures van de Unie zijn gecertificeerd.
Overeenkomstig artikel 39, lid 2, onder c), van Verordening (EU) nr. 1315/2013 van het Europees Parlement en de Raad ( 3 ) moedigen de lidstaten het aanleggen van parkeergelegenheid voor het commerciële wegverkeer aan.
4.
Uiterlijk 31 december 2024 dient de Commissie bij het Europees Parlement en de Raad een verslag in over de beschikbaarheid van geschikte rustfaciliteiten voor bestuurders en van beveiligde parkeerfaciliteiten, evenals over de aanleg van veilige en beveiligde parkeerterreinen, die gecertificeerd zijn overeenkomstig de in lid 2 bedoelde gedelegeerde handelingen. In dat verslag kunnen maatregelen worden opgesomd om het aantal en de kwaliteit van veilige en beveiligde parkeerterreinen te verhogen.
▼B
```

### eu-driving-times-regulation-561-2006 p-8d96c1641e3841350bc57929 (cited by lk-f6a28e30-a16b-46c8-8d3f-7c9e24b10003)

```text
Artikel 9
▼M3
1.
In afwijking van artikel 8 mag, wanneer een bestuurder een voertuig begeleidt dat per veerboot of trein wordt vervoerd, en op voorwaarde dat hij een normale dagelijkse rusttijd of een verkorte wekelijkse rusttijd neemt, die rusttijd hooguit tweemaal worden onderbroken door andere activiteiten die samen niet langer dan één uur duren. Tijdens die normale dagelijkse rusttijd of verkorte wekelijkse rusttijd moet de bestuurder kunnen beschikken over een slaapcabine, bed of slaapbank.
Wat de normale wekelijkse rusttijden betreft, geldt die afwijking alleen voor veerboot- of treinreizen indien:
a)
de geplande reis ten minste 8 uur zal duren, en
b)
de bestuurder toegang heeft tot een slaapcabine op de veerboot of de trein.
2.
Tijd besteed om te reizen naar een plaats om controle te nemen over een voertuig dat onder het toepassingsgebied van deze verordening valt, of om terug te keren van deze plaats, wanneer het voertuig zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt niet geteld als rust of een onderbreking, tenzij de bestuurder reist met een veerboot of trein en een bed of slaapcabine ter beschikking heeft.
▼B
3.
Tijd besteed door een bestuurder om met een voertuig dat buiten het toepassingsgebied van deze verordening valt, te rijden naar of van een voertuig dat onder het toepassingsgebied van deze verordening valt en zich niet in de woonplaats van de bestuurder of in de exploitatievestiging van de werkgever waaraan de bestuurder normalerwijze verbonden is, bevindt, wordt geteld als „andere werkzaamheden”.
▼M3
```

### eu-driving-times-regulation-561-2006 p-ce5e81358f8ce5add6295ef0 (context by lk-f6a28e30-a16b-46c8-8d3f-7c9e24b10003)

```text
Artikel 9 bis
Uiterlijk 31 december 2025 stelt de Commissie een verslag op met een beoordeling van het gebruik van autonome rijsystemen in de lidstaten. In dat verslag wordt bijzondere aandacht besteed aan de mogelijke gevolgen van deze systemen voor de rij- en rusttijden, en dient zij dit in bij het Europees Parlement en de Raad. Dat verslag gaat zo nodig vergezeld van een wetgevingsvoorstel ter wijziging van deze verordening.
▼B
HOOFDSTUK III
AANSPRAKELIJHEID VAN DE VERVOERSONDERNEMING
```

