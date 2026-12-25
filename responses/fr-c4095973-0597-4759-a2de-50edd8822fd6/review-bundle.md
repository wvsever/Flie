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
  "seconds": 16.1,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.7,
  "detail": "run by the remote factory executor at c0dca033f9968bcaa2caf0c89724a58789af317a"
 }
]
```

## lk-89cb50ab-75fa-4001-ae1b-076790a38d5b

- inputSha256: `85ec3d84c1a772f044e8d28867c3189fdf90ad3e3557f919660c78f3e6f9cf80`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ada0f334b0bfda3e43f2c72b (context), flemish-vlarem-ii-1995/p-1d79e3cfab5097dc64ab6660 (cited), flemish-vlarem-ii-1995/p-39d07117689ee416171611be (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (context), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (cited), flemish-vlarem-ii-1995/p-a376648d0ab0d76ba372635d (context), flemish-vlarem-ii-1995/p-70b52d584cba3c1f34e5f66e (context), flemish-vlarem-ii-1995/p-91bc893f83584fa577bba9d1 (cited), flemish-vlarem-ii-1995/p-64ef32f62e7ec7914f0fd324 (context), flemish-vlarem-ii-1995/p-7aa8ed764fc42c9522e1b621 (context), flemish-vlarem-ii-1995/p-856abbf196f87981d9073c1f (cited), flemish-vlarem-ii-1995/p-efef336957444a5005b069c4 (context), flemish-vlarem-ii-1995/p-e791fc1461d7638bbbc49cf2 (context), flemish-vlarem-ii-1995/p-a04747077dacd459c98c6ed1 (cited), flemish-vlarem-ii-1995/p-e2bccd6c7890baa89f5a9dab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89cb50ab-75fa-4001-ae1b-076790a38d5b","kind":"prohibition","title":"VLAREM II art. 5.16.4.4.7 § 9 (LPG refuelling stations, version from 1 October 2019): it is prohibited to fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1d79e3cfab5097dc64ab6660","versionStart":"2019-10-01","quote":"Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f3480a381e2960978446f584","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-91bc893f83584fa577bba9d1","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.7. (vanaf 2019-10-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"ART. 5.16.4.4.0. (vanaf 2019-10-01)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-856abbf196f87981d9073c1f","versionStart":"2019-10-01","quote":"6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a04747077dacd459c98c6ed1","versionStart":"2019-10-01","quote":"§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling."}],"actor":{"text":"Operator of an LPG refuelling station of subrubric 16.4, or the operator's appointee.","evidenceIds":["e6","e7"]},"action":{"text":"Does not fill an LPG tank and a diesel or petrol tank of the same refuelling station at the same time.","evidenceIds":["e6"]},"conditions":[{"text":"Applies to installations of subrubric 16.4 of the classification list.","evidenceIds":["e7"]}],"exceptions":[{"text":"Art. 5.16.4.4.0, 6° (general conditions of subsection 5.16.4.4, version from 1 October 2019): for refuelling motor vehicles that stay within the company and are refuelled on site with LPG, the environmental permit for the classified installation may impose conditions that deviate from subsection 5.16.4.4, which includes art. 5.16.4.4.7. Art. 5.16.4.4.10 § 2 (same version date, in the article on buried tanks and underground pipes) has a similar clause allowing permit conditions that deviate from 'onderhavige afdeling'. Whether a given permit uses this, and what it then requires, is not known.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Article version from 1 October 2019.","evidenceIds":["e8"]}],"limitations":["Archived VLAREM II consolidation (Codex Vlaanderen open data) as plain text; the article header shows '(vanaf 2019-10-01)'. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.4.4.7 in its table of contents twice, with the versions '... - ...' and '01/10/2019 - ...', and no later version; a consolidation is not the Belgian Official Gazette, whose texts were not read.","The archive holds this article twice with identical wording (a version headed '(vanaf 2019-10-01)' and one headed '(vanaf )'); this proposition cites the dated version and the undated copy was read but not cited.","Section 5.16.4 applies to installations of subrubric 16.4 of the classification list (art. 5.16.4.1.1, undated version, e7) and not to loading and unloading of tank lorries, tank wagons and tank containers. Whether a company's own LPG fuelling point is a subrubric 16.4 installation was not checked.","Art. 5.6.2.1.3 § 3 (fuel dispensing installations for motor vehicles, rubric 6.5, version from 1 June 2015) states the same prohibition for those installations; it is not claimed here.","LR5 improvement 2026-12-24 (split from lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe): this record states § 9 only.","LR5 improvement 2026-12-25: added the permit derogation of art. 5.16.4.4.0, 6° (and the similar clause of art. 5.16.4.4.10 § 2) for company-own LPG refuelling of vehicles that stay within the company. The archived Codex Vlaanderen consolidation of 13 December 2026 lists art. 5.16.4.4.0 and art. 5.16.4.4.10 only as '01/10/2019 - ...' and has the same wording; the reach of 'onderhavige afdeling' in art. 5.16.4.4.10 § 2 (the whole section 5.16.4 or the article's own subject) is not settled here.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-dd0cf62c-f9e3-4f5b-b4b4-9615e7493dbe","evidenceIds":["e6"],"note":"Atomic successor: art. 5.16.4.4.7 § 9 (no simultaneous filling of LPG and diesel or petrol tanks)."}]}
```

## lk-627f1284-242b-4de1-afbe-aade7b3eae97

- inputSha256: `49fe8e88936654ea115d160fc1c590e5933b06b278b7c07c5abae35c5ae02bdc`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4ea15bffa25c283af4b16141 (context), flemish-vlarem-ii-1995/p-d0fbf5a8f1bee3c6137112da (cited), flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-627f1284-242b-4de1-afbe-aade7b3eae97","kind":"obligation","title":"VLAREM II art. 5.53.1.2, first and second sentences (chapter 5.53, groundwater extraction, installations of rubric 53, version from 6 October 2024): the groundwater extraction is constructed, changed, rebuilt and operated according to the rules of good workmanship in the code of good practice for drilling, operating and closing boreholes for groundwater extraction of annex 5.53.1, and any pollution of the groundwater, both during construction and during operation, is avoided","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"ART. 5.53.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"De grondwaterwinning wordt aangelegd, gewijzigd, verbouwd en geexploiteerd volgens de regels van goed vakmanschap zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning vastgesteld in bijlage 5.53.1 bij dit besluit.Elke verontreiniging van het grondwater, zowel tijdens de aanleg als tijdens de exploitatie wordt vermeden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."}],"actor":{"text":"Operator of a groundwater extraction that is an installation of rubric 53 of the classification list (chapter 5.53, art. 5.53.1.1, § 1). The sentences are worded passively and do not name the responsible person.","evidenceIds":["e2","e3"]},"action":{"text":"Constructs, changes, rebuilds and operates the groundwater extraction according to the rules of good workmanship laid down in the code of good practice for drilling, operating and closing boreholes for groundwater extraction (annex 5.53.1 to VLAREM II), and avoids any pollution of the groundwater, both during construction and during operation.","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 5.53 of VLAREM II, whose provisions apply to the installations of rubric 53 of the classification list (art. 5.53.1.1, § 1).","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.53.1.2 in its version from 6 October 2024 and art. 5.53.1.1 in its version from 26 November 2022, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists both articles as open-ended versions from the same dates with the same wording. Art. 5.53.1.1, § 2 is printed only as '§ 2....' in both archived copies, so any scope rule it holds stays unknown. The authentic Belgian Official Gazette text was not checked.","The content of annex 5.53.1 is not restated here. The recognised-drilling-company requirement of the third sentence of art. 5.53.1.2 is in lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11. For non-classified groundwater extractions and borings, art. 6.9.1.1 has its own code-of-good-practice rule (lk-1eae5233-c357-4937-8091-eec7f4db8996).","LR5 improvement 2026-12-25: split from the compound record lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80; this record states the first and second sentences of art. 5.53.1.2 (code of good practice, avoiding groundwater pollution). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.1.2, first and second sentences (code of good practice, avoiding groundwater pollution)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-06","evidenceIds":["e1","e2","e3"],"note":"Start of the archived version of VLAREM II art. 5.53.1.2. Art. 17 of the Flemish government decree of 21 June 2024, which made this version, changed only the third sentence, so the two sentences stated here may have applied before this date. The scope article 5.53.1.1 is archived from 26 November 2022. The code of good practice in annex 5.53.1 was not dated separately."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11

- inputSha256: `e9f2f1907cff02e03ccfae4fc443d8a0118d9b1898145f8d056389e3126fcc86`
- dependencyDigests: `{"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b": "54d1bdf10703a9626803fcbdda66a12286f371e31bb80510330a3b2938b7b230"}`
- passages: flemish-vlarem-ii-1995/p-4ea15bffa25c283af4b16141 (context), flemish-vlarem-ii-1995/p-d0fbf5a8f1bee3c6137112da (cited), flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-adf5222c998169ea3903e6c8 (cited), flemish-vlarel-2010/p-0783415fc995ea87fa41d188 (context), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarel-2010/p-ae87c213ab2f86a7df251f40 (cited), flemish-vlarel-2010/p-62eea6bc0b13542b0a4da616 (context), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-4441d9f1112c3df498ac1820 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5e8126be745febe6a1156c46 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-4767af92275d91751b9407fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11","kind":"obligation","title":"VLAREM II art. 5.53.1.2, third sentence (chapter 5.53, groundwater extraction, installations of rubric 53, version from 6 October 2024): from 1 January 2015 carrying out a boring, constructing or changing the well construction of a groundwater extraction and taking a groundwater extraction out of service may only be done by a drilling company recognised under VLAREL for the discipline of its art. 6, 7°, a), unless the activity is excluded from that discipline's scope (VLAREL excludes borings under the Soil Decree and its implementing decrees, foundation borings, drainages, hand borings and horizontal borings in so far as these are not subject to a permit)","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"ART. 5.53.1.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d0fbf5a8f1bee3c6137112da","versionStart":"2024-10-06","quote":"Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-adf5222c998169ea3903e6c8","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-ae87c213ab2f86a7df251f40","versionStart":"2027-01-01","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-5e8126be745febe6a1156c46","versionStart":"2024-10-06","quote":"wordt de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning” vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning”."}],"actor":{"text":"Whoever has a boring carried out, the well construction of a groundwater extraction constructed or changed, or a groundwater extraction taken out of service, for an installation of rubric 53 (chapter 5.53, art. 5.53.1.1, § 1); the work itself may only be done by a drilling company recognised under VLAREL. The sentence does not name who must ensure this.","evidenceIds":["e2","e3"]},"action":{"text":"Has these works carried out only by a drilling company recognised under VLAREL for the relevant discipline of VLAREL art. 6, 7°, a).","evidenceIds":["e2"]},"conditions":[{"text":"Applies within chapter 5.53 of VLAREM II, whose provisions apply to the installations of rubric 53 of the classification list (art. 5.53.1.1, § 1).","evidenceIds":["e3"]}],"exceptions":[{"text":"Does not apply to an activity excluded from the scope of a drilling company under VLAREL art. 6, 7°, a). In the archived VLAREL (art. 6, first paragraph, 7°, a), version from 11 December 2026 to 31 December 2026; the versions from 1 January 2026 to 10 December 2026 and from 1 January 2027 have the same wording) these are borings carried out under the Soil Decree (Bodemdecreet) and its implementing decrees, foundation borings, drainages, hand borings and horizontal borings in so far as these are not subject to a permit ('voor zover die niet vergunningsplichtig zijn').","evidenceIds":["e2","e4","e5","e6"]}],"timing":[{"text":"From 1 January 2015; article version from 6 October 2024.","evidenceIds":["e1","e2"]},{"text":"Before 6 October 2024 the sentence described the works as constructing, changing, rebuilding and taking out of service a groundwater extraction ('Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning'); art. 17 of the decree of the Flemish Government of 21 June 2024 replaced that wording, from 6 October 2024, by the current wording (carrying out a boring, constructing or changing the well construction of a groundwater extraction, and taking a groundwater extraction out of service).","evidenceIds":["e7"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.53.1.2 in its version from 6 October 2024 and art. 5.53.1.1 in its version from 26 November 2022, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists both articles as open-ended versions from the same dates with the same wording. Art. 5.53.1.1, § 2 is printed only as '§ 2....' in both archived copies, so any scope rule it holds stays unknown. The authentic Belgian Official Gazette text was not checked.","VLAREL art. 6, 7°, a) was read in the archived Codex Vlaanderen consolidation (flemish-vlarel-2010, SHA-256 a93b4ad3…) in its versions from 1 January 2026 to 10 December 2026, from 11 December 2026 to 31 December 2026 and from 1 January 2027; earlier VLAREL versions are not archived, so which activities were excluded before 1 January 2026 stays unknown. Whether 'voor zover die niet vergunningsplichtig zijn' qualifies only horizontal borings or every listed category is not stated, and the archived VLAREL text uses the terms foundation boring, drainage and hand boring only in this provision, without defining them. The disciplines themselves are recorded in lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b.","The code of good practice and the duty to avoid groundwater pollution of the first and second sentences of art. 5.53.1.2 are in lk-627f1284-242b-4de1-afbe-aade7b3eae97. For non-classified groundwater extractions and borings, art. 6.9.1.1 has its own recognised-drilling-company rule (lk-c13acc08-3737-4e12-88ab-5babd6f4b188).","LR5 improvement 2026-12-25: split from the compound record lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80; this record states the third sentence of art. 5.53.1.2 (recognised drilling company from 1 January 2015, with its exclusion), now with the VLAREL art. 6, 7°, a) exclusions and the wording before 6 October 2024 (art. 17 of the decree of 21 June 2024). Quotations re-checked against the archived texts.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-afa2ca0f-8256-45d2-ae9b-c5b7882a6d80","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.1.2, third sentence (recognised drilling company)."},{"type":"DEPENDS_ON","target":"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b","evidenceIds":["e2","e4"],"note":"The exception refers to the scope of the drilling-company disciplines of VLAREL art. 6, 7°, a), recorded in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Later than the start of the article: the present third sentence of VLAREM II art. 5.53.1.2 applies from 6 October 2024 (art. 17 of the Flemish government decree of 21 June 2024). The record also states the exclusions of VLAREL art. 6, 7°, a), and their wording is only archived from 1 January 2026, so that later date is used. The date of 1 January 2015 in the sentence belongs to the recognition duty, which had other wording before 6 October 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for art. 5.53.1.2 in the archived text (Codex Vlaanderen copy of 13 December 2026). The quoted VLAREL version ends on 31 December 2026, but the version from 1 January 2027 repeats the exclusions; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d

- inputSha256: `0efd0091ddf100941894a03468eaf56519ce88fdc14e61da406daeabb75ad258`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8b0742966925110d35627a22 (context), flemish-vlarem-ii-1995/p-e134a9e5c214bd1d237095e7 (cited), flemish-vlarem-ii-1995/p-7ee5286c659bd263c4a4e843 (cited), flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (context), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (cited), flemish-vlarem-ii-1995/p-c8eb700680193220d0870d35 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-e517171b6597abbe70e9f07e (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-d84b8e628dc600f92183834c (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-5db11d8d594b93ed784f2803 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d","kind":"obligation","title":"VLAREM II art. 5.53.3.2 § 1 (chapter 5.53, classified groundwater extractions, version from 6 October 2024): unless the environmental permit states otherwise, the measuring device of a groundwater extraction is a Woltman vane or screw meter, a dynamic turbine meter, an electromagnetic meter, an ultrasonic meter or a combined meter of these types in one housing","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e134a9e5c214bd1d237095e7","versionStart":"2024-10-06","quote":"ART. 5.53.3.2. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ee5286c659bd263c4a4e843","versionStart":"2024-10-06","quote":"§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:\n1° een vleugelradmeter of meter met schroef van het Woltman type;\n2° een dynamische turbinemeter;\n3° een elektromagnetische meter;\n4° een ultrasone meter;\n5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64c0d467e1dd4c0c24f6dcdb","versionStart":"2024-10-06","quote":"In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-d84b8e628dc600f92183834c","versionStart":"2024-10-06","quote":"2° paragraaf 2 wordt opgeheven."},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-2668b2eb6182126b0dd95070","quote":"9° indelingsrubriek 53.3 wordt vervangen door wat volgt:"},{"id":"e8","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."}],"actor":{"text":"Operator of a groundwater extraction classified under rubric 53 that must be fitted with a measuring device (art. 5.53.3.1).","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Uses as measuring device a Woltman-type vane or screw meter, a dynamic turbine meter, an electromagnetic meter, an ultrasonic meter, or a combined meter that combines these types in one housing.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to installations of rubric 53 of the classification list (chapter 5.53, art. 5.53.1.1 § 1) that must have a measuring device under art. 5.53.3.1: a groundwater extraction, unless it is operated only by a hand, foot or nose pump; by derogation from art. 5.53.3.1, drainages of subrubric 53.3 need no measuring device (art. 5.53.6.1/2.3).","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation or activity may provide otherwise.","evidenceIds":["e2"]},{"text":"No measuring device is required for a groundwater extraction operated only by a hand, foot or nose pump (art. 5.53.3.1).","evidenceIds":["e4"]},{"text":"By derogation from art. 5.53.3.1, the obligation to provide a measuring device does not apply to drainages of subrubric 53.3 of the classification list (art. 5.53.6.1/2.3, version from 6 October 2024; that exemption is stated on its own in lk-440f909f-6cb9-4470-8f39-052bc6265508).","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 6 October 2024; from that date art. 19 of the Flemish Government decree of 21 June 2024 inserted the permit clause in § 1 and repealed § 2.","evidenceIds":["e1","e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.3.2 and 5.53.3.3 in their versions from 6 October 2024 and arts. 5.53.1.1 and 5.53.3.1 in their versions from 26 November 2022 and art. 5.53.6.1/2.3 in its version from 6 October 2024, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text and permit conditions were not checked. Special rules for particular subrubrics (for example art. 5.53.6.2.4 on extractions pumping in several directions) are not stated.","Art. 5.53.3.2 § 2 is shown only as '...' in the archived VLAREM II copies; it was repealed by art. 19, 2° of the Flemish Government decree of 21 June 2024 (Codex version from 6 October 2024; the Belgian Official Gazette publication was not checked). The requirements on what every meter must measure and how it is installed (art. 5.53.3.3 § 2) are in lk-ad220bef-ecc8-4694-83ad-5763ff18a250.","LR5 improvement 2026-12-25: split from the compound record lk-5330707d-f3f9-4867-adaf-19901f1f3faf; this record states art. 5.53.3.2 § 1 (permitted meter types, with the permit exception). Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: added the art. 5.53.6.1/2.3 exemption of subrubric 53.3 drainages from the art. 5.53.3.1 measuring device to the scope condition and the exceptions. Recorded that § 2 was repealed by art. 19, 2° of the decree of 21 June 2024.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5330707d-f3f9-4867-adaf-19901f1f3faf","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.3.2 § 1 (meter types)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Later than the start of the article: VLAREM II art. 5.53.3.2 § 1, with the permit exception, applies in this wording from 6 October 2024 (art. 19 of the Flemish government decree of 21 June 2024). The record also relies on the exemption for drainages of subrubric 53.3 (art. 5.53.6.1/2.3, from 6 October 2024). The present description of that subrubric replaced the earlier one on 8 April 2025 (art. 55, 9°, of the same decree and the ministerial decree of 30 September 2024), so that later date is used. The earlier description was not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ad220bef-ecc8-4694-83ad-5763ff18a250

- inputSha256: `9709b7f9c006d507e9f0233c0ef4ab3f72383507328bb46d71a726fe3b25c9ad`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-f0d19b57d60b06f9c4398ba1 (context), flemish-vlarem-ii-1995/p-5829ddef002ea86939b960f7 (cited), flemish-vlarem-ii-1995/p-8b2349def96e30da584c932b (context), flemish-vlarem-ii-1995/p-380d3c87ca72fe574fc7b03a (cited), flemish-vlarem-ii-1995/p-15e1b946640b58900f7538e3 (context), flemish-vlarem-ii-1995/p-428476a844aaeede9f702335 (context), flemish-vlarem-ii-1995/p-c72543cbe603ddb9a990141e (cited), flemish-vlarem-ii-1995/p-68bbf34722ac16e9d3759fd5 (context), flemish-vlarem-ii-1995/p-c6ae632584b3dad89292cb6d (cited), flemish-vlarem-ii-1995/p-57d5ade63fb89a6a55777762 (context), flemish-vlarem-ii-1995/p-ea4f02aaa79d9a12b535ce6c (context), flemish-vlarem-ii-1995/p-64c0d467e1dd4c0c24f6dcdb (cited), flemish-vlarem-ii-1995/p-c8eb700680193220d0870d35 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad220bef-ecc8-4694-83ad-5763ff18a250","kind":"obligation","title":"VLAREM II art. 5.53.3.3 § 2 (chapter 5.53, classified groundwater extractions, version from 6 October 2024): every meter measures and totalises the volume of water flowing through, the total volume can easily be read on site, and the meter is placed and connected so that all water flowing through is measured","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5829ddef002ea86939b960f7","versionStart":"2024-10-06","quote":"ART. 5.53.3.3. (vanaf 2024-10-06)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-380d3c87ca72fe574fc7b03a","versionStart":"2024-10-06","quote":"§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist)."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c72543cbe603ddb9a990141e","versionStart":"2022-11-26","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c6ae632584b3dad89292cb6d","versionStart":"2022-11-26","quote":"De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-64c0d467e1dd4c0c24f6dcdb","versionStart":"2024-10-06","quote":"In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-2668b2eb6182126b0dd95070","quote":"9° indelingsrubriek 53.3 wordt vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."}],"actor":{"text":"Operator of a groundwater extraction classified under rubric 53 that must be fitted with a measuring device (art. 5.53.3.1).","evidenceIds":["e2","e3","e4","e5"]},"action":{"text":"Ensures that every meter measures and totalises the volume of water flowing through, that the total volume can easily be read at the place of measurement, and that the meter is placed and connected so that all water flowing through is measured, in particular where the measurement needs electricity.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to installations of rubric 53 of the classification list (chapter 5.53, art. 5.53.1.1 § 1) that must have a measuring device under art. 5.53.3.1: a groundwater extraction, unless it is operated only by a hand, foot or nose pump; by derogation from art. 5.53.3.1, drainages of subrubric 53.3 need no measuring device (art. 5.53.6.1/2.3).","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"No measuring device is required for a groundwater extraction operated only by a hand, foot or nose pump (art. 5.53.3.1).","evidenceIds":["e4"]},{"text":"By derogation from art. 5.53.3.1, the obligation to provide a measuring device does not apply to drainages of subrubric 53.3 of the classification list (art. 5.53.6.1/2.3, version from 6 October 2024; that exemption is stated on its own in lk-440f909f-6cb9-4470-8f39-052bc6265508).","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 6 October 2024.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.3.2 and 5.53.3.3 in their versions from 6 October 2024 and arts. 5.53.1.1 and 5.53.3.1 in their versions from 26 November 2022 and art. 5.53.6.1/2.3 in its version from 6 October 2024, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists the same open-ended versions. The authentic Belgian Official Gazette text and permit conditions were not checked. Special rules for particular subrubrics (for example art. 5.53.6.2.4 on extractions pumping in several directions) are not stated.","The last sentence of § 2 allows the supervising officials to seal the possibility of switching off, resetting or otherwise changing the indicated volume; it is a power of those officials and is not stated as a duty of the operator. Paragraph 2 contains no 'unless the permit states otherwise' clause of its own. The other paragraphs of art. 5.53.3.3 (technical file, safe reading, recalibration, removal and replacement, sealing, register) are not stated. The permitted meter types (art. 5.53.3.2 § 1) are in lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d.","LR5 improvement 2026-12-25: split from the compound record lk-5330707d-f3f9-4867-adaf-19901f1f3faf; this record states art. 5.53.3.3 § 2 (measurement, totalisation and on-site reading). Quotations re-checked against the archived text.","LR5 improvement 2026-12-25: added the art. 5.53.6.1/2.3 exemption of subrubric 53.3 drainages from the art. 5.53.3.1 measuring device to the scope condition and the exceptions.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5330707d-f3f9-4867-adaf-19901f1f3faf","evidenceIds":["e2"],"note":"Atomic successor: art. 5.53.3.3 § 2 (meter function)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Later than the start of the article: VLAREM II art. 5.53.3.3 is archived in its version from 6 October 2024. Art. 20 of the Flemish government decree of 21 June 2024, which made that version, did not change § 2, so § 2 may be older. The record also relies on the exemption for drainages of subrubric 53.3 (art. 5.53.6.1/2.3, from 6 October 2024). The present description of that subrubric replaced the earlier one on 8 April 2025 (art. 55, 9°, of the same decree and the ministerial decree of 30 September 2024), so that later date is used. The earlier description was not compared."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7

- inputSha256: `348f00326e4266364779973273ca847d6831170d03d498d3be0af95c233783c2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-94e8e348bad6d85577a83d8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-10361296d71c4248d336d390 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-cbf02fd1940ababf20d76b1f (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): tapping points for dewatering water made available for useful use are provided at safely reachable places","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"Er wordt in aftappunten voorzien op veilig bereikbare plaatsen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"Er wordt in aftappunten voorzien op veilig bereikbare plaatsen."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-10361296d71c4248d336d390","versionStart":"2025-04-08","quote":"wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded passively and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"Provides the tapping points (aftappunten) at safely reachable places.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","The text does not define a safely reachable place.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3. Art. 24 of the Flemish government decree of 21 June 2024 replaced subsection 5.53.6.1, and the ministerial decree of 30 September 2024 set the start at 8 April 2025. Neither § 3 nor arts. 62 to 69 of the decree delay this rule for dewaterings that were already running."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a96696bd-f5d5-4be0-b5e6-263461c07651

- inputSha256: `2a58f16b0005bce9dcc51ed68649dc82f17c106a267504937e64dda819d39410`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-94e8e348bad6d85577a83d8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-10361296d71c4248d336d390 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-cbf02fd1940ababf20d76b1f (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a96696bd-f5d5-4be0-b5e6-263461c07651","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): the hours at which dewatering water is made available are clearly displayed at the tapping point","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-10361296d71c4248d336d390","versionStart":"2025-04-08","quote":"wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded passively and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"Clearly displays at the tapping point the hours at which dewatering water is made available.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","The display duty is not limited to tapping into motor vehicles; the motor-vehicle hours are a separate rule.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3. Art. 24 of the Flemish government decree of 21 June 2024 replaced subsection 5.53.6.1, and the ministerial decree of 30 September 2024 set the start at 8 April 2025. Neither § 3 nor arts. 62 to 69 of the decree delay this rule for dewaterings that were already running."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a

- inputSha256: `45e8a52e6848a49a737298f1a12ede5c6eb991087dd3186543b07eb2e96ba9a3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-94e8e348bad6d85577a83d8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-10361296d71c4248d336d390 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-cbf02fd1940ababf20d76b1f (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): the operator provides clear signage at each tapping point that the water is not intended for human consumption, unless the provisions of the Flemish government decree of 13 December 2002 on the quality and supply of water intended for human consumption are complied with; the legal effect of that reference is unresolved","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-10361296d71c4248d336d390","versionStart":"2025-04-08","quote":"wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use.","evidenceIds":["e1","e4"]},"action":{"text":"Provides clear signage at each tapping point that the water is not intended for human consumption.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]}],"exceptions":[{"text":"Unless the provisions of the Flemish government decree of 13 December 2002 on the quality and supply of water intended for human consumption are complied with (status of that decree and effect of the reference unresolved; see limitations).","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","The exception names the Flemish government decree of 13 December 2002 by date and title; the archived amending decree of 21 June 2024 (flemish-vlarem-ii-water-amendment-decree-2024-06-21) reproduces that reference. The decree of 13 December 2002 and any later decree on water intended for human consumption are not archived, so whether the 2002 decree is still in force, was repealed or replaced, and how the reference now reads, is UNKNOWN. The non-binding report to the Flemish Government in the same 2024 file mentions, in another context, a Flemish government decree of 20 January 2023 on the quality, quantity and supply of water intended for human consumption; that is not evidence of a repeal. Until this is resolved from archived binding text the exception must not be treated as a verified exemption from the signage duty, and nothing here substitutes another decree.","Art. 5.53.6.1.3 § 3 does not itself allow dewatering water to be supplied for human consumption; it only sets when the signage is required.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3. Art. 24 of the Flemish government decree of 21 June 2024 replaced subsection 5.53.6.1, and the ministerial decree of 30 September 2024 set the start at 8 April 2025. Neither § 3 nor arts. 62 to 69 of the decree delay this rule for dewaterings that were already running. The date covers the signage duty; whether the decree of 13 December 2002 named in the exception is still in force is not known from the archive."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9a945029-d0c0-492b-9cdc-98163e29487b

- inputSha256: `c139a70a9e4606d39e2dfe6ff81386af9b7135d3032c759f6ba17bace5197905`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-94e8e348bad6d85577a83d8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-10361296d71c4248d336d390 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-cbf02fd1940ababf20d76b1f (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a945029-d0c0-492b-9cdc-98163e29487b","kind":"prohibition","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): when a motor vehicle is used to transport dewatering water, no tapping takes place before 7:00, after 19:00, or on Sundays and public holidays, unless the environmental permit states otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-10361296d71c4248d336d390","versionStart":"2025-04-08","quote":"wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded passively and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"Does not tap dewatering water before 7:00, after 19:00, or on Sundays and public holidays when a motor vehicle transports it.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]},{"text":"A motor vehicle is used to transport the dewatering water.","evidenceIds":["e4"]}],"exceptions":[{"text":"Unless the environmental permit for the operation of the classified installation or activity states otherwise; this permit proviso belongs to the tapping-hours rule only.","evidenceIds":["e4"]}],"timing":[{"text":"No tapping before 7:00 or after 19:00, and none on Sundays and public holidays.","evidenceIds":["e4"]},{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","Which days count as public holidays is not defined in the article.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3. Art. 24 of the Flemish government decree of 21 June 2024 replaced subsection 5.53.6.1, and the ministerial decree of 30 September 2024 set the start at 8 April 2025. Neither § 3 nor arts. 62 to 69 of the decree delay this rule for dewaterings that were already running."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba

- inputSha256: `a1eae8e0434386a0d7f75af4ed60af64e86d1803c6955e1733f4f0907012a792`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-94e8e348bad6d85577a83d8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-10361296d71c4248d336d390 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-cbf02fd1940ababf20d76b1f (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba","kind":"obligation","title":"VLAREM II art. 5.53.6.1.3 § 3 (subrubric 53.2 dewatering, version from 8 April 2025): when making dewatering water available, the operator takes all possible measures to prevent additional nuisance","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen."},{"id":"e6","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-10361296d71c4248d336d390","versionStart":"2025-04-08","quote":"wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:"},{"id":"e7","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use.","evidenceIds":["e1","e4"]},"action":{"text":"Takes all possible measures to prevent additional nuisance (bijkomende hinder) when making dewatering water available.","evidenceIds":["e4"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities.","evidenceIds":["e1"]},{"text":"The operator makes dewatering water available (bij het beschikbaar stellen van bemalingswater).","evidenceIds":["e4"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e5"]}],"limitations":["Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","The text does not say which measures are required or what counts as additional nuisance.","The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3. Art. 24 of the Flemish government decree of 21 June 2024 replaced subsection 5.53.6.1, and the ministerial decree of 30 September 2024 set the start at 8 April 2025. Neither § 3 nor arts. 62 to 69 of the decree delay this rule for dewaterings that were already running."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-43408afd-584e-4eac-81bd-cc1ace4fd191

- inputSha256: `c80bbe835d3263eda890d17b7a80c2f571320741cf351f11790a2dfd624d6d65`
- dependencyDigests: `{"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9": "7e11820edcdba2b7b78c91b19b5355b5d769bf91486316c1e23ebf582cc47f8e"}`
- passages: flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (context), flemish-vlarem-ii-1995/p-4159ba1181a172f86de7bf39 (context), flemish-vlarem-ii-1995/p-1c2759759b4315dd5594c710 (cited), flemish-vlarem-ii-1995/p-2cafc00278df0126aa3c5101 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fafb7cc88e7cb4bb49033ec8 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-189d62bb323299464c6216da (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-883da8326431dfea955dddd4 (context), flemish-vlarem-ii-1995/p-fb9904cf6cac8210dfd71c00 (context), flemish-vlarem-ii-1995/p-086976b085a6314103af797c (cited), flemish-vlarem-ii-1995/p-2d44f5903010f804aab1e814 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-a89e4be656c84cdff0289b4f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2ef432f0721bdec21c046588 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-51e15e1bc7bad57c3a8bb6c2 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-94e8e348bad6d85577a83d8b (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-10361296d71c4248d336d390 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-cbf02fd1940ababf20d76b1f (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-29bbad36c11baa6c20d044f3 (context), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-2668b2eb6182126b0dd95070 (cited), flemish-vlarem-ii-water-amendment-decree-2024-06-21/p-dce52fb2da8241181835cde1 (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-e37f9dc2f47b859f328695fb (context), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-ad42f094a977d869041f4ce8 (cited), flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30/p-f39a341ae24ee37e217d2396 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43408afd-584e-4eac-81bd-cc1ace4fd191","kind":"prohibition","title":"VLAREM II art. 5.53.6.1.3 § 3, first sentence (subrubric 53.2 dewatering, version from 8 April 2025): unless the environmental permit states otherwise, the part of the dewatering water that is not returned underground may be put to useful use, except the water from dewatering filters or extraction points lying wholly or partly on, or less than 20 m from, a parcel that meets at least one of four conditions: 1° it belongs to risk land (risicogrond) under the Soil Decree of 27 October 2006, unless a decree soil investigation under the VLAREBO decision of 14 December 2007 was carried out for the risk activity concerned; 2° a decree soil investigation under that VLAREBO decision was carried out for it; 3° a damage incident (schadegeval) as referred to in the VLAREBO decision of 27 October 2006 occurred on it; 4° the government has set conditions or restrictive measures on groundwater use for at least part of it because of the suspected or proven presence of pollutants","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c2759759b4315dd5594c710","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-189d62bb323299464c6216da","versionStart":"2025-04-08","quote":"ART 5.53.6.1.3. (vanaf 2025-04-08)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-086976b085a6314103af797c","versionStart":"2025-04-08","quote":"1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;\n2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;\n3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;\n4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2ef432f0721bdec21c046588","versionStart":"2025-04-08","quote":"§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:"},{"id":"e8","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-10361296d71c4248d336d390","versionStart":"2025-04-08","quote":"wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:"},{"id":"e9","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-2668b2eb6182126b0dd95070","quote":"8° indelingsrubriek 53.2 wordt vervangen door wat volgt:"},{"id":"e10","sourceId":"flemish-vlarem-ii-water-amendment-decree-2024-06-21","passageId":"p-2668b2eb6182126b0dd95070","quote":"bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m3 bemalingswater per jaar:"},{"id":"e11","sourceId":"flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30","passageId":"p-ad42f094a977d869041f4ce8","quote":"Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025."}],"actor":{"text":"The operator (exploitant) of a dewatering activity of subrubric 53.2 that makes dewatering water available for useful use. The sentence is worded impersonally and does not name the person.","evidenceIds":["e1","e4"]},"action":{"text":"May put the part of the dewatering water not returned underground to useful use; does not put to useful use the water from dewatering filters or extraction points wholly or partly on, or less than 20 m from, a parcel meeting at least one of conditions 1° to 4°.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities. Rubric 53.2 (annex 1, version from 3 November 2026) includes returning dewatering water underground and useful use up to at most 5000 m³ of dewatering water a year.","evidenceIds":["e1","e7"]},{"text":"The parcel meets at least one of the four conditions (minstens een van de volgende voorwaarden): 1° risk land under the Soil Decree of 27 October 2006 without a decree soil investigation for the risk activity concerned; 2° a decree soil investigation under the VLAREBO decision of 14 December 2007 was carried out for the parcel; 3° a damage incident as referred to in the VLAREBO decision of 27 October 2006 occurred on the parcel; 4° government conditions or restrictive measures on groundwater use apply to at least part of the parcel because of suspected or proven pollutants.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Unless the environmental permit for the operation of the classified installation or activity states otherwise.","evidenceIds":["e4"]},{"text":"The proviso in 1° (a decree soil investigation was carried out for the risk activity concerned) applies to condition 1° only; condition 2° separately covers a parcel for which a decree soil investigation was carried out.","evidenceIds":["e5"]}],"timing":[{"text":"Article version from 8 April 2025, unchanged in the Codex consolidation of 13 December 2026.","evidenceIds":["e2","e3","e6"]}],"quantities":[{"text":"Exclusion distance: filters or extraction points wholly or partly on the parcel, or at a distance of less than 20 m from it (minder dan 20 meter).","evidenceIds":["e4"]},{"text":"Rubric 53.2 includes useful use up to at most 5000 m³ of dewatering water a year.","evidenceIds":["e7"]}],"limitations":["Scope: subsection 5.53.6.1 applies to the activities of subrubric 53.2 of the classification list (art. 5.53.6.1.1): dewatering technically necessary for works or for laying utilities. The full rubric 53.2 and its classes are stated in lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9. § 3 itself sets no volume limit; whether useful use above 5000 m³ a year falls under another rubric or needs another permit was not researched.","Currency: art. 5.53.6.1.3 is printed in its version from 8 April 2025 in the archived VLAREM II copy and in the dated Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13), which lists it with no end date and holds the same § 3 wording. The Belgian Official Gazette text was not read.","Useful use is step 2 of the dewatering cascade of § 1 (lk-9d8be6a5-4ff2-48ff-8e38-73e17d046b1c). The other rules of § 3 are stated in their own records: useful use and its soil-parcel exclusion in lk-43408afd-584e-4eac-81bd-cc1ace4fd191, tapping-point signage in lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, nuisance measures in lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, safely reachable tapping points in lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, displayed hours in lk-a96696bd-f5d5-4be0-b5e6-263461c07651 and motor-vehicle tapping hours in lk-9a945029-d0c0-492b-9cdc-98163e29487b. §§ 1, 2, 4 and 5 of the article are in other records.","The Soil Decree, the VLAREBO decisions and the government measures referred to in 1° to 4° were not read; what counts as risk land, a decree soil investigation or a damage incident follows from those texts. The soil status of a parcel comes from the soil registers, which Flie does not hold; Flie must not infer it.","LR5 improvement 2026-12-25: split from the compound record lk-98170aa2-3ec1-4caa-988e-5c9479d78173, which stated all of art. 5.53.6.1.3 § 3 in one record; this record states one rule of § 3 with its own exception. The original keeps its text and history.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of further conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-98170aa2-3ec1-4caa-988e-5c9479d78173","evidenceIds":["e1","e4","e5"],"note":"Atomic successor of the compound original, from the same archived text of art. 5.53.6.1.3 § 3."},{"type":"DEPENDS_ON","target":"lk-46f3dd8f-b598-4fd2-b3b3-5a151f870de9","evidenceIds":["e1","e7"],"note":"Art. 5.53.6.1.1 limits the subsection to activities of subrubric 53.2, whose classification is stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.1.1 and 5.53.6.1.3. Art. 24 of the Flemish government decree of 21 June 2024 replaced subsection 5.53.6.1, and the ministerial decree of 30 September 2024 set the start at 8 April 2025. Neither § 3 nor arts. 62 to 69 of the decree delay this rule for dewaterings that were already running. The record also quotes the description of subrubric 53.2 in the annex version from 3 November 2026; art. 55, 8°, of the same decree gave it that wording from 8 April 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the article in the archived text (Codex Vlaanderen copy of 13 December 2026). The quoted version of rubric 53 ends on 25 September 2027, but the archived version from 26 September 2027 repeats the quoted description; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005

- inputSha256: `8b19be208f733e53fce715700cc2bba182befd9acb1fcdfd75647313a8608adb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c7c14940e11209a1d52d2c93 (context), flemish-vlarem-ii-1995/p-156ccb088070e1dec37d9399 (cited), flemish-vlarem-ii-1995/p-74a4d3aa84c8c915f402644f (cited), flemish-environment-technical-update-decree-2011-12-23/p-7dbbf3ce0b9ecd5981b701fa (context), flemish-environment-technical-update-decree-2011-12-23/p-d26e332471a13b3e609ea527 (cited), flemish-environment-technical-update-decree-2011-12-23/p-b9850c6b2f1505754dca29ac (context), flemish-vlarem-ii-1995/p-9712dddff44da31f9cc06d2d (context), flemish-vlarem-ii-1995/p-52e8f9b1f51905cb82839580 (context), flemish-vlarem-ii-1995/p-223f92eec0889199f51e2058 (cited), flemish-vlarem-ii-1995/p-105ccf5a9f4bcbc61cf2fc22 (context), flemish-environment-technical-update-decree-2011-12-23/p-676623b7f59de7d5d80b858d (context), flemish-environment-technical-update-decree-2011-12-23/p-c3190040416b4cb471f558b9 (cited), flemish-environment-technical-update-decree-2011-12-23/p-1fec5c9094d16f7642193c1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005","kind":"obligation","title":"VLAREM II art. 5.53.6.2.8: stop groundwater extraction for aquifer thermal energy storage if reinjection is impossible","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-156ccb088070e1dec37d9399","versionStart":"2012-03-31","quote":"Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet."},{"id":"e2","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-d26e332471a13b3e609ea527","versionStart":"2012-03-31","quote":"Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-74a4d3aa84c8c915f402644f","versionStart":"2012-03-31","quote":"Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in deze onderafdeling, vanaf 1 januari 2015."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-223f92eec0889199f51e2058","quote":"[Onderafdeling 5.53.6.2. (ing. BVR 19 januari 1999] [Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen (verv. BVR 23 december 2011, art. 137, I: 31 maart 2012)]"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-156ccb088070e1dec37d9399","versionStart":"2012-03-31","quote":"ART. 5.53.6.2.8. (vanaf 2012-03-31)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-74a4d3aa84c8c915f402644f","versionStart":"2012-03-31","quote":"ART. 5.53.6.2.10. (vanaf 2012-03-31)"},{"id":"e8","sourceId":"flemish-environment-technical-update-decree-2011-12-23","passageId":"p-c3190040416b4cb471f558b9","versionStart":"2012-03-31","quote":"Art. 5.53.6.2.8. Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet."}],"actor":{"text":"Operator of groundwater extraction for thermal energy storage in aquifers, including reinjection, within subsection 5.53.6.2.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Stop pumping groundwater.","evidenceIds":["e1"]},"conditions":[{"text":"Extraction is within subsection 5.53.6.2 for thermal energy storage in aquifers, including reinjection.","evidenceIds":["e2","e5"]},{"text":"Reinjection of the extracted groundwater is impossible, even temporarily.","evidenceIds":["e1"]}],"timing":[{"text":"For installations permitted before 1 January 2012, the subsection's obligations applied from 1 January 2015.","evidenceIds":["e3"]}],"limitations":["Article 137 of the decree of 23 December 2011 explicitly gives subsection 5.53.6.2 the thermal-energy-storage scope. Article 5.53.6.2.8 and transitional article 5.53.6.2.10 are present in the dated 10 December 2026 consolidation. The decree of 21 June 2024 amends neighbouring articles 5.53.6.2.1–.3, .5–.7 and .9, not .8 or .10; its relevant changes apply from 8 April 2025.","Negative scenario: ordinary construction dewatering under subrubric 53.2 is not this aquifer thermal energy storage duty. No assertion about its separate reinjection or discharge obligations. Specific permit terms must be checked; no executable rule.","LR5 improvement 2026-12-25: the scope quotation of art. 5.53.6.1.1 (subrubric 53.2, ordinary dewatering for works) was removed as evidence because it concerns another subsection; the scope now rests on the heading of subsection 5.53.6.2 in the archived VLAREM II ('Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen', replaced by art. 137 of the decree of 23 December 2011 from 31 March 2012) and on that art. 137."],"authorityType":"LEGISLATION","applicability":{"status":"VERIFIED","jurisdiction":"BE-VLG","actors":["Operator of aquifer thermal energy storage groundwater extraction"],"activities":["Thermal energy storage in aquifers, including reinjection"],"evidenceIds":["e1","e2","e5"],"limits":"Ordinary construction dewatering is regulated in separate subsection 5.53.6.1 under subrubric 53.2. Installation classification and individual permits still require verification."},"coverage":{"context":{"status":"PARTIAL","justification":"Amending act scope, separate dewatering subsection, transitional article and dated consolidated text read; full annex classification and permit conditions not assessed.","passageIds":["p-d26e332471a13b3e609ea527","p-156ccb088070e1dec37d9399","p-74a4d3aa84c8c915f402644f","p-284b0a5087c1acc8ee9a0d63","p-254961fb413c4461ed2d8e4b","p-63b61baedf5dbccb89b483dc"]}},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-03-31","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"],"note":"Start of the archived versions of VLAREM II arts. 5.53.6.2.8 and 5.53.6.2.10, inserted by art. 137 of the Flemish government decree of 23 December 2011. For installations permitted before 1 January 2012 the duty started only on 1 January 2015 (art. 5.53.6.2.10); that later start has passed, so the duty now covers them too. The Flemish government decree of 21 June 2024 did not change these two articles."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c

- inputSha256: `b3bea653cbd4c4b103d4ef4b606465f2f0c62155caee8bcb6e498c9e797d5f78`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-481470b23c2c3003af4328e0 (context), flemish-vlarem-ii-1995/p-d552c45d03d3b6d875316c0a (cited), flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (context), flemish-vlarem-ii-1995/p-149e0225adb13bd1ac71d973 (context), flemish-vlarem-ii-1995/p-e441ea997c66d07e30e989d8 (cited), flemish-vlarem-ii-1995/p-7bbafd93063866bf37a58586 (context), flemish-vlarem-ii-1995/p-8338d6c5bf7e885f921630eb (context), flemish-vlarem-ii-1995/p-6a66051fed10cef1619dca2e (cited), flemish-vlarem-ii-1995/p-f6bdfd88eced5cdfa1908858 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b71f7b37dbcf6dd2d5f21a8f (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-782ce479f1ad7ea19f0ab8f4 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-e7fb8ed43c6d5f0885c7a6f8 (context), flemish-vlarem-ii-1995/p-0d99a9b0ea761f5340d79af9 (context), flemish-vlarem-ii-1995/p-9e36bb5ba682e445a3b4b41e (cited), flemish-vlarem-ii-1995/p-dd581538131ff379102787c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c","kind":"obligation","title":"VLAREM II art. 5.9.8.3, § 3 (chapter 5.9, animal installations of sub-rubrics 9.1 to 9.9 and attached manure stores of sub-rubric 28.2): the animal manure produced is disposed of in an ecologically responsible way in accordance with the decree of 22 December 2006 on the protection of water against nitrate pollution from agricultural sources and its implementing decrees","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d552c45d03d3b6d875316c0a","versionStart":"2009-03-01","quote":"§ 3. De geproduceerde dierlijke mest dient overeenkomstig het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen en zijn uitvoeringsbesluiten afgezet op een ecologisch verantwoorde wijze."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e441ea997c66d07e30e989d8","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6a66051fed10cef1619dca2e","quote":"HOOFDSTUK 5.9. DIEREN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-782ce479f1ad7ea19f0ab8f4","quote":"5.9.8.3. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9e36bb5ba682e445a3b4b41e","versionStart":"2009-03-01","quote":"ART. 5.9.8.3. (vanaf 2009-03-01)"}],"actor":{"text":"Operator of an installation within chapter 5.9 of VLAREM II (art. 5.9.1.1); § 3 is worded passively and names no addressee.","evidenceIds":["e1","e2"]},"action":{"text":"Disposes of the animal manure produced in an ecologically responsible way, in accordance with the decree of 22 December 2006 on the protection of water against nitrate pollution from agricultural sources and its implementing decrees.","evidenceIds":["e1"]},"conditions":[{"text":"Installation within chapter 5.9 (animals) of VLAREM II: installations of sub-rubrics 9.1 to 9.9 of the classification list and the animal-manure stores of sub-rubric 28.2 attached to them (art. 5.9.1.1).","evidenceIds":["e2","e3"]}],"timing":[{"text":"Art. 5.9.8.3 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); art. 5.9.1.1 in the version from 26 November 2022.","evidenceIds":["e5","e4","e2"]}],"limitations":["The substantive disposal rules are those of the decree of 22 December 2006 and its implementing decrees, which are not archived here; what ecologically responsible disposal requires under them remains UNKNOWN. Art. 5.9.8.3, § 1 (spreading or storage within the installation outside the storage spaces) is a separate rule; § 2 is shown only as '...' in the archived text.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts, the permit and the wording of the sub-rubrics of the classification list were not read.","LR5 improvement 2026-12-25: the article, the scope of chapter 5.9 (art. 5.9.1.1) and the dated version check were added, the actor was limited to installations within that chapter, and the decree referred to is marked as not archived.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-26","evidenceIds":["e2","e5","e1","e4"],"note":"Latest start among the quoted parts: the scope of chapter 5.9 in art. 5.9.1.1 of VLAREM II is archived in the version from 26 November 2022. Art. 5.9.8.3, § 3, itself starts on 1 March 2009. The one-year period that art. 5.9.10.1 gave existing stables and manure stores ran from the entry into force of VLAREM II and has long passed. The rules of the decree of 22 December 2006 on manure have their own dates, which are not covered here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20

- inputSha256: `75a89c26a5658502572896a517d5f08f4909329173193488094d83994f056c2c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-708dcd5c53bb0456b9209ea1 (context), flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (cited), flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20","kind":"obligation","title":"VLAREM II art. 6.5.1.4 (chapter 6.5, private heating-oil storage installations with a tank of less than 5,000 kg serving the heating of property mainly used as a dwelling, version from 1 March 2009): all openings and connections of the tank are placed above the maximum level of the stored fuel, except for above-ground tanks serving heating installations without suction, such as stoves; art. 6.5.7.1 disapplies the chapter's construction and installation rules to tanks first filled before 1 August 1995, but not to a replacement tank","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de5ce5db15598241ea54e7e","versionStart":"2009-03-01","quote":"Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.\nOnverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de5ce5db15598241ea54e7e","versionStart":"2009-03-01","quote":"ART. 6.5.1.4. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Person who places or keeps the tank of a private heating-oil storage installation within chapter 6.5 (inferred: the sentence is worded passively, 'dienen geplaatst', and does not name the person).","evidenceIds":["e1","e2"]},"action":{"text":"Places all openings and connections of the tank above the maximum level of the stored fuel.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank has a content of less than 5,000 kg; the storage installation is the whole of fixed tanks, overfill system, pipes, any bund and leak detection system and all accessories up to the combustion installation, serving the heating of an immovable property mainly used as a dwelling (art. 6.5.1.1).","evidenceIds":["e2"]}],"exceptions":[{"text":"Above-ground tanks serving heating installations without suction, such as stoves.","evidenceIds":["e1"]},{"text":"Existing tanks, that is tanks first filled before 1 August 1995: without prejudice to the other provisions of the chapter, its provisions on prohibition and distance rules and on construction and installation methods do not apply to them (art. 6.5.7.1). The placement of openings and connections reads as such a provision, but the article does not list the provisions concerned.","evidenceIds":["e3"]},{"text":"A tank that replaces an existing tank must meet the provisions of the chapter, except the prohibition and distance rules (art. 6.5.7.1, third subparagraph).","evidenceIds":["e4"]}],"timing":[{"text":"Art. 6.5.1.4 is archived in its version from 1 March 2009.","evidenceIds":["e5"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.5.1.4 in its version from 1 March 2009 and arts. 6.5.1.1 and 6.5.7.1 in their versions from 1 January 2025, all without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 lists them in the same open-ended versions and shows art. 6.5.1.4 with the same wording. The authentic Belgian Official Gazette text was not checked.","Tanks outside the art. 6.5.1.1 scope, such as a company's fuel tank that does not serve the heating of a dwelling, are not governed by this article; their rules were not read here. Art. 6.5.1.1 requires these installations to be built and placed according to annex 5.17.2; annex 5.17.2, point 1 (version from 1 January 2025) contains the same placement rule for private heating-oil tanks of less than 5000 kg, stated in lk-e0d5a197-ac7d-4e7d-8423-5c3706e453b5.","LR5 improvement 2026-12-25: article number, version, the chapter 6.5 scope (art. 6.5.1.1) and the rule for existing and replacement tanks (art. 6.5.7.1) added with quotations; the actor is marked as inferred.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e3","e6","e7"],"note":"Latest start among the quoted parts: arts. 6.5.1.1 (scope of chapter 6.5) and 6.5.7.1 (existing tanks) of VLAREM II are archived in versions from 1 January 2025, the day the Flemish government decree of 6 September 2024 that changed them entered into force (art. 72). Art. 6.5.1.4 itself is archived from 1 March 2009, so the rule probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21

- inputSha256: `d79956b017107bd73f0be8c30401e2a1227b1f73ecb9890642d3b4b0f211eaea`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8de5ce5db15598241ea54e7e (context), flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (cited), flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-64355c1237098c156a1d4786 (context), flemish-vlarem-ii-1995/p-193d6f52d441ab3732c3f8d4 (cited), flemish-vlarem-ii-1995/p-a9d07c8c51cab214f2b9eaf6 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21","kind":"threshold","title":"VLAREM II art. 6.5.3.2 (chapter 6.5, private heating-oil storage installations with a tank under 5,000 kg serving a building used mainly as a dwelling; section 6.5.3, underground tanks; version from 1 March 2009): the backfill around the tank is inert material that does not risk damaging or attacking the tank, its coating or the pit, with particular attention to possible corrosion of metal tanks, and is sufficiently permeable to the fuel: at most 15 % of the dry mass of the sieve sample passes a 1.25 mm mesh sieve","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8d1f4c179641346b27c22a1","versionStart":"2009-03-01","quote":"De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-193d6f52d441ab3732c3f8d4","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Whoever backfills around an underground tank of a private heating-oil storage installation within chapter 6.5 (section 6.5.3); the article is worded impersonally and names no addressee.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Use inert, non-damaging, fuel-permeable backfill and pay particular attention to corrosion for metal tanks.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose heating-oil tank holds less than 5,000 kg, serving the heating of a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e2","e3"]},{"text":"Art. 6.5.3.2 is in section 6.5.3, provisions for storage installations with underground tanks.","evidenceIds":["e4"]}],"exceptions":[{"text":"Existing tanks, i.e. tanks first filled before 1 August 1995: without prejudice to the chapter's other provisions, its prohibition and/or distance rules and its construction and installation methods do not apply to them; a tank that replaces an existing tank must meet the chapter's rules except the prohibition and/or distance rules (art. 6.5.7.1, stated in lk-48513488-4ec0-419b-862a-f3289e0ec0b7).","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"No more than 15% of dry sample mass passes a sieve with 1.25 mm mesh.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 6.5.3.2 in its version from 1 March 2009, and arts. 6.5.1.1 and 6.5.7.1 in their versions from 1 January 2025, all without end date; the section heading carries no version date. The authentic Belgian Official Gazette text, the codes of good practice and annex 5.17.2 referred to in art. 6.5.1.1 were not checked. The text does not say expressly whether the backfill rule counts as an 'installatiewijze' within the art. 6.5.7.1 exemption; that classification is left open.","LR5 improvement 2026-12-25: the chapter 6.5 scope (art. 6.5.1.1: private installations, tank under 5,000 kg, building used mainly as a dwelling) and the section 6.5.3 limitation to underground tanks were added to the title, actor and conditions, and the existing-tank exemption of art. 6.5.7.1 was added as an exception, with quotations.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of other conditions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e2","e5","e8","e9"],"note":"Latest start among the quoted parts: arts. 6.5.1.1 (scope of chapter 6.5) and 6.5.7.1 (existing tanks) of VLAREM II are archived in versions from 1 January 2025, the day the Flemish government decree of 6 September 2024 that changed them entered into force (art. 72). Art. 6.5.3.2 itself is archived from 1 March 2009, so the rule probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d72ab8a6-af57-4589-a25f-d358a7c49b22

- inputSha256: `83ee284a0e510124b752af1049c4e9b3b89d02de4531e64c956d06c6e6cae750`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8d1f4c179641346b27c22a1 (context), flemish-vlarem-ii-1995/p-d72ab8a6af570589a25fd358 (cited), flemish-vlarem-ii-1995/p-2004d9b3c754b0decca56af1 (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-d947a77fef4f29dffe75fa28 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2017aed61506e6027dc736dd (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-1d30507da1cb9fc087cb820c (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (context), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (cited), flemish-vlarem-ii-1995/p-57f9242f2f2c88889da5e59f (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-a75eb364186f783cfa3ba105 (context), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9277940993c007a797e02c9a (cited), flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06/p-9c6e9421f3b3d5a7d74a6f7e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d72ab8a6-af57-4589-a25f-d358a7c49b22","kind":"threshold","title":"VLAREM II art. 6.5.3.3, first paragraph (chapter 6.5, private heating-oil storage installations whose tank holds less than 5,000 kg; section 6.5.3, installations with underground tanks): the tank lies at least 1 m from the boundaries of third-party plots and more than 0.75 m from underground constructions not belonging to the storage installation, and tanks are at least 0.50 m apart","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d72ab8a6af570589a25fd358","versionStart":"2009-03-01","quote":"De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2017aed61506e6027dc736dd","quote":"6.5.3.3. (01/03/2009 - ...)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d72ab8a6af570589a25fd358","versionStart":"2009-03-01","quote":"ART. 6.5.3.3. (vanaf 2009-03-01)"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c947bf759a4d40ece351b1a","versionStart":"2025-01-01","quote":"Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"ART. 6.5.1.1. (vanaf 2025-01-01)"},{"id":"e11","sourceId":"flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06","passageId":"p-9277940993c007a797e02c9a","versionStart":"2025-01-01","quote":"Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024."}],"actor":{"text":"Whoever places a private heating-oil storage installation with an underground tank under chapter 6.5 (art. 6.5.1.1); the article names no addressee, and the installation is placed under the supervision of a recognised technician or an environmental expert in the discipline of containers for gases or dangerous substances (art. 6.5.4.1).","evidenceIds":["e1","e2","e3","e9"]},"action":{"text":"Places the tank so that it keeps the prescribed distances from the boundaries of third-party plots, from underground constructions that do not belong to the storage installation and from other tanks.","evidenceIds":["e1"]},"conditions":[{"text":"Private storage installation whose heating-oil tank holds less than 5,000 kg, serving the heating of an immovable property used mainly as a dwelling (art. 6.5.1.1), with an underground tank (section 6.5.3).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Existing tanks, meaning tanks first filled before 1 August 1995: the provisions of chapter 6.5 on ban and/or distance rules do not apply to them. A tank that replaces an existing tank must meet the chapter except for the ban and/or distance rules, so these distances do not apply to it either (art. 6.5.7.1).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Art. 6.5.3.3 in the version from 1 March 2009, listed with no end date in the Codex copy of 13 December 2026 (01/03/2009 - ...); arts. 6.5.1.1, 6.5.4.1 and 6.5.7.1 in the version from 1 January 2025.","evidenceIds":["e5","e4","e10","e6","e9"]}],"quantities":[{"text":"At least 1 m to third-party property boundaries; more than 0.75 m to unrelated underground structures; at least 0.50 m between tanks.","evidenceIds":["e1"]}],"limitations":["Tanks outside chapter 6.5 (art. 6.5.1.1), such as fuel storage that does not serve the heating of a building used mainly as a dwelling, fall under other provisions that are not covered here. The second paragraph of art. 6.5.3.3 (contents of the pit, pipes through its walls, free space around tanks of more than 2,000 litres) is not stated in this record.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995) and the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13); the Official Gazette texts, annex 5.17.2 and the codes of good practice were not read.","LR5 improvement 2026-12-25: the scope article 6.5.1.1, the section heading on underground tanks, the supervised placement (art. 6.5.4.1), the existing-tank exception (art. 6.5.7.1) and the dated version check were added; the title and actor no longer state a rule for any fuel tank.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10","e2","e6","e11"],"note":"Latest start among the quoted parts: arts. 6.5.1.1 (scope of chapter 6.5) and 6.5.7.1 (existing tanks) of VLAREM II are archived in versions from 1 January 2025, the day the Flemish government decree of 6 September 2024 that changed them entered into force (art. 72). Art. 6.5.3.3 itself is archived from 1 March 2009, and art. 6.5.4.1 from 1 January 2025, so the distances probably applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-ada0f334b0bfda3e43f2c72b (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 8. Geen enkele bedrijfsbewerking mag worden uitgevoerd zo de installatie niet in volmaakte staat van werking is.
```

### flemish-vlarem-ii-1995 p-1d79e3cfab5097dc64ab6660 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§9. Het is verboden op hetzelfde moment een lpg-houder en een gasoliehouder of benzinehouder van hetzelfde bevoorradingsstation te vullen.
```

### flemish-vlarem-ii-1995 p-39d07117689ee416171611be (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf )
Vuloperaties
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-a376648d0ab0d76ba372635d (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.2.1. (vanaf )
Het is verboden verplaatsbare recipinten gevuld of bestemd om gevuld te worden met samengeperste, vloeibaar gemaakte of in oplossing gehouden gassen:
1° boven de toegelaten lading te vullen;
2° te vullen die niet beantwoorden aan de op deze recipiënten toepasselijke produktvoorschriften.
```

### flemish-vlarem-ii-1995 p-70b52d584cba3c1f34e5f66e (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.5. (vanaf 2019-10-01)
Elektrische installatie
Onverminderd de bepalingen van artikel 5.16.1.2. zijn de volgende bepalingen van toepassing op de elektrische installatie in de inrichting:
1° het aantal elektrische apparaten in de zone van open vuurverbod moet beperkt zijn tot het strikte minimum; de beschermingsgraad van het elektrisch materieel is ten minste I.P. 44 volgens het A.R.E.I.; dit voorschrift is echter niet van toepassing op het materieel voor ontploffingsgevaarlijke ruimten;
2° de elektrische installatie moet met laagspanning gevoed worden;
3° een algemene alpolige schakelaar, steeds bereikbaar en buiten de open vuurverbodzone geplaatst, moet toelaten de elektrische installatie volledig van de verdeelzuil af te zonderen met uitzondering van een intrinsiek veilig circuit 12 of 24 volt, gebruikt voor sturingen;
4° stroomaansluitingen en looplampen mogen noch geplaatst, noch gebruikt worden op de vulplaats;
5° de elektrische uitrusting van de verdeelzuil is uitgevoerd volgens een van de beschermingswijzen vermeld in artikel artikels 106 en 107 van het Algemeen Reglement op de elektrische installaties (A.R.E.I.); het gedeelte van de verdeelzuil dat het telwerk bevat mag nochtans uitgevoerd zijn met gewoon materieel met een beschermingsgraad van tenminste I.P. 44 wanneer bedoeld gedeelte hermetisch gescheiden is van het onderste gedeelte van de zuil waar de toevoer- en tankleidingen van de brandstof zijn ondergebracht;
6° alle metalen delen van de installatie alsook de massa's van het elektrisch materieel ander dan van klasse II, zijn geaard volgens de voorwaarden voorzien in het A.R.E.I.;
7° tijdens de vulling moet een antistatische verbinding tot stand gebracht worden tussen de verdeelzuil en het motorvoertuig.
```

### flemish-vlarem-ii-1995 p-91bc893f83584fa577bba9d1 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.7. (vanaf 2019-10-01)
Vuloperaties
```

### flemish-vlarem-ii-1995 p-64ef32f62e7ec7914f0fd324 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 1. Het is verboden de LPG-tank te vullen van een motorvoertuig ingeschreven in België, zo de montage van de LPG-installatie van dit motorvoertuig niet voldoet aan de voorschriften van het koninklijk besluit van 9 mei 2001 betreffende het gebruik van vloeibaar gemaakte petroleumgassen (LPG) voor de aandrijving van motorvoertuigen. Voor de naleving van deze bepalingen, kan de exploitant of zijn aangestelde vragen hem het bij het motorvoertuig horende getuigschrift, bedoeld in artikel 10 van voormeld koninklijk besluit, voor te leggen.
In het geval van bevoorradingsstations met selfservice moet dit verbod, duidelijk zichtbaar uitgehangen worden op het niveau van de verdeelzuil.
```

### flemish-vlarem-ii-1995 p-7aa8ed764fc42c9522e1b621 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 11. Minstens de vloeistofafname van de opslag­tanks dient voorzien te zijn van op afstand gestuurde afslui­ters.
```

### flemish-vlarem-ii-1995 p-856abbf196f87981d9073c1f (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.0. (vanaf 2019-10-01)
Voor niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg, gelden de volgende algemene voorwaarden:
1° de exploitant houdt de installatie in goede staat;
2° op ten minste één meter afstand van de houder wordt een hekwerk uit metaaldraadvlechtwerk met een minimumhoogte van twee meter aangebracht; het is verboden binnen die omheining motorvoertuigen binnen te laten;
3° als de houder definitief buiten dienst gesteld wordt, is de exploitant verplicht de houder te verwijderen, of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft en er voor te zorgen dat de stabiliteit van de houder gewaarborgd blijft;
4° lpg-stations die na 1 juli 2014 vergund zijn, voldoen wat de bouw van het station betreft onmiddellijk aan de voorwaarden, vermeld in bijlage 5.16.6.2;
5° de lpg-stations die voor 1 juli 2014 vergund zijn, voldoen aan de voorwaarden vermeld in bijlage 5.16.6.2, tegen uiterlijk 1 januari 2019;
6° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoorraden van motorvoertuigen die binnen het bedrijf blijven en die ter plaatse met lpg worden bevoorraad, voorwaarden worden opgelegd die afwijken van deze subafdeling.
```

### flemish-vlarem-ii-1995 p-efef336957444a5005b069c4 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.2. (vanaf 2019-10-01)
Vulplaats
```

### flemish-vlarem-ii-1995 p-e791fc1461d7638bbbc49cf2 (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 1. Met behoud van de toepassing van subafdeling 5.17.3.3 beantwoorden de ingegraven houders of ondergrondse leidingen die vloeibaar gemaakte petroleumgassen bevatten en aangewend worden in bevoorradingsstations voor motorbrandstof aan de volgende voorwaarden:
1° de installatie, de bekleding, de kathodische be­scher­ming en de uitrus­ting van ingegraven houders worden uitgevoerd vol­gens een code van goede prak­tijk;
2° de minimumafstand in horizontale projectie gemeten, die de houders, de kranen, de kleppen, de pompen en de vulopeningen van die houders moet scheiden van elke opening van een woonlokaal, van elke opening van een werklokaal dat niet onderworpen is aan het open vuurverbod, van elke openbare weg, van elke naburige eigendom en van riolen, bedraagt 5 m;
3° de nodige voorzieningen worden getroffen om de houder en de onder­grond­se leidin­gen, tegen corrosie te beschermen; de aard en de omvang van deze voorzieningen worden bepaald door de exploitant in overleg met en op basis van het advies van een bevoegd deskundi­ge of van een milieudes­kundige erkend in de discipline bodem­cor­rosie; dit advies steunt ondermeer op een onder­zoek van de bodem­gesteld­heid, dat tenminste betrek­king heeft op de soort­ge­lijke weerstand en de zuurte­graad (pH) van de bodem, alsook het al dan niet aanwezig zijn van zwerf­stromen en sulfaat­reduceren­de bacteri­ën; in elk geval dient de houder voor­zien van een bekle­ding en van een kathodische bescher­ming;
4° de sub 3° bedoelde kathodische beschermingen dienen tenmin­ste aan volgen­de regels te voldoen:
a) de bekleding van de houder en de ondergrondse leidin­gen heeft een diëlektrische weerstand van ten­min­ste 3 kV/mm;
b) de kathodische bescherming is zodanig dat het te be­scher­men opper­vlak een polarisatiepotentiaal heeft van -850 mV of een meer negatieve waarde, geme­ten ten op­zichte van een Cu/Cu SO4-referen­tieëlek­tro­de; het potentiaal be­draagt -950 mV of een meer negatieve waarde, wanneer sul­faatredu­ce­rende bacte­riën in de bodem aanwezig zijn;
5° de houder wordt verankerd in een onvervormbare funde­ring aange­bracht op de bodem van de uitgra­ving; nadat de houder in de uitgraving is ge­plaatst en alvo­rens hij wordt bedekt gaat een erkend milieudes­kundige na of de bekle­ding van de houder nog in goede staat verkeert en de diëlek­tri­sche weer­stand tenminste gelijk is aan deze die door de bevoegde deskundige goedge­keurd is; indien dit niet het geval is, wordt de oor­zaak opgespoord en verholpen, waar­na de diëlektrische weer­stand opnieuw gemeten wordt; de houder wordt bedekt met een 50 cm dikke laag inerte en onbrandbare ge­zeefde materia­len; in­dien andere methoden van ver­ankering een gelijk­waardige waarborg verzeke­ren zijn deze eveneens toegelaten;
6° de houder is elektrisch geïsoleerd van het boven­grondse deel van de installatie; het geheel van de bo­vengrondse lei­din­gen wordt stroomop­waarts van deze isolatie elektrisch geaard;
7° het attest van goedkeuring dat de erkende milieu­deskundige afle­vert na kennis genomen te hebben van het onderzoek van de bodemge­steld­heid vermeldt eveneens:
a) de goedkeuring van de bekleding van de houder en van de onder­grondse leidingen, rekening hou­dend met de bodem­ge­steld­heid;
b) de goedkeuring van de keuze van de kathodi­sche be­scher­ming;
c) het resultaat van de sub 5° vermelde meting van de di­ëlek­tri­sche weerstand van de bekleding;
d) de polarisatiepotentiaal van het te beschermen opper­vlak gemeten ten opzichte van de Cu/CuSO4 referentie­lek­tro­de;
8° de erkende milieudeskundige gaat tenminste een­maal per jaar na of de kathodische bescher­ming nog aan de in sub 4° gestel­de eisen vol­doet; indien de milieudes­kundige vaststelt dat de kathodische be­scher­ming niet meer voldoet aan de bepalingen van sub 4° of indien hij twijfels heeft over de goede werking van de katho­di­sche be­scher­ming, gaat hij na of de diëlek­tri­sche weer­stand van de bekleding nog voldoet aan de in sub 4° gestelde eisen; bij vaststel­ling van bescha­diging van de bekle­ding wordt de houder ultrasoon onderzocht om na te gaan of er geen uitwen­dige corrosie is opge­tre­den; in voorko­mend geval dienen pas­sende maatre­gelen getroffen;
9° de exploitant houdt de installatie in goede staat;
10° op tenminste 1 m afstand van de houder wordt een hekwerk uit metaal­draad­vlecht­werk met een mini­mum­hoogte van 2 m aange­bracht; het is verbo­den binnen deze omhei­ning motorvoer­tuigen binnen te laten;
11° de exploitant is verplicht de houder te verwijde­ren, wanneer deze definitief buiten dienst gesteld wordt of de nodige maatregelen te nemen om te voorkomen dat gas in de houder aanwezig blijft, bijvoor­beeld door de houder op te vullen met zand.
```

### flemish-vlarem-ii-1995 p-a04747077dacd459c98c6ed1 (cited by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
§ 2. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen voor het bevoor­raden van motorvoertui­gen die binnen het bedrijf blijven en die ter plaatse met LPG worden bevoorraad, voor­waar­den worden opgelegd die afwijken van de bepa­lin­gen van onder­havige afdeling.
```

### flemish-vlarem-ii-1995 p-e2bccd6c7890baa89f5a9dab (context by lk-89cb50ab-75fa-4001-ae1b-076790a38d5b)

```text
ART. 5.16.4.4.11. (vanaf 2019-10-01)
Risico-afstandsregels
```

### flemish-vlarem-ii-1995 p-4ea15bffa25c283af4b16141 (context by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
§ 3. De uitvoeringsplannen en de boorverslagen van de onder vorige §§ 1 en 2 bedoelde waarnemingsbuizen of controle-inrichtingen worden ter beschikking gesteld van de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-d0fbf5a8f1bee3c6137112da (cited by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
ART. 5.53.1.2. (vanaf 2024-10-06)
De grondwaterwinning wordt aangelegd, gewijzigd, verbouwd en geexploiteerd volgens de regels van goed vakmanschap zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning vastgesteld in bijlage 5.53.1 bij dit besluit.Elke verontreiniging van het grondwater, zowel tijdens de aanleg als tijdens de exploitatie wordt vermeden. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
```

### flemish-vlarem-ii-1995 p-8b0742966925110d35627a22 (context by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11, lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
ART. 5.53.2.2. (vanaf 2024-10-06)
Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-428476a844aaeede9f702335 (context by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11, lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.1.1. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-c72543cbe603ddb9a990141e (cited by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11, lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in ru-briek 53 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-68bbf34722ac16e9d3759fd5 (context by lk-627f1284-242b-4de1-afbe-aade7b3eae97, lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11, lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 2....
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-adf5222c998169ea3903e6c8 (cited by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-0783415fc995ea87fa41d188 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-ae87c213ab2f86a7df251f40 (cited by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
```

### flemish-vlarel-2010 p-62eea6bc0b13542b0a4da616 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-4441d9f1112c3df498ac1820 (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
ART 16. (vanaf 2024-10-06)
In artikel 5.9.7.1, §1, derde lid, van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, worden de woorden “de toezichthoudende overheid” vervangen door de zinsnede “een MER-deskundige in de discipline water, deeldomein geohydrologie, als vermeld in artikel 6, 1°, d), 4), van het VLAREL van 19 november 2010,”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5e8126be745febe6a1156c46 (cited by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
ART 17. (vanaf 2024-10-06)
In artikel 5.53.1.2 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 19 september 2008, 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “Het aanleggen, wijzigen, verbouwen en buiten dienst stellen van een grondwaterwinning” vervangen door de zinsnede “Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning en buiten dienst stellen van een grondwaterwinning”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-4767af92275d91751b9407fe (context by lk-9d5d1dac-c5c0-415f-a5b6-0f0910e5bf11)

```text
ART 18. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-e134a9e5c214bd1d237095e7 (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
ART. 5.53.3.2. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-7ee5286c659bd263c4a4e843 (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
§ 1. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting ofwel:
1° een vleugelradmeter of meter met schroef van het Woltman type;
2° een dynamische turbinemeter;
3° een elektromagnetische meter;
4° een ultrasone meter;
5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
```

### flemish-vlarem-ii-1995 p-f0d19b57d60b06f9c4398ba1 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-c6ae632584b3dad89292cb6d (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.3.1. (vanaf 2022-11-26)
De grondwaterwinning, tenzij deze enkel wordt geëxploiteerd via een hand-, voet- of neuspomp, wordt uitgerust met een meetinrichting, die geplaatst wordt voor het eerste aftappunt van het gewonnen grondwater. De meetinrichtingen worden zodanig voorzien dat het opgepompte volume grondwater per watervoerende laag getotaliseerd kan worden.
Indien zich tussen de debietmeter en de kop van de put enig verwijderbaar stuk bevindt kan dit door de met toezicht belaste ambtenaren verzegeld worden. Na elke debietmeter wordt een kraan geplaatst met een inwendige schroefdraad geschikt voor de aansluiting van een buis met uitwendige diameter van één duim.
```

### flemish-vlarem-ii-1995 p-57d5ade63fb89a6a55777762 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.5.2. (vanaf 2022-11-26)
De toezichthoudende overheid wordt minimaal twee dagen vooraf op de hoogte gebracht van het aanleggen of opvullen van een vergunnings- en meldingsplichtige grondwaterwinning en de bijbehorende peilputten, zodat haar toezichthouders mogelijk aanwezig kunnen zijn.
```

### flemish-vlarem-ii-1995 p-ea4f02aaa79d9a12b535ce6c (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART 5.53.6.1/2.2. (vanaf 2024-10-06)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt een drainering, als die wordt aangelegd vanaf 1 juli 2025, of wanneer de ondergrondse constructie volledig vernieuwd wordt vanaf 1 juli 2025, zo aangelegd dat de afvoer van bodem- en grondwater gestuurd en volledig stopgezet kan worden. De sturing houdt in dat de hoeveelheid bodem- en grondwater die afgevoerd wordt, geregeld wordt op basis van het gebruik van de grond of het terrein. Er mag niet meer en niet langer bodem- en grondwater afgevoerd worden dan noodzakelijk is voor het beoogde gebruik.
Het eerste lid is alleen van toepassing binnen de gebieden die de Vlaamse minister aanduidt op advies van de entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor grondwateradvisering. De gebieden worden aangeduid op basis van de volgende criteria:
1° hellingsgraad;
2° doorlatendheid;
3° grondwateraanvoer.
```

### flemish-vlarem-ii-1995 p-64c0d467e1dd4c0c24f6dcdb (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART 5.53.6.1/2.3. (vanaf 2024-10-06)
In afwijking van artikel 5.53.3.1 geldt de opgelegde verplichting om te voorzien in een meetinrichting, niet voor draineringen als vermeld in subrubriek 53.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c8eb700680193220d0870d35 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.6.2.1. (vanaf 2025-04-08)
Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, en rubriek 53.6, 2°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-e517171b6597abbe70e9f07e (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
Artikel 5.53.2.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, vervangen bij het besluit van de Vlaamse Regering van 16 mei 2014 en gewijzigd bij het besluit van de Vlaamse Regering van 27 november 2015, wordt vervangen door wat volgt:
“Art. 5.53.2.2. Het grondwaterpeil in elke installatie voor de winning van grondwater, met uitzondering van grondwaterwinningen door middel van vacuümpompen, moet zowel met de winning in rust als in werking altijd gemeten kunnen worden. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt er daarom bij elke installatie voor de winning van grondwater met een diameter van minder dan 600 mm, waarbij het water niet via een bovengrondse pomp wordt opgepompt, in elk boorgat een rechte onvervormbare peilbuis geplaatst met een binnendiameter van ten minste 18 mm. De peilbuis wordt geplaatst conform de voorschriften in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.”.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-d84b8e628dc600f92183834c (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
ART 19. (vanaf 2024-10-06)
In artikel 5.53.3.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden de woorden “De meetinrichting is” vervangen door de zinsnede “Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, is de meetinrichting”;
2° paragraaf 2 wordt opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-5db11d8d594b93ed784f2803 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d)

```text
ART 20. (vanaf 2024-10-06)
In artikel 5.53.3.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. De meters worden geplaatst, periodiek gecontroleerd en onderhouden volgens de code van goede praktijk voor installatie, onderhoud en controle van meetinrichtingen voor opgepompt grondwater. Per meter wordt overeenkomstig die code van goede praktijk een technisch dossier aangelegd dat ter inzage ligt bij de exploitant en op eenvoudig verzoek kan worden opgevraagd door de ambtenaren die met het toezicht zijn belast. Voor debietmeters die verplicht waren voor 1 juli 2025, bevat het technisch dossier minstens de gegevens vanaf de datum van 1 juli 2025.”;
2° paragraaf 4 wordt vervangen door wat volgt:
“§4. De aanduidingen die noodzakelijk zijn voor het technische dossier, vermeld in paragraaf 1, zijn op elke meter permanent leesbaar.”;
3° in paragraaf 5 wordt de zin “De exploitant houdt van elke ijking een attest bij dat op eenvoudig verzoek aan de met toezicht belaste ambtenaren wordt voorgelegd.” opgeheven;
4° in paragraaf 6 wordt tussen de zinsnede “aan de toezichthouders.” en de woorden “De stand van de meter” de zin “Voor bemalingen die in rubriek 53.2 van de indelingslijst zijn ingedeeld, kan dat via een webapplicatie van de Databank Ondergrond Vlaanderen worden meegedeeld.” ingevoegd;
5° in paragraaf 7 wordt de zinsnede “het afdelingshoofd van de afdeling, bevoegd voor milieuhandhaving” vervangen door de woorden “de toezichthouder”;
6° paragraaf 8 wordt vervangen door wat volgt:
“§8. De stand van iedere debietmeter wordt genoteerd in een register op de laatste dag van elk jaar waarin grondwater is opgepompt en telkens als, om welke reden ook, de debietmeter verwijderd of herplaatst wordt.”;
7° paragraaf 9 wordt opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-29bbad36c11baa6c20d044f3 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
52.1.1. | indirecte lozing in grondwater:
| 1° | indirecte lozing van huishoudelijk afvalwater in grondwater | 2 | W
| 2° | indirecte lozing van bedrijfsafvalwater in grondwater | 1 | M,W | A | P | | O
5° indelingsrubriek 52.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar-verslag | VLAREBO
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | 2 | W | | | | O
6° in indelingsrubriek 53 worden de volgende wijzigingen aangebracht:
a) punt b wordt vervangen door wat volgt:
"b. een grondwaterwinning tot maximaal 150 m3 per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt;";
b) er worden een punt c en een punt d toegevoegd, die luiden als volgt:
"c. een bemaling met een netto opgepompt debiet van maximaal 150 m3 per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren:
1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden;
2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst;
d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m3 per dag en minder dan 10.000 m3 per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m3 bemalingswater per jaar is inbegrepen in deze uitzondering.";
c) na het nieuw ingevoegde punt d wordt de volgende zinsnede ingevoegd:
"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer";
7° in indelingsrubriek 53.1 wordt in de tabel de rij:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | boren van grondwaterwinningsputten of grondwaterwinning voor de uitvoering van proefpompingen gedurende minder dan drie maanden | 3
vervangen door de rij
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-2668b2eb6182126b0dd95070 (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m3 grondwater, voor de uitvoering van: 1° proefbemalingen gedurende minder dan één maand; 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | 3 3
8° indelingsrubriek 53.2 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m3 bemalingswater per jaar:
| 1° | met een netto opgepompt volume per IIOA van maximaal 30.000 m3; | 3
| 2° | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m3, en
| | a) | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
| | | 1° | het netto opgepompt volume per dag bedraagt maximaal 1000 m3; | 3
| | | 2° | het netto opgepompt volume per dag bedraagt meer dan 1000 m3; | 2 | W,T | N
| | b) | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | met een netto opgepompt volume per IIOA van meer dan 180.000 m3 | 1 | W, T | N
9° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 3 2 3 | | N
10° indelingsrubriek 53.3 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.9, 53.10 of 53.11, en niet rubriek 53.3. 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer 2° andere bestaande drainering dan de drainering, vermeld in punt 1° 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° a) die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van een habitatrichtlijngebied (SBZ-H) ligt b) andere drainering dan de drainering, vermeld in a) 4° andere drainering dan de drainering, vermeld in punt 1°, punt 2° en punt 3°, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt 5° andere drainering dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | 1 3 2 3 2 3 | | N N N
11° indelingsrubriek 53.4 wordt opgeheven;
12° indelingsrubriek 53.5 wordt vervangen door wat volgt:
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-dce52fb2da8241181835cde1 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn. In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m3 per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
| | 1° de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer a) met een netto opgepompt debiet van maximaal 30.000 m3 per jaar b) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar; | 3 2 | W
| | 2° de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | a) | minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | 3
| | b) | minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | 1 | W | N
| | 3° voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | a) | met een netto opgepompt debiet van meer dan 150 m3 per jaar tot maximaal 5000 m3 per jaar; | 3
| | b) | met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | 2 | W | N
| | c) | met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | 1 | W | N
13° indelingsrubriek 53.6 wordt vervangen door wat volgt:
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | audit | jaar- verslag | VLAREBO
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
| 1° | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
| | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | 3 2 | W | N
| 2° 3° | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m3/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; met een opgepompt debiet van meer dan 100.000 m3/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | 2 1 | W W | N N
| 4° | met een diepte van 500 m of meer ten opzichte van het maaiveld. | 1 | W, N | N
14° in indelingsrubriek 53.7 wordt de zinsnede "en 53.4" opgeheven;
15° in indelingsrubriek 53.8 wordt in de vierde kolom, onder "opmerkingen" voor de letter "W" telkens de zinsnede "T," ingevoegd;
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-e37f9dc2f47b859f328695fb (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
Tekst
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-ad42f094a977d869041f4ce8 (cited by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
Artikel 1. Enig artikel. Artikel 1, 1°, artikel 3 tot en met 10, 14, 21, 24, 25, 27 tot en met 33, 36, 39, 2° en 3°, artikel 44 tot en met 47, 51, 55, 1° tot en met 9° en 11° tot en met 23°, en artikel 56 tot en met 60 van het besluit van de Vlaamse Regering van 21 juni 2024 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het VLAREL van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat de waterregelgeving betreft, treden in werking op 8 april 2025.
```

### flemish-vlarem-ii-water-amendment-commencement-ministerial-decree-2024-09-30 p-f39a341ae24ee37e217d2396 (context by lk-0c201edd-7150-4234-b63b-2f3b0cd9bb7d, lk-ad220bef-ecc8-4694-83ad-5763ff18a250, lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
Handtekening
Brussel, 30 september 2024.
De Vlaamse minister van Justitie en Handhaving, Omgeving, Energie en Toerisme,
Z. DEMIR
```

### flemish-vlarem-ii-1995 p-5829ddef002ea86939b960f7 (cited by lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
ART. 5.53.3.3. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-8b2349def96e30da584c932b (context by lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§1. De meters worden geplaatst, periodiek gecontroleerd en onderhouden volgens de code van goede praktijk voor installatie, onderhoud en controle van meetinrichtingen voor opgepompt grondwater. Per meter wordt overeenkomstig die code van goede praktijk een technisch dossier aangelegd dat ter inzage ligt bij de exploitant en op eenvoudig verzoek kan worden opgevraagd door de ambtenaren die met het toezicht zijn belast. Voor debietmeters die verplicht waren voor 1 juli 2025, bevat het technisch dossier minstens de gegevens vanaf de datum van 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-380d3c87ca72fe574fc7b03a (cited by lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 2. Elke meter meet en totaliseert het volume van het doorstromend water. Op de plaats van de meting moet het totaal volume eenvoudig afgelezen kunnen worden. De meter wordt zodanig geplaatst en aangesloten dat al het doorstromend water gemeten wordt (in het bijzonder wanneer de meting elektriciteit vereist). De mogelijkheid voor het uitschakelen, herzetten of op enige andere wijze wijzigen van de aanduiding van het onttrokken volume kan verzegeld worden door de met toezicht belaste ambtenaren.
```

### flemish-vlarem-ii-1995 p-15e1b946640b58900f7538e3 (context by lk-ad220bef-ecc8-4694-83ad-5763ff18a250)

```text
§ 3. Elke meter wordt geplaatst zodanig dat een aflezing steeds in alle veiligheid kan plaatsvinden en dat beschadiging of verstoring van de meting vermeden wordt.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-4159ba1181a172f86de7bf39 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-1c2759759b4315dd5594c710 (cited by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-2cafc00278df0126aa3c5101 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fafb7cc88e7cb4bb49033ec8 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§5. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan nodig is om de noodzakelijke verlaging van het grondwaterpeil te bereiken.
Er wordt gestuurd op het grondwaterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten.
Bij retourbemalingen mag het technisch minimaal noodzakelijke debiet voor de werking van de retour opgepompt worden.
Om vorstschade te vermijden, mag het hiervoor technisch noodzakelijke minimale debiet verpompt worden.
De noodzakelijke verlaging wordt per bouwfase bepaald en de regeling van de peilsturing wordt bijgesteld naargelang van de vordering van de bouwwerken.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte genomen is, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-189d62bb323299464c6216da (cited by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART 5.53.6.1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-883da8326431dfea955dddd4 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§1. Om het effect van de bemaling op de grondwatervoorraad zo veel mogelijk te beperken, wordt een bemalingscascade toegepast waarin in volgorde van prioritering de volgende stappen worden toegepast:
1° stap 1: het beperken van het onttrokken volume bemalingswater als vermeld in paragraaf 2;
2° stap 2: het nuttige gebruik van bemalingswater als vermeld in paragraaf 3;
3° stap 3: het lozen van bemalingswater in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, vermeld in paragraaf 4;
4° stap 4: het lozen van bemalingswater in de openbare riolering, vermeld in paragraaf 5.
```

### flemish-vlarem-ii-1995 p-fb9904cf6cac8210dfd71c00 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-086976b085a6314103af797c (cited by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995 p-2d44f5903010f804aab1e814 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-a89e4be656c84cdff0289b4f (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§2. Het netto onttrokken volume bemalingswater wordt maximaal beperkt of maximaal weer in de ondergrond gebracht, telkens door gebruik te maken van de beste beschikbare technieken. Bemalingswater weer in de ondergrond brengen is mogelijk door te retourneren via retourputten in de watervoerende laag waaruit het is onttrokken, of door het bemalingswater te infiltreren via een infiltratievoorziening zoals een infiltratieput, een infiltratiebekken of een infiltratiegracht. Het weer in de ondergrond brengen veroorzaakt geen wateroverlast voor derden.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, voldoet het bemalingswater dat weer in de ondergrond wordt ingebracht, aan:
1° de milieukwaliteitsnormen voor grondwater voor ongewenste stoffen, voor toxische stoffen en voor de pH, vermeld in artikel 2.4.1.1, §2, eerste lid, van dit besluit;
2° de richtwaarde voor grondwater, vermeld in bijlage II van het VLAREBO-besluit van 14 december 2007, als er voor de stof geen milieukwaliteitsnorm gedefinieerd is conform artikel 2.4.1.1, §2, eerste lid, van dit besluit;
3° voor gevaarlijke stoffen, als een waarde voor de stof ontbreekt als vermeld in punt 1° en 2°: de rapportagegrens voor grondwater volgens de referentiemeetmethode.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag:
1° bemalingswater met een geleidbaarheid bij 20 °C hoger dan 1600 μS/cm alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere geleidbaarheid heeft;
2° bemalingswater met een chlorideconcentratie hoger dan 250 mg/l alleen weer in de ondergrond gebracht worden als het ontvangende grondwater dezelfde of een hogere chlorideconcentratie heeft.
Voor bestaande ingedeelde inrichtingen of activiteiten geldt een nieuwe, strengere waarde als vermeld in het tweede lid, na achttien maanden. Die termijn begint te lopen vanaf de datum van de publicatie van de nieuwe waarden. Onder bestaande ingedeelde inrichtingen of activiteiten worden de ingedeelde inrichtingen of activiteiten verstaan die vergund zijn, waarvan akte genomen is, waarvoor een melding is gedaan, of waarvoor een aanvraag van een omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit is ingediend voor de publicatie van de nieuwe waarde.
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, minstens een gedeelte van het bemalingswater, afkomstig van bemalingen die gekoppeld zijn aan een bouwput die langer actief zijn dan dertig dagen, weer in de ondergrond gebracht als er een infiltratievoorziening aangebracht kan worden, op openbaar domein of op terreinen van de werf, die bereikt kan worden via openbaar domein of via terrein van de werf met een leiding van maximaal 200 meter vanaf de locatie waar de bemalingspomp staat.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt de afstand, vermeld in het vijfde lid, verhoogd tot 500 meter voor bemalingen die gekoppeld zijn aan een bouwput die in klasse 1 ingedeeld zijn en die langer dan zes maanden actief zijn.
Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt, als het bemalingswater voldoet aan de kwaliteitsvereisten, vermeld in het tweede en derde lid, bij de delen van de bemalingsinstallatie voor een bouwput die langer actief is dan dertig dagen waarbij de maximale verlaging van het grondwaterpeil meer dan zes meter onder het maaiveld bedraagt, het bemalingswater voor minimaal 75% van het onttrokken debiet weer in de ondergrond gebracht.
Het vijfde, zesde en zevende lid zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en die uiterlijk zijn opgestart op 31 december 2026.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2ef432f0721bdec21c046588 (cited by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§3. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, kan het gedeelte van het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt, nuttig gebruikt worden, behalve het deel van het bemalingswater dat afkomstig is van bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Tenzij de bepalingen van het besluit van de Vlaamse regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie, worden nageleefd, voorziet de exploitant aan elk aftappunt in duidelijke signalisatie dat het water niet bestemd is voor menselijke consumptie.
De exploitant neemt bij het beschikbaar stellen van bemalingswater alle mogelijke maatregelen om bijkomende hinder te voorkomen. Er wordt in aftappunten voorzien op veilig bereikbare plaatsen. Als een motorvoertuig wordt gebruikt om bemalingswater te transporteren, gebeurt het aftappen niet voor 7 uur en niet na 19 uur, en ook niet op zon- en feestdagen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit. De uren waarop bemalingswater beschikbaar gesteld wordt, worden duidelijk geafficheerd bij het aftappunt.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51e15e1bc7bad57c3a8bb6c2 (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
§4. Het bemalingswater dat niet opnieuw in de ondergrond gebracht wordt of nuttig hergebruikt kan worden, wordt geloosd in oppervlaktewater, in een kunstmatige afvoerweg voor hemelwater of in het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, tenzij die conform de beste beschikbare technieken niet bereikbaar zijn.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-94e8e348bad6d85577a83d8b (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART 23. (vanaf 2024-10-06)
In artikel 5.53.5.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 16 mei 2014, worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt vervangen door wat volgt:
“§1. De exploitant stelt een tijdelijk of definitief verlaten grondwaterwinning buiten dienst conform de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1, die bij dit besluit is gevoegd.”;
2° paragraaf 2 wordt opgeheven.
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-10361296d71c4248d336d390 (cited by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
ART 24. (vanaf 2025-04-08)
In afdeling 5.53.6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 24 juni 2022, wordt onderafdeling 5.53.6.1, die bestaat uit artikel 5.53.6.1.1 tot en met 5.53.6.1.2, vervangen door wat volgt:
“Onderafdeling 5.53.6.1. Bemalingen die technisch noodzakelijk zijn voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen
```

### flemish-vlarem-ii-water-amendment-decree-2024-06-21 p-cbf02fd1940ababf20d76b1f (context by lk-db4db9d8-9ee1-40e7-bcbc-6d04820c66e7, lk-a96696bd-f5d5-4be0-b5e6-263461c07651, lk-e84004d8-f508-474c-bc5c-a8f3f2e47c3a, lk-9a945029-d0c0-492b-9cdc-98163e29487b, lk-b74fca64-3b1e-4acf-a6ab-5c3a8caae4ba, lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
Art. 5.53.6.1.1. De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (context by lk-43408afd-584e-4eac-81bd-cc1ace4fd191)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-1995 p-c7c14940e11209a1d52d2c93 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.1.4. (vanaf 2012-03-31)
Het is verboden de inrichtingen, vermeld in rubriek 53 van de indelingslijst, aan te leggen of te exploiteren als ze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones, tenzij ze noodzakelijk zijn voor de productie van drinkwater.
```

### flemish-vlarem-ii-1995 p-156ccb088070e1dec37d9399 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.6.2.8. (vanaf 2012-03-31)
Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet.
```

### flemish-vlarem-ii-1995 p-74a4d3aa84c8c915f402644f (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.53.6.2.10. (vanaf 2012-03-31)
Voor inrichtingen die voor 1 januari 2012 vergund zijn, gelden de verplichtingen, vermeld in deze onderafdeling, vanaf 1 januari 2015.
```

### flemish-environment-technical-update-decree-2011-12-23 p-7dbbf3ce0b9ecd5981b701fa (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 136. (vanaf 2012-03-31)
In artikel 5.53.6.1.1 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, wordt paragraaf 1 opgeheven.
```

### flemish-environment-technical-update-decree-2011-12-23 p-d26e332471a13b3e609ea527 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 137. (vanaf 2012-03-31)
In hetzelfde besluit wordt onderafdeling 5.53.6.2, die bestaat uit artikel 5.53.6.2.1, ingevoegd bij het besluit van de Vlaamse Regering van 19 januari 1999, vervangen door wat volgt :
« Onderafdeling 5.53.6.2.
Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen
```

### flemish-environment-technical-update-decree-2011-12-23 p-b9850c6b2f1505754dca29ac (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
Art. 5.53.6.2.1. Elke grondwaterwinning wordt gedimensioneerd, ontworpen en onderhouden volgens een code van goede praktijk.
De inrichtingen, vermeld in rubriek 53.6, 1°, van de indelingslijst en gelegen buiten een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones worden minimaal vijfjaarlijks nagekeken en onderhouden door een deskundige ter zake. De overige inrichtingen, vermeld in rubriek 53.6 van de indelingslijst, worden minimaal tweejaarlijks nagekeken en onderhouden door een deskundige ter zake. Hierbij worden het systeem, de putten en de beveiliging op hun correcte werking nagekeken, alsook de registers van de debieten en indien van toepassing ook de peilen en grondwateranalyses. Eveneens worden alle uitgevoerde of nog uit te voeren werkzaamheden beschreven.
De exploitant houdt hiervan een verslag ter inzage van de toezichthouders.
```

### flemish-vlarem-ii-1995 p-9712dddff44da31f9cc06d2d (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
ART. 5.55.1. (vanaf 2012-03-31)
...
```

### flemish-vlarem-ii-1995 p-52e8f9b1f51905cb82839580 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
[Afdeling 5.53.5. Aanleg, wijziging of verbouwing van een grondwaterwinning buitendienststellingen (ing. B.V.R. 19 januari 1999, art. 240)]
5.53.5.1.
5.53.5.1. (06/10/2024 - ...)
5.53.5.2.
5.53.5.2. (26/11/2022 - ...)
[Afdeling 5.53.6. Specifieke voorschriften (ing. B.V.R. 19 januari 1999, art. 240)]
Onderafdeling 5.53.6.1. Bemalingen die technisch noodzakelijk zijn voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen
5.53.6.1.1.
5.53.6.1.1. (08/04/2025 - ...)
5.53.6.1.2.
5.53.6.1.2. (08/04/2025 - ...)
5.53.6.1.3.
5.53.6.1.3. (08/04/2025 - ...)
5.53.6.1.4.
5.53.6.1.4. (08/04/2025 - ...)
5.53.6.1.5.
5.53.6.1.5. (08/04/2025 - ...)
5.53.6.1.6.
5.53.6.1.6. (08/04/2025 - ...)
Onderafdeling 5.53.6.1/1. Bemalingen die noodzakelijk zijn om het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden of om onderhoudswerken uit te voeren
```

### flemish-vlarem-ii-1995 p-223f92eec0889199f51e2058 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
5.53.6.1/1.1.
5.53.6.1/1.1. (08/04/2025 - ...)
5.53.6.1/1.2.
5.53.6.1/1.2. (08/04/2025 - ...)
5.53.6.1/1.3.
5.53.6.1/1.3. (08/04/2025 - ...)
5.53.6.1/1.4.
5.53.6.1/1.4. (08/04/2025 - ...)
Onderafdeling 5.53.6.1/2. Draineringen
5.53.6.1/2.1.
5.53.6.1/2.1. (06/10/2024 - ...)
5.53.6.1/2.2.
5.53.6.1/2.2. (06/10/2024 - ...)
5.53.6.1/2.3.
5.53.6.1/2.3. (06/10/2024 - ...)
[Onderafdeling 5.53.6.2. (ing. BVR 19 januari 1999] [Grondwaterwinningen voor thermische energieopslag in watervoerende lagen met inbegrip van terugpompingen (verv. BVR 23 december 2011, art. 137, I: 31 maart 2012)]
5.53.6.2.1.
5.53.6.2.1. (08/04/2025 - ...)
5.53.6.2.2.
5.53.6.2.2. (08/04/2025 - ...)
```

### flemish-vlarem-ii-1995 p-105ccf5a9f4bcbc61cf2fc22 (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
5.53.6.2.3.
5.53.6.2.3. (08/04/2025 - ...)
5.53.6.2.4.
5.53.6.2.4. (04/10/2014 - ...)
5.53.6.2.5.
5.53.6.2.5. (08/04/2025 - ...)
5.53.6.2.6.
5.53.6.2.6. (08/04/2025 - ...)
5.53.6.2.7.
5.53.6.2.7. (08/04/2025 - ...)
5.53.6.2.8.
5.53.6.2.8. (31/03/2012 - ...)
5.53.6.2.9.
5.53.6.2.9. (08/04/2025 - ...)
5.53.6.2.10.
5.53.6.2.10. (31/03/2012 - ...)
[Onderafdeling 5.53.6.3. Grondwaterwinningen voor de openbare watervoorziening]
5.53.6.3.1.
5.53.6.3.1. (23/02/2017 - ...)
5.53.6.3.2.
```

### flemish-environment-technical-update-decree-2011-12-23 p-676623b7f59de7d5d80b858d (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
Art. 5.53.6.2.7. De putten worden geregenereerd op mechanische wijze. Als een chemische reiniging noodzakelijk is, legt de exploitant voorafgaandelijk een plan van aanpak ter goedkeuring voor aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater.
Tenzij anders vermeld in de milieuvergunning, blijft de spui bij de regeneratie van de putten beperkt tot maximaal 500 m3 per put per jaar.
```

### flemish-environment-technical-update-decree-2011-12-23 p-c3190040416b4cb471f558b9 (cited by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
Art. 5.53.6.2.8. Als de herinjectie van het opgepompte grondwater, al dan niet tijdelijk, niet mogelijk is, wordt het oppompen van het grondwater stopgezet.
```

### flemish-environment-technical-update-decree-2011-12-23 p-1fec5c9094d16f7642193c1c (context by lk-9d5a10b1-96d2-4c12-8f02-3a1c88d8a005)

```text
Art. 5.53.6.2.9. De temperatuur van grondwater dat opnieuw wordt geïnjecteerd, bedraagt maximaal 25° C. Voor inrichtingen, vermeld in rubriek 53.6, 2°, van de indelingslijst, wordt de temperatuur van het geïnjecteerde grondwater via automatische registratie gevolgd.
```

### flemish-vlarem-ii-1995 p-481470b23c2c3003af4328e0 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
§ 2. ...
```

### flemish-vlarem-ii-1995 p-d552c45d03d3b6d875316c0a (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
§ 3. De geproduceerde dierlijke mest dient overeenkomstig het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen en zijn uitvoeringsbesluiten afgezet op een ecologisch verantwoorde wijze.
```

### flemish-vlarem-ii-1995 p-2120cfb36ecbd76aaa64ad80 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
ART. 5.9.11.1. (vanaf 2009-03-01)
De exploitant houdt een register bij van de mestbewerking en/of mestverwerking.
```

### flemish-vlarem-ii-1995 p-149e0225adb13bd1ac71d973 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
§ 8. In de gevallen waarin de overwogen maatregelen op techni­sche gronden niet overeenstemmen met de beste beschikbare technieken dient voorafgaan­delijk een toelating tot afwij­king van de bepa­lingen van § 7 over­eenkomstig het bepaal­de in hoofdstuk 1.2. van dit besluit bekomen. Onge­acht de gekozen metho­de en voordat de toelating tot afwijking respec­tievelijk de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit ­wordt ver­leend, wordt de recht­vaar­diging van deze gron­den, via de geëigende kana­len aan de EU-Commis­sie medege­deeld.
```

### flemish-vlarem-ii-1995 p-e441ea997c66d07e30e989d8 (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
ART. 5.9.1.1. (vanaf 2022-11-26)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in de sub-rubrieken 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8 en 9.9 van de indelingslijst alsmede op de opslagplaatsen van dierlijke mest bedoeld in subrubriek 28.2 van de indelingslijst die zijn gehecht aan voormelde inrichtingen.
```

### flemish-vlarem-ii-1995 p-7bbafd93063866bf37a58586 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
ART 5.9.11.3. (vanaf 2022-11-26)
Het gebruik van bedrijfseigen kippenmest als brandstof is toegestaan als aan de bepalingen uit de EU-Verordening nr. 592/2014 is voldaan en de vrijkomende energie steeds nuttig kan worden toegepast. In afwijking van artikel 5.9.11.2 dient niet voldaan te worden aan de bepalingen vermeld in artikel 5.28.3.5.1.
```

### flemish-vlarem-ii-1995 p-8338d6c5bf7e885f921630eb (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
5.7.10.1.
5.7.10.1. (03/11/2026 - ...)
Afdeling 5.7.11. ...
5.7.11.1.
5.7.11.1. (04/10/2014 - 11/12/2026)
Afdeling 5.7.12. Productie van caprolactam
5.7.12.1.
5.7.12.1. (... - ...)
Afdeling 5.7.13. Productie van polyacrylonitril-kunststoffen
5.7.13.1.
5.7.13.1. (04/10/2014 - ...)
Afdeling 5.7.14. Productie en verwerking van viskose
5.7.14.1.
5.7.14.1. (04/10/2014 - 11/12/2026)
[Afdeling 5.7.15. Productie van email]
5.7.15.1.
5.7.15.1. (... - ...)
5.7.15.2.
5.7.15.2. (23/02/2017 - ...)
[Afdeling 5.7.16. Batchprocessen in de fijnchemie en de farmacie]
```

### flemish-vlarem-ii-1995 p-6a66051fed10cef1619dca2e (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
5.7.16.1.
5.7.16.1. (... - ...)
[Afdeling 5.7.17. Productie van soda (ing. BVR 16 mei 2014, art. 174, I: 4 oktober 2014)]
5.7.17.1.
5.7.17.1. (03/11/2026 - ...)
5.7.17.2.
5.7.17.2. (04/10/2014 - ...)
HOOFDSTUK 5.8. DIAMANTBEWERKING
5.8.0.1.
5.8.0.1. (04/10/2014 - ...)
HOOFDSTUK 5.9. DIEREN
Afdeling 5.9.1. Toepassingsgebied
5.9.1.1.
5.9.1.1. (26/11/2022 - ...)
5.9.1.2.
5.9.1.2. (01/03/2009 - ...)
Afdeling 5.9.2. [Bijkomende voorwaarden voor de beperking van ammoniakemissie (verv. BVR 18 maart 2016, art. 53, I: 5 september 2016)]
Stallen
5.9.2.1.
5.9.2.1. (... - ...)
```

### flemish-vlarem-ii-1995 p-f6bdfd88eced5cdfa1908858 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
Bijkomende [constructie- en gebruiksvoorwaarden (verv. BVR 7 juni 2013, art. 133, I: 20 september 2013)] voor stallen met betrekking tot de beperking van ammoniakemissie
5.9.2.1bis.
5.9.2.1bis. (16/10/2023 - ...)
Opslagplaatsen voor vaste dierlijke mest buiten de stal
5.9.2.2.
5.9.2.2. (01/10/2019 - ...)
Opslagplaatsen voor mengmest
5.9.2.3.
5.9.2.3. (... - ...)
5.9.2.3. (23/02/2017 - ...)
[Plaatsen voorzien voor mestbewerkings of mestverwerkingsinstallaties]
5.9.2.4.
5.9.2.4. (... - ...)
Afdeling 5.9.3. Algemene voorwaarden met betrekking tot de ligging van stallen
5.9.3.1.
5.9.3.1. (01/03/2009 - ...)
Afdeling 5.9.4. Bijkomende voorwaarden met betrekking tot de ligging van varkensstallen
Waarderingspunten
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b71f7b37dbcf6dd2d5f21a8f (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
5.9.4.1.
5.9.4.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.4.2.
5.9.4.2. (... - ...)
Verbods- en afstandsregels
5.9.4.3.
5.9.4.3. (05/03/2010 - ...)
5.9.4.4.
5.9.4.4. (05/03/2010 - ...)
5.9.4.5.
5.9.4.5. (01/03/2009 - ...)
5.9.4.6.
5.9.4.6. (05/03/2010 - ...)
Afdeling 5.9.5. Bijkomende voorwaarden met betrekking tot de ligging van pluimveestallen
Waarderingspunten
5.9.5.1.
5.9.5.1. (23/02/2017 - ...)
Waarderingspunten per inrichting
5.9.5.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-782ce479f1ad7ea19f0ab8f4 (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
5.9.5.2. (01/10/2019 - ...)
Verbods- en afstandsregels
5.9.5.3.
5.9.5.3. (16/10/2023 - ...)
Afdeling 5.9.6. Bijkomende voorwaarden met betrekking tot de ligging van stallen, andere dan varkens- en pluimveestallen
5.9.6.1.
5.9.6.1. (01/10/2019 - ...)
Afdeling 5.9.7. Voorwaarden met betrekking tot controle-inrichtingen
5.9.7.1.
5.9.7.1. (06/10/2024 - ...)
Afdeling 5.9.8. Voorwaarden met betrekking tot de beperking van de milieuhinder
Voorkoming van geurhinder bij verluchting van stallen
5.9.8.1.
5.9.8.1. (... - ...)
Voorkoming van stofhinder afkomstig van droogvoeder
5.9.8.2.
5.9.8.2. (... - ...)
Dierlijke mest
5.9.8.3.
5.9.8.3. (01/03/2009 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-e7fb8ed43c6d5f0885c7a6f8 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
Algemene milieuhygiënische maatregelen
5.9.8.4.
5.9.8.4. (01/10/2019 - ...)
Afvalwaters
5.9.8.5.
5.9.8.5. (23/02/2017 - ...)
Afdeling 5.9.9. Voorwaarden met betrekking tot het toezicht
5.9.9.1.
5.9.9.1. (... - ...)
5.9.9.2.
5.9.9.2. (04/10/2014 - ...)
5.9.9.3.
5.9.9.3. (... - ...)
5.9.9.4.
5.9.9.4. (20/09/2013 - ...)
Afdeling 5.9.10. Voorwaarden met betrekking tot bestaande stallen en mestopslagplaatsen
5.9.10.1.
5.9.10.1. (23/02/2017 - ...)
[Afdeling 5.9.11. Bijkomende voorwaarden met betrekking tot mestbewerking en/of mestverwerking bij stallen (ing. B.V.R. 19 september 2003, art. 19)]
5.9.11.1.
```

### flemish-vlarem-ii-1995 p-0d99a9b0ea761f5340d79af9 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
ART. 5.9.4.5. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-9e36bb5ba682e445a3b4b41e (cited by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
ART. 5.9.8.3. (vanaf 2009-03-01)
```

### flemish-vlarem-ii-1995 p-dd581538131ff379102787c8 (context by lk-d552c45d-03d3-46d8-b531-6c0ab8d51c1c)

```text
§ 1. Het uitspreiden of opslaan van vaste dierlijke mest of mengmest binnen de inrichting bui-ten de daartoe speciaal voorziene opslagruimten is verboden.
```

### flemish-vlarem-ii-1995 p-708dcd5c53bb0456b9209ea1 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20)

```text
ART. 6.5.1.2. (vanaf 2009-03-01)
De opslaginstallaties dienen beschermd tegen mechanische beschadigingen en elke vorm van aantasting o.a. door corrosie. De dichtheid van leidingen, koppelingen, kranen en toebehoren dient te allen tijde verzekerd. Niet toegankelijke leidingen dienen in een brandstofdichte greppel of buis geplaatst. Deze greppel of buis helt af naar een toegankelijke opvangput.
```

### flemish-vlarem-ii-1995 p-8de5ce5db15598241ea54e7e (cited by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
ART. 6.5.1.4. (vanaf 2009-03-01)
Alle openingen en aansluitingen aan de houder dienen geplaatst boven het maximumpeil van de opgeslagen brandstof, behalve voor bovengrondse houders dienend voor verwarmingsinstallaties zonder aanzuiging, zoals kachels.
```

### flemish-vlarem-ii-1995 p-e8d1f4c179641346b27c22a1 (cited by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.2. (vanaf 2009-03-01)
De aanvulling rond de houder dient te gebeuren met inert materiaal dat geen gevaar oplevert voor beschadiging of aantasting van de houder, zijn bekleding en de groeve. Bij metalen houders dient bijzondere aandacht besteed aan de mogelijke corrosie. Het aanvullingsmateriaal moet voldoende doorlatend zijn t.o.v. de brandstof, hiervoor mag de doorval van het zeefmonster door een zeef met maaswijdte 1,25 mm niet meer bedragen dan 15 % van zijn droge massa.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.7.2. (vanaf 2025-01-01)
Opslaginstallaties met ondergrondse houders die in gebruik zijn genomen vóór 1 januari 2025, blijven, in afwijking van artikel 6.5.5.1, de datum van de eerstvolgende controle behouden.
Na de controle, vermeld in het eerste lid, worden de periodieke controles uitgevoerd conform de periodiciteit, vermeld in artikel 6.5.5.1.
BIJLAGE 5.17.2. (vanaf 2025-01-01)
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-a75eb364186f783cfa3ba105 (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART 71. (vanaf 2024-12-31)
In artikel 90 van het besluit van de Vlaamse Regering van 24 juni 2022 tot wijziging van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, het besluit van de Vlaamse Regering van 19 juli 2013 tot regeling van de informatie-, preventie-, inperkings- en herstelplicht inzake milieuschade, het verzoek om maatregelen en de beroepsprocedure, het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, het besluit van de Vlaamse Regering van 3 mei 2019 tot wijziging van diverse besluiten inzake leefmilieu en landbouw wordt het jaartal “2025” vervangen door het jaartal “2027”.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9277940993c007a797e02c9a (cited by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART 72. (vanaf 2025-01-01)
Dit besluit treedt in werking op 1 januari 2025, met uitzondering van artikel 71, dat in werking treedt op 31 december 2024.
```

### flemish-vlarem-ii-plastic-pellets-fuels-storage-amendment-decree-2024-09-06 p-9c6e9421f3b3d5a7d74a6f7e (context by lk-8de5ce5d-b155-4824-aea5-4e7ea7c49b20, lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART 73. (vanaf 2025-01-01)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
BIJLAGE 1 (vanaf 2025-01-01)
Vervanging van bijlage 5.17.2 bij het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 5.17.2. Bouw en controle van vaste houders
1. Algemeen
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen die erkend is in de toepasselijke (deel)domeinen.
De controle op de bouw van in serie gebouwde houders mag beperkt worden tot één prototype per model.
Afzonderlijk gebouwde houders worden individueel gecontroleerd op de bouw. Dit betreft een ‘stukkeuring’.
De bouw en de controle op de bouw of prototypekeuring van alle vaste houders voor opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
De volgende bepalingen worden in elk geval beschouwd als code van goede praktijk in deze bijlage:
1° de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten;
2° de geharmoniseerde Europese normen, uitgegeven door het CEN op verzoek van de Europese Commissie, die in België in NBN-normen omgezet zijn;
3° de Europese normen, uitgegeven door het CEN, die in België in NBN-normen omgezet zijn;
4° de door de ISO uitgegeven standaarden;
5° de Belgische normen, uitgegeven door het NBN;
6° de (technische) richtlijnen, uitgegeven door de Vlaamse Instelling voor Technologische Onderzoek (VITO);
7° de internationale codes van goede praktijk van Europese lidstaten (onder meer DIN en NF);
8° de internationale codes van goede praktijk van niet-Europese lidstaten (API, ASME);
9° de technische voorschriften, uitgegeven in het kader van productcertificatie (onder meer Benor, KIWA, DIBt);
```

### flemish-vlarem-ii-1995 p-d72ab8a6af570589a25fd358 (cited by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21, lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.3. (vanaf 2009-03-01)
De houder dient zich te bevinden op ten minste 1 m van de grenzen van de percelen van derden en op meer dan 0,75 m van ondergrondse constructies die niet tot de opslaginstallatie behoren. De onderlinge afstand tussen de houders dient minstens 0,50 m te bedragen.
De groeve mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houders mogen door de wanden van de groeve gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de groeve gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders, rekening houdend met het eventuele aanvullingsmateriaal. Wanneer de houder een inhoud heeft van meer dan 2.000 liter, moet tussen de wanden van de houder en de wanden van de groeve een vrije ruimte bestaan van minstens 0,50 m breedte om het onderzoek van de houder mogelijk te maken; indien de groeve wordt opgevuld dient deze ruimte minstens 0,30 m te bedragen.
```

### flemish-vlarem-ii-1995 p-64355c1237098c156a1d4786 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
```

### flemish-vlarem-ii-1995 p-193d6f52d441ab3732c3f8d4 (cited by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
```

### flemish-vlarem-ii-1995 p-a9d07c8c51cab214f2b9eaf6 (context by lk-e8d1f4c1-7964-4346-a27c-22a1a7c49b21)

```text
6.5.4.3. (05/09/2016 - ...)
6.5.4.4.
6.5.4.4. (01/01/2025 - ...)
Afdeling 6.5.5. Periodieke controles, onderhoud en buitengebruikstelling
6.5.5.1.
6.5.5.1. (01/01/2025 - ...)
6.5.5.2.
6.5.5.2. (01/01/2025 - ...)
6.5.5.3.
6.5.5.3. (01/01/2025 - ...)
6.5.5.4.
6.5.5.4. (01/01/2025 - ...)
6.5.5.5.
6.5.5.5. (01/01/2025 - ...)
Afdeling 6.5.6. Erkende technici [... (geschr. BVR 1 maart 2013, art. 20)]
6.5.6.1.
6.5.6.1. (01/01/2025 - ...)
6.5.6.2.
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
```

### flemish-vlarem-ii-1995 p-2004d9b3c754b0decca56af1 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.3.4. (vanaf 2009-03-01)
Voor zover er een risico van oplichting van de houder ten gevolge van een onderdompeling in (grond)water bestaat, dient de houder stevig en onvervormbaar bevestigd aan een fundering of ballast waarvan het gewicht groter is dan de grootst mogelijk optredende opwaartse kracht.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d947a77fef4f29dffe75fa28 (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
6.3.0.4. (... - ...)
6.3.0.5.
6.3.0.5. (01/10/2019 - ...)
HOOFDSTUK 6.4. BEHEERSING VAN ASBEST
6.4.0.1.
6.4.0.1. (05/09/2016 - ...)
HOOFDSTUK 6.5. PARTICULIERE STOOKOLIETANKS MET EEN [INHOUD (verv. BVR 18 maart 2016, art. 158, I: 5 september 2016)] VAN MINDER DAN 5000 [KG (verv. BVR 16 mei 2014, art. 515, I: 1 juni 2015)]
Afdeling 6.5.1. Gemeenschappelijke bepalingen
6.5.1.1.
6.5.1.1. (01/01/2025 - ...)
6.5.1.2.
6.5.1.2. (01/03/2009 - ...)
6.5.1.3.
6.5.1.3. (01/01/2025 - ...)
6.5.1.4.
6.5.1.4. (01/03/2009 - ...)
6.5.1.5.
6.5.1.5. (01/01/2025 - ...)
Afdeling 6.5.2. Bepalingen voor opslaginstallaties met bovengrondse houders
6.5.2.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2017aed61506e6027dc736dd (cited by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
6.5.2.1. (20/09/2013 - ...)
6.5.2.2.
6.5.2.2. (01/01/2025 - ...)
Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders
6.5.3.1.
6.5.3.1. (01/01/2025 - ...)
6.5.3.2.
6.5.3.2. (01/03/2009 - ...)
6.5.3.3.
6.5.3.3. (01/03/2009 - ...)
6.5.3.4.
6.5.3.4. (01/03/2009 - ...)
6.5.3.5.
6.5.3.5. (01/03/2009 - ...)
Afdeling 6.5.4. De controle op de bouw van de houders en de plaatsing van een opslaginstallatie
6.5.4.1.
6.5.4.1. (01/01/2025 - ...)
6.5.4.1/1.
6.5.4.1/1. (01/01/2025 - ...)
6.5.4.2.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-1d30507da1cb9fc087cb820c (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
6.5.4.2. (01/01/2025 - ...)
6.5.4.3.
6.5.4.3. (05/09/2016 - ...)
6.5.4.4.
6.5.4.4. (01/01/2025 - ...)
Afdeling 6.5.5. Periodieke controles, onderhoud en buitengebruikstelling
6.5.5.1.
6.5.5.1. (01/01/2025 - ...)
6.5.5.2.
6.5.5.2. (01/01/2025 - ...)
6.5.5.3.
6.5.5.3. (01/01/2025 - ...)
6.5.5.4.
6.5.5.4. (01/01/2025 - ...)
6.5.5.5.
6.5.5.5. (01/01/2025 - ...)
Afdeling 6.5.6. Erkende technici [... (geschr. BVR 1 maart 2013, art. 20)]
6.5.6.1.
6.5.6.1. (01/01/2025 - ...)
6.5.6.2.
```

### flemish-vlarem-ii-1995 p-236d1a6e0ea211886920556c (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden. Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder.
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (cited by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-57f9242f2f2c88889da5e59f (context by lk-d72ab8a6-af57-4589-a25f-d358a7c49b22)

```text
ART 6.5.4.1/1. (vanaf 2025-01-01)
De houder wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwde houder wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde houders kan beperkt worden tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.2, die bij dit besluit is gevoegd. De exploitant beschikt voor elke in serie gebouwde houder over een verklaring van conformiteit, rekening houdend met de bepalingen, vermeld in bijlage 5.17.2, die bij dit besluit is gevoegd.
```

