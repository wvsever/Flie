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
  "seconds": 13.5,
  "detail": "run by the remote factory executor at 2fcc36f99cd098ad9c684b3db2c2a3f8ad95fa50"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at 2fcc36f99cd098ad9c684b3db2c2a3f8ad95fa50"
 }
]
```

## lk-63876a5e-1f82-4f57-9383-e00f6c771c15

- inputSha256: `1b44da418b17aaed74cd45f58a6f184a7a09d41dfd5aefce66b1a0efcb8fdecd`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-32d10fe06f9681ab3c36156f (context), wellbeing-at-work-code-2017/p-9680a75755740e732a5689ff (cited), wellbeing-at-work-code-2017/p-8953d75623f46481b32edbc2 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63876a5e-1f82-4f57-9383-e00f6c771c15","kind":"obligation","title":"Workers must use the PPE they must have under the Codex on well-being at work and follow the instructions given to them about it (Codex art. IX.2-22)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9680a75755740e732a5689ff","quote":"De werknemers moeten gebruik maken van de PBM waarover zij krachtens deze codex moeten beschikken, en zich gedragen naar de instructies die hun in dit verband worden gegeven."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Workers who must have PPE under the Codex.","evidenceIds":["e1"]},"action":{"text":"Use the PPE they must have under the Codex and follow the instructions given to them about it.","evidenceIds":["e1"]},"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passage cited: p-9680a75755740e732a5689ff (art. IX.2-22).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Related: the employer must see to it that workers actually and correctly use PPE made available, taking account in particular of the art. IX.2-23 instructions (art. IX.2-17, p-470e9596c02fe07d0ae70c60); the employer's information duty is record lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3. Which PPE a worker must have follows from other Codex provisions (e.g. art. IX.2-5, record lk-5ee40a18-b906-48e5-ae22-affa9fece317) and was not researched here.","LR5 improvement 2026-12-12: split from the compound record lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e, which two blind Opus initial reviews (run-lr5-opus-w3-0439-a and -b) found joined a worker duty (art. IX.2-22) and an employer duty (art. IX.2-23); this record states the worker duty. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e","evidenceIds":["e1"],"note":"Atomic successor: the workers' duty of art. IX.2-22."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e2"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. IX.2-22."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3

- inputSha256: `b656cd8ae3d6ea4fed21b2fb0232eadc11d74ad2b3ae63900574d30fe733dc08`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-9680a75755740e732a5689ff (context), wellbeing-at-work-code-2017/p-8953d75623f46481b32edbc2 (cited), wellbeing-at-work-code-2017/p-144a236f295e33301f87ab61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3","kind":"obligation","title":"The employer must ensure that workers have sufficient written, understandable information and instructions on the PPE used at work: a general information note on PPE types, risks protected against, conditions of use, foreseeable abnormal situations and lessons from experience, and an instruction note per PPE type on operation, use, checks, maintenance and storage and expiry date, supplemented where needed by the prevention advisers and signed \"seen\" by the head of the internal service (Codex art. IX.2-23)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"neemt de werkgever de nodige maatregelen om ervoor te zorgen dat de werknemers over voldoende informatie en over instructies betreffende de op het werk aangewende PBM beschikken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"Deze informatie en instructies moeten schriftelijk opgesteld worden en voor de betrokken werknemers begrijpelijk zijn."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de diverse soorten PBM die in de onderneming of inrichting worden gebruikt of kunnen worden gebruikt;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de risico's waartegen de PBM de werknemer beschermen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de omstandigheden waarin de PBM dienen te worden gebruikt zoals bepaald in artikel IX.2-5;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de voorzienbare abnormale situaties die zich kunnen voordoen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de conclusies genomen op basis van ervaring bij het gebruik van PBM."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"De instructienota opgesteld voor elk type PBM dat in de onderneming wordt gebruikt bevat de nodige aanduidingen betreffende:"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de werking;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"het gebruik;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"het nazicht;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"het onderhoud en de opslag;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"de vervaldatum."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"\"voor gezien\" getekend door de preventieadviseur belast met de leiding van de interne dienst"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"aangevuld door de preventieadviseur arbeidsveiligheid en de"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8953d75623f46481b32edbc2","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer of workers who use PPE at work.","evidenceIds":["e2"]},"action":{"text":"Without prejudice to art. I.2-21, take the measures needed so that workers have sufficient information and instructions on the PPE used at work, drawn up in writing and understandable for them: a general information note (PPE types used or that may be used, risks protected against, conditions of use set under art. IX.2-5, foreseeable abnormal situations, conclusions drawn from experience) and an instruction note per PPE type used (operation, use, checks, maintenance and storage, expiry date).","evidenceIds":["e2","e3","e4","e10","e11","e5","e12","e6","e13","e14","e15","e7","e8"]},"conditions":[{"text":"The notes are supplemented where needed by the safety prevention adviser and the occupational physician, each for their own field, and signed \"seen\" by the prevention adviser heading the internal service (or, where applicable, the section of the internal service).","evidenceIds":["e16","e9"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passage cited: p-8953d75623f46481b32edbc2 (art. IX.2-23).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Related, read in the archived text: art. I.2-21 (p-1f85bf077645efb1a5210a7c, record lk-32193c22-fd30-45be-a27c-93517e34b6f8) is the general training duty this article applies without prejudice to; art. IX.2-5 (p-548874e8b8f10a1e24050a74, record lk-5ee40a18-b906-48e5-ae22-affa9fece317) has the employer set the conditions of use, which the general note reflects; art. IX.2-17 (p-470e9596c02fe07d0ae70c60) has the employer see to actual and correct use taking account of these instructions; the workers' duty to follow the instructions is record lk-63876a5e-1f82-4f57-9383-e00f6c771c15. Art. IX.2-23, § 3 was amended by the royal decree of 14 May 2019 (in force 21 June 2019), which is not archived.","Flie could hold the company's PPE notes as documents, but must not claim they meet these requirements.","LR5 improvement 2026-12-12: split from the compound record lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e, which two blind Opus initial reviews (run-lr5-opus-w3-0439-a and -b) found joined a worker duty (art. IX.2-22) and an employer duty (art. IX.2-23); this record states the employer duty. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1ccd8903-5cc9-4851-a16f-f2c5abd5341e","evidenceIds":["e2"],"note":"Atomic successor: the employer's information and instruction-note duty of art. IX.2-23."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-23. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a379293f-ffd8-4649-b5c4-3ed21dca312f

- inputSha256: `27455d71cd9763a02c9432bd0c80cdd1c1ec0305a194ff38de7c678048de5e2f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-144a236f295e33301f87ab61 (context), wellbeing-at-work-code-2017/p-8ba9bd9a845325f62f9e11db (cited), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (context), wellbeing-at-work-code-2017/p-efdb03187bd0ead7ffdbcadf (context), wellbeing-at-work-code-2017/p-470e9596c02fe07d0ae70c60 (cited), wellbeing-at-work-code-2017/p-70ea019241d36a0431a38850 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a379293f-ffd8-4649-b5c4-3ed21dca312f","kind":"obligation","title":"Fall-arrest PPE: only a full-body harness may be used in a fall-arrest system; safety belts and sit harnesses only for work positioning; the harness is connected to a sufficiently strong and stable anchor so that the fall height is as small as possible, with clearance below set from the manufacturer's instructions; belts, harnesses, ropes and straps are made of synthetic fibres and may not be used in atmospheres above 70 degrees C, unless the PPE is specifically intended for higher temperatures (Codex art. IX.2-25)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"alleen een harnasgordel mag worden gebruikt in een valbeveiligingssysteem;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"de veiligheidsgordels en de zitgordels mogen uitsluitend worden gebruikt als positioneermiddel op de werkpost;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"moet zodanig zijn dat de valhoogte van de werknemer zo klein mogelijk is;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"moet bepaald worden op basis van de gegevens vermeld in de gebruiksaanwijzing van de fabrikant van de verschillende componenten van het gebruikte valbeveiligingssysteem;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"het verankeringspunt moet voldoende stevig en stabiel zijn;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"Het gebruik van dergelijke uitrusting is verboden in atmosferen waarvan de temperatuur 70"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"De bepalingen van dit punt zijn niet van toepassing op de PBM die specifiek bestemd zijn om te worden gebruikt bij hogere temperaturen."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"de harnasgordels moeten, gewoonlijk via een buigzame vanglijn met beperkte lengte, verbonden worden met hetzij een verankeringspunt, hetzij een bevestigingssysteem dat vastgehecht is aan"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8ba9bd9a845325f62f9e11db","quote":"de veiligheidsgordels of harnassen, evenals de touwen en de singels zijn vervaardigd uit synthetische vezels."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-470e9596c02fe07d0ae70c60","quote":"waakt de werkgever erover dat de werknemers dit PBM daadwerkelijk en juist gebruiken"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer that makes PPE against falls available (art. IX.2-25 sets the conditions the PPE must meet; under art. IX.2-17 the employer sees to it that workers actually and correctly use PPE made available). Workers are the users.","evidenceIds":["e1","e10"]},"action":{"text":"Use only a full-body harness in a fall-arrest system; belts and sit harnesses only for work positioning; connect the harness, usually via a flexible limited-length lanyard, to an anchor or anchoring system so the fall height is minimal; set the minimum clearance below the user from the manufacturer's instructions; use sufficiently strong and stable anchors; ensure belts, harnesses, ropes and straps are made of synthetic fibres and are not used in atmospheres above 70 degrees C.","evidenceIds":["e1","e2","e8","e3","e4","e5","e9","e6"]},"exceptions":[{"text":"Point 7 as a whole (the synthetic-fibre requirement and the 70 degrees C ban) does not apply to PPE specifically intended for use at higher temperatures ('de bepalingen van dit punt').","evidenceIds":["e7"]}],"quantities":[{"text":"Belts, harnesses, ropes and straps of point 7 are banned in atmospheres whose temperature exceeds ('overschrijdt') 70 degrees C; 70 degrees C itself is not above the limit (the quote stops before the replacement character for the degree sign).","evidenceIds":["e6"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-8ba9bd9a845325f62f9e11db.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Actor context: art. IX.2-17 (p-470e9596c02fe07d0ae70c60). Worker duties to use PPE come from art. IX.2-22 and are not part of this record.","LR5 improvement 2026-12-12: two blind Opus initial reviews (run-lr5-opus-w4-c10d-a and -b) found that point 7 was misread: it first requires belts, harnesses, ropes and straps to be made of synthetic fibres, and its exception covers the whole point, not only the temperature ban. The synthetic-fibre requirement was added with a quote, the exception was widened to point 7 as a whole, the 70 degrees C ban was added to the action and the actor was corrected to the employer with art. IX.2-17.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. IX.2-25, Art. IX.2-17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a

- inputSha256: `3a856fb297771f27c1d267fd62c43157da335c78ec4f6ebb5be8bf73601e0b6d`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8ba9bd9a845325f62f9e11db (context), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (cited), wellbeing-at-work-code-2017/p-420c1171c6e51b8783b725d8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a","kind":"obligation","title":"Fall-arrest PPE must be examined by an approved external technical inspection service (EDTC) for lifting equipment: after every arrested fall when permanently fixed, and at least every twelve months and after every arrested fall when not permanently fixed; the EDTC report states that equipment without sufficient safety guarantees must be taken out of service, and the employer keeps it available to the inspector (Codex art. IX.2-26)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"zijn de PBM tegen het vallen onderworpen aan een onderzoek door een EDTC, erkend voor de controle van hefwerktuigen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"wanneer deze PBM blijvend bevestigd zijn: telkens de betrokken PBM de val van een persoon hebben gestuit;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"wanneer deze PBM niet blijvend bevestigd zijn: ten minste om de twaalf maanden en telkens de betrokken PBM de val van een persoon hebben gestuit."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"Deze onderzoeken worden uitgevoerd overeenkomstig de instructies inzake controle bepaald in de gebruiksaanwijzing van de fabrikant van het PBM."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"Dit verslag vermeldt inzonderheid dat elke uitrusting die geen voldoende veiligheidswaarborgen meer biedt buiten dienst moet worden gesteld."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"vermelde verslag ter beschikking van de met het toezicht belaste ambtenaar."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-734670898330594a72b68665","quote":"Onverminderd de controle opgelegd door artikel IX.2-21 bij elk gebruik"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers use PPE against falls; the approved external technical inspection service (EDTC) for lifting equipment.","evidenceIds":["e1"]},"action":{"text":"Have fall-arrest PPE examined by an EDTC approved for lifting equipment, following the manufacturer's inspection instructions; the EDTC reports its findings, stating that any equipment no longer offering sufficient safety guarantees must be taken out of service; the employer keeps the report available to the inspector.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"This is in addition to the check at each use required by art. IX.2-21.","evidenceIds":["e7"]}],"timing":[{"text":"Permanently fixed fall-arrest PPE: each time it has arrested a fall.","evidenceIds":["e2"]},{"text":"Not permanently fixed: at least every twelve months and each time it has arrested a fall.","evidenceIds":["e3"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-734670898330594a72b68665.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. IX.2-21 (check at each use) was not read. Flie could track a 12-month due date per harness and a forced inspection after a recorded fall as company data; it cannot confirm an EDTC inspection took place.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. IX.2-26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef

- inputSha256: `781ecf278b461b5401b7a97e257f9af87d83ca49413330e2a1af563fe4cabc25`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e9ca5d8ab29c5cd6d714b4dc (context), wellbeing-at-work-code-2017/p-548874e8b8f10a1e24050a74 (cited), wellbeing-at-work-code-2017/p-191d5f1b7e42eeb66470e1c5 (context), wellbeing-at-work-code-2017/p-2a917575c2fb90896b6f865c (context), wellbeing-at-work-code-2017/p-de9c96586444cd9b458b747b (cited), wellbeing-at-work-code-2017/p-8e2e757b33f065c5fb6b2145 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef","kind":"obligation","title":"Codex art. IX.2-5: the employer determines the conditions under which PPE must be used, in particular wearing time, according to the severity of the risk, the frequency of exposure, the characteristics of each worker's workstation and the effectiveness of the PPE, after asking the advice of the safety prevention adviser and the prevention adviser-occupational physician","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"De werkgever bepaalt de omstandigheden waaronder een PBM gebruikt moet worden, inzonderheid wat betreft de duur van het dragen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"Deze omstandigheden worden bepaald in functie van de ernst van het risico, de frequentie van de blootstelling aan het risico en de kenmerken van de werkpost van iedere werknemer afzonderlijk, alsmede van de doeltreffendheid van het PBM."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"Voor het bepalen van de omstandigheden waaronder een PBM moet worden gebruikt, vraagt de werkgever het advies van de preventieadviseur arbeidsveiligheid, evenals dat van de"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"preventieadviseur-arbeidsarts"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4, 27"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"gewone en uniforme werkkledij die niet specifiek bedoeld is om"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM van wegvervoermiddelen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"sportuitrusting;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"zelfverdedigings- of afschrikkingsmateriaal;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-548874e8b8f10a1e24050a74","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Every employer whose workers must use personal protective equipment within art. I.1-4, 27°.","evidenceIds":["e1","e5"]},"action":{"text":"Determines the conditions under which PPE must be used, in particular how long it is worn, according to the severity of the risk, the frequency of exposure to it, the characteristics of each worker's workstation individually and the effectiveness of the PPE, after asking the advice of the safety prevention adviser and of the prevention adviser-occupational physician.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"Title IX.2 does not apply to ordinary work clothing and uniforms not specifically meant to protect the worker's well-being, PPE specific to the military, police and public-order staff, PPE of road vehicles, sports equipment, self-defence or deterrent material, and portable devices for detecting and signalling risks and nuisances (art. IX.2-1, as amended by the royal decree of 12 May 2024).","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"limitations":["Split in LR5 from lk-5ee40a18-b906-48e5-ae22-affa9fece317; passages: p-548874e8b8f10a1e24050a74, p-de9c96586444cd9b458b747b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","'preventieadviseur-arbeidsarts' was inserted by the royal decree of 14 May 2019 (in force 21 June 2019) per the Justel footnote.","Portable gas detectors carried on site appear excluded from the PPE title as detection devices; this is the text's list, its practical effect was not analysed.","LR5 improvement 2026-12-12: split from the compound record lk-5ee40a18-b906-48e5-ae22-affa9fece317, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. IX.2-5 duty to set conditions of PPE use. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5ee40a18-b906-48e5-ae22-affa9fece317","evidenceIds":["e1"],"note":"Atomic successor: art. IX.2-5 (conditions of PPE use) with the art. IX.2-1 scope exclusions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-1, Art. IX.2-5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0

- inputSha256: `927d41fdfc14ae42c41e9a0e17de65ad056df85747777ffb5917f6769e681031`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-191d5f1b7e42eeb66470e1c5 (context), wellbeing-at-work-code-2017/p-9afd5046753ba15b713fd067 (cited), wellbeing-at-work-code-2017/p-24aa1117893cacca03ac5cfc (context), wellbeing-at-work-code-2017/p-2a917575c2fb90896b6f865c (context), wellbeing-at-work-code-2017/p-de9c96586444cd9b458b747b (cited), wellbeing-at-work-code-2017/p-8e2e757b33f065c5fb6b2145 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0","kind":"obligation","title":"Codex art. IX.2-7: the employer involves the Committee in the risk analysis for personal protective equipment, in particular by asking its prior advice on it","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9afd5046753ba15b713fd067","quote":"De werkgever betrekt het Comit"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9afd5046753ba15b713fd067","quote":"bij de risicoanalyse, inzonderheid door voorafgaandelijk hierover zijn advies te vragen."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4, 27"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"gewone en uniforme werkkledij die niet specifiek bedoeld is om"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM van wegvervoermiddelen;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"sportuitrusting;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"zelfverdedigings- of afschrikkingsmateriaal;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer within the scope of title IX.2 (PPE within art. I.1-4, 27°).","evidenceIds":["e1","e3"]},"action":{"text":"Involves the Committee for prevention and protection at work in the risk analysis, in particular by asking its prior advice on it.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Title IX.2 does not apply to ordinary work clothing and uniforms not specifically meant to protect the worker's well-being, PPE specific to the military, police and public-order staff, PPE of road vehicles, sports equipment, self-defence or deterrent material, and portable devices for detecting and signalling risks and nuisances (art. IX.2-1, as amended by the royal decree of 12 May 2024).","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"limitations":["Split in LR5 from lk-5ee40a18-b906-48e5-ae22-affa9fece317; passages: p-9afd5046753ba15b713fd067, p-de9c96586444cd9b458b747b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The text does not identify which risk analysis is meant; in context it follows arts. IX.2-2 to IX.2-6 on identifying risks that call for PPE. Where there is no Committee, the bodies that take over its tasks were not checked for this record.","LR5 improvement 2026-12-12: split from the compound record lk-5ee40a18-b906-48e5-ae22-affa9fece317, which two blind Opus initial reviews (run-lr5-opus-w4-f96d-a and -b, package lp-f96d4c24de29a62ae659d501) found bundled separate duties; this record states the art. IX.2-7 duty to involve the Committee. Quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5ee40a18-b906-48e5-ae22-affa9fece317","evidenceIds":["e1"],"note":"Atomic successor: art. IX.2-7 (Committee involvement in the risk analysis) with the art. IX.2-1 scope exclusions."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-1, Art. IX.2-7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f3123f09-40db-4803-be6c-72739041e58d

- inputSha256: `175435a4cffdae607ef5c83d4b29d75724c369ea1be89eb050ec0e6b04e5e60e`
- dependencyDigests: `{"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef": "781ecf278b461b5401b7a97e257f9af87d83ca49413330e2a1af563fe4cabc25", "lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34": "923194d66dee0861d734797b14d1b15d6c64437b8aa7958b08be4aa2043536ce"}`
- passages: wellbeing-at-work-code-2017/p-9afd5046753ba15b713fd067 (context), wellbeing-at-work-code-2017/p-24aa1117893cacca03ac5cfc (cited), wellbeing-at-work-code-2017/p-08435fca4ce01504b64dfcce (context), wellbeing-at-work-code-2017/p-2a917575c2fb90896b6f865c (context), wellbeing-at-work-code-2017/p-de9c96586444cd9b458b747b (cited), wellbeing-at-work-code-2017/p-8e2e757b33f065c5fb6b2145 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f3123f09-40db-4803-be6c-72739041e58d","kind":"obligation","title":"Codex on well-being at work art. IX.2-8: the employer may provide workers only with PPE whose design and construction meet the decrees transposing the EU directives on PPE manufacture; additions and accessories not covered by a European directive are made to the most suitable recognised rules of good workmanship; PPE put into use before 1 July 1995 that does not meet those decrees may still be provided if it meets art. IX.2-9","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24aa1117893cacca03ac5cfc","quote":"De werkgever mag uitsluitend PBM ter beschikking stellen van de werknemers die inzake ontwerp en constructie beantwoorden aan de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24aa1117893cacca03ac5cfc","quote":"waarvan de aanvullingen of de accessoires niet onderworpen zijn aan een Europese richtlijn die betrekking heeft op hun ontwerp en hun constructie, zorgt hij ervoor dat deze aanvullingen of accessoires worden vervaardigd op basis van de meest geschikte erkende regels van goed vakmanschap."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24aa1117893cacca03ac5cfc","quote":"1 juli 1995 en die niet in overstemming zijn met de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM, verder ter beschikking stellen van de werknemers, indien ze voldoen aan de eisen omschreven in artikel IX.2-9."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24aa1117893cacca03ac5cfc","quote":"De werkgever mag de PBM die in gebruik genomen zijn v"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4,"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"gewone en uniforme werkkledij die niet specifiek bedoeld is om"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM van wegvervoermiddelen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"zelfverdedigings- of afschrikkingsmateriaal;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"sportuitrusting;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer providing PPE to its workers.","evidenceIds":["e1"]},"action":{"text":"Provide workers only with PPE whose design and construction meet the decrees transposing the EU directives on the manufacture of PPE; where PPE has additions or accessories not subject to a European directive on their design and construction, ensure these are made to the most suitable recognised rules of good workmanship.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope of book IX title 2 (art. IX.2-1): PPE as defined in art. I.1-4, 27°, except (a) ordinary work clothing and uniforms not specifically meant to protect the worker's well-being, (b) PPE specific to the military, police and public-order staff, (c) PPE of road transport means, (d) sports equipment, (e) self-defence or deterrence equipment, (f) portable devices for detecting and signalling risks and nuisances.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"PPE put into use before 1 July 1995 that does not meet the transposing decrees may still be provided if it meets the requirements of art. IX.2-9 (recorded in lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34).","evidenceIds":["e4","e3"]}],"limitations":["LR5 improvement 2026-12-12: split from lk-b65ea80e-614c-4c88-9859-ec873451ccfe after two independent LR5 reviews (ATOMICITY, MAJOR); quotes re-verified against the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 12 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","PPE is provided by the employer free of charge to workers (art. IX.2-3, p-a78aa8bd2a3376ba5abc507d, read for this improvement); that rule is not part of this proposition.","The definition of PPE in art. I.1-4, 27°, was not read for this proposition.","Regulation (EU) 2016/425 now governs PPE manufacture; the article still refers to the decrees transposing the directives. How the reference maps onto the Regulation was not checked.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b65ea80e-614c-4c88-9859-ec873451ccfe","evidenceIds":["e1"],"note":"Atomic successor: the conformity rule of art. IX.2-8 with its transitional exception."},{"type":"DEPENDS_ON","target":"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef","evidenceIds":["e5"],"note":"The duty applies to PPE within the scope of book IX title 2 set by art. IX.2-1, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34","evidenceIds":["e3"],"note":"The pre-1995 transitional exception requires compliance with art. IX.2-9, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-1, Art. IX.2-8. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34

- inputSha256: `923194d66dee0861d734797b14d1b15d6c64437b8aa7958b08be4aa2043536ce`
- dependencyDigests: `{"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef": "781ecf278b461b5401b7a97e257f9af87d83ca49413330e2a1af563fe4cabc25"}`
- passages: wellbeing-at-work-code-2017/p-24aa1117893cacca03ac5cfc (context), wellbeing-at-work-code-2017/p-08435fca4ce01504b64dfcce (cited), wellbeing-at-work-code-2017/p-cc0af8b3e6ca4a313999728e (context), wellbeing-at-work-code-2017/p-2a917575c2fb90896b6f865c (context), wellbeing-at-work-code-2017/p-de9c96586444cd9b458b747b (cited), wellbeing-at-work-code-2017/p-8e2e757b33f065c5fb6b2145 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34","kind":"obligation","title":"Codex on well-being at work art. IX.2-9: every PPE must be suitable for the risks to be prevented without itself increasing risk, fit the prevailing workplace conditions, meet the worker's ergonomic, comfort and health requirements, and fit the wearer after adjustment; where several risks require several PPE worn together, they are compatible and remain effective","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"Ieder PBM moet in elk geval:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"geschikt zijn voor de te voorkomen risico's, zonder zelf een verhoogd risico in te houden;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"beantwoorden aan de heersende omstandigheden op de arbeidsplaats;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"afgestemd zijn op de vereisten met betrekking tot de ergonomie, het comfort en de gezondheid van de werknemer;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"na de nodige afstelling geschikt zijn voor de drager."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08435fca4ce01504b64dfcce","quote":"Indien de aanwezigheid van meerdere risico's het nodig maakt tegelijkertijd meerdere PBM te dragen, dan zijn deze op elkaar afgestemd en blijven zij doeltreffend voor de betrokken risico's."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4,"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"gewone en uniforme werkkledij die niet specifiek bedoeld is om"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"PBM van wegvervoermiddelen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"zelfverdedigings- of afschrikkingsmateriaal;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"sportuitrusting;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-de9c96586444cd9b458b747b","quote":"<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer providing PPE (the article states requirements every PPE must meet; read with art. IX.2-8, which makes the employer the provider).","evidenceIds":["e1"]},"action":{"text":"Ensure every PPE: (1) is suitable for the risks to be prevented without itself creating an increased risk; (2) fits the prevailing conditions at the workplace; (3) meets the requirements of ergonomics, comfort and health of the worker; (4) fits the wearer after the necessary adjustment. Where several risks require wearing several PPE at the same time, they are compatible and remain effective against the risks concerned.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Scope of book IX title 2 (art. IX.2-1): PPE as defined in art. I.1-4, 27°, except (a) ordinary work clothing and uniforms not specifically meant to protect the worker's well-being, (b) PPE specific to the military, police and public-order staff, (c) PPE of road transport means, (d) sports equipment, (e) self-defence or deterrence equipment, (f) portable devices for detecting and signalling risks and nuisances.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["LR5 improvement 2026-12-12: split from lk-b65ea80e-614c-4c88-9859-ec873451ccfe after two independent LR5 reviews (ATOMICITY, MAJOR); quotes re-verified against the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 12 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","PPE is provided by the employer free of charge to workers (art. IX.2-3, p-a78aa8bd2a3376ba5abc507d, read for this improvement); that rule is not part of this proposition.","The definition of PPE in art. I.1-4, 27°, was not read for this proposition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b65ea80e-614c-4c88-9859-ec873451ccfe","evidenceIds":["e1"],"note":"Atomic successor: the characteristics every PPE must have under art. IX.2-9."},{"type":"DEPENDS_ON","target":"lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef","evidenceIds":["e7"],"note":"The duty applies to PPE within the scope of book IX title 2 set by art. IX.2-1, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.2-1, Art. IX.2-9. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d

- inputSha256: `cbb170323ac44f4fa9ae60a0692ce0271b2ddf143acc4a17ce0276e9a6e307c1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-420c1171c6e51b8783b725d8 (cited), wellbeing-at-work-code-2017/p-d00fbcc373fc1768252c4a41 (cited), wellbeing-at-work-code-2017/p-d2a0708a07465d43696a1539 (context), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d","kind":"prohibition","title":"A worker who comes near moving work equipment, or moving parts of work equipment, that present a danger must not wear loose-hanging work clothing (Codex arts. IX.3-1 and IX.3-2 § 1, last paragraph)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"Een werknemer die in de nabijheid komt van in beweging zijnde arbeidsmiddelen of in beweging zijnde onderdelen van arbeidsmiddelen die een gevaar inhouden, mag geen loshangende werkkledij dragen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The worker who comes near moving work equipment or moving parts of work equipment that present a danger.","evidenceIds":["e1"]},"action":{"text":"Not wear loose-hanging work clothing.","evidenceIds":["e1"]},"conditions":[{"text":"Work clothing within Book IX title 3: clothing worn during normal activities that are soiling and carry no risks requiring protective clothing. Clothing meant to protect against risks, whether or not it also protects against soiling, is PPE governed by title 2 of Book IX; a uniform or standardised clothing prescribed by royal decree or a generally binding collective agreement is not work clothing unless it is also meant to keep the worker clean (art. IX.3-1).","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Art. IX.3-1, which sets the meaning of work clothing, was replaced by the royal decree of 11 June 2023, in force 1 August 2023; the archived text marks no amendment of this paragraph.","evidenceIds":["e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The text addresses the worker; whether and how the employer must enforce it is not stated in this article and is not modelled. Whether loose PPE near moving equipment is regulated elsewhere was not checked.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-2032-imp): split from the compound record lk-e27e32ef-d8a4-48d7-ad97-669173a34162, which two blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found bundled the requirements on the work clothing provided by the employer with the separate prohibition, addressed to the worker, on wearing loose work clothing near moving dangerous equipment; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e27e32ef-d8a4-48d7-ad97-669173a34162","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-01","evidenceIds":["e6","e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.3-1, Art. IX.3-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dff0b74a-1108-4865-8401-e5edad941436

- inputSha256: `69fa9deca5a6b970f2944054947dd843b9d27f21f8ae88af4b9d981222088c2f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-420c1171c6e51b8783b725d8 (cited), wellbeing-at-work-code-2017/p-d00fbcc373fc1768252c4a41 (cited), wellbeing-at-work-code-2017/p-d2a0708a07465d43696a1539 (cited), wellbeing-at-work-code-2017/p-164ac1f41e2e040aee5046e2 (context), wellbeing-at-work-code-2017/p-734670898330594a72b68665 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dff0b74a-1108-4865-8401-e5edad941436","kind":"obligation","title":"Work clothing for soiling activities (not protective clothing, which is PPE) must offer all safety, health and quality guarantees, introduce or increase no risk, suit the activity and the working conditions, take ergonomic requirements into account, fit the worker and be non-allergenic, durable, tear-resistant and suited to the season, and its outside may show only the company name, the worker's name, function marks and a barcode (Codex arts. IX.3-1 and IX.3-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"alle veiligheids-, gezondheids- en kwaliteitswaarborgen bieden;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn zodat zij zelf geen risico invoert of bestaande risico's verhoogt;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn aan de eisen voor het uitoefenen van de activiteiten door de werknemer en aan de geldende arbeidsvoorwaarden;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"rekening houden met de ergonomische eisen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"aangepast zijn aan de maten van de werknemer;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"vervaardigd zijn uit niet - allergeen materiaal, slijtvast en niet scheurbaar zijn, en aangepast aan de seizoenen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"De werkkledij mag aan de buitenkant geen opschriften vertonen, behalve, in voorkomend geval, de benaming van de onderneming, de naam van de werknemer, de merktekens van zijn functie en een \"streepjescode\"."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"(1)<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d00fbcc373fc1768252c4a41","quote":"<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"}],"actor":{"text":"The employer, which provides the work clothing (art. IX.3-3); the requirements are stated as requirements on the clothing itself.","evidenceIds":["e8"]},"action":{"text":"Ensure the work clothing offers all safety, health and quality guarantees; introduces no risk and does not increase existing risks; is adapted to the requirements of the worker's activities and the working conditions; takes ergonomic requirements into account; fits the worker; and is made of non-allergenic, wear-resistant and tear-resistant material suited to the seasons. Its outside shows no inscriptions other than, where applicable, the company name, the worker's name, the marks of the worker's function and a barcode.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Work clothing within Book IX title 3: clothing worn during normal activities that are soiling and carry no risks requiring protective clothing. Clothing meant to protect against risks, whether or not it also protects against soiling, is PPE governed by title 2 of Book IX; a uniform or standardised clothing prescribed by royal decree or a generally binding collective agreement is not work clothing unless it is also meant to keep the worker clean (art. IX.3-1).","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Art. IX.3-1 was replaced and item 2° of art. IX.3-2 § 1 amended by the royal decree of 11 June 2023, in force 1 August 2023.","evidenceIds":["e13","e12"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Negative scenario: clothing meant to protect against a risk on a site is PPE under Book IX title 2 and is not governed by this record, even if it also protects against soiling.","The worker's prohibition on loose work clothing near moving dangerous equipment (art. IX.3-2 § 1, last paragraph) is stated in lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d.","Relevance to Flie: printing a worker's name or a barcode on clothing is allowed by this text; Flie should not suggest other personal data on clothing.","LR5 improvement 2026-12-15 (Opus, run-lr5-opus-w5-2032-imp): split from the compound record lk-e27e32ef-d8a4-48d7-ad97-669173a34162, which two blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found bundled the requirements on the work clothing provided by the employer with the separate prohibition, addressed to the worker, on wearing loose work clothing near moving dangerous equipment; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e27e32ef-d8a4-48d7-ad97-669173a34162","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. IX.3-3, Art. IX.3-2, Art. IX.3-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1

- inputSha256: `d912746f03b09fffe736d90bd818bb5cfd6b66314160ab520fcbcf0d54d10359`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-152c44d500d1e55349e29c46 (context), wellbeing-at-work-code-2017/p-0d91a586090a13282ae8e79e (cited), wellbeing-at-work-code-2017/p-172152fac90cce88f534aa68 (cited), wellbeing-at-work-code-2017/p-9e961403f7e787b53f217d27 (cited), wellbeing-at-work-code-2017/p-138f255c3229d9e166c74051 (context), wellbeing-at-work-code-2017/p-476c2d6ec445aaf6bd3e89f2 (cited), wellbeing-at-work-code-2017/p-800b47ac00067f7b1fef7d2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1","kind":"threshold","title":"Annex I.4-5 sets periodic health assessment frequencies, among them: safety and heightened-vigilance functions every 24 months with interim acts at X + 12 months (the physician may set 12 months from age 50); chemical agents of annex VI.1-4 (poisoning, skin, inhalation) and other chemical agents every 24 months; carcinogenic, mutagenic, reprotoxic and endocrine-disrupting agents including asbestos every 12 months; daily noise of at least 87, 85 and 80 dB(A) every 12, 36 and 60 months; vibration, cold, heat, habitual outdoor work, artificial optical radiation, metal or glass micro-trauma and psychosocial risks every 24 months; manual handling and ergonomic load every 36 months under age 45 and 24 months from 45; the physician may set a higher frequency (Codex annex I.4-5)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"Een periodieke gezondheidsbeoordeling die uitsluitend door de preventieadviseur-arbeidsarts mag gebeuren"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"de frequentie hiervan wordt vastgelegd per risico in onderstaande tabel."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"Veiligheidsfunctie 24 maanden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"PAAA kan in functie van individuele kenmerken en arbeidsomstandigheden een frequentie van 12 maanden vastleggen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"Functie met verhoogde waakzaamheid 24 maanden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"inclusief asbest]1 12 maanden"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Gemiddelde dagelijkse blootstelling ≥ 87dB(A) of piekgeluidsdruk van 140 dB 12 maanden Passend audiogram"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Gemiddelde dagelijkse blootstelling ≥ 85 dB(A) of piekgeluidsdruk van 137 dB 36 maanden Passend audiogram"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Gemiddelde dagelijkse blootstelling≥ 80 dB(A) of piekgeluidsdruk van 135 dB 60 maanden Passend audiogram"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan trillingen overeenkomstig artikel V.3-3 en V.3-4 24 maanden"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Werknemers die gewoonlijk buiten tewerkgesteld worden 24 maanden"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"een hogere frequentie van periodieke gezondheidsbeoordelingen en/of aanvullende medische handelingen vastleggen voor specifieke situaties"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan koude wanneer de temperatuur lager is dan 8"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan warmte volgens de actiewaarden bedoeld in artikel V.1-3,"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan agentia die vergiftigingen kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"X + 3/6/9/12 maanden zoals bepaald in bijlage VI.1-4"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan agentia die huidziekten kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan agentia die door inademing ziekten kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"X+ 6/12 maanden zoals bepaald in bijlage VI.1-4"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"X + 3/6/9 maanden zoals bepaald in bijlage VI.1-4"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan andere dan hierboven vermelde chemische agentia, bedoeld in art. VI.1-37 24 maanden"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling vanaf 30 dagen aan infratonen of ultratonen 60 maanden"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0d91a586090a13282ae8e79e","quote":"Functie met verhoogde waakzaamheid 24 maanden. Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... X + 12 maanden"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Blootstelling aan trillingen overeenkomstig artikel V.3-3 en V.3-4 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"Werknemers die gewoonlijk buiten tewerkgesteld worden 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden"},{"id":"e26","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"Kunstmatige optische straling 24 maanden"},{"id":"e27","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"Mikrotrauma door deeltjes metaal of glas, glaswol, dierenhuiden, haarfragmenten 24 maanden"},{"id":"e28","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"1.Manueel hanteren van lasten"},{"id":"e29","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"WN < 45 jaar 36 maanden / / /"},{"id":"e30","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"WN ≥ 45 jaar 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden"},{"id":"e31","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"Blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempo-gebonden werk"},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e961403f7e787b53f217d27","quote":"te wijten aan de verhoogde blootstelling aan psychosociale risico's op het werk 24 maanden"},{"id":"e33","sourceId":"wellbeing-at-work-code-2017","passageId":"p-172152fac90cce88f534aa68","quote":"met hormoonontregelende eigenschappen, inclusief asbest]1 12 maanden"},{"id":"e34","sourceId":"wellbeing-at-work-code-2017","passageId":"p-476c2d6ec445aaf6bd3e89f2","quote":"<Ingevoegd bij KB 2019-05-14/07, art. 12, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Employer whose workers are under periodic health surveillance; the occupational physician (PAAA).","evidenceIds":["e1"]},"action":{"text":"Periodic health assessments are carried out only by the occupational physician at the frequency set per risk in the annex table, with the minimum additional medical acts listed there.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The occupational physician may set a higher frequency for specific situations (risk groups, changes of post, incidents or accidents, exceeded action values).","evidenceIds":["e12"]}],"quantities":[{"text":"Safety function and heightened-vigilance function: 24 months, with interim additional acts at X + 12 months; for workers aged 50 or more the physician may set 12 months.","evidenceIds":["e3","e4","e5","e23"]},{"text":"Chemical agents that can cause poisoning (annex VI.1-4): 24 months, interim acts at X + 3/6/9/12 months as set in annex VI.1-4; agents that can cause skin diseases (annex VI.1-4): 24 months; agents that can cause diseases by inhalation (annex VI.1-4): 24 months, interim acts at X + 6/12 months as set in annex VI.1-4; other chemical agents (art. VI.1-37): 24 months.","evidenceIds":["e15","e16","e17","e18","e19","e21"]},{"text":"Carcinogenic, mutagenic and reprotoxic agents and endocrine disruptors, including asbestos: 12 months, interim acts at X + 3/6/9 months as set in annex VI.1-4.","evidenceIds":["e6","e33","e20"]},{"text":"Noise: average daily exposure of at least 87 dB(A) or peak 140 dB every 12 months; at least 85 dB(A) or peak 137 dB every 36 months; at least 80 dB(A) or peak 135 dB every 60 months, each with an audiogram; infrasound or ultrasound exposure from 30 days: 60 months.","evidenceIds":["e7","e8","e9","e22"]},{"text":"Vibration (arts. V.3-3 and V.3-4), cold below 8 degrees C, heat above the action values, and workers habitually employed outdoors: 24 months, with interim additional acts at X + 12 months for vibration and outdoor work.","evidenceIds":["e10","e11","e13","e14","e24","e25"]},{"text":"Artificial optical radiation: 24 months; micro-trauma from metal or glass particles, glass wool, animal skins or hair fragments: 24 months; identifiable health risk from increased exposure to psychosocial risks: 24 months.","evidenceIds":["e26","e27","e32"]},{"text":"Manual handling of loads, and ergonomic load or load linked to heavy, monotonous or paced work: workers under 45, 36 months; workers aged 45 or more, 24 months with interim acts at X + 12 months.","evidenceIds":["e28","e29","e30","e31"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-0d91a586090a13282ae8e79e, p-172152fac90cce88f534aa68, p-9e961403f7e787b53f217d27.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The record is a selection of rows relevant to construction from the three passages cited. Not recorded: ionising radiation (classes I to III), night and shift work, the remaining rows of passage p-9e961403f7e787b53f217d27 and the rows after it (for example biological agents), and the interim-act content and frequencies for the cold and heat rows (their quotes stop before a replacement character). Per the Justel notes at the end of the annex (p-138f255c3229d9e166c74051 and the following passage, read in the second-opinion review), annex I.4-5 was inserted by the royal decree of 14 May 2019 (in force 21 June 2019) and the bracketed rows on carcinogenic, mutagenic and reprotoxic agents were changed by the royal decree of 16 November 2023 (in force 14 December 2023); these notes are annotations, not rule text. For the cold and heat rows the quotes stop before a replacement character, so the \"24 maanden\" of those two rows is read from the passage but not inside the quote. Existing proposition lk-000ce0a7-da59-44f1-bef6-44afa214abb7 covers arts. I.4-32 and I.4-33 (highest frequency for several risks); this one adds the annex values. Flie should let the company enter each worker's next due date from the physician's schedule rather than compute it.","LR5 improvement 2026-12-12: after two blind Opus initial reviews (run-lr5-opus-w4-57b4-a and -b), corrected the limitation that said the chemical-agent rows were outside the passages read (they are in p-172152fac90cce88f534aa68), added the chemical-agent, infrasound, optical-radiation, micro-trauma, psychosocial, manual-handling and ergonomic-load rows (with the age 45 split) and the interim X + 12 months acts for safety and vigilance functions, vibration and outdoor work, named endocrine disruptors in the title, and stated that the record is a selection.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e34"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NI.4-5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f

- inputSha256: `47a083dd0e5be97b4f263db307ef5d1e1727ad4122f8a3e945bb8e2094f4f888`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-e8b754d48c2aa852b8571177 (context), wellbeing-at-work-code-2017/p-590d811bb7f959bea4015f85 (cited), wellbeing-at-work-code-2017/p-d4c4dcb1394b6e86249d2113 (cited), wellbeing-at-work-code-2017/p-5de9fe4d88a0d065c5d71d32 (cited), wellbeing-at-work-code-2017/p-0792e1ebd0bf8b133f3d053e (cited), wellbeing-at-work-code-2017/p-095414f025812e544cda3f0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f","kind":"obligation","title":"The report of an expert investigating a serious work accident follows the methodology of annex I.6-4: victim identification data appear only in rubric III and nowhere else in the report, causes are classified as primary, secondary and tertiary, the expert keeps to the facts and may not use the analysis to designate culprits, recommendations are split into material and organisational measures in the prevention hierarchy with a cost estimate, and the report may not be disclosed beyond the recipients named by the Welfare Act (Codex annex I.6-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d4c4dcb1394b6e86249d2113","quote":"de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-590d811bb7f959bea4015f85","quote":"hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"in de volgorde van de hi"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5de9fe4d88a0d065c5d71d32","quote":"rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0792e1ebd0bf8b133f3d053e","quote":"<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"The expert who drafts the report on a serious work accident referred to in art. I.6-10 (an external expert registered with the general directorate TWW).","evidenceIds":["e1","e11"]},"action":{"text":"Fill in the report following annex I.6-4: identify victims only in rubric III; describe the accident place (preferably with photos and a sketch); check for earlier similar accidents or incidents; list primary, secondary and tertiary causes; stick to facts without designating culprits; give material and organisational recommendations in the order of the prevention hierarchy of art. I.2-7, with an order-of-magnitude cost estimate; do not disclose the report to third parties other than those named in art. 94quater, 3° of the Welfare Act.","evidenceIds":["e2","e3","e4","e5","e6","e12","e13","e7","e8","e9"]},"timing":[{"text":"The annex heading was replaced by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e10"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-590d811bb7f959bea4015f85, p-d4c4dcb1394b6e86249d2113, p-5de9fe4d88a0d065c5d71d32, p-0792e1ebd0bf8b133f3d053e.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Welfare Act arts. 94ter to 94quinquies were not read; arts. I.6-9 and I.6-10 were read in the second-opinion review (the inspector appoints the expert from a list; the expert investigates and reports following annex I.6-4); who must call in an expert and when was not established here. Existing proposition lk-6d62c761-8987-439a-b6eb-4a9cfdd507a2 covers the duty to report and investigate serious accidents. For Flie: an incident record should keep the victim's identity apart from the cause analysis and photos, matching this design.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NI.6-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31

- inputSha256: `a5e2e88d86dc5d4518fb1d984bf10da560c7146bb2231118ed718098340f831f`
- dependencyDigests: `{"lk-51872c98-8b8b-46a9-9c52-7069f811f4d7": "f8020904abffa00bf1f0acf1aa523cdf6df2dc726c173a5668623d324c5823dd"}`
- passages: wellbeing-at-work-code-2017/p-15db2b915912afec182e4de0 (context), wellbeing-at-work-code-2017/p-a0dbedf713bfc60f880283a6 (cited), wellbeing-at-work-code-2017/p-85e8b506bc912ad98520a083 (cited), wellbeing-at-work-code-2017/p-4159bcd85783cf64eb1cbfc6 (cited), wellbeing-at-work-code-2017/p-ce88b6173587764d8cba9e3f (context), wellbeing-at-work-code-2017/p-e752788d2b1b42b4c9b44620 (context), wellbeing-at-work-code-2017/p-9e4c19e5733ef047dccdbf49 (cited), wellbeing-at-work-code-2017/p-598c73bea55d29eda00e9247 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31","kind":"obligation","title":"Where the product-directive rules do not or only partly apply (art. IV.2-12), work equipment made available to workers must meet annex IV.2-2 points 3.1 to 3.4, 3.8, 3.14 and 3.15: safety controls clearly visible, outside danger zones and safe; starting, restarting and major changes of operation only by deliberate action (except where without risk or in a normal automatic cycle); a control to stop it completely and safely, stop overriding start and drive power cut on standstill; emergency stops where needed; sturdy guards against moving parts that cannot easily be bypassed; isolation from every energy source; and the necessary warnings (Codex annex IV.2-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"De bedieningssystemen van een arbeidsmiddel die van invloed zijn op de veiligheid, moeten duidelijk zichtbaar en herkenbaar zijn"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"Het in werking stellen van een arbeidsmiddel mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningssysteem."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"Elk arbeidsmiddel moet voorzien zijn van een bedieningssysteem waarmee het op veilige wijze binnen de kortst mogelijke tijd volledig kan worden stopgezet."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"De stopopdracht aan het arbeidsmiddel moet voorrang hebben op startopdrachten."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"moet een arbeidsmiddel voorzien zijn van een noodstopinrichting."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"mogen niet op eenvoudige wijze omzeild of buiten werking kunnen worden gesteld;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4159bcd85783cf64eb1cbfc6","quote":"Elk arbeidsmiddel moet voorzien zijn van duidelijk identificeerbare inrichtingen waarmee het van elk van zijn krachtbronnen kan worden losgekoppeld."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4159bcd85783cf64eb1cbfc6","quote":"Arbeidsmiddelen moeten voorzien zijn van de waarschuwingen en signaliseringen die noodzakelijk zijn voor de veiligheid van de werknemers."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"vergen niet noodzakelijkerwijs dezelfde maatregelen als de essenti"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"De bedieningssystemen dienen zich buiten de gevaarlijke zones te bevinden, behalve zo nodig in bepaalde gevallen, en zodanig te zijn geplaatst dat de bediening geen extra gevaren met zich brengt."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"moeten stevig zijn uitgevoerd;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"zijn van toepassing met inachtneming van de voorschriften van artikel IV.2-12 en wanneer het overeenkomstig gevaar voor het betrokken arbeidsmiddel bestaat."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"Indien dit nodig is met het oog op de gevaren van het arbeidsmiddel en de normale uitschakeltijd"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"moeten zij uitgerust zijn met schermen of inrichtingen waarmee de toegang tot de gevaarlijke zones wordt verhinderd of de bewegingen van gevaarlijke delen worden stilgezet voordat de gevaarlijke zones worden bereikt."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e4c19e5733ef047dccdbf49","quote":"moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting, voldoen aan de bepalingen van de besluiten genomen in uitvoering van de communautaire richtlijnen die op deze arbeidsmiddelen van toepassing zijn."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e4c19e5733ef047dccdbf49","quote":"Voor zover de bepalingen bedoeld in het eerste lid niet of slechts ten dele van toepassing zijn moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting voldoen aan de algemene minimumvoorschriften bedoeld in de bijlage IV.2-2"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"behalve indien dit opnieuw inwerking stellen of deze wijziging geen risico voor de blootgestelde werknemers inhoudt."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"Het opnieuw in werking stellen of wijzigen van de werking in het kader van het normale programma van een automatische cyclus valt niet onder dit voorschrift."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"voor het opnieuw in werking stellen na stilstand, ongeacht de oorzaak daarvan;"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"voor het bewerkstelligen van een belangrijke wijziging in de werking"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-85e8b506bc912ad98520a083","quote":"Wanneer het arbeidsmiddel of gevaarlijke onderdelen ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijfmechanismen onderbroken zijn."},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer making work equipment available to workers in the undertaking or establishment.","evidenceIds":["e1","e15"]},"action":{"text":"Ensure work equipment has clearly visible safety controls placed outside the danger zones (except where necessary in certain cases) (3.1); can be started, restarted after a standstill or have its operation changed significantly only by a deliberate action on a control intended for that purpose (3.2); can be stopped completely and safely, with stop overriding start and the power supply to the drive cut once the equipment or its dangerous parts have stopped (3.3); has an emergency stop where its dangers and normal stopping time require it (3.4); where moving parts create a risk of mechanical contact, has guards or devices that are sturdy and cannot easily be bypassed (3.8); can be isolated from each energy source (3.14); carries the necessary warnings and signs (3.15).","evidenceIds":["e1","e10","e2","e19","e20","e3","e4","e21","e13","e5","e14","e11","e6","e7","e8"]},"conditions":[{"text":"Art. IV.2-12: work equipment made available to workers must first comply with the decrees implementing the EU directives applicable to it; only to the extent those do not apply or apply only partly must it meet the general minimum requirements of annex IV.2-2 (together with the applicable ARAB provisions and the specific requirements of book IV title 3 chapter I and title 4 chapter I).","evidenceIds":["e15","e16","e12"]},{"text":"The requirements apply only where the corresponding danger exists for the equipment concerned; for equipment already in use they do not necessarily require the same measures as the essential requirements for new equipment.","evidenceIds":["e12","e9"]}],"exceptions":[{"text":"Point 3.2 does not require a deliberate action for restarting or changing the operation where this involves no risk for exposed workers, nor for restarting or changes within the normal programme of an automatic cycle.","evidenceIds":["e17","e18"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521. Passages cited: p-a0dbedf713bfc60f880283a6, p-85e8b506bc912ad98520a083, p-4159bcd85783cf64eb1cbfc6, p-9e4c19e5733ef047dccdbf49 (art. IV.2-12).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","This record covers points 3.1 to 3.4, 3.8, 3.14 and 3.15 only, and not every sentence of them (for example the further detail of 3.1 on checking the danger zone and warning signals before start-up, the reach of stop controls in 3.3 and the other guard requirements in 3.8). Not covered here: 3.5 to 3.7 (falling or ejected objects, extraction of gas, vapour, dust and liquids, stabilisation, bursting or breaking parts), 3.9 and 3.10 (lighting, hot or cold parts), 3.11 (warning and alarm signals under book III title 6), 3.16 to 3.19 (safe access, fire, explosion, electricity). Points 3.12 (no use for unsuitable operations) and 3.13 (maintenance when switched off, prohibitions on cleaning, repairing, tightening or lubricating moving dangerous parts, maintenance logs) are record lk-a9d699c7-5309-4d6e-baf7-6425cb7fee68. Art. IV.2-12 is record lk-51872c98-8b8b-46a9-9c52-7069f811f4d7. No Flie behaviour follows directly; listed for completeness of the safety topic.","LR5 improvement 2026-12-12: after two blind Opus initial reviews (run-lr5-opus-w4-57b4-a and -b), stated the subsidiary scope of art. IV.2-12 as a condition with its own evidence and a DEPENDS_ON edge, narrowed the title from 'points 3.1 to 3.19' to the points actually covered, added the 3.2 restart and change-of-operation scope and its exceptions and the 3.3 drive power cut, and listed the points not covered.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-51872c98-8b8b-46a9-9c52-7069f811f4d7","evidenceIds":["e12","e16"],"note":"The annex applies with art. IV.2-12, which makes it subsidiary to the product-directive rules applicable to the equipment."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e22"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. NIV.2-2, Art. IV.2-12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-42f4a2af-009f-456c-91d1-776784daf316

- inputSha256: `26d7cd5e69efc2816d55ac5e06cafe9d0f1d0df4a77df1f3e412386eb24946b9`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0db78344cd48d482675443d2 (cited), wellbeing-at-work-code-2017/p-c857e00fa159099fc8fd3f76 (cited), wellbeing-at-work-code-2017/p-761901da3a1c14aeaa894a12 (context), wellbeing-at-work-code-2017/p-61cad3bafa3d1ba8567073ef (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42f4a2af-009f-456c-91d1-776784daf316","kind":"obligation","title":"Where workers are exposed to a fall of more than 2 m, work and walkways are fitted with collective protection: guardrails with intermediate rail and toe board, solid or mesh panels or equivalent, interrupted only at ladder access; the top rail at 1 to 1.2 m, intermediate rail at 40 to 50 cm, toe boards at least 15 cm, panels at least 1 m (70 cm allowed for walls or sills meeting set sizes); dangerous inaccessible zones are signed and physically closed off; and when protection must be removed for special work, effective substitute measures are taken (Codex annex IX.1-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Wanneer de werknemers blootgesteld zijn aan een val van meer dan 2 m, dan zijn de werk- en loopvlakken met volgende CBM uitgerust:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij leuningen met tussenleuning en kantlijst die aan de vloer aansluit;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Deze CBM mogen enkel worden onderbroken op de toegangsplaats tot een ladder."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De bovenlat van een leuning bevindt zich op 1 m tot 1,2 m hoogte boven de werk- of loopvlakken."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Tussen de bovenlat en de kantlijst is een tussenleuning aangebracht tussen 40 tot 50 cm boven het werk- of loopvlak gelegen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De kantlijsten zijn ten minste 15 cm hoog."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De volle of uit traliewerk bestaande panelen zijn ten minste 1 m hoog"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"De hoogte van de beveiliging boven het werk- of loopvlak mag tot 70 cm worden verlaagd als ze bestaat:"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"uit een muur waarvan de som van de hoogte en de dikte gelijk is aan of groter is dan 1,3 m;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"worden doeltreffende vervangende veiligheidsmaatregelen getroffen"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"worden deze plaatsen aangeduid door waarschuwingsborden voor gevaar"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"uit een bank van een vensteropening indien de breedte van de opening kleiner is dan of gelijk aan 2 m."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0db78344cd48d482675443d2","quote":"arbeidsmiddelen voor tijdelijke werkzaamheden op hoogte, inzonderheid artikel IV.5-2,"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij volle of uit traliewerk bestaande panelen;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"hetzij elke andere inrichting die een gelijkwaardige beveiliging biedt."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"elementen behoorlijk afgebakend."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Indien deze elementen niet op een afstand van ten minste 1,5 m van de lege ruimte gelegen zijn, dan voldoen ze aan de vereisten gesteld voor de beveiligingselementen bedoeld in de punten 2 en 3."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c857e00fa159099fc8fd3f76","quote":"Als het uitvoeren van een speciaal werk het tijdelijk wegnemen van een beveiligingselement tegen het vallen noodzakelijk maakt"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers are exposed to a fall of more than 2 m (construction sites included).","evidenceIds":["e1"]},"action":{"text":"Equip work and walking surfaces with collective protective equipment: guardrails with intermediate rail and toe board, solid or mesh panels, or equivalent protection, interrupted only at ladder access; mark inaccessible dangerous parts of the site with warning signs and close them off physically; when a protection must be removed temporarily for special work, take effective substitute measures.","evidenceIds":["e1","e2","e3","e10","e11","e13","e14","e15","e16","e18"]},"quantities":[{"text":"Fall height trigger: more than 2 m. Top rail 1 to 1.2 m; intermediate rail 40 to 50 cm; toe board at least 15 cm; panels at least 1 m.","evidenceIds":["e1","e4","e5","e6","e7"]},{"text":"Height may be reduced to 70 cm for a wall whose height plus thickness is at least 1.3 m, or a window sill where the opening is at most 2 m wide.","evidenceIds":["e8","e9","e12"]},{"text":"Where the physical elements closing off an inaccessible dangerous part of the site stand less than 1.5 m from the void, they must meet the requirements for guardrails and panels (points 2 and 3).","evidenceIds":["e17"]}],"limitations":["Research package rq-1e88a7abf6950588e39767938dad83ec. Passages cited: p-0db78344cd48d482675443d2, p-c857e00fa159099fc8fd3f76.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Annex IX.1-1 (p-0db78344cd48d482675443d2) only lists the Codex provisions whose risk analysis drives collective measures (electrical installations, temporary work at height, hyperbaric work, chemical, carcinogenic, asbestos and biological agents); it adds no separate rule and is cited for context. Book IV title 5 (art. IV.5-2) and the royal decree of 25 January 2001 annex IV were not compared with this annex here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e19"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. NIX.1-2, Art. NIX.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5e887ed5-5596-4e35-bc51-80d42f362411

- inputSha256: `a683642e8181fc88e7a7eb39cd6efc4a26fe5bfb6e81e0f37b276bbbc9073ac4`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (context), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e887ed5-5596-4e35-bc51-80d42f362411","kind":"obligation","title":"An employer who wants to show that its workers are not exposed to chemical-agent concentrations above the limit value must use the upper limit of the confidence interval (measurement uncertainty added to the result) (Code annex VI.1-1, part D)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"De werkgever die wil aantonen dat hij zijn werknemers niet blootstelt aan concentraties boven de grenswaarde, moet de bovenste grens van het betrouwbaarheidsinterval (meetonzekerheid opgeteld bij het meetresultaat) gebruiken."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"het meetresultaat en de vergelijking van de blootstelling met de grenswaarde, met een uitspraak over de meetonzekerheid, uitgedrukt onder de vorm van een betrouwbaarheidsinterval."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"}],"actor":{"text":"The employer who wants to show that he does not expose his workers to concentrations above the limit value.","evidenceIds":["e1"]},"action":{"text":"Use the upper limit of the confidence interval of the measurement result (the measurement uncertainty added to the result) when comparing it with the limit value.","evidenceIds":["e1"]},"conditions":[{"text":"Only where the employer wants to show that the workers are not exposed above the limit value.","evidenceIds":["e1"]},{"text":"The confidence interval is the expression of measurement uncertainty that the measurement report gives with the result (part D, item 10).","evidenceIds":["e2"]}],"timing":[{"text":"According to the Justel amendment note (an annotation, not rule text), annex VI.1-1 in this wording comes from art. 2 of the royal decree of 25 May 2026, in force 13 June 2026; whether that decree inserted or replaced the annex is not shown.","evidenceIds":["e3"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passage cited: p-61ba61891c816dffa450336c.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The sentence stands in part D between items 10 and 11 of the report content; it is recorded separately because it states a rule of proof for the employer rather than a content item.","How the confidence interval is to be computed is not stated in the annex (NBN EN 482 and NBN EN 689 are listed in part B); not researched here.","LR5 improvement 2026-12-12: split from the compound record lk-4708d252-dc6d-4d32-8617-fff3523b0bef, which a blind final review (run-lr5-opus-w3-finF7-b) found joined part B (choice of measurement method), part D (content of the measurement report) and two confidence-limit rules, one of which binds the supervising official rather than the employer; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4708d252-dc6d-4d32-8617-fff3523b0bef","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived passage of annex VI.1-1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-83561780-a7ff-4453-a428-c96247d069ff

- inputSha256: `a7b5f80fab46525f21e56066124f9cb116f91f2acbe9fbf3be3ec7e95b8df6b1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-d557f8372962c513911f7e82 (context), wellbeing-at-work-code-2017/p-461162a8f360ff127ab22a54 (cited), wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (cited), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context), wellbeing-at-work-code-2017/p-2279e403a9e7a055543df986 (context), wellbeing-at-work-code-2017/p-0ccc508d59411d40ac3c8ec4 (cited), wellbeing-at-work-code-2017/p-16157e435ada219dd264b671 (cited), wellbeing-at-work-code-2017/p-bc0c14ff4db2125512c85eed (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83561780-a7ff-4453-a428-c96247d069ff","kind":"obligation","title":"Workplace measurements of chemical agents preferably use, in this order, reference methods, standardised methods, methods published by occupational-hygiene bodies and in-house validated methods, and use the listed European standards in so far as they are relevant (Code annex VI.1-1, part B)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"Bij het uitvoeren van de metingen wordt bij voorkeur, in de volgorde, gebruik gemaakt van:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"referentiemethoden: dit zijn methoden waarvan het gebruik door een reglementering wordt voorgeschreven;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"genormaliseerde methoden: dit zijn methoden die door de nationale of internationale normalisatie-instituten of instellingen worden gepubliceerd;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"methoden gepubliceerd door in de arbeidshygi"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"in huis gevalideerde methoden: dit zijn methoden die geheel of gedeeltelijk zelf ontworpen of aangepast zijn en waarvoor aangetoond is dat zij voldoen aan voor de gebruikte techniek relevante eisen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-461162a8f360ff127ab22a54","quote":"Voor zover ze relevant zijn voor de te verrichten metingen of analyses, wordt gebruik gemaakt van de volgende Europese normen:"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ccc508d59411d40ac3c8ec4","quote":"De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16157e435ada219dd264b671","quote":"Bij de keuze van een meetmethode worden de technische regels bedoeld in bijlage VI.1-1, B, 1 nageleefd."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"NBN EN 45544-1 tot en met NBN EN 45544-4 Directe meting met elektrische apparatuur"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Not named: part B is worded impersonally ('wordt ... gebruik gemaakt'). Reading: whoever carries out workplace measurements of chemical agents, for the employer who has them done.","evidenceIds":["e1"]},"action":{"text":"When carrying out the measurements, preferably use, in this order: (1) reference methods (whose use a regulation prescribes); (2) standardised methods published by national or international standardisation institutes or bodies; (3) methods published by bodies specialised in occupational hygiene; (4) in-house validated methods (wholly or partly self-designed or adapted, shown to meet the requirements relevant to the technique). In so far as they are relevant to the measurements or analyses, use the listed European standards (NBN EN 481, NBN EN 13205-1 to -6, NBN EN 482, NBN EN 689, NBN EN ISO 23320, NBN EN ISO 22065, NBN EN ISO 17621, NBN EN ISO 13137, NBN EN 1540, NBN EN 45544-1 to -4).","evidenceIds":["e1","e2","e3","e4","e5","e6","e10"]},"conditions":[{"text":"Applies to measurements carried out in the assessment of exposure to chemical agents at work: art. VI.1-49 makes those measurements meet arts. VI.1-50 to VI.1-58, and art. VI.1-50 requires the technical rules of 'bijlage VI.1-1, B, 1' to be followed when choosing a measurement method.","evidenceIds":["e8","e9","e1"]}],"timing":[{"text":"According to the Justel amendment note (an annotation, not rule text), annex VI.1-1 in this wording comes from art. 2 of the royal decree of 25 May 2026, in force 13 June 2026; whether that decree inserted or replaced the annex is not shown.","evidenceIds":["e7"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passage cited: p-461162a8f360ff127ab22a54.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","'Bij voorkeur' (preferably): the order is a preference, not an absolute requirement; when a lower-ranked method may be used is not stated.","The standards list is quoted from the archived table; the extraction does not show the table's layout, so the numbers in the action are read from the flattened text.","Parts A (limit-value table), C (use of pumps) and D (measurement report) of annex VI.1-1 are not covered by this record.","LR5 improvement 2026-12-12: split from the compound record lk-4708d252-dc6d-4d32-8617-fff3523b0bef, which a blind final review (run-lr5-opus-w3-finF7-b) found joined part B (choice of measurement method), part D (content of the measurement report) and two confidence-limit rules, one of which binds the supervising official rather than the employer; this record states one of them. The original keeps its text and history.","LR5 improvement 2026-12-12: based the scope condition on arts. VI.1-49 (p-0ccc508d59411d40ac3c8ec4) and VI.1-50 (p-16157e435ada219dd264b671) instead of the annex heading, extended e5 to the validation clause and cited the NBN EN 45544 entry from p-86aed881f92d52ad031b329a, as two blind Opus final reviews (run-lr5-opus-w3-fin2G2-a and -b) proposed. Art. VI.1-50 refers to 'B, 1', but part B of the archived annex is not divided into numbered sections (its items 1 to 4 are the ranked methods), so the exact reach of the reference is unclear; this record reads it as covering part B.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4708d252-dc6d-4d32-8617-fff3523b0bef","evidenceIds":["e1","e2","e6"],"note":"Atomic successor of the compound original, from the same archived passage of annex VI.1-1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e11","e12"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-1, Art. VI.1-49, Art. VI.1-50. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-928310d7-1e24-4c94-8106-ab62471439a8

- inputSha256: `6aae7c2a2d09e1cf7a0c2167a3fd8fba971da6b9a6f8af7e9cddc5da5814552f`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-461162a8f360ff127ab22a54 (context), wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (cited), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context), wellbeing-at-work-code-2017/p-780769b1e5d947c074a3d446 (context), wellbeing-at-work-code-2017/p-a2e09c14d418589d63bead2d (cited), wellbeing-at-work-code-2017/p-7e5e3f75c83ccee2a4f92def (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-928310d7-1e24-4c94-8106-ab62471439a8","kind":"obligation","title":"A report of workplace measurements of chemical agents contains the method principle, the sampler's name and qualification, date and start and end time, the sampled worker's function and activity or the sampling location, a justification where stationary sampling stands for personal exposure, the conditions, the equipment, the analysis report, the result compared with the limit value with its uncertainty as a confidence interval and any further data needed to interpret it (Code annex VI.1-1, part D)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"Het meetverslag bevat:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"een bondige beschrijving van het principe van de methode, met eventueel een verwijzing naar de procedure;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"de naam en de kwalificatie van de persoon die de monsters heeft genomen en aan het laboratorium heeft toevertrouwd;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"de datum, en het begin- en eindtijdstip van de monsterneming;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"in het geval van een persoonlijke monsterneming, de functie van de bemonsterde werknemer en zijn activiteit tijdens de monsterneming;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-86aed881f92d52ad031b329a","quote":"in het geval van stationaire monsterneming, de plaats van monsterneming;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"indien meetresultaten van een stationaire monsterneming worden gebruikt voor het bepalen van de persoonlijke blootstelling, een verantwoording voor het niet gebruiken van een persoonlijke monsterneming;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"een beschrijving van de omstandigheden waarin de monsterneming is verricht;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"een bondige beschrijving van de monsternemingsapparatuur;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"het beproevingsverslag van de monsteranalyse met vermelding van de gebruikte methode;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"het meetresultaat en de vergelijking van de blootstelling met de grenswaarde, met een uitspraak over de meetonzekerheid, uitgedrukt onder de vorm van een betrouwbaarheidsinterval."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"eventueel alle bijkomende gegevens die nodig zijn voor een correcte interpretatie van de resultaten."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"De werkgever stelt een verslag op over de metingen die tot doel hebben de blootstelling te vergelijken met de grenswaarde."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"Het verslag bevat onder meer de elementen opgenomen in bijlage VI.1-1, D."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"De inhoud van het verslag over de meting moet voldoen aan de eisen van de gebruikte metingsmethode en van de norm NBN EN 689."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"Wanneer voor de metingen een beroep wordt gedaan op een erkend laboratorium, maakt het verslag van het laboratorium integraal deel uit van het verslag van de werkgever."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"Ingeval de analyse wordt uitbesteed draagt het externe laboratorium de verantwoordelijkheid voor het verslag van de analyse."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2e09c14d418589d63bead2d","quote":"De werkgever draagt de verantwoordelijkheid voor het volledige verslag van de meting, tenzij hij de meting heeft uitbesteed aan een erkend laboratorium."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer, who draws up the report on measurements meant to compare exposure with the limit value (art. VI.1-57). Where an approved laboratory is used for the measurements, its report forms an integral part of the employer's report; where the analysis is outsourced, the external laboratory is responsible for the analysis report; the employer is responsible for the complete measurement report unless he outsourced the measurement to an approved laboratory.","evidenceIds":["e14","e17","e18","e19"]},"action":{"text":"Make the measurement report contain at least ('onder meer', art. VI.1-57) the following, with a content that also meets the requirements of the measurement method used and of NBN EN 689: (1) a brief description of the principle of the method, with if need be a reference to the procedure; (2) the name and qualification of the person who took the samples and entrusted them to the laboratory; (3) the date and the start and end time of sampling; (4) for personal sampling, the function of the sampled worker and his activity during sampling; (5) for stationary sampling, the place of sampling; (6) where stationary sampling results are used to determine personal exposure, a justification for not using personal sampling; (7) a description of the conditions of sampling; (8) a brief description of the sampling equipment; (9) the test report of the sample analysis stating the method used; (10) the result and the comparison of the exposure with the limit value, with a statement of the measurement uncertainty expressed as a confidence interval; (11) where applicable, any further data needed for a correct interpretation of the results.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e15","e16"]},"conditions":[{"text":"Applies to the report on measurements meant to compare exposure with the limit value (art. VI.1-57).","evidenceIds":["e14"]}],"timing":[{"text":"According to the Justel amendment note (an annotation, not rule text), annex VI.1-1 in this wording comes from art. 2 of the royal decree of 25 May 2026, in force 13 June 2026; whether that decree inserted or replaced the annex is not shown.","evidenceIds":["e13"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passages cited: p-86aed881f92d52ad031b329a, p-61ba61891c816dffa450336c.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Item 10 is followed in the text by two sentences on which confidence limit the employer and the supervising official use; they are separate records split from the same original.","Parts A (limit-value table), B (choice of method) and C (use of pumps) of annex VI.1-1 are not covered by this record. How long the report must be kept was not researched here.","LR5 improvement 2026-12-12: split from the compound record lk-4708d252-dc6d-4d32-8617-fff3523b0bef, which a blind final review (run-lr5-opus-w3-finF7-b) found joined part B (choice of measurement method), part D (content of the measurement report) and two confidence-limit rules, one of which binds the supervising official rather than the employer; this record states one of them. The original keeps its text and history.","LR5 improvement 2026-12-12: stated the actor, the minimum character of the part D list ('onder meer') and the NBN EN 689 requirement from art. VI.1-57 (p-a2e09c14d418589d63bead2d), as two blind Opus final reviews (run-lr5-opus-w3-fin2G2-a and -b) proposed. The rule of art. VI.1-57 on a reference limit value for an agent without one is not covered by this record.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4708d252-dc6d-4d32-8617-fff3523b0bef","evidenceIds":["e1","e11","e12"],"note":"Atomic successor of the compound original, from the same archived passage of annex VI.1-1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-1, Art. VI.1-57. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aafab867-67d1-4e92-8ab2-5604599019f0

- inputSha256: `fe4f88470743a6c76932450cc9e59d3e398994fe93a93dbceb3c95e8218c1a6b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-86aed881f92d52ad031b329a (context), wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (cited), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aafab867-67d1-4e92-8ab2-5604599019f0","kind":"obligation","title":"To establish that a chemical-agent limit value is exceeded, the official in charge of supervision must use the lower limit of the confidence interval (measurement uncertainty subtracted from the result) (Code annex VI.1-1, part D)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"Om een overschrijding van de grenswaarde vast te stellen, dient de met toezicht belaste ambtenaar de onderste grens van het betrouwbaarheidsinterval te gebruiken"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"meetonzekerheid afgetrokken van het meetresultaat"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61ba61891c816dffa450336c","quote":"<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>"}],"actor":{"text":"The official in charge of supervision ('de met toezicht belaste ambtenaar'), not the employer.","evidenceIds":["e1"]},"action":{"text":"Use the lower limit of the confidence interval (the measurement uncertainty subtracted from the measurement result) to establish an exceedance of the limit value.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only where an exceedance of the limit value is to be established by the supervising official.","evidenceIds":["e1"]}],"timing":[{"text":"According to the Justel amendment note (an annotation, not rule text), annex VI.1-1 in this wording comes from art. 2 of the royal decree of 25 May 2026, in force 13 June 2026; whether that decree inserted or replaced the annex is not shown.","evidenceIds":["e3"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passage cited: p-61ba61891c816dffa450336c.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Addressed to the supervising official; it imposes nothing on the employer. Reading for Flie: a result whose lower confidence limit stays at or below the limit value is not established by this rule as an exceedance, but that does not show compliance (the employer's proof uses the upper limit, a separate record).","Which officials are 'in charge of supervision' is not defined in the annex and was not researched here.","LR5 improvement 2026-12-12: split from the compound record lk-4708d252-dc6d-4d32-8617-fff3523b0bef, which a blind final review (run-lr5-opus-w3-finF7-b) found joined part B (choice of measurement method), part D (content of the measurement report) and two confidence-limit rules, one of which binds the supervising official rather than the employer; this record states one of them. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4708d252-dc6d-4d32-8617-fff3523b0bef","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived passage of annex VI.1-1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-32d10fe06f9681ab3c36156f (context by lk-63876a5e-1f82-4f57-9383-e00f6c771c15)

```text
Art. IX.2-21. De werkgever neemt de nodige maatregelen om ervoor te zorgen dat een lid van de hi�rarchische lijn of een andere werknemer die hiertoe een specifieke opdracht heeft gekregen en over de nodige opleiding beschikt, bij elk gebruik nagaat of het PBM nog steeds conform is aan de bepalingen van deze titel.
Hij zorgt ervoor dat de PBM na hun levensduur of na de vervaldatum verwijderd worden.
```

### wellbeing-at-work-code-2017 p-9680a75755740e732a5689ff (cited by lk-63876a5e-1f82-4f57-9383-e00f6c771c15, lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3)

```text
Art. IX.2-22. De werknemers moeten gebruik maken van de PBM waarover zij krachtens deze codex moeten beschikken, en zich gedragen naar de instructies die hun in dit verband worden gegeven.
Afdeling 8. - Informatie en opleiding van de werknemers
```

### wellbeing-at-work-code-2017 p-8953d75623f46481b32edbc2 (cited by lk-63876a5e-1f82-4f57-9383-e00f6c771c15, lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3)

```text
Art. IX.2-23.� 1. Onverminderd de bepalingen van artikel I.2-21, neemt de werkgever de nodige maatregelen om ervoor te zorgen dat de werknemers over voldoende informatie en over instructies betreffende de op het werk aangewende PBM beschikken.
Deze informatie en instructies moeten schriftelijk opgesteld worden en voor de betrokken werknemers begrijpelijk zijn.
� 2. De algemene informatienota bevat alle nuttige aanduidingen betreffende:
1� de diverse soorten PBM die in de onderneming of inrichting worden gebruikt of kunnen worden gebruikt;
2� de risico's waartegen de PBM de werknemer beschermen;
3� de omstandigheden waarin de PBM dienen te worden gebruikt zoals bepaald in artikel IX.2-5;
4� de voorzienbare abnormale situaties die zich kunnen voordoen;
5� de conclusies genomen op basis van ervaring bij het gebruik van PBM.
De aanduidingen bedoeld in het eerste lid, 1� stellen het Comit� in staat deel te nemen aan de beoordeling bedoeld in artikel IX.2-10, � 1.
De instructienota opgesteld voor elk type PBM dat in de onderneming wordt gebruikt bevat de nodige aanduidingen betreffende:
1� de werking;
2� het gebruik;
3� het nazicht;
4� het onderhoud en de opslag;
5� de vervaldatum.
� 3. De algemene informatienota en de instructienota's worden, zo nodig, aangevuld door de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1, elk wat hem betreft, rekening houdend met de eisen betreffende het welzijn op het werk.
Ze worden "voor gezien" getekend door de preventieadviseur belast met de leiding van de interne dienst of, in voorkomend geval, van de afdeling van de interne dienst.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-63876a5e-1f82-4f57-9383-e00f6c771c15, lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-63876a5e-1f82-4f57-9383-e00f6c771c15, lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-63876a5e-1f82-4f57-9383-e00f6c771c15, lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31, lk-42f4a2af-009f-456c-91d1-776784daf316, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-144a236f295e33301f87ab61 (context by lk-d8846aa0-8bd9-40f5-adb9-3a48f40073f3, lk-a379293f-ffd8-4649-b5c4-3ed21dca312f)

```text
Art. IX.2-24. De werkgever zorgt voor een opleiding en organiseert, in voorkomend geval, een trainingscursus voor het gebruik van de PBM.
HOOFDSTUK II. - Specifieke bepalingen betreffende de PBM tegen het vallen
```

### wellbeing-at-work-code-2017 p-8ba9bd9a845325f62f9e11db (cited by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a)

```text
Art. IX.2-25. De PBM tegen het vallen moeten aan de volgende voorwaarden voldoen:
1� alleen een harnasgordel mag worden gebruikt in een valbeveiligingssysteem;
2� de veiligheidsgordels en de zitgordels mogen uitsluitend worden gebruikt als positioneermiddel op de werkpost;
3� de harnasgordels moeten, gewoonlijk via een buigzame vanglijn met beperkte lengte, verbonden worden met hetzij een verankeringspunt, hetzij een bevestigingssysteem dat vastgehecht is aan ��n of meerdere verankeringspunten;
4� de verbinding tussen het bevestigingselement van het harnas en het verankeringspunt of het bevestigingssysteem moet zodanig zijn dat de valhoogte van de werknemer zo klein mogelijk is;
5� de minimale speling onder de gebruiker, ten opzichte van het opvangvlak of eender welke hindernis die van aard is een vallende persoon te verwonden, moet bepaald worden op basis van de gegevens vermeld in de gebruiksaanwijzing van de fabrikant van de verschillende componenten van het gebruikte valbeveiligingssysteem;
6� het verankeringspunt moet voldoende stevig en stabiel zijn;
7� de veiligheidsgordels of harnassen, evenals de touwen en de singels zijn vervaardigd uit synthetische vezels. Het gebruik van dergelijke uitrusting is verboden in atmosferen waarvan de temperatuur 70 � C overschrijdt. De bepalingen van dit punt zijn niet van toepassing op de PBM die specifiek bestemd zijn om te worden gebruikt bij hogere temperaturen.
```

### wellbeing-at-work-code-2017 p-734670898330594a72b68665 (cited by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f, lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.2-26. � 1. Onverminderd de controle opgelegd door artikel IX.2-21 bij elk gebruik, zijn de PBM tegen het vallen onderworpen aan een onderzoek door een EDTC, erkend voor de controle van hefwerktuigen:
1� wanneer deze PBM blijvend bevestigd zijn: telkens de betrokken PBM de val van een persoon hebben gestuit;
2� wanneer deze PBM niet blijvend bevestigd zijn: ten minste om de twaalf maanden en telkens de betrokken PBM de val van een persoon hebben gestuit.
Deze onderzoeken worden uitgevoerd overeenkomstig de instructies inzake controle bepaald in de gebruiksaanwijzing van de fabrikant van het PBM.
� 2. De EDTC stelt een verslag op van zijn vaststellingen.
Dit verslag vermeldt inzonderheid dat elke uitrusting die geen voldoende veiligheidswaarborgen meer biedt buiten dienst moet worden gesteld.
� 3. De werkgever houdt het in � 2 vermelde verslag ter beschikking van de met het toezicht belaste ambtenaar.
TITEL 3. - WERKKLEDIJ
HOOFDSTUK I. - Algemene beginselen
```

### wellbeing-at-work-code-2017 p-efdb03187bd0ead7ffdbcadf (context by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f)

```text
Art. IX.2-16. De PBM mogen slechts worden gebruikt voor het doel waarvoor zij zijn bestemd.
```

### wellbeing-at-work-code-2017 p-470e9596c02fe07d0ae70c60 (cited by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f)

```text
Art. IX.2-17.De PBM worden gebruikt overeenkomstig de gebruiksaanwijzing van de fabrikant.
Telkens een PBM ter beschikking wordt gesteld, waakt de werkgever erover dat de werknemers dit PBM daadwerkelijk en juist gebruiken, inzonderheid rekening houdend met de instructies bedoeld in artikel IX.2-23.
[1 De werkgever waakt erover dat tijdens alle fasen van het gebruik van het PBM de juiste procedure wordt gebruikt om de blootstelling aan de risico's zo veel mogelijk te vermijden.]1
----------
(1)<KB 2021-10-17/05, art. 3, 017; Inwerkingtreding : 14-11-2021>
```

### wellbeing-at-work-code-2017 p-70ea019241d36a0431a38850 (context by lk-a379293f-ffd8-4649-b5c4-3ed21dca312f)

```text
Art. IX.2-18. In geen geval mogen de werknemers de bij deze titel voorgeschreven PBM met zich mee naar huis nemen.
Die beschermingsmiddelen moeten in de onderneming, dienst, inrichting of werf waar zij worden gebruikt, blijven of er na de werkdag teruggebracht worden.
De bepalingen van dit artikel zijn evenwel niet van toepassing op de werknemers die deel uitmaken van reizende ploegen of die tewerkgesteld zijn op plaatsen die ver gelegen zijn van de ondernemingen, diensten of inrichtingen waaraan zij verbonden zijn, en die daardoor niet regelmatig terugkomen op deze plaatsen na hun arbeidsdag, voor zover de arbeid die deze werknemers verrichten geen risico op besmetting of infectie met zich meebrengt.
```

### wellbeing-at-work-code-2017 p-420c1171c6e51b8783b725d8 (cited by lk-adebd33d-fe78-48ba-b4e6-5f12dcaabe2a, lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-1.[1 � 1. De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken.
De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn.
� 2. Indien de werknemers, hetzij wegens de uitoefening van een overheidsfunctie, hetzij wegens gebruiken die eigen zijn aan het beroep en die toegelaten zijn door het bevoegd paritair comit�, verplicht zijn een uniform of gestandaardiseerde kledij te dragen die voorgeschreven is door een koninklijk besluit of een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten.]1
----------
(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK II. - Technische voorwaarden
```

### wellbeing-at-work-code-2017 p-e9ca5d8ab29c5cd6d714b4dc (context by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef)

```text
Art. IX.2-4. De werkgever bepaalt welke gevaren aanleiding kunnen geven tot het gebruik van PBM.
Hiertoe kan hij het indicatief schema opgenomen in de bijlage IX.2-1 gebruiken.
```

### wellbeing-at-work-code-2017 p-548874e8b8f10a1e24050a74 (cited by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef)

```text
Art. IX.2-5.De werkgever bepaalt de omstandigheden waaronder een PBM gebruikt moet worden, inzonderheid wat betreft de duur van het dragen.
Deze omstandigheden worden bepaald in functie van de ernst van het risico, de frequentie van de blootstelling aan het risico en de kenmerken van de werkpost van iedere werknemer afzonderlijk, alsmede van de doeltreffendheid van het PBM.
Voor het bepalen van de omstandigheden waaronder een PBM moet worden gebruikt, vraagt de werkgever het advies van de preventieadviseur arbeidsveiligheid, evenals dat van de [1 preventieadviseur-arbeidsarts]1.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-191d5f1b7e42eeb66470e1c5 (context by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0)

```text
Art. IX.2-6. In elk geval is de werkgever ertoe gehouden voor de activiteiten en arbeidsomstandigheden bepaald in bijlage IX.2-2, de PBM vermeld in die bijlage ter beschikking te stellen van de werknemers.
```

### wellbeing-at-work-code-2017 p-2a917575c2fb90896b6f865c (context by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34)

```text
Art. IX.1-20.� 1. De werkgever neemt de nodige maatregelen opdat de werknemers over adequate informatie en, in voorkomend geval, over instructies beschikken die tot doel hebben ervoor te zorgen dat de werknemers over alle vereiste kennis beschikken betreffende het juiste gebruik van de CBM.
Deze informatie en deze instructies bevatten ten minste:
1� de omstandigheden waaronder de CBM dienen te worden gebruikt;
2� de voorzienbare abnormale situaties die zich kunnen voordoen;
3� de conclusies die, in voorkomend geval, kunnen worden getrokken uit de bij het gebruik van CBM opgedane ervaringen.
Deze informatie en deze instructies moeten voor de betrokken werknemers begrijpelijk zijn.
Voor elk CBM moeten schriftelijke instructies bestaan die nodig zijn voor:
a) zijn installatie;
b) zijn gebruikswijze;
c) zijn onderhoud;
d) zijn nazicht en controle.
� 2. De nota's die de inlichtingen en de instructies bevatten worden, zo nodig, aangevuld door de preventieadviseur arbeidsveiligheid en de [1 preventieadviseur-arbeidsarts]1, elk wat hem betreft, rekening houdend met de eisen betreffende het welzijn op het werk.
Ze worden "voor gezien" getekend door de preventieadviseur belast met de leiding van de interne dienst of, in voorkomend geval, van de afdeling van de interne dienst.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
TITEL 2. - PERSOONLIJKE BESCHERMINGSMIDDELEN
HOOFDSTUK I. - Algemene bepalingen
Afdeling 1. - Toepassings gebied
```

### wellbeing-at-work-code-2017 p-de9c96586444cd9b458b747b (cited by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34)

```text
Art. IX.2-1.Deze titel is van toepassing op de PBM bedoeld in artikel I.1-4, 27�, met uitzondering van:
a) gewone en uniforme werkkledij die niet specifiek bedoeld is om [1 het welzijn]1 van de werknemer te beschermen;
b) PBM specifiek voor militairen, politieagenten en personeel van de ordediensten;
c) PBM van wegvervoermiddelen;
d) sportuitrusting;
e) zelfverdedigings- of afschrikkingsmateriaal;
f) draagbare apparaten voor het opsporen en het signaleren van risico's en belastings factoren.
----------
(1)<KB 2024-05-12/20, art. 127, 029; Inwerkingtreding : 20-06-2024>
Afdeling 2. - Algemene beginselen
```

### wellbeing-at-work-code-2017 p-8e2e757b33f065c5fb6b2145 (context by lk-bcf27f5c-513f-48f3-877c-d5aee0e60cef, lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34)

```text
Art. IX.2-2.De werkgever is er, overeenkomstig de bepalingen van artikel 5 van de wet en de artikelen I.2-6 en I.2-7, toe gehouden de risico's inherent aan de arbeid op te sporen en de ge�igende materi�le maatregelen te treffen om hieraan te verhelpen.
Wanneer de risico's niet uitgeschakeld kunnen worden aan de bron of niet voldoende beperkt kunnen worden met maatregelen, methodes of proced�s op het gebied van de arbeidsorganisatie of met collectieve technische beschermingsmiddelen, [1 worden de PBM gebruikt waarvan een niet uitputtende lijst is opgenomen in de bijlage IX.2-3]1.
----------
(1)<KB 2021-10-17/05, art. 2, 017; Inwerkingtreding : 14-11-2021>
```

### wellbeing-at-work-code-2017 p-9afd5046753ba15b713fd067 (cited by lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-f3123f09-40db-4803-be6c-72739041e58d)

```text
Art. IX.2-7. De werkgever betrekt het Comit� bij de risicoanalyse, inzonderheid door voorafgaandelijk hierover zijn advies te vragen.
Afdeling 4. - Voorwaarden waaraan PBM moeten beantwoorden
```

### wellbeing-at-work-code-2017 p-24aa1117893cacca03ac5cfc (cited by lk-3e9d87e0-e877-4af9-bba6-6cdfc2dd5be0, lk-f3123f09-40db-4803-be6c-72739041e58d, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34)

```text
Art. IX.2-8. De werkgever mag uitsluitend PBM ter beschikking stellen van de werknemers die inzake ontwerp en constructie beantwoorden aan de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM.
Wanneer de werkgever PBM ter beschikking moet stellen van zijn werknemers, waarvan de aanvullingen of de accessoires niet onderworpen zijn aan een Europese richtlijn die betrekking heeft op hun ontwerp en hun constructie, zorgt hij ervoor dat deze aanvullingen of accessoires worden vervaardigd op basis van de meest geschikte erkende regels van goed vakmanschap.
De werkgever mag de PBM die in gebruik genomen zijn v��r 1 juli 1995 en die niet in overstemming zijn met de bepalingen van de besluiten tot omzetting van de communautaire richtlijnen betreffende de fabricage van PBM, verder ter beschikking stellen van de werknemers, indien ze voldoen aan de eisen omschreven in artikel IX.2-9.
```

### wellbeing-at-work-code-2017 p-08435fca4ce01504b64dfcce (cited by lk-f3123f09-40db-4803-be6c-72739041e58d, lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34)

```text
Art. IX.2-9. Ieder PBM moet in elk geval:
1� geschikt zijn voor de te voorkomen risico's, zonder zelf een verhoogd risico in te houden;
2� beantwoorden aan de heersende omstandigheden op de arbeidsplaats;
3� afgestemd zijn op de vereisten met betrekking tot de ergonomie, het comfort en de gezondheid van de werknemer;
4� na de nodige afstelling geschikt zijn voor de drager.
Indien de aanwezigheid van meerdere risico's het nodig maakt tegelijkertijd meerdere PBM te dragen, dan zijn deze op elkaar afgestemd en blijven zij doeltreffend voor de betrokken risico's.
Afdeling 5. - Keuze van PBM
```

### wellbeing-at-work-code-2017 p-cc0af8b3e6ca4a313999728e (context by lk-df7fac0b-8e88-4d97-85fc-ac4caed69c34)

```text
Art. IX.2-10.� 1. De werkgever maakt, alvorens een PBM te kiezen, een beoordeling van het PBM dat hij van plan is te gebruiken om na te gaan in hoeverre dit beantwoordt aan de in de artikelen IX.2-8 en IX.2-9 gestelde voorwaarden.
Bij deze beoordeling houdt de werkgever, in voorkomend geval, rekening met de personen die een handicap of een lichamelijk gebrek hebben, zodat bijvoorbeeld rekening gehouden wordt met de noodzaak om correctieglazen of orthopedische schoenen te dragen.
Deze beoordeling omvat:
1� een analyse van de risico's die niet met andere middelen kunnen worden voorkomen;
2� de omschrijving van de kenmerken die de PBM moeten bezitten om de onder 1� vermelde risico's te kunnen ondervangen, rekening houdend met eventuele risicobronnen die de PBM zelf kunnen vormen;
3� de evaluatie van de kenmerken van de PBM die beschikbaar zijn, in vergelijking met de in 2� vermelde kenmerken.
De in deze paragraaf bedoelde beoordeling wordt herzien telkens een wijziging optreedt in ��n van de onderdelen van deze beoordeling.
� 2. Voor het opstellen van de in � 1 bedoelde beoordeling, vraagt de werkgever het advies van de preventieadviseur arbeidsveiligheid, evenals dat van de [1 preventieadviseur-arbeidsarts]1.
� 3. De verslagen en de elementen waarop deze beoordeling is gebaseerd, worden ter beschikking gehouden van de met het toezicht belaste ambtenaren.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-d00fbcc373fc1768252c4a41 (cited by lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-2.� 1. De werkkledij moet:
1� alle veiligheids-, gezondheids- en kwaliteitswaarborgen bieden;
2� [1 aangepast zijn zodat zij zelf geen risico invoert of bestaande risico's verhoogt;]1
3� aangepast zijn aan de eisen voor het uitoefenen van de activiteiten door de werknemer en aan de geldende arbeidsvoorwaarden;
4� rekening houden met de ergonomische eisen;
5� aangepast zijn aan de maten van de werknemer;
6� vervaardigd zijn uit niet - allergeen materiaal, slijtvast en niet scheurbaar zijn, en aangepast aan de seizoenen.
Een werknemer die in de nabijheid komt van in beweging zijnde arbeidsmiddelen of in beweging zijnde onderdelen van arbeidsmiddelen die een gevaar inhouden, mag geen loshangende werkkledij dragen.
� 2. De werkkledij mag aan de buitenkant geen opschriften vertonen, behalve, in voorkomend geval, de benaming van de onderneming, de naam van de werknemer, de merktekens van zijn functie en een "streepjescode".
----------
(1)<KB 2023-06-11/05, art. 3, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK III. - Gebruiksvoorwaarden
```

### wellbeing-at-work-code-2017 p-d2a0708a07465d43696a1539 (cited by lk-ad00aa71-f9f1-4ee2-a0fd-32f20be43b3d, lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-3.[1 [2 De werkgever stelt]2 zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden en zorgt ten gepaste tijde voor de hernieuwing ervan. Hij blijft eigenaar van die werkkledij.
Rekening houdend met de criteria vastgelegd in artikel IX.3-2, � 1, betrekt de werkgever de bevoegde preventieadviseur alsook het Comit� bij de keuze van de werkkledij.
Zonder afbreuk te doen aan dit artikel, kan een collectieve arbeidsovereenkomst nadere regels bepalen betreffende de aard van de werkkledij en de frequentie voor de hernieuwing ervan, of een premie of vergoeding vaststellen voor het aanschaffen of hernieuwen van deze werkkledij.]1
----------
(1)<KB 2023-06-11/05, art. 4, 025; Inwerkingtreding : 01-08-2023>
(2)<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-164ac1f41e2e040aee5046e2 (context by lk-dff0b74a-1108-4865-8401-e5edad941436)

```text
Art. IX.3-4.[1 � 1. De werkgever zorgt, of laat op zijn kosten zorgen, voor de reiniging van de werkkledij door middel van producten die zo weinig mogelijk allergeen zijn en voor de herstelling en het onderhoud in de normale staat van gebruik.
� 2. Het is verboden de werknemer zelf te laten instaan voor de reiniging, de herstelling en het onderhoud van zijn werkkledij, zelfs tegen de betaling van een premie of vergoeding.
� 3. In afwijking van � 2, kan een collectieve arbeidsovereenkomst toelaten dat de werknemers zelf instaan voor de reiniging, de herstelling en het onderhoud van hun werkkledij tegen betaling van een premie of vergoeding, indien de volgende voorwaarden worden vervuld:
1� uit de resultaten van de risicoanalyse blijkt dat de stoffen waaraan de werknemer tijdens het werk wordt blootgesteld en die ook aanwezig kunnen zijn op de werkkledij van deze werknemer, geen risico kunnen vormen voor de werknemer, andere personen of het milieu, indien de werknemer deze werkkledij mee naar huis neemt;
2� de bevoegde preventieadviseur en het Comit� geven een voorafgaand advies over de toelating voor de werknemer om zelf in te staan voor de reiniging, de herstelling of het onderhoud van de werkkledij;
3� de werknemers hebben de nodige instructies ontvangen om de reiniging, de herstelling en het onderhoud van de werkkledij adequaat te verrichten.
De bepalingen betreffende de reiniging, de herstelling en het onderhoud van de werkkledij door de werknemers zelf die zijn opgenomen in een algemeen verbindend verklaarde collectieve arbeidsovereenkomst die werd gesloten v��r 1 augustus 2023, blijven van toepassing na die datum, voor zover de werkgever de bepalingen van deze paragraaf toepast.]1
----------
(1)<KB 2023-06-11/05, art. 5, 025; Inwerkingtreding : 01-08-2023>
```

### wellbeing-at-work-code-2017 p-152c44d500d1e55349e29c46 (context by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
Art. NI.4-4.
<Opgeheven bij KB 2024-05-12/20, art. 132, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-0d91a586090a13282ae8e79e (cited by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
Art. NI.4-5. [1 Bijlage I.4-5.
FREQUENTIE EN INHOUD VAN HET PERIODIEK GEZONDHEIDSTOEZICHT
Principes
Deze bijlage bepaalt hoe het periodiek gezondheidstoezicht eruitziet voor de werknemers die hieraan onderworpen zijn als gevolg van de risico's waaraan zij blootgesteld zijn tijdens de uitvoering van hun werk, zoals omschreven in de codex over het welzijn op het werk.
Het periodiek gezondheidstoezicht bestaat uit:
1. Een periodieke gezondheidsbeoordeling die uitsluitend door de preventieadviseur-arbeidsarts mag gebeuren (art. I.4-30, � 1, 1� ): de frequentie hiervan wordt vastgelegd per risico in onderstaande tabel.
2. in functie van het risico waaraan de werknemer wordt blootgesteld, wordt deze periodieke gezondheidsbeoordeling aangevuld met aanvullende medische handelingen (art. I.4-30, � 1, 2� ), die in voorkomend geval gerichte onderzoeken en tests omvatten, die worden uitgevoerd door de preventieadviseur-arbeidsarts, of door verpleegkundig personeel onder verantwoordelijkheid van de preventieadviseur-arbeidsarts, en waarvan de resultaten door de preventieadviseur-arbeidsarts ge�nterpreteerd moeten worden. De minimale aanvullende medische handelingen en hun frequentie worden vastgelegd in onderstaande tabel, en vinden plaats:
a. Voorafgaand aan de gezondheidsbeoordeling (*): hetzij onmiddellijk voorafgaand aan de gezondheidsbeoordeling, hetzij enige tijd vooraf, maar in elk geval op het meest geschikte moment van de dag/week/jaar voor het uitvoeren van deze handelingen in functie van het risico. In elk geval mag er geen (te) lange periode verstrijken tussen het uitvoeren van de voorafgaande aanvullende medische handelingen en de gezondheidsbeoordeling (bv. 1 of 2 weken, max. 1 maand). Als de resultaten van de aanvullende medische handelingen (nog) niet bekend zijn tijdens de gezondheidsbeoordeling en deze vertonen een ongewoon resultaat, dan neemt de preventieadviseur-arbeidsarts contact op met de betrokken werknemer om na te gaan of een gezondheidsbeoordeling noodzakelijk is.
b. Tussentijds in de periode tussen twee periodieke gezondheidsbeoordelingen (**), d.w.z. dat er voldoende tijd moet zitten tussen de periodieke gezondheidsbeoordeling (die in de tabel wordt aangeduid als X) en de tussentijdse aanvullende medische handeling (die plaatsvindt 6, 12, 24 enz. maanden na X, conform de tabel), wat toelaat om de evolutie van de gezondheidstoestand van de werknemer van nabij op te volgen. De resultaten van de tussentijdse aanvullende medische handelingen moeten worden beoordeeld door de preventieaviseur-arbeidsarts: als deze resultaten ongewoon zijn of als de werknemer erom vraagt, moet de preventieadviseur-arbeidsarts de werknemer contacteren om na te gaan of een gezondheidsbeoordeling noodzakelijk is. Deze (eventuele) tussentijdse gezondheidsbeoordeling wijzigt de frequentie van gezondheidsbeoordelingen niet.
De bepalingen van deze bijlage doen geen afbreuk aan de mogelijkheid voor de werknemer om aan de preventieadviseur-arbeidsarts een spontane raadpleging te vragen overeenkomstig artikel I.4-37. Zij doen evenmin afbreuk aan de verplichtingen van de werkgever bedoeld in artikel I.4-4, � 2.
Uit de gezondheidsbeoordeling kan volgen dat er preventiemaatregelen nodig zijn. Deze preventiemaatregelen kunnen de gezondheid van de werknemers betreffen, maar kunnen ook betrekking hebben op het ergonomisch of psychosociaal welzijn van de werknemers, in welk geval zij geen deel uitmaken van het gezondheidstoezicht noch dit vervangen.
BELANGRIJK: overeenkomstig artikel I.4-32, � 3, kan de preventieadviseur-arbeidsarts, in afwijking van de frequentie bedoeld in onderstaande bijlage, al dan niet tijdelijk, een hogere frequentie van periodieke gezondheidsbeoordelingen en/of aanvullende medische handelingen vastleggen voor specifieke situaties die volgens zijn oordeel een negatieve impact hebben of kunnen hebben op de gezondheid van de werknemer, bijvoorbeeld omdat de werknemer behoort tot een specifieke risicogroep, of omwille van wijzigingen aan de werkpost of activiteit, of wegens incidenten of ongevallen die zich hebben voorgedaan, of omwille van een overschrijding van actiewaarden, bv. bij musculoskeletale aandoeningen, bij biologische agentia, ....
Aard van het algemeen en specifiek risico zoals omschreven in de codex over het welzijn op het werk Periodieke gezondheids-beoordeling
PAAA (X) Minimale aanvullende medische handelingen voorafgaand aan de periodieke gezondheidsbeoordeling* Minimale tussentijdse aanvullende medische handelingen**
Frequentie Welke handelingen? Welke handelingen? Frequentie
Veiligheidsfunctie
Veiligheidsfunctie 24 maanden. Vragenlijsten* * * en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... X + 12 maanden
Veiligheidsfunctie WN ≥ 50 jaar PAAA kan in functie van individuele kenmerken en arbeidsomstandigheden een frequentie van 12 maanden vastleggen / /
Functie met verhoogde waakzaamheid
Functie met verhoogde waakzaamheid 24 maanden. Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... Vragenlijsten en/of andere handelingen te bepalen door de PAAA zoals een visustest, een audiogram, een elektrocardiogram, ... X + 12 maanden
```

### wellbeing-at-work-code-2017 p-172152fac90cce88f534aa68 (cited by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
Functie met verhoogde waakzaamheid WN ≥ 50 jaar PAAA kan in functie van individuele kenmerken en arbeidsomstandigheden een frequentie van 12 maanden vastleggen / /
Activiteit met welbepaald risico
[1 Blootstelling aan chemische, kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen]1
Blootstelling aan agentia die vergiftigingen kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden Minstens de handelingen zoals bepaald in bijlagen VI.1-2 en VI.1-4 Minstens de handelingen zoals bepaald in bijlage VI.1-2 en VI.1-4 X + 3/6/9/12 maanden zoals bepaald in bijlage VI.1-4
Blootstelling aan agentia die huidziekten kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden Minstens de handelingen zoals bepaald in de bijlage VI.1-4 Minstens de handelingen zoals bepaald in de bijlage VI.1-4 X + 12 maanden
Blootstelling aan agentia die door inademing ziekten kunnen veroorzaken, zoals bepaald in bijlage VI.1-4 24 maanden Minstens de handelingen zoals bepaald in de bijlage VI.1-4 Minstens de handelingen zoals bepaald in de bijlage VI.1-4 X+ 6/12 maanden zoals bepaald in bijlage VI.1-4
[1 Blootstelling aan kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen, inclusief asbest]1 12 maanden Minstens de handelingen zoals bepaald in bijlage VI.1-4 Minstens de handelingen zoals bepaald in bijlage VI.1-4 X + 3/6/9 maanden zoals bepaald in bijlage VI.1-4
Blootstelling aan andere dan hierboven vermelde chemische agentia, bedoeld in art. VI.1-37 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Blootstelling aan fysische agentia
1.Lawaai
Gemiddelde dagelijkse blootstelling ≥ 87dB(A) of piekgeluidsdruk van 140 dB 12 maanden Passend audiogram / /
Gemiddelde dagelijkse blootstelling ≥ 85 dB(A) of piekgeluidsdruk van 137 dB 36 maanden Passend audiogram / /
Gemiddelde dagelijkse blootstelling≥ 80 dB(A) of piekgeluidsdruk van 135 dB 60 maanden Passend audiogram / /
Blootstelling vanaf 30 dagen aan infratonen of ultratonen 60 maanden / Vragenlijsten, gericht onderzoek van het zenuwstelstel en/of andere handelingen te bepalen door de PAAA X+12/24/36/48
2.Trillingen
Blootstelling aan trillingen overeenkomstig artikel V.3-3 en V.3-4 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
3.Thermische omgevingsfactoren
Blootstelling aan koude wanneer de temperatuur lager is dan 8� C overeenkomstig artikel V.1-14, � 1, 1� 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Blootstelling aan warmte volgens de actiewaarden bedoeld in artikel V.1-3, � 2, overeenkomstig artikel V.1-14, � 1, 2� 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Werknemers die gewoonlijk buiten tewerkgesteld worden 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
```

### wellbeing-at-work-code-2017 p-9e961403f7e787b53f217d27 (cited by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
4.Kunstmatige optische straling
Kunstmatige optische straling 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
5.Ioniserende straling
Inrichtingen van Klasse I 12 maanden Handelingen voorzien in artikel V.5-6 Vragenlijsten en/of handelingen voorzien in artikel V.5-6 Vanaf een blootstelling gelijk of hoger dan 6 mSv
Inrichtingen van klasse II 12 maanden Handelingen voorzien in artikel V.5-6 / /
Inrichtingen van klasse III 24 maanden Handelingen voorzien in artikel V.5-6 Vragenlijsten en/of handelingen voorzien in artikel V.5-6 X + 12 maanden
Alle inrichtingen (klasse I, II, III) PAAA kan in functie van de gemeten, berekende of geschatte blootstelling een verhoogde frequentie vastleggen / / /
6.Fysische agentia die huidproblemen kunnen veroorzaken
Mikrotrauma door deeltjes metaal of glas, glaswol, dierenhuiden, haarfragmenten 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Musculoskeletale belasting
1.Manueel hanteren van lasten
WN < 45 jaar 36 maanden / / /
WN ≥ 45 jaar 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
2. Blootstelling aan een belasting van ergonomische aard of die verbonden is aan de zwaarte van het werk of aan monotoon en tempo-gebonden werk en die een identificeerbaar risico op een fysieke of mentale werkbelasting met zich kan brengen
WN < 45 jaar 36 maanden / / /
WN ≥ 45 jaar 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Verhoogde blootstelling aan psychosociale risico's op het werk
Een identificeerbaar risico voor de gezondheid van de werknemer, te wijten aan de verhoogde blootstelling aan psychosociale risico's op het werk 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
Nachtarbeid en arbeid in wisselende ploegen (volcontinu - 6/2 en 2/10)
Zonder bijzondere risico's 36 maanden / / /
```

### wellbeing-at-work-code-2017 p-138f255c3229d9e166c74051 (context by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
WN ≥ 50 jaar zonder bijzondere risico's 12 maanden op vraag van de werknemer
Met bijzondere risico's of lichamelijke of geestelijke spanningen zoals bedoeld in artikel X.1-2 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
WN ≥ 50 jaar met bijzondere risico's of lichamelijke of geestelijke spanningen zoals bedoeld in artikel X.1-2 en bij wie de PAAA problemen vaststelt 12 maanden
Op vraag van het comit� PAAA kan de frequentie verhogen naar 12 maanden
Blootstelling aan biologische agentia
Blootstelling aan biologische agentia die: - hardnekkige en latente infecties veroorzaken;
- Infecties veroorzaken die ondanks behandeling gedurende lange tijd steeds opnieuw de kop opsteken;
- Infecties veroorzaken die een ernstige nasleep kunnen hebben. 24 maanden Gerichte onderzoeken bedoeld in artikel VII.1-44, tweede en derde lid Gerichte onderzoeken bedoeld in artikel VII.1-44, derde lid X + 12 maanden
Inentingen en/of tuberculinetests Volgens het schema van de Hoge Gezondheidsraad & de PAAA
Blootstelling aan andere dan de hierboven vermelde biologische agentia PAAA bepaalt de frequentie na advies van het Comit� Gerichte onderzoeken bedoeld in artikel VII.1-44, tweede en derde lid Gerichte onderzoeken bedoeld in artikel VII.1-44, tweede en derde lid PAAA bepaalt de frequentie na advies van het Comit�
Inentingen Volgens het schema van de Hoge Gezondheidsraad & de PAAA
Blootstelling aan agentia die een overgevoeligheid van de ademhalingswegen of een aandoening van de longen veroorzaken
Blootstelling aan producten van plantaardige of animale oorsprong: haren, leders, pluimen, katoen, hennep, linnen, jute, sisal, parelmoer, melasse, stof 24 maanden Passende longfunctietests Passende longfunctietests X + 12 maanden
Werkzaamheden in een hyperbare omgeving
Caissonarbeid 12 maanden Gerichte onderzoeken bedoeld in artikel V.4-16, derde lid Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 6 maanden
Duikwerkzaamheden
Blootstelling aan elektromagnetische velden
Blootstelling aan elektromagnetische velden 24 maanden / Vragenlijsten en/of andere handelingen te bepalen door de PAAA X + 12 maanden
(1)<KB 2023-11-16/13, art. 4, 026; Inwerkingtreding : 14-12-2023>
* * * Vragenlijsten = de individuele medische vragenlijsten bedoeld in artikel I.4-30 van de Codex.]1
```

### wellbeing-at-work-code-2017 p-476c2d6ec445aaf6bd3e89f2 (cited by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
----------
(1)<Ingevoegd bij KB 2019-05-14/07, art. 12, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-800b47ac00067f7b1fef7d2f (context by lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1)

```text
Art. NI.5-1. BIJLAGE I.5-1
Inhoud van de basiskennis en -vaardigheden van hulpverleners bedoeld in artikel I.5-8, tweede lid
Het verwerven van de basiskennis en -vaardigheden beoogt drie doelstellingen :
* Doelstelling 1 : de basisprincipes
o de rol van de hulpverlener verstaan alsook de indicaties voor het gebruik van het beschikbare materieel en de noodzaak tot het registreren van incidenten en acties (wettelijk kader begrijpen);
o het belang inzien van basishygi�ne in eerstehulpprocedures;
o de toestand en omstandigheden correct analyseren om zo veilig, vlot en effici�nt mogelijk te alarmeren en te handelen in een noodsituatie;
o de procedures inzake comfortzorgen voorafgaand aan de evacuatie en de procedures van verplaatsing en evacuatie van slachtoffers kennen en correct toepassen.
* Doelstelling 2 : het ondersteunen van de vitale functies
o op een veilige, snelle en effici�nte manier eerste hulp toedienen aan een bewusteloos slachtoffer (inclusief een slachtoffer met stuiptrekkingen);
o op een vlotte en effici�nte manier eerste hulp toedienen aan een slachtoffer met ademnood (inclusief luchtwegobstructie);
o de toestand van een slachtoffer met pijn in de borst herkennen;
o snel en effici�nt de cardiopulmonale reanimatie toepassen (Richtlijnen Basisreanimatie en indien van toepassing AED van de Europese Reanimatieraad).
* Doelstelling 3 : andere afwijkingen
o de symptomen van een ernstige aandoening (bijvoorbeeld aandoeningen van het cardiovasculair stelsel, het zenuwstelsel en vergiftiging) herkennen en de algemene principes van eerste hulp toepassen;
o in staat zijn de correcte eerste hulp te verstrekken bij :
- bloedingen;
- huidwonden;
- letsels en traumata aan botten, spieren en gewrichten;
- hoofdletsel, inclusief vermoeden van een wervelletsel;
```

### wellbeing-at-work-code-2017 p-e8b754d48c2aa852b8571177 (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-3. BIJLAGE I.6-3
Lijst van letsels bedoeld in artikel I.6-2, 2�, b)
(de letsels zijn gedefinieerd en gecodeerd overeenkomstig het Europees registratiesysteem voor oorzaken en omstandigheden van arbeidsongevallen in Europa en aangevuld met Belgische codes, aangeduid met * na de code - zie ook tabel E van de bijlage II.1-4)
- vleeswonden met verlies van weefsel die aanleiding geven tot een meerdaagse arbeidsongeschiktheid (code 013*);
- botbreuken (codes 020 tot 029);
- traumatische amputaties (verlies van ledematen - code 040);
- afzettingen (code 041*);
- schuddingen en inwendige letsels die in afwezigheid van behandeling levensbedreigend kunnen zijn (code 053*);
- schadelijke effecten van elektriciteit die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 054*);
- brandwonden die aanleiding geven tot meerdaagse arbeidsongeschiktheid of chemische of inwendige verbrandingen of bevriezingen (codes 060 tot 069);
- acute vergiftigingen (codes 071 en 079);
- verstikkingen en verdrinkingen (codes 081 tot 089);
- effecten van straling (niet thermische) die aanleiding geven tot meerdaagse arbeidsongeschiktheid (code 102).
```

### wellbeing-at-work-code-2017 p-590d811bb7f959bea4015f85 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-4. BIJLAGE I.6-4
[1 Lastenboek houdende methodiek tot invullen van het verslag bedoeld in artikel I.6-10, eerste lid]1
Voor het invullen van het [1 ...]1 verslag wordt rekening gehouden met de volgende elementen en verwijzingen :
Rubriek I
In deze rubriek worden de identificatiegegevens van de deskundige vermeld.
Punt (d) Dossiernummer TWW : hiermee wordt bedoeld het nummer waaronder de externe deskundige bij de algemene directie TWW geregistreerd is.
Rubriek II
Adres : straat, nummer, postcode en gemeente - of de exacte en ��nduidige plaatsbepaling bij middel van geografische co�rdinaten met vermelding van alle plan en/of kaartgegevens.
Rubriek III
De gegevens in deze rubriek zijn NIET bestemd voor de verzekeringsonderneming(en) of de instelling die instaat voor de betaling van (een deel van) het honorarium, bedoeld in artikel 94quater, 3�, c) van de wet.
In het verslag mogen de overige rubrieken geen gegevens bevatten die de identificatie van de slachtoffers mogelijk maken.
Punt c) : indien geen rijksregisternummer, dan een ander identificatienummer met vermelding van het type.
Rubriek IV
Deze gegevens worden ingevuld in de situaties bedoeld bij artikel 94ter, �� 1 en 2 van de wet.
Deze rubriek moet opgesplitst worden in evenveel delen als er werkgevers met slachtoffers zijn.
Punt j) : indien ervaring of statuut relevant zijn voor het ongeval en de te nemen preventiemaatregelen, dan moet de deskundige dit in zijn verslag vermelden.
Rubriek V
Deze gegevens zijn bedoeld voor de situatie bedoeld in artikel 94ter, � 2, van de wet en betreffen de andere betrokken personen dan de werkgever van het/de slachtoffer(s).
Punt (e) : bevat desgevallend gegevens betreffende de preventieadviseur(s) en de externe preventiedienst(en).
Rubriek VI
```

### wellbeing-at-work-code-2017 p-d4c4dcb1394b6e86249d2113 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
De gegevens in deze rubriek betreffen de identificatie van de arbeidsongevallenverzekeraar(s) aan wie het verslag moet meegedeeld worden conform artikel 94quater, 3�, c) van de wet en die conform artikel 94quinquies van de wet moeten instaan voor de betaling van het honorarium (of de deelhonoraria) van de deskundige.
Rubriek VII
In deze rubriek worden de gegevens vermeld met betrekking tot de ter plaatse afgelegde bezoeken (aantal, data, uur, aard van het bezoek : interview, onderzoek ter plaatse ...).
Rubriek VIII
In deze rubriek wordt vermeld met wie de deskundige in het kader van zijn onderzoek contact heeft opgenomen (met vermelding van naam, functie, ...).
Punt c) betreft inzonderheid de EDPB en de leidinggevende van het slachtoffer.
Rubriek IX
Deze rubriek bevat gedetailleerde gegevens betreffende het ongeval.
Gedetailleerde beschrijving van de plaats van het EAO, liefst met bijhorend fotomateriaal (��nduidig te nummeren en als bijlage toe te voegen). Hierbij hoort ook een overzichtsplan of schets van de ongevalplaats, waarvan de gedetailleerdheid moet toelaten de omstandigheden van het EAO juist in te schatten.
De deskundige onderzoekt de volledige werkpost van het slachtoffer van het EAO rekening houdend met de welzijnsreglementering.
Punt c) : de deskundige verifieert of er voorafgaand aan het ernstig arbeidsongeval zich soortgelijke - al dan niet ernstige - arbeidsongevallen en/of incidenten hebben voorgedaan. Zo ja, maakt hij in het verslag melding van deze gebeurtenissen en de gevolgen hiervan voor de onderneming waar het ongeval gebeurd is.
Punt d) : de deskundige maakt een betrouwbare schatting (en legt uit hoe hij het gedaan heeft) van de ernstgraad van het onderzocht ernstig arbeidsongeval, m.a.w. hij dient aan te geven hoeveel werknemers per jaar dergelijk ernstig arbeidsongeval zouden hebben, mochten er bij die werkgever 100.000 werknemers onder dezelfde welzijnsomstandigheden werken.
De deskundige formuleert duidelijke richtlijnen voor het voeren van een uitgebreid onderzoek in de ganse organisatie(s) van het/de slachtoffer(s); de deskundige somt afzonderlijk de oorzakelijke factoren op dewelke vermoedelijk elders in de betrokken organisatie(s) aanwezig zijn teneinde ze te doen opsporen door de IDPB's van die organisatie(s).
Rubriek X
Deze rubriek bevat de primaire, secundaire, tertiaire en eventueel verdere oorzaken van het ongeval.
a) Primaire oorzaken :
1. ontbrekend of niet correct gebruikt collectief beschermingsmiddel;
2. ontbrekend of niet correct gebruikt persoonlijk beschermingsmiddel;
3. ontbrekende of kortgesloten beveiliging van een machine;
4. andere.
```

### wellbeing-at-work-code-2017 p-5de9fe4d88a0d065c5d71d32 (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
b) secundaire oorzaken :
1. niet uitgevoerde risico-evaluatie(s);
2. ontbrekende instructie(s);
3. gebrekkig toezicht op de naleving van de instructies of het niet of niet voldoende gevolg geven aan het advies van de IDPB, de EDPB of de EDTC;
4. niet correct functionerende IDPB.
c) tertiaire oorzaken :
1. ontwerp- of fabricagefout aan een van buitenaf betrokken arbeidsmiddel;
2. niet correct advies geformuleerd door een EDPB;
3. niet correct advies geformuleerd door een EDTC.
De deskundige dient zich bij de analyse louter aan de feiten te houden en mag zijn analyse niet gebruiken om schuldigen aan te wijzen.
Rubriek XI
De deskundige wendt de gepaste analysetechnieken aan, met dien verstande dat :
- het om een gestructureerde verwerkingsmethode van de verzamelde gegevens dient te gaan;
- hij motiveert waarom de gebruikte analysetechniek de gepaste is.
Rubriek XII
De deskundige dient bij het formuleren van zijn aanbevelingen deze op te splitsen in twee groepen : materi�le en organisatorische maatregelen.
Bij de formulering van de materi�le en organisatorische aanbevelingen dient de deskundige dit te doen in de volgorde van de hi�rarchie zoals vastgelegd in artikel I.2-7 en conform de algemene preventiebeginselen, zoals die zijn vastgesteld in de wet.
Voor wat de materi�le maatregelen betreft, dient de deskundige een kostenraming voor de werkgever(s) toe te voegen. Voor deze kostenraming volstaat een orde van grootte.
Rubriek XIII
De deskundige maakt in deze rubriek melding van alle bestemmelingen van zijn verslag.
```

### wellbeing-at-work-code-2017 p-0792e1ebd0bf8b133f3d053e (cited by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Rubriek XIV
De deskundige eindigt zijn verslag met de clausule : "Wat dit arbeidsongevallenonderzoek betreft, verklaar ik het persoonlijk te hebben uitgevoerd, het geheim ervan niet te schenden en niet het voorwerp van enig belangenconflict uit te maken", gevolgd door een plaats- en tijdsbepaling en zijn handtekening.
De woorden "het geheim ervan niet te schenden" houden in dat het de deskundige verboden is het verslag of delen ervan mee te delen aan derden, andere dan deze bedoeld in artikel 94quater, 3�, van de wet.
Lijst van de gebruikte afkortingen :
CPB : comit� preventie en bescherming op het werk
EAO : ernstig arbeidsongeval
EDPB : externe dienst preventie en bescherming op het werk
EDTC : externe dienst voor technische controle op de werkplaats
GPP : globaal preventieplan
IDPB : interne dienst preventie en bescherming op het werk
JAP : jaarlijks actieplan
KBO : kruispuntenbank ondernemingen
Tf : telefoon
TWW : Toezicht Welzijn op het Werk.
----------
(1)<KB 2024-05-12/20, art. 46, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-095414f025812e544cda3f0c (context by lk-c313ade2-5dc9-4b5a-af78-7edec1481e1f)

```text
Art. NI.6-5.
<Opgeheven bij KB 2024-05-12/20, art. 132, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-15db2b915912afec182e4de0 (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. NIV.2-1. BIJLAGE IV.2-1
Bepalingen betreffende het gebruik van arbeidsmiddelen conform artikel IV.2-3, eerste lid
0. Voorafgaande opmerking
De bepalingen van deze bijlage en de bepalingen betreffende het gebruik van arbeidsmiddelen bedoeld in boek IV, titels 3, 4 en 5 zijn van toepassing met inachtneming van het bepaalde in boek IV, titel 2 en wanneer het overeenkomstige risico voor het betrokken arbeidsmiddel bestaat.
1. Arbeidsmiddelen moeten zodanig ge�nstalleerd, opgesteld en gebruikt worden dat de gevaren voor de gebruikers van het arbeidsmiddel en de andere blootgestelde werknemers beperkt worden, bijvoorbeeld door ervoor te zorgen dat er voldoende vrije ruimte is tussen de bewegende delen van de arbeidsmiddelen en de vaste of de bewegende delen van hun omgeving en dat alle gebruikte of geproduceerde energie�n of stoffen op veilige wijze kunnen worden aan en/of afgevoerd.
2. De montage en de demontage van arbeidsmiddelen moeten op veilige wijze plaatsvinden, met name onder naleving van de eventuele aanwijzingen van de fabrikant.
3. Arbeidsmiddelen die bij gebruik door bliksem kunnen worden getroffen, moeten door passende inrichtingen of maatregelen tegen blikseminslag worden beschermd.
```

### wellbeing-at-work-code-2017 p-a0dbedf713bfc60f880283a6 (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. NIV.2-2. BIJLAGE IV.2-2
Algemene minimumvoorschriften bedoeld in de artikelen IV.2-2 en IV.2-12
1. Voorafgaande opmerking
De in deze bijlage genoemde algemene minimumvoorschriften en de specifieke minimumvoorschriften bedoeld in boek IV, titel 3, hoofdstuk I en titel 4, hoofdstuk I zijn van toepassing met inachtneming van de voorschriften van artikel IV.2-12 en wanneer het overeenkomstig gevaar voor het betrokken arbeidsmiddel bestaat.
De onderstaande algemene minimumvoorschriften en de specifieke minimumvoorschriften bedoeld in boek IV, titel 3, hoofdstuk I en titel 4, hoofdstuk I, voor zover van toepassing op arbeidsmiddelen die in gebruik zijn, vergen niet noodzakelijkerwijs dezelfde maatregelen als de essenti�le eisen die van toepassing zijn op nieuwe arbeidsmiddelen.
2. Voor deze bijlage verstaat men onder:
2.1. gevaarlijke zone: elke zone in of rondom een arbeidsmiddel waar de aanwezigheid van een blootgestelde werknemer een gevaar voor [1 diens welzijn]1 oplevert;
2.2. bij het gebruik van een arbeidsmiddel blootgestelde werknemer: elke werknemer die zich geheel of gedeeltelijk in een gevaarlijke zone bevindt;
2.3. bediener: de werknemer(s) die tot taak heeft (hebben) een arbeidsmiddel te gebruiken.
3. Algemene minimumvoorschriften voor de arbeidsmiddelen
3.1. De bedieningssystemen van een arbeidsmiddel die van invloed zijn op de veiligheid, moeten duidelijk zichtbaar en herkenbaar zijn en, waar nodig, op passende wijze zijn gemerkt.
De bedieningssystemen dienen zich buiten de gevaarlijke zones te bevinden, behalve zo nodig in bepaalde gevallen, en zodanig te zijn geplaatst dat de bediening geen extra gevaren met zich brengt. Zij mogen bij onopzettelijke handelingen geen gevaar opleveren.
Zo nodig moet de bedienaar vanaf de hoofdbedieningspost kunnen vaststellen of zich personen in de gevaarlijke zones bevinden.
Indien dit onmogelijk is, moet elke inschakeling automatisch worden voorafgegaan door een veilig systeem zoals een waarschuwend geluids- of lichtsignaal.
De blootgestelde werknemer moet de tijd of de middelen hebben om het gevaar dat ontstaat door het starten of stoppen van het arbeidsmiddel snel te ontlopen.
De bedieningssystemen moeten veilig zijn en bij de keuze moet rekening worden gehouden met defecten, storingen en belastingen die bij het gebruik kunnen worden verwacht.
3.2. Het in werking stellen van een arbeidsmiddel mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningssysteem.
Dit geldt ook:
- voor het opnieuw in werking stellen na stilstand, ongeacht de oorzaak daarvan;
- voor het bewerkstelligen van een belangrijke wijziging in de werking (bijvoorbeeld snelheid, druk, enz. ),
```

### wellbeing-at-work-code-2017 p-85e8b506bc912ad98520a083 (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
behalve indien dit opnieuw inwerking stellen of deze wijziging geen risico voor de blootgestelde werknemers inhoudt.
Het opnieuw in werking stellen of wijzigen van de werking in het kader van het normale programma van een automatische cyclus valt niet onder dit voorschrift.
3.3. Elk arbeidsmiddel moet voorzien zijn van een bedieningssysteem waarmee het op veilige wijze binnen de kortst mogelijke tijd volledig kan worden stopgezet.
De bediening van deze systemen moet geplaatst zijn binnen handbereik van de bediener.
Elke werkpost moet voorzien zijn van een bedieningssysteem waarmee, naargelang van het risico, hetzij het gehele arbeidsmiddel, hetzij een deel daarvan kan worden stilgelegd, zodat het arbeidsmiddel in veilige toestand is.
De stopopdracht aan het arbeidsmiddel moet voorrang hebben op startopdrachten.
Wanneer het arbeidsmiddel of gevaarlijke onderdelen ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijfmechanismen onderbroken zijn.
3.4. Indien dit nodig is met het oog op de gevaren van het arbeidsmiddel en de normale uitschakeltijd, moet een arbeidsmiddel voorzien zijn van een noodstopinrichting.
3.5. Een arbeidsmiddel dat gevaar van vallende of wegschietende voorwerpen oplevert, moet voorzien zijn van geschikte veiligheidsinrichtingen die op dat gevaar zijn afgestemd.
Een arbeidsmiddel dat gevaar van gas-, damp- of stofontwikkeling dan wel het vrijkomen van vloeistoffen oplevert, moet voorzien zijn van geschikte opvang- of afvoerinrichtingen nabij de bron van die gevaren.
3.6. Arbeidsmiddelen en hun onderdelen moeten, door bevestiging of met andere middelen, gestabiliseerd zijn, indien zulks noodzakelijk is voor [1 het welzijn]1 van de werknemers.
3.7. Indien het risico bestaat dat delen van het arbeidsmiddel uiteenspringen of breken, waardoor re�le gevaren voor [1 het welzijn]1 van de werknemers zouden kunnen ontstaan, moeten passende beveiligingsmiddelen worden genomen.
De gereedschappen van werktuigmachines die aan de invloed van de middelpuntvliedende kracht onderworpen zijn moeten zodanig bevestigd zijn dat zij niet uitgeslingerd kunnen worden.
3.8. Wanneer bij bewegende delen van een arbeidsmiddel het risico bestaat van mechanisch contact waardoor zich ongelukken zouden kunnen voordoen, moeten zij uitgerust zijn met schermen of inrichtingen waarmee de toegang tot de gevaarlijke zones wordt verhinderd of de bewegingen van gevaarlijke delen worden stilgezet voordat de gevaarlijke zones worden bereikt.
De schermen en beveiligingsinrichtingen:
- moeten stevig zijn uitgevoerd;
- mogen geen bijkomende gevaren met zich brengen;
- mogen niet op eenvoudige wijze omzeild of buiten werking kunnen worden gesteld;
- moeten voldoende ver van de gevaarlijke zone verwijderd zijn;
- moeten het zicht op het verloop van het werk zo min mogelijk belemmeren;
```

### wellbeing-at-work-code-2017 p-4159bcd85783cf64eb1cbfc6 (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
- moeten de noodzakelijke handelingen voor het aanbrengen of de vervanging van de delen alsmede voor de verzorgingswerkzaamheden mogelijk maken, waarbij de toegang wordt beperkt tot de sector waar het werk moet worden verricht en, zo mogelijk, demontage van het scherm of de beveiligingsinrichting niet nodig is.
3.9. De werk- en onderhoudspunten van een arbeidsmiddel moeten voor de te verrichten werkzaamheden voldoende zijn verlicht.
3.10. Delen van een arbeidsmiddel met een hoge of zeer lage temperatuur moeten zo nodig tegen gevaar van aanraking of nabijheid van werknemers zijn beveiligd.
3.11. De waarschuwings- en alarmsignalen van een arbeidsmiddel moeten overeenstemmen met de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk van titel 6 van boek III; inzonderheid moeten zij gemakkelijk en zonder onduidelijkheid waarneembaar en te begrijpen zijn.
3.12. Een arbeidsmiddel mag niet worden gebruikt voor bewerkingen en onder omstandigheden waarvoor het niet geschikt is.
3.13. Onderhoudswerkzaamheden moeten kunnen plaatsvinden wanneer het arbeidsmiddel uitgeschakeld is.
Indien dat niet mogelijk is, moeten er passende beveiligingsmaatregelen voor het verrichten van deze werkzaamheden worden genomen of moeten de werkzaamheden buiten de gevaarlijke zones kunnen plaatsvinden.
Terwijl de werktuigen of toestellen in beweging zijn, is het verboden:
- ze te reinigen of te herstellen;
- de wiggen, bouten of andere dergelijke stukken vast te draaien, wanneer deze verrichtingen ongevallen kunnen veroorzaken of indien zij op of nabij gevaarlijke, in beweging zijnde werktuigdelen moeten geschieden.
Het is insgelijks verboden de in werking zijnde gevaarlijke delen van drijfwerken, drijf- of andere machines te smeren, tenzij de daarvoor aangenomen proc�d�s al de wenselijke veiligheidswaarborgen bieden.
Bij arbeidsmiddelen horende onderhoudsboekjes dienen consequent te worden bijgehouden.
3.14. Elk arbeidsmiddel moet voorzien zijn van duidelijk identificeerbare inrichtingen waarmee het van elk van zijn krachtbronnen kan worden losgekoppeld.
De herverbinding mag geen gevaar voor de betrokken werknemers opleveren.
3.15. Arbeidsmiddelen moeten voorzien zijn van de waarschuwingen en signaliseringen die noodzakelijk zijn voor de veiligheid van de werknemers.
3.16. Voor het verrichten van productie-, afstel- en onderhoudswerkzaamheden met of aan de arbeidsmiddelen moeten de werknemers onder voortdurend veilige omstandigheden alle nodige punten kunnen bereiken.
3.17. Elk arbeidsmiddel moet de werknemers op passende wijze beschermen tegen de gevaren van brand of verhitting van de arbeidsmiddelen, gas-, stof- of dampontwikkeling dan wel het vrijkomen van vloeistoffen of andere stoffen die in het arbeidsmiddel worden gebruikt of opgeslagen of tegen schadelijke stralingen.
3.18. Elk arbeidsmiddel moet op passende wijze voorkomen dat er risico's van ontploffing van het arbeidsmiddel of van in het arbeidsmiddel vrijkomende, gebruikte of opgeslagen stoffen bestaat.
3.19. Elk arbeidsmiddel moet de blootgestelde werknemers op passende wijze beschermen tegen het gevaar van rechtstreeks of indirect contact met elektriciteit.
----------
```

### wellbeing-at-work-code-2017 p-ce88b6173587764d8cba9e3f (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
(1)<KB 2024-05-12/20, art. 104, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e752788d2b1b42b4c9b44620 (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. IV.2-11. De documenten en attesten bedoeld in de artikelen IV.2-6, IV.2-7, IV.2-8, IV.2-9 en IV.2-10 worden ter beschikking gehouden van de met het toezicht belaste ambtenaren en medegedeeld aan het Comit�.
```

### wellbeing-at-work-code-2017 p-9e4c19e5733ef047dccdbf49 (cited by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. IV.2-12. Onverminderd de bepalingen van artikel IV.2-1, moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting, voldoen aan de bepalingen van de besluiten genomen in uitvoering van de communautaire richtlijnen die op deze arbeidsmiddelen van toepassing zijn.
Voor zover de bepalingen bedoeld in het eerste lid niet of slechts ten dele van toepassing zijn moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting voldoen aan de algemene minimumvoorschriften bedoeld in de bijlage IV.2-2, aan de bepalingen van het ARAB die er op van toepassing zijn en aan de specifieke minimumvoorschriften die er op van toepassing zijn bedoeld in titel 3, hoofdstuk I en titel 4, hoofdstuk I van dit boek.
```

### wellbeing-at-work-code-2017 p-598c73bea55d29eda00e9247 (context by lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31)

```text
Art. IV.2-13. De werkgever neemt de nodige maatregelen om ervoor te zorgen dat de arbeidsmiddelen door een adequaat onderhoud in zodanige staat worden gehouden dat zij tijdens de gehele gebruiksduur voldoen aan de toepasselijke bepalingen.
```

### wellbeing-at-work-code-2017 p-0db78344cd48d482675443d2 (cited by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.1-1. BIJLAGE IX.1-1
Bepalingen betreffende de collectieve maatregelen bedoeld in artikel IX.1-6
De risicoanalyse, opgelegd door artikel IX.1-4, moet de werkgever toelaten de maatregelen te treffen die voortvloeien uit de toepassing van de volgende bepalingen:
Boek III,. titel 2 elektrische installaties;
Boek IV,. titel 5 arbeidsmiddelen voor tijdelijke werkzaamheden op hoogte, inzonderheid artikel IV.5-2, � 4 en � 5;
Boek V,. titel 4 werkzaamheden in een hyperbare omgeving, inzonderheid artikel V.4-17;
Boek VI,. titel 1 chemische agentia, inzonderheid artikel VI.1-16, derde lid, 2� ;
Boek VI,. titel 2 kankerverwekkende en mutagene agentia op het werk, inzonderheid artikel VI.2-5, 7� ;
Boek VI,. titel 3 asbest, inzonderheid artikel VI.3-44;
Boek VII,. titel 1 biologische agentia op het werk, inzonderheid artikel VII.1-16, 3�.
```

### wellbeing-at-work-code-2017 p-c857e00fa159099fc8fd3f76 (cited by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.1-2. BIJLAGE IX.1-2
Lijst van activiteiten en arbeidsomstandigheden, bedoeld in artikel IX.1-9, waarvoor het ter beschikking stellen van CBM noodzakelijk is
Voorkoming van het vallen van werknemers
In toepassing van de bepalingen van Boek IV, titel 5 en inzonderheid artikel IV.5-2, � 4 en � 5, treft de werkgever de volgende maatregelen:
1. Wanneer de werknemers blootgesteld zijn aan een val van meer dan 2 m, dan zijn de werk- en loopvlakken met volgende CBM uitgerust:
a. hetzij leuningen met tussenleuning en kantlijst die aan de vloer aansluit;
b. hetzij volle of uit traliewerk bestaande panelen;
c. hetzij elke andere inrichting die een gelijkwaardige beveiliging biedt.
Deze CBM mogen enkel worden onderbroken op de toegangsplaats tot een ladder.
2. De bovenlat van een leuning bevindt zich op 1 m tot 1,2 m hoogte boven de werk- of loopvlakken.
Tussen de bovenlat en de kantlijst is een tussenleuning aangebracht tussen 40 tot 50 cm boven het werk- of loopvlak gelegen.
De kantlijsten zijn ten minste 15 cm hoog.
3. De volle of uit traliewerk bestaande panelen zijn ten minste 1 m hoog en bieden een gelijkwaardige veiligheid als die van de beveiligingsinrichting beschreven in punt 2.
4. De hoogte van de beveiliging boven het werk- of loopvlak mag tot 70 cm worden verlaagd als ze bestaat:
a. uit een muur waarvan de som van de hoogte en de dikte gelijk is aan of groter is dan 1,3 m;
b. uit een bank van een vensteropening indien de breedte van de opening kleiner is dan of gelijk aan 2 m.
5. Behalve als het gaat om gelaste, geklonken of geschroefde metalen elementen, zijn de leuningen, tussenleuningen, de kantlijsten en de panelen aan de binnenkant van het steunelement vastgehecht.
6. Als sommige gedeelten van de bouwplaats niet voor de arbeid toegankelijk zijn en de toegang ertoe gevaar oplevert voor de werknemers, worden deze plaatsen aangeduid door waarschuwingsborden voor gevaar, overeenkomstig de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk van boek III, titel 6, en worden ze door materi�le elementen behoorlijk afgebakend. Deze materi�le elementen beletten de onvrijwillige toegang tot deze gedeelten van de bouwplaats.
7. Indien deze elementen niet op een afstand van ten minste 1,5 m van de lege ruimte gelegen zijn, dan voldoen ze aan de vereisten gesteld voor de beveiligingselementen bedoeld in de punten 2 en 3.
8. Als het uitvoeren van een speciaal werk het tijdelijk wegnemen van een beveiligingselement tegen het vallen noodzakelijk maakt, worden doeltreffende vervangende veiligheidsmaatregelen getroffen, zoals automatisch werkende leuningen of panelen, beweegbare leuningen of panelen, handvatten, veiligheidsgordels of elk ander middel om het vallen van werknemers, materieel of materialen te voorkomen.
```

### wellbeing-at-work-code-2017 p-761901da3a1c14aeaa894a12 (context by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
Art. NIX.2-1.[1 BIJLAGE IX.2-1]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 04-11-2021, p. 111070)
----------
(1)<KB 2021-10-17/05, art. 5, 017; Inwerkingtreding : 14-11-2021>
```

### wellbeing-at-work-code-2017 p-61cad3bafa3d1ba8567073ef (context by lk-42f4a2af-009f-456c-91d1-776784daf316)

```text
De tot de werkpost(en) behorende apparatuur mag geen voor de werknemers hinderlijke warmte veroorzaken.
f) Straling:
Alle straling, met uitzondering van het zichtbare deel van het elektromagnetisch spectrum, moet worden verminderd tot uit het oogpunt van de bescherming van [1 het welzijn]1 van de werknemers verwaarloosbare niveaus.
g) Vochtigheid :
Er moet een toereikende vochtigheidsgraad worden gecre�erd en gehandhaafd.
3� Interface computer/mens :
Bij de uitwerking, de keuze, de aankoop en de wijziging van programmatuur alsmede bij de definitie van de taken die het gebruik van beeldschermen meebrengen, moet de werkgever met de volgende factoren rekening houden :
a) de programmatuur moet zijn aangepast aan de te verrichten taak;
b) de programmatuur moet gemakkelijk kunnen worden gebruikt en moet in voorkomend geval kunnen worden aangepast aan het kennis- en ervaringsniveau van de gebruiker; er mag zonder medeweten van de werknemers geen gebruik worden gemaakt van een kwantitatief of kwalitatief controlemechanisme;
c) de systemen moeten de werknemers gegevens verschaffen over de werking ervan;
d) de systemen moeten de informatie visualiseren in een vorm en een tempo die zijn aangepast aan de operateurs;
e) in het bijzonder bij de verwerking van informatie door de mens moeten de beginselen van de ergonomie worden toegepast.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-86aed881f92d52ad031b329a (cited by lk-5e887ed5-5596-4e35-bc51-80d42f362411, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8, lk-aafab867-67d1-4e92-8ab2-5604599019f0)

```text
NBN EN 45544-1 tot en met NBN EN 45544-4 Directe meting met elektrische apparatuur; 4 delen
C. Gebruik van pompen
Het debiet van de pompen wordt v��r de monsterneming geijkt en erna gecontroleerd, bij voorkeur met een zeepvliesmeter of een ander toestel waarbij de herleidbaarheid tot een nationale of internationale standaard kan worden aangetoond.
Bij de ijking en de controle van de pompen wordt een filterhouder, met een filter, die representatief is voor de filter gebruikt voor de monsterneming, in serie geplaatst met een debietmeter. De lengte en de diameter van de leidingen zijn van dezelfde grootteorde als die van de leidingen gebruikt voor de monsterneming.
Het debiet wordt bepaald aan de hand van minstens zes waarnemingen. De relatieve standaardafwijking voor deze reeks waarnemingen mag ten hoogste 2,5% bedragen, of minder naargelang de specificaties van de pomp.
Het verschil tussen het rekenkundig gemiddelde van de reeks waarnemingen v��r de monsterneming en die erna mag ten hoogste 5% bedragen, of minder naargelang de specificaties van de pomp.
De gebruikte apparatuur moet toelaten na te gaan of voldaan is aan de hierboven gestelde eisen.
Het voor de berekeningen gebruikte debiet is het rekenkundige gemiddelde van het debiet voor en na de monsterneming.
Wanneer voor de ijking gebruik wordt gemaakt van andere toestellen dan zeepvliesmeters moeten evaluatiecriteria vastgelegd worden die toelaten de variabiliteit op korte termijn (equivalent met de standaardafwijking) en de variabiliteit op lange termijn (equivalent met het verschil in debiet voor en na de monsterneming) te beoordelen.
Wanneer er belangrijke verschillen in temperatuur en/of druk zijn tussen de omstandigheden van de ijking en de monsterneming, dient, bij gebruik van een rotameter, een correctie uitgevoerd te worden volgens de formule:
(Beeld niet opgenomen om technische redenen, zie B.St. van 03-06-2026, p. 30022)
waarin: Qre�el het re�le debiet is; Qijking het debiet van de ijking; pijk en Tijk respectievelijk de atmosferische druk en temperatuur tijdens de ijking, pmon en Tmon respectievelijk de atmosferische druk en temperatuur tijdens de monsterneming.
In de praktijk zal slechts een correctie voor de temperatuur moeten uitgevoerd worden, tenzij extreme drukverschillen zouden optreden (extreme onderdruk of grote hoogteverschillen).
D. Inhoud van het meetverslag
Het meetverslag bevat:
1� een bondige beschrijving van het principe van de methode, met eventueel een verwijzing naar de procedure;
2� de naam en de kwalificatie van de persoon die de monsters heeft genomen en aan het laboratorium heeft toevertrouwd;
3� de datum, en het begin- en eindtijdstip van de monsterneming;
4� in het geval van een persoonlijke monsterneming, de functie van de bemonsterde werknemer en zijn activiteit tijdens de monsterneming;
5� in het geval van stationaire monsterneming, de plaats van monsterneming;
```

### wellbeing-at-work-code-2017 p-61ba61891c816dffa450336c (cited by lk-5e887ed5-5596-4e35-bc51-80d42f362411, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8, lk-aafab867-67d1-4e92-8ab2-5604599019f0)

```text
6� indien meetresultaten van een stationaire monsterneming worden gebruikt voor het bepalen van de persoonlijke blootstelling, een verantwoording voor het niet gebruiken van een persoonlijke monsterneming;
7� een beschrijving van de omstandigheden waarin de monsterneming is verricht;
8� een bondige beschrijving van de monsternemingsapparatuur;
9� het beproevingsverslag van de monsteranalyse met vermelding van de gebruikte methode;
10� het meetresultaat en de vergelijking van de blootstelling met de grenswaarde, met een uitspraak over de meetonzekerheid, uitgedrukt onder de vorm van een betrouwbaarheidsinterval. De werkgever die wil aantonen dat hij zijn werknemers niet blootstelt aan concentraties boven de grenswaarde, moet de bovenste grens van het betrouwbaarheidsinterval (meetonzekerheid opgeteld bij het meetresultaat) gebruiken. Om een overschrijding van de grenswaarde vast te stellen, dient de met toezicht belaste ambtenaar de onderste grens van het betrouwbaarheidsinterval te gebruiken (meetonzekerheid afgetrokken van het meetresultaat).
11� eventueel alle bijkomende gegevens die nodig zijn voor een correcte interpretatie van de resultaten.]1
----------
(1)<KB 2026-05-25/09, art. 2, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-aad7eb694cd48c5cfc8c5ce4 (context by lk-5e887ed5-5596-4e35-bc51-80d42f362411, lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8, lk-aafab867-67d1-4e92-8ab2-5604599019f0)

```text
Art. NVI.1-2.[1 BIJLAGE II BIJ HET KONINKLIJK BESLUIT VAN 25 MEI 2026 TOT WIJZIGING VAN TITEL 1 BETREFFENDE CHEMISCHE AGENTIA EN TITEL 2 BETREFFENDE KANKERVERWEKKENDE, MUTAGENE EN REPROTOXISCHE AGENTIA EN AGENTIA MET HORMOONONTREGELENDE EIGENSCHAPPEN VAN BOEK VI VAN DE CODEX OVER HET WELZIJN OP HET WERK
"BIJLAGE VI.1-2
Bindende biologische grenswaarden en maatregelen voor gezondheidstoezicht
1� Lood en de anorganische verbindingen daarvan
a) Biomonitoring omvat meting van het bloedloodgehalte (PbB) aan de hand van absorptiespectrometrie of een methode die gelijkwaardige resultaten oplevert.
Tot en met 31 december 2028 is de bindende biologische grenswaarde 30 �g Pb/100 ml bloed. (*)
Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 30 �g Pb/100 ml bloed overschrijdt als gevolg van blootstelling v��r 9 april 2026, maar lager ligt dan 70 �g Pb/100 ml bloed. Indien bij die werknemers een dalende trend in de richting van de grenswaarde van 30 �g Pb/100 ml bloed wordt vastgesteld, kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten.
Vanaf 1 januari 2029 is de bindende biologische grenswaarde 15 �g Pb/100 ml bloed. (*)
Op regelmatige basis wordt gezondheidstoezicht uitgeoefend bij werknemers van wie het bloedloodgehalte de biologische grenswaarde van 15 �g Pb/100 ml bloed overschrijdt als gevolg van blootstelling v��r 9 april 2026, maar lager ligt dan 30 �g Pb/100 ml bloed. Indien bij die werknemers een dalende trend in de richting van de grenswaarde van 15 �g Pb/100 ml bloed wordt vastgesteld, kan hun toestemming worden verleend om hun werk dat gepaard gaat met blootstelling aan lood, voort te zetten.
b) Gezondheidstoezicht wordt uitgeoefend in de volgende gevallen:
- wanneer de blootstelling aan loodconcentratie in de lucht groter is dan 0,015 mg/m3, berekend als een tijdgewogen gemiddelde over 40 uur per week;
- wanneer een bloedloodgehalte van meer dan 9 �g Pb/100 ml bloed wordt gemeten bij individuele werknemers;
- bij werkneemsters in de vruchtbare leeftijd.
(*) Er wordt aanbevolen dat het loodgehalte in het bloed bij werkneemsters in de vruchtbare leeftijd niet hoger is dan de biologische richtwaarde van 4,5 �g Pb/100ml bloed. Als het loodgehalte in het bloed bij deze werkneemsters hoger is dan deze biologische richtwaarde:
1� neemt de werkgever passende technische, organisatorische en hygi�nische maatregelen om ervoor te zorgen dat het loodgehalte in het bloed bij deze werkneemsters daalt en
2� kan de arbeidsarts voorstellen om de frequentie van het gezondheidstoezicht voor deze werkneemsters te verhogen, en
3� informeert de arbeidsarts de werkneemster hierover, en vraagt hij haar toestemming om deze informatie, met inbegrip van een toelichting over de mogelijke gevolgen, aan haar behandelend arts te bezorgen.]1
----------
(1)<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-d557f8372962c513911f7e82 (context by lk-83561780-a7ff-4453-a428-c96247d069ff)

```text
231-195-2 07446-09-5 Zwaveldioxide 0,5 1,3 1 2,7
219-854-2 02551-62-4 Zwavelhexafluoride 1000 6057 * *
227-204-4 05714-22-7 Zwavelpentafluoride * * 0,01 0,1 M
232-013-4 07783-60-0 Zwaveltetrafluoride * * 0,1 0,45 M
231-639-5 07664-93-9 Zwavelzuur (nevel) (9) * 0,2 * * VI.2 (N)
(1) Einecs: European Inventory of Existing Commercial Chemical Substances.
(2) CAS: Chemical Abstracts Service Registry Number.
(3) Gemeten of berekend voor een referentieperiode van acht uur, tijdsgewogen gemiddelde
(4) Een grenswaarde voor blootstelling die niet mag worden overschreden en geldt voor een periode van 15 minuten tenzij anders vermeld
(5) ppm: deel per miljoen in luchtvolume (ml/m3)
(6) mg/m3 = milligram per kubieke meter lucht bij 20 � C en 101,3 kPa
(7) Bijkomende indeling:
- de vermelding "A" betekent dat dit agens gas of damp vrijgeeft dat of die op zich geen fysiologische werking heeft, maar het zuurstofgehalte in de lucht verlaagt. Wanneer het zuurstofgehalte daalt onder de 17-18 % (vol/vol), veroorzaakt het zuurstoftekort verstikking, die zich manifesteert zonder dat er een waarschuwing aan voorafgaat.
- de vermelding "VI.2" betekent dat het betrokken agens valt onder het toepassingsgebied van titel 2 betreffende kankerverwekkende, mutagene en reprotoxische en agentia met hormoonontregelende eigenschappen van boek VI van de codex over het welzijn op het werk op basis van de geharmoniseerde indeling ervan; de vermelding "VI.2 (N)" betekent dat het betrokken agens valt onder het toepassingsgebied van titel 2 betreffende kankerverwekkende, mutagene en reprotoxische en agentia met hormoonontregelende eigenschappen van boek VI van de codex over het welzijn op het werk op basis van de aangemelde indeling ervan.
- de vermelding "D" betekent dat. een substanti�le bijdrage aan de totale lichaamsbelasting door blootstelling van de huid, de slijmvliezen of de ogen mogelijk is, en/of gezondheidseffecten na blootstelling van de huid mogelijk zijn. Dit kan het gevolg zijn van zowel direct contact als zijn aanwezigheid in de lucht.
- de vermelding "F" betekent dat de blootstelling aan het betrokken agens geschiedt in de vorm van vezels. Hiermee wordt elk deeltje bedoeld met een lengte groter dan 5 �m en een diameter kleiner dan 3 �m, waarvan de verhouding van de lengte over de diameter groter is dan 3. In afwijking van de vermelde concentratie-eenheid (mg/m3) wordt de vezelconcentratie uitgedrukt in aantal vezels per kubieke meter. Voor de omrekening van een vezelconcentratie uitgedrukt in `aantal vezels per kubieke meter' naar een vezelconcentratie uitgedrukt in `aantal vezels per milliliter', wordt de getalwaarde van de vezelconcentratie uitgedrukt in `aantal vezels per kubieke meter' gedeeld door 106.
- de vermelding "M" duidt aan dat bij de blootstelling boven de grenswaarde irritatie optreedt of er gevaar bestaat voor acute vergiftiging. Het werkproc�d� moet zo zijn ontworpen dat de blootstelling de grenswaarde nooit overschrijdt. Bij een controle geldt dat de bemonsterde periode zo kort mogelijk moet zijn om een betrouwbare meting te kunnen verrichten. Het meetresultaat wordt dan gerelateerd aan de beschouwde periode.
(8) Tijdens de blootstellingsmonitoring voor kwik en zijn tweewaardige anorganische verbindingen moet rekening worden gehouden met relevante biologischemonitoring-technieken in aanvulling op de grenswaarde voor beroepsmatige blootstelling.
(9) Bij de keuze van een geschikte blootstellingsmonitoringmethode dient rekening gehouden te worden met eventuele beperkingen en interferenties door de aanwezigheid van andere zwavelverbindingen.
(10) Grenswaarde voor kortstondige blootstelling in verhouding tot een referentieperiode van 1 minuut.
```

### wellbeing-at-work-code-2017 p-461162a8f360ff127ab22a54 (cited by lk-83561780-a7ff-4453-a428-c96247d069ff, lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
(11) Voor ondergrondse mijnbouw en tunnelbouw is de grenswaarde van toepassing met ingang van 21 februari 2026.
(12) Tijdens de monitoring van de blootstelling moet rekening worden gehouden met de relevante, door het Wetenschappelijk Comit� inzake grenswaarden voor beroepsmatige blootstelling aan chemische agentia (SCOEL) voorgestelde, biologische monitoringwaarden.
(13) Met NCO worden de functionele isocyanaatgroepen van de diisocyanaatverbindingen bedoeld.
B. Keuze van de meetmethode
Bij het uitvoeren van de metingen wordt bij voorkeur, in de volgorde, gebruik gemaakt van:
1� referentiemethoden: dit zijn methoden waarvan het gebruik door een reglementering wordt voorgeschreven;
2� genormaliseerde methoden: dit zijn methoden die door de nationale of internationale normalisatie-instituten of instellingen worden gepubliceerd;
3� methoden gepubliceerd door in de arbeidshygi�ne gespecialiseerde instellingen;
4� in huis gevalideerde methoden: dit zijn methoden die geheel of gedeeltelijk zelf ontworpen of aangepast zijn en waarvoor aangetoond is dat zij voldoen aan voor de gebruikte techniek relevante eisen.
Voor zover ze relevant zijn voor de te verrichten metingen of analyses, wordt gebruik gemaakt van de volgende Europese normen:
Nummer Onderwerp
NBN EN 481 Definities - deeltjesgrootteverdeling
NBN EN 13205-1 tot en met NBN EN 13205-6) Beoordeling van prestaties van instrumenten voor meting van deeltjes in lucht
NBN EN 482 Algemene eisen gesteld aan meetmethoden
NBN EN 689 Meetstrategie
NBN EN ISO 23320 Diffusieve bemonsteraars voor gassen en dampen
NBN EN ISO 22065 Buisjes voor pompen (actieve monsterneming van gassen en dampen)
NBN EN ISO 17621 Kortetermijndetectorbuisjes
NBN EN ISO 13137 Pompen voor persoonlijke monsterneming
NBN EN 1540 Terminologie
```

### wellbeing-at-work-code-2017 p-2279e403a9e7a055543df986 (context by lk-83561780-a7ff-4453-a428-c96247d069ff)

```text
Art. VI.1-48. � 1. Een grenswaarde wordt nageleefd indien uit de beoordeling blijkt dat de blootstelling de grenswaarde niet overschrijdt.
Indien de verzamelde gegevens niet volstaan om op betrouwbare wijze vast te stellen of de grenswaarden worden nageleefd, moeten zij worden aangevuld met metingen op de arbeidsplaats.
� 2. Blijkt uit de beoordeling dat een grenswaarde niet wordt nageleefd, dan :
1� moeten de oorzaken van de overschrijding onverwijld worden vastgesteld en dienen er onmiddellijk maatregelen te worden uitgevoerd om verbetering te brengen in de situatie;
2� moet de situatie vervolgens opnieuw worden beoordeeld.
� 3. Indien uit de beoordeling blijkt dat de grenswaarden worden nageleefd, moeten daarna met passende tussenpozen, bepaald in overleg met het Comit� en met de interne of externe dienst, controlemetingen worden verricht.
Hoe dichter de gemeten concentratie bij de grenswaarde ligt, hoe vaker deze controlemetingen plaats moeten hebben.
� 4. Indien uit de beoordeling blijkt dat de grenswaarden, gezien het soort arbeidsproces, op langere termijn worden nageleefd en een ingrijpende wijziging van de omstandigheden op de arbeidsplaats die tot een verandering van de blootstelling van de werknemers zou kunnen leiden, niet werd aangebracht, dan kan de frequentie van de controlemetingen om na te gaan of de grenswaarden worden nageleefd, worden verminderd.
In dit geval dient regelmatig te worden nagegaan of de resultaten van deze beoordeling nog steeds gelden.
De vermindering van de frequentie van de controlemetingen gebeurt volgens de regels vastgesteld in artikel VI.1-18, tweede lid.
```

### wellbeing-at-work-code-2017 p-0ccc508d59411d40ac3c8ec4 (cited by lk-83561780-a7ff-4453-a428-c96247d069ff)

```text
Art. VI.1-49. De metingen die verricht worden in het kader van de beoordeling van de blootstelling aan chemische agentia op het werk moeten, voldoen aan de eisen gesteld in de artikelen VI.1-50 tot VI.1-58.
```

### wellbeing-at-work-code-2017 p-16157e435ada219dd264b671 (cited by lk-83561780-a7ff-4453-a428-c96247d069ff)

```text
Art. VI.1-50. Bij de keuze van een meetmethode worden de technische regels bedoeld in bijlage VI.1-1, B, 1 nageleefd.
```

### wellbeing-at-work-code-2017 p-bc0c14ff4db2125512c85eed (context by lk-83561780-a7ff-4453-a428-c96247d069ff)

```text
Art. VI.1-51. De monsterneming wordt verricht door :
1� de werkgever; of
2� de bevoegde preventieadviseur; of
3� de afgevaardigde(n) van het erkend laboratorium, indien voor de meting een beroep wordt gedaan op een erkend laboratorium.
De werknemers en het Comit� worden actief betrokken en geraadpleegd bij de organisatie en de uitvoering van de monsterneming, onder meer om de mogelijkheid te bieden de representativiteit van de metingen voor normale werkomstandigheden na te gaan.
In geval van betwisting betreffende de monsterneming wordt deze toevertrouwd aan een erkend laboratorium.
```

### wellbeing-at-work-code-2017 p-780769b1e5d947c074a3d446 (context by lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
Art. VI.1-56. Wanneer blijkt dat de monsterneming niet correct werd uitgevoerd, bijvoorbeeld bij gebruik van een niet geschikt monsternemingsmedium of een ongeschikt debiet, weigert het laboratorium de analyse uit te voeren.
Het laboratorium ontvangt alle ter zake doende gegevens om een correcte analyse uit te voeren.
Het laboratorium bewaart alle basisgegevens van de analyse gedurende minstens vijf jaar.
Wanneer blijkt dat het laboratorium niet voldaan heeft aan de algemene kwaliteitseisen, herhaalt het de analyse van de monsters of van soortgelijke monsters zonder kosten voor de klant.
De kwaliteitseisen worden vooraf schriftelijk vastgelegd door de klant en het laboratorium op basis van beoordelingsmethodes, werkwijzen en metingen die beantwoorden aan de algemene performantievereisten en die het mogelijk maken betrouwbare en bruikbare resultaten te bekomen.
```

### wellbeing-at-work-code-2017 p-a2e09c14d418589d63bead2d (cited by lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
Art. VI.1-57. De werkgever stelt een verslag op over de metingen die tot doel hebben de blootstelling te vergelijken met de grenswaarde.
Wanneer van het agens geen grenswaarde is vastgesteld, wordt als referentie een grenswaarde gebruikt van een agens waarvan de fysicochemische en toxicologische eigenschappen volgens de huidige stand van de wetenschappelijke kennis dermate gelijkaardig zijn dat de grenswaarde ervan als een referentie kan worden gebruikt.
Wanneer voor de metingen een beroep wordt gedaan op een erkend laboratorium, maakt het verslag van het laboratorium integraal deel uit van het verslag van de werkgever.
De inhoud van het verslag over de meting moet voldoen aan de eisen van de gebruikte metingsmethode en van de norm NBN EN 689. Het verslag bevat onder meer de elementen opgenomen in bijlage VI.1-1, D.
Ingeval de analyse wordt uitbesteed draagt het externe laboratorium de verantwoordelijkheid voor het verslag van de analyse.
De werkgever draagt de verantwoordelijkheid voor het volledige verslag van de meting, tenzij hij de meting heeft uitbesteed aan een erkend laboratorium.
```

### wellbeing-at-work-code-2017 p-7e5e3f75c83ccee2a4f92def (context by lk-928310d7-1e24-4c94-8106-ab62471439a8)

```text
Art. VI.1-58. De laboratoria die analyses verrichten van dergelijke monsters, nemen deel aan interlaboratoriumvergelijkingen of vakbekwaamheidsprogramma's, of verrichten analyses van proefmonsters wanneer de algemene directie TWW erom verzoekt.
Wanneer de resultaten van een laboratorium dat deelneemt aan deze proeven of programma's onvoldoende zijn, kunnen de verslagen van het laboratorium ongeldig worden verklaard en in dat geval dienen de hierop betrekking hebbende metingen te worden overgedaan, zonder kosten voor de klant. De herhaling van de metingen gebeurt slechts nadat het laboratorium heeft aangetoond dat het de analysetechniek beheerst. De criteria die voor de beoordeling van de resultaten van de proeven worden gebruikt, worden v��r de proef vastgelegd.
TITEL 2. [1 - Kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen]1
----------
(1)<KB 2023-07-02/02, art. 3, 024; Inwerkingtreding : 28-07-2023>
```

