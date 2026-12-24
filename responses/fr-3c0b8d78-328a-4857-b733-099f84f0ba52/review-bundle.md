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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at 1d035a24fa1671eda5893490c31375f70af9b6a3"
 }
]
```

## lk-29e349ed-9058-46d9-b9e7-bf8926cee4be

- inputSha256: `cbb17fe732b9ce1cc34076bf2e595d227f1f4cc758a8edc1cd56eae5e401787d`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (context), royal-decree-1974-04-18/p-eaa5a941b4d0181223921aff (cited), royal-decree-1974-04-18/p-8644b7f4f5d8ce5d4fd1e20e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29e349ed-9058-46d9-b9e7-bf8926cee4be","kind":"obligation","title":"Royal decree 18 April 1974 art. 14: the employer still pays one public holiday falling within 14 days after the end of the contract (service of 15 days to one month) or all holidays within 30 days (service of more than one month), unless the worker resigns without serious cause or is dismissed for serious cause, and never after the worker starts with a new employer","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"het loon voor"},{"id":"e2","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"feestdag die valt in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van vijftien dagen tot"},{"id":"e3","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"het loon voor de feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van meer dan"},{"id":"e4","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt."},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"niet van toepassing wanneer de werknemer de arbeidsovereenkomst be"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"indigt zonder een dringende reden of wanneer de werkgever ze om een dringende reden be"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"Behalve in het geval waarin de arbeidsovereenkomst zou be"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een nieuwe werkgever."},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"<KB 1989-03-23/30, art. 3, 004; Inwerkingtreding : 1989-01-01>"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"<KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"<KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>"}],"actor":{"text":"Employer whose employment contract with a worker has ended (or whose worker's work has ended).","evidenceIds":["e1","e2"]},"action":{"text":"Still pays the pay for: one public holiday falling within the 14 days after the end of the contract or of the work, if the worker stayed in service without interruption attributable to him or her for 15 days to one month; or the public holidays falling within the 30 days after the end, if the worker stayed in service for more than one month.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Days on which there is usually no work do not interrupt the period of service and count towards its length.","evidenceIds":["e4"]}],"exceptions":[{"text":"Not when the worker ends the contract without serious cause or the employer ends it for serious cause, except where the contract ends because of a strike.","evidenceIds":["e5","e6","e7"]},{"text":"The obligation stops as soon as the worker starts working for a new employer.","evidenceIds":["e8"]}],"timing":[{"text":"The archived text carries amendment notes of the royal decree of 23 March 1989 (in force 1 January 1989) and the royal decree of 25 May 1999 (in force 29 June 1999); which part each introduced is not settled from the notes.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"14 days after the end for 15 days to one month of service (one holiday); 30 days after the end for more than one month of service (all holidays in that window).","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-b09204f5561a570a5615fa43d6654d71. Passage p-eaa5a941b4d0181223921aff is art. 14. The extracted text renders 'één' and 'beëindigt' with U+FFFD; quotes stop before or after those characters.","Royal decree of 18 April 1974 laying down the general implementing rules of the Act of 4 January 1974 on public holidays (Belgian Official Gazette 24 April 1974, in force 24 April 1974), archived Justel consolidated Dutch text with updates to 14 February 2008 (title passage p-d8d77d7092eecf5d04fad503). It is legislation (royal decree); no binding-decree question arises. Amendments after 14 February 2008, if any, were not checked; the Justel note shows only text updates to that date.","Arts. 12 and 13 (same source, outside the package) cover holidays during holidays, illness and temporary unemployment; for PC 124 rest days and replacement days, sectoral decisions also apply.","For Flie: when an engagement ends, the office could be reminded that public holidays in the next 14 or 30 days may still be payable, unless the worker has started elsewhere; Flie does not compute or decide this.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-06-29","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 14. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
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

## lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8

- inputSha256: `8697371a530a2057a1bdfada42fc76bf968b6c4d76cb93d70e46fabf384fca2a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-8056ac40b95752eb359bcd1d (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (cited), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 13: the employer ensures qualified first-aid staff are present at all times and measures exist to transport injured or suddenly ill workers; first-aid rooms where the size of the site or the nature of the works requires, first-aid material where working conditions require, and the address and phone number of the local first-aid post clearly shown","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. a. De werkgever dient ervoor te zorgen dat er op elk moment gekwalificeerd personeel aanwezig is om"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Er dienen maatregelen te worden getroffen om werknemers die betrokken zijn bij een ongeval of die plotseling"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. b. Wanneer de omvang van de bouwplaats of de aard van de werkzaamheden dat noodzakelijk maakt,"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"dienen een of meer ruimten beschikbaar te zijn voor het verlenen van eerste hulp."},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. c. De voor het verlenen van eerste hulp bestemde ruimten dienen te worden voorzien van de uitrusting en"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"de materialen die voor deze hulp absoluut noodzakelijk zijn en dienen gemakkelijk met brancards toegankelijk te"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Zij moeten worden gemarkeerd overeenkomstig de bepalingen betreffende de veiligheids- en"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"13. d. Ook op alle plaatsen waar de arbeidsomstandigheden dat vereisen dient materiaal voor eerste hulp"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Dit materiaal dient te zijn voorzien van een passende markering en dient gemakkelijk bereikbaar te zijn."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"Het adres en het telefoonnummer van de plaatselijke eerste hulppost moeten duidelijk zichtbaar zijn"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"The employer (item 13 a names the employer); contractors apply annex III through art. 50.","evidenceIds":["e1","e2"]},"action":{"text":"Ensure qualified personnel are present at all times to give first aid and that measures are taken to transport workers involved in an accident or suddenly taken ill for medical care.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Where the size of the site or the nature of the works requires it, one or more rooms for first aid must be available (13 b); such rooms are equipped with what is absolutely necessary for first aid, easily accessible with stretchers and marked as safety and health signs (13 c).","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"On all places where working conditions require it, first-aid material must be present, suitably marked and easily reachable (13 d).","evidenceIds":["e9","e10"]},{"text":"The address and telephone number of the local first-aid post must be clearly displayed (13 d).","evidenceIds":["e11"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e2"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","For Flie: the address and telephone number of the nearest first-aid post could be an optional site field shown on the site detail, off by default on worker screens; who is a trained first-aider could be a qualification record. These are physical site conditions; Flie must not present a completed checklist as compliance.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 72, Art. 50."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed

- inputSha256: `8a1b10f7b70b153b88605aa4dad07056b8d01dfbd67dd2cb0bea9afc354ac971`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (cited), royal-decree-2001-01-25/p-01f5bedfc59dda7a7a2c1483 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 b: workers must be able to have enough drinking water, and where appropriate another suitable non-alcoholic drink, on the site, in the various rooms and near the workplace","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Ensure workers can have enough drinking water, and where appropriate another suitable non-alcoholic drink, on the site, in the various rooms and near the workplace.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the rules of the Codex on well-being at work on first aid and workplaces were not read, so whether they prevail is unknown.","evidenceIds":["e1"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the Codex on well-being at work and the PC 124 rules on site facilities were not read here. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c

- inputSha256: `2d72c56a6f1742e854e2fabe330fd4de90d4017ae31274958abe35c8ce5a8313`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-fb79ae6eddbc42fb278404ff (context), royal-decree-2001-01-25/p-b8ea87726c4f20cd0f5d49b5 (cited), royal-decree-2001-01-25/p-ebbae33986fe27251a586b60 (cited), royal-decree-2001-01-25/p-54e4f87b862630a24c939b9b (cited), royal-decree-2001-01-25/p-b06044e98c13158106d3f079 (cited), royal-decree-2001-01-25/p-396facc136866264919b5af9 (context), royal-decree-2001-01-25/p-8fe690d4d0eedaf156ac250f (context), royal-decree-2001-01-25/p-e6cbc79bc1407d213b786a00 (cited), royal-decree-2001-01-25/p-e0d77b090b8c33697bdc9024 (cited), royal-decree-2001-01-25/p-2ac04420af2993712dc95de3 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c","kind":"deadline","title":"Royal decree of 25 January 2001 arts. 45 to 47 and annex II: the execution management gives prior notice to the labour-safety official at least 15 calendar days before works start on sites with art. 26 § 1 works lasting more than five working days or of art. 26 § 2 size, and posts a copy visibly on site at least 10 calendar days before; for unforeseen urgent works or too short a lead time, a communication by suitable means at the latest on the start day replaces it, also posted that day","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-b8ea87726c4f20cd0f5d49b5","quote":"het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-ebbae33986fe27251a586b60","quote":"gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-54e4f87b862630a24c939b9b","quote":"Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-b06044e98c13158106d3f079","quote":"De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit."},{"id":"e13","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"10. Vermoedelijk maximumaantal werknemers op de bouwplaats"},{"id":"e14","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d77b090b8c33697bdc9024","quote":"11. Gepland aantal ondernemingen en zelfstandigen op de"},{"id":"e15","sourceId":"royal-decree-2001-01-25","passageId":"p-e0d77b090b8c33697bdc9024","quote":"12. Identificatie van de reeds geselecteerde ondernemingen"},{"id":"e16","sourceId":"royal-decree-2001-01-25","passageId":"p-e6cbc79bc1407d213b786a00","quote":"8. Vermoedelijke datum van aanvang der werkzaamheden op de"},{"id":"e17","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"}],"actor":{"text":"Execution management (bouwdirectie belast met de uitvoering); with several, each one that first carries out activities on the site.","evidenceIds":["e1","e4"]},"action":{"text":"Gives prior notice before the site opens for every site where art. 26 § 1 works are carried out with a total duration of more than five working days, and every site whose presumed size meets art. 26 § 2.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The notice goes to the official responsible for supervising labour safety and contains at least the annex II data, including the presumed start date, duration, maximum number of workers, planned number of undertakings and self-employed persons, and the undertakings already selected.","evidenceIds":["e6","e16","e13","e14","e15"]}],"exceptions":[{"text":"For unforeseen and urgent works, or where the time between receiving the order and starting does not allow the 15-day term, a communication to the same official by a suitable means, at the latest on the day works start, replaces the prior notice; it has the same annex II data and a copy is posted on site at the latest that day.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"At least 15 calendar days before the works start on site; a copy posted visibly at a place easily accessible to staff at least 10 calendar days before the works start.","evidenceIds":["e5","e7"]}],"quantities":[{"text":"More than 5 working days (art. 26 § 1 works); 15 and 10 calendar days.","evidenceIds":["e2","e5","e7"]}],"limitations":["Research package rq-cce3ff61397eecd2b4370cfc31e35463 (royal-decree-2001-01-25). Research package rq-e757322b12f715b394ecc3438eee082d (royal-decree-2001-01-25). Assigned (annex II items 11-12 in the second package, the rest in the first) passages p-ebbae33986fe27251a586b60 (art. 46) and p-b06044e98c13158106d3f079 (art. 47, second part); context passages p-b8ea87726c4f20cd0f5d49b5 (art. 45), p-54e4f87b862630a24c939b9b (art. 47, start) and p-e6cbc79bc1407d213b786a00 (annex II items 1 to 10). Assigned passage p-e0d77b090b8c33697bdc9024 (annex II items 11-12, with the start of annex III) is cited for those items.","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 8 December 2026 is not certified. Mechanical article labels in the index are often wrong for this PDF; the article named in the title is the real one. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","How the prior notice is filed today was not verified here. Existing propositions describe the plan to merge it into the art. 30bis declaration of works (lk-9b7519fb-0ca3-4803-9a2d-834b0406800b, lk-cf89ab43-cf9f-41dc-9a4a-80ceeb34b4d6, lk-267340fe-3146-4f8f-91cf-41c97bdad85f); this decree text still words a separate notice. Settle the filing route with the regulatory register before any feature.","For Flie: from planned start date, duration and crew size, Flie could show the office a reminder of the 15- and 10-day dates; it must not claim that a notice was filed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e17"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 45, Art. 46, Art. 47, Art. 72."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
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

## lk-03df5a3f-6303-4628-8b26-47e441be332f

- inputSha256: `ce878ffedbf775b8de6a18a3917d7cd5103c7b820514d356df62e03d8615fb97`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-f9d1a16d1e12ded46b5395e2 (context), royal-decree-2007-12-27/p-9e18ba031018c4a426eeaef5 (cited), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (cited), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03df5a3f-6303-4628-8b26-47e441be332f","kind":"obligation","title":"Royal decree of 27 December 2007, article 30: electronic notification of works to the NSSO and start/end dates","actor":{"text":"Contractor, or the person assimilated to it, for works or services under article 30bis, § 1, 1°, or 30ter, § 1, 1°, of the Act of 27 June 1969.","evidenceIds":["e1","e2"]},"action":{"text":"Communicates the information required by article 30bis, § 7 (and the implementing decrees of article 6ter of the Welfare at Work Act of 4 August 1996) or article 30ter, § 7, to the NSSO electronically in the form the NSSO prescribes; after receipt the NSSO gives it an identification number.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Article 31 (separate proposition) exempts certain small contracts from article 30bis, § 7.","evidenceIds":["e2"]}],"timing":[{"text":"Defined dates: end of works is when the presence of the contractor and any subcontractors on site is no longer justified because the ordered works are finished, their equipment and workers are no longer justifiably on site and the site is cleaned; a subcontractor's start date is its first physical presence on site to begin performing its contract with the contractor; a subcontractor's end date follows the same test for that subcontractor.","evidenceIds":["e4","e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026. Authentic publication, the French text and later amendments were not checked; current applicability unverified.","This decree does not itself set the notification deadline or content. Cross-check 2026-12-08: social-security-act-1969 art. 30bis § 7 (p-d256381376ae461ceb970f84, Justel text updated to 02.07.2026) requires the contractor to give the NSSO the information before starting the works ('alvorens de werken aan te vatten'), to notify further subcontractors in advance and to report the start and end dates; each subcontractor must first inform its contractor in writing; the content is left to the King. Art. 30ter § 7 and the NSSO's declaration-of-works instructions were not checked. Article 30, § 1 as quoted results from amendments in force 1 November 2013 and 1 January 2014.","Cross-check 2026-12-08: rsz-catena-chain-declaration-faq (RSZ guidance, not law; p-85f26ca7ca897d3fea272a0f, p-d18a234b5f012e7a559b194f, p-ac1b0827b605bb2838b9cc1b, p-b6db50a680cb8d09b84670a7, p-d82cab9b44277444b636d4dc) says: the contractor engaged by the principal declares the works electronically through the online service Aangifte van werken before the works start, at least 15 calendar days before for temporary or mobile sites and asbestos removal; subcontractors are added after the declaration is sent, and each sent declaration receives a declaration number; foreign contractors need a Belgian enterprise number to declare; works for a private natural person and subcontractors without staff must also be declared; the end date is provisional acceptance or contract end, and since 1 January 2025 at most one year after the start for continuous works, extendable yearly; subcontractors' intervention dates are for now optional. The 15-day lead time is not in art. 30bis, § 7 as archived and its legal basis was not traced here.","Cross-check 2026-12-08: programme-act-2026 art. 124 (p-6393a50b6bff817441c78085; Title 6, chapter 1, whose art. 129, p-47597634d45b168bbc6e784a, sets commencement by the King and at the latest 1 January 2027) adds to art. 31ter, § 2 of the Welfare at Work Act of 4 August 1996 a 7°: the identification number of the declaration of works under this article 30 must be part of each presence registration on a temporary or mobile site. checkinatwork-amendment-royal-decree-2026-09-16 art. 8 (p-58a882a36626cf89fd8e3060) brings Title 6, chapter 1 of that Act into force on 1 January 2027.","Contradiction: RSZ guidance gives 1 April 2027 as the date from which the online services Catena (chain declaration) and 'Check in and out at work' are used for works in immovable property and ready-mix concrete (rsz-catena-chain-declaration-faq p-1955a1c739da6f80118266e8; also rsz-ciao-who p-ca7a5fa56c2b3d01fc9fceec), whereas checkinatwork-amendment-royal-decree-2026-09-16 art. 8 (p-58a882a36626cf89fd8e3060) sets 1 January 2027 for the registration changes in Title 6, chapter 1 of the Programme Act of 30 May 2026. No archived instrument moving that date to 1 April 2027 was found by searching '1 april 2027'; liantis-checkinatwork-postponement-2026-09-11 (commentary, not law) reports only that RSZ confirmed the postponement. The guidance does not settle the law."],"jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-9e18ba031018c4a426eeaef5","quote":"Art. 30.§ 1. [1 Wanneer de in voornoemd artikel 30bis, § 1, 1°, of artikel 30ter, § 1, 1°, bedoelde werken of\ndiensten moeten worden uitgevoerd, moet de aannemer of diegene die met hem wordt gelijkgesteld de"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-9e18ba031018c4a426eeaef5","quote":"uitvoeringsbesluiten van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers\nbij de uitvoering van hun werk,]2 of bij artikel 30ter, § 7, van voormelde wet van 27 juni 1969 via elektronische\nweg, onder de vorm door de Rijksdienst voor Sociale Zekerheid opgelegd, meedelen aan de voormelde"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-9e18ba031018c4a426eeaef5","quote":"Rijksdienst. Na ontvangst van de inlichtingen deelt de Rijksdienst aan de aannemer of diegene die met hem wordt\ngelijkgesteld een identificatienummer mee.]1"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en\nde eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de\nonderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de\naannemer een aanvang te nemen."},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-247e9e1eca6f3df6fc129252","quote":"<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0701aa37-7621-499d-ac87-b74a2fa0608f

- inputSha256: `a81a79489e90eaf6d9fcfeb18ac821f480ceeaf15b327077cffe89eea0fb5609`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27/p-39545a52db508118056192e9 (context), royal-decree-2007-12-27/p-c965d1374b1549b8d5246d64 (cited), royal-decree-2007-12-27/p-043dc82d3e2cb88de31fdf2c (cited), royal-decree-2007-12-27/p-a54ee50b6b3feac572865b74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0701aa37-7621-499d-ac87-b74a2fa0608f","kind":"obligation","title":"Royal decree of 27 December 2007, article 23, last paragraph: RSZ may ask for information or documents showing the 30bis/30ter, § 4 withholding was applied correctly","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit"},{"id":"e2","sourceId":"royal-decree-2007-12-27","passageId":"p-c965d1374b1549b8d5246d64","quote":"moet blijken dat het bepaalde in [1 de voormelde artikelen 30bis, § 4, en 30ter, § 4,]1 correct werd toegepast."},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-043dc82d3e2cb88de31fdf2c","quote":"<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"The National Social Security Office (RSZ).","evidenceIds":["e1"]},"action":{"text":"May, where appropriate, ask for additional information or for documents showing that articles 30bis, § 4, and 30ter, § 4, of the Act of 27 June 1969 (withholding on payments to a contractor or subcontractor) were applied correctly.","evidenceIds":["e1","e2"]},"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Consolidated Justel version of the royal decree of 27 December 2007 (Numac 2007003609), incorporating amendments published up to 12 February 2026 (Justel copy dated 18-02-2026). Only the Dutch text was read; the authentic Gazette publications of the amending decrees and the French text were not checked; current applicability after 12 February 2026 unverified.","The text gives RSZ a power ('kan'); it does not name the addressee, a deadline, a retention period or the consequence of not answering. Kind 'obligation' is used for want of a 'power' kind. That a company should therefore keep invoices, certificates and payment proofs is an inference, not stated here.","The reference to article 30ter, § 4, comes from royal decree 2013-07-17/22 (in force 1 September 2013). The payment rule of the same article is in lk-0f5d6242-89f2-4bc3-b80d-c0f433a14b56, which mentions this paragraph only in a limitation.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): SUPERSEDES edge added to lk-49633d77-569c-4937-a61a-472a4634161d (art. 23 as first published, applied until 31 August 2013). Claims unchanged; the earlier formal review bound only the previous digest and is re-recorded after review."],"relationships":[{"type":"SUPERSEDES","target":"lk-49633d77-569c-4937-a61a-472a4634161d","evidenceIds":["e1","e2"],"note":"States the current last paragraph of art. 23 (RSZ may ask for further information or documents), extended to art. 30ter, § 4, by the royal decree of 17 July 2013 (in force 1 September 2013); the 2007 wording was a condition of lk-49633d77-569c-4937-a61a-472a4634161d. Claims of this record unchanged; only the relationship is added."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 23. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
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

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-1974-04-18 p-1a3a0aea0b02f5cc1199aad9 (context by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
Art. 13. <KB 1984-01-06/30, art. 1, 003> � 1. Onverminderd de toepassing van de bepalingen van dit hoofdstuk, blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
� 2. (In afwijking op � 1, is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38, � 2, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid der werknemers voor ��n, twee, drie, vier, vijf, zes, zeven, acht, negen feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft.) <KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>
� 3. (opgeheven) <KB 1989-03-23/30, art. 2, 004; Inwerkingtreding : 1989-01-01>
```

### royal-decree-1974-04-18 p-eaa5a941b4d0181223921aff (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
Art. 14. <KB 1989-03-23/30, art. 3, 004; Inwerkingtreding : 1989-01-01> (De werkgever blijft gehouden tot betaling van :
1� het loon voor ��n feestdag die valt in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van vijftien dagen tot ��n maand in dienst van de onderneming is gebleven;
2� het loon voor de feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van meer dan ��n maand in dienst van de onderneming is gebleven.
Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling.) <KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>
Behalve in het geval waarin de arbeidsovereenkomst zou be�indigd worden ten gevolge van een staking, is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst be�indigt zonder een dringende reden of wanneer de werkgever ze om een dringende reden be�indigt.
De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een nieuwe werkgever.
```

### royal-decree-1974-04-18 p-8644b7f4f5d8ce5d4fd1e20e (context by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
Art. 15. De werknemer die voor een feestdag een vergoeding ontvangt op grond van de wetgeving betreffende de arbeidsongevallen of van die inzake de beroepsziekten, heeft alleen maar recht op het verschil tussen het loon, berekend overeenkomstig de bepalingen van hoofdstuk II, en de vergoeding die ter uitvoering van de voornoemde wetgevingen wordt betaald.
HOOFDSTUK IV. _ Slotbepalingen.
```

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-12c0618a-796c-41e1-ab13-be9ff7674e12, lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c, lk-6414e384-75f4-46dc-bf49-b9036741f44e, lk-92450aa4-8507-4947-b844-562054873c27, lk-bf478044-7b14-4bab-8cff-9b3541f0a269, lk-c5d3d875-4102-4a46-9868-7628e0c4c1b0, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### royal-decree-2001-01-25 p-1a299f10fdf08b88d0bd075a (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-92450aa4-8507-4947-b844-562054873c27, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-8c2eb12451fe3457205a30cb (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4d3f747c-a7b6-46cc-a868-2d5ffe4fedb8, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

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

### royal-decree-2001-01-25 p-fb79ae6eddbc42fb278404ff (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 44. De bepalingen van deze afdeling zijn van toepassing op de tijdelijke of mobiele bouwplaatsen waar
werken door één of meerdere aannemers worden uitgevoerd.
Onderafdeling II. - Voorafgaande kennisgeving.
```

### royal-decree-2001-01-25 p-b8ea87726c4f20cd0f5d49b5 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 45. De bouwdirectie belast met de uitvoering, doet een voorafgaande kennisgeving vóór de opening van de
bouwplaats, wat betreft :
1° elke tijdelijke of mobiele bouwplaats waar één of meer werkzaamheden, opgesomd in artikel 26, § 1,
uitgevoerd worden en waarvan de totale duur vijf werkdagen overschrijdt.
2° elke tijdelijke of mobiele bouwplaats waarvan de vermoedelijke omvang van de werken beantwoordt aan deze
bedoeld in artikel 26, § 2.
Op tijdelijke of mobiele bouwplaatsen waar meerdere bouwdirecties belast met de uitvoering actief zijn, valt de in
het eerste lid bedoelde kennisgeving ten laste van elke bouwdirectie die als eerste activiteiten op de bouwplaats
uitvoert.
```

### royal-decree-2001-01-25 p-ebbae33986fe27251a586b60 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 46. De voorafgaande kennisgeving wordt ten minste vijftien kalenderdagen vóór het begin van de werken
op de bouwplaats gedaan aan de met het toezicht inzake arbeidsveiligheid belaste ambtenaar en bevat ten
minste de in de bijlage II van dit besluit opgesomde gegevens.
Een kopie van de voorafgaande kennisgeving moet zichtbaar op de bouwplaats op een voor het personeel
gemakkelijk toegankelijke plaats, worden aangeplakt ten minste tien kalenderdagen vóór het begin van de
werken.
```

### royal-decree-2001-01-25 p-54e4f87b862630a24c939b9b (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 47. In geval van onvoorziene en dringende werken, of in geval de periode tussen de ontvangst van de
opdracht en de datum van de effectieve aanvang der werken niet toelaat om de kennisgeving binnen de door
```

### royal-decree-2001-01-25 p-b06044e98c13158106d3f079 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
artikel 46 voorziene termijn te doen, wordt de voorafgaande kennisgeving vervangen door een mededeling aan
de met het toezicht inzake arbeidsveiligheid belaste ambtenaar, gedaan ten laatste de dag zelf van het begin van
de werken bij wijze van een geschikt middel.
Een kopie van de mededeling moet zichtbaar op de bouwplaats worden aangeplakt op een voor het personeel
gemakkelijk toegankelijke plaats, ten laatste de dag zelf van het begin van de werken.
De gegevens vervat in deze mededeling zijn dezelfde als deze van de bijlage II van dit besluit.
Onderafdeling III. - De overdracht, de terbeschikkingstelling en de opvraging van het postinterventiedossier.
```

### royal-decree-2001-01-25 p-396facc136866264919b5af9 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
Art. 48. Teneinde de nieuwe eigenaar inzonderheid toe te laten zijn toekomstige verplichtingen als
opdrachtgever van eventuele latere werken aan het bouwwerk uit te oefenen, overhandigt de persoon of
overhandigen de personen, die, bij elke gehele of gedeeltelijke overdracht van het bouwwerk, het bouwwerk
afstaan of overdragen, het postinterventiedossier aan de nieuwe eigenaar.
Deze overhandiging wordt in de akte die de overdracht bevestigt, opgetekend.
(In de gevallen van een overdracht van een bouwwerk of een deel ervan op het ogenblik dat de tijdelijke of
mobiele bouwplaats voor dit bouwwerk nog niet beëindigd is, wordt in de akte die de overdracht bevestigt,
vermeld dat de persoon die het bouwwerk afstaat of overdraagt, zich ertoe verbindt het postinterventiedossier
aan de nieuwe eigenaar te overhandigen, zodra de voorlopige oplevering, of bij ontstentenis, de oplevering van
het bouwwerk heeft plaats gehad.) <KB 2006-03-22/45, art. 5, 006; Inwerkingtreding : 22-04-2006>
Tevens houdt elke eigenaar van het geheel of een gedeelte van het bouwwerk een exemplaar van het
postinterventiedossier ter beschikking van elke persoon die hierin als opdrachtgever van latere werken aan het
bouwwerk mag optreden, inzonderheid, een huurder.
```

### royal-decree-2001-01-25 p-8fe690d4d0eedaf156ac250f (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
2° de informatie betreffende de aard en de plaats van aantoonbare of verborgen gevaren, inzonderheid
ingewerkte nutsleidingen;
3° de plannen die werkelijk met de uitvoering en de afwerking overeenstemmen;
4° de identificatie van de gebruikte materialen.
Deel D.
Samenstelling van de coördinatiestructuur gedefinieerd in artikel 3, 9°.
De coördinatiestructuur is samengesteld uit :
1° de opdrachtgever of zijn vertegenwoordiger;
2° de coordinator-verwezenlijking;
3° de aanwezige aannemers of hun vertegenwoordigers;
4° de bouwdirectie belast met de uitvoering;
5° de bouwdirectie belast met de controle op de uitvoering;
6° een vertegenwoordiger van elk comité voor preventie en bescherming op het werk, of bij ontstentenis, van
elke syndicale afvaardiging van de op de bouwplaats aanwezige aannemers;
7° indien nodig, de preventieadviseurs van de opdrachtgever en van de op de bouwplaats aanwezige
aannemers;
8° twee vertegenwoordigers van het comité voor Preventie en Bescherming op het werk van de onderneming
van de opdrachtgever, wanneer de tijdelijke of mobiele bouwplaats gelegen is in een instelling of een site waar de
opdrachtgever personeel tewerkstelt en waarvoor hij zulk comité heeft opgericht;
9° iedere andere persoon die door de opdrachtgever wordt uitgenodigd.
```

### royal-decree-2001-01-25 p-e6cbc79bc1407d213b786a00 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
----------
(1)<KB 2023-04-07/02, art. 2, 012; Inwerkingtreding : 15-04-2023>
Art. N2. Bijlage II. - Voorafgaande kennisgeving bedoeld in artikel 45.
1. Datum van de mededeling : ............................................
2. Volledig adres van de bouwplaats : ...................................
3. Opdrachtgever(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
4. Aard van het bouwwerk : ..............................................
5. Bouwdirectie(s) [naam/namen, adres(sen) en telefoon- en
faxnummer(s)] : ......................................................
6. Coordinator(en) inzake veiligheid en gezondheid tijdens de
uitwerkingsfase van het ontwerp van het bouwwerk [naam/namen,
adres(sen) en telefoon- en faxnummer(s)] : ...........................
7. Coordinator(en) inzake veiligheid en gezondheid tijdens de
verwezenlijkingsfase van het bouwwerk [naam/namen, adres(sen)
en telefoon- en faxnummer(s)] : ......................................
8. Vermoedelijke datum van aanvang der werkzaamheden op de
bouwplaats : .........................................................
9. Vermoedelijke duur van de werkzaamheden op de bouwplaats : ...........
10. Vermoedelijk maximumaantal werknemers op de bouwplaats : ............
```

### royal-decree-2001-01-25 p-e0d77b090b8c33697bdc9024 (cited by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
11. Gepland aantal ondernemingen en zelfstandigen op de
bouwplaats : ........................................................
12. Identificatie van de reeds geselecteerde ondernemingen : ............
Art. N3. Bijlage III. - Minimumvoorschriften inzake veiligheid en gezondheid van toepassing op bouwplaatsen,
zoals bedoeld in artikel 50.
Art. 1N3. Deel A. - Algemene minimumvoorschriften voor de arbeidsplaatsen op bouwplaatsen.
1. Stabiliteit en stevigheid.
1. a. De materialen, de outillage en algemeen gesproken elk element dat bij welke verplaatsing dan ook de
veiligheid en gezondheid van de werknemers in gevaar kan brengen, moeten op passende veilige wijze worden
gestabiliseerd.
1. b. De toegang tot elke oppervlakte bestaande uit materialen die onvoldoende weerstand bieden, is slechts
toegestaan indien de benodigde uitrusting of passende middelen worden geleverd om de werkzaamheden op
een veilige manier te verwezenlijken.
2. Installaties voor energiedistributie.
2. a. Deze installaties dienen zodanig te zijn ontworpen en uitgevoerd en te worden gebruikt dat zij geen brand-
of ontploffingsgevaar opleveren en dat personen op afdoende wijze worden beschermd tegen het gevaar van
elektrocutie door directe of indirecte aanraking.
2. b. Bij het ontwerp, de uitvoering en de keuze van het materiaal en de beschermingsvoorzieningen dient
rekening te worden gehouden met de aard en het vermogen van de verdeelde energie, externe invloeden en de
deskundigheid van de personen die tot delen van de installatie toegang hebben.
```

### royal-decree-2001-01-25 p-2ac04420af2993712dc95de3 (context by lk-5bcadd74-2be4-46cd-bb8a-9dbe972f408c)

```text
3. Vluchtroutes en nooduitgangen.
3. a. Vluchtroutes en nooduitgangen dienen vrij te zijn van obstakels en via de kortste weg naar een
veiligheidszone te voeren.
Pagina 28 van 37 Copyright Belgisch S taatsblad 18-04-2023
3. b. Bij gevaar moeten alle werkplekken snel en onder maximale veiligheidsomstandigheden kunnen worden
geëvacueerd.
3. c. Het aantal, de verdeling en de afmetingen van de vluchtroutes en uitgangen zijn afhankelijk van de
bestemming, de outillage en de afmetingen van de bouwplaats en de ruimten alsmede van het maximale aantal
personen dat zich aldaar kan ophouden.
3. d. De specifieke vluchtroutes en nooduitgangen dienen gemarkeerd te zijn in overeenstemming met de
bepalingen betreffende de veiligheids- of gezondheidssignalering op het werk.
Deze markering dient duurzaam te zijn en op daarvoor in aanmerking komende plaatsen te worden
aangebracht.
3. e. De vluchtroutes en nooduitgangen alsmede de verkeersroutes en de deuren die daarop uitkomen dienen
vrij te zijn van obstakels zodat ze te allen tijde zonder belemmeringen kunnen worden gebruikt.
3. f. Vluchtroutes en nooduitgangen waar verlichting noodzakelijk is, dienen te worden voorzien van een
veiligheidsverlichting die bij het uitvallen van de elektrische stroom voldoende lichtsterkte bezit.
4. Brandmelding en -bestrijding.
4. a. Afhankelijk van de kenmerken van de bouwplaats en de afmetingen en het gebruik van de ruimten, de
aanwezige uitrusting, de fysische en chemische eigenschappen van de aanwezige stoffen of materialen alsmede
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

### royal-decree-2007-12-27 p-39545a52db508118056192e9 (context by lk-0701aa37-7621-499d-ac87-b74a2fa0608f)

```text
§ 3. Wanneer het gestorte bedrag geheel of gedeeltelijk is aangewend overeenkomstig het voornoemde artikel
406, §§ 1 en 2, geeft de ontvanger daarvan binnen de in § 2 bedoelde termijn kennis aan de aanvrager met
vermelding van alle gegevens omtrent de aangezuiverde schulden. ".
Afdeling 2. - Sociale Zekerheid.
```

### royal-decree-2007-12-27 p-c965d1374b1549b8d5246d64 (cited by lk-0701aa37-7621-499d-ac87-b74a2fa0608f)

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

### royal-decree-2007-12-27 p-043dc82d3e2cb88de31fdf2c (cited by lk-0701aa37-7621-499d-ac87-b74a2fa0608f)

```text
(1)<KB 2013-07-17/22, art. 4, 005; Inwerkingtreding : 01-09-2013>
(2)<KB 2026-02-04/02, art. 3, 012; Inwerkingtreding : 15-12-2025>
```

### royal-decree-2007-12-27 p-a54ee50b6b3feac572865b74 (context by lk-0701aa37-7621-499d-ac87-b74a2fa0608f, lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a)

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

### royal-decree-2007-12-27 p-c239040729e2b95b2c9be4ce (cited by lk-43246147-c5d2-4f78-bd91-ed50c6db27ca, lk-4f516d9d-fa95-46a2-809a-b8ec56cba63a)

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

