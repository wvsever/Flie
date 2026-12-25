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
  "seconds": 16.4,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 928ea0a30fd8a8f6df582ea38fb9e835fe4833f8"
 }
]
```

## lk-441cd0bf-1c71-48e3-a915-7777a7c49b01

- inputSha256: `24fc86b208c94c5f6706b60703e4a3df4d19d8908125839c533824b6beb6ff3d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-93babcbeab799e994ba730f9 (context), flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (cited), flemish-vlarem-ii-1995/p-467244ffe31f33893a22bbed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-441cd0bf-1c71-48e3-a915-7777a7c49b01","kind":"threshold","title":"Archived spray application efficiency and pressure requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-441cd0bf1c71e8e3f9157777","versionStart":"2006-08-01","quote":"§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-441cd0bf1c71e8e3f9157777","versionStart":"2006-08-01","quote":"Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %."}],"actor":{"text":"Installation performing spray work within the scope of article 5.4.3.2.4","evidenceIds":["e1","e2"]},"action":{"text":"Use spray equipment meeting the prescribed application efficiency; provide a pressure measuring device and observe the prescribed air-cap pressure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applicable spray work; alternative equipment may be used if the specified efficiency can be demonstrated.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At least 65% application efficiency; air-cap pressure no more than 70 kPa.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-445476e6-c7e0-445a-b94c-2e77b8d51c29

- inputSha256: `1debcbded12bd88696ddebd69ddd84187875b25c6481e14c454901513ecd349c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (context), flemish-vlarem-ii-1995/p-445476e6c7e0245af94c2e77 (cited), flemish-vlarem-ii-1995/p-62d7df37108a776b1e2d7b38 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-445476e6-c7e0-445a-b94c-2e77b8d51c29","kind":"obligation","title":"Fixed telecommunications antenna register","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-445476e6c7e0245af94c2e77","versionStart":"2011-01-23","quote":"De afdeling, bevoegd voor milieuhinder van elektromagnetische golven, stelt een kadaster van vast opgestelde zendantennes op. Dat kadaster omvat ten minste het technische dossier van vast opgestelde zendantennes, vermeld in artikel 6.10.2.1, eerste lid, als ze gebruikt worden voor telecommunicatie, met uitzondering van tijdelijk opgestelde zendantennes. Het kadaster omvat ten minste : de precieze locatie van de zendantenne, het type, de afmetingen ervan, de richting en het zendvermogen. Voor de controlepunten waar simulaties voor werden verricht, worden de te verwachten blootstellingen vermeld."}],"actor":{"text":"Division responsible for electromagnetic wave environmental nuisance","evidenceIds":["e1"]},"action":{"text":"Maintain register including technical dossier, precise location, antenna type, dimensions, direction, transmit power and expected exposure at simulated control points.","evidenceIds":["e1"]},"exceptions":[{"text":"Temporarily installed transmitting antennas excluded from specified technical dossier coverage.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f

- inputSha256: `fdadbf81d4824c87b5d6bf453a411e382bd541bb144986d113faa7b72131f9f6`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f","kind":"deadline","title":"VLAREM II art. 6.9.1.1 (part 6, non-classified groundwater extractions and boreholes, version from 6 October 2024): they are built and operated under the annex 5.53.1 code of good practice; since 1 January 2015 drilling, building or changing the well or borehole construction and taking it out of service may only be done by a VLAREL-recognised drilling company unless excluded from that discipline; the supervisor is notified at least two days before drilling for such extractions starts, for hand-pump extractions from 1 July 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"ART. 6.9.1.1. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.\nDe bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen."}],"actor":{"text":"Owner of a non-classified groundwater extraction or borehole and the drilling company.","evidenceIds":["e2","e3"]},"action":{"text":"Builds and operates under the code of good practice, uses a recognised drilling company and notifies the supervisor before drilling.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"Activities excluded from the drilling-company discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e3"]}],"timing":[{"text":"Notification at least two days before the work starts; for hand-pump extractions from 1 July 2025; recognised-driller requirement from 1 January 2015.","evidenceIds":["e3","e4"]},{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.9.1.1 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Part 6 covers non-classified installations; who the 'toezichthouder' is and how the notification is made are not stated in this passage.","The metering rules for non-classified extractions (art. 6.9.1.1quater §§ 1-9) are outside the batch; only its § 10 (from 1 July 2035 for installations installed before 1 July 2025) was assigned and is not made a separate proposition.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-467244ff-e31f-4389-aa22-bbeda7c49b02

- inputSha256: `48c82eb73d0c4048be90b1f97f219ef69dd48867034f3bed03f9a8209eff20c0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-441cd0bf1c71e8e3f9157777 (context), flemish-vlarem-ii-1995/p-467244ffe31f33893a22bbed (cited), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-467244ff-e31f-4389-aa22-bbeda7c49b02","kind":"obligation","title":"Spray equipment cleaning and solvent capture","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-467244ffe31f33893a22bbed","versionStart":"2006-08-01","quote":"§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies."}],"actor":{"text":"Operator cleaning spray guns or installations","evidenceIds":["e1"]},"action":{"text":"Provide a receptacle for rinsing liquids; use a closed automatic cleaner or a machine with equal or lower emissions when organic solvents are used.","evidenceIds":["e1"]},"conditions":[{"text":"Organic solvent condition applies to the cleaning equipment requirement.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-47810989-ee41-4c76-829d-309d24507c3e

- inputSha256: `7789b85c54441d495050e16ecadc79b39c0eddd02edbc83848ca802f78c8cd5b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47810989-ee41-4c76-829d-309d24507c3e","kind":"obligation","title":"VLAREM archived cathodic-protection anode borings aquifer sealing and spoil disposal","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren."}],"actor":{"text":"Drilling contractor and operator of a cathodic-protection anode boring for gas pipelines.","evidenceIds":["e1","e5"]},"action":{"text":"Take a soil sample every four metres and at each change of formation, seal between aquifers with swelling clay, remove flush-drilling sludge to a recognised soil storage site, and keep a drilling report.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Applies to borings for cathodic protection of gas pipelines, in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1"]}],"quantities":[{"text":"Soil sample every four metres.","evidenceIds":["e2"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","The vent-pipe and coke-fill details of the same passage are not analysed. The soil-movement rules on 'erkende opslagplaats voor gronden' are in VLAREBO, not read here.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-48bcf631-5399-4706-a791-82abc9e62d12

- inputSha256: `1c130955e281291e3c4a4dbff9e462dbec3a7566d33767f633ed1724c5b1aec8`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d2a5e9be407513beec617d45 (context), flemish-vlarem-ii-1995/p-48bcf63153999706b79182ab (cited), flemish-vlarem-ii-1995/p-df5211b697bf0147f795cc1b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48bcf631-5399-4706-a791-82abc9e62d12","kind":"obligation","title":"Archived minimisation of environmentally hazardous substances","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48bcf63153999706b79182ab","versionStart":"2009-03-01","quote":"Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden."}],"actor":{"text":"Operator within article 5.41.1.5 scope","evidenceIds":["e1","e2"]},"action":{"text":"Limit and where possible avoid environmentally hazardous substances; prefer biodegradable or bioeliminable low-toxicity, low-emission and low-odour substances and minimise risk if substitution is impossible.","evidenceIds":["e1","e2"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12

- inputSha256: `77aeaebb8bfa6b0733cc7e1310ed94db9485bd8b346ea3f7babf2a2b8f62417b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-878ac20ba193d46bbf327089 (context), flemish-vlarem-ii-1995/p-4ade900fb6d850442a939c75 (cited), flemish-vlarem-ii-1995/p-df66a17f420f743e8c0479df (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12","kind":"deadline","title":"Historical transition for existing permitted or notified discharges","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4ade900fb6d850442a939c75","versionStart":"2008-08-01","quote":"Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan."}],"actor":{"text":"Party responsible for existing permitted or notified discharges","evidenceIds":["e1"]},"action":{"text":"Apply stricter conditions of the subdepartment following final municipal zoning plan adoption.","evidenceIds":["e1"]},"timing":[{"text":"First day of the 29th month after final adoption of the plan.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical date or transition, not a new future compliance deadline."]}
```

## lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c

- inputSha256: `c55691b71ea67501ccb8dc11adc301691626b6e008b25432ea2a37e53d187e91`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d03b634d01b0d16ad2f819b9 (context), flemish-vlarem-ii-1995/p-4b96071522356b4d5a5d6789 (cited), flemish-vlarem-ii-1995/p-0d6b83ab9b1648295339d474 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c","kind":"obligation","title":"Landfill control analyses by recognised laboratory","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4b96071522356b4d5a5d6789","versionStart":"2008-05-21","quote":"§ 4. De analyses in het kader van de controle- en toezichtsprocedures moeten worden uitgevoerd door een erkend laboratorium. Indien de exploitant de analyses voor het accepteren van de afvalstoffen in eigen beheer uitvoert, moet hiervoor een erkenning worden bekomen."}],"actor":{"text":"Landfill operator and parties conducting control and supervision analyses","evidenceIds":["e1"]},"action":{"text":"Use a recognised laboratory for control and supervision analyses; obtain recognition if the operator carries out waste acceptance analyses in-house.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-5330707d-f3f9-4867-adaf-19901f1f3faf

- inputSha256: `69c48e0a9176bf8ce3310cc119434e58209054d99b10a2d50f39993d4fc3d077`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (cited), flemish-vlarem-ii-1995/p-7ee5286c659bd263c4a4e843 (cited), flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-1995/p-5829ddef002ea86939b960f7 (cited), flemish-vlarem-ii-1995/p-8b2349def96e30da584c932b (context), flemish-vlarem-ii-1995/p-380d3c87ca72fe574fc7b03a (cited), flemish-vlarem-ii-1995/p-15e1b946640b58900f7538e3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5330707d-f3f9-4867-adaf-19901f1f3faf","kind":"obligation","title":"VLAREM II arts. 5.53.3.2 § 1 and 5.53.3.3 § 2 (version from 6 October 2024): unless the permit states otherwise, the flow meter of a groundwater extraction is a Woltman (vane or screw) meter, dynamic turbine meter, electromagnetic meter, ultrasonic meter or a combination in one housing; every meter measures and totalises all water flowing through, is easily readable on site and its reset or other change of the indicated volume can be sealed by the supervising officials","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e134a9e5c214bd1d237095e7","versionStart":"2024-10-06","quote":"ART. 5.53.3.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ee5286c659bd263c4a4e843","versionStart":"2024-10-06","quote":"§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:\n1° een vleugelradmeter of meter met schroef van het Woltman type;\n2° een dynamische turbinemeter;\n3° een elektromagnetische meter;\n4° een ultrasone meter;\n5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5829ddef002ea86939b960f7","versionStart":"2024-10-06","quote":"ART. 5.53.3.3. (vanaf 2024-10-06)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-380d3c87ca72fe574fc7b03a","versionStart":"2024-10-06","quote":"§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist). De mogelijkheid voor het uitschakelen, herzetten of op enige andere wijze wijzigen van de aanduiding van het onttrokken volume kan verzegeld worden door de met toezicht belaste ambtenaren."}],"actor":{"text":"Operator of a classified groundwater extraction, including a construction dewatering.","evidenceIds":["e2","e4"]},"action":{"text":"Uses one of the listed meter types and installs it so that all water passing is measured and totalised and the total can easily be read on site.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Supervising officials may seal the possibility to switch off, reset or otherwise change the indicated volume.","evidenceIds":["e4"]}],"exceptions":[{"text":"The environmental permit may allow another measuring device.","evidenceIds":["e2"]}],"timing":[{"text":"Article versions from 6 October 2024.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.3.2 and 5.53.3.3 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Other paragraphs of art. 5.53.3.3 (technical file, recalibration, removal and replacement reporting via the Databank Ondergrond Vlaanderen for rubric 53.2, year-end readings) were read as context but are outside the batch and not restated.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5a5fff11-acd7-456a-a4a3-deae62d18378

- inputSha256: `718058353b925aacf02d23b33aae574791ce3479b55ba9fc5d0f05845fadf839`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5a5fff11-acd7-456a-a4a3-deae62d18378","kind":"deadline","title":"VLAREM archived geotechnical boring records and report deadlines","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd."}],"actor":{"text":"Contractor (opdrachtnemer) carrying out geotechnical borings.","evidenceIds":["e3"]},"action":{"text":"Make a sketch and digital photo of each boring, keep a field boring log, deliver a paper and digital report to the client after each campaign with locations in Lambert 72 and TAW level, and supply boring data in the Databank Ondergrond Vlaanderen format.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Sketch and photo immediately after the tests.","evidenceIds":["e1"]},{"text":"Field boring log shown at the site visit or sent to the client within one week after each boring ends.","evidenceIds":["e2"]},{"text":"Report within fifteen working days after each campaign.","evidenceIds":["e3"]}],"quantities":[{"text":"Report in duplicate, paper and digital.","evidenceIds":["e3"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","The DOV XML guidelines and website referenced in the passage were not consulted. Whether the client or the contractor submits the data to DOV is not stated in the quoted sentence.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-93babcbeab799e994ba730f9 (context by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01)

```text
ART. 5.4.3.2.4. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-441cd0bf1c71e8e3f9157777 (cited by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995 p-467244ffe31f33893a22bbed (cited by lk-441cd0bf-1c71-48e3-a915-7777a7c49b01, lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

```text
§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies.
```

### flemish-vlarem-ii-1995 p-a5b2d4253c9ab4500d4cfbaf (context by lk-445476e6-c7e0-445a-b94c-2e77b8d51c29)

```text
ART. 2.14.3.1. (vanaf 2011-01-23)
De minister stelt de meetprocedure en de meetstrategie voor elektromagnetische golven vast.
```

### flemish-vlarem-ii-1995 p-445476e6c7e0245af94c2e77 (cited by lk-445476e6-c7e0-445a-b94c-2e77b8d51c29)

```text
ART. 2.14.3.2. (vanaf 2011-01-23)
De afdeling, bevoegd voor milieuhinder van elektromagnetische golven, stelt een kadaster van vast opgestelde zendantennes op. Dat kadaster omvat ten minste het technische dossier van vast opgestelde zendantennes, vermeld in artikel 6.10.2.1, eerste lid, als ze gebruikt worden voor telecommunicatie, met uitzondering van tijdelijk opgestelde zendantennes. Het kadaster omvat ten minste : de precieze locatie van de zendantenne, het type, de afmetingen ervan, de richting en het zendvermogen. Voor de controlepunten waar simulaties voor werden verricht, worden de te verwachten blootstellingen vermeld.
```

### flemish-vlarem-ii-1995 p-62d7df37108a776b1e2d7b38 (context by lk-445476e6-c7e0-445a-b94c-2e77b8d51c29)

```text
ART. 1.3.2.1. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (context by lk-467244ff-e31f-4389-aa22-bbeda7c49b02)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-47810989-ee41-4c76-829d-309d24507c3e, lk-5a5fff11-acd7-456a-a4a3-deae62d18378)

```text
Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond
Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond. Het beschrijft de technische bepalingen bij geotechnische monsterontnames met als doel het onderkennen van de ondergrond, en eventueel monsternamen voor verdere beproeving in een geotechnisch laboratorium en licht de uitvoering van boringen voor de plaatsing van geotechnische monitoringapparatuur toe.
Samenvattend gaat het om de uitvoering van geotechnische boringen:
• met continue en discontinue monstername;
• voor de plaatsing van peilfilters;
• voor de plaatsing van waterspanningsmeters;
• voor de plaatsing van gronddrukmeters;
• voor de plaatsing van inclinometers;
• voor de plaatsing van extensometers;
Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025. De uitvoering is in elk geval conform :
• ISO 22475-1:2006 – Deel 1
• ISO/TS 22475-2:2006 – Deel 2
• Hoofdstuk 22 van het Standaardbestek voor Kunstwerken en Waterbouw SB260 (Belgisch Staatsblad: 29 juni 2012).
1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c).
Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006).
2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden.
3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen.
4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet. Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen. Uit de rapportering van het terreinonderzoek moeten de aantallen en de lengtes van de boringen kunnen worden afgeleid.
5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het label van het onderzoekspunt;
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (cited by lk-47810989-ee41-4c76-829d-309d24507c3e, lk-5a5fff11-acd7-456a-a4a3-deae62d18378)

```text
- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);
- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond.
6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever. Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever. Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:
- het referentienummer van het rapport;
- de datum waarop het rapport opgesteld werd;
- de eventueel gewijzigde inplanting van de uitvoeringslocaties;
- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);
- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);
- de bij de uitvoering aangemaakte terreinboorstaten;
- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;
- de opgemeten waterpeilen;
- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het referentienummer van het onderzoekspunt;
- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);
- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond.
Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen
Dit hoofdstuk handelt over boringen in het kader van kathodische bescherming van gasleidingen.
Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties. Die informatie, samen met de waarden van de drukweerstand van de conus tijdens het boren, bepaalt de aanwezigheid en exacte diepte van kwetsbare watervoerende lagen. Die informatie is noodzakelijk om de nodige kleistoppen op de juiste positie te kunnen plaatsen om zo watervoerende grondlagen niet met elkaar in contact te brengen.
```

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-47810989-ee41-4c76-829d-309d24507c3e, lk-5a5fff11-acd7-456a-a4a3-deae62d18378)

```text
2. Bij het bereiken van de gewenste diepte wordt een anodestaaf in de boorput geplaatst. Die loopt tot aan de onderzijde van de boring. Met behulp van stortbuisjes wordt de ruimte rondom de anodestaaf opgevuld met cokes, die vooraf met zuiver water werden gemengd. Die cokes zijn noodzakelijk voor de optimale werking van de kathodische bescherming. Op de plaats waar tussen twee watervoerende grondlagen de slecht waterdoorlatende grondlaag werd
doorboord, wordt in een opvulling met zwelklei voorzien om een afsluiting te verkrijgen tussen de bovenliggende en de onderliggende watervoerende laag. Die kleistoppen onderbreken desgewenst de cokeskolom waarmee het boorgat wordt opgevuld. Om in een snelle afsluiting van de slecht waterdoorlatende grondlaag te voorzien, wordt daar een fijne zwelklei toegepast.
3. Tegelijkertijd met de anodestaaf wordt ook een ontluchtingsbuis geplaatst, in de vorm van een (geperforeerde) polyethyleenbuis. Die dient om eventuele ontstane gassen, tengevolge van de chemische reactie die plaatsvindt bij kathodische bescherming, via een geleid systeem tot aan de oppervlakte te brengen. Om eventuele vermenging van watervoerende lagen te voorkomen, wordt de polyethyleenbuis vanaf de onderzijde van elke kleistop tot aan het maaiveld niet geperforeerd. Elke bijkomende cokeskolom die zich boven een kleistop bevindt, bevat dus een nieuwe polyethyleenbuis. Die buis wordt geperforeerd over de volledige lengte van de cokeskolom, te beginnen vanaf de onderzijde van de cokeskolom tot de onderzijde van de volgende kleistop. Vanaf daar tot aan het maaiveld is de polyethyleenbuis opnieuw niet meer geperforeerd. In het uitzonderlijke geval dat de ontluchtingsbuis in een artesische watervoerende laag wordt geplaatst, wordt de ontluchtingsbuis afgesloten met een kraan en bijvoorbeeld eenmaal per jaar ontlucht.
4. Het boorgat wordt met cokes opgevuld tot aan de bovenzijde van de anodestaaf. Het boorgat wordt vanaf dit punt vervolgens opgevuld met zwelklei, tot ongeveer een meter onder het maaiveld.
5. Nadat de zwelklei aangebracht is, wordt de boorput voor de laatste meter afgewerkt met de eerder verwijderde teelaarde. De plaats van de boring wordt zo goed mogelijk in zijn oorspronkelijke staat hersteld. Het boorslib dat afkomstig is van de uitvoering van de spoelboring, wordt conform de wetgeving voor verwerking afgevoerd naar een erkende opslagplaats voor gronden. De ontluchtingsbuis wordt boven het maaiveld ondergebracht in een paaltje.
6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren. Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort.
Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
(Zie BVR 16 mei 2014, B.S. 24 september 2014, art. 568, I: 4 oktober 2014)
* Met ingang van 23 februari 2017 worden de volgende wijzigingen aangebracht:
In hoofdstuk 1, deel II, punt 11 wordt het woord "milieuvergunning" vervangen door de woorden "omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit"
(Zie BVR 10 februari 2017, B.S. 23 februari 2017, art. 64, I: 23 februari 2017)
* Met ingang van 1 oktober 2019 worden de volgende wijzigingen aangebracht:
1° in hoofdstuk 1, deel II, 7, wordt in het tweede lid tussen de woorden "inert aanvulzand" en de woorden "dat wordt aangevoerd" de zinsnede "of fijn aanvulgrind (2-10 mm)" ingevoegd;
2° in hoofdstuk 1, deel IV, wordt in het tweede lid de zin "Het boorverslag met boorstaat en putschema dient door de exploitant te worden aangeleverd bij de aanvraag of melding van een grondwaterwinning of boring ingedeeld in VLAREM." opgeheven;
3° in hoofdstuk 2, 2.3, worden de zinnen "De wet voorziet hierin geen bepalingen. Het wordt aangeraden de opvulling te laten uitvoeren door een deskundige firma met referenties ter zake." vervangen door de zin "Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL." (Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019).
```

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-47810989-ee41-4c76-829d-309d24507c3e)

```text
ART 5.32.7bis.3.1. (vanaf 2019-10-01)
Het schietterrein en de inrichting van de schietstand.
Het schietterrein is volledig in eigendom van of in zijn geheel gehuurd door de exploitant van de schietstand. Het bewijs van de eventuele huurovereenkomst wordt ter inzage gehouden voor de toezichthouder.
De schietstand is uitgerust met een of meer schietbomen, elk voorzien van een kogelvanger, en een of meer aanlegpalen. Die worden oordeelkundig geschikt om de geluidsoverdracht naar de omliggende woningen te beperken en de veiligheid van de omwonenden te garanderen.
De horizontale afstand van de aanlegpaal tot de as van de overeenkomstige schietboom mag niet minder dan 8 meter en niet meer dan 10 meter bedragen.
Het hoogteverschil tussen de onderkant van de hark en het bodemoppervlak bedraagt minstens 14 meter.
De hark is uit hout vervaardigd. De hoogte en de breedte van de hark bedragen niet meer dan respectievelijk 2,5 meter en 1,5 meter.
Het hoogteverschil tussen de bovenkant van de aanlegpaal en het bodemoppervlak bedraagt minstens 2 meter.
De toeschouwers en de schutters die niet aan de beurt zijn, bevinden zich achter een materiële hindernis, die minstens 5 meter achter de schietplaats ligt.
De onveilige zone, vermeld in hoofdstuk C1. Veiligheid - reguliere activiteiten (binnen de inrichting) van de HLTS, wordt afgebakend met een materiële hindernis.
```

### flemish-vlarem-ii-1995 p-d2a5e9be407513beec617d45 (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
ART. 5.41.1.5. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-48bcf63153999706b79182ab (cited by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
§ 1. Het gebruik van milieugevaarlijke stoffen moet beperkt en zo mogelijk vermeden worden. Bij voorkeur worden totaal biodegradeerbare en/of bioëlimineerbare stoffen gebruikt, met lage humane en ecologische toxiciteit en laag emissie- en geurniveau.
Indien vervanging niet mogelijk is moeten de nodige maatregelen worden getroffen om het risico voor mens en milieu zo laag mogelijk te houden.
Stoffen worden beschouwd als totaal biodegradeerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen op basis van testen die de afbraak meten via reductie in opgeloste C (bv. OECD testen 301A, 301E);
2° => 60 % degradatie in 28 dagen op basis van testen die de afbraak meten via O2 consumptie of CO2 productie (bv. OECD test 301B).
Stoffen worden beschouwd als bioëlimineerbaar indien zij voldoen aan volgende voorwaarden :
1° => 70 % opgeloste organische koolstof (DOC) verwijdering in 28 dagen volgens OECD 302B
2° => 80 % opgeloste organische koolstof (DOC) verwijdering in 7 dagen volgens OECD 302B met een geadapteerd inoculum.
```

### flemish-vlarem-ii-1995 p-df5211b697bf0147f795cc1b (context by lk-48bcf631-5399-4706-a791-82abc9e62d12)

```text
§ 2. Onderstaande stoffen/stofgroepen dienen maximaal te worden vervangen :
1° alkylfenolethoxilaten.
2° PAK houdende minerale oliën.
3° natriumhypochloriet voor bleektoepassingen, met uitzondering voor hoge witheidseisen en gevoelige weefsels (acryl).
4° cadmium houdende pigmenten.
5° chloorhoudende carriers : vb. 1,2 dichloorbenzeen; 1,2,4 trichloorbenzeen; dichloortolueen.
```

### flemish-vlarem-ii-1995 p-878ac20ba193d46bbf327089 (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.2.3.2. (vanaf 2008-08-01)
In een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld, moet de lozing van bedrijfsafvalwater, dat geen gevaarlijke stoffen bevat, gelegen in het individueel te optimaliseren buitengebied, beantwoorden aan de voorwaarden van artikel 4.2.2.1.1.
```

### flemish-vlarem-ii-1995 p-4ade900fb6d850442a939c75 (cited by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.2.3.3. (vanaf 2008-08-01)
Voor de bestaande vergunde of gemelde lozingen gaan de voorwaarden van deze subafdeling die in strengere zin afwijken van de situatie zoals die bestond voor de definitieve vaststelling van het gemeentelijk zoneringsplan, in voege de eerste van de 29e maand na de definitieve vaststelling van het gemeentelijk zoneringsplan.
```

### flemish-vlarem-ii-1995 p-df66a17f420f743e8c0479df (context by lk-4ade900f-b6d8-4044-ba93-9c75b8d51c12)

```text
ART. 4.2.8.1.2. (vanaf 2008-08-01)
Wanneer de openbare weg niet van openbare riolering is voorzien en het bovendien niet mogelijk blijkt het afvalwater overeenkomstig de wetten en reglementen, in een naburige waterloop te lozen, is de lozing van huishoudelijk afvalwater in een kunstmatige afvoerweg voor hemelwater in toepassing van artikel 4.2.1.3 toegelaten onder dezelfde voorwaarden als deze van artikel 4.2.8.1.1.
```

### flemish-vlarem-ii-1995 p-d03b634d01b0d16ad2f819b9 (context by lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
§ 3. De exploitant stelt de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaat­schappij in kennis van alle significante nadelige milieueffecten die bij de controle- en toezichtprocedures aan het licht zijn gekomen en geeft gevolg aan het besluit van de toezichthoudende overheid over de aard en het tijdstip van de uit te voeren corrigerende maatregelen. Deze maatregelen worden op kosten van de exploitant genomen.
```

### flemish-vlarem-ii-1995 p-4b96071522356b4d5a5d6789 (cited by lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
§ 4. De analyses in het kader van de controle- en toezichtsprocedures moeten worden uitgevoerd door een erkend laboratorium. Indien de exploitant de analyses voor het accepteren van de afvalstoffen in eigen beheer uitvoert, moet hiervoor een erkenning worden bekomen.
De procedures, methodes en apparatuur voor gas- percolaat- en grondwatermetingen dragen de goedkeuring van de toezichthoudende overheid. De praktische uitvoering van de monsterneming en metingen wordt vooraf goedgekeurd door een terzake erkend laboratorium tenzij de monsterneming en de metingen door een terzake erkend laboratorium zelf worden uitgevoerd. Hetzelfde geldt voor de plaats van monsterneming of het meetpunt. De gascontrole moet representatief zijn voor elk gedeelte van de stortplaats.
```

### flemish-vlarem-ii-1995 p-0d6b83ab9b1648295339d474 (context by lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
ART. 5.2.4.7.2. (vanaf 2008-05-21)
De Openbare Vlaamse Afvalstoffenmaat­schappij kan op volgende wijze aan­spraak maken op een gestelde financiële zeker­heid:
Op gemotiveerd verzoek van de toezichthoudende overheid houdende vaststelling van niet naleving van de vergun­ningsvoorwaarden of op basis van eigen vaststel­lingen stelt de Openbare Vlaamse Afvalstoffenmaat­schappij met een aangete­kend schrijven de exploitant in gebreke. In de inge­brekstelling wordt vermeld welke maatregelen van de exploitant worden verwacht alsmede de termijn voor uitvoering ervan. Een afschrift van de ingebrekestel­ling wordt aangete­kend bezorgd aan de verstrekker van de financiële zeker­heid.
Indien de exploitant zich binnen een termijn van één maand niet schriftelijk engageert voor een stipte uit­voering van de gevraagde maatregelen of indien de exploitant zich naderhand niet aan die stipte uitvoe­ring houdt, beslist de Openbare Vlaamse Afvalstoffenmaat­schappij tot ambtshalve uitvoering van de nodige maatregelen.
De beslissing tot ambtshalve uitvoering wordt per aangetekend schrijven meegedeeld aan de exploitant van de stortplaats alsmede aan de verstrekker van de finan­ciële zekerheid en aan de toezichthoudende overheid.
Voor de aanvang van de uitvoering van de nodige maatregelen bezorgt de Openbare Vlaamse Afvalstoffenmaat­schappij het goedgekeurde bestek met inbegrip van de prijsraming inclusief de planning voor uitvoering en financiering van de wer­ken aan de verstrekker van de financiële zekerheid. De verstrekker van de financiële zekerheid staat in voor de betaling van de door de Openbare Vlaamse Afvalstoffenmaat­schappij voorgeleg­de factu­ren en draagt de verantwoordelijkheid voor de betaling ervan.
```

### flemish-vlarem-ii-1995 p-8b0742966925110d35627a22 (context by lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
ART. 5.53.2.2. (vanaf 2024-10-06)
Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-e134a9e5c214bd1d237095e7 (cited by lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
ART. 5.53.3.2. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-7ee5286c659bd263c4a4e843 (cited by lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:
1° een vleugelradmeter of meter met schroef van het Woltman type;
2° een dynamische turbinemeter;
3° een elektromagnetische meter;
4° een ultrasone meter;
5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
```

### flemish-vlarem-ii-1995 p-f0d19b57d60b06f9c4398ba1 (context by lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-5829ddef002ea86939b960f7 (cited by lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
ART. 5.53.3.3. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-8b2349def96e30da584c932b (context by lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
§1. De meters worden geplaatst, periodiek gecontroleerd en onderhouden volgens de code van goede praktijk voor installatie, onderhoud en controle van meetinrichtingen voor opgepompt grondwater. Per meter wordt overeenkomstig die code van goede praktijk een technisch dossier aangelegd dat ter inzage ligt bij de exploitant en op eenvoudig verzoek kan worden opgevraagd door de ambtenaren die met het toezicht zijn belast. Voor debietmeters die verplicht waren voor 1 juli 2025, bevat het technisch dossier minstens de gegevens vanaf de datum van 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-380d3c87ca72fe574fc7b03a (cited by lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist). De mogelijkheid voor het uitschakelen, herzetten of op enige andere wijze wijzigen van de aanduiding van het onttrokken volume kan verzegeld worden door de met toezicht belaste ambtenaren.
```

### flemish-vlarem-ii-1995 p-15e1b946640b58900f7538e3 (context by lk-5330707d-f3f9-4867-adaf-19901f1f3faf)

```text
§ 3. Elke meter wordt geplaatst zodanig dat een aflezing steeds in alle veiligheid kan plaatsvinden en dat beschadiging of verstoring van de meting vermeden wordt.
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-5a5fff11-acd7-456a-a4a3-deae62d18378)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

