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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-34606cdb-b111-4e1d-be49-3f07b8d51c09

- inputSha256: `11596a1a8994ac4363ec94bec053070bc4474c58c061f1ff4edbbf5132e86273`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c2293900996539bbe83f3d79 (context), flemish-vlarem-ii-1995/p-34606cdbb1116e1d5e493f07 (cited), flemish-vlarem-ii-1995/p-bc0c5469cbe9103666b05df8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34606cdb-b111-4e1d-be49-3f07b8d51c09","kind":"reference","title":"Bathing water standards and assessment annex","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34606cdbb1116e1d5e493f07","versionStart":"2008-05-15","quote":"De milieukwaliteitsnormen waaraan de zwemwateren moeten voldoen, zijn bepaald in artikel 1 van deel II van bijlage 2.3.3."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-34606cdbb1116e1d5e493f07","versionStart":"2008-05-15","quote":"De bemonstering, controle, kwaliteitsbeoordeling en de indeling en kwaliteitsstatus worden uitgevoerd conform artikel 1 tot en met 3 van deel II van bijlage 2.3.3."}],"actor":{"text":"Party responsible for bathing water assessment","evidenceIds":["e1","e2"]},"action":{"text":"Use annex 2.3.3 part II article 1 for quality standards and articles 1–3 for sampling, control, assessment and classification.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-15","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 2.3.3.1. This is the start of the reference to annex 2.3.3, part II. The annex itself is archived in its version from 1 June 2023, so the standards in it may have been different before that date; the record does not state them."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-34725717-2d4f-45f5-94cb-e624b4b4c92a

- inputSha256: `ab1662a0c2173f26be14bd9093691072076b05d6ed33cfdca8cabc8f1439bce2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1bf77ef008f2f82df17f6226 (context), flemish-vlarem-ii-1995/p-cbea27a63f47bcc5017927a3 (cited), flemish-vlarem-ii-1995/p-039d3ab2eaf3bd103798e7d8 (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-fd2704d28b682aa1e1e65a0f (context), flemish-environment-clp-technical-update-decree-2014-05-16/p-a413dd2758d44d81a87b0b85 (cited), flemish-environment-clp-technical-update-decree-2014-05-16/p-61024d043895033e445838ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34725717-2d4f-45f5-94cb-e624b4b4c92a","kind":"prohibition","title":"Emptying of septic tanks and other individual pre-treatment installations (VLAREM II art. 6.2.2.5.1): discharging removed septic material into public sewers or collectors is prohibited; septic material must be taken to a public wastewater treatment plant, which may refuse all or part of a load, and the refused part must go to a permitted processor","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbea27a63f47bcc5017927a3","versionStart":"2014-10-04","quote":"De werking en het onderhoud van individuele voorbehandelingsinstallaties moeten aan de volgende algemene bepalingen beantwoorden :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbea27a63f47bcc5017927a3","versionStart":"2014-10-04","quote":"1° het lozen van geruimd septisch materiaal in de openbare riolen of in de collectoren is verboden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbea27a63f47bcc5017927a3","versionStart":"2014-10-04","quote":"2° septisch materiaal moet afgevoerd worden naar een openbare waterzuiveringsinstallatie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cbea27a63f47bcc5017927a3","versionStart":"2014-10-04","quote":"De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker."},{"id":"e5","sourceId":"flemish-environment-clp-technical-update-decree-2014-05-16","passageId":"p-a413dd2758d44d81a87b0b85","quote":"Aan artikel 6.2.2.5.1, 2°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008, wordt de volgende zin toegevoegd"}],"actor":{"text":"Whoever operates or maintains an individual pre-treatment installation, including whoever empties it.","evidenceIds":["e1"]},"action":{"text":"Does not discharge removed septic material into public sewers or collectors and takes it to a public wastewater treatment plant.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to the operation and maintenance of individual pre-treatment installations.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the public treatment plant refuses (part of) the load, the refused part goes to a processor permitted for it.","evidenceIds":["e4"]}],"limitations":["Research package rq-189f8f37f8a4cad78ae6858c370440e9 (flemish-vlarem-ii-1995). Assigned passages p-cbea27a63f47bcc5017927a3.","Force (P1-079 phase 2, 9 December 2026): the Codex Vlaanderen consolidation on 9 December 2026 shows this version of art. 6.2.2.5.1 (from 4 October 2014) as current, with no later or future version; Official Gazette amending decrees not read, and the authentic Gazette text was not checked.","Section 6.2.2 applies in municipalities whose zoning plan is definitively adopted (art. 6.2.2.1.1 § 1, proposition of this batch).","The text names the operation and maintenance of the installation, not a specific person; whether the duty falls on the owner, the emptying company or both was not checked.","Waste rules for septic material: VLAREMA is archived (flemish-vlarema-2012); its art. 4.1.2, 29° (passage p-3dcd4af29147fd4b1b79e701, list starting at p-a383daa339fd38230e5c47cf) designates sludge from cleaning septic tanks as a special waste stream under art. 22 of the Materials Decree. The rules that follow from that designation, and waste carrier registration and identification forms, were not read in phase 2 and are not claimed here.","For Flie: a field-service company that empties septic tanks could record on the work order where each load was delivered (treatment plant or permitted processor) as company-entered data; Flie must not claim the disposal was lawful.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 6.2.2.5.1. Art. 513 of the Flemish government decree of 16 May 2014 added the sentence that a treatment plant may refuse a load. The ban on discharge (1°) and the duty to take the material to a treatment plant (2°, first sentence) are older; the article was inserted by the decree of 9 May 2008."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12

- inputSha256: `ebe201cfb081fb453caeaa5eaa3168e5091367ef8a5f3c6df95f3d2c338140d4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-40ca2c8ed58b8d8878a5262a (context), flemish-vlarem-ii-1995/p-350ba6c96e8c7f9c43be0ff0 (cited), flemish-vlarem-ii-1995/p-73e99e509109228d03df1c06 (context), flemish-vlarem-ii-1995/p-39a18eb7bd0d77dfff9e370c (context), flemish-vlarem-ii-1995/p-9de2a19ac784b853f319af85 (cited), flemish-vlarem-ii-1995/p-3fd39da858d4c052495ee8b5 (cited), flemish-vlarem-ii-1995/p-fb07b75d63add8055124b2e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12","kind":"obligation","title":"Extractive waste management records and operator transfer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-350ba6c96e8c7f9c43be0ff0","versionStart":"2008-08-25","quote":"§ 2. De exploitant moet van alle afvalbeheersactiviteiten actuele dossiers beschikbaar en gereed houden voor inspectie door de toezichthoudende overheid. In geval van wijziging van exploitant tijdens het beheer van een afvalvoorziening moeten de relevante actuele informatie en dossiers over de voorziening op passende wijze worden overgedragen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9de2a19ac784b853f319af85","versionStart":"2008-08-25","quote":"ART. 5.2.6.9.1. (vanaf 2008-08-25)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3fd39da858d4c052495ee8b5","versionStart":"2008-08-25","quote":"moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen"}],"actor":{"text":"Extractive waste facility operator","evidenceIds":["e1"]},"action":{"text":"Keep current records of all waste management activities available for inspection; transfer current information and records appropriately on operator change.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-01","evidenceIds":["e1","e2","e3"],"note":"Later than strictly necessary. VLAREM II art. 5.2.6.9.1 is archived in its version from 25 August 2008 and applied to new facilities from then. Art. 5.2.6.10.1, § 1 gave facilities that were permitted or in operation on 1 May 2008 until 1 May 2012, and those of art. 5.2.6.8.1, § 1 until 1 May 2014, to comply with the section. The last of these dates is used, so that the date is right for every facility. Facilities already closed on 1 May 2008 have no such period (§ 2)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-424e3239-52cb-479e-a040-67eba7c49b19

- inputSha256: `607e0970687075446e7c693f60f1e02435a729e03651c1ce65f38368b649404d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ad4420b8574e9971c7577416 (cited), flemish-vlarem-ii-1995/p-424e323952cb179ee04067eb (cited), flemish-vlarem-ii-1995/p-05b6664667a3b6df1bce17d5 (context), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-424e3239-52cb-479e-a040-67eba7c49b19","kind":"exception","title":"Class 3 verge clippings facility equipment and register exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-424e323952cb179ee04067eb","versionStart":"2009-03-01","quote":"In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad4420b8574e9971c7577416","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen vermeld in de subrubriek 2.2.3, d) van de indelingslijst."}],"actor":{"text":"Class 3 facility in the scope of subdepartment 5.2.2.3bis","evidenceIds":["e1"]},"action":{"text":"The archived provision exempts the facility from a weighbridge, green screen and waste register.","evidenceIds":["e1"]},"conditions":[{"text":"Class 3; check the separate scope provision and other record duties.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.2.2.3bis.2. Its scope article, 5.2.2.3bis.1 (subrubric 2.2.3 d), starts on the same day. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd

- inputSha256: `77c63929cb8fb3e436ea29211b1030654ef2158d74ac38ecb7cd09857b8a87c1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (cited), flemish-vlarem-ii-1995/p-f5f2a076f03a6212de1d3216 (context), flemish-vlarem-ii-1995/p-b40eeb92da65d11056e702dd (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (cited), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-677b74fb8a6b48494d761b43 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-87a3fb60fe89dd5c6e405aab (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-03d03ed9b84c24281111724f (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd","kind":"threshold","title":"VLAREM II art. 4.2.9.1 § 3, 3° (version from 8 April 2025): dewatering water discharged into a public sewer connected to a sewage treatment plant must, unless the permit states otherwise, have pH between 6 and 9.5, at most 1 g/l suspended solids and 0.5 g/l petroleum-ether-extractable substances, must not without express permit contain substances that endanger sewer staff, damage or block pipes, disturb pumps and treatment or pollute the receiving water, and volumes above 10 m³ per hour need the express consent of the treatment plant operator","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:\na) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;\nb) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:\n1) 1 g/l zwevende stoffen;\n2) 0,5 g/l stoffen, extraheerbaar met petroleumether;\nc) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:\n1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;\n2) ze kunnen de leidingen beschadigen of verstoppen;\n3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;\n4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ec7d9c56113851331edd2d20","versionStart":"2025-04-08","quote":"e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a3063657d44c3313626995d","versionStart":"2025-04-08","quote":"ART 4.2.9.1. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-87a3fb60fe89dd5c6e405aab","versionStart":"2025-04-08","quote":"wordt een afdeling 4.2.9 toegevoegd, die luidt als volgt"},{"id":"e5","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"treden in werking op 8 april 2025"}],"actor":{"text":"Operator discharging dewatering water into a public sewer connected to a sewage treatment plant.","evidenceIds":["e1"]},"action":{"text":"Meets the sewer discharge conditions unless the environmental permit states otherwise.","evidenceIds":["e1"]},"conditions":[{"text":"Without express permit the water contains no substances that endanger sewer and treatment staff, can damage or block pipes, hinder pumping and treatment, or can pollute the receiving surface water.","evidenceIds":["e1"]}],"timing":[{"text":"Article version applicable from 8 April 2025.","evidenceIds":["e3"]}],"quantities":[{"text":"pH between 6 and 9.5; suspended solids at most 1 g/l; petroleum-ether-extractable substances at most 0.5 g/l.","evidenceIds":["e1"]},{"text":"Volumes above 10 m³ per hour only after express consent of the operator of the sewage treatment plant.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.9.1 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Point e) (p-ec7d9c56113851331edd2d20) is outside the assigned batch and was cited for context; point d) refers to the criteria of the Flemish Government decree of 21 February 2014 on discharges to public treatment plants, not read.","Whether the sewer may be used at all is decided first by the dewatering cascade (arts. 5.53.6.1.3 § 5 and 6.2.2.1.2 § 5); see the related propositions of this batch.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e3","e1","e2","e4","e5"],"note":"VLAREM II art. 4.2.9.1 is new from 8 April 2025: art. 7 of the Flemish government decree of 21 June 2024 added it, and the ministerial decree of 30 September 2024 set the start. The transitional rule of art. 4.2.9.1, § 4 is only about the test values of § 3, 4°, not about the sewer conditions of 3°. Permit applications and notifications filed before that date are decided under the old classification list (art. 68)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e

- inputSha256: `2077b56a87e14d2b62f606d5574eabb0384dfd66eb41e411b53cbbc1f051fa27`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7cbfd33fa9bc79295ae7154c (context), flemish-vlarem-ii-1995/p-6e25512e09a647ef3cbf6ef2 (cited), flemish-vlarem-ii-1995/p-09caff0e076eecc56ebe028c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6e25512e-09a6-47ef-bcbf-6ef2b8d51c0e","kind":"obligation","title":"Cross-border bathing water cooperation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6e25512e09a647ef3cbf6ef2","versionStart":"2008-05-15","quote":"Als de situatie in een stroomgebied grensoverschrijdende effecten heeft op de zwemwaterkwaliteit, werken de bevoegde instanties naar behoren samen, onder meer door passende informatie-uitwisseling en gezamenlijk optreden om die effecten te beheersen. De Vlaamse Milieumaatschappij] neemt daartoe in voorkomend geval de nodige initiatieven in relatie tot de samenwerkingsorganen die werden belast met taken inzake het waterkwaliteitsbeheer van de internationale stroomgebieden ingevolge internationale verdragen waarbij het Vlaamse Gewest partij is."}],"actor":{"text":"Competent authorities and VMM","evidenceIds":["e1"]},"action":{"text":"Cooperate through information exchange and joint action; VMM takes appropriate initiatives with international river basin cooperation bodies.","evidenceIds":["e1"]},"conditions":[{"text":"River basin situation has cross-border effects on bathing water quality.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 2.3.7.6.1. An earlier wording was not looked for."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000019

- inputSha256: `db1c399ce507ad1a6bbad5b745818287eded9b99fec13f71495e043e91eacb30`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-b69f0973f014722afc544290 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000019","kind":"definition","title":"VLAREM II art. 5.16.4.1.1: section 5.16.4 applies to installations of subrubric 16.4 (non-domestic filling of movable containers and supply of motor vehicles), not to loading and unloading tank trucks, tank wagons and tank containers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.\nDeze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels."},{"id":"e2","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-1da3ef29fe149a95025b832b","versionId":"1553166","versionStart":"2026-11-03","quote":"inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.4.1.1. (... - ...)"}],"actor":{"text":"Operator of an installation of subrubric 16.4 of the classification list. The article states a scope and names no addressee; the operator is inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Section 5.16.4 of VLAREM II applies to the installations of subrubric 16.4 of the classification list.","evidenceIds":["e1"]},"conditions":[{"text":"Subrubric 16.4 (annex 1, version from 3 November 2026) covers installations for the non-domestic filling of movable containers and for the supply of motor vehicles, except the installations of rubric 16.9. Domestic filling is outside it.","evidenceIds":["e2"]}],"exceptions":[{"text":"Section 5.16.4 does not apply to the loading and unloading of tank trucks (tankwagens), tank wagons (tankwagons) and tank containers (laadketels).","evidenceIds":["e1"]}],"timing":[{"text":"The archived Codex lists art. 5.16.4.1.1 as one version without a recorded start or end date ('(... - ...)'), still listed in the copy with the versions in force on 13 December 2026. The start date is unknown.","evidenceIds":["e1","e3"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of art. 5.16.4.1.1 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","Other parts of VLAREM II are not switched off by this article. The section heading in the archived table of contents limits supply of motor vehicles to LPG ('bevoorrading van motorvoertuigen met lpg'); subrubric 16.4 itself does not name LPG. Rubric 16.9 is natural gas (aardgas, p-f4e936e7713ea3bec94aff03 in the copy of 13 December 2026).","Art. 5.17.3.2.11 also applies subsection 5.16.4.2 to movable containers in certain gas stores; see lk-322ffdd6-2134-44c2-9349-c4c4fe18e1cc.","LR5 improvement 2026-12-23 (after the independent review claude-20261223-rv18a): section, activities and the rubric 16.9 exception named, 'laadketels' translated as tank containers, title and version note corrected.","The register link (water management and groundwater extraction) is inherited from the original research and does not describe this subject; no better register entry was chosen.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an installation is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e2","e1","e3"],"note":"Later than strictly necessary. The Codex Vlaanderen prints VLAREM II art. 5.16.4.1.1 as one version without a start date, so the scope rule itself is older; since when it has applied is not shown. The date is that of the archived version of subrubric 16.4 of the classification list (annex 1), which the record uses to describe the installations. An earlier wording of that subrubric may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03

- inputSha256: `e8b2bc9695cf385e07557ed8c3dfef45840331bf71c7384019e7bed9ff90cf6d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (cited), flemish-vlarem-ii-1995/p-32476da2d24a6789c56f3572 (context), flemish-vlarem-ii-1995/p-e874801a24d931b5a507af4f (context), flemish-vlarem-ii-1995/p-2028f61479d1caa06b6fd320 (cited), flemish-vlarem-ii-1995/p-59c7dd957a403bd65679a653 (context), flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03","kind":"reference","title":"Archived cathodic protection electrical separation guidance","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-71ab20279cc1ddbee380faa6","quote":"Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2028f61479d1caa06b6fd320","quote":"BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"(ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]"}],"actor":{"text":"Party designing cathodic protection","evidenceIds":["e1"]},"action":{"text":"The object is normally electrically separated from conductive structures excluded from protection, including the examples in the text.","evidenceIds":["e1"]},"conditions":[{"text":"Technical guidance; normal practice wording, not universal absolute prohibition.","evidenceIds":["e1"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-05-01","evidenceIds":["e1","e2","e3"],"note":"The passage is point 3.2.2 of annex 5.17.5 of VLAREM II (corrosion and corrosion protection); the article label in the archive is wrong. The Codex Vlaanderen prints the annex as one version without a start date. Its markers name only one amendment, art. 299 of the Flemish government decree of 19 January 1999, in force on 1 May 1999, so the archived text applies at the latest from that day. The text may be older. The 1999 decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7275746f-5db5-4080-bd8b-5c69d900fcef

- inputSha256: `ea052e7aec86bc10927cc196af896898c2b0a957a48421c0048ef95b402be72f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-31b7ab6d363acf80ccda1764 (context), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-32262db3542f347964d8c3da (cited), flemish-environment-agriculture-amendment-decree-2019-05-03-codex/p-82e7f74a6cd2f2505845c108 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7275746f-5db5-4080-bd8b-5c69d900fcef","kind":"amendment","title":"VLAREM archived abandoned groundwater wells backfilled only by recognised drilling company","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"\"Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL.\""},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"(Zie BVR 3 mei 2019, art. 209, I: 1 oktober 2019)"},{"id":"e3","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03-codex","passageId":"p-32262db3542f347964d8c3da","versionStart":"2019-10-01","quote":"ART 209. (vanaf 2019-10-01)"}],"actor":{"text":"Owner or operator of an abandoned groundwater well.","evidenceIds":["e1"]},"action":{"text":"Amendment note: annex 5.53.1, chapter 2, 2.3, was changed so that abandoned groundwater wells may only be backfilled by a drilling company recognised under VLAREL discipline article 6, 7°, a).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Unless the activity is excluded from the scope of a drilling company under VLAREL article 6, 7°, a).","evidenceIds":["e1"]}],"timing":[{"text":"Backfilling restriction from 1 January 2015; amendment in force on 1 October 2019 according to the note.","evidenceIds":["e1","e2"]}],"limitations":["Annex 5.53.1 is the code of good practice for drilling; the passage text includes amendment notes dated 2009, 2014, 2017 and 2019, so the archived consolidation may not reflect later changes, including any update of the cited ISO standards or the SB260 standard specification.","This is an editorial amendment note inside the archived consolidation; the amended chapter 2 text itself was not read in this batch.","Archived VLAREM II consolidation only (source SHA-256 1acee144…); the passage carries the marker 'vanaf 2019-10-01' but no verified end date, and VLAREM II has been amended many times since. Verify the current consolidated text, authentic publication in the Belgisch Staatsblad, the classification rubric and any permit-specific conditions before use.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e2","e3"],"note":"Art. 209 of the Flemish government decree of 3 May 2019 put this sentence into annex 5.53.1, chapter 2, point 2.3 of VLAREM II from 1 October 2019. The sentence itself names 1 January 2015; which rule applied between 2015 and 1 October 2019 was not checked. Later changes to VLAREL art. 6, 7°, a) were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17

- inputSha256: `e33d72a564cb274ce82081aec8f0e19ab3f4cf44af275895b952b905b295ec99`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-82289a705bd600c29446d272 (context), flemish-vlarem-ii-1995/p-77429acdab900d1a1e5f00cd (cited), flemish-vlarem-ii-1995/p-e8b14ca58aef362d6002d201 (context), flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (context), flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17","kind":"obligation","title":"Compost operation diary","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-77429acdab900d1a1e5f00cd","versionStart":"2009-03-01","quote":"De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e6d832e1b3f19f7fdf3c6c4","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst."}],"actor":{"text":"Composting facility operator","evidenceIds":["e1"]},"action":{"text":"Keep a compost diary recording temperature measurements and turning and harvesting dates.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.2.2.3.4. Its scope article, 5.2.2.3.1 (composting under subrubrics 2.2.3 a, b and c), starts on the same day. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-baccbdbd-5446-492c-923a-828d4096c1ec

- inputSha256: `50cb1aa1eadade3bd50af5474d687e095bafde32dfca3d741d83c5b345810e5f`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "d43f93564e3fa4691db7ec17dd811cbae6adabdda7ee29e1d9e820af04f3f398"}`
- passages: flemish-vlarebo-2007/p-4613ac0cc13557defaa4b94f (cited), flemish-vlarebo-2007/p-ffd2c1bd1894b612c1eaa928 (cited), flemish-vlarebo-2007/p-5b3997170ee9cfef5e708127 (context), flemish-vlarebo-2007/p-b8f6596f4517a004d3865321 (context), flemish-vlarebo-2007/p-bf45410f94ed1d44358ad3be (cited), flemish-vlarebo-2007/p-4f0f61b35826dae2b9e41d6b (context), flemish-vlarebo-2007/p-10b8318dac3173ea2343bd56 (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-baccbdbd-5446-492c-923a-828d4096c1ec","kind":"obligation","title":"VLAREBO art. 180, second paragraph, 18° (version from 2 June 2025): for earthworks in which more than 2500 m3 is excavated deeper than 2 m below ground level, the technical report contains an assessment of the potential of the soil to be excavated as an alternative to a primary surface mineral","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-ffd2c1bd1894b612c1eaa928","versionId":"1526757","versionStart":"2025-06-02","quote":"18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-bf45410f94ed1d44358ad3be","versionId":"1356548","versionStart":"2019-04-01","quote":"De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-4613ac0cc13557defaa4b94f","versionId":"1526757","versionStart":"2025-06-02","quote":"Het technisch verslag wordt onder leiding van een bodemsaneringsdeskundige opgemaakt op basis van een representatieve bemonstering en ingediend volgens de standaardprocedure voor de opmaak van een technisch verslag die op voorstel van de OVAM wordt vastgesteld door de minister."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-4613ac0cc13557defaa4b94f","versionId":"1526757","versionStart":"2025-06-02","quote":"Het technisch verslag bevat al de volgende gegevens :"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"}],"actor":{"text":"The initiator of the works (initiatiefnemer), who bears the duty to have the technical report drawn up (art. 175; the duty can be taken over by the installations listed there). The report is drawn up under the direction of a soil remediation expert (bodemsaneringsdeskundige) on the basis of representative sampling and submitted under the standard procedure set by the minister on OVAM's proposal (art. 180, first paragraph).","evidenceIds":["e4","e5"]},"action":{"text":"Include in the technical report an assessment of the potential of the soil to be excavated to qualify as an alternative to a primary surface mineral. It is one of the items the technical report contains, beside the conditions for excavation (16°) and for use (17°); the text requires an assessment, not the use of the soil as a mineral substitute.","evidenceIds":["e6","e3","e1","e2"]},"conditions":[{"text":"Earthworks in which more than 2500 m3 is excavated deeper than 2 m below ground level ('meer dan 2500 m3 dieper dan 2 m-mv').","evidenceIds":["e3"]},{"text":"A technical report must be drawn up for the works (art. 173; not in one of its exemption cases), within the chapter scope of art. 159 (use as soil, structural soil use, form-stable product).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"More than 2500 m3 excavated deeper than 2 m below ground level (m-mv).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from archived Codex version 1526757. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","Text read in the archived Codex Vlaanderen consolidation of VLAREBO: art. 180 version 1526757 from 2 June 2025, open-ended (no later or future version archived); arts. 159, 173 and 175 versions from 1 April 2019. The amending act that gave art. 180 this wording and any transitional rule for item 18° are not archived and stay unknown. The standard procedure for drawing up a technical report and any OVAM guidance on the assessment were not read and are not law in this record. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","LR5 improvement 2026-12-23: following the GPT-6.2 reviews (COVERAGE, MAJOR) and the Opus reviews (ACTOR, EVIDENCE, SCOPE, MINOR), the actor is now the initiator of the works (art. 175) with the report drawn up under a soil remediation expert (art. 180, first paragraph); the operative opening words of the item list are quoted (e6) and the claims rest on item 18° (e3), with 16° and 17° kept only to show it is a separate item; the art. 173/159 technical-report scope and a DEPENDS_ON link to lk-3b97731e-7026-40a6-a1c5-6492fec690fe were added; kind changed from threshold to obligation; the title names art. 180, 18°. The formal review no longer binds this digest and was set to null. Arts. 159, 173, 175 and 180 re-read.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e7"],"note":"Whether a technical report must be drawn up follows from art. 173, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-06-02","evidenceIds":["e3","e6"],"note":"Start of the archived Codex Vlaanderen version of VLAREBO art. 180, the latest version start among the quoted passages. The amending decree is not archived, so whether point 18° was new on that day, and whether reports already in progress were exempt, was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-db025104-4dc2-417c-93c0-69111e7fc95d

- inputSha256: `10171668e3ff7aa51b2165e04b347574b5182b125a9a4bfea371e04315db1ee3`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d77919e2dd92b0c4e63bd22f (context), flemish-heritage-government-decree-2014/p-e852d30840138a812c833e22 (cited), flemish-heritage-government-decree-2014/p-c8860d0190905c1e2f89a303 (context), flemish-heritage-government-decree-2014/p-642c44062755c9113d630f8b (context), flemish-heritage-government-decree-2014/p-7325e8e5d016e5634481ffb2 (cited), flemish-heritage-government-decree-2014/p-01d03c028596980b0e05e7b0 (cited), flemish-heritage-government-decree-2014/p-24554707c56825446098b599 (context), flemish-heritage-amendment-2024-01-26/p-309eca52900eac55d13d1278 (context), flemish-heritage-amendment-2024-01-26/p-d85a25ffd9d9fa1db257ab0e (cited), flemish-heritage-amendment-2024-01-26/p-b46b3f9647532652a5577d88 (context), flemish-heritage-amendment-2024-01-26/p-78a4480a463f13e5e58a425f (context), flemish-heritage-amendment-2024-01-26/p-74a9fbdaae7fddcb9c0e821d (cited), flemish-heritage-amendment-2024-01-26/p-e31ae60f514888982721c73e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db025104-4dc2-417c-93c0-69111e7fc95d","kind":"obligation","title":"Standard heritage premium application dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"Het premiedossier bevat de volgende elementen, als die van toepassing zijn:"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"2° een beschrijving van de huidige staat van het goed;"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"3° een beschrijving van de geplande handelingen;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;"},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;"},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;"},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging."},{"id":"e11","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e852d30840138a812c833e22","versionId":"1497984","versionStart":"2025-01-01","quote":"De minister kan de nadere regels voor de inhoud van het premiedossier bepalen."},{"id":"e12","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-7325e8e5d016e5634481ffb2","versionId":"1413709","versionStart":"2020-12-15","quote":"De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag."},{"id":"e13","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-01d03c028596980b0e05e7b0","versionId":"1413709","versionStart":"2020-12-15","quote":"die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;"},{"id":"e14","sourceId":"flemish-heritage-amendment-2024-01-26","passageId":"p-d85a25ffd9d9fa1db257ab0e","quote":"“6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;”."},{"id":"e15","sourceId":"flemish-heritage-amendment-2024-01-26","passageId":"p-74a9fbdaae7fddcb9c0e821d","quote":"Artikel 1 en artikel 5 tot en met 9 treden in werking op 1 januari 2025."}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Submit the application to the agency in writing or via the designated digital platform, with a premium dossier that contains, as far as applicable: (1) the completed and signed application form from the website of the agency; (2) a description of the current condition of the property; (3) a description of the planned acts; (4) the reasons for the planned acts; (5) a cost estimate itemised per post, or a detailed reference to the list of flat-rate works set by the minister; and the documents of points 6 to 8 in the cases listed under conditions.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Every element is required only if it applies.","evidenceIds":["e2"]},{"text":"Point 4: where applicable, the reasons refer clearly to the relevant provisions of the approved management plan, or explain why a management plan is not needed.","evidenceIds":["e6"]},{"text":"Point 6, for a protected monument intended for Roman Catholic worship: the current church policy plan of the municipality.","evidenceIds":["e8"]},{"text":"Point 7, where applicable (supplementary premium for consistent maintenance, Article 11.2.12, § 1): an extract of the maintenance log for the six years before the application.","evidenceIds":["e9","e12"]},{"text":"Point 8, in the case of Article 11.2.12, § 2 (works by or for a foundation or association with legal personality that has the restoration and management of protected property or heritage landscapes as its purpose): its statutes, proof that the management of the property was assigned to it in writing for at least five years, and an overview of the immovable property that it manages.","evidenceIds":["e10","e13"]},{"text":"Any further rules that the minister sets on the contents of the premium dossier also apply.","evidenceIds":["e11"]}],"limitations":["Draft reading of archived Article 11.2.18. (Codex version 1497984; publisher start 2025-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The minister can set further rules on the contents of the dossier (Article 11.2.18, last paragraph); none are archived here, so their existence and content are UNKNOWN. The list of flat-rate works is not archived here.","The amending decree behind the version of 1 January 2025 is not archived; which version governs applications filed before that date is UNKNOWN.","Negative scenario: this list is for the standard procedure; the premium dossier after a call has its own list in Article 11.2.28.","LR5 improvement 2026-12-23: points 4 to 8 of the list and the power of the minister to set further rules added with quotations (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e2","e8","e14","e15"],"note":"Art. 6 of the Flemish Government decree of 26 January 2024 replaced point 6° of the list (church policy plan), and that change entered into force on 1 January 2025. The other points quoted from art. 11.2.18 have the wording that the decree of 11 December 2020 gave them from 15 December 2020. The archived text has no transitional rule for applications filed before 1 January 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6

- inputSha256: `eeaa3d279c60ddb5ec369c49816e86b14d90427a2e734d8cc9eab8622e98924b`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (cited), flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-decree-2013/p-9041a7f8773f3425b1fdf8e0 (context), flemish-heritage-decree-2013/p-c5c0161bffb97475ff4daa88 (cited), flemish-heritage-decree-2013/p-96448493b6489d8db891761d (context), flemish-heritage-government-decree-2014/p-7eceecaddcf1ae61c5292ef5 (context), flemish-heritage-government-decree-2014/p-d9a2cba640566331b10c008a (cited), flemish-heritage-government-decree-2014/p-4cc720d16bdf288ec3e83d65 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6","kind":"deadline","title":"Human inhumation remains research premium application window","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3ff5b0d8b5b23158c49edce9","versionId":"1456031","versionStart":"2023-01-01","quote":"De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna."},{"id":"e2","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-c5c0161bffb97475ff4daa88","versionId":"1349484","versionStart":"2019-04-01","quote":"De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van de archeologische opgraving via het digitale platform dat het agentschap daarvoor beschikbaar stelt, een eindverslag aan het agentschap"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:"},{"id":"e5","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf"},{"id":"e7","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d9a2cba640566331b10c008a","versionId":"1456026","versionStart":"2023-01-01","quote":"bedraagt minstens 25.000 euro."},{"id":"e8","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:"}],"actor":{"text":"Premium applicant","evidenceIds":["e1"]},"action":{"text":"Apply for the premium from the submission of the final report by the recognised archaeologist to the agency until 120 days thereafter.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The fieldwork of the research into the human inhumation remains starts after 1 January 2023 (Article 88 of the Flemish Government decree of 2 September 2022).","evidenceIds":["e2"]},{"text":"The eligibility conditions of Article 11.11.2 are met: an archaeological excavation for a project within the scope of Article 5.4.1 of the Heritage Decree, carried out in accordance with the Heritage Decree, the Government decree, the code of good practice and the archaeology note or note of which record was taken; no final finding in the last ten years that the applicant took part in a listed heritage infringement or offence; and a calculated premium of at least EUR 25,000.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Opens when the final report is submitted and closes 120 days after that. The report itself is due within two years after the end of the excavation.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Application window: 120 days. Minimum calculated premium: EUR 25,000.","evidenceIds":["e1","e7"]}],"limitations":["Draft reading of archived Article 11.11.7. (Codex version 1456031; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The text of Article 88 says \"after 1 January 2023\"; fieldwork that started on 1 January 2023 itself is not covered by its wording. Article 11.11.7 does not say whether the day of submission counts as the first of the 120 days, and states no consequence for a late application.","Article 11.11.2, point 3, refers to Article 11.11.4 for the calculation, but in the archived text the calculation is in Article 11.11.3 and Article 11.11.4 deals with other public contributions; the reference is noted as it stands. The full list of heritage legislation in point 2 is not repeated here.","Ministerial rules on the application file (Article 11.11.6) are not archived, so further file requirements are UNKNOWN.","Negative scenario: for an excavation whose fieldwork started in December 2022, a final report submitted later does not open an application window for this premium.","LR5 improvement 2026-12-23: fieldwork condition of Article 88, eligibility conditions of Article 11.11.2 and the recognised archaeologist as the one who submits the final report added (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e4","e8"],"note":"Art. 78 of the Flemish Government decree of 2 September 2022 added art. 11.11.7 with the rest of this premium, and under art. 94 it entered into force on 1 January 2023. Because the fieldwork must start after 1 January 2023 (art. 88) and the period opens with the final report, the first applications were possible only later. The two-year term for the report (Heritage Decree, art. 5.4.21) is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45

- inputSha256: `022b7c256555ba087032c66d8f614087b60112bfc76339b7fe3581d96ea2a4c5`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "d43f93564e3fa4691db7ec17dd811cbae6adabdda7ee29e1d9e820af04f3f398"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45","kind":"obligation","title":"VLAREBO art. 173/1, § 1, second paragraph: works contractor holds the client's declaration that no technical report is required","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Works contractor (uitvoerder van de werken, art. 158, 10°).","evidenceIds":["e1","e3"]},"action":{"text":"Have available the declaration of the client (bouwheer) that no technical report needs to be drawn up.","evidenceIds":["e1"]},"conditions":[{"text":"Drawing up a technical report is not mandatory for the works (art. 173 exemptions).","evidenceIds":["e1","e5"]},{"text":"Literal reading only: art. 173/1, § 2 (vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes) by its words lifts only the report of the transport to the recognised soil management organisation; it does not mention this declaration, and nothing in art. 173/1 lifts the declaration duty for such transport.","evidenceIds":["e2","e1"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e4"]}],"limitations":["Split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7.","LR5 improvement 2026-12-16: split from the compound record lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7, which two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) found to bundle the art. 173/1 transport-report routes with the separate duty to hold the client's declaration (reviewer b: MAJOR ATOMICITY; reviewer a: MINOR). This record states the duty to hold the client's declaration. Quotations re-checked against the archived text; the original keeps its text and history.","The vehicle-mass derogation of art. 173/1, § 2 (e2) only lifts the duty to report transport to the recognised soil management organisation; on its words it does not lift the duty to hold the declaration. The text sets no form, content, timing or retention period for the declaration; those stay unknown. Whether the duty applies when no soil materials leave the site is not stated (the sentence stands in the transport article); unknown. Flie must not treat the duty as established, or as lifted, for works in which no soil materials are transported.","Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-23: following blind Opus review claude-w25-rev-a (LOGIC, MINOR) and GPT-6.2 reviews chatgpt-20261220-1731-a7e4 (COVERAGE, MAJOR) and chatgpt-20261220-1725-6d3e (SCOPE, MAJOR), the second condition now states only the literal reading of art. 173/1, § 2 instead of a settled rule 'whatever the vehicle mass', and the limitation says that application to works without transport off site stays unknown in both directions. Art. 173/1 re-read in the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7","evidenceIds":["e1"],"note":"Atomic successor: art. 173/1, § 1, second paragraph, second sentence (client declaration)."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e5"],"note":"Whether a technical report is mandatory follows from art. 173, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e3","e1"],"note":"Later than strictly necessary. VLAREBO art. 173/1, which holds the duty, is archived in its version from 1 April 2019, like arts. 159 and 173. The date is that of the archived version of art. 158, quoted for the definition of the works contractor. An earlier version of that definition may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### flemish-environment-clp-technical-update-decree-2014-05-16 p-fd2704d28b682aa1e1e65a0f (context by lk-34725717-2d4f-45f5-94cb-e624b4b4c92a)

```text
ART. 512. (vanaf )
In artikel 6.2.2.4.1, §1, 5°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “van titel I van het VLAREM” opgeheven.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-a413dd2758d44d81a87b0b85 (cited by lk-34725717-2d4f-45f5-94cb-e624b4b4c92a)

```text
ART. 513. (vanaf )
Aan artikel 6.2.2.5.1, 2°, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008, wordt de volgende zin toegevoegd:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
“De openbare waterzuiveringsinstallatie kan (een deel van) de aangevoerde lading weigeren dewelke moet worden afgevoerd naar een daartoe vergunde verwerker.”.
```

### flemish-environment-clp-technical-update-decree-2014-05-16 p-61024d043895033e445838ff (context by lk-34725717-2d4f-45f5-94cb-e624b4b4c92a)

```text
ART. 514. (vanaf )
In artikel 6.4.0.1, §1, tweede lid, 4°, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt de zinsnede “4.4.2.15” vervangen door de zinsnede “4.4.2.bis, 16°”.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-40ca2c8ed58b8d8878a5262a (context by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
§ 1. Voorafgaand aan de aanvang van de stortactiviteiten en vervolgens jaarlijks, ook in de fase na de sluiting, inspecteren de afdeling, bevoegd voor milieuhandhaving, en de afdeling, bevoegd voor natuurlijke rijkdommen, elke afvalvoorziening waarop rubriek 2.3.11 van toepassing is, om te verzekeren dat de voorziening voldoet aan de relevante voorschriften van de vergunning. Een positief resultaat doet niets af aan de verantwoordelijkheid van de exploitant die voorvloeit uit de vergunningsvoorschriften.
```

### flemish-vlarem-ii-1995 p-350ba6c96e8c7f9c43be0ff0 (cited by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
§ 2. De exploitant moet van alle afvalbeheersactiviteiten actuele dossiers beschikbaar en gereed houden voor inspectie door de toezichthoudende overheid. In geval van wijziging van exploitant tijdens het beheer van een afvalvoorziening moeten de relevante actuele informatie en dossiers over de voorziening op passende wijze worden overgedragen.
```

### flemish-vlarem-ii-1995 p-73e99e509109228d03df1c06 (context by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
ART. 5.2.6.10.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-39a18eb7bd0d77dfff9e370c (context by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
§ 5. Als de in artikel 5.2.6.6.1, § 2, vermelde instanties instemmen met de sluiting, dan verstrekken ze aan de Openbare Vlaamse Afvalstoffenmaatschappij een schriftelijke verklaring die de Openbare Vlaamse Afvalstoffenmaatschappij moet toelaten de exploitant te ontslaan van de verplichting tot financiële zekerheid, vermeld in § 1, met uitzondering van de verplichtingen die betrekking hebben op de fase na de sluiting van de afvalvoorziening, overeenkomstig artikel 5.2.6.6.1, § 3.
```

### flemish-vlarem-ii-1995 p-9de2a19ac784b853f319af85 (cited by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
ART. 5.2.6.9.1. (vanaf 2008-08-25)
```

### flemish-vlarem-ii-1995 p-3fd39da858d4c052495ee8b5 (cited by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
§ 1. Een afvalvoorziening waaraan een vergunning is verleend of die al in bedrijf is op 1 mei 2008, moet uiterlijk op 1 mei 2012 aan de bepalingen van deze afdeling voldoen, behalve de afvalvoorzieningen, vermeld in artikel 5.2.6.8.1, § 1, die uiterlijk op 1 mei 2014 aan de bepalingen van deze afdeling moeten voldoen, en de voorzieningen, vermeld in artikel 5.2.6.7.1, § 4, die binnen de daar aangegeven termijnen aan de bepalingen van deze afdeling moeten voldoen.
```

### flemish-vlarem-ii-1995 p-fb07b75d63add8055124b2e7 (context by lk-350ba6c9-6e8c-4f9c-a3be-0ff0a7c49b12)

```text
§ 2. § 1 is niet van toepassing op afvalvoorzieningen die op 1 mei 2008 gesloten zijn.
```

### flemish-vlarem-ii-1995 p-ad4420b8574e9971c7577416 (cited by lk-424e3239-52cb-479e-a040-67eba7c49b19)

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

### flemish-vlarem-ii-1995 p-e8b14ca58aef362d6002d201 (context by lk-424e3239-52cb-479e-a040-67eba7c49b19, lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17)

```text
ART. 5.2.2.3.6. (vanaf 2009-03-01)
In de inrichtingen vermeld in de subrubriek 2.2.3, a) mogen uitsluitend composteerbare afvalstoffen afkomstig van het onderhoud van tuinen en plantsoenen worden aanvaard.
```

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

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-677b74fb8a6b48494d761b43 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 6. (vanaf 2025-04-08)
Aan artikel 4.2.6.1, §1, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 23 december 2011 en 16 mei 2014, wordt een tweede lid toegevoegd, dat luidt als volgt:
“Bij het nemen van monsters van het geloosde bemalingswater in het kader van de technische controle op de lozing van afvalwater, vermeld in artikel 37 tot en met 56 van het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt een staal genomen op een wijze als vermeld in het compendium voor de monsterneming, meting en analyse van water, voor monstername van bemalingswater.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-87a3fb60fe89dd5c6e405aab (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
ART 7. (vanaf 2025-04-08)
Aan hoofdstuk 4.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 3 mei 2019, wordt een afdeling 4.2.9 toegevoegd, die luidt als volgt:
“Afdeling 4.2.9. Lozing van bemalingswater
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-03d03ed9b84c24281111724f (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Art. 4.2.9.1. §1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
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

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-b69f0973f014722afc544290 (context by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
16.1 | 1° gasraffinaderijen | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 3
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | | B | M2
16.1 | 2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag | | | | | | 1 | M,X | A | M1 | O,S
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 3
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 2
16.1 | 3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h | | | | | | 1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | | | | | | 1 | | A | P
16.2. | Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
16.2. | 1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | | | | | | 3
16.2. | 2° andere gassen dan vermeld in punt 1° en punt 3° | | | | | | 2
16.2. | 3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | | | | | | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
16.3. | 1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | | | | | | 1
16.3. | 2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (cited by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (context by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c0d9e370c39e0b3a60adb8a (context by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
5.16.2.1.2.
5.16.2.1.2. (04/10/2014 - ...)
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (context by lk-7016b71a-2f4a-42a2-af92-000000000019)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (cited by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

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

### flemish-vlarem-ii-1995 p-32476da2d24a6789c56f3572 (context by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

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

### flemish-vlarem-ii-1995 p-e874801a24d931b5a507af4f (context by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

```text
Bijlage 5.16.3.
5.16.3. (01/06/2015 - ...)
BIJLAGE 5.16.4.
Bijlage 5.16.4.
5.16.4. (01/03/2009 - ...)
BIJLAGE 5.16.5. Lijst van gefluoreerde broeikasgassen
Bijlage 5.16.5.
5.16.5. (03/05/2013 - ...)
BIJLAGE 5.16.6. Standaardcriteria en minimale technische eisen voor LPG-stations
Bijlage 5.16.6.
5.16.6. (05/09/2016 - ...)
BIJLAGE 5.16.7. Keuringsschema aardgastankstations
Bijlage 5.16.7.
5.16.7. (20/09/2013 - ...)
[BIJLAGE 5.16.8. De elementen van de keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 12 kW in gebouwen, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4° (ing. BVR 8 januari 2021, art. 4, I: 7 maart 2021)]
Bijlage 5.16.8.
5.16.8. (01/01/2026 - ...)
BIJLAGE 5.17.1. Afstandentabel voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen
Bijlage 5.17.1.
5.17.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-2028f61479d1caa06b6fd320 (cited by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

```text
BIJLAGE 5.17.2. [Codes van goede praktijk inzake bouw en controle van vaste houders (verv. B.V.R. 15 juni 1999, art. 14, I: 1 mei 1999)]
Bijlage 5.17.2.
5.17.2. (01/01/2025 - ...)
BIJLAGE 5.17.3. Het permanent lekdetectiesysteem
Bijlage 5.17.3.
5.17.3. (01/01/2025 - ...)
BIJLAGE 5.17.4. Bepaling van water en slib in de houder en verontreiniging buiten de houder
Bijlage 5.17.4.
5.17.4. (... - ...)
BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.5.
5.17.5. (... - ...)
[BIJLAGE 5.17.6. Ontwerp en uitvoering van een groeve (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.6.
5.17.6. (23/02/2017 - ...)
BIJLAGE 5.17.7. Overvulbeveiliging
Bijlage 5.17.7.
5.17.7. (01/01/2025 - ...)
BIJLAGE 5.17.8. [Aanvraagformulier bevoegde deskundige (verv. BVR 3 mei 2019, art. 205, I: 1 oktober 2019)]
Bijlage 5.17.8.
```

### flemish-vlarem-ii-1995 p-59c7dd957a403bd65679a653 (context by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

```text
5.17.8. (01/10/2019 - ...)
BIJLAGE 5.17.9. Emissiebeperkingen VOS [- Damprecuperatie fase 1 (ing. B.V.R. 20 april 2001, art. 14, I: 10 september 2001)]
Bijlage 5.17.9.
5.17.9. (01/10/2019 - ...)
BIJLAGE 5.17.10. Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.10
5.17.10. (01/06/2015 - ...)
BIJLAGE 5.17.11 Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.11.
5.17.11. (01/06/2015 - ...)
BIJLAGE 5.17.12. Berekening van de emissies van vluchtige organische stoffen door op- en overslagactiviteiten
Bijlage 5.17.12.
5.17.12. (07/09/2009 - ...)
[BIJLAGE 5.17.13. Voorwaarden voor het meten van de damp-benzineverhouding door een hersteller (ing. BVR 1 maart 2013, art. 32)]
Bijlage 5.17.13.
5.17.13. (05/09/2016 - ...)
BIJLAGE 5.20.2.
Bijlage 5.20.2.
5.20.2. (... - ...)
BIJLAGE 5.20.6.1. Richtwaarden voor windturbinegeluid
```

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (context by lk-71ab2027-9cc1-4dbe-a380-faa6c9e62d03)

```text
- H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden" (Methoden voor de beoordeling van bodemagressiviteit) , 1966, DVGW, Eschborn;
- A.W. Peabody, "Control of pipeline corrosion", NACE, Houston;
- J.H. Morgan, "Cathodie Protection", NACE, Houston.
Bij twijfel of betwisting, zal de textuur van de bodem (zie corrosiviteitsfactor 2.1.) vastgesteld worden aan de hand van de 'elutreerbare fractie'. Geëigende bepalingstechnieken zijn beschreven in de hierboven geciteerde bronnen (DIN 50 929 en H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden"), alsmede in ASTM 0422.
M.b.t. het gebruik van apparatuur, zal het bevoegde corrosiebureau of de bevoegde corrosiedeskundige zorg dragen voor een regelmatige ijking of controle van de goede werking (in principe minstens maandelijks). Een logboek van deze controles zal worden bijgehouden.
2.2.1 Bepaling van de specifieke weerstand van de bodem (bodemresistiviteit)
Voor- de bepaling van de resistiviteit van de bodem mag een van de drie volgende technieken worden aangewend:
1° In-situ 4 punts Wenner methode;
2° In-situ Sensor Tube methode;
3° On-site bepaling van de resistiviteit van een grondmonster ('soil box' methode): Hierbij worden de grondmonsters veelal genomen door middel van een grondboring (typische diameter = 70 mm). Van de genomen monsters wordt direct de specifieke elektrische bodemweerstand bepaald.
Voor geëigende bepalingstechnieken wordt verwezen naar de normen ASTM G57, NP A 05-250/251 (Annexe A), of BS CP 1013.
2.2.2. Bepaling van de pH waarde en waterinhoud (vochtgehalte)
De pH-waarde van de bodem wordt in-situ bepaald, door het rechtstreeks plaatsen van de pHelektrode in de grond. Indien de bodem te droog is om een stabiele en betrouwbare aflezing te krijgen, of op het ogenblik van de meting te droog is in vergelijking met normale seizoensomstandigheden, wordt hij bevochtigd met gedestilleerd water tot een representatief vochtgehalte. Vóór elke test, of minstens tijdens de dag van de meting, zal de pH meter en -elektrode zijn gecalibreerd geworden met geschikte ijkvloeistoffen. Na de test wordt de pH-elektrode grondig met water gespoeld, teneinde eventuele grondresten te verwijderen en beschadiging van het elektrode-membraan te voorkomen.
Geëigende pH-bepalingstechnieken zijn verder beschreven in de normen ASTM G5l en BS-1377. Waterinhoud (vochtgehalte) kan worden bepaald als beschreven in BS 1377.
2.2.3. Potentiaalmeting van de ondergrondse structuur en bepaling van de redoxpotentiaal van de bodem
De meting van de elektrochemische potentiaal van de ondergrondse structuur (opslagtank, met eventueel verbindingsleidingen) gebeurt met behulp van een regelmatig gecalibreerde referentieelektrode en meetapparatuur zoals beschreven onder 3.4.2. (cfr.infra). Bij moeilijke stabilisatie (mogelijk het gevolg van zwerfstromen) wordt met de meest ongunstige waarde (d.w.z. de minst negatieve) rekening gehouden. Ter detectie van zwerfstromen kan eventueel een continue potentiaalmeting en -registratie gedurende een aantal uren (of dagen) worden uitgevoerd. Hiertoe bestaan in de handel speciale dataloggers of recorders.
De bepaling van de redoxpotentiaal van de bodem gebeurt aan de hand van een meting van de evenwichtspotentiaal van een geplatineerde. platinumelektrode, die (tijdelijk) in de bodem wordt geplaatst in de buurt van de opslagtank. De potentiaalmeting gebeurt analoog aan de hierboven beschreven potentiaalmeting van de ondergrondse structuur en wordt slechts uitgevoerd nadat de potentiaal van de platinumelektrode voldoende gestabiliseerd is. Bij moeilijke stabilisatie wordt de - meest ongunstige waarde (d.w.z. de laagste waarde: minst positieve of meest negatieve) genomen.
Overige details van een geëigende bepalingstechniek zijn beschreven in de norm BS CP 1021.
2.3. ALGEMENE BEMERKINGEN
Bij de tijdelijke aanwezigheid van een bronbemalings- of draineringsinstallatie op het ogenblik van het bodemonderzoek, zal het grondmonster op representatieve wijze worden bevochtigd met het opgepompte grondwater.
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (context by lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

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

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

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

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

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

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-31b7ab6d363acf80ccda1764 (context by lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

```text
ART 208. (vanaf 2019-10-01)
In hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt tussen bijlage 5.20.6.1 en bijlage 50.30.1, een bijlage 5.28 ingevoegd, die als bijlage 3, bij dit besluit is gevoegd.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-32262db3542f347964d8c3da (cited by lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

```text
ART 209. (vanaf 2019-10-01)
In bijlage 5.53.1 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008 en gewijzigd bij de besluiten van de Vlaamse Regering van 24 april 2009 en 10 februari 2017, worden de volgende wijzigingen aangebracht:
1° in hoofdstuk 1, deel II, 7, wordt in het tweede lid tussen de woorden "inert aanvulzand" en de woorden "dat wordt aangevoerd" de zinsnede "of fijn aanvulgrind (2-10 mm)" ingevoegd;
2° in hoofdstuk 1, deel IV, wordt in het tweede lid de zin "Het boorverslag met boorstaat en putschema dient door de exploitant te worden aangeleverd bij de aanvraag of melding van een grondwaterwinning of boring ingedeeld in VLAREM." opgeheven;
3° in hoofdstuk 2, 2.3, worden de zinnen "De wet voorziet hierin geen bepalingen. Het wordt aangeraden de opvulling te laten uitvoeren door een deskundige firma met referenties ter zake." vervangen door de zin "Verlaten grondwaterwinningen mogen vanaf 1 januari 2015 alleen worden opgevuld door een boorbedrijf, erkend volgens het VLAREL voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het VLAREL.".
```

### flemish-environment-agriculture-amendment-decree-2019-05-03-codex p-82e7f74a6cd2f2505845c108 (context by lk-7275746f-5db5-4080-bd8b-5c69d900fcef)

```text
ART 210. (vanaf 2019-10-01)
In bijlage 5.59.1 bij hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 mei 2014 en 18 maart 2016, wordt het woord "autocarrosserie" vervangen door het woord "carrosserie", wordt het woord "auto's" telkens vervangen door het woord "personenwagens", wordt het woord "auto" telkens vervangen door het woord "personenwagen" en wordt het woord "bussen" telkens vervangen door het woord "autobussen".
```

### flemish-vlarem-ii-1995 p-82289a705bd600c29446d272 (context by lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17)

```text
ART. 5.2.2.3.2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-77429acdab900d1a1e5f00cd (cited by lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17)

```text
ART. 5.2.2.3.4. (vanaf 2009-03-01)
De exploitant houdt een compostdagboek bij met vermelding van gegevens inzake temperatuurmetingen, data van het omzetten en afoogsten.
```

### flemish-vlarem-ii-1995 p-783ef937ceb5564dc2b2c54b (context by lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-0e6d832e1b3f19f7fdf3c6c4 (cited by lk-77429acd-ab90-4d1a-ae5f-00cda7c49b17)

```text
ART. 5.2.2.3.1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst.
```

### flemish-vlarebo-2007 p-4613ac0cc13557defaa4b94f (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Het technisch verslag wordt onder leiding van een bodemsaneringsdeskundige opgemaakt op basis van een representatieve bemonstering en ingediend volgens de standaardprocedure voor de opmaak van een technisch verslag die op voorstel van de OVAM wordt vastgesteld door de minister.
Het technisch verslag bevat al de volgende gegevens :
1° de identificatie van de grond waar de bodemmaterialen uitgegraven, gebaggerd of geruimd worden;
2° de identiteit van de eigenaar van de grond of de beheerder van de waterloop waar de bodemmaterialen uitgegraven, gebaggerd of geruimd worden;
3° het adres van de inrichting en de identiteit van de exploitant van de inrichting waar de grondbrij vrijkwam;
4° het adres van de inrichting en de identiteit van de exploitant van de inrichting waar de bodemmaterialen in afwachting van het gebruik ervan opgeslagen zijn;
5° het historische onderzoek van de grond;
6° een motivering van de verdachte parameters in de bodemmaterialen;
7° de identiteit van de initiatiefnemer van de werken;
8° een duidelijke omschrijving van de werken;
9° de karakterisering van de andere materialen dan de bodemmaterialen die tijdens de uitvoering van de werken vrijkomen;
10° het zoneringsplan en de opmetingstabel, als dat van toepassing is;
11° het verslag van de bemonstering en het verslag van de analyse van representatieve mengmonsters met vermelding van de naam van het laboratorium;
12° de verklaring van de bodemsaneringsdeskundige dat de bodemmaterialen bemonsterd en geanalyseerd zijn overeenkomstig de bepalingen van dit besluit;
13° de volgende gegevens, als de bodemmaterialen binnen de kadastrale werkzone gebruikt worden :
a) de afbakening van de kadastrale werkzone;
b) de voorwaarden waaronder de bodemmaterialen binnen de kadastrale werkzone gebruikt mogen worden, als dat van toepassing is;
c) de voorwaarden voor de tussentijdse opslag van de bodemmaterialen, als dat van toepassing is;
14° het gehalte aan stenen, steenachtig materiaal en andere bodemvreemde materialen in de bodemmaterialen;
15° de interpretatie en de besluiten op basis van de bemonstering en de analyseresultaten. Om bij de uitvoering van de werken een gesloten volumebalans voor de vrijgekomen bodemmaterialen en andere materialen te kunnen opmaken, wordt het volume van de deelpartijen die niet in aanmerking komen voor gebruik conform de bepalingen voor het gebruik en de traceerbaarheid van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van dit besluit, mee opgenomen in de besluitvorming van het technisch verslag;
```

### flemish-vlarebo-2007 p-ffd2c1bd1894b612c1eaa928 (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
16° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden uitgegraven, gebaggerd of geruimd;
17° de voorwaarden en uitvoeringsbepalingen waaronder de bodemmaterialen kunnen worden gebruikt;
18° de inschatting van het potentieel van de uit te graven bodem om als alternatief voor een primaire oppervlaktedelfstof in aanmerking te komen, als het gaat om grondwerken waarbij meer dan 2500 m3 dieper dan 2 m-mv uitgegraven wordt.
```

### flemish-vlarebo-2007 p-5b3997170ee9cfef5e708127 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
§ 1. De studie van de ontvangende grond wordt opgemaakt en ingediend onder leiding van een bodemsaneringsdeskundige volgens een standaardprocedure die de minister op voorstel van de OVAM vaststelt.
```

### flemish-vlarebo-2007 p-b8f6596f4517a004d3865321 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie.
Voor de opslag en de behandeling van bodemmaterialen is de tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie aangemeld bij een erkende bodembeheerorganisatie.
De aanmelding bij een erkende bodembeheerorganisatie wordt gedaan met de volgende administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer.
```

### flemish-vlarebo-2007 p-bf45410f94ed1d44358ad3be (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken.
De verplichting om het technisch verslag op te maken kan door de volgende inrichtingen worden overgenomen :
1° een vergunde inrichting als vermeld in subrubriek 20.3.5 of rubriek 30 van bijlage 1 van VLAREM II, voor de bodemmaterialen die die inrichting aanvaard heeft met het oog op de verwerking ervan;
2° een grondreinigingscentrum, vergund conform de bepalingen van de bevoegde overheid, voor de bodemmaterialen die dat centrum aanvaard heeft met het oog op de reiniging ervan;
3° een tussentijdse opslagplaats, waarbij aan de vergunnings- of meldingsplicht voldaan is, voor bodemmaterialen die die opslagplaats aanvaard heeft;
4° een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, vergund conform de bepalingen van de bevoegde overheid, voor de bagger- en ruimingsspecie die die inrichting aanvaard heeft.
```

### flemish-vlarebo-2007 p-4f0f61b35826dae2b9e41d6b (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
Het technisch verslag wordt opgemaakt voordat de bodemmaterialen worden gebruikt.
```

### flemish-vlarebo-2007 p-10b8318dac3173ea2343bd56 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec)

```text
...
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-baccbdbd-5446-492c-923a-828d4096c1ec, lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-heritage-government-decree-2014 p-d77919e2dd92b0c4e63bd22f (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een verhoogde erfgoedpremie van 60% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor het beheer van of voor werkzaamheden of diensten aan of in:
1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;
2° beschermde goederen die eigendom zijn van een gemeente, autonoom gemeentebedrijf, OCMW, welzijnsvereniging of een woonmaatschappij, die een publieksfunctie hebben, tenzij ze in hoofdzaak een commerciële of andere bestemming hebben die economische opbrengsten genereert. Als het gebouw bestemd is voor de eredienst, moet ook voldaan worden aan de voorwaarden, vermeld in punt 1° ;
3° onderwijsgebouwen;
4° als monument beschermde, maalvaardige en voor het publiek ontsloten molens;
5° ZEN-erfgoed als vermeld in een goedgekeurd beheersplan;
6° erkend open erfgoed of onroerend erfgoed dat ontwikkeld wordt tot open erfgoed volgens het ontwikkelingstraject in het beheersplan, vermeld in artikel 8.1.4.
In het eerste lid, 2° wordt verstaan onder publieksfunctie: openstaan voor het publiek of bedoeld zijn voor gemeenschappelijk gebruik, ook al is de toegang beperkt tot een of meer welbepaalde categorieën van personen, met uitzondering van de zones die alleen toegankelijk zijn voor werknemers.
```

### flemish-heritage-government-decree-2014 p-e852d30840138a812c833e22 (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
De premienemer dient de aanvraag voor de erfgoedpremie volgens de standaardprocedure schriftelijk of via het daarvoor voorziene digitale platform in bij het agentschap.
Het premiedossier bevat de volgende elementen, als die van toepassing zijn:
1° een volledig ingevuld en ondertekend aanvraagformulier dat ter beschikking wordt gesteld op de website van het agentschap;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, in voorkomend geval met duidelijke verwijzing naar de relevante bepalingen van het goedgekeurde beheersplan of de motivatie waarom een beheersplan niet nodig is;
5° een kostenraming met uitsplitsing per post of een gedetailleerde verwijzing naar de door de minister vastgestelde lijst met forfaitaire werken;
6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;
7° in voorkomend geval, een uittreksel van het onderhoudslogboek, vermeld in artikel 11.2.12, § 1, tweede lid;
8° in het geval, vermeld in artikel 11.2.12, § 2, de statuten van de stichting of de vereniging, een bewijs dat het beheer van het onroerend goed in kwestie schriftelijk eraan is toegewezen voor een periode van minstens vijf jaar en een overzicht van de onroerende goederen in het beheer van de stichting of vereniging.
De minister kan de nadere regels voor de inhoud van het premiedossier bepalen.
```

### flemish-heritage-government-decree-2014 p-c8860d0190905c1e2f89a303 (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een premienemer kan in hetzelfde kalenderjaar voor hetzelfde beschermde goed, een erfgoedlandschap, of een deel ervan dat een opzichzelfstaand geheel vormt in aanmerking komen voor hoogstens één onderzoekspremie binnen elk van de volgende categorieën:
1° ...
2° historisch en historisch-archivalisch, bouwtechnisch, materiaaltechnisch, of stabiliteitstechnisch voorafgaand onderzoek, of archeologisch vooronderzoek;
3° voorafgaand onderzoek naar de kwaliteit van houtige beplanting met erfgoedwaarde en de groeiplaats ervan, met inbegrip van de analyse van de impact van geplande ingrepen;
4° bestemmings- en herbestemmingsonderzoek. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een onderzoekspremie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van neven- of herbestemming;
5° het laten uitvoeren van een energieaudit van een beschermd monument.
De minister kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-government-decree-2014 p-642c44062755c9113d630f8b (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Een premienemer kan voor werken of diensten waarvoor een erfgoedpremie wordt aangevraagd een beroep doen op gespecialiseerde opleidingscentra of instellingen die zorgen voor de opleiding of tewerkstelling van werkzoekenden. De erfgoedpremie wordt in dat geval bepaald op basis van de bedragen vermeld in de door de minister vastgestelde lijst met forfaitaire werkzaamheden, of wordt berekend op basis van de aankoopprijs van materialen of de huurprijs van toestellen en stellingen.
```

### flemish-heritage-government-decree-2014 p-7325e8e5d016e5634481ffb2 (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 1. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend als het goed, waarvoor de premie wordt aangevraagd, gedurende de periode van zes jaar voor de aanvraag en de periode tussen de aanvraag en de toekenning van de premie, aantoonbaar consequent en kwaliteitsvol is onderhouden.
De premienemer voegt daarvoor bij de aanvraag een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode van zes jaar die voorafgaat aan de aanvraag.
```

### flemish-heritage-government-decree-2014 p-01d03c028596980b0e05e7b0 (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 2. Een aanvullende premie van 10% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten aan beschermde goederen of erfgoedlandschappen:
1° die uitgevoerd worden door of in opdracht van een stichting of vereniging met rechtspersoonlijkheid die het herstel en beheer van beschermde goederen of erfgoedlandschappen tot doel heeft;
2° waarvan minstens de helft van de gebouwde onroerende goederen in het beheer van die stichting of vereniging met rechtspersoonlijkheid beschermd is;
3° en waarbij het beheer over de onroerende goederen in kwestie voor een periode van minstens vijf jaar schriftelijk is toegewezen aan die stichting of vereniging met rechtspersoonlijkheid .
```

### flemish-heritage-government-decree-2014 p-24554707c56825446098b599 (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
§ 3. Een premie van 20% van de aanvaarde kostenraming, exclusief btw, wordt toegekend voor werken of diensten die gericht zijn op een verbeterde inhoudelijke of fysieke ontsluiting van het erkende open erfgoed of het onroerend erfgoed dat ontwikkeld wordt tot open erfgoed, op voorwaarde dat het gaat om ingrepen aan de locatie zelf en in de mate dat het eindproduct een fysiek en permanent karakter heeft.
```

### flemish-heritage-amendment-2024-01-26 p-309eca52900eac55d13d1278 (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Artikel 5. ( 01/01/2025 - ... )
In artikel 11.2.10, eerste lid, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 14 december 2018 en gewijzigd bij het besluit van de Vlaamse Regering van 17 december 2021, wordt punt 1° vervangen door wat volgt:
“1° beschermde monumenten die voor een erkende eredienst zijn bestemd. Voor gebouwen van de rooms-katholieke eredienst, met uitzondering van de kathedralen, kan alleen een verhoogde premie toegekend worden als ze in een actueel kerkenbeleidsplan aangewezen zijn voor ander gebruik dan de eredienst in de vorm van valorisatie, medegebruik, neven- of herbestemming;”.
```

### flemish-heritage-amendment-2024-01-26 p-d85a25ffd9d9fa1db257ab0e (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Artikel 6. ( 01/01/2025 - ... )
In artikel 11.2.18, tweede lid, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 11 december 2020, wordt punt 6° vervangen door wat volgt:
“6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;”.
```

### flemish-heritage-amendment-2024-01-26 p-b46b3f9647532652a5577d88 (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Artikel 7. ( 01/01/2025 - ... )
In artikel 11.2.28, tweede lid, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 11 december 2020, wordt punt 6° vervangen door wat volgt:
“6° bij beschermde monumenten die bestemd zijn voor de rooms-katholieke eredienst: het actuele kerkenbeleidsplan van de gemeente in kwestie;”.
```

### flemish-heritage-amendment-2024-01-26 p-78a4480a463f13e5e58a425f (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Artikel 10. ( 16/03/2024 - ... )
```

### flemish-heritage-amendment-2024-01-26 p-74a9fbdaae7fddcb9c0e821d (cited by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Artikel 1 en artikel 5 tot en met 9 treden in werking op 1 januari 2025.
```

### flemish-heritage-amendment-2024-01-26 p-e31ae60f514888982721c73e (context by lk-db025104-4dc2-417c-93c0-69111e7fc95d)

```text
Artikel 11. ( 16/03/2024 - ... )
De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 24/12/2026
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-decree-2013 p-9041a7f8773f3425b1fdf8e0 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van de opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Het agentschap stelt het archeologierapport in voorkomend geval ter beschikking van de erkende onroerenderfgoedgemeente. Dat archeologierapport omvat minstens de volgende gegevens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak;
3° een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble als dat de voorstellen die erover geformuleerd zijn in de archeologienota, wijzigt of aanvult.
```

### flemish-heritage-decree-2013 p-c5c0161bffb97475ff4daa88 (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De erkende archeoloog bezorgt binnen twee jaar na het beëindigen van de archeologische opgraving via het digitale platform dat het agentschap daarvoor beschikbaar stelt, een eindverslag aan het agentschap overeenkomstig de code van goede praktijk, vermeld in artikel 5.3.1.
De erkende archeoloog publiceert het eindverslag. De Vlaamse Regering bepaalt de nadere regels daarvoor.
De eindverslagen van de archeologische opgravingen worden digitaal ontsloten. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-96448493b6489d8db891761d (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Het agentschap stelt een databank van toelatingen en meldingen van vooronderzoek met ingreep in de bodem, archeologienota's en nota's digitaal beschikbaar. Die databank bevat:
1° de aanvragen tot toelating van een archeologisch vooronderzoek met ingreep in de bodem als vermeld in artikel 5.4.6, § 1, en de beslissing die daarover is genomen in eerste administratieve aanleg, vermeld in artikel 5.4.6, § 2;
2° de archeologienota's, vermeld in artikel 5.4.8, eerste lid, en artikel 5.4.12, eerste lid, en de beslissingen die daarover zijn genomen in eerste administratieve aanleg, vermeld in artikel 5.4.9, eerste lid, en artikel 5.4.13, eerste lid;
3° de nota's, vermeld in artikel 5.4.16, eerste lid, en de beslissingen die daarover zijn genomen in eerste administratieve aanleg, vermeld in artikel 5.4.17, eerste lid;
4° de in beroep genomen beslissingen over de aanvragen tot toelating van archeologisch vooronderzoek met ingreep in de bodem, vermeld in artikel 5.4.6, § 3;
5° de in beroep genomen beslissingen over de archeologienota's, vermeld in artikel 5.4.9, derde lid, en artikel 5.4.13, derde lid;
6° de in beroep genomen beslissingen over de nota's, vermeld in artikel 5.4.17, derde lid;
7° de adviezen van de Vlaamse Commissie Onroerend Erfgoed over de in beroep genomen beslissingen over de aanvragen tot toelating van archeologisch vooronderzoek met ingreep in de bodem, de archeologienota's en de nota's, vermeld in artikel 5.4.6, § 3, artikel 5.4.9, derde lid, artikel 5.4.13, derde lid, en artikel 5.4.17, derde lid.
De Vlaamse Regering kan de nadere regels over de vorm van de databank en de toegang ertoe bepalen.
```

### flemish-heritage-government-decree-2014 p-7eceecaddcf1ae61c5292ef5 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-government-decree-2014 p-d9a2cba640566331b10c008a (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Voor archeologische opgravingen bij projecten die vallen onder het toepassingsgebied van artikel 5.4.1 van het Onroerenderfgoeddecreet kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend als aan al de volgende voorwaarden is voldaan:
1° de archeologische opgraving moet uitgevoerd zijn overeenkomstig het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit, de code van goede praktijk en de omschrijving in de archeologienota of nota waarvan akte genomen is;
2° de premienemer mag de laatste tien jaar bij definitieve gerechtelijke of bestuurlijke beslissing niet schuldig bevonden zijn aan deelname aan een inbreuk of een misdrijf als vermeld in het decreet van 3 maart 1976 tot bescherming van monumenten en stads- en dorpsgezichten, het decreet van 30 juni 1993 houdende bescherming van het archeologisch patrimonium, het decreet van 16 april 1996 betreffende de landschapszorg, het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit of erfgoedwetgeving van een lidstaat van de Europese Unie;
3° het bedrag van de premie dat is berekend conform artikel 11.11.4 van dit besluit, op basis van het uitgevoerde onderzoek van menselijke inhumatieresten, bedraagt minstens 25.000 euro.
```

### flemish-heritage-government-decree-2014 p-4cc720d16bdf288ec3e83d65 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten wordt berekend door de variabelen die overeenstemmen met het uitgevoerde onderzoek van menselijke inhumatieresten, toe te passen en dat bedrag te vermenigvuldigen met 60%.
De minister stelt de variabelen, vermeld in het eerste lid, vast. Om de premie voor archeologisch onderzoek van menselijke inhumatieresten te berekenen, zijn de variabelen van toepassing die gelden op het moment van de aanvang van de archeologische opgraving.
De premie voor archeologisch onderzoek van menselijke inhumatieresten bedraagt maximaal 500.000 euro.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-dc16ba8a-3379-49a5-aab3-a087a5915ce6)

```text
Artikel 95. ( 01/01/2023 - ... )
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

