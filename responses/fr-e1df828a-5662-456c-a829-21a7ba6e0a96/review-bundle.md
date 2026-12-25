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

## lk-32476da2-d24a-4789-a56f-3572c9e62d04

- inputSha256: `8b38bdd97b6df5fdfe9dfb5bfa1f1213f46055232ee426acc44cf81b16233494`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context), flemish-vlarem-ii-1995/p-32476da2d24a6789c56f3572 (cited), flemish-vlarem-ii-1995/p-b757187bc15609654ca50251 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32476da2-d24a-4789-a56f-3572c9e62d04","kind":"obligation","title":"Archived insulation of cathodic protection measurement wire connections","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32476da2d24a6789c56f3572","quote":"Alle verbindingen met geïsoleerde meetdraden en alle blanke delen van de meetdraden moeten worden bekleed met elektrisch isolerend materiaal. Bij beklede constructies moet bij na-isolatie het gebruikte elektrisch isolatiemateriaal zowel hechten op de isolatie van de constructie als op de draadisolatie."}],"actor":{"text":"Party installing measurement wires for the referenced cathodic protection system","evidenceIds":["e1"]},"action":{"text":"Insulate all connections and bare portions of insulated measurement wires; on coated structures the added insulation must adhere to both coating and wire insulation.","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."]}
```

## lk-34606cdb-b111-4e1d-be49-3f07b8d51c09

- inputSha256: `a935da87c12267d7035e6f1d62a140281eb74c88273504a71062da83a5455986`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2293900996539bbe83f3d79 (context), flemish-vlarem-ii-1995/p-34606cdbb1116e1d5e493f07 (cited), flemish-vlarem-ii-1995/p-bc0c5469cbe9103666b05df8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34606cdb-b111-4e1d-be49-3f07b8d51c09","kind":"reference","title":"Bathing water standards and assessment annex","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34606cdbb1116e1d5e493f07","versionStart":"2008-05-15","quote":"De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34606cdbb1116e1d5e493f07","versionStart":"2008-05-15","quote":"De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3."}],"actor":{"text":"Party responsible for bathing water assessment","evidenceIds":["e1","e2"]},"action":{"text":"Use annex 2.3.3 part II article 1 for quality standards and articles 1–3 for sampling, control, assessment and classification.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-34725717-2d4f-45f5-94cb-e624b4b4c92a

- inputSha256: `ba9102090812a6fb002adafa4a54d04c96d25ed696279b6520f48afd0b7efcfb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (context), flemish-vlarem-ii-1995/p-cbea27a63f47bcc5017927a3 (cited), flemish-vlarem-ii-1995/p-039d3ab2eaf3bd103798e7d8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-34725717-2d4f-45f5-94cb-e624b4b4c92a","kind":"prohibition","title":"Emptying of septic tanks and other individual pre-treatment installations (VLAREM II art. 6.2.2.5.1): discharging removed septic material into public sewers or collectors is prohibited; septic material must be taken to a public wastewater treatment plant, which may refuse all or part of a load, and the refused part must go to a permitted processor","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbea27a63f47bcc5017927a3","versionStart":"2014-10-04","quote":"De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan de volgende algemene bepalingen beantwoorden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbea27a63f47bcc5017927a3","versionStart":"2014-10-04","quote":"1° het lozen van geruimd septisch materiaal in de openbare riolen of in de collectoren is verboden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbea27a63f47bcc5017927a3","versionStart":"2014-10-04","quote":"2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbea27a63f47bcc5017927a3","versionStart":"2014-10-04","quote":"De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker."}],"actor":{"text":"Whoever operates or maintains an individual pre-treatment installation, including whoever empties it.","evidenceIds":["e1"]},"action":{"text":"Does not discharge removed septic material into public sewers or collectors and takes it to a public wastewater treatment plant.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to the operation and maintenance of individual pre-treatment installations.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the public treatment plant refuses (part of) the load, the refused part goes to a processor permitted for it.","evidenceIds":["e4"]}],"limitations":["Research package rq-189f8f37f8a4cad78ae6858c370440e9 (flemish-vlarem-ii-1995). Assigned passages p-cbea27a63f47bcc5017927a3.","Force (P1-079 phase 2, 9 December 2026): the Codex Vlaanderen consolidation on 9 December 2026 shows this version of art. 6.2.2.5.1 (from 4 October 2014) as current, with no later or future version; Official Gazette amending decrees not read, and the authentic Gazette text was not checked.","Section 6.2.2 applies in municipalities whose zoning plan is definitively adopted (art. 6.2.2.1.1 § 1, proposition of this batch).","The text names the operation and maintenance of the installation, not a specific person; whether the duty falls on the owner, the emptying company or both was not checked.","Waste rules for septic material: VLAREMA is archived (flemish-vlarema-2012); its art. 4.1.2, 29° (passage p-3dcd4af29147fd4b1b79e701, list starting at p-a383daa339fd38230e5c47cf) designates sludge from cleaning septic tanks as a special waste stream under art. 22 of the Materials Decree. The rules that follow from that designation, and waste carrier registration and identification forms, were not read in phase 2 and are not claimed here.","For Flie: a field-service company that empties septic tanks could record on the work order where each load was delivered (treatment plant or permitted processor) as company-entered data; Flie must not claim the disposal was lawful.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12

- inputSha256: `0cf18df881b4d4094814df63302de8f140a6be383623b78b285758d5a2e7aa6b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-40ca2c8ed58b8d8878a5262a (context), flemish-vlarem-ii-1995/p-350ba6c96e8c7f9c43be0ff0 (cited), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12","kind":"obligation","title":"Extractive waste management records and operator transfer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-350ba6c96e8c7f9c43be0ff0","versionStart":"2008-08-25","quote":"§ 2. De exploitant moet van alle afvalbeheersactiviteiten actuele dossiers beschikbaar en gereed houden voor inspectie door de toezichthoudende overheid. In geval van wijziging van exploitant tijdens het beheer van een afvalvoorziening moeten de relevante actuele informatie en dossiers over de voorziening op passende wijze worden overgedragen."}],"actor":{"text":"Extractive waste facility operator","evidenceIds":["e1"]},"action":{"text":"Keep current records of all waste management activities available for inspection; transfer current information and records appropriately on operator change.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-3649200b-a22c-45b5-b8e6-d832b8d51c21

- inputSha256: `5439b7901fd391e8ba6ad5628702d1b9aedb2c51035ad22a2329538052adf7f3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (context), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (cited), flemish-vlarem-ii-1995/p-6c350a43fa02988eb67a60c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3649200b-a22c-45b5-b8e6-d832b8d51c21","kind":"deadline","title":"Historical vehicle coating provision commencement","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3649200ba22cc5b5e8e6d832","versionStart":"2009-09-07","quote":"Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010."}],"actor":{"text":"Party performing vehicle refinishing outside the factory","evidenceIds":["e1"]},"action":{"text":"Apply article 5.4.3.2.3 §4 to the stated activity from the specified date.","evidenceIds":["e1"]},"timing":[{"text":"1 January 2010.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical date or transition, not a new future compliance deadline."]}
```

## lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17

- inputSha256: `e817906be9b418b9d389964f6afbb9fcfd679cbfa5ea1e33469196fad3ca1d93`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6d7defa094e03fc58186a852 (context), flemish-vlarem-ii-1995/p-39a18eb7bd0d77dfff9e370c (cited), flemish-vlarem-ii-1995/p-9de2a19ac784b853f319af85 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17","kind":"exception","title":"Extractive waste financial guarantee release on closure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-39a18eb7bd0d77dfff9e370c","versionStart":"2008-08-25","quote":"§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3."}],"actor":{"text":"Closure authorities and OVAM","evidenceIds":["e1"]},"action":{"text":"Upon consent to closure, provide OVAM with written declaration enabling release of operator from financial guarantee.","evidenceIds":["e1"]},"exceptions":[{"text":"Post-closure obligations remain outside the release.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697

- inputSha256: `42afa86b5af59afe84197787f294a7ce6116100e88e0f05aaeecc6d54c388045`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697","kind":"obligation","title":"VLAREM archived geotechnical borings by recognised drilling companies","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006)."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025."}],"actor":{"text":"Contractor (opdrachtnemer) carrying out geotechnical borings for soil stability investigation.","evidenceIds":["e1","e3"]},"action":{"text":"Only a drilling company recognised under VLAREL for discipline article 6, 7°, c) may carry out the borings, working under its own or an ISO 17025 quality system and employing at least one geotechnical expert supervising the fieldwork.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Covers geotechnical borings, including sampling and placing piezometers, inclinometers and other monitoring equipment.","evidenceIds":["e1"]}],"timing":[{"text":"Recognition requirement from 1 January 2015.","evidenceIds":["e2"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","Whether a construction company drilling its own geotechnical holes falls under this annex, and the scope of VLAREL discipline 6, 7°, c), were not verified; the VLAREL recognition rules were not read.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","VLAREL (source flemish-vlarel-2010, art. 6, 7°, a), 3), wording from 1 January 2026) lists stability and geotechnical borings as discipline 3) of the drilling company recognition of art. 6, 7°, a), except those of rubrics 55.2 and 55.3 and except foundation borings, hand borings and other excluded borings; art. 6, 7°, c) is now the fire-protection equipment company, so this annex's reference to 'artikel 6, 7°, c)' appears outdated. See lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b."]}
```

## lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18

- inputSha256: `9efc05c5ccbef8ac668d13130b213921ae1991c9eedbc33b4d97b94d92977b1c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18","kind":"deadline","title":"Historical extractive waste facility transition periods","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen."}],"actor":{"text":"Operator of waste facility permitted or operating on 1 May 2008","evidenceIds":["e1"]},"action":{"text":"Comply with provisions of the section within applicable transition period.","evidenceIds":["e1"]},"timing":[{"text":"1 May 2012 generally; 1 May 2014 for article 5.2.6.8.1 §1 facilities; article 5.2.6.7.1 §4 facilities follow their own periods.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical date or transition, not a new future compliance deadline."]}
```

## lk-424e3239-52cb-479e-a040-67eba7c49b19

- inputSha256: `56ee458287fbf36b431fd6080e66515a2989033050ac3f0d21d1ff6cdab49deb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (context), flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (cited), flemish-vlarem-ii-1995/p-05b6664667a3b6df1bce17d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-424e3239-52cb-479e-a040-67eba7c49b19","kind":"exception","title":"Class 3 verge clippings facility equipment and register exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-424e323952cb179ee04067eb","versionStart":"2009-03-01","quote":"In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3."}],"actor":{"text":"Class 3 facility in the scope of subdepartment 5.2.2.3bis","evidenceIds":["e1"]},"action":{"text":"The archived provision exempts the facility from a weighbridge, green screen and waste register.","evidenceIds":["e1"]},"conditions":[{"text":"Class 3; check the separate scope provision and other record duties.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d

- inputSha256: `605ff677f7cfb0828ad968e4bb4ab036673099bb02bdf37c208dc9a8e6886328`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d","kind":"obligation","title":"VLAREM II art. 5.55.1.2 (boreholes of rubric 55, version from 6 October 2024): the borehole is drilled under the annex 5.53.1 code of good practice avoiding groundwater pollution; since 1 January 2015 drilling, building or changing the construction in a borehole and taking it out of service may only be done by a VLAREL-recognised drilling company unless excluded from that discipline; the borehole is sealed at the top, and connecting different aquifers is prohibited, with clay plugs or cementing at the separating layers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"ART. 5.55.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.\nHet is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd."}],"actor":{"text":"Operator of a rubric 55 borehole installation and the drilling company.","evidenceIds":["e2","e3"]},"action":{"text":"Drills under the code of good practice, uses a VLAREL-recognised drilling company, seals the top of the borehole and does not connect aquifers.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Clay plugs or cementing at the level of separating layers.","evidenceIds":["e4"]}],"exceptions":[{"text":"Activities excluded from the drilling-company discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e3"]}],"timing":[{"text":"Recognised-driller requirement from 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.55.1.2 is shown in its version 'vanaf 2024-10-06'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Rubric 55 covers boreholes; art. 5.55.2.1 (older version, read as context) links section 5.55.2 to boreholes for thermal energy storage (rubric 55.1). The rubric text in VLAREM I and the siting ban of art. 5.55.1.1 for protection zones were not verified for the current version.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

### flemish-vlarem-ii-1995 p-32476da2d24a6789c56f3572 (cited by lk-32476da2-d24a-4789-a56f-3572c9e62d04)

```text
Alle verbindingen met geïsoleerde meetdraden en alle blanke delen van de meetdraden moeten worden bekleed met elektrisch isolerend materiaal. Bij beklede constructies moet bij na-isolatie het gebruikte elektrisch isolatiemateriaal zowel hechten op de isolatie van de constructie als op de draadisolatie.
3 .3. ONTWERP EN UITVOERING VAN HET KATHODISCH BESCHERMINGSSYSTEEM
3.3.1. Algemeen
Algemeen kunnen twee courante soorten kathodische beschermingssystemen worden onderscheiden:
- kathodische bescherming door galvanische anoden (zie 3.3.2);
- kathodische bescherming met een uitwendige stroombron (zie 3.3.3).
De keuze tussen beide typen wordt onder andere bepaald door ecomische overwegingen, onderhoud, aanwezigheid van zwerfstromen, benodigde beschermstroom, aanwezigheid van meer dan één te beschermen ondergrondse constructie, geometrie van de situatie, etc. Algemeen is kathodische bescherming met behulp van galvanische anoden normaliter slechts aangewezen: bij gronden met een resistiviteit lager dan 3.000 ohm.cm (soms 5.000 ohm.cm) ; indien slechts relatief kleine beschermingsstromen moeten geleverd worden; en bij afwezigheid van zwerf stromen. In andere gevallen is een kathodische bescherming met opgedrukte stroom (uitwendige stroombron) veelal aangewezen.
Naast bovenstaande KB technieken is het in bijzondere gevallen soms mogelijk een afdoende kathodische bescherming te bekomen door een derde techniek, nl. het zgn. draineren van zwerfstromen.
Het ontwerp en de dimensionering van gelijk welk kost-effectief en degelijk functionerend KB systeem is een vrij specialistische aangelegenheid die de gepaste ervaring en opleiding vereist. Het ontwerp van het KB systeem zal o.m. gebaseerd zijn op volgende gegevens:
- bodemcorrosiviteit (o.m. resistiviteit, pH, anaëroob milieu);
- aard en toestand van de uitwendige tankbekleding;
- eventuele zwerfstroominvloed;
- beschermstrocm nodig voor het bereiken van de gestelde potentiaalwaarden.
De benodigde beschermingsstroom variëert eveneens als functie van diverse van de hierboven genoemde parameters, o.m. de aard en toestand van de uitwendige tankbekleding. Enkele bruikbare richtwaarden voor typische beschermingsstroom-dichtheden bij diverse types bekleding zijn:
- Asfaltbitumen (nieuw) : 10 à 100 microampere/m2 (< 1 mA/m2)
- Polyethyleen: 1 à 10 microampere/ m2 (< 0,1 mA/m2)
- Butylrubber: 50 à 100 microampere /m2
- Epoxyharsen: variabel, doch meestal hoger dan de bovenstaande waarden.
Voornoemde waarden zijn benaderend en sterk afhankelijk van allerlei andere factoren, met name o.m. van de eventuele aanwezigheid van beschadigingen ontstaan bij het leggen, de bodemsoort, enz. Voor een beschadigde bekleding bedraagt de dichtheid van de nodige beschermingsstroom vaak meer dan 10 mA/m2 (voor onbeklede metalen is dit vaak in de buurt van 30 à 50 mA/m2).
3.3.2. Galvanische anoden
```

### flemish-vlarem-ii-1995 p-b757187bc15609654ca50251 (context by lk-32476da2-d24a-4789-a56f-3572c9e62d04; excerpt; retrieve the complete passage with source.passages)

```text
Een galvanische anode (ook "opofferende anode" genoemd) bestaat uit een sterk onedel metaal, dat bij koppeling met de te beschermen structuur preferentieel door de corrosiereactie wordt aangetast. Door dergelijke koppeling met een onedel of elektronegatief materiaal, wordt de potentiaal van de te beschermen structuur verlaagd, waardoor zijn corrosie vertraagt. Bij voldoend lage potentiaal (zie 3.4.1) is vrijwel algehele corrosiebescherming mogelijk. Bij deze configuratie creëert men dus een galvanische cel, waarbij het onedele metaal fungeert als anode en de te beschermen structuur als kathode (vandaar de naam "kathodische bescherming") - zie Figuur 2.
Figuur 2: Schematische voorstelling van een kathodische beschermingsinstallatie m.b.v. galvanische anode. (niet opgenomen)
Als galvanische anoden voor de bescherming van ondergrondse structuren kunnen magnesium- of zink-legeringen worden gebruikt.
De stroomafgifte door een galvanische anode wordt bepaald door de potentiaal t.o.v. de te beschermen constructie en de weerstand in de stroomkring (cfr. o.m. toestand van de bekleding en resistiviteit van de bodem). De levensduur van een anode bij een bepaalde stroomafgifte hangt af van het anodemateriaal en de anodemassa. Een typische levensduur voor een magnesiumanode van 10 kg is 15 jaar. De stroomafgifte van een dergelijke anode kan 15 à 200 mA bedragen, afhankelijk van de resistiviteit van de bodem. Het theoretische verbruik bedraagt voor magnesium 8 kg/A.jaar en voor zink 11,3 kg/A.jaar.
De stroomafgifte van galvanische anoden kan in de meeste grondsoorten worden verhoogd door een speciaal materiaal rond de anode te storten ("backfill"). Vaak worden galvanische anodes volledig geassembleerd verkocht, inclusief de vereiste aansluitingskabel en omringd met een geschikt backfill materiaal, aangebracht in een textiel zak rond de galvanische anode.
Galvanische anoden die met backfill en al worden geplaatst, worden ingebed met oorspronkelijke grond, die goed wordt aangestampt, zodat de overgangsweerstand laag blijft.
Indien de anode en het backfill materiaal afzonderlijk worden geleverd, moet de anode goed in dit materiaal worden gecentreerd en opgesloten. Tijdens het aanvullen dient er nauwkeurig op te worden gelet dat de draden van de anoden en de verbindingen met de constructie niet worden beschadigd.
3.3.3. Opgedrukte stroom
Bij opgedrukte-stroom technieken wordt de potentiaal van de te beschermen ondergrondse structuur artificieel verlaagd door een koppeling van de structuur met de negatieve (-) pool van een uitwendige gelijkstroombron. De positieve (+) pool van de gelijkstroombron wordt gekoppeld aan een (inerte) hulpelektrode. Men creëert hierbij een elektrolytische cel, waarbij de te beschermen structuur fungeert als kathode en de hulpelektrode als anode; zie Figuur 3. Bij voldoend lage potentiaal (zie 3.4.1) is vrijwel algehele corrosiebescherming mogelijk.
Figuur 3: Schematische voorstelling van een kathodische beschermingsinstallatie m.b.v. opgedrukte
stroom. (niet opgenomen)
Teneinde een lange levensduur, met een miniumum aan onderhoud, te bekomen, moeten de anodematerialen voor een KB installatie met opgedrukte stroom, een zeer hoge corrosieresistentie hebben.
Traditioneel gebruikte men grafiet of siliciumgietijzer. Nieuwere materialen omvatten (geactiveerd) titanium of geleidende polymeren. De laatste materialen worden vaak in draad- of kabelvorm aangewend en kunnen daarbij als horizontale anode optimaal omheen de te beschermen structuur worden geplaatst. Dit geeft normaliter een verbeterde stroomverdeling en een meer optimale bescherming.
De levensduur van de anoden kan worden verlengd (en de stroomverdeling - verder - verbeterd) door er speciaal - elektrisch geleidend - materiaal omheen te storten ("grondbed" of "anodebed"). Cokes en grafiet worden hiervoor het meest gebruikt. Kant-en-klare systemen zijn beschikbaar, waarbij bv. anodekabels vervaardigd uit geleidend polymeer reeds omhuld zijn met het koolstofmateriaal en het geheel verpakt is in een doorlatende nylon hoes.
Omdat de opgedrukte-stroom anode elektrische stroom van een uitwendige bron afgeeft aan de te beschermen ondergrondse structuur, kan de stroomafgifte in principe vele malen groter zijn dan die van een galvanische anode (tot enkele amperes).
Anoden bestemd voor KB systemen met opgedrukte stroom kunnen verticaal of horizontaal worden geplaatst. Steeds moet de grond zodanig worden aangevuld, dat geen lucht bij de anoden wordt ingesloten. Waar ten gevolge van een anodische reactie gasontwikkeling kan worden verwacht (bv. zuurstofontwikkeling, of vorming van chloor bij hoge chloride-concentraties), moeten passende maatregelen worden genomen om dit gas te laten ontwijken. Er moet worden op gelet dat de grond omheen de anoden vochtig is en blijft. In droge gronden kiest men zo nodig meer dan één anode, of een horizontale. anode die een lagere anodestroomdichtheid geeft.
De gelijkrichterinstallaties moeten aan alle toepasselijke elektrische voorschriften voldoen. De uitgangsspanning van de gelijkrichter moet regelbaar zijn. De uitgaande stroom en spanning moeten gemakkelijk afleesbaar zijn met een meetfout van maximaal 2,5%. Het is aan te bevelen dat de wisselspanningscomponent (rimpel) van de secundaire spanning bij de ongunstigste belasting niet meer zou bedragen dan 10% van de afgegeven gelijkspanning dit met het oog op elektromagnetische storingen en beperking van de behoefte aan beschermstroom. Treden desondanks nog storingen op, bv. in communicatiesystemen, dan moeten deze worden geëlimineerd.
Voordat de stroom wordt ingeschakeld moet worden nagegaan of inderdaad de geleider naar de te beschermen ondergrondse opslagtank met de minpool (-) en de geleider naar het anodebed met de pluspool (+) is verbonden. Klemmen en draden moeten dienovereenkomstig duidelijk worden gemerkt.
3.3.4. Voedingskabels
Verbindingen in de voedingskabels moeten mechanisch voldoende sterk zijn, een goede elektrische geleiding waarborgen en b
[... 195 more characters]
```

### flemish-vlarem-ii-1995 p-c2293900996539bbe83f3d79 (context by lk-34606cdb-b111-4e1d-be49-3f07b8d51c09)

```text
§ 14. De Vlaamse Milieumaatschappij brengt via de geëigende kanalen de Europese Commissie uiterlijk op 15 februari 2007 op de hoogte van de methoden voor de voorafgaande beoordeling van de luchtkwaliteit volgens artikel 2.5.3.10, 5°, van titel II van het VLAREM.
```

### flemish-vlarem-ii-1995 p-34606cdbb1116e1d5e493f07 (cited by lk-34606cdb-b111-4e1d-be49-3f07b8d51c09)

```text
ART. 2.3.3.1. (vanaf 2008-05-15)
De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3.
De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3.
```

### flemish-vlarem-ii-1995 p-bc0c5469cbe9103666b05df8 (context by lk-34606cdb-b111-4e1d-be49-3f07b8d51c09)

```text
ART. 2.3.7.2.1. (vanaf 2008-05-15)
De Vlaamse ministers bevoegd voor leefmilieu en waterbeleid, en de Vlaamse minster bevoegd voor gezondheidsbeleid wijzen gezamenlijk, uiterlijk op 31 maart van elk kalenderjaar, alle zwemwateren aan. Bij de aanwijzingen worden de aanvang en de duur van het badseizoen bepaald.
```

### flemish-vlarem-ii-1995 p-1bf77ef008f2f82df17f6226 (context by lk-34725717-2d4f-45f5-94cb-e624b4b4c92a)

```text
§ 3. De voorwaarden waaraan de lozing van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, met een debiet van meer dan 600 m3/jaar, zoals bedoeld in rubriek 3 van de indelingslijst, moet voldoen, zijn opgenomen in deel 4 van dit besluit.
```

### flemish-vlarem-ii-1995 p-cbea27a63f47bcc5017927a3 (cited by lk-34725717-2d4f-45f5-94cb-e624b4b4c92a)

```text
ART. 6.2.2.5.1. (vanaf 2014-10-04)
De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan de volgende algemene bepalingen beantwoorden :
1° het lozen van geruimd septisch materiaal in de openbare riolen of in de collectoren is verboden.
2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie. De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker.
```

### flemish-vlarem-ii-1995 p-039d3ab2eaf3bd103798e7d8 (context by lk-34725717-2d4f-45f5-94cb-e624b4b4c92a)

```text
ART. 6.7.3. (vanaf 2014-10-04)
```

### flemish-vlarem-ii-1995 p-40ca2c8ed58b8d8878a5262a (context by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
§ 1. Voorafgaand aan de aanvang van de stortactiviteiten en vervolgens jaarlijks, ook in de fase na de sluiting, inspecteren de afdeling, bevoegd voor milieuhandhaving, en de afdeling, bevoegd voor natuurlijke rijkdommen, elke afvalvoorziening waarop rubriek 2.3.11 van toepassing is, om te verzekeren dat de voorziening voldoet aan de relevante voorschriften van de vergunning. Een positief resultaat doet niets af aan de verantwoordelijkheid van de exploitant die voorvloeit uit de vergunningsvoorschriften.
```

### flemish-vlarem-ii-1995 p-350ba6c96e8c7f9c43be0ff0 (cited by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
§ 2. De exploitant moet van alle afvalbeheersactiviteiten actuele dossiers beschikbaar en gereed houden voor inspectie door de toezichthoudende overheid. In geval van wijziging van exploitant tijdens het beheer van een afvalvoorziening moeten de relevante actuele informatie en dossiers over de voorziening op passende wijze worden overgedragen.
```

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (context by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12, lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (context by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-3649200ba22cc5b5e8e6d832 (cited by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-1995 p-6c350a43fa02988eb67a60c7 (context by lk-3649200b-a22c-45b5-b8e6-d832b8d51c21)

```text
ART. 5.7.3.1. (vanaf 2009-09-07)
```

### flemish-vlarem-ii-1995 p-6d7defa094e03fc58186a852 (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning.
```

### flemish-vlarem-ii-1995 p-39a18eb7bd0d77dfff9e370c (cited by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-9de2a19ac784b853f319af85 (context by lk-39a18eb7-bd0d-47df-bf9e-370cb8d51c17)

```text
ART. 5.2.6.9.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (context by lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697)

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

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697)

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

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (context by lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697)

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

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (context by lk-3fd39da8-58d4-4052-b95e-e8b5b8d51c18)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (context by lk-424e3239-52cb-479e-a040-67eba7c49b19)

```text
ART. 5.2.2.3bis. 1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-424e323952cb179ee04067eb (cited by lk-424e3239-52cb-479e-a040-67eba7c49b19)

```text
ART. 5.2.2.3bis. 2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-05b6664667a3b6df1bce17d5 (context by lk-424e3239-52cb-479e-a040-67eba7c49b19)

```text
ART. 5.2.2.3bis. 3. (vanaf 2009-03-01)
In de inrichting mag uitsluitend maaisel afkomstig van het beheer van bermen en natuurgebieden worden aanvaard.
```

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

