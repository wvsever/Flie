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
  "seconds": 11.3,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 50c1c711fba127848c9c63296472d5d099a4ad16"
 }
]
```

## lk-5c36ca44-d80c-413f-8f4a-8fd254859768

- inputSha256: `08ba299078fbafff08c464bee9b987ef43b9567c479894f5e2b764c14e31ec34`
- dependencyDigests: `{"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1": "f230355d4b575ef6926b1dda7b0315fd97fa277907fe54f5f8dc27feddf41e28"}`
- passages: flemish-soil-decree-2006/p-57b7c3e74700a3ce3dc6c76c (context), flemish-soil-decree-2006/p-9ac023e6425904203235d8f3 (cited), flemish-soil-decree-2006/p-69ce5045289f876e7699f356 (cited), flemish-soil-decree-2006/p-f80d129330c5a1eba447b446 (context), flemish-soil-decree-2006/p-3e1e67f8a595e9e6ed4652cf (context), flemish-soil-decree-2006/p-f94e5b10442cf446831f0690 (cited), flemish-soil-decree-2006/p-c755b3cabfb0f7fb15bca131 (context), flemish-dabm-decree-1995/p-158ffac758f2021ea0457270 (context), flemish-dabm-decree-1995/p-7fdb0fe928b1eb219d2a4d52 (cited), flemish-dabm-decree-1995/p-c5e8ab9f5bd6ce124bed1b2d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c36ca44-d80c-413f-8f4a-8fd254859768","kind":"obligation","title":"Soil Decree art. 47ter, § 2, last sentence, with DABM art. 4.4.5, § 2 (versions from 1 December 2025): where the soil remediation project includes activities that require a project-MER (art. 47ter, § 1), the soil remediation project must in any case contain the data DABM art. 4.4.5, § 2 requires of a project-MER","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9ac023e6425904203235d8f3","versionId":"1514081","versionStart":"2025-12-01","quote":"§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-69ce5045289f876e7699f356","versionId":"1514081","versionStart":"2025-12-01","quote":"In ieder geval worden in het bodemsaneringsproject de gegevens opgenomen, vermeld in artikel 4.4.5, §2, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-f94e5b10442cf446831f0690","versionId":"1535204","versionStart":"2025-12-01","quote":"§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-7fdb0fe928b1eb219d2a4d52","versionStart":"2025-12-01","quote":"§2. Het project-MER bevat ten minste al de volgende gegevens:\n1° een beschrijving van het project met informatie over de locatie, het ontwerp, de omvang en andere relevante kenmerken van het project;\n2° de gemotiveerde scoping; hierbij wordt rekening gehouden met de bepalingen van hoofdstuk 2, afdeling 2, van deze titel;\n3° een beschrijving van de mogelijk aanzienlijke milieueffecten van het project;\n4° een beschrijving van de kenmerken van het project of de geplande maatregelen om de mogelijk aanzienlijke nadelige milieueffecten te vermij-den, te voorkomen of te beperken en, als dat mogelijk is, te compenseren;\n5° een beschrijving van de redelijke alternatieven die de initiatiefnemer heeft onderzocht en die, onder meer rekening houdend met het doel en de geogra-fische werkingssfeer van het project, relevant zijn voor het project en de specifieke kenmerken ervan, met opgave van de belangrijkste motieven voor de gekozen optie, in het licht van de milieueffecten van het project;\n6° een niet-technische samenvatting van de gegevens, vermeld in punt 1° tot en met 5°;\n7° alle aanvullende informatie als vermeld in bijlage II, die bij dit decreet is gevoegd, die van belang is voor de specifieke kenmerken van een bepaald project of projecttype en voor de milieuaspecten die daardoor kunnen worden beïnvloed."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-7fdb0fe928b1eb219d2a4d52","versionStart":"2025-12-01","quote":"Het project-MER bevat de informatie die redelijkerwijze mag worden vereist om tot een gemotiveerde conclusie over de aanzienlijke milieueffecten van het voorgenomen project te komen. In het project-MER wordt rekening gehouden met:\n1° de bestaande kennis en beoordelingsmethoden;\n2° de inhoud en het detailleringsniveau van het project."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9ac023e6425904203235d8f3","versionId":"1514081","versionStart":"2025-12-01","quote":"met dien verstande dat \"initiatiefnemer\" gelezen moet worden als \"de persoon die tot bodemsanering overgaat\"."}],"actor":{"text":"Person undertaking soil remediation who draws up and notifies the soil remediation project. The last sentence of art. 47ter, § 2 is passive and names no actor; § 1 reads 'initiatiefnemer' in the applicable DABM provisions as 'the person undertaking soil remediation'.","evidenceIds":["e2","e6"]},"action":{"text":"Includes in the soil remediation project at least the data of DABM art. 4.4.5, § 2: (1) a description of the project with information on its location, design, size and other relevant features; (2) the reasoned scoping; (3) a description of the likely significant environmental effects; (4) a description of the project features or planned measures to avoid, prevent or reduce and, where possible, offset likely significant adverse effects; (5) a description of the reasonable alternatives studied, with the main reasons for the option chosen in the light of the environmental effects; (6) a non-technical summary of (1) to (5); (7) the additional information of DABM annex II relevant to the specific features of the project or project type and the environmental aspects likely to be affected. The information is what may reasonably be required to reach a reasoned conclusion on the significant environmental effects, taking account of existing knowledge and assessment methods and of the content and level of detail of the project.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"Only in the case of art. 47ter, § 1: the soil remediation project includes activities for which a project-MER must be drawn up under the DABM decree of 5 April 1995 or on the basis of OVAM's decision under art. 47bis, § 3 (taken on the project-m.e.r. screening as part of the decision on admissibility and completeness). A screening decision that no project-MER is needed does not trigger this rule.","evidenceIds":["e1","e2","e3"]}],"limitations":["Versions read: Soil Decree art. 47ter (Codex version 1514081, from 1 December 2025, no future version archived), art. 47bis, § 3 (version 1535204, from 1 December 2025) and DABM art. 4.4.5, § 2 (archived consolidated text, heading 'vanaf 2025-12-01'); the publisher dates are not a verified effective period.","DABM annex II and the further rules the Flemish Government may set on the content of the project-MER (DABM art. 4.4.5, § 2, last sentence) were not read; their content stays unknown. Under art. 47ter, § 1 the Soil Decree's own provisions apply instead of DABM arts. 4.4.3, 4.4.5, § 2, 4.4.7, 4.4.9 and 4.5.1, so the DABM content list reaches the soil remediation project through this sentence, not through DABM art. 4.4.5 itself; who must draw up the data (for example whether an accredited MER coordinator is required) is not settled by this record.","Under art. 47bis, § 3, OVAM's decision that a project-MER must be drawn up makes the soil remediation project incomplete by operation of law (stated in lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1). The optional pre-notification advice request is stated in lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f.","LR5 improvement 2026-12-16: split from the compound record lk-0b160003-b110-4e16-8016-000000004dbe (see the reviews named in lk-ceac734f-80e0-4a0c-9630-9d0556d02e9f); this successor states the mandatory content rule with its art. 47ter, § 1 condition and lists the DABM art. 4.4.5, § 2 data. Quotations re-checked against the archived texts.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a project, site or person is covered, nor that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-b110-4e16-8016-000000004dbe","evidenceIds":["e2"],"note":"Atomic successor: the mandatory project content rule (art. 47ter, § 2, last sentence, with DABM art. 4.4.5, § 2)."},{"type":"DEPENDS_ON","target":"lk-a2ee6cd9-ef90-4c89-b081-101da5d701d1","evidenceIds":["e1","e3"],"note":"Art. 47ter, § 1 makes the rule depend on a project-MER being required under the DABM or by OVAM's screening decision under art. 47bis, § 3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived versions of Soil Decree arts. 47bis and 47ter and DABM art. 4.4.5, the latest version start among the quoted passages. An earlier version may have applied before this date. Transitional rule, not archived and so not proven here: according to art. 139, § 2, of the decree of 17 May 2024 on environmental impact assessment (Gazette 6 August 2024), read in Codex Vlaanderen on 24 December 2026, a project-MER notified, or a screening note or exemption request submitted, to the authority before that decree entered into force on 1 December 2025 is still handled under the older DABM articles. That text does not mention soil remediation projects, so its effect on them is unclear."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717

- inputSha256: `9d2fef044f62b1e9cb9212a7fdcde6b285556803ab9bca8497d1828734cf7e0f`
- dependencyDigests: `{"lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3": "bf2a6c9c36465e5dfaf8ccac0ba3c57160ed103b830fc3cbe2d5569301c8980a"}`
- passages: flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (context), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (cited), flemish-soil-decree-2006/p-a2be85c2c69ac81a0705d1c5 (context), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717","kind":"exception","title":"Soil Decree art. 12, § 1, first and second paragraphs (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): the operator is not obliged to carry out the descriptive soil investigation or soil remediation of new soil contamination if OVAM, on the basis of the land's file or the operator's reasoned position, finds that the operator cumulatively did not cause the contamination itself and that it arose before the operator became operator on the land; where this holds for part of the contamination, the operator is exempted for that part","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-4861674f5752aac13d119f17","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam."}],"actor":{"text":"The operator (exploitant) referred to in art. 11, first paragraph, 1°.","evidenceIds":["e1"]},"action":{"text":"Is not obliged to carry out the descriptive soil investigation or the soil remediation (exempted from the remediation duty).","evidenceIds":["e1"]},"conditions":[{"text":"OVAM so finds on the basis of the land's file (dossier van de grond) or the operator's reasoned position (gemotiveerd standpunt).","evidenceIds":["e1"]},{"text":"Both conditions are met cumulatively: (1°) the operator did not cause the soil contamination itself, and (2°) the contamination arose before the moment the operator became operator on the land.","evidenceIds":["e1"]},{"text":"Where OVAM finds the conditions met for part of the contamination only, the operator is exempted for that part.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 12, § 3: the operator is nevertheless obliged if OVAM shows that a legal predecessor (rechtsvoorganger) caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership (separate record).","evidenceIds":["e3"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248586) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429110) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 12, § 1 in the future version (version 1429110, passage p-f1af77cb8f3329521a605975, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248586) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","When the operator is exempted, the duty passes to the user and then the owner under art. 11, first paragraph, 2° and 3°.","Procedure (not part of this record): the reasoned position must reach OVAM within 90 days after receipt of OVAM's letter pointing out the duty, on pain of inadmissibility (VLAREBO art. 51, lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed); art. 12, § 5 lets the Flemish Government set the handling, transferability and lapse of the exemption, which VLAREBO implements in part (not re-read here). Art. 16, § 3 limits certain ownership- or custody-based liability of a person meeting the art. 12, § 1 or § 2 conditions; not recorded here.","Negative scenario: an operator whose own activity on the land caused the contamination, or who was already operator when it arose, does not meet the cumulative conditions and remains obliged.","Exceptions checked in arts. 11, 12 (§§ 3-5), 16, 105 and 110: only § 3 derogates from the exemption itself.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3","evidenceIds":["e1","e4"],"note":"Art. 11, 2° names exemption 'op grond van artikel 12, § 1' of the operator that lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3 records as primarily liable."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 12, which holds the whole exemption quoted here. Art. 11, quoted only for the link with the operator's duty, is archived in the version of 1 April 2018; the same words stood in the Codex on 1 January 2015 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows only the publisher's placeholder end 31 December 2999, not a real end date. An adopted future version without a set start date keeps the quoted wording. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-942e4985-7993-482d-bbd0-b412ae9d27d1

- inputSha256: `eb4c63ad7b3df2bf6d2d8b91b23093a31c6be003388322ca8c895a65469e8d27`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-09ebf02a9f42d7279c66e14b (context), flemish-soil-decree-2006/p-b456f89019a75ff3a172411b (cited), flemish-soil-decree-2006/p-743fb1bd6d5a1f144d8aee4c (context), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (cited), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-942e4985-7993-482d-bbd0-b412ae9d27d1","kind":"deadline","title":"Soil Decree art. 22, third paragraph (current version from 20 July 2024), with arts. 153 and 154, § 1 (not in the future versions, commencement unknown): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decisions under art. 22, first and second paragraphs (summons and term), by registered letter or delivery against receipt within thirty days after notification (the term's start day and its expiry computed under art. 4, § 1) and with a copy of the decision, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-b456f89019a75ff3a172411b","versionId":"1510477","versionStart":"2024-07-20","versionEnd":"2999-12-31","quote":"Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;"},{"id":"e10","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;"},{"id":"e11","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs."},{"id":"e12","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e13","sourceId":"flemish-soil-decree-2006","passageId":"p-a237270a7b9f6297d0ff84d7","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt."}],"actor":{"text":"Any interested party (alle belanghebbenden), such as the operator, user or owner OVAM summoned.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decisions under art. 22, first and second paragraphs, in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, with a copy of the contested decision, each on pain of inadmissibility.","evidenceIds":["e3","e4"]},{"text":"Other documents the Flemish Government prescribes must also be attached, on pain of inadmissibility (art. 154, § 1, second paragraph); whether such implementing rules exist was not read and is unknown.","evidenceIds":["e5"]},{"text":"Art. 4, § 2 allows notifications, communications and procedures under the decree and its implementing orders, as determined by the Flemish Government, to take place digitally under rules the Flemish Government sets; whether such rules provide a digital route for this appeal was not read and is unknown.","evidenceIds":["e13"]},{"text":"The appeal is non-suspensive.","evidenceIds":["e2"]},{"text":"Scope of review (art. 155, § 1): a full appeal where the decision concerns the designation of the remediation-liable person or exemption, except for parts in which OVAM ruled as soil remediation expert; otherwise a marginal review of manifest unreasonableness. Which of the two applies to a summons or a term decision under art. 22 is a reading of the text, not settled (see the limitations).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Art. 153 does not apply to cases for which the appeal procedure of arts. 146 to 152 is laid down.","evidenceIds":["e2"]}],"timing":[{"text":"Thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"Start of the term (art. 4, § 1, version from 1 April 2019, which applies to the terms in the decree unless a provision says otherwise; art. 154, § 1 sets no other start rule): where OVAM notified the decision by registered letter with acknowledgment of receipt, on the first day after the day the letter was offered at the addressee's domicile or registered or administrative seat (1°); by registered or ordinary letter, on the third working day after the day the letter was handed to the postal services, unless the addressee proves otherwise (2°); by delivery against receipt, on the day after the date of the receipt (3°); a digital notification is not covered by art. 4, § 1 and its start day is unknown.","evidenceIds":["e3","e8","e9","e10","e11"]},{"text":"End of the term (art. 4, § 1, last paragraph): it expires at midnight of its last day; if the last day is a Saturday, Sunday or legal holiday, it expires on the next working day.","evidenceIds":["e12"]}],"quantities":[{"text":"30 days, counted from the start day under art. 4, § 1 and extended to the next working day when the last day is a Saturday, Sunday or legal holiday.","evidenceIds":["e3","e8","e12"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1510477) is dated from 20 July 2024 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429111) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Versions: art. 153 from 14 February 2009 (Codex 1124492) and art. 154, § 1 from 20 August 2026 (Codex 1548629), both with publisher end 2999-12-31; their future versions (start 3000-01-01) read only '...'. What appeal route, if any, replaces this one once the future versions take effect is unknown.","Art. 155, § 1 makes the appeal a full appeal where it concerns an OVAM decision on the designation of the remediation-liable person ('de aanduiding van de saneringsplichtige') or on exemption, except for parts in which OVAM ruled as soil remediation expert, and limits it to a marginal review of manifest unreasonableness in other cases. On its wording a summons under the first paragraph, which designates the operator, user or owner, appears to be such a designation and so a full appeal, while a term decision under the second paragraph appears to fall under the marginal review; both are readings of the text, not settled, and the scope of review is unknown. Art. 154, § 2 and art. 155, §§ 2-3 are not recorded here. The appeal against an art. 23 exemption decision (art. 23, § 4, current version 1248590, passage p-14c2349752953b82f8752a96) is not recorded here, and no other record was found to cover it.","The appeal (art. 153) is 'niet-schorsend' (non-suspensive): lodging it does not by itself suspend OVAM's decision.","Negative scenario: an appeal lodged after the thirty-day term computed under art. 4, § 1 has expired (start day per mode of notification; rollover to the next working day when the last day is a Saturday, Sunday or legal holiday) is inadmissible.","The removal of this appeal in the future version (commencement unknown) is recorded in lk-7dec08d7-a6ed-4501-b50f-67640de4adba.","LR5 improvement 2026-12-11: added the Government's power to prescribe further documents on pain of inadmissibility (art. 154, § 1, second paragraph; implementing rules unread) as a condition, and quoted art. 155, § 1 for the scope of the appeal, stated as a reading with the scope unknown.","LR5 improvement 2026-12-11: arts. 154 and 155 are archived only in their current versions from 20 August 2026 (Codex 1548629, 1548630); earlier versions are not in the archive. For a decision notified before 20 August 2026 the applicable form, term and appeal scope are unverified.","LR5 improvement 2026-12-11: the timing now applies art. 4, § 1 (version from 1 April 2019, the only archived version), quoted as evidence: the thirty days start on the day that provision sets for the mode of notification and a term ending on a Saturday, Sunday or legal holiday runs to the next working day; the negative scenario no longer counts the thirty days from the notification itself. 'Werkdag' is not defined in the passage read, and which mode OVAM uses for a given decision is a fact of the notification.","LR5 improvement 2026-12-11: added the art. 4, § 2 digital route (version from 1 April 2019, e13) as a condition, as in the sibling appeal records, so the registered-letter form is not read as the only possible route; the art. 23, § 4 note now cites its passage and states that no record covers it.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen versions of arts. 154 and 155 of the Soil Decree, the latest version start among the quoted passages. The quoted § 1 may already have applied before this date: according to arts. 59 and 60 of the amending decree of 26 June 2026 (Gazette 10 August 2026), read in Codex Vlaanderen on 24 December 2026 but not archived, these versions changed only § 2 of each article. The earlier versions are not archived, so an earlier start is not proven here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date is fixed. The archive shows that the quoted versions of arts. 22, 153, 154 and 155 end on a date that the Flemish Government still has to set (publisher's placeholder 31 December 2999); the future version of art. 22 no longer contains this appeal, and the future versions of arts. 153 to 155 in the archive, without a start date, show only '...'; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432

- inputSha256: `dc0a2309f6ea4c9d41e55577543886a1a711b8c021638b5e771ae285fc93035d`
- dependencyDigests: `{"lk-33fd2903-a44e-4262-b76d-eb5a764e732c": "7dcf63658a0334b33dc7dee0dc541b74129a8683dfbc64e0074290db5e812c13"}`
- passages: flemish-soil-decree-2006/p-538201fd0ff013232e300e21 (cited), flemish-soil-decree-2006/p-00f315c45b74f019ecac6e33 (cited), flemish-soil-decree-2006/p-935bc585d513ad41f4d0e95d (context), flemish-soil-decree-2006/p-c548b93771d98526c76d439c (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-soil-decree-2006/p-638906df8d1b006ada7e623b (context), flemish-soil-decree-2006/p-cd3d670d7d2b5fc04d11d1c0 (cited), flemish-soil-decree-2006/p-e39af1f37324af9f3400134b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432","kind":"obligation","title":"Soil Decree art. 16, § 2 (version from 23 February 2017): if the emission that brought about the soil contamination came from an installation or activity subject to a permit or notification under title V DABM, its operator is liable for the costs and damage of § 1, instead of the person who caused the contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-00f315c45b74f019ecac6e33","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-538201fd0ff013232e300e21","versionId":"1256766","versionStart":"2017-02-23","quote":"§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;"},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-cd3d670d7d2b5fc04d11d1c0","versionId":"1248591","versionStart":"2015-01-01","quote":"wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995."}],"actor":{"text":"The operator (exploitant) of the installation or activity from which the emission came.","evidenceIds":["e1","e4"]},"action":{"text":"Is liable for the costs made in accordance with the decree for the descriptive soil investigation, the soil remediation and the other measures referred to in chapter VI, and for the damage caused by those activities or measures.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The emission that brought about the soil contamination came from that installation or activity. An emission is any introduction by people of polluting factors into the air, the soil or the water.","evidenceIds":["e1","e3"]},{"text":"The installation or activity is subject to a permit or notification under title V of the decree of 5 April 1995 (DABM). In that title the operator is the natural or legal person that operates a classified installation or for whose account it is operated.","evidenceIds":["e1","e4"]}],"exceptions":[{"text":"Historical soil contamination: liability follows the rules that applied before 29 October 1995 (art. 25, § 1; held in lk-fd98c6f4-51f8-4cf1-b74c-1eeb6c2b70fa).","evidenceIds":["e5"]}],"limitations":["Version dates are publisher metadata (Codex Vlaanderen), not verified legal applicability. Art. 16 is quoted in Codex version 1256766 (from 23 February 2017), without an end date and without an archived future version; earlier versions are not archived. The DABM definition is quoted in the archived text from 3 November 2026. The authentic Belgian Official Gazette text and any amendment after the archive date were not read.","Cost liability is not the same as the duty to remediate: arts. 11 and 12 name the operator, user or owner of the land where the contamination arose. Art. 13 lets the person who had to remediate recover the costs from the person liable under art. 16, and art. 82 does the same for costs of measures after an incident (schadegeval). These recourse rules are not recorded here.","The text of § 2 does not itself name the object of the liability; it is read as the costs and damage named in § 1, because § 2 departs from § 1 with 'echter'. It names no fault or causation condition for the operator. Whether a defence such as force majeure or an act of a third party applies is not stated in the articles read and is unknown.","Whether a contractor working on a client's land is itself the operator of a classified installation or activity there depends on the classification list and the facts and is unknown here. If the client is the operator, § 2 points to the client; whether the contractor who actually caused the emission then remains liable under other law was not determined (art. 18 keeps other rights intact).","Joint and several liability of several liable persons (art. 17) and the cap for a mere owner or keeper (lk-24e72833-1ef7-458a-961e-2fd2b04a6753) are separate rules. For mixed contamination, art. 27 decides whether the regime for new or historical contamination applies.","LR5 improvement 2026-12-23: split from the compound record lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360, which an Opus initial review (claude-20261223-rv3c) found joined two liability rules with a different liable person and trigger; this record states § 2, the liability of the operator. Quotations re-checked against the archived Codex text. The original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice, no executable rule, eligibility determination or government submission."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-34b8c8e3-ec54-4fe6-817d-03bbfb3a4360","evidenceIds":["e1"],"note":"Atomic successor of the compound record on art. 16, §§ 1 and 2: liability of the operator."},{"type":"EXCEPTION_TO","target":"lk-33fd2903-a44e-4262-b76d-eb5a764e732c","evidenceIds":["e1"],"note":"§ 2 departs from § 1 ('echter'): the operator, not the person who caused the contamination, is liable."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-23","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 16, which holds the liability rule. The definitions of operator (DABM art. 5.1.1, 4°) and emission (Soil Decree art. 2, 12°) are quoted from the archived versions of 3 November 2026 and 22 June 2024; the same words stood in the Codex on 23 February 2017 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3

- inputSha256: `bf2a6c9c36465e5dfaf8ccac0ba3c57160ed103b830fc3cbe2d5569301c8980a`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (cited), flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (context), flemish-soil-decree-2006/p-c131c6ea2ae4af0d11c30f14 (cited), flemish-soil-decree-2006/p-78c424dada467c41a117b496 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context), flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (context), flemish-soil-decree-2006/p-92dd74a43c0e9dfe587778da (context), flemish-soil-decree-2006/p-cfc966c107c479403edefab8 (cited), flemish-soil-decree-2006/p-d52ebd4676ffa99bbb35f11c (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context), flemish-permit-decree-2014/p-e3bce8f58a902759d9533668 (context), flemish-permit-decree-2014/p-190f1bbeb524ddd7616187df (cited), flemish-permit-decree-2014/p-3c75348e7b58c98b2a52e18d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3","kind":"obligation","title":"Soil Decree art. 11, first paragraph, 1° (current version from 1 April 2018; the future version, commencement unknown, keeps this wording): in the cases of art. 9, the duty to carry out the descriptive soil investigation and the soil remediation of contaminated land rests first on the operator (exploitant under DABM title V) of a permit- or notification-bound installation or activity established on the land where the soil contamination arose","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant, vermeld in titel V;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-a7dfa620d8ce06db27a9f853","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-c131c6ea2ae4af0d11c30f14","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;"},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;"},{"id":"e9","sourceId":"flemish-soil-decree-2006","passageId":"p-cfc966c107c479403edefab8","versionId":"1478420","versionStart":"2024-04-15","quote":"§ 1. Bodemsanering is er bij nieuwe bodemverontreiniging op gericht om de richtwaarden voor de bodemkwaliteit te realiseren."},{"id":"e10","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;"},{"id":"e12","sourceId":"flemish-permit-decree-2014","passageId":"p-190f1bbeb524ddd7616187df","versionId":"1254717","versionStart":"2017-02-23","quote":"4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;"},{"id":"e13","sourceId":"flemish-permit-decree-2014","passageId":"p-190f1bbeb524ddd7616187df","versionId":"1254717","versionStart":"2017-02-23","quote":"5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;"}],"actor":{"text":"The operator (exploitant, as referred to in title V of the decree of 5 April 1995 on general provisions on environmental policy, DABM) of an installation or activity that is subject to a permit or notification duty under that title and is established on the land where the soil contamination arose. Under the archived DABM (art. 5.1.1, 4° and 5°, version from 3 November 2026) the exploitant is the natural or legal person who operates a classified installation or for whose account it is operated, and operating includes starting and carrying out classified activities.","evidenceIds":["e2","e10","e11"]},"action":{"text":"Bears the duty to carry out a descriptive soil investigation (beschrijvend bodemonderzoek) and soil remediation (bodemsanering) with regard to the contaminated land.","evidenceIds":["e1"]},"conditions":[{"text":"Only in the cases referred to in art. 9: a descriptive soil investigation is carried out when there are clear indications that the soil contamination exceeds or threatens to exceed the soil remediation standards, and remediation follows when the investigation shows that those standards are exceeded.","evidenceIds":["e1","e3","e4"]},{"text":"The installation or activity must be established on the land where the contamination arose, defined as land where an emission takes or took place that directly or indirectly contaminated the soil.","evidenceIds":["e2","e6"]},{"text":"Art. 10, § 1 sets the remediation aim for new soil contamination (arisen after 28 October 1995); historical contamination is handled under art. 22 (separate records).","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"The operator is not obliged where OVAM, on the basis of the land's file or the operator's reasoned position, finds that it cumulatively did not cause the contamination itself and that the contamination arose before it became operator on the land (art. 12, § 1; separate record), subject to art. 12, § 3.","evidenceIds":["e7"]},{"text":"Art. 9, §§ 2 and 4 do not apply to damage cases (schadegevallen) handled under arts. 74 to 82; how this affects the art. 11 duty in such a case was not determined.","evidenceIds":["e5"]}],"timing":[{"text":"Art. 9 requires the investigation and the remediation 'onverwijld' (without delay); OVAM may set a term under art. 11, second paragraph (separate record).","evidenceIds":["e3","e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 11, first paragraph in the future version (version 1429109, passage p-b922d947a552bccd23824377, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1329942) quoted here; the future version keeps the first paragraph word for word. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. A contractor that itself carries out a permit- or notification-bound classified installation or activity on a client's land may be its operator (see the DABM line below; whether it is 'gevestigd' there is unknown). Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","Negative scenario: on land where no permit- or notification-bound installation or activity is established, there is no operator under 1°, and the duty passes to the user (2°) or owner (3°) of the land (separate records). Contamination established to have arisen before 29 October 1995 is historical and falls under arts. 19-23, not art. 11.","Exceptions checked in arts. 9, 12, 13-18, 27, 105, 110 and 132 of the archived text: besides art. 9, § 5 and art. 12, § 1 (with § 3), the transfer rules of arts. 105 and 110 set separate exemptions for transferors, not recorded here.","Not covered here: the separate cost liability of whoever caused the contamination (art. 16; for historical contamination art. 25), the remediation duty's financing rules (arts. 13-15) and the separate investigation duties on the transfer of land (arts. 101 ff., with exemptions in arts. 105 and 110).","LR5 improvement 2026-12-11: the DABM definition was read in the archive (flemish-dabm-decree-1995, art. 5.1.1, passage p-a3b8677900575155d26288ba; only the version from 3 November 2026 is archived, so whether earlier versions read the same is unverified). In title V the exploitant is the natural or legal person who operates a classified installation or for whose account it is operated (4°), and 'exploiteren' includes starting and carrying out classified activities (5°); temporary installations and activities linked to a construction site (at most one year) are those the Flemish Government designates (11°). So a contractor that itself carries out a permit- or notification-bound classified installation or activity on a client's land may be its operator, not only a possible user. Which of a contractor's site activities are classified (the classification list, indelingslijst, was not read) and whether a temporary site installation or activity is 'gevestigd' on the land where the contamination arose within the meaning of this provision are not settled by the archived text and remain unknown.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-03-23","evidenceIds":["e3","e4","e5","e12","e13"],"note":"Start of the archived Codex Vlaanderen version of Soil Decree art. 9, the latest start among the quoted Soil Decree passages. The definitions of operator and operating in DABM art. 5.1.1, 4° and 5°, are quoted in the version from 3 November 2026, but they are older: art. 177 of the Environmental Permit Decree inserted them with the same words from 23 February 2017. Art. 11 itself is archived in a version from 1 April 2018; earlier versions of arts. 2, 9 and 10 are not archived, so an earlier start is not proven here. The limitation that calls the earlier wording of the DABM definition unverified was written before art. 177 was read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date is fixed. The archive shows that the quoted versions of arts. 11 and 12 end on a date that the Flemish Government still has to set (publisher's placeholder 31 December 2999); their future versions in the archive, without a start date, keep the quoted text of art. 11, first paragraph, and art. 12, § 1; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06

- inputSha256: `d91d23eeb3fe7a871f3c0067a8633ce57f087ebd7fbec20823dbc5fb838bceae`
- dependencyDigests: `{"lk-3822e406-7c93-48de-b95e-4255060ffcd3": "4148d33401b5286d20e7bf42126b608142aa130699b1ab320739e55e78d35d89"}`
- passages: flemish-soil-decree-2006/p-d39862839ecea9f602fc9987 (context), flemish-soil-decree-2006/p-9d20fa8782c8bd5c6a173584 (cited), flemish-soil-decree-2006/p-bcb362d4612071d6ae150623 (context), flemish-soil-decree-2006/p-947cea77898d49958aee24c6 (context), flemish-soil-decree-2006/p-79fe547ed71c75817acf51e2 (cited), flemish-soil-decree-2006/p-60d959765e9fd812090cc1a8 (context), flemish-soil-decree-2006/p-f5d0c1bcb437888ef9852571 (context), flemish-soil-decree-2006/p-e354834b6aef262b42c395a0 (cited), flemish-soil-decree-2006/p-4b3e197738f65128461ebd22 (context), flemish-soil-decree-2006/p-fee08f0fb91634344777a0e5 (context), flemish-soil-decree-2006/p-9be3b495b3658523159c337e (cited), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-ee692fe745af6021a41f48ef (cited), flemish-soil-decree-2006/p-77e160a1c0cd4549bcb8e9b6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06","kind":"deadline","title":"Soil Decree art. 27, § 1, last sentence, with arts. 153 and 154, § 1 (current versions; not in the archived future versions, commencement unknown): any interested party may lodge a non-suspensive appeal with the Flemish Government against OVAM's decision on the split of mixed soil contamination, by registered letter or delivery against receipt within thirty days after notification of the decision and with a copy of it, on pain of inadmissibility","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-9d20fa8782c8bd5c6a173584","versionId":"1248593","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-79fe547ed71c75817acf51e2","versionId":"1124492","versionStart":"2009-02-14","versionEnd":"2999-12-31","quote":"Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-e354834b6aef262b42c395a0","versionId":"1548629","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :"},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-9be3b495b3658523159c337e","versionId":"1329939","versionStart":"2019-04-01","quote":"De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag."},{"id":"e8","sourceId":"flemish-soil-decree-2006","passageId":"p-ee692fe745af6021a41f48ef","versionId":"1548630","versionStart":"2026-08-20","versionEnd":"2999-12-31","quote":"In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan."}],"actor":{"text":"Any interested party (alle belanghebbenden), for example the owner, user or operator of the land concerned.","evidenceIds":["e1","e2"]},"action":{"text":"May lodge an appeal with the Flemish Government against OVAM's decision on the split of mixed soil contamination (art. 27, § 1), in accordance with arts. 153 to 155.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The appeal is lodged by registered letter or delivered against a receipt, and a copy of the contested decision is attached, each on pain of inadmissibility.","evidenceIds":["e3","e4"]},{"text":"Other documents the Flemish Government prescribes must also be attached, on pain of inadmissibility; whether such rules exist was not read and is unknown.","evidenceIds":["e5"]},{"text":"The appeal is non-suspensive ('niet-schorsend').","evidenceIds":["e2"]},{"text":"Reading, not a confirmed qualification: the split decision is not one on designating the liable person or on exemption, for which art. 155, § 1 provides a full appeal, so the Government's review is read as limited to manifest unreasonableness (art. 155, § 1, second paragraph).","evidenceIds":["e8"]}],"timing":[{"text":"Within thirty days after notification of OVAM's decision, on pain of inadmissibility (art. 154, § 1, version from 20 August 2026).","evidenceIds":["e3"]},{"text":"The start day of the term follows art. 4, § 1 (depending on the mode of notification), and the term expires at midnight of its last day, or on the next working day if that day is a Saturday, Sunday or legal holiday.","evidenceIds":["e6","e7"]}],"limitations":["Review intensity: art. 155, § 1 makes the appeal a full appeal only for OVAM decisions on designating the liable person or on exemption; a decision on the split is not named there, so the review read here is the marginal review of the second paragraph (manifest unreasonableness). This is a reading of the text, not a confirmed qualification.","Versions: art. 27 Codex version 1248593 (from 1 January 2015), art. 153 version 1124492 (from 14 February 2009), arts. 154 and 155 versions 1548629 and 1548630 (from 20 August 2026), all with publisher end 2999-12-31, and art. 4 version 1329939 (from 1 April 2019). Earlier versions of arts. 154 and 155 are not archived; for a decision notified before 20 August 2026 the applicable form and term are unverified. Archived future version of art. 27 (Codex 1429113, publisher start 3000-01-01, commencement to be determined by the Flemish Government): its § 1 keeps the expert's split and OVAM's decision word for word but no longer contains the appeal sentence; arts. 153 to 155 also have future versions (Codex 1429133-1429135) whose text is only '...'. Their commencement is unknown; they are not presented as law in force, and until commencement the current text applies. What review route, if any, replaces this appeal once the future versions take effect is not archived and is unknown.","The split itself and OVAM's decision are stated in lk-3822e406-7c93-48de-b95e-4255060ffcd3; the detailed computation of the term under art. 4, § 1 for each mode of notification is set out in lk-1a606400-0e54-43f3-9350-d2153a74d1aa for the parallel art. 11 appeal.","Construction relevance: a construction company that owns, uses or operates the land concerned may be an interested party.","LR5 improvement 2026-12-16: split from the compound record lk-2343e65a-b31d-4681-ba68-d53355eeef30, which blind Opus initial reviews run-lr5-opus-w17-77f3-a and -b (package lp-77f381bf5224164c7432b2e9) found to join the expert's split and OVAM's decision with the interested parties' right of appeal, a rule with another actor that the archived future version of art. 27 removes independently. Quotations re-checked against the archived text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2343e65a-b31d-4681-ba68-d53355eeef30","evidenceIds":["e1"],"note":"Atomic successor: the interested parties' appeal against OVAM's decision on the split (art. 27, § 1, last sentence, with arts. 153 to 155)."},{"type":"DEPENDS_ON","target":"lk-3822e406-7c93-48de-b95e-4255060ffcd3","evidenceIds":["e1"],"note":"The appeal lies against OVAM's decision on the split stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3","e4","e5","e8"],"note":"Start of the archived Codex Vlaanderen versions of arts. 154 and 155 of the Soil Decree, the latest version start among the quoted passages. The quoted § 1 may already have applied before this date: according to arts. 59 and 60 of the amending decree of 26 June 2026 (Gazette 10 August 2026), read in Codex Vlaanderen on 24 December 2026 but not archived, these versions changed only § 2 of each article. The earlier versions are not archived, so an earlier start is not proven here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date is fixed. The archive shows that the quoted versions of arts. 27, 153, 154 and 155 end on a date that the Flemish Government still has to set (publisher's placeholder 31 December 2999); the future version of art. 27 no longer contains this appeal, and the future versions of arts. 153 to 155 in the archive, without a start date, show only '...'; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f6406e26-57ed-4de7-9fb6-701c9707a02f

- inputSha256: `8242241f3b571e153259109d8be068b3f922579a9d8c18db29c9739a33f57a69`
- dependencyDigests: `{"lk-da6c82f9-9a21-4419-bb85-14a427d6982b": "fcd8699512d53795925519bed65fb42c691f9e703a22dcbfcd6f26203aa6603c"}`
- passages: flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (context), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (cited), flemish-soil-decree-2006/p-a2be85c2c69ac81a0705d1c5 (context), flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6406e26-57ed-4de7-9fb6-701c9707a02f","kind":"exception","title":"Soil Decree art. 12, § 1, third paragraph (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): the operator's exemption rules apply mutatis mutandis to the user, so the user is not obliged to carry out the descriptive soil investigation or soil remediation of new soil contamination if OVAM finds that the user cumulatively did not cause it and that it arose before the user became user, with partial exemption for part of the contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-4861674f5752aac13d119f17","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"17° gebruiker :\na) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;\nb) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;"}],"actor":{"text":"The user (gebruiker, art. 2, 17°) referred to in art. 11, first paragraph, 2°.","evidenceIds":["e1","e6"]},"action":{"text":"Is not obliged to carry out the descriptive soil investigation or the soil remediation when OVAM so finds.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applied mutatis mutandis to the user: OVAM finds, on the basis of the land's file or the user's reasoned position, that the user cumulatively did not cause the contamination itself and that it arose before the user became user of the land. The text of § 1 says 'exploitant'; reading it as 'gebruiker' follows from the 'overeenkomstige toepassing' in the third paragraph.","evidenceIds":["e1","e2"]},{"text":"Where the conditions are met for part of the contamination, the user is exempted for that part.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Art. 12, § 3: the user is nevertheless obliged if OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership (separate record).","evidenceIds":["e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248586) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429110) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 12, § 1, third paragraph in the future version (version 1429110, passage p-f1af77cb8f3329521a605975, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248586) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","When the operator and the user are both exempted, the duty passes to the owner under art. 11, first paragraph, 3°.","Procedure: VLAREBO art. 51 (90 days after OVAM's letter, lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed).","Negative scenario: a company leasing a yard that itself spilled fuel there after taking up the lease caused the contamination and is not exempt as user.","Exceptions checked in arts. 11, 12 (§§ 3-5), 16, 105 and 110: only § 3 derogates from the exemption itself.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-da6c82f9-9a21-4419-bb85-14a427d6982b","evidenceIds":["e1","e5"],"note":"Art. 11, 3° refers to the user being exempted 'op grond van artikel 12, § 1', which applies to the user through § 1, third paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of art. 12, which holds the whole exemption quoted here. Art. 11 is archived in the version of 1 April 2018; the quoted words stood in the Codex on 1 January 2015. The definition of user in art. 2, 17°, is quoted from the archived version of 22 June 2024; until 18 July 2022 it differed only in the article of the Civil Code that it cites (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows only the publisher's placeholder end 31 December 2999, not a real end date. An adopted future version without a set start date keeps the quoted wording. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da6c82f9-9a21-4419-bb85-14a427d6982b

- inputSha256: `fcd8699512d53795925519bed65fb42c691f9e703a22dcbfcd6f26203aa6603c`
- dependencyDigests: `{"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717": "9d2fef044f62b1e9cb9212a7fdcde6b285556803ab9bca8497d1828734cf7e0f"}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (context), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (cited), flemish-soil-decree-2006/p-e287476522d8097d5552494e (context), flemish-soil-decree-2006/p-1f807c3873f43dc7b465a623 (context), flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (cited), flemish-soil-decree-2006/p-12851653f73f807507d24bea (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (cited), flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (context), flemish-soil-decree-2006/p-c131c6ea2ae4af0d11c30f14 (cited), flemish-soil-decree-2006/p-78c424dada467c41a117b496 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da6c82f9-9a21-4419-bb85-14a427d6982b","kind":"obligation","title":"Soil Decree art. 11, first paragraph, 2° (current version from 1 April 2018; the future version, commencement unknown, keeps this wording): where there is no operator, or the operator was exempted under art. 12, § 1, the duty to carry out the descriptive soil investigation and soil remediation of new soil contamination rests on the user (gebruiker) of the land where the contamination arose; where the operator is exempted for part of the contamination, the user's duty covers that part","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :"},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"2° bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-738557e9295bff3d017b7c6b","versionId":"1505113","versionStart":"2024-06-22","quote":"17° gebruiker :\na) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;\nb) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;"},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-3f70e56047fefa3b9914aa1d","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker."},{"id":"e5","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e6","sourceId":"flemish-soil-decree-2006","passageId":"p-a7dfa620d8ce06db27a9f853","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering."},{"id":"e7","sourceId":"flemish-soil-decree-2006","passageId":"p-c131c6ea2ae4af0d11c30f14","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld."}],"actor":{"text":"The user (gebruiker) of the land where the soil contamination arose: a natural or legal person holding a real or personal right on the land, other than the owner, or an association of co-owners under forced co-ownership (art. 2, 17°).","evidenceIds":["e2","e3"]},"action":{"text":"Bears the duty to carry out the descriptive soil investigation and soil remediation of the contaminated land in the cases of art. 9.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where there is no operator (exploitant under 1°) or the operator was exempted from the duty under art. 12, § 1.","evidenceIds":["e2"]},{"text":"Where the operator is exempted for part of the contamination, the user's duty rests on that part.","evidenceIds":["e2"]},{"text":"Only in the cases of art. 9 (clear indications that remediation standards are or threaten to be exceeded; remediation where the investigation shows they are exceeded).","evidenceIds":["e1","e5","e6"]}],"exceptions":[{"text":"The user is itself exempt where OVAM finds that the conditions of art. 12, § 1 are met cumulatively for the user (not caused by it; arose before it became user), applied mutatis mutandis (separate record), subject to art. 12, § 3.","evidenceIds":["e4"]},{"text":"Art. 9, §§ 2 and 4 do not apply to damage cases handled under arts. 74 to 82.","evidenceIds":["e7"]}],"timing":[{"text":"Art. 9 requires the investigation and remediation without delay ('onverwijld').","evidenceIds":["e5","e6"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 11, first paragraph, 2° in the future version (version 1429109, passage p-b922d947a552bccd23824377, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1329942) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","Construction relevance and its limit: a construction or field-service company is concerned most clearly where it operates a permit- or notification-bound installation or activity on its own yard or depot, holds a lease or other real or personal right on land, or owns land. Whether a contractor that only carries out works on a client's land is a 'gebruiker' (art. 2, 17°) is not settled by the archived text and is treated as unknown.","Negative scenario: where an operator of a permit- or notification-bound installation is established on the land and has not been exempted under art. 12, § 1, the duty rests on that operator (1°) and not on the user; a tenant of a yard where such an operator is present is then not the person under 2°.","Exceptions checked in arts. 9, 12, 13-18, 27, 105, 110 and 132 of the archived text; the transfer exemptions of arts. 105 and 110 were not recorded here.","Not covered here: the separate cost liability of whoever caused the contamination (art. 16; for historical contamination art. 25), the remediation duty's financing rules (arts. 13-15) and the separate investigation duties on the transfer of land (arts. 101 ff., with exemptions in arts. 105 and 110).","LR5 improvement 2026-12-11: added a DEPENDS_ON edge to the operator exemption (lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717), which 2° names as one of its two triggers. No edge to the operator duty (lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3): 2° turns on the absence of an operator, a fact, not on that record's content.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717","evidenceIds":["e2"],"note":"Art. 11, 2° shifts the duty to the user 'als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1', the operator exemption recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 11, which puts the duty on the user. Art. 9 is quoted from the archived version of 23 March 2026 and art. 2, 17°, from that of 22 June 2024. The quoted words of art. 9 stood in the Codex before 1 April 2018. The definition of user differed until 18 July 2022 only in the article of the Civil Code that it cites (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows only the publisher's placeholder end 31 December 2999, not a real end date. An adopted future version without a set start date keeps the quoted wording. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000004

- inputSha256: `03aeeda88b0121eeee11d4f6dbaee4abd23755ddfd34f2a5181f14304e49aa01`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-173acca20b88f796baccbcc9 (context), flemish-vlarebo-2007/p-9aff58caeb21fa7f9a20e3b5 (cited), flemish-vlarebo-2007/p-b2f2d146a4f31e42005d325c (context), flemish-vlarebo-2007/p-c5b42a6464c57174be2f1e1a (context), flemish-vlarebo-2007/p-3f004aeb39bfb58c61f35c55 (cited), flemish-vlarebo-2007/p-0630d709cc90f4b2dcd70c12 (context), flemish-vlarebo-2007/p-c34d266a7e5381b38b2e41d3 (context), flemish-vlarebo-2007/p-92db4e3b25536d257e3fc1bf (cited), flemish-vlarebo-2007/p-99e973e7180e48e80a4900cf (context), flemish-vlarebo-2007/p-366465094661da4f7f0ee603 (context), flemish-vlarebo-2007/p-7e9f1b78f2384d2661ac935a (cited), flemish-vlarebo-2007/p-375d342eac61bc2b67b183df (context), flemish-vlarebo-2007/p-fb88e9b70b7dcae07a2b9cdb (context), flemish-vlarebo-2007/p-0487c96fb04a101414e9eba5 (cited), flemish-vlarebo-2007/p-9581318fe12441d83273fc80 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000004","kind":"definition","title":"VLAREBO archived classification legend A","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9aff58caeb21fa7f9a20e3b5","versionId":"1540185","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-3f004aeb39bfb58c61f35c55","versionId":"1540322","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-92db4e3b25536d257e3fc1bf","versionId":"1540340","versionStart":"2014-10-04","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-7e9f1b78f2384d2661ac935a","versionId":"1540440","versionStart":"2016-02-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-0487c96fb04a101414e9eba5","versionId":"1540451","versionStart":"2019-04-01","quote":"A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar."}],"actor":{"text":"Installation assigned category A in the applicable classification list.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Orienting soil investigation is required at the specified events and periodically.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Classification A applies under the Bodemdecreet and decree.","evidenceIds":["e1","e2","e3","e4","e5"]}],"timing":[{"text":"Transfer, closure, bankruptcy and every twenty years.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Archived Codex wording only. Verify effective date, applicable classification list, Bodemdecreet, exceptions, transitional measures and authentic publication before applying.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Repeated legend consolidated across five packages; not a classification of a particular business. Current A*/B* and special cases require separate analysis."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1","e2","e3"],"note":"Start of the oldest archived Codex Vlaanderen versions of VLAREBO Annex I (rubrics 1, 26 and 50) that contain this legend. The same legend stands in the versions of 1 February 2016 and 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd

- inputSha256: `10daee3457bf69033020204bf0e411491e720960464b23c4d172d0fa05826285`
- dependencyDigests: `{"lk-6475a303-f2db-416e-9f2a-b31601655d25": "6711936888061bc1975fd597279acedf9305f66a17a65188e62e7d6892d93250"}`
- passages: flemish-soil-decree-2006/p-292473e84b99ea6b00d6bbdc (context), flemish-soil-decree-2006/p-d6126be75542f236d9435a1b (cited), flemish-soil-decree-2006/p-8e87edcaca29d0bd705325a2 (context), flemish-soil-decree-2006/p-efab74f12874401c32b08165 (context), flemish-soil-decree-2006/p-91b257234afbfd0f06fd8b1a (cited), flemish-soil-decree-2006/p-738557e9295bff3d017b7c6b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd","kind":"exception","title":"OVAM may exempt the transfer of risk land forming part of a site from the preliminary soil investigation duty of Soil Decree arts. 29, 30 and 102 § 1 (art. 145, second paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-d6126be75542f236d9435a1b","versionId":"1248672","versionStart":"2015-01-01","quote":"Voor de overdracht van de risicogronden die van de site deel uitmaken, kan de OVAM vrijstelling verlenen van de onderzoeksplicht, vermeld in artikel 29, 30 en 102, § 1."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;"},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-91b257234afbfd0f06fd8b1a","versionId":"1505113","versionStart":"2024-06-22","quote":"15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;"}],"actor":{"text":"OVAM (discretionary power); benefits the transferor of risk land that forms part of a site established under the Soil Decree.","evidenceIds":["e1","e3"]},"action":{"text":"May grant an exemption from the duty to carry out a preliminary soil investigation (orienterend bodemonderzoek) set out in arts. 29, 30 and 102 § 1 for the transfer of risk land forming part of the site.","evidenceIds":["e1"]},"conditions":[{"text":"The land is risk land (land on which a risk installation is or was established, art. 2, 13°) and forms part of a site established under the decree (art. 2, 15°).","evidenceIds":["e1","e2","e3"]}],"limitations":["Split in LR5 from lk-a6a7c726-645c-43cf-9634-cce1de659fbb; passages: p-d6126be75542f236d9435a1b, p-91b257234afbfd0f06fd8b1a.","Text read in the archived Codex Vlaanderen consolidation of the Flemish Soil Decree of 27 October 2006 (flemish-soil-decree-2006): art. 145, version 1248672, publisher start 2015-01-01 and no end date, sits in Title III, Chapter XIV (Sites), Section IV 'Site versus grond', which the Codex heading says was replaced by the decree of 28 March 2014, art. 82, in force 1 January 2015. The archive holds no later or future version of art. 145; art. 2 is read in version 1505113 (from 2024-06-22). Force on 16 December 2026 was not verified against the Belgian Official Gazette.","The exemption is discretionary ('kan'), not automatic; without an OVAM decision the investigation duty of arts. 29, 30 and 102 § 1 applies. The archived text sets no criteria, form or procedure for the exemption decision; these stay unknown. The other transfer obligations of arts. 103 to 115 are not named in art. 145 and are not covered by this record.","Relevance to Flie: indirect; a construction company is concerned only where it transfers risk land within an established site.","LR5 improvement 2026-12-16: split from the compound record lk-a6a7c726-645c-43cf-9634-cce1de659fbb, which two blind Opus initial reviews (run-lr5-opus-w17-8aab-a and -b, package lp-8aabdf49b53481d5791803dd) found joined the non-suspension rule of art. 145, first paragraph, and the OVAM exemption power of its second paragraph, whose wording the original did not quote; this record states the OVAM exemption power of the second paragraph, now quoted. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a6a7c726-645c-43cf-9634-cce1de659fbb","evidenceIds":["e1"],"note":"Atomic successor: art. 145, second paragraph (OVAM exemption from the investigation duty for site risk land)."},{"type":"EXCEPTION_TO","target":"lk-6475a303-f2db-416e-9f2a-b31601655d25","evidenceIds":["e1"],"note":"Art. 145, second paragraph, lets OVAM exempt transfers of site risk land from the art. 102 § 1 investigation duty stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 145, which holds the exemption power. The definitions in art. 2, 13° and 15°, are quoted from the archived version of 22 June 2024; the same words stood in the Codex on 1 January 2015 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc2eae13-080c-4203-b654-dd5ad382d744

- inputSha256: `c595202967aad5540503eb46fcad9f4833abb3f922889fabb272c7190c1e5b74`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-a237270a7b9f6297d0ff84d7 (context), flemish-soil-decree-2006/p-0d1572ded0d328df61e44ef8 (cited), flemish-soil-decree-2006/p-78dea8af94d7194f806eee93 (context), flemish-soil-decree-2006/p-d6859018a23a37f58f2e6b49 (context), flemish-soil-decree-2006/p-274a0d517be488b80925f489 (cited), flemish-soil-decree-2006/p-a7dfa620d8ce06db27a9f853 (cited), flemish-soil-decree-2006/p-b90ecb9ce532f1fb744acb67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc2eae13-080c-4203-b654-dd5ad382d744","kind":"deadline","title":"Soil Decree art. 11, second paragraph (current version from 1 April 2018, first sentence; the future version, commencement unknown, keeps it): if the independent remediation duty of art. 9 is not carried out without delay, OVAM may point the person liable to remediate (art. 11, first paragraph) to that duty and set the term within which the descriptive soil investigation or the soil remediation is carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-0d1572ded0d328df61e44ef8","versionId":"1329942","versionStart":"2018-04-01","versionEnd":"2999-12-31","quote":"Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-274a0d517be488b80925f489","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-a7dfa620d8ce06db27a9f853","versionId":"1540453","versionStart":"2026-03-23","quote":"§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering."}],"actor":{"text":"OVAM (Openbare Vlaamse Afvalstoffenmaatschappij), with regard to the person liable to remediate (saneringsplichtige) under art. 11, first paragraph.","evidenceIds":["e1"]},"action":{"text":"May point that person to its independent remediation duty and set the term within which the descriptive soil investigation or soil remediation is carried out.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the independent remediation duty referred to in art. 9 is not carried out without delay ('niet onverwijld').","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"The term is the one OVAM sets in its decision; the decree sets no number of days.","evidenceIds":["e1"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1329942) is dated from 1 April 2018 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429109) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the first sentence of the second paragraph is identical in the current (1329942) and future (1429109) versions; the current version adds a second sentence on an appeal to the Flemish Government against this OVAM decision under arts. 153-155, which the future version no longer contains (recorded separately).","Related: VLAREBO art. 51 sets 90 days after receipt of OVAM's letter pointing out the duty for the reasoned position seeking exemption under art. 12 (lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed).","Negative scenario: where OVAM sends no such letter, no OVAM-set term exists; the duty under art. 9 nevertheless remains to act without delay.","Exceptions checked in arts. 9, 11 and 12: none found that limit OVAM's power to set the term; whether the person is liable at all depends on art. 11 and the exemptions of art. 12.","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 11, which holds OVAM's power. Art. 9 is quoted from the archived version of 23 March 2026; the quoted words stood in the Codex before 1 April 2018 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows only the publisher's placeholder end 31 December 2999, not a real end date. An adopted future version without a set start date keeps the quoted wording. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2ccf404-3331-4d71-bf3f-8a85a503de04

- inputSha256: `b8bf100586116d268b28b94a9bb7d90d342f98fe48f482af87b6221fc3bf956f`
- dependencyDigests: `{"lk-638cdfd5-38c0-48f0-b926-6177de8d51e8": "923cea5fc84181b9ded402c27a76cfa2332a1357aa0496df780d500d7af1f94a"}`
- passages: flemish-soil-decree-2006/p-3f70e56047fefa3b9914aa1d (context), flemish-soil-decree-2006/p-12851653f73f807507d24bea (cited), flemish-soil-decree-2006/p-4861674f5752aac13d119f17 (cited), flemish-soil-decree-2006/p-a2be85c2c69ac81a0705d1c5 (context), flemish-vlarebo-2007/p-db81d485ae02e4900589b970 (context), flemish-vlarebo-2007/p-a8969f1c5ffec58f557c8391 (cited), flemish-vlarebo-2007/p-402347c1d482ed3b0251cdc7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2ccf404-3331-4d71-bf3f-8a85a503de04","kind":"exception","title":"Soil Decree art. 12, § 2 (current version from 1 January 2015; the future version, commencement unknown, keeps this wording): the owner is not obliged to carry out the descriptive soil investigation or soil remediation of new soil contamination if OVAM, on the basis of the land's file or the owner's reasoned position, finds that the owner cumulatively did not cause the contamination, that it arose before the owner became owner, and that the owner did not know and ought not to have known of it on becoming owner; partial exemption for part of the contamination","jurisdiction":"BE-VLG","regulatoryIds":["REG-13bb05c1-4dc9-4261-abea-04c747b06c05"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :\n1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;\n2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;\n3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht."},{"id":"e3","sourceId":"flemish-soil-decree-2006","passageId":"p-12851653f73f807507d24bea","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"4° ..."},{"id":"e4","sourceId":"flemish-soil-decree-2006","passageId":"p-4861674f5752aac13d119f17","versionId":"1248586","versionStart":"2015-01-01","versionEnd":"2999-12-31","quote":"§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-a8969f1c5ffec58f557c8391","versionId":"1356479","versionStart":"2019-04-01","quote":"Bij de beoordeling van het feit of de eigenaar al dan niet op de hoogte was of op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving, vermeld in artikel 12, § 2, 3°, en artikel 23, § 2, 3°, van het Bodemdecreet, wordt in het bijzonder rekening gehouden met de volgende elementen :"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-a8969f1c5ffec58f557c8391","versionId":"1356479","versionStart":"2019-04-01","quote":"3° de hoedanigheid van de eigenaar;\n4° de ervaring of beroepskennis van de eigenaar;"}],"actor":{"text":"The owner (eigenaar) referred to in art. 11, first paragraph, 3°.","evidenceIds":["e1"]},"action":{"text":"Is not obliged to carry out the descriptive soil investigation or the soil remediation when OVAM so finds.","evidenceIds":["e1"]},"conditions":[{"text":"OVAM so finds on the basis of the land's file or the owner's reasoned position.","evidenceIds":["e1"]},{"text":"All three conditions are met cumulatively: (1°) the owner did not cause the contamination itself; (2°) it arose before the owner became owner of the land; (3°) the owner did not know and ought not to have known of the contamination when becoming owner. Point 4° is shown as '...' (no text).","evidenceIds":["e1","e3"]},{"text":"Where the conditions are met for part of the contamination, the owner is exempted for that part.","evidenceIds":["e2"]},{"text":"In assessing condition 3°, VLAREBO art. 50 (version from 1 April 2019) lists elements to take into account in particular, among them the owner's capacity and the owner's experience or professional knowledge.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Art. 12, § 3: the owner is nevertheless obliged if OVAM shows that a legal predecessor caused the contamination or that it arose while a legal predecessor had the land in operation, use or ownership (separate record).","evidenceIds":["e4"]}],"limitations":["Version dates are publisher metadata, not verified legal applicability. The current Codex version quoted here (version 1248586) is dated from 1 January 2015 with the publisher end 2999-12-31; the future version from the Codex ToekomstigeArtikelVersies list (version 1429110) carries the publisher start 3000-01-01, with the publisher metadata condition 'DateToBeDeterminedByFlemishGovernment'. Its commencement is unknown; it is not presented as current law. The authentic Belgian Official Gazette text, the amending act behind the future version and any amendment after the archive date were not read.","Version comparison: the text of art. 12, § 2 in the future version (version 1429110, passage p-d93c40f6af05e1eb8a4f2ccb, publisher start 3000-01-01, commencement unknown) is identical to the current version (version 1248586) quoted here; the future version keeps the same wording. It is deliberately not quoted as evidence so that this record describes the current text only. The only difference found in the article is the removal of the appeal to the Flemish Government under arts. 153-155 (recorded in a separate amendment record).","VLAREBO art. 50 (Codex 1356479, version from 1 April 2019) is quoted only in part; its other elements (time of acquisition, statements in the deed, nature and perceptibility of the contamination, nature of the installation, prior knowledge, documents, acquisition of a risk land without an orienting soil investigation) were read but not restated. That a construction company's professional knowledge may weigh against it under element 4° is an inference, not a finding of the text.","Negative scenario: an owner that bought land knowing of the contamination (or ought to have known, for example from the deed) does not meet condition 3° and is not exempt under § 2.","Exceptions checked in arts. 11, 12 (§§ 3-5), 16, 105 and 110: only § 3 derogates from the exemption itself.","Procedure: VLAREBO art. 51 (90 days after OVAM's letter, lk-cb31ffc5-6c15-4aed-9752-5e14fdc95920, unreviewed).","Chapter headings are not in the archived Codex JSON. That arts. 9-18 govern new soil contamination (arisen after 28 October 1995, art. 2, 6°) and arts. 19-26 historical soil contamination (arisen before 29 October 1995, art. 2, 7°) is inferred from art. 10, § 1 ('bij nieuwe bodemverontreiniging') and from art. 22's reference to historical contamination under art. 19; mixed contamination is allocated to one regime under art. 27 (not quoted).","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"EXCEPTION_TO","target":"lk-638cdfd5-38c0-48f0-b926-6177de8d51e8","evidenceIds":["e1"],"note":"Art. 12, § 2 states the owner 'is niet verplicht' to carry out the investigation or remediation that lk-638cdfd5-38c0-48f0-b926-6177de8d51e8 places on the owner."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-01-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of art. 12, which holds the whole exemption quoted here. VLAREBO art. 50, which only lists elements for assessing condition 3°, is archived in the version of 1 April 2019; the quoted words stood in the Codex before 1 January 2015 (read in the Codex open data on 24 December 2026; not archived)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows only the publisher's placeholder end 31 December 2999, not a real end date. An adopted future version without a set start date keeps the quoted wording. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ecce8e0-f5cd-473e-835f-051eb03886f8

- inputSha256: `49dc7cec4daba97317611acb21d124f179994c15e4def52c6e26a1ea0a022cbf`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-585dbf6767eff317319d1f6c (context), accidents-at-work-act-1971/p-73b058cbe9f191d69c3845b8 (cited), accidents-at-work-act-1971/p-7c1fbed08a351178779ef9ac (context), accidents-at-work-act-1971/p-5913f94b2ed9c87a0e671b3f (context), accidents-at-work-act-1971/p-54a1afb2af3d02befd526561 (cited), accidents-at-work-act-1971/p-2e3f355c676558b3b214c873 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ecce8e0-f5cd-473e-835f-051eb03886f8","kind":"definition","title":"Accidents at Work Act art. 7: a work accident is any accident that happens to a worker during and because of the performance of the employment contract and causes an injury; an accident during performance is presumed, unless disproved, to result from it; accidents caused by a third party because of the contract and certain telework accidents are covered","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"Voor de toepassing van deze wet wordt als arbeidsongeval aangezien elk ongeval dat een werknemer tijdens en door het feit van de uitvoering van de arbeidsovereenkomst overkomt en dat een letsel veroorzaakt."},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"Het ongeval overkomen tijdens de uitvoering van de overeenkomst wordt, behoudens tegenbewijs, geacht als overkomen door het feit van de uitvoering van die overeenkomst."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"Wordt eveneens als arbeidsongeval aangezien, het ongeval dat een werknemer buiten de uitoefening van zijn overeenkomst is overkomen maar dat veroorzaakt is door een derde wegens de uitvoering van de overeenkomst."},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"Het ongeval overkomen aan de telewerker wordt, behoudens tegenbewijs, geacht overkomen te zijn tijdens de uitvoering van de arbeidsovereenkomst :"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"wanneer het ongeval gebeurt op de plaats of de plaatsen die schriftelijk zijn vermeld als de plaats om zijn werk te verrichten"},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"wanneer het ongeval gebeurt tijdens de periode van de dag die is vermeld in een document zoals bedoeld in 1"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"en overkomen tijdens de uitvoering van de arbeidsovereenkomst, wordt geacht te zijn overkomen door het feit van de uitvoering van die arbeidsovereenkomst."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"(2)<W 2013-12-21/57, art. 6, 077; Inwerkingtreding : 06-02-2014>"},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"(3)<W 2018-12-21/49, art. 26, 095; Inwerkingtreding : 27-01-2019>"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-54a1afb2af3d02befd526561","quote":"Inwerkingtreding : 1 januari 1972"},{"id":"e11","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"Het ongeval veroorzaakt door terrorisme, zoals bepaald in de wet van"},{"id":"e12","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"(4)<W 2022-02-28/04, art. 6, 100; Inwerkingtreding : 19-03-2022>"},{"id":"e13","sourceId":"accidents-at-work-act-1971","passageId":"p-73b058cbe9f191d69c3845b8","quote":"(5)<W 2024-05-03/25, art. 41, 106; Inwerkingtreding : 15-06-2024>"}],"actor":{"text":"Worker covered by the Act, and the employer, insurer and courts applying it.","evidenceIds":["e1"]},"action":{"text":"Treats as a work accident any accident that happens to a worker during and because of the performance of the employment contract and causes an injury; an accident during performance is presumed, unless proven otherwise, to have happened because of that performance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An accident outside the performance of the contract but caused by a third party because of that performance is also a work accident.","evidenceIds":["e3"]},{"text":"An accident caused by terrorism during performance of the contract is deemed to result from it.","evidenceIds":["e11","e7"]},{"text":"A teleworker's accident is presumed, unless disproved, to happen during performance when it occurs at the place(s) stated in writing as the place of work (or else the place of residence or usual telework place) and during the period of the day stated as working time (or else the hours the teleworker would work at the employer's premises).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"The Act is in force from 1 January 1972. Per the Justel footnotes, the third-party paragraph was inserted with effect from 6 February 2014, the telework paragraph has its current wording from 27 January 2019, and the words 'de verblijfplaats' (place of residence) in it date from 19 March 2022.","evidenceIds":["e10","e8","e9","e12"]}],"limitations":["Research package rq-50f15b9e0deb27b3de740630c9923881. The presumption of causation between a sudden event and the injury (art. 9) is a separate proposition.","Source: Accidents at Work Act of 10 April 1971, Justel consolidated text as archived (accidents-at-work-act-1971; text updated to 5 June 2024). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. The title notes that several articles (22bis, 22ter, 23, 25, 32bis, 73, 77bis) were amended by the law of 13 July 2006 with an undetermined commencement date.","The Justel extraction replaces accented characters and the degree and section signs with a replacement character; quotes are cut to avoid them.","Whether a given event is a work accident is decided by the insurer, Fedris or the labour court, not by the employer or Flie.","For Flie: check-in and check-out records, site assignments and work-order times may serve as evidence that an accident happened during performance of the contract; Flie records do not decide the question.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-15","evidenceIds":["e13","e12"],"note":"Start of the present wording of art. 7 of the Accidents at Work Act: the latest marker (5) replaced the reference to the terrorism act in the paragraph on terrorism from 15 June 2024. Earlier wordings applied before that date: the main definition is older, the third-party paragraph dates from 6 February 2014, the telework paragraph from 27 January 2019 and its words on the place of residence from 19 March 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7935ebef-444b-4410-8d6b-f4875e9213c6

- inputSha256: `c4d0e2a8b7dbc1cce036fe06c381aaa3980f42e7919d68a1998c8f5f193c1767`
- dependencyDigests: `{}`
- passages: annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (context), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (cited), annual-holidays-laws-1971/p-62d71eed1e0a64c3d695d67e (context), fod-waso-posting-minimum-paid-holiday/p-bd340a8e769e47b16d5a57e8 (context), fod-waso-posting-minimum-paid-holiday/p-7bfdf5154124abaf07759d96 (cited), fod-waso-posting-minimum-paid-holiday/p-a22b2add1fc955db05fc77f8 (context), annual-holidays-royal-decree-1967/p-541b39cf94eb7e4f1450a63f (context), annual-holidays-royal-decree-1967/p-66e47600710f8dc80112f348 (cited), annual-holidays-royal-decree-1967/p-4d53e69ddffc509797be0be9 (context), annual-holidays-royal-decree-1967/p-a5987d035575725f53a15fb2 (context), annual-holidays-royal-decree-1967/p-2f19a68b6d080a1efd497222 (cited), annual-holidays-royal-decree-1967/p-23da641cab9149f5d3e9fb50 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7935ebef-444b-4410-8d6b-f4875e9213c6","kind":"threshold","title":"Annual holidays laws art. 3: holiday length per holiday service year, at least 24 days for twelve months of work including assimilated days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-laws-1971","passageId":"p-cb49f6570902d07fba1f17bf","quote":"De duur van de vakantie wordt bepaald per vakantiedienstjaar op basis van de duur van de in de loop van dit dienstjaar verrichte prestaties."},{"id":"e2","sourceId":"annual-holidays-laws-1971","passageId":"p-cb49f6570902d07fba1f17bf","quote":"De vakantieduur moet ten minste (vierentwintig) dagen bedragen voor twaalf maanden arbeid, met inbegrip van de inactiviteitsdagen die bij koninklijk besluit met (de dagen normale werkelijke arbeid) zijn gelijkgesteld."},{"id":"e3","sourceId":"annual-holidays-laws-1971","passageId":"p-cb49f6570902d07fba1f17bf","quote":"Wordt als dienstjaar beschouwd voor de berekening van deze duur het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient toegekend."},{"id":"e4","sourceId":"fod-waso-posting-minimum-paid-holiday","passageId":"p-7bfdf5154124abaf07759d96","quote":"De duur van de vakantie bedraagt ten minste 24 dagen voor twaalf maanden arbeid met inbegrip van de inactiviteitsdagen die bij koninklijk besluit worden gelijkgesteld met effectief gewerkte dagen."},{"id":"e5","sourceId":"fod-waso-posting-minimum-paid-holiday","passageId":"p-7bfdf5154124abaf07759d96","quote":"De werknemer heeft recht op maximaal 4 weken vakantie per jaar in zijn arbeidsregeling op het moment dat hij zijn vakantiedagen opneemt."},{"id":"e6","sourceId":"annual-holidays-laws-1971","passageId":"p-cb49f6570902d07fba1f17bf","quote":"<KB 2001-06-10/58, art. 12, 020; Inwerkingtreding : 01-01-2003>"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-66e47600710f8dc80112f348","quote":"De wettelijke vakantie mag geen vier weken overstijgen"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-66e47600710f8dc80112f348","quote":"(1)<KB 2013-08-30/27, art. 3, 049; Inwerkingtreding : 01-01-2013>"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2f19a68b6d080a1efd497222","quote":"<KB 2004-05-05/31, art. 1, 038; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"Employees subject to the coordinated annual holidays laws.","evidenceIds":["e1"]},"action":{"text":"The length of holiday is determined per holiday service year on the basis of the work performed during that service year.","evidenceIds":["e1"]},"conditions":[{"text":"Inactivity days assimilated to normal actual work days by royal decree count towards the twelve months.","evidenceIds":["e2"]}],"timing":[{"text":"The service year for calculating the length is the calendar year preceding the year in which holiday must be granted.","evidenceIds":["e3"]}],"quantities":[{"text":"At least twenty-four days for twelve months of work (as worded; the royal decree of 30 March 1967, art. 35, expresses legal holiday as 20 days in a five-day week, not cited here).","evidenceIds":["e2"]},{"text":"Guidance (FOD WASO page on posting, INSTRUCTION, not law): at least 24 days for twelve months of work including assimilated days, and at most 4 weeks of holiday a year in the worker's working arrangement at the time the holiday is taken.","evidenceIds":["e4","e5"]}],"limitations":["Justel consolidated Dutch text of the coordinated laws of 28 June 1971 as archived (text updated to 26 February 2026). Current consolidated version, later amendments, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The 24-day figure appears to be expressed in a six-day-week convention. FOD WASO guidance (fod-waso-posting-minimum-paid-holiday, INSTRUCTION, not law, checked 2026-12-08) expresses the result as at most 4 weeks a year in the worker's own working arrangement when the holiday is taken, which fits that reading; the legal conversion is in the royal decree of 30 March 1967, art. 35 (archived as annual-holidays-royal-decree-1967), read on 9 December 2026 (see the follow-up below). The King's power to allow an earnings-based calculation for some sectors is in the same paragraph but not analysed. For Flie, the holiday balance of a worker depends on the previous calendar year's days (including assimilated days), which Flie does not hold in full; the official count comes from the holiday fund.","Follow-up 2026-12-09: the royal decree of 30 March 1967 is archived as `annual-holidays-royal-decree-1967` (Justel, updated to 18 October 2023) and art. 35 was read now. Its table gives the legal holiday 'standaard uitgedrukt in dagen in het voltijdse 5 dagen-weekstelsel': 20 days for 231 or more normal actual working days and assimilated days, converted per employment situation with A x 5/R x Q/S; § 2 caps the legal holiday at four weeks, except for the carry-over of art. 64, 1°/1. This is consistent with reading the Act's 24 days as 20 days in a five-day week, and with the four-week maximum in the guidance. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-01-01","evidenceIds":["e6","e7","e8","e9"],"note":"Later than needed for the law itself. Art. 3 of the coordinated annual holidays laws has its quoted wording from 1 January 2003 (royal decree of 10 June 2001). The record also quotes FPS guidance on a maximum of four weeks; that limit is in art. 35 § 2 (manual workers, article replaced from 1 January 2003) and in art. 60, second paragraph (white-collar workers, added from 1 January 2013) of the royal decree of 30 March 1967, so the latest of these dates is taken. An earlier wording may have applied before. The guidance page has no start date of its own. Its words on the working arrangement at the time the holiday is taken were not found in arts. 35 and 60."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3

- inputSha256: `65ac437fad9e8b2895616bb6daa89ab6cd537e19b826f05096ec8465e24cb4e5`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-dfcfd92d92c59867cd9450c0 (context), annual-holidays-royal-decree-1967/p-7ba48c78433638cc862e43df (cited), annual-holidays-royal-decree-1967/p-2f0e0d908d8fa23046b9e859 (cited), annual-holidays-royal-decree-1967/p-8ab884bc9d2aba340bc2ff02 (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3","kind":"deadline","title":"Royal decree 30 March 1967 arts. 67 and 67bis: white-collar holiday not taken by the end of the holiday year is paid by 31 December","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7ba48c78433638cc862e43df","quote":"het onmogelijk is voor de bediende zijn vakantie geheel of gedeeltelijk te nemen;"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7ba48c78433638cc862e43df","quote":"ingevolge een niet in artikel 46 voorziene schorsing van de uitvoering van de arbeidsovereenkomst, het voor de bediende onmogelijk is geweest om alle of een gedeelte van de verworven vakantiedagen op te nemen."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7ba48c78433638cc862e43df","quote":"De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot deze niet opgenomen vakantiedagen te betalen, zoals hierna vermeld :"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7ba48c78433638cc862e43df","quote":"het normale loon met betrekking tot deze nog niet opgenomen vakantiedagen, op basis van het loon van de maand december;"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7ba48c78433638cc862e43df","quote":"een toeslag gelijk aan 92 pct. van de wedde van december, gedeeld door respectievelijk 24, 20, 16, 12, 8, 4"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2f0e0d908d8fa23046b9e859","quote":"De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2f0e0d908d8fa23046b9e859","quote":"(1)<Ingevoegd bij KB 2023-02-08/08, art. 7, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e8","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7ba48c78433638cc862e43df","quote":"<W 2006-12-27/30, art. 180, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187>"}],"actor":{"text":"The employer of a white-collar worker.","evidenceIds":["e3"]},"action":{"text":"Pays holiday pay for untaken holiday days: the normal wage for those days based on December salary and, if double holiday pay was not fully paid, a supplement of 92% of December salary divided by 24, 20, 16, 12, 8 or 4 for 6- to 1-day weeks, times the untaken days.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Applies where at the end of the holiday year the worker could not take all holiday, or could not because of a suspension not covered by art. 46.","evidenceIds":["e1","e2"]},{"text":"Art. 67bis applies the same payment to days still to be taken within the 24-month carry-over of art. 64, 1°/1.","evidenceIds":["e6"]}],"timing":[{"text":"At the latest on 31 December of the holiday year.","evidenceIds":["e3","e6"]}],"quantities":[{"text":"92% of December salary divided by 24/20/16/12/8/4 for 6/5/4/3/2/1 working days a week.","evidenceIds":["e5"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds.","Art. 67bis inserted by royal decree of 8 February 2023 (in force 1 January 2023 per annotation); Flie's legal-sources notes already summarise this from that amending decree, so the reviewer should check overlap with propositions on 'holiday-royal-decree-2023-02-08'."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7","e8","e9"],"note":"First day of holiday year 2024. Art. 67bis was inserted by the royal decree of 8 February 2023, which has effect from 1 January 2023 but applies for the first time to holiday year 2024 (art. 9). The rule of art. 67 alone is older: its wording dates from 1 January 2007."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2434d398-bac0-4e10-bbdb-5d6a9989fa79

- inputSha256: `0e148346c06588db9acecd5eb1b74f17b163cc7ade5cc7fda4953f2e549d7001`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-8dee4d4e4755a7f6c1fe4d86 (context), annual-holidays-royal-decree-1967/p-72b21b0eedad62f37b63d4b0 (cited), annual-holidays-royal-decree-1967/p-b3b345445c098451124d5f48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2434d398-bac0-4e10-bbdb-5d6a9989fa79","kind":"financial","title":"Royal decree 30 March 1967 art. 14: manual worker's holiday pay equals 15.38% of the service-year wages used as the contribution base, plus a fictitious wage for assimilated days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-72b21b0eedad62f37b63d4b0","quote":"Het bedrag van het vakantiegeld van de arbeider is gelijk aan (15,38 pct.) van de lonen van het vakantiedienstjaar die tot basis hebben gediend voor de berekening van de bijdrage verschuldigd voor de samenstelling van dit vakantiegeld, eventueel vermeerderd met een fictief loon voor met (dagen normale werkelijke arbeid) gelijkgestelde inactiviteitsdagen."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-72b21b0eedad62f37b63d4b0","quote":"is het vakantiegeld verschuldigd zelfs bij ontstentenis van het recht op vakantie bij toepassing van artikel 35."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-72b21b0eedad62f37b63d4b0","quote":"wordt de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur niet in aanmerking genomen"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-72b21b0eedad62f37b63d4b0","quote":"(1)<KB 2009-12-30/06, art. 1, 044; Inwerkingtreding : 01-07-2009>"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-72b21b0eedad62f37b63d4b0","quote":"<KB 2001-06-10/60, art. 11, 034; Inwerkingtreding : 01-01-2003>"}],"actor":{"text":"Manual workers (arbeiders) entitled to holiday pay from a holiday fund.","evidenceIds":["e1"]},"action":{"text":"Holiday pay equals 15.38% of the wages of the holiday service year that served as the base for the holiday-pay contribution, possibly increased by a fictitious wage for inactivity days assimilated to normal actual work days.","evidenceIds":["e1"]},"conditions":[{"text":"Holiday pay is due even where there is no right to holiday under art. 35, subject to art. 33.","evidenceIds":["e2"]}],"exceptions":[{"text":"The wage supplement under a crisis working-time agreement (programme act of 24 December 2002, art. 353bis/4) during temporary crisis adjustments is not taken into account.","evidenceIds":["e3"]}],"quantities":[{"text":"15.38% of the contribution-base wages of the holiday service year.","evidenceIds":["e1"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","The contribution base for manual workers (e.g. whether wages are counted at 108%) is outside this passage and not verified. The holiday fund computes and pays this amount; the employer does not. For Flie, the payroll export influences the amount only through the wages and assimilated days reported in social security declarations, which Flie does not file. Arts. 33 and 35 (same archived text) were read on 9 December 2026 (see the follow-up below).","Follow-up 2026-12-09: arts. 33 and 35 are in the archived `annual-holidays-royal-decree-1967` and were read now. Art. 33: net holiday pay below EUR 10.00 per service year and per holiday fund is not due, and a later balance below EUR 10.00 net is not paid. Art. 35 sets the legal holiday length from the days worked and assimilated (20 days in a five-day week for 231 days or more) and caps it at four weeks. This is consistent with the condition that holiday pay is due even without a right to holiday under art. 35, subject to art. 33. Claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-01","evidenceIds":["e4","e5"],"note":"Start of the latest quoted part of art. 14 of the royal decree of 30 March 1967: the exception for the wage supplement under a crisis working-time agreement, with effect from 1 July 2009. The main rule (15.38%) has its wording from 1 January 2003, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef

- inputSha256: `45088de245c990bbbdfdc2bf0107058739d32f450a85b365df6e1224ae51602f`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (context), annual-holidays-royal-decree-1967/p-9b5b3a3f2ffee5294af38ca8 (cited), annual-holidays-royal-decree-1967/p-135c3e974ac2e183399bf239 (context), annual-holidays-royal-decree-1967/p-b5e541b622e6949e066ea435 (context), annual-holidays-royal-decree-1967/p-a5987d035575725f53a15fb2 (cited), annual-holidays-royal-decree-1967/p-2f19a68b6d080a1efd497222 (cited), annual-holidays-royal-decree-1967/p-23da641cab9149f5d3e9fb50 (cited), annual-holidays-royal-decree-1967/p-a3947e53321173d3d4dc5a2c (cited), annual-holidays-royal-decree-1967/p-2dea5fa6fff1957683c97cf1 (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef","kind":"threshold","title":"Royal decree 30 March 1967 art. 35: legal holiday length of manual workers from the total of normal actual work days and assimilated days in the holiday service year (231 or more gives 20 days in a five-day week, down to 0 for 0 to 9 days), converted per employment situation with A x 5/R x Q/S, rounded once, at most four weeks except carry-over","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-9b5b3a3f2ffee5294af38ca8","quote":"TITEL II_ ARBEIDERS EN LEERLING-ARBEIDERS."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a5987d035575725f53a15fb2","quote":"HOOFDSTUK III_ Duur van het verlof."},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2f19a68b6d080a1efd497222","quote":"De wettelijke vakantieduur van een werknemer wordt als volgt bepaald :"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2f19a68b6d080a1efd497222","quote":"231 en meer 20"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2f19a68b6d080a1efd497222","quote":"van 221 tot 230 19"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2f19a68b6d080a1efd497222","quote":"van 182 tot 191 15"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"van 10 tot 19 1\nvan 0 tot 9 0"},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2f19a68b6d080a1efd497222","quote":"Aantal wettelijke vakantiedagen (standaard uitgedrukt in dagen in het voltijdse 5 dagen-weekstelsel)"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"wordt bepaald door de som van de dagen in elke tewerkstellingssituatie tijdens het vakantiedienstjaar, en omgezet in het standaardarbeidsstelsel van vijf dagen per week, vermenigvuldigd met de tewerkstellingsbreuk van de werknemer, volgens volgende formule :\nA x 5/R x Q/S"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"*R : gemiddeld aantal dagen per week waarin de werknemer geacht wordt te werken op basis van zijn contract;"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"*Q : gemiddeld aantal uren per week waarin de werknemer geacht wordt te werken op basis van zijn contract;"},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"*S : gemiddeld aantal uren per week waarin de voltijdse maatman van de werknemer geacht wordt te werken."},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"De resultaten van de verschillende tewerkstellingssituaties van een vakantiedienstjaar, uitgedrukt in dagen met twee decimalen, worden opgeteld."},{"id":"e14","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"dan wordt enkel het eindresultaat afgerond. In zo'n geval zal er geen rekening gehouden worden met kleinere decimalen dan vijftig. In geval van decimalen, hoger dan of gelijk aan vijftig, zullen ze op basis van de hogere eenheid afgerond worden."},{"id":"e15","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1"},{"id":"e16","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"(1)<KB 2012-06-19/03, art. 2, 048; Inwerkingtreding : onbepaald , dat in werking treedt vanaf het vakantiedienstjaar 2012 - vakantiejaar 2013"},{"id":"e17","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-23da641cab9149f5d3e9fb50","quote":"(2)<KB 2023-02-08/08, art. 2, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e18","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e19","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."}],"actor":{"text":"A worker under title II (manual workers and apprentice manual workers) of the decree; the article itself says 'werknemer'.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The legal holiday length is set by a table from the total number of normal actual work days and assimilated inactivity days of the holiday service year, expressed in days of a full-time five-day week.","evidenceIds":["e3","e8"]},"conditions":[{"text":"The total is the sum, over each employment situation in the holiday service year, of A x 5/R x Q/S: A the art. 36 days in that situation, R the average contractual days per week, Q the worker's average contractual hours per week and S the average weekly hours of the full-time reference worker.","evidenceIds":["e9","e10","e11","e12"]},{"text":"Results per situation are kept with two decimals and added; with several work regimes in one service year only the final result is rounded, decimals below .50 dropped and .50 or more rounded up.","evidenceIds":["e13","e14"]},{"text":"Art. 36 counts, among other days, construction catch-up rest days and working-time-reduction rest days as work days for this count (see lk-cfd1ec2e-8d3a-4e17-b679-19121ae87bbf).","evidenceIds":["e18"]}],"exceptions":[{"text":"The legal holiday may not exceed four weeks, except for holiday carried over under art. 64, 1°/1 (see lk-e5a82fcf).","evidenceIds":["e15","e17"]}],"timing":[{"text":"The table as worded applies from holiday service year 2012 (holiday year 2013) according to the Justel annotation, which also states 'Inwerkingtreding : onbepaald'; the carry-over exception applies from 1 January 2023.","evidenceIds":["e16","e17"]}],"quantities":[{"text":"231 or more days give 20 holiday days; 221-230 give 19; 182-191 give 15; 10-19 give 1; 0-9 give 0. The other bands were read in the table and are not all quoted.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version and the authentic Gazette publication were not verified.","The article sits in title II, chapter III (duration of the holiday) for manual workers; the white-collar rules in title III (for example art. 61) were not compared, so whether the same table applies to white-collar workers is not stated here. The holiday service year is the calendar year before the holiday year (art. 3, lk-cfd1ec2e). The annual holidays laws (art. 3, lk-7935ebef) state the statutory length in their own terms; the two were not compared.","The 'onbepaald' annotation for footnote (1) is the Justel publisher's wording and was not checked against the amending royal decree of 19 June 2012.","For Flie: a manual worker's holiday entitlement for a year comes from the previous year's work and assimilated days and is established by the holiday fund, not by the employer; Flie may show an estimate as information but must not present it as the official entitlement. The six-day week and other regimes are converted to the five-day standard; how a company displays days in another regime was not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e17","e19"],"note":"First day of holiday year 2024. The exception for carried-over holiday in art. 35 § 2 was added by the royal decree of 8 February 2023, which has effect from 1 January 2023 but applies for the first time to holiday year 2024, holiday service year 2023 (art. 9). The table and the conversion rule are older: Justel notes that the table applies from holiday service year 2012, holiday year 2013."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-392afdcd-1838-4160-a53c-d79728e68e4e

- inputSha256: `35926ab93550e7b554ea2080949c8960ab8062a6785f5d4c477b97239706a336`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-2f0e0d908d8fa23046b9e859 (context), annual-holidays-royal-decree-1967/p-8ab884bc9d2aba340bc2ff02 (cited), annual-holidays-royal-decree-1967/p-9e6e9490249a872a6830db26 (context), fod-waso-working-time-and-reduction/p-de9e5a1463245a42a8635da7 (context), fod-waso-working-time-and-reduction/p-03ae110d663997c6f25dc841 (cited), fod-waso-working-time-and-reduction/p-c92ba8e9e1be5de3745497c3 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (context), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (context), royal-decree-213-1983/p-ec7a6f5d7af3d6827faa1955 (context), royal-decree-213-1983/p-c94e7c80b503d64e1dd8b522 (cited), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), annual-holidays-royal-decree-1967/p-23da641cab9149f5d3e9fb50 (context), annual-holidays-royal-decree-1967/p-a3947e53321173d3d4dc5a2c (cited), annual-holidays-royal-decree-1967/p-2dea5fa6fff1957683c97cf1 (context), rsz-dmfa-working-time-codification/p-0d3b82aeb947f93f35941e04 (cited), rsz-dmfa-working-time-codification/p-86134ec69646b0ed06219fce (cited), rsz-dmfa-working-time-codification/p-65da66fa58cbab6683f4e04a (context), rsz-dmfa-working-time-codification/p-2acf779e02f5e3d7af1e1f17 (context), pc124-cao-2020-01-09-working-time-reduction/p-25a33495559ec3f574892572 (context), pc124-cao-2020-01-09-working-time-reduction/p-bf4d18eb7e13ac06d74edd46 (cited), pc124-cao-2020-01-09-working-time-reduction/p-18b1afbbe19005a9824aa27f (context), pc124-cao-2020-01-09-working-time-reduction/p-9078123cf091b07423159527 (context), pc124-cao-2020-01-09-working-time-reduction/p-9cf155da8b0086aeb7d82a8f (cited), pc124-cao-2020-01-09-working-time-reduction/p-7668ae8917c1e83b797a9110 (context), pc124-cao-2020-01-09-working-time-reduction/p-2161587aef55eb3f40638313 (context), pc124-cao-2020-01-09-working-time-reduction/p-75b8351e8a59cd332aa751e4 (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-6a799a0cff7b7e811fd45088 (context), pc124-rest-days-royal-decree-2022-05-18-gazette/p-b28de64fe9fb24b0f15740e3 (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-33f939b22492849e6ce8a6ea (cited), pc124-rest-days-royal-decree-2022-05-18-gazette/p-d1241ae30d7caee5f46bf4e4 (context), holiday-royal-decree-2023-02-08/p-a3639e9ff974d419d9b63640 (context), holiday-royal-decree-2023-02-08/p-c7b4c5d1b66217eff4bef0f5 (cited), holiday-royal-decree-2023-02-08/p-543f759d35dca2aaa04ad1dd (context), rsz-dmfa-working-time-codification/p-953515024bae198dda712600 (context), rsz-dmfa-working-time-codification/p-bf5e51f8197cad7508731cfe (cited), rsz-dmfa-working-time-codification/p-004fa27709c85edffa295ae3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-392afdcd-1838-4160-a53c-d79728e68e4e","kind":"prohibition","title":"Royal decree 30 March 1967 art. 68: days that may not be counted as annual holiday days (public holidays, protected absences, working-time rest days, usual inactivity day)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"Mogen niet als jaarlijkse vakantiedagen worden aangerekend :"},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar;"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"tenzij deze oorzaak zich voordoet tijdens de vakantie;]3"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"de bij de wetten en besluiten tot reglementering van de arbeidsduur en de zondagrust opgelegde rustdagen;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"de gewone inactiviteitsdag wanneer de wekelijkse arbeid over vijf dagen verdeeld is en elke andere gewone inactiviteitsdag die voortvloeit uit de vermindering van de arbeidsduur beneden de wekelijkse limiet"},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"een gewone inactiviteitsdag mag evenwel per schijf van zes, al dan niet opeenvolgende vakantiedagen, als vakantiedag aangerekend worden, onder voorbehoud echter van andere beschikkingen die in paritair comit"},{"id":"e8","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-03ae110d663997c6f25dc841","quote":"In de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, worden 6 rustdagen per jaar als vermindering van de arbeidsduur vastgesteld via koninklijk besluit genomen in uitvoering van artikel 2, zesde lid van het koninklijk besluit nr. 213 van 26 september 1983"},{"id":"e9","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-03ae110d663997c6f25dc841","quote":"(naast 6 rustdagen per jaar die via sectorale cao worden vastgelegd)"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-c94e7c80b503d64e1dd8b522","quote":"De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst"},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-a3947e53321173d3d4dc5a2c","quote":"de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering"},{"id":"e13","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-86134ec69646b0ed06219fce","quote":"de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;"},{"id":"e14","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-0d3b82aeb947f93f35941e04","quote":"Hier vermeldt u de dagen wettelijke vakantie die de arbeider tijdens het kwartaal opnam."},{"id":"e15","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-bf4d18eb7e13ac06d74edd46","quote":"Artikel 3. Het is verboden de bij artikel 1 bedoelde"},{"id":"e16","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-9cf155da8b0086aeb7d82a8f","quote":"schorsen de uitvoering van de"},{"id":"e17","sourceId":"pc124-cao-2020-01-09-working-time-reduction","passageId":"p-75b8351e8a59cd332aa751e4","quote":"arbeiders recht op 6 rustdagen voor 2021 en op 6"},{"id":"e18","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-b28de64fe9fb24b0f15740e3","quote":"artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000"},{"id":"e19","sourceId":"pc124-rest-days-royal-decree-2022-05-18-gazette","passageId":"p-33f939b22492849e6ce8a6ea","quote":"Dit besluit is van toepassing op de werkgevers die onder het Paritair Comit"},{"id":"e20","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-8ab884bc9d2aba340bc2ff02","quote":"(3)<KB 2023-02-08/08, art. 8, 063; Inwerkingtreding : 01-01-2023>"},{"id":"e21","sourceId":"holiday-royal-decree-2023-02-08","passageId":"p-c7b4c5d1b66217eff4bef0f5","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e22","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-bf5e51f8197cad7508731cfe","quote":"Tijdens het jaar 2022, hebben de handarbeiders in de bouwsector"}],"actor":{"text":"Employers counting holiday days taken by workers.","evidenceIds":["e1"]},"action":{"text":"May not count the listed days as annual holiday days.","evidenceIds":["e1"]},"conditions":[{"text":"Paid public holidays under the public-holidays pay legislation.","evidenceIds":["e2"]},{"text":"Interruption days for illness, accidents, maternity, paternity and other listed causes (2°, a), always; days for military or civic duties, public mandate, social judge, union mission, lock-out, maternity protection and breastfeeding breaks (2°, b) unless the cause arises during the holiday.","evidenceIds":["e3","e4"]},{"text":"Rest days imposed by the laws and decrees on working time and Sunday rest.","evidenceIds":["e5"]},{"text":"The usual inactivity day in a five-day week and other usual inactivity days resulting from working time below the weekly limit.","evidenceIds":["e6"]},{"text":"Construction working-time-reduction rest days (agent's reading of legislation and guidance, not a statement in any one text): royal decree no. 213 of 26 September 1983 (legislation, a decree on working time in construction) gives manual workers six rest days a year after 2000 and makes them suspend the employment contract; FOD WASO guidance (INSTRUCTION) says these six days are fixed by a royal decree under art. 2 of decree no. 213, next to six rest days fixed by sector collective agreement. Art. 36 of this royal decree (legislation) counts construction catch-up rest days and working-time-reduction rest days as normal work days for the length of a manual worker's holiday. RSZ's DmfA instructions 2026/4 (INSTRUCTION) declare construction working-time-reduction rest days under service code 12, apart from legal holiday (code 2). The yearly dates of the royal decree no. 213 days are fixed by royal decree under art. 2, sixth paragraph, of decree no. 213 (royal decree of 18 May 2022, Gazette text of 13 June 2022). The historical sector agreement of 9 January 2020 (collective agreement, 2021 and 2022) shows the agreement days work the same way: employing the workers on them is forbidden and they suspend the contract, but it says nothing on annual holiday.","evidenceIds":["e10","e11","e8","e9","e12","e13","e14","e18","e19","e17","e15","e16"]}],"exceptions":[{"text":"One usual inactivity day may be counted as a holiday day per block of six holiday days, consecutive or not, unless the joint committee decides otherwise.","evidenceIds":["e7"]}],"quantities":[{"text":"One inactivity day per six holiday days.","evidenceIds":["e7"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Item 2° was replaced by the royal decree of 8 February 2023 (in force 1 January 2023 per annotation); the reviewer should check overlap with propositions on 'holiday-royal-decree-2023-02-08'. Partly answered on 2026-12-08: no archived text says expressly whether construction working-time-reduction rest days may be counted as holiday days. Read literally, the six rest days imposed by royal decree under decree no. 213 (a decree regulating working time) are 'rest days imposed by the laws and decrees regulating working time' under 3°; that is the agent's reading. For the six days fixed by sector collective agreement (FOD WASO guidance; the agreements were not read here), whether 3° or 4° applies, or neither, stays open. Supporting but not deciding: art. 5 of decree no. 213 suspends the contract on these days, art. 36 of this royal decree counts them as work days for holiday length, and RSZ declares them under their own DmfA code 12. For Flie's holiday requests and payroll export, a holiday request spanning a public holiday or a fixed sector rest day should not consume holiday balance for that day (product inference, advice not a block).","Sources added 2026-12-08: fod-waso-working-time-and-reduction (FOD WASO web guidance, INSTRUCTION, not law, date not recorded), rsz-dmfa-working-time-codification (RSZ DmfA administrative instructions, quarter 2026/4, INSTRUCTION, not law), and the archived legislation royal-decree-213-1983 (Justel text updated to 10 January 2022) and art. 36 of this royal decree. Guidance never overrides the decrees. The RSZ page lists construction rest-day dates only for 2021 and 2022; the dates for 2026 are in the archived royal decree of 19 December 2025 (pc124-rest-days-royal-decree-2025-12-19), not read for this proposition.","Follow-up 2026-12-10: the PC 124 agreement of 9 January 2020 (pc124-cao-2020-01-09-working-time-reduction, historical, 2021 and 2022) and the Gazette text of the royal decree of 18 May 2022 (pc124-rest-days-royal-decree-2022-05-18-gazette) were read. The decree confirms that the decree no. 213 days are rest days fixed by a decree on working time (supporting the reading under 3°). The 2020 agreement forbids work on its days and suspends the contract, but neither it nor any archived text says whether rest days set by a collective agreement may be counted as annual holiday days; that point stays open, as does whether such an agreement made binding by royal decree counts as a 'decree' under 3°."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e20","e21","e22"],"note":"First day of holiday year 2024. Art. 68, 2° has its wording from the royal decree of 8 February 2023, which has effect from 1 January 2023 but applies for the first time to holiday year 2024 (art. 9). The other items of art. 68 are older. The other law quoted on construction rest days started before this date. The two guidance pages have no start date of their own; the archived social security page already describes code 12 for the construction rest days of 2021 and 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92

- inputSha256: `785c87f41edd51a7837810f663dd8da45e053f618eb0731e221fd2fdfdcae6f6`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-cf326c25c4ce9f8c0c8da0e1 (context), annual-holidays-royal-decree-1967/p-9b5b3a3f2ffee5294af38ca8 (cited), annual-holidays-royal-decree-1967/p-135c3e974ac2e183399bf239 (context), annual-holidays-royal-decree-1967/p-ac81728172f63823068fcd1c (context), annual-holidays-royal-decree-1967/p-0da397854cb62fbaab4e2f97 (cited), annual-holidays-royal-decree-1967/p-ce43c2d256dfac7a6f19a66a (cited), annual-holidays-royal-decree-1967/p-2c566286af668f1d5dff945b (cited), annual-holidays-royal-decree-1967/p-4180ee6ebb75fbd9c394d94d (cited), annual-holidays-royal-decree-1967/p-e2cc7a0a071f3a419cbba012 (cited), annual-holidays-royal-decree-1967/p-5800bd7dc0bf984dfd2a36c4 (cited), annual-holidays-royal-decree-1967/p-e5672cab91f1014977e01cf8 (cited), annual-holidays-royal-decree-1967/p-f3f42e3e4a06e79e0f13e73f (context), annual-holidays-royal-decree-1967/p-e97480c933a72d5f696f1967 (context), annual-holidays-royal-decree-1967/p-70a7ce9f545d6f1cfdfd9b95 (cited), annual-holidays-royal-decree-1967/p-2c9931ca088087dbd3792716 (cited), annual-holidays-royal-decree-1967/p-3c29d8b7ca7f840b0151338a (context), annual-holidays-royal-decree-1967/p-378e8b4626db794f096daec4 (context), annual-holidays-royal-decree-1967/p-b5e541b622e6949e066ea435 (cited), annual-holidays-royal-decree-1967/p-a5987d035575725f53a15fb2 (context), annual-holidays-royal-decree-1967/p-713efade2b2108166422b111 (cited), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92","kind":"financial","title":"Royal decree 30 March 1967 arts. 37quinquies to 37decies (with arts. 22, 23 § 3 and 33): a manual worker's supplementary holiday pay is 7.69% of the wages of the qualifying period, is granted on a form handed to the RJV or a special holiday fund, is paid through the employer's holiday fund at the latest in the following quarter, and is deducted from the next year's holiday pay up to 50% of the art. 14 amount","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-9b5b3a3f2ffee5294af38ca8","quote":"TITEL II_ ARBEIDERS EN LEERLING-ARBEIDERS."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0da397854cb62fbaab4e2f97","quote":"HOOFDSTUK V. [1 Aanvullende vakantie]1"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ce43c2d256dfac7a6f19a66a","quote":"Het bedrag van het aanvullend vakantiegeld van de werknemer is gelijk aan 7,69 pct. van de lonen van de periode die recht geeft op aanvullende vakantie gevraagd door de werknemer"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ce43c2d256dfac7a6f19a66a","quote":"eventueel vermeerderd met een fictief loon voor de met dagen normale werkelijke arbeid gelijkgestelde inactiviteitsdagen."},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c566286af668f1d5dff945b","quote":"de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c566286af668f1d5dff945b","quote":"de jaarlijkse vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-4180ee6ebb75fbd9c394d94d","quote":"Het aanvullend vakantiegeld wordt aan de werknemer uitbetaald ten laatste in de loop van het kwartaal volgend op het kwartaal tijdens hetwelk het recht op aanvullende vakantie werd uitgeoefend."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e2cc7a0a071f3a419cbba012","quote":"Aanvullende vakantie wordt toegekend op basis van een formulier overhandigd door de werknemer aan de Rijksdienst voor jaarlijkse vakantie of aan een bijzonder vakantiefonds."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e2cc7a0a071f3a419cbba012","quote":"Dit gedateerd en ondertekend formulier wordt opgemaakt volgens een model goedgekeurd door het Beheerscomit"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-5800bd7dc0bf984dfd2a36c4","quote":"Het aanvullend vakantiegeld komt in mindering van de uitbetaling van het vakantiegeld van het jaar volgend op het opnemen van deze aanvullende vakantie, ten belope van maximum 50 pct. van het bedrag bedoeld in artikel 14."},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e5672cab91f1014977e01cf8","quote":"24, 33 en 34 zijn van toepassing op aanvullende vakantie."},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-70a7ce9f545d6f1cfdfd9b95","quote":"Het vakantiegeld wordt uitgekeerd door toedoen van het vakantiefonds waarbij de werkgever is aangesloten voor het betrokken vakantiedienstjaar."},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"wordt het vakantiegeld aan de werknemer via overschrijving uitbetaald."},{"id":"e14","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b5e541b622e6949e066ea435","quote":"Het nettovakantiegeld dat, per dienstjaar en per Vakantiefonds, minder dan (10,00 EUR) bedraagt is niet verschuldigd."},{"id":"e15","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ce43c2d256dfac7a6f19a66a","quote":"(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>"},{"id":"e16","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-713efade2b2108166422b111","quote":"TITEL III- BEDIENDEN EN LEERLING-BEDIENDEN."},{"id":"e17","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-e5672cab91f1014977e01cf8","quote":"Artikelen 22, 23, "},{"id":"e18","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-0da397854cb62fbaab4e2f97","quote":"(1)<Ingevoegd bij KB 2012-06-19/03, art. 4, 048; Inwerkingtreding : 01-04-2012>"},{"id":"e19","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-2c9931ca088087dbd3792716","quote":"(1)<KB 2011-02-03/18, art. 1, 046; Inwerkingtreding : 01-01-2011>"},{"id":"e20","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b5e541b622e6949e066ea435","quote":"<KB 2006-06-10/63, art. 1, 042; Inwerkingtreding : 01-08-2006>"}],"actor":{"text":"The National Annual Holiday Office (RJV) or a special holiday fund, on a form handed in by the manual worker; under art. 22, applied by art. 37decies, the pay goes through the holiday fund to which the employer is affiliated for the service year concerned.","evidenceIds":["e1","e2","e8","e11","e12","e17","e16"]},"action":{"text":"Pays the manual worker supplementary holiday pay equal to 7.69% of the wages of the period that gives the right to the supplementary holiday the worker requested, possibly increased by a fictitious wage for inactivity days assimilated to normal actual work days.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Supplementary holiday is granted on a dated and signed form, on a model approved by the RJV's management committee, handed by the worker to the RJV or to a special holiday fund. The entitlement conditions are in art. 3bis (see lk-d903f986-3746-4669-bc38-cacc8d055bae).","evidenceIds":["e8","e9"]},{"text":"For the amount, interruption days under art. 16 (on the terms of arts. 17 to 21) and annual and supplementary holiday days are assimilated to normal actual work days.","evidenceIds":["e5","e6"]},{"text":"Arts. 22, 23 §§ 3 and 4, 24, 33 and 34 apply to supplementary holiday: payment through the employer's holiday fund, by bank transfer as a rule, and the rules on payment after death, small amounts and waiver of recovery.","evidenceIds":["e11","e12","e13","e17"]}],"exceptions":[{"text":"Under art. 33, applied by art. 37decies, net holiday pay below EUR 10.00 per service year and per holiday fund is not due; how the per-service-year wording fits supplementary holiday pay was not analysed.","evidenceIds":["e14"]}],"timing":[{"text":"Paid to the worker at the latest during the quarter following the quarter in which the right to supplementary holiday was exercised.","evidenceIds":["e7"]},{"text":"Deducted from the holiday pay of the year following the year in which the supplementary holiday was taken.","evidenceIds":["e10"]},{"text":"These articles were inserted by the royal decree of 19 June 2012, in force 1 April 2012 according to the Justel annotations.","evidenceIds":["e15"]}],"quantities":[{"text":"7.69% of the wages of the qualifying period; the later deduction is limited to 50% of the art. 14 holiday pay (15.38% of the service-year wages, see lk-2434d398-bac0-4e10-bbdb-5d6a9989fa79).","evidenceIds":["e3","e10"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version and the authentic Gazette publication were not verified.","The articles are in title II (manual workers, chapter V, inserted 2012) and end where title III (white-collar workers) begins; the white-collar rules are arts. 62bis to 62sexies (see lk-f5c99bb7). The legal basis is art. 17bis of the annual holidays laws (lk-cf94bf78-dc99-4186-9dc2-42884293a717).","Which special holiday fund serves PC 124 employers is not named in the archived decree and was not verified. 'De lonen van de periode' is not defined in these articles; whether wages count at 108% or another base, as for ordinary manual-worker holiday pay, was not verified.","The 'Artikelen 22, 23, ' quote is cut before a damaged section sign; the article reads 'Artikelen 22, 23, § 3 en § 4, 24, 33 en 34' in the archived file.","For Flie's payroll export: the text names the RJV or holiday fund, not the employer, as the body that grants and pays manual workers' supplementary holiday pay, so the employer's payroll pays no supplementary holiday pay for manual workers; supplementary holiday days are still absence days the company records (product inference). The employer's part is the wage and day data in its social security declarations, which Flie does not file.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-04-01","evidenceIds":["e15","e18","e19","e20"],"note":"Arts. 37quinquies to 37decies were inserted in the royal decree of 30 March 1967 with effect from 1 April 2012 (royal decree of 19 June 2012). The other articles quoted have their wording from an earlier date: art. 23 § 3 from 1 January 2011 and the EUR 10.00 limit of art. 33 from 1 August 2006; Justel shows no amendment of art. 22."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-soil-decree-2006 p-57b7c3e74700a3ce3dc6c76c (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§ 3. Op straffe van niet-ontvankelijkheid wordt de gemotiveerde aanvraag tot vrijstelling van de saneringsplicht voor de elementen, vermeld in paragraaf 1, 2° en 3°, bij de OVAM ingediend voor de overdracht van de grond met toepassing van artikel 104 heeft plaatsgevonden.
```

### flemish-soil-decree-2006 p-9ac023e6425904203235d8f3 (cited by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§ 1. Als het bodemsaneringsproject activiteiten omvat waarvoor met toepassing van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid of op basis van de beslissing van de OVAM, vermeld in artikel 47bis, § 3, een project-MER moet worden opgesteld, gelden, in afwijking van artikel 4.4.3, 4.4.5, §2, artikel 4.4.7, 4.4.9 en 4.5.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, de bepalingen, vastgesteld bij en krachtens dit decreet, en zijn artikel 4.3.3, §5 en §6, artikel 4.3.6, §1, en artikel 4.4.3, §6, van het voormelde decreet van overeenkomstige toepassing, met dien verstande dat "initiatiefnemer" gelezen moet worden als "de persoon die tot bodemsanering overgaat".
```

### flemish-soil-decree-2006 p-69ce5045289f876e7699f356 (cited by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§ 2. In het geval, vermeld in paragraaf 1, kan de persoon die tot bodemsanering overgaat voor hij het bodemsaneringsproject betekent, de OVAM verzoeken een advies uit te brengen over de inhoud van de gegevens die het bodemsaneringsproject als gevolg daarvan moet bevatten. De OVAM raadpleegt in dat verband de persoon die tot bodemsanering overgaat en de instanties die de Vlaamse Regering heeft aangewezen voor ze haar advies uitbrengt. Het feit dat de OVAM een advies heeft uitgebracht belet niet dat ze vervolgens om meer informatie kan verzoeken.
In ieder geval worden in het bodemsaneringsproject de gegevens opgenomen, vermeld in artikel 4.4.5, §2, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-soil-decree-2006 p-f80d129330c5a1eba447b446 (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§ 1. Na afloop van het openbaar onderzoek en na ontvangst van de adviezen, vermeld in artikel 49, en uiterlijk negentig dagen na ontvangst van het ontvankelijk en volledig bodemsaneringsproject, spreekt de OVAM zich uit over de conformiteit van het bodemsaneringsproject met de bepalingen van dit decreet. De OVAM legt aanvullingen op of wijzigingen aan het bodemsaneringsproject op, of levert een conformiteitsattest af.
```

### flemish-soil-decree-2006 p-3e1e67f8a595e9e6ed4652cf (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§ 2. In het geval, vermeld in paragraaf 1, wordt in het bodemsaneringsproject een project- m.e.r.-screening opgenomen waarin voor de voorgenomen activiteiten, vermeld in paragraaf 1, wordt aangegeven of er al dan niet aanzienlijke effecten voor mens en milieu te verwachten zijn. De inhoud van de project-m.e.r.-screening wordt nader geregeld in de standaardprocedure voor het bodemsaneringsproject.
```

### flemish-soil-decree-2006 p-f94e5b10442cf446831f0690 (cited by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§ 3. Op basis van de project-m.e.r.-screening neemt de OVAM een beslissing of een project-MER moet worden opgesteld. De OVAM neemt die beslissing op het ogenblik van en als onderdeel van de beslissing van de ontvankelijkheid en volledigheid van het bodemsaneringsproject. De beslissing of al dan niet een project-MER moet worden opgesteld, wordt ter beschikking gesteld van het publiek.
Als besloten wordt dat een project-MER moet worden opgesteld, bevat de beslissing van de OVAM, vermeld in het eerste lid, de belangrijkste redenen waarom een project-MER moet worden opgesteld, waarbij verwezen wordt naar de relevante criteria, vermeld in bijlage I bij het decreet van 5 april 1995 houdende algemene bepalingen inzake het milieubeleid.
Als besloten wordt dat er geen project-MER hoeft te worden opgesteld, bevat de beslissing van de OVAM de belangrijkste redenen waarom er geen project-MER hoeft te worden opgesteld, waarbij verwezen wordt naar de relevante criteria, vermeld in bijlage I bij het voormelde decreet, en, als de exploitant die heeft voorgesteld, de kenmerken van het project of de geplande maatregelen om te vermijden of te voorkomen wat anders wellicht aanzienlijke nadelige milieueffecten zouden zijn geweest.
De OVAM houdt bij de beslissing, vermeld in het eerste lid, als dat relevant is, rekening met de resultaten van voorafgaande controles die zijn verricht of beoordelingen van de effecten op het milieu die zijn gemaakt met toepassing van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake het milieubeleid of met toepassing van andere gewestelijke of federale regelgeving.
Er hoeft geen project-MER te worden opgesteld als de OVAM van oordeel is dat een toetsing aan de criteria, vermeld in bijlage I van het voormelde decreet, uitwijst dat het voorgenomen project geen aanzienlijke gevolgen kan hebben voor het milieu en een project-MER redelijkerwijze geen nieuwe of bijkomende gegevens over aanzienlijke milieueffecten kan bevatten.
De beslissing dat een project-MER moet worden opgesteld, heeft van rechtswege de onvolledigheid van het bodemsaneringsproject tot gevolg.
```

### flemish-soil-decree-2006 p-c755b3cabfb0f7fb15bca131 (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§ 1. Het bodembeleid is het beleid gericht op een duurzaam bodembeheer waarbij tegemoet gekomen wordt aan de behoeften van de huidige generaties zonder de mogelijkheden van toekomstige generaties om aan hun behoeften te voldoen in gedrang te brengen. Daarvoor dient het beleid de kwaliteit van de bodem door bodemsanering en bodembescherming te verzekeren, te behouden en te herstellen, zodat onze bodems in de toekomst nog zoveel mogelijk functies kunnen uitoefenen en er nog verschillende types landgebruik mogelijk blijven. Tevens is het bodembeleid er op gericht een zo breed mogelijk maatschappelijk draagvlak te scheppen, waarbij educatie en voorlichting van de doelgroepen inzake bodembeheer wordt gestimuleerd.
```

### flemish-dabm-decree-1995 p-158ffac758f2021ea0457270 (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§1. Bij de milieubeoordeling van een project worden de directe en indirecte aanzienlijke effecten van een project per geval op passende wijze geïdentificeerd, beschreven en beoordeeld op de volgende factoren:
1° de bevolking en de menselijke gezondheid;
2° de biodiversiteit, met bijzondere aandacht voor de beschermde soorten en habitats, vermeld in bijlage I tot en met IV van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu;
3° land, bodem, water, lucht en klimaat;
4° materiële goederen, het cultureel erfgoed en het landschap;
5° de samenhang tussen de factoren, vermeld in punt 1° tot en met 4°.
De effecten op de factoren, vermeld in het eerste lid, omvatten de verwachte effecten die voortvloeien uit de kwetsbaarheid van het project voor risico's op zware ongevallen en/of rampen die relevant zijn voor het project in kwestie.
```

### flemish-dabm-decree-1995 p-7fdb0fe928b1eb219d2a4d52 (cited by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
§2. Het project-MER bevat ten minste al de volgende gegevens:
1° een beschrijving van het project met informatie over de locatie, het ontwerp, de omvang en andere relevante kenmerken van het project;
2° de gemotiveerde scoping; hierbij wordt rekening gehouden met de bepalingen van hoofdstuk 2, afdeling 2, van deze titel;
3° een beschrijving van de mogelijk aanzienlijke milieueffecten van het project;
4° een beschrijving van de kenmerken van het project of de geplande maatregelen om de mogelijk aanzienlijke nadelige milieueffecten te vermij-den, te voorkomen of te beperken en, als dat mogelijk is, te compenseren;
5° een beschrijving van de redelijke alternatieven die de initiatiefnemer heeft onderzocht en die, onder meer rekening houdend met het doel en de geogra-fische werkingssfeer van het project, relevant zijn voor het project en de specifieke kenmerken ervan, met opgave van de belangrijkste motieven voor de gekozen optie, in het licht van de milieueffecten van het project;
6° een niet-technische samenvatting van de gegevens, vermeld in punt 1° tot en met 5°;
7° alle aanvullende informatie als vermeld in bijlage II, die bij dit decreet is gevoegd, die van belang is voor de specifieke kenmerken van een bepaald project of projecttype en voor de milieuaspecten die daardoor kunnen worden beïnvloed.
Het project-MER bevat de informatie die redelijkerwijze mag worden vereist om tot een gemotiveerde conclusie over de aanzienlijke milieueffecten van het voorgenomen project te komen. In het project-MER wordt rekening gehouden met:
1° de bestaande kennis en beoordelingsmethoden;
2° de inhoud en het detailleringsniveau van het project.
De Vlaamse Regering kan nadere regels vaststellen over de inhoud van het project-MER.
```

### flemish-dabm-decree-1995 p-c5e8ab9f5bd6ce124bed1b2d (context by lk-5c36ca44-d80c-413f-8f4a-8fd254859768)

```text
ART 4.4.6. (vanaf 2025-12-01)
```

### flemish-soil-decree-2006 p-1f807c3873f43dc7b465a623 (context by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b)

```text
Dit decreet wordt aangehaald als: Bodemdecreet van 27 oktober 2006.
```

### flemish-soil-decree-2006 p-3f70e56047fefa3b9914aa1d (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
§ 1. De exploitant is niet verplicht om het beschrijvende bodemonderzoek of de bodemsanering uit te voeren als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de exploitant van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden:
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij exploitant op de grond werd.
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de exploitant voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de exploitant voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
De bepalingen van het eerste en tweede lid zijn van overeenkomstige toepassing op de gebruiker.
```

### flemish-soil-decree-2006 p-12851653f73f807507d24bea (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
§ 2. De eigenaar is niet verplicht om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM op basis van het dossier van de grond of het gemotiveerd standpunt van de eigenaar van oordeel is dat hij cumulatief voldoet aan de volgende voorwaarden :
1° hij heeft de bodemverontreiniging niet zelf veroorzaakt;
2° de bodemverontreiniging is tot stand gekomen voor het tijdstip waarop hij eigenaar van de grond werd;
3° hij was niet op de hoogte en behoorde niet op de hoogte te zijn van de bodemverontreiniging op het ogenblik dat hij eigenaar van de grond werd. De Vlaamse Regering kan bepalen met welke elementen rekening moet worden gehouden bij de beoordeling of de eigenaar niet op de hoogte was of niet op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving;
4° ...
Als de OVAM op basis van het dossier of het standpunt van oordeel is dat de eigenaar voor een deel van de bodemverontreiniging cumulatief voldoet aan de voorwaarden, vermeld in het eerste lid, wordt de eigenaar voor dat deel van de bodemverontreiniging vrijgesteld van de saneringsplicht.
```

### flemish-soil-decree-2006 p-4861674f5752aac13d119f17 (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
§ 3. In afwijking van de bepalingen van § 1 en § 2 is de persoon, vermeld in artikel 11, alsnog verplicht het beschrijvend bodemonderzoek of de bodemsanering uit te voeren, als de OVAM aantoont dat een rechtsvoorganger de bodemverontreiniging heeft veroorzaakt of dat de bodemverontreiniging tot stand gekomen is tijdens de periode dat een rechtsvoorganger de grond in exploitatie, gebruik of eigendom had.
```

### flemish-soil-decree-2006 p-a2be85c2c69ac81a0705d1c5 (context by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
§ 4. Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in § 1 tot en met § 3, een beroep indienen bij de Vlaamse Regering overeenkomstig artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-a237270a7b9f6297d0ff84d7 (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 2. De kennisgevingen, meldingen, verzendingen en procedures in het kader van dit decreet en zijn uitvoeringsbesluiten, bepaald door de Vlaamse Regering, kunnen digitaal gebeuren of verlopen conform de regels die de Vlaamse Regering vaststelt.
```

### flemish-soil-decree-2006 p-0d1572ded0d328df61e44ef8 (cited by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
De verplichting om in de gevallen, vermeld in artikel 9, met betrekking tot de verontreinigde gronden een beschrijvend bodemonderzoek en bodemsanering uit te voeren, rust op de volgende personen :
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant, vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant werd vrijgesteld van de verplichting op grond van artikel 12, § 1 : de gebruiker van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker werden vrijgesteld van de verplichting op grond van artikel 12, § 1 : de eigenaar van de grond waar de bodemverontreiniging tot stand kwam. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
Als de zelfstandige saneringsplicht, vermeld in artikel 9, niet onverwijld wordt uitgevoerd, kan de OVAM de saneringsplichtige, vermeld in het eerste lid, wijzen op zijn zelfstandige saneringsplicht en hierbij de termijn bepalen waarbinnen het beschrijvend bodemonderzoek of de bodemsanering wordt uitgevoerd. Alle belanghebbenden kunnen tegen deze beslissing van de OVAM een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-78dea8af94d7194f806eee93 (context by lk-c5c8577e-0621-49f6-aa8c-5b77cda0d717, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 1. Een oriënterend bodemonderzoek heeft tot doel uit te maken of er duidelijke aanwijzingen zijn voor de aanwezigheid van bodemverontreiniging.
```

### flemish-soil-decree-2006 p-09ebf02a9f42d7279c66e14b (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
...
```

### flemish-soil-decree-2006 p-b456f89019a75ff3a172411b (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
Als de OVAM van oordeel is dat een historische bodemverontreiniging als vermeld in artikel 19, aan een beschrijvend bodemonderzoek of prioritair aan bodemsanering moet worden onderworpen, maant de OVAM de volgende persoon aan tot uitvoering ervan:
1° als op de grond waar de bodemverontreiniging tot stand is gekomen, een inrichting of activiteit gevestigd is die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de exploitant vermeld in titel V;
2° bij gebrek aan een exploitant, of als de exploitant vrijgesteld is van de verplichting met toepassing van artikel 23, § 1: de gebruiker van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant vrijgesteld is van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de gebruiker op dat deel van de bodemverontreiniging;
3° bij gebrek aan een exploitant en gebruiker, of als de exploitant en gebruiker vrijgesteld zijn van de verplichting met toepassing van artikel 23, § 1: de eigenaar van de grond waar de verontreiniging tot stand is gekomen. Als de exploitant en de gebruiker vrijgesteld zijn van de saneringsplicht voor een deel van de bodemverontreiniging, rust de saneringsplicht van de eigenaar op dat deel van de bodemverontreiniging.
De OVAM kan de termijn bepalen waarin het beschrijvend bodemonderzoek wordt uitgevoerd en het bodemsaneringsproject wordt opgesteld, en waarin het verslag van het beschrijvend bodemonderzoek en het bodemsaneringsproject aan haar wordt bezorgd.
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in het eerste en tweede lid, beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
In afwijking van het eerste lid rust de verplichting tot bodemsanering van rechtswege op de persoon die door de OVAM is aangemaand om een beschrijvend bodemonderzoek uit te voeren als dat bodemonderzoek een ernstige historische bodemverontreiniging tot stand gekomen op de betreffende grond aantoont, met behoud van de toepassing van de vrijstellingsregeling, vermeld in artikel 23. Als de aangemaande persoon conform artikel 23 na het beschrijvend bodemonderzoek vrijstelling van de verplichting tot bodemsanering verkrijgt die van rechtswege op hem rust, herneemt de OVAM haar bevoegdheid, vermeld in het eerste en tweede lid. Dat is ook het geval als de aangemaande persoon voor een deel van de verontreiniging een vrijstelling verkrijgt.
```

### flemish-soil-decree-2006 p-743fb1bd6d5a1f144d8aee4c (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1)

```text
§1. In het kader van de samenvoeging van gemeenten, ter uitvoering van deel 2, titel 8, van het decreet van 22 december 2017 over het lokaal bestuur, kunnen risicogronden overgedragen worden zonder dat voorafgaandelijk aan de verplichtingen, vermeld in artikel 102 tot en met 115, moet worden voldaan.
De nieuwe gemeente voert de volgende verplichtingen uit na de samenvoeging van de gemeenten:
1° de uitvoering van een oriënterend bodemonderzoek op de overgedragen risicogronden en de indiening van het verslag ervan bij de OVAM. Het oriënterend bodemonderzoek wordt uitgevoerd en het verslag ervan wordt bij de OVAM ingediend binnen drie jaar na de datum van de samenvoeging van de gemeenten;
2° als conform artikel 104, §1, of artikel 109, §1, een beschrijvend bodemonderzoek noodzakelijk is: de uitvoering van het beschrijvend bodemonderzoek en de indiening van het verslag ervan bij de OVAM binnen de termijn die de OVAM bepaalt;
3° als conform artikel 104, §2, of artikel 109, §2, bodemsanering noodzakelijk is: de uitvoering van de bodemsanering binnen de termijn die de OVAM bepaalt.
Binnen één jaar na de samenvoeging van de gemeenten maakt de nieuwe gemeente een inventaris op van al haar risicogronden die vallen onder de respectieve verplichtingen, vermeld in het tweede lid, en bezorgt ze de inventaris aan de OVAM.
```

### flemish-soil-decree-2006 p-947cea77898d49958aee24c6 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in artikelen 126 en 127, beroep indienen bij de Vlaamse Regering overeenkomstig artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-79fe547ed71c75817acf51e2 (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan door elke belanghebbende tegen elke beslissing van de OVAM waartegen overeenkomstig dit decreet beroep openstaat, bij de Vlaamse Regering een niet-schorsend beroep worden aangetekend.
```

### flemish-soil-decree-2006 p-60d959765e9fd812090cc1a8 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
Bodemsaneringswerken worden uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de voorwaarden en de termijn vermeld in het conformiteitsattest en de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Bij gebrek aan dergelijke standaardprocedure worden de bodemsaneringswerken uitgevoerd volgens een code van goede praktijk.
```

### flemish-soil-decree-2006 p-f5d0c1bcb437888ef9852571 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 4. De uitspraak wordt op de wijze, vastgesteld krachtens artikel 51, bekendgemaakt.
```

### flemish-soil-decree-2006 p-e354834b6aef262b42c395a0 (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 1. Het beroep wordt, op straffe van niet-ontvankelijkheid, ingediend met een aangetekende brief of afgegeven tegen ontvangstbewijs binnen een termijn van dertig dagen na de kennisgeving van de beslissing van de OVAM overeenkomstig de bepalingen van dit decreet.
Bij het beroepschrift wordt, op straffe van onontvankelijkheid, een afschrift van de bestreden beslissing gevoegd. De Vlaamse Regering kan bepalen welke andere documenten, op straffe van onontvankelijkheid, bij het beroepschrift moeten worden gevoegd.
```

### flemish-soil-decree-2006 p-4b3e197738f65128461ebd22 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 2. Binnen een termijn van veertien dagen na ontvangst van het beroep wordt de indiener van het beroep door de Vlaamse Regering of de daartoe gemachtigde ambtenaar in kennis gesteld over de ontvankelijkheid van het beroep.
```

### flemish-soil-decree-2006 p-ee692fe745af6021a41f48ef (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 1. Het administratief beroep, vermeld in artikel 153, is een vol beroep als het beroep betrekking heeft op een beslissing van de OVAM over de aanduiding van de saneringsplichtige of de vrijstelling van de saneringsplicht, met uitzondering van die onderdelen van voormelde beslissingen waarbij de OVAM als bodemsaneringsdeskundige uitspraak heeft gedaan.
In de andere gevallen beperkt het administratief beroep, vermeld in artikel 153, zich tot een marginale toetsing waarbij de Vlaamse Regering uitspraak doet over de manifeste onredelijkheid van de bestreden beslissing van de OVAM of het betreffende onderdeel ervan.
```

### flemish-soil-decree-2006 p-77e160a1c0cd4549bcb8e9b6 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 2. Binnen een termijn van negentig dagen na de verzendingsdatum van de kennisgeving van het ontvankelijk beroep doet de Vlaamse Regering uitspraak over het beroep. De beslissing wordt binnen tien dagen na de datum ervan ter kennis gebracht van alle personen en overheidsorganen die in kennis werden gesteld van het ontvankelijke beroep.
```

### flemish-soil-decree-2006 p-fee08f0fb91634344777a0e5 (context by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 6. Alle belanghebbenden kunnen tegen de beslissingen van de OVAM, vermeld in § 4 en § 5, beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikelen 153 tot en met 155.
```

### flemish-soil-decree-2006 p-9be3b495b3658523159c337e (cited by lk-942e4985-7993-482d-bbd0-b412ae9d27d1, lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 1. Behoudens andersluidende bepaling gaan de termijnen, vermeld in dit decreet, in :
1° in geval van kennisgeving bij een ter post aangetekende brief met ontvangstbewijs, op de eerste dag die volgt op de dag waarop de brief aangeboden werd op de woonplaats, dan wel op de maatschappelijke of administratieve zetel van de geadresseerde;
2° in geval van kennisgeving bij aangetekende brief of bij gewone brief, op de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
3° in geval van afgifte tegen ontvangstbewijs, op de dag na de datum van het ontvangstbewijs.
De termijnen verstrijken om middernacht van de laatste dag. Als de laatste dag een zaterdag, zondag of wettelijke feestdag is, verloopt de termijn de eerstvolgende werkdag.
```

### flemish-soil-decree-2006 p-538201fd0ff013232e300e21 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 1. Wie bodemverontreiniging heeft veroorzaakt, is aansprakelijk voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt.
```

### flemish-soil-decree-2006 p-00f315c45b74f019ecac6e33 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 2. Als de emissie waardoor de bodemverontreiniging tot stand is gebracht afkomstig is van een inrichting of activiteit die vergunnings- of meldingsplichtig is krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, is de exploitant van de inrichting of activiteit, vermeld in titel V, echter aansprakelijk.
```

### flemish-soil-decree-2006 p-935bc585d513ad41f4d0e95d (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 3. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 12, § 1 of § 2, kan oplopen op basis van voor dit decreet van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-c548b93771d98526c76d439c (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 3. De Vlaamse Regering stelt nadere regelen vast betreffende het beheer en de toegankelijkheid van de gemeentelijke inventaris. De Vlaamse Regering kan ook bepalen welke niet-risicogronden in de gemeentelijke inventaris worden opgenomen.
```

### flemish-soil-decree-2006 p-efab74f12874401c32b08165 (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
...
```

### flemish-soil-decree-2006 p-91b257234afbfd0f06fd8b1a (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
In dit decreet wordt verstaan onder :
1° bodem : vaste deel van de aarde met inbegrip van het grondwater, en de andere bestanddelen en organismen die er zich in bevinden;
2° waterbodem : waterbodem, zoals gedefinieerd in het decreet van 18 juli 2003 betreffende het integraal waterbeleid;
3° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
4° bodemverontreiniging : aanwezigheid van stoffen of organismen, veroorzaakt door menselijke activiteiten, op of in de bodem of opstallen, die de kwaliteit van de bodem op rechtstreekse of onrechtstreekse wijze nadelig beïnvloeden of kunnen beïnvloeden;
5° ernstige bodemverontreiniging : bodemverontreiniging die een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu.
Bij de evaluatie van de ernst van de bodemverontreiniging wordt in concreto rekening gehouden met :
a) de kenmerken, functies, bestemmingen en eigenschappen van de bodem;
b) de aard en de concentratie van de verontreinigingsfactoren;
c) de mogelijkheid op verspreiding van de verontreinigingsfactoren;
6° nieuwe bodemverontreiniging : bodemverontreiniging die tot stand gekomen is na 28 oktober 1995;
7° historische bodemverontreiniging : bodemverontreiniging die tot stand gekomen is voor 29 oktober 1995;
8° gemengde bodemverontreiniging : bodemverontreiniging die tot stand gekomen is gedeeltelijk voor 29 oktober 1995 en gedeeltelijk na 28 oktober 1995;
9° grond : de bodem of de opstallen die zich op of in de bodem bevinden, met uitzondering van de opstallen die door de Vlaamse Regering worden bepaald;
10° verontreinigde gronden : gronden waar de bodemverontreiniging tot stand kwam en gronden waar de verontreinigende stoffen of organismen zich hebben verspreid of waar de bodemverontreiniging schadelijke gevolgen heeft;
11° grond waar de bodemverontreiniging tot stand kwam : grond waar een emissie plaatsvindt of heeft plaatsgevonden die rechtstreeks of onrechtstreeks de bodem heeft verontreinigd;
12° emissie : elke inbreng door de mens van verontreinigingsfactoren in de atmosfeer, de bodem of het water;
13° risicogrond : grond waarop een risico-inrichting gevestigd is of was;
14° risico-inrichtingen : fabrieken, werkplaatsen, opslagplaatsen, machines, installaties, toestellen en handelingen die een verhoogd risico op bodemverontreiniging kunnen inhouden en die voorkomen op een lijst die de Vlaamse Regering opstelt;
15° site : verzameling van verontreinigde gronden of potentieel verontreinigde gronden, vastgesteld krachtens dit decreet;
```

### flemish-soil-decree-2006 p-738557e9295bff3d017b7c6b (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
16° ...;
17° gebruiker :
a) natuurlijke of rechtspersoon die titularis is van een zakelijk of persoonlijk recht op een grond, met uitzondering van de eigenaar;
b) vereniging van mede-eigenaars in het kader van een onroerend geheel dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
18° overdracht van gronden :
a) de overdracht onder levenden van het eigendomsrecht op een grond;
b) het vestigen onder levenden van een recht van vruchtgebruik, een erfpacht of een opstalrecht op een grond, alsmede het onder de levenden beëindigen van deze op voormelde wijze gevestigde rechten;
c) het aangaan of het beëindigen van een concessie op een grond;
d) de overdracht van het eigendomsrecht op een grond en de beëindiging van een recht als vermeld in b) of c), ingevolge de ontbinding van een rechtspersoon;
e) de overdracht onder levenden van een recht als vermeld in b) of c) ;
f) de fusie van rechtspersonen, de splitsing van rechtspersonen en de met fusie of splitsing gelijkgestelde verrichtingen waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan eigenaar is van grond of houder is van een recht als vermeld in b) of c) ;
g) de inbreng of de overdracht van een algemeenheid of een bedrijfstak, voor zover daartoe een recht als vermeld in a), b) of c), behoort;
h) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
In afwijking van de voorgaande bepalingen worden niet beschouwd als een overdracht van gronden :
a) de inbreng in een gemeenschappelijk huwelijksvermogen van een recht, als vermeld in het eerste lid, a), b) of c) ;
b) de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot nutsleidingen, en de rechtshandelingen en rechtsfeiten, vermeld in het eerste lid, met betrekking tot aanhorigheden van nutsleidingen, voor zover in die aanhorigheden geen risico-inrichting gevestigd is of was;
c) de overdracht, het vestigen of het aangaan van een recht als vermeld in het eerste lid, met betrekking tot een grond uitsluitend voor het oprichten of het gebruik van een opstal die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°, en het beëindigen van een recht als vermeld in het eerste lid, met betrekking tot een grond waarop in het kader van dat recht uitsluitend een opstal gevestigd is of was die voor de toepassing van dit decreet niet beschouwd wordt als grond in de zin van artikel 2, 9°;
d) de onteigening van gronden;
19° overeenkomsten betreffende de overdracht van gronden : alle overeenkomsten die een overdracht van grond in de zin van 18° tot voorwerp hebben, evenals :
a) de inbreng in een rechtspersoon van een recht als vermeld in 18°, eerste lid, a), b) of c) ;
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432, lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-soil-decree-2006 p-638906df8d1b006ada7e623b (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 5. De bepalingen van artikel 12, § 5, zijn van overeenkomstige toepassing.
```

### flemish-soil-decree-2006 p-cd3d670d7d2b5fc04d11d1c0 (cited by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 1. De aansprakelijkheid voor de kosten die overeenkomstig dit decreet gemaakt worden voor het beschrijvend bodemonderzoek, het waterbodemonderzoek, de bodemsanering en de andere maatregelen, vermeld in hoofdstuk VI, evenals voor de schade die door deze activiteiten of maatregelen veroorzaakt wordt, wordt bij historische bodemverontreiniging vastgesteld overeenkomstig de aansprakelijkheidsregels die van toepassing waren voor 29 oktober 1995.
```

### flemish-soil-decree-2006 p-e39af1f37324af9f3400134b (context by lk-cb1a5a16-e97b-4e9d-8eee-04c0cf74f432)

```text
§ 2. De aansprakelijkheid voor de kosten en verdere schade, vermeld in § 1, die de persoon die voldoet aan de voorwaarden, vermeld in artikel 23, § 1 of § 2, kan oplopen op basis van de voor 29 oktober 1995 van toepassing zijnde regels die aansprakelijkheid vestigen op de loutere eigendom of de loutere bewaking van de grond, wordt beperkt tot het bedrag van de kosten nodig om te voorkomen dat de bodemverontreiniging zich verder verspreidt of een onmiddellijk gevaar vormt.
```

### flemish-soil-decree-2006 p-d6859018a23a37f58f2e6b49 (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 1. De Vlaamse Regering stelt bodemsaneringsnormen vast. Deze bodemsaneringsnormen beantwoorden aan een niveau van bodemverontreiniging dat een aanmerkelijk risico inhoudt van negatieve effecten voor de mens of het milieu, gelet op de kenmerken van de bodem en de functies die deze vervult.
```

### flemish-soil-decree-2006 p-274a0d517be488b80925f489 (cited by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 2. Als er duidelijke aanwijzingen zijn dat de bodemverontreiniging de bodemsaneringsnormen overschrijdt of dreigt te overschrijden, wordt onverwijld een beschrijvend bodemonderzoek uitgevoerd.
```

### flemish-soil-decree-2006 p-a7dfa620d8ce06db27a9f853 (cited by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 3. Als het beschrijvend bodemonderzoek aantoont dat de bodemsaneringsnormen overschreden zijn, wordt onverwijld overgegaan tot bodemsanering.
```

### flemish-soil-decree-2006 p-b90ecb9ce532f1fb744acb67 (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-da6c82f9-9a21-4419-bb85-14a427d6982b, lk-dc2eae13-080c-4203-b654-dd5ad382d744)

```text
§ 4. Als de bodemverontreiniging omwille van haar bijzondere aard niet aan bodemsaneringsnormen kan worden getoetst of als voor verontreinigende stoffen geen bodemsaneringsnormen zijn vastgesteld, geldt het saneringscriterium, vermeld in artikel 19, § 1 en § 2.
```

### flemish-soil-decree-2006 p-c131c6ea2ae4af0d11c30f14 (cited by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-da6c82f9-9a21-4419-bb85-14a427d6982b)

```text
§ 5. De bepalingen van § 2 en § 4 zijn niet van toepassing op schadegevallen die conform de bepalingen van artikel 74 tot en met 82 worden behandeld.
```

### flemish-soil-decree-2006 p-78c424dada467c41a117b496 (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3, lk-da6c82f9-9a21-4419-bb85-14a427d6982b)

```text
§ 1. Om de verspreiding van bodemverontreiniging te beheersen en het duurzame gebruik van bodemmaterialen te bevorderen stelt de Vlaamse Regering nadere regelen vast betreffende de voorwaarden voor het gebruik van bodemmaterialen, de procedure voor het traceren van bodemmaterialen en de taken die een bodembeheerorganisatie, tussentijdse opslagplaats, grondreinigingscentrum en inrichting voor de opslag en behandeling van bagger- en ruimingsspecie als vermeld in artikel 139 hierbij vervult.
Bij het bepalen van nadere regels betreffende de voorwaarden voor het gebruik van bodemmaterialen, vermeld in het eerste lid, kan de Vlaamse Regering waarden voor het gebruik van bodemmaterialen vaststellen.
De waarden voor vrij gebruik van bodemmaterialen zijn gelijk aan de richtwaarden voor bodemkwaliteit, vermeld in artikel 3, §2.
```

### flemish-soil-decree-2006 p-92dd74a43c0e9dfe587778da (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 2. Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
```

### flemish-soil-decree-2006 p-cfc966c107c479403edefab8 (cited by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 1. Bodemsanering is er bij nieuwe bodemverontreiniging op gericht om de richtwaarden voor de bodemkwaliteit te realiseren.
```

### flemish-soil-decree-2006 p-d52ebd4676ffa99bbb35f11c (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
§ 2. Als het wegens de kenmerken van de bodemverontreiniging of van de verontreinigde gronden niet mogelijk is de richtwaarden voor de bodemkwaliteit te realiseren door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, wordt de bodemsanering er minstens op gericht een betere bodemkwaliteit te verwezenlijken dan bepaald door de toepasselijke bodemsaneringsnormen.
Ingeval de grond in het kader van een voorlopig vastgesteld ontwerp van plan van aanleg, ruimtelijk uitvoeringsplan of projectbesluit een bestemming krijgt waarvoor strengere bodemsaneringsnormen gelden, worden de strengere bodemsaneringsnormen als saneringsdoel gehanteerd.
```

### flemish-permit-decree-2014 p-e3bce8f58a902759d9533668 (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
In hetzelfde decreet, het laatst gewijzigd bij het decreet van 8 februari 2013, wordt in titel V, hoofdstuk 1, ingevoegd bij artikel 175, een afdeling 1 ingevoegd, die luidt als volgt:
"Afdeling 1. - Algemene definities".
```

### flemish-permit-decree-2014 p-190f1bbeb524ddd7616187df (cited by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
In hetzelfde decreet, het laatst gewijzigd bij het decreet van 16 november 2012, wordt in titel V, hoofdstuk 1, afdeling 1, ingevoegd bij artikel 176, een artikel 5.1.1 ingevoegd, dat luidt als volgt:
"Art. 5.1.1. In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of melding betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of melding geen betrekking heeft;
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte of geluid in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kan aantasten, schade kan toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kan aantasten of in de weg kan staan.".
```

### flemish-permit-decree-2014 p-3c75348e7b58c98b2a52e18d (context by lk-8f01eff1-ef77-4f7d-8428-4129191fc4b3)

```text
In hetzelfde decreet, het laatst gewijzigd bij het decreet van 8 februari 2013, wordt in titel V, hoofdstuk 1, ingevoegd bij artikel 175, een afdeling 2 ingevoegd, die luidt als volgt:
"Afdeling 2. - Definities van genetisch gemodificeerde organismen of pathogene organismen".
```

### flemish-soil-decree-2006 p-d39862839ecea9f602fc9987 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
...
```

### flemish-soil-decree-2006 p-9d20fa8782c8bd5c6a173584 (cited by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 1. Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
Op basis van het gemotiveerd voorstel van de bodemsaneringsdeskundige in zijn verslag van bodemonderzoek doet de OVAM uitspraak over de verdeling. Alle belanghebbenden kunnen tegen die beslissing van de OVAM beroep indienen bij de Vlaamse Regering conform artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-bcb362d4612071d6ae150623 (context by lk-71fc7c4a-acc1-4cf1-976f-aa9bb231ea06)

```text
§ 2. Als de OVAM op basis van de verdeling van oordeel is dat het grootste deel van de gemengde bodemverontreiniging vóór 29 oktober 1995 tot stand gekomen is, of dat het deel dat vóór 29 oktober 1995 ontstaan is even groot is als het deel dat na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor historische bodemverontreiniging, van toepassing.
Als op basis van de verdeling het grootste deel van de gemengde bodemverontreiniging na 28 oktober 1995 tot stand gekomen is, zijn op de gemengde bodemverontreiniging uitsluitend de bepalingen die gelden voor nieuwe bodemverontreiniging, van toepassing.
```

### flemish-soil-decree-2006 p-e287476522d8097d5552494e (context by lk-f6406e26-57ed-4de7-9fb6-701c9707a02f, lk-da6c82f9-9a21-4419-bb85-14a427d6982b)

```text
b) het fusievoorstel en splitsingsvoorstel waarbij de rechtspersoon of de rechtspersonen waarvan het vermogen zal overgaan, eigenaar is van grond of houder is van een recht als vermeld in 18°, eerste lid, b) of c) ;
c) het voorstel van inbreng of overdracht van algemeenheid of van inbreng of overdracht van een bedrijfstak, voor zover daartoe een recht als vermeld in 18°, eerste lid, a), b) of c), behoort;
d) het opstellen van de basisakte van het gebouw of van de groep van gebouwen, vermeld in artikel 3.85 van het Burgerlijk Wetboek, en het acteren van de instemming van de mede-eigenaars met de afwijking, vermeld in artikel 3.84 van het Burgerlijk Wetboek;
20° behandelen van bodemverontreiniging : wegnemen, neutraliseren, immobiliseren, isoleren of afschermen van de bodemverontreiniging;
21° bodemsanering : behandelen van bodemverontreiniging door :
a) het opstellen van een bodemsaneringsproject of een beperkt bodemsaneringsproject;
b) het uitvoeren van bodemsaneringswerken;
c) het uitvoeren van een eindevaluatieonderzoek;
22° bodemsaneringswerken : werken ter uitvoering van een bodemsaneringsproject of van een beperkt bodemsaneringsproject;
23°...;
24° voorzorgsmaatregelen : maatregelen om mens of milieu tijdelijk te beschermen tegen de risico's van de bodemverontreiniging in afwachting van bodemsaneringswerken;
25° nazorg : maatregelen van bewaking, controle en zo nodig herstel om de mens of het milieu te blijven beschermen tegen de risico's van bodemverontreiniging na bodemsanering;
26° schadegeval : onvoorziene gebeurtenis die aanleiding geeft tot bodemverontreiniging;
27° rechtsvoorganger : rechtspersoon die rechtstreeks of onrechtstreeks verbonden is met een andere rechtspersoon door wettelijke rechtsopvolging, via fusie, splitsing, met fusie of splitsing gelijkgestelde verrichtingen, inbreng of overdracht van een algemeenheid, inbreng of overdracht van een bedrijfstak, of enige gelijkaardige rechtsfiguur. De vroegere waterbeheerder van een onbevaarbare waterloop wordt geacht rechtsvoorganger te zijn van de huidige waterbeheerder als laatstgenoemde waterbeheerder is geworden als gevolg van de herindeling van de waterloop op grond van een rangschikkingsbesluit overeenkomstig artikel 4 of 4bis van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen;
28° gemandateerde : diegene die op grond van een lastgeving of een gerechtelijke beslissing bevoegd is om handelingen te stellen met betrekking tot het onroerend vermogen van de aangewezen persoon;
29° code van goede praktijk : door de OVAM aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen vermeld in dit decreet;
30° bodemsaneringsdeskundige : onafhankelijke deskundige erkend met toepassing van titel V, hoofdstuk 6, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
31° ...;
32° vermengde bodemverontreiniging: de bodemverontreiniging waarvoor verschillende personen als saneringsplichtige werden aangewezen, en waarbij niet exact kan worden bepaald voor welk deel van de bodemverontreiniging elke plichtige saneringsplichtig is, of waarbij dat wel kan worden bepaald, maar het niet mogelijk is om door het gebruik van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, voor elk deel van de bodemverontreiniging een afzonderlijk beschrijvend bodemonderzoek of een afzonderlijke bodemsanering uit te voeren;
33° bodemmaterialen: uitgegraven bodem, baggerspecie, ruimingsspecie, grondbrij en bentonietslib;
```

### flemish-vlarebo-2007 p-173acca20b88f796baccbcc9 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Van de ontvangsten van de bronretributie voor het bodemattest wordt 25 % toegewezen aan het Bodembeschermingsfonds, vermeld in artikel 17 van het decreet van 19 december 2003 houdende bepalingen tot begeleiding van de begroting 2004.
```

### flemish-vlarebo-2007 p-9aff58caeb21fa7f9a20e3b5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 1. AARDOLIE OF AARDOLIEPRODUCTEN
1.1. Niet in rubriek 20.1.2. begrepen inrichtingen voor de raffinage, voor de distillatie, het kraken, het vergassen of enige andere wijze van verwerking van aardolie of aardolieproducten (Voor het raffineren van ruwe aardolie: zie rubriek 20.1.2.) B
1.2. Opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5.000 kg A
1.3. Commerciële winning van aardolie wanneer de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt B
1.4. Installaties voor de opslag van aardolie, petrochemische of chemische producten met een opslagcapaciteit van 100.000 ton of meer B
1.5. Winning van andere dan in 1.3 genoemde vloeibare koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-b2f2d146a4f31e42005d325c (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 3. AFVALWATER EN KOELWATER
3.6. Afvalwaterzuiveringsinstallaties, met inbegrip van het lozen van het effluentwater en het ontwateren van de bijhorende slibproductie:
3. voor de behandeling van bedrijfsafvalwater dat al of niet één of meer van de in bijlage 2C bij titel I van het VLAREM bedoelde gevaarlijke stoffen bevat in concentraties hoger dan de indelingscriteria, vermeld in de kolom “indelingscriterium GS (gevaarlijke stoffen)” van artikel 3 van bijlage 2.3.1 van titel II van het Vlarem, met uitzondering van de in rubriek 3.6.5 ingedeelde inrichtingen, met een effluent:
2° van meer dan 5 m3/h tot en met 50 m3/h A
3° van meer dan 50 m3/h B
4. voor de behandeling van afvalwater aangevoerd via openbare riolen en/of collectoren met een zuiveringscapaciteit :
3° met een capaciteit van 500 tot 100.000 inwonerequivalenten O
4° met een capaciteit van 100.000 inwonerequivalenten of meer A
6. onafhankelijk geëxploiteerde installaties voor de behandeling van industrieel afvalwater ten dienste van een of meer activiteiten, aangeduid met een “R” in de zevende kolom van deze lijst, met een capaciteit van 10.000 m3 per dag of meer A
7. Een zelfstandige geëxploiteerde behandeling, met uitzondering van de behandelingen inzake stedelijk afvalwater, van afvalwater ten dienste van een of meer activiteiten, aangeduid met een “X” in de vierde kolom van de indelingslijst van Vlarem I, bijlage I dd 20/09/2013 A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c5b42a6464c57174be2f1e1a (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 24. LABORATORIA (al dan niet geïntegreerd in een elders ingedeelde inrichting)
24.1. Laboratoria die enige biologische of scheikundige, minerale of organische bedrijvigheid uitoefenen met het oog op opzoekingen, proeven, analyses, toepassing of ontwikkeling van producten, kwaliteitscontrole op producten, of met een didactisch doel, die door hun afvalwater een hoeveelheid gevaarlijke stoffen lozen per maand en per stof die opgenomen is in lijst I van bijlage 2C:
2° meer dan 1 kg O
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-3f004aeb39bfb58c61f35c55 (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 26. LIJMEN EN NIET VOOR CONSUMPTIE BESTEMDE GELATINE
26.1. Inrichtingen voor het bereiden van lijmen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
26.2. Opslagplaatsen voor lijmen en niet voor consumptie bestemde gelatine, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 10 ton A
26.3. Inrichtingen voor de productie van gelatine en osseïne met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
```

### flemish-vlarebo-2007 p-0630d709cc90f4b2dcd70c12 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-c34d266a7e5381b38b2e41d3 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 48. ZEEHAVENGEBIEDEN EN HAVENS
48.1. Doorvoeropslagplaatsen gelegen in zeehavengebieden, met uitsluiting van de doorvoeropslagplaatsen op de voorkaaien die uitsluitend worden benut voor kortstondige opslag in afwachting van de verscheping of van de uiteindelijke bestemming na lossing:
48.1.1. IMDG (International Maritime Dangerous Goods Code)-goederen
1° Opslagplaatsen voor IMDG-goederen, waaronder gevaarlijke stoffen als bedoeld in bijlage 6 (delen I en II) bij titel I van het VLAREM, in minimale hoeveelheden:
a) zoals vermeld in kolom 2 van deze bijlage 6 (opslagplaatsen waarop artikel 7, § 1 van titel I van het VLAREM van toepassing is) A
b) zoals vermeld in kolom 3 van deze bijlage 6 (VR-plichtige opslagplaats overeenkomstig artikel 7, § 3 van titel I van het VLAREM) A
2° Overige opslagplaatsen voor IMDG-goederen A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-92db4e3b25536d257e3fc1bf (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 50. ZOUT (strooizout)
50. Opslagplaatsen van strooizout, met uitzondering van deze bedoeld onder rubriek 48, van meer dan 20 ton A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-99e973e7180e48e80a4900cf (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 52. LOZINGEN IN GRONDWATER
52.1 Binnen de waterwingebieden en beschermingszones
52.1.1. Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
52.1.2. Binnen de beschermingszones type III: niet-elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II A
52.2. Handelingen buiten de waterwingebieden en de beschermingszones type I, II of III:
Indirecte lozing in grondwater van de gevaarlijke stoffen bedoeld in de bijlage 2B bij titel I van het VLAREM, met uitzondering van de uitspreiding van meststoffen en andere stoffen voor gebruik in land- en tuinbouw mits de opgelegde normen of toegelaten hoeveelheden en/of de gebruiksaanwijzingen worden nageleefd:
2° indirecte lozing van bedrijfsafvalwater in grondwater O
3° niet-elders ingedeelde handeling waarbij de voormelde gevaarlijke stoffen worden gebruikt, uitgestrooid of verwijderd of met het oog op de verwijdering ervan worden gestort en die een indirecte lozing tot gevolg zou kunnen hebben A
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-366465094661da4f7f0ee603 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
7.14. De productie van roet waarbij organische stoffen zoals olie, teer en kraak- en destillatieresiduen worden verkoold, waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-7e9f1b78f2384d2661ac935a (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 16. GASSEN
16.1. De productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
b) Overige (dan gasrafinaderijen), met een productiecapaciteit van:
3° meer dan 100 Nm³/h B, I
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-375d342eac61bc2b67b183df (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 20. INDUSTRIËLE INRICHTINGEN DIE BEHOREN TOT BIJZONDERE CATEGORIEËN
20.1. Energie-industrie (zie ook rubriek 6)
20.1.1. De productie van cokes B, I
20.1.2. Het raffineren van ruwe aardolie
(Zie ook rubriek 1.1.) B
20.1.3. Het vergassen of vloeibaar maken van:
a) steenkool B, I
b) andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer B, I
20.1.4. Installaties voor het produceren van vaste brandstoffen:
20.1.4.1 industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° 1.000 ton tot en met 10.000 ton A
2° meer dan 10.000 ton B
20.1.4.2 steenkoolwalserijen met een capaciteit van 1 ton per uur of meer; B
20.1.4.3 installaties voor de fabricage van steenkoolproducten en vaste rookvrije brandstof. B
20.2. Productie en omzetting van metalen
```

### flemish-vlarebo-2007 p-fb88e9b70b7dcae07a2b9cdb (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
61.2 Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan een toepassing overeenkomstig het VLAREBO
2° met een capaciteit van meer dan 10.000 m3 O
```

### flemish-vlarebo-2007 p-0487c96fb04a101414e9eba5 (cited by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 29. METALEN (zie ook rubriek 20.2)
29.1. Ertsen:
29.1.1. Niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A, I
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A, I
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B, I
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B, I
29.1.2. Inrichtingen voor de opslag of overslag van ertsen, met uitzondering van die, vermeld in rubriek 48, met een oppervlakte van:
1° 1 tot en met 10 ha A
2° meer dan 10 ha A
29.2. De verwerking van ferro-metalen:
29.2.1. Walserijen
1° warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur B
```

### flemish-vlarebo-2007 p-9581318fe12441d83273fc80 (context by lk-7016b71a-2f4a-42a2-af92-000000000004)

```text
2° overige walserijen B
29.2.2. Staaldraadtrekkerijen B
29.3. Non-ferrometalen:
29.3.1. Walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
29.4. Metaalgieterijen en metaalpoeders:
29.4.1. Gieterijen
Met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) 1 dm3 tot en met 1 m3 A
b) meer dan 1 m3 B
29.4.2. Metaalpoeders (inrichtingen voor het vervaardigen van) B, I
29.4.3. Inrichtingen voor het vervaardigen van metaaloxiden B, I
29.5. Metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.2. Smederijen, andere dan deze bedoeld in rubriek 29.5.1, en inrichtingen voor het mechanisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
```

### flemish-soil-decree-2006 p-292473e84b99ea6b00d6bbdc (context by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
De bepalingen van artikel 9 tot en met 27quinquies, artikel 47 tot en met 68 en artikel 92 zijn van overeenkomstige toepassing op bodemsanering op siteniveau.
```

### flemish-soil-decree-2006 p-d6126be75542f236d9435a1b (cited by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
De toepassing van dit hoofdstuk heeft geen schorsend effect op de toepassing van de bepalingen van dit decreet op een grond die deel uitmaakt van een site, behalve in geval van een uitdrukkelijk andersluidende beslissing van de OVAM. De OVAM garandeert zo nodig een optimale coördinatie.
Voor de overdracht van de risicogronden die van de site deel uitmaken, kan de OVAM vrijstelling verlenen van de onderzoeksplicht, vermeld in artikel 29, 30 en 102, § 1.
```

### flemish-soil-decree-2006 p-8e87edcaca29d0bd705325a2 (context by lk-c31aa239-ad9b-47c5-a35f-594dede5c8dd)

```text
Alle belanghebbenden kunnen tegen de volgende beslissingen van de OVAM beroep indienen bij de Vlaamse Regering:
1° de conformverklaring van het bodemsaneringsproject of van het beperkt bodemsaneringsproject;
2° de vaststelling van de voorwaarden en de termijn voor de uitvoering van de bodemsaneringswerken.
```

### flemish-vlarebo-2007 p-db81d485ae02e4900589b970 (context by lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
Bij de evaluatie van de beste beschikbare technieken die geen overmatige kosten met zich meebrengen, moet rekening worden gehouden met al de volgende elementen :
1° de verschillende lokaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) de mate waarin de decretale doelstellingen behaald worden;
b) de totale vuilvrachtvermindering;
c) de rechtstreekse emissie naar andere milieucompartimenten;
d) de tijd die nodig is om de bodem te saneren, rekening houdend met eventueel geldende beleidsdoelstellingen;
2° de verschillende regionaal/globaal-milieuhygiënische criteria van de beschouwde technieken, zoals :
a) het verbruik van grondstoffen en gerecycleerde materialen;
b) de productie van niet-herbruikbaar afval tijdens de sanering;
3° de verschillende technische en maatschappelijke criteria van de beschouwde technieken, zoals :
a) de mogelijke hinder voor de omgeving tijdens de sanering;
b) de eventuele beperkingen op het gebruik van de grond na de bodemsanering;
c) de mate waarin bij de uitvoering onbedoelde schade kan worden vermeden;
d) de noodzakelijke maatregelen om zowel de milieuveiligheid als de arbeidsveiligheid te verzekeren bij de uitvoering van de bodemsaneringswerken;
4° de kosten van de uitvoering van de bodemsanering en de eventuele bijkomende kosten die gekoppeld zijn aan de restverontreiniging.
```

### flemish-vlarebo-2007 p-a8969f1c5ffec58f557c8391 (cited by lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
Bij de beoordeling van het feit of de eigenaar al dan niet op de hoogte was of op de hoogte behoorde te zijn van de bodemverontreiniging op het ogenblik van de verwerving, vermeld in artikel 12, § 2, 3°, en artikel 23, § 2, 3°, van het Bodemdecreet, wordt in het bijzonder rekening gehouden met de volgende elementen :
1° het tijdstip van de verwerving;
2° vermeldingen of aanwijzingen in de aankoopakte;
3° de hoedanigheid van de eigenaar;
4° de ervaring of beroepskennis van de eigenaar;
5° de aard, de zintuiglijke waarneembaarheid of de algemene bekendheid van de bodemverontreiniging;
6° de aard van de inrichting die aanleiding heeft gegeven tot de bodemverontreiniging;
7° de toestand van en de voorkennis over de verontreinigde grond;
8° beschikbare documenten met betrekking tot de verontreinigde grond;
9° de verwerving van de verontreinigde risicogrond zonder oriënterend bodemonderzoek op grond van artikel 102, § 1, derde lid, van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-402347c1d482ed3b0251cdc7 (context by lk-f2ccf404-3331-4d71-bf3f-8a85a503de04)

```text
De persoon, vermeld in artikel 11 van het Bodemdecreet, bezorgt zijn gemotiveerd standpunt tot vrijstelling van de plicht als vermeld in artikel 12 van het Bodemdecreet aan de OVAM. Hij doet dat, op straffe van niet-ontvankelijkheid, binnen een termijn van negentig dagen na ontvangst van de brief van de OVAM waarin hem wordt gewezen op zijn zelfstandige verplichting om een beschrijvend bodemonderzoek uit te voeren of om tot bodemsanering over te gaan.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of de persoon, vermeld in artikel 11 van het Bodemdecreet, voldoet aan de vrijstellingsvoorwaarden, vermeld in artikel 12, § 1 of § 2, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 12, § 3, van het Bodemdecreet, van toepassing is. De OVAM stelt die persoon in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerd standpunt.
```

### accidents-at-work-act-1971 p-585dbf6767eff317319d1f6c (context by lk-9ecce8e0-f5cd-473e-835f-051eb03886f8)

```text
Art. 6. § 1. De nietigheid van de arbeidsovereenkomst kan niet worden ingeroepen ten aanzien van de toepassing van deze wet.
§ 2. Elke overeenkomst strijdig met de bepalingen van deze wet is van rechtswege nietig.
(§ 3. De rechter ziet bij uitspraak over de rechten van de getroffene en zijn rechthebbenden ambtshalve na of de bepalingen van deze wet nageleefd worden.) <W 07-07-1978, art. 1>
Afdeling 2. _ Begripsomschrijving.
```

### accidents-at-work-act-1971 p-73b058cbe9f191d69c3845b8 (cited by lk-9ecce8e0-f5cd-473e-835f-051eb03886f8)

```text
Art. 7.Voor de toepassing van deze wet wordt als arbeidsongeval aangezien elk ongeval dat een werknemer tijdens en door het feit van de uitvoering van de arbeidsovereenkomst overkomt en dat een letsel veroorzaakt.
Het ongeval overkomen tijdens de uitvoering van de overeenkomst wordt, behoudens tegenbewijs, geacht als overkomen door het feit van de uitvoering van die overeenkomst.
[Het ongeval veroorzaakt door terrorisme, zoals bepaald in de wet van [5 ... betreffende de schadeloosstelling van slachtoffers van een daad van terrorisme en betreffende de verzekering tegen schade veroorzaakt door terrorisme]5, en overkomen tijdens de uitvoering van de arbeidsovereenkomst, wordt geacht te zijn overkomen door het feit van de uitvoering van die arbeidsovereenkomst.] <W 2007-04-01/51, art. 21, 056; Inwerkingtreding : onbepaald en uiterlijk op 01-05-2008>
[2 Wordt eveneens als arbeidsongeval aangezien, het ongeval dat een werknemer buiten de uitoefening van zijn overeenkomst is overkomen maar dat veroorzaakt is door een derde wegens de uitvoering van de overeenkomst.]2
[1 [3 Het ongeval overkomen aan de telewerker wordt, behoudens tegenbewijs, geacht overkomen te zijn tijdens de uitvoering van de arbeidsovereenkomst :
1° wanneer het ongeval gebeurt op de plaats of de plaatsen die schriftelijk zijn vermeld als de plaats om zijn werk te verrichten, in een telewerkovereenkomst of in enig ander document dat het telewerk generiek of punctueel, collectief of individueel, toelaat.
Als de plaats(en) niet werd(en) vermeld, zal het vermoeden van toepassing zijn op [4 de verblijfplaats]4 of de plaats(en) waar het telewerk gewoonlijk wordt uitgevoerd;
en
2° wanneer het ongeval gebeurt tijdens de periode van de dag die is vermeld in een document zoals bedoeld in 1° als periode waarin arbeid kan verricht worden. Bij ontstentenis van dergelijke vermelding in de schriftelijke overeenkomst zal het vermoeden van toepassing zijn tijdens de werkuren die de telewerker zou moeten presteren indien hij in de lokalen van de werkgever zou zijn tewerkgesteld.]3]1
----------
(1)<W 2009-05-06/03, art. 58, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2013-12-21/57, art. 6, 077; Inwerkingtreding : 06-02-2014>
(3)<W 2018-12-21/49, art. 26, 095; Inwerkingtreding : 27-01-2019>
(4)<W 2022-02-28/04, art. 6, 100; Inwerkingtreding : 19-03-2022>
(5)<W 2024-05-03/25, art. 41, 106; Inwerkingtreding : 15-06-2024>
```

### accidents-at-work-act-1971 p-7c1fbed08a351178779ef9ac (context by lk-9ecce8e0-f5cd-473e-835f-051eb03886f8)

```text
Art. 8.§ 1. Wordt eveneens als arbeidsongeval aangezien het ongeval dat zich voordoet op de weg naar en van het werk.
Onder de weg naar en van het werk wordt verstaan het normale trajekt dat de werknemer moet afleggen om zich van zijn verblijfplaats te begeven naar de plaats waar hij werkt, en omgekeerd. (Het traject blijft normaal indien de werknemer de nodige en redelijkerwijze te verantwoorden omwegen maakt :
1° langs de verschillende verblijfs- en arbeidsplaatsen of op- en afstapplaatsen om zich, in het kader van gemeenschappelijk woon-werkverkeer, samen met een of meer andere personen met een of meer andere personen met een voertuig te verplaatsen;
2° met het oog op het wegbrengen of ophalen van de kinderen naar of van de kinderopvangplaats of de school.) <W 1991-07-12/33, art. 1, 019; Inwerkingtreding : 06-10-1991>
De werknemer wordt geacht zich eveneens op de plaats waar hij werkt te bevinden, wanneer hij onder meer:
1° aldaar, zelfs buiten de arbeidsuren, met de uitdrukkelijke of stilzwijgende toelating van de werkgever een opdracht als vakbondsafgevaardigde of vertegenwoordiger van de werknemers vervult;
2° een vergadering van de ondernemingsraad of het veiligheidscomité bijwoont;
3° met de uitdrukkelijke of stilzwijgende toelating van de werkgever vormingslessen bijwoont welke tijdens de normale arbeidsuren plaatshebben.
Het trajekt van of naar de verblijfplaats begint zodra de werknemer de dorpel van zijn hoofd- of tweede verblijf verlaat en eindigt zodra deze weer overschreden wordt.
(4° [1 zich aanmeldt bij de [3 preventieadviseur-arbeidsarts]3
a) voor een spontane raadpleging in toepassing van de wetgeving op het gezondheidstoezicht van de werknemers;
b) voor een bezoek vóór de werkhervatting in het kader van het gezondheidstoezicht op de werknemers; dat bezoek kan plaatshebben vóór de werkelijke werkhervatting gedurende de periode van arbeidsongeschiktheid.]1 ) <W 2006-07-13/68, art. 45, 052; Inwerkingtreding : 22-06-2007>
§ 2. Met weg naar en van het werk wordt (onder meer) gelijkgesteld het trajekt afgelegd: <W 1981-07-22/01, art. 1, 1°, 003>
1° van de plaats waar hij werkt [2 of van de woonplaats van de telewerker indien het telewerk op de woonplaats wordt uitgevoerd]2 naar de plaats waar hij zijn eetmaal neemt of het zich aanschaft, en omgekeerd;
2° van de plaats waar hij werkt naar de plaats waar hij leergangen volgt met het oog op zijn beroepsopleiding en van die plaats naar zijn verblijfplaats;
3° van de plaats waar hij werkt in uitvoering van een arbeidsovereenkomst met een werkgever, naar de plaats waar hij zal werken in uitvoering van een arbeidsovereenkomst met een andere werkgever;
4° van de plaats waar hij werkt naar de plaats waar hij zijn loon of het daarmee overeenstemmende bedrag in speciën geheel of gedeeltelijk int, en omgekeerd;
5° om tijdens de opzeggingstermijn, binnen de grenzen vastgesteld door de wetgeving op de arbeidsovereenkomsten en met toestemming van de werkgever een nieuwe betrekking te zoeken;
6° om zich, zelfs buiten de werkuren, van zijn verblijfplaats of van de plaats waar hij aan het werk is naar zijn vroegere werkgever te begeven met het oog op het afgeven of het afhalen van bescheiden opgelegd door de sociale wetgeving, klederen of werkgerief, en omgekeerd;
7° van de aanwervingsplaats naar de plaats waar het werk dient te worden uitgevoerd door de werknemer in dienst van ondernemingen voor het laden, lossen en behandelen van waren in de havens, in de opslagplaatsen en de stations en van de werkgevers die zich bezighouden met scheepsherstelling, als vooraf geen arbeidsovereenkomst is gesloten;
```

### accidents-at-work-act-1971 p-5913f94b2ed9c87a0e671b3f (context by lk-9ecce8e0-f5cd-473e-835f-051eb03886f8)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1971041001
Naar boven
Naar boven
```

### accidents-at-work-act-1971 p-54a1afb2af3d02befd526561 (cited by lk-9ecce8e0-f5cd-473e-835f-051eb03886f8)

```text
Titel
1971041001
10 APRIL 1971. - Arbeidsongevallenwet. (NOTA : art. 22bis, 22ter, 23, 25, 32bis, 73, 77bis gewijzigd met ingang op een onbepaalde datum bij W 2006-07-13/68, art. 72 tot 79, 052; Inwerkingtreding : onbepaald ) (NOTA : Raadpleging van vroegere versies vanaf 08-07-1981 en tekstbijwerking tot 05-06-2024)
Publicatie: 24 april 1971
Nummer: 1971041001
bladzijde: 5201
Dossiernummer: 1971-04-10/01
Inwerkingtreding : 1 januari 1972
105 gearchiveerde versies
264 uitvoeringbesluiten
```

### accidents-at-work-act-1971 p-2e3f355c676558b3b214c873 (context by lk-9ecce8e0-f5cd-473e-835f-051eb03886f8)

```text
Inhoudstafel
HOOFDSTUK I. _ Inleidende bepalingen.
Eerste Afdeling. _ Toepassingsgebied.
```

### annual-holidays-laws-1971 p-f1fa640e9528b2542b5f049e (context by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Art. 2ter. [1 Voor de toepassing van deze wet wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 21, 034; Inwerkingtreding : 01-12-2015>
HOOFDSTUK II_ Duur en tijdstip van de vakantie.
```

### annual-holidays-laws-1971 p-cb49f6570902d07fba1f17bf (cited by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Art. 3. De duur van de vakantie wordt bepaald per vakantiedienstjaar op basis van de duur van de in de loop van dit dienstjaar verrichte prestaties. De Koning mag nochtans voor sommige bedrijfstakken of voor sommige categorieën werknemers waarop deze berekeningsbasis van de duur van de vakantie niet toepasselijk is, de berekening toelaten volgens het tijdens het vakantiedienstjaar verdiende loon.
De vakantieduur moet ten minste (vierentwintig) dagen bedragen voor twaalf maanden arbeid, met inbegrip van de inactiviteitsdagen die bij koninklijk besluit met (de dagen normale werkelijke arbeid) zijn gelijkgesteld. Wordt als dienstjaar beschouwd voor de berekening van deze duur het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient toegekend. <W. 28-3-1975, art. 1> <KB 2001-06-10/58, art. 12, 020; Inwerkingtreding : 01-01-2003>
(Ten aanzien van de werknemers die zijn overgegaan van het stelsel van deeltijdse arbeid naar dat van voltijdse of omgekeerd, kan de Koning, in de gevallen en voorwaarden die Hij bepaalt, vaststellen in welke mate deze overgang een weerslag heeft op de berekeningswijze van de duurtijd van de vakantie.)<KB4 1982-02-15/02,art. 2, 003> (Nota : artikel 3 van KB4 1982-02-15/02 bepaalt : "Dit besluit is van toepassing op de vakanties die moeten genomen worden vanaf 1983")
```

### annual-holidays-laws-1971 p-62d71eed1e0a64c3d695d67e (context by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Art. 4. Het aantal bij artikel 3 bedoelde vakantiedagen kan voor alle werknemers of voor sommige categorieën werknemers worden verhoogd bij koninklijk besluit, naargelang de geldelijke middelen waarover de Rijksdienst voor jaarlijkse vakantie en de bijzondere vakantiefondsen gezamenlijk beschikken.
```

### fod-waso-posting-minimum-paid-holiday p-bd340a8e769e47b16d5a57e8 (context by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Op deze pagina
```

### fod-waso-posting-minimum-paid-holiday p-7bfdf5154124abaf07759d96 (cited by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Principes
Op grond van deze bepalingen wordt de duur van de vakantie vastgesteld in functie van de duur van de arbeidsprestaties van de werknemer tijdens het vakantiedienstjaar (dit is het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient te worden toegekend). De duur van de vakantie bedraagt ten minste 24 dagen voor twaalf maanden arbeid met inbegrip van de inactiviteitsdagen die bij koninklijk besluit worden gelijkgesteld met effectief gewerkte dagen.
De werknemer heeft recht op maximaal 4 weken vakantie per jaar in zijn arbeidsregeling op het moment dat hij zijn vakantiedagen opneemt. Collectieve arbeidsovereenkomsten die in een paritair orgaan worden afgesloten en die bij koninklijk besluit algemeen verbindend worden verklaard kunnen bovendien voorzien in de toekenning van bijkomende vakantiedagen aan de werknemers.
De sociale partners hebben op ruime schaal gebruik gemaakt van deze mogelijkheid.
Werknemers die in België een activiteit aanvatten of die een activiteit hervatten na een volledige of gedeeltelijke schorsing van de uitvoering van de arbeidsovereenkomst en die in de loop van een kalenderjaar gedurende een periode van ten minste 3 maanden (of 90 kalenderdagen) een activiteit hebben uitgeoefend, hebben recht op een aanvullende vakantie bovenop de normale wettelijke vakantie zodat zij recht hebben op 4 weken vakantie.
```

### fod-waso-posting-minimum-paid-holiday p-a22b2add1fc955db05fc77f8 (context by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Afwijking
Artikel6 van de wet 5 maart 2002 betreffende de arbeidsloon- entewerkstellingsvoorwaarden in geval van detachering van werknemers in België ende naleving ervan.
De werkgever die werknemers in België detacheert is nietverplicht de reglementering inzakejaarlijkse vakantie toe te passen als de werkzaamheden die verrichtworden bepaalde cumulatieve voorwaarden vervullen.
```

### annual-holidays-royal-decree-1967 p-541b39cf94eb7e4f1450a63f (context by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Art. 59. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK II- Duur van de vakantie.
Afdeling I- Gewone vakantie.
```

### annual-holidays-royal-decree-1967 p-66e47600710f8dc80112f348 (cited by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Art. 60.<KB 9-4-1975, art.6> De vakantieduur wordt vastgesteld op twee dagen per maand arbeid of met arbeid gelijkgestelde onderbreking, in dienst van een of meer werkgevers in de loop van het vakantiedienstjaar.
[1 De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1]2.]1
----------
(1)<KB 2013-08-30/27, art. 3, 049; Inwerkingtreding : 01-01-2013>
(2)<KB 2023-02-08/08, art. 4, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-4d53e69ddffc509797be0be9 (context by lk-7935ebef-444b-4410-8d6b-f4875e9213c6)

```text
Art. 61.Voor de berekening van de duur van de vakantie worden met effectief gewerkte dagen gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld met effectieve dagen worden gelijkgesteld, bij toepassing van artikel 41 tot 44, alsmede de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar [1 , de dagen van aanvullende vakantie bedoeld in artikelen 37undecies en 62quinquies]1 en de dagen van de jaarlijkse vakantie.
----------
(1)<KB 2013-08-30/31, art. 8, 051; Inwerkingtreding : 01-04-2012>
Afdeling II- Aanvullende vakantie der jeugdige bedienden.
```

### annual-holidays-royal-decree-1967 p-a5987d035575725f53a15fb2 (cited by lk-7935ebef-444b-4410-8d6b-f4875e9213c6, lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 34. In de gevallen waar de invordering van het ten onrechte uitbetaald vakantiegeld te twijfelachtig, te kostelijk of niet verantwoord is, mag het beheerscomité van de (Rijksdienst voor jaarlijkse vakantie) voor het geheel der vakantiefondsen afzien van de terugvordering van dit vakantiegeld binnen de voorgeschreven grenzen bij een door haar vastgesteld reglement en door de Minister van Sociale Voorzorg goedgekeurd. <KB 20-7-1970, art. 19>
De vakantiegelden die uit dien hoofde niet zullen teruggevorderd worden, worden opgenomen op het debet van de verlies- en winstberekening van elk betrokken vakantiefonds.
HOOFDSTUK III_ Duur van het verlof.
Afdeling I_ Gewone vakantie.
```

### annual-holidays-royal-decree-1967 p-2f19a68b6d080a1efd497222 (cited by lk-7935ebef-444b-4410-8d6b-f4875e9213c6, lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef)

```text
Art. 35.<KB 2004-05-05/31, art. 1, 038; Inwerkingtreding : 01-01-2003> § 1. [1 De wettelijke vakantieduur van een werknemer wordt als volgt bepaald :
Totaal aantal normale werkelijke arbeidsdagen en gelijkgestelde inactiviteitsdagen
Aantal wettelijke vakantiedagen (standaard uitgedrukt in dagen in het voltijdse 5 dagen-weekstelsel)
231 en meer 20
van 221 tot 230 19
van 212 tot 220 18
van 202 tot 211 17
van 192 tot 201 16
van 182 tot 191 15
van 163 tot 181 14
van 154 tot 162 13
van 144 tot 153 12
van 135 tot 143 11
van 125 tot 134 10
van 106 tot 124 9
van 97 tot 105 8
van 87 tot 96 7
van 77 tot 86 6
van 64 tot 76 5
van 48 tot 63 4
```

### annual-holidays-royal-decree-1967 p-23da641cab9149f5d3e9fb50 (cited by lk-7935ebef-444b-4410-8d6b-f4875e9213c6, lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
van 39 tot 47 3
van 20 tot 38 2
van 10 tot 19 1
van 0 tot 9 0
]1
Het totaal aantal normale werkelijke arbeidsdagen en gelijkgestelde dagen, bedoeld in artikel 36, wordt bepaald door de som van de dagen in elke tewerkstellingssituatie tijdens het vakantiedienstjaar, en omgezet in het standaardarbeidsstelsel van vijf dagen per week, vermenigvuldigd met de tewerkstellingsbreuk van de werknemer, volgens volgende formule :
A x 5/R x Q/S
*A : totaal aantal dagen omschreven in artikel 36 voor de in overweging genomen tewerkstellingssituatie;
*R : gemiddeld aantal dagen per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*Q : gemiddeld aantal uren per week waarin de werknemer geacht wordt te werken op basis van zijn contract;
*S : gemiddeld aantal uren per week waarin de voltijdse maatman van de werknemer geacht wordt te werken.
De resultaten van de verschillende tewerkstellingssituaties van een vakantiedienstjaar, uitgedrukt in dagen met twee decimalen, worden opgeteld.
Indien een werknemer tijdens éénzelfde vakantiedienstjaar volgens verschillende arbeidsstelsels tewerkgesteld werd, dan wordt enkel het eindresultaat afgerond. In zo'n geval zal er geen rekening gehouden worden met kleinere decimalen dan vijftig. In geval van decimalen, hoger dan of gelijk aan vijftig, zullen ze op basis van de hogere eenheid afgerond worden.
§ 2. De wettelijke vakantie mag geen vier weken overstijgen [2 , behalve in de gevallen van de overdracht voorzien bij artikel 64, 1°/1.]2.
----------
(1)<KB 2012-06-19/03, art. 2, 048; Inwerkingtreding : onbepaald , dat in werking treedt vanaf het vakantiedienstjaar 2012 - vakantiejaar 2013, wat betreft de vakantie bedoeld in artikel 3 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers>
(2)<KB 2023-02-08/08, art. 2, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-dfcfd92d92c59867cd9450c0 (context by lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3)

```text
Art. 66.[1 Onverminderd de bepalingen van artikel 68, 2°, de werknemer, die in de onmogelijkheid verkeert zijn vakantie te nemen om één der redenen vermeld:
a) in de artikelen 16, 5° tot en met 10°, 12° en 16°, en 41, 5° tot en met 10°, 12° en 14°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de twaalf maanden die op het einde van het vakantiedienstjaar volgen;
b) in de artikelen 16, 1°, 2°, 3°, 4°, 15°, 18°, 19°, 22° en 24°, en 41, 1°, 2°, 3°, 4°, 13°, 15°, 16°, 21° en 23°, behoudt zijn recht, zelfs in geval van collectieve vakantie, op de vakantiedagen tot bij het verstrijken van de vierentwintig maanden die volgen tot op het einde het vakantiejaar waarop deze nog op te nemen vakantiedagen betrekking hebben.]1
----------
(1)<KB 2023-02-08/08, art. 6, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-7ba48c78433638cc862e43df (cited by lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3)

```text
Art. 67. <W 2006-12-27/30, art. 180, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> De bepalingen van dit artikel zijn toepasselijk indien op het einde van het vakantiejaar :
1° het onmogelijk is voor de bediende zijn vakantie geheel of gedeeltelijk te nemen;
2° ingevolge een niet in artikel 46 voorziene schorsing van de uitvoering van de arbeidsovereenkomst, het voor de bediende onmogelijk is geweest om alle of een gedeelte van de verworven vakantiedagen op te nemen.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot deze niet opgenomen vakantiedagen te betalen, zoals hierna vermeld :
1° het normale loon met betrekking tot deze nog niet opgenomen vakantiedagen, op basis van het loon van de maand december;
2° indien het dubbel vakantiegeld niet of niet volledig aan de bediende werd betaald, een toeslag gelijk aan 92 pct. van de wedde van december, gedeeld door respectievelijk 24, 20, 16, 12, 8, 4, wanneer de bediende is tewerkgesteld volgens een regeling van respectievelijk 6, 5, 4, 3, 2 en 1 arbeidsdagen per week en vermenigvuldigd met het aantal niet opgenomen dagen.
```

### annual-holidays-royal-decree-1967 p-2f0e0d908d8fa23046b9e859 (cited by lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3, lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 67bis. [1 De bepalingen van dit artikel zijn van toepassing wanneer, op het einde van het vakantiejaar, de bediende zich in de onmogelijkheid bevindt om zijn vakantie te nemen in de gevallen voorzien bij het artikel 64, 1°/1.
De werkgever dient de bediende, ten laatste op 31 december van het vakantiejaar, het vakantiegeld met betrekking tot de nog binnen de vierentwintig maanden op te nemen vakantiedagen te betalen, zoals bepaald in artikel 67, tweede lid.]1
----------
(1)<Ingevoegd bij KB 2023-02-08/08, art. 7, 063; Inwerkingtreding : 01-01-2023>
```

### annual-holidays-royal-decree-1967 p-8ab884bc9d2aba340bc2ff02 (cited by lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3, lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 68.Mogen niet als jaarlijkse vakantiedagen worden aangerekend :
1° de dagen waarmee rekening moet worden gehouden op grond van de wetgeving op het toekennen van loon aan de werknemers gedurende een zeker aantal feestdagen per jaar;
2° [3 a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;]3
3° de bij de wetten en besluiten tot reglementering van de arbeidsduur en de zondagrust opgelegde rustdagen;
4° de gewone inactiviteitsdag wanneer de wekelijkse arbeid over vijf dagen verdeeld is en elke andere gewone inactiviteitsdag die voortvloeit uit de vermindering van de arbeidsduur beneden de wekelijkse limiet, vastgesteld door de wetten op de arbeidsduur en hun uitvoeringsbesluiten; een gewone inactiviteitsdag mag evenwel per schijf van zes, al dan niet opeenvolgende vakantiedagen, als vakantiedag aangerekend worden, onder voorbehoud echter van andere beschikkingen die in paritair comité worden getroffen.
----------
(1)<KB 2013-08-30/31, art. 10, 051; Inwerkingtreding : 01-01-2013>
(2)<KB 2019-12-20/31, art. 7, 058; Inwerkingtreding : 01-01-2020>
(3)<KB 2023-02-08/08, art. 8, 063; Inwerkingtreding : 01-01-2023>
```

### holiday-royal-decree-2023-02-08 p-a3639e9ff974d419d9b63640 (context by lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3, lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 8. In artikel 68 van hetzelfde besluit, laatst gewijzigd bij het koninklijk besluit van 20 december 2019, wordt de bepaling onder 2° vervangen als volgt :
"2° a) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 1° tot en met 4°, 10°, 15°, 18°, 19°, 22° en 24°, en 41, 1° tot en met 4°, 10°, 13°, 15°, 16°, 21° en 23°;
b) de dagen van arbeidsonderbreking in het geval bedoeld in de artikelen 16, 5° tot en met 9°, 12°, 16° en 23°, en 41, 5° tot en met 9°, 12°, 14° en 22°, tenzij deze oorzaak zich voordoet tijdens de vakantie;".
```

### holiday-royal-decree-2023-02-08 p-c7b4c5d1b66217eff4bef0f5 (cited by lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3, lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 9. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-02-08 p-543f759d35dca2aaa04ad1dd (context by lk-028a8ada-23fe-4866-8297-3fb23e6ae0f3, lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 10. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### annual-holidays-royal-decree-1967 p-8dee4d4e4755a7f6c1fe4d86 (context by lk-2434d398-bac0-4e10-bbdb-5d6a9989fa79)

```text
Art. 13. (opgeheven) <KB 28-11-1969, art. 64>
HOOFDSTUK II- Vakantiegeld.
Afdeling I- Gewone vakantie.
```

### annual-holidays-royal-decree-1967 p-72b21b0eedad62f37b63d4b0 (cited by lk-2434d398-bac0-4e10-bbdb-5d6a9989fa79)

```text
Art. 14.(Het bedrag van het vakantiegeld van de arbeider is gelijk aan (15,38 pct.) van de lonen van het vakantiedienstjaar die tot basis hebben gediend voor de berekening van de bijdrage verschuldigd voor de samenstelling van dit vakantiegeld, eventueel vermeerderd met een fictief loon voor met (dagen normale werkelijke arbeid) gelijkgestelde inactiviteitsdagen.) <KB 20-7-1970, art. 4> <KB 2001-06-13/32, art. 2, 032; Inwerkingtreding : 01-01-2001> <KB 2001-06-10/60, art. 11, 034; Inwerkingtreding : 01-01-2003>
Onverminderd de bepalingen van artikel 33 is het vakantiegeld verschuldigd zelfs bij ontstentenis van het recht op vakantie bij toepassing van artikel 35.
[1 In afwijking van het eerste lid wordt de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur niet in aanmerking genomen voor de berekening van het vakantiegeld van de werknemer.]1
----------
(1)<KB 2009-12-30/06, art. 1, 044; Inwerkingtreding : 01-07-2009>
```

### annual-holidays-royal-decree-1967 p-b3b345445c098451124d5f48 (context by lk-2434d398-bac0-4e10-bbdb-5d6a9989fa79)

```text
Art. 15. <KB 2001-06-13/32, art. 3, 032; Inwerkingtreding : 01-01-2001> Het bedrag van de inhouding bedoeld in artikel 19, § 1, eerste lid, 1°, van de gecoördineerde wetten is op 1 pct. vastgesteld.
```

### annual-holidays-royal-decree-1967 p-cf326c25c4ce9f8c0c8da0e1 (context by lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 3bis.[3 § 1.]3 [1 De werknemers bedoeld in artikel 17bis van de gecoördineerde wetten genieten van aanvullende vakantie, op voorwaarde :
1° dat een activiteit in dienst van een of meerdere werkgevers wordt aangevat of hervat.
[2 Onder "aanvatten van een activiteit" moet worden verstaan, de situatie van een werknemer die voor het eerst wordt tewerkgesteld bij een of meerdere werkgevers in het algemeen werknemersstelsel, en dat tot wanneer de werknemer 4 weken vakantie heeft kunnen genieten, in verhouding tot zijn arbeidsstelsel op het tijdstip waarop hij zijn vakantiedagen opneemt. De aanvatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze aanvatting heeft plaatsgevonden.]2
Onder " hervatten van een activiteit " moet worden verstaan, iedere activiteit van een werknemer die, vóór het hervatten van de activiteit, bedoeld was in :
- artikel 27, 1°, a) van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
- artikel 100 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994 en de uitvoeringsbesluiten ervan, voor de dagen arbeidsonderbreking die niet gelijkgesteld zijn met dagen normale werkelijke arbeid;
- in de gevallen, voorzien in artikel 46, § 1;
- de schorsing van de uitvoering van de arbeidsovereenkomst in artikel 48 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels heeft genomen;
[4 - artikel 2 van het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan.]4
[2 De hervatting van een activiteit loopt tot het einde van het jaar dat volgt op het jaar tijdens hetwelk deze hervatting heeft plaatsgevonden.]2
2° dat ze werkelijke arbeidsprestaties hebben verricht of een met arbeid gelijkgestelde onderbreking hebben gehad tijdens ten minste drie maanden al dan niet doorlopend gedurende eenzelfde kalenderjaar, bij een of meerdere werkgevers. Deze periode wordt " aanloopperiode " genoemd;
3° dat de vakantiedagen bedoeld in artikel 3 zijn opgebruikt.]1
[3 § 2. Wordt beschouwd als een werknemer die een activiteit hervat in de zin van de eerste paragraaf, 1° :
a) de deeltijdse werknemer die overschakelt naar een voltijds arbeidsstelsel tijdens het vakantiejaar;
b) de deeltijdse werknemer die, tijdens het vakantiejaar, zijn arbeidsstelsel verhoogt met ten minste 20 % van een voltijds arbeidsstelsel ten opzichte van het gemiddelde van zijn arbeidsstelsel(s) tijdens het vakantiedienstjaar. Deze regel geldt voor de toegang tot het stelsel van de aanvullende vakantie van de werknemers voor wie de berekening van de duur van de vakantie ten opzichte van zijn arbeidsstelsel tijdens het vakantiedienstjaar leidt tot een tekort van ten minste vier dagen vakantie om aanspraak te kunnen maken op vier weken vakantie.]3
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 1, 048; Inwerkingtreding : 01-04-2012>
(2)<KB 2013-08-30/27, art. 1, 049; Inwerkingtreding : 01-01-2013>
(3)<KB 2013-08-30/27, art. 2, 049; Inwerkingtreding : 01-01-2013>
(4)<KB 2013-08-30/30, art. 1, 050; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-9b5b3a3f2ffee5294af38ca8 (cited by lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 3ter. [1 In geval van beroepsziekte en arbeidsongeval wordt, voor de berekening van de vakantieduur en het bedrag van het vakantiegeld, rekening gehouden met de niet-gepresteerde daggedeelten.
In geval van ziekte en ongeval, andere dan deze voorzien in het eerste lid, wordt voor de berekening van de vakantieduur en het bedrag van het vakantiegeld rekening gehouden met de niet-gepresteerde daggedeelten in geval van toepassing van artikel 100, § 2, eerste lid van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen gecoördineerd op 14 juli 1994.]1
----------
(1)<Ingevoegd bij KB 2018-06-07/05, art. 1, 056; Inwerkingtreding : 01-01-2018>
TITEL II_ ARBEIDERS EN LEERLING-ARBEIDERS. <KB 1995-05-15/48, art. 1, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I_ Bijdragen.
Afdeling I_ Sociaal verzekeringsplichtigen.
```

### annual-holidays-royal-decree-1967 p-135c3e974ac2e183399bf239 (context by lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 4. <KB 20-7-1970, art. 2> § 1. (Onverminderd het bepaalde in artikel 3, § 4, vijfde en zesde lid van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en in artikel 65 van de gecoördineerde wetten, worden de bijdragen bestemd voor het vakantiegeld aan de Rijksdienst voor maatschappelijke zekerheid gestort.) <KB 5-8-1971, art. 2>
§ 2. De Rijksdienst voor maatschappelijke zekerheid maakt de bijdragen bestemd voor het vakantiegeld aan de Rijksdienst voor jaarlijkse vakantie over. Deze stort aan ieder der bijzondere Vakantiefondsen het deel dat hem uit hoofde van zijn aangeslotenen toekomt.
```

### annual-holidays-royal-decree-1967 p-b5e541b622e6949e066ea435 (cited by lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 33. <KB 1999-03-01/45, art. 1, 031; Inwerkingtreding : 01-01-2000> Het nettovakantiegeld dat, per dienstjaar en per Vakantiefonds, minder dan (10,00 EUR) bedraagt is niet verschuldigd. <KB 2006-06-10/63, art. 1, 042; Inwerkingtreding : 01-08-2006>
Het saldo dat, ten gevolge van een wijziging aan de vakantierekening van een arbeider, na een eerste betaling verschuldigd is, zal niet uitbetaald worden indien het, per Vakantiefonds en per dienstjaar, niet ten minste netto (10,00 EUR) bedraagt. <KB 2006-06-10/63, art. 1, 042; Inwerkingtreding : 01-08-2006>
```

### annual-holidays-royal-decree-1967 p-a3947e53321173d3d4dc5a2c (cited by lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 36. <KB 2003-03-12/42, art. 8, 034; Inwerkingtreding : 01-01-2003> Voor de berekening van de duur van de vakantie, worden met dagen normale werkelijke arbeid gelijkgesteld, de dagen van arbeidsonderbreking die voor de berekening van het vakantiegeld in aanmerking komen krachtens de artikelen 16 tot 19, de andere dagen afwezigheid waarvoor een loon verschuldigd is dat in aanmerking genomen wordt voor de berekening van de bijdragen voor de wettelijke vakantie en de dagen wettelijke vakantie, vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, de bijkomende vakantie (, de dagen inhaalrust in de sector bouwbedrijf en de dagen inhaalrust in het kader van arbeidsduurvermindering). <KB 2004-06-22/31, art. 5, 039; Inwerkingtreding : 01-01-2003; zie ook KB 2004-06-22/31, art. 25, eerste streepje>
Afdeling II- Aanvullende vakantie der jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-2dea5fa6fff1957683c97cf1 (context by lk-2d8cc420-cf7a-487d-b880-c3fef7f466ef, lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 37. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK IV. - <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> Inzameling van de informatiegegevens.
```

### annual-holidays-royal-decree-1967 p-9e6e9490249a872a6830db26 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 69. Bij ontstentenis van een vaststelling van de vakantiedata overeenkomstig de procedure, voorzien in artikel 63, mag de Minister van Sociale Voorzorg, wanneer de organisatie van het arbeidsproces het vereist, een of meer ondernemingen toelating geven de vakantie te spreiden, op voorwaarde echter dat de in artikel 64, 3° en 4°, voorziene bepalingen worden geëerbiedigd.
```

### fod-waso-working-time-and-reduction p-de9e5a1463245a42a8635da7 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Arbeidsduurvermindering via collectieve arbeidsovereenkomst
De arbeidsduur kan worden verminderd door:
een sectorale collectieve arbeidsovereenkomst die bij koninklijk besluit algemeen verbindend is verklaard;
een sectorale collectieve arbeidsovereenkomst die niet bij koninklijk besluit algemeen verbindend is verklaard;
of nog een collectieve arbeidsovereenkomst in de onderneming (ondertekend door ten minste één vakbondssecretaris en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen).
De grenzen van de arbeidsduur, vastgelegd bij sectorale collectieve arbeidsovereenkomst (al dan niet bij koninklijk besluit algemeen verbindend verklaard) of bij collectieve arbeidsovereenkomst in de onderneming, komen in de plaats van de wettelijke grenzen (Arbeidswet van 16 maart 1971, art. 28). Bijgevolg moet rekening worden gehouden met deze conventionele arbeidsduurgrenzen:
voor de toepassing van de afwijkingen op de maximumgrenzen van de arbeidsduur;
voor de vaststelling van de inhaalrust en voor de berekening van het overloon.
De verkortingen van de arbeidsduur via bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst mogen geen loonsverlaging tot gevolg hebben (Arbeidswet van 16 maart 1971, art. 28, §3). Bijgevolg moeten de uurlonen van de werknemers die per uur worden betaald, aangepast worden: dit is wat men gewoonlijk aanduidt met de term " perequatie van het loon ".
Wanneer de verkorting van de arbeidsduur gebeurt via een sectorale arbeidsovereenkomst die niet algemeen verbindend wordt verklaard of via een collectieve arbeidsovereenkomst in de onderneming, is het behoud van het loon niet wettelijk voorzien.
```

### fod-waso-working-time-and-reduction p-03ae110d663997c6f25dc841 (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Arbeidsduurvermindering via andere juridische instrumenten
De arbeidsduurvermindering die plaatsvindt d.m.v. de individuele arbeidsovereenkomst of het arbeidsreglement, heeft in beginsel geen invloed op de toepassing van de bepalingen van de Arbeidswet van 16 maart 1971.
Wanneer de arbeidsduur in de onderneming van 38 uur (zijnde de wekelijkse arbeidsregeling die is vastgelegd bij algemeen verbindend verklaarde CAO) naar 37 uur wordt gebracht ingevolge een aanpassing van het arbeidsreglement, zal de bovengrens van de arbeidsduur op 38 uur blijven voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
Een uitzondering op dit principe betreft de collectieve arbeidsduurvermindering onder 38 uur per week die wordt doorgevoerd via het arbeidsreglement in het kader van Titel IV, Hoofdstuk 7, Onderafdeling 6 van de Programmawet van 24 december 2002 waarin voorzien is in een RSZ-doelgroepvermindering.
Wanneer de verkorting van de arbeidsduur gebeurt via de individuele arbeidsovereenkomst of via een aanpassing van het arbeidsreglement, is het behoud van het loon niet wettelijk voorzien.
In de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, worden 6 rustdagen per jaar als vermindering van de arbeidsduur vastgesteld via koninklijk besluit genomen in uitvoering van artikel 2, zesde lid van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (naast 6 rustdagen per jaar die via sectorale cao worden vastgelegd).
```

### fod-waso-working-time-and-reduction p-c92ba8e9e1be5de3745497c3 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
De vormen van arbeidsduurvermindering
De verkorting van de arbeidsduur kan op verschillende manieren worden gerealiseerd.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### royal-decree-213-1983 p-ec7a6f5d7af3d6827faa1955 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 4. De werklieden die in toepassing van artikel 3, tweede lid, gedurende de bij artikel 2, tweede lid, bedoelde rustdagen, worden tewerkgesteld, hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht.
```

### royal-decree-213-1983 p-c94e7c80b503d64e1dd8b522 (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 5. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid wordt toegekend.
Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid en wordt betaald door de instellingen bedoeld in artikel 7 van de statuten van het genoemde Fonds volgens de nadere regels vastgesteld in gemeen overleg tussen deze instellingen en het Fonds.
(Lid 3 opgeheven) <KB 2001-06-10/58, art. 10, 009; Inwerkingtreding : 01-01-2003>
HOOFDSTUK 3. _ Financiering van de arbeidsduurvermindering.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### rsz-dmfa-working-time-codification p-0d3b82aeb947f93f35941e04 (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Omdat de vakantieregeling van zeevarenden op een zeer specifieke manier georganiseerd is, worden de opgenomen vakantiedagen aangegeven met een aparte prestatiecode 102. Het betreft slechts enkele aangevers.
CODE 2
wettelijke vakantie voor arbeiders
Hier vermeldt u de dagen wettelijke vakantie die de arbeider tijdens het kwartaal opnam. Het zijn de dagen gedekt door een vakantiecheque.
CODE 3
bijkomende vakantie voor arbeiders
Onder deze code worden de dagen aangegeven waarop de arbeider vakantie heeft genomen en die niet worden aangegeven onder code 2 of code 12. Het zijn dus door de werkgever betaalde dagen met loon waarop socialezekerheidsbijdragen verschuldigd zijn.
CODE 4
afwezigheid eerste dag wegens slecht weer bouwbedrijf
Het gaat hier om dagen waarvoor een onvolledig loon wordt uitbetaald. U mag deze code enkel gebruiken voor dagen waarop de werkzaamheden reeds een aanvang hebben genomen.
CODE 5
betaald educatief verlof
Het gaat hier om de dagen waarvoor de werkgever het loon betaalt en waarop de werknemer geniet van de regeling van het betaald educatief verlof. Binnen de wettelijk voorziene regels wordt het loon voor deze dagen door de bevoegde geregionaliseerde entiteit terugbetaald. Vanaf 1 april 2015 zal het contact tussen de werkgevers en de administratie met betrekking tot de aanvragen om terugbetaling nog enkel via deze weg gebeuren. Meer informatie en contactadressen zijn terug te vinden op de website FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Voor opleidingen met startdatum 1 september 2019, treedt het Vlaams equivalent in werking. Voor het Vlaams Opleidingsverlof (VOV) zal in de DmfA eveneens deze code moeten worden gebruikt om een tegemoetkoming te kunnen krijgen.
Vanaf het 1ste kwartaal 2020 moet daarbij ook in de zone 'Aantal uren Vlaams opleidingsverlof' het aantal uren afwezigheid om deze opleiding te volgen, meegegeven worden.
CODE 10
gewaarborgd loon tweede week;
feestdagen en vervangingsdagen tijdens periode van tijdelijke werkloosheid;
schorsing van de arbeidsovereenkomst voor een functie van rechter sociale zaken;
De dagen tijdelijke volledige arbeidsongeschiktheid ingevolge een arbeidsongeval of een beroepsziekte die recht geven op schadeloosstelling zijn niet in deze code vervat, maar worden aangegeven onder een specifieke indicatieve code.
```

### rsz-dmfa-working-time-codification p-86134ec69646b0ed06219fce (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
CODE 11
arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. 12bis/13bis
Hier gaat het:
om de dagen na de tweede week ziekte of ongeval van gemeen recht, waarvoor de werkgever een supplement betaalt bovenop de uitkering van de ziekteverzekering;
om de dagen na de eerste week in geval van arbeidsongeval of beroepsziekte, waarvoor de werkgever een supplement betaalt bovenop de uitkering in het kader van de arbeidsongevallen- of beroepsziekteverzekering.
De 7 dagen die volgen op de eerste zeven dagen arbeidsongeschiktheid ingevolge ziekte of ongeval van gemeen recht worden niet vermeld onder deze code, maar zoals gezegd onder code 10. Het gaat dan namelijk over dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week".
CODE 12
vakantie krachtens algemeen verbindend verklaarde C.A.O.;
inhaalrust bouwbedrijf
Deze code bevat uitsluitend:
de niet door de werkgever betaalde vakantiedagen toegekend bij algemeen verbindend verklaarde CAO (=in de textielsector, de landbouwsector waarvan de hoofdactiviteit bestaat uit de teelt en eerste verwerking van vlas en/of hennep, de diamantsector en de binnenscheepvaart);
de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;
de door het fonds voor bestaanszekerheid betaalde inhaalrust in de sector van de handel in brandstoffen en in de diamantsector.
U mag deze code dan ook enkel gebruiken indien u actief bent in één van deze sectoren. Het gaat hier enkel om de dagen die de werknemer in het kwartaal effectief opnam.
In de "bijkomende informatie" onderaan, vindt u de datums waarop de inhaalrustdagen in de bouwsector vallen.
CODE 13
sociale promotie
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens het volgen van cursussen sociale promotie.
CODE 14
aanvullende vakantiedagen bij activiteitsaanvang of -hervatting
```

### rsz-dmfa-working-time-codification p-65da66fa58cbab6683f4e04a (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
De prestatiecode 14 geldt voor arbeiders en bedienden. Bedienden krijgen voor deze dagen een vakantiegeld bij activiteitsaanvang of -hervatting van hun werkgever. Arbeiders ontvangen dit vakantiegeld van de RJV of van een vakantiefonds.
CODE 15
flexivakantiedagen
Gezien het eigen specifieke systeem van vakantiegeld is de gewone prestatiecode die met vakantie te maken heeft (2) niet toepasselijk voor de flexi-jobwerknemers. Evenmin is bij vertrek vertrekvakantiegeld verschuldigd (looncodes 7 en 11). De flexivakantiedagen moeten dan ook aangegeven worden met deze aparte prestatiecode.
CODE 16 (vanaf 1 januari 2025)
Binnen de 12 maanden opgenomen overgedragen vakantiedagen
Het gaat om vakantiedagen opgenomen gedurende de eerste 12 maanden na het vakantiejaar, gedekt door enkel vakantiegeld uitbetaald op het einde van het vakantiejaar of door de vakantiecheque, in het geval de vakantie bijvoorbeeld wegens ziekte of arbeidsongeschiktheid niet opgenomen kan worden tijdens het vakantiejaar zelf (enkel vakantieregeling privé-sector). De prestatiecode 16 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 17 (vanaf 1 januari 2026)
Tijdens de periode van 13 tot 24 maanden opgenomen overgedragen vakantiedagen
Deze prestatiecode staat voor de opname van de eventueel resterende overgedragen vakantiedagen vanaf de 13de maand tot en met de 24ste maand na het vakantiejaar; de prestatiecode 17 kan dus enkel vanaf het 1ste kwartaal 2026 worden toegepast (enkel vakantieregeling privé-sector). De prestatiecode 17 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 20
inhaalrust in het kader van arbeidsduurvermindering
Onder deze code plaatst u de opgenomen inhaalrustdagen die kaderen in een systeem waarbij een vermindering van de arbeidstijd verwezenlijkt wordt door de toekenning van compensatiedagen die niet betaald worden op het moment dat deze dagen effectief genomen worden, maar indirect door de techniek van het verhoogde uurloon. Deze techniek houdt in dat het uurloon dat aangegeven wordt, eigenlijk een langere periode dekt dan louter dat uur. De werknemer creëert immers een aan de arbeidsduurvermindering overeenkomstige periode van niet-betaalde recuperatie.
Samengevat kan men dus twee verschillende systemen gebruiken om via recuperatiedagen een arbeidsduurvermindering in te voeren:
enerzijds het systeem waarbij de recuperatiedag betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 1;
anderzijds het systeem waarbij de recuperatiedag niet betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 20; de code 20 moet dus ook gebruikt worden indien de arbeidsduurvermindering gepaard gaat met gedeeltelijk of volledig loonverlies.
Het is voor dit systeem van recuperatie in het kader van een arbeidsduurvermindering waarbij de recuperatiedag niet betaald wordt op het moment dat hij wordt opgenomen, dat tevens het percentage bezoldiging op jaarbasis moet worden vermeld.
Let op: enkel de dagen die werkelijk werden opgenomen in de loop van het kwartaal mogen onder deze code worden aangegeven.
De inhaalrust die wel degelijk betaald wordt op het moment dat de inhaalrust genomen wordt, geeft u aan onder code 1 (met uitzondering van de inhaalrust in de sector bouwbedrijf, waarvoor een aparte code (code 12) voorzien is.
CODE 21
```

### rsz-dmfa-working-time-codification p-2acf779e02f5e3d7af1e1f17 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
sluiting van de onderneming ter bescherming van het leefmilieu;
feestdagen tijdens de arbeidsovereenkomst, feestdagen na beëindiging van de arbeidsovereenkomst en vervangingsdagen van een feestdag;
andere afwezigheid met behoud van normaal loon met RSZ-bijdragen (b.v. toegestane afwezigheid met behoud van loon, politiek verlof, ...);
wettelijke en bijkomende vakantie voor bedienden.
Deze code bevat alle dagen waarvoor er een loon wordt betaald waarop RSZ-bijdragen verschuldigd zijn, en die niet apart moeten worden opgegeven. Elke dag waarvoor u een loon heeft betaald en die u niet onder een andere code kan plaatsen, wordt in deze code gegroepeerd.
Ook de periode waarin het gaat om de verbreking van de arbeidsovereenkomst met betaling van een verbrekingsvergoeding wordt onder deze code aangegeven als volgt:
op de eerste tewerkstellingslijn de dagen die overeenstemmen met de periode van tewerkstelling;
op een tweede tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de verbrekingsvergoeding m.b.t. het kwartaal van de verbreking;
op een volgende tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de vergoeding m.b.t. de overige kwartalen van het lopende kalenderjaar;
enz. voor elk der latere kalenderjaren
De aanduiding van de periode waarop de vergoeding betrekking heeft (d.w.z. de begin- en einddatum van iedere tewerkstellingslijn), gebeurt dus altijd op het moment waarop de vergoeding zelf wordt aangegeven.
De periode gedekt door een verbrekingsvergoeding die in maandelijkse termijnen wordt uitbetaald en de periode gedekt door een inschakelingsvergoeding toegekend in het kader van een herstructurering, worden gespreid aangegeven over de verschillende kwartalen waarin de vergoeding wordt betaald. Indien de vergoeding dus meerdere kwartalen dekt, wordt per volledig kwartaal voor de begin- en einddatum van de tewerkstellingslijn de begin- en einddatum van dit kwartaal vermeld, zodat de begin- en einddatum van de periode gedekt door de verbrekingsvergoeding slechts voorkomen in respectievelijk het eerste en laatste kwartaal van de gedekte periode
Zoals reeds gezegd wordt een feestdag die de werkgever moet betalen en die valt na het einde van de arbeidsovereenkomst, steeds vermeld op de aangifte van het kwartaal waarin de arbeidsovereenkomst eindigt, zelfs als die feestdag in het daaropvolgende kw artaal valt
Wat betreft de afwezigheden met gewaarborgd loon is het belangrijk te noteren dat bij herval na een werkhervatting in geval van een ziekte van gemeen recht of een ongeval dat geen arbeidsongeval is, er slechts opnieuw gewaarborgd loon verschuldigd is indien de herneming ten minste veertien dagen duurt. Bij een arbeidsongeval en bij beroepsziekte daarentegen is er bij herval na een werkhervatting steeds opnieuw gewaarborgd loon verschuldigd
De wettelijke vakantiedagen die een bediende niet heeft kunnen opnemen omwille van arbeidsongeschiktheid, mogen niet onder deze code worden aangegeven. U moet ze aangeven met de indicatieve code voor de arbeidsongeschiktheid.
CODE 101
vaartdagen zeevarenden
Omwille van de bijzondere pensioenregeling van zeevarenden moet de werkgever de vaartdagen aangeven onder deze code en niet onder code 1. De standby-dagen, de bijwerkdagen en de dagen waarvoor een opzeggingsvergoeding verschuldigd is, blijven aangegeven onder prestatiecode 1.
CODE 102
opgenomen vakantiedagen zeevarenden
```

### pc124-cao-2020-01-09-working-time-reduction p-25a33495559ec3f574892572 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Woensdag 2 november 2022; Le mercredi 2 novembre 2022 ;
Dinsdag 27 december 2022; Le mardi 27 décembre 2022 ;
Woensdag 28 december 2022; Le mercredi 28 décembre 2022 ;
Donderdag 29 december 2022; Le jeudi 29 décembre 2022 ;
Vrijdag 30 december 2022. Le vendredi 30 décembre 2022.
```

### pc124-cao-2020-01-09-working-time-reduction p-bf4d18eb7e13ac06d74edd46 (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Artikel 3. Het is verboden de bij artikel 1 bedoelde Article 3. " est interdit d'occuper des ouvriers visés
arbeiders gedurende de bij artikel 2 bepaalde à l'article 1er pendant les jours de repos prévus par
rustdagen tewerk te stellen. l'article 2.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden tewerkgesteld: peuvent être occupés pendant ces jours de repos:
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils sont
tewerkgesteld zijn, gewoonlijk een periode van occupés connaissent habituellement une
intense activiteit kennen op het ogenblik van de période d'intense activité à l'époque de l'octroi
toekenning van de rustdagen; des jours de repos;
2° Wanneer zij belast zijn met de klantendienst bij 2° Lorsqu'ils sont chargés du service à la clientèle
handelaars in bouwmaterialen, met des négociants en matériaux de construction, à
uitzondering van het vervoer; l'exclusion du transport ;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet van dimanche en vertu de l'article 12 de la loi du 16
16 maart 1971. mars 1971 sur le travail.
```

### pc124-cao-2020-01-09-working-time-reduction p-18b1afbbe19005a9824aa27f (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Artikel 4. De arbeiders die gedurende de bij Article 4. Les ouvriers occupés au travail pendant
```

### pc124-cao-2020-01-09-working-time-reduction p-9078123cf091b07423159527 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
artikel 3, tweede lid, 2° en 3°. de l'article 3, alinéa 2, 2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, moet Lorsque le contrat de travail prend fin, l'employeur
de werkgever het aantal niet-toegekende doit mentionner sur le certificat de chômage
inhaalrustdagen vermelden op het bewijs van complet C4 le nombre de jours de repos
volledige werkloosheid C4. compensatoire qui n'ont pas été octroyés.
cao arbeidsduurvermindering 2021-2022 -09/01/2020 - CCT Réduction de la durée de travai12021-2022 - 2
```

### pc124-cao-2020-01-09-working-time-reduction p-9cf155da8b0086aeb7d82a8f (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Artikel 5. § 1. De in artikel 2 bedoelde rustdagen Article 5. § 1. Les jours de repos visés à l'article 2
schorsen de uitvoering van de suspendent l'exécution du contrat de travail et
arbeidsovereenkomst en geven recht op een donnent droit à une indemnité forfaitaire
dagelijkse forfaitaire vergoeding die gelijk is aan de quotidienne égale à l'allocation de chômage,
werkloosheidsuitkering, vermeerderd met de augmentée de l'allocation complémentaire de
aanvullende werkloosheidsuitkering die door chômage octroyée par Constructiv.
Constructiv wordt toegekend.
```

### pc124-cao-2020-01-09-working-time-reduction p-7668ae8917c1e83b797a9110 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
§ 2. Deze vergoeding valt ten laste van Constructiv § 2. Cette indemnité est à charge de Constructiv et
en wordt betaald door de organisaties die deze cao est payée par les organisations signataires de cette
ondertekenen en door de Patronale Dienst bedoeld CCT et par l'Office patronal visé à l'article 12 des
bij artikel 12 van de statuten van Constructiv, aan statuts de Constructiv, aux ouvriers qui, à la date du
de arbeiders die op datum van de rustdag door een jour de repos, sont liés par un contrat de travail à un
arbeidsovereenkomst gebonden zijn aan een bij employeur visé à l'article 1er.
```

### pc124-cao-2020-01-09-working-time-reduction p-2161587aef55eb3f40638313 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Artikel 1. Deze cao is van toepassing op de Article 1er. La présente CCT s'applique aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren en Commission paritaire de la Construction et aux
op de arbeiders die zij tewerkstellen. ouvriers qu'ils occupent.
In deze cao verstaat men onder: Dans cette CCT, on entend par:
arbeiders: de arbeiders en arbeidsters; ouvriers: les ouvriers et les ouvrières;
Constructiv: het fonds voor bestaanszekerheid Constructiv: le fonds de sécurité d'existence
opgericht voor de sector van het bouwbedrijf institué pour le secteur de la construction (CP
(PC 124). 124).
Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires
uitzendkrachten tewerkgesteld bij een onderneming occupés chez une entreprise visée à l'alinéa 1er, et
bedoeld in het ie lid, en op het uitzendkantoor dat aux agences d'intérim qui les mettent à disposition.
hen ter beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2020-01-09-working-time-reduction p-75b8351e8a59cd332aa751e4 (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213 van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la durée
betreffende de arbeidsduur in de ondernemingen du travail dans les entreprises ressortissant à la
die onder het Paritair Comité voor het Bouwbedrijf Commission paritaire de la Construction, les
ressorteren, hebben de bij artikel 1 bedoelde ouvriers visés à l'article 1er ont droit à 6 jours de
arbeiders recht op 6 rustdagen voor 2021 en op 6 repos pour 2021 et à 6 jours de repos pour 2022.
rustdagen voor 2022.
Deze rustdagen moeten genomen worden op de Ces jours de repos doivent être pris aux dates
volgende data: suivantes:
Voor 2021: Pour 2021 :
Vrijdag 12 november 2021; Le vendredi 12 novembre 2021 ;
Vrijdag 24 december 2021; Le vendredi 24 décembre 2021 ;
Dinsdag 28 december 2021; Le mardi 28 décembre 2021 ;
Woensdag 29 december 2021; Le mercredi 29 décembre 2021 ;
Donderdag 30 december 2021 ; Le jeudi 30 décembre 2021 ;
Vrijdag 31 december 2021. Le vendredi 31 décembre 2021.
cao arbeidsduurvermindering 2021-2022 -09/01/2020 - CCT Réduction de la durée de travai12021-2022 - 1
Voor 2022: Pour 2022 :
Maandag 31 oktober 2022; Le lundi 31 octobre 2022 ;
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-6a799a0cff7b7e811fd45088 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 13 juni 2022
Numac : 2022202768
2022202768
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-b28de64fe9fb24b0f15740e3 (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Federale Overheidsdienst Sociale Zekerheid en Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
18 MEI 2022. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf, gegeven op 10 februari 2022;
Gelet op de adviesaanvraag binnen dertig dagen, die op 31 maart 2022 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Gelet op artikel 84, § 4, tweede lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk en de Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-33f939b22492849e6ce8a6ea (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2022-05-18-gazette p-d1241ae30d7caee5f46bf4e4 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2023 recht op zes rustdagen, als volgt vastgesteld :
- 3 januari;
- 4 januari;
- 5 januari;
- 6 januari;
- 19 mei;
- 14 augustus.
```

### rsz-dmfa-working-time-codification p-953515024bae198dda712600 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Indicatieve codes
Naast de hierboven besproken "gewone" codes, moet u eventueel ook een aantal gegevens met een indicatieve code meedelen. Aan de hand van deze indicatieve codes weten de verschillende sectoren van sociale zekerheid dat het om prestaties gaat waarvoor niet de werkgever en de RSZ voor de uiteindelijke kwalificatie de authentieke bron zijn maar dat een andere externe instelling als authentieke bron de gegevens controleert en bevestigt. Het gebruik van deze codes vermijdt hiaten in het aangiftekwartaal en is daarenboven noodzakelijk omdat het de RSZ in staat stelt te zien met welke dagen/uren de werkgever rekening hield bij de berekening van de bijdrageverminderingen.
De aangifte met een indicatieve code gebeurt op dezelfde manier als de aangifte van de andere arbeidstijdgegevens (d.w.z. dus ook in uren of dagen naargelang de hoedanigheid van de werknemer). De volgende indicatieve codes worden voorzien:
Het gaat steeds om afwezigheden waarvoor de werkgever geen loon uitbetaalt.
Deze indicatieve codes worden slechts gebruikt voor afwezigheden die niet met een gewone code worden meegedeeld; ieder type van aan- of afwezigheid mag immers slechts met één code worden meegedeeld.
Code 50: ziekte (ziekte of ongeval van gemeen recht );
Code 51: moederschapsbescherming (= maatregel van moederschapsbescherming, moederschapsrust en omgezet moederschapsverlof bij overlijden of hospitalisatie van de moeder) en borstvoedingspauzes (CAO nr. 80);
Code 52: vaderschaps- of geboorteverlof, adoptieverlof en pleegouderverlof (alleen de dagen ten laste van de RIZIV-sector 'uitkeringen');
Code 53: profylactisch verlof;
Code 60: arbeidsongeval;
Code 61: beroepsziekte;
Code 70: tijdelijke werkloosheid - andere dan economische werkloosheid en slecht weer ;
Code 71: economische werkloosheid;
Code 72: tijdelijke werkloosheid ingevolge slecht weer;
Code 73: jeugdvakantiedagen en seniorvakantiedagen;
Code 74: voorziene maar niet geleverde prestaties van onthaalouders wegens de afwezigheid van kinderen om redenen buiten de wil van de onthaalouder;
Code 75: pleegzorg (te gebruiken voor de door de RVA betaalde dagen afwezigheid op het werk met het oog op het verstrekken van pleegzorgen);
Code 76: schorsingsdagen bedienden wegens werkgebrek.
De dagen waarop er sprake is van een gereglementeerde onderbreking van de loopbaan worden niet opgegeven onder een indicatieve code, omdat dit gegeven al voorkomt op de tewerkstellingslijn.
De regel die voor de vroegere RSZ aangifte gold, nl. dat bepaalde afwezigheden slechts gedurende twaalf maanden moesten worden aangegeven, vervalt. Dit betekent dat een werknemer met de indicatieve code voor de arbeidsongeschiktheid moet worden aangegeven tot hij het werk opnieuw aanvat of tot zijn arbeidsovereenkomst verbroken wordt.
```

### rsz-dmfa-working-time-codification p-bf5e51f8197cad7508731cfe (cited by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
Bijkomende informatie 1
Bijkomende informatie DmfA - Inhaalrust bouwsector
Tijdens het jaar 2022, hebben de handarbeiders in de bouwsector (kengetallen 024, 026, 044,054) alsook de interims aangeworven bij een werkgever uit de bouwsector (kengetallen 224, 226, 244 en 254) recht op :
maximum 6 dagen inhaalrust krachtens het KB nr 213 van 26/09/1983, namelijk op 4, 5, 6 en 7 januari, 14 en 15 april 2022 ;
en een maximum van 6 dagen inhaalrust krachtens de C.A.O. van 09/01/2020, namelijk op 31 oktober, 2 november, 27 28, 29 en 30 december 2022.
Tijdens het jaar 2021, hebben de handarbeiders in de bouwsector (kengetallen 024, 026, 044,054) alsook de interims aangeworven bij een werkgever uit de bouwsector (kengetallen 224, 226, 244 en 254) recht op :
maximum 6 dagen inhaalrust krachtens het KB nr 213 van 26/09/1983, namelijk op 6, 7, 8, en 9 april, 2 en 3 november 2021 ;
en een maximum van 6 dagen inhaalrust krachtens de C.A.O. van 09/01/2020, namelijk op 12 november, 24 28, 29, 30, en 31 december 2021.
Deze inhaalrustdagen moeten aangegeven worden onder prestatiecode “12”. Zij worden in aanmerking genomen voor de bepaling van de prestatiebreuk (µ) gebruikt in het systeem van de geharmoniseerde bijdrageverminderingen en de µ(c) die tussenkomt in de berekening van de forfaitaire bijdrage voor het fonds van de bouw.
Gebruikersreglement voor ondernemingenVoorwaarden voor het hergebruikPersoonsgegevensCookiebeleidToegankelijkheidsverklaring
© socialezekerheid.be
```

### rsz-dmfa-working-time-codification p-004fa27709c85edffa295ae3 (context by lk-392afdcd-1838-4160-a53c-d79728e68e4e)

```text
search_nav
Zoekcriteria
Zoeken
Naar boven
```

### annual-holidays-royal-decree-1967 p-ac81728172f63823068fcd1c (context by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37ter. <Ingevoegd bij KB 1992-12-17/41, art. 3, 015; Inwerkingtreding : 01-04-1993> De informatiegegevens bedoeld bij artikel 37bis, verkregen bij het Rijksregister van de natuurlijke personen en opgetekend op een identificatiefiche toegevoegd aan het persoonlijk dossier of de individuele rekening van een werknemer, hebben bewijskracht tot bewijs van het tegendeel.
Deze identificatiefiche mag gedateerd en ondertekend worden om de herkomst van deze informatiegegevens en de datum van hun bewijskracht te waarmerken.
Wanneer het bevoegd orgaan van de Rijksdienst voor jaarlijkse vakantie of van het bijzonder vakantiefonds beslist om van deze mogelijkheid gebruik te maken, wijst het de personeelsleden aan die gemachtigd zijn tot het aanbrengen van deze waarmerking.
Wanneer het bewijs van het tegendeel, bedoeld in het eerste lid, aanvaard wordt door de Rijksdienst voor jaarlijkse vakantie of het betrokken bijzonder vakantiefonds, delen deze de inhoud van het aldus aanvaarde informatiegegeven, ten titel van inlichting, mee aan het Rijksregister en voegen er de bewijsstukken bij.
```

### annual-holidays-royal-decree-1967 p-0da397854cb62fbaab4e2f97 (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37quater. <Ingevoegd bij KB 1992-12-17/41, art. 4, 015; Inwerkingtreding : 01-10-1993> In alle gevallen waarin overeenkomstig dit besluit het toezenden van stukken of het doen van betalingen op de hoofdverblijfplaats gebeuren, moet gebruik worden gemaakt van het informatiegegeven betreffende de hoofdverblijfplaats bedoeld bij artikel 3, eerste lid, 5°, van de hogergenoemde wet van 8 augustus 1983.
Van deze verplichting kan evenwel afgeweken worden op schriftelijk verzoek van de betrokkene, gericht, naargelang van het geval, aan de Rijksdienst voor jaarlijkse vakantie of aan het betrokken bijzonder vakantiefonds.
HOOFDSTUK V. [1 Aanvullende vakantie]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 4, 048; Inwerkingtreding : 01-04-2012>
Afdeling 1. - [1 Aanvullend vakantiegeld.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-ce43c2d256dfac7a6f19a66a (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37quinquies. [1 Het bedrag van het aanvullend vakantiegeld van de werknemer is gelijk aan 7,69 pct. van de lonen van de periode die recht geeft op aanvullende vakantie gevraagd door de werknemer, eventueel vermeerderd met een fictief loon voor de met dagen normale werkelijke arbeid gelijkgestelde inactiviteitsdagen.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-2c566286af668f1d5dff945b (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37sexies. [1 Voor de berekening van het bedrag van het aanvullend vakantiegeld worden met dagen normale werkelijke arbeid gelijkgesteld :
1° de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;
2° de jaarlijkse vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-4180ee6ebb75fbd9c394d94d (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37septies. [1 Het aanvullend vakantiegeld wordt aan de werknemer uitbetaald ten laatste in de loop van het kwartaal volgend op het kwartaal tijdens hetwelk het recht op aanvullende vakantie werd uitgeoefend.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-e2cc7a0a071f3a419cbba012 (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37octies. [1 Aanvullende vakantie wordt toegekend op basis van een formulier overhandigd door de werknemer aan de Rijksdienst voor jaarlijkse vakantie of aan een bijzonder vakantiefonds. Dit gedateerd en ondertekend formulier wordt opgemaakt volgens een model goedgekeurd door het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-5800bd7dc0bf984dfd2a36c4 (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37nonies. [1 Het aanvullend vakantiegeld komt in mindering van de uitbetaling van het vakantiegeld van het jaar volgend op het opnemen van deze aanvullende vakantie, ten belope van maximum 50 pct. van het bedrag bedoeld in artikel 14.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-e5672cab91f1014977e01cf8 (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37decies. [1 Artikelen 22, 23, § 3 en § 4, 24, 33 en 34 zijn van toepassing op aanvullende vakantie.]1
----------
(1)<KB 2012-06-19/03, art. 5, 048; Inwerkingtreding : 01-04-2012>
Afdeling 2. [1 Duur van de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-f3f42e3e4a06e79e0f13e73f (context by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37undecies. [1 De duur van de aanvullende vakantie van een werknemer wordt bepaald overeenkomstig artikel 35, verminderd met de vakantiedagen bedoeld in artikel 3.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-e97480c933a72d5f696f1967 (context by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
worden door de werkgever bewaard tot 31 december van het vierde jaar dat volgt op het jaar waarin de vakantie moet verleend worden; de werkgever bezorgt de stukken aan de vakantiefondsen zo zij het vragen.
§ 3. Behoudens de door de Minister van Sociale Zaken, na advies van het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie toegestane afwijking, vermelden de werkgevers op de kwartaalstaat, naast het aangegeven cijfer van de gelijkgestelde dagen ook de reden van de afwezigheid op het werk.
----------
(1)<KB 2009-12-30/06, art. 5, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-10-15/04, art. 8, 045; Inwerkingtreding : 01-01-2009>
(3)<KB 2013-08-30/31, art. 4, 051; Inwerkingtreding : 01-01-2013>
(4)<KB 2018-09-06/13, art. 40, 057; Inwerkingtreding : 01-01-2017>
(5)<KB 2019-12-20/31, art. 4, 058; Inwerkingtreding : 01-01-2020>
```

### annual-holidays-royal-decree-1967 p-70a7ce9f545d6f1cfdfd9b95 (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 22. Het vakantiegeld wordt uitgekeerd door toedoen van het vakantiefonds waarbij de werkgever is aangesloten voor het betrokken vakantiedienstjaar.
```

### annual-holidays-royal-decree-1967 p-2c9931ca088087dbd3792716 (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 23.<KB 22-6-1979, art. 1> § 1. (Het vakantiegeld wordt aan de arbeider uitgekeerd op het ogenblik dat hij zijn vakantie neemt en, in geval van splitsing van de vakantie naar aanleiding van zijn hoofdvakantie en, dit ten vroegste op 2 mei van het vakantiejaar.) <KB 1997-04-23/50, art. 1, 021; Inwerkingtreding : 01-01-1997>
De werkgever moet de datum van de vakantie, of eventueel van de hoofdvakantie, ten minste zes weken voor het met vakantie gaan mededelen aan het vakantiefonds.
§ 2. In afwijking van § 1, zal in de ondernemingen die ressorteren onder het Paritair Comité van diamantnijverheid en handel het vakantiegeld ter dekking van de vierde vakantieweek aan de handarbeiders worden uitgekeerd op het tijdstip dat deze vakantie genomen wordt.
§ 3. [1 Onverminderd de bijzondere regelen waarin kan worden voorzien door de organieke besluiten der bijzondere vakantiefondsen, wordt het vakantiegeld aan de werknemer via overschrijving uitbetaald.
In afwijking van het eerste lid kan op aanvraag van de werknemer, ingediend met een gewone brief, de betaling ook gebeuren per circulaire cheque of door middel van elk ander internationaal betaalmiddel.
De eventuele uitgiftekosten zijn ten laste van de werknemer.]1
(§ 4. De verplichte vermeldingen die moeten voorkomen in de mededelingszone van de betalingsorders van de Rijksdienst voor jaarlijkse vakantie en de bijzondere vakantiefondsen zijn de naam en voornaam van de rechthebbende, de aard en de periode waarop de betaling betrekking heeft, evenals het referentienummer.) <KB 1997-11-24/48, art. 1, 022; Inwerkingtreding : 01-01-1997>
----------
(1)<KB 2011-02-03/18, art. 1, 046; Inwerkingtreding : 01-01-2011>
```

### annual-holidays-royal-decree-1967 p-3c29d8b7ca7f840b0151338a (context by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 24. <KB 2003-11-09/35, art. 1, 036; Inwerkingtreding : 01-01-2004> In geval van overlijden van de gerechtigde op een vakantiegeld voor arbeider of leerling-arbeider wordt het verschuldigde vakantiegeld uitbetaald in volgende orde :
1° aan de echtgenoot met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
2° aan de kinderen met wie de arbeider of de leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
3° aan ieder persoon met wie de arbeider of leerling-arbeider samenleefde op het ogenblik van zijn overlijden;
4° aan de persoon die in de verplegingskosten tussengekomen is, beperkt tot het bedrag van de werkelijk gedragen kosten;
5° aan de persoon die de begrafeniskosten heeft betaald, beperkt tot het bedrag van de werkelijk gedragen kosten.
Het verschuldigd vakantiegeld wordt van ambtswege aan de in het eerste lid, 1°, beoogde rechthebbende en, bij ontstentenis van deze, aan de in het eerste lid, 2°, beoogde rechthebbenden uitbetaald. Het bewijs wordt, wat de voorwaarde van samenleving betreft, gehaald uit de informatiegegevens die in het Rijksregister opgenomen en bewaard worden krachtens artikel 3, eerste lid, 5° van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen, behoudens de gevallen waarin uit andere hiertoe aangevoerde bewijsmiddelen blijkt dat de in aanmerking te nemen toestand niet of niet langer meer overeenstemt met voornoemde vermeldingen in het Rijksregister.
De overige hierboven vermelde rechthebbenden die dit vakantiegeld te hunnen voordele wensen te bekomen, richten een aanvraag rechtstreeks tot de Rijksdienst voor jaarlijkse vakantie of het bevoegd Bijzonder vakantiefonds. De aanvraag, gedateerd en ondertekend, wordt opgemaakt op een formulier conform het door het Beheerscomité van de Rijksdienst voor jaarlijkse vakantie, goedgekeurd model. De burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had of de burgemeester van de gemeente waar de overledene samenleefde met één der in het eerste lid, 3°, bedoelde personen bevestigt de juistheid van de op dit formulier vermelde gegevens en ondertekent dit mede. De personen bedoeld in het eerste lid, 4° en 5°, kunnen de aanvraag laten ondertekenen door de burgemeester van hun hoofdverblijfplaats.
Op straffe van verval worden de aanvragen tot uitbetaling van het vakantiegeld ingediend binnen een termijn van één jaar. Die termijn gaat in op de dag van het overlijden van de gerechtigde of op de dag van de verzending van de kennisgeving van de beslissing indien dit plaats had na het overlijden.
Wanneer de kennisgeving aan de afzender teruggezonden wordt wegens het overlijden van de gerechtigde, wordt bij ontstentenis van de in het eerste lid, 1° en 2° bedoelde personen, een nieuwe kennisgeving gezonden aan de burgemeester van de gemeente waar de overledene zijn hoofdverblijfplaats had. De burgemeester bezorgt die kennisgeving aan de persoon die, krachtens het eerste lid, voor de uitbetaling van dit vakantiegeld in aanmerking komt.
Afdeling II- Aanvullende vakantie voor jeugdige arbeiders.
```

### annual-holidays-royal-decree-1967 p-378e8b4626db794f096daec4 (context by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 32. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
Afdeling III- Bijzondere bepalingen betreffende de uitbetaling en de terugvordering van het vakantiegeld der arbeiders en leerling-arbeiders. <KB 1995-05-15/48, art. 2, 019; Inwerkingtreding : 10-12-1995>
```

### annual-holidays-royal-decree-1967 p-713efade2b2108166422b111 (cited by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 37duodecies. [1 Voor de berekening van de duur van de aanvullende vakantie worden als arbeidsdagen beschouwd :
1° de dagen arbeidsonderbreking bedoeld in artikel 16 volgens de modaliteiten bedoeld in artikelen 17 tot en met 21;
2° de vakantiedagen bedoeld in artikel 35 alsook de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 6, 048; Inwerkingtreding : 01-04-2012>
TITEL III- BEDIENDEN EN LEERLING-BEDIENDEN. <KB 1995-05-15/48, art. 3, 019; Inwerkingtreding : 10-12-1995>
HOOFDSTUK I- Vakantiegeld.
Afdeling I- Gewone vakantie.
```

### annual-holidays-royal-decree-1967 p-4be42df2de7fbf5dae671720 (context by lk-714e98fc-fb82-4ab6-91a1-3952f34bbd92)

```text
Art. 38. De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt : <KB 1995-05-15/48, art. 4, 019; Inwerkingtreding : 10-12-1995>
1° de normale bezoldiging in overeenkomst met de vakantiedagen;
2° per maand in de loop van het vakantiedienstjaar gepresteerde of daarmede gelijkgestelde dienst, een toeslag die gelijk is aan (1/12 van 92 pct.) van de brutowedde der maand waarin de vakantie ingaat. <KB 2001-06-13/32, art. 4, 032; Inwerkingtreding : 01-01-2001>
```

