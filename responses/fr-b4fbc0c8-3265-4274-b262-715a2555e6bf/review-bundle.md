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
  "seconds": 9.7,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 }
]
```

## lk-a8f22151-3ff3-4651-8fae-dde48bebb87f

- inputSha256: `dedf82602ccf2f2c8d2ac98a6cd5d9ac26f55491fdfb1132704585c0622daa11`
- dependencyDigests: `{"lk-3744d36d-8034-47f3-b71a-3f8bcd95965e": "dd5aaea6bbe53c336d98fcfc2a487dba15fb6a68275bddf880909df988eba430"}`
- passages: wellbeing-at-work-code-2017/p-19251975ec089da0411d6fa6 (context), wellbeing-at-work-code-2017/p-074154ba2b0e41c58a02261e (cited), wellbeing-at-work-code-2017/p-5d695206095e4b996595e80f (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (context), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (cited), wellbeing-at-work-code-2017/p-51455303ad40b1e13002c864 (context), wellbeing-at-work-code-2017/p-52682db42f0d3c8b54006529 (context), wellbeing-at-work-code-2017/p-4d27a86a043db8ab1f34df0e (cited), wellbeing-at-work-code-2017/p-1f896527baf211fd80253e28 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8f22151-3ff3-4651-8fae-dde48bebb87f","kind":"obligation","title":"An EDTC must inform the employer of every subcontracting, and the subcontracting must be acceptable to the employer (Code art. II.5-13, § 3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-074154ba2b0e41c58a02261e","quote":"Deze titel is van toepassing op de EDTC."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"EDTC : externe dienst voor technische controles op de werkplaats als bedoeld in artikel 40, "},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4d27a86a043db8ab1f34df0e","quote":"De EDTC brengt de werkgever op de hoogte van elke uitbesteding."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4d27a86a043db8ab1f34df0e","quote":"De uitbesteding moet voor de werkgever aanvaardbaar zijn."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"An approved external service for technical inspections at the workplace (EDTC; art. I.1-3, 12°), to which Title II.5 applies (art. II.5-1).","evidenceIds":["e1","e2"]},"action":{"text":"Inform the employer of each subcontracting.","evidenceIds":["e3"]},"conditions":[{"text":"The subcontracting must be acceptable to the employer.","evidenceIds":["e4"]}],"limitations":["Research package rq-fc4fd9141cf14c8788f67275323fbae4 (wellbeing-at-work-code-2017). Passages: p-4d27a86a043db8ab1f34df0e (Art. II.5-13), p-074154ba2b0e41c58a02261e (Art. II.5-1), p-0701321eb9b851f63a8831d9 (Art. I.1-3).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","This duty binds the EDTC, not the construction company; a company that engages an EDTC is affected only as the recipient.","The text does not say when the information must be given, how the employer expresses that the subcontracting is acceptable, or what follows if it is not; that stays unknown here.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: split from the compound record lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f, which two blind Opus initial reviews (run-lr5-opus-w4-75a8-a and -b, 12 December 2026) found joined three articles with two actors and different triggers (EDTC report content, art. II.5-11; late-inspection notice and the employer's information of the Committee, art. II.5-12; subcontracting, art. II.5-13) and recorded the subcontracting rule as a condition of the report duty. This successor states only art. II.5-13, § 3."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f","evidenceIds":["e3"],"note":"Atomic successor: art. II.5-13, § 3, which the original recorded as a condition of the report duty."},{"type":"DEPENDS_ON","target":"lk-3744d36d-8034-47f3-b71a-3f8bcd95965e","evidenceIds":["e3"],"note":"Subcontracting is itself limited by art. II.5-13, § 1 (recorded in the target)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.5-1, Art. I.1-3, Art. II.5-13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b6283a65-1440-4807-82db-09b37edc8e7f

- inputSha256: `5f67dfb636dd464a9319f2d469c9da38ad54d98ce4a52bdaf00a617a7be3b6e1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-19251975ec089da0411d6fa6 (context), wellbeing-at-work-code-2017/p-074154ba2b0e41c58a02261e (cited), wellbeing-at-work-code-2017/p-5d695206095e4b996595e80f (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (context), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (cited), wellbeing-at-work-code-2017/p-51455303ad40b1e13002c864 (context), wellbeing-at-work-code-2017/p-5687512baa82e8e41236f398 (context), wellbeing-at-work-code-2017/p-a532e54f307203f8c2ff7537 (cited), wellbeing-at-work-code-2017/p-52682db42f0d3c8b54006529 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6283a65-1440-4807-82db-09b37edc8e7f","kind":"obligation","title":"An approved external service for technical inspections (EDTC) must state clearly in each report the conclusions of the inspection, any measures the company must carry out, and the date before which the next inspection must take place (Code art. II.5-11)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-074154ba2b0e41c58a02261e","quote":"Deze titel is van toepassing op de EDTC."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"EDTC : externe dienst voor technische controles op de werkplaats als bedoeld in artikel 40, "},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a532e54f307203f8c2ff7537","quote":"In elk verslag wordt duidelijk vermeld welke de conclusies van de controle zijn en welke maatregelen het bedrijf eventueel moet uitvoeren."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a532e54f307203f8c2ff7537","quote":"Tevens wordt in het verslag vermeld voor welke datum de volgende controle moet plaatsvinden."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-074154ba2b0e41c58a02261e","quote":"De in het eerste lid bedoelde technische controles hebben betrekking op onderzoeken en controles die in toepassing van de wettelijke en reglementaire bepalingen worden uitgevoerd"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"An approved external service for technical inspections at the workplace (EDTC; art. I.1-3, 12°), to which Title II.5 applies (art. II.5-1).","evidenceIds":["e1","e2"]},"action":{"text":"State clearly in each inspection report the conclusions of the inspection, any measures the company must carry out, and the date before which the next inspection must take place.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to the technical inspections that Title II.5 covers: examinations and inspections carried out under legal and regulatory provisions, in particular of machines, installations, work equipment and protective equipment.","evidenceIds":["e5"]}],"limitations":["Research package rq-fc4fd9141cf14c8788f67275323fbae4 (wellbeing-at-work-code-2017). Passages: p-a532e54f307203f8c2ff7537 (Art. II.5-11), p-074154ba2b0e41c58a02261e (Art. II.5-1), p-0701321eb9b851f63a8831d9 (Art. I.1-3).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","This duty binds the EDTC, not the construction company; a company that engages an EDTC is affected only as the recipient.","Relevance to Flie: an equipment or installation record in Flie could hold the 'next inspection before' date from the EDTC report and remind the office; Flie must not present a reminder as proof of inspection.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: split from the compound record lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f, which two blind Opus initial reviews (run-lr5-opus-w4-75a8-a and -b, 12 December 2026) found joined three articles with two actors and different triggers (EDTC report content, art. II.5-11; late-inspection notice and the employer's information of the Committee, art. II.5-12; subcontracting, art. II.5-13) and recorded the subcontracting rule as a condition of the report duty. This successor states only art. II.5-11 (report content)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f","evidenceIds":["e3"],"note":"Atomic successor: art. II.5-11, content of each EDTC report."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.5-1, Art. I.1-3, Art. II.5-11."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1

- inputSha256: `e1a47f7527497573c7d52f3c465bdc245315808e00dc7d677ec65d6f3693643b`
- dependencyDigests: `{"lk-5259132f-2fe5-4381-9605-122d946cc741": "7a28e8ca27030336b29dabd71855b102682dd76b8048c9ffa3de18a526367f22"}`
- passages: wellbeing-at-work-code-2017/p-a532e54f307203f8c2ff7537 (context), wellbeing-at-work-code-2017/p-52682db42f0d3c8b54006529 (cited), wellbeing-at-work-code-2017/p-4d27a86a043db8ab1f34df0e (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (context), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (cited), wellbeing-at-work-code-2017/p-51455303ad40b1e13002c864 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1","kind":"obligation","title":"When an EDTC has told the employer that it cannot carry out a legally required inspection in time, the employer must inform the Committee without delay (failing a Committee, the union delegation, failing that the workers themselves) (Code art. II.5-12, second sentence, with art. I.1-3, 14°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-52682db42f0d3c8b54006529","quote":"De werkgever deelt dit feit onverwijld mee aan het Comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-52682db42f0d3c8b54006529","quote":"Indien een werkgever voor een controle een beroep doet op een EDTC en deze laatste de controle niet kan uitvoeren voor het ogenblik vastgesteld krachtens de wettelijke bepalingen"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"de vakbondsafvaardiging, en bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer that called on an EDTC for an inspection.","evidenceIds":["e2"]},"action":{"text":"Inform the Committee for Prevention and Protection at Work of the fact that the EDTC cannot carry out the inspection in time.","evidenceIds":["e1"]},"conditions":[{"text":"Trigger: the EDTC cannot carry out the inspection by the time fixed under the legal provisions (and has informed the employer under art. II.5-12, first sentence).","evidenceIds":["e2"]},{"text":"'Comité' in the Code means the Committee for Prevention and Protection at Work, failing a committee the union delegation, and failing a union delegation the workers themselves, in accordance with art. 53 of the Welfare Act (art. I.1-3, 14°).","evidenceIds":["e3"]}],"timing":[{"text":"Without delay ('onverwijld').","evidenceIds":["e1"]}],"limitations":["Research package rq-fc4fd9141cf14c8788f67275323fbae4 (wellbeing-at-work-code-2017). Passages: p-52682db42f0d3c8b54006529 (Art. II.5-12), p-0701321eb9b851f63a8831d9 (Art. I.1-3, 14°).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","This is the only duty in arts. II.5-11 to II.5-13 that falls on the construction company itself. The text does not prescribe a form; it does not say whether the inspection deadline is extended. How the company must proceed with equipment whose inspection is overdue is governed by the provisions that impose the inspection, not read here.","Relevance to Flie: when the office records an EDTC notice of a late inspection, Flie could remind it to inform the Committee (or union delegation or workers); Flie must not present the reminder as proof that the Committee was informed.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: split from the compound record lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f, which two blind Opus initial reviews (run-lr5-opus-w4-75a8-a and -b, 12 December 2026) found joined three articles with two actors and different triggers (EDTC report content, art. II.5-11; late-inspection notice and the employer's information of the Committee, art. II.5-12; subcontracting, art. II.5-13) and recorded the subcontracting rule as a condition of the report duty. This successor states only the employer's duty under art. II.5-12, second sentence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f","evidenceIds":["e1"],"note":"Atomic successor: art. II.5-12, second sentence, the employer's duty, which the original placed in a timing claim of an EDTC record."},{"type":"DEPENDS_ON","target":"lk-5259132f-2fe5-4381-9605-122d946cc741","evidenceIds":["e1","e2"],"note":"'Dit feit' refers to the EDTC's inability to inspect in time, notified under the first sentence (recorded in the target)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.5-12, Art. I.1-3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-22fd48cd-266f-45b8-88b3-85ddb656de99

- inputSha256: `1edcbe3a49cbef814b0944d1e4a73f609f41e7805ce5991acb129a9bbd3a9c99`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-6c06a59b201ba186760c374a (context), wellbeing-at-work-code-2017/p-3aa7b6c098008ec5c260041b (cited), wellbeing-at-work-code-2017/p-f4f90e59363c27081aee88b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22fd48cd-266f-45b8-88b3-85ddb656de99","kind":"obligation","title":"An approved workplace-measurement laboratory carries out measurements, sampling and analyses within an acceptable time and, if that proves impossible, informs the employer that engaged it (Code art. II.6-11 §§ 1-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"De erkende laboratoria moeten beantwoorden aan de werkingscriteria vermeld in"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"De metingen, monsternemingen en analyses worden binnen een aanvaardbare termijn uitgevoerd. Indien dit niet mogelijk blijkt, dient dit aan de"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"werkgever die een beroep doet op het laboratorium"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"te worden medegedeeld."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"<KB 2024-04-09/19, art. 8, 030; Inwerkingtreding : 01-06-2024>"}],"actor":{"text":"Laboratory approved under book II title 6 (art. II.6-1, 1°) for workplace measurements; the operating criteria of art. II.6-11 bind it (§ 1). The employer that engages it is the beneficiary and has no duty under this record.","evidenceIds":["e1","e3"]},"action":{"text":"Performs measurements, sampling and analyses within an acceptable time; where that proves impossible, this is communicated to the employer that engaged the laboratory.","evidenceIds":["e2","e3","e4"]},"limitations":["Split in LR5 from lk-5b322e64-ab1c-49d4-852b-2fef9979bff7; passages: p-3aa7b6c098008ec5c260041b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","'Acceptable time' is not quantified in the text. Paragraph 2 was amended by the royal decree of 9 April 2024 (in force 1 June 2024 per the Justel footnote). Art. II.6-14 (withdrawal of approval, e.g. for repeated errors in measurements) was read and is not modelled here.","Relevance to Flie: informative for companies ordering dust, noise or fibre measurements; Flie does not handle laboratory results.","LR5 improvement 2026-12-12: split from the compound record lk-5b322e64-ab1c-49d4-852b-2fef9979bff7, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. II.6-11 § 2 timeliness criterion. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5b322e64-ab1c-49d4-852b-2fef9979bff7","evidenceIds":["e1"],"note":"Atomic successor: art. II.6-11 § 2 (timely performance, or notice to the engaging employer)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.6-11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2516b98-8e86-4fdf-a55a-a1710a8618a4

- inputSha256: `272109cff41b1f74ec0472d441a796906b8d8b855fa9a5836dbd5339e785b3ae`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-6c06a59b201ba186760c374a (context), wellbeing-at-work-code-2017/p-3aa7b6c098008ec5c260041b (cited), wellbeing-at-work-code-2017/p-f4f90e59363c27081aee88b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2516b98-8e86-4fdf-a55a-a1710a8618a4","kind":"obligation","title":"An approved workplace-measurement laboratory redoes or completes, at no additional cost to the employer that engaged it, measurements, sampling or analyses that were not carried out correctly or led to no conclusion (Code art. II.6-11 §§ 1 and 3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"De erkende laboratoria moeten beantwoorden aan de werkingscriteria vermeld in"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"Wanneer blijkt dat de metingen, monsternemingen of analysen niet correct werden uitgevoerd of tot geen besluit hebben geleid worden ze zonder bijkomende kosten voor de"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"werkgever die een beroep doet op het laboratorium"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"herdaan of aangevuld."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3aa7b6c098008ec5c260041b","quote":"<KB 2024-04-09/19, art. 8, 030; Inwerkingtreding : 01-06-2024>"}],"actor":{"text":"Laboratory approved under book II title 6 (art. II.6-1, 1°) for workplace measurements; the operating criteria of art. II.6-11 bind it (§ 1). The employer that engages it is the beneficiary and has no duty under this record.","evidenceIds":["e1","e3"]},"action":{"text":"Redoes or completes the measurements, sampling or analyses without additional cost for the employer that engaged the laboratory.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"It turns out that the measurements, sampling or analyses were not carried out correctly or led to no conclusion.","evidenceIds":["e2"]}],"limitations":["Split in LR5 from lk-5b322e64-ab1c-49d4-852b-2fef9979bff7; passages: p-3aa7b6c098008ec5c260041b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Paragraph 3 was amended by the royal decree of 9 April 2024 (in force 1 June 2024 per the Justel footnote). Who establishes that a result is incorrect or inconclusive is not stated.","Relevance to Flie: informative for companies ordering dust, noise or fibre measurements; Flie does not handle laboratory results.","LR5 improvement 2026-12-12: split from the compound record lk-5b322e64-ab1c-49d4-852b-2fef9979bff7, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. II.6-11 § 3 redo-at-no-cost criterion. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5b322e64-ab1c-49d4-852b-2fef9979bff7","evidenceIds":["e2"],"note":"Atomic successor: art. II.6-11 § 3 (redo or complete incorrect or inconclusive measurements at no extra cost)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.6-11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853

- inputSha256: `ab4e35c797711fd87ad0e2ffaa9b9fe250d6576026a63dd3a2918adfe5290ffd`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-a64bf8505561d597cd502fff (context), wellbeing-at-work-code-2017/p-2b9d7dc4fecae0bc5a4a3273 (cited), wellbeing-at-work-code-2017/p-cb742eab4573fdba157aeacd (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853","kind":"definition","title":"For the Committee's tasks and the employer's duties towards it, 'Committee' means the Committee for Prevention and Protection at Work, failing it the union delegation, failing that the workers themselves; for its functioning and rules of procedure only the Committee itself (Code art. II.7-1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"bij ontstentenis van een comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"de vakbondsafvaardiging, en, bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"wordt voor de toepassing van de hoofdstukken IV en V van deze titel onder Comit"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"Voor de toepassing van de hoofdstukken II en III van deze titel wordt onder Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers applying chapters II and III of book II title 7 (tasks of the Committee and employer obligations).","evidenceIds":["e1","e2","e4"]},"action":{"text":"Read 'Committee' as the Committee for Prevention and Protection at Work; where there is none, the union delegation; where there is no union delegation either, the workers themselves (direct participation under Welfare Act art. 53).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"For chapters IV and V (functioning and rules of procedure) 'Committee' means only the Committee for Prevention and Protection at Work.","evidenceIds":["e3"]}],"limitations":["Research package rq-994ce29a51cc82d32f71c317568024b0 (wellbeing-at-work-code-2017). Passages: p-2b9d7dc4fecae0bc5a4a3273 (Art. II.7-1).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The words 'Comité voor Preventie en Bescherming op het Werk' contain U+FFFD and are paraphrased. Welfare Act art. 53 and book II title 8 (direct participation) were not read in this batch.","Relevance to Flie: most small construction companies have no Committee, so consultations required by the Code go to the union delegation or to the workers directly. Flie could support a company-chosen way to inform workers, but it does not decide which body must be consulted.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.7-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-54f4b069-3d78-4469-9102-41972e11137d

- inputSha256: `b8c9548d34368ebb1c454117ea6358fa3106da21fc3faf19f00d77bf3642cc09`
- dependencyDigests: `{"lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853": "ab4e35c797711fd87ad0e2ffaa9b9fe250d6576026a63dd3a2918adfe5290ffd"}`
- passages: wellbeing-at-work-code-2017/p-bd2d47ec839356acea57a277 (context), wellbeing-at-work-code-2017/p-acb2236d09b7a1af657c912a (cited), wellbeing-at-work-code-2017/p-74040975901dc7702be41707 (context), wellbeing-at-work-code-2017/p-a64bf8505561d597cd502fff (context), wellbeing-at-work-code-2017/p-2b9d7dc4fecae0bc5a4a3273 (cited), wellbeing-at-work-code-2017/p-cb742eab4573fdba157aeacd (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54f4b069-3d78-4469-9102-41972e11137d","kind":"obligation","title":"Employer gives the Committee all information needed for informed advice, keeps the annex II.1-1 documentation and environmental reports available, and keeps the order form, delivery documents and commissioning report for work equipment, PPE and collective protection available to it with a regular overview (Code art. II.7-14)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acb2236d09b7a1af657c912a","quote":"De werkgever is er toe gehouden aan het Comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acb2236d09b7a1af657c912a","quote":"alle nodige informatie te verstrekken opdat het met volkomen kennis van zaken advies zou kunnen uitbrengen."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acb2236d09b7a1af657c912a","quote":"waarvan de inhoud is bepaald in bijlage II.1-1, en houdt deze ter beschikking van het Comit"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acb2236d09b7a1af657c912a","quote":"Bovendien houdt de werkgever de bestelbon, de leveringsdocumenten en het indienststellingsverslag die betrekking hebben op de keuze, de aankoop en het gebruik van arbeidsmiddelen en PBM en CBM ter inzage van het Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-acb2236d09b7a1af657c912a","quote":"en legt hij regelmatig een verslag of overzicht ter bespreking voor aan het Comit"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"Voor de toepassing van de hoofdstukken II en III van deze titel wordt onder Comit"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"de vakbondsafvaardiging, en, bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, towards the Committee, which for this article (chapter III of title 7) means the Committee for prevention and protection at work, failing one the union delegation, failing that the workers themselves (art. II.7-1, first paragraph; art. 53 of the Act of 4 August 1996).","evidenceIds":["e1","e6","e7"]},"action":{"text":"Gives the Committee all information needed to advise with full knowledge; keeps available to it the documentation on well-being and the internal and external environment whose content is set in annex II.1-1; and keeps the order form, delivery documents and commissioning report for the choice, purchase and use of work equipment, PPE and collective protective equipment available for inspection by the Committee, regularly submitting a report or overview to it for discussion.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Research package rq-994ce29a51cc82d32f71c317568024b0 (wellbeing-at-work-code-2017). Passages: p-acb2236d09b7a1af657c912a (Art. II.7-14).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Art. II.7-14 is in chapter III of title 7 of book II (heading at the end of passage p-bd2d47ec839356acea57a277); art. II.7-1, first paragraph, defines 'Committee' for chapters II and III, so in a company without a Committee the duty runs to the union delegation or, failing that, to the workers themselves.","Annex II.1-1 was not read. The paragraphs on environmental permits and nanomaterials were read and are not modelled.","Relevance to Flie: if Flie records equipment purchases or PPE issues, it could export an overview for the Committee or workers; the documents themselves remain company records.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: the actor now states the meaning of 'Committee' under art. II.7-1 (Committee, failing it the union delegation, failing that the workers themselves), with evidence e6 and e7 and a dependency on lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853; the equipment-documents duty was moved from conditions into the action, because it is a further obligation ('Bovendien'), not a condition. Found in two blind Opus initial reviews of package lp-ec23101a997d334a6589272d."],"relationships":[{"type":"DEPENDS_ON","target":"lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853","evidenceIds":["e6","e7"],"note":"Art. II.7-1, first paragraph, defines 'Committee' for chapters II and III of title 7, which include art. II.7-14; the target records that definition."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.7-14, Art. II.7-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4b234454-a645-4b75-bb52-cb2f97ff4378

- inputSha256: `3027712a8e23a01ddbd5f71bdc9f44f45bcbf8630ebeb055bb03aed035eb7655`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e5e2a3c5f9f1d1b9d9c2f4e9 (context), wellbeing-at-work-code-2017/p-5787a4e4d0465118b2f5801c (cited), wellbeing-at-work-code-2017/p-841f60ab80da856a00504a34 (cited), wellbeing-at-work-code-2017/p-d4fcc67a8fed14142bd57136 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b234454-a645-4b75-bb52-cb2f97ff4378","kind":"deadline","title":"The Committee's secretariat invites members at least eight days ahead, posts or otherwise communicates the date and agenda eight days before each meeting, sends minutes at least eight days before the next meeting, and posts conclusions within eight days after the meeting (Code arts. II.7-23, II.7-24)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5787a4e4d0465118b2f5801c","quote":"Het secretariaat van het Comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-841f60ab80da856a00504a34","quote":"elk gewoon lid van het Comit"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-841f60ab80da856a00504a34","quote":"ten minste acht dagen voor de vergadering schriftelijk uitnodigen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-841f60ab80da856a00504a34","quote":"acht dagen voor de vergadering van het Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-841f60ab80da856a00504a34","quote":"een bericht aanplakken dat de datum en de agenda van de vergadering mededeelt of dit bericht kenbaar maken aan alle werknemers via andere gelijkwaardige communicatiekanalen;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-841f60ab80da856a00504a34","quote":"de notulen van de vergadering opstellen en ze ten minste acht dagen voor de volgende vergadering bezorgen"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-841f60ab80da856a00504a34","quote":"binnen de acht dagen na de vergadering, de conclusies en de genomen beslissingen op dezelfde plaats aanplakken of ze kenbaar maken aan alle werknemers via andere gelijkwaardige communicatiekanalen;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-841f60ab80da856a00504a34","quote":"binnen dertig dagen vanaf het tijdstip opgelegd voor het opstellen ervan, een afschrift van de maandverslagen toezenden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5787a4e4d0465118b2f5801c","quote":"wordt verzekerd door de interne dienst, wanneer bij de werkgever"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The secretariat of the Committee for Prevention and Protection at Work, provided by the internal service.","evidenceIds":["e1","e9"]},"action":{"text":"Invites each ordinary member in writing, announces the date and agenda to all workers by posting or another equivalent channel, draws up and circulates the minutes, publishes the conclusions and decisions, and sends copies of the monthly reports to members.","evidenceIds":["e2","e3","e5","e6","e7","e8"]},"timing":[{"text":"Written invitation at least eight days before the meeting; notice of date and agenda eight days before; minutes at least eight days before the next meeting; conclusions within eight days after the meeting.","evidenceIds":["e3","e4","e6","e7"]},{"text":"Copies of the monthly reports within thirty days from the time set for drawing them up.","evidenceIds":["e8"]}],"limitations":["Research package rq-994ce29a51cc82d32f71c317568024b0 (wellbeing-at-work-code-2017). Passages: p-5787a4e4d0465118b2f5801c (Art. II.7-23), p-841f60ab80da856a00504a34 (Art. II.7-24).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","This article is in chapter IV of title 7 (functioning of the Committee), where 'Committee' means only a real Committee (art. II.7-1, second paragraph); it does not apply where workers are consulted directly. The annual-report and health-surveillance deadlines in items 2° and 3° were read and are not quoted.","Relevance to Flie: the 'other equivalent communication channels' wording could allow an in-app notice, but Flie should not present itself as satisfying the posting duty without the company's own decision.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e10"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.7-23, Art. II.7-24."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-def01fda-50d5-4f5b-a464-679b5a9b819b

- inputSha256: `618bc9192caec7ef5437fd2bfc6e17b3ebf03c48ab86aeb2374b80fe22c3204e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-cb742eab4573fdba157aeacd (context), wellbeing-at-work-code-2017/p-6fbb3207f1a5a28c65a58fae (cited), wellbeing-at-work-code-2017/p-a988f3b8f53269fd46472da3 (context), wellbeing-at-work-code-2017/p-3667144da37cc089afb9845b (context), wellbeing-at-work-code-2017/p-7d62f0d9cd6867c1f5e39516 (cited), wellbeing-at-work-code-2017/p-842093d2b21213be64d8705a (context), wellbeing-at-work-code-2017/p-a64bf8505561d597cd502fff (context), wellbeing-at-work-code-2017/p-2b9d7dc4fecae0bc5a4a3273 (cited), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-def01fda-50d5-4f5b-a464-679b5a9b819b","kind":"obligation","title":"The Committee gives prior advice on all measures affecting well-being, new technologies (except consequences covered by a collective labour agreement with equivalent guarantees), the choice of EDTCs and accident-insurance services, adapting work to people, workplace layout for workers with a disability, the choice, purchase, maintenance and use of work equipment, PPE and collective protection, and psychosocial factors including flexible work arrangements; it advises as soon as possible (Code arts. II.7-1, II.7-3, II.7-27)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"alle voorstellen, maatregelen en toe te passen middelen, die rechtstreeks of onrechtstreeks, meteen of na verloop van tijd, gevolgen kunnen hebben voor het welzijn van de werknemers bij de uitvoering van hun werk;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"de keuze, de aankoop, het onderhoud en het gebruik van arbeidsmiddelen en PBM en CBM;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"de keuze of de vervanging van een EDTC en andere instellingen en deskundigen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"met inbegrip van de flexibele arbeidsregelingen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7d62f0d9cd6867c1f5e39516","quote":"verstrekt binnen de kortst mogelijke termijn zijn advies omtrent elke aangelegenheid waarover het verplicht geraadpleegd wordt door de werkgever"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7d62f0d9cd6867c1f5e39516","quote":"De adviezen die niet met algemene stemmen worden uitgebracht vermelden de andersluidende standpunten."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7d62f0d9cd6867c1f5e39516","quote":"Het advies omtrent het jaaractieplan wordt in elk geval verstrekt voor de datum waarop dit plan in werking moet treden."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"brengt een voorafgaand advies uit over :"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"de planning en invoering van nieuwe technologie"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"de keuze of de verandering van de diensten waarop een beroep wordt gedaan in toepassing van de arbeidsongevallenwetten;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"elke maatregel die overwogen wordt om de technieken en de arbeidsvoorwaarden aan de mens aan te passen en om de beroepsvermoeidheid te voorkomen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"de specifieke maatregelen voor de inrichting van de arbeidsplaats teneinde, in voorkomend geval, rekening te houden met de tewerkgestelde"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"de andere elementen van de arbeidsorganisatie, de arbeidsinhoud, de arbeidsvoorwaarden, de arbeidsomstandigheden en de interpersoonlijke relaties op het werk die aanleiding kunnen geven tot psychosociale risico's op het werk"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"met uitzondering van die gevolgen waarop een collectieve arbeidsovereenkomst van toepassing is, die in gelijkwaardige waarborgen voorziet;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"Voor de toepassing van de hoofdstukken II en III van deze titel wordt onder Comit"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"de vakbondsafvaardiging, en, bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2b9d7dc4fecae0bc5a4a3273","quote":"wordt voor de toepassing van de hoofdstukken IV en V van deze titel onder Comit"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6fbb3207f1a5a28c65a58fae","quote":"<KB 2025-12-17/05, art. 15, 032; Inwerkingtreding : 01-01-2026>"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The Committee for prevention and protection at work, consulted by the employer. For the prior advice of art. II.7-3 (chapter II of title 7), failing a Committee the union delegation and failing that the workers themselves (art. II.7-1, first paragraph); the art. II.7-27 rules (chapter IV) concern the Committee for prevention and protection at work only (art. II.7-1, second paragraph).","evidenceIds":["e1","e5","e15","e16","e17"]},"action":{"text":"Gives prior advice on all proposals and measures that may affect workers' well-being, including the choice, purchase, maintenance and use of work equipment, personal and collective protective equipment, the choice or replacement of an EDTC and other bodies and experts, the planning and introduction of new technologies, the choice or change of the services used under the work-accident laws, measures to adapt techniques and working conditions to people, and specific workplace arrangements for workers with a disability. Advice not given unanimously states the dissenting views (art. II.7-27).","evidenceIds":["e1","e2","e3","e8","e9","e10","e11","e12","e6"]},"conditions":[{"text":"Psychosocial factors of work organisation and conditions are included, with flexible working arrangements added by the royal decree of 17 December 2025 (in force 1 January 2026 per the Justel footnote).","evidenceIds":["e4","e13"]}],"exceptions":[{"text":"For the planning and introduction of new technologies, no prior advice is required on consequences to which a collective labour agreement providing equivalent guarantees applies (art. II.7-3, 2°).","evidenceIds":["e9","e14"]}],"timing":[{"text":"The Committee advises as soon as possible on every matter on which it must be consulted; advice on the annual action plan is given in any case before the date the plan must take effect. These art. II.7-27 rules stand in chapter IV of title 7 and apply to the Committee for prevention and protection at work (art. II.7-1, second paragraph).","evidenceIds":["e5","e7","e17"]}],"limitations":["Research package rq-994ce29a51cc82d32f71c317568024b0 (wellbeing-at-work-code-2017). Passages: p-6fbb3207f1a5a28c65a58fae (Art. II.7-3), p-7d62f0d9cd6867c1f5e39516 (Art. II.7-27).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","How the employer must follow up advice (art. II.7-19, within six months unless another term is set) is a neighbouring article not in the package and is not quoted.","Relevance to Flie: buying PPE or work equipment, choosing an inspection body and introducing a new tool such as Flie itself may require prior advice of the Committee, the union delegation or the workers. Flie could note this in its installation guide; it does not run consultations.","LR5 improvement 2026-12-15: added the art. II.7-3, 2° exclusion (consequences of new technologies covered by a collective labour agreement with equivalent guarantees) as an exception, after both blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b); it was previously noted as not modelled.","LR5 improvement 2026-12-15: the fallback to the union delegation or the workers (art. II.7-1, first paragraph) is limited to chapters II and III of title 7; the art. II.7-27 timing and dissent rules (chapter IV, heading read in the archived text) concern the Committee for prevention and protection at work only (art. II.7-1, second paragraph). The dissent rule moved from conditions to the action.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.7-3, Art. II.7-27, Art. II.7-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2553af0-3f68-4794-866f-93dfe1c73d4d

- inputSha256: `4192fbb732bc1bf89e73e2a92649d7c3483c469136943ccd3d63982ad9fcf8a1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-8e7158b3db93214d4b87f9c8 (context), wellbeing-at-work-code-2017/p-136bf54f67c1ab78226412ff (cited), wellbeing-at-work-code-2017/p-214a13026c53a8a95139cbd0 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d","kind":"exception","title":"The workplace rules of book III title 1 apply to buildings and grounds of the undertaking, not to temporary or mobile construction sites, transport means outside the undertaking, extractive industries, fishing vessels or outlying farm and forest land (Code art. III.1-1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"buiten de onderneming of inrichting gebruikte transportmiddelen, noch op de arbeidsplaatsen binnen transportmiddelen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-136bf54f67c1ab78226412ff","quote":"Deze titel is van toepassing op de arbeidsplaatsen bedoeld in artikel III.1-1."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"winningsindustrie"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"vissersvaartuigen;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"velden, bossen en andere terreinen die deel uitmaken van een landbouwbedrijf of bosbouwbedrijf doch buiten het bebouwde gebied van dat bedrijf gelegen zijn."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers, for the places where their workers work.","evidenceIds":["e1"]},"action":{"text":"Apply book III title 1 (basic requirements for workplaces: rooms, doors, traffic routes, lighting, ventilation, welfare facilities) to workplaces in the undertaking's buildings and to other places on its grounds that workers access for their work.","evidenceIds":["e1"]},"conditions":[{"text":"The fire-prevention title (book III title 3) uses the same scope (art. III.3-1, context passage).","evidenceIds":["e4"]}],"exceptions":[{"text":"Title 1 does not apply to temporary or mobile construction sites, nor to transport means used outside the undertaking or workplaces inside transport means, extractive industries, fishing vessels, or fields, woods and other land of a farm or forestry undertaking outside its built-up area.","evidenceIds":["e2","e3","e5","e6","e7","e8"]}],"limitations":["Research package rq-76658e51e7f9207c7ee2d927ad21d1ce (wellbeing-at-work-code-2017). Passages: p-aa0e03bae59da47b0a11d80b (Art. III.1-1). Context passages outside the packages: p-136bf54f67c1ab78226412ff (Art. III.3-1).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Temporary or mobile construction sites have their own rules in the royal decree of 25 January 2001 (researched in batch P1-059, e.g. annex III welfare facilities and first aid). This batch's book III title 1 and title 3 propositions therefore concern a construction company's own premises (office, depot, workshop, yard), not its sites.","Relevance to Flie: Flie should not show title 1 requirements (toilets, refectory, CO2 levels) as site obligations.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. III.1-1, Art. III.3-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3817c075-2887-49ba-a7d0-8f3f82c680b0

- inputSha256: `0d113a448aab48f652bcab01ee7bd857b072648860fb5b596303f7df689875b2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-4f2c19c33dade726d9725130 (context), wellbeing-at-work-code-2017/p-5db3e04a739898c5c2fd0f0f (cited), wellbeing-at-work-code-2017/p-4216b07d7e2e6ae33d150470 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3817c075-2887-49ba-a7d0-8f3f82c680b0","kind":"obligation","title":"Transparent or translucent walls, in particular all-glass walls, in rooms or near workstations and routes are of suitable safety material or separated so that workers cannot touch them or be hurt if they break, are clearly marked under Book III title 6, and if not of safety material are protected against being pushed in (Code art. III.1-10; not on temporary or mobile construction sites)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5db3e04a739898c5c2fd0f0f","quote":"Transparante of lichtdoorlatende wanden, met name volledig glazen wanden in de lokalen of in de omgeving van werkposten en wegen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5db3e04a739898c5c2fd0f0f","quote":"zijn vervaardigd uit aangepaste veiligheidsmaterialen of zijn op zodanige wijze van de werkposten en wegen afgescheiden dat de werknemers niet met deze wanden in aanraking kunnen komen en ook niet gewond kunnen raken wanneer deze breken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5db3e04a739898c5c2fd0f0f","quote":"Ze zijn duidelijk gemarkeerd overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering op het werk van titel 6 van dit boek."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5db3e04a739898c5c2fd0f0f","quote":"Wanneer de transparante of lichtdoorlatende wanden niet uit veiligheidsmaterialen zijn vervaardigd en indien de kans bestaat dat werknemers gewond raken indien een wand breekt, moeten deze oppervlakken tegen indrukken worden beveiligd."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for places in the buildings and grounds of its undertaking intended for workstations (art. III.1-1). The article is worded passively; the title's duties lie on the employer.","evidenceIds":["e5"]},"action":{"text":"Ensures transparent or translucent walls, in particular all-glass walls, in rooms or near workstations and routes are made of suitable safety material or separated from workstations and routes so that workers cannot touch them or be injured if they break; marks them clearly under Book III title 6; where they are not of safety material and breakage could injure workers, protects them against being pushed in.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Not applicable to temporary or mobile construction sites, nor to the other places excluded by art. III.1-1, second paragraph (transport means used outside the undertaking, extractive industries, fishing vessels, fields and woods outside the built-up area of a farm or forestry business).","evidenceIds":["e6","e7"]}],"limitations":["Split in LR5 from lk-5f85ef75-0685-47e7-834b-5df409fad554; passages: p-5db3e04a739898c5c2fd0f0f, p-aa0e03bae59da47b0a11d80b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none for sites.","LR5 improvement 2026-12-12: split from the compound record lk-5f85ef75-0685-47e7-834b-5df409fad554, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. III.1-10 requirement for transparent walls. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5f85ef75-0685-47e7-834b-5df409fad554","evidenceIds":["e1"],"note":"Atomic successor: art. III.1-10 (transparent or translucent walls)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. III.1-10, Art. III.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0003a711-91dd-4d16-91db-ebebeb2476a0

- inputSha256: `d9cc705f71025a829da411fd283444146414552d50f318c20fc9d25970a8a306`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-133ccefd7675340835620566 (context), wellbeing-at-work-code-2017/p-3af5cb57be280ae479d2d2b6 (cited), wellbeing-at-work-code-2017/p-7a73d5073ad19eedd7851372 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0003a711-91dd-4d16-91db-ebebeb2476a0","kind":"obligation","title":"Transparent or translucent surfaces of doors and gates not of safety material are protected against being pushed in where breakage could injure workers, swing doors and gates are transparent or have transparent panels, and transparent doors are marked at eye level (Code art. III.1-15; not on temporary or mobile construction sites)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3af5cb57be280ae479d2d2b6","quote":"Wanneer de transparante of lichtdoorlatende oppervlakten van deuren en poorten niet van veiligheidsmateriaal zijn vervaardigd en indien de kans bestaat dat werknemers gewond raken als een deur of een poort breekt, moeten deze oppervlakken tegen indrukken worden beveiligd."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3af5cb57be280ae479d2d2b6","quote":"Klapdeuren en -poorten moeten transparant zijn of van transparante panelen zijn voorzien."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3af5cb57be280ae479d2d2b6","quote":"Op transparante deuren wordt er op ooghoogte een markering aangebracht."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for places in the buildings and grounds of its undertaking intended for workstations (art. III.1-1). The article is worded passively; the title's duties lie on the employer.","evidenceIds":["e4"]},"action":{"text":"Protects transparent or translucent surfaces of doors and gates that are not of safety material against being pushed in where breakage could injure workers; ensures swing doors and gates are transparent or have transparent panels; marks transparent doors at eye level.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Not applicable to temporary or mobile construction sites, nor to the other places excluded by art. III.1-1, second paragraph (transport means used outside the undertaking, extractive industries, fishing vessels, fields and woods outside the built-up area of a farm or forestry business).","evidenceIds":["e5","e6"]}],"limitations":["Split in LR5 from lk-5f85ef75-0685-47e7-834b-5df409fad554; passages: p-3af5cb57be280ae479d2d2b6, p-aa0e03bae59da47b0a11d80b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none for sites.","LR5 improvement 2026-12-12: split from the compound record lk-5f85ef75-0685-47e7-834b-5df409fad554, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. III.1-15 requirement for transparent door and gate surfaces. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5f85ef75-0685-47e7-834b-5df409fad554","evidenceIds":["e1"],"note":"Atomic successor: art. III.1-15 (transparent door and gate surfaces, swing doors, eye-level marking)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. III.1-15, Art. III.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-00aad776-3a1a-43c2-b588-30e70139cd08

- inputSha256: `24c77bbd169cf38f1f8048701f23a5c21b957749593093f9aef3ba54f6bb2576`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-7a73d5073ad19eedd7851372 (context), wellbeing-at-work-code-2017/p-9f2deef18c38ea39c3e5dfa6 (cited), wellbeing-at-work-code-2017/p-99f8ced3fad87ec371c54b78 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00aad776-3a1a-43c2-b588-30e70139cd08","kind":"obligation","title":"Doors on escape routes are suitably marked, can be opened from the inside at all times without special aid, and can be opened while workers are still in the workplace (Code art. III.1-17; not on temporary or mobile construction sites)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9f2deef18c38ea39c3e5dfa6","quote":"Deuren op het traject van vluchtwegen zijn op een passende wijze gemarkeerd."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9f2deef18c38ea39c3e5dfa6","quote":"Deze deuren kunnen te allen tijde van binnenuit geopend worden zonder speciale hulp."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9f2deef18c38ea39c3e5dfa6","quote":"Wanneer er nog werknemers op de arbeidsplaats zijn moeten de deuren er kunnen worden geopend."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for places in the buildings and grounds of its undertaking intended for workstations (art. III.1-1). The article is worded passively; the title's duties lie on the employer.","evidenceIds":["e4"]},"action":{"text":"Ensures doors on escape routes are suitably marked; that they can be opened from the inside at all times without special aid; and that they can be opened whenever workers are still in the workplace.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Not applicable to temporary or mobile construction sites, nor to the other places excluded by art. III.1-1, second paragraph (transport means used outside the undertaking, extractive industries, fishing vessels, fields and woods outside the built-up area of a farm or forestry business).","evidenceIds":["e5","e6"]}],"limitations":["Split in LR5 from lk-5f85ef75-0685-47e7-834b-5df409fad554; passages: p-9f2deef18c38ea39c3e5dfa6, p-aa0e03bae59da47b0a11d80b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none for sites.","LR5 improvement 2026-12-12: split from the compound record lk-5f85ef75-0685-47e7-834b-5df409fad554, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. III.1-17 requirement for escape-route doors. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5f85ef75-0685-47e7-834b-5df409fad554","evidenceIds":["e1"],"note":"Atomic successor: art. III.1-17 (escape-route doors)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. III.1-17, Art. III.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c

- inputSha256: `1de53c2c503bc53f6c69cf559cfdbc495a16c691812c8e109dadb7e234e03e6c`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-9f2deef18c38ea39c3e5dfa6 (context), wellbeing-at-work-code-2017/p-99f8ced3fad87ec371c54b78 (cited), wellbeing-at-work-code-2017/p-4002e39bfaf9c0ea4353e885 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c","kind":"obligation","title":"Near gates mainly for vehicle traffic there are pedestrian doors, kept clear at all times, clearly visible and marked under Book III title 6, unless pedestrian passage is safe; workplaces in use before 1 January 1993 and not substantially converted after 31 December 1992 may use other suitable measures (Code art. III.1-18; not on temporary or mobile construction sites)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99f8ced3fad87ec371c54b78","quote":"In de onmiddellijke nabijheid van poorten die hoofdzakelijk voor het verkeer van voertuigen zijn bestemd, moeten zich, tenzij de doorgang voor voetgangers veilig is,"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99f8ced3fad87ec371c54b78","quote":"deuren voor voetgangers bevinden die voortdurend vrij moeten blijven en die duidelijk zichtbaar en overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering op het werk van titel 6 van dit boek gemarkeerd zijn."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99f8ced3fad87ec371c54b78","quote":"Voor de arbeidsplaatsen die reeds v"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-99f8ced3fad87ec371c54b78","quote":"en die niet aanzienlijk werden verbouwd na 31 december 1992, is het toegelaten de veiligheid van de wegen te verzekeren door middel van andere passende maatregelen dan deze bedoeld in het eerste lid."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for places in the buildings and grounds of its undertaking intended for workstations (art. III.1-1). The article is worded passively; the title's duties lie on the employer.","evidenceIds":["e5"]},"action":{"text":"Ensures that in the immediate vicinity of gates mainly intended for vehicle traffic there are pedestrian doors that are kept clear at all times, clearly visible and marked under Book III title 6.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Not required where the passage for pedestrians is safe.","evidenceIds":["e1"]},{"text":"For workplaces already in use before 1 January 1993 and not substantially converted after 31 December 1992, the safety of the routes may be ensured by other suitable measures (the word 'vóór' is garbled in the extraction and the date is not quoted).","evidenceIds":["e3","e4"]},{"text":"Not applicable to temporary or mobile construction sites, nor to the other places excluded by art. III.1-1, second paragraph (transport means used outside the undertaking, extractive industries, fishing vessels, fields and woods outside the built-up area of a farm or forestry business).","evidenceIds":["e6","e7"]}],"limitations":["Split in LR5 from lk-5f85ef75-0685-47e7-834b-5df409fad554; passages: p-99f8ced3fad87ec371c54b78, p-aa0e03bae59da47b0a11d80b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none for sites.","LR5 improvement 2026-12-12: split from the compound record lk-5f85ef75-0685-47e7-834b-5df409fad554, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. III.1-18 pedestrian-door requirement with its pre-1993 derogation. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5f85ef75-0685-47e7-834b-5df409fad554","evidenceIds":["e1"],"note":"Atomic successor: art. III.1-18 (pedestrian doors near vehicle gates, with the pre-1993 derogation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. III.1-18, Art. III.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-24e79a83-1881-4771-8526-bd3483bf3b5b

- inputSha256: `f80ebc26e671d0a4e28594cc3b71f370cb0eddae5b20ab0ada5d2328e928babe`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-99f8ced3fad87ec371c54b78 (context), wellbeing-at-work-code-2017/p-4002e39bfaf9c0ea4353e885 (cited), wellbeing-at-work-code-2017/p-cc2d3318db1cbde996af276f (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24e79a83-1881-4771-8526-bd3483bf3b5b","kind":"obligation","title":"Automatic doors and gates operate without risk to workers and have easily recognisable and accessible emergency stops and can be opened by hand, unless they open automatically on a power failure (Code art. III.1-19; not on temporary or mobile construction sites)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4002e39bfaf9c0ea4353e885","quote":"Automatische deuren en poorten functioneren op dergelijke wijze dat zij voor de werknemers geen risico's opleveren."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4002e39bfaf9c0ea4353e885","quote":"Zij zijn uitgerust met gemakkelijk herkenbare en toegankelijke noodstopvoorzieningen en kunnen ook met de hand worden geopend, tenzij ze bij een energiestoring automatisch opengaan."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for places in the buildings and grounds of its undertaking intended for workstations (art. III.1-1). The article is worded passively; the title's duties lie on the employer.","evidenceIds":["e3"]},"action":{"text":"Ensures automatic doors and gates operate without risk to workers and are fitted with easily recognisable and accessible emergency-stop devices and can also be opened by hand.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Manual opening is not required where the doors or gates open automatically on a power failure.","evidenceIds":["e2"]},{"text":"Not applicable to temporary or mobile construction sites, nor to the other places excluded by art. III.1-1, second paragraph (transport means used outside the undertaking, extractive industries, fishing vessels, fields and woods outside the built-up area of a farm or forestry business).","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-5f85ef75-0685-47e7-834b-5df409fad554; passages: p-4002e39bfaf9c0ea4353e885, p-aa0e03bae59da47b0a11d80b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none for sites.","LR5 improvement 2026-12-12: split from the compound record lk-5f85ef75-0685-47e7-834b-5df409fad554, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. III.1-19 requirement for automatic doors and gates. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5f85ef75-0685-47e7-834b-5df409fad554","evidenceIds":["e1"],"note":"Atomic successor: art. III.1-19 (automatic doors and gates)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. III.1-19, Art. III.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-19251975ec089da0411d6fa6 (context by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f)

```text
Art. II.4-30. De bijscholing kan uitsluitend worden georganiseerd door de volgende organisaties :
1� de algemene directie HUA;
2� de inrichters;
3� de representatieve werkgevers- en werknemersorganisaties bedoeld in artikel 3 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s;
4� de paritaire comit�s en de paritaire instellingen voor vorming van werknemers en werkgevers;
5� de organisaties die vertegenwoordigd zijn in de Hoge Raad;
6� andere organisaties die activiteiten organiseren die beantwoorden aan de in artikel II.4-29 vermelde criteria, op voorwaarde dat deze activiteiten worden opgenomen in de kalender van de activiteiten van de algemene directie HUA die daartoe tenminste een maand vooraf de nodige gegevens dient te verkrijgen. De bijscholing verstrekt door deze organisaties wordt indien nodig ge�valueerd door de Vaste Operationele Commissie die kan beslissen dat de door hen georganiseerde activiteiten niet langer zullen worden opgenomen in de kalender.
TITEL 5. - DE EXTERNE DIENSTEN VOOR TECHNISCHE CONTROLES OP DE WERKPLAATS
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-074154ba2b0e41c58a02261e (cited by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f)

```text
Art. II.5-1. Deze titel is van toepassing op de EDTC.
De in het eerste lid bedoelde technische controles hebben betrekking op onderzoeken en controles die in toepassing van de wettelijke en reglementaire bepalingen worden uitgevoerd met betrekking tot inzonderheid machines, installaties, arbeidsmiddelen en beschermingsmiddelen, met het oog op het vaststellen van hun conformiteit met de wetgeving en met het oog op het opsporen van gebreken die een invloed kunnen hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
```

### wellbeing-at-work-code-2017 p-5d695206095e4b996595e80f (context by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f)

```text
Art. II.5-2.� 1. De EDTC's worden erkend overeenkomstig de bepalingen van deze titel.
� 2. Enkel de EDTC's erkend volgens de bepalingen van deze titel mogen de benaming "Externe dienst voor technische controles op de werkplaats, erkend door de [1 FOD Werkgelegenheid]1" dragen.
� 3. Enkel keuringsinstellingen geaccrediteerd volgens de norm NBN EN ISO/IEC 17020 "Algemene criteria voor het functioneren van verschillende soorten instellingen die keuringen uitvoeren" kunnen worden erkend als EDTC.
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. - Erkenningsvoorwaarden
```

### wellbeing-at-work-code-2017 p-5ff3104d6d2f6932944fab0c (context by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1)

```text
Art. I.1-2. Onverminderd de bijzondere bepalingen van de codex die een specifiek toepassingsgebied vaststellen, is de codex over het welzijn op het werk van toepassing op de werkgevers en de werknemers en op de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
HOOFDSTUK III. - Definities
```

### wellbeing-at-work-code-2017 p-0701321eb9b851f63a8831d9 (cited by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1)

```text
Art. I.1-3.Voor de toepassing van de bepalingen van de codex worden de volgende begrippen verkort geciteerd :
1� de wet : de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;
2� de codex : de codex over het welzijn op het werk;
3� de Minister : de Minister tot wiens bevoegdheid het welzijn van de werknemers bij de uitvoering van hun werk behoort;
4� de algemene directie HUA : de algemene directie Humanisering van de Arbeid van de [1 FOD Werkgelegenheid]1;
5� de leidend ambtenaar HUA : de ambtenaar belast met de leiding van de algemene directie HUA of zijn afgevaardigde;
6� de algemene directie TWW : de algemene directie Toezicht op het Welzijn op het Werk van de [1 FOD Werkgelegenheid]1;
7� de plaatselijke directie TWW : de voor de plaats waar het werk wordt uitgevoerd bevoegde directie van de afdeling van het regionaal toezicht van de algemene directie TWW;
8� de leidend ambtenaar TWW : de ambtenaar belast met de leiding van de algemene directie TWW of zijn afgevaardigde;
9� de met het toezicht belaste ambtenaar : de ambtenaar die in toepassing van artikel 17 van het Sociaal Strafwetboek werd aangewezen om toezicht te houden op de naleving van de wet en de uitvoeringsbesluiten ervan;
10� de interne dienst : de interne dienst voor preventie en bescherming op het werk;
11� de externe dienst : de externe dienst voor preventie en bescherming op het werk;
12� EDTC : externe dienst voor technische controles op de werkplaats als bedoeld in artikel 40, � 2, van de wet;
13� het erkend laboratorium : het laboratorium of de dienst erkend voor het uitvoeren van bepaalde metingen in verband met biologische, chemische en fysische agentia;
14� het Comit� : het Comit� voor Preventie en Bescherming op het Werk, bij ontstentenis van een comit�, de vakbondsafvaardiging, en bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet;
15� de Hoge Raad : de Hoge Raad voor Preventie en Bescherming op het Werk;
16� de Vaste Operationele Commissie : de vaste operationele commissie opgericht bij de Hoge Raad in toepassing van artikel 47bis van de wet;
17� ARAB : het Algemeen Reglement voor de Arbeidsbescherming, goedgekeurd bij de besluiten van de Regent van 11 februari 1946 en 27 september 1947;
18� Verordening (EG) nr. 1272/2008 : Verordening (EG) nr. 1272/2008 van het Europees Parlement en de Raad van 16 december 2008 betreffende de indeling, etikettering en verpakking van stoffen en mengsels, tot wijziging en intrekking van de Richtlijnen 67/548/EEG en 1999/45/EG, en tot wijziging van Verordening (EG) nr. 1907/2006;
19� Verordening (EG) nr. 1907/2006 : Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad van 18 december 2006 inzake de registratie en beoordeling van en de autorisatie en beperkingen ten aanzien van chemische stoffen (REACH), tot oprichting van een Europees Agentschap voor chemische stoffen, houdende wijziging van Richtlijn 1999/45/EG en houdende intrekking van Verordening (EEG) nr. 793/93 van de Raad en Verordening (EG) nr. 1488/94 van de Commissie alsmede Richtlijn 76/769/EEG van de Raad en de Richtlijnen 91/155/EEG, 93/67/EEG, 93/105/EG en 2000/21/EG van de Commissie;
```

### wellbeing-at-work-code-2017 p-51455303ad40b1e13002c864 (context by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1)

```text
20� [2 AREI: het Algemeen Reglement op de elektrische installaties, goedgekeurd bij het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie;]2
21� het algemeen reglement ioniserende stralingen : het koninklijk besluit van 20 juli 2001 houdende algemeen reglement op de bescherming van de bevolking, van de werknemers en het leefmilieu tegen het gevaar van de ioniserende stralingen;
[2 22� de FOD Werkgelegenheid: de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]2
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2024-05-12/20, art. 2, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-52682db42f0d3c8b54006529 (cited by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1)

```text
Art. II.5-12. Indien een werkgever voor een controle een beroep doet op een EDTC en deze laatste de controle niet kan uitvoeren voor het ogenblik vastgesteld krachtens de wettelijke bepalingen, deelt de dienst dit mee aan de werkgever binnen een termijn van tien dagen die voorafgaat aan de laatste dag waarop de controle normaal had moeten worden uitgevoerd. De werkgever deelt dit feit onverwijld mee aan het Comit�.
```

### wellbeing-at-work-code-2017 p-4d27a86a043db8ab1f34df0e (cited by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1)

```text
Art. II.5-13. � 1. De EDTC moet de controles waarvoor hij erkend is zelf uitvoeren. Uitbesteding is slechts toegelaten in uitzonderlijke gevallen of voor het uitvoeren van deeltaken van controles die een bijzondere vaardigheid vereisen.
� 2. Bij de aanvraag tot erkenning deelt de EDTC uitdrukkelijk mee welke deeltaken van controles worden uitbesteed. De identiteit en de kwalificaties van de onderaannemers en de modaliteiten van de contracten van onderaanneming worden meegedeeld bij de aanvraag tot erkenning.
� 3. De EDTC brengt de werkgever op de hoogte van elke uitbesteding. De uitbesteding moet voor de werkgever aanvaardbaar zijn.
```

### wellbeing-at-work-code-2017 p-1f896527baf211fd80253e28 (context by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f)

```text
Art. II.5-14. De EDTC's zijn ertoe gehouden de schriftelijke instructies na te leven die hun door de leidend ambtenaar HUA worden gegeven voor het uitvoeren van de keuringen waarvoor ze erkend zijn.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1, lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853, lk-54f4b069-3d78-4469-9102-41972e11137d, lk-4b234454-a645-4b75-bb52-cb2f97ff4378, lk-def01fda-50d5-4f5b-a464-679b5a9b819b, lk-b2553af0-3f68-4794-866f-93dfe1c73d4d, lk-3817c075-2887-49ba-a7d0-8f3f82c680b0, lk-0003a711-91dd-4d16-91db-ebebeb2476a0, lk-00aad776-3a1a-43c2-b588-30e70139cd08, lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c, lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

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
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1, lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853, lk-54f4b069-3d78-4469-9102-41972e11137d, lk-4b234454-a645-4b75-bb52-cb2f97ff4378, lk-def01fda-50d5-4f5b-a464-679b5a9b819b, lk-b2553af0-3f68-4794-866f-93dfe1c73d4d, lk-3817c075-2887-49ba-a7d0-8f3f82c680b0, lk-0003a711-91dd-4d16-91db-ebebeb2476a0, lk-00aad776-3a1a-43c2-b588-30e70139cd08, lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c, lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-a8f22151-3ff3-4651-8fae-dde48bebb87f, lk-b6283a65-1440-4807-82db-09b37edc8e7f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1, lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853, lk-54f4b069-3d78-4469-9102-41972e11137d, lk-4b234454-a645-4b75-bb52-cb2f97ff4378, lk-def01fda-50d5-4f5b-a464-679b5a9b819b, lk-b2553af0-3f68-4794-866f-93dfe1c73d4d, lk-3817c075-2887-49ba-a7d0-8f3f82c680b0, lk-0003a711-91dd-4d16-91db-ebebeb2476a0, lk-00aad776-3a1a-43c2-b588-30e70139cd08, lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c, lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-5687512baa82e8e41236f398 (context by lk-b6283a65-1440-4807-82db-09b37edc8e7f)

```text
Art. II.5-10.[1 De EDTC stelt van elke controle een verslag op dat minstens de gegevens bevat die zijn opgenomen in het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2024-05-12/20, art. 74, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-a532e54f307203f8c2ff7537 (cited by lk-b6283a65-1440-4807-82db-09b37edc8e7f, lk-73a46aa8-a9cb-45d9-b134-4978f8d49fd1)

```text
Art. II.5-11. In elk verslag wordt duidelijk vermeld welke de conclusies van de controle zijn en welke maatregelen het bedrijf eventueel moet uitvoeren. Tevens wordt in het verslag vermeld voor welke datum de volgende controle moet plaatsvinden.
```

### wellbeing-at-work-code-2017 p-6c06a59b201ba186760c374a (context by lk-22fd48cd-266f-45b8-88b3-85ddb656de99, lk-d2516b98-8e86-4fdf-a55a-a1710a8618a4)

```text
Art. II.6-10.[1 � 1. De laboratoria die de erkenning vragen, moeten beantwoorden aan de uitrustings- en werkingscriteria vermeld in � 2 tot � 6.
� 2. Het laboratorium voert zijn activiteiten in volledige onafhankelijkheid uit ten opzichte van de werkgevers die een beroep doen op het laboratorium.
� 3. Het laboratorium beschikt over:
1� een management dat de algehele verantwoordelijkheid draagt voor het laboratorium;
2� personeel dat instaat voor het implementeren, onderhouden en verbeteren van het managementsysteem en de daaraan verbonden taken en verantwoordelijkheden in de zin van de norm NBN EN ISO/IEC 17025, indien dit verschillend is van het management;
3� personeel dat leiding geeft aan de werkzaamheden die van invloed zijn op de resultaten van laboratoriumactiviteiten en dat hiertoe over de nodige wetenschappelijke en technische bekwaamheden beschikt;
4� wetenschappelijk en technisch personeel dat werkzaamheden uitvoert die van invloed zijn op de resultaten van laboratoriumactiviteiten die onder de erkenning vallen.
Het personeel is voldoende in aantal, om de taken die hen worden toevertrouwd naar behoren te vervullen.
Het laboratorium heeft met het personeel waarop het een beroep doet een contractuele relatie die voldoende garanties biedt op een duurzame samenwerking.
De duurzame samenwerking wordt vermoed aanwezig te zijn, indien het personeel van het laboratorium wordt tewerkgesteld met toepassing van een arbeidsovereenkomst van onbepaalde duur of indien de rechtspositie van het personeel eenzijdig is geregeld door de overheid.
Het laboratorium mag de haar toevertrouwde opdrachten en taken niet laten uitvoeren door een ander laboratorium, zelfs niet wanneer dit erkend is overeenkomstig de bepalingen van deze titel.
Het management en het personeel zijn volledig onafhankelijk ten opzichte van de werkgevers bij wie het laboratorium moet optreden en zij mogen rechtstreeks noch onrechtstreeks belangen hebben in de instellingen van de werkgevers voor wie zij hun activiteiten uitvoeren.
Het management en het personeel zijn strikt gebonden door het beroepsgeheim, zelfs na het be�indigen van hun functies, wat de vertrouwelijke gegevens betreft die zij moeten inwinnen betreffende de industri�le installaties, de fabricageproc�d�s, de samenstelling van de aangewende, gebruikte of gefabriceerde producten en betreffende alle andere aangelegenheden in verband met de organisatie of de toestand van de werkgevers bij wie zij opdrachten uitvoerden.
� 4. Het laboratorium beschikt over de nodige lokalen, waarover het een exclusief en duurzaam beschikkings- of gebruiksrecht heeft, die aangepast zijn aan de activiteiten waarvoor het erkend werd en die ingericht zijn overeenkomstig de van kracht zijnde reglementaire bepalingen betreffende veiligheid en hygi�ne van het werk en bescherming van het leefmilieu, en waarvan de toegangsmodaliteiten worden bepaald door het laboratorium. Deze lokalen worden, in voorkomend geval, aangevuld met mobiele voorzieningen, waarover het laboratorium een exclusief en duurzaam beschikkings- of gebruiksrecht heeft.
� 5. Het laboratorium is uitgerust met de nodige wetenschappelijke apparatuur, waarover het een exclusief en duurzaam beschikkings- of gebruiksrecht heeft.
� 6. Het laboratorium beschikt over adequate wetenschappelijke en technische documentatie, die actueel is en aangepast aan de evolutie van wetenschap en techniek.]1
----------
(1)<KB 2024-04-09/19, art. 7, 030; Inwerkingtreding : 01-06-2024>
```

### wellbeing-at-work-code-2017 p-3aa7b6c098008ec5c260041b (cited by lk-22fd48cd-266f-45b8-88b3-85ddb656de99, lk-d2516b98-8e86-4fdf-a55a-a1710a8618a4)

```text
Art. II.6-11.� 1. De erkende laboratoria moeten beantwoorden aan de werkingscriteria vermeld in � 2 tot � 7.
� 2. De metingen, monsternemingen en analyses worden binnen een aanvaardbare termijn uitgevoerd. Indien dit niet mogelijk blijkt, dient dit aan de [1 werkgever die een beroep doet op het laboratorium]1 te worden medegedeeld.
� 3. Wanneer blijkt dat de metingen, monsternemingen of analysen niet correct werden uitgevoerd of tot geen besluit hebben geleid worden ze zonder bijkomende kosten voor de [1 werkgever die een beroep doet op het laboratorium]1 herdaan of aangevuld.
� 4. Het laboratorium aanvaardt een door de algemene directie TWW georganiseerde externe controle over de kwaliteit van zijn analysen en verleent er zijn medewerking aan. Die externe controle kan er onder meer in bestaan deel te nemen aan het maken van vergelijkingen tussen de laboratoria, proefmonsters te analyseren en gebruik te maken van standaarden of referentiemateriaal.
� 5. [1 Met het oog op het aanvragen van een erkenning, stemt het laboratorium ermee in zich te onderwerpen aan de in � 4 bedoelde externe controle telkens wanneer de Minister of de leidend ambtenaar HUA dit eist.]1
� 6. [1 Het laboratorium past de norm NBN EN ISO/IEC 17025 toe op alle activiteiten waarvoor het een erkenning aanvraagt, en is geaccrediteerd volgens deze norm voor minstens ��n activiteit naar keuze, gerelateerd aan arbeidsplaatsmetingen.]1
� 7. [1 Het laboratorium stelt elk jaar een verslag op over de geleverde prestaties dat minstens de gegevens bevat die zijn opgenomen in het model dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.".
Het jaarverslag wordt naar de algemene directie TWW gestuurd ten laatste op 1 maart van het jaar dat volgt op dat waarop het betrekking heeft.]1
----------
(1)<KB 2024-04-09/19, art. 8, 030; Inwerkingtreding : 01-06-2024>
```

### wellbeing-at-work-code-2017 p-f4f90e59363c27081aee88b9 (context by lk-22fd48cd-266f-45b8-88b3-85ddb656de99, lk-d2516b98-8e86-4fdf-a55a-a1710a8618a4)

```text
Art. II.6-12.� 1. De laboratoria die erkend zijn voor de meting van de verontreiniging van de arbeidsplaatsen en de analyses van industri�le producten beantwoorden aan specifieke criteria bedoeld in � 2 tot � 5.
� 2. Bij de metings- en analyseverrichtingen wordt de voorkeur gegeven aan achtereenvolgens referentiemethoden, genormaliseerde methoden en [1 gevalideerde]1 methoden die gepubliceerd worden door de in die materie onderlegde instellingen of laboratoria.
� 3. De meting van de luchtverontreiniging behelst de monsterneming, de analyses en de berekening van het resultaat.
Het erkende laboratorium voert alle fasen van de verrichtingen zelf uit en houdt er toezicht op. Wanneer dat niet het geval is, kan de meting niet worden [1 beschouwd]1 als een meting uitgevoerd door een erkend laboratorium.
� 4. Alle ter zake dienende gegevens worden gedurende de monsterneming en de analyse opgeschreven en blijven op dusdanige wijze bewaard dat een externe controle, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten bekomen werden, mogelijk is.
Die gegevens blijven gedurende ten minste vijf jaar bewaard en worden ter beschikking gehouden van de met het toezicht belaste ambtenaar.
� 5. Het laboratorium levert aan de [1 werkgever die een beroep doet op het laboratorium]1 een verslag af dat op zijn minst de hiernavolgende gegevens bevat :
a) voor de analyse van industri�le producten :
- de naam en de hoedanigheid van de persoon die de monsters genomen heeft en ze aan het laboratorium heeft toevertrouwd;
- de volledige identificatie van de monsters.
b) voor de meting van de verontreiniging van de atmosfeer van de arbeidsplaatsen :
- de naam en de hoedanigheid van de persoon die de monsters genomen heeft en ze aan het laboratorium heeft toevertrouwd;
- in geval van stationaire monsterneming : de plaats; in geval van persoonlijke monsterneming : [1 de naam, de voornaam en]1 de functie van de bemonsterde werknemer;
- de beschrijving van de monsternemingsapparatuur; de datum; de omstandigheden waaronder de monsterneming plaats had; het aanvangs- en eindtijdstip van de monsterneming;
c) voor de onder a) en b) vermelde punten :
- het analyseverslag dat de gebruikte methode en ook de resultaten van de metingen vermeldt.
De [1 werkgever die een beroep doet op het laboratorium]1 krijgt, zo nodig, bijkomende inlichtingen ten einde de in de punten a) en b) vermelde metingen correct te kunnen interpreteren.
----------
(1)<KB 2024-04-09/19, art. 9, 030; Inwerkingtreding : 01-06-2024>
```

### wellbeing-at-work-code-2017 p-a64bf8505561d597cd502fff (context by lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853, lk-54f4b069-3d78-4469-9102-41972e11137d, lk-def01fda-50d5-4f5b-a464-679b5a9b819b)

```text
Art. II.6-16. [1 In het kader van de behandeling van de erkenningsaanvragen zoals beschreven in deze titel en in het kader van het jaarverslag opgesteld in toepassing van artikel II.6-11, � 7 wordt de FOD Werkgelegenheid als de verwerkingsverantwoordelijke beschouwd.
De documenten die aan de FOD Werkgelegenheid worden bezorgd, worden er bijgehouden, gedurende een periode van 10 jaar na de indiening ervan.]1
----------
(1)<Ingevoegd bij KB 2024-04-09/19, art. 13, 030; Inwerkingtreding : 01-06-2024>
TITEL 7. - COMITES VOOR PREVENTIE EN BESCHERMING OP HET WERK
HOOFDSTUK I. - Definities
```

### wellbeing-at-work-code-2017 p-2b9d7dc4fecae0bc5a4a3273 (cited by lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853, lk-54f4b069-3d78-4469-9102-41972e11137d, lk-def01fda-50d5-4f5b-a464-679b5a9b819b)

```text
Art. II.7-1. Voor de toepassing van de hoofdstukken II en III van deze titel wordt onder Comit� verstaan : het Comit� voor Preventie en Bescherming op het Werk, bij ontstentenis van een comit�, de vakbondsafvaardiging, en, bij ontstentenis van een vakbondsafvaardiging, de werknemers zelf, overeenkomstig de bepalingen van artikel 53 van de wet.
In afwijking van artikel I.1-3, 14� wordt voor de toepassing van de hoofdstukken IV en V van deze titel onder Comit� verstaan : het Comit� voor Preventie en Bescherming op het Werk.
HOOFDSTUK II. - Opdrachten van het Comit�
```

### wellbeing-at-work-code-2017 p-cb742eab4573fdba157aeacd (context by lk-f3e612b9-b0c5-49b1-858e-e7d5949f7853, lk-54f4b069-3d78-4469-9102-41972e11137d, lk-def01fda-50d5-4f5b-a464-679b5a9b819b)

```text
Art. II.7-.2.In toepassing van artikel 65 van de wet heeft het Comit� inzonderheid als opdracht adviezen uit te brengen en voorstellen te formuleren omtrent het beleid inzake het welzijn van de werknemers bij de uitvoering van hun werk, omtrent het globaal preventieplan en het jaaractieplan opgesteld door de werkgever, de wijzigingen, de uitvoering en de resultaten ervan.
Het Comit� wordt tevens betrokken bij het beheer en de werkzaamheden van het departement belast met het medisch toezicht van de interne dienst door ten minste tweemaal per jaar, met een tijdsverloop van maximaal zes maanden, hieraan aandacht te besteden op grond van een verslag dat hiertoe door de [1 preventieadviseur-arbeidsarts]1 wordt opgesteld.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-bd2d47ec839356acea57a277 (context by lk-54f4b069-3d78-4469-9102-41972e11137d)

```text
Art. II.7-13. Het Comit� vervult bovendien alle andere opdrachten die door specifieke bepalingen aan hem worden toevertrouwd.
HOOFDSTUK III.-. Verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-acb2236d09b7a1af657c912a (cited by lk-54f4b069-3d78-4469-9102-41972e11137d)

```text
Art. II.7-14. De werkgever is er toe gehouden aan het Comit� alle nodige informatie te verstrekken opdat het met volkomen kennis van zaken advies zou kunnen uitbrengen.
Hij stelt een documentatie samen betreffende de vraagstukken inzake het welzijn van de werknemers bij de uitvoering van hun werk, het intern en extern milieu, waarvan de inhoud is bepaald in bijlage II.1-1, en houdt deze ter beschikking van het Comit�.
Daartoe moeten de leden van het Comit� op de hoogte worden gebracht en kennis kunnen krijgen van alle al dan niet door de arbeids- of milieureglementering opgelegde inlichtingen, verslagen, adviezen en documenten die verband houden met het welzijn van de werknemers bij de uitvoering van hun werk, het intern of extern milieu.
Dit geldt inzonderheid voor de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming in toepassing van de milieureglementering aan de overheid dient te verschaffen of ter beschikking dient te houden.
Dit geldt eveneens voor de inlichtingen, verslagen, adviezen en documenten die derde ondernemingen ter gelegenheid van hun aanvraag voor een vergunning openbaar dienen te maken, indien en voor zover de werkgever ten opzichte van die documenten een inzagerecht kan doen gelden.
Dit geldt bovendien voor de wijzigingen aangebracht aan de fabricageproc�d�s, de werkmethodes of de installaties als ze de bestaande risico's voor het welzijn van de werknemers, het intern of het extern milieu kunnen verzwaren of er nieuwe kunnen vormen, evenals bij de aanwending of fabricage van nieuwe producten.
Bovendien houdt de werkgever de bestelbon, de leveringsdocumenten en het indienststellingsverslag die betrekking hebben op de keuze, de aankoop en het gebruik van arbeidsmiddelen en PBM en CBM ter inzage van het Comit� en legt hij regelmatig een verslag of overzicht ter bespreking voor aan het Comit�.
De informatie bedoeld in het eerste lid bevat inzonderheid de informatie betreffende de producten die de werkgever heeft geregistreerd of genotificeerd, of naar aanleiding waarvan hij een registratie- of kennisgevingsnummer heeft ontvangen in het kader van het koninklijk besluit van 27 mei 2014 betreffende het op de markt brengen van stoffen geproduceerd in nanoparticulaire toestand. Deze informatie betreft eveneens informatie over de in artikel 1 van voormeld besluit bedoelde producten waarvoor in toepassing van een specifieke regelgeving een kennisgeving of toelating moet gebeuren voor wat betreft de aanwezigheid van nanomaterialen.
```

### wellbeing-at-work-code-2017 p-74040975901dc7702be41707 (context by lk-54f4b069-3d78-4469-9102-41972e11137d)

```text
Art. II.7-15. De werkgever verstrekt aan het Comit� alle nodige informatie betreffende de risico's voor het welzijn op het werk, evenals de beschermings- en preventiemaatregelen, zowel voor de organisatie in haar geheel als op het niveau van elke groep van werkposten of functies evenals alle nodige informatie betreffende de maatregelen genomen met betrekking tot de eerste hulp, de brandbestrijding en de evacuatie van werknemers.
De werkgever verstrekt bovendien alle nodige informatie betreffende de evaluatie van de risico's en de beschermende maatregelen, in het kader van het dynamisch risicobeheersingssysteem en het globaal preventieplan.
```

### wellbeing-at-work-code-2017 p-e5e2a3c5f9f1d1b9d9c2f4e9 (context by lk-4b234454-a645-4b75-bb52-cb2f97ff4378)

```text
Art. II.7-22. De werkgever of zijn afgevaardigde aan wie hij zijn bevoegdheden overdraagt, neemt het voorzitterschap op zich.
Hij stelt de agenda op en vermeldt er elk punt op dat ten minste tien dagen voor de vergadering door een lid van het Comit� werd voorgesteld.
Hij laat de notulen van de vorige vergadering goedkeuren.
```

### wellbeing-at-work-code-2017 p-5787a4e4d0465118b2f5801c (cited by lk-4b234454-a645-4b75-bb52-cb2f97ff4378)

```text
Art. II.7-23. Het secretariaat van het Comit� wordt verzekerd door de interne dienst, wanneer bij de werkgever ��n Comit� moet worden opgericht.
Wanneer een werkgever meerdere technische bedrijfseenheden heeft waarvoor een Comit� moet worden opgericht, wordt het secretariaat van het Comit� verzekerd door de afdeling van de interne dienst die is opgericht voor de technische bedrijfseenheid waarvoor het desbetreffende Comit� is opgericht.
```

### wellbeing-at-work-code-2017 p-841f60ab80da856a00504a34 (cited by lk-4b234454-a645-4b75-bb52-cb2f97ff4378)

```text
Art. II.7-24.Het secretariaat is belast met de volgende taken :
1� elk gewoon lid van het Comit� ten minste acht dagen voor de vergadering schriftelijk uitnodigen;
2� elk gewoon lid ten minste vijftien dagen voor de vergadering van de maand februari het jaarverslag van de interne dienst toesturen, onverminderd de verplichting om binnen de dertig dagen na het opstellen ervan een afschrift van het jaarverslag toe te zenden aan de gewone en plaatsvervangende leden van het Comit�;
3� elk gewoon lid tenminste een maand voordat de vergadering over de zaken in verband met het gezondheidstoezicht plaats heeft het verslag toesturen dat in dit verband is opgesteld door de [1 preventieadviseur-arbeidsarts]1;
4� de datum en de agenda van de vergadering meedelen aan de preventieadviseur van de externe dienst die krachtens artikel II.3-26 is aangeduid;
5� op verschillende in het oog vallende en toegankelijke plaatsen, acht dagen voor de vergadering van het Comit� een bericht aanplakken dat de datum en de agenda van de vergadering mededeelt of dit bericht kenbaar maken aan alle werknemers via andere gelijkwaardige communicatiekanalen;
6� de notulen van de vergadering opstellen en ze ten minste acht dagen voor de volgende vergadering bezorgen aan de gewone en plaatsvervangende leden evenals aan de preventieadviseurs van de interne dienst en de preventieadviseur van de externe dienst die krachtens artikel II.3-26 is aangeduid;
7� binnen de acht dagen na de vergadering, de conclusies en de genomen beslissingen op dezelfde plaats aanplakken of ze kenbaar maken aan alle werknemers via andere gelijkwaardige communicatiekanalen;
8� de inhoud van het jaaractieplan, het jaarverslag van de interne dienst, de aan de adviezen van het Comit� gegeven gevolgen en elke informatie die het Comit� in het bijzonder wil kenbaar maken op dezelfde plaatsen aanplakken of al deze informatie kenbaar maken aan alle werknemers via andere gelijkwaardige communicatiekanalen;
9� binnen dertig dagen vanaf het tijdstip opgelegd voor het opstellen ervan, een afschrift van de maandverslagen toezenden aan de gewone en plaatsvervangende leden van het Comit�;
10� binnen dertig dagen vanaf het tijdstip opgelegd voor het opstellen ervan, een afschrift van de maand- en jaarverslagen toezenden aan de gewone en de plaatsvervangende leden van de ondernemingsraad en de syndicale afvaardiging, indien deze instellingen bestaan.
De convocatie bedoeld in het eerste lid, 1� vermeldt de plaats, de datum, het uur en de agenda en wordt vergezeld van het maandverslag van de interne dienst en van alle nodige inlichtingen met betrekking tot die agenda.
De volgende taken moeten, in elk geval, verzekerd worden door de preventieadviseur die belast is met de leiding van de interne dienst of, in voorkomend geval, de preventieadviseur die belast is met de leiding van de afdeling :
1� de adviezen van het Comit� opstellen;
2� er voor zorgen dat de notulen van de vergaderingen worden opgesteld;
3� de vergaderingen bijwonen en er de nodige toelichtingen verstrekken;
4� er voor zorgen dat de in het eerste lid bedoelde taken worden uitgevoerd.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-d4fcc67a8fed14142bd57136 (context by lk-4b234454-a645-4b75-bb52-cb2f97ff4378)

```text
Art. II.7-25.Nemen eveneens deel aan de vergaderingen van het Comit�, met raadgevende stem :
1� de [1 preventieadviseur-arbeidsarts]1, die deel uitmaakt van de interne dienst;
2� de preventieadviseur belast met de leiding van de interne dienst, wanneer de dienst uit verschillende afdelingen bestaat telkens wanneer zijn aanwezigheid vereist is ingevolge de verhouding die is vastgesteld tussen de centrale dienst en de afdelingen in toepassing van artikel II.1-14, eerste lid;
3� de andere preventieadviseurs van de interne dienst dan deze bedoeld in 1� en 2�, en de preventieadviseurs van de externe dienst, telkens wanneer er op de agenda een punt staat dat behoort tot hun bijzondere bevoegdheid en inzonderheid bij de bespreking van het globaal preventieplan, het jaaractieplan en het medisch jaarverslag;
4� de afgevaardigden-werklieden bij het toezicht op de graverijen en de groeven, wat de groeven in de open lucht en hun aanhorigheden betreft;
5� de vertrouwenspersonen telkens wanneer er op de agenda een punt staat dat betrekking heeft op de preventie van psychosociale risico's op het werk.
Het secretariaat stelt deze personen in kennis van de datum en de agenda van de vergadering.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-6fbb3207f1a5a28c65a58fae (cited by lk-def01fda-50d5-4f5b-a464-679b5a9b819b)

```text
Art. II.7-3.Het Comit� brengt een voorafgaand advies uit over :
1� alle voorstellen, maatregelen en toe te passen middelen, die rechtstreeks of onrechtstreeks, meteen of na verloop van tijd, gevolgen kunnen hebben voor het welzijn van de werknemers bij de uitvoering van hun werk;
2� de planning en invoering van nieuwe technologie�n, wat betreft de gevolgen voor het welzijn van de werknemers bij de uitvoering van hun werk, verbonden aan de keuzen inzake uitrusting, de arbeidsomstandigheden en de invloed op de omgevingsfactoren op het werk, met uitzondering van die gevolgen waarop een collectieve arbeidsovereenkomst van toepassing is, die in gelijkwaardige waarborgen voorziet;
3� de keuze of de vervanging van een EDTC en andere instellingen en deskundigen;
4� de keuze of de verandering van de diensten waarop een beroep wordt gedaan in toepassing van de arbeidsongevallenwetten;
5� elke maatregel die overwogen wordt om de technieken en de arbeidsvoorwaarden aan de mens aan te passen en om de beroepsvermoeidheid te voorkomen;
6� de specifieke maatregelen voor de inrichting van de arbeidsplaats teneinde, in voorkomend geval, rekening te houden met de tewerkgestelde [1 werknemers met een handicap]1;
7� de keuze, de aankoop, het onderhoud en het gebruik van arbeidsmiddelen en PBM en CBM;
8� de andere elementen van de arbeidsorganisatie, de arbeidsinhoud, de arbeidsvoorwaarden, de arbeidsomstandigheden en de interpersoonlijke relaties op het werk die aanleiding kunnen geven tot psychosociale risico's op het werk [2 , met inbegrip van de flexibele arbeidsregelingen]2.
----------
(1)<KB 2024-05-12/20, art. 80, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-17/05, art. 15, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-a988f3b8f53269fd46472da3 (context by lk-def01fda-50d5-4f5b-a464-679b5a9b819b)

```text
Art. II.7-4. Het Comit� geeft zijn voorafgaand akkoord in de gevallen bepaald door de verschillende wetten en uitvoeringsbesluiten ervan.
```

### wellbeing-at-work-code-2017 p-3667144da37cc089afb9845b (context by lk-def01fda-50d5-4f5b-a464-679b5a9b819b)

```text
Art. II.7-26. De werknemersvertegenwoordigers in het Comit� mogen zich, met de instemming van de werkgever, laten bijstaan door een deskundige van hun keuze.
Met het oog op de voorbereiding van de vergaderingen kunnen zij zich, met het stilzwijgende akkoord van de werkgever, laten bijstaan door een bestendige afgevaardigde van hun vakvereniging.
Zij mogen steeds beroep doen op de met het toezicht belaste ambtenaar.
```

### wellbeing-at-work-code-2017 p-7d62f0d9cd6867c1f5e39516 (cited by lk-def01fda-50d5-4f5b-a464-679b5a9b819b)

```text
Art. II.7-27. Het Comit� verstrekt binnen de kortst mogelijke termijn zijn advies omtrent elke aangelegenheid waarover het verplicht geraadpleegd wordt door de werkgever, evenals, in voorkomend geval, over de informatie die het ontvangt.
De adviezen die niet met algemene stemmen worden uitgebracht vermelden de andersluidende standpunten.
Het advies omtrent het jaaractieplan wordt in elk geval verstrekt voor de datum waarop dit plan in werking moet treden.
```

### wellbeing-at-work-code-2017 p-842093d2b21213be64d8705a (context by lk-def01fda-50d5-4f5b-a464-679b5a9b819b)

```text
Art. II.7-28. De met het toezicht belaste ambtenaar mag ambtshalve het Comit� convoceren en het voorzitterschap van de vergadering op zich nemen.
```

### wellbeing-at-work-code-2017 p-ff5861b406fdf77e4959d701 (context by lk-b2553af0-3f68-4794-866f-93dfe1c73d4d, lk-3817c075-2887-49ba-a7d0-8f3f82c680b0, lk-0003a711-91dd-4d16-91db-ebebeb2476a0, lk-00aad776-3a1a-43c2-b588-30e70139cd08, lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c, lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

```text
Art. II.9-47. Het ondervoorzitterschap van de Hoge Raad wordt waargenomen door de leidend ambtenaar HUA of de leidend ambtenaar TWW.
De in het eerste lid bedoelde personen vervullen de opdrachten van de voorzitter wanneer deze verhinderd is, volgens de volgorde bepaald in het huishoudelijke reglement."
BOEK III. - ARBEIDSPLAATSEN
TITEL 1. - BASISEISEN BETREFFENDE ARBEIDSPLAATSEN
HOOFDSTUK I. - Toepassingsgebied en algemene beginselen
```

### wellbeing-at-work-code-2017 p-aa0e03bae59da47b0a11d80b (cited by lk-b2553af0-3f68-4794-866f-93dfe1c73d4d, lk-3817c075-2887-49ba-a7d0-8f3f82c680b0, lk-0003a711-91dd-4d16-91db-ebebeb2476a0, lk-00aad776-3a1a-43c2-b588-30e70139cd08, lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c, lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

```text
Art. III.1-1. Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft.
Deze titel is niet van toepassing op:
1� buiten de onderneming of inrichting gebruikte transportmiddelen, noch op de arbeidsplaatsen binnen transportmiddelen;
2� tijdelijke of mobiele bouwplaatsen;
3� winningsindustrie�n;
4� vissersvaartuigen;
5� velden, bossen en andere terreinen die deel uitmaken van een landbouwbedrijf of bosbouwbedrijf doch buiten het bebouwde gebied van dat bedrijf gelegen zijn.
```

### wellbeing-at-work-code-2017 p-9a97cb8c4a9b7c252f002552 (context by lk-b2553af0-3f68-4794-866f-93dfe1c73d4d, lk-3817c075-2887-49ba-a7d0-8f3f82c680b0, lk-0003a711-91dd-4d16-91db-ebebeb2476a0, lk-00aad776-3a1a-43c2-b588-30e70139cd08, lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c, lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

```text
Art. III.1-2. Onverminderd de toepassing van specifieke maatregelen die voortvloeien uit de risicoanalyse, is de werkgever er toe gehouden de nodige maatregelen te treffen opdat de arbeidsplaatsen te allen tijde zouden beantwoorden aan de bepalingen van deze titel.
De werkgever vraagt het voorafgaand advies van het Comit� over de maatregelen die getroffen worden in toepassing van deze titel.
Hij verstrekt tevens alle informatie aan het Comit� en aan de werknemers betreffende de maatregelen die getroffen worden in toepassing van deze titel.
```

### wellbeing-at-work-code-2017 p-8e7158b3db93214d4b87f9c8 (context by lk-b2553af0-3f68-4794-866f-93dfe1c73d4d)

```text
Art. III.2-22.
<Opgeheven bij KB 2024-05-12/20, art. 93, 029; Inwerkingtreding : 20-06-2024>
TITEL 3. - BRANDPREVENTIE OP DE ARBEIDSPLAATSEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-136bf54f67c1ab78226412ff (cited by lk-b2553af0-3f68-4794-866f-93dfe1c73d4d)

```text
Art. III.3-1. Deze titel is van toepassing op de arbeidsplaatsen bedoeld in artikel III.1-1.
```

### wellbeing-at-work-code-2017 p-214a13026c53a8a95139cbd0 (context by lk-b2553af0-3f68-4794-866f-93dfe1c73d4d)

```text
Art. III.3-2. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder:
1� brand: geheel van de verschijnselen behorend bij een niet-gecontroleerde schade toebrengende verbranding;
2� gebouw: elke bouwconstructie die een voor personen toegankelijke overdekte ruimte vormt, geheel of gedeeltelijk met wanden omsloten;
3� compartiment: deel van een gebouw, al dan niet onderverdeeld in lokalen, begrensd door wanden die de brandvoortplanting naar het aangrenzende compartiment of compartimenten gedurende een bepaalde tijd dienen te beletten;
4� veilige plaats: een plaats buiten het gebouw of, in voorkomend geval, het gedeelte van het gebouw dat gelegen is buiten het compartiment waar er brand is en vanwaar het mogelijk is om het gebouw te verlaten zonder door dat compartiment te moeten gaan;
5� evacuatieweg: doorlopende en onbelemmerde weg die toelaat de veilige plaats te bereiken door gebruik te maken van de normale circulatiewegen;
6� nooduitgang: uitgang die specifiek bestemd is voor de evacuatie van het gebouw in geval van nood;
7� nooddeur: deur die geplaatst is in een nooduitgang;
8� waarschuwing: informatie over de ontdekking van een brand doorgegeven aan de personen die deel uitmaken van het personeel van de werkgever die specifiek daartoe zijn aangeduid;
9� melding: informeren van de openbare hulpdiensten over de ontdekking van een brand;
10� alarm: bevel aan de gebruikers van ��n of meerdere compartimenten om te evacueren;
11� beschermingsmiddel tegen brand: elke uitrusting die toelaat brand te detecteren, te signaleren, te blussen, zijn schadelijke gevolgen te beperken, of de tussenkomst van de openbare hulpdiensten te vergemakkelijken;
12� veiligheidsverlichting: verlichting die, wanneer de locatie in gebruik is, van zodra de normale kunstmatige verlichting uitvalt, de herkenning en het veilig gebruik van de voorzieningen voor evacuatie op elk moment verzekert en die, om alle risico op paniek te voorkomen, een verlichting voorziet die de aanwezigen toelaat om de evacuatiewegen te herkennen en te bereiken;
13� ontvlambare vloeistof: ontvlambare, licht ontvlambare, zeer licht ontvlambare en brandbare vloeistof zoals omschreven in artikel III.5-2;
14� brandbestrijdingsdienst: dienst georganiseerd door de werkgever, zoals bedoeld in de artikelen III.3-7 en III.3-8.
HOOFDSTUK II. - Risicoanalyse en preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-4f2c19c33dade726d9725130 (context by lk-3817c075-2887-49ba-a7d0-8f3f82c680b0)

```text
Art. III.1-9.De werkgever zorgt voor het technisch onderhoud van de arbeidsplaatsen en de installaties en inrichtingen die er zich bevinden en neemt de nodige maatregelen opdat de vastgestelde gebreken die [1 het welzijn]1 van de werknemers kunnen be�nvloeden zo snel mogelijk worden hersteld.
De werkgever zorgt ervoor dat de arbeidsplaatsen en de gebouwen waarin zij zich bevinden worden schoongemaakt en onderhouden, teneinde elk risico voor het welzijn van de werknemers te voorkomen.
In functie van de aard van de activiteiten van de onderneming of inrichting en de aard van de risico's voor de werknemers:
1� kiest hij de geschikte schoonmaakmethodes;
2� kiest hij de geschikte schoonmaakmiddelen, die hij op passende wijze onderhoudt;
3� kiest hij schoonmaakproducten die geschikt zijn voor het onderhoud;
4� bepaalt hij de frequentie van het onderhoud en de schoonmaak evenals het ogenblik ervan.
Het oppervlak van vloeren, muren en plafonds van de desbetreffende lokalen is van zodanige aard dat zij kunnen worden schoongemaakt en onderhouden, teneinde passende hygi�nische omstandigheden te verkrijgen.
De werkgever zorgt er tevens voor dat alle afval veilig en regelmatig wordt verzameld, opgeslagen, behandeld en verwijderd van de arbeidsplaats, rekening houdend, in voorkomend geval, met de specifieke regelgeving die op de verwijdering van afvalstoffen van toepassing is.
----------
(1)<KB 2024-05-12/20, art. 83, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5db3e04a739898c5c2fd0f0f (cited by lk-3817c075-2887-49ba-a7d0-8f3f82c680b0)

```text
Art. III.1-10. Transparante of lichtdoorlatende wanden, met name volledig glazen wanden in de lokalen of in de omgeving van werkposten en wegen zijn vervaardigd uit aangepaste veiligheidsmaterialen of zijn op zodanige wijze van de werkposten en wegen afgescheiden dat de werknemers niet met deze wanden in aanraking kunnen komen en ook niet gewond kunnen raken wanneer deze breken.
Ze zijn duidelijk gemarkeerd overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering op het werk van titel 6 van dit boek.
Wanneer de transparante of lichtdoorlatende wanden niet uit veiligheidsmaterialen zijn vervaardigd en indien de kans bestaat dat werknemers gewond raken indien een wand breekt, moeten deze oppervlakken tegen indrukken worden beveiligd.
```

### wellbeing-at-work-code-2017 p-4216b07d7e2e6ae33d150470 (context by lk-3817c075-2887-49ba-a7d0-8f3f82c680b0)

```text
Art. III.1-11. Teneinde het risico op vallen te voorkomen, zijn de trappen, gaanderijen en platformen voorzien van Beschermingsmiddelen, inzonderheid leuningen, waarvan het aantal en de dimensies worden bepaald door de regels van goed vakmanschap.
```

### wellbeing-at-work-code-2017 p-133ccefd7675340835620566 (context by lk-0003a711-91dd-4d16-91db-ebebeb2476a0)

```text
Art. III.1-14. Plaats, aantal en afmetingen van deuren en poorten alsook de materialen waaruit ze worden vervaardigd, worden bepaald door de aard en het gebruik van de vertrekken of ruimten.
```

### wellbeing-at-work-code-2017 p-3af5cb57be280ae479d2d2b6 (cited by lk-0003a711-91dd-4d16-91db-ebebeb2476a0)

```text
Art. III.1-15. Wanneer de transparante of lichtdoorlatende oppervlakten van deuren en poorten niet van veiligheidsmateriaal zijn vervaardigd en indien de kans bestaat dat werknemers gewond raken als een deur of een poort breekt, moeten deze oppervlakken tegen indrukken worden beveiligd.
Klapdeuren en -poorten moeten transparant zijn of van transparante panelen zijn voorzien.
Op transparante deuren wordt er op ooghoogte een markering aangebracht.
```

### wellbeing-at-work-code-2017 p-7a73d5073ad19eedd7851372 (context by lk-0003a711-91dd-4d16-91db-ebebeb2476a0, lk-00aad776-3a1a-43c2-b588-30e70139cd08)

```text
Art. III.1-16. Schuifdeuren zijn voorzien van een veiligheidssysteem waardoor zij niet uit hun rails kunnen lopen of omvallen.
Deuren en poorten die naar boven toe opengaan zijn voorzien van een veiligheidssysteem waardoor zij niet kunnen terugvallen.
```

### wellbeing-at-work-code-2017 p-9f2deef18c38ea39c3e5dfa6 (cited by lk-00aad776-3a1a-43c2-b588-30e70139cd08, lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c)

```text
Art. III.1-17. Deuren op het traject van vluchtwegen zijn op een passende wijze gemarkeerd.
Deze deuren kunnen te allen tijde van binnenuit geopend worden zonder speciale hulp.
Wanneer er nog werknemers op de arbeidsplaats zijn moeten de deuren er kunnen worden geopend.
```

### wellbeing-at-work-code-2017 p-99f8ced3fad87ec371c54b78 (cited by lk-00aad776-3a1a-43c2-b588-30e70139cd08, lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c, lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

```text
Art. III.1-18. In de onmiddellijke nabijheid van poorten die hoofdzakelijk voor het verkeer van voertuigen zijn bestemd, moeten zich, tenzij de doorgang voor voetgangers veilig is, deuren voor voetgangers bevinden die voortdurend vrij moeten blijven en die duidelijk zichtbaar en overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering op het werk van titel 6 van dit boek gemarkeerd zijn.
Voor de arbeidsplaatsen die reeds v��r 1 januari 1993 in gebruik werden genomen en die niet aanzienlijk werden verbouwd na 31 december 1992, is het toegelaten de veiligheid van de wegen te verzekeren door middel van andere passende maatregelen dan deze bedoeld in het eerste lid.
```

### wellbeing-at-work-code-2017 p-4002e39bfaf9c0ea4353e885 (cited by lk-f06f2a69-63ee-4d89-9f6e-1ddc518dfa3c, lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

```text
Art. III.1-19. Automatische deuren en poorten functioneren op dergelijke wijze dat zij voor de werknemers geen risico's opleveren.
Zij zijn uitgerust met gemakkelijk herkenbare en toegankelijke noodstopvoorzieningen en kunnen ook met de hand worden geopend, tenzij ze bij een energiestoring automatisch opengaan.
```

### wellbeing-at-work-code-2017 p-cc2d3318db1cbde996af276f (context by lk-24e79a83-1881-4771-8526-bd3483bf3b5b)

```text
Art. III.1-20. De bepalingen van de artikelen III.1-21 tot III.1-27 zijn van toepassing op:
1� de wegen, lokalen, roltrappen, rolpaden, laadkaaien en laadplatforms die zich in de gebouwen van de onderneming bevinden;
2� op de gedeelten van arbeidsplaatsen die zich in open lucht bevinden, inzonderheid:
a) de wegen in open lucht op het bedrijfsterrein die leiden naar de vaste werkposten;
b) de in open lucht gelegen wegen gebruikt voor het periodieke onderhoud en de geregelde bewaking van de installaties van de onderneming;
c) de in open lucht gelegen rolpaden, laadkaaien en laadplatforms.
Voor de toepassing van dit artikel worden spoorwegen met wegen gelijkgesteld.
```

