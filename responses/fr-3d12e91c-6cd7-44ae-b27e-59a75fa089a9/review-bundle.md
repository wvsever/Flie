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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at c16adbd8005fa28cf8ff841ef5b8da1711afac76"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.4,
  "detail": "run by the remote factory executor at c16adbd8005fa28cf8ff841ef5b8da1711afac76"
 }
]
```

## lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48

- inputSha256: `2e6753a23c017534773fc559a1d8081c34e67299ff2774f7399115a043d1b9e9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context), flemish-vlarem-ii-1995/p-6f3ef1699b4485562e99b58f (cited), flemish-vlarem-ii-1995/p-26c8c6a1be363269fae2242a (cited), flemish-vlarem-ii-1995/p-81bb6e926d1d09d16a7d015e (context), flemish-vlarem-ii-1995/p-726cf1a7afb0579acacec5e1 (cited), flemish-vlarem-ii-1995/p-4ee05c09a86dcdb09e92a84c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48","kind":"obligation","title":"VLAREM II art. 5.53.6.1/1.2 § 2 (permanent dewatering of existing constructions, subrubric 53.5, version from 8 April 2025): the pumps of a dewatering are automatically controlled so that the groundwater level is not lowered further than necessary, controlled on the water level in the pump well or collection sump or on the groundwater level in separate observation wells; the necessary lowering is determined per construction; for activities permitted or acknowledged before 1 July 2025 it applies from 1 July 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f3ef1699b4485562e99b58f","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26c8c6a1be363269fae2242a","versionStart":"2025-04-08","quote":"ART 5.53.6.1/1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-726cf1a7afb0579acacec5e1","versionStart":"2025-04-08","quote":"§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-726cf1a7afb0579acacec5e1","versionStart":"2025-04-08","quote":"Er wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-726cf1a7afb0579acacec5e1","versionStart":"2025-04-08","quote":"Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026."}],"actor":{"text":"Operator of a dewatering of subrubric 53.5 (permanent dewatering of existing constructions), whether permitted or notified. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Controls the pumps of the dewatering automatically so that the groundwater level is not lowered further than necessary, steering on the water level in the pump well or collection sump, or on the groundwater level in separate observation wells.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to a dewatering within subsection 5.53.6.1/1 (subrubric 53.5); unlike § 1, the paragraph is not limited to permit-requiring dewatering and has no gravity-sump exception.","evidenceIds":["e1","e3"]},{"text":"The necessary lowering is determined per construction; the text does not say by whom.","evidenceIds":["e4"]}],"timing":[{"text":"For activities permitted, or whose notification was acknowledged ('waarvan akte is genomen'), before 1 July 2025, this paragraph applies from 1 July 2026.","evidenceIds":["e5"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.6.1/1.1 and 5.53.6.1/1.2 in their versions from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both articles with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text, the VLAREM I wording of subrubric 53.5 and permit or notification conditions were not checked.","Subsection 5.53.6.1/1 applies to the activities of subrubric 53.5 of the classification list (art. 5.53.6.1/1.1); art. 4.2.1.2 describes such dewatering as needed to make or keep possible the use of constructions or sites already built (for example basements or underground car parks). The observation well of § 1, which applies only to permit-requiring dewatering, is lk-b6c899e7-dfbd-4c24-88b0-592832fe853d.","LR5 improvement 2026-12-25: split from lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d by paragraph: § 2 (automatic pump control) applies to every dewatering of subrubric 53.5 and its transition covers activities permitted or acknowledged before 1 July 2025, whereas § 1 has a narrower scope, an exception and its own transition. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1/1.2 § 2 (automatic pump control, necessary lowering per construction, transition)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e2","e3"],"note":"Start of the archived version of art. 5.53.6.1/1.2. For activities permitted or acknowledged before 1 July 2025 the paragraph applies only from 1 July 2026 (timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-500a346e-7341-4d25-80af-94bc1fdd74cb

- inputSha256: `c34159bd2f7d0f5511e7fd3092f04fb544b02cfac1a1d8ccb9d28d5b5b756a2e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b40eeb92da65d11056e702dd (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (cited), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-500a346e-7341-4d25-80af-94bc1fdd74cb","kind":"obligation","title":"VLAREM II art. 4.2.9.1 § 3, 1° (discharge of dewatering water, version from 8 April 2025): without prejudice to the emission limit values set in VLAREM II, the discharge of the hazardous substances of annex 2C is prevented as far as possible by applying the best available techniques, for every discharge of dewatering water within the article, whether into surface water or into a public sewer","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a3063657d44c3313626995d","versionStart":"2025-04-08","quote":"ART 4.2.9.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.\nDe bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:"}],"actor":{"text":"Whoever discharges dewatering water within art. 4.2.9.1 § 1 (dewatering water that may be discharged under the dewatering cascade, or dewatering water of rubric 3.8). The point is worded passively and does not name the responsible person.","evidenceIds":["e2","e3"]},"action":{"text":"Prevents the discharge of the hazardous substances listed in annex 2C as far as possible by applying the best available techniques.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to the discharge of dewatering water that may be discharged under the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2, and to the discharge of dewatering water mentioned in rubric 3.8 of the classification list (the two scope sentences of § 1).","evidenceIds":["e2"]},{"text":"Point 1° is one of the discharge conditions of § 3 for the discharge of dewatering water generally; unlike points 2° and 3°, it is not limited to a receiving water (surface water or public sewer) and carries no permit reservation.","evidenceIds":["e3","e4"]},{"text":"Applies without prejudice to the emission limit values set in VLAREM II ('onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld').","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.2.9.1 in its version from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the article with the same wording and the same open-ended version. The authentic Belgian Official Gazette text, the VLAREM I wording of rubric 3.8 and permit conditions were not checked.","Annex 2C was not read. § 3, 4° separately allows annex 2C substances to be discharged only where the permit sets emission limit values under art. 2.3.6.1 or the concentration is below the classification criterion of annex 2.3.1, art. 3, and § 4 gives existing discharges eighteen months for new or updated assessment values; neither is stated here. The surface-water limits of § 3, 2° are lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af; the public-sewer conditions of § 3, 3° are lk-5a71b8f4-b8bd-408e-88fa-99f7f7b729dd. The text does not define which techniques are 'best available' for a given discharge.","LR5 improvement 2026-12-25: split from lk-ec4a8a8a-9b68-46b4-964a-097304c5c578 by point: § 3, 1° (best available techniques for annex 2C substances) covers every discharge of dewatering water within the article, whereas § 3, 2° sets surface-water limits only, for discharges other than those of 3°, subject to a contrary permit. Both scope sentences of § 1 stated. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ec4a8a8a-9b68-46b4-964a-097304c5c578","evidenceIds":["e3"],"note":"Atomic successor: art. 4.2.9.1 § 3, 1° (best available techniques for annex 2C hazardous substances)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e3"],"note":"Start of the archived version of art. 4.2.9.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a814782d-cd94-4505-a67d-c786b488b955

- inputSha256: `db5feb649b6b658b3af6d0b2b9a9bc53ab5195d17c51530c3f1b3d7bc1a18eba`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (context), flemish-vlarem-ii-1995/p-f1f4d7ddbbcae6c739923629 (cited), flemish-vlarem-ii-1995/p-ae3701476f7e79e5faa5231a (context), flemish-vlarem-ii-1995/p-b9ff6bea8141a2cec9e1897e (context), flemish-vlarem-ii-1995/p-25899327a8da70b915a15994 (cited), flemish-vlarem-ii-1995/p-0ac84703a9f7f2fadcf00d22 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a814782d-cd94-4505-a67d-c786b488b955","kind":"exception","title":"VLAREM II art. 5.16.1.3, first paragraph (chapter 5.16 on the handling of gases, rubric 16 installations, version from 1 March 2009): the chapter 5.16 requirements on the construction of pressure equipment, the leak-tightness test and the safety devices of pressure equipment are deemed to be met for pressure equipment or assemblies with an EC declaration of conformity that also bear the CE marking, unless a user inspectorate drew up the EC declaration","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"ART. 5.16.1.3. (vanaf 2009-03-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-25899327a8da70b915a15994","versionStart":"2015-06-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst."}],"actor":{"text":"Operator of an installation of rubric 16 of the classification list (chapter 5.16) with pressure equipment or assemblies.","evidenceIds":["e1","e3"]},"action":{"text":"The chapter 5.16 requirements on the construction of pressure equipment, the leak-tightness test and the safety devices of pressure equipment are deemed to be met for pressure equipment or assemblies for which an EC declaration of conformity is available and which also bear the CE marking.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to the requirements of chapter 5.16 ('De in dit hoofdstuk opgelegde voorschriften'), which under art. 5.16.1.1 § 1 applies to installations of rubric 16; and only to the construction, leak-tightness test and safety devices of pressure equipment.","evidenceIds":["e1","e3"]},{"text":"Both an EC declaration of conformity and the CE marking are required.","evidenceIds":["e1"]}],"exceptions":[{"text":"The presumption does not apply if a user inspectorate ('keuringsdienst van gebruikers') drew up the EC declaration.","evidenceIds":["e1"]}],"timing":[{"text":"Article version from 1 March 2009.","evidenceIds":["e2"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.16.1.3 in its version from 1 March 2009 and art. 5.16.1.1 in its version from 1 June 2015, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows art. 5.16.1.3 with the same wording and version. The authentic Belgian Official Gazette text, the VLAREM I wording of rubric 16 and the federal pressure-equipment legislation behind the EC declaration and CE marking were not read. Empty arrays are not findings of absence. No executable rule.","Section 5.17.3 (stores of dangerous gases) has its own parallel presumption in art. 5.17.3.1.3, stated in lk-b9f30594-a877-43e6-8e2d-10d16d05c425; this record does not extend art. 5.16.1.3 beyond chapter 5.16. The continuing marking and labelling duty of the second paragraph is lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7. Which requirements of chapter 5.16 count as construction, leak-tightness test or safety-device requirements was not listed.","LR5 improvement 2026-12-25: split from lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e by paragraph: the first paragraph is a presumption of compliance with its user-inspectorate exception, the second a continuing marking and labelling duty. Article, chapter scope (art. 5.16.1.1 § 1, rubric 16) and version named. Quotations re-checked against the archived text.","Research proposition, not validated. Not legal advice."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e","evidenceIds":["e1"],"note":"Atomic successor: art. 5.16.1.3, first paragraph (presumption of compliance, user-inspectorate exception)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-03-01","evidenceIds":["e2","e1"],"note":"Start of the archived version of art. 5.16.1.3. The chapter scope rule (art. 5.16.1.1) is printed in a version from 1 June 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b6c899e7-dfbd-4c24-88b0-592832fe853d

- inputSha256: `b6edfb975ee1e76d7b7f1a323b7d1d49ee4a435f26515d1e3a9f9eee7eae0e50`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context), flemish-vlarem-ii-1995/p-6f3ef1699b4485562e99b58f (cited), flemish-vlarem-ii-1995/p-26c8c6a1be363269fae2242a (cited), flemish-vlarem-ii-1995/p-81bb6e926d1d09d16a7d015e (cited), flemish-vlarem-ii-1995/p-726cf1a7afb0579acacec5e1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b6c899e7-dfbd-4c24-88b0-592832fe853d","kind":"obligation","title":"VLAREM II art. 5.53.6.1/1.2 § 1 (permanent dewatering of existing constructions, subrubric 53.5, version from 8 April 2025): by derogation from art. 5.53.4.1, a dewatering subject to a permit has at least one observation well with a filter in the aquifer whose level is to be lowered, placed so that it is representative for following the desired lowering and usable for the pump control of § 2; not where the dewatering water drains by gravity to a collection sump and is pumped from there; for activities permitted before 1 July 2025 it applies from 1 July 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f3ef1699b4485562e99b58f","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26c8c6a1be363269fae2242a","versionStart":"2025-04-08","quote":"ART 5.53.6.1/1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81bb6e926d1d09d16a7d015e","versionStart":"2025-04-08","quote":"§1. In afwijking van artikel 5.53.4.1 wordt er bij een vergunningsplichtige bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81bb6e926d1d09d16a7d015e","versionStart":"2025-04-08","quote":"Voor activiteiten die voor 1 juli 2025 zijn vergund, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81bb6e926d1d09d16a7d015e","versionStart":"2025-04-08","quote":"De bepalingen van deze paragraaf gelden niet als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt."}],"actor":{"text":"Operator of a permit-requiring dewatering of subrubric 53.5 (permanent dewatering of existing constructions). The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e3"]},"action":{"text":"Places at least one observation well with a filter in the aquifer in which the lowering is sought, at a location where the well is representative for following the desired lowering of the groundwater level and can be used for the automatic pump control of § 2.","evidenceIds":["e3"]},"conditions":[{"text":"Applies only to a dewatering subject to a permit ('vergunningsplichtige bemaling'), within subsection 5.53.6.1/1 (subrubric 53.5).","evidenceIds":["e1","e3"]},{"text":"Applies by derogation from art. 5.53.4.1 ('In afwijking van artikel 5.53.4.1').","evidenceIds":["e3"]}],"exceptions":[{"text":"Not applicable when the dewatering water drains by gravity to a collection sump and is pumped from that sump.","evidenceIds":["e5"]}],"timing":[{"text":"For activities permitted before 1 July 2025, this paragraph applies from 1 July 2026.","evidenceIds":["e4"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"quantities":[{"text":"At least one observation well.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): arts. 5.53.6.1/1.1 and 5.53.6.1/1.2 in their versions from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both articles with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text, the VLAREM I wording of subrubric 53.5 and permit or notification conditions were not checked.","Subsection 5.53.6.1/1 applies to the activities of subrubric 53.5 of the classification list (art. 5.53.6.1/1.1); art. 4.2.1.2 describes such dewatering as needed to make or keep possible the use of constructions or sites already built (for example basements or underground car parks). The automatic pump control of § 2, which applies to every dewatering of the subsection, is lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48. How art. 5.53.4.1 itself applies to subrubric 53.5 was not analysed here; this record states only that § 1 applies by derogation from it.","LR5 improvement 2026-12-25: split from lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d by paragraph: § 1 (observation well) applies only to permit-requiring dewatering, has the gravity-sump exception and its transition covers activities permitted before 1 July 2025, whereas § 2 has its own scope and transition. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d","evidenceIds":["e3"],"note":"Atomic successor: art. 5.53.6.1/1.2 § 1 (observation well for permit-requiring dewatering, gravity-sump exception, transition)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e2","e3"],"note":"Start of the archived version of art. 5.53.6.1/1.2. For activities permitted before 1 July 2025 the paragraph applies only from 1 July 2026 (timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af

- inputSha256: `995ab339eaef0501e4f14e2ac72c7dd43c342c4251dfdde9224ec4fe2108a904`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b40eeb92da65d11056e702dd (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (cited), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af","kind":"threshold","title":"VLAREM II art. 4.2.9.1 § 3, 2° (discharge of dewatering water, version from 8 April 2025): for discharges other than those into a public sewer under 3°, dewatering water may be discharged directly or indirectly into ordinary surface water, unless the permit states otherwise, only with pH not above 9 and not below 6.5 (or the natural groundwater pH where that is outside this range), BOD5 at most 25 mg/l, settleable matter at most 0.5 ml/l, suspended solids at most 60 mg/l, perchloroethylene-extractable apolar substances at most 5 mg/l and surfactants at most 3 mg/l","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a3063657d44c3313626995d","versionStart":"2025-04-08","quote":"ART 4.2.9.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.\nDe bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:\na) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\nb) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\nc) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:\n1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);\n2) 60 milligram per liter voor de zwevende stoffen;\n3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;\n4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:"}],"actor":{"text":"Whoever discharges dewatering water within art. 4.2.9.1 § 1 directly or indirectly into ordinary surface water. The point is worded passively and does not name the responsible person.","evidenceIds":["e2","e3"]},"action":{"text":"Discharges the dewatering water into ordinary surface water only within the listed limits, unless the environmental permit for the classified installation or activity states otherwise.","evidenceIds":["e3"]},"conditions":[{"text":"Applies to the discharge of dewatering water that may be discharged under the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2, and to the discharge of dewatering water mentioned in rubric 3.8 of the classification list (the two scope sentences of § 1).","evidenceIds":["e2"]},{"text":"Applies to direct or indirect discharges into ordinary surface water, other than the discharges into a public sewer connected to a sewage treatment plant of § 3, 3°.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Where the natural groundwater pH (annex 2.4.1, art. 2) is above 9 or below 6.5, that natural pH may be taken for setting the pH limits.","evidenceIds":["e3"]},{"text":"The environmental permit for the exploitation of the classified installation or activity may provide otherwise ('tenzij anders vermeld in de omgevingsvergunning').","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 8 April 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"pH not above 9 and not below 6.5; BOD (5 days, 20 °C) at most 25 mg O2/l; settleable matter 0.5 ml/l (two-hour static settling); suspended solids 60 mg/l; perchloroethylene-extractable apolar substances 5 mg/l; sum of anionic, non-ionic and cationic surfactants 3 mg/l.","evidenceIds":["e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 4.2.9.1 in its version from 8 April 2025, without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the article with the same wording and the same open-ended version. The authentic Belgian Official Gazette text, the VLAREM I wording of rubric 3.8 and permit conditions were not checked.","Volume and quality of discharged dewatering water are controlled with a measuring method under section 5.53.3 and subsections 5.53.6.1 and 5.53.6.1/1 (§ 2, read as context). The best-available-techniques duty for annex 2C substances of § 3, 1°, which also applies to these discharges, is lk-500a346e-7341-4d25-80af-94bc1fdd74cb; § 3, 4° (annex 2C substances) and the eighteen-month transition of § 4 are not stated here. Annex 2.4.1 was not read. Values must not be shown to users as a verified compliance check: measurement method, sampling and the permit's own conditions decide compliance.","LR5 improvement 2026-12-25: split from lk-ec4a8a8a-9b68-46b4-964a-097304c5c578 by point: § 3, 2° (surface-water limits, other than 3° discharges, unless the permit states otherwise) is kept apart from § 3, 1°, which covers every discharge of dewatering water. Both scope sentences of § 1 stated. Quotations re-checked against the archived text.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions, exceptions or deadlines. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ec4a8a8a-9b68-46b4-964a-097304c5c578","evidenceIds":["e3"],"note":"Atomic successor: art. 4.2.9.1 § 3, 2° (surface-water discharge limits, permit reservation, natural-pH alternative)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-08","evidenceIds":["e1","e3"],"note":"Start of the archived version of art. 4.2.9.1. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03

- inputSha256: `e56f5ef1393af43d6e7d8e5218fe0f89415a9bcd4518938cdac4d9b8ffc65669`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-467244ffe31f33893a22bbed (context), flemish-vlarem-ii-1995/p-e8fd0bb3bf80e4140e548aa2 (cited), flemish-vlarem-ii-1995/p-9901f32affe21d748a0012f5 (context), flemish-vlarem-ii-1995/p-27e88419b2eb1cd22dae86f2 (context), flemish-vlarem-ii-1995/p-e8e9ccdbc3482429f339e048 (cited), flemish-vlarem-ii-1995/p-3649200ba22cc5b5e8e6d832 (context), flemish-vlarem-ii-1995/p-549852d09f39c1d310b97a3c (context), flemish-vlarem-ii-1995/p-53074d115df3ddf2b421fb00 (cited), flemish-vlarem-ii-1995/p-f67f4a01cf3861ebc94308f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03","kind":"obligation","title":"VLAREM II art. 5.4.3.2.4 § 3 (subsection 5.4.3.2 on vehicle refinishing, version from 1 August 2006): testing the spray gun and test-spraying after cleaning take place in a cleaning machine with extraction or in a separate room also fitted with extraction, and a receptacle is also provided to collect the sprayed coating or cleaning agents","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8fd0bb3bf80e4140e548aa2","versionStart":"2006-08-01","quote":"§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8fd0bb3bf80e4140e548aa2","versionStart":"2006-08-01","quote":"Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-53074d115df3ddf2b421fb00","quote":"[Subafdeling 5.4.3.2 Overspuiten van voertuigen]"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e8e9ccdbc3482429f339e048","versionStart":"2009-09-07","quote":"ART. 5.4.3.2.1. (vanaf 2009-09-07)"}],"actor":{"text":"Installation within subsection 5.4.3.2 'Overspuiten van voertuigen' (art. 5.4.3.2.1: subrubric 59.3, 2°, or subrubric 4.3 insofar as vehicles or vehicle parts are coated as part of their repair, protection or decoration outside the factory) that tests its spray guns or test-sprays after cleaning. The paragraph is worded passively and does not name the responsible person.","evidenceIds":["e1","e3","e6"]},"action":{"text":"(1) Carries out the testing of the spray gun and test-spraying after cleaning either in the cleaning machine, which contains extraction, or in a separate room that is also fitted with extraction (two alternative locations). (2) In addition, provides a receptacle to collect the sprayed coating or cleaning agents.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies only within subsection 5.4.3.2 (art. 5.4.3.2.1), without prejudice to subsection 5.4.3.1 and chapter 5.59.","evidenceIds":["e3","e5","e6"]}],"exceptions":[{"text":"Subsection 5.4.3.2 does not apply where the spraying is directly linked to the production of new vehicles in the same installation (art. 5.4.3.2.1, last sentence).","evidenceIds":["e4"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 5.4.3.2.4 in its version from 1 August 2006 and art. 5.4.3.2.1 in its version from 7 September 2009, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows § 3 and art. 5.4.3.2.1 with the same wording and the same open-ended versions. The authentic Belgian Official Gazette text, subrubrics 59.3 and 4.3 of the classification list, the scope rules before 7 September 2009 and permit conditions were not checked. Empty arrays are not findings of absence. No executable rule.","The extraction requirement and the receptacle requirement are kept in one record because the second sentence of § 3 ('Bovendien') adds to the same testing operation; they are listed separately in the action. The cleaning itself is § 2 (lk-467244ff-e31f-4389-aa22-bbeda7c49b02); the scope of subsection 5.4.3.2 is also stated in lk-e8e9ccdb-c348-4429-b339-e048b8d51c20. Spray-gun testing outside such vehicle refinishing installations, such as ordinary painting on construction sites, is not covered by this paragraph.","LR5 improvement 2026-12-25: article, paragraph and version named; the vehicle-refinishing scope of art. 5.4.3.2.1 and its exclusion for spraying directly linked to new-vehicle production were added; the actor is the installation in that scope; the two alternative extraction locations and the additional receptacle requirement are stated separately."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-09-07","evidenceIds":["e7","e3","e4","e1"],"note":"Start of the archived version of VLAREM II art. 5.4.3.2.1, which sets the scope and the exclusion the record states. Art. 5.4.3.2.4 is printed in its version from 1 August 2006, so the requirement applied earlier under an older scope provision."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text (Codex Vlaanderen copy of 13 December 2026); later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d

- inputSha256: `a943d7cac4d7565d3584133bf6f211cc273f1b2fd7e67ce7318c34eb3301070e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2f054f2a5d17fb7103ac511b (context), flemish-vlarem-ii-1995/p-6f3ef1699b4485562e99b58f (cited), flemish-vlarem-ii-1995/p-26c8c6a1be363269fae2242a (cited), flemish-vlarem-ii-1995/p-81bb6e926d1d09d16a7d015e (cited), flemish-vlarem-ii-1995/p-726cf1a7afb0579acacec5e1 (cited), flemish-vlarem-ii-1995/p-4ee05c09a86dcdb09e92a84c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d","kind":"obligation","title":"VLAREM II art. 5.53.6.1/1.2 (permanent dewatering of existing constructions, subrubric 53.5, version from 8 April 2025): by derogation from art. 5.53.4.1, a dewatering subject to a permit has at least one observation well with a filter in the aquifer to be lowered, representative and usable for control, unless water drains by gravity to a collection sump; the pumps are automatically controlled on the level in the pump or collection well or in separate observation wells so that the groundwater is not lowered further than necessary, the necessary lowering being set per construction; for activities permitted (or acknowledged) before 1 July 2025 these apply from 1 July 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6f3ef1699b4485562e99b58f","versionStart":"2025-04-08","quote":"De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-26c8c6a1be363269fae2242a","versionStart":"2025-04-08","quote":"ART 5.53.6.1/1.2. (vanaf 2025-04-08)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81bb6e926d1d09d16a7d015e","versionStart":"2025-04-08","quote":"§1. In afwijking van artikel 5.53.4.1 wordt er bij een vergunningsplichtige bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 2."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-81bb6e926d1d09d16a7d015e","versionStart":"2025-04-08","quote":"Voor activiteiten die voor 1 juli 2025 zijn vergund, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.\nDe bepalingen van deze paragraaf gelden niet als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-726cf1a7afb0579acacec5e1","versionStart":"2025-04-08","quote":"§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.\nEr wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.\nVoor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026."}],"actor":{"text":"Operator of a dewatering of subrubric 53.5 (permit-requiring for the observation well rule).","evidenceIds":["e1","e3"]},"action":{"text":"Places at least one representative observation well and controls the pumps automatically so the groundwater is not lowered further than necessary.","evidenceIds":["e3","e5"]},"conditions":[{"text":"Observation well rule applies to a permit-requiring dewatering; the necessary lowering is determined per construction.","evidenceIds":["e3","e5"]}],"exceptions":[{"text":"Observation well not required when the water drains by gravity to a collection sump pumped from there.","evidenceIds":["e4"]}],"timing":[{"text":"For activities permitted before 1 July 2025 the well rule applies from 1 July 2026; for activities permitted or acknowledged before 1 July 2025 the control rule applies from 1 July 2026.","evidenceIds":["e4","e5"]},{"text":"Article version from 8 April 2025.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.53.6.1/1.2 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Subsection 5.53.6.1/1 applies to subrubric 53.5 (art. 5.53.6.1/1.1); art. 4.2.1.2 describes such dewatering as needed to make or keep possible the use of constructions or sites already built (for example basements or underground car parks). The VLAREM I rubric text and any permit conditions were not checked.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-25: split by paragraph into lk-b6c899e7-dfbd-4c24-88b0-592832fe853d (§ 1: observation well for permit-requiring dewatering, gravity-sump exception, transition for activities permitted before 1 July 2025) and lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48 (§ 2: automatic pump control for every subrubric 53.5 dewatering, necessary lowering per construction, transition for activities permitted or acknowledged before 1 July 2025). The dated Codex copy of 13 December 2026 shows the article with the same wording and the same open-ended version from 8 April 2025. This record keeps its original meaning and history and is no longer the record to cite."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining § 1 and § 2 of art. 5.53.6.1/1.2, which have different scopes (permit-requiring dewatering only, or every subrubric 53.5 dewatering), an exception only in § 1 and different transitional rules. Original meaning and history are kept.","successorIds":["lk-b6c899e7-dfbd-4c24-88b0-592832fe853d","lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48"]}}
```

## lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a

- inputSha256: `7ec2a2e8f30481300e21967c6735a13750126db4a67e6e84826258928633973f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (cited), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-839439c352c2f865e907d9ca (cited), flemish-vlarem-ii-1995/p-861cf63ea76c5741742b0917 (context), flemish-vlarem-ii-1995/p-e874801a24d931b5a507af4f (context), flemish-vlarem-ii-1995/p-2028f61479d1caa06b6fd320 (cited), flemish-vlarem-ii-1995/p-59c7dd957a403bd65679a653 (context), flemish-vlarem-ii-1995/p-1ff4f34c4d4cb22cfbfc7f45 (context), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (cited), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (context), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (cited), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (context), flemish-vlarem-ii-1995/p-2f93e72319af4fe25d235fa4 (context), flemish-vlarem-ii-1995/p-7ab08eeb4a18321553821fce (cited), flemish-vlarem-ii-1995/p-60e856b825203c2499c1a6ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a","kind":"obligation","title":"VLAREM II annex 5.17.5 ('Corrosie en corrosiebescherming'), point 2.3 (general remarks on the soil investigation): when soil corrosivity is determined under the methods of the annex, the instruments and associated equipment are kept in good condition and regularly checked for accuracy, and the competent corrosion expert or corrosion bureau keeps a log of the verifications made","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-839439c352c2f865e907d9ca","quote":"BIJLAGE 5.17.5. (vanaf )\n[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2028f61479d1caa06b6fd320","quote":"BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ac07e306df4ffd434a0a0d0e","quote":"2.3. ALGEMENE BEMERKINGEN"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ab08eeb4a18321553821fce","versionStart":"2015-06-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7ab08eeb4a18321553821fce","versionStart":"2015-06-01","quote":"Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht."}],"actor":{"text":"The competent corrosion expert or corrosion bureau ('bevoegde corrosiedeskundige of het bevoegde corrosiebureau') determining soil corrosivity under annex 5.17.5. The referring articles now assign that determination to an environmental expert in the discipline soil corrosion ('milieudeskundige in de discipline bodemcorrosie').","evidenceIds":["e1","e6","e7","e8"]},"action":{"text":"Keeps the instruments and associated equipment in good condition and has them regularly examined for accuracy, and keeps a log of the verifications made.","evidenceIds":["e1"]},"conditions":[{"text":"Applies within section 2 (soil corrosivity, soil investigation) of annex 5.17.5, which binds through the articles that require soil corrosivity to be determined and categorised by an environmental expert in soil corrosion 'volgens de werkwijzen, vermeld in bijlage 5.17.5': art. 5.17.4.2.4 § 3 (metal tanks for dangerous liquids from 5,000 l, or from 10,000 l for group 2 liquids), art. 5.6.1.2.4 § 3 (metal tanks from 10,000 l) and art. 5.17.3.1.7 (underground gas reservoirs placed after 1 January 2009), each before placing a metal tank and its pipes in a water-catchment area or protection zone type I or II, or near electrical conductors where significant stray currents may be present.","evidenceIds":["e2","e3","e4","e6","e7","e8"]}],"exceptions":[{"text":"Point 2.4: soil corrosivity is to be determined in accordance with this annex or with any other equivalent code of good practice accepted by an environmental expert recognised in soil corrosion; a determination under such an equivalent code does not follow the annex's own procedure.","evidenceIds":["e5"]},{"text":"Under each referring article the corrosivity determination may be omitted when soil and backfill corrosivity was already determined in the last five years, or when cathodic protection is applied without a prior soil-corrosivity investigation (applied under supervision of an environmental expert in soil corrosion).","evidenceIds":["e9","e10","e11"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995). Annex 5.17.5 was replaced by the Flemish Government decision of 19 January 1999 (art. 299, in force 1 May 1999) according to the annex list; the archived text shows no version date for the annex itself ('(vanaf )'), and the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the same point 2.3 wording, also undated. The archive's article label for this passage ('Art. 2.3.7.9.1') is an extraction artefact; the annex position is taken from the headings. Referring articles: art. 5.17.4.2.4 and art. 5.6.1.2.4 in versions from 1 January 2025 and art. 5.17.3.1.7 in its version from 1 June 2015. The authentic Belgian Official Gazette text was not checked. Empty arrays are not findings of absence. No executable rule.","Point 2.2 of the same annex separately requires the competent corrosion bureau or expert to have equipment regularly calibrated or its proper working checked ('in principe minstens maandelijks') and to keep a log of these checks; that is a related but separate rule, not stated here. The annex does not say how often the point 2.3 accuracy examinations take place ('regelmatig') or how long the log is kept.","Relevant to a construction company only where it places underground metal tanks covered by the referring articles; the duty falls on the corrosion expert, not on the tank operator.","LR5 improvement 2026-12-25: annex 5.17.5, point 2.3 named; the scope of section 2 through the referring articles (arts. 5.17.4.2.4 § 3, 5.6.1.2.4 § 3 and 5.17.3.1.7), their five-year and cathodic-protection waivers and the point 2.4 equivalent-code alternative added; the current expert designation and the separate point 2.2 calibration log noted."]}
```

## lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b

- inputSha256: `8ea06d5bf7bb3723484c9380e66aff0d0aab38f63a0689853697ceb2c2409541`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ac07e306df4ffd434a0a0d0e (context), flemish-vlarem-ii-1995/p-ebc1cedfe7ddf4cf4647fb0e (cited), flemish-vlarem-ii-1995/p-71ab20279cc1ddbee380faa6 (context), flemish-vlarem-ii-1995/p-2d933bc60009bab031c911f6 (context), flemish-vlarem-ii-1995/p-839439c352c2f865e907d9ca (cited), flemish-vlarem-ii-1995/p-861cf63ea76c5741742b0917 (context), flemish-vlarem-ii-1995/p-e874801a24d931b5a507af4f (context), flemish-vlarem-ii-1995/p-2028f61479d1caa06b6fd320 (cited), flemish-vlarem-ii-1995/p-59c7dd957a403bd65679a653 (context), flemish-vlarem-ii-1995/p-da3757e6f797170f40884a2f (context), flemish-vlarem-ii-1995/p-423e269bbe29bc276653c710 (cited), flemish-vlarem-ii-1995/p-3b54b1d97a35ba5f336799e0 (context), flemish-vlarem-ii-1995/p-71137739682a5404e5cde1e2 (context), flemish-vlarem-ii-1995/p-c8eb7cb63a5b359c049016fc (cited), flemish-vlarem-ii-1995/p-8502942c46fd4781339d9502 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b","kind":"obligation","title":"VLAREM II annex 5.17.5 ('Corrosie en corrosiebescherming'), point 3.2.1 (coating of the underground storage tank and pipes in contact with the ground), part of the annex's summary of codes of good practice for cathodic protection: cathodic protection requires a suitable external coating of the metal tank wall that is inert, sufficiently electrically insulating and well adhering, and stones and other materials that can damage the coating are removed when backfilling the tank trench; its binding force as a standalone requirement is not established","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-839439c352c2f865e907d9ca","quote":"BIJLAGE 5.17.5. (vanaf )\n[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2028f61479d1caa06b6fd320","quote":"BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een\ncorrecte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ebc1cedfe7ddf4cf4647fb0e","quote":"Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.\nDe verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-423e269bbe29bc276653c710","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8eb7cb63a5b359c049016fc","versionStart":"2025-01-01","quote":"wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5."}],"actor":{"text":"Whoever designs and installs cathodic protection for an underground metal storage tank, and pipes in contact with the ground, under the VLAREM provisions that require cathodic protection or its installation by a code of good practice. The point is worded impersonally and names no person.","evidenceIds":["e1","e4","e6"]},"action":{"text":"Under the annex's summarised guidance: (1) gives the metal tank wall a suitable external coating that is inert, sufficiently electrically insulating and adheres well to the metal so that water cannot penetrate between coating and tank wall; (2) when backfilling the tank trench, removes stones and other materials that can damage the tank coating.","evidenceIds":["e1"]},"conditions":[{"text":"Concerns the underground storage tank and pipes in contact with the ground to which cathodic protection is applied (heading of point 3.2.1).","evidenceIds":["e1","e2","e3","e4"]},{"text":"Point 3.1 presents section 3 as a summary of 'concrete richtlijnen en vereisten' from international standards or codes of good practice that 'kunnen als leiddraad dienen'; those or equivalent guidelines are acceptable under VLAREM as the code of good practice for designing, installing and maintaining a cathodic protection installation, and the mandatory checks and their frequency are in the main VLAREM text.","evidenceIds":["e5","e6"]},{"text":"The referring articles found (art. 5.17.4.2.4 § 3 and art. 5.6.1.2.4 § 3) refer to annex 5.17.5 for the methods ('werkwijzen') of determining and categorising soil corrosivity, not for the design of cathodic protection.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"An equivalent guideline accepted as code of good practice may be followed instead of the summary (point 3.1).","evidenceIds":["e6"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995). Annex 5.17.5 was replaced by the Flemish Government decision of 19 January 1999 (art. 299, in force 1 May 1999) according to the annex list; the archived text shows no version date for the annex itself ('(vanaf )'), and the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the same wording, also undated. The archive's article label for this passage ('Art. 2.3.7.9.1') is an extraction artefact; the annex position is taken from the headings. The authentic Belgian Official Gazette text was not checked. Empty arrays are not findings of absence. No executable rule.","Legal force uncertain: the referring articles found (art. 5.17.4.2.4 § 3 and art. 5.6.1.2.4 § 3, versions from 1 January 2025) refer to annex 5.17.5 only for the methods of determining soil corrosivity (section 2), and point 3.1 presents section 3 as a summary of codes of good practice. No article was found that makes point 3.2.1 itself binding; it may be relied on as part of a code of good practice where the main text requires coating or cathodic protection to follow one (for example art. 5.17.3.1.7, 1°, for underground gas reservoirs), but whether it binds as such is UNKNOWN.","The coating and trench-backfilling steps are kept in one record because both belong to the same point 3.2.1 on the coating of the underground tank. The same point also says that coatings with saponifiable paints may not be used underground with cathodic protection; that sentence is not stated here.","Relevant to a construction company only where it installs underground metal tanks or pipes with cathodic protection.","LR5 improvement 2026-12-25: annex 5.17.5, point 3.2.1 named; the scope limited to underground storage tanks and pipes in contact with the ground; the code-of-good-practice context of point 3.1 and the uncertain legal force stated instead of an unconditional obligation."]}
```

## lk-ec4a8a8a-9b68-46b4-964a-097304c5c578

- inputSha256: `ee1a9025243aa7cc51ea4200ba8407ed1a690853ffc3ab2d2aaa26dee635d38a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b40eeb92da65d11056e702dd (context), flemish-vlarem-ii-1995/p-8a3063657d44c3313626995d (cited), flemish-vlarem-ii-1995/p-9594fc4aefe84d6c98cbbaec (cited), flemish-vlarem-ii-1995/p-98e485dc9a4e8e263c9b4f4a (context), flemish-vlarem-ii-1995/p-2d3453c245856b65012f9482 (cited), flemish-vlarem-ii-1995/p-ec7d9c56113851331edd2d20 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec4a8a8a-9b68-46b4-964a-097304c5c578","kind":"threshold","title":"VLAREM II art. 4.2.9.1 § 3, 1° and 2° (version from 8 April 2025): dewatering water that the dewatering cascade allows to be discharged may, unless the permit states otherwise, be discharged directly or indirectly into ordinary surface water only with pH between 6.5 and 9 (or the natural groundwater pH), BOD5 at most 25 mg/l, settleable matter at most 0.5 ml/l, suspended solids at most 60 mg/l, perchloroethylene-extractable apolar substances at most 5 mg/l and surfactants at most 3 mg/l; discharge of annex 2C hazardous substances is avoided as far as possible with best available techniques","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8a3063657d44c3313626995d","versionStart":"2025-04-08","quote":"ART 4.2.9.1. (vanaf 2025-04-08)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9594fc4aefe84d6c98cbbaec","versionStart":"2025-04-08","quote":"§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.\nDe bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2d3453c245856b65012f9482","versionStart":"2025-04-08","quote":"2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:\na) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;\nb) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;\nc) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:\n1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);\n2) 60 milligram per liter voor de zwevende stoffen;\n3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;\n4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;"}],"actor":{"text":"Operator discharging dewatering water (rubric 3.8) into ordinary surface water.","evidenceIds":["e2","e4"]},"action":{"text":"Meets the listed discharge limits unless the environmental permit states otherwise, and prevents discharge of annex 2C hazardous substances as far as possible by best available techniques.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Applies to dewatering water that may be discharged under the steps of the dewatering cascade of arts. 5.53.6.1.3, 5.53.6.1/1.3 and 5.53.6.5.2.","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the natural groundwater pH (annex 2.4.1, art. 2) is above 9 or below 6.5, that natural pH may be used to set the pH limits.","evidenceIds":["e4"]},{"text":"The environmental permit may state other conditions.","evidenceIds":["e4"]}],"timing":[{"text":"Article version applicable from 8 April 2025.","evidenceIds":["e1"]}],"quantities":[{"text":"pH not above 9 and not below 6.5; BOD (5 days, 20 °C) at most 25 mg O2/l; settleable matter 0.5 ml/l (two-hour static settling); suspended solids 60 mg/l; perchloroethylene-extractable apolar substances 5 mg/l; sum of anionic, non-ionic and cationic surfactants 3 mg/l.","evidenceIds":["e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 4.2.9.1 is shown in its version 'vanaf 2025-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Volume and quality of discharged dewatering water are measured under section 5.53.3 and subsections 5.53.6.1 and 5.53.6.1/1 (§ 2, p-98e485dc9a4e8e263c9b4f4a, read as context). Annex 2C limits for hazardous substances (§ 3, 4°) and the 18-month transition of § 4 were not restated.","Values must not be shown to users as a verified compliance check: measurement method, sampling and the permit's own conditions decide compliance.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-25: split by point into lk-500a346e-7341-4d25-80af-94bc1fdd74cb (§ 3, 1°: best available techniques for annex 2C hazardous substances, every discharge of dewatering water within the article, without prejudice to emission limits) and lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af (§ 3, 2°: surface-water limits for discharges other than those of 3°, unless the permit states otherwise, with the natural-pH alternative). The dated Codex copy of 13 December 2026 shows the article with the same wording and the same open-ended version from 8 April 2025. This record keeps its original meaning and history and is no longer the record to cite."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining art. 4.2.9.1 § 3, 1° and 2°, which have different scopes (every discharge of dewatering water, or only discharges into surface water other than those of 3°) and only 2° carries the permit reservation. Original meaning and history are kept.","successorIds":["lk-500a346e-7341-4d25-80af-94bc1fdd74cb","lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af"]}}
```

## lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19

- inputSha256: `bb4fb9c58965c1011e85973b9cdd88d7232052b3eb379eedda87c1e7881749b2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-ee43945e5b612f891767ea6d (context), flemish-vlarem-ii-1995/p-ee22fec544a676d7a90e40a5 (cited), flemish-vlarem-ii-1995/p-fb4fa37b2befc673f9a2ddcc (context), flemish-vlarem-ii-1995/p-c9c642778e009fee8ea7dbda (context), flemish-vlarem-ii-1995/p-7646939b05d6272458b94219 (cited), flemish-vlarem-ii-1995/p-9e8daba4a704169deaeb5b19 (context), flemish-vlarem-ii-1995/p-bbb08928fcf6f73ba107f87d (context), flemish-vlarem-ii-1995/p-6fdffee3acd140b4d9c426fa (cited), flemish-vlarem-ii-1995/p-b63636a7e3521f097207a234 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19","kind":"reference","title":"VLAREM II art. 1.3.4.3 (section 1.3.4 on government laboratories, version from 1 January 2011): for the ambient-air immission measurements of the measuring networks that art. 1.3.4.1 recognises the air entity of the Vlaamse Milieumaatschappij (VMM) to run, the calibration bench of the VMM and of the Interregional Environment Unit (IRCEL) are the reference standard","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ee22fec544a676d7a90e40a5","versionStart":"2011-01-01","quote":"Als referentiestandaard voor immissiemetingen als vermeld in artikel 1.3.4.1, gelden de ijkbank van de Vlaamse Milieumaatschappij en de Intergewestelijke Cel voor Leefmilieu (IRCEL)."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ee22fec544a676d7a90e40a5","versionStart":"2011-01-01","quote":"ART. 1.3.4.3. (vanaf 2011-01-01)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7646939b05d6272458b94219","versionStart":"2021-06-24","quote":"De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, wordt erkend voor het uitbouwen en exploiteren van meetnetten voor het meten van de verontreiniging van de omgevingslucht en het bewaken van de luchtkwaliteit als vermeld in artikel 2.2.6 en 10.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-6fdffee3acd140b4d9c426fa","quote":"[Afdeling 1.3.4. Overheidslaboratoria]"}],"actor":{"text":"The entity of the Vlaamse Milieumaatschappij competent for air, for the ambient-air immission measurements of the measuring networks it is recognised to develop and run under art. 1.3.4.1 (section 1.3.4, government laboratories). The article imposes nothing on companies or on private recognised experts.","evidenceIds":["e1","e3","e4"]},"action":{"text":"The calibration bench of the VMM and of IRCEL is the reference standard for those immission measurements.","evidenceIds":["e1"]},"conditions":[{"text":"Only immission measurements 'als vermeld in artikel 1.3.4.1', that is, measurements of ambient-air pollution in the measuring networks of the VMM air entity listed in that article.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Article version from 1 January 2011; art. 1.3.4.1 in its version from 24 June 2021.","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived Codex plain-text VLAREM II (flemish-vlarem-ii-1995): art. 1.3.4.3 in its version from 1 January 2011 and art. 1.3.4.1 in its version from 24 June 2021, both without end date; the dated copy flemish-vlarem-ii-1995-codex-2026-12-13 shows both with the same wording and versions. The authentic Belgian Official Gazette text and arts. 2.2.6 and 10.2.4 of the decree of 5 April 1995 were not checked. Empty arrays are not findings of absence. No executable rule.","Internal rule for a government laboratory; not relevant to a construction company's own compliance.","LR5 improvement 2026-12-25: article and version named; the scope (section 1.3.4, measuring networks of the VMM air entity under art. 1.3.4.1) and the actor stated instead of an open 'party conducting immission measurements'; applicability note added."]}
```

## lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e

- inputSha256: `0f717fdf3c2d7976e605a8c4bc66343ce84d3c638bdb46117a83c0ba0635b8a2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2120cfb36ecbd76aaa64ad80 (context), flemish-vlarem-ii-1995/p-f1f4d7ddbbcae6c739923629 (cited), flemish-vlarem-ii-1995/p-ae3701476f7e79e5faa5231a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e","kind":"exception","title":"Archived pressure equipment conformity presumption","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f1f4d7ddbbcae6c739923629","versionStart":"2009-03-01","quote":"Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven."}],"actor":{"text":"Party assessing pressure equipment or assembly conformity","evidenceIds":["e1","e2"]},"action":{"text":"Treat the specified construction, tightness test and safety provisions as met where EC declaration of conformity and CE marking are present; continue observing legal marking and labelling requirements after commissioning.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Presumption does not apply if a user inspectorate drew up the declaration.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived VLAREM II only. Verify original, applicable version, scope, referenced provisions, amendments, permits and effective dates. Actor may be implicit. Empty arrays do not establish absence. No executable rule.","LR5 improvement 2026-12-25: split by paragraph into lk-a814782d-cd94-4505-a67d-c786b488b955 (first paragraph: presumption that the chapter 5.16 construction, leak-tightness test and safety-device requirements are met with an EC declaration and CE marking, unless a user inspectorate drew up the declaration) and lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7 (second paragraph: marking and labelling to be observed after entry into service). The text is VLAREM II art. 5.16.1.3 (version from 1 March 2009), in chapter 5.16, which art. 5.16.1.1 § 1 applies to rubric 16 installations. The user-inspectorate exception rests on the first paragraph only. This record keeps its original meaning and history and is no longer the record to cite."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining a presumption of compliance (art. 5.16.1.3, first paragraph, with its exception) and a continuing marking and labelling duty (second paragraph), which differ in legal effect. Original meaning and history are kept.","successorIds":["lk-a814782d-cd94-4505-a67d-c786b488b955","lk-253dbd36-d50a-4abb-9dd2-c2369a00dde7"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-2f054f2a5d17fb7103ac511b (context by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48, lk-b6c899e7-dfbd-4c24-88b0-592832fe853d, lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
ART 5.53.6.1.6. (vanaf 2025-04-08)
Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, wordt het bemalingswater bemonsterd en geanalyseerd na de aanleg en het schoonpompen van de bemalingsfilters of onttrekkingspunten die hetzij volledig of gedeeltelijk liggen op, hetzij op een afstand van minder dan 20 meter liggen van een perceel dat aan minstens een van de volgende voorwaarden voldoet:
1° het perceel behoort tot een risicogrond als vermeld in het Bodemdecreet van 27 oktober 2006, tenzij er voor de betreffende risicoactiviteit een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 is uitgevoerd;
2° voor het perceel is een decretaal bodemonderzoek conform het VLAREBO-besluit van 14 december 2007 uitgevoerd;
3° op het perceel heeft zich een schadegeval voorgedaan als vermeld in het VLAREBO-besluit van 27 oktober 2006;
4° op minstens een deel van het perceel zijn door de overheid voorwaarden of beperkende maatregelen voor het gebruik van grondwater afgekondigd vanwege de vermoedelijke of aangetoonde aanwezigheid van verontreinigende stoffen.
Het bemonsteren en analyseren, vermeld in het eerste lid, wordt uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010. Het bemonsteren gebeurt op het punt waar het bemalingswater de bemalingsinstallatie (met inbegrip van een zandfilter, beluchtings- of bezinkingsbak) verlaat.
De bemalingsinstallatie mag pas in gebruik genomen worden als de analyseresultaten beschikbaar zijn.
Bij het inschakelen van een extra bemalingsfilter die of een onttrekkingspunt dat voldoet aan een van de voorwaarden uit het eerste lid, en die op een afstand van meer dan 20 meter van een reeds geanalyseerde bemalingsfilter of een onttrekkingspunt liggen, worden een nieuwe bemonstering en analyse uitgevoerd. Stillegging van de extra bemalingsfilter of het extra onttrekkingspunt in afwachting van het analyseresultaat is niet vereist.
De te analyseren parameters bij bemalingswater waarop de voorwaarden, vermeld in het eerste lid, 1°, 2° en 3° , betrekking hebben, zijn minstens:
1° pH, geleidbaarheid en temperatuur;
2° zware metalen: lood (Pb), zink (Zn), cadmium (Cd), koper (Cu), nikkel (Ni), arseen (As), kwik (Hg), chroom 3+ (Cr3+);
3° BTEX: benzeen, tolueen, ethylbenzeen en xyleen;
4° minerale olie;
5° VOCl: 1,2-dichloorethaan, dichloormethaan, tetrachloormethaan, tetrachlooretheen, trichloormethaan, trichlooretheen, 1,1,1-trichloorethaan, 1,1,2-trichloorethaan, 1,1- dichloorethaan, cis-1,2-dichlooretheen en trans-1,2-dichlooretheen;
6° vinylchloride.
De te analyseren parameters bij bemalingswater waarop de voorwaarde, vermeld in het eerste lid, 4°, betrekking heeft, zijn de verontreinigende stoffen waarvoor de gebruiksbeperkingen zijn afgekondigd.
De analyse van de parameters, vermeld in het vijfde en zesde lid, kan aangevuld worden met de analyse van andere parameters die als relevant worden beoordeeld op basis van het vooronderzoek.
De bepalingen van dit artikel zijn niet van toepassing als maximaal drie jaar vóór de start van de aanleg van de bemaling op representatieve peilbuizen analyses zijn uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010, op de parameters zoals vereist volgens het vijfde en zesde lid. Een peilbuis is representatief als ze binnen een afstand van 20 meter van de bemalingsinstallatie ligt, en als ze een filterstelling heeft die op een vergelijkbare diepte grondwater onttrekt als de bemalingsinstallatie.
De bepalingen van het eerste tot en met derde lid zijn niet van toepassing op bemalingsinstallaties die opgestart zijn voor 1 juli 2025. De bepalingen van de overige leden zijn niet van toepassing op bemalingsfilters of onttrekkingspunten die ingeschakeld zijn voor 1 juli 2025.
```

### flemish-vlarem-ii-1995 p-6f3ef1699b4485562e99b58f (cited by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48, lk-b6c899e7-dfbd-4c24-88b0-592832fe853d, lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
ART 5.53.6.1/1.1. (vanaf 2025-04-08)
De bepalingen van deze onderafdeling zijn van toepassing op de activiteiten, vermeld in subrubriek 53.5 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-26c8c6a1be363269fae2242a (cited by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48, lk-b6c899e7-dfbd-4c24-88b0-592832fe853d, lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
ART 5.53.6.1/1.2. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-81bb6e926d1d09d16a7d015e (cited by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48, lk-b6c899e7-dfbd-4c24-88b0-592832fe853d, lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
§1. In afwijking van artikel 5.53.4.1 wordt er bij een vergunningsplichtige bemaling minimaal één peilput geplaatst met een filter in de watervoerende laag waarin de verlaging beoogd wordt. Die peilput wordt op een zodanige locatie geplaatst dat de peilput representatief is voor het opvolgen van de gewenste grondwaterpeilverlaging en gebruikt kan worden voor de sturing, vermeld in paragraaf 2.
Voor activiteiten die voor 1 juli 2025 zijn vergund, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
De bepalingen van deze paragraaf gelden niet als het bemalingswater gravitair afwatert naar een verzamelput en het bemalingswater vanuit de verzamelput verpompt wordt.
```

### flemish-vlarem-ii-1995 p-726cf1a7afb0579acacec5e1 (cited by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48, lk-b6c899e7-dfbd-4c24-88b0-592832fe853d, lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
§2. De pompen van een bemaling worden zodanig automatisch gestuurd dat het grondwaterpeil niet verder wordt verlaagd dan noodzakelijk is.
Er wordt gestuurd op het waterpeil in de pompput of verzamelput, of op het grondwaterpeil in aparte peilputten. De noodzakelijke verlaging wordt per constructie bepaald.
Voor activiteiten die voor 1 juli 2025 zijn vergund of waarvan akte is genomen, gelden de bepalingen van deze paragraaf vanaf 1 juli 2026.
```

### flemish-vlarem-ii-1995 p-4ee05c09a86dcdb09e92a84c (context by lk-2e850b1f-99f9-4003-a53a-a37e8a44ba48, lk-eb610da3-ccde-43b3-a6ca-7b0f2f4a9e5d)

```text
ART 5.53.6.1/1.3. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-b40eeb92da65d11056e702dd (context by lk-500a346e-7341-4d25-80af-94bc1fdd74cb, lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af, lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
§ 6. Voor de beoordeling van verhoudingen van parameters worden de concentraties in het debietproportioneel 24 uur-mengmonster gebruikt. Indien de daarmee berekende waarde meer dan 50% afwijkt van de grenswaarde, wordt de grenswaarde geacht te zijn overtreden.
```

### flemish-vlarem-ii-1995 p-8a3063657d44c3313626995d (cited by lk-500a346e-7341-4d25-80af-94bc1fdd74cb, lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af, lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
ART 4.2.9.1. (vanaf 2025-04-08)
```

### flemish-vlarem-ii-1995 p-9594fc4aefe84d6c98cbbaec (cited by lk-500a346e-7341-4d25-80af-94bc1fdd74cb, lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af, lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
§1. De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater dat conform de stappen van de bemalingscascade, vermeld in artikel 5.53.6.1.3, artikel 5.53.6.1/1.3 en artikel 5.53.6.5.2, geloosd mag worden.
De bepalingen van dit artikel zijn van toepassing op het lozen van bemalingswater als vermeld in rubriek 3.8 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-98e485dc9a4e8e263c9b4f4a (context by lk-500a346e-7341-4d25-80af-94bc1fdd74cb, lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af, lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
§2. Het volume en de kwaliteit van het geloosde bemalingswater worden gecontroleerd met een meetmethode conform afdeling 5.53.3 en onderafdeling 5.53.6.1 en 5.53.6.1/1.
```

### flemish-vlarem-ii-1995 p-2d3453c245856b65012f9482 (cited by lk-500a346e-7341-4d25-80af-94bc1fdd74cb, lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af, lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
§3. Voor het lozen van bemalingswater gelden de volgende lozingsvoorwaarden:
1° onverminderd de emissiegrenswaarden die in dit besluit zijn vastgesteld, wordt de lozing van de gevaarlijke stoffen die zijn opgenomen in bijlage 2C, die bij dit besluit is gevoegd, zo veel mogelijk voorkomen door de beste beschikbare technieken toe te passen;
2° voor andere lozingen dan de lozingen, vermeld in punt 3°, gelden de volgende voorwaarden om bemalingswater rechtstreeks of onrechtstreeks in de gewone oppervlaktewateren te lozen, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater bedraagt niet meer dan 9 of niet minder dan 6,5. Voor de bepaling van de grenswaarden van de pH kan de natuurlijke pH van het grondwater, vermeld in artikel 2 van bijlage 2.4.1, die bij dit besluit is gevoegd, aangenomen worden als die pH meer dan 9 of minder dan 6,5 bedraagt;
b) het biochemische zuurstofverbruik in vijf dagen bij 20 °C in het geloosde bemalingswater bedraagt niet meer dan 25 milligram zuurstofverbruik per liter;
c) in het geloosde bemalingswater worden de volgende gehalten niet overschreden:
1) 0,5 milliliter per liter voor de bezinkbare stoffen (tijdens een statische bezinking van twee uur);
2) 60 milligram per liter voor de zwevende stoffen;
3) 5 milligram per liter voor de perchloorethyleenextraheerbare apolaire stoffen;
4) 3 milligram per liter voor de som van anionische, niet-ionogene en kationische oppervlakteactieve stoffen;
3° om bemalingswater te lozen in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, gelden de volgende voorwaarden, tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit:
a) de pH van het geloosde bemalingswater ligt tussen 6 en 9,5;
b) in het geloosde bemalingswater worden de volgende gehaltes niet overschreden:
1) 1 g/l zwevende stoffen;
2) 0,5 g/l stoffen, extraheerbaar met petroleumether;
c) het geloosde bemalingswater bevat zonder uitdrukkelijke vergunning geen stoffen die aan een van de volgende voorwaarden voldoen:
1) ze betekenen een gevaar voor het onderhoudspersoneel van de riolering en de zuiveringsinstallaties;
2) ze kunnen de leidingen beschadigen of verstoppen;
3) ze vormen een beletsel voor de goede werking van de pomp- en zuiveringsinstallaties;
4) ze kunnen een verontreiniging van het ontvangende oppervlaktewater veroorzaken of ze kunnen het ontvangende oppervlaktewater waarin het water van de openbare riool wordt geloosd, verontreinigen;
```

### flemish-vlarem-ii-1995 p-ec7d9c56113851331edd2d20 (context by lk-500a346e-7341-4d25-80af-94bc1fdd74cb, lk-e30c5ee8-ea4e-46fb-a98a-aa20627272af, lk-ec4a8a8a-9b68-46b4-964a-097304c5c578)

```text
d) om het lozen van bemalingswater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie;
e) volumes groter dan 10 m³ per uur mogen alleen geloosd worden in een openbare riolering die is aangesloten op een rioolwaterzuiveringsinstallatie, na de uitdrukkelijke toelating van de exploitant van die installatie;
4° gevaarlijke stoffen als vermeld in bijlage 2C, die bij dit besluit is gevoegd, worden alleen geloosd als in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld conform artikel 2.3.6.1 van dit besluit, of als de concentratie lager is dan het indelingscriterium, vermeld in de kolom «indelingscriterium GS (gevaarlijke stoffen)» van artikel 3 van bijlage 2.3.1, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-2120cfb36ecbd76aaa64ad80 (context by lk-a814782d-cd94-4505-a67d-c786b488b955, lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e)

```text
ART. 5.9.11.1. (vanaf 2009-03-01)
De exploitant houdt een register bij van de mestbewerking en/of mestverwerking.
```

### flemish-vlarem-ii-1995 p-f1f4d7ddbbcae6c739923629 (cited by lk-a814782d-cd94-4505-a67d-c786b488b955, lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e)

```text
ART. 5.16.1.3. (vanaf 2009-03-01)
De in dit hoofdstuk opgelegde voorschriften inzake de bouw van drukapparaten, lekdichtheidstest en de veiligheidsvoorzieningen van drukapparaten worden geacht geëerbiedigd te zijn voor de drukapparaten of samenstellen waarvoor een EG-verklaring van overeenstemming voor handen is en die tevens is voorzien van de CE-markering, tenzij een keuringsdienst van gebruikers de EG-verklaring heeft opgesteld.
Voor de drukapparaten of samenstellen met een EG-verklaring van overeenstemming dienen de wettelijke bepalingen in verband met de markering en etikettering ook na de inbedrijfstelling geëerbiedigd te blijven.
```

### flemish-vlarem-ii-1995 p-ae3701476f7e79e5faa5231a (context by lk-a814782d-cd94-4505-a67d-c786b488b955, lk-f1f4d7dd-bbca-46c7-b992-3629b8d51c1e)

```text
ART. 5.18.3.1. (vanaf 2009-03-01)
...
```

### flemish-vlarem-ii-1995 p-b9ff6bea8141a2cec9e1897e (context by lk-a814782d-cd94-4505-a67d-c786b488b955)

```text
ART. 5.16.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-25899327a8da70b915a15994 (cited by lk-a814782d-cd94-4505-a67d-c786b488b955)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen vermeld in rubriek 16 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-0ac84703a9f7f2fadcf00d22 (context by lk-a814782d-cd94-4505-a67d-c786b488b955)

```text
§ 2. Alleen de volgende houders mogen door middel van een verplaatsbaar recipiënt of een tankwagen gevuld worden met vloeibaar gemaakte gassen van de groepen 1, 2 of 3 als vermeld in paragraaf 4:
1° de vaste reservoirs op de in de melding of vergunningsaanvraag aangeduide plaats.
2° de verplaatsbare recipiënten in de inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten, ingedeeld in rubriek 16.4 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-467244ffe31f33893a22bbed (context by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
§ 2. Bij het reinigen van spuitpistolen en -installaties moet steeds een recipiënt aangebracht worden om de spoel­vloeistoffen op te vangen. Als hierbij organische oplosmiddelen gebruikt worden, moet de reiniging steeds in een volledig gesloten automatisch reini­gings­apparaat gebeuren, of in een andere schoon­maakma­chine met gelijke of lagere emis­sies.
```

### flemish-vlarem-ii-1995 p-e8fd0bb3bf80e4140e548aa2 (cited by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
§ 3. Testen van het spuitpistool en proefspuiten na het schoonmaken moet worden uitgevoerd in de schoon­maakma­chine die een afzuiging bevat, of in een aparte ruimte die ook voorzien is van een afzui­ging.
Bovendien moet een recipiënt worden aangebracht om de verspoten bedekkings- of schoonmaakmiddelen op te vangen.
```

### flemish-vlarem-ii-1995 p-9901f32affe21d748a0012f5 (context by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
§ 4. Recipiënten die oplosmiddelhoudende producten of afval bevatten, moeten goed gesloten worden be­waard. Schoonmaak­doeken die doordrenkt zijn met organische oplosmiddelen moeten na gebruik in ge­slo­ten containers worden bewaard.
```

### flemish-vlarem-ii-1995 p-27e88419b2eb1cd22dae86f2 (context by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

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

### flemish-vlarem-ii-1995 p-e8e9ccdbc3482429f339e048 (cited by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
ART. 5.4.3.2.1. (vanaf 2009-09-07)
De bepalingen van deze subafdeling gelden met behoud van de toepassing van de bepalingen van subafdeling 5.4.3.1 en hoofdstuk 5.59. Ze zijn van toepassing op de inrichtingen, vermeld in subrubriek 59.3, 2°, van de indelingslijst. Ze zijn tevens van toepassing op de inrichtingen, vermeld in subrubriek 4.3, voor zover er de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » wordt uitgeoefend. De bepalingen van deze subafdeling gelden niet als de spuitactiviteiten rechtstreeks gekoppeld zijn aan de productie van nieuwe voertuigen binnen dezelfde inrichting.
```

### flemish-vlarem-ii-1995 p-3649200ba22cc5b5e8e6d832 (context by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
ART. 5.4.3.2.5. (vanaf 2009-09-07)
Voor de activiteit « aanbrengen van een coating op voertuigen of een deel daarvan als onderdeel van de reparatie, de bescherming of de decoratie van voertuigen buiten de fabriek » geldt artikel 5.4.3.2.3, § 4, pas vanaf 1 januari 2010.
```

### flemish-vlarem-ii-1995 p-549852d09f39c1d310b97a3c (context by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
5.4.1.5.
5.4.1.5. (23/02/2017 - ...)
5.4.1.6.
5.4.1.6. (01/06/2015 - ...)
5.4.1.7.
5.4.1.7. (01/06/2015 - ...)
Afdeling 5.4.2. Produktie van lak, verf, drukinkten, kleur¬stof¬fen en/of pigmenten
5.4.2.1.
5.4.2.1. (... - ...)
5.4.2.2.
5.4.2.2. (01/06/2015 - ...)
5.4.2.3.
5.4.2.3. (05/09/2016 - ...)
5.4.2.3bis.
5.4.2.3bis. (23/02/2017 - ...)
5.4.2.4.
5.4.2.4. (... - ...)
5.4.2.5.
5.4.2.5. (... - ...)
Afdeling 5.4.3. Aanbrengen van bedekkingsmiddelen
```

### flemish-vlarem-ii-1995 p-53074d115df3ddf2b421fb00 (cited by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
[Subafdeling 5.4.3.1. Algemene bepalingen]
5.4.3.1.1.
5.4.3.1.1. (23/02/2017 - ...)
5.4.3.1.2.
5.4.3.1.2. (23/02/2017 - ...)
5.4.3.1.3.
5.4.3.1.3. (23/02/2017 - ...)
5.4.3.1.4.
5.4.3.1.4. (01/10/2019 - ...)
[Subafdeling 5.4.3.2 Overspuiten van voertuigen]
5.4.3.2.1.
5.4.3.2.1. (07/09/2009 - ...)
5.4.3.2.2.
5.4.3.2.2. (04/10/2014 - ...)
5.4.3.2.3.
5.4.3.2.3. (01/10/2019 - ...)
5.4.3.2.4.
5.4.3.2.4. (01/08/2006 - ...)
5.4.3.2.5.
5.4.3.2.5. (07/09/2009 - ...)
```

### flemish-vlarem-ii-1995 p-f67f4a01cf3861ebc94308f8 (context by lk-e8fd0bb3-bf80-4414-ae54-8aa2a7c49b03)

```text
Afdeling 5.4.4. Thermisch behandelen van voorwerpen bedekt met bedekkingsmiddelen
5.4.4.1.
5.4.4.1. (... - ...)
5.4.4.2.
5.4.4.2. (23/02/2017 - ...)
HOOFDSTUK 5.5. [PESTICIDEN (verv. BVR 7 juni 2013, art. 128, I: 20 september 2013)]
5.5.0.1.
5.5.0.1. (20/09/2013 - ...)
5.5.0.2.
5.5.0.2. (20/09/2013 - ...)
5.5.0.3.
5.5.0.3. (20/09/2013 - ...)
5.5.0.4.
5.5.0.4. (20/09/2013 - ...)
5.5.0.5.
5.5.0.5. (20/09/2013 - ...)
5.5.0.6.
5.5.0.6. (20/09/2013 - ...)
5.5.0.7.
5.5.0.7. (20/09/2013 - ...)
```

### flemish-vlarem-ii-1995 p-ac07e306df4ffd434a0a0d0e (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
- H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden" (Methoden voor de beoordeling van bodemagressiviteit) , 1966, DVGW, Eschborn;
- A.W. Peabody, "Control of pipeline corrosion", NACE, Houston;
- J.H. Morgan, "Cathodie Protection", NACE, Houston.
Bij twijfel of betwisting, zal de textuur van de bodem (zie corrosiviteitsfactor 2.1.) vastgesteld worden aan de hand van de 'elutreerbare fractie'. Geëigende bepalingstechnieken zijn beschreven in de hierboven geciteerde bronnen (DIN 50 929 en H. Steinrath, "Untersuchungsmethoden zur Beurteilung der Aggressivität von Böden"), alsmede in ASTM 0422.
M.b.t. het gebruik van apparatuur, zal het bevoegde corrosiebureau of de bevoegde corrosiedeskundige zorg dragen voor een regelmatige ijking of controle van de goede werking (in principe minstens maandelijks). Een logboek van deze controles zal worden bijgehouden.
2.2.1 Bepaling van de specifieke weerstand van de bodem (bodemresistiviteit)
Voor- de bepaling van de resistiviteit van de bodem mag een van de drie volgende technieken worden aangewend:
1° In-situ 4 punts Wenner methode;
2° In-situ Sensor Tube methode;
3° On-site bepaling van de resistiviteit van een grondmonster ('soil box' methode): Hierbij worden de grondmonsters veelal genomen door middel van een grondboring (typische diameter = 70 mm). Van de genomen monsters wordt direct de specifieke elektrische bodemweerstand bepaald.
Voor geëigende bepalingstechnieken wordt verwezen naar de normen ASTM G57, NP A 05-250/251 (Annexe A), of BS CP 1013.
2.2.2. Bepaling van de pH waarde en waterinhoud (vochtgehalte)
De pH-waarde van de bodem wordt in-situ bepaald, door het rechtstreeks plaatsen van de pHelektrode in de grond. Indien de bodem te droog is om een stabiele en betrouwbare aflezing te krijgen, of op het ogenblik van de meting te droog is in vergelijking met normale seizoensomstandigheden, wordt hij bevochtigd met gedestilleerd water tot een representatief vochtgehalte. Vóór elke test, of minstens tijdens de dag van de meting, zal de pH meter en -elektrode zijn gecalibreerd geworden met geschikte ijkvloeistoffen. Na de test wordt de pH-elektrode grondig met water gespoeld, teneinde eventuele grondresten te verwijderen en beschadiging van het elektrode-membraan te voorkomen.
Geëigende pH-bepalingstechnieken zijn verder beschreven in de normen ASTM G5l en BS-1377. Waterinhoud (vochtgehalte) kan worden bepaald als beschreven in BS 1377.
2.2.3. Potentiaalmeting van de ondergrondse structuur en bepaling van de redoxpotentiaal van de bodem
De meting van de elektrochemische potentiaal van de ondergrondse structuur (opslagtank, met eventueel verbindingsleidingen) gebeurt met behulp van een regelmatig gecalibreerde referentieelektrode en meetapparatuur zoals beschreven onder 3.4.2. (cfr.infra). Bij moeilijke stabilisatie (mogelijk het gevolg van zwerfstromen) wordt met de meest ongunstige waarde (d.w.z. de minst negatieve) rekening gehouden. Ter detectie van zwerfstromen kan eventueel een continue potentiaalmeting en -registratie gedurende een aantal uren (of dagen) worden uitgevoerd. Hiertoe bestaan in de handel speciale dataloggers of recorders.
De bepaling van de redoxpotentiaal van de bodem gebeurt aan de hand van een meting van de evenwichtspotentiaal van een geplatineerde. platinumelektrode, die (tijdelijk) in de bodem wordt geplaatst in de buurt van de opslagtank. De potentiaalmeting gebeurt analoog aan de hierboven beschreven potentiaalmeting van de ondergrondse structuur en wordt slechts uitgevoerd nadat de potentiaal van de platinumelektrode voldoende gestabiliseerd is. Bij moeilijke stabilisatie wordt de - meest ongunstige waarde (d.w.z. de laagste waarde: minst positieve of meest negatieve) genomen.
Overige details van een geëigende bepalingstechniek zijn beschreven in de norm BS CP 1021.
2.3. ALGEMENE BEMERKINGEN
Bij de tijdelijke aanwezigheid van een bronbemalings- of draineringsinstallatie op het ogenblik van het bodemonderzoek, zal het grondmonster op representatieve wijze worden bevochtigd met het opgepompte grondwater.
```

### flemish-vlarem-ii-1995 p-ebc1cedfe7ddf4cf4647fb0e (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
De instrumenten en bij horende uitrusting moeten in een goede conditie worden gehouden en regelmatig op hun nauwkeurigheid worden onderzocht. Hierbij zal door de bevoegde corrosiedeskundige of het bevoegde corrosiebureau een logboek van de verrichte verificaties worden bijgehouden.
[2.4. CODES VAN GOEDE PRAKTIJK
De bepaling van de corrosiviteit van de bodem dient te gebeuren overeenkomstig deze bijlage of volgens enige andere gelijkwaardige code van goede praktijk aanvaard door een milieudeskundige erkend in de discipline bodemcorrosie. (ing. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
3. KATHODISCHE BESCHERMING
3.1. ALGEMEEN
Diverse internationale standaarden of codes van goede praktijk kunnen als leiddraad dienen voor een
correcte uitvoering van een kathodische bescherming (KB) van een ondergrondse structuur.
Voorbeelden zijn:
- Ontwerptekst voor Belgische Norm (‘Protection Cathodique’) - NBN Document 207 CR/23, dd. 1989-12-07;
- Nederlandse Praktijkrichtlijn NPR 6912: "Kathodische Bescherming";
- British Standard: Code of Practice C.P. 1021: "Cathodic protection";
- NACE International: Recommended Practice RP0285: "Control of external corrosion on metallic buried, partially buried, or submerged liquid storage systems;
- NACE International: Recommended practice RP0169: "Control of external corrosion on underground or submerged metallic piping systems".
Deze, of gelijkwaardige richtlijnen, zijn aanvaardbaar in het kader van de huidige VLAREM bepalingen als code van goede praktijk voor het ontwerp, installatie en onderhoud van een KB installatie. Een aantal concrete richtlijnen en vereisten worden hieronder samengevat.
De verplichte controles en hun periodiciteit zijn vermeld in de VLAREM hoofdtekst.
Diverse internationale standaarden (o.m. NACE Recommended practices) bevatten tevens interessante technische aanwijzingen voor de correcte uitvoering van elektrische isolaties of het aanbrengen of de controle van bekledingen (zie verder).
3.2. ONTWERP VAN DE TE BESCHERMEN CONSTRUCTIE (OPSLAGHOUDER EN LEIDINGEN)
3.2.1. Bekleding van de ondergrondse opslaghouder (en leidingen in contact met de grond)
Toepassing van kathodische bescherming vereist een hiertoe geschikte uitwendige bekleding van de metalen tankwand . Deze bekleding moet inert zijn, voldoende elektrisch isoleren en bovendien goed op het metaal hechten teneinde indringen van water tussen bekleding en tankwand te voorkomen. Bij het aanvullen van de tanksleuf moeten stenen en andere materialen die de tankbekleding kunnen beschadigen, worden verwijderd.
Een aantal veel gebruikte bekledingsmaterialen zijn beschreven onder 1.4.2 hierboven. Bekledingen met verzeepbare verven mogen niet onder de grond in combinatie met kathodische bescherming worden toegepast, aangezien deze vlug zullen beschadigd worden.
```

### flemish-vlarem-ii-1995 p-71ab20279cc1ddbee380faa6 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
3.2.2. Elektrische isolatie
Het te beschermen object moet normaliter elektrisch worden gescheiden van niet in de bescherming op te nemen elektrisch geleidende constructies, zoals aansluitende leidingen, mantelbuizen, pijpondersteuningen, constructies van gewapend beton en bovengrondse constructies.
(NOTA: aansluitende ondergrondse leidingen zijn vaak de eerste bron van lekken tengevolge van corrosie; het verdient dan ook aanbeveling deze leidingen -waar mogelijk- in de KB installatie op te nemen.)
De elektrische scheiding kan worden verkregen door het inbouwen van isolatiestukken zoals koppelingen, afstandhouders, enz.
Deze isolatiestukken kunnen onder andere worden toegepast :
- bij aansluitingen op transportleidingen zowel in toevoer- als in distributieleidingen, evenals op de overgang naar bovengrondse apparatuur;
- bij de verbinding van twee verschillende metalen, waarbij galvanische corrosie zou kunnen ontstaan;
- op daartoe noodzakelijke plaatsen in zwerfstroomgebieden;
- bij metalen mantelbuisconstructies, doorvoeringen in gewapend beton of in andere geleidende constructies (afstandhouders).
Anderzijds moet men er zich van verzekeren dat er een elektrische continuïteit bestaat van de verschillende delen van de te beschermen ondergrondse constructie.
Op plaatsen waar een ontvlambaar gasmengsel kan voorkomen, moeten tevens maatregelen worden genomen die vonkvorming uitsluiten. Het volledige KB systeem dient bovendien te voldoen aan alle wettelijke bepalingen terzake m.b.t. elektrische installaties (AREI).
Het verdient verder aanbeveling de te beschermen tank op voldoen de afstand van andere geleidende objecten te plaatsen. De aanbevolen minimumafstanden zijn:
- tussen twee ondergrondse houders: 0,5 m
- tot ondergrondse hoogspanningsleidingen of mastfunderingen van bovengrondse hoogspanningsleidingen: 5 m
- tot bovengrondse hoogspanningsleidingen, gerekend vanaf de verticale projectie tot leidingen:
25 m.
3.2.3. Meetpunten en aansluiting meetdraden
Meetpunten voor potentiaal-, spannings-, stroom- en/of isolatiemetingen moeten op een voldoend aantal plaatsen zijn aangebracht teneinde de werking van de kathodische bescherming te kunnen beoordelen.
Alle (elektrische) aansluitingen moeten zorgvuldig en vakkundig worden uitgevoerd, zodat een goede hechting en een goede elektrische geleiding ook in de toekomst zijn verzekerd. Voor een blijvend goede verbinding kunnen meetdraden bij voorkeur worden aangesloten m.b.v. thermietlassen. Mechanische verbindingen mogen eveneens worden toegepast mits een blijvend elektrisch contact is verzekerd.
Het einde van de meetdraad moet zodanig (in een aansluitkast) zijn gemonteerd dat potentiaalmetingen makkelijk uitvoerbaar zijn. Meetaansluitingen moeten bij voorkeur tot boven het maaiveld reiken en eindigen in een beschermde ruimte, meestal een aansluitpot of een holle paal. De meetdraden moeten bovendien lang en sterk genoeg zijn om breuk te vermijden. Een doorsnede van 10 mm2 is gebruikelijk.
```

### flemish-vlarem-ii-1995 p-2d933bc60009bab031c911f6 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
Aard van het geluid | Richtwaarden uitgedrukt als LAeq,1s in dB(A)
overdag | ‘s avonds | ‘s nachts
- fluctuerend | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- incidenteel | +15 | +10 | +10
- impulsachtig | toepasselijke waarde | toepasselijke waarde | toepasselijke waarde
- intermitterend | +20 | +15 | +15
Toepasselijke waarde:
voor nieuwe inrichtingen: richtwaarde in bijlage 4.5.4 verminderd met 5;
voor bestaande inrichtingen: richtwaarde in bijlage 4.5.4.
Deze richtwaarden zijn niet van toepassing op het in- en uitgaande weg- en luchtverkeer.
(verv. B.V.R. 19 januari 1999, art. 289, I: 1 mei 1999)]
BIJLAGE 5.17.4. (vanaf )
[1. Toepassingsgebied
Deze regels van goed vakmanschap regelen de uitvoering van de bepaling van de aanwezigheid van water en slib in de houder en van verontreinging buiten de houder in het kader van de periodieke onderzoeken die op de vergunningsplichtige en meldingsplichtige houders dienen uitgevoerd te worden.
2. Doel
De bepaling van de aanwezigheid van water en slib heeft tot doel de aanwezigheid van een agressief milieu in de houder te controleren. De aanwezigheid van het slib wijst per definitie op een agressief milieu. De aanwezigheid van water wijst op een agressief milieu indien de pH lager is dan 6 of indien de elektrische geleidbaarheid hoger is dan 300 µS/cm.
De bepaling van de verontreiniging buiten de houder heeft tot doel vast te stellen of vuloperaties geen aanleiding hebben gegeven tot morsingen die bodempollutie teweeg hebben gebracht.
3. Omstandigheden van uitvoering
Het eventueel aanwezig water en/of slib bevindt zich in principe op de bodem van de houder. Om een goede bemonstering te kunnen uitvoeren is het noodzakelijk dat de houder goed op afschot ligt, zodanig dat het eventueel aanwezige water en/of slib kan worden bemonsterd. De bemonstering en/of verwijdering van het slib wordt vergemakkelijkt door de aanwezigheid van een mangat.
De bepaling van de verontreiniging buiten de houder gebeurt in de nabijheid van het mangat.
```

### flemish-vlarem-ii-1995 p-839439c352c2f865e907d9ca (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis.
De gebruikte toestellen en/of apparaten zin deskundig gereinigd en gespoeld zodanig dat kruiscontaminatie uitgesloten is.
4. Wijze van uitvoering
4.1. Water- en slibbemonstering en analyse
Water- en slibbemonstering gebeurt door middel van een in messing uitgevoerde sonde. Via de onderopening van de sonde kan het eventueel aanwezige water en/of slib worden bemonsterd. De onderopening sluit automatisch bij het aar boven halen van de sonde; hierdoor wordt het aanwezige slib/water gevangen in de sonde. Bij het bovenhalen laat men de sonde leeglopen boven een filter, die boven een scheitrechter in aangebracht. Het eventueel aanwezige slib wordt in de filter opgevangen. De vloeistof loopt doorheen de filter in de scheitrechter, waar de waterige fase zich ontmengt van de olieachtige fase. De waterfase wordt afgelaten uit de scheitrechter in een beker. Met behulp van een geijkte geleidbaarheidsmeter en een geijkte pHmeter worden respectievelijk de elektrische geleidbaarheid en de pH gemeten. De beoordeling gebeurt op volgende basis:
a) indien geen water en geen bezinksel in de houder wordt aangetroffen is verdere inwendige inspectie niet noodzakelijk;
b) indien bezinksel in de houder wordt aangetroffen is inwendige inspectie noodzakelijk;
c) indien alleen water in de houder wordt aangetroffen is inwendige inspectie noodzakelijk indien:
- de specifieke elektrische geleidbaarheid meer is dan 300 [mS/cm (verv. B.V.R. 28 november 2003, art. 55, I: 1 apri 2004)]
- de zuurtegraad lager is dan pH 6.
4.2. Vaststelling van bodemverontreiniging buiten de houder
De vaststelling van de bodemverontreiniging buiten de houder gebeurt door de deskundige op organoleptische basis. Hierbij wordt in de vulput (mangat) nagekeken of er zich geen morsingen hebben voorgedaa. Verder kunnen met behulp van een handboor op verschillende visuele plaatsen rond het vulpunt oppervlakkige monsters worden genomen. Op basis van geurwaarnemingen kan vastgesteld worden of er zich bodemverontreiniging heeft voorgedaan.
Indien uit de organoleptische waarnemingen bodemverontreinging blijkt, is nader bodemonderzoek noodzakelijk door een erkend deskundige (laboratorium). (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
BIJLAGE 5.17.5. (vanaf )
[1. CORROSIE VAN ONDERGRONDSE STRUCTUREN
1.1. INLEIDING
Van ondergrondse opslagtanks verwacht men een lange levensduur. Vele halen dit echter niet en falen door corrosie. Het gevolg is o.m. het verlies van de inhoud van de tank en een vervuiling van het milieu, met als resultaten een vernietiging van de lokale plantengroei, vervuiling van het grondwater en mogelijk zelfs veiligheids- of gezondheidsrisico's.
Het tijdig detecteren van corrosie bij ingegraven opslagtanks is niet eenvoudig en de kosten voor het herstellen van de corrosieschade liggen zeer hoog. Daarom moet men vooraf de risico's op corrosie onderzoeken en, op basis hiervan, een efficiënte bescherming tegen corrosie voorzien.
In deze tekst zullen de verschillende specifieke factoren, die het ondergronds corrosieproces beïnvloeden, behandeld worden en zal worden aangegeven hoe de corrosiviteit van een bepaalde bodem kan worden geschat. Tevens wordt beschreven hoe kan worden voorzien in een adequate corrosiebescherming, bijvoorbeeld d.m.v. een zgn. kathodische bescherming (KB).
1.2. CORROSIE: OMSCHRIJVING
```

### flemish-vlarem-ii-1995 p-861cf63ea76c5741742b0917 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
Corrosie. is de fysische en chemische verandering van een metaal onder de invloed van een vochtig agressief milieu, waarbij zijn functionele eigenschappen degenereren. Metalen constructies in water of in een vochtige bodem kunnen ernstig worden aangetast. Vooral staal is erg gevoelig voor corrosie, maar ook zink (incl. gegalvaniseerd ijzer of staal), aluminium, lood en koper kunnen onder bepaalde omstandigheden corroderen.
Allerlei factoren spelen een rol in het corrosieproces van een metaal: de aard van het metaal, de aard van de bodem of het milieu (incl. de aanwezigheid en de samenstelling van het grondwater, de temperatuur, enz...), evenals uitwendige elektrische invloeden waaraan het materiaal mogelijk is blootgesteld (bv. zwerfstromen), of de doeltreffendheid van eventueel aanwezige beschermingen.
1.3. INVLOEDSFACTOREN EN BIJZONDERE CORROSIEPROBLEMEN BIJ ONDERGRONDSE STRUCTUREN
1.3.1. Het zuurstofgehalte
Corrosie betekent in vele gevallen het vormen van metaaloxides. Hiervoor is de aanwezigheid van zuurstof in de grond noodzakelijk (tenzij bij aantasting door sommige zuren en bij bacteriologische corrosie). Het totaal zuurstofgehalte is afhankelijk van de grond, en in het bijzonder van de porositeit. Het zuurstofgehalte varieert eveneens als functie van de temperatuur en de druk van de externe atmosfeer. Zo zal - in principe - in goed verluchte gronden de corrosiereactie vlugger kunnen verlopen dan in gronden waar de zuurstoftoevoer belemmerd wordt. Dit is in praktijk echter vaak net niet het geval, door een veelheid van andere secundaire factoren, waaronder het optreden van differentiële beluchting, of door bacteriologische activiteit in anaërobe gronden.
De samenstelling van de lucht in de grond is gelijkaardig aan die boven de grond, maar de C02-concentratie ligt iets hoger tengevolge van de biologische processen in de grond.
Tenslotte is de zuurstoftoevoer boven het grondwaterniveau groter dan eronder.
1.3.2. Differentiële beluchting
Wanneer de zuurstoftoevoer verschilt tussen twee zones van een opslagtank, kan dit tot significante corrosieproblemen leiden. Immers, het gevolg hiervan is het ontstaan van een galvanische zuurstofcel. Zo' n situatie kan bv. ontstaan wanneer een gedeelte van de tank onder het grondwaterniveau ligt, of wanneer verschillende zijden van de tank zij n blootgesteld aan sterk ongelijksoortige bodemsoorten. Dit laatste kan bijvoorbeeld gebeuren wanneer een nieuwe tank op de ongeroerde bodem van een kuil wordt geplaatst en (slechts gedeeltelijk) met een verschillende grondsoort wordt omstort.
1.3.3. Het watergehalte
De aanwezigheid van water is een noodzaak voor de goede werking van de corrosiecellen. Grote verschillen in watergehalte zijn te vinden boven het grondwaterniveau {eronder is de grond immers verzadigd aan water). Het water is hier gevangen in de poriën tussen de grondkorrels, terwijl er eveneens waterdoorsijpeling aanwezig is tengevolge van regen, het smelten van sneeuw, enz...
Het is dus dit water, afhankelijk van de lokale klimaatsomstandigheden, dat samen met de elektrische geleidbaarheid (zie verder), het zuurstof- en het C02-gehalte de belangrijkste parameters voor de ondergrondse corrosie vormt. Water dat C02 bevat zal bij voorkeur basische carbonaten oplossen, waardoor de buffercapaciteit verminderd wordt en mogelijk de pH van de bodem gaat dalen.
Ook organische stoffen in het grondwater zijn in dit opzicht belangrijk. Deze organische stoffen zijn voornamelijk afkomstig van rottende planten en van de bacteriologische activiteit. Ze worden door het water in de bovenste humusrijke . grondzones geabsorbeerd en degraderen voor het grootste deel tijdens de doorsijpeling. De zuren vormen de belangrijkste fractie. Zo kan het grondwater in veengronden pH-waarden tot 3 bereiken; Over het algemeen moet het grondwater onder humusrijke grond als corrosief beschouwd worden.
De organische zuren die in sommige gronden door microbiologische processen gevormd worden (bv. melk-, wijnsteen-, citroen-, boter- en salicylzuur) zijn niet stabiel in de grond. Maar, zoals de anorganische zuren (bv. koolzuur) zorgen ze wel voor een versnelde 'oplossing van de minerale bestanddelen in het grondwater.
1.3.4. Chemische eigenschappen van de grond
De pH-waarde - De pH-waarde van een bodem wordt bepaald door het koolzuurgehalte, 'de mineralen, de organische en anorganische zuren geproduceerd door de micro-organismen en, meer recentelijk, door de vervuilingen tengevolge van de menselijke activiteiten (bv. zure regen, bemesting, strooizouten, ...).
Meestal zal men een pH tussen 5 en 8 vinden. Bij deze pH-condities zal de corrosiviteit door andere factoren dan de pH bepaald worden. In ontkalkte gronden, turfgronden, vervuilde gronden en gronden gelegen onder zuur plantaardig materiaal (bv. onder naaldbomen) kan de pH tot 4,5 - 3,5 dalen. Onder deze omstandigheden kan er bv. op staal geen sprake meer zijn van een passiverende roestlaag.
Oplosbare zouten - Deze ontstaan door de actie van het grondwater op de grondmineralen. De zoutconcentratie is relatief laag (tussen 8O.en 1500 ppm) in gebieden met weinig regenval. In regio's met hevige neerslag stijgt de zoutconcentratie in de diepere ondergronden, en dit tengevolge van de beduidende uitloging.
In droge gebieden ligt het zoutgehalte meestal hoog. Deze zouten blijven immers bij het verdampen van het water achter in de bovenste grondlagen. Zo vindt men ook hoge zoutconcentraties in gebieden waar vroeger zeebeddingen waren. Verdamping beïnvloedt vooral de natriumsulfaat- en de natriumchlorideconcentraties.
Het natuurlijk zoutgehalte kan plaatselijk verstoord worden door bemesting, industrieel afval of strooizouten.
```

### flemish-vlarem-ii-1995 p-e874801a24d931b5a507af4f (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
Bijlage 5.16.3.
5.16.3. (01/06/2015 - ...)
BIJLAGE 5.16.4.
Bijlage 5.16.4.
5.16.4. (01/03/2009 - ...)
BIJLAGE 5.16.5. Lijst van gefluoreerde broeikasgassen
Bijlage 5.16.5.
5.16.5. (03/05/2013 - ...)
BIJLAGE 5.16.6. Standaardcriteria en minimale technische eisen voor LPG-stations
Bijlage 5.16.6.
5.16.6. (05/09/2016 - ...)
BIJLAGE 5.16.7. Keuringsschema aardgastankstations
Bijlage 5.16.7.
5.16.7. (20/09/2013 - ...)
[BIJLAGE 5.16.8. De elementen van de keuring van airconditioningsystemen en gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 12 kW in gebouwen, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4° (ing. BVR 8 januari 2021, art. 4, I: 7 maart 2021)]
Bijlage 5.16.8.
5.16.8. (01/01/2026 - ...)
BIJLAGE 5.17.1. Afstandentabel voor de bovengrondse opslag van gevaarlijke vaste stoffen en vloeistoffen
Bijlage 5.17.1.
5.17.1. (01/06/2015 - ...)
```

### flemish-vlarem-ii-1995 p-2028f61479d1caa06b6fd320 (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
BIJLAGE 5.17.2. [Codes van goede praktijk inzake bouw en controle van vaste houders (verv. B.V.R. 15 juni 1999, art. 14, I: 1 mei 1999)]
Bijlage 5.17.2.
5.17.2. (01/01/2025 - ...)
BIJLAGE 5.17.3. Het permanent lekdetectiesysteem
Bijlage 5.17.3.
5.17.3. (01/01/2025 - ...)
BIJLAGE 5.17.4. Bepaling van water en slib in de houder en verontreiniging buiten de houder
Bijlage 5.17.4.
5.17.4. (... - ...)
BIJLAGE 5.17.5. Corrosie en corrosiebescherming (verv. BVR 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.5.
5.17.5. (... - ...)
[BIJLAGE 5.17.6. Ontwerp en uitvoering van een groeve (verv. B.V.R. 19 januari 1999, art. 299, I: 1 mei 1999)]
Bijlage 5.17.6.
5.17.6. (23/02/2017 - ...)
BIJLAGE 5.17.7. Overvulbeveiliging
Bijlage 5.17.7.
5.17.7. (01/01/2025 - ...)
BIJLAGE 5.17.8. [Aanvraagformulier bevoegde deskundige (verv. BVR 3 mei 2019, art. 205, I: 1 oktober 2019)]
Bijlage 5.17.8.
```

### flemish-vlarem-ii-1995 p-59c7dd957a403bd65679a653 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
5.17.8. (01/10/2019 - ...)
BIJLAGE 5.17.9. Emissiebeperkingen VOS [- Damprecuperatie fase 1 (ing. B.V.R. 20 april 2001, art. 14, I: 10 september 2001)]
Bijlage 5.17.9.
5.17.9. (01/10/2019 - ...)
BIJLAGE 5.17.10. Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.10
5.17.10. (01/06/2015 - ...)
BIJLAGE 5.17.11 Emissiebeperkingen VOS - damprecuperatie fase 2
Bijlage 5.17.11.
5.17.11. (01/06/2015 - ...)
BIJLAGE 5.17.12. Berekening van de emissies van vluchtige organische stoffen door op- en overslagactiviteiten
Bijlage 5.17.12.
5.17.12. (07/09/2009 - ...)
[BIJLAGE 5.17.13. Voorwaarden voor het meten van de damp-benzineverhouding door een hersteller (ing. BVR 1 maart 2013, art. 32)]
Bijlage 5.17.13.
5.17.13. (05/09/2016 - ...)
BIJLAGE 5.20.2.
Bijlage 5.20.2.
5.20.2. (... - ...)
BIJLAGE 5.20.6.1. Richtwaarden voor windturbinegeluid
```

### flemish-vlarem-ii-1995 p-1ff4f34c4d4cb22cfbfc7f45 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a)

```text
4.1.6. Redoxpotentiaal van de bodem, of -alternatief bij bestaande structuren : electrochemische potentiaal van de tank
a) Redox potentiaal (mV t.o.v. verzadigd Cu/CuS04):
> +400 | +2
> +200 tot 400 | 0
> 0 tot +200 | -2
< 0 | -4
b) Tank potentiaal (mV t.o.v. verzadigd Cu/CuS04)
-600 tot -500 | 0
> -500 tot -400 | -2
> -400 | -4
Tabel 2: Beoordeling bodemcorrosiviteit
Som van de kengetallen | Bodem beoordeling
>= 0 | weinig corrosief
-1 tot -4 | matig corrosief
-5 tot -10 | corrosief
< -l0 | sterk corrosief
2.2. BODEMONDERZOEK - BEPALINGSWIJZEN EN MEETTECHNIEKEN
De verschillende corrosiviteitsfactoren (i.e., kengetallen) mogen op de hierna beschreven manieren worden bepaald. Voor meer bijzonderheden en praktische richtlijnen voor de bepaling van parameters waarvoor hier niet expliciet een methode wordt vermeld, kan o.m. verwezen worden naar:
- De Franse Norm NFA 05-250/251 (Annexe A);
- De Duitse Norm DIN 50 929 (Deel 3);
```

### flemish-vlarem-ii-1995 p-da3757e6f797170f40884a2f (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 5000 l bedraagt, of minder dan 10.000 l als deze houders bestemd zijn voor de opslag van gevaarlijke vloeistoffen van groep 2.
Het lekdetectiesysteem voor houders beantwoordt aan de overeenkomstige bepalingen van bijlage 5.17.3.
```

### flemish-vlarem-ii-1995 p-423e269bbe29bc276653c710 (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 5000 l, of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden wanneer de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-3b54b1d97a35ba5f336799e0 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-71137739682a5404e5cde1e2 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§2. Alle houders zijn uitgerust met een permanent lekdetectiesysteem. Deze verplichting geldt niet voor houders uit gewapende thermohardende kunststoffen of uit roestvrij staal, die gebouwd zijn voor 1 januari 2025, die gelegen zijn buiten een waterwingebied of een beschermingszone en waarvan het individueel waterinhoudsvermogen minder dan 10.000 l bedraagt.
```

### flemish-vlarem-ii-1995 p-c8eb7cb63a5b359c049016fc (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§3. Vóór de plaatsing van een metalen houder met een individueel waterinhoudsvermogen vanaf 10.000 l, en de leidingen die erbij horen:
1° binnen een waterwingebied of een beschermingszone type I of II, of
2° in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn, wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5.
Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief".
De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van deze paragraaf mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
```

### flemish-vlarem-ii-1995 p-8502942c46fd4781339d9502 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a, lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0b)

```text
§4. Kathodische bescherming:
1° als het resultaat van het onderzoek, vermeld in paragraaf 3, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het onderzoek, vermeld in paragraaf 3, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval dient een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd te worden; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het onderzoek, vermeld in paragraaf 3, "weinig corrosief" is en de houder is adequaat bekleed, is kathodische bescherming niet noodzakelijk.
De kathodische bescherming brengt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt deze potentiaal ten minste -950 mV.
```

### flemish-vlarem-ii-1995 p-2f93e72319af4fe25d235fa4 (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a)

```text
§4. Paragraaf 1 tot en met 3 gelden voor installaties geplaatst na 1 januari 2009.
```

### flemish-vlarem-ii-1995 p-7ab08eeb4a18321553821fce (cited by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a)

```text
ART. 5.17.3.1.7. (vanaf 2015-06-01)
Voor ondergrondse gasreservoirs en gasleidingen gekoppeld aan deze reservoirs, geplaatst na 1 januari 2009, gelden bijkomend de volgende voorschriften:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° de installatie, de bekleding en de uitrusting worden uitgevoerd volgens een code van goede praktijk;
2° bij gevaar voor overstroming of hoge waterstand worden de nodige voorzieningen aangebracht om te beletten dat een reservoir zou worden opgelicht;
3° de vereiste maatregelen worden getroffen om de ondergrondse reservoirs en leidingen maximaal te beschermen tegen mechanische beschadiging;
4° de ondergrondse houders worden met een ten minste 50 cm dikke laag grond of een ander aangepast inert materiaal bedekt. Voor LPG-houders met een maximaal inhoudsvermogen van 5.000 l volstaat een bedekking van 30 cm in plaats van 50 cm, mits de bovenzijde van de houder over de gehele lengte en over voldoende breedte tegen graafwerken wordt beschermd door een oordeelkundig geplaatst kunststofnet.
De ondergrondse metalen reservoirs en leidingen worden voorzien van een bekleding met een totale diëlektrische weerstand van ten minste 10 kV.
Vóór de plaatsing van een metalen houder en de erbij horende leidingen:
a) binnen een waterwingebied of een beschermingszone type I of II,
of
b) in de omgeving van elektrische geleiders waar belangrijke zwerfstromen kunnen aanwezig zijn,
wordt de corrosiviteit van de bodem en van de opvulgrond bepaald en gecategoriseerd door een milieudeskundige in de discipline bodemcorrosie, volgens de werkwijzen, vermeld in bijlage 5.17.5. Hierbij wordt de corrosiviteit van de grond op het diepste punt van de plaats waar de metalen houder komt te liggen, of de opvulgrond, gecategoriseerd als "weinig corrosief", "matig corrosief", "corrosief" of "sterk corrosief". De bepaling van de corrosiviteit mag niet geschieden onder extreme omstandigheden van droogte of bij vorst.
Van bovenvernoemde bepaling van corrosiviteit mag afgezien worden als de corrosiviteit van de bodem en opvulgrond reeds werd bepaald tijdens de laatste vijf jaar of wanneer zonder voorafgaand bodemcorrosiviteitsonderzoek kathodische bescherming wordt aangebracht. Het aanbrengen van deze kathodische bescherming gebeurt onder toezicht van een milieudeskundige in de discipline bodemcorrosie.
Kathodische bescherming:
1° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "corrosief" of "sterk corrosief" is, wordt kathodische bescherming aangebracht;
2° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek, "matig corrosief" is, mag er in eerste instantie voor geopteerd worden geen kathodische bescherming te plaatsen. In dit geval wordt een corrosiemonitoring aan de hand van een permanente of periodieke potentiaalmeting uitgevoerd; bij een potentiaalmeting meer positief dan -500 mV ten opzichte van een Cu/CuSO4 referentie-elektrode, wijzend op mogelijke corrosie of zwerfstromen, wordt kathodische bescherming aangebracht;
3° als het resultaat van het voorafgaand bodemcorrosiviteitsonderzoek "weinig corrosief" is, is kathodische bescherming niet noodzakelijk.
Bij kathodische bescherming wordt het gehele oppervlak van de houder, met inbegrip van de metalen leidingen (indien nodig), op een potentiaal gebracht van -850 mV of een grotere negatieve waarde gemeten ten opzichte van een Cu/CuSO4 referentie-elektrode. In anaërobe gronden bedraagt dit potentiaal ten minste -950 mV.
Bij kathodische bescherming zijn de bovengrondse leidingen geïsoleerd van de ondergrondse leidingen.
5° nadat het reservoir in de uitgraving is geplaatst en alvorens hij wordt bedekt, gaat de milieudeskundige in de discipline bodemcorrosie na of de bekleding van het reservoir nog in goede staat verkeert en of de diëlektrische weerstand ervan voldoende is; indien dit niet het geval is, wordt de oorzaak opgespoord en verholpen, waarna de diëlektrische weerstand opnieuw wordt gemeten; teneinde de bekleding niet te beschadigen, mag bij een controlemeting niet getest worden op een hogere diëlektrische weerstand dan de door de constructeur gewaarborgde diëlektrische weerstand;
```

### flemish-vlarem-ii-1995 p-60e856b825203c2499c1a6ca (context by lk-ebc1cedf-e7dd-44cf-a647-fb0ea7c49b0a)

```text
6° de aanvulling van de uitgraving alsook de eventuele ophoging gebeurt met niet-corrosieve grond met korrelgrootte kleiner dan 2 mm en voor zover noodzakelijk mag een verharding ter bescherming tegen mechanische beschadiging door motorvoertuigen aangebracht worden;
7° de exploitant beschikt over een attest van een milieudeskundige in de discipline bodemcorrosie; het attest vermeldt ten minste:
a) de goedkeuring van de bekleding van het reservoir en van de ondergrondse leidingen, rekening houdend met de bodemgesteldheid;
b) de goedkeuring van de keuze van de kathodische bescherming als deze is vereist;
c) het resultaat van de meting van de diëlektrische weerstand van de bekleding, vermeld in punt 4°;
d) de polarisatiepotentiaal van het te beschermen oppervlak gemeten ten opzichte van de Cu/CuSO4 referentie-elektrode.
De exploitant houdt het attest ter inzage van de milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen en van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-ee43945e5b612f891767ea6d (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.3.2. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-ee22fec544a676d7a90e40a5 (cited by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.4.3. (vanaf 2011-01-01)
Als referentiestandaard voor immissiemetingen als vermeld in artikel 1.3.4.1, gelden de ijkbank van de Vlaamse Milieumaatschappij en de Intergewestelijke Cel voor Leefmilieu (IRCEL).
```

### flemish-vlarem-ii-1995 p-fb4fa37b2befc673f9a2ddcc (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 4.1.9.1.6. (vanaf 2011-01-01)
...
```

### flemish-vlarem-ii-1995 p-c9c642778e009fee8ea7dbda (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 2.10.4.1. (vanaf 2021-01-01)
De Vlaamse Milieumaatschappij stelt voor de verontreinigende stoffen, vermeld in tabel A van bijlage 2.10.G, conform de voorschriften, vermeld in de voormelde tabel, emissie-inventarissen op, en werkt die jaarlijks bij.
De Vlaamse Milieumaatschappij kan voor de verontreinigende stoffen, vermeld in tabel B van bijlage 2.10.G, conform de voorschriften, vermeld in de voormelde tabel, emissie-inventarissen opstellen, en die jaarlijks bijwerken.
De Vlaamse Milieumaatschappij stelt voor de verontreinigende stoffen, vermeld in tabel C van bijlage 2.10.G, conform de voorschriften, vermeld in de voormelde tabel, om de vier jaar ruimtelijk gedesaggregeerde nationale emissie-inventarissen en inventarissen van grote puntbronnen op.
De Vlaamse Milieumaatschappij stelt voor de verontreinigende stoffen, vermeld in tabel C van bijlage 2.10.G, conform de voorschriften, vermeld in de voormelde tabel, om de twee jaar nationale emissieprognoses op die ze actualiseert.
De Vlaamse Milieumaatschappij stelt een informatief inventarisrapport op dat bij de emissie-inventarissen en -prognoses, vermeld in het eerste tot en met het vierde lid, wordt gevoegd, conform de voorschriften, vermeld in tabel D van bijlage 2.10.G.
Als het Vlaamse Gewest gebruikmaakt van een vorm van flexibiliteit als vermeld in afdeling 2.10.2, neemt de Vlaamse Milieumaatschappij in het informatieve inventarisrapport voor het desbetreffende jaar de informatie op die aantoont dat het gebruik van die vorm van flexibiliteit aan de toepasselijke voorwaarden voldoet.
```

### flemish-vlarem-ii-1995 p-7646939b05d6272458b94219 (cited by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.4.1. (vanaf 2021-06-24)
De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht, wordt erkend voor het uitbouwen en exploiteren van meetnetten voor het meten van de verontreiniging van de omgevingslucht en het bewaken van de luchtkwaliteit als vermeld in artikel 2.2.6 en 10.2.4 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Hierbij gaat het om het exploiteren en het meten van de verontreiniging van de omgevingslucht in het kader van de volgende meetnetten:
1° telemetrisch meetnet lucht, voor de voortgangsbewaking van de algemene luchtkwaliteit voor luchtverontreinigende stoffen, inzonderheid: SO2, NO, NO2, O3, CO, CO2, BTEX, VOS, bemonstering en gravimetrische bepaling van stofdeeltjes, de continue meting van stofdeeltjes met specifieke grootte-karakteristiek;
2° lokale meetnetten in gebieden met acute lokale problemen van luchtverontreiniging, inzonderheid: SO2, H2S, organi-sche zwavelverbindingen, NO, NO2, O3, CO, CO2, BTEX, VOS, bemonstering en analyse zwarte rook volgens de OESO-methode, bemonstering en gravimetrische bepaling van stofdeeltjes, de continue meting van stofdeeltjes met specifieke grootte-karakteristiek;
3° mobiele metingen van luchtverontreiniging voor luchtverontreinigende stoffen, inzonderheid: SO2, H2S, organische zwavelverbindingen, NO, NO2, O3, CO, CO2, BTEX, VOS, totaal koolwaterstoffen en totaal stofgehalte;
4° meetnet voor zware metalen in zwevend stof, inzonderheid: As, Cd, Cu, Ni, Pb, Sb en Zn;
5° meetnet voor zware metalen in neervallend stof, inzonderheid: As, Cd, Cu, Ni, Pb en Zn;
6° depositienet verzuring voor de bepaling van anorganische stoffen in de omgevingslucht, in droge, natte en totale depositie, inzonderheid: ammoniak, ammonium, calcium, chloriden, fluoriden, kalium, magnesium, natrium en sulfaten;
7° meetnetten voor de bepaling van organische stoffen in de omgevingslucht, in droge, natte en totale depositie, inzonderheid: PAK's, nitro-aromatische koolwaterstoffen, VOS, en ZVOS;
```

### flemish-vlarem-ii-1995 p-9e8daba4a704169deaeb5b19 (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
ART. 1.3.4.2. (vanaf 2021-06-24)
De entiteit van de Vlaamse Milieumaatschappij die bevoegd is voor lucht:
1° maakt jaarlijks een verslag op over de geleverde prestaties en de interne kwaliteitszorg, en stuurt dit aan de afdeling, bevoegd voor erkenningen;
2° neemt deel, rechtstreeks of via de Intergewestelijke Cel voor Leefmilieu (IRCEL), aan de door het referentie-laboratorium van de EU georganiseerde externe kwaliteitscontroles inzake meetnetten voor de luchtkwaliteit; de resultaten van deze activiteiten worden opgenomen in het jaarverslag, bedoeld in 1°.
```

### flemish-vlarem-ii-1995 p-bbb08928fcf6f73ba107f87d (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
1.2.2ter.2. (23/02/2017 - ...)
1.2.2ter.3.
1.2.2ter.3. (23/02/2017 - ...)
1.2.2ter.4.
1.2.2ter.4. (23/02/2017 - ...)
1.2.2ter.5.
1.2.2ter.5. (23/02/2017 - ...)
1.2.2ter.6.
1.2.2ter.6. (23/02/2017 - ...)
1.2.2ter.7.
1.2.2ter.7. (23/02/2017 - ...)
Afdeling 1.2.3. [Afwijkingen tijdens een civiele noodsituatie met betrekking tot de volksgezondheid (ing. BVR 3 april 2020, art. 1, I: 3 april 2020)]art. ]
1.2.3.1.
1.2.3.1. (03/04/2020 - ...)
Afdeling 1.2.3bis Afwijkingen tijdens een crisis als gevolg van buitengewone omstandigheden die leiden tot ernstige verstoring van of een tekort aan de energievoorziening, hulpbronnen, materialen of benodigdheden
1.2.3bis.1.
1.2.3bis.1. (03/11/2026 - ...)
Afdeling 1.2.4. [... (opgeh. BVR 27 november 2015, art. 172, I: 23 februari 2017)]
1.2.4.1.
1.2.4.1. (23/02/2017 - ...)
```

### flemish-vlarem-ii-1995 p-6fdffee3acd140b4d9c426fa (cited by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
HOOFDSTUK 1.3. ERKENDE MILIEUDESKUNDIGEN
Afdeling 1.3.1. Algemene bepalingen
1.3.1.1.
1.3.1.1. (01/04/2019 - ...)
Afdeling 1.3.2. Erkenningsvoorwaarden en -procedure
1.3.2.1.
1.3.2.1. (01/01/2011 - ...)
1.3.2.2.
1.3.2.2. (01/01/2011 - ...)
1.3.2.3.
1.3.2.3. (01/01/2011 - ...)
Afdeling 1.3.3. Verplichtingen van de erkende milieudeskundige
1.3.3.1.
1.3.3.1. (01/01/2011 - ...)
1.3.3.2.
1.3.3.2. (01/01/2011 - ...)
[Afdeling 1.3.4. Overheidslaboratoria]
1.3.4.1.
1.3.4.1. (24/06/2021 - ...)
1.3.4.2.
```

### flemish-vlarem-ii-1995 p-b63636a7e3521f097207a234 (context by lk-ee22fec5-44a6-46d7-a90e-40a5c9e62d19)

```text
1.3.4.2. (24/06/2021 - ...)
1.3.4.3.
1.3.4.3. (01/01/2011 - ...)
[HOOFDSTUK 1.4. EVALUATIES (ing. BVR 27 november 2016, art. 173, I: 1 januari 2018)]
[Afdeling 1.4.1. Algemene evaluaties van GPBV-installaties (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.1.1.
1.4.1.1. (03/11/2026 - ...)
[Afdeling 1.4.2. Gerichte evaluaties (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.2.1.
1.4.2.1. (01/01/2018 - ...)
[Afdeling 1.4.3. Meerjarenprogramma voor evaluaties van GPBV-installaties (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
[Onderafdeling 1.4.3.1. Vaststellen van het meerjarenprogramma (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.3.1.1.
1.4.3.1.1. (26/11/2022 - ...)
[Onderafdeling 1.4.3.2. Bekendmaking van het meerjarenprogramma (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.3.2.1.
1.4.3.2.1. (01/01/2018 - ...)
[Onderafdeling 1.4.3.3. Rapportage over de uitvoering van het meerjarenprogramma (ing. BVR 27 november 2015, art. 173, I: 1 januari 2018)]
1.4.3.3.1.
1.4.3.3.1. (01/01/2018 - ...)
```

