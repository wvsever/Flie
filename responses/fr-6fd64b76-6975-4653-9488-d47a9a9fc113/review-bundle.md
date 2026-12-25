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
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-1cc7208b-0c66-46c5-bc27-59950387edfb

- inputSha256: `3310046bc6acfe0880e0774482cb20e6d507e2462f3b94987129211ebf7d3e65`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-7d1698d4893cc97fd2612452 (context), flemish-permit-government-decree-2015/p-cd3b0dc342eb58dc77ccffc2 (cited), flemish-permit-government-decree-2015/p-fc63f370024689ea734e31c6 (context), flemish-permit-government-decree-2015/p-a45a7b0b7bebea39aa2e4355 (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (cited), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1cc7208b-0c66-46c5-bc27-59950387edfb","kind":"threshold","title":"Omgevingsvergunningsbesluit addenda R53A (groundwater extraction) and R53B question 18 (permanent dewatering), version from 3 November 2026: an application for groundwater extraction belonging to an extraction unit with a total capacity, including the planned extraction, of more than 2,500 m³ per day or 500,000 m³ per year adds a hydrogeological study (addendum RH) and a technical report on the effects, including on nature and the natural environment, on public and private above-ground property; dewatering to carry out works or lay utilities and test dewatering are not counted in the total capacity, and drainage is not part of the extraction unit","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-cd3b0dc342eb58dc77ccffc2","versionId":"1552759","versionStart":"2026-11-03","quote":"18 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?\nDe bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-cd3b0dc342eb58dc77ccffc2","versionId":"1552759","versionStart":"2026-11-03","quote":"een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;\neen technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9866069a63e559d5b7a456a5","versionId":"1552759","versionStart":"2026-11-03","quote":"De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid."}],"actor":{"text":"Applicant for a groundwater extraction (R53A) or permanent dewatering (R53B) belonging to a large extraction unit.","evidenceIds":["e1"]},"action":{"text":"Adds a hydrogeological study (addendum RH) and a technical report that studies and describes the effect of the planned extraction, including the consequences for nature and the natural environment, on public and private above-ground property.","evidenceIds":["e2"]},"conditions":[{"text":"Total capacity of the extraction unit, including the planned extraction, above 2,500 m³ per day or 500,000 m³ per year.","evidenceIds":["e1"]}],"exceptions":[{"text":"Dewatering for works or utilities and test dewatering are not counted; drainage is not part of the extraction unit.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"2,500 m³ per day or 500,000 m³ per year.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The exclusion only concerns counting toward this threshold in the form; it does not exempt a construction dewatering from its own classification or conditions. Passage p-9866069a63e559d5b7a456a5 is in addendum R53A and p-cd3b0dc342eb58dc77ccffc2 in addendum R53B (question 18 applies only to permanent dewatering, rubric 53.5); both attributions were inferred from neighbouring text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds addendum R53A and question 18 of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2f057a14-ad03-4f80-b323-e5e89264c686

- inputSha256: `65377072795e4437e74be162f5b586e67d1e769dcfd331ec0a9c3994ecde2fc4`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (context), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited), flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f057a14-ad03-4f80-b323-e5e89264c686","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum R53B question 12 (version from 3 November 2026): the form repeats the exceptions in VLAREM rubric 3.8 under which a discharge of dewatering water is not classified, each allowing prior treatment: no hazardous substances of annex 2C above the test values of art. 4.2.9.1 § 3, 4°; or not above ten times those values with at most 1000 m³ per day for at most six months; or not potentially polluted, at most 1000 m³ per day and at most six months; or not potentially polluted, at most 1000 m³ per day and needed for public line infrastructure","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"12 Geef aan waarom de lozing van bemalingswater niet ingedeeld is in indelingsrubriek 3.8.\nIn alle vermelde mogelijkheden mag het bemalingswater eerst behandeld worden in een afvalwaterzuiveringsinstallatie.\nDe vermelde mogelijkheden zijn de uitzonderingen, zoals opgenomen in de rubriek 3.8 van bijlage 1 van titel II van het VLAREM."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM, en het lozingsdebiet is maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling is nodig voor de aanleg van lijninfrastructuur met openbaar karakter."}],"actor":{"text":"Applicant or notifier of a dewatering whose discharge is claimed not to be classified under rubric 3.8.","evidenceIds":["e1"]},"action":{"text":"States which rubric 3.8 exception applies to the discharge of dewatering water.","evidenceIds":["e1"]},"conditions":[{"text":"No annex 2C hazardous substances above the art. 4.2.9.1 § 3, 4° test values.","evidenceIds":["e2"]},{"text":"Or not above ten times those values, with a discharge of at most 1000 m³ per day and a dewatering of at most six months.","evidenceIds":["e3"]},{"text":"Or not potentially polluted, at most 1000 m³ per day and at most six months.","evidenceIds":["e4"]},{"text":"Or not potentially polluted, at most 1000 m³ per day and needed for building public line infrastructure.","evidenceIds":["e5"]}],"timing":[{"text":"Six months maximum duration for the second and third options.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"1000 m³ per day; ten times the test values.","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The form says these are the exceptions in rubric 3.8 of VLAREM annex 1. The rubric itself is recorded from the archived VLAREM II text in lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506 and the definition of 'potentieel verontreinigd bemalingswater' in lk-275e6e10-d026-4b3e-810c-476d7523afe4; this proposition adds only that the file must state which exception is relied on. The rubric's fourth exception also says 'voor de duur van de werken' (for the duration of the works), which the form omits, and the rubric covers discharges from a dewatering classified in rubric 53.1, 1°, 53.2 or 53.5; the rubric is the legal instrument where the two differ. The annex 2C test values were not read here. An unclassified discharge still has to meet the general and part 6 conditions of VLAREM II.","Flie must not decide whether dewatering water is polluted or whether an exception applies; it could only record the company's own answer and its basis.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds question 12 of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The exceptions in rubric 3.8 of VLAREM II, which the form repeats, have their own start, not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3459d0d1-d124-4857-805d-04dd4a606238

- inputSha256: `2a1f9f0c2dde4d698f8064e8285823cd9402b6fd38fb78a29c718b0e36da6ec4`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (cited), flemish-permit-government-decree-2015/p-5a19a08ff843ac755c309566 (context), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (cited), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3459d0d1-d124-4857-805d-04dd4a606238","kind":"definition","title":"Omgevingsvergunningsbesluit addendum R53B (dewatering, version from 3 November 2026): a dewatering unit groups installations of the same type drawing from the same aquifer in the same rubric; the maximum lowering of the groundwater level is set at 0.5 m below the intended excavation level of the pit or trench; the net flow is the pumped volume minus the volume returned to the same aquifer per unit of time; for rubrics 53.1.1° and 53.2 the volume per classified installation or activity is given instead of a yearly flow","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"De maximale verlaging van het grondwaterpeil wordt gedefinieerd als de verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf. U geeft die weer in meter onder het maaiveld."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Het jaardebiet is het debiet per kalenderjaar, behalve voor de rubrieken 53.1.1° en 53.2. Bij de rubrieken 53.1.1° en 53.2 gebruikt u het volume per IIOA."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-f502453b0b7e5f00cb55615d","versionId":"1552759","versionStart":"2026-11-03","quote":"maximaal netto dagdebiet (m³/dag)"}],"actor":{"text":"Applicant or notifier for a test or temporary dewatering (rubrics 53.1.1° and 53.2).","evidenceIds":["e1","e4"]},"action":{"text":"Reports per dewatering unit the type, maximum depth, maximum lowering of the groundwater level, aquifer and maximum net daily flow, using the form's definitions.","evidenceIds":["e1","e2","e3","e5"]},"quantities":[{"text":"Maximum lowering fixed at 0.5 m below the intended excavation level, expressed in metres below ground level.","evidenceIds":["e2"]},{"text":"For rubrics 53.1.1° and 53.2 the volume per classified installation or activity (IIOA) is used instead of a calendar-year flow.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","These are definitions for filling in the form; whether the same values bind the operator during the works depends on the permit or acknowledgement and VLAREM II subsection 5.53.6.1, which were not re-read here.","A site record in Flie could hold the excavation level and the declared lowering as the company's own planning data; it is not an official register.","VLAREM II art. 1.1.2 defines 'verlaging van het grondwaterpeil bij een bemaling' as the minimum lowering needed to carry out the intended work, set at 0.5 metre below the intended excavation level (recorded in lk-060ed2d4-19d0-40d9-9d48-ca2d7cfbd088, in an article version shown as ending on 10 December 2026); the form gives the same value under the name 'maximale verlaging'. The VLAREM definition is the legal instrument; the form's wording is a filling-in instruction.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds the definitions of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The definition of the lowering in VLAREM II Art. 1.1.2 has its own versions and is not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-7acab53e-2b8d-4824-9529-89c8ae6429cc

- inputSha256: `2a80b13e5c06be75217a8b3162d286397901e4998fa8b335b511631e1057a344`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-5a19a08ff843ac755c309566 (context), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (cited), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7acab53e-2b8d-4824-9529-89c8ae6429cc","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R53B question 6 (version from 3 November 2026): the dewatering description applies and describes the dewatering cascade and the measures, including best available techniques, justifies the requested flow and maximum lowering with at least the calculation method, determines the settlement risk from the calculated radius of influence (with a calculation if there is a risk), drought-sensitive elements, salinisation risk, whether filters lie on or within 20 m of a parcel with expected groundwater pollution and the effect on known soil pollution, and adds any dewatering or calculation note","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Pas de bemalingscascade toe en beschrijf ze. Beschrijf de maatregelen, met inbegrip van de beste beschikbare technieken, die worden ingezet om de effecten op de omgeving te voorkomen of te beperken."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Onderbouw het aangevraagde debiet en de aangevraagde maximale verlaging van het grondwaterpeil en geef aan op welke wijze die werden berekend. Geef aan wat er met de bemaling wordt beoogd en gedurende welke periode de bemaling wordt uitgevoerd. De onderbouwing van het gevraagde debiet en de verlaging van het grondwaterpeil bevat minstens de berekeningswijze."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Bepaal het zettingsrisico. Het zettingsrisico wordt bepaald op basis van de berekende invloedstraal en de aanwezigheid van zettingsgevoelige gronden, constructies … binnen de invloedstraal. Als een zettingsrisico bestaat, moet een berekening toegevoegd worden."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Bevinden er zich binnen de invloedstraal verdrogingsgevoelige elementen? Bepaal de verwachte verlaging van het grondwaterpeil ter plaatse.\nGebeurt de bemaling in (mogelijk) verzilt gebied? Bepaal het risico op verstoring van het contactvlak tussen zoet en zout grondwater."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Geef aan of de bemalingsfilters of onttrekkingspunten hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel waar verontreiniging in het grondwater verwacht kan worden (zie artikel 5.53.6.1.6 van titel II van het VLAREM).\nBepaal het effect van de bemaling op de bekende bodemverontreinigingen binnen de invloedstraal."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-4c1f84f6cbdfd12e5ce64fdd","versionId":"1552759","versionStart":"2026-11-03","quote":"Elke berekening vermeldt de gebruikte formule, aannames en variabele parameters. Als een bemalingsnota of rekennota is opgemaakt, moet die toegevoegd worden."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;"},{"id":"e9","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;"}],"actor":{"text":"Applicant or notifier for a dewatering (question 6 applies to rubrics 53.2 and 53.5, and not to test dewatering).","evidenceIds":["e7","e8","e9"]},"action":{"text":"Describes the dewatering cascade and mitigation measures and justifies the requested flow and lowering with calculations.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"A settlement calculation is added if a settlement risk exists within the calculated radius of influence.","evidenceIds":["e3"]},{"text":"Drought-sensitive elements, salinisation and filters on or within 20 m of parcels with expected groundwater pollution are assessed.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The description states for which period the dewatering will run.","evidenceIds":["e2"]}],"quantities":[{"text":"20 m distance to a parcel where groundwater pollution can be expected.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","Whether a temporary site dewatering is subject to a permit, a class 3 notification or nothing depends on VLAREM I thresholds that were not read; the question list (e7 to e9) makes question 6 apply to rubrics 53.2 and 53.5 and leaves it out for a test dewatering (rubric 53.1.1°).","The settlement and pollution assessments are technical work for the dewatering designer; Flie could at most keep the submitted note and calculation as site documents, not judge them.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds question 6 of addendum R53B and the list of which dewatering must answer it. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e

- inputSha256: `edca7107ca7bfd91e5da51e75180dbfc7324b320c75d6c17302d508d3ca7acd0`
- dependencyDigests: `{"lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506": "aa65157504ad75ff10a7cc30de0f6043feefdca540ce9932396128c235c7798d"}`
- passages: flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context), flemish-permit-government-decree-2015/p-1f971b702be55614b33177a4 (cited), flemish-permit-government-decree-2015/p-7d1698d4893cc97fd2612452 (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context), flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (context), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum R53B question 15 (version from 3 November 2026): where the discharge of dewatering water is classified in rubric 3.8, its acute impact on surface water is calculated with the VMM Wezertool for rubric 53.2 dewatering above 2,500 m³ per day and for class 1 or 2 discharges from rubric 53.5 dewatering above 1,000 m³ per day; if such a dewatering lasts longer than six months the chronic impact is also calculated; the expected concentrations of annex 2C hazardous substances above the test values are stated per discharge point","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1f971b702be55614b33177a4","versionId":"1552759","versionStart":"2026-11-03","quote":"Vermeld minstens de te verwachten concentraties aan gevaarlijke stoffen van bijlage 2C bij titel II van het VLAREM die worden geloosd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1f971b702be55614b33177a4","versionId":"1552759","versionStart":"2026-11-03","quote":"Bereken de acute impact (toetsing MAC-MKN) op het oppervlaktewater met de Wezertool in de volgende gevallen:\n- bij lozingen van bemalingswater afkomstig van bemalingen ingedeeld in de rubriek 53.2 met een maximaal debiet van meer dan 2.500 m³/d;\n- bij klasse 1 of klasse 2 lozingen van bemalingswater afkomstig van bemalingen ingedeeld in de rubriek 53.5 met een maximaal debiet van meer dan 1000 m3/d."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1f971b702be55614b33177a4","versionId":"1552759","versionStart":"2026-11-03","quote":"Als in bovenstaande gevallen de bemaling langer dan 6 maanden duurt, wordt bijkomend ook de chronische impact (toetsing jaargemiddelde norm – JG-MKN) berekend met de Wezertool."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1f971b702be55614b33177a4","versionId":"1552759","versionStart":"2026-11-03","quote":"Bij de directe of indirecte lozing van bemalingswater, ingedeeld in klasse 1 of 2, die kan resulteren in een achteruitgang van de toestand van het ontvangende oppervlaktewaterlichaam, wordt aangetoond dat voldaan wordt aan de voorwaarden voor een toegestane achteruitgang van de toestand van het ontvangende oppervlaktewaterlichaam volgens artikel 1.7.2.5.4, §4, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 (waterwetboek)."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"nee. Vul vraag 12 in en ga vervolgens naar vraag 16 in geval van een permanente bemaling."}],"actor":{"text":"Applicant or notifier for a discharge of dewatering water classified in rubric 3.8.","evidenceIds":["e1","e5"]},"action":{"text":"States expected hazardous-substance concentrations and, above the flow thresholds, adds a Wezertool impact assessment.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Question 15 is answered only where the discharge is classified in rubric 3.8 (question 11 answered yes); an unclassified discharge goes to question 12 instead.","evidenceIds":["e5","e6"]},{"text":"Rubric 53.2 dewatering discharging more than 2,500 m³/d, or class 1 or 2 discharges from rubric 53.5 dewatering above 1,000 m³/d.","evidenceIds":["e2"]},{"text":"A class 1 or 2 discharge that may deteriorate the receiving water body must show the conditions for permitted deterioration under art. 1.7.2.5.4 § 4 of the Water Code are met.","evidenceIds":["e4"]}],"timing":[{"text":"Chronic impact is added when the dewatering lasts longer than six months.","evidenceIds":["e3"]}],"quantities":[{"text":"2,500 m³/d (53.2) and 1,000 m³/d (53.5).","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The Wezertool, the Water Code article and the classification of the discharge were not checked. The thresholds are form requirements for the file, not discharge limits.","LR5 improvement 2026-12-24: the question is limited to discharges classified in rubric 3.8.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"DEPENDS_ON","target":"lk-5ab0ef1b-ca7f-434b-b934-b3ceeb890506","evidenceIds":["e6"],"note":"That record holds the question whether the discharge is classified in rubric 3.8."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds question 15 of addendum R53B, with the flow limits for the Wezertool. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-9357d3ca-2b90-4708-91bf-53b088598a04

- inputSha256: `850eeafa373a49d92ca2460911fc5095d826549433e71d3b6d2a7358ab548f2d`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-76849167ca202f83d6c86e9e (context), flemish-permit-government-decree-2015/p-9f4c4da3c6656edeb33363b6 (cited), flemish-permit-government-decree-2015/p-740e8953309035019e1cdb5e (cited), flemish-permit-government-decree-2015/p-ff03da5f38063fdd9f952554 (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-60fe2b56aaa37f10dac36447 (context), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-ae27f9f84c4f58008ac03cef (cited), flemish-permit-annexes-ministerial-amendment-2025-11-21/p-bc5a3b6907b37eb83303e94a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9357d3ca-2b90-4708-91bf-53b088598a04","kind":"threshold","title":"Omgevingsvergunningsbesluit addendum B25a questions 22-28 (version from 1 December 2025): the form sizes the infiltration facility at a minimum of 33 litres per m² of draining surface Z and a minimum area of 8% of Z (Z divided by 12.5), requires a groundwater-level measurement and at least three infiltration tests when Z exceeds 1000 m² and the facility is deeper than 50 cm, asks for justification of an underground facility, and where infiltration is technically impossible and Z exceeds 1000 m² requires a buffer of at least 43 litres per m² with a maximum discharge of 5 l/s/ha","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Het volume van de infiltratievoorziening bedraagt minimaal 33 liter per m² afwaterende oppervlakte Z, berekend in vraag 21.\nDe oppervlakte van de infiltratievoorziening bedraagt minimaal 8 procent van de afwaterende oppervlakte Z, berekend in vraag 21. Om de minimale oppervlakte te berekenen, deelt u oppervlakte Z door 12,5."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Als de afwaterende oppervlakte Z, berekend in vraag 21, groter dan 1000 vierkante meter is, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Infiltratievoorzieningen worden bovengronds aangelegd, tenzij u gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-740e8953309035019e1cdb5e","versionId":"1534814","versionStart":"2025-12-01","quote":"U moet een buffervoorziening plaatsen waarvan het maximale lozingsdebiet 5 l/s/ha bedraagt van de in rekening te brengen afwaterende oppervlakte Z. Het volume van de buffervoorziening bedraagt minimaal 43 liter per m² afwaterende oppervlakte Z."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-740e8953309035019e1cdb5e","versionId":"1534814","versionStart":"2025-12-01","quote":"U hebt aangegeven dat u om technische redenen geen infiltratievoorziening kunt plaatsen en dat de afwaterende oppervlakte groter dan 1000 m² is."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-9f4c4da3c6656edeb33363b6","versionId":"1534814","versionStart":"2025-12-01","quote":"Als uw voorziening het minimale volume of de minimale oppervlakte, vermeld in vraag 23, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft."},{"id":"e7","sourceId":"flemish-permit-annexes-ministerial-amendment-2025-11-21","passageId":"p-ae27f9f84c4f58008ac03cef","quote":"Op vergunningsaanvragen die zijn ingediend vóór 1 december 2025, zijn de bijlagen bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals van kracht op 30 november 2025, van toepassing."}],"actor":{"text":"Applicant or notifier of acts subject to the Rainwater Regulation 2023 who must provide an infiltration or buffer facility.","evidenceIds":["e1","e5"]},"action":{"text":"Dimensions the infiltration facility (or, where infiltration is technically impossible above 1000 m², the buffer facility) and justifies deviations in an attached document.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"Groundwater-level measurement and at least three infiltration tests when Z > 1000 m² and depth > 50 cm.","evidenceIds":["e2"]},{"text":"Underground construction only with a reasoned demonstration that it is unavoidable.","evidenceIds":["e3"]}],"exceptions":[{"text":"A smaller facility may be proposed with reasons showing sufficient buffer and infiltration capacity.","evidenceIds":["e6"]}],"quantities":[{"text":"Infiltration: at least 33 l/m² of Z and 8% of Z. Buffer: at least 43 l/m² of Z with a maximum discharge of 5 l/s/ha.","evidenceIds":["e1","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 1 December 2025. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The binding sizing rules are arts. 8 and 9 of the Rainwater Regulation 2023, recorded from the regulation itself in lk-67c68819-9177-47c4-a7f1-f42e255d3157, lk-827f6d2e-8ad9-45f7-b71c-033530861c5d and lk-40b5938b-1243-48cf-b897-09b963cab401. The form's figures match them, with two differences. Art. 9 requires the buffer facility where the draining surface is 1000 m² or more ('groter dan of gelijk is aan 1000 vierkante meter'), while the form says larger than 1000 m². And arts. 8 and 9 contain no option of a smaller facility with reasons (form questions 24 and 28); the regulation's own route for deviating is an exception granted by the competent authority on a reasoned request under art. 12. The regulation is the legal instrument where they differ. Art. 8 § 1 also leaves out properties whose cadastral parcels are together smaller than 120 m², which these form questions do not repeat. The draining surface Z is calculated in earlier questions of the form that were not all part of this batch.","A display in Flie could at most reproduce the company's own design figures; it must not compute or claim compliance of a design.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","The binding sizing rules are arts. 8 and 9 of the Rainwater Regulation 2023, which are in another research batch and were only read as context here (they match the form's figures, except that art. 9 requires the buffer facility from a counted surface 'groter dan of gelijk aan 1000 vierkante meter', where the form says 'groter dan 1000 m²'; the article governs). The draining surface Z is calculated in earlier questions of the form that were not all part of this batch."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-01","evidenceIds":["e1","e4","e7"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 that holds addendum B25a. Under Art. 8 of the Ministerial Decree of 21 November 2025, permit applications filed before 1 December 2025 keep the earlier annexes. The sizing rules in Arts. 8 and 9 of the Rainwater Regulation 2023 are older, and the earlier form may have asked the same."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-97593bd2-9af9-49e3-bf11-6beece4b87f2

- inputSha256: `0f77d6486342c4740e7246d8877748f68456c58c5ba33a17bd61815f1c59090c`
- dependencyDigests: `{}`
- passages: flemish-permit-government-decree-2015/p-1e1387f6ab0fb476f20e5e6d (cited), flemish-permit-government-decree-2015/p-bf41269b50a6c999837ff4ac (cited), flemish-permit-government-decree-2015/p-8ceb41955f3238539e2dced1 (context), flemish-permit-government-decree-2015/p-4c1f84f6cbdfd12e5ce64fdd (context), flemish-permit-government-decree-2015/p-9866069a63e559d5b7a456a5 (context), flemish-permit-government-decree-2015/p-ad48a4af4c997e9ac0b3dca8 (cited), flemish-permit-government-decree-2015/p-f502453b0b7e5f00cb55615d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-97593bd2-9af9-49e3-bf11-6beece4b87f2","kind":"obligation","title":"Omgevingsvergunningsbesluit addendum R53B questions 9-10 (version from 3 November 2026): the file for a temporary or permanent dewatering states, where water is returned underground, the minimum flow to be returned and its quality and, where water is put to use, how and for what; an applicant who wants to use the VLAREM II adjustment options on the quality of returned water, on the duty to return water, on useful use of water from parcels with expected groundwater pollution or on the hours in which water may be made available adds the study, evidence or hindrance measures the form names and a Q2 request for adjustment of the sectoral conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Specificeer het debiet dat u minimaal beoogt weer in de ondergrond te brengen, en de kwaliteit van het bemalingswater."},{"id":"e2","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het bemalingswater zal worden teruggebracht en de verwachte kwaliteit van het bemalingswater (gestaafd met analyses), een beschrijving van de omgeving van de retourzone en de verwachte effecten van de retour (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het bemalingswater dat weer in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."},{"id":"e3","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, van titel II van VLAREM met betrekking tot de verplichting om bemalingswater weer in de ondergrond te brengen, moet ook een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden."},{"id":"e4","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot het nuttige gebruik van bemalingswater, afkomstig van percelen waar verontreiniging in het grondwater wordt verwacht, voegt u bewijsstukken toe waaruit blijkt dat de kwaliteit van het bemalingswater geschikt is voor nuttig gebruik."},{"id":"e5","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot de uren waarin het bemalingswater ter beschikking mag worden gesteld, duidt u welke maatregelen genomen worden om de hinder te beperken."},{"id":"e6","sourceId":"flemish-permit-government-decree-2015","passageId":"p-1e1387f6ab0fb476f20e5e6d","versionId":"1552759","versionStart":"2026-11-03","quote":"weer in de ondergrond brengen. Vul vraag 8 en 9 in.\nnuttige aanwending van bemalingswater. Vul vraag 10 in."},{"id":"e7","sourceId":"flemish-permit-government-decree-2015","passageId":"p-ad48a4af4c997e9ac0b3dca8","versionId":"1552759","versionStart":"2026-11-03","quote":"bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;\nbij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;\nbij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;"},{"id":"e8","sourceId":"flemish-permit-government-decree-2015","passageId":"p-bf41269b50a6c999837ff4ac","versionId":"1552759","versionStart":"2026-11-03","quote":"Beschrijf hoe en waarvoor het bemalingswater nuttig aangewend zal worden."}],"actor":{"text":"Applicant or notifier for a temporary (rubric 53.2) or permanent (rubric 53.5) dewatering.","evidenceIds":["e1","e7"]},"action":{"text":"Describes the return of dewatering water underground and its useful use, and adds the required study, evidence and Q2 request when deviating from the VLAREM II sectoral conditions.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Question 9 only where water is returned underground; question 10 only where it is put to use.","evidenceIds":["e6","e8"]},{"text":"Neither question is asked for a test dewatering (rubric 53.1.1°).","evidenceIds":["e7"]},{"text":"Quality deviation for returned water: study with quality of the aquifer and of the water, the surroundings and expected effects, proposed quality norms and, where relevant, an analysis and monitoring protocol.","evidenceIds":["e2"]},{"text":"Useful use of water from parcels with expected groundwater pollution: evidence that the quality is suitable.","evidenceIds":["e4"]},{"text":"Deviation on the hours water may be made available: measures to limit hindrance.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish Government decree of 27 November 2015 implementing the Environmental Permit Decree (Omgevingsvergunningsbesluit, SHA-256 e59bf004…); the quoted text is form text (application or notification form and addenda) included in that consolidation, mechanically labelled by the index, in the version dated from 3 November 2026. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The quoted text is part of an official form and its addenda; it states what an application or notification must contain and summarises other rules. The underlying obligations sit in the Environmental Permit Decree, VLAREM, the notification and exemption decrees and other instruments that were not checked here.","The VLAREM II articles referred to (5.53.6.1.3 §§ 2-3 and 5.53.6.1/1.3 §§ 3-4) are covered by existing propositions from batch P1-090 (for example lk-864c8646-c0df-43cf-a00f-48977a8401b6); this proposition records only what the file must contain to ask for an adjustment.","LR5 improvement 2026-12-24: the two questions are limited to the dewaterings that must answer them, and the quote on the content of the study is extended.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e8"],"note":"Start of the archived Codex Vlaanderen version of annex 2 of the Environmental Permit Government Decree of 27 November 2015 (version 3 November 2026), the form library that holds questions 9 and 10 of addendum R53B. The act that made this version is not archived, so it is not verified whether files lodged earlier keep the old form, and an earlier wording may have applied before. The adjustment options in VLAREM II section 5.53.6.1 have their own start, not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b18e1d86-f289-4f30-8b95-9d74e32902d0

- inputSha256: `31a91b9e330ed0fc67b53b01c95558b522d0448cb440dcefd75ca9d3cbdfbc0a`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-e8e12dbf0bda2ff645617d8f (context), flemish-accessibility-decree-2009/p-cca9febd024cd0b9146580a3 (cited), flemish-accessibility-decree-2009/p-f67cf335b4361c5e0b9d0bb0 (context), flemish-accessibility-decree-2009/p-9d162b7ed3ce5e1a00d48a89 (context), flemish-accessibility-decree-2009/p-1d552d7e5dfd021070cb44ac (cited), flemish-accessibility-decree-2009/p-a28032031a672d5c78ba40eb (context), flemish-accessibility-decree-2009/p-1b34f09dc182689f4435c2bb (context), flemish-accessibility-decree-2009/p-86f1ea86b01b2451b022e817 (cited), flemish-accessibility-decree-2009/p-0ddbd4a04389aa4f9f7d576c (cited), flemish-accessibility-decree-2009/p-3481d8d55ae036164322163a (context), flemish-accessibility-amendment-decree-2011-02-18/p-fff4ed9d8d426eae460b28d5 (context), flemish-accessibility-amendment-decree-2011-02-18/p-6613df5f6094ad8e6e3b44c9 (cited), flemish-accessibility-amendment-decree-2011-02-18/p-2fa02857e1c67dc59951e200 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b18e1d86-f289-4f30-8b95-9d74e32902d0","kind":"threshold","title":"Flemish accessibility regulation, art. 5 (version from 31 March 2011): for multi-family dwellings whose construction after the works has entrance doors to dwelling units on more than two levels and at least six units, the new, rebuilt, renovated or extended common parts, including the public side of each unit's entrance door, must comply; the same applies to rooming houses and student housing with room doors on more than two levels and at least twenty rooms, and to care, welfare, boarding and penal institutions with rooms on more than two levels and at least twenty rooms or units (there including the access doors to each room or unit themselves); units or rooms of physically connected buildings are counted together","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"Artikel 5. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.\nBij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca9febd024cd0b9146580a3","quote":"Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-1d552d7e5dfd021070cb44ac","quote":"Met « gemeenschappelijke delen » wordt o.a. bedoeld : het toegangspad, de gemeenschappelijke inkompartij, de gemeenschappelijke verticale en horizontale circulatiezone, fietsenstallingen, vuilniscontainerruimtes, bewonersparking, maar niet de ruimtes die enkel voor privatief gebruik bedoeld zijn.\nHet aantal niveaus wordt bekomen door het aantal verdiepingen, inclusief het gelijkvloers, op te tellen. Ook ondergrondse verdiepingen, wanneer die begaanbaar zijn of m.a.w. een hoogte hebben van vloer tot plafond van minstens 1,80m, worden in dit kader beschouwd als een « niveau »."},{"id":"e7","sourceId":"flemish-accessibility-decree-2009","passageId":"p-86f1ea86b01b2451b022e817","quote":"§ 1. Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat"},{"id":"e8","sourceId":"flemish-accessibility-decree-2009","passageId":"p-0ddbd4a04389aa4f9f7d576c","quote":"§ 2. Wanneer het vergunningsaanvragen betreft, ingediend voor 1 januari 2013,"},{"id":"e9","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-6613df5f6094ad8e6e3b44c9","versionId":"1168321","versionStart":"2011-03-31","quote":"Artikel 5 van hetzelfde besluit wordt vervangen door wat volgt :"},{"id":"e10","sourceId":"flemish-accessibility-amendment-decree-2011-02-18","passageId":"p-6613df5f6094ad8e6e3b44c9","versionId":"1168321","versionStart":"2011-03-31","quote":"Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat"}],"actor":{"text":"Builders of works on multi-family dwellings, rooming and student houses, and care, welfare, boarding or penal institutions with rooms.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Make the new, rebuilt, renovated or extended common parts comply, including the public side of the access door of each unit or room (for the institutions of the third subparagraph, the access doors to each room or unit).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Multi-family dwellings: entrance doors to units on more than two levels and at least six units after the works.","evidenceIds":["e2","e9","e10"]},{"text":"Rooming houses, student houses and student community houses: room doors on more than two levels and at least twenty rooms after the works.","evidenceIds":["e3"]},{"text":"Care, welfare, boarding and penal institutions with rooms or units: doors on more than two levels and at least twenty rooms or units after the works.","evidenceIds":["e4"]},{"text":"Units or rooms of all buildings forming one physically connected whole are added up, whatever their separate entrances.","evidenceIds":["e5"]},{"text":"For interpretation, the 2009 explanatory report lists common parts (access path, common entrance hall, circulation zones, bicycle storage, refuse rooms, residents' parking) and counts as a level every storey including the ground floor and usable basements with at least 1.80 m clear height.","evidenceIds":["e6"]}],"exceptions":[{"text":"In buildings made of several connected parts, the provisions for upper floors and stairs to other levels apply only to the parts with unit doors on more than two levels.","evidenceIds":["e3"]},{"text":"Historical transition (art. 35/1): for permit applications filed before 1 January 2013, arts. 15, 16 and 18-26 applied only above three levels (six units or twenty rooms).","evidenceIds":["e7","e8"]}],"quantities":[{"text":"More than two levels; at least six units; at least twenty rooms.","evidenceIds":["e2","e3","e4"]}],"limitations":["Package rq-e665a5d557bfbd537394a1ea10086b06 (p-cca9febd…), rq-76326adb9a58a2e102b57bb7e05e13f8 (p-1d552d7e…, explanatory report) and rq-2a37569f944fddc9bee0bd87e459b267 (p-86f1ea86…, p-0ddbd4a0…). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","Six-unit threshold checked: art. 5 as quoted is the text that art. 5 of the decree of 18 February 2011 (`flemish-accessibility-amendment-decree-2011-02-18`) substituted, with 'minstens zes wooneenheden' on more than two levels. The 2011 report explains the dropped term 'groepswoningbouw', the counting of physically connected buildings and the public side of unit doors, but says nothing about the number of units. The 2009 explanatory report (p-1d552d7e…) is itself inconsistent: 'meer dan 6 wooneenheden' in scope, yet only buildings with 'minder dan 6 wooneenheden' excluded. The original 2009 article is not archived. The article in force ('at least six') governs; the report is quoted only for its explanation of common parts and levels.","Art. 20 § 5 exempts these buildings from the stair rules when they have a lift meeting art. 21 (see the stair proposition).","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4

- inputSha256: `0d2898f023d840955ffa20fdc28a0e0c5f9ee5d4e84edb47e708019d0f195399`
- dependencyDigests: `{}`
- passages: flemish-accessibility-decree-2009/p-13acc4fa0b9a3af231293971 (context), flemish-accessibility-decree-2009/p-0135774c09fffb40faac79c2 (cited), flemish-accessibility-decree-2009/p-e6745ddad435b17fcda369a2 (cited), flemish-accessibility-decree-2009/p-96f48b937635a8039808afbf (cited), flemish-accessibility-decree-2009/p-cca873d9b2302e960623a7cc (cited), flemish-accessibility-decree-2009/p-e14621e347e8170be12e31d8 (cited), flemish-accessibility-decree-2009/p-e0092c65c28cb04344da2f0d (cited), flemish-accessibility-decree-2009/p-4e6a34cf6ec23c2011c86144 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4","kind":"threshold","title":"Flemish accessibility regulation, art. 21 (version from 31 March 2011): an installed lift must be in a closed shaft, at least type 2 of EN 81-70, or be a vertical platform lift; a free and level turning space is required in front of the lift access; shaft lifts have automatic doors with at least 90 cm free passage; vertical platform lifts have a platform at least 100 cm wide and 140 cm deep and at least 90 cm free passage over their full length and at the doors","jurisdiction":"BE-VLG","regulatoryIds":["REG-c97f52f6-4ccc-48ef-b8f4-daafaef9bd62"],"evidence":[{"id":"e1","sourceId":"flemish-accessibility-decree-2009","passageId":"p-0135774c09fffb40faac79c2","quote":"Artikel 21. ( 31/03/2011 - ... )"},{"id":"e2","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e6745ddad435b17fcda369a2","quote":"§ 1. Als een lift geïnstalleerd wordt, moet die in een afgesloten koker zitten of moet het om een verticale plateaulift gaan. Liften in een afgesloten koker moeten minstens liften zijn van het type 2 zoals omschreven in de EN 81-70."},{"id":"e3","sourceId":"flemish-accessibility-decree-2009","passageId":"p-96f48b937635a8039808afbf","quote":"§ 2. Voor een lifttoegang moet een vrije en vlakke draairuimte zijn."},{"id":"e4","sourceId":"flemish-accessibility-decree-2009","passageId":"p-cca873d9b2302e960623a7cc","quote":"§ 3. Liften die in een afgesloten koker geplaatst zijn, moeten automatische deuren hebben. De vrije en vlakke doorgangsbreedte van de liftdeur moet minstens 90 cm bedragen."},{"id":"e5","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e14621e347e8170be12e31d8","quote":"§ 4. Bij verticale plateauliften moet het hefplateau minstens 100 cm breed en 140 cm diep zijn."},{"id":"e6","sourceId":"flemish-accessibility-decree-2009","passageId":"p-e0092c65c28cb04344da2f0d","quote":"§ 5. Over de volledige lengte van de plateaulift, alsook ter hoogte van de doorgangen van de deuren, moet een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd worden."}],"actor":{"text":"Builders and lift installers in works within the regulation's scope.","evidenceIds":["e2"]},"action":{"text":"Install only a closed-shaft lift of at least EN 81-70 type 2 or a vertical platform lift, meeting the door, platform and turning-space dimensions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies when a lift is installed (art. 18 may require one for level differences above 18 cm).","evidenceIds":["e2"]}],"quantities":[{"text":"Shaft lift: automatic doors, at least 90 cm free passage; platform lift: platform at least 100 x 140 cm, at least 90 cm free passage over its length and at doors; turning space (150 cm) in front of the lift access.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Package rq-2a113ed10253800b7b2af5af9a3e3205 (p-e6745dda…, p-96f48b93…, p-cca873d9…, p-e14621e3…, p-e0092c65…); context passage p-0135774c… (art. 21 header). Source: Flemish government decree of 5 June 2009 establishing a regional urban-planning regulation on accessibility (gewestelijke stedenbouwkundige verordening toegankelijkheid), Codex Vlaanderen consolidation 'geldt op 07/12/2026' (archived HTML, SHA-256 6c5bf5bd…). The article's own Codex version date is quoted; amendments after the archive date were not checked.","Applies only to works on publicly accessible constructions that need an urban-planning (now environmental) permit or a notification, within the scope of arts. 2 to 10; the regulation's references to the 1999 planning decree and the 'stedenbouwkundige vergunning' have to be read with the current Flemish Spatial Planning Code and Environmental Permit Decree, which were not read. The permitting authority may grant deviations under art. 33.","The EN 81-70 standard is not freely published and was not read; its 'type 2' car dimensions are not stated here. The 2009 explanatory report (p-82980ea0…, read, not cited) says stair platform lifts are not an accepted alternative.","Lift product and safety rules (Lifts Directive, lift safety royal decrees) are separate and were not read.","Flie could hold these figures as a checklist for the office or site supervisor on a Flemish job whose permit imposes the accessibility regulation (art. 11); the permitted plans and permit conditions prevail, and Flie must not declare a building compliant.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions, deadlines or quantities exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-permit-government-decree-2015 p-7d1698d4893cc97fd2612452 (context by lk-1cc7208b-0c66-46c5-bc27-59950387edfb, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e)

```text
Bij diepte put geeft u de diepte van de peilput ten opzichte van het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Bij top van de filter en basis van de filter geeft u de diepte ten opzichte van het maaiveld.
Geef aan of het een nieuwe peilput betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een peilput.
peilputten
naam: naam:
X-coördinaat
Y-coördinaat
diepte put (m)
aantal filters
watervoerende laag (HCOV, per filter)
top van de filter (m) (per filter)
basis van de filter (m) (per filter)
3 17 Als het aanleggen en/of monitoren van peilputten verplicht is vanwege sectorale of bijzondere voorwaarden, geef dan de aanvullende gegevens van de peilputten.
U kunt hiervoor de onderstaande tabel gebruiken.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam gebruikt u dezelfde naam als in vraag 16.
Conform bijlage 5.53.1 van titel II van het VLAREM voegt u een boorverslag en putschema toe als de put al geboord is. De gegevens die hierop te vinden zijn, hoeven niet bijkomend in de tabel te worden opgenomen.
peilputten
naam: naam:
```

### flemish-permit-government-decree-2015 p-cd3b0dc342eb58dc77ccffc2 (cited by lk-1cc7208b-0c66-46c5-bc27-59950387edfb)

```text
nummer op het uitvoeringsplan
(verwachte) datum aanleg
(verwachte) boorfirma
boorverslag ja nee ja nee
putschema ja nee ja nee
18 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?
De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid.
ja. Voeg de volgende documenten bij het formulier:
een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;
een technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven.
nee
Addendum R54 Kunstmatige aanvulling van grondwater
Voeg de gegevens als bijlage R54 bij het formulier, tenzij anders vermeld.
OS 1 Vul de gegevens van de kunstmatige aanvulling van grondwater in.
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM. Als de infiltratie gebeurt in de onverzadigde zone, vult u hier “A000 Onbepaald” in.
Bij benaming put of infiltratievoorziening gebruikt u dezelfde naam als op het uitvoeringsplan.
benaming put of infiltratievoorziening bestaand / nieuw / verandering / (gedeeltelijke) stopzetting watervoe-rende laag (HCOV) maximaal aangevuld debiet (m³/dag) maximaal aangevuld debiet (m³/jaar) diepte put of infiltratievoorziening ten opzichte van het maaiveld (m)
2 Als de kunstmatige aanvulling ingedeeld is in de indelingsrubrieken 54.a) 2° of 54.a) 3° of 54.b), voeg dan als bijlage RH bij het formulier een hydrogeologische studie, zoals beschreven in addendum RH.
3 Beschrijf de kunstmatige aanvulling.
Vermeld daarbij de volgende gegevens:
```

### flemish-permit-government-decree-2015 p-fc63f370024689ea734e31c6 (context by lk-1cc7208b-0c66-46c5-bc27-59950387edfb)

```text
de infiltratietechniek;
de periodes waarin de kunstmatige aanvulling zal plaatsvinden (als dat relevant is);
de herkomst en de kwaliteit van het water dat in de ondergrond zal worden ingebracht;
de apparatuur of middelen voor de meting van de hoeveelheid water die ingebracht is als kunstmatige aanvulling;
het peilputtenmeetnet voor de opvolging van:
- het grondwaterpeil;
- de grondwaterkwaliteit;
- de invloed op de bovengrondse eigendommen.
Voeg ter verduidelijking een plan toe van het peilputtenmeetnet.
4 Beschrijf de potentiële effecten van de kunstmatige aanvulling van grondwater op het watersysteem, en de maatregelen die genomen worden om de impact te beperken.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.54.4, §1, van titel II van VLAREM met betrekking tot de kwaliteit van het in de ondergrond gebrachte water, voegt u een studie toe waarin de effecten van het in de ondergrond gebrachte water op de omgeving beschreven worden. De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het water zal worden teruggebracht en de verwachte kwaliteit van het water dat in de ondergrond zal worden gebracht (gestaafd met analyses), een beschrijving van de omgeving van de aanvulzone en de verwachte effecten van de aanvulling (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het water dat in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol, voor zover dat afwijkt van de sectorale voorwaarden. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag gevoegd worden.
Addendum R55 Boringen
Voeg de gegevens als bijlage R55 bij het formulier.
OS3 1 Vul de gegevens van de boringen in.
Als er op verschillende dieptes wordt geboord, vult u voor elke diepte een andere kolom in. De eenheid van de diepte is meter onder het maaiveld.
Geef aan of het een nieuwe boring betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een boring.
boringen
diepte (m)
aantal
nummer(s) op uitvoeringsplan
```

### flemish-permit-government-decree-2015 p-a45a7b0b7bebea39aa2e4355 (context by lk-1cc7208b-0c66-46c5-bc27-59950387edfb)

```text
nee. Ga naar vraag 12.
11 Verklaar dat de grondwaterwinning verenigbaar is met de bestemmingsvoorschriften.
OS3
12 Als het aanleggen en/of monitoren van peilputten verplicht is vanwege sectorale of bijzondere voorwaarden, vul dan de basisgegevens van de peilputten in.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Druk de coördinaten uit in Lambertcoördinaten.
Bij diepte put geeft u de diepte van de peilput ten opzichte van het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Bij top van de filter en basis van de filter geeft u de diepte ten opzichte van het maaiveld.
Geef aan of het een nieuwe peilput betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een peilput.
peilputten
naam: naam:
X-coördinaat
Y-coördinaat
diepte put (m)
aantal filters
watervoerende laag (HCOV, per filter)
top van de filter (m) (per filter)
basis van de filter (m) (per filter)
3 13 Als het aanleggen en/of monitoren van peilputten verplicht is vanwege sectorale of bijzondere voorwaarden, geef dan de aanvullende gegevens van de peilputten.
```

### flemish-permit-government-decree-2015 p-9866069a63e559d5b7a456a5 (cited by lk-1cc7208b-0c66-46c5-bc27-59950387edfb, lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2)

```text
U kunt hiervoor de onderstaande tabel gebruiken.
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam gebruikt u dezelfde naam als in vraag 12.
Conform bijlage 5.53.1 van titel II van het VLAREM voegt u een boorverslag en putschema toe als de put al geboord is. De gegevens die hierop te vinden zijn, hoeven niet bijkomend in de tabel te worden opgenomen.
peilputten
naam: naam:
nummer op het uitvoeringsplan
(verwachte) datum aanleg
(verwachte) boorfirma
boorverslag ja nee ja nee
putschema ja nee ja nee
3 14 Voeg bij het formulier de resultaten van de debiet-, peil- en temperatuursmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere vergunningsvoorwaarden van de bestaande vergunning, of ter uitvoering van artikel 5.53.6.2.9 en artikel 5.53.6.4.5 van titel II van het VLAREM, voor zover van toepassing. De resultaten worden toegevoegd in overzichtelijke tabellen en grafieken. U hoeft deze bijlage alleen toe te voegen als die resultaten niet gerapporteerd zijn via het IMJV.
15 Heeft de aanvraag betrekking op de winning van grondwater die behoort tot een grondwaterwinningseenheid met een totale capaciteit, inclusief de geplande grondwaterwinning, van meer dan 2500 m³ per dag of van meer dan 500.000 m³ per jaar?
De bemaling voor het verwezenlijken van werken of de aanleg van nutsvoorzieningen, of een proefbemaling, hoeft niet meegeteld te worden in de totale capaciteit. Een drainering behoort niet tot de grondwaterwinningseenheid.
ja. Voeg de volgende documenten bij het formulier:
een hydrogeologische studie. Voeg die studie toe als bijlage RH, zoals beschreven in addendum RH;
een technisch rapport waarin het effect, met inbegrip van de gevolgen op de natuur en het natuurlijk milieu, van de geplande grondwaterwinning op de openbare en private bovengrondse eigendommen is bestudeerd en omschreven.
nee
```

### flemish-permit-government-decree-2015 p-ad48a4af4c997e9ac0b3dca8 (cited by lk-1cc7208b-0c66-46c5-bc27-59950387edfb, lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2)

```text
Addendum R53B Bemalingen
Voeg de gegevens als bijlage R53B bij het formulier.
U moet de volgende vragen beantwoorden:
bij een proefbemaling (indelingsrubriek 53.1.1°): vraag 1, 2, 4, 5, 11, 12 en 13;
bij een tijdelijke bemaling (indelingsrubriek 53.2): vraag 1, en 4 tot en met 13;
bij een permanente bemaling (indelingsrubriek 53.5): vraag 3 tot en met 13, en 16 tot en met 18;
bij een lozing van bemalingswater (indelingsrubriek 3.8): vraag 14 tot en met 15.
OS3 1 Vul de gegevens van de proef- en tijdelijke bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u spanningsbemaling of ander type bemaling.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
De maximale verlaging van het grondwaterpeil wordt gedefinieerd als de verlaging van het grondwaterpeil om de beoogde werkzaamheden te kunnen uitvoeren, vastgelegd op 0,5 meter onder het beoogde uitgravingspeil van de bouwput of -sleuf. U geeft die weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de indelingsrubrieken 53.1.1°, 53.2 en 53.11.1° vult u een nettodebiet in, voor de indelingsrubriek 53.11.2° vult u bijkomend een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
```

### flemish-permit-government-decree-2015 p-1e1387f6ab0fb476f20e5e6d (cited by lk-2f057a14-ad03-4f80-b323-e5e89264c686, lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2)

```text
weer in de ondergrond brengen. Vul vraag 8 en 9 in.
nuttige aanwending van bemalingswater. Vul vraag 10 in.
lozing in oppervlaktewater of in een kunstmatige afvoerweg voor hemelwater. Vul vraag 11 en 12 in.
lozing in de openbare riolering. Vul vraag 11, 12 en 13 in.
OS3
8 Vul de gegevens in over de plaats waar het bemalingswater weer in de ondergrond wordt gebracht.
Vul een nieuwe kolom in per plaats.
Bij naam mag u een vrij te kiezen naam invullen.
Bij locatie beschrijft u de plaats waar het bemalingswater weer in de ondergrond wordt gebracht.
Bij type vermeldt u retourput, infiltratie of ander type van weer in de ondergrond brengen.
Bij maximale diepte geeft u het diepste punt op van de plaats waar het bemalingswater weer in de ondergrond wordt gebracht ten opzichte van het maaiveld.
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Geef aan of het een nieuwe plaats betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een plaats.
plaats waar het bemalingswater weer in de ondergrond wordt gebracht
naam: naam: naam: naam:
locatie
type
maximale diepte (m)
watervoerende laag (HCOV)
3
```

### flemish-permit-government-decree-2015 p-bf41269b50a6c999837ff4ac (cited by lk-2f057a14-ad03-4f80-b323-e5e89264c686, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2)

```text
9 Geef een beschrijving van het weer in de ondergrond brengen van bemalingswater.
Specificeer het debiet dat u minimaal beoogt weer in de ondergrond te brengen, en de kwaliteit van het bemalingswater. Geef, als dat relevant is, een beschrijving van de zuiveringsinstallatie en vermeld het verwijderingsrendement als dat bekend is.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, of van artikel 5.53.6.1/1.3, §3, van titel II van VLAREM met betrekking tot de kwaliteit van het weer in de ondergrond gebrachte bemalingswater, voegt u een studie toe waarin de effecten van het weer in de ondergrond gebrachte bemalingswater op de omgeving beschreven worden. De studie bevat minstens de volgende gegevens: de kwaliteit van de watervoerende laag waarin het bemalingswater zal worden teruggebracht en de verwachte kwaliteit van het bemalingswater (gestaafd met analyses), een beschrijving van de omgeving van de retourzone en de verwachte effecten van de retour (kwaliteitsverandering van het ontvangende grondwater). De studie bevat een voorstel van kwaliteitsnormen waaraan het bemalingswater dat weer in de ondergrond wordt gebracht, moet voldoen, en, als dat relevant is, een analyse- en monitoringsprotocol. Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §2, van titel II van VLAREM met betrekking tot de verplichting om bemalingswater weer in de ondergrond te brengen, moet ook een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
3
10 Beschrijf hoe en waarvoor het bemalingswater nuttig aangewend zal worden.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot het nuttige gebruik van bemalingswater, afkomstig van percelen waar verontreiniging in het grondwater wordt verwacht, voegt u bewijsstukken toe waaruit blijkt dat de kwaliteit van het bemalingswater geschikt is voor nuttig gebruik.
Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §3, of van artikel 5.53.6.1/1.3, §4, van titel II van VLAREM met betrekking tot de uren waarin het bemalingswater ter beschikking mag worden gesteld, duidt u welke maatregelen genomen worden om de hinder te beperken.
Aanvullend moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
OS3 11 Is de lozing van bemalingswater ingedeeld in de indelingsrubriek 3.8?
ja. Duid bij de eerste vraag het vierde hokje ‘bij een lozing van bemalingswater (indelingsrubriek 3.8)’ aan en ga vervolgens naar vraag 16 in geval van een permanente bemaling.
nee. Vul vraag 12 in en ga vervolgens naar vraag 16 in geval van een permanente bemaling.
3
12 Geef aan waarom de lozing van bemalingswater niet ingedeeld is in indelingsrubriek 3.8.
In alle vermelde mogelijkheden mag het bemalingswater eerst behandeld worden in een afvalwaterzuiveringsinstallatie.
De vermelde mogelijkheden zijn de uitzonderingen, zoals opgenomen in de rubriek 3.8 van bijlage 1 van titel II van het VLAREM.
Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM.
Het bemalingswater bevat geen gevaarlijke stoffen als vermeld in bijlage 2C van titel II van het VLAREM in concentraties die hoger zijn dan tien keer de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM, en het lozingsdebiet is maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden.
Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling duurt maximaal zes maanden.
Het bemalingswater is geen potentieel verontreinigd bemalingswater, het wordt geloosd met een debiet van maximaal 1000 m³ per dag, en de bemaling is nodig voor de aanleg van lijninfrastructuur met openbaar karakter.
```

### flemish-permit-government-decree-2015 p-8ceb41955f3238539e2dced1 (context by lk-2f057a14-ad03-4f80-b323-e5e89264c686, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2)

```text
Motiveer bijkomend.
Voeg bijvoorbeeld analyseresultaten toe als die beschikbaar zijn. Geef een beschrijving van de lozing. Verduidelijk hier bijvoorbeeld waarin het bemalingswater geloosd wordt (welke openbare riolering, kunstmatige afvoerweg hemelwater, oppervlaktewater …). Gebruik dezelfde namen die u bij het overzicht van de bemalingseenheden hebt ingevuld.
Geef daarbij ook een beschrijving van de eventuele zuiveringsinstallatie als die al bekend is.
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter, te rekenen vanaf de locatie waar de bemalingspomp staat. Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §5, van titel II van VLAREM, moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
O3 13 Als u voor de lozing van bemalingswater over een saneringscontract met Aquafin beschikt, geef dan het referentienummer op (zie punt 8. Kennisgeving van het contract).
OS3
14 Geef een overzicht van de lozingspunten.
Vul een nieuwe kolom in per lozingspunt.
Bij naam mag u een vrij te kiezen naam invullen.
Druk de coördinaten uit in Lambertcoördinaten.
Bij medium waarin geloosd wordt vermeldt u oppervlaktewater, kunstmatige afvoerweg voor hemelwater, het gedeelte van de gescheiden riolering dat bestemd is voor de afvoer van hemelwater, openbare riolering of andere.
Bij benaming riolering/oppervlaktewater vermeldt u naargelang het geval de straat waar de riolering zich bevindt, of de naam van het oppervlaktewater.
Geef aan of het een nieuw lozingspunt betreft, een bestaand waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een lozingspunt.
lozingspunten
naam: naam: naam: naam:
X-coördinaat
Y-coördinaat
medium waarin wordt geloosd
benaming riolering/waterloop
aangevraagd maximaal dagdebiet (m³/dag)
```

### flemish-permit-government-decree-2015 p-f502453b0b7e5f00cb55615d (cited by lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2)

```text
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
termijn (aantal dagen)
indelingsrubriek
ook ingedeeld in 53.11
3
2 Geef aan wat er met het onttrokken grondwater, afkomstig van de proefbemaling (indelingsrubriek 53.1.1°), gebeurt.
weer in de ondergrond brengen
nuttig gebruik
lozing in oppervlaktewater of kunstmatige afvoerweg voor hemelwater. Ga naar vraag 11.
lozing in openbare riolering. Ga naar vraag 11.
Motiveer de bovenstaande keuze.
Bespreek de noodzaak van de proefbemaling, en welke parameters u zult onderzoeken.
OS3 3 Vul de gegevens van de permanente bemaling in.
Vul een nieuwe kolom in per bemalingseenheid. Een bemalingseenheid bestaat uit bemalingsinstallaties van hetzelfde type die uit dezelfde watervoerende laag grondwater onttrekken en die in dezelfde rubriek ingedeeld zijn. Voor bemalingsinstallaties van hetzelfde type moeten dus meerdere kolommen ingevuld worden, als ze bijvoorbeeld grondwater oppompen uit een andere watervoerende laag. De contour van de bemalingseenheid moet de zone omvatten waarbinnen de bemalingsfilters, bemalingsputten of drains zich bevinden, en moet binnen de contour van de IIOA gelegen zijn.
Bij naam mag u een vrij te kiezen naam invullen.
Bij type vermeldt u verbuisde boorput, niet-verbuisde boorput, filterput, batterij, ringput/steenput, drainagebuis of ander type.
Bij maximale diepte bemalingseenheid geeft u het diepste punt op van de bemalingseenheid ten opzichte van het maaiveld.
```

### flemish-permit-government-decree-2015 p-5a19a08ff843ac755c309566 (context by lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc)

```text
De maximale verlaging van het grondwaterpeil is de beoogde verlaging van het grondwaterpeil. Bij verpomping vanuit een verzamelput vult u hier het afslagpeil van de pomp in. Die geeft u weer in meter onder het maaiveld.
Bij watervoerende laag (HCOV) gebruikt u de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de rubrieken 53.5.1°, 53.5.3° en 53.11.1° vult u een nettodebiet in, voor de rubrieken 53.5.2° en 53.11.2° vult u een brutodebiet in. Het nettodebiet is het volume opgepompt grond- of bemalingswater, verminderd met het volume grond- of bemalingswater dat in dezelfde watervoerende laag wordt teruggebracht als waaruit het is opgepompt, per tijdseenheid.
Geef aan of het een nieuwe bemalingseenheid betreft, een bestaande waar niets aan veranderd wordt, een verandering, of een (gedeeltelijke) stopzetting van een bemalingseenheid.
bemalingseenheden
naam: naam: naam: naam:
type
maximale diepte bemalingseenheid (m)
maximale verlaging van het grondwaterpeil (m)
watervoerende laag (HCOV)
maximaal netto dagdebiet (m³/dag)
maximaal bruto dagdebiet (m³/dag)
indelingsrubriek
ook ingedeeld in 53.11
OS3 4 Definieerde u meerdere bemalingseenheden?
ja. Ga naar vraag 5.
nee. Ga naar vraag 6.
OS3
5 Vul de maximale bemalingsdebieten in per watervoerende laag (HCOV).
Gebruik een kolom per watervoerende laag én per indelingsrubriek.
```

### flemish-permit-government-decree-2015 p-4c1f84f6cbdfd12e5ce64fdd (cited by lk-3459d0d1-d124-4857-805d-04dd4a606238, lk-7acab53e-2b8d-4824-9529-89c8ae6429cc, lk-97593bd2-9af9-49e3-bf11-6beece4b87f2)

```text
Gebruik voor de HCOV-code de codering die is opgenomen in bijlage 2bis bij titel II van het VLAREM.
Voor de rubrieken 53.1.1°, 53.2, 53.5.1°, 53.5.3° en 53.11.1° vult u een nettodebiet in, voor de rubrieken 53.5.2° en 53.11.2° vult u een brutodebiet in. Het jaardebiet is het debiet per kalenderjaar, behalve voor de rubrieken 53.1.1° en 53.2. Bij de rubrieken 53.1.1° en 53.2 gebruikt u het volume per IIOA.
watervoerende lagen
HCOV: HCOV: HCOV: HCOV:
indelingsrubriek
maximaal dagdebiet m³/dag m³/dag m³/dag m³/dag
maximaal jaardebiet (permanente bemalingen) m³/jaar m³/jaar m³/jaar m³/jaar
maximaal volume per IIOA (proef- en tijdelijke bemalingen) m³ m³ m³ m³
3
6 Geef een beschrijving van de bemaling.
Pas de bemalingscascade toe en beschrijf ze. Beschrijf de maatregelen, met inbegrip van de beste beschikbare technieken, die worden ingezet om de effecten op de omgeving te voorkomen of te beperken. Baseer u hiervoor in voorkomend geval op de resultaten van de debiet-, peilmetingen en kwaliteitsanalyses, uitgevoerd conform de bijzondere en sectorale vergunningsvoorwaarden van de bestaande vergunning.
Onderbouw het aangevraagde debiet en de aangevraagde maximale verlaging van het grondwaterpeil en geef aan op welke wijze die werden berekend. Geef aan wat er met de bemaling wordt beoogd en gedurende welke periode de bemaling wordt uitgevoerd. De onderbouwing van het gevraagde debiet en de verlaging van het grondwaterpeil bevat minstens de berekeningswijze.
Bepaal het zettingsrisico. Het zettingsrisico wordt bepaald op basis van de berekende invloedstraal en de aanwezigheid van zettingsgevoelige gronden, constructies … binnen de invloedstraal. Als een zettingsrisico bestaat, moet een berekening toegevoegd worden.
Bevinden er zich binnen de invloedstraal verdrogingsgevoelige elementen? Bepaal de verwachte verlaging van het grondwaterpeil ter plaatse.
Gebeurt de bemaling in (mogelijk) verzilt gebied? Bepaal het risico op verstoring van het contactvlak tussen zoet en zout grondwater.
Geef aan of de bemalingsfilters of onttrekkingspunten hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel waar verontreiniging in het grondwater verwacht kan worden (zie artikel 5.53.6.1.6 van titel II van het VLAREM).
Bepaal het effect van de bemaling op de bekende bodemverontreinigingen binnen de invloedstraal.
Elke berekening vermeldt de gebruikte formule, aannames en variabele parameters. Als een bemalingsnota of rekennota is opgemaakt, moet die toegevoegd worden.
OS3 7 Wat gebeurt er met het bemalingswater?
U kunt een of meer hokjes aankruisen.
```

### flemish-permit-government-decree-2015 p-1f971b702be55614b33177a4 (cited by lk-8141dc2e-5450-4b7b-8cd9-d7a557e5002e)

```text
3 15 Geef een beschrijving van de lozing.
Bespreek de effecten van de lozing op het ontvangende oppervlaktewater/riolering.
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag niet geloosd worden in de openbare riolering als via openbaar domein een kunstmatige afvoer voor hemelwater of oppervlaktewater bereikt kan worden door een leiding van maximaal 200 meter, te rekenen vanaf de locatie waar de bemalingspomp staat. Als u wilt gebruikmaken van de bijstellingsmogelijkheid van artikel 5.53.6.1.3, §5, van titel II van VLAREM, moet een verzoek tot bijstelling van de sectorale voorwaarden als bijlage Q2 bij deze aanvraag of melding gevoegd worden.
Vermeld de karakteristieken van het geloosde bemalingswater per lozingspunt. Baseer u daarvoor op analyses, als die bekend zijn, en op het vooronderzoek. Geef, indien relevant, een beschrijving van de zuiveringsinstallatie en vermeld, indien bekend, het verwijderingsrendement.
Gebruik dezelfde namen als in vraag 14.
Vermeld minstens de te verwachten concentraties aan gevaarlijke stoffen van bijlage 2C bij titel II van het VLAREM die worden geloosd, in concentraties die hoger zijn dan de toetsingswaarden, vermeld in artikel 4.2.9.1, §3, 4°, van titel II van het VLAREM. Als er geen indelingscriteria gelden voor een gevaarlijke stof, wordt die gevaarlijke stof vermeld als ze relevant is voor het geloosde bemalingswater.
Als er bijzondere lozingsvoorwaarden noodzakelijk zijn, moet een verzoek tot bijstelling van de bijzondere milieuvoorwaarden als bijlage Q bij deze aanvraag gevoegd worden. Bereken de acute impact (toetsing MAC-MKN) op het oppervlaktewater met de Wezertool in de volgende gevallen:
- bij lozingen van bemalingswater afkomstig van bemalingen ingedeeld in de rubriek 53.2 met een maximaal debiet van meer dan 2.500 m³/d;
- bij klasse 1 of klasse 2 lozingen van bemalingswater afkomstig van bemalingen ingedeeld in de rubriek 53.5 met een maximaal debiet van meer dan 1000 m3/d.
Als in bovenstaande gevallen de bemaling langer dan 6 maanden duurt, wordt bijkomend ook de chronische impact (toetsing jaargemiddelde norm – JG-MKN) berekend met de Wezertool.
Als u een impactbeoordeling voor de lozing van het bemalingswater hebt uitgevoerd, voegt u de volgende documenten toe:
- het resultaat van de ingevulde rekentool (zowel Excel- als pdf-bestand) https://vmm.vlaanderen.be/diensten-producten/impactbeoordeling-bedrijfsafvalwater. Bij afwijking tussen de twee documenten geldt de pdf;
- het databankrapport stroomopwaartse concentratie;
- het databankrapport evaluatie halen doelstellingen einde waterlichaam indien van toepassing.
Bij de directe of indirecte lozing van bemalingswater, ingedeeld in klasse 1 of 2, die kan resulteren in een achteruitgang van de toestand van het ontvangende oppervlaktewaterlichaam, wordt aangetoond dat voldaan wordt aan de voorwaarden voor een toegestane achteruitgang van de toestand van het ontvangende oppervlaktewaterlichaam volgens artikel 1.7.2.5.4, §4, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 (waterwetboek). Voor meer info wordt verwezen naar de handleiding - Handelingskader voor de directe of indirecte lozing van bemalingswater in oppervlaktewater https://omgeving.vlaanderen.be/nl/lozen-van-bemalingswater-vlarem-ii-rubriek-38
OS3 16 Als het aanleggen en/of monitoren van peilputten verplicht is vanwege sectorale of bijzondere voorwaarden, vul dan de basisgegevens van de peilputten in.
U hoeft deze gegevens niet in te vullen voor de peilput(ten) die alleen gebruikt worden voor de sturing van de bemalingspompen (overeenkomstig artikel 5.53.6.1/1.2 van titel II van het VLAREM).
Als er verschillende peilputten zijn, gebruikt u een kolom per peilput.
Bij naam mag u een vrij te kiezen naam invullen.
Druk de coördinaten uit in Lambertcoördinaten.
```

### flemish-permit-government-decree-2015 p-76849167ca202f83d6c86e9e (context by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Oppervlakte T is drie keer oppervlakte QU als oppervlakte R kleiner is dan of gelijk is aan oppervlakte S.
m². Dat is oppervlakte T.
19 Wat is de som van oppervlakte GN, QN en T, vermeld in vraag 16 en 18?
m². Dat is oppervlakte X.
20 Betreft het een project met nieuwe of opnieuw aan te leggen publiek toegankelijke wegen, waarvoor geen verkavelingsaanvraag ingediend hoeft te worden?
ja. Als het een project met nieuwe of opnieuw aan te leggen publiek toegankelijke wegen betreft, vermeerder dan de afwaterende oppervlakte X met 80 vierkante meter per bebouwbaar perceel binnen het project of per bebouwbaar perceel dat grenst aan het openbaar domein.
Oppervlakte Y is de som van (het aantal bebouwbare percelen maal 80 m²) en oppervlakte X.
aantal bebouwbare percelen
m². Dat is oppervlakte Y.
nee. Oppervlakte X is gelijk aan oppervlakte Y.
21 Voorziet u in een grotere hemelwaterput dan vereist is door de verordening en in een groter gebruik van het hemelwater in de hemelwaterput dan normaal?
ja. De in rekening te brengen afwaterende oppervlakte Y (voor de bepaling van de afmetingen van de infiltratie- of buffervoorziening) wordt volgens u verminderd naar m². Dat is oppervlakte Z. Neem de motivering daarvoor op in een document dat u bij dit formulier voegt.
nee. Oppervlakte Z is gelijk aan oppervlakte Y.
```

### flemish-permit-government-decree-2015 p-9f4c4da3c6656edeb33363b6 (cited by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Afmetingen van de infiltratie- en buffervoorziening
22 Kunt u om technische redenen geen infiltratievoorziening plaatsen?
ja. Licht die technische redenen toe in een document dat u bij dit formulier voegt. Als de afwaterende oppervlakte Z groter is dan 1000 m², gaat u naar vraag 27. Anders gaat u naar opmerking 29.
nee. Ga naar vraag 23.
23 Hoeveel bedragen volgens de verordening het minimale buffervolume en de minimale oppervlakte van de infiltratievoorziening?
Het volume van de infiltratievoorziening bedraagt minimaal 33 liter per m² afwaterende oppervlakte Z, berekend in vraag 21.
De oppervlakte van de infiltratievoorziening bedraagt minimaal 8 procent van de afwaterende oppervlakte Z, berekend in vraag 21. Om de minimale oppervlakte te berekenen, deelt u oppervlakte Z door 12,5.
liter
m²
24 Hoeveel bedragen het buffervolume en de oppervlakte van de infiltratievoorziening die u gaat plaatsen?
Het buffervolume en de infiltratieoppervlakte van de infiltratievoorziening worden bepaald tussen de laagst gelegen afvoer en de gemiddelde hoogste grondwaterstand of de bodem van de infiltratievoorziening als die zich boven de gemiddelde hoogste grondwaterstand bevindt. Tot op een diepte van 50 centimeter wordt geacht dat de bodem boven de gemiddelde hoogste grondwaterstand gelegen is, tenzij uit metingen blijkt dat dit anders is.
Als uw voorziening het minimale volume of de minimale oppervlakte, vermeld in vraag 23, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffer- en infiltratiecapaciteit heeft. Neem die motivering op in een document dat u bij dit formulier voegt.
liter
m²
25 Hoeveel bedraagt de diepte van de infiltratievoorziening die u gaat plaatsen?
Als de afwaterende oppervlakte Z, berekend in vraag 21, groter dan 1000 vierkante meter is, en de infiltratievoorziening dieper dan 50 centimeter is, wordt in de vergunningsaanvraag aan de hand van een grondwaterpeilmeting en minstens drie infiltratieproeven aangetoond dat de wijze van aanleg verantwoord is.
Neem de metingen op in een document dat u bij dit formulier voegt.
centimeter
26 Wordt de infiltratievoorziening bovengronds aangelegd?
Infiltratievoorzieningen worden bovengronds aangelegd, tenzij u gemotiveerd aantoont dat de ondergrondse aanleg onvermijdbaar is.
```

### flemish-permit-government-decree-2015 p-740e8953309035019e1cdb5e (cited by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
ja. Ga naar opmerking 29.
nee. Neem de motivering op in een document dat u bij dit formulier voegt. Ga naar opmerking 29.
27 Hoeveel bedragen volgens de verordening het maximale lozingsdebiet en het minimale volume van de buffervoorziening?
U hebt aangegeven dat u om technische redenen geen infiltratievoorziening kunt plaatsen en dat de afwaterende oppervlakte groter dan 1000 m² is. U moet een buffervoorziening plaatsen waarvan het maximale lozingsdebiet 5 l/s/ha bedraagt van de in rekening te brengen afwaterende oppervlakte Z. Het volume van de buffervoorziening bedraagt minimaal 43 liter per m² afwaterende oppervlakte Z.
maximaal lozingsdebiet liter/seconde
minimaal volume liter
28 Hoeveel bedraagt het volume van de buffervoorziening die u gaat plaatsen?
Als uw voorziening het minimale buffervolume, vermeld in vraag 27, niet bereikt, toont u gemotiveerd aan dat de oplossing die u voorstelt, een afdoende buffercapaciteit heeft. Neem die motivering op in een document dat u bij dit formulier voegt.
liter
29 Opmerking over collectieve voorzieningen
Als u, met toepassing van artikel 11 van de gewestelijke Hemelwaterverordening, ervoor kiest om aan de verplichtingen gedeeltelijk of volledig collectief te voldoen, moet u dat afdoende aantonen. Motiveer in een apart document welke oppervlakten al zijn aangesloten op de collectieve voorziening om te garanderen dat er nog voldoende ruimte beschikbaar is. Op basis van de voormelde oplijsting wordt gegarandeerd dat de totale afstroming nog altijd in overeenstemming is met de normen, vermeld in artikel 7, 8 en 9 van de verordening.
```

### flemish-permit-government-decree-2015 p-ff03da5f38063fdd9f952554 (context by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Uitzonderingen op de verplichtingen van de verordening
30 Vraagt u een uitzondering op de verplichtingen van de verordening?
Op uw gemotiveerd verzoek kan de bevoegde overheid bij de beoordeling van een omgevingsvergunningsaanvraag uitzonderingen toestaan op de verplichtingen van de verordening als dat om specifieke redenen met betrekking tot de mogelijkheden van gebruik, wettelijke voorschriften of plaatselijke terreinkenmerken verantwoord of noodzakelijk is. De bevoegde overheid houdt daarbij rekening met de wettelijke bepalingen rond de watertoets.
ja. Neem de motivering waarom u een uitzondering aanvraagt, op in een document dat u bij dit formulier voegt.
nee
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-60fe2b56aaa37f10dac36447 (context by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Artikel 7. ( 01/12/2025 - ... )
Bijlage 20 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 10 februari 2017 en het laatst gewijzigd bij het ministerieel besluit van 30 september 2024, wordt vervangen door bijlage 6, die bij dit besluit is gevoegd.
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-ae27f9f84c4f58008ac03cef (cited by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Artikel 8. ( 01/12/2025 - ... )
Op vergunningsaanvragen die zijn ingediend vóór 1 december 2025, zijn de bijlagen bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, zoals van kracht op 30 november 2025, van toepassing.
```

### flemish-permit-annexes-ministerial-amendment-2025-11-21 p-bc5a3b6907b37eb83303e94a (context by lk-9357d3ca-2b90-4708-91bf-53b088598a04)

```text
Artikel 9. ( 01/12/2025 - ... )
Dit besluit treedt in werking op 1 december 2025.
BIJLAGE 1 ( 01/12/2025 - ... )
Vervanging van bijlage 1 bij het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning
Aanvraag van een omgevingsvergunning voor:
- stedenbouwkundige handelingen
- de exploitatie van een ingedeelde inrichting of activiteit
- kleinhandelsactiviteiten
- vegetatiewijzigingen
OV-01-20251201
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
Waarvoor dient dit formulier?
Met dit formulier kunt u een vergunning aanvragen voor de uitvoering van stedenbouwkundige handelingen, voor kleinhandelsactiviteiten of voor vegetatiewijzigingen.
Bij de exploitatie van een ingedeelde inrichting of activiteit van klasse 1 of 2 kunt u met dit formulier een vergunning aanvragen voor:
de exploitatie van een nieuwe ingedeelde inrichting of activiteit;
de hernieuwing van een vergunning voor de exploitatie van een bestaande ingedeelde inrichting of activiteit;
een verandering van de exploitatie van een ingedeelde inrichting of activiteit;
de exploitatie van een uitsluitend tijdelijk ingedeelde inrichting of activiteit;
de exploitatie van een ingedeelde inrichting of activiteit die vergunningsplichtig is geworden door een aanvulling of wijziging van de indelingslijst.
U kunt met dit formulier ook een vergunning aanvragen voor:
```

### flemish-accessibility-decree-2009 p-e8e12dbf0bda2ff645617d8f (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
§ 3. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen meer dan tien accommodaties beschikbaar zijn, moet minstens vier procent van elke accommodatievorm waaraan handelingen worden uitgevoerd, met een minimum van één, berekend op het totaal aantal accommodaties van die vorm na de handelingen, eveneens voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32.
Als het totale aantal nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van een bepaalde vorm minder bedraagt dan vier procent van het totale aantal accommodaties van die vorm na de handelingen, beperkt deze verplichting zich tot de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden accommodaties van die bepaalde vorm, in die zin dat de genoemde accommodaties alle moeten voldoen aan de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32.
```

### flemish-accessibility-decree-2009 p-cca9febd024cd0b9146580a3 (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 5. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 5.
Inhoud
Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid. »
Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden.
```

### flemish-accessibility-decree-2009 p-f67cf335b4361c5e0b9d0bb0 (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 6. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 6.
Inhoud
In afwijking van artikelen 3 tot en met 5 en met toepassing van artikelen 33 en 34, § 1, is, bij handelingen aan een publiek toegankelijke verbruiksruimte, namelijk een vertrek of een deel ervan dat bestemd is voor het verbruik van drank of voedsel, die zich over verschillende niveaus uitstrekt, dit besluit alleen van toepassing op de verbruiksruimte op één niveau, op voorwaarde dat op dat niveau dezelfde functies aangeboden worden als op de andere niveaus, zelfs als de totale voor het publiek toegankelijke oppervlakte groter is dan 400 m2.
```

### flemish-accessibility-decree-2009 p-9d162b7ed3ce5e1a00d48a89 (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 4
Gebouwen, bestemd voor toerisme of verblijfsaccommodaties :
1) bij dergelijke gebouwen met - na de werken, die vallen onder artikel 2, § 1 - meer dan 10 accommodaties (De term 'accommodatie' doelt binnen dit besluit op elk onderdeel van de verblijfsaccomodatie dat als aparte eenheid voor tijdelijk verblijf wordt verhuurd. Deze term wordt gehanteerd omdat bv. het gebruik van 'kamer' te beperkend zou zijn. Met accommodatie worden immers zowel kamers (eenpersoonskamers, tweepersoonskamers, ... ), slaapzalen, bungalows, chalets, vakantiestudio's als trekkershutten - niet limitatieve lijst - bedoeld), ongeacht het aantal toeristen dat er gelijktijdig kan verblijven
* krachtens artikel 4 § 1 : alle gemeenschappelijke delen, op het gelijkvloers of op de verdiepingen en met inbegrip van de toegangsdeuren tot elke accommodatie, die nieuw zijn of waaraan werken gebeuren, moeten voldoen aan dit besluit;
* krachtens artikel 4 § 3 : daarenboven moet minstens 4 % van elke accommodatievorm (zoals suites, kamers met sanitair, kamers zonder sanitair, ... ) waar werken aan gebeuren, met een minimum van 1 voldoen aan de normen m.b.t. toegangen en deuropeningen (artikels 22 t.e.m. 26) en m.b.t. sanitaire voorzieningen en de aanwezigheid van voorbehouden parkeerplaatsen (artikel 30 t.e.m. 32). Indien evenwel de nieuw te bouwen accommodaties of de accommodaties, waar werken aan gebeuren, slechts een beperkt percentage, nl. minder dan 4 %, van het totaal aantal accommodaties betreft, moeten alleen de nieuw te bouwen accommodaties of accommodaties, waar werken aan gebeuren, voldoen aan bovenvermelde bepalingen. Of m.a.w., er wordt niet geëist dat kamers waar geen werken aan gepland waren verbouwd worden, louter om het percentage van 4 % te halen.
Voorbeeld 1 :
In een hotel met 8 accommodaties worden nog eens 4 bijkomende accommodaties bijgebouwd, zodat na de werken het hotel beschikt over 12 accommodaties.
In dit geval dient 1 accommodatie (4 % van 12 is 0,48, maar minimum 1) te voldoen aan de artikels 22 t.e.m. 26 en 30 t.e.m. 32.
Voorbeeld 2 :
In een hotel met 39 accommodaties wordt 1 bijkomende accommodatie bijgebouwd, zodat na de werken het hotel beschikt over 40 accommodaties.
In dit geval dienen normaal gezien 2 accommodaties (4 % van 40 is 1,6, of afgerond naar boven dus 2) te voldoen aan de verordening. Er wordt evenwel slechts 1 accommodatie bijgebouwd (of minder dan 4 % van het totale aantal accommodaties, zijnde 40), zodat de verplichting enkel deze nieuwe accommodatie betreft en er in de praktijk slechts 1 accommodatie van de 40 moet voldoen aan de artikels 22 t.e.m. 26 en 30 t.e.m. 32.
2) Bij dergelijke gebouwen met - na de werken, die vallen onder artikel 2, § 1 - 3 tot 10 accommodaties of met een slaapzaal van minstens 60m2 :
1° moeten de gelijkvloerse gemeenschappelijke delen (d.w.z. alle vertrekken, gangen, doorgangen en deuren) die nieuw zijn of waaraan werken gebeuren aan de normen voldoen;
en
2° moeten de gemeenschappelijke delen op de verdiepingen die nieuw zijn of waaraan werken gebeuren aan de normen voldoen, tenzij gemeenschappelijke delen op een andere verdieping dezelfde functie hebben en aan de normen voldoen.
Deze gebouwen konden onder de oude wetgeving misschien beschouwd worden als 'handelszaken of horecabedrijven'. Als ze kleiner zijn dan 150m2 gelden met de nieuwe regeling iets strengere regels dan vroeger, aangezien nu de toegangsdeur tot het gebouw aan de verordening moet voldoen, terwijl ze vroeger helemaal niet aan de bepalingen inzake toegankelijkheid moesten voldoen.
Als deze gebouwen groter dan 150m2 zijn, is de nieuwe regeling minder streng, aangezien vroeger de hele voor het publiek toegankelijke oppervlakte aan de normen moest voldoen.
```

### flemish-accessibility-decree-2009 p-1d552d7e5dfd021070cb44ac (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 5
Bij volgende gebouwen :
- meergezinswoningen of groepswoningen met - na de werken - meer dan 2 bouwlagen en meer dan 6 wooneenheden;
- kamerwoningen, studentenhuizen of studentengemeenschapshuizen met - na de werken - meer dan 2 bouwlagen en meer dan 20 kamers;
- gezondheidsinstellingen/welzijnsinstellingen/internaten verbonden aan onderwijsinstellingen of strafinrichtingen met - na de werken - meer dan 2 bouwlagen en meer dan 20 kamers :
moeten alle gemeenschappelijke delen, op het gelijkvloers of op de verdiepingen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid, die nieuw zijn of waaraan werken gebeuren, voldoen aan de verordening.
Gemeenschappelijke delen van dergelijke gebouwen kunnen niet toegankelijk of aangepast gemaakt worden op individueel initiatief van een bewoner. De goedkeuring van de medebewoners is vereist. Om deze reden bepaalt het besluit dat de gemeenschappelijke delen toegankelijk gebouwd moeten worden.
De 4 %-norm, die geldt bij gebouwen, bestemd voor toerisme of verblijfsaccommodatie geldt hier niet. Het behoort tot de beleidsverantwoordelijkheid van de ter zake bevoegde ministers om het percentage aangepaste wooneenheden of kamers te bepalen.
Volgende gebouwen :
- meergezinswoningen of groepswoningen met - na de werken - toegangsdeuren tot wooneenheden op 2 niveaus of minder en/of minder dan 6 wooneenheden;
- kamerwoningen, studentenhuizen of studentengemeenschapshuizen met - na de werken - toegangsdeuren tot wooneenheden op 2 niveaus of minder of minder dan 20 kamers;
- gezondheidsinstellingen, welzijnsinstellingen of internaten verbonden aan onderwijsinstellingen en internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen met - na de werken - toegangsdeuren tot wooneenheden op 2 niveaus of minder of minder dan 20 kamers :
zijn - omwille van hun beperkte omvang - niet onderworpen aan de verordening.
Met « gemeenschappelijke delen » wordt o.a. bedoeld : het toegangspad, de gemeenschappelijke inkompartij, de gemeenschappelijke verticale en horizontale circulatiezone, fietsenstallingen, vuilniscontainerruimtes, bewonersparking, maar niet de ruimtes die enkel voor privatief gebruik bedoeld zijn.
Het aantal niveaus wordt bekomen door het aantal verdiepingen, inclusief het gelijkvloers, op te tellen. Ook ondergrondse verdiepingen, wanneer die begaanbaar zijn of m.a.w. een hoogte hebben van vloer tot plafond van minstens 1,80m, worden in dit kader beschouwd als een « niveau ».
Voorbeeld 1 :
Een studentenhuis telt 19 kamers. Er worden verbouwingen gepland waarbij 2 grote kamers zullen omgebouwd worden tot 4 kleinere kamers.
Het aantal kamers na de werken, zijnde 21, is determinerend voor het al dan niet van toepassing zijn van de stedenbouwkundige verordening.
Voorbeeld 2 :
Een oude woning wordt gerenoveerd en opgedeeld in 5 studio's; 2 hebben een toegangsdeur op het gelijkvloers, 2 hebben een toegangsdeur op de eerste verdieping en 1 heeft een toegangsdeur in het dak.
```

### flemish-accessibility-decree-2009 p-a28032031a672d5c78ba40eb (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Dit gebouw heeft toegangsdeuren tot wooneenheden op meer dan 2 niveaus, maar heeft slechts 5 wooneenheden, waardoor het niet in het toepassingsgebied van dit besluit valt.
Voorbeeld 3 :
Een nieuwbouw zal 8 appartementen bevatten, waarvan de toegangsdeuren zich op 4 niveaus zullen bevinden.
Gezien dit gebouw toegangsdeuren tot wooneenheden heeft op meer dan 2 niveaus en meer dan 6 wooneenheden zal bevatten, moeten alle gemeenschappelijke delen alsook de toegangsdeuren tot elk appartement aan de bepalingen van dit besluit voldoen.
Voorbeeld 4 :
Op de plaats waar ooit een smalle woning stond, zal een appartementsblok worden opgetrokken. Dit gebouw zal 5 niveaus tellen, met op elk niveau 1 appartement.
Dit gebouw zal na de werken op meer dan 2 niveaus toegangsdeuren tot wooneenheden hebben, maar geen 6 wooneenheden bevatten, en zal bijgevolg ook niet in het toepassingsgebied van dit besluit vallen.
Voorbeeld 5 :
Een bestaand studentenhuis zal worden uitgebreid door de aankoop van een aanpalend huis. Het bestaande studentenhuis omvat 18 kamers over 3 niveaus. In het te renoveren aanpalende huis zullen 10 kamers gebouwd worden. De kamers verspreiden zich over 3 niveaus.
In totaliteit zal het studentenhuis 28 kamers omvatten, verspreid over 3 niveaus. Hierdoor zullen de gemeenschappelijke delen, inclusief de toegangsdeuren, van het te renoveren deel aan de bepalingen van dit besluit moeten voldoen.
In de oude wetgeving stonden enkel normen voor :
- bejaardentehuizen en tehuizen voor gehandicapten;
- ziekenhuizen en centra voor medische, psychische, gezins- en sociale hulp
(wat niet het hele spectrum van gezondheids- en welzijnsinstellingen vat, die in het toepassingsgebied van de nieuwe verordening vallen)
- strafinrichtingen;
- internaten en studentenverblijven.
Wat de gezondheids- en welzijnsinstellingen betreft, is de nieuwe regeling minder streng, omdat ze pas van toepassing is vanaf het moment dat er toegangsdeuren tot wooneenheden zijn op meer dan 2 niveaus en vanaf 20 kamers. Daarenboven viel de hele voor het publiek toegankelijke oppervlakte in de oude regeling onder de normen, terwijl de toepassing van de nieuwe normen enkel de gemeenschappelijke delen betreft, met inbegrip van de toegangsdeuren tot elke kamer. Dit is verantwoord aangezien het betrokken beleidsdomein eigen regels hanteert m.b.t. de toegankelijkheid van de voorzieningen voor de bewoners.
Ook voor strafinrichtingen, internaten en studentenverblijven zijn de toegankelijkheidsnormen in de huidige regeling pas van toepassing vanaf het moment dat er toegangsdeuren tot wooneenheden zijn op meer dan 2 niveaus en vanaf 20 kamers en is er dus sprake van een versoepeling qua toepassingsgebied. De oude wetgeving was enkel van toepassing op ten minste één verdieping of ten minste 10 % van de voor het publiek toegankelijke oppervlakte en de bijhorende toegangswegen. Er werd nergens bepaald waar die 10 % zich moest bevinden : op het gelijkvloers, op een verdieping,...
Deze gebouwen volgen nu dezelfde regels als de andere gebouwen met kamers. Er is duidelijk bepaald dat als slechts op één verdieping de gemeenschappelijke delen toegankelijk moeten zijn, dat het dan over de gelijkvloerse verdieping gaat.
```

### flemish-accessibility-decree-2009 p-1b34f09dc182689f4435c2bb (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 35/1. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Ingevoegd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 30.
Inhoud
```

### flemish-accessibility-decree-2009 p-86f1ea86b01b2451b022e817 (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
§ 1. Voor vergunningsaanvragen die ingediend zijn voor 1 januari 2013, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens zes wooneenheden bevat en bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### flemish-accessibility-decree-2009 p-0ddbd4a04389aa4f9f7d576c (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
§ 2. Wanneer het vergunningsaanvragen betreft, ingediend voor 1 januari 2013, met betrekking tot handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, zijn, in afwijking van artikel 5, artikelen 15, 16 en artikelen 18 tot en met 26, alleen van toepassing als na de handelingen de constructie toegangsdeuren tot wooneenheden bevat op meer dan drie niveaus en minstens twintig kamers bevat. Voor de gelijkvloerse verdieping, met uitzondering van trappen naar andere niveaus, blijven de toepassingsvoorwaarden van artikel 5 onverkort gelden.
```

### flemish-accessibility-decree-2009 p-3481d8d55ae036164322163a (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 36. ( 01/03/2010 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 28/05/2004 Besluit van de Vlaamse Regering betreffende de dossiersamenstelling van de aanvraag voor een stedenbouwkundige vergunning 16.
Inhoud
In artikel 16 van het besluit van de Vlaamse Regering van 28 mei 2004 betreffende de dossiersamenstelling van de aanvraag voor een stedenbouwkundige vergunning wordt een 10° toegevoegd, dat luidt als volgt : « 10° Als de aanvraag betrekking heeft op werken vermeld in artikel 34 van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid een advies zoals bedoeld in dat artikel of een verklaring dat binnen de voorziene termijn geen advies werd uitgebracht. ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-fff4ed9d8d426eae460b28d5 (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
In artikel 4 van hetzelfde besluit worden de volgende wijzigingen aangebracht :
1° de woorden « toerisme of verblijfsaccommodatie » worden telkens vervangen door de woorden « toeristische verblijfsaccommodatie »;
2° paragraaf 2 wordt vervangen door wat volgt :
« § 2. Bij handelingen aan gebouwen die bestemd zijn voor toeristische verblijfsaccommodatie waarbij na de handelingen maximaal tien accommodaties beschikbaar zijn, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke publiek toegankelijke verbruiksruimtes van meer dan 150 m2, de niet-gelijkvloerse delen van deze ruimtes meegerekend. Het bijhorend sanitair evenals de weg ernaar toe dienen in dit geval eveneens te voldoen aan dit besluit. De niet-gelijkvloerse delen dienen niet te voldoen indien de ruimtes op een andere verdieping of buiteninfrastructuur eenzelfde functie vervullen en voldoen aan de bepalingen van dit besluit. »;
3° de woorden « de bepalingen van artikelen 22 tot en met 26, 30, 31 en 32 » worden telkens vervangen door de woorden « de bepalingen van artikelen 22 tot en met 26 en van artikel 30 tot en met 32 ».
```

### flemish-accessibility-amendment-decree-2011-02-18 p-6613df5f6094ad8e6e3b44c9 (cited by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 5 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 5. Bij handelingen aan meergezinswoningen, waarbij de constructie na de handelingen toegangsdeuren tot wooneenheden op meer dan twee niveaus en minstens zes wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke wooneenheid. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan kamerwoningen, studentenhuizen en studentengemeenschapshuizen, waarbij het gebouw toegangsdeuren tot kamers op meer dan twee niveaus en, na de handelingen, minstens twintig kamers bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de publieke zijde van de toegangsdeuren tot elke kamer. Voor die gebouwen, die uit verschillende aansluitende delen bestaan, zijn de bepalingen van de verordening die gelden voor de verdiepingen en voor de trappen naar andere niveaus alleen van toepassing op de onderdelen die toegangsdeuren tot wooneenheden op meer dan twee niveaus hebben.
Bij handelingen aan gezondheidsinstellingen met kamers of wooneenheden, welzijnsinstellingen met kamers of wooneenheden, internaten die verbonden zijn aan onderwijsinstellingen, internaten die onder de bevoegdheid vallen van het Vlaams Agentschap voor Personen met een Handicap of strafinrichtingen, waarbij het gebouw toegangsdeuren tot kamers of wooneenheden op meer dan twee niveaus en, na de handelingen, minstens twintig kamers of wooneenheden bevat, is dit besluit van toepassing op de nieuw te bouwen, te herbouwen, te verbouwen of uit te breiden gemeenschappelijke delen, met inbegrip van de toegangsdeuren tot elke kamer of wooneenheid. »
Voor de toepassing van de bepalingen van dit artikel moeten de wooneenheden of kamers van alle gebouwen die één fysiek aansluitend geheel vormen, ondanks eventuele verschillende toegangen, samengeteld worden.
```

### flemish-accessibility-amendment-decree-2011-02-18 p-2fa02857e1c67dc59951e200 (context by lk-b18e1d86-f289-4f30-8b95-9d74e32902d0)

```text
Artikel 6 van hetzelfde besluit wordt vervangen door wat volgt :
« Art. 6. In afwijking van artikelen 3 tot en met 5 en met toepassing van artikelen 33 en 34, § 1, is, bij handelingen aan een publiek toegankelijke verbruiksruimte, namelijk een vertrek of een deel ervan dat bestemd is voor het verbruik van drank of voedsel, die zich over verschillende niveaus uitstrekt, dit besluit alleen van toepassing op de verbruiksruimte op één niveau, op voorwaarde dat op dat niveau dezelfde functies aangeboden worden als op de andere niveaus, zelfs als de totale voor het publiek toegankelijke oppervlakte groter is dan 400 m2. »
```

### flemish-accessibility-decree-2009 p-13acc4fa0b9a3af231293971 (context by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 5. Bij gebouwen als vermeld in artikel 5, eerste en tweede lid, moet niet voldaan worden aan de bepalingen van dit artikel, als het gebouw over een lift beschikt die voldoet aan de bepalingen van artikel 21.
```

### flemish-accessibility-decree-2009 p-0135774c09fffb40faac79c2 (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
Artikel 21. ( 31/03/2011 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Gewijzigd bij 18/02/2011 Besluit van de Vlaamse Regering tot wijziging van diverse bepalingen van het besluit van de Vlaamse Regering van 5 juni 2009 tot vaststelling van een gewestelijke stedenbouwkundige verordening betreffende toegankelijkheid 16.
Inhoud
```

### flemish-accessibility-decree-2009 p-e6745ddad435b17fcda369a2 (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 1. Als een lift geïnstalleerd wordt, moet die in een afgesloten koker zitten of moet het om een verticale plateaulift gaan. Liften in een afgesloten koker moeten minstens liften zijn van het type 2 zoals omschreven in de EN 81-70.
```

### flemish-accessibility-decree-2009 p-96f48b937635a8039808afbf (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 2. Voor een lifttoegang moet een vrije en vlakke draairuimte zijn.
```

### flemish-accessibility-decree-2009 p-cca873d9b2302e960623a7cc (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 3. Liften die in een afgesloten koker geplaatst zijn, moeten automatische deuren hebben. De vrije en vlakke doorgangsbreedte van de liftdeur moet minstens 90 cm bedragen.
```

### flemish-accessibility-decree-2009 p-e14621e347e8170be12e31d8 (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 4. Bij verticale plateauliften moet het hefplateau minstens 100 cm breed en 140 cm diep zijn.
```

### flemish-accessibility-decree-2009 p-e0092c65c28cb04344da2f0d (cited by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
§ 5. Over de volledige lengte van de plateaulift, alsook ter hoogte van de doorgangen van de deuren, moet een vrije en vlakke doorgangsbreedte van minstens 90 cm gegarandeerd worden.
```

### flemish-accessibility-decree-2009 p-4e6a34cf6ec23c2011c86144 (context by lk-c4ccdc49-4055-4fbe-a1bc-1edee3c428b4)

```text
Afdeling IV. Bepalingen met betrekking tot toegangen en deuropeningen (... - ...)
```

