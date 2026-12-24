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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-12c0618a-796c-41e1-ab13-be9ff7674e12

- inputSha256: `a0bfdda5f6735c83abc85cbec6379828dffa3bfcd6f27a088615946305290b5f`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12c0618a-796c-41e1-ab13-be9ff7674e12","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 16: pregnant women and breastfeeding mothers must have the opportunity to lie down and rest under suitable conditions","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"Zwangere vrouwen en zogende moeders moeten de gelegenheid hebben om onder passende omstandigheden"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"te gaan liggen om uit te rusten."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give pregnant women and breastfeeding mothers the opportunity to lie down and rest under suitable conditions.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","The passage states no further trigger or place for item 16; the Codex rules on maternity protection were not read.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1

- inputSha256: `f0ed2e3d5404c1145086e1a47ae9f8e679b85eef5bd0744bc8f5a391a65078af`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 15 a to c and e: where safety or health requires it, in particular because of the nature of the work, the number of workers or the remoteness of the site, workers have easily reachable rest rooms and/or accommodation with enough tables and chairs, otherwise other facilities for breaks, and measures protect non-smokers in them","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"rokers te beschermen tegen de door tabaksrook veroorzaakte overlast."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give workers easily reachable rest rooms and/or accommodation, large enough and equipped with enough tables and chairs with backrests for the number of workers, and take measures in them to protect non-smokers from tobacco smoke.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies where the safety or health of workers requires it, in particular (met name) because of the nature of the work, the number of workers or the remoteness of the site (15 a); the stated reasons are examples, not a closed list.","evidenceIds":["e7","e8"]},{"text":"Where such rooms are absent, workers must have other facilities where they can stay during work breaks (15 c).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3932c7a5-d9c7-4c44-833d-94abe386af3b

- inputSha256: `3a64c540ea43cb8fbe14df0755d54b27bc37be98af24afc3427f8020772268ec`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (cited), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (cited), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-8056ac40b95752eb359bcd1d (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3932c7a5-d9c7-4c44-833d-94abe386af3b","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 a: where workers must wear special work clothing and cannot reasonably be asked to change elsewhere they have suitable changing rooms (accessible, spacious, with seats, equipped to dry and lock away clothes, separate or separately used by men and women); otherwise each worker has a lockable place for own clothes and belongings","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 2°. De kleedruimten dienen groot genoeg te zijn en zodanig te zijn uitgerust dat de werknemers eventueel"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"slot en grendel kunnen opbergen."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 3°. Er dienen aparte kleedruimten voor mannen en vrouwen te worden ingericht of die ruimten dienen"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"14. a. 1°. Indien de werknemers speciale werkkleding moeten dragen en hun uit gezondheids- of"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"betamelijkheidsoverwegingen niet kan worden verzocht zich in een andere ruimte om te kleden, dienen er voor"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"hen geschikte kleedruimten beschikbaar gesteld te worden."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"De kleedruimten dienen gemakkelijk toegankelijk, ruim genoeg en van zitplaatsen voorzien te zijn."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"Indien de omstandigheden zulks vereisen (gevaarlijke stoffen, vocht en vuil) dienen werkkleding en eigen kleding"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 4°. Wanneer er geen kleedkamers in de zin van punt 14, a, 1°, eerste alinea, nodig zijn, dient elke"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"werknemer te kunnen beschikken over een ruimte waar hij zijn eigen kleding en persoonlijke eigendommen"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Provide suitable changing rooms, equipped so workers can dry their work clothes and own clothes and lock away their own clothes and belongings, with separate rooms for men and women or separate use.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Applies if workers must wear special work clothing and, for health or decency reasons, cannot be asked to change in another room (14 a 1°); the rooms must be easily accessible, large enough and have seats.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Where circumstances require it (hazardous substances, damp, dirt), work clothes and own clothes and belongings must be kept separately (14 a 2°).","evidenceIds":["e9"]},{"text":"Where no changing rooms are needed under 14 a 1°, each worker must have a place to keep own clothes and personal belongings under lock (14 a 4°).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed

- inputSha256: `8a1b10f7b70b153b88605aa4dad07056b8d01dfbd67dd2cb0bea9afc354ac971`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (cited), royal-decree-2001-01-25/p-01f5bedfc59dda7a7a2c1483 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 b: workers must be able to have enough drinking water, and where appropriate another suitable non-alcoholic drink, on the site, in the various rooms and near the workplace","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Ensure workers can have enough drinking water, and where appropriate another suitable non-alcoholic drink, on the site, in the various rooms and near the workplace.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6414e384-75f4-46dc-bf49-b9036741f44e

- inputSha256: `de2d7a424ab0ee3b629f4bb11eb704fac63751f3c0a3e48170e10494da3504c4`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6414e384-75f4-46dc-bf49-b9036741f44e","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 17: in the layout of workplaces, where applicable, account must be taken of disabled workers, in particular for doors, routes, stairs, showers, washbasins, toilets and workplaces they use or work at","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"Bij de inrichting van werkplaatsen dient, in voorkomend geval, rekening te worden gehouden met gehandicapte"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"Dit geldt met name voor deuren, verkeersroutes, trappen, douches, wastafels, toiletten en werkplekken die"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Take account of disabled workers in the layout of workplaces, in particular for doors, traffic routes, stairs, showers, washbasins, toilets and the workplaces they use and where they work directly.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies where applicable (in voorkomend geval), that is, where disabled workers are concerned.","evidenceIds":["e2"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","The passage does not say how account is to be taken; no specific measure is stated.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-92450aa4-8507-4947-b844-562054873c27

- inputSha256: `a7440dd869a92c0d94d7bbfccacdb4396c5aead0813fff0e60df428567b28ce6`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92450aa4-8507-4947-b844-562054873c27","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 c: workers can use, near their workplace, special rooms with enough toilets and washbasins, separate for men and women or separately used","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Provide, near the workplace, special rooms with enough toilets and washbasins, with separate toilets for men and women or separate use.","evidenceIds":["e2","e3","e4"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Item 14 c has no stated trigger other than proximity to the workplace; the text lists rest rooms, changing rooms and shower or washing rooms in the same sentence, which are the subject of other records.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bf478044-7b14-4bab-8cff-9b3541f0a269

- inputSha256: `d01a88a97065bebdfc2ac507811e077e4b33aeddfba8e8ebbe858fb6cbe134ec`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf478044-7b14-4bab-8cff-9b3541f0a269","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 a: the surroundings and perimeter of the site must be marked and surrounded by barriers so that they are clearly visible and recognisable as such","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"afzettingen, zodat zij duidelijk zichtbaar en als zodanig herkenbaar zijn."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Mark the surroundings and perimeter of the construction site and surround them with barriers so that they are clearly visible and recognisable as such.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0

- inputSha256: `8f27909e9cfe16a414464f05353558c553f1b88086d307f8655a23133490f155`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 15 d: fixed accommodation includes enough sanitary facilities, a dining room and a recreation room, unless used only exceptionally, and is equipped with beds, cupboards, tables and chairs with backrests, taking account of the number of workers and of workers of both sexes","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"15. d. Vaste onderkomens moeten voldoende sanitaire voorzieningen, een eetruimte en een"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"ontspanningsruimte omvatten, behalve indien zij slechts bij uitzondering worden gebruikt."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"Zij moeten uitgerust zijn met bedden, kasten, tafels en stoelen met rugleuning met inachtneming van het aantal"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"werknemers, en bij de verdeling moet rekening worden gehouden met de eventuele aanwezigheid van"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Equip fixed accommodation with enough sanitary facilities, a dining room and a recreation room, and with beds, cupboards, tables and chairs with backrests for the number of workers, taking into account the possible presence of workers of both sexes in the allocation.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Applies to fixed accommodation (vaste onderkomens); the sanitary, dining and recreation facilities are not required if the accommodation is used only exceptionally.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Whether and when accommodation is a fixed accommodation is not defined in the passage; unknown.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d9ff6e24-f63a-4850-932c-370ca3669a23

- inputSha256: `3514c7f7df490d6cb5543cf2c09c766ff1d64693f7c2abdf6a2ec35c9cc9a346`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (cited), royal-decree-2001-01-25/p-01f5bedfc59dda7a7a2c1483 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9ff6e24-f63a-4850-932c-370ca3669a23","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 c: workers must have facilities to eat their meals under satisfactory conditions and, where necessary, facilities to prepare them under satisfactory conditions","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"- over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen nuttigen;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"- zo nodig over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give workers facilities to eat their meals under satisfactory conditions and, where necessary, facilities to prepare their meals under satisfactory conditions.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The facilities for preparing meals are required only where necessary (zo nodig).","evidenceIds":["e3"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-efb7fc26-3823-407e-8222-68619dcf73b5

- inputSha256: `84feee3fdbc65e11837fa0b203f7a4e9d50c14fb521db38831f3c401732e8262`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (cited), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efb7fc26-3823-407e-8222-68619dcf73b5","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 b: showers where the nature of the work or care for health requires them (enough, large enough, with hot and cold running water, separate or separately used by men and women), otherwise enough washbasins with running water (warm where needed) near the workplaces and changing rooms","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"voldoende geschikte douches ter beschikking van de werknemers te worden gesteld."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. b. 2° De doucheruimten dienen groot genoeg te zijn om elke werknemer in staat te stellen zonder"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"De douchecellen dienen van warm en koud stromend water te zijn voorzien."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"Voor mannen en vrouwen dienen aparte doucheruimten te worden ingericht of de doucheruimten dienen"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. b. 1° Wanneer de aard van het werk of de zorg voor de gezondheid dat noodzakelijk maakt, dienen er"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"onderling met elkaar in verbinding te staan."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Make enough suitable showers available to workers, large enough for each worker to wash unhindered under hygienic conditions and supplied with hot and cold running water, with separate shower rooms for men and women or separate use.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Applies where the nature of the work or care for health makes showers necessary (14 b 1°).","evidenceIds":["e6"]},{"text":"Where no showers are necessary under 14 b 1°, enough suitable washbasins with running (where needed warm) water must be placed near the workplaces and changing rooms, separate for men and women or separately used where decency requires (14 b 3°).","evidenceIds":["e7","e8","e9"]},{"text":"Where shower or washing rooms and changing rooms are separate, they must be connected to each other (14 b 4°).","evidenceIds":["e10","e11"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8

- inputSha256: `8697371a530a2057a1bdfada42fc76bf968b6c4d76cb93d70e46fabf384fca2a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-8056ac40b95752eb359bcd1d (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (cited), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 13: the employer ensures qualified first-aid staff are present at all times and measures exist to transport injured or suddenly ill workers; first-aid rooms where the size of the site or the nature of the works requires, first-aid material where working conditions require, and the address and phone number of the local first-aid post clearly shown","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. a. De werkgever dient ervoor te zorgen dat er op elk moment gekwalificeerd personeel aanwezig is om"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Er dienen maatregelen te worden getroffen om werknemers die betrokken zijn bij een ongeval of die plotseling"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. b. Wanneer de omvang van de bouwplaats of de aard van de werkzaamheden dat noodzakelijk maakt,"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"dienen een of meer ruimten beschikbaar te zijn voor het verlenen van eerste hulp."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. c. De voor het verlenen van eerste hulp bestemde ruimten dienen te worden voorzien van de uitrusting en"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"de materialen die voor deze hulp absoluut noodzakelijk zijn en dienen gemakkelijk met brancards toegankelijk te"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Zij moeten worden gemarkeerd overeenkomstig de bepalingen betreffende de veiligheids- en"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. d. Ook op alle plaatsen waar de arbeidsomstandigheden dat vereisen dient materiaal voor eerste hulp"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Dit materiaal dient te zijn voorzien van een passende markering en dient gemakkelijk bereikbaar te zijn."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Het adres en het telefoonnummer van de plaatselijke eerste hulppost moeten duidelijk zichtbaar zijn"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"The employer (item 13 a names the employer); contractors apply annex III through art. 50.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure qualified personnel are present at all times to give first aid and that measures are taken to transport workers involved in an accident or suddenly taken ill for medical care.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Where the size of the site or the nature of the works requires it, one or more rooms for first aid must be available (13 b); such rooms are equipped with what is absolutely necessary for first aid, easily accessible with stretchers and marked as safety and health signs (13 c).","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"On all places where working conditions require it, first-aid material must be present, suitably marked and easily reachable (13 d).","evidenceIds":["e9","e10"]},{"text":"The address and telephone number of the local first-aid post must be clearly displayed (13 d).","evidenceIds":["e11"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e2"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","For Flie: the address and telephone number of the nearest first-aid post could be an optional site field shown on the site detail, off by default on worker screens; who is a trained first-aider could be a qualification record. These are physical site conditions; Flie must not present a completed checklist as compliance.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0701aa37-7621-499d-ac87-b74a2fa0608f

- inputSha256: `a81a79489e90eaf6d9fcfeb18ac821f480ceeaf15b327077cffe89eea0fb5609`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (cited), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0701aa37-7621-499d-ac87-b74a2fa0608f","kind":"obligation","title":"Royal decree of 27 December 2007, article 23, last paragraph: RSZ may ask for information or documents showing the 30bis/30ter, § 4 withholding was applied correctly","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"moet blijken dat het bepaalde in [1 de voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 correct werd toegepast."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-043dc82d3e2cb88de31fdf2c","quote":"<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"The National Social Security Office (RSZ).","evidenceIds":["e1"]},"action":{"text":"May, where appropriate, ask for additional information or for documents showing that articles 30bis, § 4, and 30ter, § 4, of the Act of 27 June 1969 (withholding on payments to a contractor or subcontractor) were applied correctly.","evidenceIds":["e1","e2"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026 (Justel copy dated 18-02-2026). Only the Dutch text was read; the authentic Gazette publications of the amending decrees and the French text were not checked; current applicability after 12 February 2026 unverified.","The text gives RSZ a power ('kan'); it does not name the addressee, a deadline, a retention period or the consequence of not answering. Kind 'obligation' is used for want of a 'power' kind. That a company should therefore keep invoices, certificates and payment proofs is an inference, not stated here.","The reference to article 30ter, § 4, comes from royal decree 2013-07-17/22 (in force 1 September 2013). The payment rule of the same article is in lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56, which mentions this paragraph only in a limitation.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): SUPERSEDES edge added to lk-49633d77-569c-4937-a61a-472a4634161d (art. 23 as first published, applied until 31 August 2013). Claims unchanged; the earlier formal review bound only the previous digest and is re-recorded after review."],"relationships":[{"type":"SUPERSEDES","target":"lk-49633d77-569c-4937-a61a-472a4634161d","evidenceIds":["e1","e2"],"note":"States the current last paragraph of art. 23 (RSZ may ask for further information or documents), extended to art. 30ter, § 4, by the royal decree of 17 July 2013 (in force 1 September 2013); the 2007 wording was a condition of lk-49633d77-569c-4937-a61a-472a4634161d. Claims of this record unchanged; only the relationship is added."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 23. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56

- inputSha256: `e344e2610bd697e31e811586b8ae7f98ce040a1017618171ba22581dc1c909cc`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (cited), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56","kind":"obligation","title":"Royal decree of 27 December 2007, article 23: paying social security withholdings (30bis/30ter, § 4) to the NSSO","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"1969 ingehouden sommen moeten, gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer,"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"overschrijvingsformulier moeten, naast de naam, het ondernemingsnummer en in voorkomend geval het adres\nvan de aannemer of onderaannemer ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de\ndatum, [1 de referentie]1 en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur worden"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"Het in [1 de artikelen 30bis, § 4, zesde lid, en 30ter, § 4, zesde lid,]1, bedoelde attest is geldig gedurende twintig\ndagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"eerste lid bedoelde storting, aan de Rijksdienst alle nodige inlichtingen voor de aanrekening van die storting, en"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"Wanneer de storting wordt gedaan door een kredietinstelling of een andere derde moet bovendien melding\nworden gemaakt van de naam en het adres van de persoon die gehouden is de storting te doen"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-043dc82d3e2cb88de31fdf2c","quote":"<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"Principal, contractor or subcontractor that withheld sums under articles 30bis, § 4, or 30ter, § 4, of the Act of 27 June 1969.","evidenceIds":["e1","e4"]},"action":{"text":"Pays the withheld sums to the State account of the National Social Security Office, stating on the transfer the (sub)contractor's name, enterprise number and where applicable address, the words 'Art. 30bis' or '30ter' as the case may be, and the invoice date, reference and amount excluding VAT; where applicable sends the NSSO all information needed to allocate the payment.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Where a credit institution or other third party makes the payment, the name and address (and where applicable enterprise number) of the person obliged to pay must also be stated.","evidenceIds":["e5"]}],"timing":[{"text":"Simultaneously with the payment to the contractor or subcontractor; the 30bis/30ter, § 4, sixth paragraph, certificate is valid for twenty days after issue by the NSSO.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Certificate validity: twenty days after issue.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","The 'State account' wording results from an amendment by royal decree 2026-02-04/02 recorded with entry into force on 15 December 2025; the account details and the NSSO's prescribed electronic channel are not in this text.","The withholding percentages and thresholds themselves are in articles 30bis and 30ter of the Act of 27 June 1969, not in this decree; the NSSO may ask for further information or documents (article 23, last paragraph). Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 4 (p-07a31f6a647d23be01194a45, Justel text updated to 02.07.2026) sets 35 percent of the amount owed excluding VAT, limited to the debts, a certificate route from invoices of 7,143 euro (an amount the King may adjust) and leaves the certificate validity to the King, which art. 23, second paragraph, of this decree fixes at twenty days. Arts. 24 and 25 of this decree (p-a54ee50b6b3feac572865b74, p-c239040729e2b95b2c9be4ce) have the NSSO allocate the payment within ten working days and refund unused amounts on request within three months. Current force not certified.","Cross-check 2026-12-09 (RSZ notice and web page, not law; rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5): the account and channel that this decree does not give are in RSZ guidance: account 'Retenue Sociale Inhoudingen', IBAN BE76 6790 0001 9295, BIC GEBABEBB, paid at the same moment as the invoice with the structured communication produced by CheckInhoudingsplicht or the BillRetainment 'paymentPreparations' operation. RSZ practice thus replaces the free-text mentions of art. 23 ('Art. 30bis', invoice date, reference and amount) by a structured communication tied to a prepared payment; no archived text amends art. 23 to say so.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): SUPERSEDES edge added to lk-49633d77-569c-4937-a61a-472a4634161d (art. 23 as first published, applied until 31 August 2013). Claims unchanged; the earlier formal review bound only the previous digest and is re-recorded after review."],"relationships":[{"type":"SUPERSEDES","target":"lk-49633d77-569c-4937-a61a-472a4634161d","evidenceIds":["e4","e5"],"note":"Replaces the 2007 third paragraph of art. 23 (separate letter with the signed RSZ form, works identification number, stage of works and invoice copy, lk-49633d77-569c-4937-a61a-472a4634161d) with the current third paragraph (all information needed to allocate the payment), replaced by the royal decree of 17 July 2013, art. 4, in force 1 September 2013; the third-party payer paragraph continues. Claims of this record unchanged; only the relationship is added."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 23. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9f9b860f-684f-4c3c-a814-8a698180cfdf

- inputSha256: `a1111efa83442a250a30d7907b1401703bfafb85d62d0588666ae2dd0c8684fc`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (context), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (cited), royal-decree-2007-12-27/p-c239040729e2b95b2c9be4ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f9b860f-684f-4c3c-a814-8a698180cfdf","kind":"deadline","title":"Royal decree of 27 December 2007, article 24: RSZ allocates a paid social withholding (30bis/30ter, § 4) to the (sub)contractor's debts within ten working days","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan van de gestorte inhouding"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"Die aanrekening geschiedt op de schulden tot en met\nhet kwartaal dat voorafgaat aan dat waarin de bedragen worden gestort."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"binnen de tien werkdagen volgend op de ontvangst door de"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"uitgevoerd en aan de betrokken aannemer of\nonderaannemer medegedeeld."},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"De aanrekening aan iedere aannemer of onderaannemer wordt geboekt op de datum waarop [2 de\nStaatsrekening]2 van de Rijksdienst gecrediteerd is."},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"op basis van de inlichtingen verstrekt door de opdrachtgever,\naannemer of onderaannemer overeenkomstig artikel 23."},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-a54ee50b6b3feac572865b74","quote":"<KB 2026-02-04/02, art. 4, 012; Inwerkingtreding : 15-12-2025>"}],"actor":{"text":"The National Social Security Office (RSZ).","evidenceIds":["e1"]},"action":{"text":"Allocates the withholding paid under articles 30bis, § 4, and 30ter, § 4, of the Act of 27 June 1969 to the debts of the contractor or subcontractor concerned, up to and including the quarter before the quarter in which the amounts are paid, and informs that contractor or subcontractor of the allocation.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The allocation is based on the information that the principal, contractor or subcontractor supplied under article 23.","evidenceIds":["e6"]}],"timing":[{"text":"Within ten working days after RSZ receives the information referred to in article 23, third paragraph.","evidenceIds":["e3","e4"]},{"text":"The allocation to each contractor or subcontractor is booked on the date RSZ's State account is credited.","evidenceIds":["e5"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026 (Justel copy dated 18-02-2026). Only the Dutch text was read; the authentic Gazette publications of the amending decrees and the French text were not checked; current applicability after 12 February 2026 unverified.","The ten-working-day term runs from receipt of the article 23, third-paragraph information (wording from royal decree 2013-07-17/22, in force 1 September 2013); 'Staatsrekening' replaces the earlier account wording under royal decree 2026-02-04/02, recorded in force 15 December 2025 (footnotes in the same passage). The text does not say what happens if RSZ misses the term.","For Flie this is RSZ's own processing; a payer's duty to send the allocation information is in article 23 (lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56). The RSVZ counterpart for the self-employed withholding is royal-decree-2024-07-17 (lk-c0967449). Whether RSZ guidance describes allocation differently was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 24. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-43246147-c5d2-4f78-bd91-ed50c6db27ca

- inputSha256: `74f0d5013d5fcba36f3baddde2416890fb07a08b320583ba4938a5e3d8333dbd`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-c239040729e2b95b2c9be4ce (context), royal-decree-2007-12-27/p-367d1b5ba568b7eb4d93d588 (cited), royal-decree-2007-12-27/p-08b87a9e9be09a817c70876d (context), royal-decree-2007-12-27/p-a6ed944058d8be9e80fc7d9b (context), royal-decree-2007-12-27/p-0daa2fb36853f22c49081309 (cited), royal-decree-2007-12-27/p-9c6eb27dab8ed6bcdf683428 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43246147-c5d2-4f78-bd91-ed50c6db27ca","kind":"obligation","title":"Royal decree of 27 December 2007, article 25, § 2: RSZ informs the requester when the paid withholding was used for social security debts","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-367d1b5ba568b7eb4d93d588","quote":"Wanneer overeenkomstig artikel 24 het gestorte bedrag geheel of gedeeltelijk wordt aangewend tot"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-367d1b5ba568b7eb4d93d588","quote":"geeft de Rijksdienst binnen de in § 1 vastgestelde\ntermijn daarvan kennis aan de aanvrager en verstrekt hem bovendien alle gegevens omtrent de aangezuiverde\nschulden."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-0daa2fb36853f22c49081309","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008"}],"actor":{"text":"The National Social Security Office (RSZ).","evidenceIds":["e2"]},"action":{"text":"Notifies the person who requested the refund and gives it all details of the debts that were paid off.","evidenceIds":["e2"]},"conditions":[{"text":"The paid withholding was wholly or partly used, under article 24, to pay social security contribution debts.","evidenceIds":["e1"]}],"timing":[{"text":"Within the term set in article 25, § 1 (at the latest three months, with the start-of-term limits stated there).","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026 (Justel copy dated 18-02-2026). Only the Dutch text was read; the authentic Gazette publications of the amending decrees and the French text were not checked; current applicability after 12 February 2026 unverified.","Unchanged since 2007 according to the consolidated text (no amendment footnote). The form of the notice is not stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e3"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 25."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a

- inputSha256: `151cdb820e06303f7c2138c3e2ecaf2c551347c3c43d26ce10693767c82b360e`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (context), royal-decree-2007-12-27/p-c239040729e2b95b2c9be4ce (cited), royal-decree-2007-12-27/p-367d1b5ba568b7eb4d93d588 (context), royal-decree-2007-12-27/p-a6ed944058d8be9e80fc7d9b (context), royal-decree-2007-12-27/p-0daa2fb36853f22c49081309 (cited), royal-decree-2007-12-27/p-9c6eb27dab8ed6bcdf683428 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a","kind":"deadline","title":"Royal decree of 27 December 2007, article 25, § 1: RSZ refunds an unallocated social withholding on request within three months, with start-of-term limits","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-c239040729e2b95b2c9be4ce","quote":"In de mate dat het gestorte bedrag niet wordt aangewend voor de aanzuivering van de"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-c239040729e2b95b2c9be4ce","quote":"wordt het op zijn aanvraag door de Rijksdienst voor Sociale Zekerheid ten"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-c239040729e2b95b2c9be4ce","quote":"uiterlijk binnen een termijn van drie maanden terugbetaald. Deze termijn vangt aan op het einde\nvan het kwartaal tijdens hetwelk de aanvraag tot terugbetaling bij de Rijksdienst toekomt."},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-c239040729e2b95b2c9be4ce","quote":"Deze termijn kan evenwel niet aanvangen vóór de eerste dag van de maand volgend op de datum waarop de\nRijksdienst in het bezit werd gesteld van alle gegevens betreffende de door de aannemer of onderaannemer\ntewerkgestelde werknemers en hun prestaties"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-c239040729e2b95b2c9be4ce","quote":"volgend op de dag waarop een\nrechterlijke uitspraak nopens een geschil omtrent de door de aannemer of onderaannemer aan de Rijksdienst\nverschuldigde bijdragen kracht van gewijsde gekregen heeft."},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-c239040729e2b95b2c9be4ce","quote":"Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek loopt, een strafprocedure\nwerd ingezet (pro justitia), of een inspectieonderzoek naar bijkomende aangiften lopend is."},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-c239040729e2b95b2c9be4ce","quote":"gerechtskosten, bijdragen, bijdrageopslagen, vaste vergoedingen, verwijlintresten en buitenlandse\nschuldvorderingen inzake sociale zekerheidsbijdragen"},{"id":"e8","sourceId":"royal-decree-2007-12-27","passageId":"p-0daa2fb36853f22c49081309","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008"}],"actor":{"text":"The National Social Security Office (RSZ), at the request of the contractor or subcontractor in whose name the withholding was allocated.","evidenceIds":["e2"]},"action":{"text":"Refunds the paid withholding to the extent it is not used to pay that contractor's or subcontractor's legal costs, contributions, contribution surcharges, fixed indemnities, late-payment interest and foreign social security contribution claims.","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"Only on the contractor's or subcontractor's request, and only for the part not used to pay the listed debts.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"The term cannot start while a judicial investigation is running, criminal proceedings (pro justitia) have been started, or an inspection into additional declarations is ongoing.","evidenceIds":["e6"]}],"timing":[{"text":"As soon as possible and at the latest within three months, counted from the end of the quarter in which the refund request reaches RSZ.","evidenceIds":["e3"]},{"text":"The term cannot start before the first day of the month after RSZ has all data on the workers employed by the contractor or subcontractor and their work, or, where applicable, after the day a court decision on a dispute about the contributions owed became final.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Three months.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026 (Justel copy dated 18-02-2026). Only the Dutch text was read; the authentic Gazette publications of the amending decrees and the French text were not checked; current applicability after 12 February 2026 unverified.","Article 25 carries no amendment footnote in the consolidated text, so it reads as in 2007; it does not name articles 30bis or 30ter itself but follows the allocation of article 24. Whether the refund is requested through an RSZ form or online service is not stated here and was not checked in RSZ guidance.","The RSVZ counterpart (two months) is in royal-decree-2024-07-17 (lk-5605f8f5). Notice of allocated amounts within the same term: article 25, § 2 (separate proposition)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 25."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-03df5a3f-6303-4628-8b26-47e441be332f

- inputSha256: `ce878ffedbf775b8de6a18a3917d7cd5103c7b820514d356df62e03d8615fb97`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), royal-decree-2007-12-27/p-9e18ba031018c4a426eeaef5 (cited), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (cited), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03df5a3f-6303-4628-8b26-47e441be332f","kind":"obligation","title":"Royal decree of 27 December 2007, article 30: electronic notification of works to the NSSO and start/end dates","actor":{"text":"Contractor, or the person assimilated to it, for works or services under article 30bis, § 1, 1°, or 30ter, § 1, 1°, of the Act of 27 June 1969.","evidenceIds":["e1","e2"]},"action":{"text":"Communicates the information required by article 30bis, § 7 (and the implementing decrees of article 6ter of the Welfare at Work Act of 4 August 1996) or article 30ter, § 7, to the NSSO electronically in the form the NSSO prescribes; after receipt the NSSO gives it an identification number.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Article 31 (separate proposition) exempts certain small contracts from article 30bis, § 7.","evidenceIds":["e2"]}],"timing":[{"text":"Defined dates: end of works is when the presence of the contractor and any subcontractors on site is no longer justified because the ordered works are finished, their equipment and workers are no longer justifiably on site and the site is cleaned; a subcontractor's start date is its first physical presence on site to begin performing its contract with the contractor; a subcontractor's end date follows the same test for that subcontractor.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","This decree does not itself set the notification deadline or content. Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 7 (p-d256381376ae461ceb970f84, Justel text updated to 02.07.2026) requires the contractor to give the NSSO the information before starting the works ('alvorens de werken aan te vatten'), to notify further subcontractors in advance and to report the start and end dates; each subcontractor must first inform its contractor in writing; the content is left to the King. Art. 30ter § 7 and the NSSO's declaration-of-works instructions were not checked. Article 30, § 1 as quoted results from amendments in force 1 November 2013 and 1 January 2014.","Cross-check 2026-12-08: rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-85f26ca7ca897d3fea272a0f, p-d18a234b5f012e7a559b194f, p-ac1b0827b605bb2838b9cc1b, p-b6db50a680cb8d09b84670a7, p-d82cab9b44277444b636d4dc) says: the contractor engaged by the principal declares the works electronically through the online service Aangifte van werken before the works start, at least 15 calendar days before for temporary or mobile sites and asbestos removal; subcontractors are added after the declaration is sent, and each sent declaration receives a declaration number; foreign contractors need a Belgian enterprise number to declare; works for a private natural person and subcontractors without staff must also be declared; the end date is provisional acceptance or contract end, and since 1 January 2025 at most one year after the start for continuous works, extendable yearly; subcontractors' intervention dates are for now optional. The 15-day lead time is not in art. 30bis, § 7 as archived and its legal basis was not traced here.","Cross-check 2026-12-08: programme-act-2026 art. 124 (p-6393a50b6bff817441c78085; Title 6, chapter 1, whose art. 129, p-47597634d45b168bbc6e784a, sets commencement by the King and at the latest 1 January 2027) adds to art. 31ter, § 2 of the Welfare at Work Act of 4 August 1996 a 7°: the identification number of the declaration of works under this article 30 must be part of each presence registration on a temporary or mobile site. checkinatwork-amendment-royal-decree-2026-09-16 art. 8 (p-58a882a36626cf89fd8e3060) brings Title 6, chapter 1 of that Act into force on 1 January 2027.","Contradiction: RSZ guidance gives 1 April 2027 as the date from which the online services Catena (chain declaration) and 'Check in and out at work' are used for works in immovable property and ready-mix concrete (rsz-catena-chain-declaration-faq p-1955a1c739da6f80118266e8; also rsz-ciao-who p-ca7a5fa56c2b3d01fc9fceec), whereas checkinatwork-amendment-royal-decree-2026-09-16 art. 8 (p-58a882a36626cf89fd8e3060) sets 1 January 2027 for the registration changes in Title 6, chapter 1 of the Programme Act of 30 May 2026. No archived instrument moving that date to 1 April 2027 was found by searching '1 april 2027'; liantis-checkinatwork-postponement-2026-09-11 (commentary, not law) reports only that RSZ confirmed the postponement. The guidance does not settle the law."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-9e18ba031018c4a426eeaef5","quote":"Art. 30.§ 1. [1 Wanneer de in voornoemd artikel 30bis, § 1, 1°, of artikel 30ter, § 1, 1°, bedoelde werken of\ndiensten moeten worden uitgevoerd, moet de aannemer of diegene die met hem wordt gelijkgesteld de"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-9e18ba031018c4a426eeaef5","quote":"uitvoeringsbesluiten van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers\nbij de uitvoering van hun werk,]2 of bij artikel 30ter, § 7, van voormelde wet van 27 juni 1969 via elektronische\nweg, onder de vorm door de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de voormelde"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-9e18ba031018c4a426eeaef5","quote":"Rijksdienst. Na ontvangst van de inlichtingen deelt de Rijksdienst aan de aannemer of diegene die met hem wordt\ngelijkgesteld een identificatienummer mee.]1"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en\nde eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de\nonderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de\naannemer een aanvang te nemen."},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-35e6632a-8382-4615-93ea-23d3f29f188b

- inputSha256: `df21d61d9ef4bb3da57a36eb7c0c65adf680689d4740a52f0f82ca9becf5470b`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-2810d4244fa75833f90fb5bd (context), royal-decree-2024-07-17/p-b9d6773462014da9695788aa (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (context), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (cited), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-contractors-clients-notice/p-3607327f989652af0f0cda81 (context), rsz-withholding-contractors-clients-notice/p-45b42e3806f7a33108c54560 (cited), rsz-withholding-contractors-clients-notice/p-85f1c8ef13552b5c7be1d1cf (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35e6632a-8382-4615-93ea-23d3f29f188b","kind":"obligation","title":"Data that must accompany a withholding transfer to RSVZ: enterprise number, invoice date, number, amount excluding VAT and an invoice copy","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:"},{"id":"e2","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;"},{"id":"e3","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en"},{"id":"e4","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"- een afschrift van de factuur waarop de inhouding betrekking heeft."},{"id":"e5","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen"},{"id":"e6","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter"},{"id":"e7","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Vermeld deze gestructureerde mededeling bij de betaling van de inhouding"},{"id":"e8","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-45b42e3806f7a33108c54560","quote":"moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,"},{"id":"e9","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"}],"actor":{"text":"The party that must apply the withholding (art. 53bis/2, second paragraph).","evidenceIds":["e1"]},"action":{"text":"Provides RSVZ with the information needed to allocate the transfer: the contractor's or subcontractor's enterprise number, the invoice date, number and amount excluding VAT, and a copy of the invoice.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"RSVZ may, where appropriate, ask for additional information or documents showing that the withholding was applied correctly (third paragraph).","evidenceIds":["e5"]},{"text":"Guidance (RSZ notice, INSTRUCTION; differs from this law text): for the social part, which in the notice includes RSVZ debts, the payer prepares the payment in Check Inhoudingsplicht or BillRetainment and states the structured communication obtained with the payment; the notice does not mention sending invoice data or an invoice copy to RSVZ.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Simultaneously with the transfer of the withheld amount.","evidenceIds":["e1"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Art. 3 of the decree (not cited here) ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, while the Justel header states 1 July 2024; the date from which withholding toward RSVZ applies in practice was not verified (the regulatory register still records the RSVZ start as unfound).","The decree states no channel or format for sending this information. RSZ guidance (`rsz-withholding-contractors-clients-notice`, INSTRUCTION) routes the RSVZ part through RSZ's payment preparation and structured communication (new condition). The OpenAPI description v2.1 (`rsz-withholding-billretainment-rest-openapi-v2`, INSTRUCTION) is archived but its YAML member is not indexed, so it cannot be quoted; read directly, it describes a search for 1 to 200 enterprise identifiers and a payment preparation that takes the orderer, the contractor and invoice data (identifier, date, amount in eurocents) and returns a structured communication with the social withholding percentage. No saved text says that this preparation fulfils art. 53bis/2, and none mentions the invoice copy. RSVZ's own guidance was not checked for the channel.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: RSZ's notice and the (unquoted) BillRetainment OpenAPI v2.1 were read for the channel; they cover invoice number, date and amount through the payment preparation but not the invoice copy, and they send the payment to RSZ's account (register conflict 24). The RSVZ start date (register conflict 4) stays open. Claims from the decree unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1

- inputSha256: `b72b702ca56e1ed932f02e432e07122762cb1a34693a09266881ee1407b4677e`
- dependencyDigests: `{}`
- passages: royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (cited), royal-decree-213-1983/p-a6b99715eb9397849c7d7684 (cited), royal-decree-213-1983/p-ec7a6f5d7af3d6827faa1955 (cited), royal-decree-213-1983/p-c94e7c80b503d64e1dd8b522 (context), royal-decree-213-1983/p-e6a960a2b8d164dbc8397e32 (context), royal-decree-213-1983/p-e6abca1e49b4b060d49b716c (cited), royal-decree-213-1983/p-011b65d5711e77fdf19fa14b (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (context), social-penal-code-2010/p-f4655a331c9706d5497f381e (context), social-penal-code-2010/p-2f3cf7a65a691c3402f999da (cited), social-penal-code-2010/p-23188aa46b3355190fdeb038 (context), social-penal-code-2010/p-cf172df9f62b1f56735e4528 (cited), social-penal-code-2010/p-720647969289972a6c2edd04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1","kind":"prohibition","title":"Royal decree no. 213 arts. 3-4: PC 124 manual workers may not be employed on the rest days fixed under art. 2, second paragraph (literally the 1987-1992 dates; whether later statutory rest days are covered is open), except where Sunday work is allowed by art. 12 of the Labour Act or for customer service at building-materials traders; workers who do work get compensatory rest within six weeks","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen."},{"id":"e2","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;"},{"id":"e3","sourceId":"royal-decree-213-1983","passageId":"p-a6b99715eb9397849c7d7684","quote":"wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen."},{"id":"e4","sourceId":"royal-decree-213-1983","passageId":"p-ec7a6f5d7af3d6827faa1955","quote":"hebben recht op inhaalrust"},{"id":"e5","sourceId":"royal-decree-213-1983","passageId":"p-ec7a6f5d7af3d6827faa1955","quote":"Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht."},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e7","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen."},{"id":"e8","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"Art. 156.Werkverbod op rustdagen"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-2f3cf7a65a691c3402f999da","quote":"een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-cf172df9f62b1f56735e4528","quote":"Inwerkingtreding : 01-07-2011"},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-e6abca1e49b4b060d49b716c","quote":"Inwerkingtreding : 1 januari 1983"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-6db6d9cfe8a30502780155aa","quote":"<W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>"}],"actor":{"text":"Employers under Joint Committee 124 employing manual workers.","evidenceIds":["e1"]},"action":{"text":"May not employ those workers on the rest days fixed under art. 2, second paragraph (see conditions for the scope question).","evidenceIds":["e1"]},"conditions":[{"text":"Workers employed on a rest day under these exceptions are entitled to compensatory rest.","evidenceIds":["e4"]},{"text":"Scope question: art. 3 refers to the days fixed under art. 2, second paragraph (the 1987-1992 dates); the entitlement to six rest days for every year after 2000 was inserted in art. 2 by the Act of 12 August 2000 without a matching change to arts. 3-4. Social Penal Code art. 156 ('Werkverbod op rustdagen') punishes making a worker work 'op een rustdag' in breach of this decree, which presupposes a ban, but penal law is read strictly. Whether the ban covers the post-2000 statutory rest days is not settled by the texts.","evidenceIds":["e1","e7","e8","e9","e10"]}],"exceptions":[{"text":"Work on those days is allowed when Sunday work is permitted by art. 12 of the Labour Act of 16 March 1971, or for workers assigned to customer service at building-materials traders.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The compensatory rest day must be granted within the six weeks following the day worked.","evidenceIds":["e5"]},{"text":"The decree applies from 1 January 1983.","evidenceIds":["e6"]}],"limitations":["Research package rq-ba5168e6d5805142c9a3254040e6bf23. Passages p-a6b99715eb9397849c7d7684 (art. 3) and p-ec7a6f5d7af3d6827faa1955 (art. 4).","Royal decree no. 213 of 26 September 1983 on working time in companies under the Joint Committee for Construction (Belgian Official Gazette 7 October 1983, in force 1 January 1983), archived Justel consolidated Dutch text with updates to 10 January 2022 (title passage p-e6abca1e49b4b060d49b716c). It is legislation (a special-powers royal decree with force of law); no binding-decree question arises. Amendments after 10 January 2022 were not checked.","The archived HTML renders the paragraph and degree signs and some accented letters (for example 'comité') as U+FFFD; quotes avoid those characters.","Arts. 3 and 4 refer only to the dates fixed under art. 2, second paragraph (1987-1992). The Act of 12 August 2000 inserted the post-2000 entitlement (cited by the annual decrees as art. 2, sixth paragraph) without amending arts. 3-4, and the annual decrees of 18 May 2022, 19 December 2025 and 4 October 2026 only fix dates and contain no ban. Social Penal Code art. 156 ('Werkverbod op rustdagen', level 2 sanction; lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5) punishes making a worker work 'op een rustdag' in breach of royal decree no. 213, which presupposes a ban, but penal law is read strictly. Whether the ban covers the post-2000 statutory days is therefore not settled by the texts: an open question for the company's advisor, not a conflict between sources, and no company-set value depends on it. The six conventional rest days have their own express ban in the PC 124 working-time agreements, which state that they apply without prejudice to the rest days of royal decree no. 213: the CAO of 10 February 2022, art. 3 (generally binding by royal decree of 8 January 2023), and the CAO of 2 July 2026, art. 7 (binding status not checked). Their exceptions differ from arts. 3-4 (they add a usual period of intense activity and exclude transport from the customer-service exception) and compensatory rest is due within 7 months in the intense-activity case (art. 4 and art. 8 respectively).","For Flie: planning or check-in on a statutory construction rest day for a PC 124 manual worker could be flagged to the office as possibly prohibited ('may be prohibited: royal decree no. 213 art. 3, Social Penal Code art. 156'), with the two exceptions shown; Flie must not block a worker on this basis.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e11","e12","e13"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 156, Art. 3, Art. 4, Art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0745d4b2-4a64-4082-a7e4-e1139f45080e

- inputSha256: `47c2c710bd4d29d2eeb20a823f90b87741b5a1459bd546d7573a464203b118d0`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-b92b94c3677ea3007097cfe9 (context), rsz-royal-decree-1969/p-8f327d75a41e1d939a376f21 (cited), rsz-royal-decree-1969/p-9a4cf5427c1de6606bdf70f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0745d4b2-4a64-4082-a7e4-e1139f45080e","kind":"financial","title":"RSZ royal decree 1969 art. 34bis: a PC 124 construction employer with no contributions in K-4 and/or K-2 pays an advance of EUR 700 by the 5th of each month from the third manual worker employed at the end of the second-to-last month for whom the art. 34 EUR 450 is not due (the text does not say per worker); one paying percentage advances pays an extra EUR 700 a month per additional manual worker from the third when its manual workforce grows by at least three between K-4 and K","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"die geen bijdragen verschuldigd was voor het kwartaal (K - 4) en/of (K - 2), ertoe gehouden uiterlijk de 5e van iedere maand een voorschot van 700,00 euro te storten, vanaf de derde arbeider die hij tewerkstelt op het einde"},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld."},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"worden deze prioritair toegerekend op de procentuele voorschotten."},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"die ressorteert onder het Paritair Comit"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"(1)<KB 2010-01-22/02, art. 2, 145; Inwerkingtreding : 01-01-2010>"},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan."},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"[2 van de voorlaatste maand en voor dewelke de som van 450 euro]2, bedoeld in artikel 34, tweede lid, niet verschuldigd is."},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"(2)<KB 2013-03-20/06, art. 2, 158; Inwerkingtreding : 01-04-2013>"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-8f327d75a41e1d939a376f21","quote":"<KB 2016-02-22/08, art. 2, 182; Inwerkingtreding : 01-04-2016>"}],"actor":{"text":"Employer under the joint committee for construction (PC 124).","evidenceIds":["e5"]},"action":{"text":"Para. 1: pays an advance of EUR 700 by the 5th of each month, from the third manual worker it employs at the end of the second-to-last month for whom the EUR 450 of art. 34, second paragraph, is not due; the text names one amount ('een voorschot van 700,00 euro') and, unlike para. 2, does not say it is due per worker. Para. 2: on top of its percentage advances, pays a monthly flat-rate advance of EUR 700 per additional manual worker, from the third.","evidenceIds":["e1","e8","e2"]},"conditions":[{"text":"Para. 1: no contributions were due for K-4 and/or K-2; the manual workers counted are those employed at the end of the second-to-last month for whom the EUR 450 of art. 34, second paragraph, is not due.","evidenceIds":["e1","e8"]},{"text":"Para. 2: the employer owes percentage advances under art. 34 and its manual workforce grew by at least three workers between K-4 and K.","evidenceIds":["e2"]}],"exceptions":[{"text":"RSZ calculates and communicates the advances; payments are first applied to percentage advances.","evidenceIds":["e3","e4"]}],"timing":[{"text":"In force since 1 January 2010; the count at the end of the second-to-last month and the EUR 450 qualifier of para. 1 in their current wording since 1 April 2013; the Minister may adapt the amount by 30 June each year, within indexation, for the following year.","evidenceIds":["e6","e9","e7"]}],"quantities":[{"text":"Para. 1: EUR 700 a month from the third manual worker counted (one amount; not stated to be per worker). Para. 2: EUR 700 a month per additional manual worker from the third; growth of at least three workers between K-4 and K.","evidenceIds":["e1","e8","e2"]}],"limitations":["Research package rq-a0a87d75cdea664e33f46f193a070972. Passage p-8f327d75a41e1d939a376f21 is art. 34bis. 'Paritair Comit[e] voor het bouwbedrijf' is quoted only up to the U+FFFD character.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: headcount of manual workers per quarter is visible in Flie, but the advance is calculated by RSZ; context only.","LR5 improvement 2026-12-11: title, action, conditions, timing and quantities corrected: only para. 2 says 'per bijkomende arbeider'; para. 1 says 'een voorschot van 700,00 euro ... vanaf de derde arbeider' and counts the manual workers employed at the end of the second-to-last month for whom the art. 34 EUR 450 is not due. Para. 1 is stated as the text reads; whether RSZ applies it as one amount or per worker was not checked against RSZ instructions, which are not archived (unknown).","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-04-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 34bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-1acbc3dbaac192f185b169d8 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de
Pagina 30 van 37 Copyright Belgisch S taatsblad 18-04-2023
nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)
water te worden geplaatst.
Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te
worden gebruikt, wanneer de betamelijkheid zulks vereist.
14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten
onderling met elkaar in verbinding te staan.
14. c. Toiletten en wasgelegenheid.
De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,
kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels.
Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te
worden gebruikt.
15. Verpozingsruimten en onderkomens.
15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het
werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de
werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens.
15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een
gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning.
15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere
```

### royal-decree-2001-01-25 p-4bf56afcac5089d123a6d1d7 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden.
15. d. Vaste onderkomens moeten voldoende sanitaire voorzieningen, een eetruimte en een
ontspanningsruimte omvatten, behalve indien zij slechts bij uitzondering worden gebruikt.
Zij moeten uitgerust zijn met bedden, kasten, tafels en stoelen met rugleuning met inachtneming van het aantal
werknemers, en bij de verdeling moet rekening worden gehouden met de eventuele aanwezigheid van
werknemers van beide seksen.
15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-
rokers te beschermen tegen de door tabaksrook veroorzaakte overlast.
16. Zwangere vrouwen en zogende moeders.
Zwangere vrouwen en zogende moeders moeten de gelegenheid hebben om onder passende omstandigheden
te gaan liggen om uit te rusten.
17. Gehandicapte werknemers.
Bij de inrichting van werkplaatsen dient, in voorkomend geval, rekening te worden gehouden met gehandicapte
werknemers.
Dit geldt met name voor deuren, verkeersroutes, trappen, douches, wastafels, toiletten en werkplekken die
door gehandicapte werknemers worden gebruikt en werkplekken waar zij rechtstreeks werkzaam zijn.
18. Voorschriften van uiteenlopende aard.
18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door
afzettingen, zodat zij duidelijk zichtbaar en als zodanig herkenbaar zijn.
18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de
```

### royal-decree-2001-01-25 p-6fa04e9e4ef69b239f221ec0 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen
beschikken.
18. c. De werknemers dienen :
- over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen nuttigen;
- zo nodig over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen
bereiden.
Art. 2N3. Deel B. - Specifieke minimumvoorschriften voor de werkplekken op bouwplaatsen.
Inleidende opmerking.
Indien specifieke omstandigheden zulks vereisen, moet de indeling van de minimumvoorschriften in twee
afdelingen, zoals hierna is gedaan, niet bindend worden geacht.
Afdeling I. - Werkplekken in ruimten op de bouwplaatsen.
1. Stabiliteit en stevigheid.
De ruimten moeten een constructie en een stabiliteit bezitten die aangepast zijn aan de aard van het gebruik dat
ervan wordt gemaakt.
2. Deuren van nooduitgangen.
De deuren van nooduitgangen dienen naar buiten open te gaan.
Deze deuren moeten op zodanige wijze zijn gesloten dat ze gemakkelijk en onmiddellijk kunnen worden geopend
door iedereen die ze in geval van nood moet gebruiken.
Schuif- en draaideuren mogen niet als nooduitgang worden gebruikt.
3. Ventilatie.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### royal-decree-2001-01-25 p-1a299f10fdf08b88d0bd075a (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-efb7fc26-3823-407e-8222-68619dcf73b5, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
hen geschikte kleedruimten beschikbaar gesteld te worden.
De kleedruimten dienen gemakkelijk toegankelijk, ruim genoeg en van zitplaatsen voorzien te zijn.
14. a. 2°. De kleedruimten dienen groot genoeg te zijn en zodanig te zijn uitgerust dat de werknemers eventueel
hun werkkleding alsmede hun eigen kleding en persoonlijke eigendommen kunnen laten drogen en deze achter
slot en grendel kunnen opbergen.
Indien de omstandigheden zulks vereisen (gevaarlijke stoffen, vocht en vuil) dienen werkkleding en eigen kleding
en persoonlijke eigendommen afzonderlijk te kunnen worden bewaard.
14. a. 3°. Er dienen aparte kleedruimten voor mannen en vrouwen te worden ingericht of die ruimten dienen
gescheiden te worden gebruikt.
14. a. 4°. Wanneer er geen kleedkamers in de zin van punt 14, a, 1°, eerste alinea, nodig zijn, dient elke
werknemer te kunnen beschikken over een ruimte waar hij zijn eigen kleding en persoonlijke eigendommen
achter slot en grendel kan bewaren.
14. b. Douches en wastafels.
14. b. 1° Wanneer de aard van het werk of de zorg voor de gezondheid dat noodzakelijk maakt, dienen er
voldoende geschikte douches ter beschikking van de werknemers te worden gesteld.
Voor mannen en vrouwen dienen aparte doucheruimten te worden ingericht of de doucheruimten dienen
gescheiden te worden gebruikt.
14. b. 2° De doucheruimten dienen groot genoeg te zijn om elke werknemer in staat te stellen zonder
belemmeringen en onder passende hygiënische omstandigheden toilet te maken.
De douchecellen dienen van warm en koud stromend water te zijn voorzien.
```

### royal-decree-2001-01-25 p-8c2eb12451fe3457205a30cb (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-efb7fc26-3823-407e-8222-68619dcf73b5, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
13. a. De werkgever dient ervoor te zorgen dat er op elk moment gekwalificeerd personeel aanwezig is om
eerste hulp te verlenen.
Er dienen maatregelen te worden getroffen om werknemers die betrokken zijn bij een ongeval of die plotseling
onwel worden, te kunnen vervoeren voor medische verzorging.
13. b. Wanneer de omvang van de bouwplaats of de aard van de werkzaamheden dat noodzakelijk maakt,
dienen een of meer ruimten beschikbaar te zijn voor het verlenen van eerste hulp.
13. c. De voor het verlenen van eerste hulp bestemde ruimten dienen te worden voorzien van de uitrusting en
de materialen die voor deze hulp absoluut noodzakelijk zijn en dienen gemakkelijk met brancards toegankelijk te
zijn.
Zij moeten worden gemarkeerd overeenkomstig de bepalingen betreffende de veiligheids- en
gezondheidssignalering op het werk.
13. d. Ook op alle plaatsen waar de arbeidsomstandigheden dat vereisen dient materiaal voor eerste hulp
aanwezig te zijn.
Dit materiaal dient te zijn voorzien van een passende markering en dient gemakkelijk bereikbaar te zijn.
Het adres en het telefoonnummer van de plaatselijke eerste hulppost moeten duidelijk zichtbaar zijn
aangegeven.
14. Sanitaire voorzieningen.
14. a. Kleedkamers en garderobekasten.
14. a. 1°. Indien de werknemers speciale werkkleding moeten dragen en hun uit gezondheids- of
betamelijkheidsoverwegingen niet kan worden verzocht zich in een andere ruimte om te kleden, dienen er voor
```

### royal-decree-2001-01-25 p-8056ac40b95752eb359bcd1d (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8)

```text
Wanneer op deze verkeersroutes vervoermiddelen worden gebruikt, dient voor de andere op de bouwplaats
aanwezige personen een voldoende veiligheidsafstand in acht te worden genomen of dienen passende
beschermende maatregelen te worden getroffen.
De routes dienen duidelijk te worden gemarkeerd, regelmatig gecontroleerd en onderhouden.
10. c. De voor voertuigen bestemde verkeersroutes dienen op voldoende afstand te zijn gelegen van deuren,
poorten, doorgangen voor voetgangers, gangen en trappen.
10. d. Indien de bouwplaats zones bevat waarvoor een beperkte toegang geldt, dienen deze zones te worden
uitgerust met voorzieningen die verhinderen dat onbevoegde werknemers deze zones betreden.
Er dienen de nodige maatregelen te worden getroffen om werknemers die gevarenzones mogen betreden te
beschermen.
Gevarenzones dienen zeer duidelijk gemarkeerd te worden.
11. Laadplatforms en -hellingen.
11. a. Laadplatforms en -hellingen dienen aangepast te zijn aan de omvang van de te vervoeren lasten.
11. b. Laadplatforms dienen over ten minste één uitgang te beschikken.
11. c. Laadhellingen dienen zo veilig te zijn dat werknemers er niet ten val kunnen komen.
12. Bewegingsruimte op de werkplek.
Het oppervlak van de werkplek moet zodanig zijn ingedeeld dat de werknemers rekening houdend met de
aanwezige noodzakelijke uitrusting of materialen, voldoende bewegingsvrijheid voor hun werkzaamheden
hebben.
13. Eerste hulp.
```

### royal-decree-2001-01-25 p-01f5bedfc59dda7a7a2c1483 (context by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Indien klimaatregelings- of mechanische ventilatie-inrichtingen worden gebruikt moeten deze zodanig
functioneren dat de werknemers niet aan hinderlijke luchtstromen worden blootgesteld.
Stortplaatsen van vuil en verontreinigingen die als gevolg van de vervuiling van de in te ademen lucht een direct
gevaar voor de gezondheid van de werknemers kunnen opleveren, dienen snel te worden verwijderd.
4. Temperatuur.
4. a. De temperatuur van verpozingsruimten, ruimten voor personeelsleden die avond- of nachtdienst hebben,
sanitaire ruimten, kantines en ruimten voor eerste hulp dient op de specifieke bestemming van deze ruimten te
worden afgestemd.
4. b. Ramen, bovenlichten en glazen wanden dienen zodanig te worden geconstrueerd dat, rekening houdende
Pagina 31 van 37 Copyright Belgisch S taatsblad 18-04-2023
met de aard van het werk en het gebruik van de ruimte, een te grote zonsinstraling kan worden voorkomen.
5. Natuurlijke en kunstverlichting.
De werkplaatsen dienen zoveel mogelijk met voldoende natuurlijk licht te worden verlicht en uitgerust te zijn met
voorzieningen voor kunstverlichting die geschikt zijn om de veiligheid en de gezondheid van de werknemers te
beschermen.
6. Vloeren, muren en plafonds van de ruimten.
6. a. De vloeren van de ruimten mogen geen oneffenheden, gaten of gevaarlijke hellingen vertonen; zij moeten
vast, stabiel en niet glad zijn.
6. b. De oppervlakken van vloeren, muren en plafonds in de ruimten moeten gereinigd en afgekrabd kunnen
worden om de juist hygiënische omstandigheden te bereiken.
```

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-0701aa37-7621-499d-ac87-b74a2fa0608f, lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-0701aa37-7621-499d-ac87-b74a2fa0608f, lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56)

```text
Art. 23.De overeenkomstig [1 de artikelen 30bis, § 4, en 30ter, § 4,]1 van de in artikel 1 vermelde wet van 27 juni
1969 ingehouden sommen moeten, gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer,
op [2 de Staatsrekening ]2van de Rijksdienst voor Sociale Zekerheid gestort worden. Op het stortings- of
overschrijvingsformulier moeten, naast de naam, het ondernemingsnummer en in voorkomend geval het adres
van de aannemer of onderaannemer ook de woorden [1 Art. 30bis of 30ter volgens het geval]1, alsmede de
datum, [1 de referentie]1 en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur worden
vermeld waarop de storting betrekking heeft.
Het in [1 de artikelen 30bis, § 4, zesde lid, en 30ter, § 4, zesde lid,]1, bedoelde attest is geldig gedurende twintig
dagen volgend op de uitreiking ervan door de Rijksdienst voor Sociale Zekerheid.
[1 In voorkomend geval bezorgt de opdrachtgever, de aannemer of de onderaannemer, gelijktijdig met de in het
Pagina 5 van 9 Copyright Belgisch S taatsblad 18-02-2026
eerste lid bedoelde storting, aan de Rijksdienst alle nodige inlichtingen voor de aanrekening van die storting, en
dit onverminderd de inlichtingen waarover de Rijksdienst moet kunnen beschikken om de betalingen van
inhoudingen toe te wijzen.]1
Wanneer de storting wordt gedaan door een kredietinstelling of een andere derde moet bovendien melding
worden gemaakt van de naam en het adres van de persoon die gehouden is de storting te doen en in
voorkomend geval het ondernemingsnummer van diens onderneming.
De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit
moet blijken dat het bepaalde in [1 de voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 correct werd toegepast.
----------
```

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (cited by lk-0701aa37-7621-499d-ac87-b74a2fa0608f, lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56, lk-9f9b860f-684f-4c3c-a814-8a698180cfdf)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-a54ee50b6b3feac572865b74 (cited by lk-0701aa37-7621-499d-ac87-b74a2fa0608f, lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56, lk-9f9b860f-684f-4c3c-a814-8a698180cfdf, lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a)

```text
Art. 24.De Rijksdienst voor Sociale Zekerheid rekent het bedrag aan van de gestorte inhouding, bedoeld in[1 de
voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 op basis van de inlichtingen verstrekt door de opdrachtgever,
aannemer of onderaannemer overeenkomstig artikel 23. Die aanrekening geschiedt op de schulden tot en met
het kwartaal dat voorafgaat aan dat waarin de bedragen worden gestort.
De aanrekening bedoeld bij het eerste lid wordt, binnen de tien werkdagen volgend op de ontvangst door de
Rijksdienst [1 van de inlichtingen bedoeld bij artikel 23, derde lid]1, uitgevoerd en aan de betrokken aannemer of
onderaannemer medegedeeld.
De aanrekening aan iedere aannemer of onderaannemer wordt geboekt op de datum waarop [2 de
Staatsrekening]2 van de Rijksdienst gecrediteerd is.
----------
(1)<KB 2013-07-17/22, art. 5, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 4, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-c239040729e2b95b2c9be4ce (cited by lk-9f9b860f-684f-4c3c-a814-8a698180cfdf, lk-43246147-c5d2-4f78-bd91-ed50c6db27ca, lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a)

```text
Art. 25. § 1. In de mate dat het gestorte bedrag niet wordt aangewend voor de aanzuivering van de
gerechtskosten, bijdragen, bijdrageopslagen, vaste vergoedingen, verwijlintresten en buitenlandse
schuldvorderingen inzake sociale zekerheidsbijdragen, verschuldigd door de aannemer of onderaannemer in
wiens hoofde het werd aangerekend, wordt het op zijn aanvraag door de Rijksdienst voor Sociale Zekerheid ten
spoedigste en uiterlijk binnen een termijn van drie maanden terugbetaald. Deze termijn vangt aan op het einde
van het kwartaal tijdens hetwelk de aanvraag tot terugbetaling bij de Rijksdienst toekomt.
Deze termijn kan evenwel niet aanvangen vóór de eerste dag van de maand volgend op de datum waarop de
Rijksdienst in het bezit werd gesteld van alle gegevens betreffende de door de aannemer of onderaannemer
tewerkgestelde werknemers en hun prestaties, of, in voorkomend geval, volgend op de dag waarop een
rechterlijke uitspraak nopens een geschil omtrent de door de aannemer of onderaannemer aan de Rijksdienst
verschuldigde bijdragen kracht van gewijsde gekregen heeft.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek loopt, een strafprocedure
werd ingezet (pro justitia), of een inspectieonderzoek naar bijkomende aangiften lopend is.
```

### royal-decree-2007-12-27 p-367d1b5ba568b7eb4d93d588 (cited by lk-43246147-c5d2-4f78-bd91-ed50c6db27ca, lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a)

```text
§ 2. Wanneer overeenkomstig artikel 24 het gestorte bedrag geheel of gedeeltelijk wordt aangewend tot
betaling van schulden inzake socialezekerheidsbijdragen, geeft de Rijksdienst binnen de in § 1 vastgestelde
termijn daarvan kennis aan de aanvrager en verstrekt hem bovendien alle gegevens omtrent de aangezuiverde
schulden.
```

### royal-decree-2007-12-27 p-08b87a9e9be09a817c70876d (context by lk-43246147-c5d2-4f78-bd91-ed50c6db27ca)

```text
Art. 26.§ 1. [3 ...]3
```

### royal-decree-2007-12-27 p-a6ed944058d8be9e80fc7d9b (context by lk-43246147-c5d2-4f78-bd91-ed50c6db27ca, lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a)

```text
Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406
van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders,
wordt opgeheven.
HOOFDSTUK IX. - Inwerkingtreding.
```

### royal-decree-2007-12-27 p-0daa2fb36853f22c49081309 (cited by lk-43246147-c5d2-4f78-bd91-ed50c6db27ca, lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a)

```text
Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, §
1, laatste lid, die slechts van toepassing zijn op de aanvragen die worden ingediend vanaf de datum van
oprichting van de centrale registratiecommissie als bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27 p-9c6eb27dab8ed6bcdf683428 (context by lk-43246147-c5d2-4f78-bd91-ed50c6db27ca, lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a)

```text
Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister die bevoegd is voor de Kruispuntbank van
Ondernemingen, Onze Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd is voor de
Ondernemingsloketten en Onze Minister die bevoegd is voor Werk zijn, ieder wat hem betreft, belast met de
uitvoering van dit besluit.
Pagina 9 van 9 Copyright Belgisch S taatsblad 18-02-2026
```

### royal-decree-2007-12-27 p-f9d1a16d1e12ded46b5395e2 (context by lk-03df5a3f-6303-4628-8b26-47e441be332f)

```text
artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
----------
(1)<KB 2013-07-17/22, art. 8, 005; Inwerkingtreding : 01-09-2013>
HOOFDSTUK V. - Melding van werken aan de Rijksdienst voor Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-9e18ba031018c4a426eeaef5 (cited by lk-03df5a3f-6303-4628-8b26-47e441be332f)

```text
Art. 30.§ 1. [1 Wanneer de in voornoemd artikel 30bis, § 1, 1°, of artikel 30ter, § 1, 1°, bedoelde werken of
diensten moeten worden uitgevoerd, moet de aannemer of diegene die met hem wordt gelijkgesteld de
inlichtingen bedoeld bij, naar gelang het geval, artikel 30bis, § 7, [2 , van voormelde wet van 27 juni 1969 en bij de
uitvoeringsbesluiten van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers
bij de uitvoering van hun werk,]2 of bij artikel 30ter, § 7, van voormelde wet van 27 juni 1969 via elektronische
weg, onder de vorm door de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de voormelde
Rijksdienst. Na ontvangst van de inlichtingen deelt de Rijksdienst aan de aannemer of diegene die met hem wordt
gelijkgesteld een identificatienummer mee.]1
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (cited by lk-03df5a3f-6303-4628-8b26-47e441be332f)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (context by lk-03df5a3f-6303-4628-8b26-47e441be332f)

```text
Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een
onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde
waarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van
toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde
werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00
EUR.]1
----------
(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>
Pagina 7 van 9 Copyright Belgisch S taatsblad 18-02-2026
HOOFDSTUK VI. - Overgangsbepalingen.
```

### royal-decree-2024-07-17 p-2810d4244fa75833f90fb5bd (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Artikel 1. Artikel 42, derde lid, van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen wordt aangevuld met een bepaling, luidende:
"- in geval van de toepassing van de inhoudingsplicht conform artikel 15/1 van het koninklijk besluit nr. 38: de dag waarop het bedrag bedoeld in artikel 15/1, § 6, van het koninklijk besluit nr. 38 op het krediet van de bankrekening van het Rijksinstituut werd gebracht.".
```

### royal-decree-2024-07-17 p-b9d6773462014da9695788aa (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Art. 2. Hoofdstuk IIbis van hetzelfde besluit, opgeheven bij besluit van 15 december 2019, wordt hersteld als volgt:
"HOOFDSTUK IIbis. Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude.
Afdeling 1. - Inleidende bepaling
Art. 53bis/1. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° "de aannemer": de aannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
2° "de onderaannemer": de onderaannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
3° "sociale schulden": de sociale schulden bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38.
Afdeling 2. - Inhoudingsplicht
Onderafdeling 1. - Modaliteiten van de overschrijving
Art. 53bis/2. De betaling van het bedrag dat conform artikel 15/1, § 6, van het koninklijk besluit nr. 38 wordt ingehouden, gebeurt op hetzelfde tijdstip als de betaling aan de aannemer of onderaannemer en uitsluitend door overschrijving op de bankrekening van het Rijksinstituut.
Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:
- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en
- een afschrift van de factuur waarop de inhouding betrekking heeft.
Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit moet blijken dat het bepaalde in artikel 15/1, § 6, van het koninklijk besluit nr. 38 correct werd toegepast.
Onderafdeling 2. - Toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het overgeschreven bedrag
Art. 53bis/3. § 1. Indien het overgeschreven bedrag gelijk is aan of meer bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving naar dat sociaal verzekeringsfonds, ten belope van het bedrag van de sociale schulden.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds ten belope van het bedrag van de sociale schulden bij dat sociaal verzekeringsfonds.
§ 2. Indien het overgeschreven bedrag minder bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-contractors-clients-notice p-3607327f989652af0f0cda81 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
volgnummer voor het contract) de onderaannemers via de webapplicatie kunnen toevoegen.
Een handleiding voor het aanmaken, invullen, of raadplegen van de ‘Aangifte van Werken’ is
beschikbaar op de portaalsite van de Sociale Zekerheid.
b. Sancties bij het niet of laattijdig aangeven van werken
De aannemer die de verplichting om werken te melden niet naleeft, is aan de RSZ een som verschuldigd
die gelijk is aan 5% van het totale bedrag van de werken, exclusief btw, die niet gemeld werden.
De onderaannemer die nalaat om aan de aannemer schriftelijk te signaleren dat hij een beroep doet
op één of meerdere onderaannemers is zelf aan de RSZ een som verschuldigd die gelijk is aan 5% van
het totale bedrag van de werken, exclusief btw, die hij toevertrouwd heeft aan de eigen
onderaannemer(s).
Indien de som die van de aannemer gevorderd wordt, veroorzaakt werd door een fout van een
onderaannemer, wordt deze som verminderd met het bedrag dat door de betrokken onderaannemer
voor deze fout daadwerkelijk betaald werd aan de RSZ.
4Indien het om werken gaat die oorspronkelijk aan de voorwaarden voor de vrijstelling van melding beantwoordden maar in de loop van de uitvoering van
de werken één van de voorwaarden voor de uitzondering aangeduid in punt II) niet meer wordt nageleefd, moet de aannemer de RSZ onmiddellijk van het
bestaan van deze werken op de hoogte brengen. De elektronische aangifte biedt de mogelijkheid om aan te duiden dat bij de aanvang der werken de
beide voorwaarden om van de aangifte der werken te worden vrijgesteld, vervuld waren. Deze procedure zal het mogelijk maken om de aangifte van
werken niet te beschouwen als zijnde te laat gebeurd.
3
III. Verplichting tot inhouding op factuur
```

### rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560 (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
1. Begrippen
a. Verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de geviseerde activiteiten (laten) uitvoeren,
moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,
of RSVZ) of fiscale schulden (bij FOD Financiën). Als dat het geval is, moeten zij een bepaald
percentage van het bedrag van hun facturen inhouden en storten, respectievelijk, op de daarvoor
bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor
bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
b. Sociale schulden
Er is sprake van ‘sociale schulden’:
➢ Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
• De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het
voorlaatste afgelopen kwartaal (30bis en 30ter);
en/of
• De onderneming is de RSZ een bedrag van meer dan 2.500 euro schuldig in de vorm van
bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten (30bis en 30ter);
en/of
• De werkgever die onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124)
valt en die in het overeenkomstig kwartaal van het voorgaande kalenderjaar geen bijdragen
verschuldigd was, heeft de voorschotten, voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit
```

### rsz-withholding-contractors-clients-notice p-85f1c8ef13552b5c7be1d1cf (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
van 28 november 1969, niet correct betaald5 (30bis – bouw);
en/of
• De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk
gesteld in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter en heeft de
gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende
ingebrekestelling (30bis en 30ter).
➢ Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels
(PDOK)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC
124)
• voor dewelke niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot
en met het voorlaatste vervallen kwartaal in het bezit zijn van het PDOK;
en/of
• die meer dan € 70,00 aan bijdragen verschuldigd is in het stelsel van weerverlet- en
getrouwheidszegels.
• Een buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die
een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt
wat betreft de betaling van een bijdrage voor weerverlet – en de getrouwheidszegels.
➢ Ten aanzien van het Fonds voor Bestaanszekerheid van de Bewaking (FBZB)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of
```

### royal-decree-2024-07-17 p-766c0766bd9dd4bf0b59f471 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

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
Dossiernummer : 2024071709
Naar boven
Naar boven
```

### royal-decree-2024-07-17 p-2dd29c1cbcebe8f1d9358d0a (cited by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Titel
2024203814
17 JULI 2024. - Koninklijk besluit tot wijziging van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen
Bron: Sociale Zekerheid
Publicatie: 26 juli 2024
Nummer: 2024203814
bladzijde: 88719
Dossiernummer: 2024-07-17/09
Inwerkingtreding : 1 juli 2024
Deze tekst wijzigt de volgende tekst:
1967121910
```

### royal-decree-2024-07-17 p-add1de60db2972367b73b541 (context by lk-35e6632a-8382-4615-93ea-23d3f29f188b)

```text
Inhoudstafel
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### royal-decree-213-1983 p-a6b99715eb9397849c7d7684 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde werklieden gedurende de bij artikel 2, tweede lid, vastgestelde dagen tewerk te stellen.
In afwijking van het eerste lid mogen de werklieden gedurende deze rustdagen worden tewerkgesteld :
1° wanneer arbeid 's zondags toegestaan is bij artikel 12 van de arbeidswet van 16 maart 1971;
2° wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen.
```

### royal-decree-213-1983 p-ec7a6f5d7af3d6827faa1955 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 4. De werklieden die in toepassing van artikel 3, tweede lid, gedurende de bij artikel 2, tweede lid, bedoelde rustdagen, worden tewerkgesteld, hebben recht op inhaalrust. Deze dagen inhaalrust moeten worden toegekend binnen zes weken die volgen op de dag waarop arbeid werd verricht.
```

### royal-decree-213-1983 p-c94e7c80b503d64e1dd8b522 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 5. De in artikel 2 bedoelde rustdagen schorsen de uitvoering van de arbeidsovereenkomst en geven recht op een dagelijks forfaitair loon dat gelijk is aan de werkloosheidsuitkering, vermeerderd met de aanvullende werkloosheidsuitkering die door het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid wordt toegekend.
Dit loon valt ten laste van het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid en wordt betaald door de instellingen bedoeld in artikel 7 van de statuten van het genoemde Fonds volgens de nadere regels vastgesteld in gemeen overleg tussen deze instellingen en het Fonds.
(Lid 3 opgeheven) <KB 2001-06-10/58, art. 10, 009; Inwerkingtreding : 01-01-2003>
HOOFDSTUK 3. _ Financiering van de arbeidsduurvermindering.
```

### royal-decree-213-1983 p-e6a960a2b8d164dbc8397e32 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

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
Dossiernummer : 1983092631
Naar boven
Naar boven
```

### royal-decree-213-1983 p-e6abca1e49b4b060d49b716c (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Titel
1983021152
26 SEPTEMBER 1983. - Koninklijk besluit nr. 213 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren. - (NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 10-01-2022)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 7 oktober 1983
Nummer: 1983021152
bladzijde: 12496
Dossiernummer: 1983-09-26/31
Inwerkingtreding : 1 januari 1983
14 gearchiveerde versies
40 uitvoeringbesluiten
```

### royal-decree-213-1983 p-011b65d5711e77fdf19fa14b (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Inhoudstafel
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### social-penal-code-2010 p-f4655a331c9706d5497f381e (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 155. Minimale arbeidsduur
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of lasthebber die een werknemer
nachtarbeid heeft doen of laten verrichten volgens een dagelijks werkrooster dat minder werkuren telt dan een
volledig werkrooster in de onderneming of dat minder dan zes uur telt.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
Afdeling 5. - Bouwsector
```

### social-penal-code-2010 p-2f3cf7a65a691c3402f999da (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 156.Werkverbod op rustdagen
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het
paritair comité voor het bouwbedrijf ressorteren :
1° een werknemer heeft laten werken op een rustdag, behalve in de wettelijke toegestane gevallen;
2° geen inhaalrustdag binnen de voorgeschreven termijn heeft toegekend aan de arbeider die op een rustdag
was tewerkgesteld;
3° [1 ...]1
----------
(1)<W 2016-02-29/09, art. 61, 017; Inwerkingtreding : 01-05-2016>
```

### social-penal-code-2010 p-23188aa46b3355190fdeb038 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 157.Dagelijks en wekelijks werkverbod
Met een sanctie van niveau 2 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die, in strijd met
de wet van 6 april 1960 betreffende de uitvoering van bouwwerken :
1° [1 ...]1;
2° bouwwerken heeft doen of laten uitvoeren op zaterdag of gedurende het gedeelte van de zaterdag tijdens
hetwelk aan de werknemers van de bouwnijverheid of een tak ervan rust is toegestaan, behalve in de wettelijk
toegestane gevallen.
Voor de in het eerste lid bedoelde inbreuken, wordt de geldboete vermenigvuldigd met het aantal betrokken
werknemers.
----------
(1)<W 2026-05-18/09, art. 11, 074; Inwerkingtreding : 01-06-2026>
Afdeling 6.
<Opgeheven bij W 2024-05-15/19, art. 71, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-cf172df9f62b1f56735e4528 (cited by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/wet/2010/06/06/2010A09589/justel
Dossiernummer : 2010-06-06/07
Titel
6 JUNI 2010. - Sociaal Strafwetboek
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 01-06-2026, zijn verwerkt.
Bron : JUSTITIE
Publicatie : Belgisch Staatsblad van 01-07-2010 bladzijde : 43712
Inwerkingtreding : 01-07-2011
Inhoudstafel
BOEK 1. - De preventie, de vaststelling en de vervolging van de inbreuken en hun bestraffing in het algemeen
TITEL 1. - Beleid inzake preventie en toezicht
HOOFDSTUK 1. - Algemene bepalingen
```

### social-penal-code-2010 p-720647969289972a6c2edd04 (context by lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1)

```text
Art. 1, 1/1, 2
HOOFDSTUK 2. - De Sociale Inlichtingen- en Opsporingsdienst
```

### rsz-royal-decree-1969 p-b92b94c3677ea3007097cfe9 (context by lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34.Het bedrag van de bijdragen is door de werkgever aan de Rijksdienst voor maatschappelijke zekerheid verschuldigd op de navolgende vier data van elk jaar: 31 maart, 30 juni, 30 september en 31 december.
[1 [4 De werkgever die voor een welbepaald kwartaal (K-2) bijdragen, gelijk aan of meer dan 4.000 euro, heeft aangegeven, moet voor het kwartaal (K) een voorschot storten, en dit uiterlijk de 5e van de maand volgend op elk van de maanden van dat laatste kwartaal.]4 Voor het eerste, tweede en derde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde verschuldigde voorschot gelijk aan respectievelijk, 30, 30 en 25 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. Voor het vierde kwartaal van het kalenderjaar, is het eerste, het tweede en het derde te betalen voorschot gelijk aan respectievelijk, 30, 35 en 15 pct. van het bedrag van de bijdragen verschuldigd voor het overeenstemmende kwartaal van het vorige kalenderjaar. [3 [4 Als de bedoelde werkgever geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of de werkgever geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of de betrokken werkgever geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4,]4 is hij gehouden een voorschot te storten van 450 euro, ten laatste de 5e van elke maand, vanaf de derde werknemer die hij tewerkstelt op het einde van de voorlaatste maand. Deze som van 450 euro]3 is nochtans niet verschuldigd door de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf voor de werknemers voor wie de inlichtingen bedoeld in artikel 5 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels moeten worden meegedeeld. Wanneer het bedrag van de percentages berekend ten aanzien van de verschuldigde bijdrage van het overeenstemmende kwartaal van het vorige kalenderjaar, het bedrag van de percentages van de vermoedelijke bijdragen van het lopende kwartaal overschrijdt, kan de werkgever het voorschot tot laatstgenoemd bedrag verminderen, onverminderd de toepassing van de bij artikel 54bis bepaalde vaste vergoeding wanneer het aldus betaalde voorschot ontoereikend is.]1
(Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken de bedragen van [1 [5 4.000,00]5 euro]1 en [3 450 euro]3, bedoeld bij het vorige lid, aanpassen. De nieuwe, aldus vastgestelde bedragen, worden in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.) [5 Het bedrag van de voorschotten bedoeld in de voorgaande leden wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]5 <KB 1994-07-25/39, art. 1, 056; Inwerkingtreding : 01-10-1994>
(Vierde lid opgeheven) <KB 2005-10-14/39, art. 1, 125; Inwerkingtreding : 01-10-2005>
(lid opgeheven) <KB 1993-01-25/31, art. 1, 048; Inwerkingtreding : 01-01-1993>
De bijdragen die voor het verstreken kwartaal verschuldigd zijn, alsook het saldo van die bijdragen, wanneer het een bij het tweede lid beoogde werkgever betreft, dienen door de werkgever, uiterlijk de laatste dag van de maand na dit kwartaal, te worden betaald [7 , of, als de werkgever een provinciaal of plaatselijk bestuur is, voor wie de betaling van het saldo via automatische inning wordt geregeld, uiterlijk de laatste dag van de tweede maand na dit kwartaal]7.
De erkende sociale secretariaten van werkgevers beschikken over een termijn van zes werkdagen, te rekenen van het verstrijken van de bij het tweede lid beoogde termijnen, en van [2 veertien]2 werkdagen, te rekenen van het verstrijken van [1 de bij het vierde lid beoogde termijnen, om de Rijksdienst]1 voor maatschappelijke zekerheid de bijdragen te doen geworden die zij binnen die termijnen van hun aangeslotenen hebben bekomen.
[6 De erkende sociale secretariaten beschikken over een termijn tot 24 april 2020 om de bijdragen die zij van hun aangeslotenen hebben ontvangen voor het derde voorschot voor het eerste kwartaal 2020 van hun aangeslotenen hebben ontvangen, aan de Rijksdienst voor Sociale Zekerheid door te storten.]6
----------
(1)<KB 2010-01-22/02, art. 1, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2012-07-02/01, art. 2, 156; Inwerkingtreding : 01-06-2012>
(3)<KB 2013-03-20/06, art. 1, 158; Inwerkingtreding : 01-04-2013>
(4)<KB 2013-12-08/09, art. 1, 165; Inwerkingtreding : 01-01-2014>
(5)<KB 2016-02-22/08, art. 1, 182; Inwerkingtreding : 01-04-2016>
(6)<KB 2020-04-09/09, art. 1, 209; Inwerkingtreding : 20-03-2020>
(7)<KB 2022-01-26/02, art. 1, 226; Inwerkingtreding : 01-01-2022>
```

### rsz-royal-decree-1969 p-8f327d75a41e1d939a376f21 (cited by lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34bis.[1 § 1. In afwijking van artikel 34, is de werkgever, die ressorteert onder het Paritair Comité voor het bouwbedrijf en die geen bijdragen verschuldigd was voor het kwartaal (K - 4) en/of (K - 2), ertoe gehouden uiterlijk de 5e van iedere maand een voorschot van 700,00 euro te storten, vanaf de derde arbeider die hij tewerkstelt op het einde [2 van de voorlaatste maand en voor dewelke de som van 450 euro]2, bedoeld in artikel 34, tweede lid, niet verschuldigd is.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
§ 2. De werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf, die procentuele voorschotten verschuldigd is in toepassing van artikel 34, is bovenop deze procentuele voorschotten gehouden een maandelijks forfaitair voorschot te betalen van 700,00 euro per bijkomende arbeider, vanaf de derde arbeider, indien de stijging van het arbeiderspersoneel tussen het kwartaal (K - 4) en het kwartaal K minstens drie arbeiders bedraagt.
Uiterlijk op 30 juni van ieder jaar kan de Minister van Sociale Zaken, na advies van het beheerscomité van de Rijksdienst voor sociale zekerheid, het bedrag van 700,00 euro, bedoeld bij het vorige lid, aanpassen, zonder daarin verder te gaan dan wat de indexeringsregels toestaan. Het nieuwe, aldus vastgestelde bedrag, wordt in aanmerking genomen voor de betaling van de maandelijkse voorschotten verschuldigd vanaf het eerste kwartaal van het volgende jaar.
[3 § 2/1. Het bedrag van de voorschotten bedoeld in de voorgaande paragrafen wordt door de Rijksdienst voor sociale zekerheid berekend en aan de werkgever of aan zijn erkend sociaal secretariaat medegedeeld.]3
§ 3. Indien betalingen worden ontvangen zowel in het kader van procentuele als van forfaitaire voorschotten, worden deze prioritair toegerekend op de procentuele voorschotten.]1
----------
(1)<KB 2010-01-22/02, art. 2, 145; Inwerkingtreding : 01-01-2010>
(2)<KB 2013-03-20/06, art. 2, 158; Inwerkingtreding : 01-04-2013>
(3)<KB 2016-02-22/08, art. 2, 182; Inwerkingtreding : 01-04-2016>
```

### rsz-royal-decree-1969 p-9a4cf5427c1de6606bdf70f0 (context by lk-0745d4b2-4a64-4082-a7e4-e1139f45080e)

```text
Art. 34ter.[1 § 1. [2 In afwijking van artikel 34 is het provinciaal of plaatselijk bestuur aan de Rijksdienst voor Sociale Zekerheid het bedrag van de bijdragen, waarvan de berekeningsbasis vóór het eerste kwartaal van 2022 ligt, verschuldigd op de vervaldatum vermeld in de maandelijkse factuur.]2
§ 2. [2 In afwijking van artikel 34, kan de voornoemde Rijksdienst, voor de voorschotten die voor de kwartalen van het jaar 2022 verschuldigd zijn, en voor zover het provinciaal of plaatselijk bestuur geen bijdragen verschuldigd was voor het kwartaal K-4 en de berekeningsbasis voor de procentuele bijdragen dus niet voorhanden is, of geen enkele bijdrage verschuldigd was voor het kwartaal K-2, of geen enkele bijdrage verschuldigd was voor de kwartalen K-2 en K-4, de maandelijkse voorschotten voor dat jaar vastleggen op basis van de geraamde bijdragen voor het lopende jaar.]2]1
----------
(1)<Ingevoegd bij KB 2017-03-15/07, art. 2, 189; Inwerkingtreding : 01-01-2017>
(2)<KB 2022-01-26/02, art. 2, 226; Inwerkingtreding : 01-01-2022>
```

