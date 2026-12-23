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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 4bb247056439eb4027882cbb19ec8263be83c099"
 }
]
```

## lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000

- inputSha256: `24290a0b76e5024d6378d6f75ab541267856980f5e0bc068866c94511cd79c0b`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (context), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (context), eu-driving-times-regulation-561-2006/p-345226454060e9557c296290 (cited), eu-driving-times-regulation-561-2006/p-692f602701e8a677534ade7b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000","kind":"exception","title":"Non-commercial goods transport exemption up to 7.5 tonnes","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen of een combinatie van voertuigen die worden gebruikt voor niet-commercieel goederenvervoer en waarvan de toegestane maximummassa niet meer dan 7,5 ton bedraagt;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-345226454060e9557c296290","quote":"„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit."}],"actor":{"text":"Driver or undertaking assessing road transport scope","evidenceIds":["e1"]},"action":{"text":"Article 3(h) excludes vehicles or combinations used for non-commercial goods transport with maximum permissible mass not exceeding 7.5 tonnes.","evidenceIds":["e1"]},"conditions":[{"text":"Non-commercial transport as defined in Article 4(r): transport other than for hire or reward or on own account, with no direct or indirect payment or income and not connected with a professional or commercial activity; a construction company's own-account transport is therefore not non-commercial.","evidenceIds":["e1","e2"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004

- inputSha256: `2c6217514f7a9863d1743d06429f9319986b3dff25330f36d7d25cb82f37d22d`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context), eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (cited), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004","kind":"exception","title":"Optional national construction machinery transport derogation category","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-97ac278373b7685ed5c1a7d8","quote":"voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;"}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"Article 13(1)(q) identifies transport of construction machinery for construction undertakings as a category eligible for national derogation.","evidenceIds":["e1"]},"conditions":[{"text":"Transport within 100 km of undertaking establishment; driving is not the driver's main activity.","evidenceIds":["e1"]}],"exceptions":[{"text":"This is a permitted national derogation category, not an automatic exemption. Verify Article 13(1) introductory text and actual Belgian adoption.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008

- inputSha256: `90d9292c09ae27f9a4e7653cef531322c602223fdf313beefb54bcd72af3ac94`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context), eu-driving-times-regulation-561-2006/p-e617ee7b741313f1d1130d7b (cited), eu-driving-times-regulation-561-2006/p-031606a623d029d7b553eb17 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008","kind":"prohibition","title":"Normal weekly rest outside vehicle","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"De normale wekelijkse rusttijden en wekelijkse rusttijden van meer dan 45 uur ter compensatie van eerdere verkorte wekelijkse rusttijden, mogen niet in een voertuig worden genomen."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-e617ee7b741313f1d1130d7b","quote":"Eventuele kosten voor het verblijf buiten het voertuig worden door de werkgever gedekt."}],"actor":{"text":"Driver and employer","evidenceIds":["e1","e2"]},"action":{"text":"Do not take normal weekly rest or compensatory weekly rest exceeding 45 hours in vehicle; employer covers outside accommodation costs.","evidenceIds":["e1","e2"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c

- inputSha256: `7d08a0bbb3e7567f500f66d391b88964c6dc1c9b6b832ad3ee6c5fa0526c39d6`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-fe02e3bd2085c3b741d9608b (context), eu-driving-times-regulation-561-2006/p-6dc1967ce4e34520ac468825 (cited), eu-driving-times-regulation-561-2006/p-e6a8c82940e533d332731ddd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c","kind":"obligation","title":"Multiple transport employers information","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-6dc1967ce4e34520ac468825","quote":"Een bestuurder die in dienst is bij of ter beschikking gesteld wordt van meer dan één vervoersonderneming, moet elke onderneming de informatie verschaffen die deze nodig heeft om te voldoen aan hoofdstuk II."}],"actor":{"text":"Driver employed by or available to more than one transport undertaking","evidenceIds":["e1"]},"action":{"text":"Provide each undertaking information needed for Chapter II compliance.","evidenceIds":["e1"]},"limitations":["Check Articles 2–3, Belgian Article 13 derogations, AETR and later amendments; driving time is distinct from working time. https://eur-lex.europa.eu/eli/reg/2006/561/2024-12-31","Research draft from assigned archived passage; independently check complete surrounding provisions and applicability. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002

- inputSha256: `83a0976346ff3d42ff86ab458e08c5a6518db492f78dae7b0274e6a727db679e`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (context), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (cited), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002","kind":"definition","title":"Road transport includes unladen journeys","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-5037a783b310e8cc0e78f73a","quote":"„wegvervoer”: iedere verplaatsing die geheel of gedeeltelijk over voor openbaar gebruik toegankelijke wegen plaatsvindt, in lege of beladen toestand, door een voertuig, bestemd voor het vervoer van personen of goederen;"}],"actor":{"text":"Driver or transport undertaking","evidenceIds":["e1"]},"action":{"text":"Treat movements of a passenger or goods vehicle wholly or partly on publicly accessible roads as road transport, whether laden or unladen.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005

- inputSha256: `07333767beda0db021c2e5ebde1876ba1f6ee64e8d9dfefd0073cc307e20850b`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (context), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (cited), eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005","kind":"exception","title":"Member State territorial scope of optional transport derogations","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:"}],"actor":{"text":"Member State","evidenceIds":["e1"]},"action":{"text":"May grant conditional derogations from Articles 5 to 9 for specified transport categories within its territory or another Member State's territory with that state's consent, provided Article 1 objectives are not undermined.","evidenceIds":["e1"]},"conditions":[{"text":"Not an automatic exemption; verify actual national adoption and territorial conditions.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-bde4318c-e25a-4b13-8c40-8df9b31c0008

- inputSha256: `7155aee6e339db5d41381b3dc881ff6b0aaa534179b0d860a1560aca704c5418`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6bbf35cc84010e87882d6657 (context), eu-driving-times-regulation-561-2006/p-049ebe81938ca8b78a3398aa (cited), eu-driving-times-regulation-561-2006/p-4455dd00a60f7c85e5ad38fe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bde4318c-e25a-4b13-8c40-8df9b31c0008","kind":"threshold","title":"Limit on reduced daily rests","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-049ebe81938ca8b78a3398aa","quote":"Een bestuurder mag tussen twee wekelijkse rusttijden ten hoogste drie keer een verkorte dagelijkse rusttijd hebben."}],"actor":{"text":"Driver within scope","evidenceIds":["e1"]},"action":{"text":"Take no more than three reduced daily rests between two weekly rests.","evidenceIds":["e1"]},"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001

- inputSha256: `275b8ede065e196c7451c49358525b10abf187edf09f6af1de04dcded9100280`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-6569e28506651d81ff2aa429 (context), eu-driving-times-regulation-561-2006/p-37b581470751bfb978f8e885 (cited), eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001","kind":"exception","title":"Own-account goods transport exemption above 2.5 through 3.5 tonnes","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-37b581470751bfb978f8e885","quote":"voertuigen met een toegestane maximummassa, dat van aanhangwagens of opleggers inbegrepen, van meer dan 2,5 ton maar niet meer dan 3,5 ton, die worden gebruikt voor het vervoer van goederen, indien het vervoer niet wordt verzorgd voor rekening van derden, maar voor rekening van de onderneming of de bestuurder, en het besturen van het voertuig niet de hoofdactiviteit is van de persoon die het voertuig bestuur;"}],"actor":{"text":"Driver or undertaking assessing road transport scope","evidenceIds":["e1"]},"action":{"text":"Article 3(h bis) excludes goods vehicles with permissible maximum mass above 2.5 and not exceeding 3.5 tonnes, including trailer or semi-trailer, where transport is on own account of undertaking or driver, not for third parties, and driving is not the driver's main activity.","evidenceIds":["e1"]},"conditions":[{"text":"All conditions must hold; separately assess Article 2 scope.","evidenceIds":["e1"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005

- inputSha256: `6372c97e30c0041165f083fa665f231552a16043af27b30406fdcf14b68d2bd2`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-57ee29088d55ec48907a3ce9 (context), eu-driving-times-regulation-561-2006/p-97ac278373b7685ed5c1a7d8 (cited), eu-driving-times-regulation-561-2006/p-71b967d8dfaff042ea5d87b4 (context), eu-driving-times-regulation-561-2006/p-09a4cf69ec9516bcb5d89211 (context), eu-driving-times-regulation-561-2006/p-bc58449cd239f4a6ffd73dcd (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005","kind":"exception","title":"Optional national ready-mixed concrete delivery derogation category","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-97ac278373b7685ed5c1a7d8","quote":"voertuigen die worden gebruikt voor de levering van stortklaar beton."},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-bc58449cd239f4a6ffd73dcd","quote":"Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, mag elke lidstaat voor zijn eigen grondgebied of, met instemming van de betrokken staat, voor het grondgebied van een andere lidstaat uitzonderingen toestaan op de artikelen 5 tot en met 9, en deze uitzonderingen laten afhangen van bijzondere voorwaarden, voor vervoer dat wordt verricht met:"}],"actor":{"text":"Member State","evidenceIds":["e1","e2"]},"action":{"text":"Article 13(1)(r) identifies vehicles delivering ready-mixed concrete as a category for which a Member State may grant derogations from Articles 5 to 9, subject to special conditions.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"This is a permitted national derogation category, not an automatic exemption. Verify Article 13(1) introductory text and actual Belgian adoption.","evidenceIds":["e1","e2"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## lk-e71f4a92-a6c2-48f1-9bd3-d1e7a3b20004

- inputSha256: `b80302f6d5ae0d14d81abcd2052d8d11584402ed4127f62371efb16d6d721fd4`
- dependencyDigests: `{}`
- passages: eu-driving-times-regulation-561-2006/p-5037a783b310e8cc0e78f73a (context), eu-driving-times-regulation-561-2006/p-2cf6e18a7d42caaa88f745d5 (cited), eu-driving-times-regulation-561-2006/p-d6d594c922620a5b29238f4c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e71f4a92-a6c2-48f1-9bd3-d1e7a3b20004","kind":"definition","title":"Normal and reduced daily rest definitions","jurisdiction":"EU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-2cf6e18a7d42caaa88f745d5","quote":"„normale dagelijkse rusttijd”: een periode van rust van ten minste elf uur. De normale dagelijkse rusttijd kan ook worden opgesplitst in twee perioden, waarvan de eerste ten minste drie ononderbroken uren bedraagt en de tweede ten minste negen ononderbroken uren bedraagt;"},{"id":"e2","sourceId":"eu-driving-times-regulation-561-2006","passageId":"p-2cf6e18a7d42caaa88f745d5","quote":"„verkorte dagelijkse rusttijd”: een periode van rust van ten minste negen uur doch minder dan elf uur;"}],"actor":{"text":"Driver within scope","evidenceIds":["e1","e2"]},"action":{"text":"Normal daily rest is at least 11 hours, alternatively split into at least 3 uninterrupted hours followed by at least 9 uninterrupted hours; reduced daily rest is at least 9 but less than 11 hours.","evidenceIds":["e1","e2"]},"conditions":[{"text":"These definitions do not displace Article 8 restrictions on when reduced rest is permitted.","evidenceIds":["e1","e2"]}],"limitations":["Check vehicle/operation scope, national derogations, AETR and later amendments; driving time is distinct from working time.","Draft from archived source. Verify surrounding provisions and current applicability independently. Empty arrays do not assert absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-driving-times-regulation-561-2006 p-6569e28506651d81ff2aa429 (context by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001)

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

### eu-driving-times-regulation-561-2006 p-37b581470751bfb978f8e885 (cited by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002, lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001)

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

### eu-driving-times-regulation-561-2006 p-5037a783b310e8cc0e78f73a (cited by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002, lk-c8a9d1f6-a6c2-48f1-9bd3-d1e7a3b20001, lk-e71f4a92-a6c2-48f1-9bd3-d1e7a3b20004)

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

### eu-driving-times-regulation-561-2006 p-d6d594c922620a5b29238f4c (context by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000, lk-e71f4a92-a6c2-48f1-9bd3-d1e7a3b20004)

```text
—
op manuele wijze zoals vereist door artikel 16, lid 2 van Verordening (EEG) nr. 3821/85;
k)
„dagelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd tussen het einde van de ene dagelijkse rusttijd en het begin van de volgende dagelijkse rusttijd of tussen een dagelijkse en een wekelijkse rusttijd;
l)
„wekelijkse rijtijd”: de totale bij elkaar opgetelde rijtijd gedurende een week;
m)
„toegestane maximummassa”: de hoogst toegestane totaalmassa van een voertuig, het laadvermogen daaronder begrepen;
▼M4
n)
“geregeld personenvervoer”: “geregeld vervoer” en “bijzondere vorm van geregeld vervoer” zoals gedefinieerd in artikel 2, respectievelijk punt 2 en punt 3, van Verordening (EG) nr. 1073/2009 van het Europees Parlement en de Raad ( 1 ), hetzij binnenlands, hetzij internationaal;
n bis)
“ongeregeld personenvervoer”: “ongeregeld vervoer” zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, hetzij binnenlands, hetzij internationaal;
▼B
o)
„meervoudige bemanning”: een situatie waarin er zich tijdens elke rijperiode tussen twee opeenvolgende dagelijkse rusttijden of tussen een dagelijkse rusttijd en een wekelijkse rusttijd ten minste twee bestuurders in het voertuig bevinden om het te besturen. Bij meervoudige bemanning is de aanwezigheid van een andere bestuurder of andere bestuurders gedurende het eerste uur facultatief, maar gedurende de resterende periode verplicht;
p)
„vervoersonderneming”: een natuurlijke persoon, een rechtspersoon, een vereniging of een groep mensen zonder rechtspersoonlijkheid, met of zonder winstoogmerk, of een officiële instantie, met eigen rechtspersoonlijkheid of afhankelijk van een autoriteit met een rechtspersoonlijkheid, die zich bezighoudt met wegvervoer voor rekening van derden of voor eigen rekening;
q)
„rijperiode”: de bij elkaar opgetelde rijtijd vanaf het ogenblik dat een bestuurder begint te rijden na een rusttijd of een onderbreking, totdat hij een rusttijd neemt of een onderbreking neemt. Een rijperiode kan al dan niet onderbroken worden;
```

### eu-driving-times-regulation-561-2006 p-345226454060e9557c296290 (cited by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000)

```text
▼M3
r)
„niet-commercieel vervoer”: elk ander vervoer over de weg dan vervoer voor rekening van derden of voor eigen rekening, waarvoor geen directe of indirecte vergoeding wordt ontvangen en dat geen directe of indirecte inkomsten genereert voor de bestuurder van het voertuig of voor anderen en geen verband houdt met een beroeps- of handelsactiviteit.
▼B
HOOFDSTUK II
BEMANNING, RIJTIJDEN, ONDERBREKINGEN EN RUSTTIJDEN
```

### eu-driving-times-regulation-561-2006 p-692f602701e8a677534ade7b (context by lk-3b81e7c2-a6c2-48f1-9bd3-d1e7a3b20000)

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

### eu-driving-times-regulation-561-2006 p-57ee29088d55ec48907a3ce9 (context by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
g)
voertuigen die worden gebruikt voor autorijlessen en ‐examens met het oog op het verkrijgen van een rijbewijs of een getuigschrift van vakbekwaamheid, op voorwaarde dat deze voertuigen niet worden gebruikt voor het commerciële vervoer van goederen of personen;
▼C1
h)
voertuigen die worden gebruikt in verband met de rioleringsdienst, diensten ter bescherming tegen overstromingen, diensten met betrekking tot de water-, gas- of elektriciteitsvoorziening, onderhoud van en toezicht op wegen, de deur-aan-deurophaaldienst voor huishoudelijk afval en de verwijdering ervan, diensten van telegrafie en telefonie, radio- en televisie-uitzendingen, evenals voor de opsporing van zend- of ontvangstapparatuur voor radio en televisie;
▼B
i)
voertuigen met 10 tot 17 zitplaatsen die uitsluitend worden gebruikt voor niet-commercieel personenvervoer;
j)
speciaal voor het vervoer van circus- of kermismateriaal uitgeruste voertuigen;
k)
speciaal uitgeruste voertuigen voor mobiele projecten, die in stilstand voornamelijk als educatieve inrichting bedoeld zijn;
▼C2
l)
voertuigen voor het ophalen van melk op boerderijen en/of voor het terugbrengen van melkbussen of zuivelproducten voor de veevoeding naar boerderijen;
▼B
m)
speciaal voor geld- en/of waardetransporten uitgeruste voertuigen;
n)
voertuigen gebruikt voor het vervoer van niet voor menselijke consumptie bestemde geslachte dieren of slachtafvallen;
```

### eu-driving-times-regulation-561-2006 p-97ac278373b7685ed5c1a7d8 (cited by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
o)
voertuigen die uitsluitend gebruikt worden op wegen binnen hubfaciliteiten, zoals havens, intermodale overslagcentra en spoorwegterminals;
p)
voertuigen die voor het vervoer van levende dieren van de boerderijen naar de plaatselijke markten en omgekeerd of van de markten naar de plaatselijke slachthuizen gebruikt worden binnen een straal van ten hoogste ►M2 100 km ◄ ;
▼M3
q)
voertuigen of samenstellen van voertuigen die bouwmachines vervoeren voor een bouwbedrijf binnen een straal van 100 km rond de vestigingsplaats van de onderneming, op voorwaarde dat het besturen van de voertuigen niet de hoofdactiviteit van de bestuurder is;
r)
voertuigen die worden gebruikt voor de levering van stortklaar beton.
▼B
2.
De lidstaten stellen de Commissie in kennis van de uitzonderingen die zij uit hoofde van lid 1 hebben toegestaan en de Commissie brengt deze ter kennis van de andere lidstaten.
3.
Op voorwaarde dat geen afbreuk wordt gedaan aan de doelstellingen van artikel 1 en de bestuurders voldoende worden beschermd, kan een lidstaat na goedkeuring door de Commissie voor voertuigen die worden gebruikt in van tevoren afgebakende gebieden met een bevolkingsdichtheid van minder dan vijf inwoners per vierkante kilometer op zijn grondgebied in de volgende gevallen beperkte uitzonderingen op deze verordening toestaan:
—
voor nationale geregelde diensten van personenvervoer waarvan de dienstregelingen door de autoriteiten zijn bevestigd, uitzonderingen wat betreft de onderbrekingen, en
—
voor binnenlandse goederenvervoersactiviteiten over de weg voor eigen rekening of voor rekening van derden die geen gevolgen hebben voor de interne markt en die nodig zijn om bepaalde sectoren van de industrie op het grondgebied in stand te houden en waarvoor de uitzonderingsbepalingen van deze verordening een straal van maximaal 100 km voorschrijven.
Het wegvervoer waarop deze uitzonderingen van toepassing zijn, kan, uitsluitend om de rit te beginnen of te beëindigen, een rit omvatten naar een gebied met een bevolkingsdichtheid van vijf of meer inwoners per vierkante kilometer. De aard en omvang van dergelijke maatregelen dienen proportioneel te zijn.
```

### eu-driving-times-regulation-561-2006 p-71b967d8dfaff042ea5d87b4 (context by lk-4f28e9a1-73d2-48b6-9fa1-fc7ab2e10004, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

```text
Artikel 14
1.
Mits geen afbreuk wordt gedaan aan de doelstellingen van artikel 1, kunnen lidstaten, na machtiging door de Commissie, uitzonderingen toestaan op de toepassing van de artikelen 6 tot en met 9 van deze verordening op onder uitzonderlijke omstandigheden verrichte vervoersactiviteiten.
▼M3
2.
In dringende gevallen kunnen de lidstaten onder uitzonderlijke omstandigheden voor een periode van ten hoogste 30 dagen een tijdelijke uitzondering toestaan, die naar behoren wordt gemotiveerd en onmiddellijk ter kennis van de Commissie wordt gebracht. De Commissie maakt deze informatie onmiddellijk bekend op een openbare website.
▼B
3.
De Commissie brengt elke krachtens dit artikel verleende uitzondering ter kennis van de andere lidstaten.
▼M3
```

### eu-driving-times-regulation-561-2006 p-4455dd00a60f7c85e5ad38fe (context by lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008, lk-bde4318c-e25a-4b13-8c40-8df9b31c0008)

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

### eu-driving-times-regulation-561-2006 p-e617ee7b741313f1d1130d7b (cited by lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008)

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

### eu-driving-times-regulation-561-2006 p-031606a623d029d7b553eb17 (context by lk-6f3a12c9-0c9d-4ad2-91b5-ade8b4e10008)

```text
▼B
9.
Een wekelijkse rusttijd die in twee weken valt, mag in één van beide weken geteld worden, maar niet in beide.
▼M3
10.
Uiterlijk 21 augustus 2022 beoordeelt de Commissie of meer passende regels kunnen worden vastgesteld ten aanzien van bestuurders die ongeregeld personenvervoer verrichten, zoals gedefinieerd in artikel 2, punt 4, van Verordening (EG) nr. 1073/2009, en brengt daarvan verslag uit aan het Parlement en aan de Raad.
```

### eu-driving-times-regulation-561-2006 p-fe02e3bd2085c3b741d9608b (context by lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c)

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

### eu-driving-times-regulation-561-2006 p-6dc1967ce4e34520ac468825 (cited by lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c)

```text
Artikel 20
1.
De bestuurder moet alle bewijzen die een lidstaat met betrekking tot sancties of het instellen van een procedure heeft verstrekt, bewaren totdat dezelfde inbreuk op deze verordening niet langer tot een tweede procedure of sanctie uit hoofde van de verordening kan leiden.
2.
De bestuurder legt de in lid 1 bedoelde bewijzen op verzoek over.
3.
Een bestuurder die in dienst is bij of ter beschikking gesteld wordt van meer dan één vervoersonderneming, moet elke onderneming de informatie verschaffen die deze nodig heeft om te voldoen aan hoofdstuk II.
```

### eu-driving-times-regulation-561-2006 p-e6a8c82940e533d332731ddd (context by lk-7da13eb6-a39d-4c72-9b56-8e21d4f9a00c)

```text
Artikel 21
In die gevallen dat een lidstaat oordeelt dat er zich een inbreuk op deze verordening stelt die de verkeersveiligheid op manifeste wijze in gevaar brengt, machtigt zij de bevoegde autoriteiten het betrokken voertuig stil te leggen tot het ogenblik waarop een einde is gemaakt aan de oorzaak van de inbreuk. Een lidstaat kan de bestuurder verplichten een dagelijkse rusttijd te nemen. Een lidstaat kan tevens in voorkomend geval de vergunning van een onderneming intrekken, schorsen of beperken als die onderneming in de betrokken lidstaat is gevestigd, of het rijbewijs van een bestuurder intrekken, schorsen of beperken. De Commissie, handelend volgens artikel 24, lid 2, ontwikkelt richtsnoeren ter bevordering van een geharmoniseerde toepassing van dit artikel.
```

### eu-driving-times-regulation-561-2006 p-2cf6e18a7d42caaa88f745d5 (cited by lk-9f21e4c7-a6c2-48f1-9bd3-d1e7a3b20002, lk-e71f4a92-a6c2-48f1-9bd3-d1e7a3b20004)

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

### eu-driving-times-regulation-561-2006 p-09a4cf69ec9516bcb5d89211 (context by lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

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

### eu-driving-times-regulation-561-2006 p-bc58449cd239f4a6ffd73dcd (cited by lk-b6d3c8a1-a6c2-48f1-9bd3-d1e7a3b20005, lk-d1b3a5f8-73d2-48b6-9fa1-fc7ab2e10005)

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

### eu-driving-times-regulation-561-2006 p-6bbf35cc84010e87882d6657 (context by lk-bde4318c-e25a-4b13-8c40-8df9b31c0008)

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

### eu-driving-times-regulation-561-2006 p-049ebe81938ca8b78a3398aa (cited by lk-bde4318c-e25a-4b13-8c40-8df9b31c0008)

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

