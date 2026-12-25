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
  "seconds": 16.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 7af0f307c027db97ebf94c2d997fabf9b4083058"
 }
]
```

## lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03

- inputSha256: `4455c26a1fe8112b36894faff7320fc0f75b6eee9818df1c79bcf2cdbbfa446a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-467244ffe31f33893a22bbed (context), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (cited), flemish-vlarem-ii-1995/p-9901f32affe21d748a0012f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03","kind":"obligation","title":"Post-cleaning spray tests and extraction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8fd0bb3bf80e4140e548aa2","versionStart":"2006-08-01","quote":"§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8fd0bb3bf80e4140e548aa2","versionStart":"2006-08-01","quote":"Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen."}],"actor":{"text":"Operator performing spray-gun tests after cleaning","evidenceIds":["e1","e2"]},"action":{"text":"Perform tests in an extraction-equipped cleaning machine or separate extraction-equipped room and capture sprayed coating or cleaning agents.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d

- inputSha256: `c5d83a757f5bce3dff3540dfddb526773708d7398fc53e49546415e1678103e1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context), flemish-vlarem-ii-1995/p-6f3ef1699b4485562e99b58f (cited), flemish-vlarem-ii-1995/p-26c8c6a1be363269fae2242a (cited), flemish-vlarem-ii-1995/p-81bb6e926d1d09d16a7d015e (cited), flemish-vlarem-ii-1995/p-726cf1a7afb0579acacec5e1 (cited), flemish-vlarem-ii-1995/p-4ee05c09a86dcdb09e92a84c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d","kind":"obligation","title":"VLAREM II art. 5.53.6.1/1.2 (permanent dewatering of existing constructions, subrubric 53.5, version from 8 April 2025): by derogation from art. 5.53.4.1, a dewatering subject to a permit has at least one observation well with a filter in the aquifer to be lowered, representative and usable for control, unless water drains by gravity to a collection sump; the pumps are automatically controlled on the level in the pump or collection well or in separate observation wells so that the groundwater is not lowered further than necessary, the necessary lowering being set per construction; for activities permitted (or acknowledged) before 1 July 2025 these apply from 1 July 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f3ef1699b4485562e99b58f","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26c8c6a1be363269fae2242a","versionStart":"2025-04-08","quote":"ART 5.53.6.1/1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81bb6e926d1d09d16a7d015e","versionStart":"2025-04-08","quote":"§1. In afwijking van artikel 5.53.4.1 wordt er bij een vergunningsplichtige bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81bb6e926d1d09d16a7d015e","versionStart":"2025-04-08","quote":"Voor activiteiten die voor 1 juli 2025 zijn vergund, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.\nDe bepalingen van deze paragraaf gelden niet als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-726cf1a7afb0579acacec5e1","versionStart":"2025-04-08","quote":"§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.\nEr wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.\nVoor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026."}],"actor":{"text":"Operator of a dewatering of subrubric 53.5 (permit-requiring for the observation well rule).","evidenceIds":["e1","e3"]},"action":{"text":"Places at least one representative observation well and controls the pumps automatically so the groundwater is not lowered further than necessary.","evidenceIds":["e3","e5"]},"conditions":[{"text":"Observation well rule applies to a permit-requiring dewatering; the necessary lowering is determined per construction.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Observation well not required when the water drains by gravity to a collection sump pumped from there.","evidenceIds":["e4"]}],"timing":[{"text":"For activities permitted before 1 July 2025 the well rule applies from 1 July 2026; for activities permitted or acknowledged before 1 July 2025 the control rule applies from 1 July 2026.","evidenceIds":["e4","e5"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1/1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1/1 applies to subrubric 53.5 (art. 5.53.6.1/1.1); art. 4.2.1.2 describes such dewatering as needed to make or keep possible the use of constructions or sites already built (for example basements or underground car parks). The VLAREM I rubric text and any permit conditions were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a

- inputSha256: `d0f101d03c44b6ccda05ace64df50c429296f06c7f5a2da1eec45e2afd0e3b27`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (context), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a","kind":"obligation","title":"Archived corrosion measurement equipment verification log","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden."}],"actor":{"text":"Competent corrosion expert or bureau","evidenceIds":["e1"]},"action":{"text":"Maintain instruments and associated equipment in good condition, check accuracy regularly and keep a log of verifications.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Technical annex passage with inherited, unreliable article label; confirm annex identity and applicability in the original before use."]}
```

## lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b

- inputSha256: `2f62d53b9f8b437882151e33f5e92b8f73fea514f26741e7d3339e83dbcfa333`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (context), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b","kind":"obligation","title":"Archived cathodic protection coating requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd."}],"actor":{"text":"Party applying cathodic protection to a metal tank","evidenceIds":["e1"]},"action":{"text":"Use suitable external coating that is inert, electrically insulating and adheres to metal; remove stones and materials that may damage it when backfilling the tank trench.","evidenceIds":["e1"]},"conditions":[{"text":"Cathodically protected metal tank.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule.","Technical annex passage with inherited, unreliable article label; confirm annex identity and applicability in the original before use."]}
```

## lk-ec4a8a8a-9b68-46b4-964a-097304c5c578

- inputSha256: `ddfb801bf928d53d8101bfe2b0f40c50c854f5b0a4eddc2d45d2e9d663a58e17`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b40eeb92da65d11056e702dd (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (cited), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec4a8a8a-9b68-46b4-964a-097304c5c578","kind":"threshold","title":"VLAREM II art. 4.2.9.1 § 3, 1° and 2° (version from 8 April 2025): dewatering water that the dewatering cascade allows to be discharged may, unless the permit states otherwise, be discharged directly or indirectly into ordinary surface water only with pH between 6.5 and 9 (or the natural groundwater pH), BOD5 at most 25 mg/l, settleable matter at most 0.5 ml/l, suspended solids at most 60 mg/l, perchloroethylene-extractable apolar substances at most 5 mg/l and surfactants at most 3 mg/l; discharge of annex 2C hazardous substances is avoided as far as possible with best available techniques","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a3063657d44c3313626995d","versionStart":"2025-04-08","quote":"ART 4.2.9.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.\nDe bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:\na) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\nb) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\nc) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:\n1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);\n2) 60 milligram per liter voor de zwevende stoffen;\n3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;\n4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;"}],"actor":{"text":"Operator discharging dewatering water (rubric 3.8) into ordinary surface water.","evidenceIds":["e2","e4"]},"action":{"text":"Meets the listed discharge limits unless the environmental permit states otherwise, and prevents discharge of annex 2C hazardous substances as far as possible by best available techniques.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to dewatering water that may be discharged under the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2.","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the natural groundwater pH (annex 2.4.1, art. 2) is above 9 or below 6.5, that natural pH may be used to set the pH limits.","evidenceIds":["e4"]},{"text":"The environmental permit may state other conditions.","evidenceIds":["e4"]}],"timing":[{"text":"Article version applicable from 8 April 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"pH not above 9 and not below 6.5; BOD (5 days, 20 °C) at most 25 mg O2/l; settleable matter 0.5 ml/l (two-hour static settling); suspended solids 60 mg/l; perchloroethylene-extractable apolar substances 5 mg/l; sum of anionic, non-ionic and cationic surfactants 3 mg/l.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.9.1 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Volume and quality of discharged dewatering water are measured under section 5.53.3 and subsections 5.53.6.1 and 5.53.6.1/1 (§ 2, p-98e485dc9a4e8e263c9b4f4a, read as context). Annex 2C limits for hazardous substances (§ 3, 4°) and the 18-month transition of § 4 were not restated.","Values must not be shown to users as a verified compliance check: measurement method, sampling and the permit's own conditions decide compliance.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ed7cc86b-232b-4681-b7d5-4771d0411645

- inputSha256: `c2bdc9c7587df0cef6a0b2651966b1c1ba87c98a7dc49c15ec9727213bfb99d0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e8341ff4854a270e65b9cc72 (context), flemish-vlarem-ii-1995/p-12bff5a63d0fd68cf8154a56 (cited), flemish-vlarem-ii-1995/p-06108d05439a19ec28b4557b (context), flemish-vlarem-ii-1995/p-7d0aede89e6c264a85c17d66 (context), flemish-vlarem-ii-1995/p-84d4d6cac29cc2a747f53246 (cited), flemish-vlarem-ii-1995/p-47dc5c3f1c8d1821cb3ae67d (cited), flemish-vlarem-ii-1995/p-c97e85c9c4508de9503e3803 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed7cc86b-232b-4681-b7d5-4771d0411645","kind":"deadline","title":"VLAREM II art. 2.7.1.2, second paragraph (version from 1 August 2006): OVAM sends the yearly reports on art. 5.2.4.1.6 § 2 permits to the European Commission every three years through the appropriate channels, as part of the art. 2.7.1.1 report on the implementation of Directive 1999/31/EC, which is sent within nine months after the end of the three-year period it covers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-12bff5a63d0fd68cf8154a56","versionStart":"2006-08-01","quote":"Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-84d4d6cac29cc2a747f53246","versionStart":"2013-09-20","quote":"§ 1. Overeenkomstig artikel 15 van de EG-richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van deze EG-richtlijn"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47dc5c3f1c8d1821cb3ae67d","versionStart":"2013-09-20","quote":"§ 2. Het verslag wordt aan de Europese Commissie toegezonden, telkens binnen negen maanden na afloop van de periode van drie jaar waarop het betrekking heeft."}],"actor":{"text":"OVAM (Openbare Vlaamse Afvalstoffenmaatschappij).","evidenceIds":["e2"]},"action":{"text":"Sends the yearly reports on permits issued under art. 5.2.4.1.6 § 2 to the European Commission through the appropriate channels, as part of the reporting under art. 2.7.1.1.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Every three years.","evidenceIds":["e2"]},{"text":"The art. 2.7.1.1 report, of which these reports form part, is sent within nine months after the end of the three-year period it covers (art. 2.7.1.1 § 2).","evidenceIds":["e2","e4"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text (flemish-vlarem-ii-1995, SHA-256 1acee144…). Currency: the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) shows art. 2.7.1.2 only in its version from 1 August 2006, art. 2.7.1.1 in its version from 20 September 2013 and art. 5.2.4.1.6 in its version from 4 October 2014, with the quoted wording. Archived Codex Vlaanderen consolidations only; the Belgian Official Gazette texts of the amending decrees were not read.","EU law: art. 2.7.1.2 implements Council Decision 2003/33/EC (annex, point 2) and art. 2.7.1.1 implements art. 15 of Directive 1999/31/EC; neither EU text, nor any later amendment of them (such as by Directive (EU) 2018/850), is archived. Whether the EU reporting duty or its cadence has changed is therefore unknown; this record states only the Flemish rule as consolidated.","An internal duty of OVAM (the Flemish waste agency); it imposes nothing on a landfill operator or a construction company.","LR5 improvement 2026-12-25: split from lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03 by paragraph: the three-yearly forwarding to the European Commission (second paragraph of art. 2.7.1.2, tied to the art. 2.7.1.1 report) is a separate step from the yearly report of the first paragraph, which is lk-62bb2f9c-7d54-4153-8be5-54cd99e2df7e. Quotations re-checked against the archived Codex text.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-12bff5a6-3d0f-468c-b815-4a56b8d51c03","evidenceIds":["e2"],"note":"Atomic successor: art. 2.7.1.2, second paragraph (three-yearly forwarding to the European Commission)."}]}
```

## lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19

- inputSha256: `eb864f8eec5baec2f78efca7d41d5323933e0a7d8e7e11cc1e181bce1e40994d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ee43945e5b612f891767ea6d (context), flemish-vlarem-ii-1995/p-ee22fec544a676d7a90e40a5 (cited), flemish-vlarem-ii-1995/p-fb4fa37b2befc673f9a2ddcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19","kind":"reference","title":"Ambient immission measurement reference standard","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ee22fec544a676d7a90e40a5","versionStart":"2011-01-01","quote":"Als referentiestandaard voor immissiemetingen als vermeld in artikel 1.3.4.1, gelden de ijkbank van de Vlaamse Milieumaatschappij en de Intergewestelijke Cel voor Leefmilieu (IRCEL)."}],"actor":{"text":"Party conducting immission measurements under article 1.3.4.1","evidenceIds":["e1"]},"action":{"text":"Use the calibration bench of VMM and IRCEL as reference standard.","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e

- inputSha256: `d5a33c627ba19581f3e179e76194d28601b86c4de993f4fa80930df01f866f17`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (context), flemish-vlarem-ii-1995/p-f1f4d7ddbbcae6c739923629 (cited), flemish-vlarem-ii-1995/p-ae3701476f7e79e5faa5231a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e","kind":"exception","title":"Archived pressure equipment conformity presumption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven."}],"actor":{"text":"Party assessing pressure equipment or assembly conformity","evidenceIds":["e1","e2"]},"action":{"text":"Treat the specified construction, tightness test and safety provisions as met where EC declaration of conformity and CE marking are present; continue observing legal marking and labelling requirements after commissioning.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Presumption does not apply if a user inspectorate drew up the declaration.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."]}
```

## lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e

- inputSha256: `0b56cf62ea856844625f3801e96414262573b3e4194d7b46e3a7693a404bdc45`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (context), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (cited), flemish-vlarem-ii-1995/p-8d5af81093c30c63f5356ff6 (cited), flemish-vlarem-ii-1995/p-650ac53b0a3540498512d5d5 (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-070110455d009df6ac93da7e (context), flemish-vlarem-ii-1995/p-a4f719620cb1b8ebb3676a11 (cited), flemish-vlarem-ii-1995/p-b98214dd7a96cf00315ddee4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e","kind":"obligation","title":"VLAREM II annex 5.53.1, chapter 5, point 6 (borings for cathodic protection of gas pipelines, version from 1 October 2019): the operator keeps a drilling report drawn up by the executing party, with the administrative data, the boring profile, the layers drilled and the materials and techniques used; the report is delivered digitally in the format of the Databank Ondergrond Vlaanderen","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f10454682d6b368ee3757b8","versionStart":"2019-10-01","quote":"Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"6.De exploitant zal een boorverslag, opgemaakt door dienst uitvoerder, bewaren."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorverslag geeft een beschrijving van de administratieve gegevens van de boring (opdrachtgever, ligging, datum, enzovoort), het boorprofiel en de beschrijving van de doorboorde grondlagen, gebruikte materialen en technieken, enzovoort."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8d5af81093c30c63f5356ff6","versionStart":"2019-10-01","quote":"Het boorverslag wordt digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f719620cb1b8ebb3676a11","versionStart":"2024-10-06","quote":"Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd."}],"actor":{"text":"The operator (exploitant) of the boring for the cathodic protection of gas pipelines keeps the report; the report is drawn up by the executing party ('dienst uitvoerder').","evidenceIds":["e1","e3"]},"action":{"text":"Keeps a drilling report drawn up by the executing party, describing the administrative data of the boring (client, location, date and so on), the boring profile, the layers drilled and the materials and techniques used; the drilling report is delivered digitally in the format set by the Databank Ondergrond Vlaanderen.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Applies to borings for the cathodic protection of gas pipelines (annex 5.53.1, chapter 5), in addition to chapters 1 and 2 of the annex.","evidenceIds":["e1","e2"]},{"text":"The digital delivery is met only for data validated under the DOV guidelines (XML files according to the guidelines on http://dov.vlaanderen.be).","evidenceIds":["e5"]},{"text":"Annex 5.53.1 is a code of good practice that binds through the articles referring to it, among them art. 5.55.1.2 (borings of chapter 5.55, rubric 55) and art. 6.9.1.1 (non-classified groundwater extractions and borings, chapter 6.9), which require borings to be carried out according to it.","evidenceIds":["e6","e7"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): annex 5.53.1 in its consolidated version from 1 October 2019 (the passage carries amendment notes of 2014, 2017 and 2019), art. 5.55.1.2 and art. 6.9.1.1 in their versions from 6 October 2024; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 holds the quoted annex wording. The authentic Belgian Official Gazette text was not checked.","Which referring article makes chapter 5 of annex 5.53.1 binding for a given boring depends on its classification (for example rubric 55 or non-classified), which the annex does not settle and which was not determined here.","The annex does not say how long the report is kept, nor who delivers the digital report or to whom ('worden bezorgd' is passive). The DOV guidelines and website were not consulted. Other points of chapter 5 are in lk-28099993-16c9-42bd-9550-af6116ada8b0 (point 1, soil samples), lk-9cec48f0-90ab-4de2-95bb-ee442d9d3448 (point 2, swelling-clay seal), lk-7847ef87-f2cf-4973-8d3e-e93fdcff7419 (point 5, drilling sludge); points 3 and 4 (vent pipe, coke and clay filling) are not stated.","LR5 improvement 2026-12-25: split from the compound record lk-47810989-ee41-4c76-829d-309d24507c3e; this record states point 6 of chapter 5 (drilling report kept by the operator, with its digital DOV format). Quotations re-checked against the archived text.","Research proposition, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-47810989-ee41-4c76-829d-309d24507c3e","evidenceIds":["e3"],"note":"Atomic successor: annex 5.53.1, chapter 5, point 6 (drilling report)."}]}
```

## lk-f519654b-f34b-43ee-9451-8083497ceba6

- inputSha256: `ab3b8d352d31bd365aa4c8ab45ecee166087fadb1b39d9dc93006c55a4d2d61a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-1e592a5d08a38b4a0855c069 (context), flemish-vlarem-ii-1995/p-c26d8e280186c83daef79937 (cited), flemish-vlarem-ii-1995/p-345a438ed7400b87dc66780e (cited), flemish-vlarem-ii-1995/p-2d72fa730f31273990bc64b4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f519654b-f34b-43ee-9451-8083497ceba6","kind":"definition","title":"VLAREM II arts. 4.2.1.1 and 4.2.1.2 (version from 8 April 2025): the surface-water discharge chapter covers dewatering water (bemalingswater) of rubric 3.8; dewatering water discharged together with uncontaminated rainwater without separate control of the streams counts entirely as dewatering water, and for a rubric 53.5 dewatering needed to use existing constructions or sites the permit or notification acknowledgement may set a method to apportion the streams","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"ART. 4.2.1.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c26d8e280186c83daef79937","versionStart":"2025-04-08","quote":"- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-345a438ed7400b87dc66780e","versionStart":"2025-04-08","quote":"Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen."}],"actor":{"text":"Operator discharging dewatering water from a classified dewatering, alone or mixed with rainwater.","evidenceIds":["e2","e3"]},"action":{"text":"A mixture of dewatering water and rainwater that has not been in contact with polluting substances, discharged together without the streams being separately controllable, is treated as dewatering water in its entirety; the permit may set emission limits based on the ratio of the streams.","evidenceIds":["e3"]},"conditions":[{"text":"The chapter on surface-water discharges applies to the discharge of dewatering water mentioned in rubric 3.8 (listed with industrial waste water and cooling water of rubrics 3.4, 3.5 and 3.7).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For a rubric 53.5 dewatering needed to make or keep possible the use or operation of constructions or sites already built, the permit or notification acknowledgement may set a method to determine each stream's share of the daily and annual flow and the emission limits.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.1.1 and 4.2.1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The content of rubrics 3.8, 53.2 and 53.5 is in the VLAREM I classification list, which is not part of this source and was not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-467244ffe31f33893a22bbed (context by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies.
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (cited by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (context by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (context by lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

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

### flemish-vlarem-ii-1995 p-6f3ef1699b4485562e99b58f (cited by lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
ART 5.53.6.1/1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-26c8c6a1be363269fae2242a (cited by lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
ART 5.53.6.1/1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-81bb6e926d1d09d16a7d015e (cited by lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
§1. In afwijking van artikel 5.53.4.1 wordt er bij een vergunningsplichtige bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 2.
Voor activiteiten die voor 1 juli 2025 zijn vergund, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
De bepalingen van deze paragraaf gelden niet als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt.
```

### flemish-vlarem-ii-1995 p-726cf1a7afb0579acacec5e1 (cited by lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.
Er wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-4ee05c09a86dcdb09e92a84c (context by lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
ART 5.53.6.1/1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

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

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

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

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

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

### flemish-vlarem-ii-1995 p-b40eeb92da65d11056e702dd (context by lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
§ 6. Voor de beoordeling van verhoudingen van parameters worden de concentraties in het debietproportioneel 24 uur-mengmonster gebruikt. Indien de daarmee berekende waarde meer dan 50% afwijkt van de grenswaarde, wordt de grenswaarde geacht te zijn overtreden.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (cited by lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (cited by lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context by lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited by lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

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

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (context by lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-e8341ff4854a270e65b9cc72 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 7.3.0.4. (vanaf )
De Vlaamse minister is belast met de uit­voe­ring van dit be­sluit.
```

### flemish-vlarem-ii-1995 p-12bff5a63d0fd68cf8154a56 (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.2. (vanaf 2006-08-01)
Overeenkomstig de Beschikking van de Raad 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen, en meer bepaald punt 2 van de bijlage ervan, stelt de OVAM jaarlijks een verslag op over het aantal vergunningen die krachtens de bepalingen van artikel 5.2.4.1.6, § 2, zijn afgegeven.
Die verslagen worden om de drie jaar door de OVAM via de geëigende kanalen aan de Europese Commissie toegezonden als onderdeel van de rapportage bedoeld in artikel 2.7.1.1.
```

### flemish-vlarem-ii-1995 p-06108d05439a19ec28b4557b (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 5.2.2.4.3. (vanaf 2006-08-01)
Het ingezamelde asbestcementafval of andere asbesthoudende afval waarin asbest in gebonden vorm aanwezig is, dient gescheiden van de rest van het bouw- en sloopafval te worden opgeslagen. Er mag geen enkele bewerking, andere dan het sorteren, op het asbesthoudend afval worden uitgevoerd. Alle nodige maatregelen moeten genomen worden om verspreiding van asbestvezels te voorkomen.
```

### flemish-vlarem-ii-1995 p-7d0aede89e6c264a85c17d66 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.1. (vanaf 2013-09-20)
```

### flemish-vlarem-ii-1995 p-84d4d6cac29cc2a747f53246 (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
§ 1. Overeenkomstig artikel 15 van de EG-richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van deze EG-richtlijn, waarin speciaal aandacht wordt geschonken aan de Vlaamse strategieën die krachtens artikel 5 van dezelfde richtlijn aangaande afvalstoffen en vormen van behandeling die niet op een stortplaats mogen worden aanvaard, moeten worden ontwikkeld. Dat verslag wordt opgesteld aan de hand van een vragenlijst of schema opgesteld door de Europese Commissie volgens de procedure van artikel 6 van EG-richtlijn 91/692/EEG.
```

### flemish-vlarem-ii-1995 p-47dc5c3f1c8d1821cb3ae67d (cited by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
§ 2. Het verslag wordt aan de Europese Commissie toegezonden, telkens binnen negen maanden na afloop van de periode van drie jaar waarop het betrekking heeft.
```

### flemish-vlarem-ii-1995 p-c97e85c9c4508de9503e3803 (context by lk-ed7cc86b-232b-4681-b7d5-4771d0411645)

```text
ART. 2.7.1.3. (vanaf 2013-09-20)
Overeenkomstig artikel 72 van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) zendt de OVAM om de drie jaar via de geëigende kanalen aan de Europese Commissie een verslag over de uitvoering van hoofdstuk IV van die EG-richtlijn.
Het verslag wordt elektronisch aan de Europese Commissie toegezonden.
Het verslag wordt door de OVAM gepubliceerd.
```

### flemish-vlarem-ii-1995 p-ee43945e5b612f891767ea6d (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.3.2. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-ee22fec544a676d7a90e40a5 (cited by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.4.3. (vanaf 2011-01-01)
Als referentiestandaard voor immissiemetingen als vermeld in artikel 1.3.4.1, gelden de ijkbank van de Vlaamse Milieumaatschappij en de Intergewestelijke Cel voor Leefmilieu (IRCEL).
```

### flemish-vlarem-ii-1995 p-fb4fa37b2befc673f9a2ddcc (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 4.1.9.1.6. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-2120cfb36ecbd76aaa64ad80 (context by lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e)

```text
ART. 5.9.11.1. (vanaf 2009-03-01)
De exploitant houdt een register bij van de mestbewerking en/of mestverwerking.
```

### flemish-vlarem-ii-1995 p-f1f4d7ddbbcae6c739923629 (cited by lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e)

```text
ART. 5.16.1.3. (vanaf 2009-03-01)
De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven.
```

### flemish-vlarem-ii-1995 p-ae3701476f7e79e5faa5231a (context by lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e)

```text
ART. 5.18.3.1. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (context by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (cited by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-8d5af81093c30c63f5356ff6 (cited by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-650ac53b0a3540498512d5d5 (context by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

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

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-070110455d009df6ac93da7e (context by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
§5. Bemalingswater mag pas geloosd worden als dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, 5.53.6.1/1.3 en 5.53.6.5.2, is toegelaten.
Het te lozen bemalingswater dat voor de lozing niet ingedeeld is, voldoet aan de volgende voorwaarden:
1° de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
2° het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
3° in het geloosde bemalingswater wordt 60 milligram per liter voor de zwevende stoffen niet overschreden.
Volumes groter dan 10 m³ per uur worden alleen geloosd in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie.
```

### flemish-vlarem-ii-1995 p-a4f719620cb1b8ebb3676a11 (cited by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART. 6.9.1.1. (vanaf 2024-10-06)
Grondwaterwinningen en boringen worden aangelegd, gewijzigd, verbouwd en geëxploiteerd volgens de regels van goed vakmanschap, die opgenomen zijn in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vermeld in bijlage 5.53.1, die bij dit besluit is gevoegd. Het uitvoeren van een boring, aanleggen of wijzigen van de putconstructie van een grondwaterwinning of de constructie in een boorgat, en buiten dienst stellen van een grondwaterwinning of boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a) van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
De toezichthouder wordt minimaal twee dagen vóór de start van de werkzaamheden op de hoogte gebracht dat boringen in het kader van de aanleg van de grondwaterwinningen, vermeld in het eerste lid, worden uitgevoerd.
De bepalingen van het tweede lid zijn van toepassing vanaf 1 juli 2025 voor grondwaterwinningen voor handpompen.
```

### flemish-vlarem-ii-1995 p-b98214dd7a96cf00315ddee4 (context by lk-f3b7f14d-8e9e-48d5-a0ea-5a977ba03e2e)

```text
ART 6.9.1.1quater. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-1e592a5d08a38b4a0855c069 (context by lk-f519654b-f34b-43ee-9451-8083497ceba6)

```text
ART. 2.4.3.5. (vanaf 2024-10-06)
...
```

### flemish-vlarem-ii-1995 p-c26d8e280186c83daef79937 (cited by lk-f519654b-f34b-43ee-9451-8083497ceba6)

```text
ART. 4.2.1.1. (vanaf 2025-04-08)
De bepalingen van dit hoofd­stuk zijn van toe­passing op de lozing van:
- bedrijfsafvalwater, bemalingswater en koelwater als vermeld in rubriek 3.4, 3.5, 3.7 en 3.8;
- afvalwater, afkomstig van afvalwaterzuive­rings-in­stal­laties zoals bedoeld in rubriek 3.6.,
- huishoudelijk afvalwater zoals bedoeld in de ru­briek 3.2.
Zijn opgenomen in deel 6 :
- de voorwaarden voor het lozen van huishoudelijk afvalwater afkomstig van woongelegenheden, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie;
- de voorwaarden voor het lozen van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, waarvan het debiet maximaal 600 m3/jaar bedraagt, met inbegrip van de eventueel bijbehorende afvalwaterzuiveringsinstallatie.
```

### flemish-vlarem-ii-1995 p-345a438ed7400b87dc66780e (cited by lk-f519654b-f34b-43ee-9451-8083497ceba6)

```text
ART. 4.2.1.2. (vanaf 2025-04-08)
Het mengsel van bedrijfsaf­valwater met huis­houdelijk afvalwa­ter en/of koelwater en/of hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, af­komstig van de­zelfde mi­lieutechni­sche eenheid, dat via een niet-gescheiden rio­leringsnet samen wordt geloosd en zonder dat de ver­schillende deel­stromen apart kun­nen worden ge­con­tro­leerd, wordt integraal beschouwd als be­drijfsaf­val­water. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissie­grenswaarden bepaald worden in functie van de verhouding tussen de ver­schillende deelstromen.
Het mengsel van bemalingswater met hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, dat samen wordt geloosd zonder dat de verschillende deelstromen apart kunnen worden gecontroleerd, wordt integraal beschouwd als bemalingswater. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen in dat geval de emissiegrenswaarden bepaald worden op basis van de verhouding tussen de verschillende deelstromen. Voor een bemaling als vermeld in rubriek 53.5 van de indelingslijst, die noodzakelijk is om het gebruik of de exploitatie van constructies of terreinen die al gebouwd waren, mogelijk te maken of te houden, kan in de omgevingsvergunning of de aktename van de melding een werkwijze worden vastgesteld om bij lozing van een gemengde stroom, van bemalingswater en van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen, het aandeel van beide stromen in het totale dag- en jaardebiet en de emissiegrenswaarden te bepalen.
```

### flemish-vlarem-ii-1995 p-2d72fa730f31273990bc64b4 (context by lk-f519654b-f34b-43ee-9451-8083497ceba6)

```text
ART. 4.2.6.1. (vanaf 2025-04-08)
```

