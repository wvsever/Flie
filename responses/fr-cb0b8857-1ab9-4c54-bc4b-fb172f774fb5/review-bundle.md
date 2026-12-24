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
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff

- inputSha256: `c786614f1779cf26159c6eeb5c6f6a9eafb99909d39c589a57d663b76f021c8a`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-6108a3b54a9478f672146a7a (cited), flemish-vlarel-2010/p-bba54f7b5435db6a4d364188 (cited), flemish-vlarel-2010/p-f921c29a4d0cd91561fbcd8a (cited), flemish-vlarel-2010/p-3fc569c64ec3090ecc83d8da (context), flemish-vlarel-2010/p-91db95012c8ec3f0330593ff (context), flemish-vlarel-2010/p-b6f058103c3f2bbe9f2f64e5 (cited), flemish-vlarel-2010/p-b14491bafda3391d2d3bff9a (cited), flemish-vlarel-2010/p-8df62ed7174100cace2313f2 (context), flemish-vlarel-2010/p-a879a1b49469f0fffe17d091 (context), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (cited), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (context), flemish-vlarel-2010/p-041e400e21bc3697944bd620 (context), flemish-vlarel-2010/p-b53e1afb2c75ab96cbc14ece (cited), flemish-vlarel-2010/p-f7303587a0275ae8a3cf6602 (cited), flemish-vlarel-2010/p-740f522dd82d6aab540b7dca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff","kind":"obligation","title":"VLAREL art. 53/4, §§ 1 and 2 (signing of soil remediation expert reports, wording from 1 April 2019): reports drawn up for the tasks of a type 1 soil remediation expert are signed by at least one person holding the individual signing authority based on the module 1 certificate of the supplementary training for soil remediation experts, and those of a type 2 expert by at least one person holding the authority based on the module 2 certificate; the head of OVAM's soil management division grants that authority on request (module 1: reports; module 2: reports and projects)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-bba54f7b5435db6a4d364188","versionStart":"2019-04-01","quote":"De verslagen en rapporten, opgesteld in het kader van de taken van de bodemsaneringsdeskundige van type 1, worden ondertekend door minstens één persoon als vermeld in artikel 53/3, § 1, 10°, a)."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-bba54f7b5435db6a4d364188","versionStart":"2019-04-01","quote":"De verslagen en rapporten, opgesteld in het kader van de taken van de bodemsaneringsdeskundige van type 2, worden ondertekend door minstens één persoon als vermeld in artikel 53/3, § 1, 10°, b)."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-f921c29a4d0cd91561fbcd8a","versionStart":"2019-04-01","quote":"Het afdelingshoofd van de afdeling, bevoegd voor bodembeheer, verleent op aanvraag de bevoegdheid om verslagen en rapporten van de bodemsaneringsdeskundige te ondertekenen aan de personen die in het bezit zijn van een getuigschrift van de aanvullende vorming voor bodemsaneringsdeskundigen, module 1."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f921c29a4d0cd91561fbcd8a","versionStart":"2019-04-01","quote":"Het afdelingshoofd van de afdeling, bevoegd voor bodembeheer, verleent op aanvraag de bevoegdheid om verslagen, rapporten en projecten te ondertekenen aan de personen die in het bezit zijn van een getuigschrift van de aanvullende vorming voor bodemsaneringsdeskundigen, module 2."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"a) als het gaat om een bodemsaneringsdeskundige van type 1 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-b14491bafda3391d2d3bff9a","versionStart":"2025-01-23","quote":"b) als het gaat om een bodemsaneringsdeskundige van type 2 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-6108a3b54a9478f672146a7a","versionStart":"2019-04-01","quote":"ART. 53/4. (vanaf 2019-04-01)"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-b53e1afb2c75ab96cbc14ece","versionStart":"2013-05-03","quote":"krijgen van rechtswege uiterlijk tot 31 december 2017 de handtekeningsbevoegdheid, vermeld in artikel 53/4, § 2, eerste lid, van dit besluit, met behoud van de toepassing van artikel 53/4, § 3, van dit besluit."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-f7303587a0275ae8a3cf6602","versionStart":"2013-05-03","quote":"krijgen van rechtswege uiterlijk tot 31 december 2017 de handtekeningsbevoegdheid, vermeld in artikel 53/4, § 2, tweede lid, van dit besluit, met behoud van de toepassing van artikel 53/4, § 3, van dit besluit."}],"actor":{"text":"A recognised soil remediation expert of type 1 or type 2 and the persons who sign its reports.","evidenceIds":["e1","e2"]},"action":{"text":"Reports drawn up for a type 1 expert's tasks are signed by at least one person as referred to in art. 53/3, § 1, 10°, a) (module 1-based individual signing authority under art. 53/4, § 2, first paragraph); those for a type 2 expert's tasks by at least one person as referred to in art. 53/3, § 1, 10°, b) (module 2-based authority under art. 53/4, § 2, second paragraph).","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"The head of OVAM's soil management division grants signing authority on request to holders of the certificate of the supplementary training for soil remediation experts, module 1 (reports) or module 2 (reports and projects).","evidenceIds":["e3","e4","e8"]}],"timing":[{"text":"Art. 53/4 wording in force from 1 April 2019.","evidenceIds":["e7"]},{"text":"Expired transitional rule: persons granted signing authority under former VLAREBO art. 36, 6° held the module 1 or module 2 authority by law until 31 December 2017 at the latest (VLAREL arts. 103/2 and 103/3); it no longer applies.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"At least one signing person.","evidenceIds":["e1","e2"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Annex 17 says module 1 covers soil legislation, the exploratory soil investigation standard procedure, the soil movement (grondverzet) standard procedures and codes of good practice (study of the receiving soil, technical report) and the CMA, and module 2 the other standard procedures; each module is at least 30 hours and ends with an exam. This was read but not quoted.","For a construction company receiving a technical report or soil investigation, the text supports recording the signer's name as text; Flie cannot check signing authority and must not mark the report as valid because a name is present.","The exam order and lapse of signing authority after a serious or repeated error (art. 53/4, § 3) and the expert's duty to have at least one such signer (art. 53/3, § 1, 10°) are separate records split from the same original; a type 1 or type 2 expert's recognition lapses after ninety days without such a signer (lk-7d67a560-96d0-4bf9-847d-2d2765587650).","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Added in the Fable review of 10 December 2026: art. 4, § 1, 31° (the division competent for soil management is the Soil Management division of OVAM) is quoted from the art. 4 version that ends on 31 December 2026; the version from 1 January 2027 keeps the same wording of 31° (passage p-2bdcd3c7fe1ec29387601495).","LR5 improvement 2026-12-16: split from the compound record lk-1d08c8ca-793d-4a58-ade5-2218425828df, which two blind Opus initial reviews (run-lr5-opus-w19-55e7-a and -b, package lp-55e7a1b26da442fe97ef25a1) found joined the art. 53/4, §§ 1-2 signing rule, the separate art. 53/4, § 3 exam order and lapse (different actor, trigger and consequence) and the art. 53/3, § 1, 10° usage requirement (separate article, wording from 23 January 2025); this record states the art. 53/4, §§ 1-2 signing rule and the grant of signing authority, with the expired transitional rule of arts. 103/2-103/3 added after reviewer remarks. Quotations re-checked against the archived VLAREL text; art. 53/4 (from 1 April 2019) and art. 53/3 (from 23 January 2025) are the only archived wordings. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d08c8ca-793d-4a58-ade5-2218425828df","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 53/4, §§ 1-2 (who signs type 1 and type 2 reports; grant of signing authority)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 4 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-16cc5f78-7f0c-44c9-87e2-77f391f39c91

- inputSha256: `9b7d4d70dc4611cd14e20e9ccd50ff53c052979eca581bf635a4dc4e626b121f`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-aa5c483ecd49fc768f797713 (context), flemish-vlarema-2012/p-be8bca91ed8e8c64858a9c1a (cited), flemish-vlarema-2012/p-5e7e1a3efaa1d73af59f0fbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-16cc5f78-7f0c-44c9-87e2-77f391f39c91","kind":"threshold","title":"VLAREMA art. 5.2.16.7 (version from 1 July 2024 to 31 December 2026): every 10 m3 batch of mixed construction and demolition waste offered for incineration, landfill or cleaning may hold at most three pieces each of recyclable paper and cardboard, wood, inert rubble, EPS and hard plastics over 0.5 m2, three metal pieces over 0.25 m2 or 1 m, 60 litres of inert rubble, and zero tyres, hazardous waste, WEEE, asbestos-cement, asbestos-containing or asbestos-suspect materials, non-tar asphalt rubble or unfit foundation material over 60 mm, cellular concrete over 60 mm and plasterboard over 0.5 m2","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-be8bca91ed8e8c64858a9c1a","versionId":"1499387","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"Elke willekeurige partij van 10 m³ gemengd bouw- en sloopafval ongeacht de dichtheid, die al dan niet na verdere uitsortering wordt aangeboden voor verbranden, storten of reinigen, mag maximaal samengesteld zijn uit:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-be8bca91ed8e8c64858a9c1a","versionId":"1499387","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 0,5 m²;\nb) maximum dertig liter samen verpakt papier en karton;\nc) maximum drie stukken houtafval met een oppervlakte van meer dan 0,5 m² met inbegrip van stukken houtafval waar metalen aan vastgemaakt zijn;\nd) maximum dertig liter samen verpakt houtafval;\ne) maximum drie stukken groenafval met een lengte van meer dan 0,5 m;\nf) maximum zestig liter samen verpakt groenafval;\ng) maximum drie stukken metaal met een oppervlakte van meer dan 0,25 m² of met een lengte van meer dan 1 m;\nh) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 0,25 m2;\ni) maximum drie stukken inert puin met een oppervlakte van meer dan 0,5 m²;\nj) maximum zestig liter inert puinafval;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-be8bca91ed8e8c64858a9c1a","versionId":"1499387","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"k) maximum één pakket transparante of witte kunststoffolie van meer dan 30 liter;\nl) maximum drie stukken EPS en recycleerbare harde kunststoffen met een oppervlakte van meer dan 0,5 m2;\nm) maximum vijftig stukken PMD;\nn) nul afvalbanden;\no) nul stukken gevaarlijk afval, AEEA, kga, asbestcement en asbesthoudende en asbestverdachte materialen;\np) Nul stukken niet-teerhoudend asfaltpuin, funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden met een korrelgrootte boven 60 mm;\nq) Nul stukken cellenbeton met een korrelgrootte boven 60 mm;\nr) Nul stukken gipskartonplaten, gipsblokken met een oppervlakte van meer dan 0,5m²;"}],"actor":{"text":"Whoever offers mixed construction and demolition waste for incineration, landfill or cleaning after any sorting (in practice the sorting installation, collector or processor).","evidenceIds":["e1"]},"action":{"text":"Ensures each 10 m3 batch of mixed construction and demolition waste meets the listed piece and volume limits before incineration, landfill or cleaning.","evidenceIds":["e1"]},"quantities":[{"text":"Per 10 m3: at most 3 pieces of recyclable paper and cardboard over 0.5 m2 and 30 litres packed; 3 pieces of wood over 0.5 m2 (including wood with metal attached) and 30 litres packed; 3 pieces of green waste over 0.5 m and 60 litres packed; 3 metal pieces over 0.25 m2 or 1 m; 3 textile pieces over 0.25 m2; 3 inert rubble pieces over 0.5 m2 and 60 litres of inert rubble.","evidenceIds":["e2"]},{"text":"Per 10 m3: one package of transparent or white film over 30 litres, 3 pieces of EPS and hard plastics over 0.5 m2, 50 pieces of PMD; zero tyres, hazardous waste, WEEE, small hazardous waste, asbestos-cement and asbestos-containing or asbestos-suspect materials, non-tar asphalt rubble and unfit foundation material over 60 mm, cellular concrete over 60 mm, and plasterboard or gypsum blocks over 0.5 m2.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.2.16.7 is shown in its version from 1 July 2024 to 31 December 2026. The archived file holds a future version from 1 January 2027 (Codex ID 1499392, not in the passage index) which, read in the raw file, adds s) zero pieces of glass wool and rock wool over 0.5 m2 and t) zero pieces of bituminous roofing or sealing material over 0.5 m2. Re-check from 1 January 2027.","The limits apply to the waste leaving the last sorting step (art. 5.2.16.6 § 3, read but not claimed); a contractor's own duty is separate collection under art. 4.3.2 and the mixed-container conditions of art. 4.3.2 § 5 (lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0).","For Flie: these numbers could explain to the office why a mixed container was refused or surcharged; they are not a site checklist for workers and Flie does not assess containers.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.2.16.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 5.2.16.7 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2908c1f7-0be6-4230-9760-ae1c0b22323c

- inputSha256: `9b67a0192612596878ccec757d8947217172b09220cd3ea4e1800d9bf0dfd0da`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91db95012c8ec3f0330593ff (cited), flemish-vlarel-2010/p-b6f058103c3f2bbe9f2f64e5 (cited), flemish-vlarel-2010/p-b14491bafda3391d2d3bff9a (cited), flemish-vlarel-2010/p-8df62ed7174100cace2313f2 (context), flemish-vlarel-2010/p-b3fa8c505d49f9c73182ea88 (context), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (cited), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2908c1f7-0be6-4230-9760-ae1c0b22323c","kind":"obligation","title":"VLAREL art. 53/3, § 1, 10° (usage requirement of a recognised soil remediation expert, wording from 23 January 2025): a recognised type 1 soil remediation expert has at least one person with the individual signing authority of art. 53/4, § 2, first paragraph (module 1), and a type 2 expert at least one person with the authority of art. 53/4, § 2, second paragraph (module 2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"De erkende bodemsaneringsdeskundige, vermeld in artikel 6, 6° :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"a) als het gaat om een bodemsaneringsdeskundige van type 1 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-b14491bafda3391d2d3bff9a","versionStart":"2025-01-23","quote":"b) als het gaat om een bodemsaneringsdeskundige van type 2 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-91db95012c8ec3f0330593ff","versionStart":"2025-01-23","quote":"ART. 53/3. (vanaf 2025-01-23)"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;"}],"actor":{"text":"A recognised soil remediation expert (art. 6, 6°) of type 1 or type 2.","evidenceIds":["e1"]},"action":{"text":"Has at its disposal at least one person with individual signing authority: module 1-based (art. 53/4, § 2, first paragraph) for a type 1 expert; module 2-based (art. 53/4, § 2, second paragraph) for a type 2 expert.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The signing authority is granted on request by the head of OVAM's soil management division (art. 53/4, § 2; see the sibling successor record).","evidenceIds":["e2","e3","e5"]}],"timing":[{"text":"Art. 53/3 wording in force from 23 January 2025.","evidenceIds":["e4"]}],"quantities":[{"text":"At least one person.","evidenceIds":["e2","e3"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","The other usage requirements of art. 53/3, § 1 (1°-5°, 11°-13°) and § 2 are stated in lk-87b6d2f8-922e-425d-a848-492856161abf; the consequence of not having such a signer for ninety consecutive days (lapse of the recognition by law, art. 55) is stated in lk-7d67a560-96d0-4bf9-847d-2d2765587650 for the art. 55 version to 31 December 2026.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Added in the Fable review of 10 December 2026: art. 4, § 1, 31° (the division competent for soil management is the Soil Management division of OVAM) is quoted from the art. 4 version that ends on 31 December 2026; the version from 1 January 2027 keeps the same wording of 31° (passage p-2bdcd3c7fe1ec29387601495).","LR5 improvement 2026-12-16: split from the compound record lk-1d08c8ca-793d-4a58-ade5-2218425828df, which two blind Opus initial reviews (run-lr5-opus-w19-55e7-a and -b, package lp-55e7a1b26da442fe97ef25a1) found joined the art. 53/4, §§ 1-2 signing rule, the separate art. 53/4, § 3 exam order and lapse (different actor, trigger and consequence) and the art. 53/3, § 1, 10° usage requirement (separate article, wording from 23 January 2025); this record states the art. 53/3, § 1, 10° requirement that the expert has at least one signer of the right module. Quotations re-checked against the archived VLAREL text; art. 53/4 (from 1 April 2019) and art. 53/3 (from 23 January 2025) are the only archived wordings. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d08c8ca-793d-4a58-ade5-2218425828df","evidenceIds":["e2","e3"],"note":"Atomic successor: art. 53/3, § 1, 10° (the expert has at least one person with the required signing authority)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 4 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b

- inputSha256: `dfe9ec88f01f5d6fdf66b68d6631044dd6070718fd63624c735758769ad807f1`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b","kind":"obligation","title":"VLAREL art. 53/6, 8° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company keeps available for the supervisors an inventory of all works carried out in the last five years, each with the unique code obtained from the Databank Ondergrond Vlaanderen, a drilling report and the date of the permit or acknowledged notification or a statement that the works concerned a non-classified installation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Keep an inventory of all works carried out in the last five years available for the supervisors.","evidenceIds":["e2"]},"conditions":[{"text":"The inventory gives, per work, the unique DOV code, a drilling report and the date of the permit or acknowledged notification, or a statement that the work concerned a non-classified installation.","evidenceIds":["e2"]}],"timing":[{"text":"The inventory covers the works of the last five years.","evidenceIds":["e2"]}],"quantities":[{"text":"Five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 8° (inventory kept for the supervisors). Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 8°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 53/6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 53/6 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-73d10082-ebcc-4a4c-8473-346b33111f5c

- inputSha256: `15c047b7f7406a6df7665d021d15c1f609b5fca6484b1d56368bf76283116d37`
- dependencyDigests: `{"lk-350fb01c-bd2e-4094-9bf9-ddac02c57636": "bc945c23eadd63dc41b865c092c1e7866919e098469118e2c323d0cfc54a2c04"}`
- passages: flemish-vlarel-2010/p-7a638b41063392e22465d023 (context), flemish-vlarel-2010/p-396accb1a31fa2a2c575874f (cited), flemish-vlarel-2010/p-f8e0d81f68f9bcd790a21191 (context), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73d10082-ebcc-4a4c-8473-346b33111f5c","kind":"obligation","title":"VLAREL art. 8, 1° and 2° (wording from 4 October 2014), with art. 32, § 3: as general recognition conditions for every recognition listed in art. 6, the applicant (and, where applicable, the natural persons who must be named in the application) may not have incurred a criminal conviction in a member state of the European Economic Area for environmental offences linked to the use of the recognition in the three years before the application, and no recognition of the applicant with the same object may have been withdrawn under art. 54, § 1, 2°, for breach of use requirements in the two years before the application; recognition by right does not apply to persons who do not meet these general conditions","actor":{"text":"The applicant for a VLAREL recognition and, where applicable, the natural persons whose identity must be stated in the application; through art. 32, § 3 also persons who would otherwise be recognised by right.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Meet the general recognition conditions: no criminal conviction in an EEA member state for environmental offences linked to the use of the recognition in the three years before the application, and no withdrawal of a recognition of the applicant with the same object under art. 54, § 1, 2°, in the two years before the application.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The two-year bar applies only to a withdrawal ('opgeheven') under art. 54, § 1, 2°, for breach of one or more general or special use requirements, of a recognition with the same object.","evidenceIds":["e2"]},{"text":"The three-year bar applies only to a criminal conviction in an EEA member state for environmental offences linked to the use of the recognition.","evidenceIds":["e3"]}],"timing":[{"text":"Both periods are counted back from the recognition application: three years (conviction) and two years (withdrawal) before it.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Three years before the application for a conviction; two years before the application for a withdrawal under art. 54, § 1, 2°.","evidenceIds":["e2","e3"]}],"limitations":["Art. 8 sets general conditions for every recognition of art. 6; art. 54, § 1, 1° allows suspension or withdrawal when a general or special recognition condition is no longer met (lk-350fb01c-bd2e-4094-9bf9-ddac02c57636).","How the bar works for a person recognised by right whose proof of recognition is issued without an application is not stated beyond art. 32, § 3; the reference point for the periods in that case is unknown.","Art. 32, § 3 is quoted from the version from 2 March 2025 to 31 December 2026; the version from 1 January 2027 keeps the same sentence (passage p-f3fa961199e40ec881d162ff). Art. 8 is quoted from its wording from 4 October 2014, with no later version in the archive.","Not triggered: a withdrawal for another ground (for example art. 54, § 1, 1° or 3°), a suspension rather than a withdrawal, or a withdrawal more than two years before the application does not trigger 2°; a conviction more than three years before the application, or one unrelated to the use of the recognition, does not trigger 1°.","LR5 improvement 2026-12-11: split from the compound record lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe, which two blind Opus initial reviews of package lp-50b3572888de8c9d364813c2 (sessions run-lr5-opus-w1-50b3-a and -b, 11 December 2026) found joined independently amendable provisions with different actors or triggers. This record carries only art. 8, 1° and 2°, read with art. 32, § 3: conditions on a later applicant, a different actor and trigger from the art. 54 power (MAJOR finding of review a); the reference point of the periods and the art. 32, § 3 effect are added (minor finding of review b); the original keeps its text, evidence and history.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"De volgende algemene erkenningsvoorwaarden gelden voor alle erkenningen, vermeld in artikel 6:"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-396accb1a31fa2a2c575874f","versionStart":"2014-10-04","quote":"1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."}],"relationships":[{"type":"SPLIT_FROM","target":"lk-da7e7b51-a2a2-422b-85b0-c9b03019e7fe","evidenceIds":["e2","e3"],"note":"Successor for the art. 8 re-application bars of the compound art. 54 and art. 8 record."},{"type":"DEPENDS_ON","target":"lk-350fb01c-bd2e-4094-9bf9-ddac02c57636","evidenceIds":["e2"],"note":"The two-year bar turns on a withdrawal 'met toepassing van artikel 54, §1, 2°', the power recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 32, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 32 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71

- inputSha256: `fffca675be6ddefab5168e56211406ac27c3a4b770c8e90a1a556d67e90d1e4e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71","kind":"obligation","title":"VLAREL art. 53/6, 9° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company sends at least every two months, through a Databank Ondergrond Vlaanderen web application, an inventory of the works carried out in the past period, with the drilling reports delivered digitally in the format set by the Databank Ondergrond Vlaanderen","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Send, through the DOV web application, an inventory of the works carried out in the past period.","evidenceIds":["e2"]},"conditions":[{"text":"The drilling reports are delivered digitally in the format set by DOV.","evidenceIds":["e2"]}],"timing":[{"text":"At least every two months.","evidenceIds":["e2"]}],"limitations":["Flie sends nothing to the Databank Ondergrond Vlaanderen; a drilling company would file there itself. Flie could at most show which works still lack a DOV code, as company-entered data.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 9° (periodic DOV inventory). Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 9°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 53/6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 53/6 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8f0471c2-10cd-4495-aada-9e140a4ccad0

- inputSha256: `6d2e4c15f0f95b3a6a90293b5e6a218a585332f6e5e6c6237e46e8bb2b118240`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f0471c2-10cd-4495-aada-9e140a4ccad0","kind":"obligation","title":"VLAREL art. 53/6, 10° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): before drilling starts, a recognised drilling company informs the client in writing, digitally or not, at least about the duties linked to the applicable environmental conditions, the groundwater levy and the water-pollution levy; for classified installations at least, where applicable, VLAREM II chapters 4.1, 5.53 and 5.55 and chapter 2 of title IV of the Integrated Water Policy Decree; for non-classified installations at least VLAREM II section 6.9.1 and, where applicable, that chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)); its client is the recipient of the information, not a duty-holder.","evidenceIds":["e1"]},"action":{"text":"Inform its client in writing (digital or not), before the start of drilling, at least about the duties linked to the applicable environmental conditions, the groundwater levy and the water-pollution levy.","evidenceIds":["e1"]},"conditions":[{"text":"For classified installations: at least VLAREM II chapters 4.1, 5.53 and 5.55 and title IV, chapter 2 of the Integrated Water Policy Decree, where applicable.","evidenceIds":["e2"]},{"text":"For non-classified installations: at least VLAREM II section 6.9.1 and, where applicable, that decree chapter.","evidenceIds":["e3"]},{"text":"The minister may lay down further rules on the content of this information duty.","evidenceIds":["e4"]}],"timing":[{"text":"Before the start of the drilling works.","evidenceIds":["e1"]}],"limitations":["Whether the minister has laid down further rules was not checked.","A main contractor that hires a recognised drilling company for site dewatering is the 'client' here; the text does not say who keeps the written information.","A work-order attachment in Flie could hold this written information, but Flie must not generate legal content claiming it satisfies the duty.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): point 10° with its three subparagraphs keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b). No successor proposition is needed because the quoted wording does not change.","LR5 improvement 2026-12-23: the actor is now the recognised drilling company alone; point 10° puts the duty on it ('informeert de klant', e1) and names the client only as the recipient.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 53/6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 53/6 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-951e3238-8357-4e29-9c60-4abca79371c0

- inputSha256: `a0b30ea9aa3e2ac2045b3902e80c82812c6932bd50171f1e58bfecf34f92f32b`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (cited), flemish-vlarel-2010/p-fdbec172faf38469268285e4 (context), flemish-vlarel-2010/p-39ded1b0d6304d78e4d5a29a (cited), flemish-vlarel-2010/p-e037c76115c398a01b18c8e1 (context), flemish-vlarel-2010/p-3055dffbba9b9d5451d8814c (cited), flemish-vlarel-2010/p-43c656f01510132aba3e3a4d (context), flemish-vlarel-2010/p-51b97d46d0a78c39a0e3e32e (context), flemish-vlarel-2010/p-eec6b26d15613f505dd4f0a5 (cited), flemish-vlarel-2010/p-1921b3b3cb2c3beb7a945231 (context), flemish-vlarel-2010/p-ed0c7883cb3b61c89f0314b2 (context), flemish-vlarel-2010/p-88290070ae0c9d89f8471381 (cited), flemish-vlarel-2010/p-92f439ed280ca7994923da4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-951e3238-8357-4e29-9c60-4abca79371c0","kind":"obligation","title":"VLAREL arts. 14 and 32, § 2, 1° (wording from 26 November 2022 and 2 March 2025): a liquid-fuel technician (art. 6, 2°, a)) is recognised by right, without an individual decision, if he is a natural person holding a certificate of competence for liquid fuel issued by a recognised training centre after the training and exam; if the certificate is older than five years he must also prove a passed refresher course; the recognition starts on the date its use is notified to the competent authority with the annex 19 identification data","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-39ded1b0d6304d78e4d5a29a","versionStart":"2022-11-26","quote":"1° een natuurlijke persoon zijn;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-39ded1b0d6304d78e4d5a29a","versionStart":"2022-11-26","quote":"2° in het bezit zijn van een certificaat van bekwaamheid inzake vloeibare brandstof, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, b), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het examen, vermeld in artikel 43, § 1."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-39ded1b0d6304d78e4d5a29a","versionStart":"2022-11-26","quote":"Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-526068b0af03f07f67f4407e","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-3055dffbba9b9d5451d8814c","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-eec6b26d15613f505dd4f0a5","versionStart":"2024-07-01","quote":"De technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk met betrekking tot de centrale stooktoestellen, gevoed met vloeibare brandstof"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-88290070ae0c9d89f8471381","versionStart":"2024-07-01","quote":"1° een schriftelijk theoretisch deel;\n2° een praktische proef;\n3° een mondeling theoretisch deel;\n4° een onderdeel over de kennis van de Vlaamse wetgeving en de daarin opgenomen terminologie;"}],"actor":{"text":"A person who wants to work as a recognised liquid-fuel technician (art. 6, 2°, a)).","evidenceIds":["e1"]},"action":{"text":"Be a natural person holding a certificate of competence for liquid fuel, issued by a training centre recognised under art. 6, 4°, b), after following the training and passing the exam; the person is then recognised by right.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"If the certificate is more than five years older than the date the exam was passed, proof of a followed refresher course and passed refresher exam at a recognised training centre is also needed.","evidenceIds":["e4"]},{"text":"Recognition by right does not apply to a person who does not meet the general recognition conditions of art. 8 (no criminal conviction for related environmental offences in the three years before, no revocation of the same recognition in the two years before).","evidenceIds":["e6"]},{"text":"The exam has a written theory part, a practical test, an oral theory part and a part on Flemish legislation and its terminology.","evidenceIds":["e8"]}],"timing":[{"text":"The recognition takes effect on the date the use of the recognition is notified to the competent authority together with the identification data of annex 19.","evidenceIds":["e5"]}],"quantities":[{"text":"Technical training of 24 hours of theory and 44 hours of practice on central heating appliances fed with liquid fuel (guide values).","evidenceIds":["e7"]}],"limitations":["The phrase 'dde bevoegde afdeling' is quoted as it appears in the archived text (typing error in the source).","The duties that follow recognition are in VLAREL art. 40 (separate proposition) and in the heating decree of 8 December 2006, which was not read here.","For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 32, § 2, 1°, the subparagraph on when the recognition by right takes effect and § 3 keep the same wording in the art. 32 version from 1 January 2027 (passages p-e4bd613e027208511758215f, p-4e9e00198ad5a2a7f8c7170b and p-f3fa961199e40ec881d162ff), which only empties points 5° and 15° (environmental verifiers and coordinators) and drops the sentence on the coordinator's certificate. No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e1","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 32, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 32 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722

- inputSha256: `108d10ba9f32f621214f0d7563e98ae38f3605326402967ed4d314eb2e32bd7f`
- dependencyDigests: `{"lk-8a43afdf-d5d4-459a-b13d-1fb56916d123": "a2477c5551341885ac3fdc8d66442097cc8dc9c7c4cf64fb9707bfb0a52962d5"}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context), flemish-vlarem-ii-1995/p-29bcdbf5c41399bc0d098737 (context), flemish-vlarem-ii-1995/p-21a8abe9eb453e638317e326 (cited), flemish-vlarem-ii-1995/p-c173523186ba029dda012685 (context), flemish-vlarem-ii-1995/p-d39c921b1966fad187a5c447 (context), flemish-vlarem-ii-1995/p-284b0a5087c1acc8ee9a0d63 (cited), flemish-vlarem-ii-1995/p-052c41a519fa0dac1bcb47a5 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722","kind":"obligation","title":"VLAREL art. 53/6, 12° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027), read with VLAREM II art. 5.53.6.1.2, § 2 (version from 8 April 2025): a recognised drilling company sends through a Databank Ondergrond Vlaanderen web application the dewatering flow-meter data of VLAREM II art. 5.53.6.1.2, § 2 within the terms set there, that is by the third working day after a dewatering pump is placed and by the third working day after the dewatering installation is dismantled; under VLAREM II those data duties do not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:\n1° het merk en serienummer;\n2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-21a8abe9eb453e638317e326","versionStart":"2025-04-08","quote":"Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-284b0a5087c1acc8ee9a0d63","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-052c41a519fa0dac1bcb47a5","versionStart":"2025-04-08","quote":"ART. 5.53.6.1.2. (vanaf 2025-04-08)"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Send the data of VLAREM II art. 5.53.6.1.2, § 2 through the DOV web application within the terms set there.","evidenceIds":["e2"]},"conditions":[{"text":"The data are, per flow meter registering the volume pumped and returned underground, the brand and serial number and the time and meter reading at placement, and at dismantling the time and the meter reading; VLAREM II subsection 5.53.6.1 applies to activities of subrubric 53.2 of the classification list.","evidenceIds":["e3","e4","e6"]}],"exceptions":[{"text":"Transitional: the first and second subparagraphs of VLAREM II art. 5.53.6.1.2, § 2 do not apply to activities permitted or acknowledged before 1 July 2025 and started by 31 December 2026; the texts do not say whether point 12° then still requires anything for those activities.","evidenceIds":["e5"]}],"timing":[{"text":"By the third working day after a dewatering pump is placed; by the third working day after the dewatering installation is dismantled.","evidenceIds":["e3","e4"]},{"text":"VLAREM II art. 5.53.6.1.2 quoted in its version from 8 April 2025.","evidenceIds":["e7"]}],"quantities":[{"text":"Third working day after placement; third working day after dismantling.","evidenceIds":["e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Archived Codex Vlaanderen consolidation of VLAREM II (source flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic Gazette text were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","The substantive duty of VLAREM II art. 5.53.6.1.2, § 2, with its third subparagraph on moved or added flow meters, is recorded in lk-8a43afdf-d5d4-459a-b13d-1fb56916d123; this record adds only that VLAREL makes sending those data a use requirement of the recognition.","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 12°, with the terms and the transitional exclusion of VLAREM II art. 5.53.6.1.2, § 2 that the compound record left out. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 12°."},{"type":"DEPENDS_ON","target":"lk-8a43afdf-d5d4-459a-b13d-1fb56916d123","evidenceIds":["e2","e3"],"note":"Point 12° refers to the data and terms of VLAREM II art. 5.53.6.1.2, § 2, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 53/6, Art. 5.53.6.1.2, Art. 5.53.6.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 53/6 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a13034c0-0404-4b51-b573-34a8116ca389

- inputSha256: `9859f50a114fb696b7e515f4e47cbf936d1a40f5d70ee7ee3e8a1b3f53d907b7`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-45e8a7f3f8ff9be486288012 (context), flemish-vlarel-2010/p-dc930ebbf9c2aa058e2e4f90 (cited), flemish-vlarel-2010/p-526068b0af03f07f67f4407e (context), flemish-vlarel-2010/p-39ded1b0d6304d78e4d5a29a (context), flemish-vlarel-2010/p-e037c76115c398a01b18c8e1 (cited), flemish-vlarel-2010/p-21e809de639142ac5015ab75 (context), flemish-vlarel-2010/p-a5fe110411e083fc57ed8e63 (context), flemish-vlarel-2010/p-97721c61eeada040bc64d944 (cited), flemish-vlarel-2010/p-ea942948a3fdd96ef940c996 (context), flemish-vlarel-2010/p-7196979316f5f175752d82a2 (context), flemish-vlarel-2010/p-53b4b7d16024dca435d0ee0e (cited), flemish-vlarel-2010/p-88bf4082bcd167614e7fba81 (context), flemish-vlarel-2010/p-1921b3b3cb2c3beb7a945231 (context), flemish-vlarel-2010/p-62024b489daedb4a09c78691 (cited), flemish-vlarel-2010/p-b814c505a155fb26bf559d29 (context), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (context), flemish-vlarel-2010/p-aed38ff61fc47a975f6c7f93 (cited), flemish-vlarel-2010/p-f18698fe15aea237113d4cd9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a13034c0-0404-4b51-b573-34a8116ca389","kind":"obligation","title":"VLAREL arts. 15, 32, § 2, 2° and 43/1 with annex 1 (wording from 26 November 2022, 2 March 2025 and 1 July 2024): a gaseous-fuel technician (art. 6, 2°, b)) is recognised by right as a natural person holding a certificate of competence for gaseous fuel from a recognised training centre, with a refresher if the certificate is older than five years; the certificate has two levels: GI for gas appliances connected as type B or C, and GII, which adds gas boilers with a fan-assisted burner and can only be taken after GI and an electricity test","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-dc930ebbf9c2aa058e2e4f90","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-e037c76115c398a01b18c8e1","versionStart":"2022-11-26","quote":"2° in het bezit zijn van een certificaat van bekwaamheid inzake gasvormige brandstof, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, c), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het examen, vermeld in artikel 43/1, § 1."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-e037c76115c398a01b18c8e1","versionStart":"2022-11-26","quote":"Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-97721c61eeada040bc64d944","versionStart":"2014-10-04","quote":"1° technicus niveau GI met certificaat niveau GI: onderhoud en nazicht van gastoestellen aangesloten als type B en C;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-97721c61eeada040bc64d944","versionStart":"2014-10-04","quote":"2° technicus niveau GII met certificaat niveau GII: onderhoud en nazicht van gastoestellen aangesloten als type B of type C en gasketels met ventilatorbrander."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-53b4b7d16024dca435d0ee0e","versionStart":"2024-07-01","quote":"aan het examen met betrekking tot de uitbreidingsmodule GII over gasketels met ventilatorbrander kan alleen deelgenomen worden door een technicus met een certificaat van bekwaamheid inzake gasvormige brandstof niveau GI, die geslaagd is voor een voorafgaande test over elektriciteit."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-62024b489daedb4a09c78691","versionStart":"2024-07-01","quote":"De technische opleiding gasvormige brandstof, module GI, omvat 96 uur met betrekking tot gastoestellen aangesloten als type B of type C"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-e037c76115c398a01b18c8e1","versionStart":"2022-11-26","quote":"1° een natuurlijke persoon zijn;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII."}],"actor":{"text":"A person who wants to work as a recognised gaseous-fuel technician (art. 6, 2°, b)).","evidenceIds":["e1","e8"]},"action":{"text":"Be a natural person holding a certificate of competence for gaseous fuel issued by a training centre recognised under art. 6, 4°, c), after the training and exam; the person is then recognised by right.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"If the certificate is more than five years older than the date the exam was passed, proof of a passed refresher course is also needed.","evidenceIds":["e3"]},{"text":"Level GI covers maintenance and inspection of gas appliances connected as type B and C; level GII also covers gas boilers with a fan-assisted burner (ventilatorbrander).","evidenceIds":["e4","e5"]},{"text":"Only a technician holding the GI certificate who passed a prior electricity test may sit the GII exam.","evidenceIds":["e6"]},{"text":"Extending the recognition with module GII is exempt from the recognition fees.","evidenceIds":["e9"]}],"quantities":[{"text":"Module GI technical training: 96 hours on gas appliances connected as type B or C (guide value).","evidenceIds":["e7"]}],"limitations":["The GI/GII description is in the introduction to the annex 1 training programme (passage p-97721c61eeada040bc64d944, wording from 4 October 2014); whether a GI technician may lawfully service a fan-assisted gas boiler is set by the heating decree, not read here.","Recognition by right, its start date and the general conditions are the same as for the liquid-fuel technician (art. 32, § 2, second subparagraph, and § 3; see the liquid-fuel proposition).","For Flie, a recognition number, certificate category or certificate date can only be stored as the company's own unvalidated data; Flie cannot confirm a recognition with the competent authority and must not present it as verified.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 32, § 2, 2°, keeps the same wording in the art. 32 version from 1 January 2027 (passages p-e4bd613e027208511758215f, p-4e9e00198ad5a2a7f8c7170b and p-f3fa961199e40ec881d162ff), which only empties points 5° and 15° (environmental verifiers and coordinators) and drops the sentence on the coordinator's certificate; art. 54/1, § 4, 4°, keeps the same wording in the art. 54/1 version from 1 January 2027 (passages p-482fa78652b49843b57c8df2, p-05ca564b477692740f383bdc, p-299cc69857e00108a6372012, p-8b8dd39db440c2b699a22c88, p-c92d628ecb95fd10fc84e843, p-a1783c31a444c6e256d03d1e and p-d3e2c0b2088ecfe8d0048d03), whose only change is that § 2, 1° lists art. 32, § 2, first subparagraph, '1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°' instead of '1° tot en met 10°, 12°, b), 13° en 15°' (the emptied points 5° and 15° for environmental verifiers and coordinators). No successor proposition is needed because the quoted wording does not change.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e1","e9"],"note":"Start of the archived Codex Vlaanderen version of Art. 32, Art. 54/1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 32, Art. 54/1 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b29d89b2-c503-4217-a7c3-b29039257494

- inputSha256: `d9ab8cff83efb9e8ed429d40812031f6ec649f2787bc05ae41bcbf9c4d2a4150`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-f921c29a4d0cd91561fbcd8a (context), flemish-vlarel-2010/p-3fc569c64ec3090ecc83d8da (cited), flemish-vlarel-2010/p-d5411360676eb7e3cdffc8b9 (context), flemish-vlarel-2010/p-a879a1b49469f0fffe17d091 (context), flemish-vlarel-2010/p-6108a3b54a9478f672146a7a (cited), flemish-vlarel-2010/p-bba54f7b5435db6a4d364188 (context), flemish-vlarel-2010/p-32af783b4909785f1322ab00 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (cited), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b29d89b2-c503-4217-a7c3-b29039257494","kind":"obligation","title":"VLAREL art. 53/4, § 3 (wording from 1 April 2019): after finding a serious error or repeated errors in the reports, reports or projects of a recognised soil remediation expert, the head of OVAM's soil management division can order the person with individual signing authority who signed them to sit the exam of the corresponding module of the supplementary training within one year of that decision; if the person fails or does not sit the exam in time, the signing authority lapses by law; the decision is served on the expert and the signer at the expert's address","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-3fc569c64ec3090ecc83d8da","versionStart":"2019-04-01","quote":"Naar aanleiding van de vaststelling van een ernstige fout of van herhaalde fouten in de verslagen, rapporten of projecten van de erkende bodemsaneringsdeskundige, opgesteld in het kader van de taken, vermeld in artikel 6, 6°, kan het afdelingshoofd van de afdeling, bevoegd voor bodembeheer, de persoon met de individuele handtekeningsbevoegdheid, vermeld in paragraaf 2, die de verslagen, rapporten of projecten heeft ondertekend,"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-3fc569c64ec3090ecc83d8da","versionStart":"2019-04-01","quote":"de verplichting opleggen om binnen een termijn van één jaar, te rekenen vanaf de datum van die beslissing, deel te nemen aan het examen van de aanvullende vorming voor de overeenstemmende module"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-3fc569c64ec3090ecc83d8da","versionStart":"2019-04-01","quote":"Als die persoon niet slaagt voor dat examen of binnen die termijn niet deelneemt aan dat examen, vervalt van rechtswege de individuele handtekeningsbevoegdheid, vermeld in paragraaf 2, die aan hem toegekend is."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-3fc569c64ec3090ecc83d8da","versionStart":"2019-04-01","quote":"De afdeling, bevoegd voor bodembeheer, betekent de beslissing aan de bodemsaneringsdeskundige en aan de houder van de individuele handtekeningsbevoegdheid, per adres van de bodemsaneringsdeskundige."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-6108a3b54a9478f672146a7a","versionStart":"2019-04-01","quote":"ART. 53/4. (vanaf 2019-04-01)"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-12ac68192c4242feb91982df","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;"}],"actor":{"text":"The head of OVAM's soil management division (decision) and the person with individual signing authority who signed the reports, reports or projects in question (exam duty).","evidenceIds":["e1","e6"]},"action":{"text":"After finding a serious error or repeated errors in the expert's reports, reports or projects drawn up for its art. 6, 6° tasks, the division head can order the signer to take part in the exam of the supplementary training for the corresponding module (Annex 17); the division serves the decision on the expert and on the signer, at the expert's address.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Discretionary ('kan'): a serious error or repeated errors must have been found; the text does not define a serious error.","evidenceIds":["e1"]}],"timing":[{"text":"The exam must be taken within one year from the date of the decision; if the person does not pass or does not take part within that period, the individual signing authority lapses by law.","evidenceIds":["e2","e3"]},{"text":"Art. 53/4 wording in force from 1 April 2019.","evidenceIds":["e5"]}],"quantities":[{"text":"One year.","evidenceIds":["e2"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Annex 17 says module 1 covers soil legislation, the exploratory soil investigation standard procedure, the soil movement (grondverzet) standard procedures and codes of good practice (study of the receiving soil, technical report) and the CMA, and module 2 the other standard procedures; each module is at least 30 hours and ends with an exam. This was read but not quoted.","Flie must not infer from a report that a signer's authority has lapsed or is valid; a lapse depends on an OVAM decision and an exam result that Flie does not see.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Added in the Fable review of 10 December 2026: art. 4, § 1, 31° (the division competent for soil management is the Soil Management division of OVAM) is quoted from the art. 4 version that ends on 31 December 2026; the version from 1 January 2027 keeps the same wording of 31° (passage p-2bdcd3c7fe1ec29387601495).","LR5 improvement 2026-12-16: split from the compound record lk-1d08c8ca-793d-4a58-ade5-2218425828df, which two blind Opus initial reviews (run-lr5-opus-w19-55e7-a and -b, package lp-55e7a1b26da442fe97ef25a1) found joined the art. 53/4, §§ 1-2 signing rule, the separate art. 53/4, § 3 exam order and lapse (different actor, trigger and consequence) and the art. 53/3, § 1, 10° usage requirement (separate article, wording from 23 January 2025); this record states the art. 53/4, § 3 exam order and lapse, with the notification sentence (third paragraph) added after reviewer remarks. Quotations re-checked against the archived VLAREL text; art. 53/4 (from 1 April 2019) and art. 53/3 (from 23 January 2025) are the only archived wordings. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1d08c8ca-793d-4a58-ade5-2218425828df","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: art. 53/4, § 3 (exam order after serious or repeated errors; lapse by law; notification)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-03-02","evidenceIds":["e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 4 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8

- inputSha256: `506c73bf868c599a852197b2d90c51040e40240faec3784ae18b17d3ad410c07`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context), flemish-vlarem-ii-1995/p-31a3d9a5f8de656e1954d3e2 (context), flemish-vlarem-ii-1995/p-da69295135ab934e4098902b (cited), flemish-vlarem-ii-1995/p-3d25c71d28919df1e643aaae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8","kind":"obligation","title":"VLAREL art. 53/6, 13° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027), read with VLAREM II art. 5.53.6.6.1, fourth subparagraph (version from 6 October 2024): a recognised drilling company sends through a Databank Ondergrond Vlaanderen web application, within two months, the report of the at least ten-yearly check and maintenance of permit-requiring groundwater extractions of rubric 53.8 that have been in operation for more than ten years, which describes the conclusions of the check and the adjustments and works carried out and still to be carried out","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da69295135ab934e4098902b","versionStart":"2024-10-06","quote":"De bepalingen van dit artikel zijn van toepassing op de activiteiten, vermeld in rubriek 53.8 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da69295135ab934e4098902b","versionStart":"2024-10-06","quote":"Vergunningsplichtige grondwaterwinningen die langer dan tien jaar in exploitatie zijn, met uitzondering van de grondwaterwinningen waarvan de aanleg uitgesloten is van het toepassingsgebied van een boorbedrijf als vermeld in artikel 6, 7°, a), van het VLAREL, worden minimaal één keer om de tien jaar nagekeken en onderhouden door een boorbedrijf als vermeld in artikel 6,7°, a), van het VLAREL dat erkend is volgens de bepalingen van het VLAREL. Bij die controle wordt de staat van de winningsputten, de peilputten en de debietmeters nagekeken op conformiteit met de code van goede praktijk. De conclusies van die controle en alle uitgevoerde en nog uit te voeren aanpassingen en werkzaamheden worden beschreven in een rapport voor de exploitant dat ter inzage van de toezichthouders wordt gehouden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da69295135ab934e4098902b","versionStart":"2024-10-06","quote":"Voor grondwaterwinningen die voor 1 januari 2020 vergund zijn of waarvan voor 1 januari 2020 akte genomen is, wordt de eerste controle uiterlijk op 31 december 2029 uitgevoerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-da69295135ab934e4098902b","versionStart":"2024-10-06","quote":"ART 5.53.6.6.1. (vanaf 2024-10-06)"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e1"]},"action":{"text":"Send the report of VLAREM II art. 5.53.6.6.1, fourth subparagraph, through the DOV web application within two months.","evidenceIds":["e2"]},"conditions":[{"text":"The report concerns the check and maintenance, at least once every ten years, by a recognised drilling company of permit-requiring groundwater extractions of rubric 53.8 in operation for more than ten years, except extractions whose construction is outside the scope of a drilling company; the check covers the state of the extraction wells, piezometers and flow meters against the code of good practice, and the report, drawn up for the operator and kept available for the supervisors, describes the conclusions and the adjustments and works carried out and still to be carried out.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Within two months; point 13° does not say from which event the two months run.","evidenceIds":["e2"]},{"text":"Under VLAREM II, the first check of groundwater extractions permitted or acknowledged before 1 January 2020 is carried out by 31 December 2029.","evidenceIds":["e5"]},{"text":"VLAREM II art. 5.53.6.6.1 quoted in its version from 6 October 2024.","evidenceIds":["e6"]}],"quantities":[{"text":"Two months; check at least once every ten years for extractions in operation for more than ten years.","evidenceIds":["e2","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Archived Codex Vlaanderen consolidation of VLAREM II (source flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic Gazette text were not checked.","Successor wording (checked 23 December 2026 in the same saved Codex copy): the quoted point keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b).","The other subparagraphs of VLAREM II art. 5.53.6.6.1 (household-use limits and the ban from 1 July 2025 in spatially vulnerable areas) and the code of good practice were not restated; no other record cites passage p-da69295135ab934e4098902b.","LR5 improvement 2026-12-23: split from the compound record lk-665d775a-17cd-46af-8a23-a553b05a875a, which two blind Opus initial reviews of package lp-76ebe38e3b498343bdcee9c0 (claude-w25-rev-a and claude-w25-rev-b) and the overlapping package lp-6a98f951f92a63f3366e6dcf found joined five use requirements of art. 53/6 with different triggers and deadlines; this record states only point 13°, with the report of VLAREM II art. 5.53.6.6.1, fourth subparagraph, which the compound record had not read. Quotations re-checked against the archived texts. The original keeps its text and history.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-665d775a-17cd-46af-8a23-a553b05a875a","evidenceIds":["e2"],"note":"Successor for art. 53/6, 13°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 53/6, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 53/6 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29

- inputSha256: `e1c63d90b9c8db6f35e3ad28a13ec8667bce26cd39a75543574779abd934d90b`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-397b8a52f13e63208f099906 (context), flemish-vlarema-2012/p-e1406dde12a32d3cbca01427 (cited), flemish-vlarema-2012/p-3e2de0c4f4ada9c52ea3ef6d (context), flemish-vlarema-2012/p-53e772339e680deb170671f6 (context), flemish-vlarema-2012/p-8c4d49dc9b4d69836b47340a (cited), flemish-vlarema-2012/p-42d024095c1cc18de079bb61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29","kind":"exception","title":"VLAREMA art. 4.3.2 § 4 (version from 1 August 2024 to 31 December 2026) with art. 6.1.1.4, 1°/2 (version from 23 July 2026): a waste producer may put paper and cardboard, wood, metal, hard plastics and films in one container if they are dry and non-hazardous, the mixing does not hinder later sorting and recycling, the container holds no other waste, no construction and demolition waste and no residual waste, a contract with the collector names the fractions, and the container goes to a permitted sorting installation; if it holds other fractions it is treated as residual waste","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-e1406dde12a32d3cbca01427","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"§4. In afwijking van de eerste paragraaf mag de afvalstoffenproducent papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies samenvoegen in dezelfde recipiënt onder de volgende cumulatieve voorwaarden:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-e1406dde12a32d3cbca01427","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"1° het zijn droge, niet-gevaarlijke afvalfracties, waarbij de samenvoeging van de fracties het achteraf uitsorteren en de recyclage van de afzonderlijke afvalfracties niet verhindert of laagwaardiger maakt dan dat het geval zou zijn als de inzameling volledig gescheiden gebeurt;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-e1406dde12a32d3cbca01427","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"2° de recipiënt bevat geen andere afvalstoffen, geen bouw- en sloopafval en geen bedrijfsrestafval;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-e1406dde12a32d3cbca01427","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"3° als er een beroep gedaan wordt op een inzamelaar, handelaar of makelaar van afvalstoffen, sluit de afvalstoffenproducent daarmee een contract, waarin de samengevoegde fracties worden gespecificeerd, en waarin wordt vermeld dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-e1406dde12a32d3cbca01427","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"4° de recipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-8c4d49dc9b4d69836b47340a","versionId":"1546450","versionStart":"2026-07-23","quote":"Als de recipiënt andere fracties blijkt te bevatten dan vermeld in voorgaande zin, dan moet de inhoud van de recipiënt behandeld worden als bedrijfsrestafval;"}],"actor":{"text":"The producer of business waste and, where used, its collector, dealer or broker.","evidenceIds":["e1","e4"]},"action":{"text":"May collect paper and cardboard, wood, metal, hard plastics and films together in one container instead of separately.","evidenceIds":["e1"]},"conditions":[{"text":"The fractions are dry and non-hazardous, and combining them does not prevent or downgrade later sorting and recycling compared with fully separate collection.","evidenceIds":["e2"]},{"text":"The container holds no other waste, no construction and demolition waste and no business residual waste.","evidenceIds":["e3"]},{"text":"Where a collector, dealer or broker is used, a contract specifies the combined fractions and states that the container may hold no other waste and no residual waste.","evidenceIds":["e4"]},{"text":"The container is taken to a permitted sorting installation where the fractions are fully sorted out.","evidenceIds":["e5"]},{"text":"If the container turns out to hold other fractions, its content must be treated as business residual waste.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.2 is shown in its version from 1 August 2024 to 31 December 2026 and art. 6.1.1.4 (p-8c4d49dc9b4d69836b47340a) in its version from 23 July 2026; the 1 January 2027 version of art. 4.3.2 (Codex ID 1512906) was not compared for § 4.","This joint collection excludes construction and demolition waste; joint collection of construction and demolition fractions has its own conditions in art. 4.3.2 § 5 (lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0). Whether yard offcuts of a contractor count as construction and demolition waste depends on the definition in art. 1.2.1 § 2, 11°/1 (see the definitions proposition in this batch).","For Flie: at most an office reminder or a field on the site's waste record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.1.1.4, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 4.3.2 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0

- inputSha256: `f7139b92b325fa5cb57481d399046008654e735fa8ff4ac36d8c21266dfbe838`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-0db66d94db509360bfcab6aa (context), flemish-vlarema-2012/p-34cef835fc8f57119ac4066a (cited), flemish-vlarema-2012/p-9d71eaf0e6fc2536612fa8da (cited), flemish-vlarema-2012/p-82269a31f96e0840b7a98f19 (context), flemish-vlarema-2012/p-e1406dde12a32d3cbca01427 (context), flemish-vlarema-2012/p-3e2de0c4f4ada9c52ea3ef6d (cited), flemish-vlarema-2012/p-a835f8c9af82e0e3fa81124b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0","kind":"obligation","title":"VLAREMA art. 4.3.2 §§ 1 and 5 (version from 1 August 2024 to 31 December 2026): the producer of business waste offers at least the listed streams separately and keeps them separate at collection, among them inert rubble (concrete, masonry or mixed rubble), hazardous waste, asbestos-cement and asbestos-suspect materials, wood, metal, glass, paper and cardboard, hard plastics, films, expanded polystyrene (as § 1 defines it, only clean packaging foam with a bead structure), non-tar asphalt rubble, foundation materials unfit for recycled aggregates, contaminated construction fractions, cellular concrete and plasterboard and gypsum blocks; construction and demolition waste is offered separately from other waste; different dry, non-hazardous construction and demolition fractions may share one container if they come directly from an active site and the free space for containers is at most 40 m2, or the site produces less than 40 m3 of mixed construction waste, or the safety coordinator states with reasons that the fractions cannot arise separately, and the waste is managed under subsection 5.2.16; asbestos, contaminated fractions and unfit foundation materials are excluded from mixing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-34cef835fc8f57119ac4066a","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"§1. Tenminste de volgende bedrijfsafvalstoffen moeten gescheiden worden aangeboden door de afvalstoffenproducent en afzonderlijk worden gehouden bij de ophaling of inzameling:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-34cef835fc8f57119ac4066a","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"9° inert puin, bestaande uit betonpuin, metselwerkpuin of mengpuin;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-34cef835fc8f57119ac4066a","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"11° gevaarlijke afvalstoffen;"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-34cef835fc8f57119ac4066a","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"12° asbestcementhoudende afvalstoffen en asbestverdachte materialen;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-34cef835fc8f57119ac4066a","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"17° houtafval;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-34cef835fc8f57119ac4066a","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"18° metaalafval;"},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-34cef835fc8f57119ac4066a","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"2° glasafval;\n3° papier- en kartonafval;"},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-9d71eaf0e6fc2536612fa8da","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"20° recycleerbare harde kunststoffen;\n21° geëxpandeerd polystyreen;\n22° folies;"},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-9d71eaf0e6fc2536612fa8da","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"25° niet-teerhoudend asfaltpuin;\n26° funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden;\n27° verontreinigde fracties bouw- en sloopafval die achteraf niet kunnen uitgesorteerd worden bij een verwerker, waarna zij voldoen aan de acceptatiecriteria van de vergunde verwerker;\n28° cellenbeton;\n29° gipskartonplaten en gipsblokken;"},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-9d71eaf0e6fc2536612fa8da","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"Bouw- en sloopafval moet door de producent gescheiden van andere afvalstoffen worden aangeboden en gescheiden worden gehouden bij de ophaling of inzameling."},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-9d71eaf0e6fc2536612fa8da","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"Bouw- en sloopafval ontstaan door calamiteiten of dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd of afgevoerd moet worden zonder verdere bewerkingen, vormt hierop een uitzondering."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-3e2de0c4f4ada9c52ea3ef6d","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"§5. In afwijking van de verplichting, vermeld in de eerste paragraaf, mag de afvalstoffenproducent in dezelfde recipiënt verschillende fracties bouw- en sloopafval samenvoegen, onder de volgende cumulatieve voorwaarden:"},{"id":"e13","sourceId":"flemish-vlarema-2012","passageId":"p-3e2de0c4f4ada9c52ea3ef6d","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"a) de aaneengesloten beschikbare ruimte voor het plaatsen en beladen van de inzamelrecipiënten bedraagt maximaal 40 m²;"},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-3e2de0c4f4ada9c52ea3ef6d","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"b) of de totale hoeveelheid gemengd bouw- en sloopafval die gedurende de uitvoering van de werf vrijkomt, is kleiner dan 40 m³;"},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-3e2de0c4f4ada9c52ea3ef6d","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"c) of er is een gemotiveerde verklaring van de veiligheidscoördinator die stelt dat de respectievelijke fracties niet gescheiden vrijkomen omwille van veiligheid, stabiliteit of technische uitvoeringsbeperkingen of gevaar voor werknemers;"},{"id":"e16","sourceId":"flemish-vlarema-2012","passageId":"p-3e2de0c4f4ada9c52ea3ef6d","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"2° het bouw- en sloopafval is rechtstreeks afkomstig van een actieve werf;"},{"id":"e17","sourceId":"flemish-vlarema-2012","passageId":"p-3e2de0c4f4ada9c52ea3ef6d","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"3° het zijn droge, niet-gevaarlijke afvalfracties. Asbesthoudende of asbestverdachte materialen, verontreinigde fracties bouw- en sloopafval en funderingsmaterialen die niet onder het eenheidsreglement voor gerecycleerde granulaten kunnen verwerkt worden, zijn uitgesloten van deze gemengde inzameling;"},{"id":"e18","sourceId":"flemish-vlarema-2012","passageId":"p-3e2de0c4f4ada9c52ea3ef6d","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"4° het bouw- en sloopafval wordt beheerd zoals bepaald in onderafdeling 5.2.16."},{"id":"e19","sourceId":"flemish-vlarema-2012","passageId":"p-9d71eaf0e6fc2536612fa8da","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"Onder het woord geëxpandeerd polystyreen, vermeld in het eerste lid, 21°, wordt verstaan: zuiver piepschuim van verpakkingen met bolletjesstructuur."}],"actor":{"text":"The producer of business waste (afvalstoffenproducent), including a contractor producing construction and demolition waste on its sites.","evidenceIds":["e1","e10"]},"action":{"text":"Offers at least the listed business-waste streams separately and keeps them separate at collection, and offers construction and demolition waste separately from other waste.","evidenceIds":["e1","e10"]},"conditions":[{"text":"Streams of the § 1 list that matter on construction sites (a selection; the full list applies) include inert rubble (concrete, masonry or mixed rubble), hazardous waste, asbestos-cement and asbestos-suspect materials, wood, metal, glass, paper and cardboard, recyclable hard plastics, expanded polystyrene (defined in § 1 as clean packaging polystyrene foam with a bead structure only, so EPS insulation offcuts are not item 21°; whether another item covers them is not established), films, non-tar asphalt rubble, foundation materials that cannot be processed as recycled aggregates, contaminated construction fractions that a processor cannot sort out afterwards, cellular concrete, and plasterboard and gypsum blocks.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e19"]}],"exceptions":[{"text":"Construction and demolition waste from calamities, or that must be destroyed or removed at once without further handling under other law or on the order of the police or competent authorities, need not be offered separately from other waste.","evidenceIds":["e11"]},{"text":"Different construction and demolition fractions may be put in the same container if all of these hold: the waste is construction and demolition waste coming directly from an active site; the free space for placing and loading containers is at most 40 m2, or the site produces less than 40 m3 of mixed construction and demolition waste in total, or the safety coordinator states with reasons that the fractions cannot arise separately for safety, stability, technical or worker-safety reasons; the fractions are dry and non-hazardous; and the waste is managed under subsection 5.2.16.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"Asbestos-containing or asbestos-suspect materials, contaminated construction fractions and foundation materials unfit for recycled aggregates may never be mixed under that exception.","evidenceIds":["e17"]}],"quantities":[{"text":"Mixed-container exception thresholds: free container space of at most 40 m2, or less than 40 m3 of mixed construction and demolition waste over the whole site.","evidenceIds":["e13","e14"]}],"limitations":["Written in the phase 2 follow-up of batch P1-080 (9 December 2026), which resolves the report's open point on the sorting rules of VLAREMA referred to by lk-b2cc912c-8cf7-4afd-bdc9-3a1344094f0c and lk-f07b7ae9-ea5e-4081-af38-57023baa9704; no research package assigned these passages. Source: flemish-vlarema-2012 (Codex Vlaanderen open data, JSON), passages p-34cef835fc8f57119ac4066a, p-9d71eaf0e6fc2536612fa8da and p-3e2de0c4f4ada9c52ea3ef6d, version ID 1512905.","Force: the archived Codex document gives this version of art. 4.3.2 (article version 1512905) as applying from 1 August 2024 to 31 December 2026. The version from 1 January 2027 (article version 1512906) was saved on 10 December 2026 as flemish-vlarema-art-4-3-2-2027-01-01 and is quoted in lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b. Compared word for word, it keeps §§ 1 to 5 and adds three streams to § 1: 30° glass wool, 31° rock wool and 32° bituminous roofing or sealing material. A further version with a start date still to be set by the minister (article version 1512907) adds 33° asbestos-free fibre-cement building materials. From 1 January 2027 use lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b; this proposition then describes the past version only. The Official Gazette amending decrees were not read.","§§ 2 to 4 (contract for residual business waste, kitchen waste, joint collection of dry paper, wood, metal, hard plastics and films outside construction waste) and the other streams of § 1 are not repeated. The definition of construction and demolition waste (VLAREMA art. 1.2.1 § 2, 11°/1), subsection 5.2.16 (management of mixed construction waste, including the composition limits per 10 m3 batch) and the demolition follow-up plan of art. 4.3.3 were not read for this proposition.","Related burning and landfill bans: VLAREMA art. 4.5.2 § 1, 6° (version from 23 July 2026) bans delivering mixed construction and demolition waste not managed under subsection 5.2.16 for incineration (R1, D10); see also lk-8b3482fe-06e4-4d6e-8c2c-b8e37fe5b4ad on open-air burning.","For Flie: a site's waste section could list the containers per stream and record when the office or site lead relies on the 40 m2, 40 m3 or safety-coordinator exception, with the coordinator's statement as a document; this is an office reminder, never a block on workers, and Flie must not decide that the exception applies.","LR5 improvement 2026-12-15: an LR5 review (SCOPE, MAJOR) found that the record listed expanded polystyrene without its § 1 definition, which limits item 21° to clean packaging polystyrene foam with a bead structure ('zuiver piepschuim van verpakkingen met bolletjesstructuur', p-9d71eaf0e6fc2536612fa8da). Added the definition (evidence e19) to the title and the stream list, and marked the list as a selection of § 1. The 2027 version record lk-b3d03b98-3111-4f0a-8224-e8ae9573a91b was not changed here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-08-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.3.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 4.3.2 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e42e3712-a434-4791-9bef-c9c32a96ee9d

- inputSha256: `ef42e065dca63c076db0a1549c6d0328302157a6afc667987a7dbd638f4ff4e6`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-c2e52a9041e9e6698f0693f9 (context), flemish-vlarel-2010/p-1d38b99ade3ee9fdcc16de03 (cited), flemish-vlarel-2010/p-11c21afcd42298f0121a4475 (context), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (cited), flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e42e3712-a434-4791-9bef-c9c32a96ee9d","kind":"obligation","title":"VLAREL art. 40/1, 3° to 6°, and art. 55, §§ 2/3, 3 and 3/0 (art. 40/1 wording from 26 November 2022; art. 55 wording from 1 January 2025 to 31 December 2026, repeated unchanged in the version from 1 January 2027): a recognised refrigeration technician shows his equipment on request, passes an actualisation exam at a recognised training centre (or an accepted equivalent exam) every five years, may not use the recognition with a certificate older than five years before passing it, does everything possible to prevent or minimise leaks of fluorinated greenhouse gases or ozone-depleting substances and arranges recycling, reclamation or destruction when a cylinder must be removed; his recognition lapses by right if he does not pass the actualisation exam in time","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"3° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"4° slaagt vijfjaarlijks voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen dat aanvaard is door de bevoegde afdeling."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"Als het certificaat van bekwaamheid als vermeld in artikel 17/1, 2°, of artikel 32, § 2, eerste lid, 7°, b), ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, slaagt hij voor het actualisatie-examen of voor een gelijkwaardig examen vóór hij de erkenning kan gebruiken."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"5° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-1d38b99ade3ee9fdcc16de03","versionStart":"2022-11-26","quote":"6° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-74af18caec36e0f8648a9ff1","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen."}],"actor":{"text":"A recognised refrigeration technician (art. 6, 2°, e)).","evidenceIds":["e1","e6"]},"action":{"text":"Show equipment on request; pass the actualisation exam every five years; prevent or minimise leaks; arrange recycling, reclamation or destruction of fluorinated gases when a cylinder must be removed.","evidenceIds":["e1","e2","e4","e5"]},"exceptions":[{"text":"No lapse if the competent authority decides force majeure prevented the person (or all recognised persons) from taking the exam; it then sets a new period.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Actualisation exam every five years; with a certificate more than five years past its issue date the recognition may not be used before passing it.","evidenceIds":["e2","e3"]},{"text":"The recognition lapses by right if the actualisation exam is not passed in time; it is only granted again after passing it.","evidenceIds":["e6","e7"]}],"limitations":["'In time' (tijdig) is not defined in art. 55, § 2/3; read with art. 40/1, 4°, it appears to be five years from the certificate's issue date.","An office reminder of the five-year actualisation date, based on the date the company enters, would be a convenience, not a confirmation of recognition.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): §§ 2/3, 3 and 3/0 keep the same wording in the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2), whose only changes are that § 2/1 no longer names the environmental coordinator of art. 6, 3°, a) and the two subparagraphs on re-recognition of environmental coordinators recognised on applications filed before 1 January 2016 or 2000 are gone; art. 40/1 has no later version in the saved copy. No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of Art. 55, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 55 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-effb53c3-be6d-4cf9-8b60-f2adf872e029

- inputSha256: `8718981314f5c3fbf8e58901f5f7ef13886c9c62c2e97f2b31a8b2c650596ba4`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-46b672e302a16e7e2c2770cb (context), flemish-vlarema-2012/p-02e9ea97f5d2d17760d511ca (cited), flemish-vlarema-2012/p-924f69bc071cf068795c0e01 (cited), flemish-vlarema-2012/p-0228b9e3e01162c7381e1ca2 (context), flemish-vlarema-2012/p-5d392e55afefc577de29198d (context), flemish-vlarema-2012/p-882e66e082e820c47e4f227a (cited), flemish-vlarema-2012/p-10b72ef9e354bb6d80be1779 (context), flemish-vlarema-2012/p-f74ac3fa10fe68fa7a898b7d (context), flemish-vlarema-2012/p-926a3ee84e32955fd3f9e56c (cited), flemish-vlarema-2012/p-7385820d021f903d5d89085b (context), flemish-vlarema-2012/p-2bb47cb7147d59dea3836b96 (cited), flemish-vlarema-2012/p-c6da8c91f95933fd5e8979b9 (cited), flemish-vlarema-2012/p-30676c7506b7b276b6797f7a (context), flemish-vlarema-2012/p-2a304bfa8860d8b819899652 (cited), flemish-vlarema-2012/p-a703fb544549d68b3ca06928 (context), flemish-vlarema-2012/p-706f1c7dd0963abfbdf2aafe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-effb53c3-be6d-4cf9-8b60-f2adf872e029","kind":"threshold","title":"VLAREMA art. 5.5.4.4 (version from 1 July 2024 to 31 December 2026): where the result requirements of subsection 5.5.4 apply (collection individually per producer, direct acceptance by a licensed processor, round collection whose collector chose art. 5.5.3.7, 3°, and by default under art. 5.5.6.1), every 10 m3 batch of business residual waste sent to incineration or incinerated may hold, since 1 January 2023, at most three pieces each over 0.5 m2 of recyclable paper and cardboard, of wood and of rubble, three pieces of EPS and recyclable hard plastics together over 0.5 m2, three metal pieces over 0.25 m2 or 1 m, 60 litres of rubble, and no tyres, hazardous waste, WEEE, asbestos-cement or asbestos-containing or asbestos-suspect waste, non-tar asphalt rubble or unfit foundation material over 60 mm, cellular concrete over 60 mm or plasterboard over 0.5 m2; the limits apply to all waste in bags and, where post-sorting takes place, to the waste after the last sorting step (or to all waste on the site if that step cannot be shown); heavily soiled paper, cardboard and plastics count as non-recyclable and may remain; shredding only to meet the piece-size limits is prohibited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-02e9ea97f5d2d17760d511ca","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"Elke willekeurige partij van 10 m3 bedrijfsrestafval, ongeacht de dichtheid, die naar verbranding wordt afgevoerd of verbrand, mag voor de afvalstromen, vermeld in punt 1° en 2°, samengesteld zijn uit:"},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-02e9ea97f5d2d17760d511ca","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 0,5 m2;\nb) maximum dertig liter samen verpakt papier en karton;\nc) maximum drie stukken houtafval met een oppervlakte van meer dan 0,5 m2 met inbegrip van stukken houtafval waar metalen aan vastgemaakt zijn;\nd) maximum dertig liter samen verpakt houtafval;\ne) maximum drie stukken groenafval met een lengte van meer dan 0,5 m;\nf) maximum zestig liter samen verpakt groenafval;"},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"g) maximum drie stukken metaal met een oppervlakte van meer dan 0,25 m2 of met een lengte van meer dan 1 m;\nh) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 0,25 m2;\ni) maximum drie stukken puin met een oppervlakte van meer dan 0,5 m2;\nj) maximum zestig liter puinafval;\nk) maximum één pakket transparante of witte kunststoffolie van meer dan 30 liter;\nl) maximum drie stukken EPS en recycleerbare harde kunststoffen met een oppervlakte van meer dan 0,5 m2;\nm) maximum vijftig stukken PMD;\nn) nul afvalbanden;\no) nul stukken gevaarlijk afval, AEEA, kga, asbestcement en asbesthoudende en asbestverdachte afvalstoffen;\np) Nul stukken niet-teerhoudend asfaltpuin, funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden met een korrelgrootte boven 60 mm;\nq) Nul stukken cellenbeton met een korrelgrootte boven 60 mm;\nr) Nul stukken gipskartonplaten, gipsblokken met een oppervlakte van meer dan 0,5 m²;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"1° sterk vervuild papier en karton en sterk vervuilde kunststoffen worden als niet-recycleerbaar beschouwd en mogen nog in het restafval aanwezig zijn dat naar verbranding wordt afgevoerd of verbrand wordt;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"De inzamelaar, afvalstoffenhandelaar of -makelaar is vanaf 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 2°, te halen, alsook welke middelen hij daarvoor gebruikt."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"De hoeveelheden, vermeld in het eerste lid, punt 2°, moeten evenwel gehaald worden en zijn van toepassing op al het afval dat zich in zakken bevindt."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"3° als er een nasortering gebeurt, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op het bedrijfsrestafval dat de laatste stap van het sorteerproces heeft ondergaan alvorens het afval naar verbranding wordt afgevoerd."},{"id":"e9","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"Als dat niet kan, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op al het afval dat aanwezig is op de site;"},{"id":"e10","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"2° het verkleinen van stukken afval, voorafgaand aan een proces van nasortering, is alleen toegestaan indien dit gevolgd wordt door het gebruik van een geautomatiseerde sorteerlijn die erop gericht is de fracties vermeld in het eerste lid, punt 1° en punt 2° uitgebreid na te sorteren."},{"id":"e11","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"Het is verboden om te verkleinen alleen om de bepalingen rond stukgrootte makkelijker te behalen."},{"id":"e12","sourceId":"flemish-vlarema-2012","passageId":"p-924f69bc071cf068795c0e01","versionId":"1499467","versionStart":"2024-07-01","versionEnd":"2026-12-31","quote":"Zowel voor als na 1 januari 2023 gelden de volgende bepalingen:"},{"id":"e13","sourceId":"flemish-vlarema-2012","passageId":"p-882e66e082e820c47e4f227a","versionId":"1512914","versionStart":"2024-07-01","quote":"Deze afdeling bevat voorwaarden die vervuld moeten zijn bij het inzamelen, handelen en makelen, alsook het behandelen en verwerken van bedrijfsrestafval."},{"id":"e14","sourceId":"flemish-vlarema-2012","passageId":"p-882e66e082e820c47e4f227a","versionId":"1512914","versionStart":"2024-07-01","quote":"Deze afdeling is evenwel niet van toepassing als voldaan is aan al de volgende voorwaarden:\n1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;\n2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld via de gemeentelijke inzamelkanalen voor het huishoudelijk afval;\n3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet."},{"id":"e15","sourceId":"flemish-vlarema-2012","passageId":"p-882e66e082e820c47e4f227a","versionId":"1512914","versionStart":"2024-07-01","quote":"Deze afdeling is ook niet van toepassing op risicohoudend en niet-risicohoudend medisch afval.\nDeze afdeling is ook niet van toepassing op bedrijfsrestafval dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd moet worden zonder verdere bewerkingen.\nDeze afdeling is niet van toepassing op bedrijfsrestafval afkomstig van schepen."},{"id":"e16","sourceId":"flemish-vlarema-2012","passageId":"p-882e66e082e820c47e4f227a","versionId":"1512914","versionStart":"2024-07-01","quote":"Deze afdeling is niet van toepassing op afvalstoffen die niet voldoen aan de definitie van bedrijfsrestafval op het moment dat de afvalstoffen worden ingezameld bij de eerste afvalstoffenproducent, en die door bewerkingen erop pas later in de keten aan de definitie van bedrijfsrestafval voldoen.\nDeze afdeling is niet van toepassing op zwerfvuil dat ontstaat en wordt opgeruimd op vrij toegankelijke openbare domeinen die beheerd worden voor of door provinciebesturen, de Vlaamse Milieumaatschappij, het Agentschap voor Natuur en Bos, het Agentschap Wegen en Verkeer en De Vlaamse Waterweg of op openbare havendomeinen, steeds op voorwaarde dat het zwerfvuil als een aparte fractie wordt ingezameld."},{"id":"e17","sourceId":"flemish-vlarema-2012","passageId":"p-926a3ee84e32955fd3f9e56c","versionId":"1499465","versionStart":"2024-04-08","quote":"Het bedrijfsafval van elke eerste afvalstoffenproducent wordt uitgekipt op een daartoe vergunde locatie."},{"id":"e18","sourceId":"flemish-vlarema-2012","passageId":"p-2bb47cb7147d59dea3836b96","versionId":"1431699","versionStart":"2021-08-27","quote":"De vergunde verwerker die rechtstreeks bedrijfsrestafval aanvaardt van een eerste afvalstoffenproducent zonder tussenkomst van een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, leeft de bepalingen van onderafdeling 5.5.4 na."},{"id":"e19","sourceId":"flemish-vlarema-2012","passageId":"p-2a304bfa8860d8b819899652","versionId":"1431683","versionStart":"2021-09-01","quote":"3° het afval meenemen in het voertuig en de volledige vracht uitkiepen op een daartoe vergunde locatie. Vervolgens moet het afval van de volledige vracht, waar nodig door middel van nasortering, voldoen aan de resultaatsvoorschriften van artikel 5.5.4.4 alvorens naar verbranding te worden afgevoerd."},{"id":"e20","sourceId":"flemish-vlarema-2012","passageId":"p-2a304bfa8860d8b819899652","versionId":"1431683","versionStart":"2021-09-01","quote":"1° het afval weigeren en de inhoud van het recipiënt niet meenemen in het voertuig. Als de weigering gebeurt bij elk recipiënt waarvoor een sorteerfout is opgemerkt tijdens de ophaalronde, mag het bedrijfsrestafval dat wel meegenomen wordt tijdens de ophaalronde naar verbranding worden afgevoerd, ook al zijn er alsnog niet-gevaarlijke afvalstoffen die onder de sorteerplicht vallen in aanwezig. Er zijn daarvoor geen verdere resultaatsvoorschriften van toepassing. Voor gevaarlijke afvalstoffen blijft een nultolerantie gelden voor afvoer naar verbranding of storten;"},{"id":"e21","sourceId":"flemish-vlarema-2012","passageId":"p-2a304bfa8860d8b819899652","versionId":"1431683","versionStart":"2021-09-01","quote":"2° het afval meenemen in het voertuig en de non-conformiteit, met alle elementen, vermeld in artikel 5.5.3.4 uiterlijk de volgende werkdag ingeven in het centraal non-conformiteitenregister beheerd door de OVAM, met uitzondering voor non-conformiteiten bij eenmanszaken zonder rechtspersoonlijkheid. Als dat gebeurt bij elk recipiënt waarvoor een sorteerfout is opgemerkt tijdens de ophaalronde, mag het bedrijfsrestafval naar verbranding worden afgevoerd, ook al zijn er alsnog niet-gevaarlijke afvalstoffen die onder de sorteerplicht vallen aanwezig. Er zijn daarvoor geen verdere resultaatsvoorschriften van toepassing. Voor gevaarlijke afvalstoffen blijft een nultolerantie gelden voor afvoer naar verbranding;"},{"id":"e22","sourceId":"flemish-vlarema-2012","passageId":"p-c6da8c91f95933fd5e8979b9","versionId":"1431701","versionStart":"2021-08-27","quote":"Als het afval valt onder de toepassing van onderafdeling 5.5.3, moet duidelijk zijn welke keuze gemaakt is voor de acceptatie, vermeld in artikel 5.5.3.7. Als er geen duidelijkheid is, gelden de regels, vermeld in onderafdeling 5.5.4. Als gelijktijdig naar verbranding afgevoerd bedrijfsrestafval bestaat uit afval dat op verschillende wijzen is ingezameld en onder verschillende onderafdelingen kan vallen, gelden uitsluitend de regels, vermeld in onderafdeling 5.5.4."}],"actor":{"text":"The collector, dealer or broker of business residual waste, or the processor that sends it to incineration; indirectly the producer whose container is checked.","evidenceIds":["e1"]},"action":{"text":"Where subsection 5.5.4 applies, ensures that each 10 m3 batch of business residual waste sent to incineration or incinerated stays within the listed piece and volume limits, counted on all waste in bags and, where it post-sorts, on the waste that has gone through the last sorting step before incineration.","evidenceIds":["e1","e2","e3","e7","e8"]},"conditions":[{"text":"Scope of the section (art. 5.5.1.1): VLAREMA section 5.5 sets conditions for the collection, dealing and brokering, and the treatment and processing, of business residual waste.","evidenceIds":["e13"]},{"text":"Scope of the limits: art. 5.5.4.4 belongs to subsection 5.5.4, whose heading (not quoted here) covers collectors, dealers and brokers when collection takes place individually per waste producer without mixing several producers' waste in one vehicle; under art. 5.5.4.1 the waste of each first producer is tipped at a licensed location. The licensed processor that accepts business residual waste directly from a first producer without a registered collector, dealer or broker also complies with subsection 5.5.4 (art. 5.5.5.1).","evidenceIds":["e17","e18"]},{"text":"Round collection (subsection 5.5.3): the limits of art. 5.5.4.4 apply only where the collector, dealer or broker chooses art. 5.5.3.7, 3°: take the waste, tip the whole load at a licensed location and, where needed by post-sorting, make the whole load meet the result requirements of art. 5.5.4.4 before incineration.","evidenceIds":["e19"]},{"text":"Art. 5.5.6.1: the collector, dealer, broker or licensed processor shows whether the waste it sends to incineration or incinerates falls under subsection 5.5.3, 5.5.4 or 5.5.5, and for subsection 5.5.3 which art. 5.5.3.7 choice was made; where this is unclear, or where waste collected in different ways and falling under different subsections is sent to incineration together, only the rules of subsection 5.5.4 apply.","evidenceIds":["e22"]},{"text":"From 1 January 2023 the collector, dealer or broker is free to choose whether to post-sort to reach the limits and by what means, and whether to open closed bags, but the limits must still be met and apply to all waste in bags.","evidenceIds":["e6","e7"]},{"text":"Rules valid both before and after 1 January 2023 (point 3°): where post-sorting takes place, the limits apply to the business residual waste that has gone through the last step of the sorting process before it is sent to incineration; whoever post-sorts can show how the process works and what the last step is, and if that cannot be shown the limits apply to all waste present on the site.","evidenceIds":["e12","e8","e9"]},{"text":"Point 2°: shredding pieces of waste before post-sorting is only allowed if followed by an automated sorting line aimed at extensive post-sorting of the listed fractions, and only where it demonstrably improves the sorting; shredding only to meet the piece-size limits more easily is prohibited.","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Point 1° (before and after 1 January 2023): heavily soiled paper and cardboard and heavily soiled plastics count as non-recyclable and may still be present in residual waste sent to incineration or incinerated.","evidenceIds":["e12","e5"]},{"text":"Art. 5.5.1.1: section 5.5, and so art. 5.5.4.4, does not apply where all three conditions are met: the producer's business residual waste is comparable in nature, composition and quantity to household waste; it is collected through the municipal collection channels for household waste; and the collection costs are charged under art. 10 of the Materials Decree (archived as flemish-materials-decree-2011; its art. 10 was not re-read for this record).","evidenceIds":["e14"]},{"text":"Art. 5.5.1.1: section 5.5 also does not apply to hazardous-risk and non-hazardous-risk medical waste, to business residual waste that must be destroyed immediately without further treatment under other legislation or on the order of the police or competent authorities, or to business residual waste from ships.","evidenceIds":["e15"]},{"text":"Art. 5.5.1.1: section 5.5 also does not apply to waste that does not meet the definition of business residual waste when collected from the first producer and only meets it later in the chain through treatment, or to litter arising and cleaned up on freely accessible public domains managed for or by the provinces, the Flemish Environment Agency, the Agency for Nature and Forests, the Agency for Roads and Traffic and De Vlaamse Waterweg, or on public port domains, provided the litter is collected as a separate fraction.","evidenceIds":["e16"]},{"text":"Art. 5.5.3.7, 1° and 2° (round collection): where the collector refuses every container in which a sorting error was found, or takes the waste and enters every non-conformity in the OVAM central non-conformity register by the next working day (except non-conformities at sole proprietorships without legal personality), the business residual waste may go to incineration and no further result requirements apply, so the limits of art. 5.5.4.4 do not; zero tolerance for hazardous waste remains (for incineration or landfill under 1°, for incineration under 2°).","evidenceIds":["e20","e21"]}],"quantities":[{"text":"Per 10 m3 since 1 January 2023: at most 3 pieces of recyclable paper and cardboard over 0.5 m2 and 30 litres packed together; 3 pieces of wood over 0.5 m2 and 30 litres packed; 3 pieces of green waste over 0.5 m and 60 litres packed.","evidenceIds":["e2"]},{"text":"Per 10 m3: at most 3 metal pieces over 0.25 m2 or 1 m long, 3 textile pieces over 0.25 m2, 3 rubble pieces over 0.5 m2, 60 litres of rubble, one package of transparent or white film over 30 litres, 3 pieces of EPS and recyclable hard plastics together over 0.5 m2, 50 pieces of PMD; zero tyres, hazardous waste, WEEE, small hazardous waste, asbestos-cement and asbestos-containing or asbestos-suspect waste, non-tar asphalt rubble and unfit foundation material over 60 mm, cellular concrete over 60 mm, and plasterboard or gypsum blocks over 0.5 m2.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.5.4.4 is shown in its version from 1 July 2024 to 31 December 2026. The version from 1 January 2027 (Codex ID 1499469) is now in the passage index (p-b89f15a35ffbb4a6597f2f42, p-3d8456abaa8336fc05973f24, p-6d333ff0fb01c53658f39aed); read there, it adds s) zero pieces of glass wool and rock wool over 0.5 m2 and t) zero pieces of bituminous roofing or sealing material over 0.5 m2 and keeps the other rules quoted here. No proposition for that version existed on 15 December 2026; one is needed before 1 January 2027.","The limits bind the collector or processor; the producer's own duty is separate collection under art. 4.3.2. The pre-2023 limits in the same article are historical.","Separate rule in the same article, not a condition of the limits and not covered by this record's claim (point 4°, in passage p-924f69bc071cf068795c0e01): the sorting (screen) residue of business residual waste counts as combustible waste and may not be landfilled under art. 4.5.1, even after further treatment, and does not qualify for the derogations of art. 4.5.1, second paragraph; it needs its own record.","For Flie: at most an office reminder or a field on the site's waste record, kept as the company's own unvalidated record; never a block on workers, and Flie must not decide that the rule applies or is met.","LR5 improvement 2026-12-15 (after blind Opus initial reviews run-lr5-opus-w6-5aed-a and -b, package lp-5aed5e84c740c0fc6295e401): added the article's own rules on how the limits are counted, quoted from p-924f69bc071cf068795c0e01 (heavily soiled paper, cardboard and plastics as non-recyclable; limits on all waste in bags; limits on the output of the last sorting step or on all waste on the site; restrictions on shredding); the action now states where the limits apply; the sorting-residue landfill ban is marked as a separate rule and left out of the title's limits; the title and quantities now say three pieces of EPS and recyclable hard plastics together; the note on the 2027 version is updated.","LR5 improvement 2026-12-15 (after blind Opus final reviews run-lr5-opus-w6-5aed2-fin-a and -b, package lp-6e0b3f04481045bfb760451a): added the scope of section 5.5 (art. 5.5.1.1) and its exclusions, the subsection 5.5.4 scope (arts. 5.5.4.1, 5.5.5.1), the round-collection route (art. 5.5.3.7: limits only under 3°, no further result requirements under 1° and 2°) and the default rule of art. 5.5.6.1, all quoted from the archived VLAREMA versions; narrowed the title and action to where subsection 5.5.4 applies; moved the point 4° sorting-residue rule from conditions to a limitation and removed its quotation (e4), which no longer supports a claim of this record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e1","e2","e3","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.5.4.4, Art. 5.5.1.1, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 5.5.4.4 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe4cb416-2d88-43ce-8909-a44bf828749b

- inputSha256: `37a8a930f6ea3af3dd3f03298e6aadea1143ae4fae34eb4c0368acb98ca01f2e`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9d71eaf0e6fc2536612fa8da (context), flemish-vlarema-2012/p-82269a31f96e0840b7a98f19 (cited), flemish-vlarema-2012/p-397b8a52f13e63208f099906 (context), flemish-vlarema-2012/p-c37e993f596aa27ccf63c003 (context), flemish-vlarema-2012/p-71169da0a13a160cd8fd9d59 (cited), flemish-vlarema-2012/p-30639d5980fe62756e87e7b2 (cited), flemish-vlarema-2012/p-252103293b09c6628950e610 (cited), flemish-vlarema-2012/p-0a9d505770b5c8e9218ce5f3 (cited), flemish-vlarema-2012/p-17213489d33d9f37626cffc1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe4cb416-2d88-43ce-8909-a44bf828749b","kind":"obligation","title":"VLAREMA art. 4.3.2 § 2 (version from 1 August 2024 to 31 December 2026) and arts. 5.5.2.1 to 5.5.2.4 (version from 27 August 2021): a producer of business residual waste that uses a collector, dealer or broker must have a contract naming the fractions of art. 4.3.2 § 1 and how each is collected; the contract states that those fractions may never go into the residual-waste container; the collector must actively inform each producer, in plain language suited to the customer, about the fractions it must sort and keep proof; it may not give wrong information or encourage putting sorted fractions in the residual container","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-82269a31f96e0840b7a98f19","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"§2. De afvalstoffenproducent die bedrijfsrestafval heeft en die een beroep doet op een inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval is verplicht een contract af te sluiten waarin de afvalfracties, vermeld in de eerste paragraaf, en hun vooropgestelde inzamelwijze duidelijk vermeld worden."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-82269a31f96e0840b7a98f19","versionId":"1512905","versionStart":"2024-08-01","versionEnd":"2026-12-31","quote":"De verplichting in het eerste lid geldt niet als voldaan is aan de volgende cumulatieve voorwaarden:\n1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;\n2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde met huishoudelijk afval;\n3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-71169da0a13a160cd8fd9d59","versionId":"1431673","versionStart":"2021-08-27","quote":"Het contract, vermeld in artikel 6.1.1.4, eerste lid, 1° /1, vermeldt expliciet dat de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, nooit in het recipiënt voor bedrijfsrestafval mogen worden aangeboden."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-30639d5980fe62756e87e7b2","versionId":"1431674","versionStart":"2021-08-27","quote":"De inzamelaar, afvalstoffenhandelaar of -makelaar informeert elke afvalstoffenproducent actief over de sorteerplicht voor die fracties, bovenop de algemene informatie in het contract, vermeld in de artikelen 5.5.2.1 en 6.1.1.4. De informatie is in goed begrijpbare taal geschreven op maat van de klant en is correct overeenkomstig de geldende wetgeving. Bewijsstukken over de informatieverstrekking worden bijgehouden."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-252103293b09c6628950e610","versionId":"1431675","versionStart":"2021-08-27","quote":"Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht is verboden."},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-0a9d505770b5c8e9218ce5f3","versionId":"1431676","versionStart":"2021-08-27","quote":"De inzamelaar, afvalstoffenhandelaar of -makelaar mag afvalstoffenproducenten er nooit toe aanzetten verplicht te sorteren afvalstoffen aan te bieden in het recipiënt voor restafval."}],"actor":{"text":"The producer of business residual waste (for example a contractor with a residual-waste container on site or at its yard) and its collector, waste dealer or broker.","evidenceIds":["e1","e4"]},"action":{"text":"The producer concludes a contract with the collector, dealer or broker that clearly lists the fractions of art. 4.3.2 § 1 and their intended collection method; the collector informs the producer and may not mislead it.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The contract expressly states that the fractions that must be sorted and offered separately under art. 4.3.2 may never be offered in the container for business residual waste.","evidenceIds":["e3"]},{"text":"The collector, dealer or broker actively informs each producer about its sorting duty, in clearly understandable language tailored to the customer and correct under the law in force, and keeps proof of having done so.","evidenceIds":["e4"]},{"text":"The collector may not spread wrong information on the sorting duty and may never encourage a producer to put fractions that must be sorted in the residual-waste container.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"No contract is required when the residual waste is comparable to household waste in nature, composition and quantity, is collected in one round with household waste, and costs are charged under art. 10 of the Materials Decree.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 4.3.2 is shown in its version from 1 August 2024 to 31 December 2026; the archived file also holds a version from 1 January 2027 (Codex ID 1512906, not in the passage index) whose § 2 was not compared word by word. Arts. 5.5.2.1-5.5.2.4 are shown in their version 'vanaf 2021-08-27'. Later amendments were not verified.","The prohibitions in arts. 5.5.2.3 and 5.5.2.4 bind the collector, not the producer; they were cited because they shape what a contractor can expect from its collector. The collector-side contract duty in art. 6.1.1.4, 1°/1 (version from 23 July 2026) was read as context.","The list of fractions itself is in art. 4.3.2 § 1, summarised in lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0.","For Flie: the office could attach the waste contract to the company record and keep its date; Flie must not decide that the household-comparable exception applies.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-08-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 4.3.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 4.3.2 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-6108a3b54a9478f672146a7a (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
ART. 53/4. (vanaf 2019-04-01)
```

### flemish-vlarel-2010 p-bba54f7b5435db6a4d364188 (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
§ 1. De verslagen en rapporten, opgesteld in het kader van de taken van de bodemsaneringsdeskundige van type 1, worden ondertekend door minstens één persoon als vermeld in artikel 53/3, § 1, 10°, a).
De verslagen en rapporten, opgesteld in het kader van de taken van de bodemsaneringsdeskundige van type 2, worden ondertekend door minstens één persoon als vermeld in artikel 53/3, § 1, 10°, b).
```

### flemish-vlarel-2010 p-f921c29a4d0cd91561fbcd8a (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
§ 2. Het afdelingshoofd van de afdeling, bevoegd voor bodembeheer, verleent op aanvraag de bevoegdheid om verslagen en rapporten van de bodemsaneringsdeskundige te ondertekenen aan de personen die in het bezit zijn van een getuigschrift van de aanvullende vorming voor bodemsaneringsdeskundigen, module 1.
Het afdelingshoofd van de afdeling, bevoegd voor bodembeheer, verleent op aanvraag de bevoegdheid om verslagen, rapporten en projecten te ondertekenen aan de personen die in het bezit zijn van een getuigschrift van de aanvullende vorming voor bodemsaneringsdeskundigen, module 2.
```

### flemish-vlarel-2010 p-3fc569c64ec3090ecc83d8da (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
§ 3. Naar aanleiding van de vaststelling van een ernstige fout of van herhaalde fouten in de verslagen, rapporten of projecten van de erkende bodemsaneringsdeskundige, opgesteld in het kader van de taken, vermeld in artikel 6, 6°, kan het afdelingshoofd van de afdeling, bevoegd voor bodembeheer, de persoon met de individuele handtekeningsbevoegdheid, vermeld in paragraaf 2, die de verslagen, rapporten of projecten heeft ondertekend, de verplichting opleggen om binnen een termijn van één jaar, te rekenen vanaf de datum van die beslissing, deel te nemen aan het examen van de aanvullende vorming voor de overeenstemmende module, vermeld in bijlage 17, die bij dit besluit is gevoegd.
Als die persoon niet slaagt voor dat examen of binnen die termijn niet deelneemt aan dat examen, vervalt van rechtswege de individuele handtekeningsbevoegdheid, vermeld in paragraaf 2, die aan hem toegekend is.
De afdeling, bevoegd voor bodembeheer, betekent de beslissing aan de bodemsaneringsdeskundige en aan de houder van de individuele handtekeningsbevoegdheid, per adres van de bodemsaneringsdeskundige.
```

### flemish-vlarel-2010 p-91db95012c8ec3f0330593ff (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-2908c1f7-0be6-4230-9760-ae1c0b22323c)

```text
ART. 53/3. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-b6f058103c3f2bbe9f2f64e5 (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-2908c1f7-0be6-4230-9760-ae1c0b22323c)

```text
§ 1. De erkende bodemsaneringsdeskundige, vermeld in artikel 6, 6° :
1° ziet erop toe dat alle monsters die genomen zijn in het kader van het Bodemdecreet, geanalyseerd worden overeenkomstig het CMA en het WAC, door een laboratorium als vermeld in artikel 6, 5°, f);
2° voert het veldwerk uit of ziet erop toe dat het veldwerk wordt uitgevoerd overeenkomstig het CMA en het WAC;
3° deelt op eenvoudig verzoek onmiddellijk aan de afdeling, bevoegd voor bodembeheer, mee waar veldwerk in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan wordt gepland in de periode die is aangegeven in het verzoek van de afdeling, bevoegd voor bodembeheer;
4° voert de taken, vermeld in artikel 6, 6°, uit in overeenstemming met de standaardprocedures of de codes van goede praktijk, vermeld in het Bodemdecreet en de uitvoeringsbesluiten ervan;
5° houdt een klachtenregister bij dat ter inzage ligt voor de toezichthoudende overheid;
6° beschikt zelf over een model voor risicoanalyse van bodemverontreiniging dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer, als het om een bodemsaneringsdeskundige van type 2 gaat;
7° ...
8° beschikt over een kwaliteitshandboek, en past de inhoud ervan toe bij de uitvoering van taken in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan. Het kwaliteitshandboek wordt opgesteld conform een code van goede praktijk. Het kwaliteitshandboek bevat ook de omschrijving van de taken van de kwaliteitsverantwoordelijke, vermeld in artikel 25/1, 5°, en artikel 25/2, 12°.
De kwaliteitsverantwoordelijke heeft minstens de volgende taken bij de bodemsaneringsdeskundige:
a) optreden als algemeen aanspreekpunt over de kwaliteit van de uitvoering van de taken van de bodemsaneringsdeskundige in het kader van het Bodemdecreet en de uitvoeringsbesluiten;
b) uitvoeren van interne kwaliteitscontroles;
c) opvolgen van relevante wetgeving;
d) opvolgen van audits;
e) opvolgen en inventariseren van klachten;
9° schoolt zich of de personen die bij hem in dienst zijn, permanent bij wat betreft het milieucompartiment bodem, inclusief milieutechnologie en milieuwetgeving in verband met bodem, door cursussen, seminaries, studiedagen en dergelijke te volgen. De duur van de bijscholing van de bodemsaneringsdeskundige per kalenderjaar is als volgt :
a) in geval van een bodemsaneringsdeskundige van type 1 : de duur van de bijscholing bedraagt minstens 7,5 uur per persoon die voor de bodemsaneringsdeskundige beschikt over een handtekeningsbevoegdheid module 1 of 2. Als er meer dan twee personen beschikken over de voormelde handtekeningsbevoegdheid voor de bodemsaneringsdeskundige, is voldaan aan de bijscholingsvereiste als de totale duur van de bijscholing minstens 15 uur bedraagt;
b) in geval van een bodemsaneringsdeskundige van type 2 : de duur van de bijscholing bedraagt minstens 7,5 uur per persoon die voor de bodemsaneringsdeskundige beschikt over een handtekeningsbevoegdheid module 1 of 2, met een minimum van 20 uur als de totale duur van de bijscholing. Als er meer dan acht personen beschikken over de voormelde handtekeningsbevoegdheid voor de bodemsaneringsdeskundige, is voldaan aan de bijscholingsvereiste als de totale duur van de bijscholing minstens 60 uur bedraagt.
10° beschikt over :
a) als het gaat om een bodemsaneringsdeskundige van type 1 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
```

### flemish-vlarel-2010 p-b14491bafda3391d2d3bff9a (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-2908c1f7-0be6-4230-9760-ae1c0b22323c)

```text
b) als het gaat om een bodemsaneringsdeskundige van type 2 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid;
11° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte materiaal beschikt dat in goede staat is, voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de bemonstering van het vaste deel van de aarde en van het grondwater;
12° zorgt ervoor dat het personeel dat het veldwerk in het kader van de erkenning uitvoert, opgeleid is om monsters te nemen en veldmetingen uit te voeren;
13° voert de auditverplichtingen, opgelegd bij of krachtens artikel 8bis van het Bodemdecreet, uit.
```

### flemish-vlarel-2010 p-8df62ed7174100cace2313f2 (context by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-2908c1f7-0be6-4230-9760-ae1c0b22323c)

```text
§ 2. De erkende bodemsaneringsdeskundige van type 2 beschikt bovendien over een mathematisch grondwatermodel dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer.
```

### flemish-vlarel-2010 p-a879a1b49469f0fffe17d091 (context by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
ART. 47. (vanaf 2017-04-01)
Het erkende laboratorium verleent op elk moment toegang tot het laboratorium aan de afdeling en de bevoegde personeelsleden van het referentielaboratorium van het Vlaamse Gewest. Het erkende laboratorium, vermeld in artikel 6, 5°, c), verleent bovendien op elk moment toegang tot het laboratorium aan de subentiteit van het Departement Omgeving, bevoegd voor bodembescherming.
```

### flemish-vlarel-2010 p-32af783b4909785f1322ab00 (context by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-2908c1f7-0be6-4230-9760-ae1c0b22323c, lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
§ 1. Voor de toepassing van dit besluit wordt verstaan onder :
1° wet Geluidshinder : de wet van 18 juli 1973 betreffende de bestrijding van de geluidshinder;
2° decreet Milieubeleid : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° ...;
4° titel II van het VLAREM : het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne;
5° besluit inzake het onderhoud en nazicht van centrale stooktoestellen : het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van stooktoestellen voor verwarming van gebouwen of voor de aanmaak van warm verbruikswater;
6° het departement: het Departement Omgeving;
7° ...
8° ...
9° ...
10° ...
11°...
12° ...
13° ...
14° ...
15° het één-loket : het ondernemingsloket, vermeld in het besluit van de Vlaamse Regering van 11 december 2009 tot gedeeltelijke omzetting van artikel 6 en 8 van Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt;
16° de minister : de Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid;
17° gebruik van de erkenning : het uitvoeren van bepaalde werkzaamheden of keuringen, het uitoefenen van bepaalde functies, het verstrekken van opleidingen, het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses waarvoor de erkenning geldt;
18° referentielaboratorium : geaccrediteerde organisatie of internationaal of nationaal erkende organisatie die voldoet aan de eisen van ISO/IEC 17043 en die programma's van geschiktheidsbeproeving organiseert voor de laboratoria, vermeld in artikel 6, 5°, voor een gedeelte van een pakket of een volledig pakket als vermeld in bijlage 3, die bij dit besluit is gevoegd, in voorkomend geval op concentratieniveaus die door de minister vastgelegd kunnen worden;
19° drinkwater : water, bestemd voor menselijke consumptie, als vermeld in het artikel 2.1.2. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-2908c1f7-0be6-4230-9760-ae1c0b22323c, lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (context by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff, lk-2908c1f7-0be6-4230-9760-ae1c0b22323c, lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-041e400e21bc3697944bd620 (context by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff)

```text
ART. 100/2. (vanaf 2013-05-03)
In afwachting van de goedkeuring door de minister van het BAM ter uitvoering van artikel 4, § 1, 20°, van dit besluit, geldt als BAM het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet, dat als bijlage 2 is gevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 betreffende de erkenning van laboratoria in het kader van het Mestdecreet.
```

### flemish-vlarel-2010 p-b53e1afb2c75ab96cbc14ece (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff)

```text
ART. 103/2. (vanaf 2013-05-03)
De personen aan wie de afdeling, bevoegd voor bodembeheer, in het kader van artikel 36, 6°, van het VLAREBO handtekeningsbevoegdheid heeft verleend voor de vereiste grondige kennis van het Bodemdecreet en de uitvoeringsbesluiten ervan en voor de vereiste drie jaar ervaring in het uitvoeren van bodemonderzoeken, krijgen van rechtswege uiterlijk tot 31 december 2017 de handtekeningsbevoegdheid, vermeld in artikel 53/4, § 2, eerste lid, van dit besluit, met behoud van de toepassing van artikel 53/4, § 3, van dit besluit.
```

### flemish-vlarel-2010 p-f7303587a0275ae8a3cf6602 (cited by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff)

```text
ART. 103/3. (vanaf 2013-05-03)
De personen aan wie de afdeling, bevoegd voor bodembeheer, in het kader van artikel 36, 6°, van het VLAREBO handtekeningsbevoegdheid heeft verleend voor de vereiste vijf jaar ervaring in het leiden van de bodemsanering en voor de vereiste drie jaar ervaring in het uitvoeren van bodemonderzoeken, krijgen van rechtswege uiterlijk tot 31 december 2017 de handtekeningsbevoegdheid, vermeld in artikel 53/4, § 2, tweede lid, van dit besluit, met behoud van de toepassing van artikel 53/4, § 3, van dit besluit.
```

### flemish-vlarel-2010 p-740f522dd82d6aab540b7dca (context by lk-166e4e98-fca7-4c1b-b4de-4484e3ec2aff)

```text
ART. 105. (vanaf 2013-05-03)
Dit besluit treedt in werking op 1 januari 2011.
```

### flemish-vlarema-2012 p-aa5c483ecd49fc768f797713 (context by lk-16cc5f78-7f0c-44c9-87e2-77f391f39c91)

```text
§5. De uitgesorteerde fracties moeten worden afgevoerd in functie van hergebruik of materiaalrecyclage.
Wanneer deze uitgesorteerde fracties niet voldoen aan de acceptatiecriteria van diegene die afvalstoffen recycleert moeten deze afgevoerd worden naar een vergunde inrichting die deze fracties verder kan bewerken zodat ze wel in aanmerking komen voor hergebruik of materiaalrecyclage.
```

### flemish-vlarema-2012 p-be8bca91ed8e8c64858a9c1a (cited by lk-16cc5f78-7f0c-44c9-87e2-77f391f39c91)

```text
Elke willekeurige partij van 10 m³ gemengd bouw- en sloopafval ongeacht de dichtheid, die al dan niet na verdere uitsortering wordt aangeboden voor verbranden, storten of reinigen, mag maximaal samengesteld zijn uit:
a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 0,5 m²;
b) maximum dertig liter samen verpakt papier en karton;
c) maximum drie stukken houtafval met een oppervlakte van meer dan 0,5 m² met inbegrip van stukken houtafval waar metalen aan vastgemaakt zijn;
d) maximum dertig liter samen verpakt houtafval;
e) maximum drie stukken groenafval met een lengte van meer dan 0,5 m;
f) maximum zestig liter samen verpakt groenafval;
g) maximum drie stukken metaal met een oppervlakte van meer dan 0,25 m² of met een lengte van meer dan 1 m;
h) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 0,25 m2;
i) maximum drie stukken inert puin met een oppervlakte van meer dan 0,5 m²;
j) maximum zestig liter inert puinafval;
k) maximum één pakket transparante of witte kunststoffolie van meer dan 30 liter;
l) maximum drie stukken EPS en recycleerbare harde kunststoffen met een oppervlakte van meer dan 0,5 m2;
m) maximum vijftig stukken PMD;
n) nul afvalbanden;
o) nul stukken gevaarlijk afval, AEEA, kga, asbestcement en asbesthoudende en asbestverdachte materialen;
p) Nul stukken niet-teerhoudend asfaltpuin, funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden met een korrelgrootte boven 60 mm;
q) Nul stukken cellenbeton met een korrelgrootte boven 60 mm;
r) Nul stukken gipskartonplaten, gipsblokken met een oppervlakte van meer dan 0,5m²;
```

### flemish-vlarema-2012 p-5e7e1a3efaa1d73af59f0fbc (context by lk-16cc5f78-7f0c-44c9-87e2-77f391f39c91)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar van gemengd bouw- en sloopafval of de vergunde verwerker die gemengd bouw- en sloopafval aanvaardt, kan te allen tijde de nodige bewijsstukken voorleggen die aantonen dat hij voldoet aan alle voorwaarden, vermeld in deze afdeling. Die bewijsstukken worden minstens vijf jaar lang bijgehouden.
Verschillende inzamelaars, afvalstoffenhandelaars of -makelaars van gemengd bouw- en sloopafval of vergunde verwerkers kunnen samenwerken om aan de voorwaarden, vermeld in deze afdeling te voldoen. In dat geval wordt contractueel vastgelegd:
1° voor welke vrachten gemengd bouw- en sloopafval de samenwerking geldt;
2° welke actor de verantwoordelijkheid neemt voor welke verplichting, vermeld in deze afdeling, waarbij alle verplichtingen in de contracten worden opgenomen.
Als niet aan al de voorwaarden, vermeld in het eerste lid, is voldaan, zijn alle actoren betrokken in de samenwerking elk afzonderlijk verantwoordelijk voor alle verplichtingen, vermeld in deze afdeling en overtreden ze elk afzonderlijk het verbrandingsverbod en stortverbod, vermeld in artikel 4.5.2 en 4.5.1, als ze gemengd bouw- en sloopafval aanleveren voor verbranding of storten of gemengd bouw- en sloopafval verbranden of storten dat niet overeenkomstig afdeling 5.2.16 is beheerd.
```

### flemish-vlarel-2010 p-b3fa8c505d49f9c73182ea88 (context by lk-2908c1f7-0be6-4230-9760-ae1c0b22323c)

```text
§ 2. Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, en waarvoor in de compendia, vermeld onder paragraaf 1, geen methoden opgenomen zijn, de volgende methoden toe :
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest en de bevoegde afdeling geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De minister kan de methoden als vermeld in punt 3° en 4° bepalen.
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b, lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71, lk-8f0471c2-10cd-4495-aada-9e140a4ccad0, lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722, lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
8° toegepaste elektriciteit (16 uur) :
a) opzoeken van fouten;
b) lezen van een elektrisch schema;
c) meten van een spanning;
d) meten van een weerstand;
9° onderhoud, nazicht en ontstoring van het gastoestel (11 uur) :
a) onderhoud en nazicht van de brander en de warmtewisselaar;
b) onderhoud en nazicht van de onderdelen;
c) opsporen en verhelpen van storingen;
d) controle van het toestel na onderhoud en ontstoring;
e) uitvoeren van de controleproeven;
f) het verbrandingsrendement;
g) invullen van de verschillende attesten;
10° ...
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-845b0f007a8dcbd78183f0e1 (cited by lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b, lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71, lk-8f0471c2-10cd-4495-aada-9e140a4ccad0, lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722, lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
ART. 53/6. (vanaf 2025-04-08 tot 2026-12-31)
Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :
1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;
2° zorgt ervoor dat een van de volgende voorwaarden vervuld is :
a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;
b) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;
3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt. Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;
4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;
5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;
6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;
7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;
8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;
9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;
10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging. Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-308148606eb1e7f5dcd435ee (context by lk-45f7f24c-4bdf-4846-b338-e05e5fddc21b, lk-8e3b9b81-9844-4d02-99c1-3e04bd50fd71, lk-8f0471c2-10cd-4495-aada-9e140a4ccad0, lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722, lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
ART. 25/1. (vanaf 2025-01-23)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bodemsaneringsdeskundige van type 1 als vermeld in artikel 6, 6° :
1° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de discipline scheikunde aan bod komt;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
2° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de disciplines geologie en bodemkunde aan bod komen;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring hebben in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
3° beschikken over minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar, voorafgaand aan de erkenningsaanvraag;
4° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 1, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
5° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, §1, 8°, uitvoert.
```

### flemish-vlarel-2010 p-7a638b41063392e22465d023 (context by lk-73d10082-ebcc-4a4c-8473-346b33111f5c)

```text
3° het concentratieniveau van de te bepalen parameters moet relevant zijn voor de toetsingswaarden die opgenomen zijn in de wetgeving die van toepassing is in het Vlaamse Gewest. Als in die wetgeving een meetbereik is vastgelegd, moet het concentratieniveau bij de ringtesten daaraan voldoen;
4° de te bepalen componenten in de monsters moeten overeenstemmen met die welke opgelijst zijn in de verschillende analysemethodes, beschreven in het desbetreffende compendium. Van die componenten moet voor iedere analysemethode minstens hetzelfde aantal aanwezig zijn in een concentratie die niet lager is dan tweemaal de rapportagegrens volgens de wetgeving die van toepassing is in het Vlaamse Gewest, en niet hoger dan vijfmaal de toetsingswaarde die van toepassing is in het Vlaamse Gewest, als in een vergelijkbare ringtest, georganiseerd door het referentielaboratorium van het Vlaamse Gewest;
5° de ringtest moet, wat de algemene bepalingen, gegevensverwerking en beoordeling betreft, voldoen aan alle criteria die opgenomen zijn in hoofdstuk 1 van bijlage 10;
6° als bij de beoordeling een scoringssysteem gebruikt wordt op basis van een consensuswaarde of spreiding van de deelnemers, moeten die waarden gebaseerd zijn op minimaal vijf laboratoria, en mogen daarbij alleen resultaten in rekening gebracht worden die verkregen zijn volgens de methode, vastgelegd in artikel 45;
7° in geval van een ringtest waarbij de beoordeling berust op vergelijking met een vaste toegestane afwijking, moeten de resultaten beoordeeld worden op basis van de vaste toegestane afwijking die gebruikt wordt in de ringtest, georganiseerd door het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-396accb1a31fa2a2c575874f (cited by lk-73d10082-ebcc-4a4c-8473-346b33111f5c)

```text
ART. 8. (vanaf 2014-10-04)
De volgende algemene erkenningsvoorwaarden gelden voor alle erkenningen, vermeld in artikel 6:
1° de aanvrager van de erkenning en, in voorkomend geval, de natuurlijke personen waarvan de identiteit moet worden vermeld in de aanvraag, hebben in de periode van drie jaar die de erkenningsaanvraag voorafgaat, in een lidstaat van de Europese Economische Ruimte geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieuwetgeving die verband houden met het gebruik van de erkenning;
2° in de periode van twee jaar die de erkenningsaanvraag voorafgaat, werd geen erkenning van de aanvrager met hetzelfde voorwerp opgeheven met toepassing van artikel 54, §1, 2°, wegens de schending van een of meer van de algemene of bijzondere gebruikseisen van de erkenning.
```

### flemish-vlarel-2010 p-f8e0d81f68f9bcd790a21191 (context by lk-73d10082-ebcc-4a4c-8473-346b33111f5c)

```text
ART. 22. (vanaf 2014-10-04)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 6, 4°, c) :
1° beschikken over degelijke procedures om de opleiding of de opleiding en de bijscholing inzake gasvormige brandstof module GI of de modules GI en GII met het bijhorende examen, vermeld in artikel 43/1, § 1 en § 2, te organiseren;
2° beschikken over bevoegd technisch personeel dat belast wordt met het theoretische en praktische onderricht. Het personeel dat belast wordt met het onderricht, beschikt over een erkenning als technicus gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 2°. Het certificaat van bekwaamheid inzake gasvormige brandstof werd behaald in een ander opleidingscentrum dan waar het personeelslid onderricht geeft;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de jury bestaat uit minstens drie specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master of een bachelor uit een afstudeerrichting of opleiding als vermeld in bijlage 5, die bij dit besluit is gevoegd, of een persoon met minstens tien jaar ervaring in de materie die erkend is als technicus gasvormige brandstof en die actief is in het vak;
b) minstens twee juryleden beschikken over een erkenning als technicus gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 2°. Het certificaat van bekwaamheid inzake gasvormige brandstof werd behaald in een ander opleidingscentrum dan waar ze jureren;
c) minstens een van de leden van de examenjury is een erkende technicus gasvormige brandstof die extern is aan het opleidingscentrum en die actief is in de verwarmingswereld.
```

### flemish-vlarel-2010 p-526068b0af03f07f67f4407e (cited by lk-73d10082-ebcc-4a4c-8473-346b33111f5c, lk-951e3238-8357-4e29-9c60-4abca79371c0, lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/5;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 307/2008 een geldig certificaat hebben behaald;
12° koeltechnisch bedrijf als vermeld in artikel 6, 7°, b) :
a) de bedrijven die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/4;
b) de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 6 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
13° bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c) : de bedrijven die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 8 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
14° keuringsinstelling als vermeld in artikel 6, 8° : de instellingen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 25/6;
15° milieucoördinator als vermeld in artikel 6, 3°, a), van dit besluit: de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 18 van dit besluit.
De erkenning, vermeld in het eerste lid, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan dde bevoegde afdeling en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon of het bedrijf, vermeld in het eerste lid, 7°, b), 8°, b), 9°, b), 10°, b), 11°, b), 12°, b), en 13°, beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven, en legt zijn certificaat en, in voorkomend geval, de vertaling ervan voor aan de bevoegde afdeling, bij de melding van het gebruik van de erkenning.
De erkenning, vermeld in het eerste lid, 14°, gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de afdeling, bevoegd voor milieuvergunningen, en de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling. De persoon, vermeld in het eerste lid, 15°, legt zijn getuigschrift van aanvullende vorming voor milieucoördinatoren van het eerste, het tweede of overgangsniveau voor aan de bevoegde afdeling, bij melding van het gebruik van de erkenning.
```

### flemish-vlarel-2010 p-3055dffbba9b9d5451d8814c (cited by lk-73d10082-ebcc-4a4c-8473-346b33111f5c, lk-951e3238-8357-4e29-9c60-4abca79371c0)

```text
§ 3. De erkenning van rechtswege, vermeld in paragraaf 1 en 2, is niet van toepassing op personen die niet voldoen aan de algemene erkenningsvoorwaarden, vermeld in artikel 8.
```

### flemish-vlarel-2010 p-43c656f01510132aba3e3a4d (context by lk-73d10082-ebcc-4a4c-8473-346b33111f5c, lk-951e3238-8357-4e29-9c60-4abca79371c0)

```text
ART 38. (vanaf 2025-03-02)
De erkende MER-deskundige, vermeld in artikel 6, 1°, d) :
1° beschikt over de nodige software voor het voorspellen van effecten van plannen en projecten op mens en milieu en kan die hanteren en de resultaten ervan correct interpreteren;
2° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
3° blijft op de hoogte van de recentste ontwikkelingen en wetgeving over de discipline waarvoor hij erkend is, door jaarlijks acht bijscholingspunten te verzamelen als vermeld in bijlage 26, die bij dit besluit is gevoegd;
4° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-45e8a7f3f8ff9be486288012 (context by lk-951e3238-8357-4e29-9c60-4abca79371c0, lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§ 1. Personen die houder zijn van een titel die krachtens artikel 31 gelijkwaardig is bevonden aan een erkenning als vermeld in artikel 6, zijn voor die laatste erkenning van rechtswege erkend.
De erkenning gaat in op de datum waarop het gebruik van de erkenning wordt gemeld aan de bevoegde afdeling, de identificatiegegevens, vermeld in bijlage 19, die bij dit besluit is gevoegd, worden bezorgd aan de bevoegde afdeling.
```

### flemish-vlarel-2010 p-dc930ebbf9c2aa058e2e4f90 (cited by lk-951e3238-8357-4e29-9c60-4abca79371c0, lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§ 2. De volgende personen zijn van rechtswege erkend als :
1° technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 14;
2° technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 15;
3°...;
4° stookolietechnicus als vermeld in artikel 6, 2°, d) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17;
5° milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit, vermeld in artikel 6, 3°, b) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 19.
6° airco-energiedeskundige als vermeld in artikel 6, 1°, f) : de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 13/1.
7° koeltechnicus als vermeld in artikel 6, 2°, e) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/1;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 4 van verordening nr. 2015/2067 een geldig certificaat hebben behaald;
8° technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/2;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 5 van verordening nr. 304/2008 een geldig certificaat hebben behaald;
9° technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/3;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 2015/2066 een geldig certificaat hebben behaald;
10° technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 6, 2°, h) :
a) de personen die voldoen aan de bijzondere erkenningsvoorwaarden, vermeld in artikel 17/4;
b) de personen die in een ander gewest in België of in een andere lidstaat van de Europese Economische Ruimte conform artikel 3 van verordening nr. 306/2008 een geldig certificaat hebben behaald;
11° technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i) :
```

### flemish-vlarel-2010 p-fdbec172faf38469268285e4 (context by lk-951e3238-8357-4e29-9c60-4abca79371c0)

```text
§ 9. Het erkende laboratorium, vermeld in artikel 6, 5°, d), zorgt dat de geregistreerde monsternemer gedurende de monsternemingen over het nodige materiaal, vermeld in het BAM, beschikt.
```

### flemish-vlarel-2010 p-39ded1b0d6304d78e4d5a29a (cited by lk-951e3238-8357-4e29-9c60-4abca79371c0, lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
ART. 14. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus vloeibare brandstof als vermeld in artikel 6, 2°, a) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake vloeibare brandstof, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, b), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het examen, vermeld in artikel 43, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6,
4°, b) ;
3° ...
```

### flemish-vlarel-2010 p-e037c76115c398a01b18c8e1 (cited by lk-951e3238-8357-4e29-9c60-4abca79371c0, lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
ART. 15. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake gasvormige brandstof, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, c), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het examen, vermeld in artikel 43/1, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, c);
3° ...
```

### flemish-vlarel-2010 p-51b97d46d0a78c39a0e3e32e (context by lk-951e3238-8357-4e29-9c60-4abca79371c0)

```text
§ 4. de bevoegde afdeling kan een koelinstallatie, een warmtepomp of een koeleenheid op koelwagens en koelaanhangwagens die door een erkende koeltechnicus of een erkend koeltechnisch bedrijf geïnstalleerd, onderhouden, gerepareerd of buiten dienst gesteld werd, die door een erkende koeltechnicus gecontroleerd werd op lekkage of waaruit gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden teruggewonnen door een erkende koeltechnicus als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling. Bovendien kan de bevoegde afdeling het gebruik van de erkenning als koeltechnicus of als koeltechnisch bedrijf onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-eec6b26d15613f505dd4f0a5 (cited by lk-951e3238-8357-4e29-9c60-4abca79371c0)

```text
ART. 58/2. (vanaf 2024-07-01)
Om aangewezen te worden als keuringsinstelling, moet een instelling aan de volgende voorwaarden voldoen :
1° een rechtspersoon zijn;
2° een of meer keurders aanwijzen die aan de volgende voorwaarden voldoen :
a) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1 : een erkenning als technicus vloeibare brandstof, of gasvormige brandstof als vermeld in artikel 32, § 2, eerste lid, 1°,of 2°, bezitten en beschikken over minstens drie jaar praktijkervaring in de verwarmingssector;
b) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2 : een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°, bezitten;
c) in geval van een keuringsinstelling als vermeld in artikel 58/1, §3: een erkenning als stookolietechnicus als vermeld in artikel 32, §2, eerste lid, 4°, of een erkenning als milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen als vermeld in artikel 6, 1°, a), bezitten;
d) in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4 : een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I bezitten en beschikken over minstens drie jaar praktijkervaring in de koelsector;
3° in geval van een keuringsinstelling als vermeld in artikel 58/1, § 1, voor de activiteiten, vermeld in artikel 58/1, § 1, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 2, voor de activiteiten, vermeld in artikel 58/1, § 2, eerste lid, of in geval van een keuringsinstelling als vermeld in artikel 58/1, §3, voor de activiteiten, vermeld in artikel 58/1, §3, of in geval van een keuringsinstelling als vermeld in artikel 58/1, § 4, voor de activiteiten, vermeld in artikel 58/1, § 4, geaccrediteerd zijn als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020, hetzij een bewijs leveren dat een aanvraag om die accreditatie te verkrijgen, aanvaard is door BELAC of een gelijkwaardig accreditatiesysteem.
de bevoegde afdeling wijst een keuringsinstelling aan voor een periode van maximaal vier jaar.
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
De technische opleiding vloeibare brandstof omvat 24 uur theorie en 44 uur praktijk met betrekking tot de centrale stooktoestellen, gevoed met vloeibare brandstof, waarbij het totale aantal te besteden lesuren als richtwaarde geldt.
Het programma omvat minstens de volgende leerstof :
1° de kenmerken van de stookoliën;
2° toegepaste elektriciteit voor verwarmingstechnieken;
3° de technologie en de uitrusting van stookketels;
4° de verschillende types van oliebranders;
5° de onderdelen van een oliebrander;
```

### flemish-vlarel-2010 p-1921b3b3cb2c3beb7a945231 (context by lk-951e3238-8357-4e29-9c60-4abca79371c0, lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
6° de compatibiliteit stookketel-brander;
7° de regelings- en de veiligheidsapparatuur;
8° de afstelling van de oliebrander;
9° de reparatie en het ontstoren van stookketels, branders;
10° het reinigen van stookketels en branders;
11° de verbranding van stookolie;
12° de warmtetransmissie;
13° de verbrandingscontrole;
14° de schoorsteen;
15° het nazicht en het vegen van de schoorsteen;
16° de inrichting en de verluchting van het stooklokaal;
17° de werking, het gebruik, de controle en het onderhoud van de meetapparatuur, vereist voor het uitvoeren van de controleproeven met betrekking tot de goede werking;
18° de rol van de erkende technicus vloeibare brandstof;
19° het invullen van het reinigingsattest en het verbrandingsattest;
20° het opmaken/invullen van een keuringsrapport;
21° de reglementering over het opslaan van de brandstof;
22° elementen van rationeel energiegebruik en energiebesparing bij verwarming met vloeibare brandstof;
23° milieuaspecten, verbonden aan verwarming met vloeibare brandstof;
24° ...;
25° de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest, het voorkomen in en rond stookketels en rond verwarmingsbuizen, hoe herkennen, wat te doen bij aantreffen, de noodzaak van bewerken en afbraak van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen, persoonlijke beschermingsmiddelen en nuttige websites met betrekking tot asbest.
```

### flemish-vlarel-2010 p-ed0c7883cb3b61c89f0314b2 (context by lk-951e3238-8357-4e29-9c60-4abca79371c0)

```text
ART. 43. (vanaf 2024-07-01)
```

### flemish-vlarel-2010 p-88290070ae0c9d89f8471381 (cited by lk-951e3238-8357-4e29-9c60-4abca79371c0)

```text
§ 1. Het erkende opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 6, 4°, b), organiseert de opleiding met het bijhorende examen inzake vloeibare brandstof, waarvan de inhoud en de minimale duur van de opleiding worden vastgelegd in bijlage 1, hoofdstuk 3, afdeling 1, onderafdeling 1 en 2, die bij dit besluit is gevoegd, en organiseert, in voorkomend geval, de bijscholing met het bijhorende examen inzake vloeibare brandstof, waarvan de inhoud van de bijscholing en de minimale duur van de bijscholing en het bijhorende examen worden vastgelegd in bijlage 1, hoofdstuk 3, afdeling 1, onderafdeling 3, die bij dit besluit is gevoegd.
Het bijhorende examen bestaat uit vier onderdelen :
1° een schriftelijk theoretisch deel;
2° een praktische proef;
3° een mondeling theoretisch deel;
4° een onderdeel over de kennis van de Vlaamse wetgeving en de daarin opgenomen terminologie;
5° ...
Een persoon is geslaagd voor het examen als hij voldoet aan de volgende voorwaarden :
1° voor het schriftelijke theoretische deel, de praktische proef, het mondelinge theoretische deel en het onderdeel over de kennis van de Vlaamse wetgeving en de daarin opgenomen terminologie telkens minstens vijftig procent van de punten behalen en voor die vier onderdelen in totaal minstens zestig procent van de punten behalen;
2° ...
Het erkende opleidingscentrum verifieert de identiteit van de deelnemer bij het examen aan de hand van een geldig identiteitsbewijs.
```

### flemish-vlarel-2010 p-92f439ed280ca7994923da4a (context by lk-951e3238-8357-4e29-9c60-4abca79371c0)

```text
§ 2. Het erkende opleidingscentrum, vermeld in paragraaf 1, reikt binnen een maand na een examen een certificaat van bekwaamheid of, in voorkomend geval, van bijscholing inzake vloeibare brandstof uit nadat een persoon de opleiding of, in voorkomend geval, de bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in paragraaf 1.
Het certificaat bevat minstens de gegevens, vermeld in bijlage 14, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt het opleidingscentrum de instructies van de bevoegde afdeling.Een kopie van het uitgereikte certificaat wordt gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en de toezichthouder.
Het erkende opleidingscentrum, vermeld in paragraaf 1, registreert binnen de maand na elk examen het certificaat via de elektronische weg die de bevoegde afdeling vastlegt, waarbij minstens de gegevens, vermeld in bijlage 15, 5° en 10°, die bij dit besluit is gevoegd, aan de bevoegde afdeling worden bezorgd.
```

### flemish-vlarem-ii-1995 p-29bcdbf5c41399bc0d098737 (context by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
§1. Elke bemaling wordt gedimensioneerd en geëxploiteerd volgens een code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-21a8abe9eb453e638317e326 (cited by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
§2. Een bemalingspomp mag alleen geplaatst worden door een boorbedrijf dat erkend is volgens het VLAREL van 19 november 2010 voor de discipline, vermeld in artikel 6, 7°, a), 1), van het voormelde besluit. Uiterlijk de derde werkdag nadat een bemalingspomp is geplaatst, bezorgt het erkende boorbedrijf van elke debietmeter die bedoeld is voor de registratie van het opgepompte en weer in de ondergrond gebrachte debiet, de volgende informatie via een webapplicatie van de Databank Ondergrond Vlaanderen:
1° het merk en serienummer;
2° het tijdstip van de plaatsing en de tellerstand op het moment van de plaatsing.
Bij het ontmantelen van de bemalingsinstallatie bezorgt het erkende boorbedrijf uiterlijk de derde werkdag na de ontmanteling het tijdstip van de ontmanteling en de tellerstand op het moment van de ontmanteling via een webapplicatie van de Databank Ondergrond Vlaanderen.
Als debietmeters worden verplaatst of toegevoegd, gelden de bepalingen van artikel 5.53.3.3, §6.
Het eerste en tweede lid van deze paragraaf zijn niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-c173523186ba029dda012685 (context by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
§3. Met behoud van de toepassing van artikel 5.53.3.3, §8, wordt de tellerstand van elke debietmeter op de eerste vijf werkdagen na de opstart en vervolgens wekelijks geregistreerd. Bij die registratie wordt ook de goede werking van de debietmeter gecontroleerd.
In afwijking van artikel 5.53.3.3, §8, hoeft geen tellerstand genoteerd te worden op de laatste dag van het jaar als de bemaling al is stopgezet en de tellerstand met toepassing van paragraaf 2 is doorgegeven via de webapplicatie van de Databank Ondergrond Vlaanderen.
Het eerste lid van deze paragraaf is niet van toepassing op activiteiten die voor 1 juli 2025 vergund zijn of waarvan akte genomen is, en uiterlijk opgestart zijn op 31 december 2026.
```

### flemish-vlarem-ii-1995 p-d39c921b1966fad187a5c447 (context by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
§2 ...
```

### flemish-vlarem-ii-1995 p-284b0a5087c1acc8ee9a0d63 (cited by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
ART. 5.53.6.1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.2 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-052c41a519fa0dac1bcb47a5 (cited by lk-9bec2a04-1cf7-4f3c-aa98-f9dbea41a722)

```text
ART. 5.53.6.1.2. (vanaf 2025-04-08)
```

### flemish-vlarel-2010 p-21e809de639142ac5015ab75 (context by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
ART. 17. (vanaf 2022-11-26)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een stookolietechnicus als vermeld in artikel 6, 2°, d) :
1° een natuurlijke persoon zijn;
2° in het bezit zijn van een certificaat van bekwaamheid inzake de controle en het onderhoud van stookolietanks, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, e), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/3, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 40, eerste lid, 3°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, e) ;
3° ...
```

### flemish-vlarel-2010 p-a5fe110411e083fc57ed8e63 (context by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§ 2. De regeling, vermeld in paragraaf 1, laat de bepalingen van hoofdstuk 9 en 10 onverkort van toepassing.
(vanaf 2014-10-04)
Een erkend opleidingscentrum als vermeld in artikel 6, 4°, c), heeft in zijn werkplaats minstens de volgende toestellen, apparaten en didactische hulpmiddelen :
1° een voor de huidige markt representatieve verzameling van gastoestellen :
a) een atmosferische vloerketel met thermokoppel;
b) een atmosferische vloerketel met ionisatiebeveiliging;
c) een atmosferische wandketel met thermokoppel;
d) een atmosferische wandketel met ionisatiebeveiliging;
e) een gasunit;
f) enkele gasketels met ventilatorbrander (module GII) : eentraps, tweetraps glijdend;
2° didactische panelen regeltechniek, met inbegrip van een weersafhankelijke regeling;
3° een didactisch paneel branderwerking;
4° een didactisch paneel onderdelen gasstraat;
5° onderdelen gasstraat;
6° meetapparatuur voor controle van de verbranding : minstens één elektronisch rookgasanalysetoestel per drie cursisten;
7° meetapparatuur voor drukmetingen : gasmanometers;
8° apparatuur voor controle van de gaslekdichtheid;
9° een simulatiepaneel of de didactische uitvoering van een volledige centraleverwarmingsinstallatie met stookketel/brander, aquastaat, voorziening voor sanitair warm water, ruimteverwarming, kamerthermostaat, buitenvoeler, vierwegmengkraan;
10° doorsneden van stookketels en branders.
(vanaf 2014-10-04)
```

### flemish-vlarel-2010 p-97721c61eeada040bc64d944 (cited by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
Inleiding<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
De opleiding van een technicus gasvormige brandstof wordt modulair georganiseerd. Ze bestaat uit twee modules: een module GI en uitbreidingsmodule GII. Elke module heeft betrekking op een categorie van gastoestellen. Er kan pas deelgenomen worden aan het examen over module GII nadat module GI met vrucht is afgerond en nadat de persoon geslaagd is voor een voorafgaande test over elektriciteit.
Daardoor worden twee niveaus van technici gasvormige brandstof gecreëerd:
1° technicus niveau GI met certificaat niveau GI: onderhoud en nazicht van gastoestellen aangesloten als type B en C;
2° technicus niveau GII met certificaat niveau GII: onderhoud en nazicht van gastoestellen aangesloten als type B of type C en gasketels met ventilatorbrander.
BIJLAGE 4 (vanaf 2014-10-04)
De aanvraag om een erkenning als deskundige in de discipline houders voor gassen of gevaarlijke stoffen als vermeld in artikel 6, 1°, a), kan worden ingediend voor een of meer van de volgende domeinen en deeldomeinen:
A. attestaties (hoofdstukken 5.6, 5.16 en 5.17 van titel II van het VLAREM):
A1...... attestatie houders: prototypekeuringen van in serie gebouwde houders; individuele keuringen van andere; aanvaarding van gelijkwaardige systemen voor opslag
A2...... attestatie overvulbeveiligingssystemen
A3...... attestatie lekdetectiesystemen
A4...... attestatie gelijkwaardige alternatieven voor niet toegankelijke leidingen
B. controle bij plaatsing van nieuwe houders:
B1...... controle vóór de plaatsing en vóór de ingebruikname van houders van brandbare vloeistoffen (hoofdstuk 5.6 van titel II van het VLAREM)
B2.1... controle vóór de plaatsing en vóór de ingebruikname van houders van gevaarlijke vloeistoffen van groep 1 en groep 2 (hoofdstuk 5.17 van titel II van het VLAREM)
B2.2... controle vóór de plaatsing en vóór de ingebruikname van houders van gevaarlijke vloeistoffen van groep 3 (hoofdstuk 5.17 van titel II van het VLAREM)
B3...... controle vóór de plaatsing en vóór de ingebruikname van vaste houders van gevaarlijke gassen (hoofdstuk 5.17 van titel II van het VLAREM)
C. uitvoeren van periodieke onderzoeken van houders:
C1...... uitvoeren van de periodieke onderzoeken van ondergrondse en bovengrondse houders van brandbare vloeistoffen (hoofdstuk 5.6 van titel II van het VLAREM)
C2.1. uitvoeren van de periodieke onderzoeken van ondergrondse en bovengrondse houders van gevaarlijke vloeistoffen van groep 1 en groep 2 (hoofdstuk 5.17 van titel II van het VLAREM)
```

### flemish-vlarel-2010 p-ea942948a3fdd96ef940c996 (context by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
C2.2.. uitvoeren van de periodieke onderzoeken van ondergrondse en bovengrondse houders van vloeistoffen van groep 3 (hoofdstuk 5.17 van titel II van het VLAREM)
C3...... uitvoeren van de periodieke onderzoeken van vaste houders voor opslag van gevaarlijke gassen (hoofdstuk 5.17 van titel II van het VLAREM)
D. uitvoeren van de controles en periodieke onderzoeken van installaties voor het behandelen van gassen (hoofdstuk 5.16 van titel II van het VLAREM):
E. uitvoeren van de controles en periodieke onderzoeken van damprecuperatiesystemen (hoofdstuk 5.6 van titel II van het VLAREM)
BIJLAGE 7 (vanaf 2014-10-04)
MINIMUMCHECKLIST VOOR HET KWALITEITSHANDBOEK
Hieronder volgt een overzicht van hoe het kwaliteitshandboek er moet uitzien.
HOOFDSTUK I. - Organisatie
I.1. Identiteit
I.2. Doelstelling van het kwaliteitsbeleid
I.3. Verklaring onafhankelijkheid en integriteit
I.4. Organisatiestructuur
I.4.a. Organisatieschema : organogram opstellen
I.4.b. Functiebeschrijvingen
I.5. Aanwerving en selectie : bijvoorbeeld wat te doen als iemand vertrekt
I.6. Opleiding personeel + eigen opleiding als milieudeskundige
HOOFDSTUK II. - Operationaliteit
II.1. Ruimten en omgeving
II.1.a. Ligging, indeling van de lokalen
II.2. Uitrusting van het laboratorium
```

### flemish-vlarel-2010 p-7196979316f5f175752d82a2 (context by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§ 1. Het erkende opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 6, 4°, c), organiseert de opleiding met het bijhorende examen inzake gasvormige brandstof, waarvan de inhoud en de minimale duur van de opleiding worden vastgelegd in bijlage 1, hoofdstuk 3, afdeling 2, onderafdeling 1 tot en met 5, die bij dit besluit is gevoegd, en organiseert, in voorkomend geval, de bijscholing met het bijhorende examen inzake gasvormige brandstof waarvan de inhoud en de minimale duur van de bijscholing worden vastgelegd in bijlage 1, hoofdstuk 3, afdeling 2, onderafdeling 6, die bij dit besluit is gevoegd.
De opleiding en bijscholing gasvormige brandstof bestaan telkens uit twee modules: een basismodule GI over algemeenheden met betrekking tot het verwarmen met gasvormige brandstof en over gasketels met niet-premix brander en met premix brander, en een uitbreidingsmodule GII over gasketels met ventilatorbrander. Na elke module volgt een examen.
Het bijhorende examen van de module GI bestaat uit vier onderdelen :
1° een schriftelijk theoretisch deel;
2° een praktische proef;
3° een mondeling theoretisch deel;
4° een onderdeel over de kennis van de Vlaamse wetgeving en de daarin opgenomen terminologie;
5° ...
Een persoon is geslaagd voor het examen module GI als hij voldoet aan de volgende voorwaarden :
1° voor het schriftelijke theoretische deel, de praktische proef, het mondelinge theoretische deel en het onderdeel over de kennis van de Vlaamse wetgeving en de daarin opgenomen terminologie telkens minstens vijftig procent van de punten behalen en voor die vier onderdelen in totaal minstens zestig procent van de punten behalen;
2° ...
Het bijhorende examen van de module GII bestaat uit drie onderdelen :
1° een schriftelijk theoretisch deel;
2° een praktische proef;
3° een mondeling theoretisch deel.
Een persoon is geslaagd voor het examen module GII als hij voor ieder onderdeel minstens vijftig procent van de punten behaalt en in totaal minstens zestig procent van de punten behaalt.
Het erkende opleidingscentrum verifieert de identiteit van de deelnemer bij het examen aan de hand van een geldig identiteitsbewijs.
```

### flemish-vlarel-2010 p-53b4b7d16024dca435d0ee0e (cited by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§2. Het erkende opleidingscentrum, vermeld in paragraaf 1, past de volgende voorwaarde voor toelating tot het bijhorende examen van de betreffende module toe : aan het examen met betrekking tot de uitbreidingsmodule GII over gasketels met ventilatorbrander kan alleen deelgenomen worden door een technicus met een certificaat van bekwaamheid inzake gasvormige brandstof niveau GI, die geslaagd is voor een voorafgaande test over elektriciteit.
```

### flemish-vlarel-2010 p-88bf4082bcd167614e7fba81 (context by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§ 3. Het erkende opleidingscentrum, vermeld in paragraaf 1, reikt binnen een maand na een examen een certificaat van bekwaamheid of, in voorkomend geval, van bijscholing inzake gasvormige brandstof uit nadat een persoon de opleiding of, in voorkomend geval, de bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in paragraaf 1.
Het certificaat bevat minstens de gegevens, vermeld in bijlage 14, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt het opleidingscentrum de instructies van de bevoegde afdeling. Een kopie van het uitgereikte certificaat wordt gedurende ten minste vijf jaar bewaard en ter beschikking gehouden van de bevoegde afdeling en de toezichthouder.
Het erkende opleidingscentrum, vermeld in paragraaf 1, registreert binnen de maand na elk examen het certificaat via de elektronische weg die de bevoegde afdeling vastlegt, waarbij minstens de gegevens, vermeld in bijlage 15, 5° en 10°, die bij dit besluit is gevoegd, aan de bevoegde afdeling worden bezorgd.
```

### flemish-vlarel-2010 p-62024b489daedb4a09c78691 (cited by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
Art. (vanaf 2024-07-01)
De technische opleiding gasvormige brandstof, module GI, omvat 96 uur met betrekking tot gastoestellen aangesloten als type B of type C, waarbij het totale aantal te besteden lesuren en, in voorkomend geval, het aantal te besteden lesuren per programmaonderdeel als richtwaarden gelden. Het programma bestaat uit de volgende onderdelen (niet limitatief) :
1° inleiding - doelstelling;
2° eenheden, grootheden en symbolen (4 uur) :
a) druk, temperatuur, dichtheid, debiet;
b) k.o.w., k.b.w., verbrandingswaarde;
c) wobbe-index;
d) dauwpunt, kookpunt;
e) dampspanning;
3° reglementering (5 uur) :
a) Europese normen;
b) Belgische normen (NBN D51-003, NBN B61-001 en PR NBN B61-002);
c) rol van de erkende technicus gasvormige brandstof niveau GI;
d) veiligheidsvoorschriften;
4° technologie (34 uur) :
a) kennis van de gassoorten;
b) de verbranding van gas - verbrandingsproducten - milieubelastende rookgassen;
c) het verbrandingsrendement;
d) bouw en werking van atmosferische gastoestellen;
e) bouw en werking van gasunits;
```

### flemish-vlarel-2010 p-b814c505a155fb26bf559d29 (context by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
f) branderautomaten;
g) gas- en luchtdrukmetingen;
h) verhoudingsregelaar gas/lucht;
5° inrichting van de stookplaats : 8 uur :
a) verluchting van de stookplaats;
b) afvoer van de rookgassen;
c) de aanwezigheid van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen : wat is asbest, de gezondheidsrisico's van asbest, het voorkomen in en rond stookketels en rond verwarmingsbuizen, hoe herkennen, wat te doen bij aantreffen, de noodzaak van bewerken en afbraak van asbesthoudend materiaal in en rond stookketels en rond verwarmingsbuizen, persoonlijke beschermingsmiddelen en nuttige websites met betrekking tot asbest;
6° toestelleer (6 uur) :
a) toegestane materialen;
b) toegestane gassen;
c) dichtheid van een gastoestel;
d) aflezen van het gasdebiet;
e) meten van de gasdruk;
7° regelingen (4 uur) :
a) thermostaten;
b) ketelapparatuur;
c) thermische terugslagbeveiliging;
d) atmosferische beveiliging;
e) ionisatiebeveiliging;
f) pressostaten;
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (context by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-aed38ff61fc47a975f6c7f93 (cited by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :
1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;
2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;
3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);
4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.
5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;
6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);
7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);
8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f18698fe15aea237113d4cd9 (context by lk-a13034c0-0404-4b51-b573-34a8116ca389)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-d5411360676eb7e3cdffc8b9 (context by lk-b29d89b2-c503-4217-a7c3-b29039257494)

```text
ART 13/2. (vanaf 2019-10-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de MER-coördinator, vermeld in artikel 6, 1°, g):
1° een natuurlijke persoon zijn;
2° minstens de graad van master, bachelor of een daarmee gelijkgeschakelde graad hebben behaald;
3° minstens drie jaar praktische ervaring hebben met het meewerken aan de coördinatie van milieueffectrapporten, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
4° met gunstig gevolg een opleiding hebben gevolgd waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-31a3d9a5f8de656e1954d3e2 (context by lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
§2. Tijdens de proefbemaling worden geen uitgravingen onder het natuurlijke grondwaterpeil uitgevoerd.
```

### flemish-vlarem-ii-1995 p-da69295135ab934e4098902b (cited by lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
ART 5.53.6.6.1. (vanaf 2024-10-06)
De bepalingen van dit artikel zijn van toepassing op de activiteiten, vermeld in rubriek 53.8 van de indelingslijst.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt voor huishoudelijke doeleinden het grondwatergebruik beperkt tot maximaal 30 m³ per jaar en per gedomicilieerde in de wooneenheden waarvoor de grondwaterwinning gebruikt wordt en tot maximaal 15 m³ per jaar en per geregistreerde in het bevolkingsregister in het kader van gedeeld verblijf voor de betrokken wooneenheden waarvoor de grondwaterwinning gebruikt wordt.
Het is vanaf 1 juli 2025 verboden de vergunningsplichtige grondwaterwinningen, vermeld in rubriek 53.8 van de indelingslijst, aan te leggen als ze geheel of gedeeltelijk in een ruimtelijk kwetsbaar gebied liggen, zoals bepaald in artikel 1.1.2 van de Vlaamse Codex Ruimtelijke Ordening, én niet verenigbaar zijn met de bestemmingsvoorschriften.
Vergunningsplichtige grondwaterwinningen die langer dan tien jaar in exploitatie zijn, met uitzondering van de grondwaterwinningen waarvan de aanleg uitgesloten is van het toepassingsgebied van een boorbedrijf als vermeld in artikel 6, 7°, a), van het VLAREL, worden minimaal één keer om de tien jaar nagekeken en onderhouden door een boorbedrijf als vermeld in artikel 6,7°, a), van het VLAREL dat erkend is volgens de bepalingen van het VLAREL. Bij die controle wordt de staat van de winningsputten, de peilputten en de debietmeters nagekeken op conformiteit met de code van goede praktijk. De conclusies van die controle en alle uitgevoerde en nog uit te voeren aanpassingen en werkzaamheden worden beschreven in een rapport voor de exploitant dat ter inzage van de toezichthouders wordt gehouden.
Voor grondwaterwinningen die voor 1 januari 2020 vergund zijn of waarvan voor 1 januari 2020 akte genomen is, wordt de eerste controle uiterlijk op 31 december 2029 uitgevoerd.
```

### flemish-vlarem-ii-1995 p-3d25c71d28919df1e643aaae (context by lk-b3e938dd-5f03-4367-b5a5-b7955d6f06b8)

```text
ART. 5.54.2. (vanaf 2024-10-06)
```

### flemish-vlarema-2012 p-397b8a52f13e63208f099906 (context by lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29, lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
§3. In afwijking van de eerste paragraaf kan de afvalstoffenproducent:
1° keukenafval, etensresten en onverpakt levensmiddelenafval samenvoegen in dezelfde inzamelrecipiënt;
2° keukenafval, etensresten, onverpakt levensmiddelenafval en levensmiddelenafval in zijn primaire verpakking samenvoegen in dezelfde inzamelrecipiënt, onder de volgende cumulatieve voorwaarden:
a) de inzamelrecipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de verpakkingen en andere verontreinigingen gescheiden worden van keukenafval, etensresten en levensmiddelenafval;
b) de afvalstoffenproducent heeft een contract gesloten met een inzamelaar, afvalstoffenhandelaar of -makelaar, waarin de samengevoegde fracties en hun verdere behandeling worden gespecificeerd.
```

### flemish-vlarema-2012 p-e1406dde12a32d3cbca01427 (cited by lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29, lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0)

```text
§4. In afwijking van de eerste paragraaf mag de afvalstoffenproducent papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies samenvoegen in dezelfde recipiënt onder de volgende cumulatieve voorwaarden:
1° het zijn droge, niet-gevaarlijke afvalfracties, waarbij de samenvoeging van de fracties het achteraf uitsorteren en de recyclage van de afzonderlijke afvalfracties niet verhindert of laagwaardiger maakt dan dat het geval zou zijn als de inzameling volledig gescheiden gebeurt;
2° de recipiënt bevat geen andere afvalstoffen, geen bouw- en sloopafval en geen bedrijfsrestafval;
3° als er een beroep gedaan wordt op een inzamelaar, handelaar of makelaar van afvalstoffen, sluit de afvalstoffenproducent daarmee een contract, waarin de samengevoegde fracties worden gespecificeerd, en waarin wordt vermeld dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten;
4° de recipiënt wordt overgebracht naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd.
```

### flemish-vlarema-2012 p-3e2de0c4f4ada9c52ea3ef6d (cited by lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29, lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0)

```text
§5. In afwijking van de verplichting, vermeld in de eerste paragraaf, mag de afvalstoffenproducent in dezelfde recipiënt verschillende fracties bouw- en sloopafval samenvoegen, onder de volgende cumulatieve voorwaarden:
1° het gaat om afval van bouw-, sloop- of renovatiewerken dat voldoet aan de definitie van bouw- en sloopafval volgens artikel 1.2.1, §2, 11°/1 en waarbij aan een van de volgende voorwaarden is voldaan:
a) de aaneengesloten beschikbare ruimte voor het plaatsen en beladen van de inzamelrecipiënten bedraagt maximaal 40 m²;
b) of de totale hoeveelheid gemengd bouw- en sloopafval die gedurende de uitvoering van de werf vrijkomt, is kleiner dan 40 m³;
c) of er is een gemotiveerde verklaring van de veiligheidscoördinator die stelt dat de respectievelijke fracties niet gescheiden vrijkomen omwille van veiligheid, stabiliteit of technische uitvoeringsbeperkingen of gevaar voor werknemers;
2° het bouw- en sloopafval is rechtstreeks afkomstig van een actieve werf;
3° het zijn droge, niet-gevaarlijke afvalfracties. Asbesthoudende of asbestverdachte materialen, verontreinigde fracties bouw- en sloopafval en funderingsmaterialen die niet onder het eenheidsreglement voor gerecycleerde granulaten kunnen verwerkt worden, zijn uitgesloten van deze gemengde inzameling;
4° het bouw- en sloopafval wordt beheerd zoals bepaald in onderafdeling 5.2.16.
```

### flemish-vlarema-2012 p-53e772339e680deb170671f6 (context by lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29)

```text
§ 7. De afvalstoffenproducent die zelf regelingen treft, de inzamelaar, afvalstoffenhandelaar of -makelaar bewaart het digitale, volledig ingevulde identificatieformulier gedurende een periode van minimaal vijf jaar.
```

### flemish-vlarema-2012 p-8c4d49dc9b4d69836b47340a (cited by lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29)

```text
Naast de algemene voorwaarden, vermeld in deze afdeling, moeten inzamelaars, afvalstoffenhandelaars of -makelaars bijkomend :
1° informatie verstrekken aan de afvalstoffenproducenten over de afvalstoffen die verplicht gescheiden moeten worden aangeboden, als vermeld in artikel 4.3.2 en 4.3.4, en die afzonderlijk moeten worden gehouden bij de inzameling. Zij moeten daarbij informatie geven op maat van de individuele klant of minstens op maat van de sector;
1° /1 bij het inzamelen, het handelen of het makelen van bedrijfsrestval met de afvalstoffenproducent een contract afsluiten, met daarin duidelijke vermelding van de fracties, vermeld artikel 4.3.2, §1, en hun vooropgestelde inzamelwijze. Bij een aanpassing van de fracties vermeld artikel 4.3.2, §1 moet elke inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval deze contracten met zijn klanten stapsgewijs aanpassen vanaf de inwerkingtreding van deze nieuwe bepalingen: minstens 50% van de contracten moeten aangepast zijn na één jaar, minstens 75% na twee jaar en 100% na drie jaar. Verder moet de inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval handelen conform de bepalingen, vermeld in afdeling 5.5.;
1°/2 bij het inzamelen van papier- en kartonafval, houtafval, metaalafval, harde kunststoffen en folies in dezelfde recipiënt op de wijze, vermeld in artikel 4.3.2, met de afvalstoffenproducent een contract sluiten waarin de samengevoegde fracties worden gespecificeerd en waarin vermeld wordt dat de recipiënt geen andere afvalstoffen en geen bedrijfsrestafval mag bevatten, alsook de inhoud van de recipiënt overbrengen naar een vergunde sorteerinrichting waar de fracties volledig worden uitgesorteerd. Als de recipiënt andere fracties blijkt te bevatten dan vermeld in voorgaande zin, dan moet de inhoud van de recipiënt behandeld worden als bedrijfsrestafval;
2° beschikken over en werken volgens een geactualiseerd intern kwaliteitsborgingssysteem, indien zij gevaarlijk afval inzamelen of erin handelen of makelen;
3° het gemeentelijk politiereglement over de inzameling van het huishoudelijk textielafval naleven;
4° voldoen aan de kwartaalmeldingen in het materialeninformatiesysteem zoals bepaald in onderafdelingen 7.3.2 en 7.3.3.
Het eerste lid, 1° /1, is niet van toepassing als voldaan is aan de volgende cumulatieve voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde samen met huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
In afwijking van het eerste lid, 2°, geldt dat de OVAM niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht.
In afwijking van het eerste lid, 2°, geldt dat de kennisgever, vermeld in verordening (EU) 2024/1157, niet hoeft te beschikken over een geactualiseerd intern kwaliteitsborgingssysteem en geen keuring hoeft te laten uitvoeren als vermeld in artikel 6.1.1.6, § 2, voor de transporten waarvoor een goedgekeurde kennisgeving is gedaan.
De minister kan voor bepaalde niet-gevaarlijke afvalstoffen of voor bepaalde bedrijfssectoren specifieke voorwaarden vaststellen, waaronder de verplichting te beschikken over en te werken volgens een geactualiseerd intern kwaliteitsborgingssysteem.
```

### flemish-vlarema-2012 p-42d024095c1cc18de079bb61 (context by lk-c3fd8239-c8e4-43b1-b5d5-3de19b071c29)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar die afvalstoffen inzamelt of handelt of makelt in afvalstoffen die vanuit of binnen het Vlaamse Gewest worden getransporteerd, moet beschikken over een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar. Als de inzamelaar, afvalstoffenhandelaar of -makelaar zelf afvalstoffen vervoert, moet hij ook beschikken over een registratie als vervoerder van afvalstoffen.
De OVAM stelt een register van geregistreerde inzamelaars, afvalstoffenhandelaars of -makelaars en een register van geschorste registraties van inzamelaars, afvalstoffenhandelaars of -makelaars ter beschikking via haar website.
De afvalstoffenproducent die zelf regelingen treft voor de afvalstoffen waarvan hij de afvalstoffenproducent is, en de actoren, vermeld in artikel 6.1.1.2, § 1, eerste lid, 5°, 6° en 7°, zijn uitgesloten van de registratieplicht als inzamelaar, afvalstoffenhandelaar of -makelaar.
Gemeenten en verenigingen van gemeenten die huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen inzamelen, zijn van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar.
De kennisgever, vermeld in verordening (EU) 2024/1157, wordt beschouwd als geregistreerd inzamelaar, afvalstoffenhandelaar of -makelaar voor de transporten die gevat zijn door een goedgekeurde kennisgeving. De kennisgever wordt niet opgenomen in het register, vermeld in het tweede lid, tenzij hij een registratie als inzamelaar, afvalstoffenhandelaar of -makelaar heeft bekomen volgens de procedure, vermeld in artikel 6.1.3.2 en 6.1.3.3.
De OVAM is van rechtswege geregistreerd als inzamelaar, afvalstoffenhandelaar of -makelaar voor het inzamelen, handelen en makelen van afvalstoffen die afkomstig zijn van ambtshalve verwijderingen en ambtshalve saneringen die in opdracht van de OVAM worden uitgevoerd binnen het kader van haar decretale opdracht. De OVAM wordt niet opgenomen in het register, vermeld in het tweede lid.
```

### flemish-vlarema-2012 p-0db66d94db509360bfcab6aa (context by lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0)

```text
Producenten van de volgende afvalstoffen maken een informatiefiche op:
1° organisch-biologische afvalstoffen die door biologische verwerking worden omgevormd tot bodemverbeterende middelen of meststoffen, met uitzondering van:
a) gft-afval;
b) groenafval;
c) andere afvalstoffen die zijn ingedeeld in risicoklasse 1 van het Algemeen Reglement van de Certificering, vermeld in artikel 2.3.3.3, §6;
d) bedrijfseigen organisch-biologische afvalstoffen die op het bedrijf zelf door middel van biologische verwerking worden omgevormd tot bodemverbeterende middelen of meststoffen;
2° materialen die rechtstreeks worden aangewend als bodemverbeterende middelen of meststoffen, waarvoor een grondstofverklaring vereist is overeenkomstig de bepalingen van artikel 2.3.1.3 of bijlage 2.2.
De informatiefiche voor de afvalstoffen wordt herzien:
1° overeenkomstig de frequentie, vermeld in het Algemeen Reglement van de Certificering, vermeld in artikel 2.3.3.3, §6;
2° minstens zesmaandelijks.
De minister bepaalt de minimale onderdelen van de informatiefiche.
Afvalstoffen waarvoor de opmaak van een informatiefiche verplicht is overeenkomstig 1°, mogen enkel worden aanvaard bij biologische verwerking met het oog op de omvorming tot bodemverbeterende middelen of meststoffen, wanneer de verwerker voorafgaand aan de levering beschikt over een informatiefiche die op het moment van de levering van de afvalstof niet ouder dan 6 maanden is.
Afvalstoffen waarvoor de opmaak van een informatiefiche verplicht is overeenkomstig 2°, mogen enkel worden toegepast wanneer de gebruiker voorafgaand bij de toepassing beschikt over een informatiefiche die op het moment van de levering van de afvalstof niet ouder dan 6 maanden is.
Een organisch-biologische afvalstof die conform het eerste lid over een informatiefiche moet beschikken, en waarvan de producent weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevat die niet vermeld zijn in bijlage 2.3.1, kan worden omgevormd tot, of aangewend worden als, bodemverbeterend middel of meststof, op voorwaarde dat ze bij het gebruik, al dan niet voorafgegaan door omvorming, geen ongunstige effecten op het milieu of de menselijke gezondheid heeft. De effecten op het milieu of de menselijke gezondheid worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarema-2012 p-34cef835fc8f57119ac4066a (cited by lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0)

```text
§1. Tenminste de volgende bedrijfsafvalstoffen moeten gescheiden worden aangeboden door de afvalstoffenproducent en afzonderlijk worden gehouden bij de ophaling of inzameling:
1° klein gevaarlijk afval van vergelijkbare bedrijfsmatige oorsprong;
2° glasafval;
3° papier- en kartonafval;
4° gebruikte dierlijke en plantaardige oliën en vetten;
5° groenafval;
6° textielafval;
7° afgedankte elektrische en elektronische apparatuur;
8° afvalbanden;
9° inert puin, bestaande uit betonpuin, metselwerkpuin of mengpuin;
10° afvalolie;
11° gevaarlijke afvalstoffen;
12° asbestcementhoudende afvalstoffen en asbestverdachte materialen;
13° afgedankte apparatuur en recipiënten die ozonafbrekende stoffen of gefluoreerde broeikasgassen bevatten;
14° afvallandbouwfolies;
15° afgedankte batterijen en accu’s;
16° pmd-afval;
17° houtafval;
18° metaalafval;
19° afgedankte matrassen;
```

### flemish-vlarema-2012 p-9d71eaf0e6fc2536612fa8da (cited by lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0, lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
20° recycleerbare harde kunststoffen;
21° geëxpandeerd polystyreen;
22° folies;
23° keukenafval en etensresten;
24° levensmiddelenafval, al dan niet verpakt;
25° niet-teerhoudend asfaltpuin;
26° funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden;
27° verontreinigde fracties bouw- en sloopafval die achteraf niet kunnen uitgesorteerd worden bij een verwerker, waarna zij voldoen aan de acceptatiecriteria van de vergunde verwerker;
28° cellenbeton;
29° gipskartonplaten en gipsblokken;
Onder het woord geëxpandeerd polystyreen, vermeld in het eerste lid, 21°, wordt verstaan: zuiver piepschuim van verpakkingen met bolletjesstructuur.
Bouw- en sloopafval moet door de producent gescheiden van andere afvalstoffen worden aangeboden en gescheiden worden gehouden bij de ophaling of inzameling. Bouw- en sloopafval ontstaan door calamiteiten of dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd of afgevoerd moet worden zonder verdere bewerkingen, vormt hierop een uitzondering.
```

### flemish-vlarema-2012 p-82269a31f96e0840b7a98f19 (cited by lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0, lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
§2. De afvalstoffenproducent die bedrijfsrestafval heeft en die een beroep doet op een inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval is verplicht een contract af te sluiten waarin de afvalfracties, vermeld in de eerste paragraaf, en hun vooropgestelde inzamelwijze duidelijk vermeld worden.
De verplichting in het eerste lid geldt niet als voldaan is aan de volgende cumulatieve voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld in één ronde met huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
```

### flemish-vlarema-2012 p-a835f8c9af82e0e3fa81124b (context by lk-d746e7e0-b03e-4b82-9678-7737b85b8ef0)

```text
§1. De opmaak van een sloopopvolgingsplan volgens de standaardprocedure en de toepassing van het traceerbaarheidssysteem, vermeld in artikel 4.3.5, is verplicht bij:
1° sloop-, renovatie- of ontmantelingswerken bij gebouwen waarvoor een omgevingsvergunning vereist is en waarvan het totale bouwvolume groter is dan 1000 m® voor alle niet-residentiële gebouwen waarop de vergunning betrekking heeft, of groter dan 5000 m® voor alle in hoofdzaak residentiële gebouwen, met uitzondering van eengezinswoningen, waarop de vergunning betrekking heeft;
2° sloop-, renovatie- of ontmantelingswerken in het kader van infrastructuurwerken waarvoor een omgevingsvergunning vereist is en waarvan het volume groter is dan 250 m3 en onderhoudswerken aan infrastructuur waarvoor een omgevingsvergunning vereist is en waarvan het volume groter is dan 250 m3.
Het sloopopvolgingsplan wordt opgesteld door een deskundige zoals vermeld in paragraaf 5, vierde lid, in opdracht van de aanvrager van de omgevingsvergunning.
```

### flemish-vlarel-2010 p-c2e52a9041e9e6698f0693f9 (context by lk-e42e3712-a434-4791-9bef-c9c32a96ee9d)

```text
ART 40/1. (vanaf 2022-11-26)
De erkende koeltechnicus, vermeld in artikel 6, 2°, e) :
1° die in het bezit is van een certificaat van categorie I, II, III of IV mag de volgende werkzaamheden uitvoeren aan stationaire koelinstallaties of warmtepompen met zowel gefluoreerde broeikasgassen als ozonlaagafbrekende stoffen of aan koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten :
a) in geval van categorie I : de werkzaamheden, vermeld in artikel 3, lid 2, a), van verordening nr. 2015/2067;
b) in geval van categorie II : de werkzaamheden, vermeld in artikel 3, lid 2, b), van verordening nr. 2015/2067;
c) in geval van categorie III : de werkzaamheden, vermeld in artikel 3, lid 2, c), van verordening nr. 2015/2067;
d) in geval van categorie IV : de werkzaamheden, vermeld in artikel 3, lid 2, d), van verordening nr. 2015/2067;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert ze, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
```

### flemish-vlarel-2010 p-1d38b99ade3ee9fdcc16de03 (cited by lk-e42e3712-a434-4791-9bef-c9c32a96ee9d)

```text
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
4° slaagt vijfjaarlijks voor het actualisatie-examen in een erkend opleidingscentrum als vermeld in artikel 6, 4°, h), of voor een gelijkwaardig examen dat aanvaard is door de bevoegde afdeling. Als het certificaat van bekwaamheid als vermeld in artikel 17/1, 2°, of artikel 32, § 2, eerste lid, 7°, b), ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, slaagt hij voor het actualisatie-examen of voor een gelijkwaardig examen vóór hij de erkenning kan gebruiken. De examens die gelijkwaardig worden bevonden, worden gepubliceerd op de website van de bevoegde afdeling;
5° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
6° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
7° beschikt over een vertaling van zijn certificaat van categorie I, II, III of IV naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven;
8° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de koelwagen of koelaanhangwagen die een koeleenheid met gefluoreerde broeikasgassen bevat:
a) bij de initiële installatie of een aanpassing van de koeleenheid waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt:
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid en eveneens in ton CO2-equivalent;
```

### flemish-vlarel-2010 p-11c21afcd42298f0121a4475 (context by lk-e42e3712-a434-4791-9bef-c9c32a96ee9d)

```text
2) het type koelmiddel;
3) indien bij de koeleenheid gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden: de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de koeleenheid uitgevoerd heeft;
b) als gefluoreerde broeikasgassen werden bijgevuld of afgetapt:
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 uitgevoerd worden:
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de koelinstallatie, uitgedrukt in metrische eenheid, en eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling:
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
9° houdt de registraties als vermeld in punt 8° ten minste vijf jaar bij.
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-e42e3712-a434-4791-9bef-c9c32a96ee9d)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-e42e3712-a434-4791-9bef-c9c32a96ee9d)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (cited by lk-e42e3712-a434-4791-9bef-c9c32a96ee9d)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context by lk-e42e3712-a434-4791-9bef-c9c32a96ee9d)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarema-2012 p-46b672e302a16e7e2c2770cb (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen.
```

### flemish-vlarema-2012 p-02e9ea97f5d2d17760d511ca (cited by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Elke willekeurige partij van 10 m3 bedrijfsrestafval, ongeacht de dichtheid, die naar verbranding wordt afgevoerd of verbrand, mag voor de afvalstromen, vermeld in punt 1° en 2°, samengesteld zijn uit:
1° tot 1 januari 2023:
a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 1 m2;
b) maximum drie stukken houtafval met een oppervlakte van meer dan 1 m2;
c) maximum drie stukken stammig groenafval met een lengte van meer dan 1 m;
d) maximum drie stukken metaal met een oppervlakte van meer dan 1 m2 of met een lengte van meer dan 1 m;
e) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 1 m2;
f) maximum drie stukken puin met een oppervlakte van meer dan 1 m2;
g) maximum één pakket transparante of witte kunststoffolie van meer dan 60 liter;
h) maximum drie stukken recycleerbare harde kunststoffen met een oppervlakte van meer dan 1 m2;
i) nul doorzichtige zakken gevuld met PMD;
j) nul doorzichtige zakken gevuld met EPS;
k) nul stukken gevaarlijk afval, AEEA, kga, afvalbanden en asbestcement en asbesthoudende afvalstoffen;
2° vanaf 1 januari 2023:
a) maximum drie stukken recycleerbaar papier en karton met een oppervlakte van meer dan 0,5 m2;
b) maximum dertig liter samen verpakt papier en karton;
c) maximum drie stukken houtafval met een oppervlakte van meer dan 0,5 m2 met inbegrip van stukken houtafval waar metalen aan vastgemaakt zijn;
d) maximum dertig liter samen verpakt houtafval;
e) maximum drie stukken groenafval met een lengte van meer dan 0,5 m;
f) maximum zestig liter samen verpakt groenafval;
```

### flemish-vlarema-2012 p-924f69bc071cf068795c0e01 (cited by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
g) maximum drie stukken metaal met een oppervlakte van meer dan 0,25 m2 of met een lengte van meer dan 1 m;
h) maximum drie stukken recycleerbaar textielafval met een oppervlakte van meer dan 0,25 m2;
i) maximum drie stukken puin met een oppervlakte van meer dan 0,5 m2;
j) maximum zestig liter puinafval;
k) maximum één pakket transparante of witte kunststoffolie van meer dan 30 liter;
l) maximum drie stukken EPS en recycleerbare harde kunststoffen met een oppervlakte van meer dan 0,5 m2;
m) maximum vijftig stukken PMD;
n) nul afvalbanden;
o) nul stukken gevaarlijk afval, AEEA, kga, asbestcement en asbesthoudende en asbestverdachte afvalstoffen;
p) Nul stukken niet-teerhoudend asfaltpuin, funderingsmaterialen die niet conform de bepalingen van het eenheidsreglement gerecycleerde granulaten kunnen verwerkt worden met een korrelgrootte boven 60 mm;
q) Nul stukken cellenbeton met een korrelgrootte boven 60 mm;
r) Nul stukken gipskartonplaten, gipsblokken met een oppervlakte van meer dan 0,5 m²;
De inzamelaar, afvalstoffenhandelaar of -makelaar is tot 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 1°, te halen, alsook welke middelen hij daarvoor gebruikt.
De inzamelaar, afvalstoffenhandelaar of -makelaar is vrij om te bepalen of gesloten zakken worden geopend en of de inhoud daarvan wordt nagesorteerd. Ondoorzichtige zakken met een inhoud van meer dan 60 liter tellen mee voor de hoeveelheden, vermeld in het eerste lid, punt 1°. Ondoorzichtige zakken met een inhoud tot en met 60 liter tellen niet mee voor de hoeveelheden, vermeld in het eerste lid, punt 1°, en moeten niet geopend worden.
De inzamelaar, afvalstoffenhandelaar of -makelaar is vanaf 1 januari 2023 vrij om zelf te kiezen of hij al dan niet overgaat tot nasortering om de hoeveelheden, vermeld in het eerste lid, punt 2°, te halen, alsook welke middelen hij daarvoor gebruikt. De inzamelaar, afvalstoffenhandelaar of -makelaar is vrij om te bepalen of gesloten zakken worden geopend en of de inhoud daarvan wordt nagesorteerd. De hoeveelheden, vermeld in het eerste lid, punt 2°, moeten evenwel gehaald worden en zijn van toepassing op al het afval dat zich in zakken bevindt.
Zowel voor als na 1 januari 2023 gelden de volgende bepalingen:
1° sterk vervuild papier en karton en sterk vervuilde kunststoffen worden als niet-recycleerbaar beschouwd en mogen nog in het restafval aanwezig zijn dat naar verbranding wordt afgevoerd of verbrand wordt;
2° het verkleinen van stukken afval, voorafgaand aan een proces van nasortering, is alleen toegestaan indien dit gevolgd wordt door het gebruik van een geautomatiseerde sorteerlijn die erop gericht is de fracties vermeld in het eerste lid, punt 1° en punt 2° uitgebreid na te sorteren. Het verkleinen voorafgaand aan het gebruik van de sorteerlijn is enkel toegestaan als dat de effectiviteit van het sorteerproces aantoonbaar ten goede komt en ervoor zorgt dat er bij de nasortering meer recycleerbaar of gevaarlijk afval uitgehaald wordt. In ieder geval moet de verkleining voorafgaand aan de sorteerlijn beperkt worden tot stukken afval die zonder verkleining niet door een sorteerlijn verwerkt kunnen worden. De allergrootste stukken afval en gevaarlijk afval moeten voorafgaand aan het verkleinen nog maximaal door een kraan of handmatig worden uitgesorteerd. Het is verboden om te verkleinen alleen om de bepalingen rond stukgrootte makkelijker te behalen. Als er nog verkleind wordt na het sorteerproces, moet een controle van de hoeveelheden, vermeld in het eerste lid, punt 1° en punt 2°, nog mogelijk zijn voorafgaand aan dat verkleiningsproces en gelden de voorschriften omtrent de hoeveelheden ook voorafgaand aan dat verkleiningsproces;
3° als er een nasortering gebeurt, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op het bedrijfsrestafval dat de laatste stap van het sorteerproces heeft ondergaan alvorens het afval naar verbranding wordt afgevoerd. Degene die een nasortering verricht, kan duidelijk aantonen hoe het sorteerproces in elkaar zit, wat de laatste stap is en welk afval op de site al alle stappen heeft ondergaan. Als dat niet kan, gelden de voorschriften over de hoeveelheden, vermeld in het eerste lid, punt 1° en 2°, op al het afval dat aanwezig is op de site;
4° het sorteer(zeef)residu van bedrijfsrestafval wordt als brandbare afvalstof beschouwd en mag dus conform artikel 4.5.1 niet gestort worden, ook niet na verdere verwerking. Dit materiaal komt niet in aanmerking voor de afwijkingen, vermeld in artikel 4.5.1, tweede lid, ook niet na verdere verwerking.
```

### flemish-vlarema-2012 p-0228b9e3e01162c7381e1ca2 (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
De volgende algemene vervoersvoorwaarden zijn van toepassing op elk vervoer van afvalstoffen, inclusief op het laden en lossen van die afvalstoffen :
1° de afvalstoffen moeten degelijk zijn verpakt;
2° de vervoerders en de afvalstoffenproducenten die met eigen transportmiddelen de eigen afvalstoffen vervoeren, moeten de verschillende soorten afvalstoffen die gescheiden worden aangeboden, van elkaar gescheiden houden en moeten de gevaarlijke afvalstoffen gescheiden houden van de niet-gevaarlijke afvalstoffen;
3° het is verboden afvalstoffen te verdunnen als vermeld in artikel 4.4.2;
4° de vervoersmiddelen en de recipiënten moeten technisch geschikt zijn voor de afvalstoffen die worden vervoerd, en moeten over de nodige keuringsattesten en certificaten beschikken. Ze moeten in goede staat van werking worden gehouden;
5° de vervoersmiddelen en de recipiënten moeten in- en uitwendig worden gereinigd om vermenging van verschillende soorten afvalstoffen te vermijden;
6° bij calamiteiten moeten onmiddellijk efficiënte maatregelen worden genomen om hinder en schade voor mens en milieu zo veel mogelijk te beperken. Daarvoor zijn de nodige kennis, richtlijnen en middelen beschikbaar. De afvalstoffen mogen in geen geval rechtstreeks naar het grondwater, de openbare riolering of het oppervlaktewater worden afgevoerd. Ze moeten worden verzameld en verwerkt overeenkomstig de aard van de afvalstoffen;
7° de vervoerder en de afvalstoffenproducent die met eigen transportmiddelen de eigen afvalstoffen vervoert, mogen afvalstoffen alleen vervoeren als er een identificatieformulier als vermeld in artikel 6.1.1.2, bijgevoegd is;
8° de vervoerder moet de start van het vervoer en de afgifte van de afvalstoffen registreren in het digitale identificatieformulier.
Punt 4°, 5° en 6° zijn niet van toepassing op de actoren, vermeld in artikel 6.1.1.2, § 1, 2° tot en met 8°.
```

### flemish-vlarema-2012 p-5d392e55afefc577de29198d (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
§ 2. De volgende actoren kunnen lees- en schrijfrecht krijgen tot de databank asbestinventarisatie:
1° persoonsgecertificeerd asbestdeskundige inventarisatie voor de asbestinventarissen waarvoor zijn bedrijf een formele opdracht tot aanmaak of actualisatie heeft ontvangen van de eigenaar;
2° een medewerker of auditeur die is aangesteld door de erkende certificatie-instelling asbest voor de asbestinventarissen van de bij haar aangesloten certificaathouders en de daartoe behorende persoonsgecertificeerde asbestdeskundige inventarisatie;
3° een medewerker van de OVAM die is aangesteld door de leidend ambtenaar van de OVAM.
De minister werkt de verdere regels over het toegangsbeheer en de mogelijke aanpassing van de lees- en schrijfrechten minstens na sanctionering van de certificatie instelling asbest, vermeld in artikel 5.4.8, eerste lid, 5° van de databank asbestinventarisatie, vermeld in § 1 en § 2, uit in het certificatiereglement.
```

### flemish-vlarema-2012 p-882e66e082e820c47e4f227a (cited by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Deze afdeling bevat voorwaarden die vervuld moeten zijn bij het inzamelen, handelen en makelen, alsook het behandelen en verwerken van bedrijfsrestafval.
Deze afdeling is evenwel niet van toepassing als voldaan is aan al de volgende voorwaarden:
1° het bedrijfsrestafval van de afvalstoffenproducent is vergelijkbaar naar aard, samenstelling en hoeveelheid met huishoudelijke afvalstoffen;
2° het bedrijfsrestafval van de afvalstoffenproducent wordt ingezameld via de gemeentelijke inzamelkanalen voor het huishoudelijk afval;
3° voor de inzameling van het bedrijfsrestafval worden de kosten aangerekend overeenkomstig artikel 10 van het Materialendecreet.
Deze afdeling is ook niet van toepassing op risicohoudend en niet-risicohoudend medisch afval.
Deze afdeling is ook niet van toepassing op bedrijfsrestafval dat op basis van andere wetgeving of op bevel van de politie of bevoegde autoriteiten onmiddellijk vernietigd moet worden zonder verdere bewerkingen.
Deze afdeling is niet van toepassing op bedrijfsrestafval afkomstig van schepen.
Deze afdeling is niet van toepassing op afvalstoffen die niet voldoen aan de definitie van bedrijfsrestafval op het moment dat de afvalstoffen worden ingezameld bij de eerste afvalstoffenproducent, en die door bewerkingen erop pas later in de keten aan de definitie van bedrijfsrestafval voldoen.
Deze afdeling is niet van toepassing op zwerfvuil dat ontstaat en wordt opgeruimd op vrij toegankelijke openbare domeinen die beheerd worden voor of door provinciebesturen, de Vlaamse Milieumaatschappij, het Agentschap voor Natuur en Bos, het Agentschap Wegen en Verkeer en De Vlaamse Waterweg of op openbare havendomeinen, steeds op voorwaarde dat het zwerfvuil als een aparte fractie wordt ingezameld.
```

### flemish-vlarema-2012 p-10b72ef9e354bb6d80be1779 (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Deze afdeling is niet van toepassing op dierlijke bijproducten als vermeld in het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgeleide producten, met uitzondering van artikel 6.1.1.4, eerste lid, 2° en vijfde lid, artikel 6.1.1.5, artikel 6.1.1.6, § 2, artikel 6.1.2.1, § 1, artikel 6.1.2.2 tot en met artikel 6.1.2.4, artikel 6.1.3.1, eerste en tweede lid, artikel 6.1.3.2 tot en met artikel 6.1.4.1.
```

### flemish-vlarema-2012 p-f74ac3fa10fe68fa7a898b7d (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Als bij één afvalstoffenproducent tijdens dezelfde ophaling het bedrijfsrestafval uit verschillende recipiënten wordt meegenomen, gebeurt de visuele controle bij elke recipiënt. Als in meerdere recipiënten afvalstoffen worden waargenomen die onder de sorteerplicht vallen, wordt er maar één non-conformiteit opgemaakt.
Als de inzamelaar, afvalstoffenhandelaar of -makelaar bij de visuele controle een niet-transparante afvalzak waarneemt, zoals verboden door artikel 5.3.13.2, behandelt hij dat als een non-conformiteit op dezelfde manier als bij het waarnemen van afvalstoffen die onder de sorteerplicht vallen.
```

### flemish-vlarema-2012 p-926a3ee84e32955fd3f9e56c (cited by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Het bedrijfsafval van elke eerste afvalstoffenproducent wordt uitgekipt op een daartoe vergunde locatie. Daar gebeurt een grondige visuele controle op de sorteerplicht. Tijdens de controle hoeven gesloten zakken niet te worden geopend. Als de zak doorzichtig is of als er afvalstoffen gedeeltelijk uit de zak steken, wordt het zichtbare materiaal gecontroleerd volgens een visuele controle en voor zover dat mogelijk is zonder de zak te openen.
```

### flemish-vlarema-2012 p-7385820d021f903d5d89085b (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Het non-conformiteitenregister wordt minstens elke werkdag aangevuld met de meest recente gegevens. De gegevens in het register worden minstens vijf jaar bijgehouden. Enkel de gegevens in het centraal non-conformiteitenregister beheerd door de OVAM worden na 18 maanden niet meer uitgewisseld met de toezichthouders en gewist.
```

### flemish-vlarema-2012 p-2bb47cb7147d59dea3836b96 (cited by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
De vergunde verwerker die rechtstreeks bedrijfsrestafval aanvaardt van een eerste afvalstoffenproducent zonder tussenkomst van een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, leeft de bepalingen van onderafdeling 5.5.4 na.
In afwijking van artikel 5.5.4.5 kan de vergunde verwerker, vermeld in het eerste lid, die afval weigert, dat niet doen tijdens de ophaling bij de klant, maar wel door het niet aanvaarden van het afval op de site. Hierdoor is de afvalstoffenproducent verplicht terug te keren met de vracht.
```

### flemish-vlarema-2012 p-c6da8c91f95933fd5e8979b9 (cited by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval of de vergunde verwerker die bedrijfsrestafval aanvaardt, toont aan of het door hem naar verbranding afgevoerde of verbrande bedrijfsrestafval valt onder de regels van onderafdeling 5.5.3, 5.5.4 of 5.5.5. Als het afval valt onder de toepassing van onderafdeling 5.5.3, moet duidelijk zijn welke keuze gemaakt is voor de acceptatie, vermeld in artikel 5.5.3.7. Als er geen duidelijkheid is, gelden de regels, vermeld in onderafdeling 5.5.4. Als gelijktijdig naar verbranding afgevoerd bedrijfsrestafval bestaat uit afval dat op verschillende wijzen is ingezameld en onder verschillende onderafdelingen kan vallen, gelden uitsluitend de regels, vermeld in onderafdeling 5.5.4.
```

### flemish-vlarema-2012 p-30676c7506b7b276b6797f7a (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Als bij de visuele controle gevaarlijke afvalstoffen worden waargenomen, wordt het afval geweigerd en mag de inhoud van het recipiënt niet in het voertuig worden meegenomen.
```

### flemish-vlarema-2012 p-2a304bfa8860d8b819899652 (cited by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Als bij de visuele controle niet-gevaarlijke afvalstoffen worden waargenomen die onder de sorteerplicht vallen, kan de inzamelaar, afvalstoffenhandelaar of -makelaar:
1° het afval weigeren en de inhoud van het recipiënt niet meenemen in het voertuig. Als de weigering gebeurt bij elk recipiënt waarvoor een sorteerfout is opgemerkt tijdens de ophaalronde, mag het bedrijfsrestafval dat wel meegenomen wordt tijdens de ophaalronde naar verbranding worden afgevoerd, ook al zijn er alsnog niet-gevaarlijke afvalstoffen die onder de sorteerplicht vallen in aanwezig. Er zijn daarvoor geen verdere resultaatsvoorschriften van toepassing. Voor gevaarlijke afvalstoffen blijft een nultolerantie gelden voor afvoer naar verbranding of storten;
2° het afval meenemen in het voertuig en de non-conformiteit, met alle elementen, vermeld in artikel 5.5.3.4 uiterlijk de volgende werkdag ingeven in het centraal non-conformiteitenregister beheerd door de OVAM, met uitzondering voor non-conformiteiten bij eenmanszaken zonder rechtspersoonlijkheid. Als dat gebeurt bij elk recipiënt waarvoor een sorteerfout is opgemerkt tijdens de ophaalronde, mag het bedrijfsrestafval naar verbranding worden afgevoerd, ook al zijn er alsnog niet-gevaarlijke afvalstoffen die onder de sorteerplicht vallen aanwezig. Er zijn daarvoor geen verdere resultaatsvoorschriften van toepassing. Voor gevaarlijke afvalstoffen blijft een nultolerantie gelden voor afvoer naar verbranding;
3° het afval meenemen in het voertuig en de volledige vracht uitkiepen op een daartoe vergunde locatie. Vervolgens moet het afval van de volledige vracht, waar nodig door middel van nasortering, voldoen aan de resultaatsvoorschriften van artikel 5.5.4.4 alvorens naar verbranding te worden afgevoerd.
```

### flemish-vlarema-2012 p-a703fb544549d68b3ca06928 (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
Elke weigering van gevaarlijk of niet-gevaarlijk afval, waarbij het afval niet wordt meegenomen, wordt bijkomend genoteerd in het register, vermeld in artikel 5.5.3.4.
```

### flemish-vlarema-2012 p-706f1c7dd0963abfbdf2aafe (context by lk-effb53c3-be6d-4cf9-8b60-f2adf872e029)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval of de vergunde verwerker die bedrijfsrestafval aanvaardt, beschikt over een uitgeschreven procedure die omschrijft hoe binnen het bedrijf verzekerd wordt dat aan de voorwaarden, vermeld in deze afdeling voldaan wordt. Bij de vergunde verwerker kan dat geïntegreerd worden in het werkplan.
```

### flemish-vlarema-2012 p-c37e993f596aa27ccf63c003 (context by lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
§ 3. De persoonsgegevens, vermeld in paragraaf 1, 2°, worden door de asbestdeskundige inventarisatie gedurende 10 jaar bewaard. De persoonsgegevens, vermeld in paragraaf 2, 1°, worden door de OVAM bewaard zolang een opvolging van het behoud van een asbestveilige toestand dit vereist.
```

### flemish-vlarema-2012 p-71169da0a13a160cd8fd9d59 (cited by lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
Het contract, vermeld in artikel 6.1.1.4, eerste lid, 1° /1, vermeldt expliciet dat de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, nooit in het recipiënt voor bedrijfsrestafval mogen worden aangeboden.
```

### flemish-vlarema-2012 p-30639d5980fe62756e87e7b2 (cited by lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar van bedrijfsrestafval stelt op basis van zijn ervaring in en kennis van de sector of een bevraging bij de klant vast welke verplicht te sorteren afvalstoffen vrijkomen bij elke afvalstoffenproducent. De inzamelaar, afvalstoffenhandelaar of -makelaar informeert elke afvalstoffenproducent actief over de sorteerplicht voor die fracties, bovenop de algemene informatie in het contract, vermeld in de artikelen 5.5.2.1 en 6.1.1.4. De informatie is in goed begrijpbare taal geschreven op maat van de klant en is correct overeenkomstig de geldende wetgeving. Bewijsstukken over de informatieverstrekking worden bijgehouden.
```

### flemish-vlarema-2012 p-252103293b09c6628950e610 (cited by lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht is verboden.
```

### flemish-vlarema-2012 p-0a9d505770b5c8e9218ce5f3 (cited by lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar mag afvalstoffenproducenten er nooit toe aanzetten verplicht te sorteren afvalstoffen aan te bieden in het recipiënt voor restafval.
```

### flemish-vlarema-2012 p-17213489d33d9f37626cffc1 (context by lk-fe4cb416-2d88-43ce-8909-a44bf828749b)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar mag een afvalstoffenproducent er nooit toe aanzetten gebruik te maken van ondoorzichtige zakken, voor zover dat als doel heeft de sorteerplicht of de visuele controle op die sorteerplicht te ontwijken.
```

