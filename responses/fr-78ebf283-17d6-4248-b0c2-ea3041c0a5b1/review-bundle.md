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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5

- inputSha256: `ace686999eaaed6e407ef7e927413501c1ec62491621d3ce82023fa560e63102`
- dependencyDigests: `{"lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328": "96bd402dc394fce06ebff088bf748561c6a0395501d865170ebe01473fcdfd19"}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, first subparagraph, 4° (version from 1 January 2026; section 5.16.3, installations of subrubric 16.3): the report of the inspection of an air-conditioning system above 70 kW contains at least the result of the inspection and recommendations for a cost-efficient improvement of the energy performance of the inspected system; the operator sends a duplicate of the report to the owner of the building; the operator and the building owner keep the report available to the supervisor for at least five years","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL."}],"actor":{"text":"The operator of the classified installation, and the owner of the building.","evidenceIds":["e3"]},"action":{"text":"The operator sends a duplicate of the inspection report to the building owner; the operator and the building owner each keep the report available to the supervisor for at least five years.","evidenceIds":["e3"]},"conditions":[{"text":"Section 5.16.3 applies to the installations of subrubric 16.3 of the classification list (art. 5.16.3.1).","evidenceIds":["e4"]},{"text":"Concerns the report of the inspection of an air-conditioning system of more than 70 kW under the same point 4° (stated in lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328).","evidenceIds":["e5"]},{"text":"The report contains at least the result of the inspection and recommendations for a cost-efficient improvement of the energy performance of the inspected system.","evidenceIds":["e2"]}],"timing":[{"text":"The report is kept available for at least five years. Version from 1 January 2026.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"At least five years.","evidenceIds":["e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.3.3 only as '01/01/2026 - ...' (art. 5.16.3.1 as '... - ...') in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09): this record states the report rules, which bind a second actor (the building owner); the inspection duty and its exemptions are stated in lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328. The text does not say whether the report rules apply where an exemption of a) to c) removes the inspection.","Whether a given installation is classified under subrubric 16.3 was not assessed. Flie may store the report as the company's own document; it does not decide that an inspection is due or was done.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 5.16.3.3 § 3, 4° report content, duplicate to the owner and five-year availability."},{"type":"DEPENDS_ON","target":"lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328","evidenceIds":["e5"],"note":"The report is the report of the inspection stated in that record."}]}
```

## lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d

- inputSha256: `c31459e8762bd0b75573f01e988cb4cd04ae0e6c63c35a4d31925022e6c57b25`
- dependencyDigests: `{"lk-ae0bc4f1-359c-4106-be16-b08ea012be19": "81cf59bf8ac4ab194e49680bb21dbfb3ba05e2e1656057b15725d0c6268ccae2"}`
- passages: flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (context), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d","kind":"obligation","title":"VLAREM II art. 5.17.3.3.17, opening words (version from 23 February 2017): stores of dangerous gases in fixed tanks existing on 1 May 1999 (art. 5.17.3.3.1, § 2) meet arts. 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4 to 9, and 5.17.3.3.12 to 5.17.3.3.15","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"ART. 3.2.3.3. (vanaf 2016-09-05)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3"}],"actor":{"text":"Not named: the article states the requirement for the stores of dangerous gases referred to in art. 5.17.3.3.1, § 2, that is the stores existing on 1 May 1999.","evidenceIds":["e1","e2"]},"action":{"text":"The store meets the requirements of arts. 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 and 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 and 5.17.3.3.15.","evidenceIds":["e1"]},"conditions":[{"text":"The store is one referred to in art. 5.17.3.3.1, § 2: a store of dangerous gases in fixed tanks existing on 1 May 1999, to which subsection 5.17.3.3 otherwise does not apply.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The quoted version of art. 5.17.3.3.17 is dated from 23 February 2017.","evidenceIds":["e3"]},{"text":"VLAREM II art. 3.2.3.3 (version from 5 September 2016) provides that, save derogation in the provisions concerned, where running conditions as referred to in art. 3.2.3.2 are less strict than the provisions of the decree on the adaptation to the CLP Regulation, existing storage of dangerous products and flammable liquids meets those stricter and any additional requirements from 1 June 2016, except for listed provisions that apply from 1 June 2018, among them arts. 5.17.3.3.2 and 5.17.3.3.3.","evidenceIds":["e4","e5","e6"]}],"limitations":["The listed articles, including the periods of art. 5.17.3.3.8, are not restated here; the further requirements 1° to 4° of art. 5.17.3.3.17 are in lk-28b832bb-fc68-4570-963c-cd963dcc7983 (identification marks), lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1 (first examination and report), lk-d186f75b-30af-474f-8d0f-8e941f0a842d (owner supplies documents) and lk-f6373069-0c05-4f15-85f8-70adb2eac8a0 (operator keeps certificate and report available).","Whether the 'bestaande opslag' of art. 3.2.3.3 coincides with the stores existing on 1 May 1999 of art. 5.17.3.3.1, § 2 was not determined; the 1 June 2018 date has passed.","For liquefied commercial propane and butane, VLAREM II refers to the royal decree of 21 October 1968. Whether that decree still applies in Flanders is unsettled in the archived sources: Justel records its repeal from 1993 and also the annulment of the repealing decree by the Council of State (judgment 52.260 of 16 March 1995). The matter stays UNKNOWN here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","LR5 improvement 2026-12-25: created as an atomic successor of lk-0ed5eac7-3054-48d3-b327-35df478cc161 (VLAREM II art. 5.17.3.3.17) after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found that record compound; the other successors are lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-d186f75b-30af-474f-8d0f-8e941f0a842d, lk-f6373069-0c05-4f15-85f8-70adb2eac8a0.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0ed5eac7-3054-48d3-b327-35df478cc161","evidenceIds":["e1"],"note":"Atomic successor: the list of articles that apply to stores existing on 1 May 1999 (art. 5.17.3.3.17, opening words)."},{"type":"EXCEPTION_TO","target":"lk-ae0bc4f1-359c-4106-be16-b08ea012be19","evidenceIds":["e1","e2"],"note":"Applies the listed articles to the stores that art. 5.17.3.3.1, § 2, otherwise excludes."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e3"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.17.3.3.17. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee

- inputSha256: `d315996b60b4ebf7dcc90b6cf0c503aa887344df8a8bba198d8338abbe2939c0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78cb4f9a8cb1a88e68c8660a (context), flemish-vlarem-ii-1995/p-d6462a4e2b1c2cccaa5a5bd2 (cited), flemish-vlarem-ii-1995/p-e314e1aae33aa11d42d45f08 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee","kind":"obligation","title":"VLAREM II art. 5.32.8.2.2.1 (version from 1 October 2019; subsection 5.32.8.2.2, hot whirlpools, rubric 32.8): the text reads that the bottom of a swimming pool ('zwembad') permitted or acknowledged after 1 October 2019 is slip-resistant; whether it governs hot whirlpools (its placement) or every swimming pool (its wording) is unresolved and left to a human decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6462a4e2b1c2cccaa5a5bd2","versionStart":"2019-10-01","quote":"ART 5.32.8.2.2.1. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6462a4e2b1c2cccaa5a5bd2","versionStart":"2019-10-01","quote":"De bodem van een zwembad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."}],"actor":{"text":"The operator of a classified bath within section 5.32.8 (rubric 32.8).","evidenceIds":["e3"]},"action":{"text":"The bottom of the bath concerned, permitted or acknowledged after 1 October 2019, is slip-resistant; which bath is concerned is unresolved (see limitations).","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.32.8 applies to the installations of rubric 32.8 of the classification list, except installations attached to hotels or apartment buildings that are not open to the public (art. 5.32.8.1.1).","evidenceIds":["e3"]},{"text":"Permitted or acknowledged (vergund of geakteerd) after 1 October 2019.","evidenceIds":["e2"]}],"timing":[{"text":"Applies to baths permitted or acknowledged after 1 October 2019; article version from 1 October 2019.","evidenceIds":["e1","e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.32.8.2.2.1 only as '01/10/2019 - ...' and art. 5.32.8.1.1 as '09/03/2024 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","Open interpretation, for human decision: art. 5.32.8.2.2.1 is the first article under 'Onderafdeling 5.32.8.2.2. Hot whirlpools', heading 'Architectonische normen', and its neighbours (arts. 5.32.8.2.2.2 to 5.32.8.2.2.4) concern hot whirlpools, while swimming pools, therapy baths and natural pools have their own slip-resistance rule for the shallow part down to 1.35 m in art. 5.32.8.2.1.2 § 2 (stated in lk-19189dfb-c7fd-4f1e-a975-84746416710a). Two readings: (a) it applies to hot whirlpools, 'zwembad' being a drafting slip; (b) it applies to every swimming pool permitted or acknowledged after 1 October 2019, over the whole bottom. The text does not settle this; the placement favours (a). No authentic Gazette text, corrigendum or interpretation was read. Flie must not apply either reading as a rule, nor infer an exemption, until a human decides.","LR5 improvement 2026-12-24 (split from lk-e84218fd-1ad5-4e0c-b849-c68abbac078a): this record states art. 5.32.8.2.2.1 only; the immersion-bath rule of art. 5.32.8.3.1 is stated in lk-95cded9e-65db-4a51-8f62-f79fcce67055, after an Opus initial review (claude-w25-rev-a) and a GPT-6.2 review (chatgpt-20261221-lr7c-c8f172) that asked to keep the ambiguous article apart; the swimming-pool rule of art. 5.32.8.2.1.2 § 2 is no longer listed as a condition.","The rules bind the operator; a pool builder or renovator is concerned only through the operator's order.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e84218fd-1ad5-4e0c-b849-c68abbac078a","evidenceIds":["e2"],"note":"Atomic successor: art. 5.32.8.2.2.1 (subsection on hot whirlpools; 'zwembad' ambiguity kept open)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-09","evidenceIds":["e3","e1"],"note":"Latest start among the quoted parts: VLAREM II art. 5.32.8.1.1, which sets the scope of section 5.32.8, is archived in the version from 9 March 2024. Art. 5.32.8.2.2.1 itself has stood in this wording since 1 October 2019 and concerns pools permitted or acknowledged after that day, so the rule very probably applied from then. The date does not settle whether the article covers hot whirlpools only or every swimming pool."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-18d31b37-19af-41b4-af8e-3a54a04fbd28

- inputSha256: `94fb74b8e2b4d74989c71ae9d70df88302c440c79197491dcecceb0f40861a9b`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context), flemish-vlarem-ii-1995/p-8cc892f45fc83f89f3ac4353 (cited), flemish-vlarem-ii-1995/p-130414d4b37045b82d239545 (cited), flemish-vlarem-ii-1995/p-964d7cdaa6087cbe5e19ac4c (cited), flemish-vlarem-ii-1995/p-236d1a6e0ea211886920556c (cited), flemish-vlarem-ii-1995/p-8c947bf759a4d40ece351b1a (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-64355c1237098c156a1d4786 (context), flemish-vlarem-ii-1995/p-193d6f52d441ab3732c3f8d4 (cited), flemish-vlarem-ii-1995/p-a9d07c8c51cab214f2b9eaf6 (context), flemish-vlarem-ii-1995/p-bf6830a23512227aff866b4e (context), flemish-vlarem-ii-1995/p-ad2057b3fb29f367f1e29850 (cited), flemish-vlarem-ii-1995/p-fd31c82a7a5c35d1e4e534e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18d31b37-19af-41b4-af8e-3a54a04fbd28","kind":"obligation","title":"VLAREM II art. 6.5.3.1 § 3 (version from 1 January 2025; chapter 6.5, private heating-oil storage installations under 5,000 kg serving a dwelling; section 6.5.3, installations with underground tanks): the highest point of the tank lies at least 0.50 m below ground level; placing movable or immovable loads above the tank is avoided, and if it happens all measures are taken to prevent damage to the tank, among others by a sufficiently load-bearing cover that does not transfer the loads (apart from any backfill and cover material) to the tank; on its wording this covers tanks buried directly and tanks placed in a pit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8cc892f45fc83f89f3ac4353","versionStart":"2025-01-01","quote":"ART. 6.5.3.1. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-236d1a6e0ea211886920556c","versionStart":"2025-01-01","quote":"§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-236d1a6e0ea211886920556c","versionStart":"2025-01-01","quote":"Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-130414d4b37045b82d239545","versionStart":"2025-01-01","quote":"§ 1. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in rechtstreeks in de grond ingegraven houders toegelaten in :"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-964d7cdaa6087cbe5e19ac4c","versionStart":"2025-01-01","quote":"§ 2. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in houders geplaatst in een groeve toegelaten in :"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-193d6f52d441ab3732c3f8d4","quote":"Afdeling 6.5.3. Bepalingen voor opslaginstallaties met ondergrondse houders"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"ART. 6.5.7.1. (vanaf 2025-01-01)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ad2057b3fb29f367f1e29850","versionStart":"2025-01-01","quote":"Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels."}],"actor":{"text":"Owner or user of a private heating-oil storage installation within chapter 6.5 with an underground tank (the article is worded in the passive and names no addressee; an installer or groundworks contractor is not named by the text).","evidenceIds":["e2","e4"]},"action":{"text":"Places the tank so that its highest point is at least 0.50 m below ground level and avoids loads above it, or, if loads are placed there, takes all measures to prevent damage to the tank.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Chapter 6.5 applies to private storage installations whose fuel-oil tank holds less than 5,000 kg, serving the heating of a building used mainly as a dwelling (art. 6.5.1.1).","evidenceIds":["e4"]},{"text":"Section 6.5.3 is headed as provisions for storage installations with underground tanks. § 3 is not worded as limited to tanks buried directly in the ground (§ 1); on its wording it also covers tanks placed in a pit (groeve, § 2).","evidenceIds":["e7","e5","e6","e2"]},{"text":"If movable or immovable loads are nevertheless placed above the tank, all measures are taken to prevent damage to it, among others by a sufficiently load-bearing cover that does not transfer the loads (except any backfill and cover material) to the tank.","evidenceIds":["e3"]}],"exceptions":[{"text":"Existing tanks, i.e. tanks first filled before 1 August 1995: without prejudice to the chapter's other provisions, its prohibition and/or distance rules and its construction and installation methods do not apply to them; a tank that replaces an existing tank must meet the chapter's rules except the prohibition and/or distance rules (art. 6.5.7.1, stated in lk-48513488-4ec0-419b-862a-f3289e0ec0b7).","evidenceIds":["e8","e9","e10","e11"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"Highest point of the tank at least 0.50 m below ground level.","evidenceIds":["e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 6.5.3.1, 6.5.1.1 and 6.5.7.1 only as '01/01/2025 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c): this record states § 3 only; the permitted tank types of § 1 are stated in lk-9b773e05-63b1-445a-b206-d600bbd99c2e. The earlier record confined § 3 to directly buried tanks and left its scope open; two blind Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b) read it as covering all underground tanks of section 6.5.3, and the wording supports that: § 3 names no tank type, follows both § 1 (direct burial) and § 2 (pit), and sits in a section headed for underground tanks. No authority on this reading was consulted. The § 3 depth and load rule is not worded with the water-catchment reservation of §§ 1 and 2.","Directly relevant to groundworks, driveways and paving over buried heating-oil tanks in renovation projects; Flie does not decide that a cover is sufficiently load-bearing.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e6206e3f-adda-464a-9e9d-2ab0fa1ded1c","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 6.5.3.1 § 3 (depth and load rule for underground tanks)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1","e4","e8"],"note":"VLAREM II arts. 6.5.3.1 (depth and loads above the tank), 6.5.1.1 (scope) and 6.5.7.1 (existing tanks) are all archived in versions from 1 January 2025. An earlier wording of § 3 may have applied before this date; it is not archived. The exemption for tanks first filled before 1 August 1995 is part of these versions."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-22ddbc40-4f2d-419d-809f-a4e0c8085988

- inputSha256: `1e99bbf2d489fb1706d3f003e74fc40e67909f497ffc22648994d38dda6fa906`
- dependencyDigests: `{"lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56": "ee5cd23164e7b5bda0ed4329b3219109e457d777d72ebe7531f1a4c27d799fe5"}`
- passages: flemish-vlarem-ii-1995/p-406a8c8321bf296eb0375225 (context), flemish-vlarem-ii-1995/p-7092161ec63f90199ddea7d5 (cited), flemish-vlarem-ii-1995/p-e883cf182650ba895a87cf23 (context), flemish-vlarem-ii-1995/p-d26ecd875ff5f64e32748647 (context), flemish-vlarem-ii-1995/p-0fe4741f6beef2e9033e15ad (cited), flemish-vlarem-ii-1995/p-33ad535767c2693419686cef (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-c010b21e46f8964f1d336461 (context), flemish-vlarem-ii-1995/p-4618df812c03922a2eee3461 (cited), flemish-vlarem-ii-1995/p-5d2ef5fe76f7d45d0855075e (cited), flemish-vlarem-ii-1995/p-e1961126c2102ffaadb4764c (cited), flemish-vlarem-ii-1995/p-14bb781225c6837ce1709d66 (context), flemish-vlarem-ii-1995/p-8a8d08413bff1aae8efb638f (cited), flemish-vlarem-ii-1995/p-030301d4f9e9ab5b88e93c49 (cited), flemish-vlarem-ii-1995/p-0751baa7d49015bbe83d08cf (context), flemish-vlarem-ii-1995/p-ccc2a32aaa60b4b0a82f8207 (context), flemish-vlarem-ii-1995/p-7c562769709e03d36e1ee5c1 (context), flemish-vlarem-ii-1995/p-1b0bd9ce08a897a0098c7b03 (cited), flemish-vlarem-ii-1995/p-0ff62a3fd331e5eebcc43b26 (cited), flemish-vlarem-ii-1995/p-0ecec0351acc30204b3b3fd4 (cited), flemish-vlarem-ii-1995/p-0f953bc9c6a25f629f47bff2 (context), flemish-vlarem-ii-1995/p-506eade7d1273ebd5b0ea34a (cited), flemish-vlarem-ii-1995/p-cb9b329b7f66f0dbfae1c07d (context), flemish-vlarem-ii-1995/p-f687385a66d5083f9ebc7eec (context), flemish-vlarem-ii-1995/p-893ab63fd4143c759914c6dc (cited), flemish-vlarem-ii-1995/p-25fe7e84b865aa59f9ef7bbe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22ddbc40-4f2d-419d-809f-a4e0c8085988","kind":"obligation","title":"VLAREM II art. 5.6.1.3.6 § 4 (version from 1 June 2015; section 5.6.1, above-ground storage of flammable liquids, rubric 6.4): where the bund is made of earthen dams, the dams consist of very clayey, firm and well-compacted earth with slopes of at most 4/4 and a thickness at the top of at least 50 cm, the floor may be made of the same materials, the dams are sown with grass, and carefully calculated retaining walls of at most 1 m high may be built at their base","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7092161ec63f90199ddea7d5","versionStart":"2015-06-01","quote":"ART. 5.6.1.3.6. (vanaf 2015-06-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0fe4741f6beef2e9033e15ad","versionStart":"2015-06-01","quote":"§4. In geval de inkuiping wordt gemaakt van aarden afdammingen bestaan deze afdammingen uit zeer kleiachtige, vaste en stevig verdichte aarde, waarvan de hellingen maximaal 4/4 en de dikte op de bovenkant minstens 50 cm bedragen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0fe4741f6beef2e9033e15ad","versionStart":"2015-06-01","quote":"De vloer mag uit dezelfde materialen worden vervaardigd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0fe4741f6beef2e9033e15ad","versionStart":"2015-06-01","quote":"De dammen worden met gras bezaaid. Aan de basis mogen evenwel zorgvuldig berekende steunmuren van maximum 1 m hoogte, opgetrokken worden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4618df812c03922a2eee3461","versionStart":"2019-10-01","quote":"ART. 5.6.1.3.17. (vanaf 2019-10-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5d2ef5fe76f7d45d0855075e","versionStart":"2019-10-01","quote":"1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1961126c2102ffaadb4764c","versionStart":"2019-10-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-030301d4f9e9ab5b88e93c49","versionStart":"2019-10-01","quote":"§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a8d08413bff1aae8efb638f","versionStart":"2019-10-01","quote":"§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1b0bd9ce08a897a0098c7b03","versionStart":"2017-02-23","quote":"ART. 5.6.1.3.18. (vanaf 2017-02-23)"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ff62a3fd331e5eebcc43b26","versionStart":"2017-02-23","quote":"§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-506eade7d1273ebd5b0ea34a","versionStart":"2017-02-23","quote":"§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8."},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0ecec0351acc30204b3b3fd4","versionStart":"2017-02-23","quote":"§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-893ab63fd4143c759914c6dc","versionStart":"2016-09-05","quote":"Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8."}],"actor":{"text":"The operator of a store of flammable liquids classified under rubric 6.4 (the paragraph is worded in the passive and names no builder).","evidenceIds":["e2"]},"action":{"text":"Builds earthen dams of very clayey, firm and well-compacted earth with the stated slope and top thickness, and sows them with grass.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Section 5.6.1 applies to stores of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1).","evidenceIds":["e5"]},{"text":"Applies where the bund is made of earthen dams.","evidenceIds":["e2"]},{"text":"The floor may be made of the same materials as the dams.","evidenceIds":["e3"]}],"exceptions":[{"text":"Carefully calculated retaining walls of at most 1 m high may be built at the base of the dams.","evidenceIds":["e4"]},{"text":"Existing tanks (art. 5.6.1.3.17 § 1: tanks whose operation was permitted on 1 January 1993 or whose permit renewal was then pending; tanks in use on 1 September 1991 that were not classified under title I of the General Regulation for Labour Protection; tanks notified before 1 July 1993 under title I of VLAREM): the distance and prohibition rules and the provisions of the section on the construction and installation of the tanks, the associated pipes and the filling point do not apply to them (§ 2); the text there does not name the bund or the foundation. By way of derogation from § 4, existing tanks that are not part of a tank park had to comply with art. 5.6.1.3.6 by 1 January 2003 (§ 6). A replacement tank meets all rules of the chapter except the separation distances (§ 5).","evidenceIds":["e6","e7","e8","e9","e10"]},{"text":"Above-ground tanks of flammable liquids not classified before 1 June 2015 and classified in rubric 6.4 from that date: the distance and prohibition rules, the separation distances and the section's provisions on the construction and installation of the tanks, the associated pipes, the bund, the filling place and the filling point do not apply (art. 5.6.1.3.18 § 1); those that are not part of a tank park comply with art. 5.6.1.3.6 by 1 June 2020 at the latest, unless the permit says otherwise (§ 4); a replacement tank meets all rules of the section except the distance and prohibition rules and the separation distances (§ 2).","evidenceIds":["e11","e12","e13","e14"]}],"timing":[{"text":"Article version from 1 June 2015.","evidenceIds":["e1"]},{"text":"Art. 3.2.3.3: unless the provisions concerned derogate, where running conditions are less strict than the provisions adapting VLAREM II to the CLP Regulation, existing storage of dangerous products and flammable liquids meets those stricter provisions from 1 June 2016, except the listed provisions, among them art. 5.6.1.3.6 §§ 3, 4, 5 and 6, which apply from 1 June 2018 (stated in lk-529e9ceb-240d-444e-a6df-5309e187cd00).","evidenceIds":["e15"]}],"quantities":[{"text":"Slopes at most 4/4; thickness at the top at least 50 cm; retaining walls at most 1 m high.","evidenceIds":["e2","e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.6.1.3.6 and 5.6.1.3.2 as '01/06/2015 - ...', art. 5.6.1.1.1 as '01/06/2015 - ...', art. 5.6.1.3.17 as '01/10/2019 - ...' and art. 5.6.1.3.18 as '23/02/2017 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42): this record states art. 5.6.1.3.6 § 4 only; the other rules of arts. 5.6.1.3.2 and 5.6.1.3.6 are stated in lk-7c116ee8-0535-4e52-ac77-f2994619d011, lk-c24bbc56-fa7e-45fe-b562-74c835af6f5f, lk-fad4db37-a539-403d-b13a-65f742923bd3, lk-2a894660-847c-4cfe-8a49-cebc8a0efa99, lk-b2ee843e-4329-4339-8ce2-262e465bca76, lk-a9f72c59-4474-41b8-b682-dc5b8f922080. The classification rows of rubrics 6.4 and 17.3.2.1.1, the art. 1.1.2 definition and the content of annex 5.17.2 are no longer restated; the transitional rules of arts. 5.6.1.3.17 and 5.6.1.3.18 were added after two Opus initial reviews (claude-w25-rev-a, claude-w25-rev-b).","Whether a store is classified under rubric 6.4, and in which class, follows the rubric 6.4 record (lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56); liquid fuels labelled GHS02 are classified under rubric 17.3 instead (lk-220d70e6-d147-496a-839b-95f0be4b5c32) and fall under chapter 5.17. Whether a particular depot, yard or site tank is classified is not concluded here.","Art. 5.6.1.3.17 § 4 (compliance of existing tanks by 1 August 1999 or 2001, except the construction and placement of tanks and pipes and the construction and tightness of the bund of tank parks) and art. 5.6.1.3.18 § 7 (tanks permitted before 1 June 2015 under the former rubrics 17.2 or 17.3) were read and are not claimed; art. 5.6.1.3.18 §§ 1, 4 and 7 are also stated in lk-83637f00-8b4d-4643-96f6-e080808f3ffc. Read together, §§ 2 and 6 of art. 5.6.1.3.17 suggest that existing tanks in a tank park are not bound by art. 5.6.1.3.6; the text does not say so expressly.","For Flie: a construction company may be the contractor that builds a bund or tank foundation; Flie may hold the related documents as the company's own records but must not decide that a threshold is met or that the work complies.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ef7779ee-54ba-43bc-9d7b-71ab67dc9d42","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 5.6.1.3.6 § 4 (earthen dams)."},{"type":"DEPENDS_ON","target":"lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56","evidenceIds":["e5"],"note":"Scope is rubric 6.4 (art. 5.6.1.1.1 § 1); whether and in which class a store is classified is stated in the rubric 6.4 record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e6","e1"],"note":"Latest start among the quoted parts: art. 5.6.1.3.17 on existing tanks is archived in the version from 1 October 2019. VLAREM II art. 5.6.1.3.6 § 4, on earthen dams, itself dates from 1 June 2015, art. 5.6.1.3.18 from 23 February 2017 and art. 3.2.3.3 from 5 September 2016. The rule on the dams therefore applied earlier; for storage that existed on 1 June 2015 with less strict conditions, § 4 applied from 1 June 2018 (art. 3.2.3.3)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-28b832bb-fc68-4570-963c-cd963dcc7983

- inputSha256: `c362fc849213bdb1359180bd3ca05f6515352297951b9eb2d178d7055c834b80`
- dependencyDigests: `{"lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1": "4faa56f843e72be9e14e6d64478cc04e58e5f9a4d47a39837bbe08e821154d8e"}`
- passages: flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (context), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28b832bb-fc68-4570-963c-cd963dcc7983","kind":"obligation","title":"VLAREM II art. 5.17.3.3.17, 1° (version from 23 February 2017): the tank of a store of dangerous gases existing on 1 May 1999 carries identification marks (number, maximum working pressure, test pressure, letter E followed by the test date and the stamp of the recognised environmental expert), applied at the latest at the expert's first examination unless the tank was already checked and marked at construction","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"}],"actor":{"text":"Not named: the requirement is stated for the tank of a store of dangerous gases referred to in art. 5.17.3.3.1, § 2 (existing on 1 May 1999).","evidenceIds":["e1","e2","e3"]},"action":{"text":"The tank carries the identification marks: number, maximum working pressure, test pressure, and the letter E followed by the test date and the stamp of the recognised environmental expert.","evidenceIds":["e3"]},"conditions":[{"text":"The store is one referred to in art. 5.17.3.3.1, § 2: a store of dangerous gases in fixed tanks existing on 1 May 1999, to which subsection 5.17.3.3 otherwise does not apply.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"The marks need not be applied at the first examination if a recognised environmental expert already checked the tank at construction and it carries the letter E followed by the test date and the stamp of the expert in the discipline of tanks for gases or dangerous substances.","evidenceIds":["e5"]}],"timing":[{"text":"The marks are applied at the latest at the first examination by the recognised environmental expert.","evidenceIds":["e4"]},{"text":"That first examination must take place at the latest within the periods of art. 5.17.3.3.8 after the date of entry into force of 'dit besluit' (see lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1).","evidenceIds":["e6"]},{"text":"The quoted version of art. 5.17.3.3.17 is dated from 23 February 2017.","evidenceIds":["e7"]}],"limitations":["For liquefied commercial propane and butane, VLAREM II refers to the royal decree of 21 October 1968. Whether that decree still applies in Flanders is unsettled in the archived sources: Justel records its repeal from 1993 and also the annulment of the repealing decree by the Council of State (judgment 52.260 of 16 March 1995). The matter stays UNKNOWN here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","LR5 improvement 2026-12-25: created as an atomic successor of lk-0ed5eac7-3054-48d3-b327-35df478cc161 (VLAREM II art. 5.17.3.3.17) after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found that record compound; the other successors are lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-d186f75b-30af-474f-8d0f-8e941f0a842d, lk-f6373069-0c05-4f15-85f8-70adb2eac8a0.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0ed5eac7-3054-48d3-b327-35df478cc161","evidenceIds":["e3"],"note":"Atomic successor: the identification marks of the tank (art. 5.17.3.3.17, 1°)."},{"type":"DEPENDS_ON","target":"lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1","evidenceIds":["e4","e6"],"note":"The latest moment for the marks is the first examination, whose deadline and content are in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.17.3.3.17. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-290a6499-51fa-4200-9775-9b45211ccaf0

- inputSha256: `c848cd01179b91b2d7e05ea40990a7ef6d4fb97c935b94841f975416e3180c23`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-7031adb5640329e6c78901f1 (context), flemish-vlarem-ii-1995/p-c67e0db8ea46bb7d9310854e (cited), flemish-vlarem-ii-1995/p-a9c123f096449e8f9ccf302e (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context)

```json
{"schemaVersion":"1.1.0","id":"lk-290a6499-51fa-4200-9775-9b45211ccaf0","kind":"prohibition","title":"Groundwater extractions and borings in drinking-water protection zones (VLAREM II art. 6.9.1.1ter, from 1 October 2019): constructing or using groundwater extractions or borings, other than piezometers, deeper than 2.5 m below ground level and wholly or partly in a type I or II protection zone of a public water-supply extraction is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c67e0db8ea46bb7d9310854e","versionStart":"2019-10-01","quote":"Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."}],"actor":{"text":"Anyone who constructs or uses a groundwater extraction or boring.","evidenceIds":["e1","e2"]},"action":{"text":"Do not construct or use groundwater extractions or borings deeper than 2.5 m below ground level that lie wholly or partly in a type I or II protection zone of groundwater extractions for public water supply.","evidenceIds":["e1"]},"conditions":[{"text":"The zone is a type I or II protection zone delimited under the Flemish Government decree of 27 March 1985 on water-catchment areas and protection zones.","evidenceIds":["e1"]},{"text":"Chapter 6.9 applies to non-classified discharges into groundwater, groundwater extractions and borings.","evidenceIds":["e2"]}],"exceptions":[{"text":"Piezometers ('peilputten') are excluded from the prohibition.","evidenceIds":["e1"]}],"quantities":[{"text":"Depth threshold: deeper than 2.5 m below ground level ('maaiveld').","evidenceIds":["e1"]}],"limitations":["Whether a construction dewatering well or a geothermal or foundation boring counts as a 'grondwaterwinning' or 'boring' within this provision, and whether derogations exist elsewhere (permit, protection-zone rules), was not checked.","The current maps of protection zones were not consulted; Flie cannot determine from an address whether a site lies in such a zone.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1

- inputSha256: `4faa56f843e72be9e14e6d64478cc04e58e5f9a4d47a39837bbe08e821154d8e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (context), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context), flemish-vlarem-ii-1995/p-2cbfd3493fc2fc2aa55f4602 (context), flemish-vlarem-ii-1995/p-db41fda4fc80c77c1e860707 (cited), flemish-vlarem-ii-1995/p-8702a5aef11c0669a6e95ef2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1","kind":"obligation","title":"VLAREM II art. 5.17.3.3.17, 1° to 3° (version from 23 February 2017): for a store of dangerous gases existing on 1 May 1999, the first examination by a recognised environmental expert takes place at the latest within the periods of art. 5.17.3.3.8, covers compliance, the safety devices and the tank, and ends in a report that sets the period of further safe use","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-db41fda4fc80c77c1e860707","versionStart":"2016-09-05","quote":"§1. De periodieke onderzoeken worden uitgevoerd conform artikel 5.17.3.1.8, §2."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"2° het onderzoek, vermeld in punt 1°, omvat:\na) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;\nb) het nazien van de veiligheidstoestellen;\nc) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"}],"actor":{"text":"The recognised environmental expert carries out the examination and draws up the report; the article does not name who must have the examination carried out.","evidenceIds":["e6","e3"]},"action":{"text":"The first examination covers (a) the check of compliance with the decree and with the conditions of the environmental permit for the operation of the classified installation or activity, (b) the check of the safety devices and (c) the examination of the tank to make sure it offers sufficient safety guarantees. At that examination the expert draws up a report with the findings on compliance with the regulatory requirements and the imposed conditions, and sets in it the period during which, in the expert's opinion, the tank can still be used safely before it must undergo a new examination.","evidenceIds":["e5","e6","e7"]},"conditions":[{"text":"The store is one referred to in art. 5.17.3.3.1, § 2: a store of dangerous gases in fixed tanks existing on 1 May 1999, to which subsection 5.17.3.3 otherwise does not apply.","evidenceIds":["e1","e2"]},{"text":"Without conclusive documents, the recognised environmental expert examines the tank thoroughly and makes any other check the expert considers necessary.","evidenceIds":["e6"]}],"timing":[{"text":"The first examination takes place at the latest within the periods of art. 5.17.3.3.8 after the date of entry into force of 'dit besluit'; art. 5.17.3.3.8, § 1 refers for the periodic examinations to art. 5.17.3.1.8, § 2.","evidenceIds":["e3","e4"]},{"text":"The quoted version of art. 5.17.3.3.17 is dated from 23 February 2017.","evidenceIds":["e8"]}],"limitations":["'Dit besluit' is read, in the consolidated text, as VLAREM II itself; the date that results was not determined from the archived sources. Art. 5.17.3.3.8, § 1 (version from 5 September 2016) provides that the periodic examinations are carried out in accordance with art. 5.17.3.1.8, § 2; those periods are not restated here.","The owner's duty to give the expert the documents is in lk-d186f75b-30af-474f-8d0f-8e941f0a842d.","For liquefied commercial propane and butane, VLAREM II refers to the royal decree of 21 October 1968. Whether that decree still applies in Flanders is unsettled in the archived sources: Justel records its repeal from 1993 and also the annulment of the repealing decree by the Council of State (judgment 52.260 of 16 March 1995). The matter stays UNKNOWN here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","LR5 improvement 2026-12-25: created as an atomic successor of lk-0ed5eac7-3054-48d3-b327-35df478cc161 (VLAREM II art. 5.17.3.3.17) after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found that record compound; the other successors are lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-d186f75b-30af-474f-8d0f-8e941f0a842d, lk-f6373069-0c05-4f15-85f8-70adb2eac8a0.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0ed5eac7-3054-48d3-b327-35df478cc161","evidenceIds":["e5"],"note":"Atomic successor: the deadline, content and report of the first examination (art. 5.17.3.3.17, 1° to 3°)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e3","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.17.3.3.17. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328

- inputSha256: `96bd402dc394fce06ebff088bf748561c6a0395501d865170ebe01473fcdfd19`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-9c1ca820e9c3a8c1585974f6 (context), flemish-vlarem-ii-1995/p-f660237f78ba9688a5e91eb8 (cited), flemish-vlarem-ii-1995/p-fd93079f4308aeb744242792 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-energy-decree-2009/p-44a619b4a2c3fb9d46eefa4b (context), flemish-energy-decree-2009/p-919799b66148ab8069308a60 (cited), flemish-energy-decree-2009/p-447b7af81a86b2a8b60d5abe (context), flemish-energy-climate-various-provisions-2025-12-12/p-84df1f2cd73a65b8fa39c6ea (context), flemish-energy-climate-various-provisions-2025-12-12/p-0414579a2de727ab082964a6 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-5a2b0ecf1a126e960ee89c46 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, first subparagraph, 4°, and annex 5.16.8 (versions from 1 January 2026; section 5.16.3, installations of subrubric 16.3): the accessible parts of an air-conditioning system or combined air-conditioning and ventilation system with a nominal output of more than 70 kW are inspected every five years by a recognised airco energy expert (VLAREL art. 6, 1°, f)); a new system placed in or at a building that has more than 70 kW after its placement is first inspected within twelve months of commissioning; the inspection assesses the efficiency and sizing of the system against the building's cooling needs and covers the elements of annex 5.16.8; not required for systems under an agreed energy-performance criterion or contractual efficiency arrangement, systems managed by a utility or network operator with system-side performance monitoring, and non-residential buildings whose systems have building automation and control systems as referred to in art. 11.1/1.2 of the Energy Decree (archived version from 21 March 2026: systems that can at least continuously monitor, log and analyse energy use and allow its adjustment, benchmark the building's energy efficiency and detect efficiency losses, communicate and interoperate with connected technical building systems, and monitor indoor environmental quality)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f660237f78ba9688a5e91eb8","versionStart":"2026-01-01","quote":"De keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen omvat:\n1° een controle van de documentatie;\n2° een visuele inspectie van het systeem;\n3° een beoordeling van het correcte gebruik;\n4° een controle van een aantal werkingsparameters van het systeem."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f660237f78ba9688a5e91eb8","versionStart":"2026-01-01","quote":"De keuring wordt uitgevoerd aan de hand van de sjabloon waarvan het model ter beschikking wordt gesteld op de website van het Vlaams Energie- en Klimaatagentschap."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"De keuring is niet verplicht voor:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW."},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"4° de binnenmilieukwaliteit monitoren."},{"id":"e20","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:"},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-919799b66148ab8069308a60","versionId":"1540859","versionStart":"2026-03-21","quote":"2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW."},{"id":"e22","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-0414579a2de727ab082964a6","quote":"1° de zinsnede “12 kW” wordt vervangen door de zinsnede “70 kW”;"}],"actor":{"text":"The operator of a classified installation within section 5.16.3 (subrubric 16.3) that includes such a system; the inspection is carried out by a recognised airco energy expert (the sentence is worded in the passive).","evidenceIds":["e13","e2"]},"action":{"text":"Has the accessible parts of the system inspected every five years by a recognised airco energy expert, and a new system first inspected within twelve months after commissioning.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 5.16.3 applies to the installations of subrubric 16.3 of the classification list (art. 5.16.3.1).","evidenceIds":["e13"]},{"text":"Air-conditioning systems or combined air-conditioning and ventilation systems with a nominal output of more than 70 kW; for the first inspection, a new system placed in or at a building where more than 70 kW nominal output is present after its placement.","evidenceIds":["e2","e3"]},{"text":"The inspection includes an assessment of the efficiency and sizing of the system compared with the cooling needs of the building and, where relevant, taking into account the system's ability to optimise its performance under average operating conditions.","evidenceIds":["e4"]},{"text":"The elements of the inspection are in annex 5.16.8: a check of the documentation, a visual inspection of the system, an assessment of correct use and a check of a number of operating parameters, using the template whose model the Flemish Energy and Climate Agency makes available on its website; the Flemish energy minister may supplement or amend annex 5.16.8.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Not required for air-conditioning systems covered by an agreed energy-performance criterion or a contractual arrangement that states a level of energy-efficiency improvement (a); the approach must give the same overall result as the inspection and the systems must be subject to a regular assessment.","evidenceIds":["e8","e9","e12"]},{"text":"Not required for air-conditioning systems managed by a utility or network operator and therefore subject to system-side performance monitoring measures (b); the approach must give the same overall result as the inspection and the systems must be subject to a regular assessment.","evidenceIds":["e8","e10","e12"]},{"text":"Not required for non-residential buildings with one or more air-conditioning or combined systems equipped with building automation and control systems as referred to in art. 11.1/1.2 of the Energy Decree of 8 May 2009 (c); the exemption needs systems as described in that article, not any controls. In the archived version of art. 11.1/1.2 from 21 March 2026, the second paragraph says that the building automation and control systems referred to in its first paragraph can at least: 1° continuously monitor, log and analyse energy use and allow its adjustment; 2° benchmark the building's energy efficiency, detect efficiency losses of technical building systems and inform the person responsible for managing the facilities or technical installations about options to improve energy efficiency; 3° enable communication with connected technical building systems and other appliances in the building and be interoperable with technical building systems across different proprietary technologies, devices and manufacturers; 4° monitor indoor environmental quality. Its first paragraph requires such systems in non-residential buildings with heating or air-conditioning systems (or systems combined with ventilation) of more than 290 kW nominal output by 31 December 2025, and of more than 70 kW from 31 December 2029; its fourth paragraph lets the Flemish Government exempt certain buildings that meet the conditions of the first and second paragraphs from regular inspections of the accessible parts of air-conditioning or combined air-conditioning and ventilation systems of more than 70 kW.","evidenceIds":["e8","e11","e14","e15","e16","e17","e18","e19","e20","e21"]}],"timing":[{"text":"Every five years; a new system is first inspected within twelve months after commissioning. Version from 1 January 2026.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Threshold: nominal output of more than 70 kW.","evidenceIds":["e2","e3"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.16.3.3 and annex 5.16.8 only as '01/01/2026 - ...' (art. 5.16.3.1 as '... - ...') in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","LR5 improvement 2026-12-24 (split from lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09): this record states the inspection duty, its content and the exemptions; the report content and the duty to send and keep the report are stated in lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5. The efficiency and sizing assessment and the minister's power to amend annex 5.16.8 were added after an Opus initial review (claude-w25-rev-a) and a GPT-6.2 review (chatgpt-20261221-lr7c-c8f172); exemption c) now keeps its exact cross-reference.","LR5 improvement 2026-12-25 (Opus final reviews claude-w25-rev-a and claude-w25-rev-b, f1): the earlier statement that the archived flemish-energy-decree-2009 holds only the table-of-contents entry of Energy Decree art. 11.1/1.2 was wrong; that Codex Vlaanderen open-data copy holds its full text in the version from 21 March 2026 (version 1540859, passage p-919799b66148ab8069308a60), now quoted for exemption c). No earlier version of art. 11.1/1.2 is archived, so the wording that exemption c) referred to from 1 January 2026 to 20 March 2026 is unknown. Whether exemption c) also requires the building to fall within the first paragraph's output thresholds (more than 290 kW, from 31 December 2029 more than 70 kW) or only requires systems with the capabilities of the second paragraph is not settled by the text and is left open, as is whether a given building's system has those capabilities; further requirements the Flemish Government may set under the fifth paragraph of art. 11.1/1.2 were not assessed here. The building automation and control duty itself is stated in lk-dada9d71-3d6f-44c4-b0d1-019f076c135e and the inspection-exemption power in lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3. A consolidation is not the Belgian Official Gazette. VLAREL art. 6, 1°, f) (recognition of the airco energy expert) was not read.","Section 5.16.3 applies to classified refrigeration installations and heat pumps (subrubric 16.3); non-classified installations fall under chapter 6.8 (see lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69 and lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd), and the EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed, nor whether other Flemish energy rules mirror this inspection for non-classified systems.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e4f5b18a-6b0f-467b-bdd8-a75b78f63d09","evidenceIds":["e2","e3","e8"],"note":"Atomic successor: art. 5.16.3.3 § 3, 4° inspection duty, content and exemptions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-21","evidenceIds":["e14","e1","e22"],"note":"Latest start among the quoted parts: art. 11.1/1.2 of the Energy Decree, which describes the building automation systems that give an exemption, is archived in the version from 21 March 2026. The inspection rule in VLAREM II art. 5.16.3.3, § 3, 4°, with the 70 kW threshold, and annex 5.16.8 have applied since 1 January 2026; before that the threshold was 12 kW (art. 3 of the decree of 12 December 2025). Art. 5.16.3.1, on the scope, shows no start date. The 290 kW and 70 kW dates in the Energy Decree (31 December 2025 and 2029) concern another duty."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d186f75b-30af-474f-8d0f-8e941f0a842d

- inputSha256: `57a7a860a8fe2c789e2f2b98606f2f4ca431b4b500b66bdd8c43e088ee1336dc`
- dependencyDigests: `{"lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1": "4faa56f843e72be9e14e6d64478cc04e58e5f9a4d47a39837bbe08e821154d8e"}`
- passages: flemish-vlarem-ii-1995/p-5e6c12d37dc06a8a44cb0ee7 (context), flemish-vlarem-ii-1995/p-5aaf83faa9b0096411424869 (cited), flemish-vlarem-ii-1995/p-a1634b1c944b114de6e20a7b (context), flemish-vlarem-ii-1995/p-aebfeaa35e2e35ad48ad398b (context), flemish-vlarem-ii-1995/p-bb132bcccdcf5aa0f9698a4a (cited), flemish-vlarem-ii-1995/p-fe78480dc4a2bd4933e81a44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d186f75b-30af-474f-8d0f-8e941f0a842d","kind":"obligation","title":"VLAREM II art. 5.17.3.3.17, 3°, first clause (version from 23 February 2017): with a view to the first examination of a store of dangerous gases existing on 1 May 1999, the owner of the tank gives the environmental expert in the discipline of tanks for gases or dangerous substances all documents that make it possible to judge the safety of the tanks","jurisdiction":"BE-VLG","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bb132bcccdcf5aa0f9698a4a","versionStart":"2014-10-04","quote":"§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5aaf83faa9b0096411424869","versionStart":"2017-02-23","quote":"ART. 5.17.3.3.17. (vanaf 2017-02-23)"}],"actor":{"text":"The owner of the tank of a store of dangerous gases referred to in art. 5.17.3.3.1, § 2 (existing on 1 May 1999).","evidenceIds":["e3","e1","e2"]},"action":{"text":"Gives the environmental expert in the discipline of tanks for gases or dangerous substances all documents that make it possible to judge the safety of the tanks.","evidenceIds":["e3"]},"conditions":[{"text":"The store is one referred to in art. 5.17.3.3.1, § 2: a store of dangerous gases in fixed tanks existing on 1 May 1999, to which subsection 5.17.3.3 otherwise does not apply.","evidenceIds":["e1","e2"]}],"timing":[{"text":"With a view to the first examination (its deadline is in lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1).","evidenceIds":["e3"]},{"text":"The quoted version of art. 5.17.3.3.17 is dated from 23 February 2017.","evidenceIds":["e4"]}],"limitations":["No form, time limit before the examination or list of documents is stated beyond the quoted clause.","For liquefied commercial propane and butane, VLAREM II refers to the royal decree of 21 October 1968. Whether that decree still applies in Flanders is unsettled in the archived sources: Justel records its repeal from 1993 and also the annulment of the repealing decree by the Council of State (judgment 52.260 of 16 March 1995). The matter stays UNKNOWN here (open question Q-1b9e957f-df6d-4612-8d9b-2cb628dfbbb0).","The record does not show that a particular tank or depot is classified or complies.","Read in the archived Codex text of VLAREM II. The Official Gazette texts of the decrees that set these article versions were not read.","LR5 improvement 2026-12-25: created as an atomic successor of lk-0ed5eac7-3054-48d3-b327-35df478cc161 (VLAREM II art. 5.17.3.3.17) after the blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b found that record compound; the other successors are lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-f6373069-0c05-4f15-85f8-70adb2eac8a0.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0ed5eac7-3054-48d3-b327-35df478cc161","evidenceIds":["e3"],"note":"Atomic successor: the owner's duty to supply documents (art. 5.17.3.3.17, 3°, first clause)."},{"type":"DEPENDS_ON","target":"lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1","evidenceIds":["e3"],"note":"The documents are supplied with a view to the first examination stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of VLAREM II art. 5.17.3.3.17. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (context by lk-0bb54cf8-5d59-4af6-a59a-f14e3d153ba5, lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-5e6c12d37dc06a8a44cb0ee7 (context by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-d186f75b-30af-474f-8d0f-8e941f0a842d)

```text
ART. 5.17.3.3.16. (vanaf 2017-02-23)
Inbedrijfstelling van de opslagplaatsen
De opslagplaatsen mogen niet in bedrijf gesteld worden alvorens de exploitant in het bezit is van een verslag, opgesteld door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat de opslagplaats voldoet aan de voorschriften van dit besluit alsmede aan de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
De exploitant houdt het attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-5aaf83faa9b0096411424869 (cited by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-d186f75b-30af-474f-8d0f-8e941f0a842d)

```text
ART. 5.17.3.3.17. (vanaf 2017-02-23)
Bestaande opslagplaatsen
De opslagplaatsen voor gevaarlijke gassen, vermeld in artikel 5.17.3.3.1, §2, beantwoorden aan de voorschriften van artikel 5.17.3.3.1, 5.17.3.3.2, 5.17.3.3.3, 5.17.3.3.8, 5.17.3.3.9, 5.17.3.3.10, 5.17.3.3.11, §§ 4, 5, 6, 7, 8 en 9, 5.17.3.3.12, 5.17.3.3.13, 5.17.3.3.14 en 5.17.3.3.15, alsook aan de volgende voorschriften:
1° de houder draagt de volgende identificatiemerken: nummer, maximum dienstdruk, proefdruk, letter E gevolgd door de datum van de proef en door de ijkstempel van de erkende milieudeskundige; deze merken worden er ten laatste ter gelegenheid van het eerste onderzoek van de erkende milieudeskundige op aangebracht, tenzij de houder reeds bij de bouw door een erkend milieudeskundige werd nagezien en voorzien is van de voormelde letter E gevolgd door de datum van de proef en de ijkstempel van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen; dit eerste onderzoek moet ten laatste binnen de termijnen, vermeld in artikel 5.17.3.3.8, na de datum van inwerkingtreding van dit besluit plaatshebben;
2° het onderzoek, vermeld in punt 1°, omvat:
a) het nazicht van de naleving van de voorschriften van dit besluit en van de voorwaarden opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit;
b) het nazien van de veiligheidstoestellen;
c) het onderzoek van de houder om zich ervan te verzekeren dat hij voldoende veiligheidswaarborgen biedt;
3° met het oog op dat eerste onderzoek bezorgt de eigenaar van de houder aan de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen alle documenten die het mogelijk kunnen maken over de veiligheid van de houders te oordelen; bij gebrek aan bewijskrachtige documenten gaat de erkende milieudeskundige over tot een grondig onderzoek van de houder en tot elke andere controle die hij nodig acht; ter gelegenheid van dat onderzoek stelt de milieudeskundige een verslag op met zijn vaststellingen betreffende de naleving van de reglementaire voorschriften en van de opgelegde voorwaarden; hij bepaalt in dat verslag de termijn gedurende dewelke, naar zijn mening, de houder nog veilig kan gebruikt worden voordat hij aan een nieuw onderzoek moet onderworpen worden;
4° de exploitant houdt het eventuele attest van goedkeuring van de houder en het verslag van onderzoek ter beschikking van de burgemeester en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-a1634b1c944b114de6e20a7b (context by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-d186f75b-30af-474f-8d0f-8e941f0a842d)

```text
ART. 5.17.4.1.4. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-aebfeaa35e2e35ad48ad398b (context by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-d186f75b-30af-474f-8d0f-8e941f0a842d)

```text
§1. Met behoud van de toepasing van het koninklijk besluit van 21 oktober 1968 betreffende de opslagplaatsen voor vloeibaar gemaakte handelspropaan, handelsbutaan of mengsels daarvan in vaste ongekoelde houders, gewijzigd bij latere koninklijke besluiten, is deze subafdeling van toepassing op de opslagplaatsen voor gevaarlijke gassen, vermeld in rubriek 17.1.2.2 van de indelingslijst, in vaste houders.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-bb132bcccdcf5aa0f9698a4a (cited by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-d186f75b-30af-474f-8d0f-8e941f0a842d)

```text
§2. Behoudens wat bepaald is in artikel 5.17.3.3.17, is deze subafdeling niet van toepassing op de op 1 mei 1999 bestaande opslagplaatsen.
```

### flemish-vlarem-ii-1995 p-fe78480dc4a2bd4933e81a44 (context by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-28b832bb-fc68-4570-963c-cd963dcc7983, lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1, lk-d186f75b-30af-474f-8d0f-8e941f0a842d)

```text
ART. 5.17.3.3.2. (vanaf 2015-06-01)
Inrichting opslagplaatsen<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f687385a66d5083f9ebc7eec (context by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
ART 2.8.2.2. (vanaf 2016-09-05)
De Vlaamse BBT-studies worden opgesteld of herzien door de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Per Vlaamse BBT-studie wordt door de stuurgroep, vermeld in artikel 2.8.2.3, een begeleidingscomité samengesteld. Om de Vlaamse BBT-studies op te stellen, te herzien en waar nodig te actualiseren, organiseert en coördineert de door de Vlaamse Regering aangewezen onderzoeksinstelling de uitwisseling van informatie binnen het begeleidingscomité tussen de technische deskundigen die optreden als vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, de afdeling Milieu-Inspectie, de betrokken bedrijfstakken, de niet-gouvernementele organisaties die zich inzetten voor milieubescherming, en andere betrokken partijen.
Het begeleidingscomité komt minstens drie keer samen, één keer bij het opstarten van de Vlaamse BBT-studie en minstens twee keer om opeenvolgende ontwerpversies van de Vlaamse BBT-studie te bespreken.
Tijdens de bespreking over het pre-finale ontwerp wordt gestreefd naar consensus binnen het begeleidingscomité over de Vlaamse BBT-studie. De door de Vlaamse Regering aangewezen onderzoeksinstelling houdt rekening met de standpunten van het begeleidingscomité bij het opstellen van het finale ontwerp van de Vlaamse BBT-studie, en legt het finale ontwerp schriftelijk voor aan het begeleidingscomité. Als er binnen het begeleidingscomité geen consensus is over het finale ontwerp, worden de afwijkende standpunten en de argumentatie daarvoor vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
Het finale ontwerp wordt ook voorgelegd aan de stuurgroep, vermeld in artikel 2.8.2.3. Eventuele opmerkingen van de stuurgroep en de argumentatie daarvoor worden vastgelegd in een bijlage van de Vlaamse BBT-studie, samen met een repliek daarop van de door de Vlaamse Regering aangewezen onderzoeksinstelling.
De afgewerkte Vlaamse BBT-studie wordt toegankelijk gemaakt voor het publiek, ten minste via het internet.
```

### flemish-vlarem-ii-1995 p-893ab63fd4143c759914c6dc (cited by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
ART. 3.2.3.3. (vanaf 2016-09-05)
Behoudens afwijking in de desbetreffende bepalingen, wordt wanneer (bepaalde) lopende voorwaarden, als vermeld in artikel 3.2.3.2 minder streng zijn dan dit besluit die betrekking hebben op de aanpassing aan de CLP-verordening, bestaande opslag van gevaarlijke producten en brandbare vloeistoffen vanaf 1 juni 2016 aan deze strengere voorschriften en eventuele bijkomende voorschriften voldaan, behalve voor de hierna bepaalde voorschriften die vanaf 1 juni 2018 van toepassing zijn: artikel 4.1.7.1, 4.1.7.2, §§1 en 2, 5.5.1.6, §1, 5.6.1.1.4, §§§§3, 4, 5 en 6, 5.6.1.1.10, 5.6.1.3.6, §§§§3, 4, 5, 6, 5.6.1.3.7, 5.6.1.3.8, 5.7.1.3, §3, 5.7.1.4, §1, 5.17.3.3.2, 5.17.3.3.3, 5.17.4.1.6, 5.17.4.1.7, §1, 5.17.4.1.12, 5.17.4.1.16, 5.17.4.3.6, § 3, § 4, § 5 en § 6, 5.17.4.3.7 en 5.17.4.3.8.
```

### flemish-vlarem-ii-1995 p-25fe7e84b865aa59f9ef7bbe (context by lk-11bc3282-bb2d-40e4-a9e4-188ac38e574d, lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
ART 4.2.8.2.2. (vanaf 2016-09-05)
Voor het lozen van huishoudelijk afvalwater, afkomstig van een tijdelijke sanitaire installatie die geplaatst wordt in openlucht bij een publiek toegankelijke inrichting, moet een uitdrukkelijke schriftelijke toelating van de exploitant van de rioolwaterzuiveringsinstallatie verkregen worden.
In de aktename van de melding kunnen bijkomende voorwaarden in functie van de optimale werking van het afwaartse rioleringsstelsel, inclusief aanwezige overstorten, en van de rioolwaterzuiveringsinstallatie worden opgelegd.
```

### flemish-vlarem-ii-1995 p-78cb4f9a8cb1a88e68c8660a (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
a) de baders staan onder rechtstreeks en constant toezicht van ten minste één toezichthoudende persoon, die zich uitsluitend aan die activiteit wijdt en zich permanent in de buurt van de kaden bevindt;
b) de toezichthoudende personen zijn vertrouwd met reanimatietechnieken en worden ten minste één keer per jaar in die technieken geoefend. Het bewijs van deelname aan de meest recente bijscholing is door de toezichthouder consulteerbaar op de plaats van de exploitatie.
```

### flemish-vlarem-ii-1995 p-d6462a4e2b1c2cccaa5a5bd2 (cited by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
ART 5.32.8.2.2.1. (vanaf 2019-10-01)
De bodem van een zwembad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend.
```

### flemish-vlarem-ii-1995 p-e314e1aae33aa11d42d45f08 (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
ART 5.32.8.2.2.2. (vanaf 2019-10-01)
Waterbehandelingssysteem
Als het water ontsmet wordt op basis van chloor, is de hot whirlpool altijd aangesloten op een waterbehandelingssysteem dat deel uitmaakt van een inrichting met een zwembad, of op een bufferbak met een nuttige inhoud van ten minste 20 m3.
Het waterbehandelingssysteem voor hot whirlpools is uitgevoerd conform artikel 5.32.8.2.1.6, § 1, 1° tot en met 5°.
Het water heeft een debiet van 3 m3 per bader per uur en een turn-over van maximaal tien minuten.
Bij de doorstroming wordt 100% van het water via de bovenafvoer verwijderd.
Bij eenmalig gebruik van de hot whirlpool, hetzij eenmalig door één persoon of eenmalig maar gelijktijdig door verschillende personen, waarbij het aangevoerde water afkomstig is van een buffersysteem na de waterbehandelingsinstallatie, vervallen de vereisten vermeld in het derde en het vierde lid.
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (context by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-8cc892f45fc83f89f3ac4353 (cited by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
ART. 6.5.3.1. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-130414d4b37045b82d239545 (cited by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
§ 1. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in rechtstreeks in de grond ingegraven houders toegelaten in :
1° dubbelwandige houders uit metaal;
2° houders uit gewapend thermohardende kunststoffen;
3° houders uit roestvrij staal;
4° prefabconstructies bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst;
5° opslagsystemen die naar voorkoming van bodem- en/of grondwaterverontreiniging toe dezelfde waarborgen bieden als voormelde houders; deze opslagsystemen moeten worden aanvaard door een milieudeskundige erkend in de discipline houders voor gassen of gevaarlijke stoffen; een attest van deze aanvaarding wordt opgesteld en ondertekend door de voormelde milieudeskundige; dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-964d7cdaa6087cbe5e19ac4c (cited by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
§ 2. Met behoud van toepassing van de bepalingen van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones is de opslag van brandstoffen in houders geplaatst in een groeve toegelaten in :
1° de opslagwijzen vermeld in § 1;
2° enkelwandige houders uit metaal.
```

### flemish-vlarem-ii-1995 p-236d1a6e0ea211886920556c (cited by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
§ 3. Het hoogste punt van de houder moet minstens 0,50 m onder het maaiveld liggen. Het plaatsen van roerende of onroerende lasten boven de houder moet vermeden worden. Indien dit toch gebeurt moeten alle maatregelen genomen zijn om beschadigingen aan de houder te voorkomen o.a. door een voldoende draagkrachtige afdekking die de lasten (met uitzondering van het eventuele opvullings- en afdekkingsmateriaal) niet overdraagt op de houder.
```

### flemish-vlarem-ii-1995 p-8c947bf759a4d40ece351b1a (context by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
ART. 6.5.4.1. (vanaf 2025-01-01)
Opslaginstallaties worden geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een attest op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit attest vermeldt de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-64355c1237098c156a1d4786 (context by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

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

### flemish-vlarem-ii-1995 p-193d6f52d441ab3732c3f8d4 (cited by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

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

### flemish-vlarem-ii-1995 p-a9d07c8c51cab214f2b9eaf6 (context by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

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

### flemish-vlarem-ii-1995 p-bf6830a23512227aff866b4e (context by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
ART. 6.5.6.1. (vanaf 2025-01-01)
Onder gecertificeerde onderdelen van een installatie wordt verstaan de onderdelen waarvoor in uitvoering van ofwel de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling, ofwel een andere door de Vlaamse Regering goedgekeurde certificeringprocedure een attest van overeenkomst met de code van goede praktijk of technische specificatie werd afgeleverd.
```

### flemish-vlarem-ii-1995 p-ad2057b3fb29f367f1e29850 (cited by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

```text
ART. 6.5.7.1. (vanaf 2025-01-01)
Als bestaande houders worden beschouwd de houders die vóór 1 augustus 1995 een eerste maal zijn gevuld.
Onverminderd de overige bepalingen van dit hoofdstuk zijn de bepalingen van dit hoofdstuk betreffende de verbods- en/of afstandsregels alsmede de constructie- en de installatiewijzen niet van toepassing op bestaande houders.
Bij vervanging van de bestaande houder dient de nieuwe houder aan de voorschriften van dit hoofdstuk te voldoen, behalve voor wat betreft de verbods- en/of afstandsregels.
```

### flemish-vlarem-ii-1995 p-fd31c82a7a5c35d1e4e534e7 (context by lk-18d31b37-19af-41b4-af8e-3a54a04fbd28)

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

### flemish-vlarem-ii-1995 p-406a8c8321bf296eb0375225 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
ART. 5.6.1.3.2. (vanaf 2015-06-01)
De vaste houders worden gebouwd volgens bijlage 5.17.2.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-7092161ec63f90199ddea7d5 (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
ART. 5.6.1.3.6. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-e883cf182650ba895a87cf23 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§1. De inkuiping en de fundering voor vaste houders met een individueel waterinhoudsvermogen vanaf 10.000 l worden gebouwd volgens een code van goede praktijk onder het toezicht en volgens de richtlijnen van een architect, een burgerlijk ingenieur architect, een burgerlijk bouwkundig ingenieur of een industrieel ingenieur in de bouwkunde.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
Voor in klasse 1 of 2 ingedeelde opslagplaatsen bevestigt voormelde deskundige in een attest dat hij de aangewende code van goede praktijk aanvaardt en dat deze werd nageleefd.
```

### flemish-vlarem-ii-1995 p-d26ecd875ff5f64e32748647 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§3. De inkuiping is bestand tegen de inwerking van de opgeslagen vloeistoffen en is vloeistofdicht. De inkuiping heeft een voldoende sterkte om te weerstaan aan de vloeistofmassa die bij breuk uit de grootste in de inkuiping geplaatste houder kan ontsnappen.
De vloer is zodanig aangelegd dat de verspreiding van de lekvloeistoffen minimaal blijft en dat de lekvloeistoffen gemakkelijk kunnen worden verwijderd.
```

### flemish-vlarem-ii-1995 p-0fe4741f6beef2e9033e15ad (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§4. In geval de inkuiping wordt gemaakt van aarden afdammingen bestaan deze afdammingen uit zeer kleiachtige, vaste en stevig verdichte aarde, waarvan de hellingen maximaal 4/4 en de dikte op de bovenkant minstens 50 cm bedragen. De vloer mag uit dezelfde materialen worden vervaardigd. De dammen worden met gras bezaaid. Aan de basis mogen evenwel zorgvuldig berekende steunmuren van maximum 1 m hoogte, opgetrokken worden.
```

### flemish-vlarem-ii-1995 p-33ad535767c2693419686cef (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§5. Het doorvoeren van leidingen doorheen de inkuiping is alleen toegelaten als de dichtheid van de inkuiping verzekerd blijft.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-c010b21e46f8964f1d336461 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§2. ...
```

### flemish-vlarem-ii-1995 p-4618df812c03922a2eee3461 (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
ART. 5.6.1.3.17. (vanaf 2019-10-01)
```

### flemish-vlarem-ii-1995 p-5d2ef5fe76f7d45d0855075e (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijke, ongezonde of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding werd gedaan overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-e1961126c2102ffaadb4764c (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt gelden niet voor bestaande houders.
```

### flemish-vlarem-ii-1995 p-14bb781225c6837ce1709d66 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op de data, vermeld in onderstaande tabel, afhankelijk van de ligging.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Vanaf de datum van het eerste algemene onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-8a8d08413bff1aae8efb638f (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§5. Bij vervanging van de houders, vermeld in paragraaf 1, voldoet de nieuwe houder aan alle voorschriften van dit hoofdstuk, behalve voor wat betreft de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-030301d4f9e9ab5b88e93c49 (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§6. In afwijking van paragraaf 4, voldoen bestaande houders, die geen deel uitmaken van een tankenpark, uiterlijk op 1 januari 2003 aan artikel 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-0751baa7d49015bbe83d08cf (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§7. In bestaande tankenparken voor de opslag van brandbare vloeistoffen die gelegen zijn binnen een waterwingebied of een beschermingszone zijn sinds 1 augustus 1997 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-ccc2a32aaa60b4b0a82f8207 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de milieuvergunning, voldoen de bestaande houders uiterlijk op de data vermeld in onderstaande tabel aan dit hoofdstuk, met uitzondering van de voorschriften inzake:
1° de constructie en de plaatsing van de houders en van de leidingen mits evenwel voldaan wordt aan paragraaf 3;
2° de bouw en de vloeistofdichtheid van de inkuiping van tankenparken.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2, 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-7c562769709e03d36e1ee5c1 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§8. De producten mogen niet buiten de opslagruimte, die daartoe bestemd is, worden opgeslagen. De verplaatsbare lege gecontamineerde recipiënten die gevaarlijke producten hebben bevat, worden opgeslagen op een plaats, die hiervoor voorbehouden is en die duidelijk is aangegeven.
```

### flemish-vlarem-ii-1995 p-1b0bd9ce08a897a0098c7b03 (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
ART. 5.6.1.3.18. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-0ff62a3fd331e5eebcc43b26 (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§1. Voor bovengrondse houders waarin brandbare vloeistoffen in opslag zijn, die voor 1 juni 2015 niet ingedeeld waren en vanaf diezelfde datum ingedeeld worden in rubriek 6.4 van de indelingslijst, zijn de afstands- en verbodsregels en de scheidingsafstanden, alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen, de inkuiping, de vulplaats en het vulpunt niet van toepassing.
Aan de overige bepalingen van deze afdeling wordt voldaan uiterlijk op 1 juni 2016 indien gelegen binnen waterwingebied of beschermingszones en, 1 juni 2018 indien gelegen buiten waterwingebied of beschermingszones.
Het algemeen onderzoek, vermeld in artikel 5.6.1.3.14, §2, wordt, voorzover technisch mogelijk, een eerste maal uitgevoerd uiterlijk op 1 juni 2016 voor houders gelegen binnen waterwingebied of beschermingszones en op 1 juni 2018 voor houders gelegen buiten waterwingebied of beschermingszones.
In afwachting van dit algemeen onderzoek mogen de houders in gebruik worden gehouden. Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd conform artikel 5.6.1.3.14 en 5.6.1.3.15.
```

### flemish-vlarem-ii-1995 p-0ecec0351acc30204b3b3fd4 (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§2. Bij vervanging van de houders, vermeld in paragraaf 1, voldoen de nieuwe houders aan alle voorschriften van deze afdeling, behalve voor wat betreft de afstands- en verbodsregels en de scheidingsafstanden.
```

### flemish-vlarem-ii-1995 p-0f953bc9c6a25f629f47bff2 (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§3. De houders, vermeld in paragraaf 1, worden bij de hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit geacht bestaande houders te zijn, zoals vermeld in artikel 5.6.1.3.17, §1, tweede lid.
```

### flemish-vlarem-ii-1995 p-506eade7d1273ebd5b0ea34a (cited by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§4. In afwijking van paragraaf 1, voldoen de houders die in die paragraaf vermeld worden en die geen deel uitmaken van een tankenpark, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, uiterlijk op 1 juni 2020 aan artikel 5.6.1.3.1, 5.6.1.3.6, 5.6.1.3.7 en 5.6.1.3.8.
```

### flemish-vlarem-ii-1995 p-cb9b329b7f66f0dbfae1c07d (context by lk-22ddbc40-4f2d-419d-809f-a4e0c8085988)

```text
§5. In tankenparken met houders, vermeld in paragraaf 1, die gelegen zijn binnen een waterwingebied of een beschermingszone worden uiterlijk voor 1 juni 2017 waarnemingsbuizen geplaatst overeenkomstig artikel 5.6.1.3.11 tenzij deze reeds geplaatst zijn op basis van dit besluit.
Deze verplichtingen gelden eveneens binnen een termijn van 24 maanden na de datum van inwerkingtreding van het afbakeningsbesluit van een waterwingebied of een beschermingszone.
```

### flemish-vlarem-ii-1995 p-7031adb5640329e6c78901f1 (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART 6.9.1.1bis. (vanaf 2019-10-01)
De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden.
```

### flemish-vlarem-ii-1995 p-c67e0db8ea46bb7d9310854e (cited by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART 6.9.1.1ter. (vanaf 2019-10-01)
Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-a9c123f096449e8f9ccf302e (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART. 1.2.3.1. (vanaf 2020-04-03)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-2cbfd3493fc2fc2aa55f4602 (context by lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1)

```text
ART. 5.17.3.3.8. (vanaf 2016-09-05)
Periodiek onderzoek van de opslagplaatsen en van de houders
```

### flemish-vlarem-ii-1995 p-db41fda4fc80c77c1e860707 (cited by lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1)

```text
§1. De periodieke onderzoeken worden uitgevoerd conform artikel 5.17.3.1.8, §2.
```

### flemish-vlarem-ii-1995 p-8702a5aef11c0669a6e95ef2 (context by lk-6113cbd1-ae74-4da6-a17f-bc312d5bc5b1)

```text
§2. Veiligheidskleppen zijn uitwendig en uitgerust met een systeem dat toelaat zonder gasverlies en zonder het vooraf ledigen van de houder de veiligheidsklep te vervangen.
```

### flemish-vlarem-ii-1995 p-9c1ca820e9c3a8c1585974f6 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 8. Documentatie:
1° de exploitant moet bij een koelinstallatie of een warmtepomp op een goed toegankelijke plaats een instructiekaart beschik­baar hebben. Die instructiekaart moet ten minste vermelden:
a) indien van toepassing, de naam, het adres en het telefoon­nummer van de installateur en van de onder­houds­dienst. Indien de installatie gefluoreerde broeikasgassen als koelmiddel bevat, dan wordt de nominale koelmiddelinhoud zowel in metrische eenheid als in ton CO2-equivalent uitgedrukt. Indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden, moet dit vermeld worden in het logboek met de naam en het adres van het recyclage- of regeneratiebedrijf;
b) het type koelmiddel dat wordt gebruikt;
c) de maximaal toelaatbare werkdrukken (hoge- en lagedrukzij­de);
d) instructies over de wijze waarop een koelsys­teem in of buiten bedrijf kan worden gesteld;
e) instructies over de wijze waarop het koelsys­teem in geval van nood buiten werking kan wor­den ge­steld;
2° de beheerder van een koelinstallatie of een warmtepomp moet een in­stallatie­gebonden logboek bijhouden dat zich in de nabijheid van de installatie bevindt. Dat logboek kan ook geheel of gedeel­telijk uit een computerbe­stand bestaan. In dat logboek wordt, onder vermel­ding van datum, ten minste bijgehouden:
a) de datum van ingebruikname van de instal­latie met ver­melding van type koelmiddel en de nominale koelmiddelinhoud;
b) de aard van controle-, onderhouds-, herstel- en installa­tiewerkzaamheden die aan een installa­tie worden verricht;
c) alle storingen en alarmeringen met betrekking tot de ­installatie die mogelijk aanleiding kun­nen geven tot lekver­liezen;
d) de hoeveelheid koelmiddel dat aan een installatie wordt toegevoegd en het relatief lekverlies na elke bijvulling;
e) de hoeveelheid koelmiddel die uit een in­stalla­tie wordt afgetapt en de hoeveelheid koelmid­del die is afgevoerd, met vermelding van datum, vervoerder en bestemming;
f) een beschrijving en de resultaten van de lek­dicht­heidscon­troles;
g) significante periodes van buitenbedrijfstelling;
h) indien de installatie buiten dienst is gesteld : de maatregelen die genomen zijn om het koelmiddel terug te winnen en te verwijderen;
i) de voor- en achternaam en, indien van toepassing, het erkenningsnummer van de persoon die werkzaamheden en waarnemingen heeft verricht als genoemd onder a) tot en met h) en, indien van toepassing, de naam en het erkenningsnummer van de onderneming waarbij de persoon in dienst is;
j) indien van toepassing, een attest dat is afgegeven door de onder i) bedoelde persoon met betrekking tot de door hem verrichte handelingen.
3° om controle over de toegevoegde en afgetapte koel­middelen mogelijk te maken, moet de exploitant de volgende documenten ter beschikking van de toezicht­houdende ambtenaar houden:
a) de facturen met betrekking tot de aangekochte hoeveelheden koelmiddelen;
```

### flemish-vlarem-ii-1995 p-f660237f78ba9688a5e91eb8 (cited by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
b) het in sub 2° bedoelde logboek.
BIJLAGE 5.16.8. (vanaf 2026-01-01)
Bijlage 5.16.8. De elementen van de keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW in gebouwen, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°
De keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen omvat:
1° een controle van de documentatie;
2° een visuele inspectie van het systeem;
3° een beoordeling van het correcte gebruik;
4° een controle van een aantal werkingsparameters van het systeem.
De keuring wordt uitgevoerd aan de hand van de sjabloon waarvan het model ter beschikking wordt gesteld op de website van het Vlaams Energie- en Klimaatagentschap.
```

### flemish-vlarem-ii-1995 p-fd93079f4308aeb744242792 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
ART. 4.10.1.5. (vanaf 2026-07-20)
```

### flemish-energy-decree-2009 p-44a619b4a2c3fb9d46eefa4b (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 3. De verslaggever stelt vanaf zijn aanstelling tot bij de indiening van de EPB-aangifte een technisch EPB-dossier samen. Het technisch EPB-dossier geeft een overzicht van de tijdens de werken genomen maatregelen met de bijhorende bewijsstukken. Op basis van het technisch EPB-dossier stelt de verslaggever de uiteindelijke EPB-aangifte op.
Het technisch EPB-dossier kan volledig in elektronisch formaat zijn. Het wordt vijf jaar bewaard door de verslaggever en kan opgevraagd worden door het VEKA.
```

### flemish-energy-decree-2009 p-919799b66148ab8069308a60 (cited by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
Niet-residentiële gebouwen met verwarmingssystemen of met gecombineerde ruimteverwarmingsen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW en niet-residentiële gebouwen met airconditioningsystemen of gecombineerde airconditioningen ventilatiesystemen met een nominaal vermogen van meer dan 290 kW, hebben uiterlijk op 31 december 2025 gebouwautomatisering en -controlesystemen. Vanaf 31 december 2029 geldt deze eis voor een nominaal vermogen van meer dan 70 kW.
De gebouwautomatisering en -controlesystemen, vermeld in het eerste lid, kunnen ten minste:
1° het energieverbruik permanent controleren, bijhouden, analyseren en de bijsturing ervan mogelijk maken;
2° de energie-efficiëntie van het gebouw toetsen, rendementsverliezen van technische bouwsystemen opsporen, en de persoon die verantwoordelijk is voor het beheer van de voorzieningen of de technische installaties, informeren over de mogelijkheden om de energie-efficiëntie te verbeteren;
3° communicatie met verbonden technische bouwsystemen en andere apparaten in het gebouw mogelijk maken, en interoperabel zijn met technische bouwsystemen van verschillende soorten eigendomstechnologieën, toestellen en fabrikanten;
4° de binnenmilieukwaliteit monitoren.
De Vlaamse Regering kan uitzonderingen bepalen voor gevallen waar het technisch of economisch niet haalbaar is om gebouwen van gebouwautomatisering en -controlesystemen te voorzien.
De Vlaamse Regering kan voor bepaalde gebouwen die voldoen aan de voorwaarden, vermeld in het eerste en tweede lid, vrijstellingen bepalen met betrekking tot verplichtingen aangaande regelmatige keuringen van:
1° de toegankelijke delen van verwarmingssystemen of van gecombineerde ruimteverwarmings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW;
2° de toegankelijke delen van airconditioningsystemen of gecombineerde airconditionings-en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW.
De Vlaamse Regering kan bepalen hoe het nominaal vermogen berekend wordt en kan nadere vereisten bepalen voor een systeem voor gebouwautomatisering en -controle.
De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw of installatie opleggen dat het gebouw over een systeem voor gebouwautomatisering en -controle beschikt.
```

### flemish-energy-decree-2009 p-447b7af81a86b2a8b60d5abe (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
§ 1. De Vlaamse Regering kan de eigenaars, de houders van een zakelijk recht of gebruikers van een gebouw opleggen dat het gebouw over een energieprestatiecertificaat moet beschikken. De Vlaamse Regering kan een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
Het energieprestatiecertificaat bevat referentiewaarden op basis waarvan de energieprestaties van het gebouw kunnen worden beoordeeld en vergeleken met die van andere gebouwen. In het energieprestatiecertificaat worden ook aanbevelingen opgenomen voor de kostenefficiënte verbetering van de energieprestatie van het gebouw of tips voor goed gebruikersgedrag.
De Vlaamse Regering bepaalt de berekeningsmethode, de verdere inhoud en de vorm van het energieprestatiecertificaat.
De Vlaamse Regering kan ook nadere regels vastleggen voor de labeling van gebouwen, gebouweenheden of groepen van gebouwen en gebouweenheden. De Vlaamse Regering kan daarbij bepalen dat gebouwen, gebouweenheden of groepen van gebouwen of gebouweenheden een minimaal energieprestatielabel behalen. De Vlaamse Regering kan daarbij een onderscheid maken naar type van gebouw of gebouweenheid.
De geldigheidsduur van een energieprestatiecertificaat kan niet langer zijn dan tien jaar. De Vlaamse Regering bepaalt de gevallen waarin een energieprestatiecertificaat kan worden ingetrokken of aangepast.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-84df1f2cd73a65b8fa39c6ea (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
Artikel 2. ( 08/01/2026 - ... )
In artikel 4.10.1.2, §4, van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2005, vervangen bij het besluit van de Vlaamse Regering van 7 juni 2013 en gewijzigd bij het besluit van de Vlaamse Regering van 6 september 2019, worden de woorden “vijf maanden” vervangen door de woorden “tien maanden”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0414579a2de727ab082964a6 (cited by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
Artikel 3. ( 01/01/2026 - ... )
In artikel 5.16.3.3, §3, 4°, van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 8 januari 2021, worden de volgende wijzigingen aangebracht:
1° de zinsnede “12 kW” wordt vervangen door de zinsnede “70 kW”;
2° de zin “Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 12 kW wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd.” wordt vervangen door de zin “Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd.”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-5a2b0ecf1a126e960ee89c46 (context by lk-9324ce56-5e2a-4f83-8c8d-3c3d4d46f328)

```text
Artikel 4. ( 01/01/2026 - ... )
In bijlage 5.16.8 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 8 januari 2021, worden de volgende wijzigingen aangebracht:
1° in het opschrift wordt de zinsnede “12 kW” vervangen door de zinsnede “70 kW”;
2° de woorden “de informaticatoepassing die ter beschikking wordt gesteld op de website van de Vlaamse overheid” worden vervangen door de woorden “de sjabloon waarvan het model ter beschikking wordt gesteld op de website van het Vlaams Energie- en Klimaatagentschap”.
```

