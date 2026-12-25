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
  "seconds": 16.6,
  "detail": "run by the remote factory executor at 63ad476181068da9dcf3aa9ad21b80de0c6aab3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 63ad476181068da9dcf3aa9ad21b80de0c6aab3d"
 }
]
```

## lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b

- inputSha256: `35064f337657d51f6696ab2845d3b46f6c2d659dd38401c61e9660e040c5d3c1`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3213d60add37bf625fed6ff5 (cited), flemish-vlarem-ii-1995/p-0b8820aec7f0019b8e77124b (cited), flemish-vlarem-ii-1995/p-f690caeffafc9e38df7d4dfd (context), flemish-vlarem-ii-1995/p-7cf6a7aff8539eb6f486a972 (context), flemish-vlarem-ii-1995/p-e4b39dd5f777c1d214d91bc8 (context), flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (cited), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b","kind":"obligation","title":"Archived underground waste facility risk assessment phases","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0b8820aec7f0019b8e77124b","versionStart":"2006-08-01","quote":"Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3213d60add37bf625fed6ff5","versionStart":"2006-08-01","quote":"BIJLAGE 5.2.4.1. (vanaf 2006-08-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6518232bcec7a36ed158dfcb","versionStart":"2017-02-23","quote":"a) Overeenkomstig artikel 7 van de Europese beschikking 2003/33/EG heeft de subafdeling 5.2.4.1 en de bijlage 5.2.4.1 uitwerking met ingang van 16 juli 2004, met uitzondering van de criteria van punt B die van kracht worden op 16 juli 2005."}],"actor":{"text":"Party assessing the referenced underground disposal facility","evidenceIds":["e1"]},"action":{"text":"Assess risk for both operational and post-operational phases to identify management and safety measures and acceptance criteria.","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Technical annex passage with inherited article label; exact annex and scope require original-source verification."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-01","evidenceIds":["e2","e3","e1"],"note":"The passage stands in annex 5.2.4.1 of VLAREM II (point 1.2, underground storage of waste), not in art. 5.2.6.10.1 as the passage index says. The Codex prints this annex from 1 August 2006. Art. 5.2.4.0.3, point 3, a), gives the annex effect from 16 July 2004, so the date may be later than strictly necessary. \"Archived\" in the title means that the saved text was read; it does not mean that the rule has ended."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this annex; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0d6b83ab-9b16-4829-a339-d474c9e62d08

- inputSha256: `7eb82f2018e7e937181774c24d63b592afd08ed28b2c9836b2a9039896d58397`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4b96071522356b4d5a5d6789 (context), flemish-vlarem-ii-1995/p-0d6b83ab9b1648295339d474 (cited), flemish-vlarem-ii-1995/p-00d2dad59d42dfd1eafaa7dc (context), flemish-vlarem-ii-1995/p-e4b39dd5f777c1d214d91bc8 (context), flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (cited), flemish-vlarem-ii-1995/p-c0690100b031bffcc5725bad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d6b83ab-9b16-4829-a339-d474c9e62d08","kind":"deadline","title":"Landfill guarantee enforcement notice and response","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d6b83ab9b1648295339d474","versionStart":"2008-05-21","quote":"Op gemotiveerd verzoek van de toezichthoudende overheid houdende vaststelling van niet naleving van de vergun­ningsvoorwaarden of op basis van eigen vaststel­lingen stelt de Openbare Vlaamse Afvalstoffenmaat­schappij met een aangete­kend schrijven de exploitant in gebreke. In de inge­brekstelling wordt vermeld welke maatregelen van de exploitant worden verwacht alsmede de termijn voor uitvoering ervan. Een afschrift van de ingebrekestel­ling wordt aangete­kend bezorgd aan de verstrekker van de financiële zeker­heid."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d6b83ab9b1648295339d474","versionStart":"2008-05-21","quote":"Indien de exploitant zich binnen een termijn van één maand niet schriftelijk engageert voor een stipte uit­voering van de gevraagde maatregelen of indien de exploitant zich naderhand niet aan die stipte uitvoe­ring houdt, beslist de Openbare Vlaamse Afvalstoffenmaat­schappij tot ambtshalve uitvoering van de nodige maatregelen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d6b83ab9b1648295339d474","versionStart":"2008-05-21","quote":"De beslissing tot ambtshalve uitvoering wordt per aangetekend schrijven meegedeeld aan de exploitant van de stortplaats alsmede aan de verstrekker van de finan­ciële zekerheid en aan de toezichthoudende overheid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0d6b83ab9b1648295339d474","versionStart":"2008-05-21","quote":"ART. 5.2.4.7.2. (vanaf 2008-05-21)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6518232bcec7a36ed158dfcb","versionStart":"2017-02-23","quote":"Deze overgangsperiode kan uiterlijk tot 16 juli 2009 lopen."}],"actor":{"text":"OVAM and landfill operator","evidenceIds":["e1","e2","e3"]},"action":{"text":"OVAM sends registered default notice specifying measures and deadline and copies guarantee provider; if operator fails to commit in writing or later fails to adhere, OVAM decides on execution ex officio and notifies the stated parties.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Written commitment within one month.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-21","evidenceIds":["e4","e1","e2","e3","e5"],"note":"Start of the version of art. 5.2.4.7.2 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date. For landfills licensed before 16 July 2001, art. 5.2.4.0.3 has its own transitional rules: their adaptation plan, with a proposal for the financial guarantee, could be carried out in a period that ended on 16 July 2009 at the latest."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10

- inputSha256: `12bb83c7125cbb24cc274c6ef973c2523d4100ba6f5c2026f9fbb004fa6d20e7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-783ef937ceb5564dc2b2c54b (context), flemish-vlarem-ii-1995/p-0e6d832e1b3f19f7fdf3c6c4 (cited), flemish-vlarem-ii-1995/p-82289a705bd600c29446d272 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10","kind":"definition","title":"Composting subdepartment scope","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e6d832e1b3f19f7fdf3c6c4","versionStart":"2009-03-01","quote":"De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0e6d832e1b3f19f7fdf3c6c4","versionStart":"2009-03-01","quote":"ART. 5.2.2.3.1. (vanaf 2009-03-01)"}],"actor":{"text":"Party classifying waste processing facilities","evidenceIds":["e1"]},"action":{"text":"Subdepartment applies to facilities under classification headings 2.2.3(a), (b) and (c).","evidenceIds":["e1"]},"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e2","e1"],"note":"Start of the version of art. 5.2.2.3.1 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date. The content of rubric 2.2.3 of the classification list, which the record does not state, has later versions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23

- inputSha256: `8f6e1a34d0fe9cd78c9d13a7ca3439247ae7540eec50aad76ed9bf81f4715544`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4b08715ed4bd524d9b88f20f (context), flemish-vlarem-ii-1995/p-17b38cddffbcef15d0b4da57 (cited), flemish-vlarem-ii-1995/p-b2ac177a99e0aaeb7383776e (context), flemish-vlarem-ii-1995/p-f17cbebc7a2e3c937c48e784 (context), flemish-vlarem-ii-1995/p-e6c0f7a3cc5db9512e8356b5 (cited), flemish-vlarem-ii-1995/p-09d865463330abeaba03910f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23","kind":"obligation","title":"Funeral facility separate activity rooms","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-17b38cddffbcef15d0b4da57","versionStart":"2010-03-05","quote":"§ 4. De inrichting wordt uitsluitend gebruikt voor het bewaren en opbaren van lijken. Elke andere activi­teit die verband houdt met de begrafenison­derneming dient in lokalen te gebeu­ren die niet in recht­streekse verbin­ding staan met de lokalen vermeld in § 1, sub 2° en sub 3°."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e6c0f7a3cc5db9512e8356b5","versionStart":"2010-03-05","quote":"ART. 5.35.1.2. (vanaf 2010-03-05)"}],"actor":{"text":"Operator of funeral facility","evidenceIds":["e1"]},"action":{"text":"Use facility only for preservation and laying out of bodies; other funeral business activities must occur in rooms without direct connection to the specified §1 rooms.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-03-05","evidenceIds":["e2","e1"],"note":"Start of the version of art. 5.35.1.2 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date. The date is that of the article as a whole; the archive does not show whether § 4 itself changed then."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d

- inputSha256: `d9d39d08e06c384a2bb5f672a79f059fec530be58cb7a21ea8f2044ea161be95`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e5f6f53b998938b8706f8122 (context), flemish-vlarem-ii-1995/p-1e581bf262950539f4b08be0 (cited), flemish-vlarem-ii-1995/p-5aed7b51b6bc0391ee11c99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d","kind":"obligation","title":"Bathing water improvement measures","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e581bf262950539f4b08be0","versionStart":"2008-05-15","quote":"De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als \"uitstekend\" of \"goed\" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste \"aanvaardbaar\" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1e581bf262950539f4b08be0","versionStart":"2008-05-15","quote":"ART. 2.3.7.3.3. (vanaf 2008-05-15)"}],"actor":{"text":"Competent authorities and VMM","evidenceIds":["e1"]},"action":{"text":"Take realistic and proportionate appropriate measures to increase good and excellent bathing waters; VMM oversees timely action and may initiate or propose measures.","evidenceIds":["e1"]},"timing":[{"text":"Historical target: all bathing waters at least sufficient at end of 2015.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","Historical date or transition, not a new future compliance deadline."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-15","evidenceIds":["e2","e1"],"note":"Start of the version of art. 2.3.7.3.3 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date. The target for the end of the 2015 bathing season has passed, as the record says; the duty to take measures has no end date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16

- inputSha256: `1add843d0ec7d9f09b0bd0fb4919faeb5d3d1554fb68bd673ead805d117a13a3`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5f9540d15d9cedbbc9d285a4 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (cited), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (context), flemish-vlarem-corrections-amendment-decree-2009-04-24/p-6a97cb06d7e50ee8872172d7 (context), flemish-vlarem-corrections-amendment-decree-2009-04-24/p-5de1a0ddc1dc2cd6c3d5007b (cited), flemish-vlarem-corrections-amendment-decree-2009-04-24/p-7978c4fdfb9978d275bece87 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16","kind":"exception","title":"Archived dredged material landfill acceptance limit derogation","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"- opgeloste organische koolstof (\"Dissolved Organic Carbon\" of \"DOC\"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"- totaal organische koolstof (\"Total Organic Carbon\" of \"TOC\"), vermeld in artikel 5.2.5.3.3;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"- pH, vermeld in artikel 5.2.5.3.3;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"- gewichtsverlies bij gloeien (\"Loss on Ignition\" of \"LOI\"), vermeld in artikel 5.2.5.3.3."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27e88419b2eb1cd22dae86f2","versionStart":"2009-07-25","quote":"ART. 5.2.5.3.1. (vanaf 2009-07-25)"},{"id":"e11","sourceId":"flemish-vlarem-corrections-amendment-decree-2009-04-24","passageId":"p-5de1a0ddc1dc2cd6c3d5007b","versionStart":"2009-07-25","quote":"Artikel 5.2.5.3.1 van hetzelfde besluit, opnieuw opgenomen bij het besluit van de Vlaamse Regering van 19 september 2008, wordt vervangen door wat volgt :"}],"actor":{"text":"Party responsible for receiving landfill acceptance","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"action":{"text":"Higher specified parameter limits may be authorised where waste-specific permit provides for them taking account of site and surroundings and risk assessment shows no additional environmental risk from emissions including leachate.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"exceptions":[{"text":"Listed DOC, TOC, pH and LOI parameters excluded.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]}],"quantities":[{"text":"Maximum three times the limits.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-25","evidenceIds":["e10","e11","e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Art. 20 of the Flemish government decree of 24 April 2009 replaced art. 5.2.5.3.1 of VLAREM II with this text; the Codex gives 25 July 2009 as the start of both. An earlier wording applied before this date. The limit values in arts. 5.2.5.3.2 and 5.2.5.3.3, which the record does not state, have later versions. \"Archived\" in the title means that the saved text was read; it does not mean that the rule has ended."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-291f901e-b886-4f8f-befb-11ffb8d51c0f

- inputSha256: `3fd96f3e24f60e9205f5dde025c7a36a3a887c97af51ff3c123b118b5f407ed4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-80247a0dbdb50fba90773656 (context), flemish-vlarem-ii-1995/p-291f901eb8866f8f2efb11ff (cited), flemish-vlarem-ii-1995/p-68ca1dfd2e8d66f27330c037 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-291f901e-b886-4f8f-befb-11ffb8d51c0f","kind":"obligation","title":"Environmental warning and alarm phase notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-291f901eb8866f8f2efb11ff","versionStart":"2008-05-21","quote":"De Afdeling, bevoegd voor milieuhandhaving deelt aan de betrokken exploitanten mee wanneer de waarschu-wingsfase of de alarmfase ingaan en ook wanneer ze eindigen. Deze gegevens worden tegelijkertijd meegedeeld aan de andere gewesten, aan de buurlanden en aan de pers."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-291f901eb8866f8f2efb11ff","versionStart":"2008-05-21","quote":"ART. 4.4.5.5. (vanaf 2008-05-21)"}],"actor":{"text":"Environmental enforcement division","evidenceIds":["e1"]},"action":{"text":"Notify affected operators of beginning and ending of warning or alarm phases; communicate simultaneously to other regions, neighbouring countries and press.","evidenceIds":["e1"]},"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-21","evidenceIds":["e2","e1"],"note":"Start of the version of art. 4.4.5.5 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date. The thresholds that start and end the phases, which the record does not state, are in arts. 4.4.5.3 and 4.4.5.4."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07

- inputSha256: `499ab848b9c63c5a1184a1965f0871192193834e7dbe254dd7a68bb7694af20d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-cd78b4a4489c53a25b36bde0 (context), flemish-vlarem-ii-1995/p-2d1c489ee4e671969c7d95aa (cited), flemish-vlarem-ii-1995/p-8db45183dea6a1df78ade146 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07","kind":"deadline","title":"Archived OVAM asbestos directive reporting","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d1c489ee4e671969c7d95aa","versionStart":"2008-05-21","quote":"De EU-Commissie wordt overeenkomstig de Richtlijn 87/217/EEG door de Openbare Vlaamse Afvalstoffenmaatschappij via de geigende kanalen:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d1c489ee4e671969c7d95aa","versionStart":"2008-05-21","quote":"- driejaarlijks ingelicht over de tenuitvoerlegging van deze Richtlijn."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d1c489ee4e671969c7d95aa","versionStart":"2008-05-21","quote":"- in kennis gesteld van de voor de bepaling van de asbestconcentraties gebruikte monsternemings- en analyseprocedures en -methoden alsmede van informatie die van belang is om de doelmatigheid hiervan te beoordelen."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d1c489ee4e671969c7d95aa","versionStart":"2008-05-21","quote":"ART. 2.6.0.2. (vanaf 2008-05-21)"}],"actor":{"text":"OVAM","evidenceIds":["e1","e2","e3"]},"action":{"text":"Inform European Commission through proper channels of directive implementation and asbestos concentration sampling and analysis methods and relevant effectiveness information.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Implementation report every three years.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft archived reading only; verify original, applicable version, sector scope, references, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-21","evidenceIds":["e4","e1","e2","e3"],"note":"Start of the version of art. 2.6.0.2 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date. \"Archived\" in the title means that the saved text was read; it does not mean that the rule has ended. Whether Directive 87/217/EEC still asks for the report every three years was not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57

- inputSha256: `4ee689d08463e67442a7576a523840b74f5b822255564fa90823b9ff515c18fc`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (cited), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (cited), ghent-lez-price-regulation-2025-12-17/p-cc341a0968a19f16c0cd37dd (cited), ghent-lez-price-regulation-2025-12-17/p-f8716e1bc5fade973442e0b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57","kind":"financial","title":"Ghent LEZ fee regulation, arts. 1-2 (consolidated to 17 December 2025): from 1 January 2020 Ghent levies a fee on the service of granting access to the Ghent low-emission zone to certain vehicles that under the Flemish Government decision on low-emission zones (besluit van de Vlaamse Regering) have no access; the terms of the fee regulation are understood as defined in the Ghent LEZ regulation and its later amendments","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"Vanaf 1 januari 2020 wordt een retributie geheven op de diensten verleend aan bepaalde\nvoertuigen die overeenkomstig het besluit van de Vlaamse Regering betreffende lage-emissiezones\nvanaf 1 januari 2020 geen toegang hebben tot de lage-emissiezone Gent"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-242f7729396231c7282e26a4","quote":"De diensten bestaan uit\nhet verlenen van de toegang tot de lage-emissiezone"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc341a0968a19f16c0cd37dd","quote":"De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de\ndefinities van bovenvermeld LEZ-reglement"},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d5ec1036420c5933f74d0e71","quote":"Goedgekeurd in de gemeenteraad van 23 april 2019 (treedt in werking op 1 januari 2020)"}],"actor":{"text":"The City of Ghent, levying the fee for granting access to the Ghent LEZ (for example to a contractor whose van or truck has no access under the Flemish Government decision).","evidenceIds":["e1"]},"action":{"text":"Levies a fee on the service of granting access to the Ghent LEZ to certain vehicles that have no access under the Flemish Government decision on low-emission zones.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Terms are understood in the meaning and according to the definitions of the Ghent LEZ regulation and its later amendments (art. 2).","evidenceIds":["e3"]}],"timing":[{"text":"The fee applies from 1 January 2020.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 1 does not itself set amounts or say which vehicles qualify for paid access; the tariff classes are in art. 3 (lk-5687a211-47f8-4445-9c82-6834cb4b31f2) and the tariffs in art. 4, stated in other records. Which vehicles need a paid admission at all follows the Ghent LEZ regulation and the Flemish rules on low-emission zones, which were not re-read for this record; the fee regulation does not itself grant access.","Arts. 1 and 2 carry no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","LR5 improvement 2026-12-25: split from the compound record lk-1e98d88f-b74e-497c-a2d4-5de98253f3db by article; this record states only the object and start of the fee (art. 1) and the definitions renvoi (art. 2). Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e98d88f-b74e-497c-a2d4-5de98253f3db","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original: object and start of the fee (art. 1) with the definitions renvoi (art. 2), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e1","e3","e4"],"note":"Art. 1 of the Ghent LEZ fee regulation itself says that the fee is levied from 1 January 2020, the day on which the regulation started. Arts. 1 and 2 carry no amendment mark. Art. 2 refers to the definitions of the Ghent LEZ regulation with their later changes, so those definitions can be younger. The council also changed the fee regulation on 28 June 2022; the text does not show where."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-445476e6-c7e0-445a-b94c-2e77b8d51c29

- inputSha256: `e3482273acace87f7d79e348f8b5f2bcd6c1fb1f26e1e678b3c91dd2f5e7faba`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a5b2d4253c9ab4500d4cfbaf (context), flemish-vlarem-ii-1995/p-445476e6c7e0245af94c2e77 (cited), flemish-vlarem-ii-1995/p-62d7df37108a776b1e2d7b38 (context), flemish-vlarem-ii-1995/p-5ffe2d1b69f436e179c1ad73 (context), flemish-vlarem-ii-1995/p-2ac979e5ae409381a6746aa3 (cited), flemish-vlarem-ii-1995/p-196c2d0d36d04e9eb60668c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-445476e6-c7e0-445a-b94c-2e77b8d51c29","kind":"obligation","title":"Fixed telecommunications antenna register","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-445476e6c7e0245af94c2e77","versionStart":"2011-01-23","quote":"De afdeling, bevoegd voor milieuhinder van elektromagnetische golven, stelt een kadaster van vast opgestelde zendantennes op. Dat kadaster omvat ten minste het technische dossier van vast opgestelde zendantennes, vermeld in artikel 6.10.2.1, eerste lid, als ze gebruikt worden voor telecommunicatie, met uitzondering van tijdelijk opgestelde zendantennes. Het kadaster omvat ten minste : de precieze locatie van de zendantenne, het type, de afmetingen ervan, de richting en het zendvermogen. Voor de controlepunten waar simulaties voor werden verricht, worden de te verwachten blootstellingen vermeld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-445476e6c7e0245af94c2e77","versionStart":"2011-01-23","quote":"ART. 2.14.3.2. (vanaf 2011-01-23)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ac979e5ae409381a6746aa3","quote":"[HOOFDSTUK 2.14. MILIEUKWALITEITSNORMEN VOOR ELEKTROMAGNETISCHE GOLVEN EN BELEIDSTAKEN TER ZAKE (ing. BVR 19 november 2010, art.2, I: 23 januari 2011)]"}],"actor":{"text":"Division responsible for electromagnetic wave environmental nuisance","evidenceIds":["e1"]},"action":{"text":"Maintain register including technical dossier, precise location, antenna type, dimensions, direction, transmit power and expected exposure at simulated control points.","evidenceIds":["e1"]},"exceptions":[{"text":"Temporarily installed transmitting antennas excluded from specified technical dossier coverage.","evidenceIds":["e1"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-01-23","evidenceIds":["e2","e3","e1"],"note":"The Flemish government decree of 19 November 2010 (art. 2) inserted chapter 2.14 in VLAREM II from 23 January 2011, and art. 2.14.3.2 still stands in the version from that day. The article refers to art. 6.10.2.1, which has a version from 31 July 2022, so the group of antennas whose technical file belongs in the register may have changed since."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c

- inputSha256: `97aab86d78b846b336ea0c01e433f776dbb301068b7d9cee81bf49f545238fdf`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d03b634d01b0d16ad2f819b9 (context), flemish-vlarem-ii-1995/p-4b96071522356b4d5a5d6789 (cited), flemish-vlarem-ii-1995/p-0d6b83ab9b1648295339d474 (context), flemish-vlarem-ii-1995/p-291f901eb8866f8f2efb11ff (context), flemish-vlarem-ii-1995/p-68ca1dfd2e8d66f27330c037 (cited), flemish-vlarem-ii-1995/p-d3f9e0a5bf0e10eb91aef969 (context), flemish-vlarem-ii-1995/p-dd80d0b977ea1a66a5b73c85 (context), flemish-vlarem-ii-1995/p-e4b39dd5f777c1d214d91bc8 (cited), flemish-vlarem-ii-1995/p-6518232bcec7a36ed158dfcb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c","kind":"obligation","title":"Landfill control analyses by recognised laboratory","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4b96071522356b4d5a5d6789","versionStart":"2008-05-21","quote":"§ 4. De analyses in het kader van de controle- en toezichtsprocedures moeten worden uitgevoerd door een erkend laboratorium. Indien de exploitant de analyses voor het accepteren van de afvalstoffen in eigen beheer uitvoert, moet hiervoor een erkenning worden bekomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-68ca1dfd2e8d66f27330c037","versionStart":"2008-05-21","quote":"ART. 5.2.4.6.1. (vanaf 2008-05-21)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4b39dd5f777c1d214d91bc8","versionStart":"2017-02-23","quote":"- niet definitief zijn afgewerkt op 31 december 2005."}],"actor":{"text":"Landfill operator and parties conducting control and supervision analyses","evidenceIds":["e1"]},"action":{"text":"Use a recognised laboratory for control and supervision analyses; obtain recognition if the operator carries out waste acceptance analyses in-house.","evidenceIds":["e1"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-21","evidenceIds":["e2","e3","e1"],"note":"Start of the version of art. 5.2.4.6.1 of VLAREM II printed in the Codex Vlaanderen text. An earlier wording may have applied before this date. For landfills licensed before 16 July 2001, art. 5.2.4.0.3 has its own transitional rules: the conditions for completion and after-care reach, among others, the parts that were not finally completed on 31 December 2005, so parts completed earlier may fall outside this rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"The copy of VLAREM II in the Codex Vlaanderen saved in December 2026 shows no end date for this article; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-5687a211-47f8-4445-9c82-6834cb4b31f2

- inputSha256: `53f87894f7e29a2ed7d1d39eeee92841cca011d229745cafbcf5c3147feb4238`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-cc341a0968a19f16c0cd37dd (context), ghent-lez-price-regulation-2025-12-17/p-f8716e1bc5fade973442e0b4 (cited), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context), ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (cited), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (context), ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5687a211-47f8-4445-9c82-6834cb4b31f2","kind":"definition","title":"Ghent LEZ fee regulation, art. 3 (consolidated to 17 December 2025): the fee regulation distinguishes three tariff classes: A (category M1), B (M2 up to 5 t and N1 up to 3.5 t) and C (M3 above 5 t, N2, N3 and wheeled agricultural or forestry tractors T)","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"A M1 Motorvoertuig voor het vervoer van passagiers ontworpen en\ngebouwd met ten hoogste acht zitplaatsen"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"B M2, N1 Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e4","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"gebouwd met meer dan acht zitplaatsen, die van de bestuurder\nniet meegerekend, en met een maximale massa van ten hoogste 5\nton"},{"id":"e5","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van ten hoogste 3,5 ton."},{"id":"e6","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"C M3, N2, N3, T Motorvoertuig voor het vervoer van passagiers ontworpen en"},{"id":"e7","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"niet meegerekend, en met een maximale massa van meer dan 5\nton; Motorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 3,5 ton, doch niet\nmeer dan 12 ton;\nMotorvoertuig voor het vervoer van goederen ontworpen en\ngebouwd met een maximummassa van meer dan 12 ton;"},{"id":"e8","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-f8716e1bc5fade973442e0b4","quote":"Land- en bosbouwtrekkers op wielen."},{"id":"e9","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d5ec1036420c5933f74d0e71","quote":"Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december\n2023, 17 december 2025"},{"id":"e10","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The City of Ghent, classifying vehicles for the LEZ fee (for example a contractor's car, van or truck).","evidenceIds":["e1"]},"action":{"text":"Classifies vehicles into three tariff classes A, B and C by vehicle category.","evidenceIds":["e1"]},"quantities":[{"text":"Class A: category M1 (passenger vehicles with at most eight seats besides the driver).","evidenceIds":["e2"]},{"text":"Class B: categories M2 (more than eight seats besides the driver, maximum mass at most 5 t) and N1 (goods vehicles with a maximum mass of at most 3.5 t).","evidenceIds":["e3","e4","e5"]},{"text":"Class C: categories M3 (more than eight seats besides the driver, maximum mass above 5 t), N2 (goods vehicles above 3.5 t up to 12 t), N3 (goods vehicles above 12 t) and T (wheeled agricultural and forestry tractors).","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 3 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified. The amounts per class are in art. 4 and are stated in other records.","Under art. 2 the terms of the fee regulation follow the definitions of the Ghent LEZ regulation; that renvoi is stated in lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57. The LEZ regulation was not re-read for this record.","Construction machinery that is not an M, N or T vehicle is not listed in the tariff classes; whether it is subject to the LEZ was not determined.","LR5 improvement 2026-12-25: split from the compound record lk-1e98d88f-b74e-497c-a2d4-5de98253f3db by article; this record states only the tariff classes of art. 3. Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e98d88f-b74e-497c-a2d4-5de98253f3db","evidenceIds":["e1","e2","e3","e6"],"note":"Atomic successor of the compound original: tariff classes of art. 3, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e9","e10"],"note":"Later than strictly necessary. Art. 3 of the Ghent LEZ fee regulation carries no amendment mark and probably applied from 1 January 2020, when the regulation started. But the council also changed the regulation on 28 June 2022 and the archived text does not show which article changed. The date is that of the last change (council of 17 December 2025, art. 4), from which the archived text applies as a whole."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-579166cc-d483-4536-92a9-cd80a4d0be3c

- inputSha256: `9731852e1b66a48a0caa46076efe94c95bbad0a07c53162752f3bbf0148930df`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (context), ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (cited), ghent-lez-price-regulation-2025-12-17/p-ad8fdc20788c08cbbaef6367 (context), ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (cited), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context), ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-579166cc-d483-4536-92a9-cd80a4d0be3c","kind":"deadline","title":"Ghent LEZ fee regulation, art. 7 (consolidated to 17 December 2025): the LEZ fee owed must be paid when access is requested","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d8234eed821a693d85d069db","quote":"De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag."},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d5ec1036420c5933f74d0e71","quote":"Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december\n2023, 17 december 2025"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The person who owes the fee: the applicant for access to the Ghent LEZ (art. 6, stated in lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4).","evidenceIds":["e1"]},"action":{"text":"Pays the fee owed at the time of the request.","evidenceIds":["e1"]},"timing":[{"text":"Payment is due on application.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 7 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","For Flie: a vehicle or trip record could hold the admission period and payment reference as company data; Flie must not state that a vehicle has access.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the payment moment of art. 7. Quotation re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: payment on application (art. 7), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3"],"note":"Later than strictly necessary. Art. 7 of the Ghent LEZ fee regulation carries no amendment mark and probably applied from 1 January 2020, when the regulation started. But the council also changed the regulation on 28 June 2022 and the archived text does not show which article changed. The date is that of the last change (council of 17 December 2025, art. 4), from which the archived text applies as a whole."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4

- inputSha256: `7470660b1512c6b4262b8d5d665520ea79eb770bfb7418b239a473c700ec2d21`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-e199ba0cca80be565c94a34a (context), ghent-lez-price-regulation-2025-12-17/p-cc6d8401fffea3a3e8403ecf (cited), ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (context), ghent-lez-price-regulation-2025-12-17/p-d5ec1036420c5933f74d0e71 (cited), ghent-lez-price-regulation-2025-12-17/p-242f7729396231c7282e26a4 (context), ghent-lez-price-regulation-2025-12-17/p-2497b8ec86feffe2d3560de2 (context), ghent-lez-price-regulation-2025-12-17/p-277c3e4ec3dd551f8d059b58 (cited), ghent-lez-price-regulation-2025-12-17/p-efce293da44c093a358a71ea (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4","kind":"obligation","title":"Ghent LEZ fee regulation, art. 6 (consolidated to 17 December 2025): the LEZ fees are owed by the applicant for access to the Ghent low-emission zone; the registration-plate holder and the driver of the vehicle concerned are jointly and severally liable for payment of the fee owed","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-cc6d8401fffea3a3e8403ecf","quote":"De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de\nlage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig\nzijn hoofdelijk gehouden tot betaling van de verschuldigde retributie."},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-d5ec1036420c5933f74d0e71","quote":"Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december\n2023, 17 december 2025"},{"id":"e3","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-277c3e4ec3dd551f8d059b58","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The applicant for access to the Ghent LEZ; the registration-plate holder and the driver of the vehicle concerned are jointly and severally liable (for a company vehicle registered in the company's name: the company as holder and the employee driving).","evidenceIds":["e1"]},"action":{"text":"Owes the fee; the plate holder and the driver are jointly and severally bound to pay it.","evidenceIds":["e1"]},"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 6 carries no amendment marker in the consolidated text; amendments after 17 December 2025 and force on the review date were not verified.","This regulation concerns the fee only; it does not deal with sanctions for entering the LEZ without access, which were not read for this record.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the debtor and the joint and several liability of art. 6. Quotation re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: debtor and joint and several liability (art. 6), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e2","e3"],"note":"Later than strictly necessary. Art. 6 of the Ghent LEZ fee regulation carries no amendment mark and probably applied from 1 January 2020, when the regulation started. But the council also changed the regulation on 28 June 2022 and the archived text does not show which article changed. The date is that of the last change (council of 17 December 2025, art. 4), from which the archived text applies as a whole."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff

- inputSha256: `98e999a00a709fdb095af56cd9f0bcd5b61b8d1b673fc5a265b8af4f09d9db88`
- dependencyDigests: `{}`
- passages: ghent-lez-price-regulation-2025-12-17/p-d8234eed821a693d85d069db (context), ghent-lez-price-regulation-2025-12-17/p-ad8fdc20788c08cbbaef6367 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff","kind":"financial","title":"Ghent LEZ fee regulation, art. 8 (as amended by the council in September 2023, in force 1 October 2023; consolidated to 17 December 2025): where a reminder is needed for an unpaid LEZ fee, it is sent by registered letter and EUR 20 administrative costs are charged; the full amount owed is recovered by a writ of execution under art. 177, second paragraph, of the Local Government Decree of 22 December 2017 or, where applicable, through the courts","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-ad8fdc20788c08cbbaef6367","quote":"Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro\nadministratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via\ndwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22\ndecember 2017, of in voorkomend geval langs gerechtelijke weg"},{"id":"e2","sourceId":"ghent-lez-price-regulation-2025-12-17","passageId":"p-ad8fdc20788c08cbbaef6367","quote":"Inning [gewijzigd gemeenteraad september 2023; treedt in werking 01/10/2023]"}],"actor":{"text":"The City of Ghent as the authority levying the fee, collecting an unpaid LEZ fee; art. 8 is worded in the passive voice and does not name the sender of the reminder.","evidenceIds":["e1"]},"action":{"text":"Any required reminder is sent by registered letter with EUR 20 administrative costs charged, and the full amount owed is recovered by writ of execution (art. 177, second paragraph, Local Government Decree of 22 December 2017) or, where applicable, through the courts.","evidenceIds":["e1"]},"conditions":[{"text":"The registered reminder and its costs apply where a reminder is needed.","evidenceIds":["e1"]}],"timing":[{"text":"Art. 8 as amended by the council in September 2023 applies from 1 October 2023.","evidenceIds":["e2"]}],"quantities":[{"text":"EUR 20 administrative costs for a registered reminder.","evidenceIds":["e1"]}],"limitations":["Source: Ghent municipal fee regulation for the low-emission zone (Retributiereglement voor een lage-emissiezone (LEZ) in Gent), consolidated PDF as amended up to the council decision of 17 December 2025 (published 18 December 2025), archived with SHA-256 c45b921a…; PDF text extracted by Poppler, table columns not visually re-checked against the PDF.","Art. 177 of the Local Government Decree of 22 December 2017 was not read; the writ procedure is only referred to here. Amendments of art. 8 after 17 December 2025 and force on the review date were not verified.","LR5 improvement 2026-12-25: split from the compound record lk-2584fe2e-9903-42fb-af36-060dfa8471bd by article; this record states only the collection rule of art. 8. Quotations re-read against the archived text.","Research proposition, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2584fe2e-9903-42fb-af36-060dfa8471bd","evidenceIds":["e1"],"note":"Atomic successor of the compound original: reminder costs and recovery (art. 8), from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-01","evidenceIds":["e2"],"note":"Art. 8 of the Ghent LEZ fee regulation, as changed by the council in September 2023, applies from this day. An earlier wording applied before and is not archived. The regulation indexes its tariffs every year from 2027; it does not say that the EUR 20 costs are such a tariff. Art. 177 of the Local Government Decree, to which art. 8 refers, was not dated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e

- inputSha256: `a25b5c296ae14b43f173044ca7d0e79f8b25dd903a774c7ae97b82dbcddd5ea8`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-ceecd8acae1980b3ce55af06 (context), ghent-lez-regulation-2026/p-66dcca1b39b6625165058dc0 (cited), ghent-lez-regulation-2026/p-1ce130ffeb94d659eb42916d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e","kind":"definition","title":"Ghent LEZ regulation art. 4, § 7 (inserted with effect from 27 April 2024): vehicles running on LPG, natural gas or bio-ethanol are treated as petrol vehicles, and hybrid vehicles are admitted on the basis of their combustion engine","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-66dcca1b39b6625165058dc0","quote":"Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-\nethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen\ntoegang op basis van hun verbrandingsmotor."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-66dcca1b39b6625165058dc0","quote":"[ingevoegd gemeenteraad december 2023; treedt in werking 27/04/2024]"}],"actor":{"text":"Vehicles running on LPG, natural gas or bio-ethanol, and hybrid vehicles.","evidenceIds":["e1"]},"action":{"text":"Are treated as petrol vehicles (LPG, natural gas, bio-ethanol) or admitted on the basis of their combustion engine (hybrids).","evidenceIds":["e1"]},"timing":[{"text":"Inserted by the council of December 2023, in force 27 April 2024.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree of 27 November 2015 and the Flemish government decree of 26 February 2016 (arts. 2 and 4 of that decree define the admitted categories and the registration duty); those provisions were not read for this proposition.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e2"],"note":"Art. 4, § 7 of the Ghent LEZ regulation was inserted by the council in December 2023 and applies from this day; it carries no later mark. How these vehicles were treated before is not archived for Ghent."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e111ae95-133e-4990-b6aa-bcce9030130f

- inputSha256: `af5ac98aa6f650c99b629556c3f751fa3f2f5612c0ba6453a968b4b509d68c0e`
- dependencyDigests: `{}`
- passages: ghent-lez-regulation-2026/p-3dfc1bb7ebb86b24626f77af (context), ghent-lez-regulation-2026/p-ff75d65b2c46d4343b1809e8 (cited), ghent-lez-regulation-2026/p-960dfd1afa66b9dd98d32923 (cited), ghent-lez-regulation-2026/p-c09e05cc83d7de450a0261d7 (context), ghent-lez-regulation-2026/p-29d300aa4e02604a7fa5b310 (context), ghent-lez-regulation-2026/p-add39ae0d4a652f71496b682 (cited), ghent-lez-regulation-2026/p-e71109fe32c97219fea69c11 (context), ghent-lez-regulation-2026/p-3bbfd3e14c9f560ae45554c7 (context), ghent-lez-regulation-2026/p-38f3f0581f323f662a4330c8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e111ae95-133e-4990-b6aa-bcce9030130f","kind":"exception","title":"Ghent LEZ regulation art. 4, § 3, a (version from 1 January 2026): vehicles not subject to registration may qualify for a paid LEZ permit (LEZ-toelating), among others category M or N diesel vehicles of Euro 4/IV, and Euro 3/III diesels specially equipped by construction, equipment or other permanent features for the supervision, control and maintenance of infrastructure and installations of general interest such as the road network and public utilities","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"1) In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die\nniet vallen onder de registratieplicht in aanmerking voor een LEZ-toelating."},{"id":"e2","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"(a) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet\naan Euronorm 4 of IV;"},{"id":"e3","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"(b) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet\naan Euronorm 3 of III, én: (i) die blijkens bouw, uitrusting of andere permanente kenmerken\nspeciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties\nvan algemeen belang;"},{"id":"e4","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties\nof voor reddingsoperaties; (iii) die bedoeld zijn voor ambulante handel en markten of foren."},{"id":"e5","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"(d) de motorvoertuigen die vallen onder categorie M of N en die gebruikt worden voor\nceremonieel vervoer."},{"id":"e6","sourceId":"ghent-lez-regulation-2026","passageId":"p-add39ae0d4a652f71496b682","quote":"Motorvoertuigen van algemeen belang: voertuigen die blijkens hun bouw, uitrusting of andere\npermanente kenmerken speciaal zijn uitgerust voor het toezicht, controle, en onderhoud van\ninstallaties en structuren waarvan het gebruik en de toegang vrij is voor iedereen en waarvan de\ninstandhouding en de optimalisatie in het belang is van eenieder, zoals daar zijn het wegennet en de\nopenbare nutsvoorzieningen."},{"id":"e7","sourceId":"ghent-lez-regulation-2026","passageId":"p-38f3f0581f323f662a4330c8","quote":"LEZ-toelating: een betalende tijdelijke toelating die een specifiek motorvoertuig toegang verschaft\ntot de LEZ."},{"id":"e8","sourceId":"ghent-lez-regulation-2026","passageId":"p-ff75d65b2c46d4343b1809e8","quote":"[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]"},{"id":"e9","sourceId":"ghent-lez-regulation-2026","passageId":"p-960dfd1afa66b9dd98d32923","quote":"(c) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet\naan Euronorm 2 of II of Euronorm 1 of I of zonder gekende Euronorm (0), of met een\nbenzinemotor die voldoet aan Euronorm 1 of I of zonder gekende Euronorm (0) én die\nbedoeld zijn voor ambulante handel en markten of foren."}],"actor":{"text":"Holders of category M or N motor vehicles that are not subject to the registration duty.","evidenceIds":["e1"]},"action":{"text":"May obtain a paid temporary LEZ permit giving the specific vehicle access to the zone.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Eligible: M or N diesel vehicles meeting Euro 4/IV.","evidenceIds":["e2"]},{"text":"Eligible: M or N diesel vehicles meeting Euro 3/III that (i) are specially equipped by construction, equipment or other permanent features for supervision, control and maintenance of infrastructure and installations of general interest (defined as installations and structures freely used and accessible by everyone whose upkeep is in everyone's interest, such as the road network and public utilities), (ii) are used by or for the army, police, road manager, civil protection or fire brigade in emergencies or rescue operations, or (iii) are intended for ambulant trade, markets or fairs.","evidenceIds":["e3","e4","e6"]},{"text":"Also eligible: M or N diesel vehicles of Euro 2/II, 1/I or unknown Euro norm, or petrol vehicles of Euro 1/I or unknown, intended for ambulant trade, markets or fairs; and M or N vehicles used for ceremonial transport.","evidenceIds":["e9","e5"]}],"timing":[{"text":"The permit section is marked as amended with effect from 1 January 2026.","evidenceIds":["e8"]}],"limitations":["Source: City of Ghent, coordinated text of the 'Reglement voor een lage-emissiezone (LEZ) in Gent' (council 23 April 2019, in force 1 January 2020; amendments listed up to the council of 17 December 2025, in force 1 January 2026), PDF archived with SHA-256 9bdd2c43…e0b32d, no version IDs. The amendment of 26 May 2025 enters into force when the Verapaz bridge is taken into use 'zoals bekendgemaakt op de website van de Stad Gent'; that date is not in the copy. Follow-up 10 December 2026: the city's LEZ page (`ghent-lez-page-verapaz`, guidance, quoted in lk-dc6594b5-4e6a-4e1f-af50-79eee058d9bc) says only that the bridge opened in July 2025, so the exact day the amendment took effect stays unknown. Whether a later amendment exists was not verified.","The extracted passage labels ('Art. 2') for the art. 4 text are mechanical PDF navigation errors: the quoted paragraphs belong to art. 4 (Regels) of the regulation, as its own cross-references (art. 4, § 2, b, 3); art. 4, § 3, a) show.","The regulation applies within the framework of the Flemish LEZ decree (LEZ-decreet) of 27 November 2015 and the Flemish Government decree on low-emission zones (LEZ-besluit) of 26 February 2016; arts. 2 and 4 of the LEZ-besluit, not of the decree, define the admitted categories and the registration duty. Those provisions were not read for this proposition.","Whether a particular contractor's van is 'specially equipped' for infrastructure maintenance is a factual assessment by the city; the definition does not say that ordinary vans used by a construction company qualify. Fees are in the LEZ retribution regulation, not quoted here.","Other eligible groups (emergency vehicles, ambulant trade, fairground and ceremonial transport) are recorded only as context.","The copy's header records that 'Artikel 4 § 3 a 2) (b)' was annulled by the Council of State on 1 February 2022; the regulation was amended afterwards (councils of 28 June 2022, 19 December 2023 and 17 December 2025) and the coordinated text shows a point (b) as quoted here. The copy does not say what the annulled (b) contained or whether the present (b) replaces it; the judgment and the amending decisions are not archived, so the standing of the present (b) was not verified.","Research only: Flie ships no zone rule and classifies no vehicle (ADR 0035); a company records its own criteria. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e8"],"note":"Latest amendment marked at art. 4, § 3 of the Ghent LEZ regulation (council of December 2025). The definitions in art. 2 that the record uses have an older latest mark (27 April 2024). An earlier wording of the list applied before and is not archived; the text does not show which part of § 3 changed last."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the text amended up to the council of 17 December 2025; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-3213d60add37bf625fed6ff5 (cited by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b)

```text
6. Algemene informatie over de aard van de gevaren voor zware ongevallen, met inbegrip van de potentiële effecten daarvan op de omwonende bevolking en het omliggende milieu;
7. In zoverre beschikbaar, adequate informatie over de maatregelen die de betrokken bevolking moet nemen en over de manier waarop ze zich moeten gedragen in het geval van een zwaar ongeval;
8. Een bevestiging dat de exploitant, in samenwerking met de nooddiensten, verplicht is adequate regelingen te treffen op het terrein om zware ongevallen aan te pakken en de effecten ervan tot een minimum te beperken;
9. Gegevens van de plaats waar verdere relevante informatie kan worden verkregen, behoudens de geheimhoudingsverplichtingen die overeenkomstig de wettelijke openbaarheidregels kunnen ingeroepen worden.
BIJLAGE 5.2.4.1. (vanaf 2006-08-01)
Bijlage A
VEILIGHEIDSBEOORDELING VOOR HET AANVAARDEN VAN AFVAL IN ONDERGRONDSE OPSLAGPLAATSEN
1. VEILIGHEIDSFILOSOFIE VOOR ONDERGRONDSE OPSLAGPLAATSEN : ALLE TYPEN
1.1. Het belang van de geologische barrière
Isolering van afvalstoffen van de biosfeer is het einddoel voor de definitieve verwijdering van afvalstoffen in ondergrondse opslagplaatsen. De afvalstoffen, de geologische barrière en de onderaardse ruimten, met inbegrip van aangelegde structuren, vormen een systeem dat samen met alle andere technische aspecten aan de desbetreffende eisen moet voldoen.
Aan de eisen van de waterkaderrichtlijn (2000/60/EG) kan alleen worden voldaan door aan te tonen dat de installatie op lange termijn veilig is (zie punt 1.2.7). Artikel 11, lid 3, onder j), van die richtlijn verbiedt in het algemeen de rechtstreekse lozing van verontreinigende stoffen in het grondwater.
Krachtens artikel 4, lid 1, onder b), punt i), van diezelfde richtlijn dienen de lidstaten maatregelen te nemen ter voorkoming van de achteruitgang van de toestand van alle grondwaterlichamen.
1.2. Risicobeoordeling voor elke specifieke opslagplaats
De risicobeoordeling vereist de vaststelling van :
- het gevaar (in dit geval de gestorte afvalstoffen),
- de receptoren (in dit geval de biosfeer en mogelijk het grondwater),
- de wegen waarlangs uit het afval afkomstige stoffen de biosfeer kunnen bereiken, en
- de beoordeling van het effect van stoffen die de biosfeer kunnen bereiken.
Aanvaardingscriteria voor ondergrondse opslagplaatsen dienen te worden afgeleid van onder meer een analyse van het opberggesteente, dus er dient te worden aangetoond dat geen van de in bijlage I van de richtlijn afvalstoffen genoemde voorwaarden (met uitzondering van de punten 2, 3, 4 en 5 van die bijlage I) van toepassing zijn.
De aanvaardingscriteria voor ondergrondse opslagplaatsen kunnen alleen met inachtneming van de plaatselijke omstandigheden worden bepaald. Daartoe is het nodig de geschiktheid van de lagen voor de aanleg van een opslagplaats aan te tonen, d.w.z. te beoordelen wat de risico's voor insluiting zijn,
```

### flemish-vlarem-ii-1995 p-0b8820aec7f0019b8e77124b (cited by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b)

```text
rekening houdend met het totaalsysteem van de afvalstoffen, de aangelegde structuren en onderaardse ruimten en het opberggesteente.
Uitvoering van de risicobeoordeling van de installatie dient te geschieden voor zowel de operationele als de postoperationele fase. Op grond van deze beoordelingen is het mogelijk de vereiste beheersings- en veiligheidsmaatregelen vast te stellen en de aanvaardingscriteria te formuleren.
Er wordt een geïntegreerde prestatiebeoordelingsanalyse gemaakt, bestaande uit de volgende onderdelen :
1. geologische beoordeling,
2. geomechanische beoordeling,
3. hydrogeologische beoordeling,
4. geochemische beoordeling,
5. beoordeling van het effect op de biosfeer,
6. beoordeling van de operationele fase,
7. langetermijnbeoordeling,
8. beoordeling van het effect van alle oppervlaktevoorzieningen ter plaatse.
1.2.1. Geologische beoordeling
Een diepgaand onderzoek naar of grondige kennis van de geologische gesteldheid van een stortplaats is vereist. Dit houdt in onderzoek naar en analyse van de soorten gesteenten, de bodem en de topografie. De geologische beoordeling dient aan te tonen of de stortplaats geschikt is voor ondergrondse opslag. De beoordeling dient ook de locatie, frequentie en structuur van breuken of scheuren in omringende geologische lagen en het mogelijke effect van seismische activiteit op deze structuren te betreffen. Ook dient onderzoek te worden gedaan naar alternatieve locaties voor ondergrondse opslag.
1.2.2. Geomechanische beoordeling
De stabiliteit van de onderaardse ruimten moet worden aangetoond door middel van passende onderzoeken en prognoses. Het gestorte afval dient deel uit te maken van deze beoordeling. De processen dienen op systematische wijze te worden geanalyseerd en gedocumenteerd.
Aangetoond dient te worden :
1. dat tijdens en na de vorming van de onderaardse ruimten geen vervorming in de ruimte zelf of aan het aardoppervlak is te verwachten die afbreuk kan doen aan de exploitatie van de ondergrondse opslagplaats of een weg naar de biosfeer kan verschaffen;
2. dat het draagvermogen van de onderaardse ruimte voldoende is om instorting ervan tijdens de exploitatie te voorkomen;
3. dat het gestorte materiaal de noodzakelijke stabiliteit moet hebben die verenigbaar is met de geomechanische eigenschappen van het opberggesteente.
1.2.3. Hydrogeologische beoordeling
```

### flemish-vlarem-ii-1995 p-f690caeffafc9e38df7d4dfd (context by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b)

```text
Er is een diepgaand onderzoek naar de hydraulische eigenschappen nodig om het stroompatroon van het grondwater in de omringende lagen te beoordelen op basis van informatie over de hydraulische geleidbaarheid van de gesteentemassa, scheuren en de hydraulische gradiënten.
1.2.4. Geochemische beoordeling
Er is diepgaand onderzoek naar de samenstelling van het gesteente en het grondwater nodig voor een beoordeling van de huidige samenstelling van het grondwater en de mogelijke ontwikkeling daarvan in de tijd, de aard en hoeveelheid van scheuren opvullende mineralen, alsmede een kwantitatieve
mineralogische beschrijving van het opberggesteente. Het effect van variabiliteit op het geochemische systeem dient te worden beoordeeld.
1.2.5. Beoordeling van het effect op de biosfeer
Er is onderzoek nodig naar de biosfeer waarop de ondergrondse opslagplaats effect zou kunnen hebben. Er zijn referentiestudies nodig om plaatselijke natuurlijke achtergrondniveaus van relevante stoffen te definiëren.
1.2.6. Beoordeling van de operationele fase
Voor de operationele fase dient de analyse het volgende aan te tonen :
1. de stabiliteit van de onderaardse ruimten overeenkomstig punt 1.2.2;
2. er is geen onaanvaardbaar risico dat er een route ontstaat van de afvalstoffen naar de biosfeer;
3. er zijn geen onaanvaardbare risico's die van invloed zijn op de exploitatie van de opslagplaats.
Tegelijk met het aantonen van de operationele veiligheid moet een systematische analyse van de exploitatie van de opslagplaats worden gemaakt op basis van specifieke gegevens over de afvalboekhouding, het beheer van de voorziening en het exploitatieplan. Aangetoond dient te worden
dat de afvalstoffen niet op een zodanige chemische of fysische wijze met het gesteente zullen reageren dat de sterkte en dichtheid van het gesteente kunnen worden aangetast en de opslagplaats zelf in gevaar kan worden gebracht. Om deze redenen mogen, naast de krachtens artikel 5, lid 3, van de richtlijn afvalstoffen uitgesloten afvalstoffen, afvalstoffen die onder de opslagomstandigheden(temperatuur, vochtigheid) spontaan kunnen ontbranden, gasvormige producten, vluchtige afvalstoffen en afvalstoffen die afkomstig zijn van inzameling in de vorm van ongeïdentificeerde mengsels niet worden aanvaard.
Nagegaan dient te worden welke specifieke incidenten in de operationele fase kunnen leiden tot het ontstaan van een route tussen de afvalstoffen en de biosfeer. De verschillende typen potentiële operationele risico's dienen in specifieke categorieën te worden ondergebracht. De mogelijke effecten ervan dienen te worden beoordeeld. Aangetoond dient te worden dat er geen onaanvaardbaar risico bestaat dat de opslagplaats zodanig deformeert dat er een verbinding met de biosfeer kan ontstaan.
Er dient te worden gezorgd voor maatregelen voor noodsituaties.
1.2.7. Langetermijnbeoordeling
Teneinde aan de doelstellingen van duurzaam storten te voldoen, moet de risicobeoordeling ook betrekking hebben op de lange termijn. Er dient met zekerheid te worden vastgesteld dat er na beëindiging van de actieve exploitatie van de ondergrondse opslagplaats ook op lange termijn geen routes naar de biosfeer ontstaan.
Ten aanzien van de barrières van de ondergrondse opslaglocatie (bijvoorbeeld de kwaliteit van de afvalstoffen, aangelegde structuren, aanaarding en afdichting van schachten en boorgaten), het gedrag van het opberggesteente, de omringende lagen en de deklaag is een kwantitatieve langetermijnbeoordeling nodig op basis van voor de opslagplaats specifieke gegevens of voldoende voorzichtige veronderstellingen. Daarbij dient rekening te worden gehouden met de geochemische en geohydrologische omstandigheden zoals de grondwaterstroom (zie de punten 1.2.3 en 1.2.4), de doeltreffendheid van de barrière, de natuurlijke binding aan de grond alsmede de uitloging van de gestorte afvalstoffen.
De veiligheid op lange termijn van een ondergrondse opslagplaats dient te worden aangetoond door middel van een veiligheidsbeoordeling. Deze dient een beschrijving te omvatten van de begintoestand op een nauwkeurig omschreven tijdstip (bijvoorbeeld het tijdstip van sluiting) gevolgd door een scenario van belangrijke veranderingen die in de loop van de geologische tijd zijn te verwachten. Ten slotte moeten de gevolgen van het vrijkomen van relevante stoffen uit de ondergrondse opslagplaats worden beoordeeld voor verschillende scenario's waarin rekening wordt gehouden met de mogelijke langetermijnontwikkeling van de biosfeer, de geosfeer en de ondergrondse opslagplaats.
Bij de beoordeling van de langetermijnrisico's van afvalstortplaatsen dient geen rekening te worden gehouden met stutten en de bekleding van de onderaardse ruimten vanwege de beperkte levensduur ervan.
```

### flemish-vlarem-ii-1995 p-7cf6a7aff8539eb6f486a972 (context by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b)

```text
§ 3. Artikel 5.2.6.2.1, artikel 5.2.6.3.2, § 2, § 3 en § 4, artikel 5.2.6.6.1, § 1, en artikel 5.2.6.8, § 1, § 3 en § 4, zijn niet van toepassing op afvalvoorzieningen die voor 1 mei 2006 zijn gestopt met het aanvaarden van afval of die de sluitingsprocedures afronden in overeenstemming met de toepasselijke communautaire of nationale wetgeving of met door de Openbare Vlaamse Afvalstoffenmaatschappij goedgekeurde programma's, en die uiterlijk op 31 december 2010 daadwerkelijk gesloten zijn.
BIJLAGE 5.2.6.2. (vanaf 2008-08-25)
1. Beleid ter voorkoming van zware ongevallen
Het beleid ter voorkoming van zware ongevallen en het veiligheidsbeheersysteem van de exploitant moeten in verhouding staan tot de gevaren voor zware ongevallen die de afvalvoorziening oplevert. Bij de uitvoering daarvan zal met de volgende elementen rekening worden gehouden :
1° het preventiebeleid voor zware ongevallen moet de algemene doelen en handelingsbeginselen van de exploitant bevatten met betrekking tot de beheersing van de gevaren voor zware ongevallen;
2° het veiligheidsbeheersysteem moet het deel van het algemene beheersysteem omvatten dat betrekking heeft op de organisatiestructuur, de verantwoordelijkheden, de praktijken, de procedures, de processen en de middelen voor de vaststelling en de uitvoering van het beleid ter voorkoming van zware ongevallen;
3° het veiligheidsbeheersysteem moet ingaan op de volgende zaken :
a) organisatie en personeel - de taken en verantwoordelijkheden van het personeel dat betrokken is bij het beheer van grote gevaren, op alle niveaus van de organisatie; de opleidingsbehoeften van het personeel bepalen en het aanbieden van de noodzakelijke opleidingen, en zorgen voor betrokkenheid van werknemers en, als dat van toepassing is, toeleveringsbedrijven;
b) in kaart brengen en evalueren van grote gevaren - de goedkeuring en uitvoering van procedures voor het systematisch in kaart brengen van grote gevaren die voortkomen uit normale of bijzondere werkzaamheden, en beoordeling van de waarschijnlijkheid en ernst ervan;
c) operationele controle - de goedkeuring en uitvoering van procedures en instructies voor een veilige exploitatie, met inbegrip van het onderhoud, van de inrichting, processen, apparatuur en tijdelijke stilleggingen;
d) management van verandering - de goedkeuring en toepassing van procedures voor de planning van aanpassingen aan of het ontwerp van nieuwe afvalvoorzieningen;
e) planning voor noodsituaties - de goedkeuring en toepassing van procedures voor het in kaart brengen van voorzienbare noodsituaties door middel van systematische analyse, en voor het opstellen, testen en beoordelen van noodplannen om op dergelijke noodsituaties te reageren;
f) monitoring van de prestaties - de goedkeuring en toepassing van procedures voor de doorlopende beoordeling van de overeenstemming met de doelstellingen van het preventiebeleid voor zware ongevallen en het veiligheidsbeheersysteem van de exploitant, en de mechanismen voor het onderzoeken en het treffen van corrigerende maatregelen in gevallen van niet-naleving. De procedures moeten het systeem van de exploitant voor de rapportage van zware ongevallen of bijna-ongevallen bestrijken, in het bijzonder de voorvallen die te maken hebben met het falen van beschermende maatregelen, alsook het onderzoek daarnaar en de follow-up op basis van de verworven kennis;
g) audit en toetsing - de goedkeuring en toepassing van procedures voor de periodieke systematische toetsing van het preventiebeleid voor zware ongevallen en de effectiviteit en geschiktheid van het veiligheidsbeheersysteem; de gedocumenteerde toetsing van de prestaties van het beleid en het veiligheidsbeheersysteem en de bijstelling daarvan door het hoger kader. »
2. Informatie die aan de door de federale overheid aangewezen instantie bevoegd voor civiele veiligheid moet worden bezorgd met oog op de kosteloze en automatische verstrekking van deze informatie aan het betrokken publiek.
1. De naam van de exploitant en het adres van de afvalvoorziening;
2. De identiteit, met vermelding van de beklede functie, van de persoon die de informatie verstrekt;
3. Een bevestiging dat de afvalvoorziening is onderworpen aan de afdeling 5.2.6 en bijlagen 5.2.6.1 tot 5.2.6.3 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne en, indien van toepassing, dat de informatie met betrekking tot de in artikel 5.2.6.3.2. bedoelde elementen bij de bevoegde autoriteit is ingediend;
4. Een uitleg in duidelijke en begrijpelijke woorden van de werkzaamheid of werkzaamheden die op het terrein worden verricht;
5. De gangbare namen of de generieke namen of de algemene gevarenclassificatie van de stoffen en preparaten die bij de afvalvoorziening zijn betrokken, alsook van het afval dat tot een zwaar ongeval zou kunnen leiden, met een indicatie van hun belangrijkste gevaarskenmerken;
```

### flemish-vlarem-ii-1995 p-e4b39dd5f777c1d214d91bc8 (cited by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b, lk-0d6b83ab-9b16-4829-a339-d474c9e62d08, lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
ART. 5.2.4.0.3. (vanaf 2017-02-23)
Overgangsbepalingen
1. Overgangsbepalingen d.d. 1 juni 1995 (samen te lezen met de tekst van het besluit van de Vlaamse regering van 1 juni 1995 B.S., 31 juli 1995).
In afwijking van het bepaalde in artikel 3.2.1.2. gelden voor bestaande stortplaatsen de volgende overgangsbepalingen:
1. de verbodsbepalingen van art. 5.2.4.1.2. en de aanvaardingscriteria van art. 5.2.4.1.3.§ 3 en van art. 5.2.4.1.4. § 2 voor afvalstoffen op stortplaatsen gelden voor alle bestaande stortplaatsen vanaf 1 januari 1997;
2. de bepalingen inzake de periode van nazorg en de nazorgactiviteiten op stortplaatsen (art. 5.2.4.4.6.) gelden vanaf 1 januari 1996 voor de stortplaatsen die niet definitief zijn afgewerkt op 31 december 1995;
3. het jaarlijks rapport waarin verslag wordt uitgebracht van de stortexploitatie of de nazorgactiviteit (art. 5.2.4.4.8.) wordt voor alle bestaande stortplaatsen een eerste maal ingediend 18 maanden na de datum van in werking treden van dit besluit.
2. Overgangsbepalingen in het kader van de implementatie van de Europese richtlijn 1999/31/EG van 26 april 1999 betreffende het storten van afvalstoffen.
Voor de stortplaatsen, vergund vóór 16 juli 2001 gelden de volgende overgangsbepalingen:
1. De voorwaarden inzake inrichting en infrastructuur zijn van kracht voor die stortplaatsen of die gedeelten van de stortplaatsen die worden ingericht na 16 juli 2001.
De voorwaarden inzake de uitbating van de stortplaats en de aanvaarding van afvalstoffen op de stortplaats met inbegrip van de algemene bepalingen van afdeling 5.2.1 worden voor alle bestaande stortplaatsen van kracht de eerste van de vierde maand volgend op datum van publicatie van dit besluit in het Belgisch Staatsblad.
De voorwaarden inzake afwerking en nazorg worden van kracht voor die gedeelten van de stortplaats die:
- worden ingericht na 16 juli 2001, of
- worden in gebruik genomen na publicatie van dit besluit in het Belgisch Staatsblad, of
- niet definitief zijn afgewerkt op 31 december 2005.
2. De exploitant stelt een aanpassingsplan op.
Dit aanpassingsplan dient volgende gegevens te bevatten:
° een toetsing van de bestaande exploitatievoorwaarden aan de bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en afdeling 5.2.4;
° de nodige corrigerende maatregelen om de bestaande exploitatie in overeenstemming te brengen met de nieuwe bepalingen van afdeling 5.2.1 (met uitzondering van artikel 5.2.1.4) en van afdeling 5.2.4;
° een plan met de aanduiding van het gedeelte van de stortplaats dat zal worden afgewerkt volgens de oude voorwaarden en van het gedeelte dat volgens de nieuwe voorwaarden zal worden afgewerkt;
```

### flemish-vlarem-ii-1995 p-6518232bcec7a36ed158dfcb (cited by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b, lk-0d6b83ab-9b16-4829-a339-d474c9e62d08, lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
° een voorstel tot financiële zekerheid overeenkomstig de bepalingen van deze afdeling.
Uiterlijk 16 juli 2002 wordt dit aanpassingsplan in 4 exemplaren ingediend bij de Bestendige Deputatie van de provincie tot wiens ambtsgebied de percelen van de stortplaats behoren.
De vergunningverlenende overheid maakt één exemplaar van het aanpassingsplan over aan de Openbare Vlaamse Afvalstoffenmaatschappij en de afdeling Milieu, bevoegd voor de omgevingsvergunning met de vraag om advies en aan de afdeling, bevoegd voor milieuhandhaving met de vraag om een verslag. De adviezen en het verslag worden binnen de 2 maanden uitgebracht.
Op basis van het aanpassingsplan beslist de vergunningverlenende overheid of de exloitatie al dan niet mag worden voortgezet. Op basis van het goedgekeurde aanpassingsplan voor de stortplaats geeft de vergunningverlenende overheid toestemming voor de noodzakelijke werkzaamheden en bepaalt zij een overgangsperiode voor de uitvoering van het plan. Deze overgangsperiode kan uiterlijk tot 16 juli 2009 lopen. Het door de vergunningverlenende overheid goedgekeurde aanpassingsplan geldt als aanpassing van de lopende vergunning met behoud van de looptijd van de vergunning.
De stortplaatsen waarvoor geen vergunning tot voortzetting van de exploitatie wordt verleend moeten zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten overeenkomstig de bepalingen van de eerdere vergunning inzake sluiting en nazorgprocedure.
Indien de exploitant niet tijdig een aanpassingsplan indient, moet de stortplaats zo spoedig mogelijk en uiterlijk tegen 31 december 2005 worden gesloten. De stortplaats moet in dat geval worden afgewerkt overeenkomstig de in de vergunning opgelegde voorwaarden.
3. Overgangsbepalingen met betrekking tot subafdeling 5.2.4.1 in het kader van de implementatie van de Europese beschikking 2003/33/EG van 19 december 2002 tot vaststelling van criteria en procedures voor het aanvaarden van afvalstoffen op stortplaatsen overeenkomstig artikel 16 en bijlage II van Richtlijn 1999/31/EG betreffende het storten van afvalstoffen.
a) Overeenkomstig artikel 7 van de Europese beschikking 2003/33/EG heeft de subafdeling 5.2.4.1 en de bijlage 5.2.4.1 uitwerking met ingang van 16 juli 2004, met uitzondering van de criteria van punt B die van kracht worden op 16 juli 2005.
b) Voor de op 16 juli 2005 bestaande en vergunde stortplaatsen waarvoor een toelating tot verdere uitbating is verleend met toepassing van de overgangsbepalingen van punt 2 van onderhavig artikel, gelden de volgende overgangsbepalingen :
1) de stortplaatsen die onder de vroegere subrubriek 2.3.6, a) als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, a) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 3 zijn hierop van toepassing;
2) de bestaande en vergunde stortplaatsen voor asbestcementafval die als categorie 3-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund, opgesplitst in enerzijds onder de nieuwe subrubriek 2.3.6.c).3) als monostortplaats voor asbesthoudend bouwmateriaal waarin asbest in gebonden vorm aanwezig is en anderzijds onder de nieuwe subrubriek 2.3.6.a).1) als stortplaats voor inerte afvalstoffen;
3) de stortplaatsen die onder de vroegere subrubriek 2.3.6, b) als categorie 2-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning als dusdanig vergund onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 2 zijn hierop van toepassing;
4) de stortplaatsen die onder de vroegere subrubriek 2.3.6, c) als categorie 1-stortplaats zijn vergund, blijven voor de termijn van de lopende vergunning vergund als opgesplitst in enerzijds een categorie 1-stortplaats en anderzijds een categorie 2-stortplaats onder de nieuwe subrubriek 2.3.6, b) ; de bepalingen van subafdeling 5.2.4.1 voor stortplaatsen categorie 1 respectievelijk stortplaatsen categorie 2 zijn hierop van toepassing;
5) voor alle bestaande vergunde stortplaatsen geldt dat enkel die afvalstoffen of groepen van afvalstoffen mogen worden aanvaard waarvoor in de milieuvergunning expliciet vergunning is verleend;
6) de exploitant van een stortplaats als bedoeld in punt 3) of 4) is er toe gehouden uiterlijk voor 1 december 2006 bij wijze van mededeling kleine verandering aan de vergunning verlenende overheid kenbaar te maken onder welke subcategorieën van categorie 2 en/of van categorie 1 de bestaande stortplaats valt.
```

### flemish-vlarem-ii-1995 p-c0690100b031bffcc5725bad (context by lk-0b8820ae-c7f0-419b-ae77-124bc9e62d0b, lk-0d6b83ab-9b16-4829-a339-d474c9e62d08)

```text
ART. 4.1.7.2. (vanaf 2017-02-23)
Gevaarlijke vloeistoffen
```

### flemish-vlarem-ii-1995 p-4b96071522356b4d5a5d6789 (cited by lk-0d6b83ab-9b16-4829-a339-d474c9e62d08, lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
§ 4. De analyses in het kader van de controle- en toezichtsprocedures moeten worden uitgevoerd door een erkend laboratorium. Indien de exploitant de analyses voor het accepteren van de afvalstoffen in eigen beheer uitvoert, moet hiervoor een erkenning worden bekomen.
De procedures, methodes en apparatuur voor gas- percolaat- en grondwatermetingen dragen de goedkeuring van de toezichthoudende overheid. De praktische uitvoering van de monsterneming en metingen wordt vooraf goedgekeurd door een terzake erkend laboratorium tenzij de monsterneming en de metingen door een terzake erkend laboratorium zelf worden uitgevoerd. Hetzelfde geldt voor de plaats van monsterneming of het meetpunt. De gascontrole moet representatief zijn voor elk gedeelte van de stortplaats.
```

### flemish-vlarem-ii-1995 p-0d6b83ab9b1648295339d474 (cited by lk-0d6b83ab-9b16-4829-a339-d474c9e62d08, lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
ART. 5.2.4.7.2. (vanaf 2008-05-21)
De Openbare Vlaamse Afvalstoffenmaat­schappij kan op volgende wijze aan­spraak maken op een gestelde financiële zeker­heid:
Op gemotiveerd verzoek van de toezichthoudende overheid houdende vaststelling van niet naleving van de vergun­ningsvoorwaarden of op basis van eigen vaststel­lingen stelt de Openbare Vlaamse Afvalstoffenmaat­schappij met een aangete­kend schrijven de exploitant in gebreke. In de inge­brekstelling wordt vermeld welke maatregelen van de exploitant worden verwacht alsmede de termijn voor uitvoering ervan. Een afschrift van de ingebrekestel­ling wordt aangete­kend bezorgd aan de verstrekker van de financiële zeker­heid.
Indien de exploitant zich binnen een termijn van één maand niet schriftelijk engageert voor een stipte uit­voering van de gevraagde maatregelen of indien de exploitant zich naderhand niet aan die stipte uitvoe­ring houdt, beslist de Openbare Vlaamse Afvalstoffenmaat­schappij tot ambtshalve uitvoering van de nodige maatregelen.
De beslissing tot ambtshalve uitvoering wordt per aangetekend schrijven meegedeeld aan de exploitant van de stortplaats alsmede aan de verstrekker van de finan­ciële zekerheid en aan de toezichthoudende overheid.
Voor de aanvang van de uitvoering van de nodige maatregelen bezorgt de Openbare Vlaamse Afvalstoffenmaat­schappij het goedgekeurde bestek met inbegrip van de prijsraming inclusief de planning voor uitvoering en financiering van de wer­ken aan de verstrekker van de financiële zekerheid. De verstrekker van de financiële zekerheid staat in voor de betaling van de door de Openbare Vlaamse Afvalstoffenmaat­schappij voorgeleg­de factu­ren en draagt de verantwoordelijkheid voor de betaling ervan.
```

### flemish-vlarem-ii-1995 p-00d2dad59d42dfd1eafaa7dc (context by lk-0d6b83ab-9b16-4829-a339-d474c9e62d08)

```text
ART. 5.53.6.3.2. (vanaf 2008-05-21)
De exploitant van een grondwaterwinning, bedoeld in subrubriek 53.7 van de indelingslijst, maakt per periode van vijf jaren een rapport op met de volgende inhoud:
1° de beschrijving van de evolutie van de opgepompte debieten en overeenkomstige peilen in de productieputten en de peilputten over de afgelopen periode (ev. weergegeven in tijdsreeksen) alsook een evaluatie hiervan;
2° de beschrijving van de eventuele mogelijke vastgestelde invloeden op de bovengrondse eigendommen, zowel wat betreft stabiliteit van de grond als de mogelijke invloed op gewassen en het natuurlijk milieu;
3° bij grondwaterwinningen met vijf peilputten en meer, twee stijghoogtekaarten respectievelijk in de aangepompte watervoerende laag en de freatische watervoerende laag van de omgeving, opgemaakt op basis van de reële metingen, één met de hoogste en één met de laagste gemeten grondwaterstand.
De exploitant bezorgt een kopie van dit rapport aan de vergunningverlenende overheid alsook aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater.
```

### flemish-vlarem-ii-1995 p-783ef937ceb5564dc2b2c54b (context by lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10)

```text
§ 5. Het gebruik van mechanische werktuigen met grote snelheid (schuurschijven, slijpmachines, boormachines, e.d.), hogewaterdrukreinigers en luchtcompressoren, voor het bewerken, snijden of schoonmaken van objecten of ondergronden in asbesthoudend materiaal, objecten of ondergronden bekleed met asbesthoudend materiaal of voor het verwijderen van asbest is verboden.
```

### flemish-vlarem-ii-1995 p-0e6d832e1b3f19f7fdf3c6c4 (cited by lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10)

```text
ART. 5.2.2.3.1. (vanaf 2009-03-01)
De bepalingen van deze subafdeling zijn van toepassing op de inrichtingen, vermeld in de subrubrieken 2.2.3, a), b) en c) van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-82289a705bd600c29446d272 (context by lk-0e6d832e-1b3f-49f7-adf3-c6c4c9e62d10)

```text
ART. 5.2.2.3.2. (vanaf 2009-03-01)
In afwijking van de algemeen geldende bepalingen voor inrichtingen voor de verwerking van afvalstoffen is geen weegbrug, groenscherm noch afvalstoffenregister vereist voor inrichtingen ingedeeld in klasse 3.
```

### flemish-vlarem-ii-1995 p-4b08715ed4bd524d9b88f20f (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 3. ...
```

### flemish-vlarem-ii-1995 p-17b38cddffbcef15d0b4da57 (cited by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 4. De inrichting wordt uitsluitend gebruikt voor het bewaren en opbaren van lijken. Elke andere activi­teit die verband houdt met de begrafenison­derneming dient in lokalen te gebeu­ren die niet in recht­streekse verbin­ding staan met de lokalen vermeld in § 1, sub 2° en sub 3°.
```

### flemish-vlarem-ii-1995 p-b2ac177a99e0aaeb7383776e (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 5. De lokalen waar voedsel voorbereid en uitge­deeld wordt mogen niet in rechtstreekse verbinding staan met de lokalen vermeld in § 1, sub 1°, sub 2°, sub 3° en sub 4°.
```

### flemish-vlarem-ii-1995 p-f17cbebc7a2e3c937c48e784 (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
ART. 5.9.4.6. (vanaf 2010-03-05)
...
```

### flemish-vlarem-ii-1995 p-e6c0f7a3cc5db9512e8356b5 (cited by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
ART. 5.35.1.2. (vanaf 2010-03-05)
Bouw
```

### flemish-vlarem-ii-1995 p-09d865463330abeaba03910f (context by lk-17b38cdd-ffbc-4f15-b0b4-da57b8d51c23)

```text
§ 1. De inrichting bestaat uit tenminste de volgende ruimten:
1° een plaats bestemd voor het in- en uitladen van de lijken;
2° een lokaal bestemd voor de lijkverzorging, in voor­komend geval met inbegrip van de balseming;
3° een bewaarruimte voor de lijken, die ofwel is inge­richt in het lokaal bedoeld in sub 2°, ofwel met dit lokaal in recht­streekse verbinding staat;
4° een lokaal bestemd voor het opbaren van de lij­ken;
5° een wachtkamer voorzien van een vestiaire en een toilet ten behoeve van de bezoekers.
```

### flemish-vlarem-ii-1995 p-e5f6f53b998938b8706f8122 (context by lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d)

```text
ART. 2.3.7.3.2. (vanaf 2008-05-15)
De eerste indeling overeenkomstig de voorschriften van deze onderafdeling wordt uiterlijk op het einde van het badseizoen van 2015 voltooid.
```

### flemish-vlarem-ii-1995 p-1e581bf262950539f4b08be0 (cited by lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d)

```text
ART. 2.3.7.3.3. (vanaf 2008-05-15)
De bevoegde instanties nemen realistische en evenredige maatregelen die naar hun oordeel passend zijn om het aantal als "uitstekend" of "goed" ingedeelde zwemwateren te doen toenemen. Op het einde van het badseizoen van 2015 moeten alle zwemwateren ten minste "aanvaardbaar" zijn. De Vlaamse Milieumaatschappij ziet erop toe dat die maatregelen tijdig worden genomen, neemt daartoe zo nodig zelf initiatieven of formuleert voorstellen aan de bevoegde instanties.
```

### flemish-vlarem-ii-1995 p-5aed7b51b6bc0391ee11c99b (context by lk-1e581bf2-6295-4539-b4b0-8be0b8d51c0d)

```text
ART. 2.3.7.4.1. (vanaf 2008-05-15)
```

### flemish-vlarem-ii-1995 p-5f9540d15d9cedbbc9d285a4 (context by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

```text
ART. 5.2.2.3bis. 4. (vanaf 2009-07-25)
De bedrijfsvoering op het terrein moet zo zijn dat :
1° de opslag en voorbehandeling gecontroleerd gebeuren waarbij de biologische processen worden stilgelegd of op zijn minst dermate beperkt dat elke vorm van geurhinder of bodemverontreiniging uitgesloten is;
2° de voorbehandeling is afgestemd op de uiteindelijke verwerking.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (cited by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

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

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (context by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-corrections-amendment-decree-2009-04-24 p-6a97cb06d7e50ee8872172d7 (context by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

```text
ART. 20. (vanaf 2009-07-25)
```

### flemish-vlarem-corrections-amendment-decree-2009-04-24 p-5de1a0ddc1dc2cd6c3d5007b (cited by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

```text
Artikel 5.2.5.3.1 van hetzelfde besluit, opnieuw opgenomen bij het besluit van de Vlaamse Regering van 19 september 2008, wordt vervangen door wat volgt :
« Art. 5.2.5.3.1. Deze subafdeling beschrijft de criteria voor het aanvaarden van baggerspecie in elke stortplaatscategorie.
In bepaalde gevallen zijn maximaal driemaal zo hoge grenswaarden toegestaan voor de specifieke parameters, vermeld in deze subafdeling, als aan de volgende twee voorwaarden is voldaan :
1° dit is bepaald in de afvalspecifieke vergunning voor de ontvangende stortplaats, waarbij rekening wordt gehouden met de kenmerken van de stortplaats en haar omgeving;
2° de emissies (inclusief percolaat) van de stortplaats, rekening houdend met de grenswaarden voor die specifieke parameters, vermeld in dit deel, zullen, op basis van een risicoanalyse, geen extra risico voor het milieu opleveren.
De voorziene toelating, van maximaal driemaal zo hoge grenswaarden, vermeld in het tweede lid, geldt niet voor :
- opgeloste organische koolstof ("Dissolved Organic Carbon" of "DOC"), vermeld in artikel 5.2.5.3.2, § 2, en in artikel 5.2.5.3.3;
- totaal organische koolstof ("Total Organic Carbon" of "TOC"), vermeld in artikel 5.2.5.3.3;
- pH, vermeld in artikel 5.2.5.3.3;
- gewichtsverlies bij gloeien ("Loss on Ignition" of "LOI"), vermeld in artikel 5.2.5.3.3. »
```

### flemish-vlarem-corrections-amendment-decree-2009-04-24 p-7978c4fdfb9978d275bece87 (context by lk-27e88419-b2eb-4cd2-adae-86f2c9e62d16)

```text
ART. 21. (vanaf 2009-07-25)
In artikel 5.4.3.1.4, § 2bis, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 19 september 2008, worden de volgende wijzigingen aangebracht :
1° in het tweede lid worden de woorden « als bedoeld in het eerste lid, 2° » vervangen door de woorden « als vermeld in het eerste lid, b) »;
2° in het derde lid worden de woorden « als bedoeld in het eerste lid, 3° » vervangen door de woorden « als vermeld in het eerste lid, c) ».
```

### flemish-vlarem-ii-1995 p-80247a0dbdb50fba90773656 (context by lk-291f901e-b886-4f8f-befb-11ffb8d51c0f)

```text
§ 2. De afdeling, bevoegd voor het internationaal milieubeleid rapporteert elk derde verslagjaar via de geëigende kanalen aan de Europese Commissie over de aanvullende informatie, vermeld in artikel 16 van de Verordening.
```

### flemish-vlarem-ii-1995 p-291f901eb8866f8f2efb11ff (cited by lk-291f901e-b886-4f8f-befb-11ffb8d51c0f, lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
ART. 4.4.5.5. (vanaf 2008-05-21)
De Afdeling, bevoegd voor milieuhandhaving deelt aan de betrokken exploitanten mee wanneer de waarschu-wingsfase of de alarmfase ingaan en ook wanneer ze eindigen. Deze gegevens worden tegelijkertijd meegedeeld aan de andere gewesten, aan de buurlanden en aan de pers.
```

### flemish-vlarem-ii-1995 p-68ca1dfd2e8d66f27330c037 (cited by lk-291f901e-b886-4f8f-befb-11ffb8d51c0f, lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
ART. 5.2.4.6.1. (vanaf 2008-05-21)
```

### flemish-vlarem-ii-1995 p-cd78b4a4489c53a25b36bde0 (context by lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07)

```text
57 | gevalideerde inactivering van effluenten van wasbakken en douches volgens een geschikte methode vóór eindafvoer | niet vereist | niet vereist | aanbevolen | vereist
BIJLAGE 5.51.6. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.7. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
BIJLAGE 5.51.8. (vanaf )
[… (opgeh. B.V.R. 6 februari 2004, art. 10, I: 1 april 2004)]
```

### flemish-vlarem-ii-1995 p-2d1c489ee4e671969c7d95aa (cited by lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07)

```text
ART. 2.6.0.2. (vanaf 2008-05-21)
De EU-Commissie wordt overeenkomstig de Richtlijn 87/217/EEG door de Openbare Vlaamse Afvalstoffenmaatschappij via de geigende kanalen:
- driejaarlijks ingelicht over de tenuitvoerlegging van deze Richtlijn.
- in kennis gesteld van de voor de bepaling van de asbestconcentraties gebruikte monsternemings- en analyseprocedures en -methoden alsmede van informatie die van belang is om de doelmatigheid hiervan te beoordelen.
```

### flemish-vlarem-ii-1995 p-8db45183dea6a1df78ade146 (context by lk-2d1c489e-e4e6-4196-ac7d-95aac9e62d07)

```text
ART. 2.8bis.0.3. (vanaf 2008-05-21)
```

### ghent-lez-price-regulation-2025-12-17 p-d5ec1036420c5933f74d0e71 (cited by lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Retributiereglement voor een lage-
emissiezone (LEZ) in Gent
Goedgekeurd in de gemeenteraad van 23 april 2019 (treedt in werking op 1 januari 2020)
Gewijzigd in de gemeenteraad van 26 mei 2020, 28 juni 2022, 25 september 2023, 19 december
2023, 17 december 2025
Bekendgemaakt op 25 april 2019, 28 mei 2020, 29 juni 2022, 27 september 2023, 20 december
2023, 18 december 2025
```

### ghent-lez-price-regulation-2025-12-17 p-242f7729396231c7282e26a4 (cited by lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Artikel 1. Doel en Inwerkingtreding
Vanaf 1 januari 2020 wordt een retributie geheven op de diensten verleend aan bepaalde
voertuigen die overeenkomstig het besluit van de Vlaamse Regering betreffende lage-emissiezones
vanaf 1 januari 2020 geen toegang hebben tot de lage-emissiezone Gent, zoals ingevoerd bij
gemeenteraadsbesluit van 23 april 2019 (hierna genoemd ‘LEZ-reglement’). De diensten bestaan uit
het verlenen van de toegang tot de lage-emissiezone, inclusief het faciliteren en organiseren van
die toegang en het waarborgen van een efficiënte en veilige ontsluiting van de lage-emissiezone
waarin milieuhinder wordt beperkt en een verbeterde luchtkwaliteit wordt beoogd.
```

### ghent-lez-price-regulation-2025-12-17 p-cc341a0968a19f16c0cd37dd (cited by lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2)

```text
Artikel 2. Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens de
definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### ghent-lez-price-regulation-2025-12-17 p-f8716e1bc5fade973442e0b4 (cited by lk-2e0b9209-8202-4e4a-9c5e-2cc8cfe24b57, lk-5687a211-47f8-4445-9c82-6834cb4b31f2)

```text
Artikel 3. Tariefklassen
Er worden 3 tariefklassen onderscheiden die als volgt zijn ingedeeld:
Tariefklasse Voertuigcategorie Omschrijving
A M1 Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met ten hoogste acht zitplaatsen, die van de bestuurder
niet meegerekend.
B M2, N1 Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met meer dan acht zitplaatsen, die van de bestuurder
niet meegerekend, en met een maximale massa van ten hoogste 5
ton; Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van ten hoogste 3,5 ton.
C M3, N2, N3, T Motorvoertuig voor het vervoer van passagiers ontworpen en
gebouwd met meer dan acht zitplaatsen, die van de bestuurder
niet meegerekend, en met een maximale massa van meer dan 5
ton; Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van meer dan 3,5 ton, doch niet
meer dan 12 ton;
Motorvoertuig voor het vervoer van goederen ontworpen en
gebouwd met een maximummassa van meer dan 12 ton;
Land- en bosbouwtrekkers op wielen.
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

### flemish-vlarem-ii-1995 p-5ffe2d1b69f436e179c1ad73 (context by lk-445476e6-c7e0-445a-b94c-2e77b8d51c29)

```text
[Afdeling 2.10.6. Verslaggeving aan de Europese Commissie (ing. BVR 27 oktober 2017, art. 3, I: 21 december 2017)]
2.10.6.1.
2.10.6.1. (21/12/2017 - ...)
2.10.6.2.
2.10.6.2. (21/12/2017 - ...)
2.10.6.3.
2.10.6.3. (21/12/2017 - ...)
HOOFDSTUK 2.11. [BELEIDSTAKEN INZAKE BEPERKING VAN EMISSIES VAN NOx, SO2 EN STOF TEN GEVOLGE VAN DE UITSTOOT VAN [... (opgeh. BVR 27 oktober 2017, art. 4, I: 21 december 2017)] [STOOKINSTALLATIES (verv. BVR 7 juni 2013, art. 54, I: 20 september 2013)]
[Afdeling 2.11.1. Emissie-inventaris en verslaggeving aan de Europese Commissie]
2.11.1.1.
2.11.1.1. (20/09/2013 - ...)
2.11.1.2.
2.11.1.2. (20/09/2013 - ...)
2.11.1.3.
2.11.1.3. (20/09/2013 - ...)
[Afdeling 2.11.1bis. Register (ing. BVR 27 oktober 2017, art. 5, I: 21 december 2017)]
2.11.1bis.1.
2.11.1bis.1. (21/12/2017 - ...)
[Afdeling 2.11.2. Verslaggeving aan de Europese Commissie]
2.11.2.1.
```

### flemish-vlarem-ii-1995 p-2ac979e5ae409381a6746aa3 (cited by lk-445476e6-c7e0-445a-b94c-2e77b8d51c29)

```text
2.11.2.1. (03/11/2026 - ...)
2.11.2.2.
2.11.2.2. (20/09/2013 - ...)
2.11.2.3.
2.11.2.3. (21/12/2017 - ...)
[HOOFDSTUK 2.12. BELEIDSTAKEN INZAKE HET BEHEER VAN AFVAL VAN WINNINGSINDUSTRIEËN]
2.12.0.1.
2.12.0.1. (23/02/2017 - ...)
2.12.0.2.
2.12.0.2. (25/08/2008 - ...)
2.12.0.3.
2.12.0.3. (03/11/2026 - ...)
[HOOFDSTUK 2.13. (ing. BVR 16 januari 2009, art. 1)] [... (opgeh. BVR 7 juni 2013, art. 61, I: 20 september 2013)]
2.13.1.1.
2.13.1.1. (20/09/2013 - ...)
[HOOFDSTUK 2.14. MILIEUKWALITEITSNORMEN VOOR ELEKTROMAGNETISCHE GOLVEN EN BELEIDSTAKEN TER ZAKE (ing. BVR 19 november 2010, art.2, I: 23 januari 2011)]
[Afdeling 2.14.1 Algemene bepalingen (ing. BVR 19 november 2010, art. 2, I: 23 januari 2011)]
2.14.1.1.
2.14.1.1. (31/07/2022 - ...)
[Afdeling 2.14.2. Milieukwaliteitsnormen voor elektromagnetische golven met een frequentie tussen 100 kHz en 300 GHz (verv. BVR 10 juni 2022, art. 3, I: 31 juli 2022)]
```

### flemish-vlarem-ii-1995 p-196c2d0d36d04e9eb60668c8 (context by lk-445476e6-c7e0-445a-b94c-2e77b8d51c29)

```text
2.14.2.1.
2.14.2.1. (31/07/2022 - ...)
[Afdeling 2.14.3. Beleidstaken (ing. BVR 19 november 2010, art. 2, I: 23 januari 2011)]
2.14.3.1.
2.14.3.1. (23/01/2011 - ...)
2.14.3.2.
2.14.3.2. (23/01/2011 - ...)
2.14.3.3.
2.14.3.3. (04/10/2014 - ...)
[HOOFDSTUK 2.15. BELEIDSTAKEN INZAKE INDUSTRIËLE EMISSIES (ing. BVR 7 juni 2013, art. 62, I: 20 september 2013)]
2.15.0.1.
2.15.0.1. (20/09/2013 - ...)
[HOOFDSTUK 2.16. BELEIDSTAKEN INZAKE ENERGIE-EFFICIENTIE (ing. BVR 16 mei 2014, art. 57, I: 4 oktober 2014)]
2.16.1.
2.16.1. (01/01/2021 - ...)
[HOOFDSTUK 2.17. BELEIDSTAKEN INZAKE LUCHTEMISSIES DOOR VEETEELT (ing. BVR 21 mei 2021, art. 2, I: 10 juni 2021)]
2.17.1.
2.17.1. (17/08/2026 - ...)
2.17.2.
2.17.2. (10/07/2021 - ...)
```

### flemish-vlarem-ii-1995 p-d03b634d01b0d16ad2f819b9 (context by lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
§ 3. De exploitant stelt de toezichthoudende overheid en de Openbare Vlaamse Afvalstoffenmaat­schappij in kennis van alle significante nadelige milieueffecten die bij de controle- en toezichtprocedures aan het licht zijn gekomen en geeft gevolg aan het besluit van de toezichthoudende overheid over de aard en het tijdstip van de uit te voeren corrigerende maatregelen. Deze maatregelen worden op kosten van de exploitant genomen.
```

### flemish-vlarem-ii-1995 p-d3f9e0a5bf0e10eb91aef969 (context by lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
§ 1. Deze subafdeling bepaalt de controleprocedures die minimaal moeten worden uitge-voerd om na te gaan:
- of de afvalstoffen in overeenstemming met de criteria voor de betrokken stortplaatsklasse voor verwijdering zijn aanvaard;
- of de processen op de stortplaats naar wens verlopen;
- of de werking van de milieubeschermingssystemen volledig aan de verwachting beantwoordt;
- of aan de vergunningsvoorwaarden voor de stortplaats voldaan is.
```

### flemish-vlarem-ii-1995 p-dd80d0b977ea1a66a5b73c85 (context by lk-4b960715-2235-4b4d-aa5d-6789a7c49b0c)

```text
ART 2.8.2.3. (vanaf 2017-02-23)
Er wordt een stuurgroep opgericht. Die stuurgroep wordt voorgezeten door de afdeling Milieu, bevoegd voor de omgevingsvergunning, en bestaat uit vertegenwoordigers van de adviesverlenende overheidsorganen, vermeld in artikel 20, § 1, van titel I van het VLAREM, en de afdeling Milieu-Inspectie. De stuurgroep bepaalt de richtlijnen en de werkwijze van de informatie-uitwisseling. De stuurgroep maakt een voorstel op van het werkprogramma van de door de Vlaamse Regering aangewezen onderzoeksinstelling om Vlaamse BBT-studies op te stellen of te herzien.
De stuurgroep consulteert jaarlijks de leden van de Milieu- en Natuurraad van Vlaanderen over het voorstel van het werkprogramma voor het komende jaar.
De stuurgroep legt het voorstel van het werkprogramma voor het komende jaar ter goedkeuring voor aan de Vlaamse minister.
```

### ghent-lez-price-regulation-2025-12-17 p-2497b8ec86feffe2d3560de2 (context by lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 1/4
```

### ghent-lez-price-regulation-2025-12-17 p-277c3e4ec3dd551f8d059b58 (cited by lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Artikel 4. Tarieven LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]
```

### ghent-lez-price-regulation-2025-12-17 p-efce293da44c093a358a71ea (context by lk-5687a211-47f8-4445-9c82-6834cb4b31f2, lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
§1 De tarieven in dit reglement, met uitzondering van het tarief laattijdige registratie, worden
jaarlijks geïndexeerd aan de hand van deze formule:
Nieuw Tarief = Basistarief x Nieuwe index
Basisindex
Nieuw tarief: het tarief voor het komende kalenderjaar
Basistarief: het tarief in dit reglement (het tarief van 2026)
Basisindex: de gezondheidsindex van oktober 2025
Nieuwe index: de gezondheidsindex van oktober voorafgaand aan het kalenderjaar waarin het
tarief geldt
Het nieuwe tarief wordt telkens afgerond tot op 5 euro.
a. Gewoon tarief
Voor volgende voertuigen geldt er een gewoon tarief:
- de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die niet onder b. vallen;
- de motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet aan
Euronorm 3 of III en die ofwel:
o blijkens bouw, uitrusting of andere permanente kenmerken speciaal zijn uitgerust
voor toezicht, controle en onderhoud van infrastructuur en installaties van
algemeen belang;
o door of in opdracht van het leger, de politiediensten, de wegbeheerder, de civiele
```

### ghent-lez-price-regulation-2025-12-17 p-cc6d8401fffea3a3e8403ecf (cited by lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Artikel 6. Schuldenaar
De retributies bedoeld in dit reglement zijn verschuldigd door de aanvrager van de toegang tot de
lage-emissiezone. De titularis van de nummerplaat en de bestuurder van het betrokken voertuig
zijn hoofdelijk gehouden tot betaling van de verschuldigde retributie.
```

### ghent-lez-price-regulation-2025-12-17 p-d8234eed821a693d85d069db (cited by lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4, lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff)

```text
Artikel 7. Betalingswijze
De betaling van de verschuldigde retributie dient te gebeuren bij aanvraag.
```

### ghent-lez-price-regulation-2025-12-17 p-ad8fdc20788c08cbbaef6367 (cited by lk-579166cc-d483-4536-92a9-cd80a4d0be3c, lk-c9b3b267-c6fa-4b9f-8c4a-f6fb544120ff)

```text
Artikel 8. Inning [gewijzigd gemeenteraad september 2023; treedt in werking 01/10/2023]
Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden 20 euro
administratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via
dwangbevel overeenkomstig artikel 177, tweede lid van het Decreet Lokaal Bestuur van 22
december 2017, of in voorkomend geval langs gerechtelijke weg
Retributiereglement voor een lage-emissiezone (LEZ) in Gent - 4/4
```

### ghent-lez-price-regulation-2025-12-17 p-e199ba0cca80be565c94a34a (context by lk-79d3d9b2-f5c1-45a1-8a08-88e4fa2585d4)

```text
Artikel 5. Terugbetaling LEZ-toelating [gewijzigd gemeenteraad december 2023; treedt in werking
27/04/2024]
De LEZ-toelatingen met een oorspronkelijke geldigheidsduur van een jaar of 4 maanden komen
in aanmerking voor een terugbetaling van het aantal resterende maanden van de betaalde
retributie zoals bepaald in Artikel 4.a – c van dit reglement, wanneer op het moment van de
aanvraag de toelating nog minstens 1 maand geldig is, te rekenen vanaf de dag na de aanvraag.
De terugbetaling gebeurt op het bij de aanvraag opgegeven rekeningnummer.
LEZ-toelatingen met een geldigheidsduur korter dan 1 maand komen niet in aanmerking voor
terugbetaling.
```

### ghent-lez-regulation-2026 p-ceecd8acae1980b3ce55af06 (context by lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e)

```text
naam en voor eigen rekening innen.
Niet-toegelaten motorvoertuigen
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 8 van 10
De motorvoertuigen die niet onder het toepassingsgebied van artikel 4, § 1-4 vallen, zijn niet
toegelaten tot de lage-emisiezone. Ingeval van overtreding zijn deze motorvoertuigen
onderworpen aan de sancties zoals bepaald in artikel 6 van dit reglement.
Aanpassing emissienorm, categorie en/of brandstoftype in LEZ-databank
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
Voor de voertuigen, vermeld in artikel 2, §3 van het LEZ-besluit, geldt dat, als de emissienorm
van het voertuig niet bekend is, deze emissienorm wordt bepaald aan de hand van de datum
van eerste inschrijving van het voertuig. Als, aan de hand van het EEG-certificaat van
overeenstemming of een ander in de toepasselijke regelgeving inzake lage-emissiezones
aanvaard document, een andere emissienorm, categorie of brandstoftype voor het voertuig
kan worden afgeleid (i.e. euronormverificatie) dan kan de titularis van het voertuig een
aanpassing hiervan vragen in de LEZ-databank via registratie bij de stad overeenkomstig artikel
2, §5 van het LEZ-besluit.
a. De registratieaanvraag moet ten laatste de kalenderdag na het betreden van de lage-
emissiezone uitgevoerd zijn. Bij laattijdige registratie gelden de bepalingen zoals beschreven
```

### ghent-lez-regulation-2026 p-66dcca1b39b6625165058dc0 (cited by lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e)

```text
onder artikel 4, §2, b, 3. In het geval de registratieaanvraag werd afgekeurd, zal de
emissienorm zoals opgenomen in de LEZ-databank (op basis van de datum van eerste
inschrijving) behouden blijven.
b. De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om een
motorvoertuig geldig te kunnen registreren, moet de titularis van de nummerplaat het EEG-
certificaat of andere relevante bewijsstukken bezorgen. Onvolledige aanvragen worden
afgewezen.
Hybride motorvoertuigen
[ingevoegd gemeenteraad december 2023; treedt in werking 27/04/2024]
Voor de toepassing van dit besluit worden voertuigen die werken op lpg, aardgas of bio-
ethanol, gelijkgesteld met een voertuig met een benzinemotor. Hybridevoertuigen krijgen
toegang op basis van hun verbrandingsmotor.
```

### ghent-lez-regulation-2026 p-1ce130ffeb94d659eb42916d (context by lk-cadcb50e-2cd2-43a4-baee-409c6adfcd6e)

```text
Artikel 5. Controle
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
Het toezicht op de LEZ-reglementering, alsook de vaststelling van overtredingen van die
reglementering gebeurt conform artikel 7 en 8 in het LEZ-decreet.
```

### ghent-lez-regulation-2026 p-3dfc1bb7ebb86b24626f77af (context by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante
(bewijs)stukken over.
3) Een laattijdige registratie, zoals voorzien in artikel 2, §5 en artikel 4, §2 van het LEZ-
besluit, moet ten laatste binnen de geldende verweertermijn van 30 kalenderdagen na de
kennisgeving van de administratieve geldboete bedoeld in artikel 6, §3 van dit reglement
uitgevoerd zijn. Een laattijdige registratie is onderworpen aan de betaling van een
retributie overeenkomstig de bepalingen van het ‘Retributiereglement voor een lage-
emissiezone’. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket of
het fysieke loket.
c. Geldigheidsduur van de LEZ-registratie
1) De registratie van het motorvoertuig is definitief vanaf de uitdrukkelijke goedkeuring
(schriftelijk) ervan door de Stad Gent.
2) De registratie is geldig tot de door Stad Gent toegekende einddatum en zolang het
geregistreerde motorvoertuig met de nummerplaat waaronder het geregistreerd werd,
voldoet aan de toegangsvoorwaarden zoals vastgelegd in artikel 2 en 4 van het LEZ-besluit.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 5 van 10
3) Elke mogelijke wijziging met betrekking tot een goedgekeurde registratie moet door de
titularis van de nummerplaat of de aanvrager binnen de 30 kalenderdagen na het vervallen
of wijzigen van de desbetreffende informatie aan de Stad Gent schriftelijk (bij voorkeur via
e-mail) worden gemeld.
```

### ghent-lez-regulation-2026 p-ff75d65b2c46d4343b1809e8 (cited by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
d. Vergoeding registratie
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
1) De registratie bedoeld in artikel 4, §2, b, 2) van dit reglement is kosteloos.
2) Het retributietarief voor de laattijdige registratie bedoeld in artikel 4, §2, b, 3) van dit
reglement wordt door de gemeenteraad vastgesteld in het ‘Retributiereglement voor een
lage-emissiezone in Gent’.
Toegelaten motorvoertuigen mits LEZ-toelating
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
[gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]]
a. Motorvoertuigen die in aanmerking komen voor een LEZ-toelating
1) In toepassing van artikel 4, §2 van het LEZ-decreet komen bepaalde motorvoertuigen, die
niet vallen onder de registratieplicht in aanmerking voor een LEZ-toelating.
2) Volgende motorvoertuigen komen in aanmerking voor een LEZ-toelating:
(a) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV;
(b) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 3 of III, én: (i) die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en installaties
van algemeen belang; (ii) die, door of in opdracht van het leger, de politiediensten, de
```

### ghent-lez-regulation-2026 p-960dfd1afa66b9dd98d32923 (cited by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor noodsituaties
of voor reddingsoperaties; (iii) die bedoeld zijn voor ambulante handel en markten of foren.
(c) de motorvoertuigen die vallen onder de categorie M of N met een dieselmotor die voldoet
aan Euronorm 2 of II of Euronorm 1 of I of zonder gekende Euronorm (0), of met een
benzinemotor die voldoet aan Euronorm 1 of I of zonder gekende Euronorm (0) én die
bedoeld zijn voor ambulante handel en markten of foren.
(d) de motorvoertuigen die vallen onder categorie M of N en die gebruikt worden voor
ceremonieel vervoer.
b. Procedure en voorwaarden
1) De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone
en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 6 van 10
2) De aanvraag kan gebeuren via de website van Stad Gent of via het fysiek loket. Om op
geldige wijze een LEZ-toelating aan te vragen, moet:
(a) de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt
onder één van de categorieën van artikel 4, §3, a van dit reglement valt. De aanvrager voegt
bij zijn aanvraag alle dan nodige, relevante bewijsstukken toe.
(b) de vergoeding bedoeld in het ‘Retributiereglement voor een lage-emissiezone in Gent’
betaald zijn bij aanvraag.
3) De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het
```

### ghent-lez-regulation-2026 p-c09e05cc83d7de450a0261d7 (context by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
moment dat de voormelde vergoeding ontvangen werd. Na ontvangst van de betaling zal
de Stad Gent binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de
LEZ-toelating goedgekeurd dan wel afgekeurd werd.
4) Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding
wordt binnen de 30 kalenderdagen na ontvangst van de relevante rekeninggegevens
terugbetaald aan de persoon die de betaling verricht heeft.
5) Het betreden van de lage-emissiezone alvorens het formeel bekomen van de LEZ-toelating
gebeurt op eigen risico.
c. Geldigheidsduur van de LEZ-toelating
1) De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring (schriftelijk) ervan
door de Stad Gent. De ingangs- en einddatum van de LEZ-toelating worden vermeld in die
definitieve goedkeuring. De geldigheidsduur van de LEZ-toelating kan echter nooit langer
zijn dan de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-
toelating zoals vermeld in artikel 4, §3 van dit reglement.
2) Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een
geldigheidsduur van een week, een maand, vier maanden of een jaar.
3) De verleende LEZ-toelating is enkel in de volgende gevallen overdraagbaar:
(a) Bij diefstal van de nummerplaat of verplichte vervanging van de nummerplaat is voor
hetzelfde voertuig bij dezelfde kentekenhouder een overdracht van de betaalde
toelating mogelijk naar de nieuwe nummerplaat mits de vraag wordt gesteld aan de
```

### ghent-lez-regulation-2026 p-29d300aa4e02604a7fa5b310 (context by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 2 van 10
Euronormverificatie: De controle van de euronorm van een voertuig op basis van de COC-code die
terug te vinden is op het conformiteitsattest van het motorvoertuig, of op basis van een testverslag
zoals door de regelgeving inzake lage-emissiezones bepaald.
Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M, vermeld
in artikel 1, §1, van het koninklijk besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen, met inbegrip van de motorvoertuigen voor speciale
doeleinden, vermeld in artikel 1, §1,9 van voormeld koninklijk besluit, voor zover deze
motorvoertuigen onder het toepassingsgebied van de categorie M vallen.
Motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N, vermeld
in artikel 1, §1, van het koninklijk besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen met inbegrip van de motorvoertuigen voor speciale
doeleinden, vermeld in artikel 1, §1,9 van voormeld koninklijk besluit, voor zover deze
motorvoertuigen onder het toepassingsgebied van de categorie N vallen.
Motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T, vermeld
in artikel 1, §1, van het koninklijk Besluit van 15 maart 1968, houdende algemeen reglement op de
technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun
veiligheidstoebehoren moeten voldoen.
```

### ghent-lez-regulation-2026 p-add39ae0d4a652f71496b682 (cited by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
Motorvoertuigen van algemeen belang: voertuigen die blijkens hun bouw, uitrusting of andere
permanente kenmerken speciaal zijn uitgerust voor het toezicht, controle, en onderhoud van
installaties en structuren waarvan het gebruik en de toegang vrij is voor iedereen en waarvan de
instandhouding en de optimalisatie in het belang is van eenieder, zoals daar zijn het wegennet en de
openbare nutsvoorzieningen.
Motorvoertuigen in het kader van een noodsituatie of reddingsoperatie: voertuigen gebruikt door
of in opdracht van het leger, de politiediensten, de civiele bescherming, de brandweer of de
wegbeheerder in het kader van een onverwachte feitelijke toestand of omstandigheid, veroorzaakt
door bv. een ramp of crisis, dewelke bijzondere en/of dringende maatregelen vereist ter vrijwaring
en het herstellen van de openbare rust, veiligheid en gezondheid.
Motorvoertuigen voor ambulante handel en markten: voertuigen die bedoeld zijn voor de verkoop,
te koop aanbieding of uitstalling met het oog op de verkoop aan de consument van producten en
bijkomstig de diensten die op deze producten betrekking hebben door een handelaar buiten de
vestigingen vermeld in zijn inschrijving in de Kruispuntbank van ondernemingen of door een persoon
die niet over een dergelijke vestiging beschikt en die hiervoor permanent zijn ingericht of aangepast.
Voertuigen die, ongeacht hun bouw, voor 1 januari 2020 reeds beschikten over een vaste
(markt)standplaats gelinkt a.d.h.v. een door Stad Gent toegekend abonnement kunnen voor één
voertuig per abonnement eveneens als motorvoertuig voor ambulante handel en markten
beschouwd worden.
Motorvoertuigen voor foren: voertuigen die bedoeld zijn voor de verkoop, te koop aanbieding of
```

### ghent-lez-regulation-2026 p-e71109fe32c97219fea69c11 (context by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
uitstalling met het oog op de verkoop van diensten aan de consument in het kader van de uitbating
van kermisattracties of van vestigingen van kermisgastronomie.
Reglement voor een lage-emissiezone (LEZ) in Gent - pag 3 van 10
Motorvoertuigen voor ceremonieel vervoer: vervoer vermeld in artikel 2, 1° van het ministerieel
besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van
personen met verminderde mobiliteit én uitsluitend vergund als ceremonievoertuig volgens het
decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer.
Termijnen:
- Onder een kalenderdag wordt in dit reglement begrepen: een kalenderdag van 0.00 uur tot
en met 23.59 uur.
- Onder een week wordt in dit reglement begrepen: de periode van 7 opeenvolgende
kalenderdagen.
- Elke termijn die in dit reglement in maanden of in jaren uitgedrukt wordt, wordt gerekend
van de zoveelste tot en met de dag vóór de zoveelste.
```

### ghent-lez-regulation-2026 p-3bbfd3e14c9f560ae45554c7 (context by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
Artikel 2. Definities
[gewijzigd gemeenteraad mei 2020; treedt in werking 15/06/2020]
[gewijzigd gemeenteraad 28/06/2022; treedt in werking 01/07/2022]
[gewijzigd gemeenteraad december 2023; treedt in werking 27/04/2024]
In dit reglement hebben de onderstaande termen de ernaast vermelde betekenis.
Lage-emissiezone (LEZ): een lage-emissiezone (afgekort LEZ) is een zone waarin voor de leefbaarheid,
in het bijzonder ter beperking van milieu- en gezondheidshinder door een slechte luchtkwaliteit, een
selectief toelatingsbeleid voor motorvoertuigen wordt gehanteerd in relatie tot de door die
voertuigen veroorzaakte milieuhinder.
LEZ-decreet: het “Decreet betreffende lage-emissiezones" van 27 november 2015 en latere
wijzigingen van dit decreet.
LEZ-besluit: het “Besluit van de Vlaamse regering betreffende lage-emissiezones” van 26 februari
2016 en latere wijzigingen van dit besluit.
LEZ-registratie:
- de registratie van de nodige voertuiggegevens wanneer de Stad Gent niet automatisch over
deze gegevens kan beschikken overeenkomstig artikel 4, §1 van het LEZ-besluit;
- de registratie bij de stad met het oog op het bekomen van een aanpassing van de
emissienorm, de categorie of het brandstoftype van het voertuig in de LEZ-databank
overeenkomstig artikel 2, §5 van het LEZ-besluit.
Deze registratie dient te gebeuren uiterlijk de kalenderdag nadat het voertuig de LEZ heeft betreden.
```

### ghent-lez-regulation-2026 p-38f3f0581f323f662a4330c8 (cited by lk-e111ae95-133e-4990-b6aa-bcce9030130f)

```text
Laattijdige registratie: de registratie van de nodige voertuiggegevens overeenkomstig artikel 2, §5
en artikel 4, §2 van het LEZ-besluit, buiten de daarvoor voorziene termijn van 1 kalenderdag na het
betreden van de LEZ, wanneer de Stad Gent niet automatisch over deze gegevens kan beschikken.
De laattijdige registratie is onderworpen aan aanvullende voorwaarden, zoals bepaald in artikel 4, §2,
b, 3) van dit reglement.
LEZ-toelating: een betalende tijdelijke toelating die een specifiek motorvoertuig toegang verschaft
tot de LEZ. De retributietarieven zijn opgenomen in het ‘Retributiereglement voor een lage-
emissiezone in Gent’.
LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-
emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en
met 6.00 uur van de kalenderdag nadien. De retributietarieven zijn opgenomen in het
‘Retributiereglement voor een lage-emissiezone in Gent’.
LEZ-databank: de in artikel 5 van het LEZ-decreet bedoelde databank waarin de gegevens
noodzakelijk voor het toezicht op de LEZ-reglementering worden verzameld.
LEZ-toezichthouder: de instantie of personeelsleden ervoor bevoegd om toezicht uit te oefenen op
de naleving van de LEZ-reglementering en om de overtredingen van die reglementering in een verslag
van vaststelling op te nemen. De Vlaamse Regering kan nadere regels betreffende de vorm en de
inhoud van het verslag van vaststelling bepalen.
Beboetingsambtenaar: De persoon die belast is met het opleggen van de administratieve geldboete
en die hiertoe aangesteld is door de gemeenteraad.
```

