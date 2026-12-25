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

## lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd

- inputSha256: `763bc340c7c7963a36f558df064569144ebe597f001c91e9ea5c222227a4bdd2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (cited), flemish-vlarem-ii-1995/p-f5f2a076f03a6212de1d3216 (context), flemish-vlarem-ii-1995/p-b40eeb92da65d11056e702dd (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (cited), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd","kind":"threshold","title":"VLAREM II art. 4.2.9.1 § 3, 3° (version from 8 April 2025): dewatering water discharged into a public sewer connected to a sewage treatment plant must, unless the permit states otherwise, have pH between 6 and 9.5, at most 1 g/l suspended solids and 0.5 g/l petroleum-ether-extractable substances, must not without express permit contain substances that endanger sewer staff, damage or block pipes, disturb pumps and treatment or pollute the receiving water, and volumes above 10 m³ per hour need the express consent of the treatment plant operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:\na) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;\nb) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:\n1) 1 g/l zwevende stoffen;\n2) 0,5 g/l stoffen, extraheerbaar met petroleumether;\nc) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:\n1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;\n2) ze kunnen de leidingen beschadigen of verstoppen;\n3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;\n4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ec7d9c56113851331edd2d20","versionStart":"2025-04-08","quote":"e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a3063657d44c3313626995d","versionStart":"2025-04-08","quote":"ART 4.2.9.1. (vanaf 2025-04-08)"}],"actor":{"text":"Operator discharging dewatering water into a public sewer connected to a sewage treatment plant.","evidenceIds":["e1"]},"action":{"text":"Meets the sewer discharge conditions unless the environmental permit states otherwise.","evidenceIds":["e1"]},"conditions":[{"text":"Without express permit the water contains no substances that endanger sewer and treatment staff, can damage or block pipes, hinder pumping and treatment, or can pollute the receiving surface water.","evidenceIds":["e1"]}],"timing":[{"text":"Article version applicable from 8 April 2025.","evidenceIds":["e3"]}],"quantities":[{"text":"pH between 6 and 9.5; suspended solids at most 1 g/l; petroleum-ether-extractable substances at most 0.5 g/l.","evidenceIds":["e1"]},{"text":"Volumes above 10 m³ per hour only after express consent of the operator of the sewage treatment plant.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.9.1 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Point e) (p-ec7d9c56113851331edd2d20) is outside the assigned batch and was cited for context; point d) refers to the criteria of the Flemish Government decree of 21 February 2014 on discharges to public treatment plants, not read.","Whether the sewer may be used at all is decided first by the dewatering cascade (arts. 5.53.6.1.3 § 5 and 6.2.2.1.2 § 5); see the related propositions of this batch.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15

- inputSha256: `298726a968d18ac5f3f453c5f0c746a26f6f0ac25cbc34951381965639ba4646`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ca7f21a152c058004e5ce48e (context), flemish-vlarem-ii-1995/p-5f9540d15d9cedbbc9d285a4 (cited), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15","kind":"obligation","title":"Verge clippings controlled storage and pretreatment","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"De bedrijfsvoering op het terrein moet zo zijn dat :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"1° de opslag en voorbehandeling gecontroleerd gebeuren waarbij de biologische processen worden stilgelegd of op zijn minst dermate beperkt dat elke vorm van geurhinder of bodemverontreiniging uitgesloten is;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5f9540d15d9cedbbc9d285a4","versionStart":"2009-07-25","quote":"2° de voorbehandeling is afgestemd op de uiteindelijke verwerking."}],"actor":{"text":"Operator of facility within article 5.2.2.3bis.4 scope","evidenceIds":["e1","e2","e3"]},"action":{"text":"Control storage and pretreatment; stop or sufficiently limit biological processes to exclude odour nuisance or soil contamination; align pretreatment with final processing.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20

- inputSha256: `418d5e313a48b4839640b43e0e7b7434e4dac9b4f70885e956c1cf533fc9d4e9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-de0cff12491d34fb83946353 (context), flemish-vlarem-ii-1995/p-79a42471fc7c487230ef0303 (cited), flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20","kind":"obligation","title":"VLAREM II art. 5.53.6.1.5 (construction dewatering): the required groundwater lowering is not kept longer than needed for the project phase; if the project is idle for more than four weeks through unforeseen circumstances, the dewatering is adjusted on the basis of an action plan approved by an expert and kept available for the supervisor, without prejudice to art. 6 of the Environmental Permit Decree of 25 April 2014","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"ART 5.53.6.1.5. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-79a42471fc7c487230ef0303","versionStart":"2025-04-08","quote":"Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning."}],"actor":{"text":"Operator of a construction dewatering (subrubric 53.2).","evidenceIds":["e1","e3"]},"action":{"text":"Keeps the lowering no longer than needed for the current project phase and, after more than four weeks of unforeseen standstill, adjusts the dewatering under an expert-approved action plan.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The project for which the dewatering is needed is idle for more than four weeks through unforeseen circumstances.","evidenceIds":["e4"]}],"timing":[{"text":"Standstill threshold: more than four weeks.","evidenceIds":["e4"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1.5 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1); the text of rubric 53.2 (understood as dewatering for construction works) is in VLAREM I and was not checked, nor were the permit or notification conditions that may override these rules.","Which experts qualify ('een deskundige') is not defined in this passage. Art. 6 of the Environmental Permit Decree (general duty of care) was not read.","Flie's planning data could flag a long standstill to the office as a reminder; it cannot decide whether the circumstances were unforeseen.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f

- inputSha256: `9b20a1bc3be2fb43a58777b20d41c3c4e838908bc6def816945419e42e3af49f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e2bda0b5ecc44a133874b14b (context), flemish-vlarem-ii-1995/p-6c5e2a5a45a94fd15d9c439f (cited), flemish-vlarem-ii-1995/p-947e30ebf4b0082cb93a782a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f","kind":"obligation","title":"Extractive waste environmental safeguards","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6c5e2a5a45a94fd15d9c439f","versionStart":"2008-08-25","quote":"De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden."}],"actor":{"text":"Party managing extractive waste","evidenceIds":["e1"]},"action":{"text":"Take measures for management without danger to human health or environmental harm and to prevent abandonment, uncontrolled discharge or removal.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11

- inputSha256: `a86bdad3725e8a21d52aa2e05d49ab20d812228588e5c57f081824da8d65a50b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-88d50218094b45b687def22d (context), flemish-vlarem-ii-1995/p-6d7defa094e03fc58186a852 (cited), flemish-vlarem-ii-1995/p-39a18eb7bd0d77dfff9e370c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11","kind":"obligation","title":"Periodic adjustment of extractive waste guarantee","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6d7defa094e03fc58186a852","versionStart":"2008-08-25","quote":"§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning."}],"actor":{"text":"Party responsible for the extractive-waste financial guarantee","evidenceIds":["e1"]},"action":{"text":"Adjust the guarantee to reflect rehabilitation work described in the permit-required waste management plan.","evidenceIds":["e1"]},"conditions":[{"text":"Rehabilitation work on land affected by the waste facility.","evidenceIds":["e1"]}],"timing":[{"text":"Periodically.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-6dceb359-6d94-45eb-be46-82adb8d51c00

- inputSha256: `7d1e62aba25b007022b0f86cb0ebca6bb51a736f9f472c3bfb93354962268494`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c05e259734733020e3ca5643 (context), flemish-vlarem-ii-1995/p-6dceb3596d9425eb3e4682ad (cited), flemish-vlarem-ii-1995/p-6f11dbeca1cf713857882727 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6dceb359-6d94-45eb-be46-82adb8d51c00","kind":"exception","title":"Archived installation distance rules and permit exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6dceb3596d9425eb3e4682ad","quote":"[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]"}],"actor":{"text":"Operator of installation within article 5.30.1.2 scope","evidenceIds":["e1"]},"action":{"text":"Apply the distances in article 5.30.0.2 §1 2°.","evidenceIds":["e1"]},"exceptions":[{"text":"Permit may provide otherwise.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e

- inputSha256: `6cdd627f398af2fb9be83cd5712b5cfed261523d068e03bd2b3a603d55952dc0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7cbfd33fa9bc79295ae7154c (context), flemish-vlarem-ii-1995/p-6e25512e09a647ef3cbf6ef2 (cited), flemish-vlarem-ii-1995/p-09caff0e076eecc56ebe028c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e","kind":"obligation","title":"Cross-border bathing water cooperation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6e25512e09a647ef3cbf6ef2","versionStart":"2008-05-15","quote":"Als de situatie in een stroomgebied grensoverschrijdende effecten heeft op de zwemwaterkwaliteit, werken de bevoegde instanties naar behoren samen, onder meer door passende informatie-uitwisseling en gezamenlijk optreden om die effecten te beheersen. De Vlaamse Milieumaatschappij] neemt daartoe in voorkomend geval de nodige initiatieven in relatie tot de samenwerkingsorganen die werden belast met taken inzake het waterkwaliteitsbeheer van de internationale stroomgebieden ingevolge internationale verdragen waarbij het Vlaamse Gewest partij is."}],"actor":{"text":"Competent authorities and VMM","evidenceIds":["e1"]},"action":{"text":"Cooperate through information exchange and joint action; VMM takes appropriate initiatives with international river basin cooperation bodies.","evidenceIds":["e1"]},"conditions":[{"text":"River basin situation has cross-border effects on bathing water quality.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000008

- inputSha256: `a2f694fab50e519fe834e68246fbaab69d5279182438ba9c40e182817c8fe7dc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4bd7e81b3c7c82088b1a2b02 (context), flemish-vlarem-ii-1995/p-5d5140be6ee69c7640a2aee3 (cited), flemish-vlarem-ii-1995/p-cc20f27e612dd841b7d38e48 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000008","kind":"obligation","title":"VLAREM archived class 3 siting compatibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d5140be6ee69c7640a2aee3","quote":"Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.\nDeze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse."}],"actor":{"text":"Operator of class 3 installation.","evidenceIds":["e1"]},"action":{"text":"Ensure location compatibility with applicable spatial planning prescriptions.","evidenceIds":["e1"]},"conditions":[{"text":"Class 3 installation.","evidenceIds":["e1"]}],"exceptions":[{"text":"Contrary chapter provision; class 3 installation forming part of class 1 or 2 installation.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000012

- inputSha256: `fc7c9e3ff9b3a7fd9f5b7d0cac1116f64de5bc6ab824f93f0ba4d6f64668853d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d0f8751ab16284b58f536996 (context), flemish-vlarem-ii-1995/p-dd4ee618825e515070a40fb4 (cited), flemish-vlarem-ii-1995/p-f53d399332bc46ddc64a3cc9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000012","kind":"obligation","title":"VLAREM archived landfill preparatory groundworks","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-dd4ee618825e515070a40fb4","quote":"§ 3. De voorbereidende grondwerken omvatten het opkuisen, het nivelleren, profileren en het verdichten van het terrein overeenkomstig het goedgekeurde werkplan. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]"}],"actor":{"text":"Party responsible for landfill preparatory groundworks.","evidenceIds":["e1"]},"action":{"text":"Clear, level, profile and compact site in accordance with approved work plan.","evidenceIds":["e1"]},"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000013

- inputSha256: `20da401509ff89ee5348b47a9f40a69446d47fe37db4fd2b48b8284ae4355504`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-97120ba53f3d710efb9274d1 (context), flemish-vlarem-ii-1995/p-01beb889e46389217186c73a (cited), flemish-vlarem-ii-1995/p-dbb91123f49de3b3af9b78c6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000013","kind":"obligation","title":"VLAREM archived wastewater plant weather resilience and sampling","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-01beb889e46389217186c73a","quote":"Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:\n1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;\n2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd."}],"actor":{"text":"Party responsible for wastewater treatment installation under subrubric 3.6.","evidenceIds":["e1"]},"action":{"text":"Design, adapt, construct, operate and maintain for normal local weather and representative influent/effluent sampling.","evidenceIds":["e1"]},"conditions":[{"text":"Subrubric 3.6 installation.","evidenceIds":["e1"]}],"limitations":["Archived VLAREM II plain-text provision only; source includes historical versions with missing effective dates. Verify current consolidated provision, applicable classification, exemptions, permit conditions and authentic publication before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:
1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;
2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
b) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
c) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:
1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);
2) 60 milligram per liter voor de zwevende stoffen;
3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;
4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;
3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;
b) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:
1) 1 g/l zwevende stoffen;
2) 0,5 g/l stoffen, extraheerbaar met petroleumether;
c) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:
1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
2) ze kunnen de leidingen beschadigen of verstoppen;
3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;
4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;
```

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-f5f2a076f03a6212de1d3216 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§4. Voor bestaande lozingen van bemalingswater gelden nieuwe of geactualiseerde toetsingswaarden als vermeld in paragraaf 3, 4°, binnen een termijn van achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In deze paragraaf wordt verstaan onder bestaande lozingen van bemalingswater: de lozingen van bemalingswater die zijn vergund, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit is ingediend voor de datum van de publicatie van het besluit van de nieuwe of geactualiseerde toetsingswaarden.
In afwachting gelden de toetsingswaarden, vermeld in paragraaf 3, 4°, als richtwaarde.
```

### flemish-vlarem-ii-1995 p-b40eeb92da65d11056e702dd (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§ 6. Voor de beoordeling van verhoudingen van parameters worden de concentraties in het debietproportioneel 24 uur-mengmonster gebruikt. Indien de daarmee berekende waarde meer dan 50% afwijkt van de grenswaarde, wordt de grenswaarde geacht te zijn overtreden.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-ca7f21a152c058004e5ce48e (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-5f9540d15d9cedbbc9d285a4 (cited by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.2.3bis. 4. (vanaf 2009-07-25)
De bedrijfsvoering op het terrein moet zo zijn dat :
1° de opslag en voorbehandeling gecontroleerd gebeuren waarbij de biologische processen worden stilgelegd of op zijn minst dermate beperkt dat elke vorm van geurhinder of bodemverontreiniging uitgesloten is;
2° de voorbehandeling is afgestemd op de uiteindelijke verwerking.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-5f9540d1-5d9c-4dbb-a9d2-85a4c9e62d15)

```text
ART. 5.2.5.3.1. (vanaf 2009-07-25)
Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie.
In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren.
De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :
- opgeloste organische koolstof ("Dissolved Organic Carbon" of "DOC"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;
- totaal organische koolstof ("Total Organic Carbon" of "TOC"), vermeld in artikel 5.2.5.3.3;
- pH, vermeld in artikel 5.2.5.3.3;
- gewichtsverlies bij gloeien ("Loss on Ignition" of "LOI"), vermeld in artikel 5.2.5.3.3.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-de0cff12491d34fb83946353 (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 5.53.6.1.4. (vanaf 2025-04-08)
Met behoud van de toepassing van artikel 5.53.3.1 wordt in een meetinrichting voorzien zodat per watervoerende laag het volume bemalingswater dat niet opnieuw in de watervoerende laag gebracht kan worden, en het volume bemalingswater dat nuttig gebruikt wordt, bepaald kunnen worden. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting een meetinrichting als vermeld in artikel 5.53.3.2.
In afwijking van artikel 5.53.3.1 wordt een ontluchtingssysteem bij bovengrondse pompen niet beschouwd als een aftappunt, op voorwaarde dat niet-gebruikte aansluitpunten van het ontluchtingssysteem lekdicht afgesloten zijn en de eventueel open delen van het systeem minstens met een aangehecht rooster met openingen van maximaal 50 x 50 mm of met een gelijkwaardig alternatief worden afgedekt.
```

### flemish-vlarem-ii-1995 p-79a42471fc7c487230ef0303 (cited by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 5.53.6.1.5. (vanaf 2025-04-08)
De vereiste verlaging van het grondwaterpeil wordt niet langer aangehouden dan nodig is voor de fase waarin het project, waarvoor de bemaling is aangelegd, zich bevindt.
Als het project waarvoor de bemaling nodig is, door onvoorziene omstandigheden langer dan vier weken stilligt, wordt de bemaling oordeelkundig bijgesteld op basis van een plan van aanpak dat is goedgekeurd door een deskundige. Dat plan van aanpak wordt ter beschikking gehouden van de toezichthouder. Dit lid doet geen afbreuk aan de verplichtingen van artikel 6 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (context by lk-666b5097-fc2d-4bff-a635-05ed3fb5aa20)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-e2bda0b5ecc44a133874b14b (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f)

```text
Artikel 5.2.6.5.1, § 3, artikel 5.2.6.6.1, § 3 en § 4, artikel 5.2.6.7.1, § 4 en artikel 5.2.6.8.1 zijn niet van toepassing op niet-gevaarlijk niet-inert afval, tenzij deze worden gestort in een afvalvoorziening van catergorie A.
```

### flemish-vlarem-ii-1995 p-6c5e2a5a45a94fd15d9c439f (cited by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f)

```text
ART. 5.2.6.1.1. (vanaf 2008-08-25)
De nodige maatregelen moeten worden getroffen opdat winningsafval wordt beheerd zonder gevaar voor de menselijke gezondheid en zonder dat procédés of methoden worden aangewend die het milieu kunnen schaden, en met name zonder risico voor water, lucht, bodem, fauna en flora, zonder geluids- of stankhinder te veroorzaken, en zonder schade te berokkenen aan het landschap of aan waardevolle gebieden. De nodige maatregelen moeten ook worden genomen om het onbeheerd achterlaten of het ongecontroleerd lozen of verwijderen van winningsafval te verbieden.
```

### flemish-vlarem-ii-1995 p-947e30ebf4b0082cb93a782a (context by lk-6c5e2a5a-45a9-4fd1-ad9c-439fa7c49b0f)

```text
ART. 5.2.6.3.1. (vanaf 2008-08-25)
De bepalingen van deze subafdeling zijn enkel van toepassing op afvalvoorzieningen van categorie A, met uitzondering van de inrichtingen die vallen onder het toepassingsgebied van het samenwerkingsakkoord van 21 juni 1999, gewijzigd bij het samenwerkingsakkoord van 1 juni 2006, tussen de Federale Staat, het Vlaams Gewest, het Waals Gewest en het Brussels Hoofdstedelijk Gewest betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken.
```

### flemish-vlarem-ii-1995 p-88d50218094b45b687def22d (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 3. De berekening van de financiële zekerheid, vermeld in § 1, wordt gemaakt op basis van :
1° de waarschijnlijke invloed van de afvalvoorziening op het milieu. Daarbij wordt in het bijzonder rekening gehouden met de categorie van de voorziening, de kenmerken van het afval en het toekomstige gebruik van het gerehabiliteerde terrein;
2° de veronderstelling dat onafhankelijke en deugdelijk gekwalificeerde derde partijen de noodzakelijke rehabilitatiewerkzaamheden zullen beoordelen en uitvoeren.
```

### flemish-vlarem-ii-1995 p-6d7defa094e03fc58186a852 (cited by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 4. De omvang van de garantie wordt periodiek aangepast, afhankelijk van elke rehabilitatiewerkzaamheid die op het door de afvalvoorziening aangetaste terrein moet worden uitgevoerd, zoals beschreven in het afvalbeheersplan, opgesteld conform subafdeling 5.2.6.2 en vereist door de vergunning.
```

### flemish-vlarem-ii-1995 p-39a18eb7bd0d77dfff9e370c (context by lk-6d7defa0-94e0-4fc5-a186-a852a7c49b11)

```text
§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-c05e259734733020e3ca5643 (context by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.29.0.2. (vanaf )
Bij de behandeling van stuivende stof­fen, die door hun aard, korrel­grootte of specifie­ke eigen­schappen aanleiding zouden kunnen geven tot stofex­plosies dienen de nodige voor­zieningen getrof­fen om het ontstaan van stofexplosies te verhinderen of de even­tuele gevolgen ervan te beperken tot de bedrijfs­grens, en de voortplanting ervan naar andere delen van de installatie te beletten.
```

### flemish-vlarem-ii-1995 p-6dceb3596d9425eb3e4682ad (cited by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.30.1.2. (vanaf )
[De afstandsregels vermeld in artikel 5.30.0.2, § 1, 2°, zijn van toepassing, tenzij anders bepaald in de vergunning. (verv. B.V.R. 21 maart 2003, art. 4, I: 11 augustus 2003)]
```

### flemish-vlarem-ii-1995 p-6f11dbeca1cf713857882727 (context by lk-6dceb359-6d94-45eb-be46-82adb8d51c00)

```text
ART. 5.32.1.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepas­sing op de inrichtin­gen bedoeld in rubriek 32 van de inde­lingslijst.
```

### flemish-vlarem-ii-1995 p-7cbfd33fa9bc79295ae7154c (context by lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e)

```text
§ 3. Zwemwaterprofielen worden voor het eerst vastgesteld uiterlijk op 24 maart 2011.
```

### flemish-vlarem-ii-1995 p-6e25512e09a647ef3cbf6ef2 (cited by lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e)

```text
ART. 2.3.7.6.1. (vanaf 2008-05-15)
Als de situatie in een stroomgebied grensoverschrijdende effecten heeft op de zwemwaterkwaliteit, werken de bevoegde instanties naar behoren samen, onder meer door passende informatie-uitwisseling en gezamenlijk optreden om die effecten te beheersen. De Vlaamse Milieumaatschappij] neemt daartoe in voorkomend geval de nodige initiatieven in relatie tot de samenwerkingsorganen die werden belast met taken inzake het waterkwaliteitsbeheer van de internationale stroomgebieden ingevolge internationale verdragen waarbij het Vlaamse Gewest partij is.
```

### flemish-vlarem-ii-1995 p-09caff0e076eecc56ebe028c (context by lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e)

```text
ART. 2.3.7.8.1. (vanaf 2008-05-15)
Met behoud van de toepassing van de procedure vermeld in artikel 2.3.7.2.2, richt de Vlaamse Milieumaatschappij een permanent meldpunt op. Via dat meldpunt kan het publiek met alle mogelijke communicatiemiddelen voorstellen, opmerkingen of klachten formuleren over de toestand van de zwemwaterkwaliteit.
```

### flemish-vlarem-ii-1995 p-4bd7e81b3c7c82088b1a2b02 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.0.1. (vanaf )
De bepalingen van dit deel gelden voor de volledige milieutechnische eenheid.
```

### flemish-vlarem-ii-1995 p-5d5140be6ee69c7640a2aee3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.1.1. (vanaf )
Behoudens afwijkende bepaling in de desbetreffende hoofdstukken is de exploitatie van een in de derde klasse ingedeelde inrichting slechts toegestaan in zoverre de inplantingsplaats verenigbaar is met de algemene en aanvullende stedebouwkundige voorschriften zoals vastgesteld in [het goedgekeurde gewestplan of een ruimtelijk uitvoeringsplan (verv. B.V.R. 19 januari 1999, art. 18, I: 1 mei 1999) ] of in een ander plan van aanleg.
Deze bepaling is niet van toepassing op de inrichtingen van derde klasse die deel uitmaken van een inrichting van eerste of tweede klasse.
```

### flemish-vlarem-ii-1995 p-cc20f27e612dd841b7d38e48 (context by lk-7016b71a-2f4a-42a2-af92-000000000008)

```text
ART. 4.1.8.4. (vanaf )
[... (opgeh. B.V.R. 2 april 2004, art. 8, I: 14 juni 2004) ]
```

### flemish-vlarem-ii-1995 p-d0f8751ab16284b58f536996 (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 2. Overeenkomstig het goedgekeurde inrichtingsplan worden achtereenvolgens de volgende voorbereidende infrastructuurwerken uitgevoerd:
1. voorbereidende grondwerken;
2. indien niet van nature aanwezig: het aanbrengen van de afsluitlaag;
3. voor stortplaatsen in ophoging: het aanbrengen van de stortdijken.
De uitvoering van de verschillende werken gebeurt onder toezicht van een een door de toezichthoudende overheid aanvaarde deskundige. Deze deskundige stelt na afloop een rapport op waarin hij de conformiteit van de uitgevoerde werken aan het goedgekeurde inrichtingsplan attesteert. Dit rapport wordt bezorgd aan de toezichthoudende overheid. De definitieve goedkeuring van de inrichting van de stortplaats wordt opgenomen in het proces-verbaal, zoals bedoeld in artikel 5.2.4.3.1 § 2.
```

### flemish-vlarem-ii-1995 p-dd4ee618825e515070a40fb4 (cited by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 3. De voorbereidende grondwerken omvatten het opkuisen, het nivelleren, profileren en het verdichten van het terrein overeenkomstig het goedgekeurde werkplan. (verv. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
[§ 4. De afsluitlaag
De afsluitlaag omvat een geologische barrière. De bodem en zijkanten van de stortplaats moeten bestaan uit een minerale laag die voldoet aan voorschriften inzake doorlatendheid en dikte, die te zamen een niveau van bescher­ming (K) van bodem, grondwater en op­pervlaktewater moeten garanderen dat tenminste gelijk­waardig is aan het niveau dat bereikt wordt met een slecht doorlatende laag van 1 meter dikte en een K-waarde die kleiner dan of gelijk dan 1,0 x 10-7 m/s;
De homogene slecht doorlatende laag bedoeld hierboven kan van nature aanwezig zijn indien de geologische toestand van het terrein voldoende waarborgen biedt inzake ondoorlatendheid. Het bewijs van ondoorlatendheid wordt door de aanvrager voldoende bewezen en moet door de toezichthoudende overheid aanvaard worden. De natuurlijke omstandigheden dienen in ieder geval voldoende garanties te bieden om elke bodem- of grondwaterverontreiniging ingevolge het weglekken van percolaat te voorkomen;
Indien de geologische barrière niet op natuurlijke wijze aan bovengenoemde voorwaarden voldoet, kan zij kunstmatig worden aangevuld en versterkt met andere middelen die een gelijkwaardig beschermingsniveau garanderen. Een kunstmatige geologische barrière mag niet dunner zijn dan 0,5 meter.
```

### flemish-vlarem-ii-1995 p-f53d399332bc46ddc64a3cc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000012)

```text
§ 5. Bij het storten in ophoging wordt het volledige stortterrein met stortdijken omgeven. De stortdijken zijn voldoende breed en hoog opgevat. Het dijklichaam wordt opgebouwd uit homogeen bodemmateriaal dat voldoende verdicht wordt. De stortdijken worden aangebracht overeenkomstig de vordering der stortactiviteiten zoals aangegeven in het goedgekeurde werkplan. Het buitenbeloop van de dijk wordt met gras ingezaaid. (ing. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001) ]
```

### flemish-vlarem-ii-1995 p-97120ba53f3d710efb9274d1 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.2.4.6.4. (vanaf )
Topografie van de stortplaats: ge­ge­vens over de gestorte massa
Jaarlijks worden volgende gegevens verzameld:
| Exploitatiefase | Nazorgfase
1.1 Structuur en samenstelling van de gestorte massa 1 | Jaarlijks
1.2 Inklinkingsgedrag van de gestorte massa | Jaarlijks | Jaarlijks
Nota's (1) Gegevens voor de status van de desbetreffende stortplaats: het met afval bedekte oppervlak, volume en samenstelling van het afval, stortmethode, tijdstip en duur van stortwerkzaamheden, berekening van de resterende stortcapaciteit op de stortplaats.
(ing. B.V.R. 13 juli 2001, art. 13, I: 16 juli 2001)
```

### flemish-vlarem-ii-1995 p-01beb889e46389217186c73a (cited by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.1.2. (vanaf )
Een afvalwaterbehandelingsinstallatie als bedoeld in subru­brieknummer 3.6. van de inde­lings­lijst moet zodanig worden ontworpen, aangepast, gebouwd, geëxploiteerd en onder­houden:
1° dat zij onder alle normale plaatselijke weersom­stan­dighe­den op bevredi­gende wijze kan blijven func­tio­neren; bij het ont­werpen van de instal­laties dient met seizoenschom­melingen in de belasting rekening te worden gehouden;
2° dat representatieve monsters kunnen worden ver­kregen van het inkomende afvalwater en van het ef­fluent van het behandel­de afvalwater voordat dit in het ontvan­gende oppervlak­te­water wordt geloosd.
```

### flemish-vlarem-ii-1995 p-dbb91123f49de3b3af9b78c6 (context by lk-7016b71a-2f4a-42a2-af92-000000000013)

```text
ART. 5.3.2.2. (vanaf )
Voor de lozingen van bedrijfsafval­wa­ters in openbare riolering dienen ze vóór de lozing in een opvang­sys­teem of in een afval­wa­ter­behan­delings­in­stal­latie voor stede­lijk afval­water tenmin­ste een zo­danige voorbe­hande­ling te hebben onder­gaan als nodig is om, on­verminderd de emissie­grens­waarden die door dit regle­ment zijn opgelegd:
1° de gezondheid te beschermen van het personeel dat werkzaam is bij de opvangsystemen en de afval­water­behandelingsinstalla­ties;
2° ervoor te zorgen dat het opvangsysteem, de afval­waterbehan­de­lingsinstalla­tie en de bijhorende appara­tuur niet worden beschadigd;
3° ervoor te zorgen dat de werking van de afvalwa­ter­behande­lingsinstallatie en de zuivering van het slib niet worden gehinderd;
4° ervoor te zorgen dat lozingen uit de afvalwater­zui­verings­installaties geen nadelige invloed op het milieu hebben of verhinderen dat de ontvangende wateren aan de door dit regle­ment voorgeschreven milieu­kwaliteits­doelstellin­gen voldoen;
5° ervoor te zorgen dat slib op een uit milieu-oog­punt verant­woorde wijze veilig kan worden afge­voerd.
```

