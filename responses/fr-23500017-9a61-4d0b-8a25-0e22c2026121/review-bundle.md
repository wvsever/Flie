# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 8aff18631bdd5ac9056da9f84bd47e9a165ba9f2"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.7,
  "detail": "run by the remote factory executor at 8aff18631bdd5ac9056da9f84bd47e9a165ba9f2"
 }
]
```

## lk-12a93317-035f-45da-97e2-b21706992adc

- inputSha256: `2bc9410c8c121db9ce7ffcd001b566a6447979a05cde068ee0e67e295f288a04`
- dependencyDigests: `{}`
- passages: p-b8cdc3ef80e723c1b20dc955 (context), p-ac447c49f46d5cd9ecf1655d (cited), p-f6c5c56b5ad0e87c27fb7992 (cited), p-b0460f71c1d11f072990569d (context), p-c8be8a7016bceef5f11026e2 (context), p-3728ec2b5358a99326993861 (cited), p-db9afd23bcf9039e29eff470 (context), p-0f8ef8b8f8f1efb1529573a1 (context), p-9bd8e2752f934a4d4d173f0c (cited), p-40450270baa224038ede532b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12a93317-035f-45da-97e2-b21706992adc","kind":"deadline","title":"Brussels government decree of 31 March 2017 on the phytolicence examination and training, arts. 3, § 2 and 4: Bruxelles Environnement's Institute holds the basic examination at least once a year for each phytolicence type, issues a registration certificate within 10 working days of receiving a request to take part, and issues the certificate of success for the type within 20 working days after the examination to a candidate who scored at least 70 %","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ac447c49f46d5cd9ecf1655d","quote":"3° het vindt minstens een keer per jaar plaats voor elk type"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ac447c49f46d5cd9ecf1655d","quote":"Binnen de 10 werkdagen na het ontvangen van de aanvraag levert"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f6c5c56b5ad0e87c27fb7992","quote":"Art. 4. Wanneer de kandidaat een resultaat van minstens 70%"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f6c5c56b5ad0e87c27fb7992","quote":"behaalt op het basisexamen, dan levert het Instituut een geldig attest"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-f6c5c56b5ad0e87c27fb7992","quote":"20 werkdagen na afloop van het examen."},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-ac447c49f46d5cd9ecf1655d","quote":"§ 2. Het Instituut richt het basisexamen voor elk type fytolicentie in"},{"id":"e7","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e8","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."}],"actor":{"text":"The Institute (Brussels Institute for Environmental Management), which organises the basic examination and issues the registration certificate and the certificate of success.","evidenceIds":["e2","e4","e6"]},"action":{"text":"Hold the basic examination at least once a year per phytolicence type; issue a registration certificate to every person who wants to take part; issue the certificate of success to a candidate who scored at least 70 %.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"Certificate of success: the candidate obtained a result of at least 70 % in the basic examination for that type.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Examination at least once a year per type; registration certificate within 10 working days of receiving the request (FR: 'dans les 10 jours ouvrables').","evidenceIds":["e1","e2"]},{"text":"Certificate of success within 20 working days after the end of the examination (FR: 'dans les 20 jours ouvrables').","evidenceIds":["e5"]},{"text":"The decree entered into force on 19 May 2017 (Justel), together with arts. 13 to 16 of the ordinance of 20 June 2013 on the examination and training.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Pass mark at least 70 %.","evidenceIds":["e3"]}],"limitations":["Quoted from the Brussels government decree of 31 March 2017 published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…; two-column extraction, Dutch fragments quoted except the 3-hour rule, where the Dutch reads 'minstens 3 duur' and the French '3 heures'). The current text was checked in the Justel copy (source brussels-phytolicence-training-decree-2017-03-31, numac 2017011564): Justel lists no amendment and no archived version, and every Dutch quote here reads the same there (the Dutch art. 8 § 1, 4° still says 'minstens 3 duur'); amendments Justel does not show were not verified.","Who needs a phytolicence, its types, validity and renewal are now read in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b for who needs one, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d for conditions, six-year validity and renewal at the latest 30 calendar days before expiry, lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b for storage and registers) and in the Brussels ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed for the Brussels knowledge requirement behind this examination, lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378 for the ban in public spaces). Whether a given field-service company's workers need one depends on the products they use and is not settled by these texts.","Art. 3, § 1 (read as context): admitted to the basic examination are natural persons who take it for the first time without having followed the matching initial training, or who hold a valid initial-training certificate for the same phytolicence type.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as an atomic successor of lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled the deadlines and conditions of the Institute, of training bodies for initial training and of training bodies for continuing training."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c","evidenceIds":["e1"],"note":"Atomic successor: the Institute's examination and certificate deadlines of arts. 3, § 2 and 4."}]}
```

## lk-95436492-a47d-419d-b285-34ff51bfdea3

- inputSha256: `00d2b203dd8ed3ffe684480436bf0f68af27075a4029b3a6be24b4dec041a0c4`
- dependencyDigests: `{}`
- passages: p-50006472d4a0b7825e6fbcf0 (context), p-c09771de859b43a1d18bf4c3 (cited), p-905cd498eaf74c25dfce5462 (context), p-43211bad58fa1485541da46b (context), p-3774d72b41d857155048db51 (cited), p-722f4645b7e18f86b191fe31 (cited), p-37651a82e6e8ad0bc2c77f99 (context), p-c8be8a7016bceef5f11026e2 (context), p-3728ec2b5358a99326993861 (cited), p-db9afd23bcf9039e29eff470 (context), p-0f8ef8b8f8f1efb1529573a1 (context), p-9bd8e2752f934a4d4d173f0c (cited), p-40450270baa224038ede532b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95436492-a47d-419d-b285-34ff51bfdea3","kind":"deadline","title":"Brussels government decree of 31 March 2017 on the phytolicence examination and training, arts. 8, § 1, 4° and 9, §§ 1 and 2: a continuing-training activity lasts at least 3 hours; a training body with a recognised continuing-training activity issues the continuing-training certificate at the end of the activity, within 20 working days, only to participants who attended all of it, and issues none to persons who followed an initial-training module also recognised as continuing training as part of their initial training","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c09771de859b43a1d18bf4c3","quote":"4° elle dure un minimum de 3 heures."},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3774d72b41d857155048db51","quote":"De opleidingsinstelling levert het genoemde attest af aan het einde"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3774d72b41d857155048db51","quote":"van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3774d72b41d857155048db51","quote":"bijgewoond, binnen de 20 werkdagen na het einde van de opleidings-"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-c09771de859b43a1d18bf4c3","quote":"Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-722f4645b7e18f86b191fe31","quote":"§ 2. Indien een module van de basisopleiding ook erkend wordt als"},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-722f4645b7e18f86b191fe31","quote":"lid van voorliggend besluit, dan zal er geen attest van aanvullende"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-722f4645b7e18f86b191fe31","quote":"module gevolgd hebben in het kader van hun basisopleiding."},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-3774d72b41d857155048db51","quote":"gemachtigd om een attest van aanvullende opleiding af te leveren voor"},{"id":"e10","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e11","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."}],"actor":{"text":"A training body with a recognised continuing-training activity for a phytolicence type.","evidenceIds":["e9"]},"action":{"text":"Issue the continuing-training certificate at the end of the activity to participants who attended the whole activity.","evidenceIds":["e2","e3","e9"]},"conditions":[{"text":"The participant attended the whole activity.","evidenceIds":["e3"]},{"text":"The activity meets the conditions of art. 8, § 1, including a minimum duration of 3 hours (French '3 heures'; the Dutch text reads 'minstens 3 duur', an apparent omission of the unit).","evidenceIds":["e1","e5"]}],"exceptions":[{"text":"Art. 9, § 2: where an initial-training module is also recognised as a continuing-training activity (art. 8, § 2, second paragraph), no continuing-training certificate is issued to persons who followed that module as part of their initial training.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Certificate within 20 working days after the end of the training activity (FR: 'dans les 20 jours ouvrables').","evidenceIds":["e4"]},{"text":"The decree entered into force on 19 May 2017 (Justel), together with arts. 13 to 16 of the ordinance of 20 June 2013 on the examination and training.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Continuing-training activity of at least 3 hours.","evidenceIds":["e1"]}],"limitations":["Quoted from the Brussels government decree of 31 March 2017 published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…; two-column extraction, Dutch fragments quoted except the 3-hour rule, where the Dutch reads 'minstens 3 duur' and the French '3 heures'). The current text was checked in the Justel copy (source brussels-phytolicence-training-decree-2017-03-31, numac 2017011564): Justel lists no amendment and no archived version, and every Dutch quote here reads the same there (the Dutch art. 8 § 1, 4° still says 'minstens 3 duur'); amendments Justel does not show were not verified.","Who needs a phytolicence, its types, validity and renewal are now read in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b for who needs one, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d for conditions, six-year validity and renewal at the latest 30 calendar days before expiry, lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b for storage and registers) and in the Brussels ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed for the Brussels knowledge requirement behind this examination, lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378 for the ban in public spaces). Whether a given field-service company's workers need one depends on the products they use and is not settled by these texts.","Art. 9, § 3 (read, not claimed here): a training body with a recognised continuing-training activity that treats Brussels pesticide legislation in depth (module of art. 5, § 1, 1°) also issues a certificate of good knowledge of Brussels legislation within 20 working days after the activity.","The other conditions of art. 8, § 1 (organised in the Brussels-Capital Region under art. 16 of the ordinance of 20 June 2013, aim, form, themes, infrastructure, pedagogical coordinator, annex II, C) were read but are not restated.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as an atomic successor of lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled the deadlines and conditions of the Institute, of training bodies for initial training and of training bodies for continuing training."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c","evidenceIds":["e1"],"note":"Atomic successor: the continuing-training activity and certificate rules of arts. 8, § 1 and 9, §§ 1 and 2."}]}
```

## lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a

- inputSha256: `c6bf5650f3de852282acb5e84c755f4702ef11742eccfd7c5809e274afb95a86`
- dependencyDigests: `{}`
- passages: p-31293cb56a0fcef6f956d237 (context), p-a6ab8d4e1896a9e6a5f322a3 (cited), p-50006472d4a0b7825e6fbcf0 (context), p-c8be8a7016bceef5f11026e2 (context), p-3728ec2b5358a99326993861 (cited), p-db9afd23bcf9039e29eff470 (context), p-0f8ef8b8f8f1efb1529573a1 (context), p-9bd8e2752f934a4d4d173f0c (cited), p-40450270baa224038ede532b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4e279fe-342b-4816-aafc-c77bb1d1d32a","kind":"deadline","title":"Brussels government decree of 31 March 2017 on the phytolicence examination and training, art. 7: a training body with a recognised initial training for a phytolicence type issues the initial-training certificate only to participants who attended all lessons (P1 and NP) or at least 80 % of theory and all practical lessons (P2 and P3); the certificate is issued within 20 days (Dutch text) or 20 working days (French text) after the training, is valid for 3 years from issue and allows two attempts at the basic examination","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Art. 7. Elke opleidingsinstelling met een erkende basisopleiding"},{"id":"e2","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"1° tijdens alle lessen indien het gaat om een basisopleiding"},{"id":"e3","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"2° tijdens minstens 80% van de theorielessen en tijdens alle"},{"id":"e4","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"praktijklessen, indien het gaat om een basisopleiding betref-"},{"id":"e5","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen"},{"id":"e6","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"na voltooiing van de opleiding."},{"id":"e7","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de"},{"id":"e8","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"datum van afgifte en laat de houder toe om twee maal het basisexamen"},{"id":"e9","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"L’attestation de formation initiale est délivrée dans les 20 jours"},{"id":"e10","sourceId":"flemish-lez-annex-gazette-2017-05-09","passageId":"p-a6ab8d4e1896a9e6a5f322a3","quote":"ouvrables de la fin de la formation."},{"id":"e11","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e12","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."}],"actor":{"text":"A training body with a recognised initial training for a phytolicence type.","evidenceIds":["e1"]},"action":{"text":"Issue the initial-training certificate for the same type to participants who met the attendance requirement.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Attendance of all lessons for an initial training for P1 ('Assistant professional use') or NP ('Advice/distribution of non-professional products'); at least 80 % of theory lessons and all practical lessons for P2 ('Professional use') or P3 ('Advice/distribution').","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Issue period: the Dutch text says 'binnen de 20 dagen na voltooiing van de opleiding' (20 days); the French text says 'dans les 20 jours ouvrables de la fin de la formation' (20 working days). Both language versions are authentic and the two readings are recorded without choosing between them; do not compute a calendar-day deadline from either.","evidenceIds":["e5","e6","e9","e10"]},{"text":"The certificate is valid for 3 years from the date of issue and allows the holder to take the basic examination twice.","evidenceIds":["e7","e8"]},{"text":"The decree entered into force on 19 May 2017 (Justel), together with arts. 13 to 16 of the ordinance of 20 June 2013 on the examination and training.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"80 % attendance of theory lessons for P2 and P3; validity 3 years; two examination attempts.","evidenceIds":["e3","e7","e8"]}],"limitations":["Quoted from the Brussels government decree of 31 March 2017 published in the Belgian Official Gazette of 9 May 2017 (source flemish-lez-annex-gazette-2017-05-09, SHA-256 2788a896…; two-column extraction, Dutch fragments quoted except the 3-hour rule, where the Dutch reads 'minstens 3 duur' and the French '3 heures'). The current text was checked in the Justel copy (source brussels-phytolicence-training-decree-2017-03-31, numac 2017011564): Justel lists no amendment and no archived version, and every Dutch quote here reads the same there (the Dutch art. 8 § 1, 4° still says 'minstens 3 duur'); amendments Justel does not show were not verified.","Who needs a phytolicence, its types, validity and renewal are now read in the royal decree of 19 March 2013 (lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b for who needs one, lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d for conditions, six-year validity and renewal at the latest 30 calendar days before expiry, lk-1496ae6b-3eb7-4a2f-98ef-ce9afb892b0b for storage and registers) and in the Brussels ordinance of 20 June 2013 (lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed for the Brussels knowledge requirement behind this examination, lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378 for the ban in public spaces). Whether a given field-service company's workers need one depends on the products they use and is not settled by these texts.","The Dutch/French discrepancy on the issue period (20 days versus 20 working days) is a duty of the training body and changes no Flie behaviour; under D-047877e9 it is recorded here as documentation only. If Flie ever tracks it, the company's administrator provides the value it applies and both readings stay visible.","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company or worker is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-11: created as an atomic successor of lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c, split after two blind Opus initial reviews (run-lr5-opus-w1-54f7-a and -b) found that record bundled the deadlines and conditions of the Institute, of training bodies for initial training and of training bodies for continuing training."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c","evidenceIds":["e1"],"note":"Atomic successor: the initial-training certificate rules of art. 7."}]}
```

## lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed

- inputSha256: `66928376722181da17426c55d7fc39ec59158e00a7c48ba135ee9c7f46c037c0`
- dependencyDigests: `{}`
- passages: p-fcf60ad5f67b7a31a5c4e123 (context), p-b81bd6728fdef4afde4ea0b3 (cited), p-9406d15d23043023038ec0c3 (cited), p-29747dbceda005b4fced097f (cited), p-74b40278815c609a3ff994c2 (cited), p-acaa02186817accef6ca22f7 (context), p-94f415f804cd415240b43158 (cited), p-bf2dd94b6642619e7a4bf07d (cited), p-0a1f19539edb0305a8de14f4 (context), p-9df7df5c1615dade78606365 (context), p-0f8ef8b8f8f1efb1529573a1 (context), p-9bd8e2752f934a4d4d173f0c (cited), p-40450270baa224038ede532b (context), p-c8be8a7016bceef5f11026e2 (context), p-3728ec2b5358a99326993861 (cited), p-db9afd23bcf9039e29eff470 (context), p-3774fafcbc0b9839e628f5ac (context), p-2e55146f8688f0cda92cdeec (cited), p-424575264146dd2b902e9266 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a3b1430c-2c21-443d-b9a3-b04f7846c1ed","kind":"obligation","title":"Brussels phytolicence knowledge requirement (Brussels ordinance of 20 June 2013 on pesticide use, arts. 3, 9°, 13 to 16 and 22; arts. 13 to 16 in force from 19 May 2017 under art. 20 of the Brussels government decree of 31 March 2017): professional users of plant protection products — anyone using them in their professional activity, including operators, technicians, employers, the self-employed and their subcontractors — distributors and advisers who work or are established in the Brussels-Capital Region must have thorough knowledge of the subjects of annex II; except for the P2s licence this is shown by passing the basic examination within the six years before the phytolicence application, or by a diploma under art. 31 of the royal decree of 19 March 2013 less than six years old; passing gives access to the P3, P2, NP and P1 licences; a failed candidate may retake the exam after following the basic training (120, 60, 16 and 16 hours for P3, P2, NP and P1); renewal of a phytolicence depends on continuing training of 6, 4, 2 and 3 activities for P3, P2, NP and P1; failing the training conditions is an offence under the Brussels environmental enforcement code","jurisdiction":"BE-BRU","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie."},{"id":"e2","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag."},{"id":"e3","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten."},{"id":"e4","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-b81bd6728fdef4afde4ea0b3","quote":"De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16."},{"id":"e5","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik)."},{"id":"e6","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-9406d15d23043023038ec0c3","quote":"Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd."},{"id":"e7","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-29747dbceda005b4fced097f","quote":"duurt respectievelijk minimaal 120, 60, 16 en 16 uur."},{"id":"e8","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-74b40278815c609a3ff994c2","quote":"impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen."},{"id":"e9","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-bf2dd94b6642619e7a4bf07d","quote":"iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren."},{"id":"e10","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-94f415f804cd415240b43158","quote":"Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3,"},{"id":"e11","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-9bd8e2752f934a4d4d173f0c","quote":"Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit."},{"id":"e12","sourceId":"brussels-phytolicence-training-decree-2017-03-31","passageId":"p-3728ec2b5358a99326993861","quote":"Inwerkingtreding : 19 mei 2017"},{"id":"e13","sourceId":"brussels-pesticides-ordinance-2013-06-20","passageId":"p-2e55146f8688f0cda92cdeec","quote":"onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;"}],"actor":{"text":"Professional users (including operators, technicians, employers, the self-employed and their subcontractors), distributors and advisers who work or are established in the Brussels-Capital Region.","evidenceIds":["e1","e9"]},"action":{"text":"Must have thorough knowledge of the annex II subjects for their phytolicence, shown by passing the Brussels basic examination within six years before the application (or a recent diploma), and must follow the continuing training to renew the licence.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Except for the P2s licence (specific professional use), knowledge is shown by passing the basic examination of art. 14 within the six years before the phytolicence application; holders of the diplomas of art. 31 of the royal decree of 19 March 2013 dating from less than six years ago are also deemed to have it.","evidenceIds":["e2","e3"]},{"text":"Passing the basic examination gives access to the P3, P2, NP and P1 licences; there is an examination per licence type.","evidenceIds":["e5"]},{"text":"A failed candidate may retake the examination after regularly following the basic training of art. 15.","evidenceIds":["e6"]},{"text":"The ordinance covers pesticides that are plant protection products.","evidenceIds":["e10"]},{"text":"Not respecting the training conditions of arts. 13 to 16 is an offence under art. 22, without prejudice to the federal control of phytolicences.","evidenceIds":["e13"]}],"timing":[{"text":"Arts. 13 to 16 entered into force on the same date as the decree of 31 March 2017, which Justel gives as 19 May 2017.","evidenceIds":["e11","e12"]}],"quantities":[{"text":"Basic training: at least 120, 60, 16 and 16 hours for P3, P2, NP and P1.","evidenceIds":["e7"]},{"text":"Continuing training for renewal: 6, 4, 2 and 3 training activities for P3, P2, NP and P1.","evidenceIds":["e8","e4"]}],"limitations":["Quoted from the Justel consolidation of the Brussels ordinance of 20 June 2013 on a use of pesticides compatible with sustainable development (source brussels-pesticides-ordinance-2013-06-20, Dutch, text updated to 18 June 2014, one archived version, 17 implementing decrees). Justel pages carry no version dates, so the check reports this proposition as UNDATED. Checked on 10 December 2026: Justel's Dutch and French pages of the ordinance are unchanged (byte-identical Dutch page, both still 'updated to 18 June 2014'); the only amendment they mark is art. 22 (ordinance of 8 May 2014, in force 1 January 2015), which the copy already shows. Justel's yearly lists of ordinances for 2014 to 2026 show no ordinance whose title names pesticides or the ordinance of 20 June 2013; an amendment inside an ordinance with another title would not show there, so later amendments are not excluded. Justel lists 17 implementing decrees (brussels-pesticides-ordinance-2013-implementing-decrees-list); of these, the decrees of 31 March 2017 and 6 June 2024 are archived and read. The decree of 6 June 2024 does not touch arts. 13 to 16. The other implementing decrees were not read.","The penalty of art. 22 is that of art. 31, § 1 of the Brussels code on environmental offences, which was not read.","Who needs which licence, the six-year validity and the renewal deadline are federal (royal decree of 19 March 2013, lk-c592bb7c-e0ab-4769-a3cb-204779ac6a9b and lk-58bc14d4-fb5c-4cf5-8f41-123d68f6c22d). The Brussels examination, training certificates and attendance rules are in lk-9414c3b6-9096-44a9-bbfe-e0fe263f151c. Whether a worker of a company established elsewhere who works on one Brussels site 'exercises his activity' in the Region in the sense of art. 13 is not defined in the text.","The ordinance exempts the P2s licence (specific professional use) from the basic-examination route of art. 13, § 1, second paragraph, but names no other way to show the thorough knowledge for that licence; the text is silent on it, and the federal rules for P2s were not read here.","LR5 improvement 2026-12-11: a limitation added that art. 13 names no proof route for the P2s licence (trial follow-up from run-trial-sonnet-lean-8f70). The trial's ATOMICITY split was not made: arts. 13 to 16 and 22 form one chapter of the same ordinance on the same knowledge requirement for the same actors, and each element is stated with its own article.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-cb2e1073-29db-4f17-a645-f226e914ad10

- inputSha256: `37db6fe1ec75472b553fa161f7a486f3b9df0d1959fc04d769e792bcc0aaa5aa`
- dependencyDigests: `{}`
- passages: p-3b9b9a2d18feb320c241ce6e (cited), p-a5c55e3ec9739a6bf12c034b (cited), p-9f0486a9efbb3b6f222c0044 (cited), p-54c6428dcc29edf62d96a294 (cited), p-f8472ad5ad8e3b9464339b53 (cited), p-446ff841f1256994ff843794 (context), p-15d13d934b36a9bb3671938e (context), p-180df51dda5bcc5f252becfe (cited), p-628544ef645a1ebcce64f842 (cited), p-fd581e8555f3c269ff52a6dc (context), p-ffefc435d93281376bda9034 (context), p-a92553b65c94b748fa7e75e3 (cited), p-7c5cb27cd05c03ebf250cdbd (context), p-6872354fed11a95f092e08ef (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cb2e1073-29db-4f17-a645-f226e914ad10","kind":"prohibition","title":"Brussels government decree of 6 June 2024, arts. 2 to 5 and 8 (Justel, in force 27 July 2024; arts. 2 to 4 from the first day of the thirteenth month after publication in the Gazette of 17 July 2024): only low-risk plant protection products may be used in the Brussels-Capital Region; other plant protection products only under the conditions of art. 9, §§ 1 and 4 of the pesticides ordinance of 20 June 2013, with exceptions for producers using products allowed in organic farming on production surfaces, for basic substances and for temporary ministerial exemptions; any use of other than low-risk products in a publicly accessible space follows art. 10 of the ordinance; before a derogated use under art. 9, the owner or manager makes sure the user reports it to Leefmilieu Brussel by e-mail at least 2 working days ahead","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest."},{"id":"e2","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a5c55e3ec9739a6bf12c034b","quote":"In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9,"},{"id":"e3","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie"},{"id":"e4","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan"},{"id":"e5","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan"},{"id":"e6","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-54c6428dcc29edf62d96a294","quote":"Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico"},{"id":"e7","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-54c6428dcc29edf62d96a294","quote":"zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing."},{"id":"e8","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel, per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert, de reden zoals bedoeld in artikel 9,"},{"id":"e9","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-f8472ad5ad8e3b9464339b53","quote":"van de ordonnantie en de naam van het product, ten minste 2 werkdagen v"},{"id":"e10","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-180df51dda5bcc5f252becfe","quote":"De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad."},{"id":"e11","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-628544ef645a1ebcce64f842","quote":"Artikel 2 wordt voor oppervlakken voor plantaardige productie voor het eerst toegepast vanaf de dri"},{"id":"e12","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Publicatie: 17 juli 2024"},{"id":"e13","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-a92553b65c94b748fa7e75e3","quote":"Inwerkingtreding : 27 juli 2024"},{"id":"e14","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-3b9b9a2d18feb320c241ce6e","quote":"\"gewasbeschermingsmiddelen met een laag risico\": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009"},{"id":"e15","sourceId":"brussels-plant-protection-low-risk-decree-2024-06-06","passageId":"p-9f0486a9efbb3b6f222c0044","quote":"De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt."}],"actor":{"text":"Anyone using plant protection products in the Brussels-Capital Region, including a contractor that maintains green areas or treats weeds on paving; for a derogated use, also the owner or manager of the area.","evidenceIds":["e1","e8"]},"action":{"text":"Uses only low-risk plant protection products; uses others only under the derogation conditions of art. 9, §§ 1 and 4 of the ordinance or one of the decree's exceptions, and reports a derogated use to Leefmilieu Brussel at least 2 working days ahead.","evidenceIds":["e1","e2","e8","e9"]},"conditions":[{"text":"Low-risk plant protection products are those referred to in art. 47 of Regulation (EC) No 1107/2009.","evidenceIds":["e14"]},{"text":"Any use of other than low-risk products in a publicly accessible space, under art. 2, § 2 or art. 3, §§ 1 and 3, follows the conditions of art. 10 of the ordinance (closing and announcing the treated area).","evidenceIds":["e6","e7"]},{"text":"The report to Leefmilieu Brussel is sent by e-mail and gives the date, the enterprise number of the company carrying out the application, the reason under art. 9, § 1 of the ordinance and the product name; the owner and/or manager of the area makes sure the user sends it.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Producers may use all plant protection products allowed in organic farming on surfaces for plant production, without prejudice to arts. 6 to 8, 12 and 19 of the ordinance.","evidenceIds":["e3"]},{"text":"Basic substances (art. 23 of Regulation (EC) No 1107/2009) may be used, without prejudice to arts. 6 to 8 and 12 of the ordinance, with no other conditions than those set, where applicable, in the federal communication that follows the approval of the substance.","evidenceIds":["e4"]},{"text":"The Minister may, on a proposal of Leefmilieu Brussel, allow temporary exemptions of at most one year to use certain other products as a last resort against harmful organisms the Minister determines, in an exceptional plant-protection emergency that cannot be countered by other reasonable means; the exemption can be extended under the same conditions as long as the situation lasts.","evidenceIds":["e5","e15"]}],"timing":[{"text":"The decree is in force on 27 July 2024 per Justel (published 17 July 2024); art. 5 (the 2-working-day report) has no later date of its own. Arts. 2, 3 and 4 enter into force on the first day of the thirteenth month after publication; counted from 17 July 2024 that is 1 August 2025 (our count, the text gives no calendar date). For production surfaces art. 2 first applies from the seventy-third month after publication (by the same count, August 2030).","evidenceIds":["e10","e11","e12","e13"]},{"text":"The report is made at least 2 working days before the planned date of use.","evidenceIds":["e9"]}],"quantities":[{"text":"Temporary ministerial exemptions of at most 1 year, extendable; report at least 2 working days ahead.","evidenceIds":["e5","e9","e15"]}],"limitations":["Read from the Justel copy of the Brussels government decree of 6 June 2024 (brussels-plant-protection-low-risk-decree-2024-06-06, numac 2024006081, all nine articles and the preamble read). Justel pages carry no version dates and Justel shows no amendment. The dates 1 August 2025 and August 2030 are counted, not quoted. The quotes stop before words the extraction garbles ('§', 'vóór', 'drieënzeventigste'); the passages were read in full.","Art. 9, §§ 1 and 4 and art. 10 of the ordinance are described in lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378. Which products are low-risk or basic substances is decided under Regulation (EC) No 1107/2009 and the federal authorisations, which were not read. Arts. 6 and 7 of the decree amend the Brussels decree of 16 July 2015 on storage and handling, which is not archived.","For Flie: a company that treats weeds or green areas in Brussels could see this as context on a work order, and could record the planned report to Leefmilieu Brussel as the company's own data; Flie never decides that a product is low-risk or that a derogation applies, and sends nothing to Leefmilieu Brussel.","Art. 2, § 1 does not say how it relates to the ordinance's own bans (arts. 6 to 8: public spaces, the annex IV places and buffer zones, see lk-b42ab5b7-d2bf-41c8-bf02-657494ee9378). The decree rests on art. 1, third paragraph, art. 9, § 4 and arts. 12, 19 and 20 of the ordinance (preamble), and its art. 3, §§ 1 and 2 are expressly without prejudice to arts. 6 to 8. This proposition does not read art. 2, § 1 as allowing low-risk products where the ordinance bans pesticides.","The preamble names a detailed opinion of the European Commission against the draft (C(2024) 1284 of 26 February 2024, notification 2023/0656/B), the Belgian reply of 16 April 2024 and the end of the standstill period on 27 May 2024 without a reaction of the Commission. Whether the decree is contested and how it relates to Regulation (EC) No 1107/2009 were not researched.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3

- inputSha256: `3d34c20e4555e9e5675587a16a53860bc74844a4a42c861e74a00ab21dca3ad0`
- dependencyDigests: `{}`
- passages: p-7eb5932ddcbf0dae8a0629f9 (context), p-34ccaa1c6d3a6e580c6718e7 (cited), p-e3a40ed350dc690956c1f770 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5a3b8f3-c5ca-43ab-af76-f2c871c1d9e3","kind":"obligation","title":"Directive: pesticide machinery application rate adjustment","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-34ccaa1c6d3a6e580c6718e7","quote":"De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld."}],"actor":{"text":"Manufacturer of pesticide application machinery.","evidenceIds":["e1"]},"action":{"text":"Equip machinery with a device for easy, precise and reliable adjustment of the dose.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role and applicable version; empty exceptions does not establish that none exist.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3

- inputSha256: `8cefff7652f8c7a3045e0ea650796f3e6ab1b251926a67ee627765b7b15de05b`
- dependencyDigests: `{}`
- passages: p-34ccaa1c6d3a6e580c6718e7 (context), p-e3a40ed350dc690956c1f770 (cited), p-59600590ae86543e3ea22cbb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0aa3c57-f3bc-497e-8ab6-a8f20a5f2ee3","kind":"obligation","title":"Directive: pesticide machinery calibration and maintenance instructions","jurisdiction":"EU","regulatoryIds":["REG-8e5fec06-2c21-4866-a437-72607cea98c9"],"evidence":[{"id":"e1","sourceId":"eu-machinery-directive-2006-42","passageId":"p-e3a40ed350dc690956c1f770","quote":"specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;"}],"actor":{"text":"Manufacturer of pesticide application machinery","evidenceIds":["e1"]},"action":{"text":"Specify calibration, daily maintenance, winter preparation and other checks necessary for correct operation in the instructions.","evidenceIds":["e1"]},"limitations":["Unreviewed research from an archived passage. Verify surrounding provisions, scope, role, applicable version and exceptions. Empty claim arrays do not establish absence of conditions or exceptions.","Manufacturer product obligations; check Belgian implementation and machinery regulation transition. No executable rule."]}
```

## lk-441cd0bf-1c71-48e3-a915-7777a7c49b01

- inputSha256: `24fc86b208c94c5f6706b60703e4a3df4d19d8908125839c533824b6beb6ff3d`
- dependencyDigests: `{}`
- passages: p-93babcbeab799e994ba730f9 (context), p-441cd0bf1c71e8e3f9157777 (cited), p-467244ffe31f33893a22bbed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-441cd0bf-1c71-48e3-a915-7777a7c49b01","kind":"threshold","title":"Archived spray application efficiency and pressure requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-441cd0bf1c71e8e3f9157777","versionStart":"2006-08-01","quote":"§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-441cd0bf1c71e8e3f9157777","versionStart":"2006-08-01","quote":"Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %."}],"actor":{"text":"Installation performing spray work within the scope of article 5.4.3.2.4","evidenceIds":["e1","e2"]},"action":{"text":"Use spray equipment meeting the prescribed application efficiency; provide a pressure measuring device and observe the prescribed air-cap pressure.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applicable spray work; alternative equipment may be used if the specified efficiency can be demonstrated.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At least 65% application efficiency; air-cap pressure no more than 70 kPa.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03

- inputSha256: `4455c26a1fe8112b36894faff7320fc0f75b6eee9818df1c79bcf2cdbbfa446a`
- dependencyDigests: `{}`
- passages: p-467244ffe31f33893a22bbed (context), p-e8fd0bb3bf80e4140e548aa2 (cited), p-9901f32affe21d748a0012f5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03","kind":"obligation","title":"Post-cleaning spray tests and extraction","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8fd0bb3bf80e4140e548aa2","versionStart":"2006-08-01","quote":"§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8fd0bb3bf80e4140e548aa2","versionStart":"2006-08-01","quote":"Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen."}],"actor":{"text":"Operator performing spray-gun tests after cleaning","evidenceIds":["e1","e2"]},"action":{"text":"Perform tests in an extraction-equipped cleaning machine or separate extraction-equipped room and capture sprayed coating or cleaning agents.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## lk-467244ff-e31f-4389-aa22-bbeda7c49b02

- inputSha256: `48c82eb73d0c4048be90b1f97f219ef69dd48867034f3bed03f9a8209eff20c0`
- dependencyDigests: `{}`
- passages: p-441cd0bf1c71e8e3f9157777 (context), p-467244ffe31f33893a22bbed (cited), p-e8fd0bb3bf80e4140e548aa2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-467244ff-e31f-4389-aa22-bbeda7c49b02","kind":"obligation","title":"Spray equipment cleaning and solvent capture","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-467244ffe31f33893a22bbed","versionStart":"2006-08-01","quote":"§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies."}],"actor":{"text":"Operator cleaning spray guns or installations","evidenceIds":["e1"]},"action":{"text":"Provide a receptacle for rinsing liquids; use a closed automatic cleaner or a machine with equal or lower emissions when organic solvents are used.","evidenceIds":["e1"]},"conditions":[{"text":"Organic solvent condition applies to the cleaning equipment requirement.","evidenceIds":["e1"]}],"limitations":["Draft reading of the archived plain-text VLAREM II version; article scope, current consolidated and authentic publication, permit conditions, amendments, referenced annexes and transitional rules require verification. The role may be implicit in the passage; confirm the responsible actor. Empty arrays are not findings of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-lez-annex-gazette-2017-05-09 p-b8cdc3ef80e723c1b20dc955 (context by lk-12a93317)

```text
Art. 3. § 1er. L’examen de base est accessible aux personnes physi- Art. 3. § 1. De volgende natuurlijke personen worden toegelaten tot
ques suivantes : het basisexamen :
1° celles qui le présentent pour la première fois, sans avoir suivi la 1° zij die het voor de eerste maal afleggen zonder de bijhorende
formation initiale s’y rapportant; ou basisopleiding te hebben gevolgd; of
2° celles qui sont titulaires de l’attestation de formation initiale 2° zij die in het bezit zijn van een geldig attest van basisopleiding
valable pour le même type de phytolicence. voor hetzelfde type fytolicentie.
```

### flemish-lez-annex-gazette-2017-05-09 p-ac447c49f46d5cd9ecf1655d (cited by lk-12a93317)

```text
§ 2. L’Institut organise l’examen de base pour chaque type de § 2. Het Instituut richt het basisexamen voor elk type fytolicentie in
phytolicence de la manière suivante : als volgt :
1° il se déroule dans une infrastructure adaptée; 1° het gaat door in een aangepaste voorziening;
2° il consiste en une épreuve écrite qui couvre l’ensemble de la 2° het omvat een schriftelijke proef die alle stof bestrijkt die aan
matière visée par la formation initiale, de manière proportion- bod komt in de basisopleiding, evenredig met het opleidings-
nelle au programme de formation tel que visé à l’article 5, § 2 du programma zoals opgenomen in artikel 5, § 2 van voorliggend
présent arrêté, en accordant une pondération plus importante besluit, door de vragen betreffende de beroepspraktijk sterker te
aux questions touchant à la pratique professionnelle; laten doorwegen;
3° il a lieu au moins une fois par an pour chaque type de 3° het vindt minstens een keer per jaar plaats voor elk type
phytolicence. fytolicentie.
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55595
L’Institut délivre, dans les 10 jours ouvrables suivant la réception de Binnen de 10 werkdagen na het ontvangen van de aanvraag levert
la demande, une attestation d’inscription à toute personne souhaitant het Instituut een inschrijvingsattest aan elke persoon die wil deelnemen
participer à une édition de l’examen de base. Le ministre qui a aan een editie van het basisexamen. De minister bevoegd voor
l’Environnement dans ses attributions détermine le contenu et le format leefmilieu bepaalt de inhoud en de vorm van dit attest.
de cette attestation.
```

### flemish-lez-annex-gazette-2017-05-09 p-f6c5c56b5ad0e87c27fb7992 (cited by lk-12a93317)

```text
Art. 4. Lorsque le candidat obtient un résultat de minimum 70 % à Art. 4. Wanneer de kandidaat een resultaat van minstens 70%
l’examen de base, l’Institut délivre l’attestation de réussite valable pour behaalt op het basisexamen, dan levert het Instituut een geldig attest
le type de phytolicence concernée dans les 20 jours ouvrables de la fin van welslagen af voor het betreffende type fytolicentie, en dit binnen de
de l’examen. 20 werkdagen na afloop van het examen.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimal de cette attestation. minimale inhoud van dit attest.
CHAPITRE III. — Des formations initiales et continues HOOFDSTUK III. — Basis- en aanvullende opleidingen
re
Section 1 . — Du programme de formation Deel 1. — Het opleidingsprogramma
er
```

### flemish-lez-annex-gazette-2017-05-09 p-b0460f71c1d11f072990569d (context by lk-12a93317)

```text
Art. 5. § 1 . Les formations liées à la phytolicence portent sur les Art. 5. § 1. De opleidingen met betrekking tot de fytolicentie
matières définies à l’annexe II de l’ordonnance du 20 juin 2013 et sont behandelen de stof beschreven in bijlage II van de ordonnantie van
structurées en modules qui traitent des thématiques suivantes : 20 juni 2013 en worden opgebouwd in modules, die de volgende
onderwerpen behandelen :
1° La législation relative à l’utilisation des pesticides; 1° De wetgeving betreffende het gebruik van pesticiden;
2° Les éléments de botanique, d’écologie et de phytopathologie; 2° De plantkundige, ecologische en fytopathologische elementen;
3° Les dangers et risques des pesticides pour la santé humaine et 3° De gevaren en risico’s van pesticiden voor de volksgezondheid
pour l’environnement; en voor het leefmilieu;
4° La connaissance et l’utilisation des pesticides, en ce compris la 4° De kennis en het gebruik van pesticiden, inclusief de kennis van
connaissance des produits, l’utilisation du matériel d’applica- de producten, het gebruik van de apparatuur voor de toepas-
tion, la manipulation et le stockage des pesticides ainsi que la sing van pesticiden, de hantering en de opslag van pesticiden
gestion de leurs déchets; alsook het bijhorende afvalbeheer;
5° La gestion écologique et les méthodes alternatives aux pestici- 5° Het ecologische beheer en de alternatieven voor pesticidege-
des; bruik;
6° La lutte intégrée et les stratégies de protection des cultures. 6° De geïntegreerde gewasbescherming en bijhorende strategieën.
```

### brussels-phytolicence-training-decree-2017-03-31 p-c8be8a7016bceef5f11026e2 (context by lk-12a93317, lk-95436492, lk-f4e279fe, lk-a3b1430c)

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
Dossiernummer : 2017033118
Naar boven
Naar boven
```

### brussels-phytolicence-training-decree-2017-03-31 p-3728ec2b5358a99326993861 (cited by lk-12a93317, lk-95436492, lk-f4e279fe, lk-a3b1430c)

```text
Titel
2017011564
31 MAART 2017. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende de organisatie van het basisexamen, de basisopleiding en de aanvullende opleiding in het kader van de fytolicentie
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 9 mei 2017
Nummer: 2017011564
bladzijde: 55593
Dossiernummer: 2017-03-31/18
Inwerkingtreding : 19 mei 2017
Deze tekst wijzigt de volgende tekst:
2013031469
```

### brussels-phytolicence-training-decree-2017-03-31 p-db9afd23bcf9039e29eff470 (context by lk-12a93317, lk-95436492, lk-f4e279fe, lk-a3b1430c)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen en definities
```

### brussels-phytolicence-training-decree-2017-03-31 p-0f8ef8b8f8f1efb1529573a1 (context by lk-12a93317, lk-95436492, lk-f4e279fe, lk-a3b1430c)

```text
Art. 19. � 1. In afwijking van artikel 10 van voorliggend besluit kan de aanvraag tot erkenning van een aanvullende opleidingsactiviteit tot en met 31 december 2018 tot 20 werkdagen na de inrichting ervan worden ingediend, indien de opleidingsinstelling kan aantonen dat de voorwaarden in artikel 8, � 1, 1� tot 6� van voorliggend besluit werden nageleefd.
In dat geval is de in artikels 10 tot 12 van dit besluit beschreven procedure van toepassing, op basis van een aangepast aanvraagformulier.
Indien de aanvraag na afloop van de activiteit wordt goedgekeurd, beginnen de termijnen bedoeld in artikels 9, � 1, lid2 en � 3, en 16, �� 1 en 2 te lopen vanaf de kennisgeving van de erkenning door het Instituut.
� 2. In afwijking van artikel 10 van voorliggend besluit kan elke opleidingsactiviteit ingericht tussen de datum van inwerkingtreding van de fytolicentie, op 25 november 2015, en de datum van inwerkingtreding van voorliggend besluit, in aanmerking komen voor een erkenning.
In dit geval is de procedure die wordt beschreven in lid 2 van � 1 van dit artikel van toepassing.
HOOFDSTUK VIII. - Slotbepalingen
```

### brussels-phytolicence-training-decree-2017-03-31 p-9bd8e2752f934a4d4d173f0c (cited by lk-12a93317, lk-95436492, lk-f4e279fe, lk-a3b1430c)

```text
Art. 20. Artikelen 13 tot 16 van de ordonnantie van 20 juni 2013 treden in werking op dezelfde datum als voorliggend besluit.
```

### brussels-phytolicence-training-decree-2017-03-31 p-40450270baa224038ede532b (context by lk-12a93317, lk-95436492, lk-f4e279fe, lk-a3b1430c)

```text
Art. 21. De minister die bevoegd is voor Leefmilieu, is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. - Opleidingsprogramma.
(Beeld niet opgenomen om technische redenen, zie B.St. van 09-05-2017, p. 55602)
Art. N2. Bijlage 2. - Modaliteiten voor de organisatie van basisopleidingen en aanvullende opleidingsactiviteiten
Deel A. - Opstellen van het lesmateriaal 1. Het Instituut stelt voor elk type fytolicentie een syllabus samen die de stof opgenomen in het bijhorende opleidingsprogramma behandelt.
2. De syllabus wordt op een zodanige manier opgesteld dat elke themamodule apart gestudeerd kan worden; de syllabi voor module P3 zijn evenwel opgemaakt als aanvulling op de modules P2. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van het type fytolicentie in kwestie. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
3. Het Instituut voorziet ook aanvullend didactisch materiaal, zoals slideshows en multimediapresentaties, die de inhoud uit de syllabi op een overzichtelijke en visuele wijze voorstellen.
4. Voorts zal het Instituut de syllabi en al het didactisch materiaal regelmatig actualiseren, in functie van de ontwikkelingen binnen de betreffende materie en in het bijzonder van de wetenschappelijke en technische vooruitgang. Desgevallend licht het de opleidingsinstellingen erover in dat er een nieuwe versie van de syllabi en van het didactisch materiaal beschikbaar is.
5. Het Instituut stelt de syllabi en het bijhorende didactische materiaal vrij ter beschikking op zijn website.
Deel B. - Organisatie van de basisopleidingen 1. De opleidingsinstelling gebruikt uitsluitend de syllabi die het Instituut aanbiedt op zijn website. Die syllabi waarborgen de eenvormigheid van de inhoud van de basisopleidingen erkend door het Brussels Hoofdstedelijk Gewest en mogen niet gewijzigd worden.
2. De opleidingsinstelling mag wel het didactisch materiaal dat het Instituut aanbiedt, aanpassen. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling mag, op uitnodiging van het Instituut, suggereren welke aanpassingen ze eventueel als nodig acht aan de syllabi en aan het didactisch materiaal dat haar ter beschikking is gesteld.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele opleiding, door herhaaldelijk en op de manier die zij als de meest effici�nte beschouwt, de aanwezigheden op te nemen.
5. De opleidingsinstelling mag de opleidingen P2 "Professioneel gebruik" en P3 "Distributie/Voorlichting" gelijktijdig organiseren voor de gemeenschappelijke modules.
Deel C. - Organisatie van aanvullende opleidingsactiviteiten 1. De opleidingsinstelling maakt schriftelijk lesmateriaal op voor de opleidingsactiviteit die ze inricht. De informatie in de syllabi is helder en begrijpelijk en afgestemd op het doelpubliek van de activiteit. De bronnen en alle aanvullende documenten die nuttig zijn om de professionelen goed te informeren, worden duidelijk vermeld.
2. Bij herhaling van een activiteit met naleving van de erkenningsvoorwaarden, houdt de opleidingsinstelling het schriftelijk lesmateriaal actueel, teneinde rekening te houden met de ontwikkelingen binnen de materie, in het bijzonder met de wetenschappelijke en technische vooruitgang. Desgevallend licht ze het Instituut in van dat voornemen en legt ze de aangepaste documenten voor.
3. De opleidingsinstelling stelt het schriftelijke lesmateriaal ter beschikking van de deelnemers voorafgaand aan en uiterlijk bij het begin van de activiteit. Bijkomend schriftelijk materiaal, zoals verslagen van gesprekken of handelingen van colloquia, kunnen tevens ter beschikking worden gesteld van de deelnemers tot 60 werkdagen na de activiteit.
4. De opleidingsinstelling moet zich vergewissen van de aanwezigheid van de deelnemer tijdens de hele activiteit, door de aanwezigheden op te nemen bij het begin en het einde ervan, op de manier die zij als de meest effici�nte beschouwt.
5. De opleidingsinstelling bezorgt een kopie van het schriftelijke lesmateriaal aan het Instituut, dat het ter beschikking stelt op zijn website.
```

### flemish-lez-annex-gazette-2017-05-09 p-50006472d4a0b7825e6fbcf0 (context by lk-95436492, lk-f4e279fe)

```text
Section 3. — De la formation continue Deel 3. — De aanvullende opleiding
er
```

### flemish-lez-annex-gazette-2017-05-09 p-c09771de859b43a1d18bf4c3 (cited by lk-95436492)

```text
Art. 8. § 1 . Une activité de formation continue répond aux Art. 8. § 1. Een aanvullende opleidingsactiviteit moet aan de
conditions suivantes : volgende voorwaarden beantwoorden :
1° elle est organisée en Région de Bruxelles-Capitale et respecte les 1° ze wordt georganiseerd in het Brussels Hoofdstedelijk Gewest
conditions visées à l’article 16 de l’ordonnance du 20 juin 2013; en voldoet aan de voorwaarden opgenomen in artikel 16 van de
ordonnantie van 20 juni 2013;
2° elle vise la réduction des risques et des effets des pesticides sur 2° ze streeft naar het beperken van de risico’s en de gevolgen van
la santé humaine et l’environnement, en encourageant le pesticiden op de volksgezondheid en het leefmilieu, door
recours à la lutte intégrée contre les ennemis des cultures et aux geïntegreerde gewasbescherming en het gebruik van alterna-
méthodes ou techniques de substitution, telles que les moyens tieve benaderingswijzen of -technieken, zoals niet-chemische
non chimiques alternatifs aux pesticides; alternatieven voor pesticiden, aan te moedigen;
3° elle consiste en un cours, une formation, un exposé, une 3° ze heeft de vorm van een cursus, een opleiding, een uiteenzet-
conférence, un colloque, un symposium ou un stage. Ne sont ting, een conferentie, een colloquium, een symposium of een
pas des activités : les réunions de travail, les assemblées stage. Gelden niet als activiteit : werkvergaderingen, algemene
générales, les groupes d’échanges et d’études, les salons et les vergaderingen, gespreks- en studiegroepen, commerciële salons
foires commerciales; en beurzen;
4° elle dure un minimum de 3 heures. Une activité se déroulant sur 4° ze duurt minstens 3 duur. Een activiteit die langer dan een
plus d’une journée, comme par exemple un colloque, congrès volledige dag in beslag neemt, zoals een colloquium, een
ou stage, fait l’objet d’une analyse en ce qui concerne l’oppor- congres of een stage, moet onderzocht worden op de mogelijk-
tunité de la considérer comme une seule activité ou plusieurs heid om ze te beschouwen als een enkele activiteit dan wel als
activités distinctes; meerdere afzonderlijke activiteiten;
```

### flemish-lez-annex-gazette-2017-05-09 p-905cd498eaf74c25dfce5462 (context by lk-95436492)

```text
MONITEUR BELGE — 09.05.2017 — BELGISCH STAATSBLAD 55597
5° elle s’intègre dans une ou plusieurs des thématiques des 5° ze past binnen een of meerdere onderwerpen van de modules
modules visés à l’article 5, § 1er du présent arrêté et concerne, waarvan sprake in artikel 5, § 1 van voorliggend besluit en
approfondit ou complète le programme de formation détaillé à betreft, verdiept of vervolledigt het opleidingsprogramma
l’annexe I pour les mêmes thématiques; opgenomen in bijlage I voor dezelfde onderwerpen;
6° elle respecte, en ce qui concerne l’infrastructure, les formateurs, 6° ze voldoet, wat de voorziening, de lesgevers, de sprekers en de
les conférenciers et les organismes de formation, les conditions opleidingsinstellingen betreft, aan de voorwaarden opgenomen
visées à l’article 6, § 1er, 3° à 5° du présent arrêté; in artikel 6, § 1, 3° tot 5° van voorliggend besluit;
7° elle est sous la responsabilité d’un coordinateur pédagogique; 7° ze valt onder de verantwoordelijkheid van een pedagogisch
coördinator;
8° elle se déroule selon les modalités détaillées à l’annexe II, partie 8° ze verloopt volgens de bepalingen opgenomen in bijlage II,
C, que le ministre compétent pour l’Environnement peut mettre deel C, die de minister bevoegd voor Leefmilieu kan actualise-
à jour. ren.
```

### flemish-lez-annex-gazette-2017-05-09 p-43211bad58fa1485541da46b (context by lk-95436492)

```text
§ 2. Un organisme de formation peut organiser une activité de § 2. Een opleidingsinstelling mag een aanvullende opleidingsactivi-
formation continue, pour un ou plusieurs types de phytolicences, teit inrichten voor een of meerdere types fytolicenties, op voorwaarde
lorsque cette activité est reconnue selon la procédure décrite aux dat die activiteit erkend wordt volgens de procedure beschreven in
articles 10 à 12 du présent arrêté. artikelen 10 tot 12 van voorliggend besluit.
Chacun des modules d’une formation initiale peut également être Elke module van een basisopleiding kan ook erkend worden als een
reconnu comme une activité de formation continue lorsque les aanvullende opleidingsactiviteit indien aan de voorwaarden uit para-
conditions visées au paragraphe 1er du présent article sont respectées. graaf 1 van dit artikel is voldaan.
L’Institut peut organiser une activité de formation continue, pour un Het Instituut mag aanvullende opleidingen inrichten, voor een of
ou plusieurs types de phytolicences, dans le respect des conditions meerdere types fytolicenties, mits naleving van de voorwaarden
visées au paragraphe 1er du présent article. waarvan sprake in paragraaf 1 van dit artikel.
```

### flemish-lez-annex-gazette-2017-05-09 p-3774d72b41d857155048db51 (cited by lk-95436492)

```text
Art. 9. § 1er. Tout organisme de formation dont une activité de Art. 9. § 1. Elke opleidingsinstelling die een erkende aanvullende
formation continue est reconnue pour un type de phytolicence est opleidingsactiviteit aanbiedt voor een bepaald type fytolicentie, is
habilité à délivrer une attestation de formation continue pour le même gemachtigd om een attest van aanvullende opleiding af te leveren voor
type de phytolicence. hetzelfde type fytolicentie.
L’organisme de formation délivre ladite attestation au terme de De opleidingsinstelling levert het genoemde attest af aan het einde
l’activité, si le participant a assisté à l’entièreté de celle-ci, dans les van de activiteit, op voorwaarde dat de deelnemer ze volledig heeft
20 jours ouvrables de la fin de l’activité de formation. bijgewoond, binnen de 20 werkdagen na het einde van de opleidings-
activiteit.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimal de cette attestation. minimale inhoud van dit attest.
```

### flemish-lez-annex-gazette-2017-05-09 p-722f4645b7e18f86b191fe31 (cited by lk-95436492)

```text
§ 2. Dans le cas où un module de formation initiale est également § 2. Indien een module van de basisopleiding ook erkend wordt als
reconnu comme une activité de formation continue en application de aanvullende opleidingsactiviteit in toepassing van artikel 8, § 2, tweede
l’article 8, § 2, alinéa 2 du présent arrêté, il ne sera pas délivré lid van voorliggend besluit, dan zal er geen attest van aanvullende
d’attestation de formation continue aux personnes ayant suivi ledit opleiding worden afgeleverd aan de personen die de genoemde
module dans le cadre de leur formation initiale. module gevolgd hebben in het kader van hun basisopleiding.
```

### flemish-lez-annex-gazette-2017-05-09 p-37651a82e6e8ad0bc2c77f99 (context by lk-95436492)

```text
§ 3. Sans préjudice des dispositions du § 1er du présent article, tout § 3. Onverminderd de bepalingen uit § 1 van dit artikel, levert elke
organisme de formation dont une activité de formation continue est opleidingsinstelling met een erkende aanvullende opleidingsactiviteit
reconnue et traite de manière approfondie de la thématique de la die dieper ingaat op de toepasbare wetgeving binnen het Brussels
législation applicable sur le territoire de la Région de Bruxelles-Capitale Hoofdstedelijk Gewest betreffende het gebruik en de vermindering van
en matière d’utilisation et de réduction des pesticides (module visé à pesticiden (module waarvan sprake in artikel 5, § 1, 1° van voorliggend
l’article 5, § 1er, 1° du présent arrêté), délivre une attestation de besluit), een attest af van goede kennis van de Brusselse wetgeving, en
connaissance de la législation bruxelloise dans les 20 jours ouvrables à dit binnen de 20 werkdagen na het einde van de opleidingsactiviteit.
compter de la fin de l’activité de formation.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimal de cette attestation. minimale inhoud van dit attest.
Section 4. — De la reconnaissance Deel 4. — Erkenning
```

### flemish-lez-annex-gazette-2017-05-09 p-31293cb56a0fcef6f956d237 (context by lk-f4e279fe)

```text
§ 2. Un organisme de formation peut organiser une formation initiale, § 2. Een opleidingsinstelling mag een basisopleiding inrichten voor
pour un ou plusieurs types de phytolicences, lorsque cette formation een of meerdere types fytolicenties, op voorwaarde dat die opleiding
est reconnue selon la procédure décrite aux articles 10 à 12 du présent erkend wordt volgens de procedure beschreven in artikelen 10 tot 12
arrêté. van voorliggend besluit.
L’Institut peut organiser une formation initiale, pour un ou plusieurs Het Instituut mag een basisopleiding inrichten, voor een of meerdere
types de phytolicences, dans le respect des conditions visées au types fytolicenties, mits naleving van de voorwaarden waarvan sprake
paragraphe 1er du présent article. in de eerste paragraaf van dit artikel.
```

### flemish-lez-annex-gazette-2017-05-09 p-a6ab8d4e1896a9e6a5f322a3 (cited by lk-f4e279fe)

```text
Art. 7. Tout organisme de formation dont une formation initiale est Art. 7. Elke opleidingsinstelling met een erkende basisopleiding
reconnue pour un type de phytolicence est habilité à délivrer une voor een bepaald type fytolicentie, is gemachtigd om een attest van
attestation de formation initiale pour le même type de phytolicence. basisopleiding af te leveren voor hetzelfde type fytolicentie.
L’organisme de formation délivre ladite attestation aux participants De opleidingsinstelling levert het attest af aan de deelnemers die
qui ont assisté : aanwezig waren :
1° à l’ensemble des heures de cours, s’il s’agit d’une formation 1° tijdens alle lessen indien het gaat om een basisopleiding
initiale relative à la phytolicence P1 « Assistant usage profes- betreffende fytolicentie P1 ″Assistent professioneel gebruik″ of
sionnel » ou NP « Conseil/Distribution produits non profes- NP ″Voorlichting/Distributie niet-professionele producten″;
sionnels »;
2° à au moins 80 % des heures de cours théoriques et à la totalité 2° tijdens minstens 80% van de theorielessen en tijdens alle
des cours pratiques, s’il s’agit d’une formation initiale relative à praktijklessen, indien het gaat om een basisopleiding betref-
la phytolicence P2 « Usage professionnel » ou P3 fende fytolicentie P2 ″Professioneel gebruik″ of P3
« Conseil/Distribution ». ″Voorlichting/Distributie″.
L’attestation de formation initiale est délivrée dans les 20 jours Het attest van basisopleiding wordt afgeleverd binnen de 20 dagen
ouvrables de la fin de la formation. na voltooiing van de opleiding.
L’attestation de formation initiale a une durée de validité de 3 ans à Het attest van basisopleiding is geldig gedurende 3 jaar vanaf de
compter de sa délivrance et permet à son titulaire de présenter deux datum van afgifte en laat de houder toe om twee maal het basisexamen
fois l’examen de base. af te leggen.
Le ministre compétent pour l’Environnement détermine le format et De minister bevoegd voor Leefmilieu bepaalt de vorm en de
le contenu minimum de cette attestation. minimale inhoud van dit attest.
```

### brussels-pesticides-ordinance-2013-06-20 p-fcf60ad5f67b7a31a5c4e123 (context by lk-a3b1430c)

```text
Art. 12. De Regering legt de nodige maatregelen vast om te garanderen dat de professionele gebruikers, ongeacht het betrokken gebied, de in bijlage I gedefinieerde beginselen van ge�ntegreerde gewasbescherming toepassen.
De Regering kan de lijst van de in bijlage I bedoelde beginselen aanvullen.
HOOFDSTUK 4. - Opleiding
```

### brussels-pesticides-ordinance-2013-06-20 p-b81bd6728fdef4afde4ea0b3 (cited by lk-a3b1430c)

```text
Art. 13. � 1. Professionele gebruikers, distributeurs en voorlichters die hun activiteit uitoefenen of gevestigd zijn op het grondgebied van het Brussels Hoofdstedelijk Gewest moeten een grondige kennis hebben van de onderwerpen opgesomd in bijlage II, rekening houdend met de specifieke aansprakelijkheden en taken van de bedoelde fytolicentie.
Behalve voor fytolicentie type P2s (Specifiek professioneel gebruik) wordt de grondige kennis van de materies opgesomd in bijlage II aangetoond door het slagen voor het basisexamen bedoeld in artikel 14 in de zes jaar voorafgaand aan het indienen van de fytolicentie-aanvraag.
De houders van de diploma's bedoeld in artikel 31 van het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen die van minder dan zes jaar geleden dateren, worden eveneens geacht een grondige kennis over deze materies te bezitten.
De vernieuwing van een fytolicentie is ondergeschikt aan het volgen van de aanvullende opleiding bedoeld in artikel 16.
� 2. De Regering kan de lijst van materies bedoeld in bijlage II aanvullen.
```

### brussels-pesticides-ordinance-2013-06-20 p-9406d15d23043023038ec0c3 (cited by lk-a3b1430c)

```text
Art. 14. � 1. Het slagen voor het basisexamen geeft toegang tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik).
Voor elk van de fytolicenties bedoeld in het vorige lid wordt een basisexamen georganiseerd dat rekening houdt met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
� 2. Wie niet slaagt voor het basisexamen, kan zich opnieuw aanbieden nadat hij de in artikel 15 bedoelde basisopleiding op regelmatige wijze heeft gevolgd.
� 3. De Regering legt de modaliteiten voor dat examen vast.
```

### brussels-pesticides-ordinance-2013-06-20 p-29747dbceda005b4fced097f (cited by lk-a3b1430c)

```text
Art. 15. De basisopleiding met betrekking tot de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) duurt respectievelijk minimaal 120, 60, 16 en 16 uur.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
```

### brussels-pesticides-ordinance-2013-06-20 p-74b40278815c609a3ff994c2 (cited by lk-a3b1430c)

```text
Art. 16. De aanvullende opleiding voor de fytolicenties van type P3 (Distributie/Voorlichting), P2 (Professioneel gebruik), NP (Distributie/Voorlichting producten voor niet-professioneel gebruik) of P1 (Assistent professioneel gebruik) impliceert de deelname aan respectievelijk 6, 4, 2 en 3 opleidingsactiviteiten die een of meer in bijlage II bedoelde onderwerpen behandelen.
Ze omvat de materies bedoeld in bijlage II, rekening houdend met de taken en aansprakelijkheden van de houder van de betreffende fytolicentie.
De Regering organiseert de in dit artikel bedoelde opleiding. Ze bepaalt met name de inhoud van de opleiding voor elk type van fytolicentie.
HOOFDSTUK 5. - Voorlichting en sensibilisering
```

### brussels-pesticides-ordinance-2013-06-20 p-acaa02186817accef6ca22f7 (context by lk-a3b1430c)

```text
Art. 17. Het gewestelijk reductieprogramma voor pesticiden voorziet in de nodige maatregelen om zowel de professionele als de niet-professionele gebruikers te informeren, om voorlichtings- en sensibiliseringsprogramma's te bevorderen en te faciliteren, en om de ge�ntegreerde gewasbescherming en het gebruik van niet-chemische alternatieve methoden te bevorderen. De ter beschikking gestelde informatie betreft met name :
1� de risico's en eventuele acute en chronische gevolgen van het gebruik van pesticiden voor de gezondheid van de mens, de niet beoogde organismen, het grondwater dat gebruikt wordt of gebruikt kan worden voor de distributie van drinkwater en voor het leefmilieu;
2� de keuze en het gebruik van ge�ntegreerde gewasbescherming en niet-chemische alternatieve methodes; en
3� de reductie van de risico's bij de opslag en het gebruik van pesticiden.
```

### brussels-pesticides-ordinance-2013-06-20 p-94f415f804cd415240b43158 (cited by lk-a3b1430c)

```text
Art. 2. Deze ordonnantie is van toepassing op pesticiden die gewasbeschermingsmiddelen zijn in de zin van artikel 3, 4�, a).
```

### brussels-pesticides-ordinance-2013-06-20 p-bf2dd94b6642619e7a4bf07d (cited by lk-a3b1430c)

```text
Art. 3. Voor de toepassing van deze ordonnantie wordt verstaan onder :
1� " verordening nr. 1107/2009/EG " : verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
2� " Regering " : de Brusselse Hoofdstedelijke Regering;
3� " Instituut " : het Brussels Instituut voor Milieubeheer;
4� " pesticiden " :
a) de gewasbeschermingsmiddelen gedefinieerd in 5� van dit artikel;
b) de biociden gedefinieerd in 6� van dit artikel;
5� " gewasbeschermingsmiddelen " : de gewasbeschermingsmiddelen in de zin van verordening nr. 1107/2009/EG, namelijk : de middelen, in de vorm waarin ze aan de gebruiker geleverd worden, die geheel of gedeeltelijk bestaan uit werkzame stoffen, beschermstoffen of synergisten, en die bestemd zijn voor een van de volgende toepassingen :
a) de bescherming van planten of plantaardige producten tegen alle schadelijke organismen of het verhinderen van de werking van dergelijke organismen, tenzij deze middelen worden beschouwd als middelen die vooral om hygi�nische redenen worden gebruikt veeleer dan ter bescherming van planten of plantaardige producten;
b) het be�nvloeden van de levensprocessen van planten, zoals het be�nvloeden van hun groei, voor zover het niet gaat om nutritieve stoffen;
c) de bewaring van plantaardige producten, voor zover die stoffen of middelen niet onder bijzondere communautaire bepalingen inzake bewaarmiddelen vallen;
d) de vernietiging van ongewenste planten of delen van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
e) de beperking of voorkoming van de ongewenste groei van planten, met uitzondering van algen tenzij de producten op de bodem of in water worden gebruikt ter bescherming van planten;
6� " biociden " : de biociden zoals gedefinieerd in Richtlijn 98/8/EG van het Europees Parlement en de Raad van 16 februari 1998 betreffende het op de markt brengen van biociden, namelijk : werkzame stoffen en preparaten die, in de vorm waarin ze aan de gebruiker worden geleverd, een of meer werkzame stoffen bevatten en bestemd zijn om een schadelijk organisme te vernietigen, af te schrikken, onschadelijk te maken, de effecten daarvan te voorkomen of het op andere wijze langs chemische of biologische weg te bestrijden;
7� " pesticiden voor professioneel gebruik " : pesticiden goedgekeurd voor professioneel gebruik;
8� " pesticiden voor niet-professioneel gebruik " : pesticiden goedgekeurd voor amateurgebruik;
9� " professioneel gebruiker " : iedereen die pesticiden gebruikt bij de uitoefening van zijn beroepsactiviteit, en onder anderen de operatoren, technici, werkgevers en zelfstandigen en hun respectieve onderaannemers, zowel in de landbouwsector als in andere sectoren. De beheerders van openbare ruimten worden als professionele gebruikers beschouwd;
10� " niet-professioneel gebruiker " : iedereen die pesticiden gebruikt maar niet onder de definitie van 9� valt;
11� " distributeur " : iedere natuurlijke persoon of rechtspersoon die een pesticide op de markt brengt, onder anderen groothandelaars, kleinhandelaars, verkopers en leveranciers;
12� " voorlichter " : iedereen die voldoende kennis heeft verworven en advies verstrekt over de plaagbestrijding en het gebruik van pesticiden in alle veiligheid, ofwel in hoofde van zijn beroep, ofwel in het kader van een commerci�le dienstverlening, onder anderen zelfstandige private adviesdiensten en openbare adviesdiensten, commerci�le medewerkers, producenten van levensmiddelen en kleinhandelaars, indien van toepassing;
```

### brussels-pesticides-ordinance-2013-06-20 p-0a1f19539edb0305a8de14f4 (context by lk-a3b1430c)

```text
13� " beheerders van openbare ruimten " : elke overheidsdienst belast met het onderhoud en de bescherming van planten die zich in de openbare ruimten bevinden of elke natuurlijke of rechtspersoon die dergelijke diensten uitvoert voor rekening van overheidsdiensten;
14� " openbare ruimten " :
a) de parken en plantsoenen;
b) de goederen bedoeld in artikel 1 van de wet van 19 december 1854 houdende het Boswetboek, en dit ongeacht hun oppervlakte;
c) de wegranden, bermen en andere terreinen van het openbaar domein die deel uitmaken van de weg of erbij horen, autosnelwegen, spoorwegen, tramsporen en busbanen inbegrepen;
d) de oevers van waterlopen, vijvers, moerassen of alle andere wateren die tot het openbaar domein behoren;
e) de terreinen die al dan niet tot het openbaar domein behoren waarvan een overheid eigenaar, vruchtgebruiker, pachter, opstalhouder of huurder is en die voor openbaar nut worden gebruikt of horen bij een gebouw dat voor openbaar nut wordt gebruikt, met uitzondering van boomkwekerijen en tuinbouwinstallaties die uitsluitend voor openbare diensten zijn bestemd, de instellingen gelegen in het openbaar domein en die productie, onderzoek en onderwijs in land- en tuinbouw tot doel hebben, net als de plaatsen en gebouwen opgesomd in bijlage IV bij deze ordonnantie;
15� " plan voor het gebruik van pesticiden in openbare ruimten " : een programma uitgewerkt door een beheerder van openbare ruimten die pesticiden wenst te gebruiken conform de bepalingen van deze ordonnantie;
16� " gewasbedreigende organismen " : organismen die schadelijk zijn voor de planten en culturen en bestreden worden met pesticiden;
17� " ge�ntegreerde gewasbescherming " : de zorgvuldige afweging van alle beschikbare gewasbeschermingsmethoden, gevolgd door de integratie van passende maatregelen die de ontwikkeling van populaties van schadelijke organismen tegengaan, het gebruik van gewasbeschermingsmiddelen en andere vormen van interventie tot economisch en ecologisch verantwoorde niveaus beperkt houden en het risico voor de gezondheid van de mens en voor het milieu tot een minimum beperken. Bij de ge�ntegreerde gewasbescherming ligt de nadruk op de groei van gezonde gewassen, waarbij de landbouwecosystemen zo weinig mogelijk worden verstoord en natuurlijke plaagbestrijding wordt aangemoedigd;
18� " niet-chemische alternatieve methoden " : alle methoden die een alternatief vormen voor chemische pesticiden voor gewasbescherming en plaagbestrijding, zoals onder meer fysische, mechanische of biologische bestrijdingsmethoden en elke preventiemethode die het gebruik van chemische pesticiden overbodig maken;
19� " invasieve soorten " : de soorten gedefinieerd in artikel 3, 45� van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud;
20� " apparatuur voor de toepassing van pesticiden " : apparaat dat specifiek is bestemd voor de toepassing van pesticiden, inclusief hulpstukken die essentieel zijn voor de doeltreffende werking daarvan, zoals spuitdoppen, manometers, filters, zeven en toebehoren voor het schoonmaken van tanks;
21� " bufferzone " : een zone met passende afmetingen waarin de opslag en toepassing van gewasbeschermingsmiddelen verboden is;
22� " onverbouwbare terreinen met bedekking " : oppervlakken bedekt met tegels, beton, gestabiliseerd zand, dolomiet, grind of ballast, zoals onder meer trottoirs, pleinen, bermen, spoorwegen, wegen;
23� " mulle terreinen die permanent onverbouwd blijven " : mulle oppervlakken die niet voor de landbouw bestemd zijn en die niet ingezaaid of beplant worden op korte termijn, dit is gedurende een periode van 6 tot 12 maanden;
24� de termen " oppervlaktewater " en " grondwater " hebben dezelfde betekenis als in de ordonnantie van 20 oktober 2006 tot opstelling van een kader voor het waterbeleid;
25� " kwetsbare groepen " : de personen gedefinieerd in artikel 3, 14) van verordening nr. 1107/2009/EG, namelijk : personen die specifieke aandacht behoeven als het gaat om de beoordeling van acute en chronische gevolgen van gewasbeschermingsmiddelen voor de gezondheid. Maken deel uit van deze groepen : zwangere en zogende vrouwen, ongeboren kinderen, zuigelingen en kinderen, senioren en werknemers en inwoners die sterk aan pesticiden blootgesteld worden op lange termijn;
26� " fytolicentie " : een certificaat uitgereikt door de federale autoriteit voor professioneel gebruik of distributie van of voorlichting over pesticiden, conform het koninklijk besluit van 19 maart 2013 ter verwezenlijking van een duurzaam gebruik van gewasbeschermingsmiddelen en toevoegingsstoffen;
27� " risico-indicatoren " : het resultaat van een berekeningsmethode gebruikt om na te gaan welke risico's pesticiden vertegenwoordigen voor de gezondheid van de mens en/of het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-9df7df5c1615dade78606365 (context by lk-a3b1430c)

```text
Artikel 1. Deze ordonnantie regelt een materie bedoeld in artikel 39 van de Grondwet en is de omzetting van Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden.
Deze ordonnantie beoogt de risico's en de effecten van het gebruik van pesticiden voor de menselijke gezondheid en het milieu te verminderen, met name door het gebruik van de gevaarlijkste pesticiden te verbieden, door erop toe te zien dat het gebruik van pesticiden gebeurt zonder aantasting van de menselijke gezondheid en het milieu, en door het gebruik van ge�ntegreerde gewasbescherming en alternatieve benaderingswijzen of technieken, zoals niet-chemische alternatieven voor pesticiden, aan te moedigen.
De Regering mag de pesticiden bepalen waarvan het gebruik is verboden vanwege de risico's die ze inhouden voor de menselijke gezondheid of voor het leefmilieu.
```

### brussels-pesticides-ordinance-2013-06-20 p-3774fafcbc0b9839e628f5ac (context by lk-a3b1430c)

```text
Art. 21. � 1. De Regering stelt de lijst op van de risico-indicatoren bedoeld om het gebruik van pesticiden op te volgen.
� 2. Ze wijst met name de prioritaire punten aan, zoals werkzame stoffen, teelten, gebieden of praktijken die een specifieke aandacht vereisten, net als de goede praktijken die als voorbeeld genoemd kunnen worden om de doelstellingen van deze ordonnantie te bereiken.
HOOFDSTUK 8. - Strafsancties
```

### brussels-pesticides-ordinance-2013-06-20 p-2e55146f8688f0cda92cdeec (cited by lk-a3b1430c)

```text
Art. 22.Wordt bestraft [1 de straf voorzien in artikel 31, � 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1, degene die :
a) de artikelen 6 tot en met 12 van de ordonnantie en de uitvoeringsbesluiten schendt;
b) onverminderd de federale bevoegdheden inzake de controle van de fytolicenties, de voorwaarden niet naleeft inzake de opleiding voorgeschreven in de artikelen 13 tot en met 16 van de ordonnantie en de uitvoeringsbesluiten;
c) de voorschriften niet naleeft inzake de hantering en opslag van pesticiden, net als de verwerking van de verpakking en restanten van producten gedefinieerd in de artikelen 19 en 20 van de ordonnantie en de uitvoeringsbesluiten.
----------
(1)<ORD 2014-05-08/54, art. 132, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
HOOFDSTUK 9. - Vergoedingen
```

### brussels-pesticides-ordinance-2013-06-20 p-424575264146dd2b902e9266 (context by lk-a3b1430c)

```text
Art. 23. De Regering kan een vergoeding opleggen bedoeld tot dekking voor de werkelijke kosten voor de organisatie van het basisexamen en de opleidingen bedoeld in de artikelen 13 tot en met 16 van deze ordonnantie en de uitvoeringsbesluiten.
HOOFDSTUK 10. - Wijzigings-, opheffings- en slotbepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-3b9b9a2d18feb320c241ce6e (cited by lk-cb2e1073)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1� "ordonnantie": de ordonnantie van 20 juni 2013 betreffende een pesticidegebruik dat verenigbaar is met de duurzame ontwikkeling van het Brussels Hoofdstedelijk Gewest;
2� "gewasbeschermingsmiddelen met een laag risico": om het even welk gewasbeschermingsmiddel zoals bedoeld in artikel 47 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
3� "basisstof": om het even welke basisstof zoals bedoeld in artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad;
4� " gewasbeschermingsmiddel dat in de biologische landbouw mag worden gebruikt": om het even welk gewasbeschermingsmiddel dat uitsluitend werkzame stoffen bevat die mogen worden gebruikt in de biologische landbouw, overeenkomstig bijlage I van uitvoeringsverordening (EU) 2021/1165 van de Commissie van 15 juli 2021 betreffende de toelating van bepaalde producten en stoffen voor gebruik in de biologische productie en de opstelling van de lijsten van die producten en stoffen;
5� "plantaardige productie": de beroepsactiviteit betreffende het inzaaien, het aanplanten, het onderhoud of de oogst van planten of plantaardige producten voor ofwel commerci�le doeleinden, ofwel zelfproductie wanneer het gaat om openbare diensten, met inbegrip van landbouw, tuinbouw, de productie van voeder-, sier- of energiegewassen, of elk ander type van marktgewassen, met inbegrip van de gewassen die verwant zijn met de teelt van landbouwhuisdieren;
6� "oppervlak voor plantaardige productie": een doorlopend stuk grond, in volle grond of bovengronds, bestemd voor plantaardige productie, met uitsluiting van agro-ecologische infrastructuren die eraan grenzen zoals hagen, poelen, bloemenstroken of met gras bezaaide perceelsranden;
7� "exploitatie": het geheel, al dan niet doorlopend, van de oppervlakken voor plantaardige productie en de eraan grenzende agro-ecologische infrastructuren, die onder de verantwoordelijkheid staan van een producent en waarvan de zetel geografisch gezien identificeerbaar is door een adres;
8� "producent": de natuurlijke persoon, de groep van natuurlijke personen of de rechtspersoon die de juridische en economische verantwoordelijkheid draagt voor de exploitatie, ongeacht of die persoon zelf al dan niet de werkzaamheden van plantaardige productie verricht, en die een professionele gebruiker is of kan zijn;
9� "publiekelijk toegankelijke ruimte": eender welke ruimte die toegankelijk is voor personen, volledig of gedeeltelijk, met inbegrip van de delen die onder het privaatrecht vallen voor zover ze op terugkerende basis toegankelijk worden gemaakt voor het publiek, ofwel omdat de personen worden geacht gewoonlijk toegang te hebben tot de bewuste plaats, met name in het kader van vrijetijdsbesteding of werk, ofwel omdat ze er worden toegelaten of er toegang toe hebben zonder daartoe individueel te zijn uitgenodigd.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a5c55e3ec9739a6bf12c034b (cited by lk-cb2e1073)

```text
Art. 2. � 1. Alleen het gebruik van gewasbeschermingsmiddelen met een laag risico is toegestaan in het Brussels Hoofdstedelijk Gewest.
� 2. In afwijking van paragraaf 1 mogen andere gewasbeschermingsmiddelen dan die met een laag risico worden gebruikt in het Brussels Hoofdstedelijk Gewest onder de voorwaarden zoals bedoeld in artikel 9, �� 1 en 4, van de ordonnantie.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-9f0486a9efbb3b6f222c0044 (cited by lk-cb2e1073)

```text
Art. 3. � 1. In afwijking van artikel 2 is het gebruik door de producenten van alle gewasbeschermingsmiddelen die in de biologische landbouw mogen worden gebruikt toegestaan op de oppervlakken voor plantaardige productie onverminderd artikel 6 tot 8, 12 en 19 van de ordonnantie.
� 2. In afwijking van artikel 2, onverminderd artikel 6 tot 8 en artikel 12 van de ordonnantie, is het gebruik van basisstoffen toegestaan zonder andere voorwaarden dan die welke desgevallend worden vastgesteld in de federale mededeling die volgt op de goedkeuring van de stof overeenkomstig artikel 23 van verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen en tot intrekking van de Richtlijnen 79/117/EEG en 91/414/EEG van de Raad.
� 3. In afwijking van artikel 2 kan de Minister, op voorstel van Leefmilieu Brussel, tijdelijke vrijstellingen voor maximaal 1 jaar toestaan om bepaalde andere gewasbeschermingsmiddelen dan deze bedoeld in de artikelen 2 en 3, � 1, te gebruiken, om als laatste redmiddel te strijden tegen de schadelijke organismen die hij bepaalt, wanneer een dergelijke maatregel nodig is wegens een uitzonderlijke noodsituatie op het vlak van gewasbescherming die niet met andere redelijke middelen kan worden bestreden. De afwijking kan onder dezelfde voorwaarden worden verlengd, zolang de situatie die de toekenning ervan rechtvaardigde, voortduurt.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-54c6428dcc29edf62d96a294 (cited by lk-cb2e1073)

```text
Art. 4. Voor elk gebruik in een publiekelijk toegankelijke ruimte van andere gewasbeschermingsmiddelen dan gewasbeschermingsmiddelen met een laag risico, toegestaan overeenkomstig artikel 2, � 2, of artikel 3, �� 1 en 3, zijn de voorwaarden bedoeld in artikel 10 van de ordonnantie van toepassing.
HOOFDSTUK II. - Toevoeging van gebruiksvoorwaarden in artikel 9, � 4, van de ordonnantie
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-f8472ad5ad8e3b9464339b53 (cited by lk-cb2e1073)

```text
Art. 5. De gebruiksvoorwaarden zoals vastgesteld in artikel 9, � 4, van de ordonnantie worden aangevuld met onderstaande voorwaarden:
- de eigenaar en/of beheerder van het te behandelen gebied vergewist zich ervan dat de persoon die de pesticiden gebruikt, voorafgaand de uitzonderlijke toepassing meldt aan Leefmilieu Brussel, per e-mail met vermelding van de datum, het ondernemingsnummer van het bedrijf dat de toepassing uitvoert, de reden zoals bedoeld in artikel 9, � 1, van de ordonnantie en de naam van het product, ten minste 2 werkdagen v��r de geplande datum van gebruik.
De Minister kan het formaat en de communicatiekanalen voor deze kennisgeving bepalen.
HOOFDSTUK III. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-446ff841f1256994ff843794 (context by lk-cb2e1073)

```text
Art. 6. In artikel 5, tweede lid, van het besluit van de regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden "dan is de opslag" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-15d13d934b36a9bb3671938e (context by lk-cb2e1073)

```text
Art. 7. In artikel 8, tweede lid, van hetzelfde besluit worden tussen de woorden "artikel 9 van de ordonnantie van 20 juni 2013" en de woorden ", dan is de hantering" de woorden "of in afwijking van de verboden zoals vastgesteld door de Regering in toepassing van artikel 1 van de ordonnantie van 20 juni 2013" ingevoegd.
HOOFDSTUK 4. - Slotbepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-180df51dda5bcc5f252becfe (cited by lk-cb2e1073)

```text
Art. 8. De artikelen 2, 3 en 4 treden in werking op de eerste dag van de dertiende maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-628544ef645a1ebcce64f842 (cited by lk-cb2e1073)

```text
Artikel 2 wordt voor oppervlakken voor plantaardige productie voor het eerst toegepast vanaf de drie�nzeventigste maand die volgt op de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-fd581e8555f3c269ff52a6dc (context by lk-cb2e1073)

```text
Art. 9. De minister die bevoegd is voor Leefmilieu is belast met de uitvoering van dit besluit.
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-ffefc435d93281376bda9034 (context by lk-cb2e1073)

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
Dossiernummer : 2024060607
Naar boven
Naar boven
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-a92553b65c94b748fa7e75e3 (cited by lk-cb2e1073)

```text
Titel
2024006081
6 JUNI 2024. - Besluit van de Brusselse Hoofdstedelijke Regering tot reglementering van het gebruik van gewasbeschermingsmiddelen, behalve die met een laag risico, tot toevoeging van gebruiksvoorwaarden aan de afwijkingen bedoeld in artikel 9 van de ordonnantie van 20 juni 2013 en tot wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 16 juli 2015 betreffende de opslag en hantering van gewasbeschermingsmiddelen alsook het beheer van hun afval door professionele gebruikers
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 17 juli 2024
Nummer: 2024006081
bladzijde: 85717
Dossiernummer: 2024-06-06/07
Inwerkingtreding : 27 juli 2024
Deze tekst wijzigt de volgende tekst:
2015031494
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-7c5cb27cd05c03ebf250cdbd (context by lk-cb2e1073)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### brussels-plant-protection-low-risk-decree-2024-06-06 p-6872354fed11a95f092e08ef (context by lk-cb2e1073)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
```

### eu-machinery-directive-2006-42 p-7eb5932ddcbf0dae8a0629f9 (context by lk-d5a3b8f3)

```text
a)
de machine moet zodanig zijn ontworpen, gebouwd of uitgerust dat het te bewerken stuk veilig kan worden geplaatst en geleid; indien het werkstuk met de hand op een werkbank wordt gehouden, moet deze gedurende de bewerking voldoende stabiliteit voor het werkstuk bieden en mag zij de verplaatsing van het werkstuk niet hinderen;
b)
indien de machine gebruikt zou kunnen worden in omstandigheden waarin het gevaar van uitgeworpen werkstukken of delen daarvan bestaat, moet zij zodanig zijn ontworpen, gebouwd of uitgerust dat het uitwerpen wordt voorkomen of, indien dit niet mogelijk is, dat het uitgeworpen materiaal geen gevaar voor de bediener en/of de blootgestelde personen oplevert;
c)
de machine moet zijn uitgerust met automatische remmen die het werktuig binnen voldoende korte tijd tot stilstand brengen, wanneer gevaar voor contact met het werktuig bestaat terwijl dit vertraagt;
d)
wanneer het werktuig deel uitmaakt van een niet geheel automatische machine, moet deze zodanig zijn ontworpen en gebouwd dat het risico van ongewilde verwondingen wordt voorkomen of verminderd.
▼M2
2.4. MACHINES VOOR DE TOEPASSING VAN PESTICIDEN
2.4.1. Definitie
„Machines voor de toepassing van pesticiden”: machines die specifiek bedoeld zijn voor de toepassing van gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad van 21 oktober 2009 betreffende het op de markt brengen van gewasbeschermingsmiddelen ( 10 ).
2.4.2. Algemeen
De fabrikant van machines voor de toepassing van pesticiden of diens gemachtigde garandeert dat er een beoordeling wordt uitgevoerd van de risico’s van onopzettelijke blootstelling van het milieu aan pesticiden, in overeenstemming met de risicobeoordelings- en risicobeperkingsprocedure waarnaar wordt verwezen in punt 1 van de algemene beginselen.
Bij het ontwerp en de bouw van machines voor de toepassing van pesticiden moet rekening worden gehouden met de resultaten van de in de eerste alinea bedoelde risicobeoordeling, zodat de machines kunnen worden bediend, afgesteld en onderhouden zonder dat het milieu onopzettelijk wordt blootgesteld aan pesticiden.
Lekken moeten te allen tijde worden voorkomen.
2.4.3. Controles en monitoring
Het moet mogelijk zijn de toepassing van pesticiden vanaf de bedieningsplaats op een gemakkelijke en nauwkeurige manier te controleren, te monitoren en onmiddellijk stop te zetten.
2.4.4. Vullen en leegmaken
De machines moeten zodanig ontworpen en gebouwd zijn dat het nauwkeurig vullen met de noodzakelijke hoeveelheid pesticiden wordt vergemakkelijkt en gemakkelijk en volledig leegmaken is gewaarborgd, terwijl morsen van pesticide en verontreiniging van de waterbron tijdens deze handelingen worden voorkomen.
```

### eu-machinery-directive-2006-42 p-34ccaa1c6d3a6e580c6718e7 (cited by lk-d5a3b8f3, lk-f0aa3c57)

```text
2.4.5. Toepassing van pesticiden
2.4.5.1. Dosering
De machines moeten uitgerust zijn met een voorziening waarmee de dosering gemakkelijk, precies en betrouwbaar kan worden ingesteld.
2.4.5.2. Verspreiding, afzetting en drift van pesticiden
De machines moeten zodanig ontworpen en gebouwd zijn dat de pesticiden worden verspreid over de doelgebieden, zodat verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt. In voorkomend geval moet worden gezorgd voor een gelijkmatige verspreiding en homogene afzetting.
2.4.5.3. Tests
Om na te gaan of de relevante onderdelen van de machines beantwoorden aan de in de punten 2.4.5.1 en 2.4.5.2 vermelde vereisten, moet de fabrikant of diens gemachtigde voor elk betrokken type machine passende tests uitvoeren of laten uitvoeren.
2.4.5.4. Verliezen tijdens stilstand
De machines moeten zodanig zijn ontworpen en gebouwd dat verlies van pesticide bij uitgeschakelde spuitfunctie wordt voorkomen.
2.4.6. Onderhoud
2.4.6.1. Schoonmaken
De machines moeten zodanig zijn ontworpen en gebouwd dat zij eenvoudig en grondig kunnen worden schoongemaakt zonder het milieu te verontreinigen.
2.4.6.2. Onderhoudsbeurten
De machines moeten zodanig zijn ontworpen en gebouwd dat de vervanging van versleten onderdelen wordt vergemakkelijkt, zonder het milieu te verontreinigen.
2.4.7. Controles
De nodige meetinstrumenten moeten op eenvoudige wijze op de machines kunnen worden bevestigd om de goede werking van de machine te kunnen controleren.
2.4.8. Markering van spuitdoppen, zeven en filters
Spuitdoppen, zeven en filters moeten gemarkeerd worden zodat het type en de maat ervan duidelijk kunnen worden vastgesteld.
2.4.9. Aanduiding van gebruikt pesticide
In voorkomend geval moeten de machines uitgerust zijn met een specifieke plaats waar de bediener de naam van het pesticide dat op dat moment in de machine zit, kan bevestigen.
```

### eu-machinery-directive-2006-42 p-e3a40ed350dc690956c1f770 (cited by lk-d5a3b8f3, lk-f0aa3c57)

```text
2.4.10. Gebruiksaanwijzing
De gebruiksaanwijzing moet de volgende informatie verschaffen:
a)
voorzorgsmaatregelen die bij het mengen, laden, toedienen, leegmaken, schoonmaken en bij onderhouds- en transportwerkzaamheden moeten worden genomen om verontreiniging van het milieu te voorkomen;
b)
gedetailleerde gebruiksomstandigheden voor de verschillende beoogde gebruiksomgevingen, met inbegrip van de daarmee gepaard gaande voorbereiding en vereiste instelling om ervoor te zorgen dat het pesticide wordt afgezet op doelgebieden, verliezen op andere gebieden tot een minimum worden beperkt en drift van pesticiden in het milieu voorkomen wordt, en, in voorkomend geval, om een gelijkmatige verspreiding, en homogene afzetting van het pesticide te verzekeren;
c)
de verschillende typen en maten van spuitdoppen, zeven en filters die met de machines kunnen worden gebruikt;
d)
de frequentie van de controles en de criteria en methode voor de vervanging van onderdelen die aan slijtage onderhevig zijn waardoor de correcte werking van de machine wordt beïnvloed, zoals spuitdoppen, zeven en filters;
e)
specificatie van de kalibratie, het dagelijks onderhoud, de winterse voorbereidingswerkzaamheden en andere controles die nodig zijn om de correcte werking van de machine te garanderen;
f)
typen pesticiden die aanleiding kunnen geven tot een verkeerde werking van de machine;
g)
een vermelding dat de bediener op de in punt 2.4.9 vermelde specifieke plaats de naam van het pesticide dat op dat moment in de machine zit, moet aanbrengen;
h)
de aansluiting en het gebruik van speciale apparatuur of toebehoren en de noodzakelijke voorzorgsmaatregelen die moeten worden getroffen;
i)
een vermelding dat de machine onderworpen kan zijn aan nationale eisen betreffende regelmatige controle door daarmee belaste instanties, zoals vastgelegd in Richtlijn 2009/128/EG van het Europees Parlement en de Raad van 21 oktober 2009 tot vaststelling van een kader voor communautaire actie ter verwezenlijking van een duurzaam gebruik van pesticiden ( 11 );
```

### eu-machinery-directive-2006-42 p-59600590ae86543e3ea22cbb (context by lk-f0aa3c57)

```text
j)
de delen van de machine die moeten worden gecontroleerd om de correcte werking ervan te waarborgen;
k)
instructies voor de aansluiting van de nodige meetinstrumenten.
▼B
3. AANVULLENDE ESSENTIËLE VEILIGHEIDS- EN GEZONDHEIDSEISEN OM DE GEVAREN TE VERHELPEN TE WIJTEN AAN DE MOBILITEIT VAN MACHINES
Machines waaraan gevaren in verband met de mobiliteit zijn verbonden, moeten aan alle in dit hoofdstuk opgenomen essentiële veiligheids- en gezondheidseisen voldoen (zie Algemene beginselen, punt 4).
3.1. ALGEMEEN
3.1.1. Definities
a)
„Machine waaraan gevaren in verband met haar mobiliteit zijn verbonden”:
—
een machine waarvan de werking vereist hetzij een mobiliteit bij het werk hetzij een continue of halfcontinue verplaatsing langs een reeks vaste werklocaties,
—
een machine die zonder verplaatsing werkt, maar die kan zijn voorzien van middelen om haar gemakkelijker te doen verplaatsen van de ene plaats naar de andere.
b)
„Bestuurder”: een bediener die belast is met het verplaatsen van een machine. De bestuurder kan hetzij door de machine worden meegevoerd, hetzij de machine te voet begeleiden, hetzij de machine op afstand bedienen.
3.2. WERKPLEKKEN
3.2.1. Bestuurdersplaats
Het zicht vanaf de bestuurdersplaats moet zodanig zijn dat de bestuurder de machine met haar gereedschappen in de voorzienbare werkomstandigheden veilig kan doen werken zonder dat hijzelf of andere personen aan gevaar worden blootgesteld. Indien nodig moeten risico's wegens ontoereikend direct zicht, met behulp van passende middelen worden weggenomen.
```

### flemish-vlarem-ii-1995 p-93babcbeab799e994ba730f9 (context by lk-441cd0bf)

```text
ART. 5.4.3.2.4. (vanaf 2006-08-01)
```

### flemish-vlarem-ii-1995 p-441cd0bf1c71e8e3f9157777 (cited by lk-441cd0bf, lk-467244ff)

```text
§ 1. Alle spuitwerk moet worden uitge­voerd met toestellen die een aanbren­grendement hebben van ten minste 65 %. Tijdens het spuiten wordt de luchttoevoer inge­steld zodat een druk van 70 kPa aan de luchtkap van het spuitpistool niet overschreden wordt. Elke inrichting beschikt over een meettoestel om die druk te kunnen meten.
Andere spuitapparatuur mag gebruikt worden, als aan­getoond kan worden dat bedekkingsmiddelen kunnen worden aangebracht met een spuitrendement van ten minste 65 %.
```

### flemish-vlarem-ii-1995 p-467244ffe31f33893a22bbed (cited by lk-441cd0bf, lk-e8fd0bb3, lk-467244ff)

```text
§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies.
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (cited by lk-e8fd0bb3, lk-467244ff)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (context by lk-e8fd0bb3)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

