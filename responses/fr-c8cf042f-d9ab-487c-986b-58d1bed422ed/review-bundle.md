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
  "seconds": 9.3,
  "detail": "run by the remote factory executor at 2fcc36f99cd098ad9c684b3db2c2a3f8ad95fa50"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 2fcc36f99cd098ad9c684b3db2c2a3f8ad95fa50"
 }
]
```

## lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9

- inputSha256: `40253fb8d6f89e5d8341293756ecbc62342112a5e52bbc9502eea930d43a3b3d`
- dependencyDigests: `{"lk-2ad3be53-a61f-4bc4-802d-704827eb38d3": "b316bb3c10a96145cc3fd334cebca1a8f6d206ecd006ca01be5ba378cc952477"}`
- passages: wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (context), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (cited), wellbeing-at-work-code-2017/p-7163b0b86fb5754f16358435 (context), wellbeing-at-work-code-2017/p-d3daaf80c2ad935e4bc24e58 (context), wellbeing-at-work-code-2017/p-d10af1365064075f10b739fa (cited), wellbeing-at-work-code-2017/p-8f32f9af6e007a9277d34506 (context), wellbeing-at-work-code-2017/p-0b2b9e6c44b5df1da858196e (context), wellbeing-at-work-code-2017/p-076db34b10e8c097ef805278 (cited), wellbeing-at-work-code-2017/p-dd6fe646ac7e3baeccbf39c2 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9","kind":"obligation","title":"Lead: health surveillance is carried out when air lead exceeds 0.015 mg/m3 (time-weighted over 40 hours a week), when a blood lead above 9 micrograms Pb per 100 ml is measured in an individual worker, and for female workers of childbearing age, unless the art. VI.1-14 slight-risk exception applies (Codex annex VI.1-2, point 1, b; arts. VI.1-37 and VI.1-14)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Lood en de anorganische verbindingen daarvan"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Gezondheidstoezicht wordt uitgeoefend in de volgende gevallen:"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"wanneer de blootstelling aan loodconcentratie in de lucht groter is dan 0,015 mg/m3, berekend als een tijdgewogen gemiddelde over 40 uur per week;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"wanneer een bloedloodgehalte van meer dan 9"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Pb/100 ml bloed wordt gemeten bij individuele werknemers;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"bij werkneemsters in de vruchtbare leeftijd."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d10af1365064075f10b739fa","quote":"Wanneer een bindende biologische grenswaarde is vastgesteld zoals bepaald in bijlage VI.1-2, is het gezondheidstoezicht verplicht voor het werken met het betrokken chemisch agens, overeenkomstig de in diezelfde bijlage bepaalde procedures."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"Wanneer uit de resultaten van de in artikel VI.1-6 bedoelde risicoanalyse blijkt dat er, gelet op de hoeveelheden van een gevaarlijk chemisch agens die op de arbeidsplaats aanwezig zijn, slechts een gering risico voor"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"en dat de overeenkomstig de artikelen VI.1-11 en VI.1-12 genomen maatregelen voldoende zijn om dit risico terug te dringen, zijn de maatregelen, opgesomd in de hoofdstukken IV, V en IX van deze titel niet van toepassing."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"In geval de resultaten van deze risicoanalyse door de werknemersvertegenwoordigers in het Comit"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-076db34b10e8c097ef805278","quote":"<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"Employer whose workers are exposed to lead and its inorganic compounds (art. VI.1-37 places the duty to arrange health surveillance on the employer).","evidenceIds":["e1","e7"]},"action":{"text":"Has health surveillance carried out for lead-exposed workers in each of the listed cases, according to the annex procedures.","evidenceIds":["e2","e7"]},"conditions":[{"text":"Any one of: air lead exposure above 0.015 mg/m3 as a 40-hour weekly time-weighted average; a blood lead above 9 micrograms Pb/100 ml measured in an individual worker; the worker is a female worker of childbearing age.","evidenceIds":["e3","e4","e5","e6"]}],"exceptions":[{"text":"Art. VI.1-14: where the results of the art. VI.1-6 risk analysis show that, given the quantities of the hazardous chemical agent present at the workplace, there is only a slight risk and the measures taken under arts. VI.1-11 and VI.1-12 suffice to reduce it, the measures of chapters IV, V and IX of title VI.1 do not apply; chapter IX (health surveillance) holds art. VI.1-37, through which these annex cases apply. If the workers' representatives in the Committee contest those results, art. VI.1-18, third and fourth paragraphs, applies (not stated here).","evidenceIds":["e10","e11","e12","e7"]}],"timing":[{"text":"According to the Justel amendment note (an annotation), the annex text comes from the royal decree of 25 May 2026, in force 13 June 2026.","evidenceIds":["e9"]}],"quantities":[{"text":"0.015 mg/m3 air (40-hour weekly time-weighted average); 9 micrograms Pb per 100 ml blood (the micro sign is a replacement character; quotes stop before it).","evidenceIds":["e3","e4","e5"]}],"limitations":["Split in LR5 improvement 2026-12-12 from lk-6d225808-837d-40a6-bcb3-be512f2cbf43 (research package rq-1b24a6ee7bf1ffea294c62cee70d27e0). Passages cited: p-aad7eb694cd48c5cfc8c5ce4 (annex VI.1-2), p-d10af1365064075f10b739fa (Art. VI.1-37).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 16 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. VI.1-37 (p-d10af1365064075f10b739fa) is also modelled in lk-2ad3be53-a61f-4bc4-802d-704827eb38d3 (successor of the split lk-1d8c296b-7d98-4806-acca-83585eed0e1b). Title 1 of book VI applies where chemical agents are or may be present at the workplace (art. VI.1-1) and names no construction-site exclusion. Relevant to renovation work removing old lead paint. Flie should not store blood values; at most that a worker is in a surveillance group, and a worker's sex or childbearing age is sensitive data Flie should not infer.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12 (run-lr5-opus-w4-13f4-imp): split from the compound record lk-6d225808-837d-40a6-bcb3-be512f2cbf43, which two independent LR5 reviews found joined the limit value, the surveillance triggers, the employer's measures for female workers and the occupational physician's actions (ATOMICITY, MAJOR).","Art. VI.1-37, fourth paragraph, also requires workers to be informed of the surveillance obligation before being given a task with a risk of exposure; that duty is stated in lk-2ad3be53-a61f-4bc4-802d-704827eb38d3 and is no longer a claim of this record.","LR5 improvement 2026-12-16 (run-lr5-opus-w13-874b-fix): added the slight-risk exception of art. VI.1-14 after a blind final review (run-lr5-opus-w13-874b-fb) found the exceptions array empty, and limited the action and timing to the annex point 1(b) surveillance, leaving the information duty to lk-2ad3be53 (final review run-lr5-opus-w13-874b-fa, ATOMICITY)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d225808-837d-40a6-bcb3-be512f2cbf43","evidenceIds":["e1"],"note":"Atomic successor of the compound record."},{"type":"DEPENDS_ON","target":"lk-2ad3be53-a61f-4bc4-802d-704827eb38d3","evidenceIds":["e7"],"note":"The annex triggers apply through art. VI.1-37, third and fourth paragraphs, which the target, a successor of the split lk-1d8c296b-7d98-4806-acca-83585eed0e1b, models."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e13","e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-2, Art. VI.1-37, Art. VI.1-14. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c111fa99-cc91-4182-b68b-467fee4ad01b

- inputSha256: `500c8fbe322226b625d0825679aab770c208d0054901d586ce1370dee0d76280`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (context), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (cited), wellbeing-at-work-code-2017/p-7163b0b86fb5754f16358435 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c111fa99-cc91-4182-b68b-467fee4ad01b","kind":"obligation","title":"Lead: where blood lead in a female worker of childbearing age exceeds the 4.5 micrograms Pb per 100 ml guidance value, the occupational physician may propose more frequent health surveillance, informs the worker and asks her consent to pass the information, with an explanation of possible consequences, to her treating physician (Codex annex VI.1-2, point 1, footnote (*), 2° and 3°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Lood en de anorganische verbindingen daarvan"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Als het loodgehalte in het bloed bij deze werkneemsters hoger is dan deze biologische richtwaarde:"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"kan de arbeidsarts voorstellen om de frequentie van het gezondheidstoezicht voor deze werkneemsters te verhogen, en"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"informeert de arbeidsarts de werkneemster hierover, en vraagt hij haar toestemming om deze informatie, met inbegrip van een toelichting over de mogelijke gevolgen, aan haar behandelend arts te bezorgen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"niet hoger is dan de biologische richtwaarde van 4,5"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Er wordt aanbevolen dat het loodgehalte in het bloed bij werkneemsters in de vruchtbare leeftijd"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>"}],"actor":{"text":"The occupational physician (arbeidsarts) responsible for the health surveillance of lead-exposed female workers of childbearing age.","evidenceIds":["e1","e3","e4"]},"action":{"text":"May propose increasing the frequency of health surveillance for these workers; informs the worker that her blood lead exceeds the guidance value and asks her consent to send this information, including an explanation of the possible consequences, to her treating physician.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The blood lead of a female worker of childbearing age is above the recommended biological guidance value of 4.5 micrograms Pb/100 ml.","evidenceIds":["e2","e5","e6"]}],"timing":[{"text":"According to the Justel amendment note (an annotation), the annex text comes from the royal decree of 25 May 2026, in force 13 June 2026.","evidenceIds":["e7"]}],"limitations":["Split in LR5 improvement 2026-12-12 from lk-6d225808-837d-40a6-bcb3-be512f2cbf43 (research package rq-1b24a6ee7bf1ffea294c62cee70d27e0). Passages cited: p-aad7eb694cd48c5cfc8c5ce4.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The proposal of more frequent surveillance is a power ('kan'), the information and the consent request are duties. Transmission to the treating physician depends on the worker's consent. The employer's measures under 1° of the same footnote are in the sibling successor lk-dfa12874-d14f-4f9a-9191-02b0c828c721. Flie has no role in this medical exchange and should not store blood values.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12 (run-lr5-opus-w4-13f4-imp): split from the compound record lk-6d225808-837d-40a6-bcb3-be512f2cbf43, which two independent LR5 reviews found joined the limit value, the surveillance triggers, the employer's measures for female workers and the occupational physician's actions (ATOMICITY, MAJOR)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d225808-837d-40a6-bcb3-be512f2cbf43","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dfa12874-d14f-4f9a-9191-02b0c828c721

- inputSha256: `67f0277160c6cd0def756ebc4115d6c43e9e869f51b6d8b7634803ae233d7d71`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-61ba61891c816dffa450336c (context), wellbeing-at-work-code-2017/p-aad7eb694cd48c5cfc8c5ce4 (cited), wellbeing-at-work-code-2017/p-7163b0b86fb5754f16358435 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfa12874-d14f-4f9a-9191-02b0c828c721","kind":"obligation","title":"Lead: where blood lead in a female worker of childbearing age exceeds the recommended biological guidance value of 4.5 micrograms Pb per 100 ml, the employer takes appropriate technical, organisational and hygiene measures to lower it (Codex annex VI.1-2, point 1, footnote (*), 1°)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Lood en de anorganische verbindingen daarvan"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Er wordt aanbevolen dat het loodgehalte in het bloed bij werkneemsters in de vruchtbare leeftijd"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"niet hoger is dan de biologische richtwaarde van 4,5"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"Als het loodgehalte in het bloed bij deze werkneemsters hoger is dan deze biologische richtwaarde:"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"neemt de werkgever passende technische, organisatorische en hygi"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"nische maatregelen om ervoor te zorgen dat het loodgehalte in het bloed bij deze werkneemsters daalt en"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aad7eb694cd48c5cfc8c5ce4","quote":"<KB 2026-05-25/09, art. 3, 034; Inwerkingtreding : 13-06-2026>"}],"actor":{"text":"Employer of female workers of childbearing age exposed to lead and its inorganic compounds.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Takes appropriate technical, organisational and hygiene measures to ensure that the blood lead of these workers decreases.","evidenceIds":["e5","e6"]},"conditions":[{"text":"The blood lead of a female worker of childbearing age is above the biological guidance value of 4.5 micrograms Pb/100 ml. The guidance value itself is a recommendation ('Er wordt aanbevolen'), not a binding limit value.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"According to the Justel amendment note (an annotation), the annex text comes from the royal decree of 25 May 2026, in force 13 June 2026.","evidenceIds":["e7"]}],"quantities":[{"text":"Biological guidance value 4.5 micrograms Pb per 100 ml blood (the micro sign is a replacement character; the quote stops before it).","evidenceIds":["e3"]}],"limitations":["Split in LR5 improvement 2026-12-12 from lk-6d225808-837d-40a6-bcb3-be512f2cbf43 (research package rq-1b24a6ee7bf1ffea294c62cee70d27e0). Passages cited: p-aad7eb694cd48c5cfc8c5ce4.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The occupational physician's actions under the same footnote (2° and 3°) are in the sibling successor lk-c111fa99-cc91-4182-b68b-467fee4ad01b. The garbled 'hygiënische' is quoted in two parts. Flie should not store blood values or infer a worker's childbearing age.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12 (run-lr5-opus-w4-13f4-imp): split from the compound record lk-6d225808-837d-40a6-bcb3-be512f2cbf43, which two independent LR5 reviews found joined the limit value, the surveillance triggers, the employer's measures for female workers and the occupational physician's actions (ATOMICITY, MAJOR)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d225808-837d-40a6-bcb3-be512f2cbf43","evidenceIds":["e1"],"note":"Atomic successor of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-13","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.1-2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9dfbc8ff-a684-4eb9-b323-46f2c9b6fa94

- inputSha256: `3021e9eb606c00a8ec5ec766aa9be470fb9aebc14cc8f2b2e6bd47873087c57e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5f1e174b799881b86cb5d4cd (context), wellbeing-at-work-code-2017/p-b3272ba0eb4173617d05fd2b (cited), wellbeing-at-work-code-2017/p-9c12859718889ab867bf8fec (cited), wellbeing-at-work-code-2017/p-9d985b08439fc581460de921 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9dfbc8ff-a684-4eb9-b323-46f2c9b6fa94","kind":"obligation","title":"Asbestos inventory work can expose to asbestos, so Codex book VI title 3 applies to it; the inventory taker must have equipment to take representative samples, avoid cross-contamination and protect himself, such as a full-face mask with P3 filter and fan unit in containment, a half mask with P3 filter for destructive investigation, disposable overalls, a vacuum cleaner with absolute filter and barrier tape (Codex annex VI.3-5)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b3272ba0eb4173617d05fd2b","quote":"Asbestinventarisering kan aanleiding geven tot blootstelling aan asbest : bijgevolg dienen de bepalingen van boek VI, titel 3 van de codex over het welzijn op het werk toegepast te worden bij asbestinventariseringswerkzaamheden."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b3272ba0eb4173617d05fd2b","quote":"De inventariseerder heeft de vereiste uitrusting ter beschikking om representatieve monsters te nemen, kruisebesmetting tussen monsters te voorkomen, de omgeving niet contamineren en zichzelf te beschermen :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b3272ba0eb4173617d05fd2b","quote":"Volgelaatsmasker / P3 filter met aanblaasunit (bij onderzoek in containment)"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b3272ba0eb4173617d05fd2b","quote":"Halfgelaatsmasker P3 filter (bij destructief onderzoek en monsternames)"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b3272ba0eb4173617d05fd2b","quote":"Stofzuiger met absoluutfilter"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b3272ba0eb4173617d05fd2b","quote":"Wegwerpoverall"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b3272ba0eb4173617d05fd2b","quote":"Afzetband / asbestlint"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9c12859718889ab867bf8fec","quote":"<Ingevoegd bij KB 2023-02-12/02, art. 16, 021; Inwerkingtreding : 09-03-2023>"}],"actor":{"text":"Asbestos inventory taker (and the employer of one).","evidenceIds":["e2"]},"action":{"text":"Apply book VI title 3 to inventory work and have the equipment needed for representative sampling without cross-contamination and with self-protection, including the listed respiratory protection, disposable overalls, an absolute-filter vacuum cleaner and barrier tape.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passages cited: p-b3272ba0eb4173617d05fd2b.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Only the start of annex VI.3-5 is in this passage; the sampling method itself continues in passages not assigned. Existing propositions from the asbestos FAQ and the royal decree of 19 December 2025 cover who may draw up inventories (for example lk-59644f39-16ff-456e-b9ff-b6c1fc3d78bd).","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-03-09","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.3-5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-de868649-83c3-4e2d-a304-72bbb714022f

- inputSha256: `e4e6be53a5b602756a61fb3ab3a34ef8befe9027845debb5db4a31761ce4870b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5bb591b9e4c5200eb9e12aed (context), wellbeing-at-work-code-2017/p-1c67d6e7c728f1ce7b3ae9ce (cited), wellbeing-at-work-code-2017/p-2b7126437dc6e0a17eee30d3 (context), wellbeing-at-work-code-2017/p-9d985b08439fc581460de921 (context), wellbeing-at-work-code-2017/p-a2a55746f9a8cda20111157c (cited), wellbeing-at-work-code-2017/p-fbdb98407469154f1598eb6d (context), wellbeing-at-work-code-2017/p-978a7f39c401646ab7c828c8 (context), wellbeing-at-work-code-2017/p-255f3e3cc540e047213b6c92 (cited), wellbeing-at-work-code-2017/p-1cd3cdbc6e3098192a3d1c97 (cited), wellbeing-at-work-code-2017/p-72e97cdb7fbaa679f6b0c058 (cited), wellbeing-at-work-code-2017/p-26b62002128c9ed1198f9185 (cited), wellbeing-at-work-code-2017/p-7e2318c5150cb3df83bb4440 (context), wellbeing-at-work-code-2017/p-815fa7730379833a757b4fd9 (context), wellbeing-at-work-code-2017/p-e0979d3d1734d63cf7576deb (context), wellbeing-at-work-code-2017/p-c96636cc1bcda838b55e95e5 (cited), wellbeing-at-work-code-2017/p-86dcc734763e937c3bf00903 (context), wellbeing-at-work-code-2017/p-45a98a69b63c4a1f4588852e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de868649-83c3-4e2d-a304-72bbb714022f","kind":"obligation","title":"An asbestos remover's technical referential must include a written notification procedure; the notification to the administration and to the client employer contains at least the site location and zones, the asbestos types and quantities, the works and processes, a list of persons likely to work there with their individual training certificates and last health-assessment date, the start date and duration, the exposure-limiting measures and equipment, the laboratory and the identity and contact details of the site manager, company managers and client (Codex annex VI.4-2, point 1.6.1)","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"Een document dat de procedure voor melding aan de bevoegde administratie en aan de werkgever die opdrachtgever van de werken is, beschrijft. De melding omvat ten minste de volgende inlichtingen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"de ligging van de bouwplaats, de plaats waar de werkzaamheden worden verricht en, indien relevant, de specifieke zones waar de werkzaamheden plaatsvinden;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"het aantal betrokken personen: een lijst van de personen die waarschijnlijk op de plaats in kwestie zullen werken, hun individuele opleidingsgetuigschriften en in voorkomend geval, de datum van hun laatste gezondheidsbeoordeling"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"de begindatum van de werken, alsmede de duur ervan;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"de identificatie van het laboratorium bedoeld in artikel VI.3-18;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"de identiteit en contactgegevens van de werfleider, de bedrijfsverantwoordelijken en de opdrachtgever van de werken. S"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a2a55746f9a8cda20111157c","quote":"Technisch referentieel bedoeld in artikel VI.4-4,"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"de gebruikte of gehanteerde soorten en hoeveelheden asbest en de beschrijving van het asbest waaraan de werknemers kunnen worden blootgesteld;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"de verrichte werkzaamheden en toegepaste proc"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1c67d6e7c728f1ce7b3ae9ce","quote":"de maatregelen die zijn genomen om de blootstelling van de werknemers aan asbest te beperken, met inbegrip van een overzicht van de gebruikte uitrusting;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"aantonen over de technische en organisatorische onderlegdheid te beschikken om, wat betreft de gekozen soorten technieken voor sloop- of asbestverwijderingswerken"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"het referentieel te kunnen naleven bedoeld in bijlage VI.4-2;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2, wat betreft de techniek van de eenvoudige handelingen"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c96636cc1bcda838b55e95e5","quote":"(1)<KB 2025-12-19/29, art. 57, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c96636cc1bcda838b55e95e5","quote":"<KB 2025-12-19/29, art. 57, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1cd3cdbc6e3098192a3d1c97","quote":"<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-26b62002128c9ed1198f9185","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"An undertaking applying for or holding recognition for asbestos demolition or removal, which must show that it can comply with this technical referential for the techniques named in its application (art. VI.4-4, 3°); and an undertaking doing demolition or removal by the simple-handling technique, which must be able to comply with it for that technique (art. VI.4-21, 2°), including an employer doing such work only in its own undertaking under art. VI.4-20, second paragraph.","evidenceIds":["e7","e12","e13","e14","e15"]},"action":{"text":"Keep a written document describing the notification procedure to the competent administration and the client employer; each notification contains at least the listed data, including the list of persons likely to work on the site with their training certificates and, where applicable, the date of their last health assessment.","evidenceIds":["e1","e2","e9","e10","e3","e4","e11","e5","e6"]},"conditions":[{"text":"The referential is a condition of recognition or of the right to use the simple-handling technique, not a free-standing duty of every undertaking that meets asbestos.","evidenceIds":["e12","e13","e14"]}],"timing":[{"text":"Annex VI.4-2 as replaced by the royal decree of 19 December 2025 (art. 57), in force 22 December 2025. Point 1.6.1 itself sets no deadline.","evidenceIds":["e16"]}],"limitations":["Research package rq-1b24a6ee7bf1ffea294c62cee70d27e0. Passages cited: p-a2a55746f9a8cda20111157c, p-1c67d6e7c728f1ce7b3ae9ce.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Training hours, refresher and the site register in the same annex are already covered by lk-cc437424-1686-4550-a92c-70dab1f9bca0 and lk-94216ba2-5791-4da8-b439-1ebd8c451085 (royal decree of 19 December 2025); the notification itself by lk-9712fb75-c4c4-4342-86ac-2ef2135376a4. \"S\" marks documents kept at the head office. For Flie: a site crew list with training proof dates is the kind of data this notification needs; Flie must not file it.","LR5 improvement 2026-12-15: removed the timing claim and its quote from point 2.1.3 (validation of general work methods within two years after the notification), which belongs to the simple-handling technical requirements, not to the point 1.6.1 notification procedure; both blind Opus initial reviews (run-lr5-opus-w5-2032-a and -b) found it misattributed.","LR5 improvement 2026-12-15: actor now states that the referential is a recognition condition (art. VI.4-4, 3°) and a condition for simple handling (arts. VI.4-20 and VI.4-21, 2°); added the version of the annex (royal decree of 19 December 2025, in force 22 December 2025, passage p-c96636cc1bcda838b55e95e5).","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e17","e18","e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVI.4-2, Art. VI.4-4, Art. VI.4-21, Art. VI.4-20. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0

- inputSha256: `d96f03d7b5586e3ad8581c38fc29ddd716a6684738b5e11d6d90db1d84227843`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-86dcc734763e937c3bf00903 (context), wellbeing-at-work-code-2017/p-01311236219cf1a29236daf5 (cited), wellbeing-at-work-code-2017/p-9975648468976dfda83dc37e (context), wellbeing-at-work-code-2017/p-42d5e1f238306a45eb0e9092 (context), wellbeing-at-work-code-2017/p-5a8148887b3828d1b19372f6 (cited), wellbeing-at-work-code-2017/p-e06c189fdf9cfc2e351ba298 (context), wellbeing-at-work-code-2017/p-c7efb813696e1e256be0f414 (context), wellbeing-at-work-code-2017/p-8d3e11e97d09572c71303f50 (cited), wellbeing-at-work-code-2017/p-f310fdba0199d0777d98f509 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0","kind":"obligation","title":"Codex on well-being at work annex VII.1-1, introduction point 2: the classification of biological agents assumes healthy workers, so the employer's risk analysis must also take account of the increased risk for workers with higher susceptibility, for example from pre-existing disease, medication, immune disorders, pregnancy or breastfeeding","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-01311236219cf1a29236daf5","quote":"Bij het opstellen van de lijst is uitgegaan van de werking van de agentia op gezonde werknemers."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-01311236219cf1a29236daf5","quote":"Er is niet specifiek rekening gehouden met bijzondere effecten op personen met een eventuele verhoogde vatbaarheid als gevolg van bijvoorbeeld pre-existente ziekte, medicijngebruik, stoornissen van het immuunsysteem, zwangerschap of borstvoeding."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-01311236219cf1a29236daf5","quote":"Ook met het verhoogde risico voor dergelijke werknemers dient bij de risicoanalyse rekening te worden gehouden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5a8148887b3828d1b19372f6","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8d3e11e97d09572c71303f50","quote":"<KB 2020-11-23/03, art. 2, 013; Inwerkingtreding : 06-12-2020>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer carrying out the risk analysis for work where workers are or may be exposed to biological agents (book VII title 1, art. VII.1-1).","evidenceIds":["e3","e4"]},"action":{"text":"In the risk analysis, take account of the increased risk for workers with possibly higher susceptibility, for example from pre-existing disease, medication, immune-system disorders, pregnancy or breastfeeding, for whom the classification was not specifically made.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope of book VII title 1 (art. VII.1-1): work where workers are or may be exposed to biological agents through their work.","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-12: split from lk-b7246092-45ee-4c43-8cf9-a42ea1611f3e after two independent LR5 reviews (ATOMICITY, MAJOR); quotes re-verified against the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 12 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The risk-analysis articles of book VII title 1 (arts. VII.1-3 and following) and the maternity-protection rules were not read for this proposition.","Classification context, not a condition or exception of this duty: the annex introduction (point 3, same passage) says biological agents not classified in group 2, 3 or 4 are not automatically in group 1.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b7246092-45ee-4c43-8cf9-a42ea1611f3e","evidenceIds":["e1"],"note":"Atomic successor: the susceptibility point of the annex introduction, separated from the retention note D."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-06","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. NVII.1-1, Art. VII.1-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9f041e57-2cd4-41f0-8d60-640eb022db1f

- inputSha256: `f394307254ce2b9f3de6bc8ff6c443726f16e70c0d22d6163bce2ab552d21c48`
- dependencyDigests: `{"lk-04bd344e-be10-4605-959a-2175a960d902": "4cb915a2fc9777ab4f3f7a7642437d3ede8fdfe7e3d9ada9ca3b566d14e2ad53", "lk-d30a1b50-7558-4de1-9d41-7b0b88db4b76": "bacf4982a20e04f21ce01a2a1f5b964bfeef87fb4d8ddea1ce07ce585df84e8b"}`
- passages: wellbeing-at-work-code-2017/p-01311236219cf1a29236daf5 (context), wellbeing-at-work-code-2017/p-9975648468976dfda83dc37e (cited), wellbeing-at-work-code-2017/p-574ab198184a62b6cc9ca565 (context), wellbeing-at-work-code-2017/p-4a7c418b2750113797b2d824 (cited), wellbeing-at-work-code-2017/p-da06249398f2b0290dc7ce3c (cited), wellbeing-at-work-code-2017/p-939f778ab5a640532927e9c8 (context), wellbeing-at-work-code-2017/p-4953087724ae13c214291915 (context), wellbeing-at-work-code-2017/p-ee077b1b70ee34f7e9520e45 (context), wellbeing-at-work-code-2017/p-edf28d32bf0df7f72e2dab72 (cited), wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-c7efb813696e1e256be0f414 (context), wellbeing-at-work-code-2017/p-8d3e11e97d09572c71303f50 (cited), wellbeing-at-work-code-2017/p-f310fdba0199d0777d98f509 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f041e57-2cd4-41f0-8d60-640eb022db1f","kind":"obligation","title":"Codex on well-being at work annex VII.1-1, note D: for the biological agents marked D, the list of exposed workers must be kept longer than ten years after the last known exposure; the list itself and its retention periods are set by arts. VII.1-10 and VII.1-11 (recorded in lk-d30a1b50-7558-4de1-9d41-7b0b88db4b76), and for work with only unintended exposure those articles apply unless the risk assessment shows this is not necessary (art. VII.1-18)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9975648468976dfda83dc37e","quote":"D: De lijst van aan dit biologische agens blootgestelde werknemers dient langer dan tien jaar na de laatste bekende blootstelling te worden bewaard"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da06249398f2b0290dc7ce3c","quote":"De lijst wordt in de hoofdzetel van het departement of de afdeling belast met het medisch toezicht van de interne of externe dienst van de werkgever bewaard gedurende ten minste tien jaar na het einde van de blootstelling."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da06249398f2b0290dc7ce3c","quote":"De lijst wordt op dezelfde plaats gedurende een periode van dertig jaar na de laatst bekende blootstelling bewaard ingeval het gaat om blootstellingen die kunnen resulteren in infecties die:"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4a7c418b2750113797b2d824","quote":"een naamlijst bij van de werknemers die de in artikel VII.1-4 bedoelde werkzaamheden verrichten en die worden blootgesteld aan biologische agentia van groep 3 of 4,"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8d3e11e97d09572c71303f50","quote":"<KB 2020-11-23/03, art. 2, 013; Inwerkingtreding : 06-12-2020>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The department or section in charge of medical surveillance of the employer's internal or external prevention service, which keeps the list; the employer keeps the list at the workplace under art. VII.1-10.","evidenceIds":["e2","e4"]},"action":{"text":"For agents marked D, keep the list of exposed workers longer than ten years after the last known exposure. Read with art. VII.1-11, second paragraph, this presumably means thirty years after the last known exposure where the exposure may result in infections that are persistent or latent, recognisable only many years later, of particularly long incubation, recurrent despite treatment, or with serious long-term effects; linking note D to those cases is an interpretation.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The list concerns only workers performing the activities of art. VII.1-4 who are exposed to biological agents of group 3 or 4 (art. VII.1-10).","evidenceIds":["e4"]}],"exceptions":[{"text":"Where the results of the risk analysis show that the activity does not involve a deliberate intention to work with or use a biological agent but may cause unintended exposure of workers, the employer applies arts. VII.1-10 to VII.1-13 (the exposed-worker list and its keeping) unless the risk assessment shows this is not necessary (art. VII.1-18, first paragraph, as replaced by the royal decree of 6 October 2024, in force 31 October 2024). If the risk assessment so shows, no list need be kept and note D does not come into play; recorded in lk-04bd344e-be10-4605-959a-2175a960d902.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Agents marked D: longer than ten years after the last known exposure (annex note D). Art. VII.1-11, second paragraph, sets thirty years after the last known exposure for exposures that may result in the infections it lists; that note D designates those cases is an interpretation, not stated in the annex.","evidenceIds":["e1","e3"]}],"limitations":["LR5 improvement 2026-12-12: split from lk-b7246092-45ee-4c43-8cf9-a42ea1611f3e after two independent LR5 reviews (ATOMICITY, MAJOR); quotes re-verified against the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 12 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The annex note D is descriptive; the retention periods and the keeping actor come from art. VII.1-11, recorded in lk-d30a1b50-7558-4de1-9d41-7b0b88db4b76. The annex does not itself say that every D agent falls within the art. VII.1-11 cases; reading note D as flagging those cases is an interpretation.","Context, not part of this rule: under art. VII.1-11, first paragraph, the list is otherwise kept for at least ten years after the end of exposure at the head office of the medical surveillance department of the internal or external service (evidence e2; recorded in lk-d30a1b50-7558-4de1-9d41-7b0b88db4b76).","Which agents carry D was not extracted from the table. Construction relevance is limited (for example sewer work, demolition of contaminated buildings, pigeon droppings); such construction work normally involves no deliberate intention to work with a biological agent, so whether a list is kept at all depends on the risk analysis and assessment under art. VII.1-18, which is the employer's own determination; construction is not named in its indicative list. A retention period above ten years matters for Flie only if the company keeps such a list in Flie (REG-5a30188b).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-16: after two blind Opus final reviews (run-lr5-opus-w8-50bf2-fin-a and -b), added the art. VII.1-18 exception for work with only unintended exposure (arts. VII.1-10 to VII.1-13 apply unless the risk assessment shows this is not necessary) with a DEPENDS_ON link to lk-04bd344e; narrowed the title to note D; restated the D quantity and action so that the thirty-year reading is marked as an interpretation; moved the general ten-year period of art. VII.1-11, first paragraph, to context."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b7246092-45ee-4c43-8cf9-a42ea1611f3e","evidenceIds":["e1"],"note":"Atomic successor: the annex note D on keeping the exposed-worker list, now read with arts. VII.1-10 and VII.1-11."},{"type":"DEPENDS_ON","target":"lk-d30a1b50-7558-4de1-9d41-7b0b88db4b76","evidenceIds":["e2","e3"],"note":"The retention periods and the keeping department are set by art. VII.1-11, recorded in the target."},{"type":"DEPENDS_ON","target":"lk-04bd344e-be10-4605-959a-2175a960d902","evidenceIds":["e5","e6"],"note":"For work with only unintended exposure, whether the list of arts. VII.1-10 to VII.1-13 (and so note D) applies depends on the risk assessment under art. VII.1-18, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e7","e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VII.1-18, Art. NVII.1-1, Art. VII.1-11, Art. VII.1-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530

- inputSha256: `5fe4b8c0106e216a4274343974f8163b5cc6015d56cf325e73af65a4981341ca`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-05ab469a818f0e652c36fd31 (cited), wellbeing-at-work-code-2017/p-c505ba24316ffc70930eec4e (cited), wellbeing-at-work-code-2017/p-b7c4a6cb2c1bc9b0c082a598 (context), wellbeing-at-work-code-2017/p-8383acb388c06a98cc3bf53d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530","kind":"obligation","title":"Codex on well-being at work art. V.1-11: when heat of climatic origin exceeds the WBGT action values, the employer installs artificial ventilation in work rooms within 48 hours if the excess persists, then introduces limited presence at the workstation with rest periods if it still persists, and distributes refreshing drinks free of charge on the occupational physician's advice","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c505ba24316ffc70930eec4e","quote":"indien de overschrijding aanhoudt, installeert de werkgever binnen de 48 uur, na het ogenblik van de vaststelling van de overschrijding, in de werklokalen inrichtingen voor kunstmatige verluchting"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c505ba24316ffc70930eec4e","quote":"voert de werkgever een regime in van beperkte aanwezigheid op de werkpost en van rusttijden"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c505ba24316ffc70930eec4e","quote":"zonder kosten voor de werknemers, voor de verdeling van verfrissende dranken"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c505ba24316ffc70930eec4e","quote":"Wanneer de in artikel V.1-3,"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c505ba24316ffc70930eec4e","quote":"zowel haar oorsprong vindt in technologische factoren als klimatologische factoren past de werkgever de bepalingen toe van de artikelen V.1-8 tot V.1-10."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-05ab469a818f0e652c36fd31","quote":"Afdeling 2. - Overmatige warmte van klimatologische oorsprong"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c505ba24316ffc70930eec4e","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer, where climatic heat exceeds the action values of art. V.1-3 § 2.","evidenceIds":["e4","e6"]},"action":{"text":"Install artificial ventilation in work rooms; introduce limited presence and rest periods; distribute refreshing drinks free of charge on the occupational physician's advice.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Where the excess has both technological and climatic origin, arts. V.1-8 to V.1-10 apply instead.","evidenceIds":["e5"]}],"timing":[{"text":"Ventilation within 48 hours of finding a persisting excess; limited presence and rest periods if the excess continues after that period.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-c505ba24316ffc70930eec4e.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The rest regime follows art. V.1-10 and the order of art. V.1-4 § 1 (standards, occupational physician and Committee, royal decree, annex V.1-1); those provisions were read only as context.","For Flie: free drinks and rest periods are the company's matter; a heat note on the site is the most Flie should show.","That art. V.1-11 concerns heat of climatic origin follows from the heading of its section (book V, title 1, chapter V, section 2), which the extraction places at the end of the preceding passage (art. V.1-10); the article itself only names the action values of art. V.1-3. Only the ventilation (1°) and the rest regime (2°) depend on the excess persisting; the drinks (3°) are due as soon as the action values are exceeded.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. V.1-11, Art. V.1-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f

- inputSha256: `5b70e1242209fb9ef55487b3f064a3f81b2cc9f84b621aa21f0be35dd98feb59`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8372b4b9eb050fa6bb51b580 (context), wellbeing-at-work-code-2017/p-9a44f9cb39ba3f3d55a8b160 (cited), wellbeing-at-work-code-2017/p-3429d5ed8a39f951ee8ef82f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f","kind":"threshold","title":"Codex on well-being at work art. V.1-3: action values for thermal exposure; for cold the air temperature may not be lower than 18 °C (very light work), 16 °C (light), 14 °C (medium), 12 °C (heavy) or 10 °C (very heavy); for heat the WBGT index may not exceed 29 (very light or light work), 26 (medium), 22 (heavy) or 18 (very heavy), measured directly or calculated from the climatic parameters","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"Voor de blootstelling aan koude worden de actiewaarden voor blootstelling vastgesteld in functie van de fysieke werkbelasting."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"De luchttemperatuur mag niet lager zijn dan:"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"C voor zeer licht werk;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"C voor zeer zwaar werk."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"worden de actiewaarden voor blootstelling vastgesteld uitgaande van de WBGT-index in functie van de fysieke werkbelasting."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"a) 29 voor zeer licht of licht werk;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"b) 26 voor halfzwaar werk;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"c) 22 voor zwaar werk;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"d) 18 voor zeer zwaar werk."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9a44f9cb39ba3f3d55a8b160","quote":"De WBGT-index kan hetzij rechtstreeks gemeten worden, hetzij berekend worden"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer (action values used by the programme of art. V.1-4 and the measures of arts. V.1-5 to V.1-11).","evidenceIds":["e1"]},"action":{"text":"Treat the listed temperatures and WBGT values as action values for cold and heat exposure.","evidenceIds":["e1","e2","e5"]},"quantities":[{"text":"Cold: minimum air temperature 18, 16, 14, 12 and 10 °C for very light, light, medium, heavy and very heavy work (the degree sign is lost in the extraction; the values are read from blocks a) to e)).","evidenceIds":["e2","e3","e4"]},{"text":"Heat: maximum WBGT 29 (very light or light), 26 (medium), 22 (heavy), 18 (very heavy).","evidenceIds":["e6","e7","e8","e9"]},{"text":"WBGT may be measured directly or calculated from air temperature, humidity, air speed and radiation.","evidenceIds":["e10"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-9a44f9cb39ba3f3d55a8b160.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Exceeding an action value triggers measures (arts. V.1-4 to V.1-11); it is not itself a ban on work. Temporary unemployment for bad weather is a separate social-security matter not settled by these values.","For Flie: a heat or cold notice on a site from office-entered or public weather data is possible as information; Flie must not compute WBGT as a compliance verdict.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.1-3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8

- inputSha256: `b29a2605d25c79673cf1b7eed001da787301b5f0f953423e226bea29110e36c6`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-dae3faa5b2269d600f22b666 (context), wellbeing-at-work-code-2017/p-a7d607fa09253d11b44919b7 (cited), wellbeing-at-work-code-2017/p-5c6fadc9af6c79f37d90ab70 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8","kind":"obligation","title":"Codex on well-being at work art. V.1-6: from 1 November to 31 March, open work rooms and outdoor workplaces have enough heating devices, switched on when the weather requires and in any case below 5 °C outdoor temperature; with prior agreement of the workers' representatives in the Committee (or, failing a Committee, the union delegation) they may be placed in rooms or temporary structures where workers can warm up at intervals","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a7d607fa09253d11b44919b7","quote":"Tijdens de periode tussen 1 november en 31 maart van het daaropvolgende jaar worden de open werklokalen en de arbeidsplaatsen in open lucht van een voldoende aantal verwarmingsinrichtingen voorzien."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a7d607fa09253d11b44919b7","quote":"Wanneer het ingevolge de weersomstandigheden nodig blijkt en in elk geval wanneer de buitentemperatuur lager is dan 5"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a7d607fa09253d11b44919b7","quote":"moeten deze verwarmingsinrichtingen in werking worden gesteld."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a7d607fa09253d11b44919b7","quote":"vooraf hun akkoord geven mogen deze verwarmingstoestellen worden opgesteld in lokalen, in voorlopige constructies of op andere plaatsen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a7d607fa09253d11b44919b7","quote":"Indien de vertegenwoordigers van de werknemers in het Comit"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a7d607fa09253d11b44919b7","quote":"of bij ontstentenis de vakbondsafvaardiging, vooraf hun akkoord geven"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers with open work rooms or outdoor workplaces, such as construction sites.","evidenceIds":["e1"]},"action":{"text":"Provide enough heating devices and switch them on when the weather requires.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Alternative placement: the heaters may stand in rooms, in temporary structures or elsewhere so that workers can warm up at intervals, but only if the workers' representatives in the Committee give their agreement beforehand; the union delegation gives that prior agreement only where there is no Committee (fallback, not an alternative choice).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Period from 1 November to 31 March of the following year.","evidenceIds":["e1"]}],"quantities":[{"text":"Heaters must run in any case when the outdoor temperature is below 5 °C.","evidenceIds":["e2","e3"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-a7d607fa09253d11b44919b7.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. V.1-7 (assigned, no proposition) concerns outdoor retail counters and does not concern construction.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: the alternative-placement condition now states that the union delegation's prior agreement applies only in the absence of the Committee ('of bij ontstentenis de vakbondsafvaardiging'), as raised by the GPT-6.2 initial review of 14 December; the period, the 5 °C trigger and the quantity are unchanged and no stop-work rule is implied."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.1-6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c27752f7-6f7d-46a2-9655-2d63a4255c03

- inputSha256: `9bb3ef88fea00cb5d3c7a6dce354b5d5e6f79a507d2db2c8cf30b2627f647277`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-635da8b7fffab165906f714b (context), wellbeing-at-work-code-2017/p-c8b05c142e87586dea70867f (cited), wellbeing-at-work-code-2017/p-2b6f7001bdc1d083bf3363e4 (context), wellbeing-at-work-code-2017/p-efe55d36dd0b86a3ef279002 (context), wellbeing-at-work-code-2017/p-61df4dedb74367d09dba6338 (cited), wellbeing-at-work-code-2017/p-e18ddc69f6653603fc430937 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c27752f7-6f7d-46a2-9655-2d63a4255c03","kind":"deadline","title":"Codex on well-being at work art. V.2-25: a worker under noise health surveillance has periodic health assessments, and an audiometric examination is done within 12 months after the first assessment","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c8b05c142e87586dea70867f","quote":"De betrokken werknemer wordt onderworpen aan een periodieke gezondheidsbeoordeling."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c8b05c142e87586dea70867f","quote":"Er wordt een audiometrisch onderzoek uitgevoerd binnen de 12 maanden die volgen op de eerste beoordeling."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-61df4dedb74367d09dba6338","quote":"waarbij de blootstelling de onderste actiewaarden bedoeld in artikel V.2-4, 3"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c8b05c142e87586dea70867f","quote":"<KB 2019-05-14/07, art. 21, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of a worker under health surveillance for noise (art. V.2-22: exposure above the lower action values).","evidenceIds":["e1","e3"]},"action":{"text":"Have the worker undergo periodic health assessments.","evidenceIds":["e1"]},"timing":[{"text":"Audiometric examination within 12 months after the first assessment.","evidenceIds":["e2"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-c8b05c142e87586dea70867f.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Text as amended by the royal decree of 14 May 2019 (in force 21 June 2019). The periodic frequency itself follows book I title 4 and its annex (see existing proposition lk-000ce0a7).","For Flie: medical data stay with the external service; at most the office could keep the date of the next appointment, without results.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e4","e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. V.2-25, Art. V.2-22. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7

- inputSha256: `76f6dd72e4bfe19e22f213d7e77eca894ee641b90f7c212ead2ee84e607d2a0a`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-ed6d85a4d9fbf2c49de69c5a (context), wellbeing-at-work-code-2017/p-46f32ae596c43cd45b154866 (cited), wellbeing-at-work-code-2017/p-f2cc177e4143946d355b3323 (context), wellbeing-at-work-code-2017/p-c1a646318659678c629e285c (context), wellbeing-at-work-code-2017/p-385b3ee05c43725b4167b4f2 (cited), wellbeing-at-work-code-2017/p-f79640704d472c40de7602ca (cited), wellbeing-at-work-code-2017/p-0f237c924880bf3472db4478 (context), wellbeing-at-work-code-2017/p-3780992fe5fd29a2acad3c24 (context), wellbeing-at-work-code-2017/p-efe55d36dd0b86a3ef279002 (cited), wellbeing-at-work-code-2017/p-61df4dedb74367d09dba6338 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7","kind":"obligation","title":"Codex on well-being at work arts. V.2-7, V.2-11, V.2-12 and V.2-21: the employer assesses and if needed measures noise with methods and devices suited to the conditions (representative sampling allowed), considers level, type and duration of exposure including impulse noise, limit and action values, sensitive workers, ototoxic substances and vibration, warning signals, manufacturers' noise data, quieter equipment, exposure beyond normal hours, health surveillance results and hearing protectors; documents and regularly updates the evaluation; and consults the Committee","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46f32ae596c43cd45b154866","quote":"zijn afgestemd op de heersende omstandigheden, in het bijzonder in het licht van de kenmerken van het te meten lawaai, de duur van de blootstelling"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-46f32ae596c43cd45b154866","quote":"De in het eerste lid bedoelde methoden mogen onder meer bestaan uit steekproeven die representatief zijn voor de persoonlijke blootstelling van een werknemer."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-385b3ee05c43725b4167b4f2","quote":"het niveau, de aard en de duur van de blootstelling, met inbegrip van eventuele blootstelling aan impulsgeluid;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-385b3ee05c43725b4167b4f2","quote":"het bestaan van alternatieve arbeidsmiddelen die ontworpen zijn om de lawaai-emissie te verminderen;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-385b3ee05c43725b4167b4f2","quote":"de beschikbaarheid van gehoorbeschermers met voldoende dempende werking."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f79640704d472c40de7602ca","quote":"De risico-evaluatie moet naar behoren gedocumenteerd zijn en moet regelmatig worden bijgewerkt"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f79640704d472c40de7602ca","quote":"of wanneer uit de resultaten van het gezondheidstoezicht blijkt dat bijwerking nodig is."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-efe55d36dd0b86a3ef279002","quote":"wordt geraadpleegd over en neemt deel aan inzonderheid:"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-efe55d36dd0b86a3ef279002","quote":"keuze van individuele gehoorbeschermers."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-385b3ee05c43725b4167b4f2","quote":"de voortzetting van de blootstelling aan lawaai buiten normale werktijd onder verantwoordelijkheid van de werkgever;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer whose workers are or may be exposed to noise.","evidenceIds":["e3"]},"action":{"text":"Use suitable assessment and measuring methods; in the risk assessment consider exposure level, type and duration, quieter alternative equipment, exposure outside normal hours and available hearing protectors; document the evaluation and the measures taken.","evidenceIds":["e1","e2","e3","e4","e10","e5","e6"]},"conditions":[{"text":"The Committee is consulted on the risk assessment, the measures and the choice of hearing protectors.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Update the evaluation regularly, in particular after significant changes or when health surveillance shows a need.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-385b3ee05c43725b4167b4f2, p-46f32ae596c43cd45b154866, p-efe55d36dd0b86a3ef279002, p-f79640704d472c40de7602ca.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. V.2-4 (context, not assigned) sets the limit value LEX,8h 87 dB(A) and the upper and lower action values of 85 and 80 dB(A); those values were not separately turned into a proposition here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.2-7, Art. V.2-11, Art. V.2-12, Art. V.2-21."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-508790c3-7860-4377-9722-3f9153c89885

- inputSha256: `a6e1dcd02f1f4150778c4c6fb198ea06ceb1e5f86e81fc3f5c03f00ed60be5ec`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-818c397d8c9ac8c17f1b3bec (context), wellbeing-at-work-code-2017/p-71613ce231c6d52be6bc8a9a (cited), wellbeing-at-work-code-2017/p-5db541d3f0ffbe0da0eb445f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-508790c3-7860-4377-9722-3f9153c89885","kind":"obligation","title":"Codex on well-being at work art. V.3-10: for mechanical vibration the employer's global prevention plan states the prevention measures taken; the risk assessment is properly documented, a written justification is given if no further detailed assessment is made, and it is updated after significant changes or when health surveillance shows a need","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71613ce231c6d52be6bc8a9a","quote":"De werkgever is in het bezit van een globaal preventieplan"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71613ce231c6d52be6bc8a9a","quote":"vermeldt hierin bovendien welke preventiemaatregelen zijn getroffen met toepassing van de artikelen V.3-11 tot V.3-15."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71613ce231c6d52be6bc8a9a","quote":"De risicobeoordeling is naar behoren gedocumenteerd. Indien een verdere uitvoerige risicobeoordeling niet wordt uitgevoerd, geeft de werkgever hiervoor een schriftelijke verantwoording"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-71613ce231c6d52be6bc8a9a","quote":"De risicobeoordeling wordt bijgewerkt, met name indien ingrijpende veranderingen hebben plaatsgevonden"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer whose workers are exposed to mechanical vibration (book V title 3).","evidenceIds":["e1"]},"action":{"text":"Keep a global prevention plan stating the vibration measures; document the risk assessment, with written justification if no detailed assessment is made.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Update the assessment after significant changes or when health surveillance shows it is needed.","evidenceIds":["e4"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-71613ce231c6d52be6bc8a9a.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The vibration limit and action values (arts. V.3-3 and V.3-4) were not read for this proposition.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.3-10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-477899bb-41b7-42ab-90cd-a0314aaf5194

- inputSha256: `e8dd1092fcef80bb3a73fdb793f5ec2c0a802b2b107d7894788a3c5fffcb3df2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-152ee417b9ff723dcc37fcf1 (context), wellbeing-at-work-code-2017/p-3c7a4681f787ac405064f331 (cited), wellbeing-at-work-code-2017/p-bf90cf2e7f74006610a3c876 (cited), wellbeing-at-work-code-2017/p-e7b4a2e096cd296e34b195fc (cited), wellbeing-at-work-code-2017/p-c88d2f9630a1e00f1c272189 (cited), wellbeing-at-work-code-2017/p-4e4210b826cda7e9bd2560b5 (context), wellbeing-at-work-code-2017/p-207e777c45d295cb3cac2625 (context), wellbeing-at-work-code-2017/p-010bf61e7d1db364fbf797e3 (cited), wellbeing-at-work-code-2017/p-1841b113cb4299d107a11ec1 (cited), wellbeing-at-work-code-2017/p-d749648efd442e686475bf85 (context), wellbeing-at-work-code-2017/p-dc663bc6f563ef23b0fd5d94 (context), wellbeing-at-work-code-2017/p-187b375841867d6e6c9e3cd6 (cited), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-477899bb-41b7-42ab-90cd-a0314aaf5194","kind":"obligation","title":"Codex on well-being at work arts. V.3-18 and V.3-21: workers exposed to mechanical vibration are under appropriate health surveillance unless the risk assessment shows they run no health risk; workers exposed above the daily exposure action values (2.5 m/s2 hand-arm, 0.5 m/s2 whole-body) are under surveillance in any case","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3c7a4681f787ac405064f331","quote":"worden onderworpen aan een passend gezondheidstoezicht, tenzij uit de resultaten van de risicobeoordeling blijkt dat zij geen gezondheidsrisico lopen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3c7a4681f787ac405064f331","quote":"De werknemers die blootgesteld worden aan mechanische trillingen"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c88d2f9630a1e00f1c272189","quote":"Werknemers die worden blootgesteld aan mechanische trillingen die de in artikelen V.3-3 en V.3-4 genoemde actiewaarden voor dagelijkse blootstelling overschrijden, worden in ieder geval onderworpen aan een passend gezondheidstoezicht."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-010bf61e7d1db364fbf797e3","quote":"wordt de actiewaarde voor dagelijkse blootstelling, herleid tot dezelfde standaardreferentieperiode, vastgesteld op 2,5 m/s2."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1841b113cb4299d107a11ec1","quote":"wordt de actiewaarde voor dagelijkse blootstelling, herleid tot dezelfde standaardreferentieperiode, vastgesteld op 0,5 m/ s2."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bf90cf2e7f74006610a3c876","quote":"Dit gezondheidstoezicht is passend wanneer :"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e7b4a2e096cd296e34b195fc","quote":"Dit passend gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-187b375841867d6e6c9e3cd6","quote":"Deze titel is van toepassing op alle activiteiten waarbij werknemers vanwege hun werk worden of kunnen worden blootgesteld aan risico's verbonden aan mechanische trillingen."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of workers exposed to mechanical vibration.","evidenceIds":["e2"]},"action":{"text":"Place them under appropriate health surveillance, carried out under book I title 4 (art. V.3-20).","evidenceIds":["e1","e7"]},"conditions":[{"text":"Scope: title V.3 applies to all activities in which workers are or may be exposed, through their work, to risks from mechanical vibration (art. V.3-1).","evidenceIds":["e8"]},{"text":"Surveillance is appropriate where (art. V.3-19) the exposure can be linked to a demonstrable disease or harmful health effects, the disease or effects are likely in the worker's specific working conditions, and tested detection techniques exist.","evidenceIds":["e6"]}],"exceptions":[{"text":"Not required where the risk assessment shows the workers run no health risk, except that workers exposed above the daily exposure action values of arts. V.3-3 and V.3-4 are under appropriate health surveillance in any case (art. V.3-21), whatever the risk assessment says.","evidenceIds":["e1","e3"]}],"quantities":[{"text":"Daily exposure action values, standardised to an eight-hour reference period: 2.5 m/s2 for hand-arm vibration (art. V.3-3) and 0.5 m/s2 for whole-body vibration (art. V.3-4).","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-3c7a4681f787ac405064f331.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The organisation of surveillance follows book I title 4 (REG-8e0f99f0).","LR5 improvement 2026-12-16: two blind Opus reviews (run-lr5-opus-w13-874f-a and -b, 16 December 2026) found that the no-health-risk exception was stated without the override of art. V.3-21. The archived arts. V.3-1, V.3-3, V.3-4, V.3-19, V.3-20 and V.3-21 are now quoted: above the daily exposure action values surveillance is required in any case; art. V.3-19 (when surveillance is appropriate) and art. V.3-20 (book I title 4) are stated. The exposure limit values and the measurement methods of annex V.3-1 are not stated here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.3-18, Art. V.3-21, Art. V.3-3, Art. V.3-4, Art. V.3-19, Art. V.3-20, Art. V.3-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904

- inputSha256: `02dbd2c0efbc86b10d20e9aeacbe46557949317f7f224efd2ce0ad889c767e88`
- dependencyDigests: `{"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb": "b276c40f348d999f6f1770be563850803b51936058d5d02068c7e9aa9340b463"}`
- passages: wellbeing-at-work-code-2017/p-bb5183f7320336d2c4aea9d9 (context), wellbeing-at-work-code-2017/p-f4bf29715aa989ba4ddc3dac (cited), wellbeing-at-work-code-2017/p-0c04b582ad29de4d07eb17bc (context), wellbeing-at-work-code-2017/p-a2a189bc584f7b6db5c418ea (context), wellbeing-at-work-code-2017/p-0cf3e8d3f23b079e4a115592 (cited), wellbeing-at-work-code-2017/p-da575c12e154f95951c360c8 (cited), wellbeing-at-work-code-2017/p-1fe8494df9139715bff1abd9 (cited), wellbeing-at-work-code-2017/p-825e69065c58db1905037a48 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904","kind":"obligation","title":"Hyperbaric work (diving or compressed-air caisson work, Codex book V title 4): the employer gives every worker who must carry out an activity in a hyperbaric environment an individual, non-transferable workbook, which the employer keeps up to date with the employer and worker identification, the art. V.4-13 training, the date of the last periodic health assessment and of the fitness decision and the name of the occupational physician; after each activity the employer enters date and place, maximum pressure, time in the decompression chamber and the name of the person responsible, and the workbook is signed by the employer or the person responsible it designated (Codex arts. V.4-9, 1°, V.4-10 and V.4-11)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"Deze titel is van toepassing op de activiteiten waarbij werknemers bij duikwerkzaamheden of werkzaamheden in persluchtcaissons, aan een hyperbare omgeving worden blootgesteld."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden uitgevoerd zonder ademhalingsapparatuur;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden waarbij de werknemers gebruik maken van drukbestendige duikerklokken of duikpakken of beschikken over drukbestendige kleding en niet worden blootgesteld aan een druk die groter is dan of gelijk is aan de atmosferische druk verhoogd met ten minste 100 hectopascal."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0cf3e8d3f23b079e4a115592","quote":"bezorgt de werkgever een werkboekje aan elke werknemer die een werkzaamheid in hyperbare omgeving moet uitvoeren;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da575c12e154f95951c360c8","quote":"Het werkboekje is individueel en onoverdraagbaar."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da575c12e154f95951c360c8","quote":"de identificatie van de werkgever en van de betrokken werknemer;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da575c12e154f95951c360c8","quote":"de vorming bedoeld in artikel V.4-13;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da575c12e154f95951c360c8","quote":"periodieke gezondheidsbeoordeling en van de beslissing waarbij de arbeidsgeschiktheid werd vastgesteld;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da575c12e154f95951c360c8","quote":"de naam van de betrokken [2 preventieadviseur-arbeidsarts]2."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1fe8494df9139715bff1abd9","quote":"Na elke werkzaamheid die werd uitgevoerd in een hyperbare omgeving vermeldt de werkgever in het werkboekje van elke betrokken werknemer de volgende inlichtingen:"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1fe8494df9139715bff1abd9","quote":"de datum en plaats van de werkzaamheden;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1fe8494df9139715bff1abd9","quote":"de maximale druk tijdens de werkzaamheden;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1fe8494df9139715bff1abd9","quote":"de duur van het verblijf in de decompressiekamer;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1fe8494df9139715bff1abd9","quote":"de naam van de verantwoordelijke van de werkzaamheden."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1fe8494df9139715bff1abd9","quote":"Het werkboekje wordt door de werkgever of door de verantwoordelijke van de werkzaamheden die hij heeft aangeduid ondertekend."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da575c12e154f95951c360c8","quote":"Het wordt door de werkgever bijgehouden en bevat de volgende inlichtingen:"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-da575c12e154f95951c360c8","quote":"<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of workers who must carry out an activity in a hyperbaric environment (diving or compressed-air caisson work within art. V.4-1).","evidenceIds":["e1","e4"]},"action":{"text":"Gives each such worker a workbook that is individual and non-transferable and keeps it up to date with: the identification of the employer and of the worker; the training of art. V.4-13; the date of the last periodic health assessment and of the decision establishing fitness for work; the name of the occupational physician (preventieadviseur-arbeidsarts). After each activity in a hyperbaric environment, enters in the workbook of each worker involved the date and place of the work, the maximum pressure during the work, the duration of the stay in the decompression chamber and the name of the person responsible for the work; the workbook is signed by the employer or by the person responsible for the work whom the employer designated.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},"conditions":[{"text":"Book V title 4 applies only to activities in which workers are exposed to a hyperbaric environment (at least the local atmospheric pressure plus 100 hPa, art. V.4-2, 2°) in diving work or compressed-air caisson work (art. V.4-1, first paragraph).","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded from the title (art. V.4-1, second paragraph): diving work without breathing apparatus, and diving work in which the workers use pressure-resistant diving bells or suits or wear pressure-resistant clothing and are not exposed to a pressure of at least atmospheric pressure plus 100 hPa.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Entries are made after each activity carried out in a hyperbaric environment.","evidenceIds":["e10"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Split in LR5 from lk-c77298f4-be82-4a63-9147-f31f6d38ea97; passages: p-f4bf29715aa989ba4ddc3dac (art. V.4-1), p-0cf3e8d3f23b079e4a115592 (art. V.4-9), p-da575c12e154f95951c360c8 (art. V.4-10), p-1fe8494df9139715bff1abd9 (art. V.4-11).","Art. V.4-10, 3°, shows a deletion marker '[1 ...]1' before 'periodieke' and the words 'preventieadviseur-arbeidsarts' in 4° as inserted text, both by the royal decree of 14 May 2019 (Justel notes, in force 21 June 2019); the quote of 3° therefore starts at 'periodieke'.","The Codex sets no retention period for the workbook and does not say who keeps it after employment ends; both stay unknown. The register of art. V.4-12 is a separate duty (sibling successor).","Not triggered: a worker who does not carry out activities in a hyperbaric environment, or diving without breathing apparatus (art. V.4-1, second paragraph). For Flie: Flie does not support hyperbaric work and must not present any worker file as this workbook.","LR5 improvement 2026-12-15 (run-lr5-opus-w5-6966-imp): split from the compound record lk-c77298f4-be82-4a63-9147-f31f6d38ea97, which two blind Opus initial reviews (run-lr5-opus-w5-6966-a and -b, package lp-69667dde4af361e4767cb279) found joined the workbook duty and the register duty (ATOMICITY, MAJOR) and missed the provisions of the same title that change the register (EXCEPTIONS, MAJOR). Scope of art. V.4-1 added; quotations re-checked against the archived text. The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c77298f4-be82-4a63-9147-f31f6d38ea97","evidenceIds":["e4"],"note":"Atomic successor: the individual workbook (art. V.4-9, 1°, with its content in arts. V.4-10 and V.4-11)."},{"type":"DEPENDS_ON","target":"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb","evidenceIds":["e1","e2","e3"],"note":"The duty applies only within the scope of book V title 4 set by art. V.4-1 (and the definitions of art. V.4-2), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e17","e18"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. V.4-10, Art. V.4-1, Art. V.4-9, Art. V.4-11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb

- inputSha256: `b276c40f348d999f6f1770be563850803b51936058d5d02068c7e9aa9340b463`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-bb5183f7320336d2c4aea9d9 (context), wellbeing-at-work-code-2017/p-f4bf29715aa989ba4ddc3dac (cited), wellbeing-at-work-code-2017/p-0c04b582ad29de4d07eb17bc (cited), wellbeing-at-work-code-2017/p-4cedee06916a7047087278aa (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb","kind":"definition","title":"Codex on well-being at work arts. V.4-1 and V.4-2: book V title 4 covers diving and compressed-air caisson work exposing workers to a hyperbaric environment (at least 100 hPa above local atmospheric pressure); diving work is work in a hyperbaric environment by workers with breathing apparatus under the surface of a liquid; compressed-air caisson work means work in horizontal and vertical hyperbaric caissons that form a temporary or mobile construction site within art. 2, section 1 of the royal decree of 25 January 2001; diving without breathing apparatus and diving in pressure-resistant equipment without such overpressure are excluded","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"Deze titel is van toepassing op de activiteiten waarbij werknemers bij duikwerkzaamheden of werkzaamheden in persluchtcaissons, aan een hyperbare omgeving worden blootgesteld."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden uitgevoerd zonder ademhalingsapparatuur;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"en niet worden blootgesteld aan een druk die groter is dan of gelijk is aan de atmosferische druk verhoogd met ten minste 100 hectopascal."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0c04b582ad29de4d07eb17bc","quote":"hyperbare omgeving: omgeving waarin de werknemers worden onderworpen aan een druk die groter is dan of gelijk is aan de plaatselijke atmosferische druk verhoogd met ten minste 100 hectopascal;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0c04b582ad29de4d07eb17bc","quote":"en die een tijdelijke of mobiele bouwplaats vormen zoals bepaald in artikel 2,"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0c04b582ad29de4d07eb17bc","quote":"werkzaamheden die verricht worden in horizontale, en verticale hyperbare caissons"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0c04b582ad29de4d07eb17bc","quote":"duikwerkzaamheden: werkzaamheden die in een hyperbare omgeving door werknemers uitgerust met ademhalingsapparatuur onder een oppervlakte in een vloeistof worden uitgevoerd;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers of workers in diving or compressed-air caisson work.","evidenceIds":["e1"]},"action":{"text":"Apply book V title 4 to activities in which workers are exposed to a hyperbaric environment in diving work or compressed-air caisson work, as those terms are defined in art. V.4-2.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Diving work means work carried out in a hyperbaric environment by workers equipped with breathing apparatus under the surface of a liquid (art. V.4-2, 3).","evidenceIds":["e7"]},{"text":"Compressed-air caisson work means work in horizontal and vertical hyperbaric caissons that form a temporary or mobile construction site as determined in art. 2, section 1 of the royal decree of 25 January 2001 (art. V.4-2, 4). Forming such a construction site is a defining condition of the term, not a rule that makes all caisson work a construction site; caisson work that does not form such a site falls outside this definition.","evidenceIds":["e6","e5"]}],"exceptions":[{"text":"Excluded: diving work carried out without breathing apparatus; diving work in which workers use pressure-resistant diving bells or suits, or have pressure-resistant clothing, and are not exposed to a pressure greater than or equal to the atmospheric pressure (the text of art. V.4-1 does not say 'local' here, unlike the definition in art. V.4-2, 2) increased by at least 100 hPa.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Hyperbaric environment: pressure greater than or equal to the local atmospheric pressure increased by at least 100 hPa.","evidenceIds":["e4"]}],"limitations":["Research package rq-2da7bac3cf0e7090712fdf281dc7b6e5 (wellbeing-at-work-code-2017). Assigned passages p-0c04b582ad29de4d07eb17bc, p-f4bf29715aa989ba4ddc3dac.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Caisson work is defined by reference to art. 2 § 1 of the royal decree of 25 January 2001 (construction sites).","Rare in small construction companies; recorded for completeness.","LR5 improvement 2026-12-12: two independent reviews found the title and action stated that caisson work 'is' a temporary or mobile construction site; art. V.4-2, 4 uses that as a defining condition of the term. Title and action corrected, the caisson and diving definitions added as conditions with quotes, and the exclusion reworded to keep the text's pressure references.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.4-1, Art. V.4-2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66fdcd9c-02cc-4a5c-98e3-190083dca113

- inputSha256: `0808127df7d21816652d66ab12593ae3bde57d75c55071354675fff3b51ba3ba`
- dependencyDigests: `{"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb": "b276c40f348d999f6f1770be563850803b51936058d5d02068c7e9aa9340b463"}`
- passages: wellbeing-at-work-code-2017/p-bb5183f7320336d2c4aea9d9 (context), wellbeing-at-work-code-2017/p-f4bf29715aa989ba4ddc3dac (cited), wellbeing-at-work-code-2017/p-0c04b582ad29de4d07eb17bc (cited), wellbeing-at-work-code-2017/p-4cedee06916a7047087278aa (context), wellbeing-at-work-code-2017/p-2d4743ff99c08c778a4e8555 (context), wellbeing-at-work-code-2017/p-9693c674148b7477f0fa5d3c (cited), wellbeing-at-work-code-2017/p-8c236d623672d255703fc6eb (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66fdcd9c-02cc-4a5c-98e3-190083dca113","kind":"obligation","title":"Codex on well-being at work arts. V.4-1 and V.4-5, 4°: for each diving or compressed-air caisson activity exposing workers to a hyperbaric environment, the employer sees to it that the breathing gases used meet the special quality standards of annex V.4-1, which are subject to permanent control (annex not read)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"Deze titel is van toepassing op de activiteiten waarbij werknemers bij duikwerkzaamheden of werkzaamheden in persluchtcaissons, aan een hyperbare omgeving worden blootgesteld."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0c04b582ad29de4d07eb17bc","quote":"omgeving waarin de werknemers worden onderworpen aan een druk die groter is dan of gelijk is aan de plaatselijke atmosferische druk verhoogd met ten minste 100 hectopascal"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden uitgevoerd zonder ademhalingsapparatuur;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden waarbij de werknemers gebruik maken van drukbestendige duikerklokken of duikpakken of beschikken over drukbestendige kleding en niet worden blootgesteld aan een druk die groter is dan of gelijk is aan de atmosferische druk verhoogd met ten minste 100 hectopascal."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9693c674148b7477f0fa5d3c","quote":"ziet hij er op toe dat voor elke werkzaamheid in een hyperbare omgeving de gebruikte ademhalingsgassen beantwoorden aan de eisen van de in bijlage V.4-1 bedoelde bijzondere kwaliteitsnormen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9693c674148b7477f0fa5d3c","quote":"Die normen worden onderworpen aan een permanente controle."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer whose workers are exposed to a hyperbaric environment in diving work or compressed-air caisson work (the scope of book V title 4, art. V.4-1).","evidenceIds":["e1","e5"]},"action":{"text":"For every activity in a hyperbaric environment, see to it that the breathing gases used meet the requirements of the special quality standards referred to in annex V.4-1; those standards are subject to permanent control.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Book V title 4 applies only to activities in which workers are exposed to a hyperbaric environment (a pressure of at least the local atmospheric pressure plus 100 hPa, art. V.4-2, 2°) in diving work or compressed-air caisson work (art. V.4-1, first paragraph).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Excluded from the title (art. V.4-1, second paragraph): diving work without breathing apparatus, and diving work in which the workers use pressure-resistant diving bells or suits or wear pressure-resistant clothing and are not exposed to a pressure of at least atmospheric pressure plus 100 hPa.","evidenceIds":["e3","e4"]}],"limitations":["Split on 2026-12-12 from lk-9517b58e-8d7f-4e36-9dbe-9b581faaeb9f (research package rq-2da7bac3cf0e7090712fdf281dc7b6e5). Scope passage p-f4bf29715aa989ba4ddc3dac (art. V.4-1) and definition passage p-0c04b582ad29de4d07eb17bc (art. V.4-2) added from the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Applicability: compressed-air caisson work is defined as work in horizontal and vertical hyperbaric caissons that forms a temporary or mobile construction site (art. V.4-2, 4°, scope record lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb); a construction company is concerned only if it carries out such caisson work or diving work. Rescue work by fire brigade or civil protection staff (art. V.4-2, 6°) is outside a construction company's activity.","Annex V.4-1 was not read (it is an image in the archived Justel text); the quality standards and how the permanent control is carried out are unknown here. The text does not say who carries out the permanent control.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9517b58e-8d7f-4e36-9dbe-9b581faaeb9f","evidenceIds":["e5"],"note":"Atomic successor: the breathing-gas quality duty of art. V.4-5, 4°."},{"type":"DEPENDS_ON","target":"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb","evidenceIds":["e1","e2","e3","e4"],"note":"The duty applies only within the scope of book V title 4 set by art. V.4-1 and the definitions of art. V.4-2, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.4-1, Art. V.4-2, Art. V.4-5."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-992d658b-5481-4e7d-8a74-050fe966a1ad

- inputSha256: `ed8f8e55d6ce1f7f7dfa6d0afc31160bf9744c69792ffd6b6b96e14badd40f60`
- dependencyDigests: `{"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb": "b276c40f348d999f6f1770be563850803b51936058d5d02068c7e9aa9340b463"}`
- passages: wellbeing-at-work-code-2017/p-bb5183f7320336d2c4aea9d9 (context), wellbeing-at-work-code-2017/p-f4bf29715aa989ba4ddc3dac (cited), wellbeing-at-work-code-2017/p-0c04b582ad29de4d07eb17bc (cited), wellbeing-at-work-code-2017/p-4cedee06916a7047087278aa (cited), wellbeing-at-work-code-2017/p-2d4743ff99c08c778a4e8555 (cited), wellbeing-at-work-code-2017/p-9693c674148b7477f0fa5d3c (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-992d658b-5481-4e7d-8a74-050fe966a1ad","kind":"obligation","title":"Codex on well-being at work arts. V.4-1, V.4-3 and V.4-4: for each diving or compressed-air caisson activity that exposes workers to a hyperbaric environment (at least 100 hPa above local atmospheric pressure; not diving without breathing apparatus or in pressure-resistant equipment without that overpressure), the employer carries out a risk analysis, with the competent internal prevention adviser and the occupational physician, taking account of all existing data such as the nature of the work and equipment, breathing gas mixtures, pressures, strain and duration, PPE and past accidents","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"Deze titel is van toepassing op de activiteiten waarbij werknemers bij duikwerkzaamheden of werkzaamheden in persluchtcaissons, aan een hyperbare omgeving worden blootgesteld."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0c04b582ad29de4d07eb17bc","quote":"omgeving waarin de werknemers worden onderworpen aan een druk die groter is dan of gelijk is aan de plaatselijke atmosferische druk verhoogd met ten minste 100 hectopascal"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden uitgevoerd zonder ademhalingsapparatuur;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden waarbij de werknemers gebruik maken van drukbestendige duikerklokken of duikpakken of beschikken over drukbestendige kleding en niet worden blootgesteld aan een druk die groter is dan of gelijk is aan de atmosferische druk verhoogd met ten minste 100 hectopascal."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4cedee06916a7047087278aa","quote":"voert de werkgever een risicoanalyse uit voor elke werkzaamheid in hyperbare omgeving"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4cedee06916a7047087278aa","quote":"teneinde elk risico voor het welzijn van de werknemers te evalueren en de preventiemaatregelen te bepalen die moeten worden genomen."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d4743ff99c08c778a4e8555","quote":"De werkgever voert de risicoanalyse uit in samenwerking met de bevoegde preventieadviseur van de interne dienst en de betrokken"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d4743ff99c08c778a4e8555","quote":"preventieadviseur-arbeidsarts"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d4743ff99c08c778a4e8555","quote":"houdt daarbij bovendien rekening met alle bestaande gegevens betreffende inzonderheid"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d4743ff99c08c778a4e8555","quote":"de gebruikte ademhalingsgasmengsels;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d4743ff99c08c778a4e8555","quote":"de gebruikte luchtdrukken;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d4743ff99c08c778a4e8555","quote":"de zwaarte en de duur van de werkzaamheden;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d4743ff99c08c778a4e8555","quote":"in voorkomend geval, de vroegere ongevallen of incidenten."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2d4743ff99c08c778a4e8555","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer whose workers are exposed to a hyperbaric environment in diving work or compressed-air caisson work (the scope of book V title 4, art. V.4-1).","evidenceIds":["e1","e5"]},"action":{"text":"Carry out, in line with arts. I.2-6 and I.2-7, a risk analysis for each activity in a hyperbaric environment to evaluate every risk to the workers' well-being and determine the prevention measures to be taken; do so in cooperation with the competent prevention adviser of the internal service and the occupational physician concerned, taking account of all existing data, in particular the nature of the work, the work equipment, the breathing gas mixtures, the air pressures, the strain and duration of the work, the PPE and, where relevant, earlier accidents or incidents.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Book V title 4 applies only to activities in which workers are exposed to a hyperbaric environment (a pressure of at least the local atmospheric pressure plus 100 hPa, art. V.4-2, 2°) in diving work or compressed-air caisson work (art. V.4-1, first paragraph).","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Excluded from the title (art. V.4-1, second paragraph): diving work without breathing apparatus, and diving work in which the workers use pressure-resistant diving bells or suits or wear pressure-resistant clothing and are not exposed to a pressure of at least atmospheric pressure plus 100 hPa.","evidenceIds":["e3","e4"]}],"limitations":["Split on 2026-12-12 from lk-9517b58e-8d7f-4e36-9dbe-9b581faaeb9f (research package rq-2da7bac3cf0e7090712fdf281dc7b6e5). Scope passage p-f4bf29715aa989ba4ddc3dac (art. V.4-1) and definition passage p-0c04b582ad29de4d07eb17bc (art. V.4-2) added from the archived text.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Applicability: compressed-air caisson work is defined as work in horizontal and vertical hyperbaric caissons that forms a temporary or mobile construction site (art. V.4-2, 4°, scope record lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb); a construction company is concerned only if it carries out such caisson work or diving work. Rescue work by fire brigade or civil protection staff (art. V.4-2, 6°) is outside a construction company's activity.","Art. V.4-4 lists seven factors; the nature of the work, the nature of the work equipment and the PPE (1°, 2°, 6°) are not quoted because their item numbers carry U+FFFD; they are read from the archived passage p-2d4743ff99c08c778a4e8555.","Linked, not recorded here: for caisson work the work plan of art. V.4-28 describes the results of this risk analysis (passage p-4f9f4d430f9b852281e4f277). The prevention measures that follow are recorded in the sibling successors lk-d8b0ceaf-69e0-4292-8748-8185f897c941, lk-c7a77374-1a4b-465d-9855-e4edbba66a74, lk-e0200a69-711f-4b64-a8b5-910c50a3e678 and lk-66fdcd9c-02cc-4a5c-98e3-190083dca113.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9517b58e-8d7f-4e36-9dbe-9b581faaeb9f","evidenceIds":["e5"],"note":"Atomic successor: the risk-analysis duty of art. V.4-3, with the cooperation and factors of art. V.4-4."},{"type":"DEPENDS_ON","target":"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb","evidenceIds":["e1","e2","e3","e4"],"note":"The duty applies only within the scope of book V title 4 set by art. V.4-1 and the definitions of art. V.4-2, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. V.4-4, Art. V.4-1, Art. V.4-2, Art. V.4-3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c

- inputSha256: `824d2a778dc010fd0fcc172be6145cbfa210675428cd5710f0517f1aeba7a94c`
- dependencyDigests: `{"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb": "b276c40f348d999f6f1770be563850803b51936058d5d02068c7e9aa9340b463", "lk-cff95251-7ead-4272-9af0-b9c852369c3b": "2e2b39d669fb1630dabab5c9def579b0fe9431043610f9ac0fdb92e30d1fb9d5"}`
- passages: wellbeing-at-work-code-2017/p-bb5183f7320336d2c4aea9d9 (context), wellbeing-at-work-code-2017/p-f4bf29715aa989ba4ddc3dac (cited), wellbeing-at-work-code-2017/p-0c04b582ad29de4d07eb17bc (cited), wellbeing-at-work-code-2017/p-4cedee06916a7047087278aa (context), wellbeing-at-work-code-2017/p-8c016916dae6f7c664247640 (context), wellbeing-at-work-code-2017/p-adf634ad0669bfbe42c9d5d1 (cited), wellbeing-at-work-code-2017/p-faeebbfb9a2b6872ee2d0693 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c","kind":"obligation","title":"Diving work in a hyperbaric environment (Codex book V title 4, chapter III): the employer additionally records in the hyperbaric work register of art. V.4-12 the dive profile followed (depth, duration, dive interval), the dive pressure, the decompression procedure and any use of pure oxygen during decompression, and the type of diving equipment used (Codex art. V.4-23)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"Deze titel is van toepassing op de activiteiten waarbij werknemers bij duikwerkzaamheden of werkzaamheden in persluchtcaissons, aan een hyperbare omgeving worden blootgesteld."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden uitgevoerd zonder ademhalingsapparatuur;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f4bf29715aa989ba4ddc3dac","quote":"duikwerkzaamheden waarbij de werknemers gebruik maken van drukbestendige duikerklokken of duikpakken of beschikken over drukbestendige kleding en niet worden blootgesteld aan een druk die groter is dan of gelijk is aan de atmosferische druk verhoogd met ten minste 100 hectopascal."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0c04b582ad29de4d07eb17bc","quote":"duikwerkzaamheden: werkzaamheden die in een hyperbare omgeving door werknemers uitgerust met ademhalingsapparatuur onder een oppervlakte in een vloeistof worden uitgevoerd;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-adf634ad0669bfbe42c9d5d1","quote":"De werkgever vermeldt de volgende aanvullende inlichtingen in het bij artikel V.4-12 bedoelde register voor werkzaamheden in een hyperbare omgeving:"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-adf634ad0669bfbe42c9d5d1","quote":"het gevolgde duikprofiel: de diepte, de duur, de duikinterval;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-adf634ad0669bfbe42c9d5d1","quote":"de druk van de duik, de decompressieprocedure en het eventueel gebruik van zuivere zuurstof tijdens de decompressiefase;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-adf634ad0669bfbe42c9d5d1","quote":"het type van de gebruikte duikuitrusting."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of workers carrying out diving work (work in a hyperbaric environment by workers with breathing apparatus under the surface of a liquid, art. V.4-2, 3°).","evidenceIds":["e4","e5"]},"action":{"text":"Records, in addition to the art. V.4-12 items, in the register for hyperbaric work: the dive profile followed (depth, duration, dive interval); the pressure of the dive, the decompression procedure and any use of pure oxygen during the decompression phase; the type of diving equipment used.","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"Book V title 4 applies only to activities in which workers are exposed to a hyperbaric environment (at least the local atmospheric pressure plus 100 hPa, art. V.4-2, 2°) in diving work or compressed-air caisson work (art. V.4-1, first paragraph).","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded from the title (art. V.4-1, second paragraph): diving work without breathing apparatus, and diving work in which the workers use pressure-resistant diving bells or suits or wear pressure-resistant clothing and are not exposed to a pressure of at least atmospheric pressure plus 100 hPa.","evidenceIds":["e2","e3"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 15 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Split in LR5 from lk-c77298f4-be82-4a63-9147-f31f6d38ea97 to state the art. V.4-23 additions that the original's register list omitted; passages: p-f4bf29715aa989ba4ddc3dac (art. V.4-1), p-0c04b582ad29de4d07eb17bc (art. V.4-2, 3°), p-adf634ad0669bfbe42c9d5d1 (art. V.4-23).","Art. V.4-23 states no separate timing or retention; the register's 20-year retention (art. V.4-12) is in the sibling register successor. The rescue-operation variant of art. V.4-12 does not say whether these diving items are kept at the seat of the corps; unknown.","Not triggered: compressed-air caisson work (its additions are in arts. V.4-29 and V.4-30) and diving without breathing apparatus.","LR5 improvement 2026-12-15 (run-lr5-opus-w5-6966-imp): new successor of the split of lk-c77298f4-be82-4a63-9147-f31f6d38ea97; two blind Opus initial reviews (run-lr5-opus-w5-6966-a and -b, package lp-69667dde4af361e4767cb279) found that the original stated the register content as complete although art. V.4-23 adds items for diving work (EXCEPTIONS, MAJOR).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c77298f4-be82-4a63-9147-f31f6d38ea97","evidenceIds":["e5"],"note":"Successor: the diving additions of art. V.4-23 to the register that the original stated from art. V.4-12 alone."},{"type":"DEPENDS_ON","target":"lk-cff95251-7ead-4272-9af0-b9c852369c3b","evidenceIds":["e5"],"note":"Art. V.4-23 adds items to 'het bij artikel V.4-12 bedoelde register', recorded in the target."},{"type":"DEPENDS_ON","target":"lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb","evidenceIds":["e1","e2","e3"],"note":"The duty applies only within the scope of book V title 4 set by art. V.4-1 (and the definitions of art. V.4-2), recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. V.4-1, Art. V.4-2, Art. V.4-23."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-61ba61891c816dffa450336c (context by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9, lk-c111fa99-cc91-4182-b68b-467fee4ad01b, lk-dfa12874-d14f-4f9a-9191-02b0c828c721)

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

### wellbeing-at-work-code-2017 p-aad7eb694cd48c5cfc8c5ce4 (cited by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9, lk-c111fa99-cc91-4182-b68b-467fee4ad01b, lk-dfa12874-d14f-4f9a-9191-02b0c828c721)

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

### wellbeing-at-work-code-2017 p-7163b0b86fb5754f16358435 (context by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9, lk-c111fa99-cc91-4182-b68b-467fee4ad01b, lk-dfa12874-d14f-4f9a-9191-02b0c828c721)

```text
Art. NVI.1-3. Bijlage
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-06-2017, p. 61546)
```

### wellbeing-at-work-code-2017 p-d3daaf80c2ad935e4bc24e58 (context by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9)

```text
Art. VI.1-36.[1 Bij productie en gebruik van waterstofcyanide, zijn organische en anorganische cyaanverbindingen en de mengsels die deze stoffen bevatten, en, voor zover deze stoffen en mengsels aan de voorwaarden voldoen om te worden ingedeeld in ��n of meer van de gevarenklassen en categorie�n bedoeld in het tweede lid met ��n of meer van de aldaar vermelde gevarenaanduidingen, als bedoeld in verordening (EG) nr. 1272/2008, neemt de werkgever de gegevens bedoeld in het derde lid op in een register dat ter beschikking wordt gehouden van de met het toezicht belaste ambtenaren.
De gevarenklassen en -categorie�n bedoeld in het eerste lid, zijn de volgende:
a) acute toxiciteit categorie 1,2 of 3 (H300, H301, H310, H311, H330, H331);
b) kankerverwekkendheid categorie 1A of 1B (H350);
c) mutageniteit in geslachtscellen categorie 1A of 1B (H340);
d) voortplantingstoxiciteit categorie 1A of 1B (H360);
e) specifieke doelorgaantoxiciteit bij eenmalige blootstelling categorie 1 (H370);
f) specifieke doelorgaantoxiciteit bij herhaalde blootstelling categorie 1 (H372).
Het in het eerste lid bedoelde register bevat de volgende gegevens:
1� de naam van de stof;
2� de activiteit waarbij de stof wordt gebruikt en het adres waar de activiteit wordt verricht;
3� per werknemer die bij deze activiteit betrokken is, de aard, de graad en de duur van de blootstelling evenals de ten aanzien van die werknemer getroffen preventiemaatregelen;
4� de beschrijving van de in artikel VI. 1-21 bedoelde maatregelen bij ongevallen, incidenten en noodsituaties.]1
----------
(1)<KB 2018-02-07/05, art. 4, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK IX. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-d10af1365064075f10b739fa (cited by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9)

```text
Art. VI.1-37.De werkgever neemt de nodige maatregelen om de werknemers die blootgesteld worden aan gevaarlijke chemische agentia te onderwerpen aan een passend gezondheidstoezicht. [2 Dit passend gezondheidstoezicht kan biomonitoring en aanverwante vereisten omvatten.]2
Het gezondheidstoezicht is niet verplicht indien uit de resultaten van de risicoanalyse, die werd uitgevoerd in samenwerking met de [1 preventieadviseur-arbeidsarts]1 en die werd voorgelegd aan het voorafgaand advies van het Comit�, blijkt dat dit zonder enig nut is.
Wanneer een bindende biologische grenswaarde is vastgesteld zoals bepaald in bijlage VI.1-2, is het gezondheidstoezicht verplicht voor het werken met het betrokken chemisch agens, overeenkomstig de in diezelfde bijlage bepaalde procedures.
Werknemers moeten van die verplichting op de hoogte worden gebracht, alvorens hun de taak wordt opgedragen die een risico op blootstelling aan het vermelde gevaarlijke chemisch agens inhoudt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2023-11-16/13, art. 6, 026; Inwerkingtreding : 14-12-2023>
```

### wellbeing-at-work-code-2017 p-8f32f9af6e007a9277d34506 (context by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9)

```text
Art. VI.1-38. Het gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4.
Dit toezicht wordt aangevuld met de meest geschikte technieken voor het opsporen van aanwijzingen voor de ziekte of de schadelijke gevolgen voor de gezondheid. De bijlage VI.1-4 bevat een exemplatieve lijst van deze technieken evenals hun minimale uitvoeringstermijn.
De Minister kan deze bijlage aanpassen aan de stand van de wetenschap.
```

### wellbeing-at-work-code-2017 p-0b2b9e6c44b5df1da858196e (context by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9)

```text
Art. VI.1-13.Wanneer uit de resultaten van de in artikel VI.1-6 bedoelde risicoanalyse blijkt dat er een risico voor [1 het welzijn]1 van de werknemers bestaat, worden de in de hoofdstukken IV, V en IX van deze titel vastgestelde specifieke beschermings-, preventie- en bewakingsmaatregelen toegepast.
Deze specifieke maatregelen worden ingeschreven in het globaal preventieplan, bedoeld in artikel I.2-8.
----------
(1)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-076db34b10e8c097ef805278 (cited by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9)

```text
Art. VI.1-14.Wanneer uit de resultaten van de in artikel VI.1-6 bedoelde risicoanalyse blijkt dat er, gelet op de hoeveelheden van een gevaarlijk chemisch agens die op de arbeidsplaats aanwezig zijn, slechts een gering risico voor [1 het welzijn]1 van de werknemers bestaat en dat de overeenkomstig de artikelen VI.1-11 en VI.1-12 genomen maatregelen voldoende zijn om dit risico terug te dringen, zijn de maatregelen, opgesomd in de hoofdstukken IV, V en IX van deze titel niet van toepassing.
In geval de resultaten van deze risicoanalyse door de werknemersvertegenwoordigers in het Comit� worden betwist, dan worden de bepalingen bedoeld in artikel VI.1-18, derde en vierde lid toegepast.
----------
(1)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK IV. - Bijzondere preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-dd6fe646ac7e3baeccbf39c2 (context by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9)

```text
Art. VI.1-15.De werkgever zorgt ervoor dat het risico van een gevaarlijk chemisch agens voor [1 het welzijn]1 van werknemers op het werk wordt weggenomen of tot een minimum wordt verkleind.
----------
(1)<KB 2024-05-12/20, art. 112, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9, lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0, lk-9f041e57-2cd4-41f0-8d60-640eb022db1f, lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530, lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f, lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8, lk-c27752f7-6f7d-46a2-9655-2d63a4255c03, lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7, lk-508790c3-7860-4377-9722-3f9153c89885, lk-477899bb-41b7-42ab-90cd-a0314aaf5194, lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904, lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb, lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad, lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9, lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0, lk-9f041e57-2cd4-41f0-8d60-640eb022db1f, lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530, lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f, lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8, lk-c27752f7-6f7d-46a2-9655-2d63a4255c03, lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7, lk-508790c3-7860-4377-9722-3f9153c89885, lk-477899bb-41b7-42ab-90cd-a0314aaf5194, lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904, lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb, lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad, lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-5c2b1ed6-60bf-43b7-a91a-41ccab31e3b9, lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0, lk-9f041e57-2cd4-41f0-8d60-640eb022db1f, lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530, lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f, lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8, lk-c27752f7-6f7d-46a2-9655-2d63a4255c03, lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7, lk-508790c3-7860-4377-9722-3f9153c89885, lk-477899bb-41b7-42ab-90cd-a0314aaf5194, lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904, lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb, lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad, lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-5f1e174b799881b86cb5d4cd (context by lk-9dfbc8ff-a684-4eb9-b323-46f2c9b6fa94)

```text
5. de verslagen van de metingen, bedoeld in punt 1.A, 11�, derde streep en punt 1.B;
6. het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
7. de overschrijdingen van ��n tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
8. de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
9. de naam van de bezoekers en hun functie;
10. eventuele opmerkingen van de met het toezicht belaste ambtenaren.
3. De organisatie van de arbeidstijd, bedoeld in artikel VI.3-66
De organisatie van de arbeidstijd is het voorwerp van een risicoanalyse, die rekening houdt met de bijzondere arbeidsomstandigheden. Geen enkele werknemer mag langer dan twee uur ononderbroken in een hermetisch afgesloten zone werken.
Mits gunstig advies van de preventieadviseur-arbeidsarts mag onder welomschreven voorwaarden gedurende langere periodes worden gewerkt.
Pauzes worden ingelast om te vermijden dat er een belasting ontstaat ten gevolge van de zwaarte van het werk.
4. Contact met de plaatsen waar de werken worden uitgevoerd
Visueel contact met de plaatsen waar de werken worden uitgevoerd en auditief contact met een persoon buiten de hermetische zone is op elk ogenblik mogelijk.
Visueel contact wordt gewaarborgd door het installeren van kijkvensters in de hermetische afsluiting of van camera's op de plaatsen waar de werken worden uitgevoerd.]1
----------
(1)<KB 2025-12-19/29, art. 36, 033; Inwerkingtreding : 22-12-2025>
(2)<KB 2025-12-19/29, art. 63, 033; Inwerkingtreding : 21-12-2027>
```

### wellbeing-at-work-code-2017 p-b3272ba0eb4173617d05fd2b (cited by lk-9dfbc8ff-a684-4eb9-b323-46f2c9b6fa94)

```text
Art. NVI.3-5.[1 BIJLAGE VI.3-5
[2 Werkwijze bij monsternemingen in het kader van de inventarisatie]2
Asbestinventarisering kan aanleiding geven tot blootstelling aan asbest : bijgevolg dienen de bepalingen van boek VI, titel 3 van de codex over het welzijn op het werk toegepast te worden bij asbestinventariseringswerkzaamheden.
De inventariseerder heeft de vereiste uitrusting ter beschikking om representatieve monsters te nemen, kruisebesmetting tussen monsters te voorkomen, de omgeving niet contamineren en zichzelf te beschermen :
. Volgelaatsmasker / P3 filter met aanblaasunit (bij onderzoek in containment)
. Halfgelaatsmasker P3 filter (bij destructief onderzoek en monsternames)
. Veiligheidsbril
. Veiligheidsschoenen / veiligheidslaarzen
. Veiligheidshelm
. Wegwerpoverall
. Wegwerphandschoenen en werkhandschoenen
. Oordoppen
. Zuurstofmeter (bij onderzoek in kruipruimten)
. EHBO-trommel
. Camera
. Zaklamp
. Stofzuiger met absoluutfilter
. Afzetband / asbestlint
. Spuitlijm
. Duct-tape
```

### wellbeing-at-work-code-2017 p-9c12859718889ab867bf8fec (cited by lk-9dfbc8ff-a684-4eb9-b323-46f2c9b6fa94)

```text
. Ladder / trapje
. Gereedschapset, bestaande uit: punttang, combinatietang, waterpomptang, [2 breekmes]2, schroevendraaiers (kruis, plat), koevoet/breekijzer, (klauw)hamer, beitels (steen, hout), holle boor/kurkenboor, accuboormachine, endoscoop
. Monsterzakjes en stift voor het aanbrengen van codering
. Rolbandmaat; andere methoden van afstandmeting zijn toegestaan
. Hoekspiegeltje
. Kleefdoekjes (t.b.v. schoonmaak gereedschap)
. Stickers met asbestlogo
. Verfspuitbus voor markering
. Afvalzak met asbestopdruk ten behoeve van onder meer vervuilde uitrusting
Bovenstaande lijst is niet limitatief. Bijkomende uitrusting kan noodzakelijk blijken indien de monsternemingstechniek dat vereist of indien de risicoanalyse dat aangeeft.
De monsterneming van asbestverdachte materialen gebeurt volgens de meest recente en geschikte wetenschappelijke richtlijnen die een accuraat resultaat waarborgen en die een hoge bescherming van de inventariseerder en de omgeving waarborgen.
De personen die de [2 methodes en procedures]2 in de leidraad 'HSG248: Asbestos: The analysts' guide for sampling, analysis and clearance procedures' (ISBN: 978 0 7176 2875 2) toepassen, worden vermoed te beantwoordenaan de bepaling van het vierde lid.]1
----------
(1)<Ingevoegd bij KB 2023-02-12/02, art. 16, 021; Inwerkingtreding : 09-03-2023>
(2)<KB 2025-12-19/29, art. 37, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-9d985b08439fc581460de921 (context by lk-9dfbc8ff-a684-4eb9-b323-46f2c9b6fa94, lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. NVI.4-1. Bijlage
(Beeld niet opgenomen om technische redenen, zie B.St. van 02-06-2017, p. 61546)
```

### wellbeing-at-work-code-2017 p-5bb591b9e4c5200eb9e12aed (context by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
1.3.1 Formulieren op naam voor de voorafgaande gezondheidsbeoordeling. S
1.3.2 Formulieren op naam voor de periodieke gezondheidsbeoordeling (jaarlijks). S
1.3.3 Register van de blootgestelde werknemers. - Namen van de werknemers.
- Aard en duur van de activiteit. - Blootstellingsniveaus. S
1.4. Werkwijze voor het opstellen van de risicoanalyse
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.4.1 Een document dat de methode en de middelen beschrijft die gebruikt worden voor de analyse van de risico's voor de gezondheid en de veiligheid bij de uitvoering van alle fasen van een werf (specifieke situatie) rekening houdend met de organisatie, de plaatsen, de materialen, de processen, enz... De methode houdt noodzakelijkerwijze de volgende stappen in:
- de identificatie van de gevaren voor de gezondheid en de veiligheid;
- de bepaling en de evaluatie van de risico's;
- de bepaling van de te nemen preventiemaatregelen. S
1.5. Werkwijze voor het opstellen van het werkplan
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.5.1 Een document dat de verschillende stappen bij de realisatie van het werkplan en de verantwoordelijkheden en competenties van de betrokkenen beschrijft. Het opstellen van het werkplan omvat ten minste de volgende stappen:
- het voorafgaand bezoek aan de plaatsen waar de werken zullen plaatsvinden;
- de identificatie en lokalisatie van de ABM(3);
- de risicobeoordeling;
- de keuze van de werkmethodes;
- het opstellen van het eigenlijke werkplan (zie 2.2.11 of 2.3.26) en de instructies voor de werknemers, aangepast aan de specifieke omstandigheden van de werf. S
1.6. Werkwijze voor de melding van asbestwerkzaamheden
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
```

### wellbeing-at-work-code-2017 p-1c67d6e7c728f1ce7b3ae9ce (cited by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
1.6.1 Een document dat de procedure voor melding aan de bevoegde administratie en aan de werkgever die opdrachtgever van de werken is, beschrijft. De melding omvat ten minste de volgende inlichtingen:
- de ligging van de bouwplaats, de plaats waar de werkzaamheden worden verricht en, indien relevant, de specifieke zones waar de werkzaamheden plaatsvinden;
- de gebruikte of gehanteerde soorten en hoeveelheden asbest en de beschrijving van het asbest waaraan de werknemers kunnen worden blootgesteld;
- de verrichte werkzaamheden en toegepaste proc�d�s, onder meer voor de bescherming en ontsmetting van werknemers, voor afvalverwijdering en, indien relevant, voor luchtverversing bij werkzaamheden in gesloten ruimten;
- het aantal betrokken personen: een lijst van de personen die waarschijnlijk op de plaats in kwestie zullen werken, hun individuele opleidingsgetuigschriften en in voorkomend geval, de datum van hun laatste gezondheidsbeoordeling overeenkomstig hoofdstuk VII, afdeling 3 van deze titel;
- de begindatum van de werken, alsmede de duur ervan;
- de maatregelen die zijn genomen om de blootstelling van de werknemers aan asbest te beperken, met inbegrip van een overzicht van de gebruikte uitrusting;
- de identificatie van het laboratorium bedoeld in artikel VI.3-18;
- de identiteit en contactgegevens van de werfleider, de bedrijfsverantwoordelijken en de opdrachtgever van de werken. S
2. Technische vereisten
Documenten, procedures of specifieke instructies moeten voor elk van de volgende bepalingen schriftelijk worden vastgelegd.
2.1. Eenvoudige handelingen
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
2.1.1 Eigenschappen van de uitrusting Technische fiches met de relevante eigenschappen (b.v. van fixatiemiddelen) of gebruiksaanwijzingen. S
2.1.2 Beschrijving van de voorbereiding en opbouw van de werf Verifi�ren van de toepasbaarheid van de methode, maatregelen in het geval van aanpassing van de werkvoorwaarden, afbakening en signalisatie. S
2.1.3 Werkmethode (algemeen) Beschrijving van de algemene werkmethode(n) en validatie(s) van deze werkmethode(n) met blootstellingsgegevens verkregen door representatieve metingen, uitgevoerd volgens bepalingen van de titels 1 en 3 van dit boek. Deze validaties moeten uiterlijk 2 jaar na de melding gebeuren. S
2.1.4 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.1.4.1 Ademhalingstoestellen Beschrijving van de ademhalingstoestellen en procedures voor het gebruik (waaronder fit tests en fit checks), het onderhoud en de periodieke controle met visum van de preventieadviseur-arbeidsarts, controles. S
Beoordelingsrapport van de ademhalingstoestellen, met het advies van de preventieadviseur-arbeidsarts. S
2.1.5 Metingen Beschrijving van de soort en frequenties van de metingen, controles. S
```

### wellbeing-at-work-code-2017 p-2b7126437dc6e0a17eee30d3 (context by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
2.1.6 Afval Beschrijving van de werkwijzen voor de verpakking, de tijdelijke opslag en de verwijdering van het afval. S
2.1.7 Maatregelen bij overschrijding van de grenswaarde Beschrijving van de correctieve maatregelen. S
2.1.8 Algemene procedure voor de ontsmetting van het materiaal en de uitrusting Ontsmetting en verpakking van het materiaal en de uitrusting in de zone.
Ontsmetting van het materiaal en de uitrusting bij onderhoud en reparatie in het bedrijf. S
2.1.9 Controle op de afwezigheid van het asbestrisico bij het be�indigen van de activiteiten Verantwoordelijkheden, werkwijzen, beschrijving van de te verrichten controles en rapportering. S
2.1.10 Risicoanalyse (specifiek) Voor elke specifieke werksituatie (werf) wordt een rapport opgesteld volgens de in het document bedoeld in punt 1.4 omschreven methode. De analyse omvat alle fasen van de werf, inclusief de voorbereiding. C
2.1.11 Werkplan (specifiek) Het telkens aan de specifieke omstandigheden van de werf in kwestie aangepaste werkplan omvat:
- de aard, opeenvolging, duur van de activiteiten;
- een schema van de lokalisatie van de ABM(3);
- de werkmethodes en instructies voor de werknemers, aangepast aan het specifiek karakter van de werf en betrekking hebbende op alle fasen van de uitvoering van het werk;
- de PBM (*);
- de eigenschappen van de uitrusting (voor ontsmetting, bescherming);
- de procedure om bij het einde van de werkzaamheden aan te tonen dat er geen asbestrisico meer aanwezig is. (*)(*) Er kan worden gerefereerd naar procedures of overeenkomstige instructies indien de kopie�n daarvan op de werf ter beschikking zijn. Elke wijziging aan de procedures moet worden gemotiveerd en omschreven.
2.2. Couveusezak (4)
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
2.2.1 Eigenschappen van de uitrusting Technische fiches met de relevante eigenschappen, met name voor de couveusezakken en de stofzuigers. S
2.2.2 Beschrijving van de voorbereiding en opbouw van de werf Verifi�ren van de toepasbaarheid van de methode, maatregelen in het geval van aanpassing van de werkvoorwaarden, afbakening en signalisatie. S
2.2.3 Werkmethode (algemeen) Beschrijving van de algemene werkmethode. S
2.2.4 PBM Beschrijving van de PBM en onderhoudsprocedures. S
2.2.4.1 Ademhalingstoestellen Beschrijving van de ademhalingstoestellen en procedures voor het gebruik (waaronder fit tests en fit checks), het onderhoud en de periodieke controle met visum van de preventieadviseur-arbeidsarts, controles. S
```

### wellbeing-at-work-code-2017 p-a2a55746f9a8cda20111157c (cited by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. NVI.4-2.[1 BIJLAGE VI.4-2
Technisch referentieel bedoeld in artikel VI.4-4, 3�
1. Algemene vereisten
Documenten, procedures of specifieke instructies moeten voor elk van de volgende bepalingen schriftelijk worden vastgelegd.
1.1. Normen
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.1 De van toepassing zijnde normen. In een toegankelijke vorm. S
1.2. Informatie en opleiding voor werknemers die sloop- en verwijderingswerken uitvoeren
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
1.2.1 Opleidingsprogramma. De lijst van werknemers en functies die een specifieke bekwaamheid vereisen (asbestverwijderaar, werfleider, ...).
Een basisopleiding (32u voor de techniek van de couveusezak en de hermetische zone, 8u voor de techniek van de eenvoudige handelingen).
Een jaarlijkse bijscholing (8u).
Een theoretisch gedeelte.
Een praktisch gedeelte.
Een inhoud van de opleidingen die ten minste betrekking heeft op:
- de eigenschappen van asbest en de effecten van asbest op de gezondheid, met inbegrip van het synergetische effect van roken;
- de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
- de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
- de vereisten en voorschriften inzake het gezondheidstoezicht;
- de veilige werkmethoden en meettechnieken;
```

### wellbeing-at-work-code-2017 p-fbdb98407469154f1598eb6d (context by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
- het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de noodprocedures, met inbegrip van eerste hulp op de bouwplaats en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de ontsmettingsprocedures en de specifieke regels die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
- de reglementering inzake sloop en verwijdering van asbest of asbesthoudende materialen;
- de technieken voor sloop en verwijdering van asbest of asbesthoudende materialen en de daaraan verbonden risico's voor de veiligheid en gezondheid;
- het gebruik van technologische apparatuur en machines om het vrijkomen en de verspreiding van asbestvezels tijdens de arbeidsprocessen te beperken;
- de specifieke regels en technieken voor de behandeling en de verwijdering van asbestafval.
De co�rdinaten van de externe organisator.
Buitenlandse opleidingen waarvan de inhoud equivalent is zijn toegelaten voor zover er een bijkomende opleiding over de Belgische reglementering wordt gegeven. Deze bijkomende opleiding wordt gegeven onder de vorm van een bijscholing. S
1.2.2 Een opleidingshandboek. Overeenkomstig het gevolgde programma. S
1.2.3 De individuele nota's. Inlichtingen en instructies bedoeld in artikel VI.2-12. S
1.2.4 De opleidingsgetuigschriften van de basisopleiding van elke verwijderaar en werfleider. Naam, voornaam
Data van de opleiding
Aard van de opleiding basis bijscholing
Inhoud van de opleiding theorie praktijk verwijderaar/werfleider
Duur van de opleiding
Evaluatie van de opleiding S
1.2.5 Het bewijs van deelname van de jaarlijkse bijscholing van elke verwijderaar en werfleider. Naam, hoedanigheid, handtekening van de opleidingsverantwoordelijke S
1.3. Gezondheidstoezicht
DOCUMENTEN/PROCEDURES /INSTRUCTIES SPECIFICATIES/INHOUD S(1)/C(2)
```

### wellbeing-at-work-code-2017 p-978a7f39c401646ab7c828c8 (context by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. VI.4-3.Enkel de ondernemingen erkend volgens de bepalingen van [2 dit hoofdstuk]2 mogen de benaming "Onderneming voor asbestverwijdering erkend door de [1 FOD Werkgelegenheid]1" dragen en sloop- of verwijderingswerkzaamheden [2 ...]2 verrichten.
[2 ...]2
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-19/29, art. 42, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Erkenningsvoorwaarden]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-255f3e3cc540e047213b6c92 (cited by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. VI.4-4.[1 Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden]1 :
1� [1 een onderneming zijn, opgericht]1 in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen ��n van de lidstaten hebben;
2� het bewijs leveren dat hij een kwaliteitsborgingsysteem toepast dat voldoet aan de volgende voorwaarden :
a) beantwoorden aan de bepalingen vermeld in bijlage VI.4-1;
b) en gecertificeerd zijn door :
- een instelling, geaccrediteerd volgens de norm NBN EN ISO/IEC 17021 overeenkomstig boek VIII, titel 2 van het Wetboek van economisch recht van 28 februari 2013,
- of een instelling, geaccrediteerd door een instelling die medeondertekenaar is van de akkoorden van wederzijdse erkenning van de "European Cooperation for Accredition" voor de sector "kwaliteitsmanagementsystemen".
Het in het eerste lid bedoelde bewijs wordt geleverd door een certificaat, afgeleverd door een in het eerste lid, b), bedoelde geaccrediteerde certificatie-instelling;
3� aantonen over de technische en organisatorische onderlegdheid te beschikken om, wat betreft de gekozen soorten technieken voor sloop- of asbestverwijderingswerken [1 vermeld in de aanvraag]1, het referentieel te kunnen naleven bedoeld in bijlage VI.4-2;
4� [1 zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze duurzame samenwerking wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet, met deze onderneming verbonden zijn door middel van een arbeidsovereenkomst van onbepaalde duur, of indien de rechtspositie van deze personen eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die in de aanvraag werden vermeld;]1
5� kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6� over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
[1 7� erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen de personen bedoeld in 4� worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
8� indien de aanvraag betrekking heeft op de techniek van de hermetisch afgesloten zone bedoeld in artikel VI.3-61, minstens drie personen zoals bedoeld in 7� inzetten, waarbij de opleiding van minstens ��n persoon moet beantwoorden aan de opleiding voor werfleider, bedoeld in artikel VI.3-68, � 1;
9� indien meerdere erkende ondernemingen op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;
10� geen beroep doen op ter beschikking gestelde werknemers voor het uitvoeren van de sloop- of verwijderingswerkzaamheden;
11� indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;
12� de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28.]1
----------
(1)<KB 2025-12-19/29, art. 43, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-1cd3cdbc6e3098192a3d1c97 (cited by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Afdeling 3. [1 - Erkenningsprocedure]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-72e97cdb7fbaa679f6b0c058 (cited by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. VI.4-20. [1 Sloop of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen mogen enkel worden uitgevoerd:
1� door ondernemingen die erkend zijn overeenkomstig de bepalingen van hoofdstuk I van deze titel;
2� door ondernemingen die voldoen aan de voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen en die opgenomen zijn in de lijst bedoeld in artikel VI.4-23.
In afwijking van het eerste lid, mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA. Deze werkgevers mogen deze werkzaamheden niet bij derden uitvoeren en worden niet opgenomen op de lijst bedoeld in artikel VI.4-23.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
Afdeling 2. [1 - Voorwaarden om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-26b62002128c9ed1198f9185 (cited by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. VI.4-21. [1 Om sloop- of verwijderingswerkzaamheden te mogen uitvoeren door middel van de techniek van de eenvoudige handelingen, voldoet de onderneming aan de volgende voorwaarden:
1� een onderneming zijn, opgericht in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen ��n van de lidstaten hebben;
2� beschikken over de technische en organisatorische onderlegdheid om het referentieel te kunnen naleven bedoeld in bijlage VI.4-2, wat betreft de techniek van de eenvoudige handelingen, gericht op de door de onderneming vermelde soorten asbesthoudende materialen en hun toepassingen;
3� zorgen voor een duurzame samenwerking met de personen waarop de onderneming een beroep doet. Deze wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet met deze onderneming verbonden zijn door een arbeidsovereenkomst van onbepaalde duur, of indien hun rechtspositie eenzijdig is geregeld door de overheid, of indien het gaat om de vennoten van de onderneming die opgenomen zijn in de melding bedoeld in artikel VI.4-23;
4� erover waken dat voor de sloop- of verwijderingswerkzaamheden alleen personen bedoeld in 3� worden ingezet die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;
5� kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
6� over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;
7� indien meerdere ondernemingen bedoeld in artikel VI.4-20 op eenzelfde werf werkzaam zijn, moeten de zones en taken van elke onderneming duidelijk afgebakend zijn;
8� geen beroep doen op ter beschikking gestelde werknemers, voor het uitvoeren van sloop- of verwijderingswerkzaamheden;
9� indien de op de lijst opgenomen of erkende onderneming een beroep doet op onderaanneming, moeten de onderaannemers eveneens op de lijst opgenomen zijn of erkend zijn;
10� de door de algemene directie TWW nodig geachte onderzoeken ondergaan betreffende het uitvoeren van de sloop- of verwijderingswerkzaamheden zoals opgegeven in de melding;
11� beschikken over een validering van de werkmethodes die opgenomen zijn in de melding bedoeld in artikel VI.4-23, binnen twee jaar na deze melding, met blootstellingsgegevens verkregen door metingen, uitgevoerd volgens de bepalingen van titel 3 van dit boek;]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-7e2318c5150cb3df83bb4440 (context by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. VI.4-22. [1 De onderneming houdt alle documenten, stukken en bewijzen waaruit blijkt dat aan de voorwaarden bedoeld in dit hoofdstuk is voldaan, ter beschikking van de met het toezicht belaste ambtenaren. De algemene directie HUA en de algemene directie TWW kunnen bij de onderneming te allen tijde deze documenten, stukken en bewijzen opvragen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
Afdeling 3. [1 - Procedure om te worden opgenomen in de lijst van ondernemingen die sloop- of verwijderingswerkzaamheden mogen uitvoeren door middel van de techniek van de eenvoudige handelingen]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-815fa7730379833a757b4fd9 (context by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. VI.4-19. [1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1� de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2� soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-e0979d3d1734d63cf7576deb (context by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
- de PBM (*);
- de CBM (*);
- de werkmethode en de instructies voor de werknemers, aangepast aan de specifieke situatie van de werf en betrekking hebbende op alle fasen van de uitvoering van de werken;
- de specifieke noodmaatregelen voor de welbepaalde situatie;
- de procedure om bij het einde van de werkzaamheden aan te tonen dat er geen asbestrisico meer aanwezig is (*).
(*) Er kan worden gerefereerd naar procedures of overeenkomstige instructies indien de kopie�n daarvan op de werf ter beschikking zijn.
Elke wijziging aan de procedures moet worden gemotiveerd en omschreven C
2.3.27 Werfregister (specifiek) Het werfregister bevat de volgende rubrieken:
de identiteit van de persoon belast met de leiding van de werkzaamheden op de bouwplaats;
- een afschrift van de formulieren voor de gezondheidsbeoordeling van alle werknemers die betrokken zijn bij de sloop of verwijdering van asbest of asbesthoudende materialen;
- de vaststellingen gemaakt tijdens de rooktest;
- de bijzondere maatregelen die door de ambtenaar belast met het toezicht worden opgelegd of toegelaten, rekening houdend met de technische kenmerken van de bouwplaats of het uit te voeren werk en met de aard van het risico voor de werknemers;
- de verslagen van de metingen;
- het verslag van de incidenten die zich tijdens de werkzaamheden hebben voorgedaan en die een besmetting van de inkomsluizen of aangrenzende zones of een blootstelling van de werknemers hebben veroorzaakt;
- de overschrijdingen van ��n tiende van de grenswaarde en van de grenswaarde uitgedrukt als bovengrens van het betrouwbaarheidsinterval en de maatregelen die werden genomen;
- de dagelijkse vermelding van de naam van de werknemers die op de bouwplaats aanwezig zijn, alsook van het beginuur en het einduur van hun dagtaken en van de aard van de uitgevoerde activiteit;
- de namen van de bezoekers en hun functie;
- eventuele opmerkingen van de met het toezicht belaste ambtenaren. C
(1) S: wil zeggen dat de documenten op de hoofdzetel van het bedrijf of bij zijn procuratiehouder of vertegenwoordiger in Belgi� beschikbaar moeten zijn.
(2) C: wil zeggen dat de documenten op de werf in kwestie beschikbaar moeten zijn en daarna bewaard worden op S(1) gedurende een periode van minimum 3 jaar.
```

### wellbeing-at-work-code-2017 p-c96636cc1bcda838b55e95e5 (cited by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
(3) ABM: asbest bevattend materialen
(4) Methode van de couveuse-zak: methode om asbest en ABM(3) te verwijderen, beschreven in boek VI, titel 3, hoofdstuk X, afdeling 4.
(5) Methode van de hermetisch afgesloten zone: methode om asbest en ABM(3) te verwijderen, beschreven in boek VI, titel 3, hoofdstuk X, afdeling 5.]1
----------
(1)<KB 2025-12-19/29, art. 57, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-86dcc734763e937c3bf00903 (context by lk-de868649-83c3-4e2d-a304-72bbb714022f, lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0)

```text
Art. NVI.4-3. [1 BIJLAGE VI.4-3
Niet-limitatieve lijst van soorten asbesthoudende materialen en hun toepassingen, zoals bedoeld in art. VI.4-19, 2�
Asbesthoudende materialen:
* Asbestcementen golfplaat
* Asbestcementen daklei
* Asbestcementen plaat
* Asbestcementen buis
* Asbestkarton (waarbij het asbest gefixeerd is)
* Asbesthoudend geweven materiaal
* Andere (door aanvrager te specifi�ren)
Toepassingen:
* Dakbedekking, dakbeslag, gevelplaat, rioolbuis, waterleidingbuis, schoorsteen, ventilatiepijp, brandwerende koorden in kachels, ketels en rookgaskanalen, andere (door aanvrager te specifi�ren)"
Gezien om gevoegd te worden bij ons besluit van 19 december 2025 tot wijziging van de codex over het welzijn op het werk met betrekking tot asbest]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 58, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-45a98a69b63c4a1f4588852e (context by lk-de868649-83c3-4e2d-a304-72bbb714022f)

```text
Art. VI.4-5.� 1. [1 De aanvrager dient een aanvraag tot erkenning of hernieuwing van erkenning, evenals de erbij horende stukken, in bij de [2 algemene directie]2 HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
� 2. De aanvraag vermeldt [1 inzonderheid]1 de soorten technieken voor sloop- of asbestverwijderingswerken waarop de erkenningsaanvraag betrekking heeft.
� 3. [1 ...]1
----------
(1)<KB 2024-05-12/20, art. 116, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-19/29, art. 44, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-01311236219cf1a29236daf5 (cited by lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0, lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. NVII.1-1.[1 BIJLAGE VII.1-1
Lijst van de biologische agentia en hun classificatie, bedoeld in artikel VII.1-3, tweede lid
INLEIDING
1. Overeenkomstig de bepalingen van artikel VII.1-3 worden alleen agentia waarvan bekend is dat zij bij de mens infectieziekten kunnen verwekken, in de lijst opgenomen.
Agentia die wel bij dieren en planten, maar voor zover bekend niet bij mensen ziekten kunnen verwekken, zijn niet opgenomen.
Bij de opstelling van de onderhavige lijst van geclassificeerde biologische agentia zijn genetisch gemodificeerde micro-organismen buiten beschouwing gelaten.
2. Bij het opstellen van de lijst is uitgegaan van de werking van de agentia op gezonde werknemers.
Er is niet specifiek rekening gehouden met bijzondere effecten op personen met een eventuele verhoogde vatbaarheid als gevolg van bijvoorbeeld pre-existente ziekte, medicijngebruik, stoornissen van het immuunsysteem, zwangerschap of borstvoeding.
Ook met het verhoogde risico voor dergelijke werknemers dient bij de risicoanalyse rekening te worden gehouden.
In het kader van bepaalde industri�le processen, bepaalde laboratoriumwerkzaamheden of bepaalde activiteiten in dierenverblijven die een blootstelling van de werknemers aan biologische agentia van groep 3 of 4 inhouden of kunnen inhouden, moeten technische preventiemaatregelen overeenkomstig het bepaalde in de artikelen VII.1-20, VII.1-21 en VII.1-22 worden opgesteld.
3. Biologische agentia die niet in groep 2, 3 of 4 zijn ingedeeld, vallen niet automatisch onder groep 1.
In het geval van geslachten waarvan van meer dan ��n soort bekend is dat zij pathogeen zijn voor de mens, omvat de lijst die soorten die meestal worden aangetroffen bij ziektegevallen, en wordt vermeld dat andere soorten van dat geslacht ook van invloed kunnen zijn op de gezondheid.
Indien een heel geslacht in de lijst is opgenomen, zijn de soorten en stammen waarvan bekend is dat zij niet pathogeen zijn, impliciet van de classificatie uitgesloten.
4. De in deze classificatie voor de agentia gehanteerde nomenclatuur is in overeenstemming met de meest recente internationale conventies inzake de taxonomie en nomenclatuur van de agentia ten tijde van de samenstelling van de lijst.
5. Deze lijst van geclassificeerde biologische agentia is in overeenstemming met de stand van de kennis ten tijde van de opstelling ervan.
6. Alle bij de mens reeds ge�soleerde virussen die nog niet ge�valueerd en in deze bijlage opgenomen zijn, worden minimaal in groep 2 ingedeeld.
7. Bepaalde in groep 3 ingedeelde en in de bijgevoegde lijst met een dubbele asterisk (**) aangeduide biologische agentia kunnen voor de werknemers een beperkt besmettingsrisico opleveren, omdat zij normaal niet via de lucht besmettelijk zijn.
8. De voorschriften inzake beheersingsmaatregelen die uit de classificatie van parasieten voortvloeien, hebben uitsluitend betrekking op de verschillende voor de mens op de arbeidsplaats infectieuze stadia in de levenscyclus van de parasiet.
9. Voorts bevat deze lijst afzonderlijke aanwijzingen wanneer biologische agentia allergische of toxische reacties kunnen veroorzaken, wanneer een doeltreffend vaccin beschikbaar is en wanneer de lijst van de aan het agens blootgestelde werknemers langer dan tien jaar dient te worden bewaard.
Deze aanwijzingen zijn gesystematiseerd in de vorm van de volgende noten:
```

### wellbeing-at-work-code-2017 p-9975648468976dfda83dc37e (cited by lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0, lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
A: Allergische reacties mogelijk
D: De lijst van aan dit biologische agens blootgestelde werknemers dient langer dan tien jaar na de laatste bekende blootstelling te worden bewaard
T: Productie van toxinen
V: Doeltreffend vaccin beschikbaar en geregistreerd in de EU
BACTERIEN en soortgelijke biologische agentia
NB: De vermelding van het hele geslacht met de toevoeging "spp." bij de biologische agentia van deze lijst verwijst naar andere soorten die tot dit geslacht behoren en die niet specifiek in de lijst zijn opgenomen, maar waarvan bekend is dat zij pathogeen zijn bij de mens. Zie inleidende opmerking 3 voor meer details.
Biologisch agens Classificatie Opmerkingen
Actinomadura madurae 2
Actinomadura pelletieri 2
Actinomyces gerencseriae 2
Actinomyces israelii 2
Actinomyces spp. 2
Aggregatibacter actinomycetemcomitans (Actinobacillus actinomycetemcomitans) 2
Anaplasma spp. 2
Arcanobacterium haemolyticum (Corynebacterium haenolyticum) 2
Arcobacter butzleri 2
Bacillus anthracis 3 T
Bacteroides fragilis 2
Bacteroides spp. 2
Bartonella bacilliformis 2
```

### wellbeing-at-work-code-2017 p-42d5e1f238306a45eb0e9092 (context by lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0)

```text
Art. VI.4-24. [1 De onderneming wordt van de in artikel VI.4-23 bedoelde lijst geschrapt:
1� indien blijkt dat de onderneming niet meer voldoet aan de voorwaarden gesteld in artikel VI.4-21;
2� indien de onderneming de bepalingen van titel 3 en titel 4 van dit boek niet naleeft;
3� indien de onderneming gedurende een periode van twee jaar, te rekenen vanaf de opname in de lijst, geen sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft gemeld aan de algemene directie TWW overeenkomstig artikel VI.3-27;
4� indien de algemene directie TWW heeft vastgesteld dat de onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen heeft uitgevoerd zonder de melding zoals bedoeld in artikel VI.3-27 te doen.
Alvorens de onderneming van de in artikel VI.4-23 bedoelde lijst wordt geschrapt, wordt zij in de gelegenheid gesteld toelichting te verschaffen.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
BOEK VII.- BIOLOGISCHE AGENTIA
TITEL 1.-. ALGEMENE BEPALINGEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-5a8148887b3828d1b19372f6 (cited by lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0)

```text
Art. VII.1-1. Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan biologische agentia.
```

### wellbeing-at-work-code-2017 p-e06c189fdf9cfc2e351ba298 (context by lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0)

```text
Art. VII.1-2. Voor de toepassing van deze titel wordt verstaan onder:
1� micro-organisme: een al dan niet cellulaire microbiologische entiteit, met het vermogen van replicatie of overdracht van genetisch materiaal;
2� celcultuur: het resultaat van het in vitro kweken van cellen afkomstig van meercellige organismen;
3� scherp medisch instrument: een voor de uitoefening van bepaalde medische handelingen benodigd voorwerp of instrument dat kan snijden of prikken en verwondingen en/of infecties kan veroorzaken. Een scherp medisch instrument wordt beschouwd als een arbeidsmiddel in de zin van boek IV, titel 2.
HOOFDSTUK II. - Risicoanalyse
```

### wellbeing-at-work-code-2017 p-c7efb813696e1e256be0f414 (context by lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0, lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Candida parapsilosis 2
Candida tropicalis 2
Cladophialophora bantiana (Xylohypha bantiana, Cladosporium bantianum, trichoides) 3
Cladophialophora modesta 3
Cladophialophora spp. 2
Coccidioides immitis 3 A
Coccidioides posadasii 3 A
Cryptococcus gattii (Filobasidiella neoformans var. bacillispora) 2 A
Cryptococcus neoformans (Filobasidiella neoformans var. neoformans) 2 A
Emmonsia parva var. parva 2
Emmonsia parva var. crescens 2
Epidermophyton floccosum 2 A
Epidermophyton spp. 2
Fonsecaea pedrosoi 2
Histoplasma capsulatum 3
Histoplasma capsulatum var. farciminosum 3
Histoplasma duboisii 3
Madurella grisea 2
Madurella mycetomatis 2
Microsporum spp. 2 A
```

### wellbeing-at-work-code-2017 p-8d3e11e97d09572c71303f50 (cited by lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0, lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Nannizzia spp. 2
Neotestudina rosatii 2
Paracoccidioides brasiliensis 3 A
Paracoccidioides lutzii 3
Paraphyton spp. 2
Rhinocladiella mackenziei 3
Biologisch agens Classificatie Opmerkingen
Scedosporium apiospermum 2
Scedosporium prolificans (inflatum) 2
Sporothrix schenckii 2
Talaromyces marneffei (Penicillium marneffei) 2 A
Trichophyton rubrum 2 A
Trichophyton tonsurans 2 A
Trichophyton spp. 2"
]1
----------
(1)<KB 2020-11-23/03, art. 2, 013; Inwerkingtreding : 06-12-2020>
```

### wellbeing-at-work-code-2017 p-f310fdba0199d0777d98f509 (context by lk-0d5d26f8-c107-4a13-a7c5-77442d2e64d0, lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. NVII.1-2.[1 BIJLAGE VII.1-2
Aanwijzingen voor beheersingsmaatregelen en beheersingsniveaus
bedoeld bij artikel VII.1-21
Opmerking vooraf
[2 Bij de toepassing van de maatregelen in deze bijlage wordt rekening gehouden met de aard van de werkzaamheden, de beoordeling van de risico's voor de werknemers en de aard van het betrokken biologische agens.
In de tabel betekent "aanbevolen" dat de maatregelen in beginsel moeten worden toegepast, tenzij uit de resultaten van de in artikel VII.1-4, 2� bedoelde beoordeling anders blijkt.]2
A. Beheersingsmaatregelen B. Beheersingsniveaus
2 3 4
Arbeidsplaats
1. De arbeidsplaats moet gescheiden zijn van de plaatsen voor andere werkzaamheden in hetzelfde gebouw 2. De arbeidsplaats moet hermetisch afsluitbaar zijn ten behoeve van fumigatie Nee Nee Aanbevolen Aanbevolen Ja Ja
Faciliteiten
3. Ge�nfecteerd materiaal, inclusief dieren, moet worden gehanteerd in een veiligheidskast of isolatieruimte of met gebruik van een andere passende afscherming Alleen indien nodig Ja, indien infectie via de lucht kan plaatsvinden Ja
Uitrusting
4. De luchttoevoer naar en -afvoer van de arbeidsplaats moeten gefiltreerd worden met behulp van HEPA (1) of soortgelijke middelen Nee Ja, op de luchtafvoer Ja, op de luchttoevoer en de luchtafvoer
5. De arbeidsplaats moet ten opzichte van de atmosfeer op een negatieve luchtdruk worden gehouden Nee Aanbevolen Ja
6. Voor water ondoorlaatbare oppervlakken die gemakkelijk zijn schoon te maken Ja, voor werktafel en bodem Ja, voor werktafel, bo dem en andere op grond van een risicobeoorde ling bepaalde oppervlakken Ja, voor werktafel, muren, bodem en plafond
7. Tegen zuren, alkali�n, oplosmiddelen en desinfectiemiddelen bestendige oppervlakken Aanbevolen Ja Ja
Modus operandi
8. Alleen bevoegde werknemers hebben toegang Aanbevolen Ja Ja, via een luchtsluis (2)
9. Doeltreffende controle van dragers/ overdragers, bijvoorbeeld knaagdieren en insecten Aanbevolen Ja Ja
```

### wellbeing-at-work-code-2017 p-574ab198184a62b6cc9ca565 (context by lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Bartonella quintana (Rochalimaea quintana) 2
Bartonella (Rochalimaea) spp. 2
Bordetella bronchiseptica 2
Bordetella parapertussis 2
Bordetella pertussis 2 T, V
Bordetella spp. 2
Borrelia burgdorferi 2
Borrelia duttonii 2
Borrelia recurrentis 2
Borrelia spp. 2
Brachyspira spp. 2
Brucella abortus 3
Brucella canis 3
Brucella inopinata 3
Brucella melitensis 3
Brucella suis 3
Burkholderia cepacia 2
Burkholderia mallei (Pseudomonas mallei) 3
Burkholderia pseudomallei (Pseudomonas pseudomallei) 3 D
Biologisch agens Classificatie Opmerkingen
```

### wellbeing-at-work-code-2017 p-4a7c418b2750113797b2d824 (cited by lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. VII.1-10. Onverminderd de bepaling van artikel I.4-5, houdt de werkgever, op de arbeidsplaats en ter beschikking van de met het toezicht belaste ambtenaren, een naamlijst bij van de werknemers die de in artikel VII.1-4 bedoelde werkzaamheden verrichten en die worden blootgesteld aan biologische agentia van groep 3 of 4, waarbij wordt aangegeven welk soort werk werd verricht, met zo mogelijk de vermelding van het biologisch agens waaraan de werknemers worden blootgesteld en, in voorkomend geval, de in artikel VII.1-76 bedoelde ongevallen of incidenten.
```

### wellbeing-at-work-code-2017 p-da06249398f2b0290dc7ce3c (cited by lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. VII.1-11. De lijst wordt in de hoofdzetel van het departement of de afdeling belast met het medisch toezicht van de interne of externe dienst van de werkgever bewaard gedurende ten minste tien jaar na het einde van de blootstelling.
De lijst wordt op dezelfde plaats gedurende een periode van dertig jaar na de laatst bekende blootstelling bewaard ingeval het gaat om blootstellingen die kunnen resulteren in infecties die:
1� worden veroorzaakt door biologische agentia waarvan bekend is dat zij hardnekkige of latente infecties teweeg kunnen brengen;
2� op basis van de huidige kennis pas vele jaren later, wanneer de ziekte zich ontwikkelt, kunnen worden onderkend;
3� een bijzonder lange incubatieperiode hebben, alvorens de ziekte zich ontwikkelt;
4� behandeling ten spijt, gedurende lange tijd steeds opnieuw de kop opsteken;
5� ernstige gevolgen op lange termijn kunnen hebben.
Het departement of de afdeling belast met het medisch toezicht van de interne of externe dienst die zijn werkzaamheden staakt, verwittigt de algemene directie TWW ten minste drie maanden op voorhand, ten einde deze de gelegenheid te geven te beslissen welke maatregelen moeten worden genomen betreffende de bestemming van de naamlijst.
```

### wellbeing-at-work-code-2017 p-939f778ab5a640532927e9c8 (context by lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. VII.1-12.De bevoegde preventieadviseur en de [1 preventieadviseur-arbeidsarts]1 krijgen inzage in de lijst.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Art. VII. 1-13.- Iedere werknemer krijgt inzage in de informatie van de lijst die hem persoonlijk betreft.
HOOFDSTUK IV. - Algemene preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-4953087724ae13c214291915 (context by lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. VII.1-9.De werkgever stelt, desgevraagd, het [1 ...]1 document bedoeld in artikel VII.1-8 ter beschikking van de met het toezicht belaste ambtenaar.
----------
(1)<KB 2024-05-12/20, art. 119, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK III. - Lijst van de blootgestelde werknemers
```

### wellbeing-at-work-code-2017 p-ee077b1b70ee34f7e9520e45 (context by lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. VII.1-17. Indien de resultaten van de risicoanalyse aantonen dat de blootstelling of de eventuele blootstelling verband houdt met een biologisch agens van groep 1 zonder identificeerbaar risico voor de gezondheid van de werknemers, inclusief de levende, verzwakte vaccins, is de werkgever ertoe gehouden de principes voor een goede arbeidsveiligheid en -hygi�ne na te leven.
```

### wellbeing-at-work-code-2017 p-edf28d32bf0df7f72e2dab72 (cited by lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. VII.1-18.[1 Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen, zoals bij de werkzaamheden van de indicatieve lijst bedoeld bij het volgende lid, is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is.]1
De in het eerste lid bedoelde werkzaamheden zijn inzonderheid:
1� werk in de voedingsindustrie;
2� werk in de landbouw;
3� werkzaamheden waarbij sprake is van contact met dieren of producten van dierlijke oorsprong;
4� werk in de gezondheidszorg, met inbegrip van werk in isolatie- en post-mortem-eenheden;
5� werk in klinische, veterinaire en diagnoselaboratoria, met uitsluiting van microbiologische diagnoselaboratoria;
6� werkzaamheden in diensten voor sociale hulp, noodhulp en in strafinrichtingen;
7� werk in vuilverwerkingsbedrijven;
8� werk in installaties voor de zuivering van afvalwater.
----------
(1)<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>
```

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-9f041e57-2cd4-41f0-8d60-640eb022db1f)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-05ab469a818f0e652c36fd31 (cited by lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530)

```text
Art. V.1-10.Indien de in artikel V.1-8 en V.1-9 voorgeschreven maatregelen niet kunnen genomen worden of ondoeltreffend blijken, wordt de duur van de blootstelling aan de warmte verlaagd.
Deze verlaging gebeurt door aanwezigheden op de betrokken werkpost af te wisselen met rusttijden ter plaatse of in rustlokalen, die beantwoorden aan de voorschriften bedoeld in artikel III.1-61 en in bijlage III.1-1.
De afwisseling van de aanwezigheidstijd op de werkpost en de rusttijden wordt bepaald overeenkomstig artikel V.1-4, � 1, derde lid.
Bovendien zorgt de werkgever, zonder kosten voor de werknemers, voor de verdeling van verfrissende dranken, overeenkomstig het advies van de [1 preventieadviseur-arbeidsarts]1, om het vochtverlies ten gevolge van de arbeidsomstandigheden te compenseren.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. - Overmatige warmte van klimatologische oorsprong
```

### wellbeing-at-work-code-2017 p-c505ba24316ffc70930eec4e (cited by lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530)

```text
Art. V.1-11.Wanneer de in artikel V.1-3, � 2, tweede lid bedoelde actiewaarden worden overschreden, neemt de werkgever de volgende maatregelen:
1� indien de overschrijding aanhoudt, installeert de werkgever binnen de 48 uur, na het ogenblik van de vaststelling van de overschrijding, in de werklokalen inrichtingen voor kunstmatige verluchting, overeenkomstig de bepalingen betreffende de luchtverversing van de arbeidsplaatsen;
2� indien, nadat de in punt 1� vermelde termijn verstreken is, de overschrijding voortduurt, voert de werkgever een regime in van beperkte aanwezigheid op de werkpost en van rusttijden zoals voorzien in artikel V.1-10, tweede en derde lid;
3� de werkgever zorgt, zonder kosten voor de werknemers, voor de verdeling van verfrissende dranken, overeenkomstig het advies van de [1 preventieadviseur-arbeidsarts]1, om het vochtverlies ten gevolge van de arbeidsomstandigheden te compenseren.
Wanneer de overschrijding van de actiewaarden bedoeld in artikel V.1-3, � 2, tweede lid zowel haar oorsprong vindt in technologische factoren als klimatologische factoren past de werkgever de bepalingen toe van de artikelen V.1-8 tot V.1-10.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-b7c4a6cb2c1bc9b0c082a598 (context by lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530)

```text
Art. V.1-12. De werknemers worden tegen de zonnestraling beschermd door om het even welke installatie die zich daarvoor leent of door een aanpassing van de arbeidsorganisatie.
De werknemers blootgesteld aan rechtstreekse zonnestraling beschikken over CBM of PBM.
Afdeling 3. - Korte blootstelling aan ernstige overmatige warmte bij interventies
```

### wellbeing-at-work-code-2017 p-8383acb388c06a98cc3bf53d (context by lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530)

```text
Art. V.1-9. Wanneer de overmatige warmte van technologische oorsprong wordt veroorzaakt door stralingen en de in artikel V.1-3, � 2, tweede lid bedoelde actiewaarden worden overschreden worden beveiligingsschermen of reflectorische beschermingskledij of beschermingskledij met een ingebouwd koelsysteem gebruikt.
```

### wellbeing-at-work-code-2017 p-8372b4b9eb050fa6bb51b580 (context by lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f)

```text
Art. V.1-2. Op grond van de in artikel V.1-1 bedoelde risicoanalyse, stelt de werkgever, overeenkomstig artikel I.2-7 en met inachtneming van de algemene preventiebeginselen bedoeld in artikel 5, � 1, tweede lid van de wet passende preventiemaatregelen vast :
1� die inspelen op de factoren bedoeld in artikel V.1-1, � 1, eerste lid, 1� tot 7� en de eventuele combinatie ervan;
2� die rekening houden met de actiewaarden bedoeld in artikel V.1-3 en de gangbare voorschriften en gebruiken inzake comfort op de arbeidsplaats.
De in het eerste lid, 2� bedoelde gangbare voorschriften en gebruiken inzake comfort op de arbeidsplaats worden inzonderheid beschreven in de norm NBN EN ISO 7730 "Ergonomie van de thermische omgeving : analytische bepaling en interpretatie van thermische behaaglijkheid door berekening van de PMV en PPD waarden en door criteria voor de plaatselijke behaaglijkheid".
HOOFDSTUK II. - Actiewaarden voor blootstelling
```

### wellbeing-at-work-code-2017 p-9a44f9cb39ba3f3d55a8b160 (cited by lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f)

```text
Art. V.1-3.� 1. Voor de blootstelling aan koude worden de actiewaarden voor blootstelling vastgesteld in functie van de fysieke werkbelasting.
De luchttemperatuur mag niet lager zijn dan:
a) 18� C voor zeer licht werk;
b) 16� C voor licht werk;
c) 14� C voor halfzwaar werk;
d) 12� C voor zwaar werk;
e) 10� C voor zeer zwaar werk.
� 2. Voor de blootstelling aan warmte, worden de actiewaarden voor blootstelling vastgesteld uitgaande van de WBGT-index in functie van de fysieke werkbelasting.
De waarde van deze index mag niet hoger zijn dan:
a) 29 voor zeer licht of licht werk;
b) 26 voor halfzwaar werk;
c) 22 voor zwaar werk;
d) 18 voor zeer zwaar werk.
De WBGT-index kan hetzij rechtstreeks gemeten worden, hetzij berekend worden uitgaande van de meting van de klimatologische parameters bedoeld in artikel V.1-1, � 1, eerste lid, 1� tot 4� waardoor een waarde kan worden bekomen die gelijkwaardig is aan deze WBGT-index.
De berekening van de WBGT-index kan gebeuren volgens methodes zoals deze die gepubliceerd zijn op de website van de [1 FOD Werkgelegenheid]1.
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK III. - Programma van technische en organisatorische maatregelen
```

### wellbeing-at-work-code-2017 p-3429d5ed8a39f951ee8ef82f (context by lk-7a0120b1-8f6e-4074-b47e-bd9829917a5f)

```text
Art. V.1-4.� 1. Wanneer de heersende temperaturen wegens technologische of klimatologische redenen de actiewaarden bedoeld in artikel V.1-3 kunnen overschrijden, gaat de werkgever, op grond van de in artikel V.1-1 bedoelde risicoanalyse, vooraf over tot de opstelling van een programma van technische en organisatorische maatregelen om de blootstelling aan, al naargelang het geval, koude of warmte en de daaruit voortvloeiende risico's te voorkomen of tot een minimum te beperken.
De in het eerste lid bedoelde technische en organisatorische maatregelen hebben inzonderheid betrekking op :
1� technische maatregelen die inspelen op de temperatuur van de omgevingslucht, de luchtvochtigheid, de thermische straling of de luchtstroomsnelheid inzonderheid het voorzien van inrichtingen voor kunstmatige ventilatie, overeenkomstig de bepalingen betreffende de luchtverversing van arbeidsplaatsen, het opvangen en afvoeren van warme en vochtige dampen of gassen, het plaatsen van reflecterende afschermingen en het gebruik van luchtbevochtigers of -ontvochtigers;
2� het verlagen van de fysieke werkbelasting door aanpassing van de arbeidsmiddelen of van de werkmethodes;
3� alternatieve werkmethoden die de noodzaak van blootstelling aan overmatige koude of warmte verminderen;
4� de beperking van de duur en intensiteit van de blootstelling;
5� het aanpassen van de werkroosters of de arbeidsorganisatie zodanig dat de blootstellingsduur van de werknemer aan de overmatige warmte verlaagd wordt, en, indien nodig, periodes van aanwezigheid op de werkpost worden afgewisseld met rusttijden, door te brengen ter plaatse of in rustlokalen, die beantwoorden aan de voorschriften bedoeld in artikel III.1-61 en in bijlage III.1-1;
6� het verschaffen van kledij die de werknemers beschermt tegen de blootstelling aan overmatige koude of warmte en tegen vocht of thermische straling;
7� het zonder kosten voor de werknemers ter beschikking stellen van aangepaste verfrissende of warme dranken.
De afwisseling van periodes van aanwezigheid op de werkpost met rusttijden bedoeld in het tweede lid, 5� wordt vastgesteld in de volgende volgorde :
1� de werkgever die de norm NBN EN ISO 7243, de norm NBN EN ISO 7933 of de norm NBN EN ISO 9886 toepast wordt vermoed passende maatregelen in verband met de afwisseling van periodes van aanwezigheid op de werkpost met rusttijden te hebben getroffen;
2� indien de werkgever de in 1� bedoelde normen niet wenst toe te passen, wordt de afwisseling van periodes van aanwezigheid op de werkpost met rusttijden vastgesteld na advies van de [1 preventieadviseur-arbeidsarts]1 en na het voorafgaand akkoord van de werknemersvertegenwoordigers in het Comit�, of bij ontstentenis de vakbondsafvaardiging;
3� indien de werkgever de in 1� bedoelde normen niet wenst toe te passen en indien de afwisseling van periodes van aanwezigheid op de werkpost met rusttijden niet kan bepaald worden in toepassing van 2�, wordt deze afwisseling vastgesteld overeenkomstig de bepalingen van een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst die gesloten werd in het paritair comit�, waaronder de werkgever ressorteert voor zover deze bepalingen een bescherming bieden die vergelijkbaar is met deze bepaald in bijlage V.1-1;
4� indien de werkgever de in 1� bedoelde normen niet wenst toe te passen en indien de afwisseling van periodes van aanwezigheid op de werkpost met rusttijden niet kan bepaald worden in toepassing van 2� of 3�, past de werkgever de bepalingen toe opgenomen in bijlage V.1-1.
� 2. Het in � 1 bedoelde programma beschrijft per werkpost of per groep van werkposten, per functie of per groep van functies de technische en organisatorische maatregelen die in toepassing van deze titel zullen worden getroffen.
Het wordt aangepast telkens er zich wijzigingen voordoen in ��n of meerdere elementen die aanleiding hebben gegeven tot het opstellen van dit programma.
� 3. Het in � 1 bedoelde programma wordt voor advies voorgelegd aan de bevoegde preventieadviseur en aan het Comit� en het wordt gevoegd bij het globaal preventieplan.
De werkgever voert dit programma uit van zodra de actiewaarden worden overschreden.
� 4. Het programma bedoeld in dit artikel doet geen afbreuk aan de toepassing van de minimumvoorschriften bedoeld in de artikelen V.1-5 tot V.1-13.
----------
```

### wellbeing-at-work-code-2017 p-dae3faa5b2269d600f22b666 (context by lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8)

```text
Art. V.1-5.Wanneer de heersende temperaturen in gekoelde lokalen wegens technologische redenen lager zijn dan de minimale temperaturen bedoeld in artikel V.1-3, � 1, tweede lid neemt de werkgever de volgende maatregelen :
1� de werknemers worden voorzien van aangepaste werkkledij en PBM;
2� de luchtstroomsnelheid in deze lokalen wordt, wanneer er werknemers aanwezig zijn, beperkt tot een minimumniveau dat compatibel is met de werking van de installaties;
3� er worden technische middelen voorzien om de beschermkledij na gebruik te drogen;
4� er worden zonder kosten voor de werknemers warme dranken ter beschikking van de werknemers gesteld.
Telkens de [1 preventieadviseur-arbeidsarts]1 het noodzakelijk oordeelt voor de gezondheid van de werknemers, voorziet de werkgever bovendien in een rusttijd in een rustlokaal, overeenkomstig de bepalingen van artikel V.1-4, � 1, derde lid.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. - Overmatige koude van klimatologische oorsprong
```

### wellbeing-at-work-code-2017 p-a7d607fa09253d11b44919b7 (cited by lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8)

```text
Art. V.1-6. Tijdens de periode tussen 1 november en 31 maart van het daaropvolgende jaar worden de open werklokalen en de arbeidsplaatsen in open lucht van een voldoende aantal verwarmingsinrichtingen voorzien.
Wanneer het ingevolge de weersomstandigheden nodig blijkt en in elk geval wanneer de buitentemperatuur lager is dan 5 � C, moeten deze verwarmingsinrichtingen in werking worden gesteld.
Indien de vertegenwoordigers van de werknemers in het Comit�, of bij ontstentenis de vakbondsafvaardiging, vooraf hun akkoord geven mogen deze verwarmingstoestellen worden opgesteld in lokalen, in voorlopige constructies of op andere plaatsen, teneinde de werknemers de mogelijkheid te bieden zich bij tussenpozen te verwarmen.
```

### wellbeing-at-work-code-2017 p-5c6fadc9af6c79f37d90ab70 (context by lk-d09670cf-dc36-4de0-9c05-17c6b4cdfef8)

```text
Art. V.1-7. Bij een buitentemperatuur van minder dan 5 � C is het de exploitanten van winkels voor detailverkoop verboden werknemers tewerk te stellen aan toonbanken of winkelbanken die zich buiten en in de onmiddellijke nabijheid van de winkel bevinden.
Bij een buitentemperatuur van minder dan 10 � C moeten de aan voornoemde banken tewerkgestelde werknemers over een voldoende krachtige verwarmingsinrichting beschikken, tenzij maatregelen worden genomen waardoor deze werknemers zich geregeld en zo dikwijls als nodig kunnen verwarmen.
Bovendien beschikken die werknemers over een vloer, waardoor rechtstreeks contact met de grond wordt voorkomen, en worden ze zoveel mogelijk tegen weer en wind beschermd.
Deze werknemers mogen dergelijke arbeid niet verrichten v��r 8 uur of na 19 uur, ook niet langer dan 2 uur zonder onderbreking van ten minste ��n uur, noch meer dan 4 uren per dag.
HOOFDSTUK V. - Maatregelen in geval van overmatige warmte
Afdeling 1. - Overmatige warmte van technologische oorsprong
```

### wellbeing-at-work-code-2017 p-635da8b7fffab165906f714b (context by lk-c27752f7-6f7d-46a2-9655-2d63a4255c03)

```text
Art. V.2-24. Alvorens een werknemer een activiteit, zoals bedoeld in artikel V.2-22, wordt toegewezen, wordt deze laatste onderworpen aan een voorafgaande gezondheidsbeoordeling.
Deze voorafgaande gezondheidsbeoordeling bestaat uit een controle van het gehoor door middel van een preventief audiometrisch onderzoek dat wordt uitgevoerd volgens de voorschriften van de norm ISO 6189^.
```

### wellbeing-at-work-code-2017 p-c8b05c142e87586dea70867f (cited by lk-c27752f7-6f7d-46a2-9655-2d63a4255c03)

```text
Art. V.2-25.[1 De betrokken werknemer wordt onderworpen aan een periodieke gezondheidsbeoordeling.
Er wordt een audiometrisch onderzoek uitgevoerd binnen de 12 maanden die volgen op de eerste beoordeling.]1
----------
(1)<KB 2019-05-14/07, art. 21, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-2b6f7001bdc1d083bf3363e4 (context by lk-c27752f7-6f7d-46a2-9655-2d63a4255c03)

```text
Art. V.2-26.Wanneer uit de resultaten van de periodieke gezondheidsbeoordeling blijkt dat een werknemer een aantoonbare gehoorbeschadiging heeft:
1� informeert de [1 preventieadviseur-arbeidsarts]1 de werknemer over de uitslag die hem betreft;
2� treft de werkgever de volgende maatregelen:
a) hij herziet de in artikel V.2-6 bedoelde risicoanalyse;
b) hij herziet de preventiemaatregelen, genomen om de risico's weg te nemen of te verminderen, zoals bedoeld in de artikelen V.2-13 tot V.2-15 en V.2-17 tot V.2-19;
c) hij houdt rekening met het advies van de [1 preventieadviseur-arbeidsarts]1, van enig andere terzake deskundige preventieadviseur of van de met het toezicht belaste ambtenaar bij het nemen van preventiemaatregelen, genomen om de risico's weg te nemen of te verminderen, zoals bedoeld in de artikelen V.2-13 tot V.2-15 en V.2-17 tot V.2-19, met inbegrip van het geven van ander werk aan de werknemers waarbij geen blootstellingsrisico meer bestaat;
d) hij zorgt ervoor dat alle werknemers die een gelijkaardige blootstelling hebben ondergaan aan een gezondheidsbeoordeling worden onderworpen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IX. - Afwijkingen
```

### wellbeing-at-work-code-2017 p-efe55d36dd0b86a3ef279002 (cited by lk-c27752f7-6f7d-46a2-9655-2d63a4255c03, lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-21. Raadpleging en deelneming van werknemers en/of hun vertegenwoordigers in aangelegenheden bestreken door deze titel vinden plaats overeenkomstig de bepalingen van boek II, titel 7.
Het Comit� wordt geraadpleegd over en neemt deel aan inzonderheid:
1� de in artikelen V.2-6 tot V.2-12 bedoelde beoordeling van de risico's en vaststelling van genomen maatregelen;
2� de maatregelen ter voorkoming of vermindering van de risico's van blootstelling, bedoeld in de artikelen V.2-13 tot V.2-15 en in de artikelen V.2-17 en V.2-18;
3� de in artikel V.2-19, 3� bedoelde keuze van individuele gehoorbeschermers.
HOOFDSTUK VIII. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-61df4dedb74367d09dba6338 (cited by lk-c27752f7-6f7d-46a2-9655-2d63a4255c03, lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-22. De werknemers die een activiteit met een aan lawaai te wijten risico uitvoeren, waarbij de blootstelling de onderste actiewaarden bedoeld in artikel V.2-4, 3� overschrijdt, worden onderworpen aan een gezondheidstoezicht volgens de bepalingen van boek I, titel 4.
```

### wellbeing-at-work-code-2017 p-e18ddc69f6653603fc430937 (context by lk-c27752f7-6f7d-46a2-9655-2d63a4255c03)

```text
Art. V.2-23. Voor iedere werknemer die overeenkomstig artikel V.2-22 aan het gezondheidstoezicht onderworpen is, wordt een gezondheidsdossier aangelegd en bijgehouden overeenkomstig de bepalingen van boek I, titel 4.
```

### wellbeing-at-work-code-2017 p-ed6d85a4d9fbf2c49de69c5a (context by lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-6. In het kader van de risicoanalyse en de op basis daarvan te nemen preventiemaatregelen overeenkomstig de bepalingen van boek I, titel 2, onderzoekt de werkgever of de werknemers tijdens hun werk worden of kunnen worden blootgesteld aan risico's verbonden aan lawaai.
In geval uit het in het eerste lid bedoelde onderzoek blijkt dat de werknemers tijdens hun werk worden of kunnen worden blootgesteld aan risico's verbonden aan lawaai, beoordeelt en, indien nodig, meet de werkgever het niveau van blootstelling van de werknemers aan dit lawaai.
```

### wellbeing-at-work-code-2017 p-46f32ae596c43cd45b154866 (cited by lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-7. De voor de in artikel V.2-6 bedoelde beoordeling en meting gebruikte methoden en apparaten zijn afgestemd op de heersende omstandigheden, in het bijzonder in het licht van de kenmerken van het te meten lawaai, de duur van de blootstelling, omgevingsfactoren en de kenmerken van de meetapparatuur.
Met de in het eerste lid bedoelde methoden en apparaten moet het mogelijk zijn de in artikel V.2-3 gedefinieerde parameters vast te stellen en te besluiten of in een bepaald geval de in artikel V.2-4 vastgestelde waarden zijn overschreden.
De in het eerste lid bedoelde methoden mogen onder meer bestaan uit steekproeven die representatief zijn voor de persoonlijke blootstelling van een werknemer.
```

### wellbeing-at-work-code-2017 p-f2cc177e4143946d355b3323 (context by lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-8. Voor de in artikel V.2-6, tweede lid, bedoelde beoordeling en meting, die op deskundige wijze worden gepland en met passende tussenpozen worden uitgevoerd, doet de werkgever een beroep op zijn, naar gelang het geval, interne of externe dienst.
Indien de nodige deskundigheid voor de in het eerste lid bedoelde beoordeling en meting niet aanwezig is in de interne of externe dienst, doet de werkgever een beroep op een erkend laboratorium waarvan de erkenning betrekking heeft op het meten van lawaai.
```

### wellbeing-at-work-code-2017 p-c1a646318659678c629e285c (context by lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-10. Voor de beoordeling van de meetresultaten wordt rekening gehouden met de meetonzekerheden vastgesteld volgens de metrologische praktijk.
```

### wellbeing-at-work-code-2017 p-385b3ee05c43725b4167b4f2 (cited by lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-11.In het kader van de risicobeoordeling en de op basis daarvan te nemen preventiemaatregelen overeenkomstig de bepalingen van boek I, titel 2, besteedt de werkgever met name aandacht aan :
1� het niveau, de aard en de duur van de blootstelling, met inbegrip van eventuele blootstelling aan impulsgeluid;
2� de in artikel V.2-4 vastgelegde grenswaarden en actiewaarden voor de blootstelling;
3� de mogelijke gevolgen voor [1 het welzijn]1 van werknemers die tot bijzonder gevoelige risicogroepen behoren;
4� voor zover dit technisch uitvoerbaar is, de mogelijke gevolgen voor [1 het welzijn]1 van werknemers van de wisselwerking tussen lawaai en werkgerelateerde ototoxische stoffen en tussen lawaai en trillingen;
5� de mogelijke indirecte gevolgen voor [1 het welzijn]1 van werknemers van de wisselwerking tussen lawaai en waarschuwingssignalen of andere geluiden waarop dient te worden gelet teneinde het risico op ongelukken te verkleinen;
6� de informatie over de lawaai-emissie die door fabrikanten van arbeidsmiddelen overeenkomstig de bepalingen van het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines is verstrekt;
7� het bestaan van alternatieve arbeidsmiddelen die ontworpen zijn om de lawaai-emissie te verminderen;
8� de voortzetting van de blootstelling aan lawaai buiten normale werktijd onder verantwoordelijkheid van de werkgever;
9� uit gezondheidstoezicht verkregen relevante informatie, met inbegrip van gepubliceerde informatie, voor zover dat mogelijk is;
10� de beschikbaarheid van gehoorbeschermers met voldoende dempende werking.
----------
(1)<KB 2024-05-12/20, art. 105, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-f79640704d472c40de7602ca (cited by lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-12. De werkgever evalueert de risico's overeenkomstig de bepalingen van boek I, titel 2 en vermeldt welke maatregelen ter voorkoming of vermindering van de blootstelling zijn getroffen in toepassing van de artikelen V.2-13 tot V.2-18.
De risico-evaluatie moet naar behoren gedocumenteerd zijn en moet regelmatig worden bijgewerkt, met name indien ingrijpende veranderingen hebben plaatsgevonden waardoor zij verouderd kan zijn, of wanneer uit de resultaten van het gezondheidstoezicht blijkt dat bijwerking nodig is.
HOOFDSTUK IV. - Maatregelen ter voorkoming of vermindering van de blootstelling
```

### wellbeing-at-work-code-2017 p-0f237c924880bf3472db4478 (context by lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-13. De risico's van blootstelling aan lawaai worden weggenomen aan de bron of tot een minimum beperkt, waarbij rekening wordt gehouden met de technische vooruitgang en de beschikbaarheid van maatregelen om het risico aan de bron te beheersen.
De beperking van deze risico's geschiedt met inachtneming van de in artikel 5, � 1 van de wet vermelde algemene preventiebeginselen, waarbij vooral rekening wordt gehouden met:
1� alternatieve werkmethoden die leiden tot minder blootstelling aan lawaai;
2� de keuze van de juiste arbeidsmiddelen, rekening houdend met het te verrichten werk, die zo weinig mogelijk lawaai maken, met inbegrip van de mogelijkheid om de werknemers te laten beschikken over arbeidsmiddelen die voldoen aan de bepalingen van het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines, en die een beperking van de blootstelling aan lawaai tot doel of als gevolg hebben;
3� het ontwerp en de indeling van de werkpost en de arbeidsplaats;
4� een adequate voorlichting en opleiding om de werknemers te leren hoe arbeidsmiddelen juist te gebruiken teneinde de blootstelling aan lawaai tot een minimum te beperken;
5� technische maatregelen ter beperking van lawaai:
a) ingevolge luchtgeluid, inzonderheid door afscherming, omkasting of afdekking met geluidsabsorberend materiaal;
b) ingevolge constructiegeluid, inzonderheid door demping of isolatie;
6� passende onderhoudsprogramma's voor de arbeidsmiddelen, de arbeidsplaats en de systemen op de arbeidsplaats;
7� de organisatie van de werkzaamheden, met het oog op een beperking van het lawaai:
a) beperking van de duur en intensiteit van de blootstelling;
b) aangepaste werkschema's en voldoende rustpauzes.
```

### wellbeing-at-work-code-2017 p-3780992fe5fd29a2acad3c24 (context by lk-33c500d5-3cbd-44f2-9fb3-60d02d7466e7)

```text
Art. V.2-20. Onverminderd de artikelen I.2-16 tot I.2-21, draagt de werkgever er zorg voor dat de werknemers die op de arbeidsplaats worden blootgesteld aan lawaai dat gelijk aan of hoger is dan de onderste actiewaarden voor blootstelling, bedoeld in artikel V.2-4, 3�, en het Comit� voorlichting en opleiding ontvangen inzake de risico's die voortvloeien uit blootstelling aan lawaai, in het bijzonder betreffende:
1� de aard van dergelijke risico's;
2� maatregelen die uit hoofde van deze titel zijn genomen om de risico's in verband met lawaai weg te nemen of tot een minimum te beperken, met inbegrip van de omstandigheden waaronder de maatregelen van toepassing zijn;
3� de in artikel V.2-4 vastgelegde grenswaarden en actiewaarden voor blootstelling;
4� de resultaten van de overeenkomstig het artikel V.2-6 verrichte beoordeling en meting van het lawaai en uitleg van de betekenis en de mogelijke risico's ervan;
5� het juiste gebruik van gehoorbeschermers;
6� waarom en hoe signalen van gehoorbeschadiging op te sporen en te melden zijn;
7� de omstandigheden waarin werknemers recht hebben op gezondheidstoezicht en het doel van het gezondheidstoezicht overeenkomstig de artikelen V.2-22 tot V.2-26;
8� veilige werkmethoden om de blootstelling aan lawaai tot een minimum te beperken.
HOOFDSTUK VII. - Raadpleging en participatie van de werknemers
```

### wellbeing-at-work-code-2017 p-818c397d8c9ac8c17f1b3bec (context by lk-508790c3-7860-4377-9722-3f9153c89885)

```text
Art. V.3-9.Bij de toepassing van de verplichtingen bedoeld in boek I, titel 2 en inzonderheid van de artikelen I.2-6 en I.2-7, besteedt de werkgever bij de risicobeoordeling met name aandacht aan :
1� het niveau, de aard en de duur van de blootstelling, met inbegrip van eventuele blootstelling aan periodieke trillingen of herhaalde schokken;
2� de in artikelen V.3-3 en V.3-4 vastgelegde grenswaarden en actiewaarden voor de blootstelling;
3� mogelijke gevolgen voor [1 het welzijn]1 van werknemers met een verhoogd risico;
4� mogelijke indirecte gevolgen voor de veiligheid van werknemers die worden veroorzaakt door de wisselwerking tussen mechanische trillingen en de arbeidsplaats, of andere arbeidsmiddelen;
5� de informatie die door fabrikanten van arbeidsmiddelen is verstrekt overeenkomstig de bepalingen van het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
6� het bestaan van vervangende uitrusting die ontworpen is om de niveaus van blootstelling aan mechanische trillingen te verminderen;
7� voortzetting van de blootstelling aan lichaamstrillingen buiten normale werktijd onder verantwoordelijkheid van de werkgever;
8� bijzondere arbeidsomstandigheden, zoals het werken bij lage temperaturen;
9� door het gezondheidstoezicht verkregen relevante informatie, met inbegrip van gepubliceerde informatie, voor zover dat mogelijk is.
----------
(1)<KB 2024-05-12/20, art. 105, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-71613ce231c6d52be6bc8a9a (cited by lk-508790c3-7860-4377-9722-3f9153c89885)

```text
Art. V.3-10. De werkgever is in het bezit van een globaal preventieplan, zoals bepaald in artikel I.2-8, � 1, tweede lid, 1� en 2� en vermeldt hierin bovendien welke preventiemaatregelen zijn getroffen met toepassing van de artikelen V.3-11 tot V.3-15.
De risicobeoordeling is naar behoren gedocumenteerd. Indien een verdere uitvoerige risicobeoordeling niet wordt uitgevoerd, geeft de werkgever hiervoor een schriftelijke verantwoording, waarin hij aantoont dat de aard en de omvang van de met mechanische trillingen verbonden risico's dit overbodig maken.
De risicobeoordeling wordt bijgewerkt, met name indien ingrijpende veranderingen hebben plaatsgevonden waardoor zij verouderd kan zijn, of wanneer uit de resultaten van het gezondheidstoezicht blijkt dat bijwerking nodig is.
HOOFDSTUK IV. - Maatregelen ter voorkoming of vermindering van de blootstelling
```

### wellbeing-at-work-code-2017 p-5db541d3f0ffbe0da0eb445f (context by lk-508790c3-7860-4377-9722-3f9153c89885)

```text
Art. V.3-11. De risico's van blootstelling aan mechanische trillingen worden weggenomen aan de bron of tot een minimum verkleind, waarbij rekening wordt gehouden met de technische vooruitgang en de beschikbaarheid van maatregelen om het risico aan de bron te beheersen.
De verkleining van deze risico's geschiedt met inachtneming van de algemene preventieprincipes vermeld in artikel 5, � 1 van de wet.
```

### wellbeing-at-work-code-2017 p-152ee417b9ff723dcc37fcf1 (context by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-17. Het gezondheidstoezicht, waarvan de resultaten in aanmerking worden genomen voor de toepassing van preventieve maatregelen op de betrokken arbeidsplaats, beoogt de preventie en vroegtijdige diagnose van iedere aandoening die het gevolg is van blootstelling aan mechanische trillingen.
```

### wellbeing-at-work-code-2017 p-3c7a4681f787ac405064f331 (cited by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-18. De werknemers die blootgesteld worden aan mechanische trillingen worden onderworpen aan een passend gezondheidstoezicht, tenzij uit de resultaten van de risicobeoordeling blijkt dat zij geen gezondheidsrisico lopen.
```

### wellbeing-at-work-code-2017 p-bf90cf2e7f74006610a3c876 (cited by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-19. Dit gezondheidstoezicht is passend wanneer :
1� de blootstelling van de werknemer aan trillingen van dien aard is dat een verband kan worden gelegd tussen die blootstelling en een aantoonbare ziekte of schadelijke gevolgen voor de gezondheid;
2� het waarschijnlijk is dat de ziekte of de gevolgen zich in de specifieke werkomstandigheden van de werknemer zullen voordoen;
3� beproefde technieken bestaan om de ziekte of de schadelijke gevolgen voor de gezondheid op te sporen.
```

### wellbeing-at-work-code-2017 p-e7b4a2e096cd296e34b195fc (cited by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-20. Dit passend gezondheidstoezicht wordt uitgevoerd volgens de bepalingen van boek I, titel 4.
```

### wellbeing-at-work-code-2017 p-c88d2f9630a1e00f1c272189 (cited by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-21. Werknemers die worden blootgesteld aan mechanische trillingen die de in artikelen V.3-3 en V.3-4 genoemde actiewaarden voor dagelijkse blootstelling overschrijden, worden in ieder geval onderworpen aan een passend gezondheidstoezicht.
```

### wellbeing-at-work-code-2017 p-4e4210b826cda7e9bd2560b5 (context by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-22. Voor iedere werknemer die overeenkomstig artikel V.3-18 aan het gezondheidstoezicht onderworpen is, wordt een gezondheidsdossier aangelegd en bijgehouden overeenkomstig de bepalingen van boek I, titel 4.
```

### wellbeing-at-work-code-2017 p-207e777c45d295cb3cac2625 (context by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-2.Voor de toepassing van deze titel wordt verstaan onder:
1� hand-armtrillingen: mechanische trillingen die, wanneer zij op het hand-armsysteem van de mens worden overgebracht, risico's voor [1 het welzijn]1 van de werknemers inhouden, met name vaat-, bot- of gewrichts-, zenuw- of spieraandoeningen;
2� lichaamstrillingen: mechanische trillingen die, wanneer zij op het lichaam in zijn geheel worden overgebracht, risico's voor [1 het welzijn]1 van de werknemers inhouden, met name aandoeningen van de lage rug en beschadigingen van de wervelkolom;
3� blootstelling: de mate waarin op het menselijk lichaam mechanische trillingen worden uitgeoefend;
4� meting: elke meetverrichting met inbegrip van de analyse en de berekening van het resultaat.
----------
(1)<KB 2024-05-12/20, art. 105, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. - Grenswaarden en actiewaarden voor de blootstelling
```

### wellbeing-at-work-code-2017 p-010bf61e7d1db364fbf797e3 (cited by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-3. Voor hand-armtrillingen wordt de grenswaarde voor dagelijkse blootstelling, herleid tot een standaardreferentieperiode van acht uur, vastgesteld op 5 m/s2 en wordt de actiewaarde voor dagelijkse blootstelling, herleid tot dezelfde standaardreferentieperiode, vastgesteld op 2,5 m/s2.
De blootstelling aan hand-armtrillingen wordt beoordeeld of gemeten volgens de bepalingen van deel A, punt 1 van de bijlage V.3-1.
```

### wellbeing-at-work-code-2017 p-1841b113cb4299d107a11ec1 (cited by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-4. Voor lichaamstrillingen wordt de grenswaarde voor dagelijkse blootstelling, herleid tot een standaardreferentieperiode van acht uur, vastgesteld op 1,15 m/s2 en wordt de actiewaarde voor dagelijkse blootstelling, herleid tot dezelfde standaardreferentieperiode, vastgesteld op 0,5 m/ s2.
De blootstelling aan lichaamstrillingen wordt beoordeeld of gemeten volgens de bepalingen van deel B, punt 1 van de bijlage V.3-1.
HOOFDSTUK III. - Bepaling en beoordeling van de risico's
```

### wellbeing-at-work-code-2017 p-d749648efd442e686475bf85 (context by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-5. Bij de toepassing van de verplichtingen bedoeld in boek I, titel 2 en inzonderheid van de artikelen I.2-6 en I.2-7, gaat de werkgever eerst na of zich mechanische trillingen tijdens het werk voordoen of kunnen voordoen.
Is dat het geval, dan beoordeelt en, indien nodig, meet de werkgever de blootstelling van de werknemers aan deze mechanische trillingen. De meting vindt plaats overeenkomstig punt 2 van deel A, respectievelijk deel B, van de bijlage V.3-1.
In geval van betwisting van de meetresultaten door het Comit�, worden deze metingen toevertrouwd aan een erkend laboratorium.
```

### wellbeing-at-work-code-2017 p-dc663bc6f563ef23b0fd5d94 (context by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.2-33. Wanneer tijdens de duurtijd van de afwijking, hetzij de werkgever, hetzij de met het toezicht belaste ambtenaar, vaststelt dat de omstandigheden die de afwijking rechtvaardigden, ophouden te bestaan, stellen zij hiervan de leidend ambtenaar HUA, onverwijld schriftelijk in kennis.
Nadat, in voorkomend geval, de werkgever werd gehoord, wordt de verleende toelating tot afwijking opgeheven.
De werkgever wordt in kennis gesteld van de gemotiveerde beslissing tot opheffing van de afwijking.
TITEL 3. - TRILLINGEN
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-187b375841867d6e6c9e3cd6 (cited by lk-477899bb-41b7-42ab-90cd-a0314aaf5194)

```text
Art. V.3-1. Deze titel is van toepassing op alle activiteiten waarbij werknemers vanwege hun werk worden of kunnen worden blootgesteld aan risico's verbonden aan mechanische trillingen.
```

### wellbeing-at-work-code-2017 p-bb5183f7320336d2c4aea9d9 (context by lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904, lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb, lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad, lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

```text
Art. V.3-30. Wanneer tijdens de duurtijd van de afwijking, hetzij de werkgever, hetzij de met het toezicht belaste ambtenaar, vaststelt dat de omstandigheden die de afwijking rechtvaardigden, ophouden te bestaan, stellen zij hiervan de leidend ambtenaar HUA, onverwijld schriftelijk in kennis.
Nadat, in voorkomend geval, de werkgever werd gehoord, wordt de verleende toelating tot afwijking opgeheven.
De werkgever wordt in kennis gesteld van de gemotiveerde beslissing tot opheffing van de afwijking.
TITEL 4. - WERKZAAMHEDEN IN EEN HYPERBARE OMGEVING
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-f4bf29715aa989ba4ddc3dac (cited by lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904, lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb, lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad, lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

```text
Art. V.4-1. Deze titel is van toepassing op de activiteiten waarbij werknemers bij duikwerkzaamheden of werkzaamheden in persluchtcaissons, aan een hyperbare omgeving worden blootgesteld.
Van het toepassingsgebied worden uitgesloten:
1� duikwerkzaamheden uitgevoerd zonder ademhalingsapparatuur;
2� duikwerkzaamheden waarbij de werknemers gebruik maken van drukbestendige duikerklokken of duikpakken of beschikken over drukbestendige kleding en niet worden blootgesteld aan een druk die groter is dan of gelijk is aan de atmosferische druk verhoogd met ten minste 100 hectopascal.
```

### wellbeing-at-work-code-2017 p-0c04b582ad29de4d07eb17bc (cited by lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904, lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb, lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad, lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

```text
Art. V.4-2. Voor de toepassing van deze titel wordt verstaan onder:
1� koninklijk besluit van 25 januari 2001: het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;
2� hyperbare omgeving: omgeving waarin de werknemers worden onderworpen aan een druk die groter is dan of gelijk is aan de plaatselijke atmosferische druk verhoogd met ten minste 100 hectopascal;
3� duikwerkzaamheden: werkzaamheden die in een hyperbare omgeving door werknemers uitgerust met ademhalingsapparatuur onder een oppervlakte in een vloeistof worden uitgevoerd;
4� werkzaamheden in persluchtcaissons: werkzaamheden die verricht worden in horizontale, en verticale hyperbare caissons en die een tijdelijke of mobiele bouwplaats vormen zoals bepaald in artikel 2, � 1 van het koninklijk besluit van 25 januari 2001;
5� recompressiekamer: ruimte die bestand is tegen binnendruk en bestemd is om de werknemers onder hyperbare druk te brengen en te behouden;
6� reddingswerkzaamheden: alle duikwerkzaamheden die door werknemers van brandweer of civiele bescherming in het kader van hun wettelijke opdrachten worden uitgevoerd ongeacht of ze de redding van personen in nood tot doel hebben dan wel of ze betrekking hebben op oefeningen.
HOOFDSTUK II. - Werkzaamheden in hyperbare omgeving
Afdeling 1. - Algemene verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-a2a189bc584f7b6db5c418ea (context by lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904)

```text
Art. V.4-8. De elementen die hebben bijgedragen tot de risicoanalyse, de resultaten van de risicoanalyse en de te nemen maatregelen worden vermeld in een document dat bij het globaal preventieplan wordt gevoegd. Dit document wordt ter advies aan het Comit� voorgelegd en wordt ter beschikking gehouden van de met het toezicht belaste ambtenaren.
Afdeling 2. - Specifieke verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-0cf3e8d3f23b079e4a115592 (cited by lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904)

```text
Art. V.4-9. Onverminderd de algemene verplichtingen bepaald in afdeling 1:
1� bezorgt de werkgever een werkboekje aan elke werknemer die een werkzaamheid in hyperbare omgeving moet uitvoeren;
2� houdt de werkgever voor elke werkzaamheid in een hyperbare omgeving een register voor werkzaamheden in een hyperbare omgeving bij.
```

### wellbeing-at-work-code-2017 p-da575c12e154f95951c360c8 (cited by lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904)

```text
Art. V.4-10.Het werkboekje is individueel en onoverdraagbaar.
Het wordt door de werkgever bijgehouden en bevat de volgende inlichtingen:
1� de identificatie van de werkgever en van de betrokken werknemer;
2� de vorming bedoeld in artikel V.4-13;
3� de datum van de laatste [1 ...]1 periodieke gezondheidsbeoordeling en van de beslissing waarbij de arbeidsgeschiktheid werd vastgesteld;
4� de naam van de betrokken [2 preventieadviseur-arbeidsarts]2.
----------
(1)<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-1fe8494df9139715bff1abd9 (cited by lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904)

```text
Art. V.4-11. Na elke werkzaamheid die werd uitgevoerd in een hyperbare omgeving vermeldt de werkgever in het werkboekje van elke betrokken werknemer de volgende inlichtingen:
1� de datum en plaats van de werkzaamheden;
2� de maximale druk tijdens de werkzaamheden;
3� de duur van het verblijf in de decompressiekamer;
4� de naam van de verantwoordelijke van de werkzaamheden.
Het werkboekje wordt door de werkgever of door de verantwoordelijke van de werkzaamheden die hij heeft aangeduid ondertekend.
```

### wellbeing-at-work-code-2017 p-825e69065c58db1905037a48 (context by lk-3d7d93b5-d34c-44b5-b068-5e3c40ee2904)

```text
Art. V.4-12. Het register van werkzaamheden in hyperbare omgeving moet steeds op de werf blijven en ter beschikking worden gehouden van de werknemers en van de met het toezicht belaste ambtenaren.
Het bevat de volgende inlichtingen :
1� de identificatie van de werkgever en van de opdrachtgever;
2� de datum, duur en plaats van de werkzaamheden;
3� in voorkomend geval, de inhoud van het in artikel V.4-28 bedoelde werkplan;
4� de aard van de werkzaamheden en gebruikte arbeidsmiddelen;
5� de naam en de functie van al de werknemers die ter plaatse bij de werkzaamheden betrokken zijn;
6� de samenstelling van de ademhalingsgassen;
7� de druk bij blootstelling;
8� het adres van het ziekenhuis of van de instelling waar de eerste hulp kan worden verstrekt;
9� elk ongeval of incident bij de uitvoering van de werkzaamheden;
10� het adres van de dichtstbijzijnde decompressiekamer.
In geval van reddingswerkzaamheden bevat het register van werkzaamheden in hyperbare omgeving de inlichtingen, bedoeld in het tweede lid, 2�, en 4� tot 10�. Het wordt bijgehouden op de zetel van het korps van de plaats waar de reddingswerkzaamheden worden uitgevoerd.
Het register van werkzaamheden in een hyperbare omgeving wordt door de werkgever gedurende een periode van 20 jaar bewaard.
Afdeling 3. - Vorming van de werknemers
```

### wellbeing-at-work-code-2017 p-4cedee06916a7047087278aa (cited by lk-46822d0a-2ab2-4f5b-b3a1-aa2969a6a7cb, lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad, lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

```text
Art. V.4-3. Overeenkomstig de bepalingen van de artikelen I.2-6 en I.2-7, voert de werkgever een risicoanalyse uit voor elke werkzaamheid in hyperbare omgeving teneinde elk risico voor het welzijn van de werknemers te evalueren en de preventiemaatregelen te bepalen die moeten worden genomen.
```

### wellbeing-at-work-code-2017 p-2d4743ff99c08c778a4e8555 (cited by lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad)

```text
Art. V.4-4.De werkgever voert de risicoanalyse uit in samenwerking met de bevoegde preventieadviseur van de interne dienst en de betrokken [1 preventieadviseur-arbeidsarts]1 en houdt daarbij bovendien rekening met alle bestaande gegevens betreffende inzonderheid :
1� de aard van de werkzaamheden;
2� de aard van de gebruikte arbeidsmiddelen;
3� de gebruikte ademhalingsgasmengsels;
4� de gebruikte luchtdrukken;
5� de zwaarte en de duur van de werkzaamheden;
6� de PBM;
7� in voorkomend geval, de vroegere ongevallen of incidenten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9693c674148b7477f0fa5d3c (cited by lk-66fdcd9c-02cc-4a5c-98e3-190083dca113, lk-992d658b-5481-4e7d-8a74-050fe966a1ad)

```text
Art. V.4-5. De werkgever bepaalt welke preventiemaatregelen moeten worden getroffen.
Hiertoe :
1� zorgt hij ervoor dat er voor werkzaamheden in hyperbare omgeving specifieke procedures worden opgesteld en toegepast zowel wanneer deze werkzaamheden gebeuren in normale omstandigheden als bij ongeval of incident;
2� stelt hij arbeidsmiddelen ter beschikking van de werknemers die geen risico inhouden voor de werknemers die ze gebruiken;
3� stelt hij PBM ter beschikking van de werknemers overeenkomstig de bepalingen van boek IX, titel 2;
4� ziet hij er op toe dat voor elke werkzaamheid in een hyperbare omgeving de gebruikte ademhalingsgassen beantwoorden aan de eisen van de in bijlage V.4-1 bedoelde bijzondere kwaliteitsnormen. Die normen worden onderworpen aan een permanente controle.
```

### wellbeing-at-work-code-2017 p-8c236d623672d255703fc6eb (context by lk-66fdcd9c-02cc-4a5c-98e3-190083dca113)

```text
Art. V.4-6. De in artikel V.4-5, 1� bedoelde procedures hebben, inzonderheid, betrekking op :
1� de inrichting van de gebruikte werfinstallaties en van de arbeidsplaatsen waar de werkzaamheden worden uitgevoerd;
2� de samenstelling van de werk- of duikploegen;
3� de veiligheidssystemen en -regels;
4� de toezichtsmiddelen;
5� de communicatie- en signaleringssystemen;
6� het alarmsysteem;
7� in voorkomend geval, het onderhoud van de duikuitrusting;
8� het gebruik en de beschikbaarheid van ademhalingsgassen;
9� de installatie van een decompressiekamer, de toegang tot die kamer en het gebruik ervan onder voorwaarden die verenigbaar zijn met de eisen inzake eerste hulp;
10� het verblijf in recompressiekamers en het gebruik van decompressietabellen;
11� de eerste hulp.
De procedures worden in voorkomend geval aangepast aan de resultaten van de risicoanalyse die is gemaakt van de te uit te voeren werken.
Zij worden bijgestuurd wanneer hun toepassing tot een slechte werking leidt die incidenten of ongevallen veroorzaakt.
```

### wellbeing-at-work-code-2017 p-8c016916dae6f7c664247640 (context by lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

```text
Art. V.4-22. Onverminderd het resultaat van de procedures bedoeld in artikel V.4-5, 1�, zal de minimale samenstelling van de duikploeg bestaan uit:
1� een duiker;
2� een veiligheidsduiker;
3� een chef van de duikwerkzaamheden die eveneens de taak van oppervlakteassistent op zich neemt.
Bij reddingswerkzaamheden mag de functie van chef van de duikwerkzaamheden ook uitgeoefend worden door een werknemer, al dan niet duiker, die reeds minimum drie jaar actief betrokken is bij de uitoefening van reddingswerkzaamheden.
Afdeling 2. - Specifieke verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-adf634ad0669bfbe42c9d5d1 (cited by lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

```text
Art. V.4-23. De werkgever vermeldt de volgende aanvullende inlichtingen in het bij artikel V.4-12 bedoelde register voor werkzaamheden in een hyperbare omgeving:
1� het gevolgde duikprofiel: de diepte, de duur, de duikinterval;
2� de druk van de duik, de decompressieprocedure en het eventueel gebruik van zuivere zuurstof tijdens de decompressiefase;
3� het type van de gebruikte duikuitrusting.
Afdeling 3. - Voorwaarden om de activiteit van duiker uit te oefenen
```

### wellbeing-at-work-code-2017 p-faeebbfb9a2b6872ee2d0693 (context by lk-aa2ff92d-fa66-4f18-baa1-efeed7b4297c)

```text
Art. V.4-24.� 1. Enkel de duikers die beschikken over het getuigschrift van beroepsbekwaamheid en een geschiktheidattest mogen duikwerkzaamheden uitvoeren.
� 2. Met het oog op het behalen van het getuigschrift van beroepsbekwaamheid volgen de duikers een passende beroepsopleiding.
[1 Deze beroepsopleiding heeft tot doel ervoor te zorgen dat de duikers de noodzakelijke knowhow verwerven voor de uitoefening van duikwerkzaamheden met lucht en met overmatige zuurstofmengsels met behulp van ademhalingsapparatuur met open omloop en dit zonder risico's voor het welzijn van de werknemers.]1
Ze heeft ten minste betrekking op de volgende materies:
1� de natuurkundige wetten die het duiken beheersen;
2� gassen en ademhalingsmengsels (lucht, nitrox, O);
3� gebruik van duiktafels;
4� risico's te wijten aan de voornaamste onderzeese arbeidsmiddelen;
5� kennis en behandeling van decompressieongevallen en duikongevallen.
Deze opleiding wordt georganiseerd door een Belgische instelling die hiervoor erkend is volgens de gebruiken eigen aan de sector of door een buitenlandse instelling die hiervoor is erkend volgens de wetgeving van het land waar de instelling gevestigd is. Zij zijn bijgevolg gemachtigd het getuigschrift van beroepsbekwaamheid uit te reiken.
Het getuigschrift van militair duiker wordt gelijkgesteld met het getuigschrift van beroepsbekwaamheid.
Het getuigschrift van reddingsduiker uitgereikt door een Belgische instelling erkend volgens de gebruiken eigen aan de sector van de brandweer of de civiele bescherming wordt gelijkgesteld met het getuigschrift van beroepsbekwaamheid, voor de aspecten die betrekking hebben op reddingswerkzaamheden.
� 3. Het geschiktheidattest bedoeld in � 1 stelt vast dat de duiker fysiek in staat is om te duiken met lucht en met overmatige zuurstofmengsels met behulp van ademhalingsapparatuur met open omloop.
Het wordt uitgereikt onder de voorwaarden en volgens de nadere regels bepaald door de gebruiken eigen aan de sector.
De arts die het geschiktheidattest uitreikt moet beschikken over een specifieke ervaring op het vlak van risico's verbonden aan duikwerkzaamheden, vastgesteld overeenkomstig de gebruiken eigen aan de sector.
----------
(1)<KB 2024-05-12/20, art. 107, 029; Inwerkingtreding : 20-06-2024>
Afdeling 4.
<Opgeheven bij KB 2018-02-07/05, art. 3, 003; Inwerkingtreding : 08-03-2018>
```

