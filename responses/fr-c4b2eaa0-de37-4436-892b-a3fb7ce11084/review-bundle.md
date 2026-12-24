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
  "seconds": 11.5,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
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

## lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a

- inputSha256: `303310581aaeb4f7b14aaa1631755abdbfbc69cdc713f6dfe8a7e138ee9a4744`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ab2558b6b1938b7455993fdc (context), flemish-vlarebo-2007/p-77998c50b6b7b940c7ccf92c (cited), flemish-vlarebo-2007/p-e6ba0f57b52d11631920c9c5 (context), flemish-soil-decree-2006/p-60b98cefc002b168be51130b (cited), flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (cited), flemish-soil-decree-2006/p-9ac023e6425904203235d8f3 (context), flemish-soil-decree-2006/p-406a0ecbb067e42a2119058e (cited), flemish-soil-decree-2006/p-ef0a1ff512405e9cbd4fc1c5 (cited), flemish-soil-decree-2006/p-50367b1c1969f5df9732e841 (context), flemish-soil-decree-2006/p-653956a194dfd0d17bd96fe9 (context), flemish-soil-decree-2006/p-d96ad39b76af3009d5e3c281 (context), flemish-vlarebo-2007/p-3f20b21dea9a08b99e90694a (context), flemish-vlarebo-2007/p-3b651ae05f059a743c466d68 (cited), flemish-vlarebo-2007/p-65e8bf9e35721e3e66d14632 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a","kind":"deadline","title":"Soil Decree arts. 105 and 110 with VLAREBO art. 143: a transferor of risk land (or the mandatary) who seeks exemption from the descriptive soil investigation and the transfer requirements sends a reasoned position to OVAM; a request based on grounds 2° or 3° must be filed before the transfer, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-77998c50b6b7b940c7ccf92c","versionId":"1356523","versionStart":"2019-04-01","quote":"De overdrager of in voorkomend geval de gemandateerde bezorgt zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet aan de OVAM."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-57b7c3e74700a3ce3dc6c76c","versionId":"1511877","versionStart":"2024-07-20","quote":"§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-ef0a1ff512405e9cbd4fc1c5","versionId":"1510479","versionStart":"2024-07-20","quote":"§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 109 heeft plaatsgevonden."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-60b98cefc002b168be51130b","versionId":"1511877","versionStart":"2024-07-20","quote":"In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-406a0ecbb067e42a2119058e","versionId":"1510479","versionStart":"2024-07-20","quote":"In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-3b651ae05f059a743c466d68","versionId":"1106201","versionStart":"2008-06-01","quote":"De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is."}],"actor":{"text":"The transferor of risk land or, where applicable, the mandatary (gemandateerde) under the transfer rules of the Soil Decree (art. 104 for new soil contamination, art. 109 for historical soil contamination).","evidenceIds":["e1"]},"action":{"text":"Sends its reasoned position seeking exemption from the remediation duty under art. 105, § 1, or art. 110, § 1, of the Soil Decree to OVAM (VLAREBO art. 143, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"The exemption is granted only if OVAM, on the basis of the land file or of the reasoned position, finds one of the grounds of art. 105, § 1, or art. 110, § 1, met: 1° the contamination did not arise on the land to be transferred; 2° a transferor who is user meets the cumulative conditions of art. 12, § 1 (new) or art. 23, § 1 (historical); 3° a transferor who is owner meets the cumulative conditions of art. 12, § 2 (new) or art. 23, § 2 (historical). Ground 1° is held in lk-3e3d3584-9640-4857-83b6-8f016afb774a (art. 105) and lk-788cd132-6f44-4478-8b49-37ef823d5212 (art. 110); arts. 12 and 23 are not restated here.","evidenceIds":["e1"]},{"text":"VLAREBO art. 144: the risk land can be transferred once OVAM has communicated its decision that a ground is met and that the derogation of art. 105, § 2, or art. 110, § 2, does not apply (held in lk-cb0eb8a2-1c80-42ff-b3c4-f18f7c35c55c).","evidenceIds":["e6"]}],"exceptions":[{"text":"Derogation (art. 105, § 2; art. 110, § 2): the transferor must still carry out the descriptive soil investigation or meet the requirements of art. 104, § 2 / art. 109, § 2, if OVAM shows that a legal predecessor of the transferor caused the contamination, or that it arose while a legal predecessor operated, used or owned the land.","evidenceIds":["e4","e5"]}],"timing":[{"text":"For grounds 2° and 3° (user or owner meeting the art. 12 or art. 23 conditions), the reasoned request must be filed with OVAM before the transfer under art. 104 or art. 109 has taken place, on pain of inadmissibility (art. 105, § 3; art. 110, § 3, versions in force from 20 July 2024). Paragraph 3 names only grounds 2° and 3°; no submission deadline for ground 1° was found in arts. 105, 110 or VLAREBO art. 143.","evidenceIds":["e2","e3"]},{"text":"OVAM's 60-day decision period after receipt is a separate rule, held in lk-d834a168-e8cb-4c59-ab7e-915d883c3dc0.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen texts: VLAREBO art. 143 (version 1356523, in force since 1 April 2019, no later or future version archived) and art. 144 (version 1106201, since 1 June 2008); Soil Decree art. 105 (version 1511877) and art. 110 (version 1510479), both in force since 20 July 2024, with no future version archived. The Flemish government decree of 16 October 2026 amends other VLAREBO articles (62, 135, 137, 155, 157/1, 157/2, 211, 212) but not arts. 143 or 144.","Arts. 12, 23, 104 and 109 of the Soil Decree (the user's and owner's conditions and the transfer duties themselves) were not restated here; which land is risk land follows from VLAREBO Annex I and the Soil Decree definitions, not from this record. Whether an appeal lies against OVAM's exemption decision was not established: art. 153 of the Soil Decree opens an appeal only where the decree provides one, and none was found in arts. 105 or 110.","LR5 improvement 2026-12-16: split from lk-2d8eff9d-01e9-4013-a9d5-ee188afdd761, which two blind Opus initial reviews (run-lr5-opus-w17-94d8-a and -b, package lp-94d8c09921bee817b97aabad) found joined independently amendable rules with different actors; this record holds one of them (the transferor's submission and its pre-transfer deadline; art. 105, § 3, and art. 110, § 3, of the Soil Decree now lead the timing). Quotations re-checked against the archived texts; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-2d8eff9d-01e9-4013-a9d5-ee188afdd761","evidenceIds":["e1"],"note":"Atomic successor: the transferor's reasoned position and the pre-transfer inadmissibility deadline."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-20","evidenceIds":["e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 105, Art. 110, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

## lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc

- inputSha256: `3891fedcb7e5b221afdaa56d482e5c1f48408bee708795075bec33f7336ebfd3`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-31a7c23e2c6b78c388223247 (cited), flemish-vlarebo-2007/p-947aa2e237806c240ebe27e1 (cited), flemish-vlarebo-2007/p-6f9e2d6cd038742a69808c0e (context), flemish-vlarebo-2007/p-f827bd794bd26d7d207b97fa (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc","kind":"exception","title":"VLAREBO art. 167: use of soil materials within a delimited zone for on-site use","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-947aa2e237806c240ebe27e1","versionId":"1356538","versionStart":"2019-04-01","quote":"In afwijking van artikel 161 en 162 kunnen bodemmaterialen binnen een zone voor gebruik ter plaatse gebruikt worden conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een zone voor gebruik ter plaatse wordt op voorstel van de OVAM vastgesteld door de minister."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"Een zone voor gebruik ter plaatse wordt afgebakend conform een code van goede praktijk. De code van goede praktijk om een zone af te bakenen voor gebruik ter plaatse, wordt op voorstel van de OVAM vastgesteld door de minister."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"Een zone voor gebruik ter plaatse kan worden afgebakend voor :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"1° de aanleg of het herstel van nutsleidingen;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"2° het herstel van oevers en dijkprofielen;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"3° het gebruik van uitgegraven teelaarde in vergunde ontginningen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"4° het herstel van stranden en duinen na noodweer;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-31a7c23e2c6b78c388223247","versionId":"1356537","versionStart":"2019-04-01","quote":"5° archeologisch onderzoek."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;"}],"actor":{"text":"Person using soil materials within a zone for on-site use delimited under VLAREBO art. 166","evidenceIds":["e1","e2"]},"action":{"text":"May use the soil materials within that zone according to the ministerial code of good practice for use within a zone for on-site use, by derogation from articles 161 and 162 only.","evidenceIds":["e1"]},"conditions":[{"text":"The soil materials are put back at the same place: a zone for on-site use is the zone in which the soil materials are put back at the same place (art. 158, 13°).","evidenceIds":["e9"]},{"text":"The zone is delimited in accordance with the ministerial code of good practice for delimiting a zone for on-site use (art. 166, first paragraph).","evidenceIds":["e2"]},{"text":"The zone is delimited for one of the five purposes listed in art. 166, second paragraph: laying or repairing utility lines; repairing banks and dyke profiles; using excavated topsoil in permitted extraction sites; restoring beaches and dunes after storms; archaeological research.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"The use within the zone follows the ministerial code of good practice for the use of soil materials within a zone for on-site use (art. 167).","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex versions 1356538 (art. 167), 1356537 (art. 166) and 1494947 (art. 158), each in force without an archived end date. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-16: added the conditions of art. 158, 13° and art. 166 (zone delimited under the ministerial code of good practice, for one of the five listed purposes, materials put back at the same place). Backfilling on an ordinary building site outside those purposes is not covered and stays under arts. 161 and 162.","LR5 improvement 2026-12-16: the derogation concerns arts. 161 and 162 only. The ban on mixing batches of excavated soil in art. 160 is not derogated (see lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33); the exemption from the technical report, earth-moving permit and soil management report for re-use within the zone is a separate rule in art. 173, first paragraph, 3° (see lk-3b97731e-7026-40a6-a1c5-6492fec690fe).","LR5 improvement 2026-12-16: both ministerial codes of good practice (delimiting the zone; use within the zone) are not archived; their content stays unknown. The decree of 16 October 2026 amending VLAREBO (archived) does not change arts. 158, 166 or 167."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e9"],"note":"Start of the archived Codex Vlaanderen version of Art. 158, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-26249996-b7de-404a-a71f-3aff632d0127

- inputSha256: `5bc81e8fdea8ac2a6fabf82f4e081d5c6bee66f3221a65cf768c9215fb13644b`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-682a9e55e9049414fa092eea (cited), flemish-vlarebo-2007/p-1c5868c4e981ff95882954dd (cited), flemish-vlarebo-2007/p-f4e08f15c54d44f912507579 (context), flemish-vlarebo-2007/p-a58eaf83f851334e519971a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26249996-b7de-404a-a71f-3aff632d0127","kind":"threshold","title":"VLAREBO Annex IV footnote (1): bounds for clay, organic material and pH-KCl in the heavy-metal normalisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Als het gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Als het gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1c5868c4e981ff95882954dd","versionId":"1356702","versionStart":"2019-04-01","quote":"Als de pH-KCl lager is dan 4, dan wordt gerekend met een veronderstelde pH-KCl van 4. Is de pH-KCl hoger dan 7, dan wordt gerekend met een veronderstelde pH-KCl van 7."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de bodemsaneringsnormen rekening te kunnen houden met de kenmerken van de bodem, worden de bodemsaneringsnormen voor bestemmingstype I en II voor arseen, cadmium, koper en zink en voor bestemmingstype III voor koper en zink omgerekend naar de gehaltes aan klei, organisch materiaal en pH-KCl van het te toetsen monster."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"Voor arseen voor bestemmingstype I en II: BSN (x) = 19,82 + 38,18 * log(x)"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"Voor cadmium voor bestemmingstype I en II: BSN (z) = 2*10(-0,17*(5-z))"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"1° Het gehalte aan klei ligt tussen 2 % en 50 %;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"2° Het gehalte aan organisch materiaal ligt tussen 1 % en 10 %;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-682a9e55e9049414fa092eea","versionId":"1356702","versionStart":"2019-04-01","quote":"3° De pH-KCl ligt tussen 4 en 7."}],"actor":{"text":"Person testing concentrations of arsenic, cadmium, copper or zinc in the solid part of the earth against the Annex IV soil-remediation standards converted under footnote (1)","evidenceIds":["e4"]},"action":{"text":"Where a measured clay content, organic-material content or pH-KCl used in the substance's footnote (1) formula lies outside the range within which the formulas may be applied, calculate with the nearest bound as the assumed value.","evidenceIds":["e1","e2","e3","e7","e8","e9","e10"]},"conditions":[{"text":"Only the footnote (1) conversion of the soil-remediation standards for the solid part of the earth: arsenic, cadmium, copper and zinc for destination types I and II, and copper and zinc for destination type III.","evidenceIds":["e4"]},{"text":"Each bound applies only to the variables the substance's formula uses: the arsenic formula uses only the clay content (x); the cadmium formula uses only pH-KCl (z); the copper and zinc formulas use clay (x), organic material (y) and pH-KCl (z).","evidenceIds":["e5","e6","e4"]},{"text":"The formulas may only be applied with clay between 2 % and 50 %, organic material between 1 % and 10 % and pH-KCl between 4 and 7; outside those ranges the bound is used as the assumed value.","evidenceIds":["e7","e8","e9","e10","e1","e2","e3"]}],"quantities":[{"text":"Clay 2–50%; organic material 1–10%; pH-KCl 4–7.","evidenceIds":["e1","e2","e3"]}],"limitations":["Draft from archived Codex version 1356702 (Annex IV, in force since 2019-04-01, no archived end or later version). Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","LR5 improvement 2026-12-16: moved the footnote (1) scope (substances, destination types, solid part of the earth) and the per-formula variables into conditions with evidence from the footnote passage p-682a9e55e9049414fa092eea; replaced the generic actor and the earlier unevidenced scope warning.","LR5 improvement 2026-12-16: related rules in the same footnote and annex are separate records: the cap of a converted type I-III standard at the type IV standard (lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887) and the separate organic-material conversion with the same 1-10 % bound for organic compounds under footnote (3) (lk-99f63570-eacb-4525-9870-9cabffbacdc7). The copper and zinc formulas are cited by reference here and not restated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-27af584e-ac27-4067-a6c5-e80f36b567c4

- inputSha256: `c09dd9ba6f79fe7c5c100d7b34bff41b63d5d3e296c0f1333e09aed4a5e5e418`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bee403bc1bb6854c1a898cbb (context), flemish-vlarebo-2007/p-96db510fbfaabf50b91eee0d (cited), flemish-vlarebo-2007/p-569fa870cbebbebfc30f7749 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27af584e-ac27-4067-a6c5-e80f36b567c4","kind":"deadline","title":"VLAREBO: limited project modification deadline","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-96db510fbfaabf50b91eee0d","versionId":"1106153","versionStart":"2008-06-01","quote":"§ 2. De OVAM stelt de opdrachtgever van het beperkt bodemsaneringsproject in kennis van de beslissing over het opleggen van aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-96db510fbfaabf50b91eee0d","versionId":"1106153","versionStart":"2008-06-01","quote":"Als de OVAM wijzigingen aan of aanvullingen op het beperkt bodemsaneringsproject oplegt, bepaalt ze de termijn waarbinnen het aangepaste beperkt bodemsaneringsproject aan haar moet worden bezorgd. Het aangepast beperkt bodemsaneringsproject wordt aan de OVAM bezorgd op dezelfde wijze als vermeld in artikel 90."}],"actor":{"text":"OVAM and commissioning party of limited remediation project","evidenceIds":["e1","e2"]},"action":{"text":"OVAM notifies the commissioning party of ordered additions or amendments and sets a deadline for submitting the amended project by the article 90 procedure.","evidenceIds":["e1","e2"]},"limitations":["Unreviewed research from archived Codex version 1106153. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 96, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b816006-73e9-4802-992d-abeedc16bb2f

- inputSha256: `4e27bcecff2ad3b641e6268a191d0c8d4f57f2753e45be5416f6bfa3bb8a31a5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c21b9303488b3b4e7943c64 (context), flemish-vlarebo-2007/p-d4d36ee8808c791007c86619 (cited), flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b816006-73e9-4802-992d-abeedc16bb2f","kind":"exception","title":"VLAREBO Annex IV: permitted quarry destination classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d36ee8808c791007c86619","versionId":"1356702","versionStart":"2019-04-01","quote":"Art. 4/1. In afwijking van artikel 2 en 4 worden de groeven, graverijen, uitgravingen en andere putten, vergund volgens rubriek 60 van bijlage 1 van Vlarem II, die liggen in bestemmingstype I of II volledig in bestemmingstype III ingedeeld, tenzij ze liggen in waterwingebieden en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones."}],"actor":{"text":"Person classifying a quarry, excavation or other pit permitted under VLAREM II rubric 60","evidenceIds":["e1"]},"action":{"text":"Classify sites in destination types I or II fully as destination type III by derogation from articles 2 and 4.","evidenceIds":["e1"]},"exceptions":[{"text":"Does not apply in groundwater abstraction areas and protection zones types I, II and III designated under the specified 27 March 1985 decree.","evidenceIds":["e1"]}],"limitations":["Draft from archived Codex version 1356702. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2b850880-32d2-48ec-812e-0a06536b7ed0

- inputSha256: `3cbc32278dc8d7f2d54269c2367380b01242834fdb11cdac730f46870409d0c7`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-45d9d12c95c41ef1527833bd (context), flemish-vlarebo-2007/p-f582f247c47f0d254b0b3104 (cited), flemish-vlarebo-2007/p-52d56824866ccca2538ae2bf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b850880-32d2-48ec-812e-0a06536b7ed0","kind":"financial","title":"VLAREBO: PFAS descriptive investigation cofinancing rates","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-f582f247c47f0d254b0b3104","versionId":"1520644","versionStart":"2025-02-01","quote":"Het percentage van de cofinanciering voor kosten als vermeld in artikel 54/15/4 is als volgt:"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-f582f247c47f0d254b0b3104","versionId":"1520644","versionStart":"2025-02-01","quote":"1° voor ondernemingen: 35%;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-f582f247c47f0d254b0b3104","versionId":"1520644","versionStart":"2025-02-01","quote":"2° voor niet-ondernemingen andere dan natuurlijke personen: 50%;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-f582f247c47f0d254b0b3104","versionId":"1520644","versionStart":"2025-02-01","quote":"3° voor niet-ondernemingen natuurlijke personen: 95%. In elk geval bedraagt de eigen bijdrage maximaal 500 euro."}],"actor":{"text":"Eligible applicants for costs under article 54/15/4","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Apply the specified cofinancing percentages by applicant type.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"35% enterprises; 50% non-enterprises other than natural persons; 95% non-enterprise natural persons, for whom own contribution is capped at EUR 500.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Codex version 1520644. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-02-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 54/15/5, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7

- inputSha256: `103f45629d51145f6cb9368d8166c487ac12a0bb4558997598c98ea30f2774ca`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-987cf6eaa684f45738283d65 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (cited), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (context), flemish-soil-decree-2006/p-aeb9447882a808f53b660a05 (cited), flemish-soil-decree-2006/p-13e51997d1c93dcd4f24d7c6 (cited), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-00f837685556155237967b0f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7","kind":"deadline","title":"VLAREBO art. 152/1 with Soil Decree art. 122, § 5: an operator who received OVAM's summons after closing a risk installation and seeks exemption must send its reasoned position to OVAM by letter within 90 days of receipt of the summons, on pain of forfeiture","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a37bd0d900424041353bf417","versionId":"1356528","versionStart":"2019-04-01","quote":"De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"De exploitant, vermeld in § 2, is niet verplicht om op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg in te gaan, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij de grond in exploitatie heeft genomen."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid is de exploitant, vermeld in § 2, alsnog verplicht in te gaan op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie had."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-13e51997d1c93dcd4f24d7c6","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan een termijn vaststellen waarbinnen de aanvraag tot vrijstelling, op straffe van onontvankelijkheid, bij de OVAM moet worden ingediend."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-aeb9447882a808f53b660a05","versionId":"1319827","versionStart":"2017-07-17","versionEnd":"2999-12-31","quote":"maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren."}],"actor":{"text":"The operator (exploitant) of a closed risk installation who received an OVAM summons under art. 122, § 4, of the Soil Decree.","evidenceIds":["e1","e6"]},"action":{"text":"Sends (betekent) its reasoned position seeking exemption from the remediation duty under art. 122, § 5, of the Soil Decree to OVAM by letter.","evidenceIds":["e1"]},"conditions":[{"text":"Exemption is granted only if OVAM, on the basis of the land file or the operator's reasoned position, finds that the operator cumulatively (1°) did not cause the contamination himself and (2°) the contamination arose before he took the land into operation (art. 122, § 5, first paragraph).","evidenceIds":["e2"]},{"text":"If the conditions are met for part of the contamination, the operator is exempted for that part only.","evidenceIds":["e3"]},{"text":"Trigger: OVAM's summons to carry out a descriptive soil investigation (within 60 days of receipt of an admissible closure notification) or to proceed to remediation and any aftercare (art. 122, § 4).","evidenceIds":["e6"]}],"exceptions":[{"text":"Derogation (art. 122, § 5, second paragraph): the operator must still respond to the summons if OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor operated the land.","evidenceIds":["e4"]}],"timing":[{"text":"Within ninety days after receipt of the summons, on pain of forfeiture (op straffe van verval). The Soil Decree authorises the Flemish Government to set such a deadline on pain of inadmissibility (art. 122, § 5, last paragraph); VLAREBO art. 152/1 sets it.","evidenceIds":["e1","e5"]},{"text":"OVAM's 60-day decision period is a separate rule, held in lk-b967ae3e-b186-4b95-bbeb-a183b159b1e3.","evidenceIds":["e1"]}],"limitations":["Soil Decree art. 122 read in version 1319827 (in force since 17 July 2017; its end date 31 December 2999 in the Codex only marks the open-ended replacement by the future version). VLAREBO art. 152/1 read in version 1356528 (in force since 1 April 2019); no later or future VLAREBO version of art. 152/1 is archived and the Flemish government decree of 16 October 2026 does not amend it.","The archived Soil Decree also holds a future version of art. 122 (version 1429130) whose commencement is to be set by the Flemish Government (placeholder start 3000-01-01 in the Codex); in it § 6 (appeal) is left empty ('....') and § 5 is unchanged. Its commencement is unknown; it is not in force and is not stated as law here.","LR5 improvement 2026-12-16: split from lk-31b5aa34-fcb2-4725-aeaf-83a075bafedd, which two blind Opus initial reviews (run-lr5-opus-w17-94d8-a and -b, package lp-94d8c09921bee817b97aabad) found joined independently amendable rules with different actors; this record holds one of them (the operator's 90-day forfeiture deadline; the cumulative conditions and predecessor derogation of art. 122, § 5, are now cited from the Soil Decree). Quotations re-checked against the archived texts; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-31b5aa34-fcb2-4725-aeaf-83a075bafedd","evidenceIds":["e1"],"note":"Atomic successor: operator's reasoned position within 90 days on pain of forfeiture."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 152/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3b97731e-7026-40a6-a1c5-6492fec690fe

- inputSha256: `d43f93564e3fa4691db7ec17dd811cbae6adabdda7ee29e1d9e820af04f3f398`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","kind":"obligation","title":"VLAREBO: earthmoving documentation and conditional exemptions","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3."}],"actor":{"text":"Participants in the use of soil materials as soil, construction soil or dimensionally stable product","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Technical report, earthmoving authorisation and soil management report are the default documentary requirements.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"The first two exemptions require strictly less than 250 m³: non-suspect land (including the specified crop sorting/washing material) or suspect land with reuse inside the cadastral work zone under the applicable code of good practice.","evidenceIds":["e2","e3"]},{"text":"Reuse within the on-site use zone under its code of good practice, or excavation/dredging/clearance under a remediation project and use in conformity with the applicable conformity certificate, are separate exemptions.","evidenceIds":["e4","e5"]},{"text":"The first two exemptions do not apply if the materials originate from a composite batch of small batches of excavated soil, dredging or clearance sediment, or bentonite sludge from different origins, and its combined volume is or was greater than 250 m³. This override is strictly greater than 250 m³, not greater than or equal to 250 m³.","evidenceIds":["e6"]}],"quantities":[{"text":"Less than 250 m³ in the first two exceptions; not a universal exemption.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Unreviewed research from archived Codex version 1356544. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 173, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42f60bb4-2a9f-426b-a63b-c32ffcde7c90

- inputSha256: `7695ca0e1de72627bcc7f87752c7313871ce8f0c809b4f3799ffefb373067b44`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2cca5fe81c1c67f60c764283 (context), flemish-vlarebo-2007/p-904736a7f6c20137a91abee8 (cited), flemish-vlarebo-2007/p-670f7b4066f693413d7e9a50 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42f60bb4-2a9f-426b-a63b-c32ffcde7c90","kind":"obligation","title":"VLAREBO: new project required for material remediation changes","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-904736a7f6c20137a91abee8","versionId":"1285301","versionStart":"2017-02-23","quote":"In de volgende gevallen kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken tijdens de uitvoering van de bodemsaneringswerken geen voorstel tot kleine of grote wijziging of aanvulling bij de OVAM indienen, maar moet hij de voorgestelde aanpassing aanvragen door een nieuw bodemsaneringsproject of een nieuw beperkt bodemsaneringsproject op te stellen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-904736a7f6c20137a91abee8","versionId":"1285301","versionStart":"2017-02-23","quote":"1° door de voorgestelde aanpassing worden de maatregelen ter behandeling van de bodemverontreiniging, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, in die mate gewijzigd dat een bijkomende vergunning noodzakelijk is;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-904736a7f6c20137a91abee8","versionId":"1285301","versionStart":"2017-02-23","quote":"2° door de voorgestelde aanpassing wordt de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, ingedeeld in een hogere klasse krachtens de bepalingen van het decreet betreffende de omgevingsvergunning;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-904736a7f6c20137a91abee8","versionId":"1285301","versionStart":"2017-02-23","quote":"3° door de voorgestelde aanpassing is voor de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, krachtens de geldende regelgeving een milieueffectrapport of een veiligheidsrapport vereist;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-904736a7f6c20137a91abee8","versionId":"1285301","versionStart":"2017-02-23","quote":"4° de voorgestelde aanpassing heeft betrekking op de lozingswijze of houdt een aanpassing van de emissiegrenswaarden in;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-904736a7f6c20137a91abee8","versionId":"1285301","versionStart":"2017-02-23","quote":"5° door de voorgestelde aanpassing wordt een duidelijk onderscheidbare bodemverontreinigingskern die niet is opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject in de bodemsanering betrokken;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-904736a7f6c20137a91abee8","versionId":"1285301","versionStart":"2017-02-23","quote":"6° door de voorgestelde aanpassing wordt een bodemverontreiniging met verontreinigende stoffen met duidelijk andere stofeigenschappen dan de verontreinigende stoffen die in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject zijn opgenomen, in de bodemsanering betrokken;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-904736a7f6c20137a91abee8","versionId":"1285301","versionStart":"2017-02-23","quote":"7° door de voorgestelde aanpassing worden bijkomende gronden in de bodemsanering betrokken zonder dat het akkoord van de eigenaars en gebruikers van die gronden werd verkregen."}],"actor":{"text":"Commissioning party of remediation project, limited project or remediation works","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"action":{"text":"For the listed changes during execution, submit a new remediation project or limited project instead of a small/large amendment proposal.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Additional permit needed; higher installation class; environmental impact or safety report required; discharge method or emission limits changed; separate pollution core added; pollutants with clearly different properties added; additional land included without owner and user consent.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]}],"limitations":["Unreviewed research from archived Codex version 1285301. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 102, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33

- inputSha256: `da4eccf8d2a1a626d0894fdc19499d51fc6ee46240a807c9bbcba71550644b41`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (cited), flemish-vlarebo-2007/p-e3a53afd7249bb400305329b (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33","kind":"prohibition","title":"VLAREBO art. 160: mixing batches of excavated soil to obtain an otherwise disallowed use prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-66cf8286c6f6643e76f6267d","versionId":"1356531","versionStart":"2019-04-01","quote":"Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :"}],"actor":{"text":"Any person who mixes batches of excavated soil (art. 160 is impersonal)","evidenceIds":["e1"]},"action":{"text":"Do not mix several batches of excavated soil of different environmental quality, during or after their excavation, with the intention of making a use method available to the mixed soil, through the lower concentration of one or more substances, that is not allowed for the unmixed excavated soil.","evidenceIds":["e1"]},"conditions":[{"text":"All elements are required: several batches of excavated soil, of different environmental quality, mixed during or after excavation, with the purpose of qualifying the mixture, through lower concentrations, for a use method not allowed for the unmixed soil. Mixing without that purpose is not covered by art. 160; whether a mixing operation has that purpose is a question of fact.","evidenceIds":["e1"]},{"text":"Art. 160 belongs to the VLAREBO chapter that governs the traceability and use of soil materials in three applications: as soil, for structural soil use and in a form-stable product (art. 159, scope).","evidenceIds":["e2"]}],"limitations":["Source: archived Codex Vlaanderen consolidated text (open data, not the authentic Belgian Official Gazette publication). It lists art. 160 and art. 159 only in versions 1356531 and 1356530 from 1 April 2019 with no end date, and contains other article versions up to 23 January 2025; the Codex table of contents notes that the section was replaced by the Flemish Government decree of 21 September 2018 with effect from 1 April 2019 (annotation, not verified against the Gazette). Later amendments not in the archive stay unknown.","The use conditions themselves (art. 161 and following, Annex V values) and the enabling Bodemdecreet provisions are separate records and are not stated here. No penalty is stated. Check the particular actor and site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-23: stated the art. 159 chapter scope, made all elements of the purpose-specific prohibition explicit, recorded the archived version status and the open temporal limits."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 160, Art. 159, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-45f21869-f95a-4b33-a615-bb9c5b8ea372

- inputSha256: `a122de5d2a4abfe6e30271d96efe9f9156898602925c78f56ed0963604945bd5`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-2ca687835df7a3441098758f (context), flemish-vlarebo-2007/p-a9824cc2f66aeabcc6d595d4 (cited), flemish-vlarebo-2007/p-398fe70d0ab612ccdf17f22b (cited), flemish-vlarebo-2007/p-c67d27b2fb9eb0cabccc5b20 (context), flemish-vlarebo-2007/p-613c441bfc3a8d82b7900450 (context), flemish-vlarebo-2007/p-15d43f4eb81bffbf8a015780 (cited), flemish-vlarebo-2007/p-f81da76a2c5b607fb286e2b7 (context), flemish-soil-decree-2006/p-495fa598aba771ad91d1021b (context), flemish-soil-decree-2006/p-c13248e9a4fbf00dc1a55fb1 (cited), flemish-soil-decree-2006/p-95fbebc445e1413100c5fa0e (context), flemish-soil-decree-2006/p-2be65d9939e141e71c31b313 (context), flemish-soil-decree-2006/p-5ff338290e4604382c720c37 (cited), flemish-soil-decree-2006/p-d9dc8fd43804ca0f0b80fb8f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45f21869-f95a-4b33-a615-bb9c5b8ea372","kind":"obligation","title":"VLAREBO: limited remediation project dossier","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"Het beperkt bodemsaneringsproject bevat minstens de volgende gegevens :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"1° een niet-technische samenvatting van het beperkt bodemsaneringsproject;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"2° de volgende identificatiegegevens :"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"a) de identificatie van de te saneren gronden waarop het beperkt bodemsaneringsproject betrekking heeft;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"b) de identificatie van de gronden waarop werken noodzakelijk zijn om de bodemsanering uit te voeren, inclusief de coördinaten van hun eigenaar en gebruiker en, indien van toepassing, de coördinaten van de vereniging van mede-eigenaars;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"3° de volgende specifieke informatie in geval van :"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"a) een gefaseerd beperkt bodemsaneringsproject : de motivatie waarom een gefaseerd beperkt bodemsaneringsproject wordt opgesteld;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"b) aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject : de aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"c) een nieuw beperkt bodemsaneringsproject : de motivatie waarom een nieuw beperkt bodemsaneringsproject wordt opgesteld;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"4° als de uitvoering van de bodemsaneringswerken activiteiten omvat waarvoor met toepassing van artikel 4.3.2, § 2bis, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid een project-m.e.r-screeningnota moet worden opgesteld: een project-m.e.r.-screeningnota waarin voor de voormelde voorgenomen activiteiten wordt aangegeven of er aanzienlijke effecten voor mens en milieu te verwachten zijn;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"5° een overzicht van de verontreinigingstoestand en andere randvoorwaarden :"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"a) de resultaten van de relevante oriënterende en beschrijvende bodemonderzoeken, beschrijvende bodemonderzoeken of waterbodemonderzoeken die in voorkomend geval geactualiseerd werden;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"b) de resultaten van de andere maatregelen, vermeld in hoofdstuk VI van Titel III van het Bodemdecreet, die in voorkomend geval genomen werden, voor zover die een impact hebben op het beperkt bodemsaneringsproject;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"c) de resultaten van de pilootproeven die in voorkomend geval werden uitgevoerd;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"6° de volgende informatie over de behandeling van de bodemverontreiniging en de eventuele nazorg :"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"a) wat de technische mogelijkheden betreft om de bodemverontreiniging te behandelen :"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"1) de verschillende relevante technische mogelijkheden om de bodemverontreiniging te behandelen en de resultaten van de eventueel uitgevoerde onderzoeken naar de haalbaarheid van die technische mogelijkheden;"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"2) een raming van de kostprijs van die technische mogelijkheden;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"3) een aanduiding van de impact van die technische mogelijkheden op het leefmilieu en van de resultaten waartoe ze zullen leiden, rekening houdend met de bepalingen van artikel 10 of 21 van het Bodemdecreet en met de eventuele beperkingen die ze zullen meebrengen bij het toekomstig gebruik van de verontreinigde gronden;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-a9824cc2f66aeabcc6d595d4","versionId":"1520652","versionStart":"2025-01-23","quote":"4) een afweging van de in overweging genomen relevante technische mogelijkheden om de beste beschikbare techniek voor te stellen overeenkomstig artikel 48;"},{"id":"e21","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"b) de maatregelen die de opsteller van het bodemsaneringsproject voorstelt te nemen overeenkomstig artikel 10 of 21 van het Bodemdecreet en de termijnen waarbinnen die maatregelen zullen worden genomen;"},{"id":"e22","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"c) de verenigbaarheid van het potentiële gebruik van de verontreinigde gronden na bodemsanering met de vigerende of voorlopig vastgelegde bestemming;"},{"id":"e23","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"d) de beperkingen die tijdens of na de uitvoering van de bodemsanering zullen gelden krachtens artikel 72 van het Bodemdecreet;"},{"id":"e24","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"e) de wijze waarop de tijdelijk of definitief weggenomen verontreinigende stoffen of delen van de bodem of opstallen zullen worden behandeld of verwerkt;"},{"id":"e25","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"f) de beschrijving van de maatregelen die zullen worden genomen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;"},{"id":"e26","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"g) de weerslag van de uitvoering van de bodemsaneringswerken op de naburige gronden;"},{"id":"e27","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"h) de activiteiten op de naburige gronden voor zover die een impact kunnen hebben op de bodemsanering;"},{"id":"e28","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"i) de eventuele nazorg en de termijn waarvoor die van kracht is;"},{"id":"e29","sourceId":"flemish-vlarebo-2007","passageId":"p-398fe70d0ab612ccdf17f22b","versionId":"1520652","versionStart":"2025-01-23","quote":"7° het schriftelijk akkoord, vermeld in artikel 56 van het Bodemdecreet."},{"id":"e30","sourceId":"flemish-vlarebo-2007","passageId":"p-15d43f4eb81bffbf8a015780","versionId":"1277580","versionStart":"2016-02-01","quote":"Het beperkt bodemsaneringsproject is onvolledig als het niet minstens de gegevens, vermeld in artikel 91, bevat."},{"id":"e31","sourceId":"flemish-soil-decree-2006","passageId":"p-c13248e9a4fbf00dc1a55fb1","versionId":"1124455","versionStart":"2009-02-14","quote":"Als bodemverontreiniging kan worden behandeld door bodemsaneringswerken die maximaal hon-derdtachtig dagen in beslag nemen en slechts een beperkte impact hebben op mens en milieu, kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld"},{"id":"e32","sourceId":"flemish-soil-decree-2006","passageId":"p-5ff338290e4604382c720c37","versionId":"1505128","versionStart":"2026-12-06","quote":"De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de niet-ontvankelijkheid van het beperkt bodemsaneringsproject tot gevolg"}],"actor":{"text":"Drafter (opsteller) of a limited soil-remediation project (beperkt bodemsaneringsproject)","evidenceIds":["e1","e21","e31"]},"action":{"text":"Include at least all items of Art. 91 VLAREBO: 1° a non-technical summary; 2° identification of the land to be remediated and of the land where works are needed, with the contact details of its owner and user and, where applicable, of the association of co-owners; 3° for a phased, supplemented or amended, or new limited project, the reasons or the supplements or amendments; 4° where the works include activities for which a project-m.e.r. screening note must be drawn up under DABM art. 4.3.2, § 2bis, that screening note; 5° the contamination status and other boundary conditions (results of the relevant soil or water-bed investigations, updated where applicable, of other measures under Title III, Chapter VI of the Soil Decree that affect the project, and of any pilot tests); 6° on treatment and aftercare: a) the relevant technical options with feasibility results, cost estimate, environmental impact and results (having regard to Soil Decree art. 10 or 21 and future-use restrictions) and a weighing to propose the best available technique under Art. 48; b) the proposed measures under Soil Decree art. 10 or 21 and their time limits; c) compatibility of the potential use after remediation with the current or provisionally fixed land-use designation; d) the restrictions under Soil Decree art. 72 during or after remediation; e) how removed contaminating substances, soil parts or structures will be treated or processed; f) the environmental-safety and occupational-safety measures for the works; g) the impact of the works on neighbouring land; h) activities on neighbouring land that may affect the remediation; i) any aftercare and its duration; 7° the written agreement referred to in Soil Decree art. 56. A limited project that lacks any of these items is incomplete (Art. 92, second paragraph).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},"conditions":[{"text":"Applies only where, under Soil Decree art. 56, a limited soil-remediation project is drawn up instead of a full soil-remediation project: the contamination can be treated by works taking at most 180 days with only a limited impact on people and the environment, and the owners and users of the land where works are needed agree in writing. From 6 December 2026 (Soil Decree art. 57, version 1505128), a decision that a project-MER must be drawn up makes the limited project inadmissible by operation of law.","evidenceIds":["e31","e29","e32"]},{"text":"Items 3° (a) to (c), 4°, 5° (b) and (c), and 6° (i) apply only in the case or to the extent the text states (phased, amended or new project; activities needing a screening note; other measures or pilot tests taken; aftercare).","evidenceIds":["e6","e7","e8","e9","e10","e13","e14","e28"]}],"limitations":["Unreviewed research from archived Codex version 1520652 of Art. 91 (in force from 23 January 2025, no end date or later version archived). Verify authentic publication and the particular actor and site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Under Art. 92, the inadmissibility grounds of the first paragraph and the e-loket submission under Art. 90 are separate rules not stated here.","Item 4° refers to DABM art. 4.3.2, § 2bis. In the archived DABM, the art. 4.3.2 version in force from 20 August 2026 concerns plans and programmes and has no § 2bis; the archived project-m.e.r. text with § 2bis carries a placeholder start (3000-01-01). Which activities now require a project-m.e.r. screening note for item 4° is therefore unknown from the archive; the implementing MER rules were not checked.","Soil Decree art. 57 (version 1505128, from 6 December 2026) also applies art. 47bis, § 1, § 2 and § 3, first to fifth paragraphs, to limited projects; a decision that a project-MER must be drawn up makes the limited project inadmissible by operation of law. Art. 47bis was not checked for this record.","The contents of Soil Decree arts. 10, 21 and 72 and VLAREBO art. 48, to which items 6° a) and b) to d) refer, are not restated here.","LR5 improvement 2026-12-16: completed the action with Art. 91, 6° b) to i) and 7° from the archived passage p-398fe70d0ab612ccdf17f22b, removed the stale limitation that the full article remained to be checked, added the Soil Decree art. 56 scope, the Art. 92 incompleteness consequence, the 6 December 2026 Soil Decree art. 57 version and the unknown status of the DABM art. 4.3.2, § 2bis cross-reference."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-06","evidenceIds":["e32"],"note":"Start of the archived Codex Vlaanderen version of Art. 57, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a

- inputSha256: `2611eff72c7644bbfdb2905249cb6062ea500be2a1476b534726caa95f1e1828`
- dependencyDigests: `{"lk-706711d3-e828-4e53-9730-a88642876483": "d5cb6285cc0717fbcad35f6cebfdbcba8ce14ac004e5164fea1cf093f4c22c70", "lk-8a600daa-36c3-4f97-9be4-e180f6b4565d": "acc397d6a34efe554d88eda84192c27c4c8632ee3c8189b1dd88c46254080073"}`
- passages: flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-b8f6596f4517a004d3865321 (cited), flemish-vlarebo-2007/p-bf45410f94ed1d44358ad3be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a","kind":"exception","title":"VLAREBO art. 173/1, § 2: no transport notification under § 1 for vehicles below 3.5 tonnes maximum authorised mass","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-b8f6596f4517a004d3865321","versionId":"1356547","versionStart":"2019-04-01","quote":"Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden."}],"actor":{"text":"Works contractor (uitvoerder van de werken) whose soil-material transport would otherwise have to be notified under art. 173/1, § 1 (art. 173/1 is impersonal; art. 200 names the works contractor as the notifier for the § 1, second paragraph route).","evidenceIds":["e1","e4"]},"action":{"text":"By derogation from art. 173/1, § 1, transport with vehicles or vehicle combinations with a maximum authorised mass of less than 3.5 tonnes need not be notified to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"The derogated duty is the § 1 transport notification in its two situations: works for which a technical report is required but drawn up only after the works at an intermediate storage site, soil-cleaning centre or installation for dredged and cleared material (procedure of art. 190, § 2, first paragraph), and works for which no technical report is required (procedure of art. 200).","evidenceIds":["e1","e2","e3"]},{"text":"The threshold is the maximum authorised mass of the vehicle or vehicle combination (strictly less than 3.5 tonnes), not the actual load.","evidenceIds":["e1"]},{"text":"Scope of the derogation: Section 2 lifts only the § 1 transport notification. It does not lift the registration of the works contractor and the carrier with a recognised soil management organisation (art. 174/1), the technical-report regime or the building owner's declaration that no technical report is needed (art. 173/1, § 1, second paragraph). Whether it also covers the report of the quantity of soil materials delivered after the works (art. 200, second paragraph, version from 23 January 2025) is not settled by the archived text and stays unknown.","evidenceIds":["e1","e6","e7","e5"]}],"quantities":[{"text":"Maximum authorised mass less than 3.5 tonnes.","evidenceIds":["e1"]}],"limitations":["Source: archived Codex Vlaanderen consolidated text (open data, not the authentic Belgian Official Gazette publication); art. 173/1 is archived only in version 1356545 from 1 April 2019 with no end date, art. 200 in version 1520657 from 23 January 2025. Later amendments not in the archive stay unknown. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-23: named the works contractor as actor, stated the two § 1 situations and the maximum-authorised-mass test, delimited the derogation against art. 174/1 registration, the building owner's declaration and the open art. 200 quantity report, and added EXCEPTION_TO links to the two § 1 records."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-8a600daa-36c3-4f97-9be4-e180f6b4565d","evidenceIds":["e1","e2"],"note":"§ 2 ('In afwijking van paragraaf 1') lifts the § 1, first paragraph transport notification under art. 190, § 2 for vehicles below 3.5 tonnes."},{"type":"EXCEPTION_TO","target":"lk-706711d3-e828-4e53-9730-a88642876483","evidenceIds":["e1","e3","e4"],"note":"§ 2 ('In afwijking van paragraaf 1') lifts the § 1, second paragraph transport notification under art. 200 for vehicles below 3.5 tonnes."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 200, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b41fe9f-3be7-4015-b504-0459a592ad75

- inputSha256: `068eb5884bbc0f9c479db81974dbdc0b12bc5d60ffba0ceb1517e9aadf38ab16`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-7c21b9303488b3b4e7943c64 (context), flemish-vlarebo-2007/p-d4d36ee8808c791007c86619 (cited), flemish-vlarebo-2007/p-81a9c9b89244205e13290fee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b41fe9f-3be7-4015-b504-0459a592ad75","kind":"exception","title":"VLAREBO Annex IV: actual agricultural use classification","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-d4d36ee8808c791007c86619","versionId":"1356702","versionStart":"2019-04-01","quote":"Art. 7. § 1. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype III, IV of V worden ingedeeld, maar die feitelijk als landbouwgrond worden gebruikt, worden beoordeeld alsof ze in bestemmingstype II ingedeeld zouden zijn."}],"actor":{"text":"Person assessing land classified destination type III, IV or V under articles 2, 3 or 4","evidenceIds":["e1"]},"action":{"text":"Assess land actually used for agriculture as if classified destination type II.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1356702. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. IV, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-554d663e-8b4d-455a-8365-baf03cd53cee

- inputSha256: `7f589544030721d7bb744046e40278ca1077cb727baf1324ee8c9e68080de69c`
- dependencyDigests: `{"lk-706711d3-e828-4e53-9730-a88642876483": "d5cb6285cc0717fbcad35f6cebfdbcba8ce14ac004e5164fea1cf093f4c22c70"}`
- passages: flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (context), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (cited), flemish-vlarebo-2007/p-063c3a200428a00c97dc32d5 (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"authorityType":"LEGISLATION","id":"lk-554d663e-8b4d-455a-8365-baf03cd53cee","kind":"obligation","title":"VLAREBO art. 200, second paragraph (version from 23 January 2025): in the art. 200 procedure for works for which no technical report is required (art. 173/1, § 1, second paragraph, first sentence), the works contractor reports the quantity of soil materials delivered to the recognised soil management organisation after the works are carried out","evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-25f01f101b82cc522e5f68f3","versionId":"1520657","versionStart":"2025-01-23","quote":"Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Works contractor (uitvoerder van de werken: the natural or legal person carrying out the works on the instructions and for the account of the initiator of the works, art. 158, 10°).","evidenceIds":["e1","e4"]},"action":{"text":"Reports the quantity of soil materials delivered to the recognised soil management organisation.","evidenceIds":["e1"]},"conditions":[{"text":"Works for which no technical report has to be drawn up (art. 173 exemptions): art. 173/1, § 1, second paragraph, first sentence sends the transport report for those works to the procedure of art. 200, whose second paragraph sets this quantity report. Art. 200, second paragraph does not itself say that it applies only where a transport report was made under its first paragraph; whether it applies where art. 173/1, § 2 lifts the transport report (vehicles below 3.5 tonnes) or where the report takes the form of a mutual agreement under art. 173/1, § 3 is not stated and stays unknown.","evidenceIds":["e3","e2","e1","e6"]},{"text":"Scope: chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e5"]}],"timing":[{"text":"After the works are carried out; no number of days is set.","evidenceIds":["e1"]}],"limitations":["Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Not stated in the text and unknown: whether the art. 173/1, § 2 derogation, which says that transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes need not be reported ('het transport ... niet worden gemeld'), also lifts this after-works quantity report; whether the art. 173/1, § 3 mutual-agreement form for organised regular removal (utility works, grondbrij) also covers it; and whether 'delivered' (geleverde) refers to the quantity reported before transport or to each place of destination. Flie must not treat the quantity report as waived on either ground. The pre-transport report is held in lk-706711d3-e828-4e53-9730-a88642876483.","The text sets no form, channel or number of days; any OVAM or soil management organisation tool is guidance.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-16: split from lk-95e03745-0c58-414b-b8a6-e524e0963574, which blind Opus final review run-lr5-opus-w19-g3-fa (package lp-0d77897d31fc26dc446cf73b) found joined two art. 200 duties with different triggers and timing: the report before the transport starts (first paragraph) and the report of the quantity delivered after the works (second paragraph); review -fb passed the record. This record holds only the after-works report of the quantity delivered (art. 200, second paragraph). Quotations re-checked against VLAREBO arts. 173/1 (version 1356545) and 200 (version 1520657).","Separate rules not stated here: art. 174/1 requires the works contractor and the carrier of soil materials to be registered (aangemeld) with a recognised soil management organisation for the works of art. 173 and for the transport; the works contractor's duty to hold the client's declaration that no technical report is required (art. 173/1, § 1, second paragraph, second sentence) is in lk-dc60ac27-6716-4fae-a0a0-56a4bf749f45.","LR5 improvement 2026-12-23: following GPT-6.2 review chatgpt-20261220-1724-c9e8 (CONDITIONS, MAJOR), the title and first condition no longer present the transport report under art. 200, first paragraph as a trigger of the quantity report; art. 200, second paragraph is now stated without that trigger and its reach where art. 173/1, § 2 or § 3 applies is recorded as unknown. The archived versions and the Codex-only reading (CURRENCY, MAJOR) are bounded in the first limitation; art. 174/1 registration is named as a separate rule. Arts. 173, 173/1, 174/1 and 200 re-read in the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"relationships":[{"type":"SPLIT_FROM","target":"lk-95e03745-0c58-414b-b8a6-e524e0963574","evidenceIds":["e1"],"note":"Atomic successor: the after-works report of the quantity of soil materials delivered (art. 200, second paragraph)."},{"type":"DEPENDS_ON","target":"lk-706711d3-e828-4e53-9730-a88642876483","evidenceIds":["e2","e3"],"note":"The quantity report closes the art. 200 procedure whose pre-transport report is held in the target record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 200, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (cited by lk-05668929-f86d-4854-8234-3bdf2d8a4b39, lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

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

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-05668929-f86d-4854-8234-3bdf2d8a4b39, lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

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

### flemish-vlarebo-2007 p-ab2558b6b1938b7455993fdc (context by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 2. De OVAM stelt de opdrachtgever van het bodemsaneringsproject in kennis van de beslissing over het opleggen van aanvullingen op of wijzigingen aan het bodemsaneringsproject.
```

### flemish-vlarebo-2007 p-77998c50b6b7b940c7ccf92c (cited by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
De overdrager of in voorkomend geval de gemandateerde bezorgt zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet aan de OVAM.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, van toepassing is. De OVAM stelt de overdrager of de gemandateerde binnen een termijn van zestig dagen na ontvangst van het gemotiveerde standpunt in kennis van haar beslissing.
```

### flemish-vlarebo-2007 p-e6ba0f57b52d11631920c9c5 (context by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
De vrijstelling van de saneringsplicht die krachtens artikel 145 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die in het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-soil-decree-2006 p-60b98cefc002b168be51130b (cited by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de verplichtingen, vermeld in artikel 104, § 2, na te leven als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (cited by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-9ac023e6425904203235d8f3 (context by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld, gelden, in afwijking van artikel 4.4.3, 4.4.5, §2, artikel 4.4.7, 4.4.9 en 4.5.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, de bepalingen, vastgesteld bij en krachtens dit decreet, en zijn artikel 4.3.3, §5 en §6, artikel 4.3.6, §1, en artikel 4.4.3, §6, van het voormelde decreet van overeenkomstige toepassing, met dien verstande dat "initiatiefnemer" gelezen moet worden als "de persoon die tot bodemsanering overgaat".
```

### flemish-soil-decree-2006 p-406a0ecbb067e42a2119058e (cited by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 2. In afwijking van de bepalingen van § 1 is de overdrager alsnog verplicht het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM een van de volgende elementen aantoont :
1° een rechtsvoorganger van de overdrager heeft de bodemverontreiniging veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen tijdens de periode dat een rechtsvoorganger van de overdrager de grond in exploitatie, in gebruik of in eigendom had.
```

### flemish-soil-decree-2006 p-ef0a1ff512405e9cbd4fc1c5 (cited by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 109 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-50367b1c1969f5df9732e841 (context by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 1. Op grond van de beslissing van de OVAM tot ambtshalve uitvoering krachtens de bepalingen van dit decreet, heeft de OVAM tot zekerheid van de voldoening van de kosten van de ambtshalve uitvoering ervan een algemeen voorrecht op alle roerende goederen van de personen, vermeld in artikel 160, en kan ze een wettelijke hypotheek nemen op al de daarvoor vatbare en in het Vlaamse Gewest gelegen of geregistreerde goederen van deze personen. Hetzelfde geldt als de OVAM van rechtswege een siteonderzoek uitvoert met toepassing van artikel 141.
```

### flemish-soil-decree-2006 p-653956a194dfd0d17bd96fe9 (context by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 104, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet op de over te dragen grond tot stand gekomen;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 12, § 2, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de eigenaar voor een deel van de verontreiniging cumulatief aan die voorwaarden voldoet, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 12, § 1.
```

### flemish-soil-decree-2006 p-d96ad39b76af3009d5e3c281 (context by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
§ 1. De overdrager of, in voorkomend geval, de gemandateerde is niet verplicht om het beschrijvend bodemonderzoek uit te voeren of de vereisten, vermeld in artikel 109, § 2, na te leven, als de OVAM op basis van het dossier van de grond of op basis van het gemotiveerd standpunt van de overdrager of, in voorkomend geval, de gemandateerde van oordeel is dat aan een van de volgende elementen voldaan is:
1° de bodemverontreiniging is niet tot stand gekomen op de over te dragen grond;
2° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 1, eerste lid, als het gaat om een overdrager die de hoedanigheid heeft van gebruiker. Als de gebruiker voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De gebruiker is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, §1;
3° de overdrager voldoet cumulatief aan de voorwaarden, vermeld in artikel 23, § 2, eerste lid, of cumulatief aan de voorwaarden, vermeld in het tweede lid, als het gaat om een overdrager die de hoedanigheid heeft van eigenaar. Als de betrokkene voor een deel van de verontreiniging cumulatief voldoet aan die voorwaarden, is hij in het kader van de overdracht vrijgesteld van de saneringsplicht voor dat deel van de bodemverontreiniging. De eigenaar is ook vrijgesteld van de saneringsplicht voor de bodemverontreiniging of het deel van de bodemverontreiniging waarvoor de exploitant of de gebruiker die op de over te dragen grond aanwezig is, niet voldoet aan de voorwaarden, vermeld in artikel 23, § 1.
```

### flemish-vlarebo-2007 p-3f20b21dea9a08b99e90694a (context by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
De subsidie wordt uiterlijk op 31 december van het jaar waarop ze betrekking heeft, overgeschreven op de rekening van de bodemsaneringsorganisatie.
```

### flemish-vlarebo-2007 p-3b651ae05f059a743c466d68 (cited by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
De risicogrond kan overgedragen worden als de OVAM haar beslissing heeft meegedeeld dat aan een van de elementen, vermeld in artikel 105, § 1, of artikel 110, § 1, van het Bodemdecreet, voldaan is, en dat de afwijking vermeld in artikel 105, § 2, of artikel 110, § 2, van het Bodemdecreet, niet van toepassing is.
```

### flemish-vlarebo-2007 p-65e8bf9e35721e3e66d14632 (context by lk-061d1d3f-63a3-490b-ba5f-eeaf1045324a)

```text
In geval van openbare verkoop van een risicogrond waarbij de verwerver met toepassing van artikel 147 de uitvoering van de verplichtingen overneemt, kan de overdracht van de risicogrond plaatsvinden voordat de verwerver de verplichtingen, vermeld in artikel 104, § 2, 2° en 3°, van het Bodemdecreet of artikel 109, § 2, 2° en 3° van het Bodemdecreet, heeft vervuld, op voorwaarde dat in de verkoopsvoorwaarden van de openbare verkoop als ontbindende voorwaarde is opgenomen dat de verkoop van de risicogrond wordt ontbonden als de verwerver die verplichtingen niet binnen een termijn van vijfenveertig dagen na datum van de overdracht heeft vervuld. Hetzelfde geldt voor de verplichtingen, vermeld in artikel 115, § 4, van het Bodemdecreet, in geval van openbare verkoop van een risicogrond door de versnelde overdrachtsprocedure, vermeld in artikel 115 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-626b95a9c550efcb30e39df0 (context by lk-068ba272-d054-40fa-905c-6b148e50a814, lk-18e631d4-791e-4081-9143-7d2a66717cab)

```text
§ 3. Voor de onderzoeksplicht, vermeld in artikel 33bis, § 2, van het Bodemdecreet, wordt geen nieuw oriënterend bodemonderzoek uitgevoerd als in het kader van de exploitatie van de risico-inrichting op de grond in het verleden al een oriënterend bodemonderzoek is uitgevoerd.
```

### flemish-vlarebo-2007 p-2ca687835df7a3441098758f (cited by lk-068ba272-d054-40fa-905c-6b148e50a814, lk-18e631d4-791e-4081-9143-7d2a66717cab, lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
De OVAM brengt de eigenaars en gebruikers van de gronden waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren binnen een termijn van veertien dagen na ontvangst van het bodemsaneringsproject op de hoogte dat een ontvankelijk en volledig bodemsaneringsproject bij de OVAM werd ingediend.
In de kennisgeving vermeldt de OVAM dat ze de mogelijkheid hebben om :
1° kennis te nemen van het bodemsaneringsproject op de zetel van de OVAM, en bij de diensten van de gemeente als de bodemsaneringswerken inrichtingen omvatten die vergunningsplichtig zijn krachtens het decreet betreffende de omgevingsvergunning;
2° bezwaren of opmerkingen op het bodemsaneringsproject bij brief aan de OVAM mee te delen binnen een termijn van dertig dagen na ontvangst van die kennisgeving.
Als de grond waarop werken noodzakelijk zijn om de verdere bodemsanering uit te voeren een mede-eigendom als vermeld in artikel 3.84 van het Burgerlijk Wetboek betreft, doet de OVAM de kennisgeving, in afwijking van het eerste lid, alleen aan de vereniging van mede-eigenaars. De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
```

### flemish-vlarebo-2007 p-a9824cc2f66aeabcc6d595d4 (cited by lk-068ba272-d054-40fa-905c-6b148e50a814, lk-18e631d4-791e-4081-9143-7d2a66717cab, lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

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

### flemish-vlarebo-2007 p-81a9c9b89244205e13290fee (context by lk-06b860d6-cff6-4f8e-898b-0812d82b5209, lk-2b816006-73e9-4802-992d-abeedc16bb2f, lk-4b41fe9f-3be7-4015-b504-0459a592ad75)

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

### flemish-vlarebo-2007 p-682a9e55e9049414fa092eea (cited by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887, lk-26249996-b7de-404a-a71f-3aff632d0127)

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

### flemish-vlarebo-2007 p-1c5868c4e981ff95882954dd (cited by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887, lk-26249996-b7de-404a-a71f-3aff632d0127)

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

### flemish-vlarebo-2007 p-f4e08f15c54d44f912507579 (context by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887, lk-26249996-b7de-404a-a71f-3aff632d0127)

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

### flemish-vlarebo-2007 p-a58eaf83f851334e519971a3 (context by lk-06ce493b-c668-4eec-a8b5-e0ab9e5c2887, lk-26249996-b7de-404a-a71f-3aff632d0127)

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

### flemish-vlarebo-2007 p-31a7c23e2c6b78c388223247 (cited by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
Een zone voor gebruik ter plaatse wordt afgebakend conform een code van goede praktijk. De code van goede praktijk om een zone af te bakenen voor gebruik ter plaatse, wordt op voorstel van de OVAM vastgesteld door de minister.
Een zone voor gebruik ter plaatse kan worden afgebakend voor :
1° de aanleg of het herstel van nutsleidingen;
2° het herstel van oevers en dijkprofielen;
3° het gebruik van uitgegraven teelaarde in vergunde ontginningen;
4° het herstel van stranden en duinen na noodweer;
5° archeologisch onderzoek.
```

### flemish-vlarebo-2007 p-947aa2e237806c240ebe27e1 (cited by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
In afwijking van artikel 161 en 162 kunnen bodemmaterialen binnen een zone voor gebruik ter plaatse gebruikt worden conform een code van goede praktijk. De code van goede praktijk voor het gebruik van bodemmaterialen binnen een zone voor gebruik ter plaatse wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-6f9e2d6cd038742a69808c0e (context by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
§ 1. Bodemmaterialen die concentraties van stoffen bevatten die lager zijn dan of gelijk zijn aan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, kunnen worden gebruikt voor bouwkundig bodemgebruik of in een vormvast product.
```

### flemish-vlarebo-2007 p-f827bd794bd26d7d207b97fa (context by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc)

```text
Met behoud van de toepassing artikel 164 kunnen bodemmaterialen alleen als bodem worden gebruikt binnen een kadastrale werkzone onder de volgende twee voorwaarden :
1° het gehalte aan stenen en steenachtig materiaal dat niet van nature aanwezig is, bedraagt maximaal vijfentwintig massaprocent;
2° het gehalte aan andere bodemvreemde materialen dan stenen of steenachtig materiaal bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-1dcff6a0-7e86-43fb-b748-7173bab92ebc, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-bee403bc1bb6854c1a898cbb (context by lk-27af584e-ac27-4067-a6c5-e80f36b567c4)

```text
§ 1. Als de OVAM van oordeel is dat het beperkt bodemsaneringsproject niet conform de vereisten vermeld in artikelen 56 en 57 van het Bodemdecreet werd opgesteld, legt ze aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject op.
```

### flemish-vlarebo-2007 p-96db510fbfaabf50b91eee0d (cited by lk-27af584e-ac27-4067-a6c5-e80f36b567c4)

```text
§ 2. De OVAM stelt de opdrachtgever van het beperkt bodemsaneringsproject in kennis van de beslissing over het opleggen van aanvullingen op of wijzigingen aan het beperkt bodemsaneringsproject
Als de OVAM wijzigingen aan of aanvullingen op het beperkt bodemsaneringsproject oplegt, bepaalt ze de termijn waarbinnen het aangepaste beperkt bodemsaneringsproject aan haar moet worden bezorgd. Het aangepast beperkt bodemsaneringsproject wordt aan de OVAM bezorgd op dezelfde wijze als vermeld in artikel 90.
```

### flemish-vlarebo-2007 p-569fa870cbebbebfc30f7749 (context by lk-27af584e-ac27-4067-a6c5-e80f36b567c4)

```text
De opdrachtgever van het bodemsaneringsproject of de bodemsaneringswerken kan tijdens de uitvoering van de bodemsaneringswerken een kleine wijziging of aanvulling van het conform verklaarde bodemsaneringsproject doen, als voldaan is aan de drie volgende voorwaarden :
1° door de aanpassing worden de voorwaarden van het conformiteitsattest van het bodemsaneringsproject niet gewijzigd;
2° door de aanpassing worden geen bijkomende gronden in de bodemsanering betrokken;
3° de aanpassing valt niet onder een van de gevallen, vermeld in artikel 102.
```

### flemish-vlarebo-2007 p-7c21b9303488b3b4e7943c64 (context by lk-2b816006-73e9-4802-992d-abeedc16bb2f, lk-4b41fe9f-3be7-4015-b504-0459a592ad75)

```text
- Luchtvaartterrein;
- Industriestortgebied;
- Bezinkingsgebied;
- Transportzone;
- Gemengd gemeenschapsvoorzienings- en dienstverleningsgebied, andere dan scholen en kinderspeelterreinen;
- Gebied voor kerninstallatie;
- Stortgebied;
- Wetenschapspark;
- Reservegebied voor ambachtelijke uitbreiding;
- Reservegebied voor beperkte industriële uitbreiding;
- Reservegebied voor ambachtelijke bedrijven en kleine en middelgrote ondernemingen;
- Reservegebied voor beperkte industriële uitbreiding;
-Ermee vergelijkbare, aangewezen op de plannen van aanleg en de ruimtelijke uitvoeringsplannen die van kracht zijn in de ruimtelijke ordening.
(1) Volgens artikel 6 van de bijzondere voorschriften van het gewestplan Antwerpen is het gebied dat als geen oeverstrook met bijzondere bestemming is aangeduid, bestemd voor de heraanleg van kaaien. Buurtrecreatie, toeristische activiteiten en havenactiviteiten kunnen er samengaan. Alleen werkzaamheden en handelingen die daarmee verband houden, zijn er toegestaan.
Art. 3. Voor een grond die in een bufferzone gelegen is, wordt de bodemsaneringsnorm bepaald op basis van de bodemsaneringsnormen van de gronden die aan de bufferzone grenzen. Bij de berekening van de bodemsaneringsnormen wordt rekening gehouden met de gehaltes aan klei en organisch materiaal en de pH-KCl van de grond in de bufferzone. Na de berekening geldt de strengste bodemsaneringsnorm van de gronden die aan de bufferzone grenzen als bodemsaneringsnorm voor de grond in de bufferzone.
Art. 4. De onderstaande bestemmingen die in overdruk op de plannen van aanleg of de ruimtelijke uitvoeringsplannen worden weergegeven, worden beoordeeld krachtens deze bijlage op basis van de bestemming, bepaald door de grondkleur:
- Landschappelijk waardevol gebied;
- Ontginningsgebied;
- Uitbreiding van ontginningsgebied;
- Opspuitings- en ontginningsgebied;
```

### flemish-vlarebo-2007 p-d4d36ee8808c791007c86619 (cited by lk-2b816006-73e9-4802-992d-abeedc16bb2f, lk-4b41fe9f-3be7-4015-b504-0459a592ad75)

```text
- Reservegebied voor ontginning;
- Tijdelijk ontginningsgebied;
- Kleiontginningsgebied;
- Kleinontginningsreservegebied;
- Renovatiegebied;
- Onverstromingsgebied;
- Opspuitingsgebied;
- Revervatie- en erfdienstbaarheidsgebieden.
Art. 4/1. In afwijking van artikel 2 en 4 worden de groeven, graverijen, uitgravingen en andere putten, vergund volgens rubriek 60 van bijlage 1 van Vlarem II, die liggen in bestemmingstype I of II volledig in bestemmingstype III ingedeeld, tenzij ze liggen in waterwingebieden en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones.
Art. 5. alle gronden die niet onder de eerder genoemde bestemmingen ressorteren, worden beoordeeld op basis van de functies die de bodem er vervult. Op basis van de beoordeling van die functie wordt de grond in kwestie ingedeeld onder een van de bestemmingstype, vermeld in artikel 2.
Art. 6. De waterwingebieden, en beschermingszones type I, II en III, afgebakend conform het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering en vergunning voor het gebruik van grondwater en de afbakening van waterwingebieden en beschermingszones, worden volledig in bestemmingstype I ingedeeld.
Art. 7. § 1. Gronden die op basis van artikel 2, 3 of 4 onder bestemmingstype III, IV of V worden ingedeeld, maar die feitelijk als landbouwgrond worden gebruikt, worden beoordeeld alsof ze in bestemmingstype II ingedeeld zouden zijn.
```

### flemish-vlarebo-2007 p-45d9d12c95c41ef1527833bd (context by lk-2b850880-32d2-48ec-812e-0a06536b7ed0)

```text
De volgende kosten van een beschrijvend bodemonderzoek als vermeld in artikel 54/15/3 komen in aanmerking voor cofinanciering:
1° als het gaat om ondernemingen en niet-ondernemingen andere dan natuurlijke personen: de kosten van een beschrijvend bodemonderzoek waarvoor de opdracht tot uitvoering is gegeven na 21 september 2021 en waarvan de facturen dateren van minder dan vier jaar voor de datum van ontvangst van de aanvraag tot cofinanciering;
2° als het gaat om niet-ondernemingen natuurlijke personen:
a) de kosten van een beschrijvend bodemonderzoek waarvoor de opdracht tot uitvoering is gegeven na 21 september 2021 en voor 1 februari 2025 en waarvan de facturen dateren van minder dan vier jaar voor de datum van ontvangst van de aanvraag tot cofinanciering;
b) de kosten van een beschrijvend bodemonderzoek waarvoor de OVAM een cofinancieringsbeslissing heeft genomen overeenkomstig artikel 54/15/8, derde lid, op voorwaarde dat het beschrijvend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige aangesteld door de OVAM conform de wetgeving overheidsopdrachten .
```

### flemish-vlarebo-2007 p-f582f247c47f0d254b0b3104 (cited by lk-2b850880-32d2-48ec-812e-0a06536b7ed0)

```text
Het percentage van de cofinanciering voor kosten als vermeld in artikel 54/15/4 is als volgt:
1° voor ondernemingen: 35%;
2° voor niet-ondernemingen andere dan natuurlijke personen: 50%;
3° voor niet-ondernemingen natuurlijke personen: 95%. In elk geval bedraagt de eigen bijdrage maximaal 500 euro.
```

### flemish-vlarebo-2007 p-52d56824866ccca2538ae2bf (context by lk-2b850880-32d2-48ec-812e-0a06536b7ed0)

```text
Het gecumuleerde bedrag van de cofinanciering voor het beschrijvend bodemonderzoek voor dezelfde bodemverontreiniging, dat aan een begunstigde toegekend wordt, kan niet meer dan 300.000 euro bedragen.
```

### flemish-vlarebo-2007 p-987cf6eaa684f45738283d65 (context by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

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

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (cited by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7, lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7, lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-soil-decree-2006 p-aeb9447882a808f53b660a05 (cited by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
§ 4. Als de OVAM op basis van het oriënterend bodemonderzoek van oordeel is dat er duidelijke aanwijzingen zijn dat de risicogrond is aangetast door een nieuwe bodemverontreiniging die de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, of door een ernstige nieuwe of historische bodemverontreiniging, maant ze binnen een termijn van zestig dagen na ontvangst van de ontvankelijke melding van sluiting de exploitant, vermeld in § 2, aan om een beschrijvend bodemonderzoek uit te voeren.
Als de OVAM op basis van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek van oordeel is dat de nieuwe bodemverontreiniging de bodemsaneringsnormen overschrijdt of dat er sprake is van een ernstige nieuwe of historische bodemverontreiniging, maant ze de exploitant, vermeld in § 2, binnen een termijn van zestig dagen na ontvangst van het verslag van beschrijvend bodemonderzoek of het verslag van oriënterend en beschrijvend bodemonderzoek aan om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
Op verzoek van de OVAM stelt de exploitant financiële zekerheden tot waarborg van de uitvoering van zijn verplichtingen, vermeld in het eerste en tweede lid. De Vlaamse Regering bepaalt de wijze waarop die financiële zekerheden worden gesteld.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
```

### flemish-soil-decree-2006 p-13e51997d1c93dcd4f24d7c6 (cited by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
§ 5. De exploitant, vermeld in § 2, is niet verplicht om op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg in te gaan, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij de grond in exploitatie heeft genomen. Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief aan die voorwaarden voldoet, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
In afwijking van het eerste lid is de exploitant, vermeld in § 2, alsnog verplicht in te gaan op de aanmaning tot het uitvoeren van een beschrijvend bodemonderzoek of bodemsanering en de eventuele nazorg, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie had.
De Vlaamse Regering stelt nadere regelen vast betreffende de behandeling van de aanvraag van de vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering en de eventuele nazorg uit te voeren. De Vlaamse Regering kan een termijn vaststellen waarbinnen de aanvraag tot vrijstelling, op straffe van onontvankelijkheid, bij de OVAM moet worden ingediend.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-00f837685556155237967b0f (context by lk-37c6075d-50ed-48a1-aa11-0bcc5251e9b7)

```text
§ 3. De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in § 1. Op straffe van niet-ontvankelijkheid wordt uiterlijk op de datum van de melding aan de OVAM een verslag van het oriënterende bodemonderzoek of, in voorkomend geval, een verslag van het oriënterende en het beschrijvende bodemonderzoek bezorgd. De melding moet, op straffe van niet-ontvankelijkheid, gedaan worden met een volledig ingevuld, gedagtekend en ondertekend meldingsformulier voor sluiting.
De Vlaamse Regering kan nadere regelen vaststellen betreffende de modaliteiten van deze melding.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-3b97731e-7026-40a6-a1c5-6492fec690fe, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-3b97731e-7026-40a6-a1c5-6492fec690fe, lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-3b97731e-7026-40a6-a1c5-6492fec690fe, lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-2cca5fe81c1c67f60c764283 (context by lk-42f60bb4-2a9f-426b-a63b-c32ffcde7c90)

```text
Voor zink: SW (x, y) = 6,454 + 64,27*log x + 20,85 * log y
Waarbij:
- SW(x): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot de decimaal:
- SW(x,y): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x % en een gehalte aan organisch materiaal van y %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: gehalte aan klei in het monster in %;
- y: gehalte aan organisch materiaal in het monster in %.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1°Het gemeten gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gemeten gehalte aan organisch materiaal ligt tussen 1 % en 10 %.
Als het gemeten gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gemeten gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(2) De streefwaarden voor de bodemkwaliteit voor dichloorbenzeen, trichloorbenzeen, en tetrachloorbenzeen gelden telkens als streefwaarde voor elke isomeer afzonderlijk.
(3) Onder totaal cyanide wordt begrepen: het gehalte aan anorganisch gebonden cyanide dat bestaat uit de som van de gehalten aan het vrije cyanide-ion; aan het complexgebonden en aan het in enkelvoudige metaalcyaniden gebonden cyanide met uitzondering van het in kobaltcomplexen gebonden cyanide en thiocyanaat-ionen.
(4) De zeven indicator-PCB’s (congeneren) zijn PCB28, PCB52, PCB101, PCB118, PCB138, PCB153 en PCB180.
(d) De streefwaarde voor de bodemkwaliteit houdt rekening met de detectielimiet.
```

### flemish-vlarebo-2007 p-904736a7f6c20137a91abee8 (cited by lk-42f60bb4-2a9f-426b-a63b-c32ffcde7c90)

```text
In de volgende gevallen kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken tijdens de uitvoering van de bodemsaneringswerken geen voorstel tot kleine of grote wijziging of aanvulling bij de OVAM indienen, maar moet hij de voorgestelde aanpassing aanvragen door een nieuw bodemsaneringsproject of een nieuw beperkt bodemsaneringsproject op te stellen :
1° door de voorgestelde aanpassing worden de maatregelen ter behandeling van de bodemverontreiniging, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, in die mate gewijzigd dat een bijkomende vergunning noodzakelijk is;
2° door de voorgestelde aanpassing wordt de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, ingedeeld in een hogere klasse krachtens de bepalingen van het decreet betreffende de omgevingsvergunning;
3° door de voorgestelde aanpassing is voor de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, krachtens de geldende regelgeving een milieueffectrapport of een veiligheidsrapport vereist;
4° de voorgestelde aanpassing heeft betrekking op de lozingswijze of houdt een aanpassing van de emissiegrenswaarden in;
5° door de voorgestelde aanpassing wordt een duidelijk onderscheidbare bodemverontreinigingskern die niet is opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject in de bodemsanering betrokken;
6° door de voorgestelde aanpassing wordt een bodemverontreiniging met verontreinigende stoffen met duidelijk andere stofeigenschappen dan de verontreinigende stoffen die in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject zijn opgenomen, in de bodemsanering betrokken;
7° door de voorgestelde aanpassing worden bijkomende gronden in de bodemsanering betrokken zonder dat het akkoord van de eigenaars en gebruikers van die gronden werd verkregen.
```

### flemish-vlarebo-2007 p-670f7b4066f693413d7e9a50 (context by lk-42f60bb4-2a9f-426b-a63b-c32ffcde7c90)

```text
In de gemeentelijke inventaris wordt minstens de volgende informatie over een grond opgenomen en beheerd :
1° de ligging van de grond : de kadastrale gegevens van de grond of een duidelijke ruimtelijke afbakening van de grond op basis van het coördinatenstelsel dat in het Vlaamse Gewest gehanteerd wordt en dat onweerlegbaar de ligging ten opzichte van de perceelgrenzen bepaalt;
2° de inrichtingen, vermeld in artikel 22, die op de grond gevestigd zijn of waren :
a) nummer, beschrijving en categorie van de inrichting, zoals ingedeeld in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
b) start- en einddatum van de exploitatie van de inrichting, als die informatie beschikbaar is;
3° de identiteit van de eigenaar.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (cited by lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-e3a53afd7249bb400305329b (context by lk-45aa47c3-86de-4877-b4cf-4cc3ce57ad33)

```text
§ 1. Bodemmaterialen die concentraties van stoffen bevatten die lager zijn dan of gelijk zijn aan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, kunnen vrij als bodem worden gebruikt.
```

### flemish-vlarebo-2007 p-398fe70d0ab612ccdf17f22b (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
b) de maatregelen die de opsteller van het bodemsaneringsproject voorstelt te nemen overeenkomstig artikel 10 of 21 van het Bodemdecreet en de termijnen waarbinnen die maatregelen zullen worden genomen;
c) de verenigbaarheid van het potentiële gebruik van de verontreinigde gronden na bodemsanering met de vigerende of voorlopig vastgelegde bestemming;
d) de beperkingen die tijdens of na de uitvoering van de bodemsanering zullen gelden krachtens artikel 72 van het Bodemdecreet;
e) de wijze waarop de tijdelijk of definitief weggenomen verontreinigende stoffen of delen van de bodem of opstallen zullen worden behandeld of verwerkt;
f) de beschrijving van de maatregelen die zullen worden genomen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
g) de weerslag van de uitvoering van de bodemsaneringswerken op de naburige gronden;
h) de activiteiten op de naburige gronden voor zover die een impact kunnen hebben op de bodemsanering;
i) de eventuele nazorg en de termijn waarvoor die van kracht is;
7° het schriftelijk akkoord, vermeld in artikel 56 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-c67d27b2fb9eb0cabccc5b20 (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een landmeter-expert, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken. De eigenaars en gebruikers van die gronden kunnen opmerkingen in het proces-verbaal van de plaatsbeschrijving laten opnemen.
```

### flemish-vlarebo-2007 p-613c441bfc3a8d82b7900450 (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Het beperkt bodemsaneringsproject wordt via het e-loket van de OVAM ingediend, zoals bepaald in de standaardprocedure, vermeld in artikel 57 en artikel 47, § 2, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-15d43f4eb81bffbf8a015780 (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Het beperkt bodemsaneringsproject is onontvankelijk in de volgende gevallen :
1° de kennisgeving van het beperkt bodemsaneringsproject wordt niet gedaan overeenkomstig artikel 90;
2° de OVAM is van oordeel dat de voorgestelde bodemsaneringswerken niet binnen een termijn van honderdtachtig dagen kunnen worden uitgevoerd;
3° de OVAM is van oordeel dat de voorgestelde bodemsaneringswerken meer dan slechts een beperkte impact hebben op mens en milieu.
Het beperkt bodemsaneringsproject is onvolledig als het niet minstens de gegevens, vermeld in artikel 91, bevat.
```

### flemish-vlarebo-2007 p-f81da76a2c5b607fb286e2b7 (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
...
```

### flemish-soil-decree-2006 p-495fa598aba771ad91d1021b (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond.
```

### flemish-soil-decree-2006 p-c13248e9a4fbf00dc1a55fb1 (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
Als bodemverontreiniging kan worden behandeld door bodemsaneringswerken die maximaal hon-derdtachtig dagen in beslag nemen en slechts een beperkte impact hebben op mens en milieu, kan in plaats van een bodemsaneringsproject een beperkt bodemsaneringsproject worden opgesteld, op voorwaarde dat de eigenaars en gebruikers van de gronden waarop bodemsaneringswerken zullen plaatsvinden die noodzakelijk zijn om het beperkt bodemsaneringsproject uit te voeren zich schriftelijk akkoord verklaren met de uitvoering van de bodemsaneringswerken. De beperkte impact kan nader omschreven worden in de standaardprocedure, vermeld in artikelen 57 en 47, § 2.
```

### flemish-soil-decree-2006 p-95fbebc445e1413100c5fa0e (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
§ 1. Tijdens de uitvoering van de bodemsaneringswerken kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken overgaan tot de uitvoering van een kleine wijziging of aanvulling van het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject overeenkomstig de standaardprocedure, vermeld in artikel 62.
De bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, meldt de kleine wijziging of aanvulling aan de OVAM die er akte van neemt. Dit gebeurt conform de standaardprocedure, vermeld in artikel 62.
De Vlaamse Regering bepaalt in welke gevallen en onder welke voorwaarden een kleine wijziging of aanvulling kan worden uitgevoerd.
```

### flemish-soil-decree-2006 p-2be65d9939e141e71c31b313 (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
§3. De Vlaamse Regering kan nadere regels vaststellen over de inhoud en de uitvoering van en de rapportage over de technische audit en de procesaudit, het auditverslag, de corrigerende maatregelen en het plan van aanpak.
```

### flemish-soil-decree-2006 p-5ff338290e4604382c720c37 (cited by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
De bepalingen van artikelen 47 en 48 zijn van overeenkomstige toepassing.
De bepalingen van artikel 47bis, §1, §2, en §3, eerste tot en met vijfde lid, zijn van overeenkomstige toepassing. De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de niet-ontvankelijkheid van het beperkt bodemsaneringsproject tot gevolg
```

### flemish-soil-decree-2006 p-d9dc8fd43804ca0f0b80fb8f (context by lk-45f21869-f95a-4b33-a615-bb9c5b8ea372)

```text
§1. De verplichting om op eigen kosten de bodemsanering voor de verontreiniging, vermeld in artikel 130, §2, uit te voeren, rust op de beheerder van de waterbodem.
Als in het waterbodemonderzoek wordt vastgesteld op welke grond de verontreiniging van de waterbodem en van de gronden die verontreinigd zijn als gevolg van de verspreiding van de waterbodem of het oppervlaktewater tot stand gekomen is, rust in afwijking van het eerste lid de saneringsplicht voor de verontreiniging op de persoon, vermeld in artikel 22.
Als in het waterbodemonderzoek wordt vastgesteld op welke grond of gronden een deel van de verontreiniging van de waterbodem en van de gronden die verontreinigd zijn ten gevolge van de verspreiding van de verontreiniging van de waterbodem of het oppervlaktewater tot stand gekomen is, rust in afwijking van het eerste en het tweede lid, de saneringsplicht voor de verontreiniging gezamenlijk op de beheerder van de waterbodem en de persoon of personen, vermeld in artikel 22. De (pre)financiering van de gezamenlijke verplichting tot bodemsanering gebeurt door de saneringsplichtige personen volgens een verdeelsleutel die de OVAM op basis van de beschikbare gegevens naar alle redelijkheid vaststelt. De Vlaamse Regering bepaalt nadere regels voor de vaststelling van de verdeelsleutel.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM over de verdeelsleutel, vermeld in het derde lid, beroep aantekenen bij de Vlaamse Regering, conform artikel 153 tot en met 155.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-063c3a200428a00c97dc32d5 (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a, lk-554d663e-8b4d-455a-8365-baf03cd53cee)

```text
Om als bodembeheerorganisatie erkend te worden en erkend te blijven, moet de organisatie aan al de volgende voorwaarden voldoen :
1° opgericht zijn als een vereniging zonder winstoogmerk conform het Wetboek van vennootschappen en verenigingen;
2° voldoende representatief zijn voor de verschillende sectoren die betrokken zijn bij het gebruik van bodemmaterialen. Een bodembeheerorganisatie is representatief als in de raad van bestuur twee of meer beroepsorganisaties die voldoende representatief zijn voor de sectoren die bij het gebruik van uitgegraven bodem betrokken zijn, een mandaat bekleden;
3° uitsluitend als statutair doel hebben om de taken die in dit besluit zijn toegewezen, uit te voeren, studiewerk over bodemmaterialen te verrichten en informatie en advies over bodemmaterialen te verstrekken. Voor de uitvoering van haar taken beschikt de bodembeheerorganisatie over een kwaliteitsborgingssysteem dat de OVAM heeft goedgekeurd;
4° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van bodemkunde of geologie, fysica en scheikunde hebben;
5° een of meer natuurlijke personen in dienst hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
6° een of meer natuurlijke personen in dienst hebben die een grondige kennis van dit hoofdstuk hebben;
7° een of meer natuurlijke personen in dienst hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
8° een of meer natuurlijke personen in dienst hebben die een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
9° voldoen aan een kwaliteitsborgingssysteem dat de organisatie in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van de uitvoering van steekproefsgewijze werfcontroles en van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
f) een register waarin onregelmatigheden worden vastgesteld conform de bepalingen van het kwaliteitsborgingssysteem, vermeld in punt 3° ;
10° beschikken over een procedure die de organisatie in staat stelt bodemmaterialen te traceren, met inbegrip van het traceren via een niet-erkende tussentijdse opslagplaats, een niet-erkend grondreinigingscentrum of een niet-erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie;
11° beschikken over een procedure die de organisatie in staat stelt om een gesloten volumebalans voor de vrijgekomen bodem- en andere materialen te kunnen opmaken;
12° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
13° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-b8f6596f4517a004d3865321 (cited by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
Voor de uitvoering van de werken, vermeld in artikel 173, en voor het transport van de bodemmaterialen is de uitvoerder van de werken en de vervoerder van bodemmaterialen aangemeld bij een erkende bodembeheerorganisatie.
Voor de opslag en de behandeling van bodemmaterialen is de tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie aangemeld bij een erkende bodembeheerorganisatie.
De aanmelding bij een erkende bodembeheerorganisatie wordt gedaan met de volgende administratieve gegevens : naam, straat en nummer, postnummer en gemeente, land, telefoonnummer, faxnummer, contactpersoon, e-mailadres, voor Belgische ondernemingen het ondernemingsnummer en voor buitenlandse ondernemingen het btw-nummer.
```

### flemish-vlarebo-2007 p-bf45410f94ed1d44358ad3be (context by lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a)

```text
De verplichting om het technisch verslag op te maken berust bij de initiatiefnemer van de werken.
De verplichting om het technisch verslag op te maken kan door de volgende inrichtingen worden overgenomen :
1° een vergunde inrichting als vermeld in subrubriek 20.3.5 of rubriek 30 van bijlage 1 van VLAREM II, voor de bodemmaterialen die die inrichting aanvaard heeft met het oog op de verwerking ervan;
2° een grondreinigingscentrum, vergund conform de bepalingen van de bevoegde overheid, voor de bodemmaterialen die dat centrum aanvaard heeft met het oog op de reiniging ervan;
3° een tussentijdse opslagplaats, waarbij aan de vergunnings- of meldingsplicht voldaan is, voor bodemmaterialen die die opslagplaats aanvaard heeft;
4° een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, vergund conform de bepalingen van de bevoegde overheid, voor de bagger- en ruimingsspecie die die inrichting aanvaard heeft.
```

