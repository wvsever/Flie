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
  "seconds": 14.7,
  "detail": "run by the remote factory executor at 336d42bee4ea7340ba7f9d0db5c2a169424feda6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 336d42bee4ea7340ba7f9d0db5c2a169424feda6"
 }
]
```

## lk-05668929-f86d-4854-8234-3bdf2d8a4b39

- inputSha256: `34b8ed21849e0a7d2eae8e9e25188ebf2c5e49f41b6d92936fe8573cdf144315`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (cited), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05668929-f86d-4854-8234-3bdf2d8a4b39","kind":"definition","title":"VLAREBO: construction soil use","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-ce9a0cd053a5a723b2a4cfb2","versionId":"1494947","versionStart":"2024-09-01","quote":"In dit hoofdstuk wordt verstaan onder :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-ce9a0cd053a5a723b2a4cfb2","versionId":"1494947","versionStart":"2024-09-01","quote":"1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;"}],"actor":{"text":"Person interpreting Chapter XIII definitions","evidenceIds":["e1","e2"]},"action":{"text":"Construction soil use means non-dimensionally stable use of soil materials in specified works and other non-dimensionally stable uses where material function is distinguishable from underlying or surrounding soil.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1494947. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 158, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-068ba272-d054-40fa-905c-6b148e50a814

- inputSha256: `0efc123d460cc860d29df7509bd97fd9f577d0a7542408f691dcde5fbecf4845`
- dependencyDigests: `{"lk-18e631d4-791e-4081-9143-7d2a66717cab": "cd6b2eb94e6c89101269590442ed735ec316930028f37b870e86f15c3c8007a9"}`
- passages: flemish-vlarebo-2007/p-626b95a9c550efcb30e39df0 (context), flemish-vlarebo-2007/p-2ca687835df7a3441098758f (cited), flemish-vlarebo-2007/p-a9824cc2f66aeabcc6d595d4 (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-068ba272-d054-40fa-905c-6b148e50a814","kind":"deadline","title":"VLAREBO art. 81, third paragraph, second sentence (version from 23 January 2025): where the land on which soil remediation works are needed is a co-ownership (Civil Code art. 3.84) and OVAM has notified only the association of co-owners, the association informs the owners and users of that co-ownership of OVAM's notice within ten days of receiving it","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"Als de grond waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren een mede-eigendom als vermeld in artikel 3.84 van het Burgerlijk Wetboek betreft, doet de OVAM de kennisgeving, in afwijking van het eerste lid, alleen aan de vereniging van mede-eigenaars. De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving."}],"actor":{"text":"The association of co-owners (vereniging van mede-eigenaars) of a co-ownership under Civil Code art. 3.84 that has received OVAM's notice under art. 81.","evidenceIds":["e1"]},"action":{"text":"Informs the owners and users of the co-ownership of OVAM's notice that an admissible and complete soil remediation project was submitted.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The land on which works are needed for the further soil remediation is a co-ownership under Civil Code art. 3.84, so that OVAM, by derogation from the first paragraph, gave its notice only to the association of co-owners.","evidenceIds":["e1"]},{"text":"OVAM's notice states that the owners and users may consult the project and send objections or comments by letter to OVAM within thirty days of receipt of the notice (art. 81, second paragraph).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Within ten days of the association's receipt of OVAM's notice.","evidenceIds":["e1"]}],"quantities":[{"text":"10 days, counted from the association's receipt of OVAM's notice.","evidenceIds":["e1"]}],"limitations":["Scope: VLAREBO art. 81 sits in Title III (soil remediation), chapter V (soil remediation), section I (soil remediation project), subsection IV (notification by OVAM of the submission of an admissible and complete soil remediation project); it concerns a soil remediation project that OVAM has received and that is admissible and complete (admissibility and completeness: art. 80, not restated here). No other exclusion or derogation from art. 81 than its own co-ownership paragraph and art. 82 was found in VLAREBO; that does not prove none exists.","Versions: art. 81 read in Codex version 1520651 (in force since 23 January 2025) and art. 82 in version 1106139 (since 1 June 2008), both open-ended; no later or future version of either is archived, and the Flemish government decree of 16 October 2026 does not amend them (its VLAREBO chapter amends arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2). The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked. A parallel advice and public-inquiry route applies where the project includes permit-requiring installations or planning works, or works needing a project-EIA or environmental safety report (VLAREBO arts. 83-86); it is not covered here.","Not stated in the text and unknown: the form in which the association informs the owners and users; whether art. 82 (no notice to owners and users whose dated and signed consent, objections or comments are in the project; see lk-18e631d4-791e-4081-9143-7d2a66717cab) also relieves the association for those persons, since art. 82 names the notification duty of art. 81 without distinguishing the association's duty; from which date the thirty-day objection period of the individual owners and users runs where they are informed through the association; and any consequence of the association missing the ten days.","For Flie: a construction company can be an owner or user in a co-ownership, or act for the association; the record does not establish that any company is covered.","LR5 improvement 2026-12-16: split from lk-f96e99c2-af3c-4b0f-9f93-6bd0df5479a4, which both blind Opus final reviews of package lp-0d77897d31fc26dc446cf73b (run-lr5-opus-w19-g3-fa and -fb) found joined three actors with their own periods: OVAM's 14-day notification, the owners' and users' 30-day objection possibility and the association of co-owners' own 10-day duty. This record holds only the association of co-owners' own ten-day duty of the third paragraph, second sentence (a different actor from OVAM). Quotations re-checked against VLAREBO art. 81, version 1520651, and art. 82, version 1106139.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f96e99c2-af3c-4b0f-9f93-6bd0df5479a4","evidenceIds":["e1"],"note":"Atomic successor: the association of co-owners' ten-day duty to inform (VLAREBO art. 81, third paragraph, second sentence)."},{"type":"DEPENDS_ON","target":"lk-18e631d4-791e-4081-9143-7d2a66717cab","evidenceIds":["e1","e2"],"note":"The association's duty is triggered by OVAM's notice under art. 81, given only to the association by derogation from the first paragraph (target record)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 81, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06b860d6-cff6-4f8e-898b-0812d82b5209

- inputSha256: `55b56a4a290390b406a19686216f0d20b3502bf072c02a89aa22638de1cfe7c6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context), flemish-vlarebo-2007/p-2e8d4ae2265ea56b3723060d (cited), flemish-vlarebo-2007/p-5b6c4c4874283773c85656ff (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06b860d6-cff6-4f8e-898b-0812d82b5209","kind":"exception","title":"VLAREBO: actual recreational use of destination type V land","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2e8d4ae2265ea56b3723060d","versionId":"1356702","versionStart":"2019-04-01","quote":"§ 3. gronden die op basis van de artikel 2, 3 of 4 onder bestemmingstype V worden ingedeeld, maar die feitelijk voor recreatie worden gebruikt, moeten worden beoordeeld alsof ze in bestemmingstype IV ingedeeld zouden zijn."}],"actor":{"text":"Person assessing land classified destination type V","evidenceIds":["e1"]},"action":{"text":"Assess land actually used for recreation as if destination type IV.","evidenceIds":["e1"]},"conditions":[{"text":"Type V classification based on articles 2, 3 or 4 of Annex IV.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1356702. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887

- inputSha256: `9a1b1c777abfbfac577891ec8d17c8c30da89b9529f78c04260832f9fb1559df`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-682a9e55e9049414fa092eea (cited), flemish-vlarebo-2007/p-1c5868c4e981ff95882954dd (cited), flemish-vlarebo-2007/p-f4e08f15c54d44f912507579 (context), flemish-vlarebo-2007/p-a58eaf83f851334e519971a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887","kind":"threshold","title":"VLAREBO Annex IV footnote (1): converted heavy-metal standard for types I–III capped at the type IV standard","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Als de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype I, II of III na omrekening naar het gehalte aan klei, organisch materiaal en pH-KCl in het te toetsen monster hoger is dan de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype IV wordt de omgerekende bodemsaneringsnorm gelijkgesteld met de bodemsaneringsnorm voor het vaste deel van de aard voor bestemmingstype IV."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster"}],"actor":{"text":"Person testing solid-soil concentrations against the soil remediation standards of VLAREBO Annex IV","evidenceIds":["e1","e2"]},"action":{"text":"Where the Annex IV footnote (1) conversion to the sample's clay, organic material and pH-KCl gives a solid-soil standard for destination type I, II or III that is higher than the table's solid-soil standard for destination type IV, use the type IV standard as the converted standard.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only to the standards converted under Annex IV footnote (1): arsenic, cadmium, copper and zinc for destination types I and II, and copper and zinc for destination type III, in the solid part of the soil. It does not apply to the organic-material conversions of footnotes (3), (6), (7) and (9), for which the text sets no such cap.","evidenceIds":["e1","e2"]}],"limitations":["Draft from archived Codex version 1356702 of VLAREBO Annex IV (from 2019-04-01, no end date and no future version of Annex IV archived). Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","The conversion formulas and the clay, organic-material and pH-KCl bounds of footnote (1) are recorded in lk-26249996-b7de-404a-a71f-3aff632d0127; this record only states the cap.","LR5 improvement 2026-12-16: scope narrowed to the footnote (1) conversion (As, Cd, Cu, Zn for types I–II; Cu, Zn for type III) with evidence from the footnote's opening sentence; title, actor and action reworded and the earlier 'verify preceding passage' warning replaced after reading footnote (1) in full."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0718b226-107b-485b-a718-037c97c30338

- inputSha256: `5ad7e9602ea863d9660e5c21bbc948e049d21f7dcac091fbcaaf2627d1ac5931`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-275a7ab8bc2dc879000dafe7 (context), flemish-vlarebo-2007/p-b2fec9a6ae9ef50980dfefdd (cited), flemish-vlarebo-2007/p-274654b9aaab19d3017fdebb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0718b226-107b-485b-a718-037c97c30338","kind":"reference","title":"VLAREBO: original commencement","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-b2fec9a6ae9ef50980dfefdd","versionId":"1106293","versionStart":"2008-06-01","quote":"Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008."}],"actor":{"text":"VLAREBO decree and 27 October 2006 Bodemdecreet","evidenceIds":["e1"]},"action":{"text":"Original commencement is 1 June 2008.","evidenceIds":["e1"]},"exceptions":[{"text":"Bodemdecreet article 176 §2 is excluded from this commencement clause.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106293. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 236, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-18e631d4-791e-4081-9143-7d2a66717cab

- inputSha256: `cd6b2eb94e6c89101269590442ed735ec316930028f37b870e86f15c3c8007a9`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-626b95a9c550efcb30e39df0 (context), flemish-vlarebo-2007/p-2ca687835df7a3441098758f (cited), flemish-vlarebo-2007/p-a9824cc2f66aeabcc6d595d4 (context), flemish-vlarebo-2007/p-de52515231a2a62347fb428d (context), flemish-vlarebo-2007/p-d25cd3f70b4dbbe9a3fa3f21 (cited), flemish-vlarebo-2007/p-3bb27925108229a86fb609af (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-18e631d4-791e-4081-9143-7d2a66717cab","kind":"deadline","title":"VLAREBO art. 81, first and second paragraphs (version from 23 January 2025): within fourteen days of receiving an admissible and complete soil remediation project, OVAM notifies the owners and users of the land on which works are needed for the further soil remediation, stating that they can consult the project and send objections or comments by letter within thirty days","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"1° kennis te nemen van het bodemsaneringsproject op de zetel van de OVAM, en bij de diensten van de gemeente als de bodemsaneringswerken inrichtingen omvatten die vergunningsplichtig zijn krachtens het decreet betreffende de omgevingsvergunning;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-2ca687835df7a3441098758f","versionId":"1520651","versionStart":"2025-01-23","quote":"Als de grond waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren een mede-eigendom als vermeld in artikel 3.84 van het Burgerlijk Wetboek betreft, doet de OVAM de kennisgeving, in afwijking van het eerste lid, alleen aan de vereniging van mede-eigenaars. De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-d25cd3f70b4dbbe9a3fa3f21","versionId":"1106139","versionStart":"2008-06-01","quote":"De kennisgevingsverplichting, vermeld in artikel 81, geldt niet ten aanzien van de eigenaars en gebruikers waarvan het gedagtekende en ondertekende akkoord of de gedagtekende en ondertekende bezwaren of opmerkingen opgenomen zijn in het bodemsaneringsproject."}],"actor":{"text":"OVAM (Public Waste Agency of Flanders).","evidenceIds":["e1"]},"action":{"text":"Notifies the owners and users of the land on which works are needed for the further soil remediation that an admissible and complete soil remediation project was submitted; the notice states that they may (1°) consult the project at OVAM's seat and, where the remediation works include installations requiring a permit under the environmental permit decree, at the municipality, and (2°) send objections or comments on the project by letter to OVAM within thirty days of receipt of the notice.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies once OVAM has received a soil remediation project that is admissible and complete.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where the land on which works are needed is a co-ownership under Civil Code art. 3.84, OVAM, by derogation from the first paragraph, notifies only the association of co-owners (art. 81, third paragraph, first sentence); the association's own ten-day duty to inform the owners and users is held in lk-068ba272-d054-40fa-905c-6b148e50a814.","evidenceIds":["e5"]},{"text":"VLAREBO art. 82: the notification duty of art. 81 does not apply to owners and users whose dated and signed consent, or dated and signed objections or comments, are included in the soil remediation project.","evidenceIds":["e6"]}],"timing":[{"text":"Within fourteen days of receipt of the soil remediation project.","evidenceIds":["e1"]}],"quantities":[{"text":"14 days, counted from OVAM's receipt of the soil remediation project.","evidenceIds":["e1"]}],"limitations":["Scope: VLAREBO art. 81 sits in Title III (soil remediation), chapter V (soil remediation), section I (soil remediation project), subsection IV (notification by OVAM of the submission of an admissible and complete soil remediation project); it concerns a soil remediation project that OVAM has received and that is admissible and complete (admissibility and completeness: art. 80, not restated here). No other exclusion or derogation from art. 81 than its own co-ownership paragraph and art. 82 was found in VLAREBO; that does not prove none exists.","Versions: art. 81 read in Codex version 1520651 (in force since 23 January 2025) and art. 82 in version 1106139 (since 1 June 2008), both open-ended; no later or future version of either is archived, and the Flemish government decree of 16 October 2026 does not amend them (its VLAREBO chapter amends arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2). The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked. A parallel advice and public-inquiry route applies where the project includes permit-requiring installations or planning works, or works needing a project-EIA or environmental safety report (VLAREBO arts. 83-86); it is not covered here.","How the fourteen days are counted and the consequence of OVAM missing the period are not stated in art. 81 and stay unknown. The owners' and users' thirty-day objection possibility is stated here only as content of the notice; it is held as its own rule in lk-fedc9f3c-ae56-4adf-9b9d-79917a764782.","LR5 improvement 2026-12-16: split from lk-f96e99c2-af3c-4b0f-9f93-6bd0df5479a4, which both blind Opus final reviews of package lp-0d77897d31fc26dc446cf73b (run-lr5-opus-w19-g3-fa and -fb) found joined three actors with their own periods: OVAM's 14-day notification, the owners' and users' 30-day objection possibility and the association of co-owners' own 10-day duty. This record holds only OVAM's notification duty of the first and second paragraphs, with the co-ownership derogation (OVAM notifies only the association) and the art. 82 exception. Quotations re-checked against VLAREBO art. 81, version 1520651, and art. 82, version 1106139.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f96e99c2-af3c-4b0f-9f93-6bd0df5479a4","evidenceIds":["e1"],"note":"Atomic successor: OVAM's fourteen-day notification duty (VLAREBO art. 81, first and second paragraphs, with art. 82)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 81, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9

- inputSha256: `eb2ec077a3e3a863b9e53f8e0d30d9627255fc563201d93f387a502f4dc9294f`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (cited), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9","kind":"deadline","title":"VLAREBO art. 152/1, second paragraph (version from 1 April 2019): OVAM examines the operator's reasoned position for exemption from the remediation duty, decides whether the conditions of Soil Decree art. 122, § 5, are met and informs the operator of its decision within sixty days after receipt of the reasoned position","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a37bd0d900424041353bf417","versionId":"1356528","versionStart":"2019-04-01","quote":"De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a37bd0d900424041353bf417","versionId":"1356528","versionStart":"2019-04-01","quote":"De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg."}],"actor":{"text":"OVAM (Public Waste Agency of Flanders).","evidenceIds":["e1"]},"action":{"text":"Examines the operator's reasoned position, decides whether the conditions of art. 122, § 5, of the Soil Decree are met, and informs the operator of its decision (VLAREBO art. 152/1, second paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"Applies to a reasoned position for exemption from the remediation duty under art. 122, § 5, of the Soil Decree that the operator sent to OVAM by letter under VLAREBO art. 152/1, first paragraph, after a summons to carry out a descriptive soil investigation or to proceed to soil remediation (that 90-day duty, on pain of forfeiture, is held in lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7).","evidenceIds":["e2"]}],"timing":[{"text":"OVAM informs the operator of its decision within sixty days after receipt of the reasoned position.","evidenceIds":["e1"]}],"quantities":[{"text":"60 days, counted from OVAM's receipt of the reasoned position.","evidenceIds":["e1"]}],"limitations":["Scope: VLAREBO art. 152/1 sits in Title III (soil remediation), chapter X (closure of a risk installation) and implements art. 122, § 5, of the Soil Decree (Title III, chapter X); it applies only to an operator summoned under art. 122, § 4, after the closure of a risk installation. No exclusion or derogation from art. 152/1 was found in VLAREBO or the Soil Decree; that does not prove none exists.","Versions: VLAREBO art. 152/1 read in version 1356528 (in force since 1 April 2019); no later or future version of art. 152/1 is archived, and the Flemish government decree of 16 October 2026 does not amend it (its VLAREBO chapter amends arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2). The archived future version of Soil Decree art. 122 (version 1429130, placeholder start 3000-01-01, commencement to be set by the Flemish Government) leaves § 5 unchanged; it is not in force and is not stated as law here.","How the sixty days are counted is not stated in art. 152/1. Soil Decree art. 4, § 1, governs the terms 'vermeld in dit decreet'; whether it also applies to this term set in VLAREBO is not stated and stays unknown. The consequence of OVAM missing the 60-day period is not stated in art. 152/1 and stays unknown; no tacit decision is provided in the text read.","OVAM's decision under art. 122, § 5, can be appealed by any interested party under art. 122, § 6, and arts. 153 to 155 of the Soil Decree; that appeal is a separate rule, held in lk-bade3536-61e5-46c2-adce-1a0866dab9c0.","LR5 improvement 2026-12-16: split from lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3, which blind Opus final review run-lr5-opus-w17-g3-fb (package lp-cd18a7f757d81ef196a92cb1) found joined OVAM's 60-day decision period with the appeal of art. 122, § 6 (different actor, instrument and amendment history); review -fa raised the same point as MINOR. This record holds only OVAM's examination and 60-day notification. Quotations re-checked against VLAREBO art. 152/1, version 1356528.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3","evidenceIds":["e1"],"note":"Atomic successor: OVAM's examination of the reasoned position and 60-day notification (VLAREBO art. 152/1, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 152/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bade3536-61e5-46c2-adce-1a0866dab9c0

- inputSha256: `a996e0e4ab81b494ec3d7d8eab97dd4c98807c407b03166186b04220215d699a`
- dependencyDigests: `{"lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9": "eb2ec077a3e3a863b9e53f8e0d30d9627255fc563201d93f387a502f4dc9294f"}`
- passages: flemish-soil-decree-2006/p-13e51997d1c93dcd4f24d7c6 (cited), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (cited), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-aeb9447882a808f53b660a05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bade3536-61e5-46c2-adce-1a0866dab9c0","kind":"deadline","title":"Soil Decree art. 122, § 6 (version from 17 July 2017), with arts. 153, 154, § 1, and 155, § 1 (current versions; future versions with unknown commencement show § 6 and arts. 153 to 155 only as dots): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decisions under art. 122, §§ 4 and 5 (closure of a risk installation), by registered letter or delivery against receipt within thirty days after notification and with a copy of the decision, on pain of inadmissibility; for a decision on exemption from the remediation duty the appeal is a full appeal, except for parts in which OVAM ruled as soil remediation expert","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-fee08f0fb91634344777a0e5","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."}],"actor":{"text":"Any interested party (alle belanghebbenden), for example the operator of the closed risk installation who received OVAM's summons or OVAM's decision on its reasoned position for exemption.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decisions under art. 122, § 4 (summons to carry out a descriptive soil investigation or to proceed to remediation) and § 5 (exemption from the remediation duty), in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, with a copy of the contested decision, each on pain of inadmissibility; other documents the Flemish Government prescribes must also be attached on pain of inadmissibility (art. 154, § 1, version from 20 August 2026); whether such implementing rules exist was not read and is unknown.","evidenceIds":["e3","e4"]},{"text":"The appeal is non-suspensive (art. 153): lodging it does not by itself suspend OVAM's decision.","evidenceIds":["e2"]},{"text":"Scope of review (art. 155, § 1, version from 20 August 2026): for a decision on exemption from the remediation duty, such as a decision under art. 122, § 5, the appeal is a full appeal, except for the parts in which OVAM ruled as soil remediation expert; in other cases the Flemish Government only reviews whether the decision or the relevant part is manifestly unreasonable. Whether a summons under § 4 counts as a designation of the person liable for remediation (full appeal) or as another case (marginal review) is not stated and stays unknown.","evidenceIds":["e5","e6","e9"]}],"exceptions":[{"text":"Art. 153 does not apply to cases for which the appeal procedure of arts. 146 to 152 is laid down.","evidenceIds":["e2"]}],"timing":[{"text":"Thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"Start and end of the term follow art. 4, § 1, of the Soil Decree (version from 1 April 2019), unless a provision says otherwise: the start day depends on the mode of notification (registered letter with acknowledgment of receipt, registered or ordinary letter, or delivery against receipt); the term expires at midnight of its last day and, if that day is a Saturday, Sunday or legal holiday, on the next working day.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"30 days.","evidenceIds":["e3"]}],"limitations":["Scope: art. 122 sits in Title III (soil remediation), chapter X (closure of a risk installation) of the Soil Decree; arts. 153 to 155 form Title III, chapter XV (administrative appeal), section II (other appeals). The decree's definitions (art. 2) define risk land and risk installations; no scope exclusion for these articles beyond the art. 153 carve-out for arts. 146 to 152 was found; that does not prove none exists.","Versions: art. 122 read in version 1319827 (from 17 July 2017), art. 153 in version 1124492 (from 14 February 2009), arts. 154 and 155 in versions 1548629 and 1548630 (from 20 August 2026) and art. 4 in version 1329939 (from 1 April 2019); the publisher end 31 December 2999 only marks open-ended replacement by a future version. Earlier versions of arts. 154 and 155 are not archived: for a decision notified before 20 August 2026 the applicable form, term and scope of review are unverified. The Flemish government decree of 16 October 2026 does not amend these articles.","Future versions (Codex ToekomstigeArtikelVersies, placeholder start 3000-01-01, commencement to be set by the Flemish Government): in art. 122 (version 1429130) § 6 reads only '....' while § 5 is unchanged, and arts. 153 to 155 (versions 1429133 to 1429135) read only '...'. Their commencement is unknown; they are not in force and not stated as law here. Reading the dots as a repeal is an inference because the amending act was not read; what appeal route, if any, would replace this one is unknown.","Art. 154, § 2, and art. 155, §§ 2 and 3 (admissibility notice within fourteen days, decision within ninety days, further rules) are not recorded here. Art. 4, § 2 (digital notifications and procedures under rules of the Flemish Government) was not checked for a digital appeal route; unknown.","OVAM's 60-day decision period on the operator's reasoned position is held in lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9; the operator's 90-day reasoned-position deadline in lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7.","LR5 improvement 2026-12-16: split from lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3 on blind Opus final review run-lr5-opus-w17-g3-fb (MAJOR, atomicity; package lp-cd18a7f757d81ef196a92cb1) and the matching MINOR of -fa. This record holds only the appeal of art. 122, § 6, with the procedure of arts. 153 to 155 in their current versions; quotations re-checked against the archived Codex texts.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3","evidenceIds":["e1"],"note":"Atomic successor: appeal of all interested parties under Soil Decree art. 122, § 6, with arts. 153 to 155."},{"type":"DEPENDS_ON","target":"lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9","evidenceIds":["e1"],"note":"The appeal lies against OVAM's decisions under art. 122, § 5, including the decision on the operator's reasoned position held in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 154, Art. 155, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e70f8c51-92f3-4755-88a1-2699ab3b27af

- inputSha256: `83642722c4f5ad5baaa609a97bed1b6ebdbf3ef542fe4595f4a2bd0a3f6ac55e`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-12efa0a57e1be1d0aa94dcab (context), flemish-soil-decree-2006/p-a4e58a1ec9e4c885bd802b7e (cited), flemish-soil-decree-2006/p-83d5f8b683a96fb93e7be36d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e70f8c51-92f3-4755-88a1-2699ab3b27af","kind":"obligation","title":"OVAM remediation corrective proposal or new project","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-a4e58a1ec9e4c885bd802b7e","versionId":"1083043","versionStart":"2008-06-01","quote":"Als de OVAM tijdens de uitvoering van de bodemsaneringswerken op basis van eigen bevindingen of op basis van een verslag van de bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, van oordeel is dat de maatregelen ter behandeling van de bodemverontreiniging, vermeld in het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject, niet of in onvoldoende mate leiden tot de resultaten vastgelegd in het conformiteitsattest, kan ze de verplichting opleggen om binnen een welbepaalde termijn een voorstel tot kleine of grote wijziging of aanvulling van het conformverklaard bodemsaneringsproject of conformverklaard beperkt bodemsaneringsproject op te stellen en bij de OVAM in te dienen."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-a4e58a1ec9e4c885bd802b7e","versionId":"1083043","versionStart":"2008-06-01","quote":"In voorkomend geval kan de OVAM de verplichting opleggen om binnen een welbepaalde termijn een nieuw bodemsaneringsproject of nieuw beperkt bodemsaneringsproject op te stellen en aan de OVAM te bezorgen."}],"actor":{"text":"OVAM and remediation project responsible party","evidenceIds":["e1","e2"]},"action":{"text":"OVAM may impose deadline for changes or supplementation where remediation measures do not adequately achieve certificate results, or require new project where appropriate.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 64. (Codex version 1083043; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58

- inputSha256: `1be4fe00a2ad91fcc09c5ca9fc0457e468a2e9791981b512142944839728232f`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-afbbbca6a379b2bcccfa9445 (context), flemish-soil-decree-2006/p-7e9c803f27d5726fe378b9f5 (cited), flemish-soil-decree-2006/p-b3e0cb660bbb4244bdd9bebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58","kind":"reference","title":"OVAM ex officio investigation after exemption","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-7e9c803f27d5726fe378b9f5","versionId":"1505151","versionStart":"2024-06-22","quote":"In geval van een vrijstelling van de onderzoeksplicht, vermeld in artikel 31, § 1, kan de OVAM beslissen om ambtshalve een oriënterend bodemonderzoek uit te voeren of de grond op te nemen in een site met het oog op de uitvoering van een siteonderzoek."}],"actor":{"text":"OVAM","evidenceIds":["e1"]},"action":{"text":"May conduct exploratory investigation ex officio or include land in a site for investigation when article 31(1) exemption applies.","evidenceIds":["e1"]},"limitations":["Draft reading of archived Article 156. (Codex version 1505151; publisher start 2024-06-22T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-22","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 156, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (context by lk-05668929-f86d-4854-8234-3bdf2d8a4b39)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (cited by lk-05668929-f86d-4854-8234-3bdf2d8a4b39)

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

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (context by lk-05668929-f86d-4854-8234-3bdf2d8a4b39)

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

### flemish-vlarebo-2007 p-626b95a9c550efcb30e39df0 (context by lk-068ba272-d054-40fa-905c-6b148e50a814, lk-18e631d4-791e-4081-9143-7d2a66717cab)

```text
§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd.
```

### flemish-vlarebo-2007 p-2ca687835df7a3441098758f (cited by lk-068ba272-d054-40fa-905c-6b148e50a814, lk-18e631d4-791e-4081-9143-7d2a66717cab)

```text
De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend.
In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :
1° kennis te nemen van het bodemsaneringsproject op de zetel van de OVAM, en bij de diensten van de gemeente als de bodemsaneringswerken inrichtingen omvatten die vergunningsplichtig zijn krachtens het decreet betreffende de omgevingsvergunning;
2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving.
Als de grond waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren een mede-eigendom als vermeld in artikel 3.84 van het Burgerlijk Wetboek betreft, doet de OVAM de kennisgeving, in afwijking van het eerste lid, alleen aan de vereniging van mede-eigenaars. De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
```

### flemish-vlarebo-2007 p-a9824cc2f66aeabcc6d595d4 (context by lk-068ba272-d054-40fa-905c-6b148e50a814, lk-18e631d4-791e-4081-9143-7d2a66717cab)

```text
Het beperkt bodemsaneringsproject bevat minstens de volgende gegevens :
1° een niet-technische samenvatting van het beperkt bodemsaneringsproject;
2° de volgende identificatiegegevens :
a) de identificatie van de te saneren gronden waarop het beperkt bodemsaneringsproject betrekking heeft;
b) de identificatie van de gronden waarop werken noodzakelijk zijn om de bodemsanering uit te voeren, inclusief de coördinaten van hun eigenaar en gebruiker en, indien van toepassing, de coördinaten van de vereniging van mede-eigenaars;
3° de volgende specifieke informatie in geval van :
a) een gefaseerd beperkt bodemsaneringsproject : de motivatie waarom een gefaseerd beperkt bodemsaneringsproject wordt opgesteld;
b) aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject : de aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject;
c) een nieuw beperkt bodemsaneringsproject : de motivatie waarom een nieuw beperkt bodemsaneringsproject wordt opgesteld;
4° als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 4.3.2, § 2bis, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r-screeningnota moet worden opgesteld: een project-m.e.r.-screeningnota waarin voor de voormelde voorgenomen activiteiten wordt aangegeven of er aanzienlijke effecten voor mens en milieu te verwachten zijn;
5° een overzicht van de verontreinigingstoestand en andere randvoorwaarden :
a) de resultaten van de relevante oriënterende en beschrijvende bodemonderzoeken, beschrijvende bodemonderzoeken of waterbodemonderzoeken die in voorkomend geval geactualiseerd werden;
b) de resultaten van de andere maatregelen, vermeld in hoofdstuk VI van Titel III van het Bodemdecreet, die in voorkomend geval genomen werden, voor zover die een impact hebben op het beperkt bodemsaneringsproject;
c) de resultaten van de pilootproeven die in voorkomend geval werden uitgevoerd;
6° de volgende informatie over de behandeling van de bodemverontreiniging en de eventuele nazorg :
a) wat de technische mogelijkheden betreft om de bodemverontreiniging te behandelen :
1) de verschillende relevante technische mogelijkheden om de bodemverontreiniging te behandelen en de resultaten van de eventueel uitgevoerde onderzoeken naar de haalbaarheid van die technische mogelijkheden;
2) een raming van de kostprijs van die technische mogelijkheden;
3) een aanduiding van de impact van die technische mogelijkheden op het leefmilieu en van de resultaten waartoe ze zullen leiden, rekening houdend met de bepalingen van artikel 10 of 21 van het Bodemdecreet en met de eventuele beperkingen die ze zullen meebrengen bij het toekomstig gebruik van de verontreinigde gronden;
4) een afweging van de in overweging genomen relevante technische mogelijkheden om de beste beschikbare techniek voor te stellen overeenkomstig artikel 48;
```

### flemish-vlarebo-2007 p-81a9c9b89244205e13290fee (context by lk-06b860d6-cff6-4f8e-898b-0812d82b5209)

```text
§ 2. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype IV of V worden ingedeeld, maar die feitelijk voor bewoning worden gebruikt, worden beoordeeld alsof ze in bestemmingstype III ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-2e8d4ae2265ea56b3723060d (cited by lk-06b860d6-cff6-4f8e-898b-0812d82b5209)

```text
§ 3. gronden die op basis van de artikel 2, 3 of 4 onder bestemmingstype V worden ingedeeld, maar die feitelijk voor recreatie worden gebruikt, moeten worden beoordeeld alsof ze in bestemmingstype IV ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-5b6c4c4874283773c85656ff (context by lk-06b860d6-cff6-4f8e-898b-0812d82b5209)

```text
Bijlage VII. Uitloogbaarheidswaarden voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik of in vormvast product
De uitloogbaarheidswaarden voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik of in vormvast product, vermeld in artikel 168, §2, 2°, van het VLAREBO-besluit van 14 december 2007, zijn aangegeven in de onderstaande tabel.
vast deel van de aarde (1)
(mg/kg droge stof)
ZWARE METALEN EN METALLOÏDEN
arseen
0,3
cadmium
0,02
chroom
0,1
koper
0,6
kwik
0,003
lood
0,3
nikkel
0,2
zink
```

### flemish-vlarebo-2007 p-682a9e55e9049414fa092eea (cited by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887)

```text
140
140
300
(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de bodemsaneringsnormen rekening te kunnen houden met de kenmerken van de bodem, worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster. Dat gebeurt op basis van de volgende formules:
Voor arseen voor bestemmingstype I en II: BSN (x) = 19,82 + 38,18 * log(x)
Voor cadmium voor bestemmingstype I en II: BSN (z) = 2*10(-0,17*(5-z))
Voor koper voor bestemmingstype I en II: BSN (x, y, z) = 0,67082* ((38,8 + 3,5 * z) * x + (22,1 + 23,5*z)* y)0,77
Voor koper voor bestemmingstype III:BSN (x, y, z) = 0,84115* ((38,8 + 3,5*z)* x + (22,1 + 23,5* z)* y)0,81
Voor zink voor bestemmingstype I, II en III: BSN (x, y, z) = 0,164714* ((38,8 + 3,5*z) * x + (22,1 + 23,5 * z) * y)1,13
waarbij:
- BSN(x): bodemsaneringsnorm bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(z): bodemsaneringsnorm met een pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- BSN(x,y,z): bodemsaneringsnorm bij een gehalte aan klei van x %, gehalte aan organisch materiaal van y % en met pH-KCl van z, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: het gehalte aan klei in het monster in %;
- y: het gehalte aan organisch materiaal in het monster in %;
- z: de pH-KCl van het monster.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1° Het gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gehalte aan organisch materiaal ligt tussen 1 % en 10 %;
3° De pH-KCl ligt tussen 4 en 7.
```

### flemish-vlarebo-2007 p-1c5868c4e981ff95882954dd (cited by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887)

```text
Als het gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
Als de pH-KCl lager is dan 4, dan wordt gerekend met een veronderstelde pH-KCl van 4. Is de pH-KCl hoger dan 7, dan wordt gerekend met een veronderstelde pH-KCl van 7.
Als de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype I, II of III na omrekening naar het gehalte aan klei, organisch materiaal en pH-KCl in het te toetsen monster hoger is dan de bodemsaneringsnorm voor het vaste deel van de aarde voor bestemmingstype IV wordt de omgerekende bodemsaneringsnorm gelijkgesteld met de bodemsaneringsnorm voor het vaste deel van de aard voor bestemmingstype IV.
(2) Chroom is genormeerd op basis van drie-waardig chroom. Als er aanwijzingen zijn dat chroom in de vorm van zes-waardig chroom in de bodem aanwezig is, kunnen deze getallen niet meer worden gebruikt en moet een afzonderlijke risico-evaluatie worden uitgevoerd.
(3) Om bij het toetsen van de gemeten concentraties van monocyclische aromatische koolwaterstoffen, gechloreerde koolwaterstoffen, trimethylbenzenen, en de overige organische verbindingen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gehalte aan organisch materiaal in het te toetsen monster. Met uitzondering van benzeen in bestemmingstype I, II, III en IV gebeurt dat op basis van de formule:
BSN (y) = BSN (t) * y/2
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
- BSN(t): bodemsaneringsnorm, vermeld in de tabel;
- y: gehalte aan organisch materiaal in het monster in %.
De formule mag alleen worden gehanteerd op voorwaarde dat het gehalte aan organisch materiaal ligt tussen 1% en 10 %. Als het gehalte aan organisch materiaal lager is dan 1 %, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(4) Voor de isomeren van dichloorbenzeen moet aan de volgende aanvullende voorwaarde voldaan zijn:
1,2-dichloorbenzeen/bodemsaneringsnorm (1,2) + 1,3-dichloorbenzeen/bodemsaneringsnorm (1,3) ? 1
Waarbij 1,2-dichloorbenzeen, respectievelijk 1,3-dichloorbenzeen gelezen moet worden als de gemeten concentratie 1,2-dichloorbenzeen, respectievelijk de gemeten concentratie 1,3-dichloorbenzeen en bodemsaneringsnorm (1,2), respectievelijk bodemsaneringsnorm (1,3) als de bodemsaneringsnorm voor 1,2-dichloorbenzeen respectievelijk 1,3-dichloorbenzeen die behoort bij het relevante bodembestemmingstype.
(5) De bodemsaneringsnormen voor trichloorbenzeen en tetrachloorbenzeen gelden telkens voor de som van de isomeren.
(6) Om bij het toetsen van de concentraties van carcinogene gechloreerde koolwaterstoffen in het vaste deel van de aarde aan de bodemsaneringsnormen met de kenmerken van de bodem rekening te kunnen houden, worden de bodemsaneringsnormen omgerekend naar het gemeten gehalte aan organisch materiaal in het te toetsen monster. Dat gebeurt op basis van de formule:
BSN (y) = BSN (t) * (A + B* y)
Waarbij:
- BSN(y): bodemsaneringsnorm bij een gehalte aan organisch materiaal van y %;
```

### flemish-vlarebo-2007 p-f4e08f15c54d44f912507579 (context by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887)

```text
- BSN (t): bodemsaneringsnorm, vermeld in de tabel
- y: gehalte aan organisch materiaal in het monster in %
De coëfficiënten A en B kunnen afgelezen worden uit de volgende tabel:
Bestemmingstype
I
II
III
IV
V
A
B
A
B
A
B
A
B
A
B
1,2-dichloorethaan
```

### flemish-vlarebo-2007 p-a58eaf83f851334e519971a3 (context by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887)

```text
25
3000
Octaan (3)
75
75
90
90
90
600
Minerale olie (3)
1000
1000
1000
1500
1500
500
Methyltertiairbutylether (10)
2
2
9
```

### flemish-vlarebo-2007 p-275a7ab8bc2dc879000dafe7 (context by lk-0718b226-107b-485b-a718-037c97c30338)

```text
Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-vlarebo-2007 p-b2fec9a6ae9ef50980dfefdd (cited by lk-0718b226-107b-485b-a718-037c97c30338)

```text
Het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, met uitzondering van artikel 176, § 2, en dit besluit treden in werking op 1 juni 2008.
```

### flemish-vlarebo-2007 p-274654b9aaab19d3017fdebb (context by lk-0718b226-107b-485b-a718-037c97c30338)

```text
De Minister, bevoegd voor het Leefmilieu en het Waterbeleid, is belast met de uitvoering van dit besluit.
```

### flemish-vlarebo-2007 p-de52515231a2a62347fb428d (context by lk-18e631d4-791e-4081-9143-7d2a66717cab)

```text
Het bodemsaneringsproject is onontvankelijk als de kennisgeving van het bodemsaneringsproject niet conform de bepalingen van artikel 77 is.
Het bodemsaneringsproject is onvolledig als het bodemsaneringsproject niet minstens de gegevens, vermeld in artikel 78, bevat.
```

### flemish-vlarebo-2007 p-d25cd3f70b4dbbe9a3fa3f21 (cited by lk-18e631d4-791e-4081-9143-7d2a66717cab)

```text
De kennisgevingsverplichting, vermeld in artikel 81, geldt niet ten aanzien van de eigenaars en gebruikers waarvan het gedagtekende en ondertekende akkoord of de gedagtekende en ondertekende bezwaren of opmerkingen opgenomen zijn in het bodemsaneringsproject.
```

### flemish-vlarebo-2007 p-3bb27925108229a86fb609af (context by lk-18e631d4-791e-4081-9143-7d2a66717cab)

```text
De OVAM onderzoekt de ontvankelijkheid en de volledigheid van het beperkt bodemsaneringsproject. Als de OVAM van oordeel is dat het beperkt bodemsaneringsproject onontvankelijk of onvolledig is, deelt ze die beslissing aan de opdrachtgever van het beperkt bodemsaneringsproject mee binnen een termijn van dertig dagen na ontvangst van het beperkt bodemsaneringsproject en het schriftelijk akkoord van de eigenaars en gebruikers van de gronden waarop bodemsaneringswerken zullen plaatsvinden die noodzakelijk zijn om het beperkt bodemsaneringsproject uit te voeren.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (context by lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9)

```text
De melding van sluiting van een risico-inrichting, vermeld in artikel 122, § 3, van het Bodemdecreet, moet bij brief worden gericht aan de OVAM.
De melding moet gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting. Het model van dat meldingsformulier wordt vastgesteld bij besluit van de minister en voorziet in ieder geval in de opvraging van de volgende gegevens :
1° de gegevens van de exploitant;
2° de gegevens van de persoon die de melding doet;
3° de identificatie van de grond waar de risico-inrichting gevestigd was;
4° de verwijzing naar het verslag van het laatst uitgevoerde oriënterend bodemonderzoek of oriënterend en beschrijvend bodemonderzoek;
5° de datum van de sluiting of voorgenomen sluiting van de risico-inrichting;
6° gegevens op basis waarvan kan worden bepaald of krachtens het Bodemdecreet voor de sluiting van de risico-inrichting geen nieuw oriënterend bodemonderzoek moet worden uitgevoerd;
7° het bewijs van lastgeving als de exploitant niet de melding doet.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (cited by lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (context by lk-5c3eb7bc-d2bb-42f8-ba4f-0ec6f216e7a9)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-soil-decree-2006 p-13e51997d1c93dcd4f24d7c6 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 5. De exploitant, vermeld in § 2, is niet verplicht om op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg in te gaan, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij de grond in exploitatie heeft genomen. Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
In afwijking van het eerste lid is de exploitant, vermeld in § 2, alsnog verplicht in te gaan op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie had.
De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag van de vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering en de eventuele nazorg uit te voeren. De Vlaamse Regering kan een termijn vaststellen waarbinnen de aanvraag tot vrijstelling, op straffe van onontvankelijkheid, bij de OVAM moet worden ingediend.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-ee692fe745af6021a41f48ef (cited by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan.
In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan.
```

### flemish-soil-decree-2006 p-77e160a1c0cd4549bcb8e9b6 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 2. Binnen een termijn van negentig dagen na de verzendingsdatum van de kennisgeving van het ontvankelijk beroep doet de Vlaamse Regering uitspraak over het beroep. De beslissing wordt binnen tien dagen na de datum ervan ter kennis gebracht van alle personen en overheidsorganen die in kennis werden gesteld van het ontvankelijke beroep.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-aeb9447882a808f53b660a05 (context by lk-bade3536-61e5-46c2-adce-1a0866dab9c0)

```text
§ 4. Als de OVAM op basis van het oriënterend bodemonderzoek van oordeel is dat er duidelijke aanwijzingen zijn dat de risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, of door een ernstige nieuwe of historische bodemverontreiniging, maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren.
Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek van oordeel is dat de nieuwe bodemverontreiniging de bodemsaneringsnormen overschrijdt of dat er sprake is van een ernstige nieuwe of historische bodemverontreiniging, maant ze de exploitant, vermeld in § 2, binnen een termijn van zestig dagen na ontvangst van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek aan om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
Op verzoek van de OVAM stelt de exploitant financiële zekerheden tot waarborg van de uitvoering van zijn verplichtingen, vermeld in het eerste en tweede lid. De Vlaamse Regering bepaalt de wijze waarop die financiële zekerheden worden gesteld.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
```

### flemish-soil-decree-2006 p-12efa0a57e1be1d0aa94dcab (context by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan elke belanghebbende tegen de beslissingen van de OVAM, vermeld in artikel 58, § 1, en de beslissingen van de OVAM, genomen krachtens artikel 59, bij de Vlaamse Regering een beroep indienen overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-a4e58a1ec9e4c885bd802b7e (cited by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Als de OVAM tijdens de uitvoering van de bodemsaneringswerken op basis van eigen bevindingen of op basis van een verslag van de bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, van oordeel is dat de maatregelen ter behandeling van de bodemverontreiniging, vermeld in het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject, niet of in onvoldoende mate leiden tot de resultaten vastgelegd in het conformiteitsattest, kan ze de verplichting opleggen om binnen een welbepaalde termijn een voorstel tot kleine of grote wijziging of aanvulling van het conformverklaard bodemsaneringsproject of conformverklaard beperkt bodemsaneringsproject op te stellen en bij de OVAM in te dienen.
In voorkomend geval kan de OVAM de verplichting opleggen om binnen een welbepaalde termijn een nieuw bodemsaneringsproject of nieuw beperkt bodemsaneringsproject op te stellen en aan de OVAM te bezorgen.
```

### flemish-soil-decree-2006 p-83d5f8b683a96fb93e7be36d (context by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in artikelen 63 en 64, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-afbbbca6a379b2bcccfa9445 (context by lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58)

```text
§ 6. Artikel 105, § 3, en artikel 110, § 3, zijn van overeenkomstige toepassing op de vrijstelling van de saneringsplicht in de procedure van versnelde overdracht.
```

### flemish-soil-decree-2006 p-7e9c803f27d5726fe378b9f5 (cited by lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58)

```text
In geval van een vrijstelling van de onderzoeksplicht, vermeld in artikel 31, § 1, kan de OVAM beslissen om ambtshalve een oriënterend bodemonderzoek uit te voeren of de grond op te nemen in een site met het oog op de uitvoering van een siteonderzoek.
De vrijstelling van de bodemonderzoeksverplichting, vermeld in artikel 31, §1 en §2, die de eigenaar of de verwerver krachtens artikel 31, §3 of §4, heeft verkregen, vervalt van rechtswege voor de betrokken eigenaar of verwerver bij vast- stelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken eigenaar of verwerver van rechtswege de verplichting om het oriënterend bodemonderzoek uit te voeren binnen de door OVAM bepaalde termijn.
```

### flemish-soil-decree-2006 p-b3e0cb660bbb4244bdd9bebc (context by lk-fea057ef-38ce-496b-a0c0-cc80d62e9a58)

```text
De OVAM kan beslissen om ambtshalve een beschrijvend bodemonderzoek, bodemsanering of de andere maatregelen, vermeld in afdelingen III en VI van hoofdstuk VI, uit te voeren, als de exploitant, gebruiker en eigenaar van de gronden waar de bodemverontreiniging tot stand kwam niet gehouden is om een beschrijvend bodemonderzoek of bodemsanering uit te voeren krachtens de bepalingen van artikel 12 of 23, artikel 105 of 110, of artikel 133. Als de eigenaar krachtens de voormelde bepalingen voor een deel van de bodemverontreiniging van de saneringsplicht vrijgesteld is, kan de OVAM beslissen om voor dat deel van de bodemverontreiniging ambtshalve een beschrijvend bodemonderzoek, bodemsanering of de andere maatregelen, vermeld in titel III, hoofdstuk VI, afdeling III en VI, uit te voeren.Vooraleer de beslissing te nemen om de bodemsanering voor de betreffende bodemverontreiniging ambtshalve uit te voeren, kan de OVAM op basis van het verslag van het beschrijvend bodemonderzoek de persoon die de betreffende bodemverontreiniging heeft veroorzaakt of de rechtsopvolgers van die persoon, aanmanen om de bodemsanering of de andere maatregelen, vermeld in afdeling III en VI van hoofdstuk VI, uit te voeren binnen de door haar bepaalde termijn. Alle belanghebbenden kunnen tegen de aanmaning van de OVAM beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
Als een grond die het voorwerp uitmaakt van een ambtshalve bodemsanering, door de OVAM in de periode tussen de beslissing tot ambtshalve uitvoering van het beschrijvend bodemonderzoek of de bodemsanering en de aflevering van de eindverklaring voor de ambtshalve bodemsanering in het kader van een voorlopig of definitief vast- gesteld ruimtelijk uitvoeringsplan of bijzonder plan van aanleg een bestemming krijgt waardoor met toepassing van artikel 10, § 2, of artikel 21, § 1, een aangepast saneringsdoel op de bodemsanering van toepassing wordt, worden de eventuele meerkosten van de ambtshalve uitvoering van de bodemsanering vanwege de toepassing van het aan- gepaste saneringsdoel ge(pre)financierd door de persoon die eigenaar is van die grond op het moment van de definitieve vaststelling van het ruimtelijk uitvoeringsplan of het bijzonder plan van aanleg.
De vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren die de exploitant, gebruiker, eigenaar of de verwerver krachtens de bepalingen van het Bodemdecreet heeft verkregen, vervalt van rechtswege voor de betrokken exploitant, gebruiker, eigenaar of verwerver bij vaststelling conform artikel 172 dat hij geen gevolg geeft aan het bevel van de OVAM, vermeld in artikel 171. In dat geval heeft de betrokken exploitant, gebruiker, eigenaar of verwerver van rechtswege de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren binnen de door de OVAM bepaalde termijn.
```

