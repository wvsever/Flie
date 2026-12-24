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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at c0d27480b0ca29839d7b0b47fb14a5bc5466f38c"
 }
]
```

## lk-463f2473-456a-4bcd-aec2-3424e28af1d4

- inputSha256: `6ee7de614ae4721e076804c1ed279847e13ba5ba0b90dd7cc24245c68772e259`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (context), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","kind":"threshold","title":"Codex on well-being at work, art. VII.1-21, 1° and 2°: containment level in laboratories and rooms for laboratory animals that work with agents of group 2, 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;"}],"actor":{"text":"The employer who runs the laboratory or the animal rooms.","evidenceIds":["e1"]},"action":{"text":"Sets measures in line with annex VII.1-2 on the basis of the risk analysis, after the containment level required for the agents has been determined from their classification.","evidenceIds":["e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"The work is done in a laboratory, including a diagnostic laboratory, or in rooms for laboratory animals that were deliberately infected with agents of group 2, 3 or 4 or that are or may be carriers of them.","evidenceIds":["e1"]},{"text":"Laboratories that work with these agents for research, development, teaching or diagnosis set containment measures in line with annex VII.1-2 to keep the risk of infection to a minimum.","evidenceIds":["e4"]}],"quantities":[{"text":"Group 2: work zones with at least containment level 2. Group 3: at least level 3. Group 4: at least level 4.","evidenceIds":["e5","e6","e7"]},{"text":"Work with several agents: at least the level that matches the agent of the highest group.","evidenceIds":["e8"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","These are minimum levels. The risk analysis remains the basis for the measures.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only laboratories and animal rooms (art. VII.1-21, 1° and 2°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e2"],"note":"Atomic successor: laboratories and animal rooms (art. VII.1-21, 1° and 2°)."}]}
```

## lk-591b6924-8028-4eed-aa58-811b1e3a5d2c

- inputSha256: `e256759c036e1d27fd566ffea492182d16b7967d51d2b38e74dbf3a36163b6ae`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-69e9b2cb1999c7f1260ef6d6 (context), wellbeing-at-work-code-2017/p-46ea56786f99c24dd80e85a9 (cited), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-591b6924-8028-4eed-aa58-811b1e3a5d2c","kind":"obligation","title":"Codex on well-being at work, art. VII.1-59: before a vaccination or test, the vaccinating doctor asks about recent vaccinations and checks for contra-indications","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46ea56786f99c24dd80e85a9","quote":"zich ervan vergewissen of er geen contra-indicaties zijn."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."}],"actor":{"text":"The vaccinating doctor.","evidenceIds":["e1"]},"action":{"text":"Asks the workers whether they have recently been vaccinated, and makes sure that there are no contra-indications.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e4"]},{"text":"If a worker was recently vaccinated, the doctor asks for a medical statement that gives the type and date of that vaccination.","evidenceIds":["e2"]}],"timing":[{"text":"Before the vaccinations or tests are carried out.","evidenceIds":["e1"]}],"limitations":["When a vaccination or test is mandatory is governed by other articles and is not covered.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b; this record states only the checks before a vaccination or test (art. VII.1-59).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b","evidenceIds":["e2"],"note":"Atomic successor: the checks before a vaccination or test (art. VII.1-59)."}]}
```

## lk-7be93a02-8e91-4210-ad0e-da3f3882fef1

- inputSha256: `a65c003bcf9b1fb71b0f6407b22ff07c663ef058635d97a4d0487cccf15099a7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-46ea56786f99c24dd80e85a9 (context), wellbeing-at-work-code-2017/p-cf5ef35f1200c6b1839999de (cited), wellbeing-at-work-code-2017/p-078125df03800fbb177ac49e (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7be93a02-8e91-4210-ad0e-da3f3882fef1","kind":"obligation","title":"Codex on well-being at work, art. VII.1-60: after a recent vaccination, or for compulsory vaccinations against different diseases, the doctor follows the timetable of each vaccine","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cf5ef35f1200c6b1839999de","quote":"Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."}],"actor":{"text":"The vaccinating doctor.","evidenceIds":["e1"]},"action":{"text":"Carries out the vaccinations or revaccinations according to the timetable suited to each vaccine, so that the immunisation acquired is valid.","evidenceIds":["e1"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e2"]},{"text":"Either the worker has recently been vaccinated, or the worker must undergo compulsory vaccinations or revaccinations against different diseases.","evidenceIds":["e1"]}],"limitations":["The timetable of each vaccine is a medical matter and is not stated in the article.","When a vaccination is mandatory is governed by other articles and is not covered.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b; this record states only the timetable (art. VII.1-60).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-25b1f61b-ba16-4536-b91b-5ceda4f5617b","evidenceIds":["e1"],"note":"Atomic successor: the timetable (art. VII.1-60)."}]}
```

## lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5

- inputSha256: `7e04a5e7bb3bdcd954b8d1e0bf79184064bf1bebde62227d93f4898f51da4230`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (context), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (cited), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5","kind":"threshold","title":"Codex on well-being at work, art. VII.1-21, 3°: at least containment level 2 in laboratories that handle material which may contain pathogens but do not aim to work with them","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ecf1865ee92b2d5d6d85987","quote":"tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt."}],"actor":{"text":"The employer who runs the laboratory.","evidenceIds":["e1"]},"action":{"text":"Applies at least containment level 2, and level 3 or 4 where this is known or suspected to be necessary.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"It is uncertain whether the material contains biological agents that can cause disease in humans.","evidenceIds":["e1"]},{"text":"The laboratory does not aim to work with those agents as such, that is to culture or concentrate them.","evidenceIds":["e1"]}],"exceptions":[{"text":"A lower level than 3 or 4 may be used in the cases and under the conditions that the Minister determines on the advice of the directorate-general.","evidenceIds":["e4"]}],"quantities":[{"text":"At least level 2; level 3 or 4 where known or suspected to be necessary.","evidenceIds":["e1","e2"]}],"limitations":["Whether the Minister has used this power is UNKNOWN. Ministerial decisions were not found in the texts read.","The article does not name who bears the duty; naming the employer is a reading.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only laboratories with uncertain material (art. VII.1-21, 3°).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e1"],"note":"Atomic successor: laboratories with uncertain material (art. VII.1-21, 3°)."}]}
```

## lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750

- inputSha256: `feb9936c6b76c69c8fb9769d0632f35de394d2959e3b970cb62ec046d5eab6a6`
- dependencyDigests: `{"lk-463f2473-456a-4bcd-aec2-3424e28af1d4": "6ee7de614ae4721e076804c1ed279847e13ba5ba0b90dd7cc24245c68772e259"}`
- passages: wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (context), wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (cited), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750","kind":"obligation","title":"Codex on well-being at work, art. VII.1-22: containment in industrial processes that use agents of group 2, 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21,"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44781ddc99bef33ea9477538","quote":"op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen"}],"actor":{"text":"The employer who runs the industrial process.","evidenceIds":["e1"]},"action":{"text":"Applies the principles on containment levels of art. VII.1-21, 1°, second paragraph, starting from the measures of annex VII.1-3.","evidenceIds":["e2"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e3"]},{"text":"The industrial process uses biological agents of group 2, 3 or 4.","evidenceIds":["e1"]},{"text":"On the basis of the risk assessment, the Minister may decide on suitable measures for this industrial use, on the advice of the bodies the Minister considers competent.","evidenceIds":["e4"]}],"limitations":["Whether the Minister has taken such a decision is UNKNOWN. Ministerial decisions were not found in the texts read.","The article does not name who bears the duty; naming the employer is a reading.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only industrial processes (art. VII.1-22).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e2"],"note":"Atomic successor: industrial processes (art. VII.1-22)."},{"type":"DEPENDS_ON","target":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","evidenceIds":["e2"],"note":"Art. VII.1-22, 1°, applies the containment principles of art. VII.1-21, 1°."}]}
```

## lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5

- inputSha256: `89ee67b3f69254dc5da7aba761acd1b8c4b01ac1ea8475fb367ffb338f418bf8`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-5ebf4230e5610c2c0e0eaf06 (cited), wellbeing-at-work-code-2017/p-0ecf1865ee92b2d5d6d85987 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5","kind":"obligation","title":"Codex on well-being at work, art. VII.1-20: containment measures in isolation units with patients or animals that are or may be infected with agents of group 3 or 4","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5ebf4230e5610c2c0e0eaf06","quote":"die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."}],"actor":{"text":"The employer who runs the isolation unit.","evidenceIds":["e1"]},"action":{"text":"Chooses suitable containment measures from annex VII.1-2, column A, to keep the risk of infection to a minimum.","evidenceIds":["e1"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e2"]},{"text":"The unit has patients or animals that are, or may be, infected with biological agents of group 3 or 4.","evidenceIds":["e1"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","The tables of the annexes to title 1 are flattened in the archived copy. The individual measures per level were not verified and are not restated.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only isolation units (art. VII.1-20).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e1"],"note":"Atomic successor: isolation units (art. VII.1-20)."}]}
```

## lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07

- inputSha256: `56984ccf352fe9bbcdba16e6e47612dfc74a31cb398e36585f418210035209c8`
- dependencyDigests: `{"lk-463f2473-456a-4bcd-aec2-3424e28af1d4": "6ee7de614ae4721e076804c1ed279847e13ba5ba0b90dd7cc24245c68772e259", "lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750": "feb9936c6b76c69c8fb9769d0632f35de394d2959e3b970cb62ec046d5eab6a6"}`
- passages: wellbeing-at-work-code-2017/p-44781ddc99bef33ea9477538 (context), wellbeing-at-work-code-2017/p-3f3e8ac18137d616e24b1270 (cited), wellbeing-at-work-code-2017/p-b6c52ac87b1b2fb09b9e1124 (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07","kind":"threshold","title":"Codex on well-being at work, art. VII.1-23: at least containment level 3 where an agent cannot yet be definitively assessed and its intended use may cause a serious health risk","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3f3e8ac18137d616e24b1270","quote":"Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."}],"actor":{"text":"The employer who carries out activities within arts. VII.1-21 and VII.1-22.","evidenceIds":["e1"]},"action":{"text":"Has these activities carried out only in workplaces with at least containment level 3.","evidenceIds":["e1"]},"conditions":[{"text":"Title 1 of book VII applies to activities in which workers are or can be exposed to biological agents through their work.","evidenceIds":["e2"]},{"text":"No definitive assessment of the biological agent has been possible yet.","evidenceIds":["e1"]},{"text":"There are also indications that the intended use can lead to a serious risk to the health of the workers. Both conditions must be met.","evidenceIds":["e1"]}],"quantities":[{"text":"At least containment level 3.","evidenceIds":["e1"]}],"limitations":["The article does not name who bears the duty; naming the employer is a reading.","Read in the archived Dutch consolidation of the Codex, updated to 3 June 2026. The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c; this record states only agents without a definitive assessment (art. VII.1-23).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2b7f8030-1a24-4ec8-80c8-235c5d017c7c","evidenceIds":["e1"],"note":"Atomic successor: agents without a definitive assessment (art. VII.1-23)."},{"type":"DEPENDS_ON","target":"lk-463f2473-456a-4bcd-aec2-3424e28af1d4","evidenceIds":["e1"],"note":"Applies to activities within art. VII.1-21."},{"type":"DEPENDS_ON","target":"lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750","evidenceIds":["e1"],"note":"Applies to activities within art. VII.1-22."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-5ebf4230e5610c2c0e0eaf06 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5)

```text
Art. VII.1-20. In isolatieafdelingen met pati�nten of dieren die besmet zijn of zouden zijn met biologische agentia van groep 3 of 4 moeten passende beheersingsmaatregelen uit bijlage VII.1-2, kolom A, worden gekozen om de kans op infectie tot een minimum te beperken.
```

### wellbeing-at-work-code-2017 p-0ecf1865ee92b2d5d6d85987 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5)

```text
Art. VII.1-21. In laboratoria, met inbegrip van diagnoselaboratoria, en verblijven voor proefdieren die opzettelijk zijn besmet met biologische agentia van de groepen 2, 3 of 4 dan wel dragers zijn of zouden zijn van die agentia, dienen de volgende maatregelen te worden getroffen:
1� op grond van de risicoanalyse moeten in overeenstemming met bijlage VII.1-2 maatregelen worden vastgesteld, nadat het voor de biologische agentia vereiste fysieke beheersingsniveau is vastgesteld op basis van de classificatie bedoeld in artikel VII.1-3.
Activiteiten waarbij wordt gewerkt met een biologisch agens mogen slechts worden uitgevoerd:
- voor een biologisch agens van groep 2, in werkzones met ten minste een beheersingsniveau 2;
- voor een biologisch agens van groep 3, in werkzones met ten minste een beheersingsniveau 3;
- voor een biologisch agens van groep 4, in werkzones met ten minste een beheersingsniveau 4.
Activiteiten waarbij wordt gewerkt met meerdere biologische agentia mogen slechts worden uitgevoerd in werkzones met ten minste een beheersingsniveau overeenstemmend met het biologisch agens van de hoogste groep;
2� in de laboratoria die werkzaamheden verrichten waarbij met biologische agentia van de groepen 2, 3 of 4 wordt gewerkt met het oog op onderzoek, ontwikkeling, onderwijs of diagnose, moeten in overeenstemming met bijlage VII.1-2, beheersingsmaatregelen vastgesteld worden, om de kans op infectie tot een minimum te beperken;
3� in de laboratoria waar wordt omgegaan met materialen waarvan het onzeker is of hierin voor de mens mogelijk ziekteverwekkende biologische agentia aanwezig zijn, maar die zich niet ten doel stellen om met die biologische agentia als zodanig te werken (dat wil zeggen deze te kweken of te concentreren), dient ten minste beheersingsniveau 2 in aanmerking te worden genomen. Indien nodig moet beheersingsniveau 3 of 4 gelden wanneer bekend is of vermoed wordt dat dit noodzakelijk is, tenzij de Minister, op advies van de algemene directie TWW, bepaalt in welke gevallen en onder welke voorwaarden een lager beheersingsniveau mag worden gebruikt.
```

### wellbeing-at-work-code-2017 p-44781ddc99bef33ea9477538 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-22. Wanneer industri�le proced�s biologische agentia van de groepen 2, 3 of 4 gebruiken, moeten de volgende maatregelen worden genomen:
1� uitgaande van de materi�le en procedurele maatregelen van bijlage VII.1-3 gelden de beginselen inzake niveau van beheersing uiteengezet in artikel VII.1-21, 1�, tweede lid ook voor industri�le proced�s;
2� op grond van de risicobeoordeling in verband met het gebruik van biologische agentia van de groepen 2, 3 of 4 kan de Minister op advies van de door hem als bevoegd beschouwde instanties beslissen tot passende maatregelen die moeten worden toegepast op het industri�le gebruik van die biologische agentia.
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VI.4-24. [1 De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1� indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2� indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3� indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4� indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
BOEK VII.- BIOLOGISCHE AGENTIA
TITEL 1.-. ALGEMENE BEPALINGEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-463f2473-456a-4bcd-aec2-3424e28af1d4, lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1, lk-c2031a8b-c6a6-4d84-b0ae-c911db8983f5, lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-69e9b2cb1999c7f1260ef6d6 (context by lk-591b6924-8028-4eed-aa58-811b1e3a5d2c)

```text
Art. VII.1-58. De keuzemogelijkheid bedoeld in artikel VII.1-57 is evenwel afhankelijk van de voorwaarde dat de andere arts zich volkomen richt naar de in dit hoofdstuk opgelegde verplichtingen en formaliteiten.
Wanneer de werknemers van deze mogelijkheid gebruik maken, moeten zij zelf de kosten van bovengenoemde handelingen dragen en mag de tijd die zij er gedurende de werktijd aan besteden, worden afgetrokken van hun effectieve werkuren en moet die geenszins worden bezoldigd of vergoed.
```

### wellbeing-at-work-code-2017 p-46ea56786f99c24dd80e85a9 (cited by lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1)

```text
Art. VII.1-59. Vooraleer zij de inentingen of testen verrichten, moeten de artsen-inenters:
1� de betrokken werknemers vragen of zij onlangs geen inenting hebben ondergaan en, zo ja, hen om een geneeskundige verklaring verzoeken waarin de aard en de datum van die inenting is vermeld;
2� zich ervan vergewissen of er geen contra-indicaties zijn.
```

### wellbeing-at-work-code-2017 p-cf5ef35f1200c6b1839999de (cited by lk-591b6924-8028-4eed-aa58-811b1e3a5d2c, lk-7be93a02-8e91-4210-ad0e-da3f3882fef1)

```text
Art. VII.1-60. Wanneer de werknemers onlangs een inenting hebben ondergaan of wanneer zij aan verplichte inentingen of hernieuwde inentingen tegen verschillende ziekten moeten worden onderworpen, voeren de artsen-inenters de inentingen of hernieuwde inentingen uit volgens het voor elk vaccin passende tijdschema, zodat de verwerving van immunisatie geldig is.
```

### wellbeing-at-work-code-2017 p-078125df03800fbb177ac49e (context by lk-7be93a02-8e91-4210-ad0e-da3f3882fef1)

```text
Art. VII.1-61. Werknemers aan wie wordt ontraden een inenting of test te ondergaan, mogen, zolang die tijdelijke contra-indicatie er is, het in dit hoofdstuk bedoelde werk verrichten of blijven verrichten zonder zich aan die medische handelingen te moeten onderwerpen.
De arts-inenter moet de betrokken werknemer te gepasten tijde opnieuw ontbieden om hem zo spoedig mogelijk de gewenste immuniteit te verstrekken.
Art. VII.[2 Zodra hij de gevraagde handelingen heeft verricht, bezorgt de door de werknemer gekozen arts-inenter die niet de preventieadviseur-arbeidsarts is het "Bewijs van inenting en tuberculinetest" aan de preventieadviseur-arbeidsarts, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt.]2
Bij contra-indicatie geeft hij in het vak "Opmerkingen" van dat document, de reden van zijn beslissing. Hij vermeldt eveneens de datum waarop hij de betrokken werknemer zal weerzien.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 122, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-3f3e8ac18137d616e24b1270 (cited by lk-c58d2ac1-479a-48ff-8d0a-f6f76ef34750, lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-23. Alle onder de artikelen VII.1-21 en VII.1-22 vallende werkzaamheden waaromtrent nog geen definitieve beoordeling van een biologisch agens mogelijk is geweest, maar waarvoor wel aanwijzingen bestaan dat het voorgenomen gebruik ervan tot een ernstig risico voor de gezondheid van de werknemers kan leiden, mogen slechts worden uitgevoerd op arbeidsplaatsen met ten minste een beheersingsniveau 3.
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-cc5a7a55-2442-45d5-8638-8fcc56b91de5)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-b6c52ac87b1b2fb09b9e1124 (context by lk-d9e0f0fd-50da-4a86-80c7-c75f1a5a9c07)

```text
Art. VII.1-24. Ingeval een stam verzwakt is of bekende virulentiegenen heeft verloren, zijn de uit de classificatie van de hoofdstam voortvloeiende beheersingsmaatregelen mogelijkerwijs niet noodzakelijk, afhankelijk van een nadere risicobeoordeling op de arbeidsplaats. Dit is het geval wanneer een dergelijke stam gebruikt wordt als een product of deel van een product voor profylactische of therapeutische doeleinden.
HOOFDSTUK VI. - Bijzondere bepalingen betreffende het gebruik van scherpe medische instrumenten in de ziekenhuis- en gezondheidszorgsector
Afdeling 1.-. Toepassingsgebied
```

