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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-1837e2dd-49a1-4c13-b28a-555ac25d9555

- inputSha256: `b9e3cc44c926adc3aaddbb37cca4b7eb7b41ba6c7c5155326e6c7898eb0542a3`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-a201ff99408246dee5b063e1 (context), wellbeing-at-work-code-2017/p-75f6dabfc8467678c2641bb4 (cited), wellbeing-at-work-code-2017/p-02543eec17c52c624f03a9f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1837e2dd-49a1-4c13-b28a-555ac25d9555","kind":"obligation","title":"Health-surveillance examinations take place during working hours, the time is paid as working time, travel costs and all preventive acts are at the employer's expense, and a summons outside working hours or during suspension of the contract is absolutely void (Code art. I.4-11)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75f6dabfc8467678c2641bb4","quote":"wordt tijdens de werkuren onderworpen aan de medische onderzoeken, de inentingen en de tuberculinetests"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75f6dabfc8467678c2641bb4","quote":"De hieraan bestede tijd wordt als arbeidstijd bezoldigd en de verplaatsingskosten zijn ten laste van de werkgever."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75f6dabfc8467678c2641bb4","quote":"mogen voor de werknemers geen enkele uitgave meebrengen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75f6dabfc8467678c2641bb4","quote":"is absoluut nietig en heeft de absolute nietigheid van de beslissing van de"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75f6dabfc8467678c2641bb4","quote":"De Minister kan voor bepaalde categorie"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75f6dabfc8467678c2641bb4","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer of a worker summoned for periodic, return-to-work, continued, extended or maternity-protection examinations.","evidenceIds":["e1"]},"action":{"text":"Have the examinations, vaccinations and tests take place during working hours, pay the time as working time and bear the travel costs; the preventive acts may cause the worker no expense.","evidenceIds":["e2","e3"]},"conditions":[{"text":"A summons outside working hours, during suspension of the contract or during a period of exemption from work is absolutely void and voids the physician's decision.","evidenceIds":["e4"]}],"exceptions":[{"text":"The Minister may, for certain categories of employers, derogate from the prohibition in § 1, second paragraph (nullity of a summons outside working hours), because of the nature of the work or where objective and technical reasons make that provision impossible to apply, after obtaining the advice of the competent joint committee.","evidenceIds":["e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","A PC 124 rule to the same effect (lk-77bda091-5e7d-4363-8746-dedbe7612fcc) comes from the sector wage-scale CAO; this proposition records the general Code rule. Whether a ministerial derogation exists for construction was not checked. Relevance to Flie: time records should count examination time as paid working time.","LR5 improvement 2026-12-10: the ministerial derogation is limited to the working-hours prohibition of § 1, second paragraph, as § 2 says, not the working-hours rule in general.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1fc2cee0-c114-444d-9aed-bf836178dd1c

- inputSha256: `0e1b6353e267438e7abd0bc959a72a415f12f32ab2b27df8713e96008a01ec86`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-4a90c90f8f573fecc04505a9 (context), wellbeing-at-work-code-2017/p-8c59a69275ce0872c76d984c (cited), wellbeing-at-work-code-2017/p-a201ff99408246dee5b063e1 (context), wellbeing-at-work-code-2017/p-a198063b42da57dc35ba171e (context), wellbeing-at-work-code-2017/p-ca548439e40a0db9f3f08cff (cited), wellbeing-at-work-code-2017/p-480bcb860c9eb67790537d3a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fc2cee0-c114-444d-9aed-bf836178dd1c","kind":"obligation","title":"Every worker may ask the occupational physician directly for a spontaneous consultation about work-related health complaints or an unsuitable reintegration plan; the physician informs the employer unless the worker objects and assesses within ten working days; the employer reminds all workers of this right every year (Code arts. I.4-9 second paragraph and I.4-37)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8c59a69275ce0872c76d984c","quote":"De werkgever herinnert alle werknemers, al dan niet onderworpen aan het gezondheidstoezicht, jaarlijks aan de mogelijkheid om een spontane raadpleging te vragen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ca548439e40a0db9f3f08cff","quote":"kan rechtstreeks bij de [1 preventieadviseur-arbeidsarts]1 een spontane raadpleging vragen :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ca548439e40a0db9f3f08cff","quote":"naar aanleiding van gezondheidsklachten waarvan hij of de behandelende arts meent dat deze arbeidsgerelateerd zijn"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ca548439e40a0db9f3f08cff","quote":"verwittigt de [1 preventieadviseur-arbeidsarts]1 de werkgever, tenzij de werknemer hiermee niet akkoord is, en voert binnen de tien werkdagen een gezondheidsbeoordeling van de werknemer uit."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8c59a69275ce0872c76d984c","quote":"<KB 2019-05-14/07, art. 5, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ca548439e40a0db9f3f08cff","quote":"indien hij van mening is dat alle of een deel van de maatregelen in het re-integratieplan bedoeld in artikel I.4-74, niet meer zijn aangepast aan zijn gezondheidstoestand."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8c59a69275ce0872c76d984c","quote":"<KB 2019-05-14/07, art. 5, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ca548439e40a0db9f3f08cff","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer (annual reminder); any worker, whether or not under health surveillance, or his treating doctor with his agreement.","evidenceIds":["e1"]},"action":{"text":"Remind all workers yearly of the possibility; the worker may ask the occupational physician directly for a spontaneous consultation, either for health complaints he or his treating doctor believes are work-related, or where he considers that all or part of the measures in his reintegration plan no longer suit his state of health.","evidenceIds":["e2","e3","e6"]},"timing":[{"text":"The physician informs the employer from receipt of the request unless the worker disagrees, and carries out a health assessment within ten working days.","evidenceIds":["e4"]},{"text":"The annual reminder was added by the royal decree of 14 May 2019, in force 21 June 2019.","evidenceIds":["e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Relevance to Flie: the yearly reminder could be an office notice to all workers; a worker's request goes to the physician directly, not through Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-9, Art. I.4-37. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-24fbefad-dee6-4203-82e0-eecab5da5a30

- inputSha256: `31eed5cbd539538cb00ea1da38c26bef17e6d3b5a909948aa63fa9ae987401e7`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-29fca285325490240506693a (context), wellbeing-at-work-code-2017/p-32b2b19009bb24d4edb37aae (cited), wellbeing-at-work-code-2017/p-ad10a47392abdb9656cf827e (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24fbefad-dee6-4203-82e0-eecab5da5a30","kind":"obligation","title":"Art. IV.3-7, 1°: the employer takes the necessary measures so that self-propelled mobile work equipment is driven only by workers who received adequate training to drive it safely (Code art. IV.3-7)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"De werkgever treft de nodige maatregelen opdat de mobiele arbeidsmiddelen worden gebruikt in overeenstemming met volgende specifieke bepalingen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"mobiele arbeidsmiddelen met eigen aandrijving mogen alleen worden bestuurd door werknemers die een adequate opleiding voor het veilig besturen van deze arbeidsmiddelen hebben gekregen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers use mobile work equipment: the employer takes the necessary measures so that mobile work equipment is used in line with the specific rules of art. IV.3-7.","evidenceIds":["e1"]},"action":{"text":"Ensures self-propelled mobile work equipment is driven only by workers who received adequate training for driving it safely.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-698d9fb5b33b88363934cf95dffaebc4 (wellbeing-at-work-code-2017). Passage: p-32b2b19009bb24d4edb37aae (Art. IV.3-7).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 10 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The Code does not define 'adequate training' here or require a specific certificate in the passage read; sector certificates (such as those under the PC 124 agreements) were not checked against this article.","Relevance to Flie: an optional per-worker training record (for example 'excavator', 'telehandler') with the company's own validity dates could let the planner see who may drive which equipment. It must be off by default for worker screens, shown as the company's own data, and never block check-in.","LR5 improvement 2026-12-10: split from the compound record lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e (art. IV.3-7), which two independent reviews found had filed points 2° to 5° as conditions of the driver-training duty although art. IV.3-7 lists five parallel duties; this record states point 1° only. The original keeps its text and history.","Not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e","evidenceIds":["e1","e2"],"note":"Atomic successor: point 1° of art. IV.3-7, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. IV.3-7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-26180a6f-3f31-484e-b4f5-a7f9f05fb71b

- inputSha256: `3252af26dffef6ffc7f36e01119888eb57ce36bd8d3d7a52fdf83496ec6ea836`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-bef61f793356aa137274f7af (context), wellbeing-at-work-code-2017/p-9ede12bc7b82b80db8e001f2 (cited), wellbeing-at-work-code-2017/p-b67d2651638e52f1dd8b7916 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26180a6f-3f31-484e-b4f5-a7f9f05fb71b","kind":"obligation","title":"Employer must alert the occupational physician when a worker complains of or shows work-related ailments or his condition clearly increases workstation risks, and must ensure the physician learns of every work incapacity of four weeks or more (Code art. I.4-4)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9ede12bc7b82b80db8e001f2","quote":"De werkgever verwittigt de [2 preventieadviseur-arbeidsarts]2"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9ede12bc7b82b80db8e001f2","quote":"wanneer een werknemer klaagt over ongemakken of tekenen van een aandoening vertoont die kunnen worden toegeschreven aan zijn arbeidsomstandigheden;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9ede12bc7b82b80db8e001f2","quote":"wanneer hij vaststelt dat de lichamelijke of geestelijke toestand van een werknemer de risico's verbonden aan de werkpost onmiskenbaar verhoogt."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9ede12bc7b82b80db8e001f2","quote":"De werkgever neemt de nodige maatregelen om de [2 preventieadviseur-arbeidsarts]2 in kennis te stellen van elke arbeidsongeschiktheid van vier weken of meer"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9ede12bc7b82b80db8e001f2","quote":"vastgesteld voor een werknemer die al dan niet onderworpen is aan het verplicht gezondheidstoezicht."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9ede12bc7b82b80db8e001f2","quote":"beoordeelt onafhankelijk of deze werknemer aan een gezondheidsbeoordeling moet worden onderworpen"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9ede12bc7b82b80db8e001f2","quote":"van vier weken of meer"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9ede12bc7b82b80db8e001f2","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Notify the occupational physician when a worker complains of ailments or shows signs attributable to working conditions, or when his physical or mental condition clearly increases the risks of the workstation; take the measures needed so the physician is informed of every incapacity of four weeks or more, whether or not the worker is under compulsory health surveillance. The physician then judges independently whether the worker must undergo a health assessment and whether working conditions can be adapted.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"The § 2 notice is due when either ground applies: (1) a worker complains of ailments or shows signs of an ailment attributable to working conditions; OR (2) the employer finds that a worker's physical or mental condition clearly increases the risks of the workstation.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Incapacity of four weeks or more.","evidenceIds":["e7"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Relevance to Flie: absence records could signal when an incapacity reaches four weeks so the office can notify the physician; Flie should pass only the fact and duration of incapacity, not medical content. How the notice is given (form, channel) is not stated here.","LR5 improvement 2026-12-10: the physician's independent assessment (a consequence of the notice, not a prerequisite) moved from conditions to the action; conditions now state the two alternative grounds of § 2.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2bcdce7f-c32b-4774-95c6-97d4f4f6df28

- inputSha256: `f910b8f04061ec3ac27cdbe02d0f8ca0cefd145a964551a4bb0b73e2ed45af77`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b60f8dd16f17b835f1dc5aed (context), wellbeing-at-work-code-2017/p-ffb802bf85cd77072b2a5626 (cited), wellbeing-at-work-code-2017/p-44f97a453a40f29a58188208 (cited), wellbeing-at-work-code-2017/p-a6b538f264b34b0505b13241 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2bcdce7f-c32b-4774-95c6-97d4f4f6df28","kind":"deadline","title":"After decision A the employer gives the worker a reintegration plan within 63 calendar days, after decision B within six months; if no plan is possible the employer writes a reasoned report within the same periods and gives it to the worker and the occupational physician (Code art. I.4-74)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"De werkgever onderzoekt de concrete mogelijkheden voor aangepast of ander werk en/of voor aanpassingen aan de werkpost"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"het volume van het werk en het uurrooster waaraan de werknemer kan worden tewerkgesteld"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"de geldigheidsduur van het re-integratieplan."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"De werkgever bezorgt het re-integratieplan aan de werknemer en verschaft hem de nodige toelichting :"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"stelt een gemotiveerd verslag op waarin hij toelicht waarom dat technisch of objectief onmogelijk is"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"Hij bezorgt dit verslag aan de werknemer en aan de [1 preventieadviseur-arbeidsarts]1 binnen dezelfde termijnen"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"binnen een termijn van maximum 63 kalenderdagen die aanvangt op de dag volgend op de dag waarop hij de re-integratiebeoordeling ontvangt;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"binnen een termijn van maximum zes maanden die aanvangt op de dag volgend op de dag waarop hij de re-integratiebeoordeling ontvangt."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"<KB 2022-09-11/03, art. 12, 020; Inwerkingtreding : 01-10-2022>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"maximum 63 kalenderdagen"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"maakt vervolgens in overleg met de werknemer, de preventieadviseur-arbeidsarts en, in voorkomend geval, andere personen die kunnen bijdragen tot het slagen van de re-integratie"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"een omschrijving van de redelijke aanpassingen van de werkpost"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ffb802bf85cd77072b2a5626","quote":"de aard van de voorgestelde opleiding en/of begeleiding met het oog op het verwerven van de competenties die moeten toelaten dat de werknemer een aangepast of ander werk kan uitvoeren"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-44f97a453a40f29a58188208","quote":"<KB 2022-09-11/03, art. 13, 020; Inwerkingtreding : 01-10-2022>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Examine concrete possibilities and, in consultation with the worker and the physician, draw up a reintegration plan describing workstation adjustments, adapted or other work with volume and schedule, training and validity; deliver it to the worker with explanation.","evidenceIds":["e2","e3","e4","e1","e11","e12","e13"]},"exceptions":[{"text":"An employer that cannot draw up a plan writes a reasoned report on why it is technically or objectively impossible or not reasonably required, showing that possibilities were seriously considered, and gives it to the worker and physician within the same periods.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Decision A: at most 63 calendar days; decision B: at most six months; both from the day after the employer receives the reintegration assessment; text from the royal decree of 11 September 2022, in force 1 October 2022.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"63 calendar days or six months.","evidenceIds":["e10","e8"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Relevance to Flie: a reintegration plan's volume and schedule (adapted hours) would affect planning and time records; Flie could hold the plan's schedule and validity without medical grounds. Arts. I.4-75 to I.4-79 were not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-01","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-74. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63

- inputSha256: `07905d6addba0ebcd7f6300fc5629f94e0daa0b143b274ca2c91252f54c4f1bc`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-3efe93665db50b16e59e7454 (context), wellbeing-at-work-code-2017/p-a6f652a7a51d176f772a0374 (cited), wellbeing-at-work-code-2017/p-42c791a6c365cf8cddaeafe4 (cited), wellbeing-at-work-code-2017/p-08684a2605397fb155124b6a (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63","kind":"threshold","title":"For the prevention service rules, construction employers are in group A above 200 workers, group B between 50 and 200, group C below 200 when not in A or B, and group D below 20 workers where the employer is himself prevention adviser; workers are counted from register days over the previous four quarters divided by 365, halved for schedules under three quarters of full time (Code art. II.1-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a6f652a7a51d176f772a0374","quote":"Voor de toepassing van de bepalingen van deze titel worden de werkgevers in vier groepen ingedeeld."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a6f652a7a51d176f772a0374","quote":"200 voor de werkgevers van wie de onderneming behoort tot :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a6f652a7a51d176f772a0374","quote":"de bouwnijverheid;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"die tussen 50 en 200 werknemers tewerkstellen en van wie de onderneming behoort tot de bedrijfstakken bedoeld bij het derde lid, 2"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"Groep C omvat de werkgevers die minder dan 200 werknemers tewerkstellen en die niet zijn opgenomen in de groepen A en B."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"Groep D omvat de werkgevers die minder dan 20 werknemers tewerkstellen en waar de werkgever zelf de functie van preventieadviseur vervult."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"te delen door driehonderd vijfenzestig."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"wordt het aantal kalenderdagen waarop hij in het personeelsregister werd ingeschreven tijdens de in het eerste lid bedoelde periode gedeeld door twee."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"te delen door duizend zevenhonderd vijftig."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c791a6c365cf8cddaeafe4","quote":"Groep B omvat de werkgevers :"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a6f652a7a51d176f772a0374","quote":"Groep A bevat de werkgevers die meer dan 1.000 werknemers tewerkstellen."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer, classified into four groups for Title II (internal and external prevention services).","evidenceIds":["e1"]},"action":{"text":"Classify the employer: group A above 1,000 workers, reduced to 200 for listed sectors including construction; group B between 50 and 200 for those sectors; group C below 200 not in A or B; group D below 20 where the employer is prevention adviser.","evidenceIds":["e11","e2","e3","e4","e10","e5","e6"]},"conditions":[{"text":"Headcount: calendar days each worker is in the personnel register over the four quarters preceding each quarter, divided by 365; halved for workers whose actual schedule is under three quarters of full time; assimilated persons counted by hours divided by 1,750.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"Construction: group A more than 200 (the text says 'meer dan' 1,000, a number reduced to 200 for construction), group B between 50 and 200, group C under 200 and not in A or B, group D under 20.","evidenceIds":["e11","e2","e3","e4","e5","e6"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Whether 'bouwnijverheid' matches the company's NACE/joint-committee classification is for the company to confirm. The boundary wording ('meer dan', 'tussen') leaves edge cases at exactly 50 or 200 unverified. Relevance to Flie: the headcount formula could be computed from Flie's engagement records as an informative display, not as a legal classification; the personnel register itself is not Flie.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e12"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. II.1-2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2f99a4df-b856-4954-8aac-b624085c8ded

- inputSha256: `03258f9e9bfc0501c78a49bc00a968f87be3da4829ec0bb32ae6b2dfd374ea0e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-29fca285325490240506693a (context), wellbeing-at-work-code-2017/p-32b2b19009bb24d4edb37aae (cited), wellbeing-at-work-code-2017/p-ad10a47392abdb9656cf827e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f99a4df-b856-4954-8aac-b624085c8ded","kind":"obligation","title":"Art. IV.3-7, 5°: mobile work equipment with a combustion engine may be used in work zones only if sufficient air that poses no danger to the well-being of the workers is ensured (Code art. IV.3-7)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"De werkgever treft de nodige maatregelen opdat de mobiele arbeidsmiddelen worden gebruikt in overeenstemming met volgende specifieke bepalingen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"met een verbrandingsmotor uitgeruste mobiele arbeidsmiddelen mogen in de werkzones slechts worden gebruikt als er wordt gezorgd voor voldoende lucht die geen gevaar oplevert voor"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"<KB 2024-05-12/20, art. 103, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"Employer whose workers use mobile work equipment: the employer takes the necessary measures so that mobile work equipment is used in line with the specific rules of art. IV.3-7.","evidenceIds":["e1"]},"action":{"text":"Ensures mobile work equipment fitted with a combustion engine is used in work zones only where sufficient air that poses no danger to the well-being of the workers is ensured.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-698d9fb5b33b88363934cf95dffaebc4 (wellbeing-at-work-code-2017). Passage: p-32b2b19009bb24d4edb37aae (Art. IV.3-7).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 10 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The quotation stops before the bracketed words 'het welzijn' ('the well-being'), which the Justel note says were inserted by the royal decree of 12 May 2024, art. 103, in force 20 June 2024; the earlier wording was not read. Relevance to Flie: none directly; this is a rule on how equipment is used on site.","LR5 improvement 2026-12-10: split from the compound record lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e (art. IV.3-7), which two independent reviews found had filed points 2° to 5° as conditions of the driver-training duty although art. IV.3-7 lists five parallel duties; this record states point 5° only. The original keeps its text and history.","Not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e","evidenceIds":["e1","e2"],"note":"Atomic successor: point 5° of art. IV.3-7, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. IV.3-7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-44b7be03-a5a8-4183-abfb-8233d92cfc95

- inputSha256: `5ba8e5cf59844ca6dcbc424bcf879205bb2ddab610b1be1f080ed236817fe747`
- dependencyDigests: `{"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d": "15fc35d7c9357be0ced3e87e6976403826e7dc6c7105adb4c79a4fb7a4f49629"}`
- passages: wellbeing-at-work-code-2017/p-73bd2121d39f9470dea8614f (context), wellbeing-at-work-code-2017/p-fa1f56790a630683192bb86e (cited), wellbeing-at-work-code-2017/p-baca40cafc8fd46cd00d1c54 (cited), wellbeing-at-work-code-2017/p-a3373b0c25772573d32fb690 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44b7be03-a5a8-4183-abfb-8233d92cfc95","kind":"obligation","title":"In its buildings and on its grounds, not on temporary or mobile construction sites, the employer provides a rest room where the risk analysis or a Code rule makes rest breaks necessary, notably for heat, noise or vibration, work over 410 W, high psychosocial load, on-call duty or split shifts; it has chairs with backrests for all who need them at the same time (Code arts. III.1-1, III.1-60, III.1-61)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"Wanneer uit de risicoanalyse blijkt dat het voor bepaalde functies noodzakelijk is dat de werknemers rustpauzes nemen of wanneer dit blijkt uit de toepassing van specifieke bepalingen van de codex stelt de werkgever een rustlokaal te hunner beschikking."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers werk verrichten dat een energieverbruik van meer dan 410 Watt tot gevolg heeft;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers worden blootgesteld aan lawaai of trillingen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de arbeidstijd verdeeld over de dag wordt onderbroken;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-baca40cafc8fd46cd00d1c54","quote":"Het aantal rustzitplaatsen, aangepast aan de bestemming van het lokaal, is gelijk aan het aantal werknemers dat er gelijktijdig moet over beschikken."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers worden blootgesteld aan thermische omgevingsfactoren die tot gevolg hebben dat periodes van aanwezigheid op de werkpost worden afgewisseld met rusttijden;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers werk verrichten dat een verhoogde blootstelling aan psychosociale risico's op het werk veroorzaakt;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de werknemers werk verrichten dat wachtdiensten inhoudt;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-fa1f56790a630683192bb86e","quote":"de bevoegde preventieadviseur en het Comit"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-baca40cafc8fd46cd00d1c54","quote":"De rustlokalen zijn uitgerust met voldoende tafels en stoelen met rugleuning, rekening houdend met het aantal werknemers."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for workplaces in the buildings of the undertaking and any other place on its grounds to which workers have access for their work (the scope of Title III.1, which contains arts. III.1-60 and III.1-61).","evidenceIds":["e1","e11"]},"action":{"text":"Makes a rest room available where the risk analysis or specific Code provisions show that certain functions need rest breaks.","evidenceIds":["e1"]},"conditions":[{"text":"This is in particular the case for exposure to thermal factors that make presence at the workstation alternate with rest periods, exposure to noise or vibration, work with energy use over 410 W, work with increased exposure to psychosocial risks, work that includes waiting duties, split working days, or when the competent prevention adviser and the Committee consider it necessary.","evidenceIds":["e2","e3","e4","e6","e7","e8","e9"]}],"exceptions":[{"text":"Title III.1, and so arts. III.1-60 and III.1-61, does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°), among the other exclusions stated in lk-b2553af0-3f68-4794-866f-93dfe1c73d4d. Rest rooms on construction sites are stated in lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1 (royal decree of 25 January 2001, annex III part A item 15), not here.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"The rest room has enough tables and chairs with backrests for the number of workers; rest seats equal the number of workers who must use the room at the same time.","evidenceIds":["e5","e10"]}],"limitations":["Research package rq-40cf16d4c938472d9d468224811e685b (wellbeing-at-work-code-2017). Passages: p-fa1f56790a630683192bb86e (Art. III.1-60), p-baca40cafc8fd46cd00d1c54 (Art. III.1-61), p-aa0e03bae59da47b0a11d80b (Art. III.1-1, scope).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none for sites directly; split working days are relevant to Flie's time model only as context.","LR5 improvement 2026-12-10: added the scope of Title III.1 from art. III.1-1 (workplaces in the undertaking's buildings and on its grounds; not temporary or mobile construction sites) to the title, actor and exceptions, with a DEPENDS_ON link to the scope record lk-b2553af0-3f68-4794-866f-93dfe1c73d4d and a pointer to the construction-site rest-room record lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, after two independent reviews found the site exclusion missing.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d","evidenceIds":["e11","e12","e13"],"note":"Arts. III.1-60 and III.1-61 apply only within the scope of Title III.1 set by art. III.1-1, which excludes temporary or mobile construction sites."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e14"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. III.1-60, Art. III.1-61, Art. III.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78

- inputSha256: `a314da9abf16dc31d4dfdaac304de10d8fcd454de11d2701984f6e17c911c118`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-1718936cf420323e0da6715f (cited), wellbeing-at-work-code-2017/p-a222fa7e8f8f95306694e636 (cited), wellbeing-at-work-code-2017/p-d7d50bbe2c15f55a80937e46 (cited), wellbeing-at-work-code-2017/p-a27e0597a54483e246d9641e (context), wellbeing-at-work-code-2017/p-5256ed95a5ec06153b572a60 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78","kind":"obligation","title":"Employer must ensure appropriate health surveillance for workers at particular risk: workers with a disability whom it must employ under the quota laws cited in art. I.4-41, 1°, young workers, pregnant or breastfeeding workers, trainees, apprentices and students as referred to in the Act, agency workers, local employment agency (PWA) workers and domestic staff (Code arts. I.4-41 to I.4-43)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a222fa7e8f8f95306694e636","quote":"De werkgever treft de nodige maatregelen opdat de in artikel I.4-41 bedoelde werknemers onderworpen worden aan een gepast gezondheidstoezicht."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a222fa7e8f8f95306694e636","quote":"De voorwaarden tot uitoefening van dit gezondheidstoezicht zijn vastgelegd in specifieke bepalingen van de codex"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"de jongeren op het werk zoals bedoeld in artikel X.3-12;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"de werkneemsters tijdens de zwangerschap of die borstvoeding geven zoals bedoeld in artikel X.5-1;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"de stagiairs, de leerlingen en de studenten"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"de uitzendkrachten zoals bedoeld in artikel X.2-1;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d7d50bbe2c15f55a80937e46","quote":"beschouwd worden als werknemers met bijzonder risico wegens hun grotere kwetsbaarheid of gevoeligheid, gebrek aan ervaring"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"<KB 2023-05-07/01, art. 2, 022; Inwerkingtreding : 15-05-2023>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"<KB 2024-05-12/20, art. 22, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"de werknemers met een handicap]2 die de werkgever in dienst moet nemen overeenkomstig artikel 21,"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"artikel 25 van de wet van 22 maart 1999 houdende diverse maatregelen inzake ambtenarenzaken en artikel 270 van het Waalse Wetboek van Sociale Actie en Gezondheid;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"de stagiairs, de leerlingen en de studenten als bedoeld in artikel 2,"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"de PWA'ers zoals bedoeld in artikel 4,"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"de dienstboden en het huispersoneel zoals gedefinieerd in artikel X.6-2."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1718936cf420323e0da6715f","quote":"<KB 2024-05-12/20, art. 22, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Take the necessary measures so that the listed categories undergo appropriate health surveillance, under the specific Code provisions for each category.","evidenceIds":["e2"]},"conditions":[{"text":"Covered: workers with a disability whom the employer must employ under art. 21, § 1 of the law of 16 April 1963, art. 25 of the law of 22 March 1999 or art. 270 of the Walloon Code of Social Action and Health; young workers (art. X.3-12); pregnant or breastfeeding workers (art. X.5-1); trainees, apprentices and students as referred to in art. 2, § 1, second paragraph, 1°, d) and e) of the Act; agency workers (art. X.2-1); local employment agency (PWA) workers as referred to in art. 4, § 2 of the Act; and domestic staff as defined in art. X.6-2.","evidenceIds":["e10","e11","e3","e4","e5","e12","e6","e13","e14"]},{"text":"The reason is their greater vulnerability or sensitivity, lack of experience or different development, which makes them workers at particular risk.","evidenceIds":["e7"]}],"timing":[{"text":"Domestic staff added by the royal decree of 7 May 2023 (in force 15 May 2023); wording on workers with a disability from the royal decree of 12 May 2024 (in force 20 June 2024).","evidenceIds":["e8","e9"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Arts. I.4-41 to I.4-43 are the cited passages; art. I.4-44 (no refusal to hire or dismissal solely because a worker belongs to one of these categories) was read as context and is not claimed here. The specific rules for each category (Code Book X) were not read. Pregnancy or disability status is special-category data; Flie should not record it unless the company has a defined purpose and legal basis.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: added quotes for art. I.4-41, 1°, 4° (statutory qualifier), 6° and 7° (e10 to e14), limited the disability category in the title to the quota laws cited in 1°, and corrected the stale limitation that called art. I.4-42 context outside the package."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-41, Art. I.4-42, Art. I.4-43. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf

- inputSha256: `0dcdf767d4b9ec1ab4122dea54a0e1ce1c23669d4b16406b1f6e5283016c9c97`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-26cbdf92570b3570bc6b7533 (context), wellbeing-at-work-code-2017/p-73b1ec21f7e7314ecf4c0d33 (cited), wellbeing-at-work-code-2017/p-ddb6969417bd8f0cd764342b (context), wellbeing-at-work-code-2017/p-d08e8df0dfcf4cfbef7f4e59 (cited), wellbeing-at-work-code-2017/p-953841121bb82aa2e2c87252 (cited), wellbeing-at-work-code-2017/p-42c53349af4fdadf6603c768 (cited), wellbeing-at-work-code-2017/p-0fc080a4b663b863891f67a7 (context), wellbeing-at-work-code-2017/p-8267cd55137f163ccf934a4a (context), wellbeing-at-work-code-2017/p-fd3b3b9a75aadc251af83966 (context), wellbeing-at-work-code-2017/p-5ce1a139c427878468ccaa36 (cited), wellbeing-at-work-code-2017/p-df56bb43394b3598c3ac2b2b (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf","kind":"threshold","title":"A worker who successfully completed, at a body on the list published by the HUA directorate, training and a yearly refresher in the basic and the specific knowledge and skills needed for first aid is presumed competent (refresher every two years if the employer justifies it by risk analysis with prior advice); a missed refresher must be made up within 12 months or the presumption lapses; listed bodies and employers that train the basic knowledge organise a course of at least 15 teaching hours excluding breaks and yearly refreshers of at least 4 hours (Code arts. I.5-1, I.5-8, I.5-9, I.5-10 and I.5-13)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-73b1ec21f7e7314ecf4c0d33","quote":"hulpverlener : werknemer die de eerste hulp op de arbeidsplaats verleent en die daartoe tenminste de vorming en de bijscholing heeft gevolgd"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"met vrucht een vorming en een jaarlijkse bijscholing"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"worden vermoed te beschikken over de kennis en vaardigheden, bedoeld in artikel I.5-8."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"kan de bijscholing om de twee jaar plaatsvinden, op voorwaarde dat de werkgever aantoont, op basis van een voorafgaandelijke risicoanalyse"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"moet hij een andere bijscholingssessie volgen binnen de 12 maanden die volgen op de oorspronkelijk voorziene bijscholing."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"wordt deze werknemer niet langer geacht te beschikken over de kennis en de vaardigheden bedoeld in artikel I.5-8."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"de cursus derwijze organiseren dat hij minimum 15 lesuren omvat"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"jaarlijkse bijscholingen organiseren, die minimaal 4 lesuren omvatten"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"het aantal cursisten per lesgever en per les beperken tot maximaal 15;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"hebben gevolgd bij een instelling die voorkomt op de lijst van instellingen of werkgevers die vorming en bijscholing aan hulpverleners verstrekken, gepubliceerd door de algemene directie HUA"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"en na voorafgaand advies van de [1 preventieadviseur-arbeidsarts]1 en van het Comit"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"waarbij respectievelijk minimaal 3 lesuren gewijd worden aan doelstelling 1, 6 lesuren aan doelstelling 2 en 6 lesuren aan doelstelling 3;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"aan de cursisten een getuigschrift afleveren op basis van een competentie-evaluatie;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"inzake de basiskennis en -vaardigheden en de specifieke kennis en vaardigheden, nodig voor het verstrekken van de eerste hulp"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d08e8df0dfcf4cfbef7f4e59","quote":"De specifieke kennis en vaardigheden hebben betrekking op het verstrekken van eerste hulp aan werknemers die het slachtoffer zijn van een ongeval dat verband houdt met risico's die inherent zijn aan een specifieke activiteit van de werkgever en waarvoor de basiskennis en -vaardigheden inzake eerste hulp ontoereikend zijn."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"De instellingen of werkgevers die een vorming en bijscholing verstrekken met het oog op het verwerven van de basiskennis en -vaardigheden van hulpverlener, voldoen aan de volgende voorwaarden"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"de pauzes niet inbegrepen"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5ce1a139c427878468ccaa36","quote":"De cursussen voor het verwerven van specifieke kennis en vaardigheden worden georganiseerd door instellingen, sectoren, beroepsorganisaties of werkgevers"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-73b1ec21f7e7314ecf4c0d33","quote":"die aangepast zijn aan de risico's inherent aan de activiteiten van de werkgever"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"Werkgevers die eigen werknemers tot hulpverlener opleiden mogen voor de bijscholing van deze werknemers van het jaarlijks karakter van de bijscholing bedoeld in het eerste lid,"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-42c53349af4fdadf6603c768","quote":"afwijken onder dezelfde voorwaarden als bepaald in artikel I.5-9, tweede lid."},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"op basis van een voorafgaandelijke risicoanalyse die ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-953841121bb82aa2e2c87252","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer designating first-aiders, and listed training bodies or employers training their own staff.","evidenceIds":["e1"]},"action":{"text":"A first-aider is a worker who has at least followed the training and refresher of chapter IV, adapted to the risks inherent in the employer's activities; workers who successfully completed the training and the yearly refresher in the basic knowledge and skills and the specific knowledge and skills needed for first aid, at a body on the list published by the general directorate HUA, are presumed to have the knowledge and skills of art. I.5-8. This is a presumption of competence, not a duty to train at a listed body.","evidenceIds":["e2","e3","e1","e10","e14","e19"]},"conditions":[{"text":"The presumption requires training and refresher in both the basic and the specific knowledge and skills needed for first aid (art. I.5-9, first paragraph). The specific knowledge and skills concern first aid to workers injured in an accident linked to risks inherent in a specific activity of the employer for which the basic knowledge and skills are insufficient (art. I.5-8, third paragraph); courses for them are organised by bodies, sectors, professional organisations or employers using persons or organisations whose competence is generally accepted (art. I.5-13).","evidenceIds":["e14","e15","e18"]}],"exceptions":[{"text":"The refresher may be every two years if the employer shows by a prior risk analysis, kept available to the inspector, after advice of the occupational physician and the Committee, that this does not harm the first-aiders' competence (art. I.5-9, second paragraph).","evidenceIds":["e4","e11","e22"]},{"text":"Employers that train their own workers as first-aiders may depart from the yearly character of the refresher of art. I.5-10, first paragraph, 5°, for those workers under the same conditions as art. I.5-9, second paragraph (art. I.5-10, second paragraph).","evidenceIds":["e20","e21","e4","e22"]}],"timing":[{"text":"A first-aider who missed a planned refresher must follow another within the following 12 months, failing which he is no longer presumed competent.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"The hour minimums are conditions on the listed bodies or employers that train the basic knowledge and skills (art. I.5-10, first paragraph), not a separate condition of the presumption: a course of at least 15 teaching hours, breaks not included, with at least 3, 6 and 6 hours for the three objectives; yearly refreshers of at least 4 hours; at most 15 trainees per trainer and per lesson; a certificate after a competence evaluation. The text sets no hour minimum for the specific-knowledge courses of art. I.5-13 and does not state the length of a refresher held every two years.","evidenceIds":["e7","e8","e9","e12","e13","e16","e17","e18"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. I.5-1 was read as context outside the package. Art. I.5-8 (content of the knowledge) was read in a second reading: it describes what the training must achieve and does not make a listed body compulsory. Relevance to Flie: a certificate record with a refresher due date (12 or 24 months, plus 12 months grace) could warn the office; Flie should not decide competence. Whether a site has enough first-aiders is the employer's own decision under art. I.5-3.","LR5 improvement 2026-12-10: after two independent reviews, stated that the presumption of art. I.5-9 requires training and yearly refresher in both the basic and the specific knowledge and skills needed for first aid (specific knowledge defined in art. I.5-8, third paragraph; courses under art. I.5-13), and that the 15-hour (breaks not included) and 4-hour minimums of art. I.5-10 bind the listed bodies and employers training the basic knowledge, not the presumption directly. Whether a separate specific-knowledge course is needed where no activity of the employer creates risks beyond the basic knowledge is not stated in the text read and was left open.","LR5 improvement 2026-12-10: added the art. I.5-10, second paragraph derogation (p-42c53349af4fdadf6603c768): employers training their own first-aiders may depart from the yearly refresher of art. I.5-10, 5°, under the conditions of art. I.5-9, second paragraph; and stated that the prior risk analysis of that paragraph is kept available to the inspector. The text does not state the minimum length of such a non-yearly refresher.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e23","e24"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.5-9, Art. I.5-1, Art. I.5-10, Art. I.5-8, Art. I.5-13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-836508c8-f8e8-42be-8e75-9408f4a64cda

- inputSha256: `d69d71d20c91a4058942c48ac73a886622103bff9ed545d6e6fac3c67985e316`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5489b82b46e1c1f2f1b16c14 (cited), wellbeing-at-work-code-2017/p-59171ac552a6ae8a1925a868 (cited), wellbeing-at-work-code-2017/p-e4095f4f9745bb80b9ff78af (context), wellbeing-at-work-code-2017/p-b60f8dd16f17b835f1dc5aed (cited), wellbeing-at-work-code-2017/p-ffb802bf85cd77072b2a5626 (context), wellbeing-at-work-code-2017/p-4e08f68b67891d524f4948c9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-836508c8-f8e8-42be-8e75-9408f4a64cda","kind":"deadline","title":"Employer asks the occupational physician to assess the work potential of a worker incapacitated for at least 8 weeks; where potential exists, an employer with twenty or more workers must ask for a reintegration pathway at the latest six months after incapacity began (Code art. I.4-73 §§ 1 and 1/1)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"De werkgever vraagt aan de preventieadviseur-arbeidsarts en zijn verpleegkundig personeel om een inschatting te maken van het arbeidspotentieel van een werknemer die sinds minstens 8 weken arbeidsongeschikt is."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"kan de werkgever de preventieadviseur-arbeidsarts verzoeken om de werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting, of om een re-integratietraject op te starten;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"vraagt de werkgever die twintig of meer werknemers tewerkstelt, aan de preventieadviseur-arbeidsarts om een re-integratietraject op te starten uiterlijk zes maanden na het begin van de arbeidsongeschiktheid van de werknemer."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"de werkgever, als de werknemer hiermee instemt of als uit de inschatting bedoeld in"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"De werkgever zorgt ervoor dat de preventieadviseur-arbeidsarts over de nodige informatie beschikt om de arbeidsongeschikte werknemer te kunnen contacteren."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b60f8dd16f17b835f1dc5aed","quote":"<KB 2025-12-17/05, art. 9, 032; Inwerkingtreding : 01-01-2026>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"sinds minstens 8 weken arbeidsongeschikt is."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5489b82b46e1c1f2f1b16c14","quote":"In geval van een arbeidsongeval of beroepsziekte, kan het re-integratietraject bedoeld in deze afdeling ten vroegste worden opgestart voor de werknemer die het overeengekomen werk niet kan uitoefenen, op het moment waarop de tijdelijke arbeidsongeschiktheid die voortvloeit uit dit arbeidsongeval of deze beroepsziekte een einde heeft genomen in overeenstemming met de arbeidsongevallen- en beroepsziektewetgeving."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5489b82b46e1c1f2f1b16c14","quote":"<KB 2022-09-11/03, art. 8, 020; Inwerkingtreding : 01-10-2022>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b60f8dd16f17b835f1dc5aed","quote":"<KB 2025-12-17/05, art. 9, 032; Inwerkingtreding : 01-01-2026>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5489b82b46e1c1f2f1b16c14","quote":"<KB 2022-09-11/03, art. 8, 020; Inwerkingtreding : 01-10-2022>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Ask for the work-potential assessment; where it shows potential, the employer may ask for a pre-return visit or a reintegration pathway, and an employer of twenty or more workers asks for a pathway.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The employer may itself request a pathway if the worker agrees or the assessment shows work potential; the employer ensures the physician has the information needed to contact the worker.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Where the incapacity results from a work accident or an occupational disease, the reintegration pathway can start at the earliest when the temporary incapacity resulting from that accident or disease has ended under the work-accident and occupational-disease legislation (Code art. I.4-72, third paragraph, inserted by the royal decree of 11 September 2022, in force 1 October 2022). The text read does not say how this affects the six-month request of § 1/1 or the 8-week work-potential assessment, which is not itself a pathway.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Paragraphs 1 and 1/1 as amended by the royal decree of 17 December 2025, in force 1 January 2026.","evidenceIds":["e6"]}],"quantities":[{"text":"At least 8 weeks of incapacity; twenty or more workers; six months after incapacity began.","evidenceIds":["e7","e3"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","How 'twenty or more workers' is counted is not stated in this passage. Whether the 8-week assessment request has its own deadline was not found in the text read. Relevance to Flie: absence records could flag 8 weeks and 6 months of continuous incapacity for the office, without medical content.","Transitional application of § 1/1 is unknown: the royal decree of 17 December 2025 that inserted it (in force 1 January 2026) is not archived, so whether the 8-week assessment and the six-month request apply to incapacity that began before 1 January 2026 was not verified. For incapacity resulting from a work accident or occupational disease, a six-month flag in Flie can only be informational.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: added the exception of Code art. I.4-72, third paragraph (pathway after a work accident or occupational disease starts at the earliest when the temporary incapacity under that legislation has ended; evidence e8, e9) and a limitation that transitional application of § 1/1 is unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-73, Art. I.4-72. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8

- inputSha256: `5e8625cf2e9a03a0ee735ab7b13a04cf847a9d88da1744f6391a9c1d089263ba`
- dependencyDigests: `{"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d": "15fc35d7c9357be0ced3e87e6976403826e7dc6c7105adb4c79a4fb7a4f49629"}`
- passages: wellbeing-at-work-code-2017/p-baca40cafc8fd46cd00d1c54 (context), wellbeing-at-work-code-2017/p-a3373b0c25772573d32fb690 (cited), wellbeing-at-work-code-2017/p-2f23eb317ab6e507670a3812 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-3067a632b80098a1ba8021d0 (context), wellbeing-at-work-code-2017/p-35d7c8bc2703d7cb0b12bcc9 (cited), wellbeing-at-work-code-2017/p-ef86947d74fde23782eb21a6 (context), wellbeing-at-work-code-2017/p-8c9ed949bab88deffd214006 (context), wellbeing-at-work-code-2017/p-75a904cafe8e8d0d928d838d (cited), wellbeing-at-work-code-2017/p-7a1b3ab0f14bc80c377c9fcc (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8","kind":"obligation","title":"In its buildings and on its grounds, not on temporary or mobile construction sites, the employer provides a discreet closed room where pregnant workers can rest lying down and breastfeeding workers can feed or express and store milk hygienically, with washing facilities (Code arts. III.1-1, III.1-62); an employer's own dwelling facilities (at most five workers, other conditions) or facilities shared by several employers in one building may serve instead (arts. III.1-39, 4°, III.1-46)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a3373b0c25772573d32fb690","quote":"stelt de werkgever een onopvallend en gesloten lokaal ter beschikking van:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a3373b0c25772573d32fb690","quote":"de zwangere werkneemsters, waar zij in liggende positie kunnen rusten in aangepaste omstandigheden wat het comfort betreft;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a3373b0c25772573d32fb690","quote":"de werkneemsters die borstvoeding geven om hen de mogelijkheid te geven om:"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a3373b0c25772573d32fb690","quote":"Dit lokaal is tevens uitgerust met een voorziening om zich te wassen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a3373b0c25772573d32fb690","quote":"Zonder afbreuk te doen aan de toepassing van de bepalingen van een in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomst die algemeen verbindend is verklaard bij koninklijk besluit"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a3373b0c25772573d32fb690","quote":"borstvoeding te geven, indien de aanwezigheid van het kind op de arbeidsplaats niet verboden is gelet op de risico's;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a3373b0c25772573d32fb690","quote":"melk af te kolven en deze te bewaren in hygi"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-35d7c8bc2703d7cb0b12bcc9","quote":"De werkgever stelt de volgende sociale voorzieningen ter beschikking van de werknemers:"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-35d7c8bc2703d7cb0b12bcc9","quote":"een lokaal voor de zwangere werkneemsters en de werkneemsters die borstvoeding geven."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"De sociale voorzieningen die deel uitmaken van de woning van de werkgever, mogen de sociale voorzieningen bedoeld in artikel III.1-39 vervangen onder de volgende voorwaarden:"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"het aantal werknemers dat van deze voorzieningen gebruik moet maken is niet groter dan vijf;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"er is geen specifiek risico op bevuiling, intoxicatie of besmetting vastgesteld;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"deze woning omvat de arbeidsplaats zelf of ligt er onmiddellijk naast;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"deze voorzieningen worden daadwerkelijk ter beschikking gesteld van de werknemers;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"de bevoegde preventieadviseur heeft hierover een gunstig advies verstrekt en de werkgever geeft hem tijdens de werkuren toegang tot deze voorzieningen;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"de werkgever geeft aan de met het toezicht belaste ambtenaar tijdens de werkuren toegang tot deze voorzieningen."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"Indien er meerdere werkgevers eenzelfde onroerend goed gebruiken, mogen de sociale voorzieningen gemeenschappelijk voor al deze werkgevers ingericht worden."},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"In dat geval bevinden deze sociale voorzieningen zich in een gemeenschappelijk lokaal en werken de werkgevers samen voor de bepaling van de regels betreffende de ligging, de uitrusting, het onderhoud en het gebruik van deze voorzieningen."},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for workplaces in the buildings of the undertaking and any other place on its grounds to which workers have access for their work (the scope of Title III.1, which contains art. III.1-62).","evidenceIds":["e1","e8"]},"action":{"text":"Makes a discreet, closed room available to pregnant workers to rest lying down and to breastfeeding workers to breastfeed (if the child's presence is not forbidden) or express and store milk hygienically; the room has a washing facility.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"conditions":[{"text":"Without prejudice to a generally binding National Labour Council collective agreement (on breastfeeding breaks, not read).","evidenceIds":["e5"]}],"exceptions":[{"text":"Title III.1, and so art. III.1-62, does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°), among the other exclusions stated in lk-b2553af0-3f68-4794-866f-93dfe1c73d4d. The possibility for pregnant and breastfeeding workers to lie down and rest on construction sites is stated in lk-12c0618a-796c-41e1-ab13-be9ff7674e12 (royal decree of 25 January 2001, annex III part A item 16), not here.","evidenceIds":["e9","e10"]},{"text":"Employer's dwelling: the room for pregnant and breastfeeding workers is one of the social facilities of art. III.1-39 (4°); the social facilities that are part of the employer's own dwelling may replace the art. III.1-39 facilities only if all of these conditions are met: no more than five workers must use them; no specific risk of soiling, intoxication or contamination has been found; the dwelling contains the workplace or is immediately next to it; the facilities are actually made available to the workers; the competent prevention adviser has given a favourable opinion and has access during working hours; and the inspector has access during working hours (art. III.1-46 § 1). The text does not say how a dwelling room meets the specific requirements of art. III.1-62 (closed, discreet, lying down, washing facility); that remains unknown.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19"]},{"text":"Shared building: where several employers use the same building, the social facilities, including this room, may be set up in common for all of them, in a common room, with the employers cooperating on the rules for location, equipment, maintenance and use (art. III.1-46 § 2).","evidenceIds":["e11","e12","e20","e21"]}],"limitations":["Research package rq-40cf16d4c938472d9d468224811e685b (wellbeing-at-work-code-2017). Passages: p-a3373b0c25772573d32fb690 (Art. III.1-62), p-aa0e03bae59da47b0a11d80b (Art. III.1-1, scope), p-35d7c8bc2703d7cb0b12bcc9 (Art. III.1-39), p-75a904cafe8e8d0d928d838d (Art. III.1-46).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The NAR collective agreement on breastfeeding breaks was not read. Relevance to Flie: pregnancy and breastfeeding are sensitive data; Flie should not record them for this purpose.","LR5 improvement 2026-12-10: added the scope of Title III.1 from art. III.1-1 (workplaces in the undertaking's buildings and on its grounds; not temporary or mobile construction sites) to the title, actor and exceptions, with a DEPENDS_ON link to the scope record lk-b2553af0-3f68-4794-866f-93dfe1c73d4d and a pointer to the construction-site record lk-12c0618a-796c-41e1-ab13-be9ff7674e12, after two independent reviews found the site exclusion missing; the same correction as lk-44b7be03-a5a8-4183-abfb-8233d92cfc95.","LR5 improvement 2026-12-10: added the exceptions of art. III.1-46 § 1 (employer's dwelling, six cumulative conditions including at most five workers, p-75a904cafe8e8d0d928d838d) and § 2 (facilities shared by several employers in one building), with art. III.1-39, 4° (p-35d7c8bc2703d7cb0b12bcc9) showing that the room for pregnant and breastfeeding workers is among the replaced social facilities, after an independent review found them missing; the same exceptions as lk-f1119b6b-4a30-4a2b-8e88-6d476484df42 for toilets.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d","evidenceIds":["e8","e9","e10"],"note":"Art. III.1-62 applies only within the scope of Title III.1 set by art. III.1-1, which excludes temporary or mobile construction sites."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e22"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. III.1-62, Art. III.1-1, Art. III.1-39, Art. III.1-46."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8f77ec1d-2ab6-4df8-ae40-3845aa2baa86

- inputSha256: `e271fea2cd40b61cfd6120f80d474db0c5a372580a0d68088801afa69bad4d95`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-59171ac552a6ae8a1925a868 (cited), wellbeing-at-work-code-2017/p-e4095f4f9745bb80b9ff78af (cited), wellbeing-at-work-code-2017/p-b60f8dd16f17b835f1dc5aed (cited), wellbeing-at-work-code-2017/p-5489b82b46e1c1f2f1b16c14 (context), wellbeing-at-work-code-2017/p-ffb802bf85cd77072b2a5626 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f77ec1d-2ab6-4df8-ae40-3845aa2baa86","kind":"deadline","title":"In a reintegration pathway the occupational physician takes decision A (temporary unfitness, adapted work meanwhile), B (definitively unfit for the agreed work but fit for adapted or other work) or C (assessment not yet possible, pathway ended) and sends the form to employer and worker within 49 calendar days of the request (Code art. I.4-73 §§ 2, 4 and 5)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4095f4f9745bb80b9ff78af","quote":"neemt de preventieadviseur-arbeidsarts zo spoedig mogelijk"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4095f4f9745bb80b9ff78af","quote":"de vaststelling dat de werknemer op termijn het overeengekomen werk zal kunnen hervatten"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4095f4f9745bb80b9ff78af","quote":"de vaststelling dat de werknemer definitief ongeschikt is om het overeengekomen werk te verrichten, maar wel aangepast of ander werk kan uitvoeren."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4095f4f9745bb80b9ff78af","quote":"het formulier voor de re-integratiebeoordeling wordt overgemaakt aan de werkgever en aan de werknemer;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"waarbij er telkens minstens 14 kalenderdagen tussen de uitnodigingen zit"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4095f4f9745bb80b9ff78af","quote":"Uiterlijk binnen een termijn van 49 kalenderdagen, die aanvangt op de dag volgend op de dag waarop de preventieadviseur-arbeidsarts het re-integratieverzoek ontvangt"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4095f4f9745bb80b9ff78af","quote":"en ten vroegste 3 maanden na deze beslissing opnieuw kan worden opgestart"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4095f4f9745bb80b9ff78af","quote":"de vaststelling dat het om medische redenen (voorlopig) niet mogelijk is om een re-integratiebeoordeling te doen"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"via een aangetekende zending"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-59171ac552a6ae8a1925a868","quote":"nadat hij 3 keer werd uitgenodigd, waarbij er telkens minstens 14 kalenderdagen tussen de uitnodigingen zit"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4095f4f9745bb80b9ff78af","quote":"tenzij de preventieadviseur-arbeidsarts goede redenen heeft om van deze termijn af te wijken."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b60f8dd16f17b835f1dc5aed","quote":"<KB 2025-12-17/05, art. 9, 032; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"The occupational physician; the employer receives the decision.","evidenceIds":["e1"]},"action":{"text":"Take one of decisions A, B or C on the reintegration assessment form and transmit it to the employer and the worker.","evidenceIds":["e2","e3","e4","e8"]},"conditions":[{"text":"The worker is invited by registered mail; after three non-responses with at least 14 calendar days between invitations the pathway ends and employer and advising physician are informed.","evidenceIds":["e5","e9","e10"]}],"timing":[{"text":"Within at most 49 calendar days from the day after the physician receives the request.","evidenceIds":["e6"]}],"quantities":[{"text":"49 calendar days; a new pathway after decision C at the earliest 3 months later unless the physician has good reasons.","evidenceIds":["e7","e6","e11"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The section on non-responses contains U+FFFD in 'beëindigd', so the quotes stop before that word. Decisions are medical; Flie should at most record that a decision of type A, B or C was received and its date, if the owner decides such a record is proportionate.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-73. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-9e78337b-42f6-4c9e-bc35-3fa64392cd8b

- inputSha256: `212b7d6d696d6f3a53955abb7677ebcc730711491a7a62209a2a3f747281ad30`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-29fca285325490240506693a (context), wellbeing-at-work-code-2017/p-32b2b19009bb24d4edb37aae (cited), wellbeing-at-work-code-2017/p-ad10a47392abdb9656cf827e (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e78337b-42f6-4c9e-bc35-3fa64392cd8b","kind":"obligation","title":"Art. IV.3-7, 3°: the employer takes organisational measures to keep workers on foot out of the work zone of self-propelled work equipment and, where their presence on foot is needed for the work, appropriate measures to prevent them being injured by the equipment (Code art. IV.3-7)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"De werkgever treft de nodige maatregelen opdat de mobiele arbeidsmiddelen worden gebruikt in overeenstemming met volgende specifieke bepalingen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"er moeten organisatorische maatregelen worden genomen om te vermijden dat zich werknemers te voet bevinden in de werkzone van arbeidsmiddelen met eigen aandrijving."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"Indien de aanwezigheid van blootgestelde werknemers te voet voor de goede uitvoering van de werkzaamheden vereist is, moeten passende maatregelen worden genomen om te voorkomen dat deze door de arbeidsmiddelen worden verwond;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers use mobile work equipment: the employer takes the necessary measures so that mobile work equipment is used in line with the specific rules of art. IV.3-7.","evidenceIds":["e1"]},"action":{"text":"Takes organisational measures to avoid workers on foot being in the work zone of self-propelled work equipment; if the presence of exposed workers on foot is required for the proper execution of the work, takes appropriate measures to prevent them being injured by the equipment.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-698d9fb5b33b88363934cf95dffaebc4 (wellbeing-at-work-code-2017). Passage: p-32b2b19009bb24d4edb37aae (Art. IV.3-7).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 10 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none directly; this is a site organisation measure, and Flie must not present a site note as compliance.","LR5 improvement 2026-12-10: split from the compound record lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e (art. IV.3-7), which two independent reviews found had filed points 2° to 5° as conditions of the driver-training duty although art. IV.3-7 lists five parallel duties; this record states point 3° only. The original keeps its text and history.","Not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: point 3° of art. IV.3-7, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. IV.3-7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b19a4df1-f63d-472e-9110-060c55cfdaa8

- inputSha256: `451809e4a95dfe67bd99a485be81ba7df6df1a798b0460c7d33cedd0daae7407`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-637233e14ba8cc05032b3eb9 (context), wellbeing-at-work-code-2017/p-39f217fa064c235d8866e495 (cited), wellbeing-at-work-code-2017/p-cc07b1aa3c3ff5bdbab54d35 (context), wellbeing-at-work-code-2017/p-b84d02040f40b16653c25047 (context), wellbeing-at-work-code-2017/p-06fad1d9b98f1f8943e2126a (cited), wellbeing-at-work-code-2017/p-ed3a2f92096baed1c8e8220e (cited), wellbeing-at-work-code-2017/p-cdebd53359d222a75ba26592 (cited), wellbeing-at-work-code-2017/p-e0eacc30db1928a470258405 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b19a4df1-f63d-472e-9110-060c55cfdaa8","kind":"financial","title":"Employer owes its external prevention service a yearly flat-rate minimum contribution per worker by tariff group (base amounts EUR 41.50 to 112.00; EUR 35.50 to 95.00 for employers with at most five workers on 30 November of the previous year, linked to the consumer price index at base pivot index 101.02 and adjusted to the pivot index each 1 January), per full Dimona year or one twelfth per month with at least one registered day; not owed if the service, after the employer's written notice of default, manifestly stays in default of the art. II.3-16 services (Code arts. II.3-15, II.3-20, II.3-21)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"De werkgever is jaarlijks aan de externe dienst een forfaitaire minimumbijdrage per werknemer verschuldigd waarvan het bedrag wordt bepaald door de tariefgroep waartoe de werkgever behoort op grond van zijn hoofdactiviteit, zoals bepaald in bijlage II.3-1."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"41,50 euro in tariefgroep 1;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"112,00 euro in tariefgroep 5."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"bedraagt de forfaitaire minimumbijdrage voor werkgevers die maximum vijf werknemers tewerkstellen op 30 november van het jaar voorafgaand aan het jaar waarin de bijdrage is verschuldigd :"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"35,50 euro in tariefgroep 1;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"95,00 euro in tariefgroep 5."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"De werkgever is de forfaitaire minimumbijdrage verschuldigd voor een werknemer die gedurende een volledig kalenderjaar bij hem is geregistreerd via Dimona"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"is deze werkgever een twaalfde van de forfaitaire minimumbijdrage verschuldigd per kalendermaand waarin de werknemer ten minste"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"Indien er voor deze werknemer een individuele prestatie wordt geleverd, is de forfaitaire minimumbijdrage in haar geheel verschuldigd."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-06fad1d9b98f1f8943e2126a","quote":"De forfaitaire minimumbijdragen worden gekoppeld aan het indexcijfer van de consumptieprijzen"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"60,50 euro in tariefgroep 2;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"75,50 euro in tariefgroep 3;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"95,50 euro in tariefgroep 4;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"51,50 euro in tariefgroep 2;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"64,00 euro in tariefgroep 3;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"81,00 euro in tariefgroep 4;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"of, bij ontstentenis hiervan, is ingeschreven in een document of register dat op een vergelijkbare wijze het personeelsbestand weergeeft."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39f217fa064c235d8866e495","quote":"dag bij hem is geregistreerd."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ed3a2f92096baed1c8e8220e","quote":"De basisspilindex bedraagt 101,02."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ed3a2f92096baed1c8e8220e","quote":"De bedragen in deze afdeling worden elk jaar op 1 januari aangepast aan de spilindex."},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cdebd53359d222a75ba26592","quote":"De werkgever stelt de externe dienst schriftelijk in gebreke indien deze dienst de prestaties bedoeld in artikel II.3-16 niet heeft uitgevoerd."},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cdebd53359d222a75ba26592","quote":"Indien de externe dienst kennelijk in gebreke blijft om zijn prestaties alsnog uit te voeren, is de werkgever de forfaitaire minimumbijdrage bedoeld in artikel II.3-15 niet verschuldigd."},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cdebd53359d222a75ba26592","quote":"Een afschrift van de ingebrekestelling wordt voorgelegd aan het adviescomit"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cdebd53359d222a75ba26592","quote":"<KB 2024-05-12/20, art. 56, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Every employer that has a contract with an external service for prevention and protection at work.","evidenceIds":["e1"]},"action":{"text":"Pays the external service each year a flat-rate minimum contribution per worker, whose amount depends on the tariff group of its main activity (annex II.3-1).","evidenceIds":["e1"]},"conditions":[{"text":"The full contribution is owed for a worker registered via Dimona (or an equivalent staff register) for a whole calendar year; otherwise one twelfth per calendar month with at least one registered day, but the full amount if an individual service is provided for that worker.","evidenceIds":["e7","e8","e9","e17","e18"]}],"exceptions":[{"text":"The employer gives the external service written notice of default if it has not performed the services of art. II.3-16; if the external service manifestly remains in default of performing them, the employer does not owe the flat-rate minimum contribution of art. II.3-15. A copy of the notice of default is submitted to the advisory committee of art. II.3-22, as the external service's quality system provides (art. II.3-21).","evidenceIds":["e21","e22","e23"]}],"quantities":[{"text":"Base amounts printed in the text: EUR 41.50 (tariff group 1) up to EUR 112.00 (group 5); the intermediate groups are EUR 60.50, 75.50 and 95.50.","evidenceIds":["e2","e3","e11","e12","e13"]},{"text":"Reduced base amounts for employers with at most five workers on 30 November of the previous year: EUR 35.50 (group 1) up to EUR 95.00 (group 5); intermediate 51.50, 64.00 and 81.00.","evidenceIds":["e4","e5","e6","e14","e15","e16"]},{"text":"The amounts are linked to the consumer price index (art. II.3-20); the base pivot index is 101.02 and the amounts of this section are adjusted to the pivot index each 1 January. The amounts above are therefore base amounts, not the amounts owed in a given year.","evidenceIds":["e10","e19","e20"]}],"limitations":["Research package rq-58c4aac587652241f28bc1cf26420a7e (wellbeing-at-work-code-2017). Passages: p-39f217fa064c235d8866e495 (Art. II.3-15). Context passages outside the packages: p-06fad1d9b98f1f8943e2126a (Art. II.3-20), p-ed3a2f92096baed1c8e8220e (rest of art. II.3-20, labelled 'Art. 4' by the mechanical index because the text cites art. 4 of the Act of 1 March 1977), p-cdebd53359d222a75ba26592 (Art. II.3-21).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The amounts are the unindexed base amounts printed in the Code; art. II.3-20 links them to the consumer price index, and the amounts payable in 2026 were not computed or verified. The tariff group of construction activities in annex II.3-1 was not read (annex not searched successfully in the extraction).","Relevance to Flie: the per-month rule could be shown as an informative estimate from engagement dates for the office; Flie does not compute invoices of the external service and Dimona is not filed by Flie.","LR5 improvement 2026-12-10: after two independent reviews, added the exception of art. II.3-21 (no contribution while the external service, after written notice of default, manifestly stays in default of the art. II.3-16 services) and stated in the title and quantities that the printed amounts are base amounts at base pivot index 101.02, adjusted to the pivot index each 1 January (art. II.3-20), not the amounts owed; the current indexed amounts are not stated in the archive and were not computed.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e24","e25"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. II.3-21, Art. II.3-15, Art. II.3-20, Art. 4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02

- inputSha256: `c522cee147e6d132480a680a4fcc9245f0cb2ab307c04a1780cb4bd60218bc93`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8d639bccfb1cee05a7823a72 (cited), wellbeing-at-work-code-2017/p-afafa6cbbc22e933a9517959 (cited), wellbeing-at-work-code-2017/p-bcac5af17f6e4d21acf4396b (context), wellbeing-at-work-code-2017/p-b3173ce04eeb6838da805847 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02","kind":"obligation","title":"During the consultation and appeal procedures, the employer tries to move a worker whose health-assessment form records such recommendations to another post or activity as soon as possible and must justify any impossibility to the medical inspector; a worker who appeals suffers no loss of pay until the final decision (Code art. I.4-68)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-afafa6cbbc22e933a9517959","quote":"De werkgever tracht, overeenkomstig de aanbevelingen van de [1 preventieadviseur-arbeidsarts]1, zo snel mogelijk elke werknemer"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-afafa6cbbc22e933a9517959","quote":"te werk te stellen op een andere werkpost of aan een andere activiteit waarvan hij de tewerkstellingsvoorwaarden bepaalt."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-afafa6cbbc22e933a9517959","quote":"sociaal inspecteur van de algemene directie TWW kunnen verantwoorden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-afafa6cbbc22e933a9517959","quote":"De werknemer die in beroep gaat, mag, tot de dag van de definitieve beslissing, geen enkele vorm van loonverlies lijden."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-afafa6cbbc22e933a9517959","quote":"is de definitieve arbeidsongeschiktheid niet bewezen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-afafa6cbbc22e933a9517959","quote":"voor wie op het formulier voor de gezondheidsbeoordeling aanbevelingen in die zin zijn aangetekend"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-afafa6cbbc22e933a9517959","quote":"Tijdens die periode neemt hij elk werk aan dat naar het oordeel van de"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8d639bccfb1cee05a7823a72","quote":"Afdeling 6. - Tussentijdse tewerkstelling tijdens de overleg- en beroepsprocedures"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-afafa6cbbc22e933a9517959","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Try, following the physician's recommendations, to employ the worker as soon as possible at another post or activity whose conditions the physician sets; be able to justify to the medical social inspector any impossibility to offer one.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The rule sits in the section on interim employment during the consultation and appeal procedures and applies to a worker for whom recommendations to that effect are recorded on the health-assessment form.","evidenceIds":["e8","e6"]},{"text":"A worker who appeals may suffer no form of wage loss until the day of the final decision and during that period accepts any work the occupational physician deems suitable for his health; until then definitive incapacity is not proven.","evidenceIds":["e4","e7","e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The appeal procedure (art. I.4-80 ff.) was not read. Art. I.4-67 (passage p-8d639bccfb1cee05a7823a72, read as context) provides that the appeal suspends the physician's decision, except for the medical examination of a worker in a safety function, a function with heightened vigilance or an activity with exposure to ionising radiation, or of a pregnant or breastfeeding worker on a post assessed as a specific-risk activity; this is not claimed here. Relevance to Flie: payroll export should not reduce pay during an appeal; Flie has no basis to compute this itself.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: stated the interim-employment context and the health-assessment-form scope of § 1 (e6, e8), quoted the worker's duty to accept suitable work in § 2 (e7), and noted the art. I.4-67 limits on the suspensive effect of the appeal."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e9","e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-68, Art. I.4-67. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa

- inputSha256: `8279c7e569ab8184314040cd147e9260498486fcb6817619b770cdcb9130e312`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0e12552061c601bb9ce167ed (context), wellbeing-at-work-code-2017/p-3d60d2d9bd035017904681f4 (cited), wellbeing-at-work-code-2017/p-326a95144945babc1fb4d3fa (cited), wellbeing-at-work-code-2017/p-0c107c1f71e1ccd68ad25317 (context), wellbeing-at-work-code-2017/p-d695d723f611a7a35a610896 (cited), wellbeing-at-work-code-2017/p-f3a0737f90dc168cbe7e7a5f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa","kind":"obligation","title":"Workers hired for, or moved for the first time into, a safety function, heightened-vigilance function or specific-risk activity need a prior health assessment, decided before they actually start (possibly as the last recruitment step before the contract), and a periodic assessment after 12 months (Code arts. I.4-25 and I.4-26)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"De werkgever onderwerpt de volgende werknemers aan een voorafgaande gezondheidsbeoordeling :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"de werknemers die in dienst worden genomen om te worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"waarin zij voorheen niet waren tewerkgesteld"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"De bepaling van het eerste lid, 2"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"vooraleer de werknemer effectief tewerkgesteld wordt in de desbetreffende functie of aan de desbetreffende activiteit;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"voor zover deze gezondheidsbeoordeling de laatste stap is in de procedure van werving en selectie"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"worden in elk geval na 12 maanden aan een periodieke gezondheidsbeoordeling onderworpen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"is niet van toepassing indien de wijziging van functie het gevolg is van de toepassing van de bepalingen van hoofdstuk VI van deze titel."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"Vervolgens geldt de vastgelegde frequentie in functie van het risico zoals bedoeld in bijlage I.4-5."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"mag de in artikel I.4-25 bedoelde kandidaten en werknemers vrijstellen van alle of een deel van de handelingen die deel uitmaken van de voorafgaande gezondheidsbeoordeling indien zij deze onlangs hebben ondergaan, mits :"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"hij in kennis wordt gesteld van het resultaat van deze handelingen;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"de tijdspanne die verstreken is sinds de uitvoering van die handelingen niet groter is dan het tijdsverloop tussen de periodieke gezondheidsbeoordelingen die worden voorzien voor de werknemers die een gelijkaardige werkpost bezetten of een gelijkaardige activiteit met welbepaald risico uitoefenen en onderworpen zijn aan het gezondheidstoezicht."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3d60d2d9bd035017904681f4","quote":"<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-326a95144945babc1fb4d3fa","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d695d723f611a7a35a610896","quote":"<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Subject to a prior health assessment the workers hired to work in a safety function, a heightened-vigilance function or an activity with a specific risk, and workers already employed who are assigned to such a function or activity for the first time.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"The internal-transfer rule does not apply where the change of function results from the chapter VI rules on the physician's decisions.","evidenceIds":["e4","e9"]},{"text":"The occupational physician may exempt the candidates and workers of art. I.4-25 from all or part of the acts of the prior assessment that they recently underwent, provided he is informed of their results and the time since they were performed does not exceed the interval between periodic assessments for workers in a similar post or similar specific-risk activity (art. I.4-28). The exemption is the physician's decision; Flie should record the outcome, not infer an exemption.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"The physician decides and informs worker and employer before the worker actually starts in the function (or before the change of function takes effect); the assessment may precede the contract when it is the last step of recruitment and the contract is concluded subject to the decision.","evidenceIds":["e5","e6"]},{"text":"Workers who had a prior assessment get a periodic assessment after 12 months in any case, then at the frequency of annex I.4-5; § 2 from the royal decree of 14 May 2019, in force 21 June 2019.","evidenceIds":["e7","e8","e10"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Which functions are safety or vigilance functions or specific-risk activities follows the employer's risk analysis and Code definitions not read here. The content of the assessment (art. I.4-27) is medical and was not proposed. Flie could hold the due date and the physician's outcome, not medical data.","LR5 improvement 2026-12-10: the art. I.4-28 exemption by the occupational physician (recent prior-assessment acts, results known, within the periodic interval for similar posts) was added as an exception with evidence e11-e13.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-25, Art. I.4-26, Art. I.4-28. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895

- inputSha256: `0cf5f8278411198985f0eee2574cada50902b7e701ce18fb1a0cd2a0d8bd97c6`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-46c0052a3dd4d3e67ad3d1b2 (context), wellbeing-at-work-code-2017/p-32946baade452e2bca4537df (cited), wellbeing-at-work-code-2017/p-c198baaab7a8d2f41c387fd3 (cited), wellbeing-at-work-code-2017/p-a198063b42da57dc35ba171e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895","kind":"deadline","title":"Workers in a safety function, heightened-vigilance function or specific-risk activity must undergo a return-to-work examination after at least four consecutive weeks' absence for illness, accident or childbirth, at the earliest on the day of return and at the latest on the tenth working day after (Code arts. I.4-34 and I.4-35)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"worden de werknemers tewerkgesteld aan een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico verplicht aan een onderzoek bij werkhervatting onderworpen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c198baaab7a8d2f41c387fd3","quote":"na te gaan of de werknemer nog steeds geschikt is voor de werkpost die hij voordien bezette"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"Na minstens vier opeenvolgende weken afwezigheid wegens om het even welke ziekte, aandoening of ongeval of wegens bevalling"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"kan het onderzoek bij werkhervatting plaatsvinden na een afwezigheid van kortere duur."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"Dit onderzoek gebeurt ten vroegste op de dag waarop het werk of de dienst wordt hernomen en ten laatste op de tiende werkdag daarna."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"het nodig oordeelt wegens de aard van de ziekte, de aandoening of het ongeval"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c198baaab7a8d2f41c387fd3","quote":"<Ingevoegd bij KB 2025-12-17/05, art. 3, 032; Inwerkingtreding : 01-01-2026>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32946baade452e2bca4537df","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer of a worker in a safety, vigilance or specific-risk function returning after absence.","evidenceIds":["e1"]},"action":{"text":"Have the worker undergo a return-to-work examination, which checks that he is still fit for his former workstation or activity and, if not, leads to adapted measures.","evidenceIds":["e2"]},"conditions":[{"text":"After at least four consecutive weeks of absence because of any illness, ailment or accident or childbirth; it may occur after shorter absence at the worker's request or when the physician deems it necessary because of the nature of the illness, ailment or accident.","evidenceIds":["e3","e4","e6"]}],"timing":[{"text":"At the earliest on the day work resumes and at the latest on the tenth working day after.","evidenceIds":["e5"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. I.4-34 (passage p-32946baade452e2bca4537df) was read as context outside the package. The heading after art. I.4-35 opens a new section 3/1 on preventing drop-out (art. I.4-36), inserted by the royal decree of 17 December 2025 with effect from 1 January 2026; it does not change arts. I.4-34 and I.4-35, whose only footnote is the royal decree of 14 May 2019. Relevance to Flie: absence records can flag the return-to-work exam window for the office.","LR5 improvement 2026-12-10: the qualifier 'because of the nature of the illness, ailment or accident' for the physician's shorter-absence case was restored (e6). Art. I.4-34 is worded passively ('worden ... verplicht aan een onderzoek bij werkhervatting onderworpen'); naming the employer as actor is a reading of the employer's role in health surveillance, not a quoted duty.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-35, Art. I.4-34. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f1119b6b-4a30-4a2b-8e88-6d476484df42

- inputSha256: `25d21e3725d0bd07023e2a04e424f07c0c69fc9f253e9949de047835f5fa71b7`
- dependencyDigests: `{"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d": "15fc35d7c9357be0ced3e87e6976403826e7dc6c7105adb4c79a4fb7a4f49629"}`
- passages: wellbeing-at-work-code-2017/p-0cc428d46f5d5b6b68f55d2c (context), wellbeing-at-work-code-2017/p-9b4654d1be7d731c6e4b65c6 (cited), wellbeing-at-work-code-2017/p-5b675885483b339dec519e21 (cited), wellbeing-at-work-code-2017/p-2baf0f771f56030dcdc825f1 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), wellbeing-at-work-code-2017/p-3067a632b80098a1ba8021d0 (context), wellbeing-at-work-code-2017/p-35d7c8bc2703d7cb0b12bcc9 (cited), wellbeing-at-work-code-2017/p-ef86947d74fde23782eb21a6 (context), wellbeing-at-work-code-2017/p-8c9ed949bab88deffd214006 (context), wellbeing-at-work-code-2017/p-75a904cafe8e8d0d928d838d (cited), wellbeing-at-work-code-2017/p-7a1b3ab0f14bc80c377c9fcc (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1119b6b-4a30-4a2b-8e88-6d476484df42","kind":"threshold","title":"Toilets are separate for men and women, close to workstations and freely accessible, with at least one WC per 15 men and per 15 women working at the same time (urinals may replace men's WCs if there is at least one WC per 25 men) and one washbasin per four WCs or urinals (Code arts. III.1-56, III.1-57); not on temporary or mobile construction sites, and an employer's own dwelling facilities (at most five workers, other conditions) or facilities shared by several employers in one building may serve instead (arts. III.1-1, III.1-46)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9b4654d1be7d731c6e4b65c6","quote":"De toiletten zijn volledig gescheiden voor mannen en vrouwen, en bevinden zich dicht bij hun werkpost, de rustlokalen, de kleedkamers en de douches."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9b4654d1be7d731c6e4b65c6","quote":"De werknemers moeten zich vrij naar de toiletten kunnen begeven."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5b675885483b339dec519e21","quote":"Het aantal individuele wc's bedraagt tenminste 1 per 15 mannelijke werknemers die gelijktijdig worden tewerkgesteld en ten minste 1 per 15 vrouwelijke werknemers die gelijktijdig worden tewerkgesteld."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5b675885483b339dec519e21","quote":"op voorwaarde dat het aantal individuele wc's ten minste 1 bedraagt per 25 mannelijke werknemers die gelijktijdig worden tewerkgesteld."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5b675885483b339dec519e21","quote":"Per vier wc's of urinoirs is er"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-35d7c8bc2703d7cb0b12bcc9","quote":"sanitaire installaties, inzonderheid kleedkamers, wastafels, douches en toiletten;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"De sociale voorzieningen die deel uitmaken van de woning van de werkgever, mogen de sociale voorzieningen bedoeld in artikel III.1-39 vervangen onder de volgende voorwaarden:"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"het aantal werknemers dat van deze voorzieningen gebruik moet maken is niet groter dan vijf;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"er is geen specifiek risico op bevuiling, intoxicatie of besmetting vastgesteld;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"deze woning omvat de arbeidsplaats zelf of ligt er onmiddellijk naast;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"deze voorzieningen worden daadwerkelijk ter beschikking gesteld van de werknemers;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"de bevoegde preventieadviseur heeft hierover een gunstig advies verstrekt en de werkgever geeft hem tijdens de werkuren toegang tot deze voorzieningen;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"de werkgever geeft aan de met het toezicht belaste ambtenaar tijdens de werkuren toegang tot deze voorzieningen."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"Indien er meerdere werkgevers eenzelfde onroerend goed gebruiken, mogen de sociale voorzieningen gemeenschappelijk voor al deze werkgevers ingericht worden."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-75a904cafe8e8d0d928d838d","quote":"In dat geval bevinden deze sociale voorzieningen zich in een gemeenschappelijk lokaal en werken de werkgevers samen voor de bepaling van de regels betreffende de ligging, de uitrusting, het onderhoud en het gebruik van deze voorzieningen."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer, for workplaces in the buildings of the undertaking and any other place on its grounds to which workers have access for their work (the scope of Title III.1, which contains arts. III.1-56 and III.1-57).","evidenceIds":["e1","e6"]},"action":{"text":"Provides toilets fully separated for men and women, close to workstations, rest rooms, changing rooms and showers, and lets workers go to the toilet freely.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies to workplaces in the buildings of the undertaking or establishment and on its grounds; Book III title 1 does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°).","evidenceIds":["e6","e7","e8"]}],"exceptions":[{"text":"Employer's dwelling: the social facilities that are part of the employer's own dwelling may replace the art. III.1-39 facilities (which include toilets) only if all of these conditions are met: no more than five workers must use them; no specific risk of soiling, intoxication or contamination has been found; the dwelling contains the workplace or is immediately next to it; the facilities are actually made available to the workers; the competent prevention adviser has given a favourable opinion and has access during working hours; and the inspector has access during working hours (art. III.1-46 § 1).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"Shared building: where several employers use the same building, the social facilities may be set up in common for all of them, in a common room, with the employers cooperating on the rules for location, equipment, maintenance and use (art. III.1-46 § 2). The text does not state how the per-15 and per-25 counts are then calculated; that remains unknown.","evidenceIds":["e17","e18"]}],"quantities":[{"text":"At least 1 individual WC per 15 male and 1 per 15 female workers employed at the same time; urinals may replace men's WCs provided there is at least 1 WC per 25 men.","evidenceIds":["e3","e4"]},{"text":"One washbasin per four WCs or urinals ('Per vier wc's of urinoirs is er één wastafel'; 'één' garbled).","evidenceIds":["e5"]}],"limitations":["Research package rq-40cf16d4c938472d9d468224811e685b (wellbeing-at-work-code-2017). Passages: p-9b4654d1be7d731c6e4b65c6 (Art. III.1-56), p-5b675885483b339dec519e21 (Art. III.1-57).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none for sites (construction-site toilets follow the royal decree of 25 January 2001, annex III). The free-access rule supports not tracking toilet breaks in time records.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: added the site-scope condition from art. III.1-1 (title 1 does not apply to temporary or mobile construction sites, p-aa0e03bae59da47b0a11d80b) and the exceptions of art. III.1-46 § 1 (employer's dwelling, six cumulative conditions including at most five workers) and § 2 (facilities shared by several employers in one building, p-75a904cafe8e8d0d928d838d), with art. III.1-39 (p-35d7c8bc2703d7cb0b12bcc9) showing toilets are among the replaced facilities. Art. III.1-49, second paragraph (washbasins may be placed in the toilets with the Committee's agreement) concerns location, not the counted figures, and was not added."],"relationships":[{"type":"DEPENDS_ON","target":"lk-b2553af0-3f68-4794-866f-93dfe1c73d4d","evidenceIds":["e6","e7","e8"],"note":"Arts. III.1-56 and III.1-57 apply only within the scope of Title III.1 set by art. III.1-1, which excludes temporary or mobile construction sites."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e19"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. III.1-56, Art. III.1-57, Art. III.1-1, Art. III.1-39, Art. III.1-46."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f329de0c-158e-4dcb-a9f9-54d317772965

- inputSha256: `c9887593b9f1aa42ce3ef97555d8f678f88a937d7549c62cb74065effd8f59d2`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5256ed95a5ec06153b572a60 (context), wellbeing-at-work-code-2017/p-404d345fd16acbe23eedcf45 (cited), wellbeing-at-work-code-2017/p-611c88be207cac9a57b46af5 (cited), wellbeing-at-work-code-2017/p-20166f412ccd609056b9f018 (cited), wellbeing-at-work-code-2017/p-32c2dba80223dc266dc93fe2 (cited), wellbeing-at-work-code-2017/p-72261d06cdbbe09cb7d225ac (cited), wellbeing-at-work-code-2017/p-0ebe801779c198d9c04c60df (cited), wellbeing-at-work-code-2017/p-524c59adb6dade4e373aa1a5 (cited), wellbeing-at-work-code-2017/p-18efc33d23202cd45e56069e (context), wellbeing-at-work-code-2017/p-47f89d724756c785e371c575 (cited), wellbeing-at-work-code-2017/p-98ad44cceb625a6f97c53e9e (context), wellbeing-at-work-code-2017/p-ceb07e53b3162b87e6a60451 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f329de0c-158e-4dcb-a9f9-54d317772965","kind":"definition","title":"The occupational physician's health-assessment form states one of fixed outcomes: for a prior assessment, fit or unfit definitively or for a period; otherwise fit, a temporary or definitive ban on keeping the worker at the post (safety, vigilance or ionising-radiation functions) or a recommendation of adapted or other work (other examinations), or unable to work for medical reasons; for young workers and trainees, sufficiently fit or fit for a job on conditions the physician sets; with no indication of the diagnosis and with measures to reduce risk where the worker stays (Code arts. I.4-45 to I.4-51 and I.4-54)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-404d345fd16acbe23eedcf45","quote":"Dit hoofdstuk is van toepassing op de beslissingen van de [1 preventieadviseur-arbeidsarts]1 betreffende de beoordeling van de gezondheid in het kader van de preventieve medische onderzoeken bedoeld in artikel I.4-15"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32c2dba80223dc266dc93fe2","quote":"ofwel dat de werknemer in voldoende mate arbeidsgeschikt is;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32c2dba80223dc266dc93fe2","quote":"ofwel dat het definitief verboden is de werknemer op de bewuste werkpost of activiteit te houden."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72261d06cdbbe09cb7d225ac","quote":"ofwel dat het aangeraden is dat de werknemer definitief aangepast of ander werk uitvoert."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32c2dba80223dc266dc93fe2","quote":"ofwel dat de werknemer om medische redenen niet kan werken, en hem wordt aangeraden zijn behandelende arts te raadplegen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32c2dba80223dc266dc93fe2","quote":"Indien het gaat om een periodieke gezondheidsbeoordeling of een onderzoek bij werkhervatting van een werknemer die een veiligheidsfunctie of een functie met verhoogde waakzaamheid bekleedt"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72261d06cdbbe09cb7d225ac","quote":"Indien het om het even welk ander preventief medisch onderzoek betreft dan bedoeld in artikel I.4-47 en I.4-48"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0ebe801779c198d9c04c60df","quote":"ongeschikt is om haar activiteit voort te zetten voor een door hem bepaalde duur"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f89d724756c785e371c575","quote":"welke maatregelen moeten worden genomen om zo snel mogelijk de risicofactoren tot een minimum te beperken"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32c2dba80223dc266dc93fe2","quote":"<KB 2024-05-12/20, art. 24, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32c2dba80223dc266dc93fe2","quote":"ofwel dat het voor een periode die hij bepaalt verboden is de werknemer op de bewuste werkpost of activiteit te houden."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32c2dba80223dc266dc93fe2","quote":"In dat geval bepaalt hij op het formulier voor de gezondheidsbeoordeling de voorwaarden en modaliteiten waaraan het aangepast of ander werk moet beantwoorden;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72261d06cdbbe09cb7d225ac","quote":"<KB 2024-05-12/20, art. 25, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-20166f412ccd609056b9f018","quote":"dat de kandidaat of de werknemer ofwel voldoende arbeidsgeschikt is, ofwel definitief of voor een periode die hij bepaalt ongeschikt is."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-20166f412ccd609056b9f018","quote":"motiveert elke verklaring tot arbeidsongeschiktheid die resulteert uit een voorafgaande gezondheidsbeoordeling."},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-524c59adb6dade4e373aa1a5","quote":"vermeldt de [1 preventieadviseur-arbeidsarts]1 op het formulier voor de gezondheidsbeoordeling ofwel dat de jongere of de stagiair voldoende geschikt is, ofwel dat de jongere of de stagiair geschikt is voor een betrekking waarvan hij de tewerkstellingsvoorwaarden bepaalt."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-611c88be207cac9a57b46af5","quote":"Het formulier voor de gezondheidsbeoordeling mag geen enkele aanwijzing over de diagnose bevatten, noch enige andere formulering die de eerbiediging van de persoonlijke levenssfeer in het gedrang zou kunnen brengen."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-611c88be207cac9a57b46af5","quote":"Elke beperking inzake de arbeidsgeschiktheid vermeld op het formulier voor de gezondheidsbeoordeling gaat vergezeld van preventieve maatregelen zoals bedoeld in artikel I.4-33."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32c2dba80223dc266dc93fe2","quote":"<KB 2024-05-12/20, art. 24, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72261d06cdbbe09cb7d225ac","quote":"<KB 2024-05-12/20, art. 25, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f89d724756c785e371c575","quote":"<KB 2024-05-12/20, art. 27, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-404d345fd16acbe23eedcf45","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The occupational physician (prevention adviser-occupational physician), for decisions on preventive medical examinations other than reintegration assessments.","evidenceIds":["e1"]},"action":{"text":"Record on the health-assessment form one outcome, including where relevant the conditions and modalities of adapted or other work.","evidenceIds":["e2","e3","e4","e5","e11","e12"]},"conditions":[{"text":"Bans apply to periodic or return-to-work assessments of workers in a safety function, heightened-vigilance function or ionising-radiation activity; for other examinations the outcomes are recommendations.","evidenceIds":["e6","e7"]},{"text":"For a pregnant or breastfeeding worker the form states whether she is fit (possibly under conditions or for a new activity), unfit for a period and to be removed, or unable to work for an unrelated condition.","evidenceIds":["e8"]},{"text":"Where the worker keeps his post, the form states measures to minimise the risk factors as soon as possible according to the risk analysis.","evidenceIds":["e9"]},{"text":"For a prior health assessment of a candidate or worker the form states either sufficiently fit, or unfit definitively or for a period the physician sets (art. I.4-47); the physician gives reasons for every finding of unfitness.","evidenceIds":["e14","e15"]},{"text":"For the medical examination of a young worker (art. X.3-12) or of a trainee under health surveillance (book X, title 4), the form states either that he is sufficiently fit or that he is fit for a job whose employment conditions the physician sets (art. I.4-51).","evidenceIds":["e16"]},{"text":"The form must not contain any indication of the diagnosis or any other wording that could compromise respect for privacy, and every restriction of fitness stated on it comes with preventive measures under art. I.4-33 (art. I.4-46).","evidenceIds":["e17","e18"]}],"timing":[{"text":"Arts. I.4-48 and I.4-49 as replaced by the royal decree of 12 May 2024, in force 20 June 2024.","evidenceIds":["e10","e13"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. I.4-47 (prior assessment outcomes, including unfit definitively or for a period) was read in a second reading and added as a condition, and art. I.4-51 (young workers and trainees) and art. I.4-46 (no diagnosis on the form; restrictions with preventive measures) were added in the LR5 improvement; the title now lists all these outcomes. Relevance to Flie: if the company records the outcome category and validity dates (not the medical grounds), these are the categories; art. I.4-46 keeps the diagnosis off the form, so Flie must not ask for it; whether such recording is proportionate is a privacy decision for the owner.","LR5 improvement 2026-12-10: the title presented a closed set of outcomes but omitted the prior-assessment 'unfit' outcome of art. I.4-47 and the young-worker and trainee outcomes of art. I.4-51; both are now in the title, art. I.4-51 is a condition (e16) and art. I.4-46 (no diagnosis on the form; each fitness restriction with art. I.4-33 measures) is a condition (e17-e18).","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e19","e20","e21","e22","e23"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. I.4-48, Art. I.4-49, Art. I.4-54, Art. I.4-45, Art. I.4-50, Art. I.4-47, Art. I.4-51, Art. I.4-46. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-a201ff99408246dee5b063e1 (context by lk-1837e2dd-49a1-4c13-b28a-555ac25d9555, lk-1fc2cee0-c114-444d-9aed-bf836178dd1c)

```text
Art. I.4-10.[2 De werkgever verzoekt de preventieadviseur-arbeidsarts om een voorafgaande gezondheidsbeoordeling, een onderzoek bij werkhervatting, een voortgezet gezondheidstoezicht, een uitbreiding van het gezondheidstoezicht, of een onderzoek in het kader van de moederschapsbescherming uit te voeren bij de kandidaat of werknemer, en vermeldt de functie of activiteit waarvoor deze gezondheidsbeoordeling vereist is.]2
De werkgever legt, in overleg met het departement of de afdeling belast met het medisch toezicht, de datum vast waarop de werknemer het preventief medisch onderzoek zal moeten ondergaan. Hij deelt deze datum mee aan de werknemer evenals om welk soort onderzoek het gaat.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 16, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-75f6dabfc8467678c2641bb4 (cited by lk-1837e2dd-49a1-4c13-b28a-555ac25d9555)

```text
Art. I.4-11.� 1. De werknemer die in het kader van een periodieke gezondheidsbeoordeling, een onderzoek bij werkhervatting, een voortgezet gezondheidstoezicht, een uitbreiding van het gezondheidstoezicht of een onderzoek in het kader van de moederschapsbescherming wordt opgeroepen om te verschijnen voor de afdeling of het departement belast met het medisch toezicht, wordt tijdens de werkuren onderworpen aan de medische onderzoeken, de inentingen en de tuberculinetests, evenals aan de geneeskundige verstrekkingen bedoeld in artikel I.4-14, � 1, tweede lid. De hieraan bestede tijd wordt als arbeidstijd bezoldigd en de verplaatsingskosten zijn ten laste van de werkgever.
Elke oproeping bedoeld in het eerste lid om te verschijnen voor de afdeling of het departement belast met het medisch toezicht, hetzij buiten zijn werkuren, hetzij tijdens de schorsing van de uitvoering van de arbeidsovereenkomst, hetzij in de loop van de periode van vrijstelling van arbeid, is absoluut nietig en heeft de absolute nietigheid van de beslissing van de [1 preventieadviseur-arbeidsarts]1 tot gevolg.
� 2. De Minister kan voor bepaalde categorie�n van werkgevers afwijken van de verbodsbepaling betreffende de werkuren vermeld in � 1, tweede lid op grond van de aard van het uitgevoerde werk of indien objectieve en technische redenen de toepassing van voormelde bepaling onmogelijk maken, na hiertoe voorafgaand het advies van het bevoegde paritair comit� te hebben ingewonnen.
� 3. De preventieve handelingen die door de [1 preventieadviseur-arbeidsartsen]1 krachtens de bepalingen van deze titel worden verricht, en de geneeskundige verstrekkingen, bedoeld in artikel I.4-14, � 1, tweede lid, mogen voor de werknemers geen enkele uitgave meebrengen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-02543eec17c52c624f03a9f6 (context by lk-1837e2dd-49a1-4c13-b28a-555ac25d9555)

```text
Art. I.4-12.De werknemers die zich onttrekken aan de preventieve medische onderzoeken waaraan zij zich krachtens de bepalingen van deze titel moeten onderwerpen, alsook de werknemers die aan de verplichte inentingen of tuberculinetests zijn onderworpen maar niet beschikken over een geldig bewijs of over een geldige kaart, [1 zoals bedoeld in artikel VII.1-63]1, mogen door de werkgevers niet aan het werk worden gesteld of gehouden.
----------
(1)<KB 2024-05-12/20, art. 17, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-4a90c90f8f573fecc04505a9 (context by lk-1fc2cee0-c114-444d-9aed-bf836178dd1c)

```text
Art. I.4-8. De in artikel I.4-5, � 1 bedoelde lijsten kunnen te allen tijde ter plaatse bij de interne dienst geraadpleegd worden door het Comit�. De met het toezicht belaste ambtenaren kunnen eisen dat hun de nodige afschriften of uittreksels voor de uitvoering van hun opdracht worden overhandigd.
De werkgever bewaart deze lijsten gedurende ten minste vijf jaar vanaf de datum waarop deze lijsten werden opgesteld en zij mogen zowel op papier als op elektronische gegevensdrager worden bewaard.
```

### wellbeing-at-work-code-2017 p-8c59a69275ce0872c76d984c (cited by lk-1fc2cee0-c114-444d-9aed-bf836178dd1c)

```text
Art. I.4-9.De werkgever brengt de werknemers die aan het gezondheidstoezicht onderworpen worden vooraf op de hoogte van het doel en de aard van de preventieve medische onderzoeken, inentingen en tuberculinetests die zij moeten ondergaan, alsook van de procedure die zij moeten volgen om deze te ondergaan.
[1 De werkgever herinnert alle werknemers, al dan niet onderworpen aan het gezondheidstoezicht, jaarlijks aan de mogelijkheid om een spontane raadpleging te vragen overeenkomstig artikel I.4-37.]1
----------
(1)<KB 2019-05-14/07, art. 5, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-a198063b42da57dc35ba171e (context by lk-1fc2cee0-c114-444d-9aed-bf836178dd1c, lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895)

```text
Art. I.4-36.[1 � 1. De werknemer die dreigt arbeidsongeschikt te worden door gezondheidsproblemen, kan aan de werkgever vragen om na te gaan of een aanpassing van zijn werkpost en/of aangepast of ander werk mogelijk zijn.
� 2. De werkgever kan hierover indien nodig het advies vragen van de preventieadviseur-arbeidsarts, de preventieadviseur-ergonoom, de preventieadviseur psychosociale aspecten, de preventieadviseur arbeidsveiligheid of de preventieadviseur arbeidshygiene.
� 3. De werkgever informeert de werknemer zo snel mogelijk over het gevolg dat hij aan deze vraag geeft, of over het feit dat hij niet kan ingaan op deze vraag.]1
----------
(1)<KB 2025-12-17/05, art. 4, 032; Inwerkingtreding : 01-01-2026>
Afdeling 4. - Spontane raadpleging
```

### wellbeing-at-work-code-2017 p-ca548439e40a0db9f3f08cff (cited by lk-1fc2cee0-c114-444d-9aed-bf836178dd1c)

```text
Art. I.4-37.� 1. Elke werknemer, al dan niet onderworpen aan het gezondheidstoezicht, of met zijn akkoord de behandelende arts, kan rechtstreeks bij de [1 preventieadviseur-arbeidsarts]1 een spontane raadpleging vragen :
1� naar aanleiding van gezondheidsklachten waarvan hij of de behandelende arts meent dat deze arbeidsgerelateerd zijn, of;
2� indien hij van mening is dat alle of een deel van de maatregelen in het re-integratieplan bedoeld in artikel I.4-74, niet meer zijn aangepast aan zijn gezondheidstoestand.
� 2. Vanaf het ogenblik dat hij de aanvraag ontvangt, verwittigt de [1 preventieadviseur-arbeidsarts]1 de werkgever, tenzij de werknemer hiermee niet akkoord is, en voert binnen de tien werkdagen een gezondheidsbeoordeling van de werknemer uit. Deze gezondheidsbeoordeling wordt, in voorkomend geval, bekrachtigd door een beslissing van de [1 preventieadviseur-arbeidsarts]1 waaraan alle voorwaarden betreffende de uitvoering van het gezondheidstoezicht verbonden zijn.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 5. - Voortgezet gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-480bcb860c9eb67790537d3a (context by lk-1fc2cee0-c114-444d-9aed-bf836178dd1c)

```text
Art. I.4-38.� 1. De werkgever neemt de nodige maatregelen opdat de werknemers die blootgesteld werden aan chemische, fysische of biologische agentia, in de gevallen bedoeld bij deze codex, na het einde van de blootstelling kunnen blijven genieten van een toezicht op hun gezondheidstoestand.
� 2. Dit toezicht bevat alle gerichte functionele onderzoeken en tests die nodig zijn gelet op de gezondheidstoestand van de werknemer en de omstandigheden waaronder hij werd blootgesteld.
� 3. Indien de betrokken werknemer deel uitmaakt van het personeel van de onderneming waar hij werd blootgesteld, vallen de kosten van het voortgezet gezondheidstoezicht ten laste van de werkgever.
� 4. Indien de betrokken werknemer niet langer deel uitmaakt van het personeel van de onderneming waar hij werd blootgesteld, kan het voortgezet gezondheidstoezicht verzekerd worden door het Federaal agentschap voor beroepsrisico's onder de voorwaarden en volgens de nadere regels zoals bepaald bij de wetten betreffende de preventie van beroepsziekten en de vergoeding van de schade die uit die ziekten voortvloeit, geco�rdineerd op 3 juni 1970.
De werkgever meldt het bovengenoemde agentschap zonder verwijl welke werknemers recht hebben op een voortgezet gezondheidstoezicht.
� 5. Zo hij het nodig acht, kan de [1 arts]1 sociaal inspecteur van de algemene directie TWW het voortgezet gezondheidstoezicht opleggen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 6. - Uitbreiding van het gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-29fca285325490240506693a (context by lk-24fbefad-dee6-4203-82e0-eecab5da5a30, lk-2f99a4df-b856-4954-8aac-b624085c8ded, lk-9e78337b-42f6-4c9e-bc35-3fa64392cd8b)

```text
Art. IV.3-6. Mobiele arbeidsmiddelen met eigen aandrijving waarvan de verplaatsing risico's voor de werknemers kan opleveren, moeten aan de volgende voorwaarden voldoen:
a) uitgerust zijn met middelen om te vermijden dat zij door onbevoegden in werking kunnen worden gesteld;
b) uitgerust zijn met passende middelen ter beperking van de gevolgen van een eventuele botsing, ingeval verschillende, op rails rijdende arbeidsmiddelen tegelijkertijd worden verplaatst;
c) uitgerust zijn met een rem- en stopvoorziening; voor zover dit om veiligheidsredenen nodig is, moet een door gemakkelijk toegankelijke besturingsorganen of via automatische systemen in werking gestelde noodvoorziening worden aangebracht, waarmee bij het uitvallen van het hoofdsysteem het arbeidsmiddel kan worden afgeremd en tot stilstand kan worden gebracht;
d) uitgerust zijn met adequate hulpmiddelen die een toereikend zicht mogelijk maken wanneer het directe gezichtsveld van de bestuurder ontoereikend is om de veiligheid te waarborgen;
e) als zij 's nachts of op donkere plaatsen gebruikt moeten worden, moeten zij zijn voorzien van een verlichtingsinstallatie die aangepast is aan het uit te voeren werk, en aan de werknemers voldoende veiligheid bieden;
f) indien zij zelf of door hun aanhangers en/of ladingen brandrisico's opleveren waardoor werknemers in gevaar kunnen worden gebracht, moeten zij van passende brandbestrijdingsmiddelen zijn voorzien, tenzij de plaats van gebruik hiermee op voldoende korte afstand van het arbeidsmiddel is uitgerust;
g) wanneer zij op afstand worden bediend, moeten zij automatisch tot stilstand komen, wanneer zij het controlegebied verlaten;
h) wanneer zij op afstand worden bediend en onder normale gebruiksomstandigheden werknemers kunnen aan- of klemrijden, moeten zij zijn uitgerust met voorzieningen die bescherming tegen deze risico's bieden, tenzij er andere geschikte inrichtingen aanwezig zijn om het gevaar voor aanrijdingen te beperken.
HOOFDSTUK II. - Specifieke bepalingen betreffende het gebruik van mobiele arbeidsmiddelen
```

### wellbeing-at-work-code-2017 p-32b2b19009bb24d4edb37aae (cited by lk-24fbefad-dee6-4203-82e0-eecab5da5a30, lk-2f99a4df-b856-4954-8aac-b624085c8ded, lk-9e78337b-42f6-4c9e-bc35-3fa64392cd8b)

```text
Art. IV.3-7.De werkgever treft de nodige maatregelen opdat de mobiele arbeidsmiddelen worden gebruikt in overeenstemming met volgende specifieke bepalingen:
1� mobiele arbeidsmiddelen met eigen aandrijving mogen alleen worden bestuurd door werknemers die een adequate opleiding voor het veilig besturen van deze arbeidsmiddelen hebben gekregen;
2� wanneer een arbeidsmiddel zich binnen een werkzone beweegt, moeten adequate verkeersregels worden vastgesteld en nageleefd;
3� er moeten organisatorische maatregelen worden genomen om te vermijden dat zich werknemers te voet bevinden in de werkzone van arbeidsmiddelen met eigen aandrijving. Indien de aanwezigheid van blootgestelde werknemers te voet voor de goede uitvoering van de werkzaamheden vereist is, moeten passende maatregelen worden genomen om te voorkomen dat deze door de arbeidsmiddelen worden verwond;
4� het meerijden van werknemers op mechanisch voortbewogen mobiele arbeidsmiddelen is slechts toegestaan op speciaal daartoe ingerichte veilige plaatsen. Als tijdens de verplaatsing werkzaamheden moeten worden uitgevoerd, moet de snelheid zo nodig worden aangepast;
5� met een verbrandingsmotor uitgeruste mobiele arbeidsmiddelen mogen in de werkzones slechts worden gebruikt als er wordt gezorgd voor voldoende lucht die geen gevaar oplevert voor [1 het welzijn]1 van de werknemers.
----------
(1)<KB 2024-05-12/20, art. 103, 029; Inwerkingtreding : 20-06-2024>
TITEL 4. - Arbeidsmiddelen voor het hijsen of heffen van lasten
HOOFDSTUK I. - Specifieke minimumvoorschriften van toepassing op arbeidsmiddelen voor het hijsen of heffen van lasten
```

### wellbeing-at-work-code-2017 p-ad10a47392abdb9656cf827e (context by lk-24fbefad-dee6-4203-82e0-eecab5da5a30, lk-2f99a4df-b856-4954-8aac-b624085c8ded, lk-9e78337b-42f6-4c9e-bc35-3fa64392cd8b)

```text
Art. IV.4-1. Wanneer arbeidsmiddelen voor het hijsen of heffen van lasten vast worden opgesteld, moet er worden gezorgd voor hun stevigheid en stabiliteit tijdens het gebruik, met name rekening houdend met de te hijsen of te heffen lasten en de belastingen waaraan de ophangings- of bevestigingspunten aan de draagconstructies worden onderworpen.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-24fbefad-dee6-4203-82e0-eecab5da5a30, lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63, lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78, lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf, lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-9e78337b-42f6-4c9e-bc35-3fa64392cd8b, lk-b19a4df1-f63d-472e-9110-060c55cfdaa8, lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42, lk-f329de0c-158e-4dcb-a9f9-54d317772965)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-24fbefad-dee6-4203-82e0-eecab5da5a30, lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63, lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78, lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf, lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-9e78337b-42f6-4c9e-bc35-3fa64392cd8b, lk-b19a4df1-f63d-472e-9110-060c55cfdaa8, lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42, lk-f329de0c-158e-4dcb-a9f9-54d317772965)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-24fbefad-dee6-4203-82e0-eecab5da5a30, lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63, lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78, lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf, lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-9e78337b-42f6-4c9e-bc35-3fa64392cd8b, lk-b19a4df1-f63d-472e-9110-060c55cfdaa8, lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42, lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-bef61f793356aa137274f7af (context by lk-26180a6f-3f31-484e-b4f5-a7f9f05fb71b)

```text
Art. I.4-3.� 1. De werkgever neemt de nodige maatregelen opdat de werknemers die een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico uitoefenen, verplicht onder gezondheidstoezicht staan, en opdat de uitvoering van dit gezondheidstoezicht verloopt overeenkomstig de voorschriften van deze titel.
� 2. Het gezondheidstoezicht van werknemers is niet verplicht wanneer uit de resultaten van de risicoanalyse die uitgevoerd is in samenwerking met de [1 preventieadviseur-arbeidsarts]1 en die aan het voorafgaand advies van het Comit� werd voorgelegd, blijkt dat dit niet nodig is.
� 3. Over de betwistingen die kunnen voortvloeien uit de toepassing van de bepalingen bedoeld in � 1 en � 2 zal beslist worden door de [1 arts]1 sociaal inspecteur van de Algemene Directie TWW.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9ede12bc7b82b80db8e001f2 (cited by lk-26180a6f-3f31-484e-b4f5-a7f9f05fb71b)

```text
Art. I.4-4.� 1. [1 ...]1
� 2. De werkgever verwittigt de [2 preventieadviseur-arbeidsarts]2 :
1� wanneer een werknemer klaagt over ongemakken of tekenen van een aandoening vertoont die kunnen worden toegeschreven aan zijn arbeidsomstandigheden;
2� wanneer hij vaststelt dat de lichamelijke of geestelijke toestand van een werknemer de risico's verbonden aan de werkpost onmiskenbaar verhoogt.
De [2 preventieadviseur-arbeidsarts]2 beoordeelt onafhankelijk of deze werknemer aan een gezondheidsbeoordeling moet worden onderworpen en of maatregelen kunnen worden genomen met het oog op de aanpassing van de arbeidsomstandigheden.
� 3. De werkgever neemt de nodige maatregelen om de [2 preventieadviseur-arbeidsarts]2 in kennis te stellen van elke arbeidsongeschiktheid van vier weken of meer, vastgesteld voor een werknemer die al dan niet onderworpen is aan het verplicht gezondheidstoezicht.
----------
(1)<KB 2019-05-14/07, art. 3, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-b67d2651638e52f1dd8b7916 (context by lk-26180a6f-3f31-484e-b4f5-a7f9f05fb71b)

```text
Art. I.4-5.� 1. Op basis van de resultaten van de permanente risicoanalyse maakt de werkgever volgende lijsten op en houdt deze bij :
1� een lijst met de veiligheidsfuncties, functies met verhoogde waakzaamheid en activiteiten met welbepaald risico;
2� een naamlijst met de werknemers die verplicht aan het gezondheidstoezicht onderworpen zijn, met naast de naam van elke werknemer de aard van de effectief uitgeoefende veiligheidsfunctie, functie met verhoogde waakzaamheid of activiteit met welbepaald risico;
3� een naamlijst met de werknemers die onderworpen zijn aan de verplichte inentingen of tuberculinetests bedoeld in artikel VII.1-56;
4� [1 ...]1
Bovendien duidt hij voor elke activiteit met een welbepaald risico bedoeld in het eerste lid, 1�, de aard van de fysische, chemische of biologische agentia, of het soort fysieke of mentale werkbelasting, of het soort situaties waaraan de werknemer wordt blootgesteld die psychosociale risico's op het werk inhouden aan.
� 2. De in � 1, 2� en 3� bedoelde naamlijsten vermelden bovendien voor elke werknemer :
1� naam en voornaam;
2� geslacht;
3� geboortedatum;
4� datum van de laatste verplichte gezondheidsbeoordeling.
Deze lijsten worden naamlijsten van het gezondheidstoezicht genoemd en worden bij het jaaractieplan gevoegd.
----------
(1)<KB 2019-05-14/07, art. 4, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-b60f8dd16f17b835f1dc5aed (cited by lk-2bcdce7f-c32b-4774-95c6-97d4f4f6df28, lk-836508c8-f8e8-42be-8e75-9408f4a64cda, lk-8f77ec1d-2ab6-4df8-ae40-3845aa2baa86)

```text
4� het formulier voor de re-integratiebeoordeling wordt toegevoegd aan het gezondheidsdossier van de werknemer;]1
[2 5� mits toestemming van de werknemer, wordt het formulier voor de re-integratiebeoordeling gedeeld met de behandelend arts en met de adviserend arts.]2
----------
(1)<KB 2022-09-11/03, art. 9, 020; Inwerkingtreding : 01-10-2022>
(2)<KB 2025-12-17/05, art. 9, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-ffb802bf85cd77072b2a5626 (cited by lk-2bcdce7f-c32b-4774-95c6-97d4f4f6df28, lk-836508c8-f8e8-42be-8e75-9408f4a64cda, lk-8f77ec1d-2ab6-4df8-ae40-3845aa2baa86)

```text
Art. I.4-74.� 1. [2 De werkgever onderzoekt de concrete mogelijkheden voor aangepast of ander werk en/of voor aanpassingen aan de werkpost, waarbij hij zo goed mogelijk rekening houdt met de voorwaarden en modaliteiten bepaald door de preventieadviseur-arbeidsarts, met het collectief kader inzake re-integratie zoals bedoeld in artikel I.4-79, en in voorkomend geval met het recht op redelijke aanpassingen voor personen met een handicap, en maakt vervolgens in overleg met de werknemer, de preventieadviseur-arbeidsarts en, in voorkomend geval, andere personen die kunnen bijdragen tot het slagen van de re-integratie zoals bedoeld in artikel I.4-73, � 3, 3� en 4�, een re-integratieplan op dat aangepast is aan de gezondheidstoestand en de mogelijkheden van de werknemer]2 :
1� na ontvangst van de re-integratiebeoordeling, wanneer het gaat om een [2 beslissing A]2 zoals bedoeld in artikel I.4-73, � 4, [2 eerste lid,]2 a);
2� na het verstrijken van de termijn voor het instellen van beroep overeenkomstig artikel I.4-80, of na ontvangst van het resultaat van de beroepsprocedure waarin de beslissing van de [1 preventieadviseur-arbeidsarts]1 werd bevestigd, wanneer het gaat om een [2 beslissing B]2 zoals bedoeld in artikel I.4-73, [2 � 4, eerste lid, b)]2.
� 2. Het re-integratieplan bevat ��n of meerdere van de volgende maatregelen op een zo concreet en gedetailleerd mogelijke wijze :
a) een omschrijving van de redelijke aanpassingen van de werkpost [3 , inzonderheid een aanpassing van de machines en uitrusting en/of het voorzien van passende hulpmiddelen]3;
b) een omschrijving van het aangepast werk, inzonderheid [3 de aangepaste taken of de andere taakverdeling,]3 het volume van het werk en het uurrooster waaraan de werknemer kan worden tewerkgesteld, en in voorkomend geval, de progressiviteit van de maatregelen;
c) een omschrijving van het ander werk, inzonderheid de inhoud van het werk dat de werknemer kan uitvoeren, evenals het volume van het werk en het uurrooster waaraan de werknemer kan worden tewerkgesteld, en in voorkomend geval, de progressiviteit van de maatregelen;
d) [3 de aard van de voorgestelde opleiding en/of begeleiding met het oog op het verwerven van de competenties die moeten toelaten dat de werknemer een aangepast of ander werk kan uitvoeren, evenals de betrokken (interne of externe) actoren die zullen instaan voor deze opleiding en/of begeleiding;]3
e) de geldigheidsduur van het re-integratieplan.
In voorkomend geval bezorgt de [1 preventieadviseur-arbeidsarts]1 het re-integratieplan aan de adviserend [1 arts]1 die een beslissing neemt over de progressieve werkhervatting en de arbeidsongeschiktheid zoals bedoeld in artikel 100 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994. Het re-integratieplan maakt melding van deze beslissing. De werkgever past indien nodig het re-integratieplan aan.
� 3. [4 De werkgever bezorgt het re-integratieplan aan de werknemer en verschaft hem de nodige toelichting :
1� wanneer het gaat om een beslissing A zoals bedoeld in artikel I.4-73, � 4, eerste lid, a): binnen een termijn van maximum 63 kalenderdagen die aanvangt op de dag volgend op de dag waarop hij de re-integratiebeoordeling ontvangt;
2� wanneer het gaat om een beslissing B zoals bedoeld in artikel I.4-73, � 4, eerste lid, b): binnen een termijn van maximum zes maanden die aanvangt op de dag volgend op de dag waarop hij de re-integratiebeoordeling ontvangt.]4
� 4. [5 Een werkgever die, na het overleg en het onderzoek van de concrete mogelijkheden voor aangepast of ander werk en voor aanpassingen aan de werkpost bedoeld in � 1, geen re-integratieplan kan opmaken, stelt een gemotiveerd verslag op waarin hij toelicht waarom dat technisch of objectief onmogelijk is, of om gegronde redenen redelijkerwijze niet kan worden ge�ist, en waaruit blijkt dat de mogelijkheden tot aanpassing van de werkpost en/of tot aangepast of ander werk ernstig werden overwogen. Hij houdt in voorkomend geval rekening met het recht op redelijke aanpassingen voor personen met een handicap met verwijzing naar de indicatoren uit het Protocol tussen de Federale Staat, de Vlaamse Gemeenschap, de Franse Gemeenschap, de Duitstalige Gemeenschap, het Waals Gewest, het Brussels Hoofdstedelijk Gewest, de Gemeenschappelijke Gemeenschapscommissie en de Franse Gemeenschapscommissie ten gunste van personen met een handicap, opgemaakt op 19 juli 2007 en gepubliceerd in het Belgisch Staatsblad van 20 september 2007.]5
Hij bezorgt dit verslag aan de werknemer en aan de [1 preventieadviseur-arbeidsarts]1 binnen dezelfde termijnen als bedoeld in � 3, en houdt het ter beschikking van de met het toezicht belaste ambtenaren.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2022-09-11/03, art. 10, 020; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-09-11/03, art. 11, 020; Inwerkingtreding : 01-10-2022>
(4)<KB 2022-09-11/03, art. 12, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-44f97a453a40f29a58188208 (cited by lk-2bcdce7f-c32b-4774-95c6-97d4f4f6df28)

```text
(5)<KB 2022-09-11/03, art. 13, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-a6b538f264b34b0505b13241 (context by lk-2bcdce7f-c32b-4774-95c6-97d4f4f6df28)

```text
Art. I.4-75.� 1. De werknemer beschikt over een termijn van [2 14 kalenderdagen die aanvangt op de dag volgend op de dag waarop hij het re-integratieplan ontvangt,]2 om al dan niet met het plan in te stemmen en het terug te bezorgen aan de werkgever :
1� indien de werknemer instemt met het re-integratieplan, ondertekent hij voor akkoord;
2� [2 indien de werknemer het re-integratieplan weigert, vermeldt hij hierin de redenen van zijn weigering. Als de werknemer niet reageert binnen de voorziene termijn, wordt hij gecontacteerd door de werkgever. Als de werknemer opnieuw niet reageert, wordt dit beschouwd als een weigering van het re-integratieplan.]2
� 2. De werkgever bezorgt een exemplaar van het re-integratieplan aan de werknemer en aan de [1 preventieadviseur-arbeidsarts]1, en houdt het ter beschikking van de met het toezicht belaste ambtenaren.
� 3. De [1 preventieadviseur-arbeidsarts]1 maakt, al naar gelang het geval, het re-integratieplan of het verslag bedoeld in artikel I.4-74, � 4 over aan de adviserend [1 arts]1 [3 en aan de behandelend arts, mits toestemming van de werknemer,]3 en voegt het toe aan het gezondheidsdossier van de werknemer.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2022-09-11/03, art. 14, 020; Inwerkingtreding : 01-10-2022>
(3)<KB 2025-12-17/05, art. 11, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-3efe93665db50b16e59e7454 (context by lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63)

```text
Artikel II.1-1 Voor de toepassing van de bepalingen van deze titel wordt verstaan onder preventieadviseur : de preventieadviseur van de interne dienst, met uitsluiting van het administratief en medisch hulppersoneel (paramedisch personeel) en van de deskundigen met vaardigheden bedoeld in artikel II.1-13, derde lid, 3� en 4�.
```

### wellbeing-at-work-code-2017 p-a6f652a7a51d176f772a0374 (cited by lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63)

```text
Art. II.1-2. � 1. Voor de toepassing van de bepalingen van deze titel worden de werkgevers in vier groepen ingedeeld.
Groep A bevat de werkgevers die meer dan 1.000 werknemers tewerkstellen.
Dit aantal werknemers wordt verminderd tot :
1� 500 voor de werkgevers van wie de onderneming behoort tot :
a) de industrie voor winning, reiniging en distributie van water;
b) de metaalverwerkende industrie, en de fijnmechanische en optische industrie, met uitzondering van de ondernemingen bedoeld in 2�, f), g), h) en i);
c) de andere be- en verwerkende industrie�n, met uitzondering van de ondernemingen bedoeld in 2�, j) en l);
2� 200 voor de werkgevers van wie de onderneming behoort tot :
a) de industrie voor productie en distributie van elektriciteit, gas, stoom en warm water;
b) de industrie voor vervaardiging en eerste verwerking van metalen;
c) de industrie voor vervaardiging van steen, cement, betonwaren, aardewerk, glas en dergelijke;
d) de chemische industrie, met uitzondering van de ondernemingen bedoeld in 3�, d) e) en f);
e) de kunstmatige en synthetische continugaren- en vezelindustrie;
f) de industrie voor vervaardiging van producten uit metaal;
g) de machinebouwnijverheid;
h) de industrie van de automobielbouw en de fabrieken van auto-onderdelen;
i) de overige transportmiddelenfabrieken;
j) de houtindustrie en de fabrieken van houten meubelen;
k) de bouwnijverheid;
l) de vleesverwerkende nijverheid;
```

### wellbeing-at-work-code-2017 p-42c791a6c365cf8cddaeafe4 (cited by lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63)

```text
m) de menselijke gezondheidszorg;
n) het vervoer en opslag;
3� 50 voor de werkgevers van wie de onderneming behoort tot :
a) de industrie voor winning en vervaardiging van splijt- en kweekstoffen;
b) de cokesovenbedrijven;
c) de aardolie-industrie;
d) de chemische grondstoffenfabrieken;
e) de petro- en carbochemische industrie;
f) de industrie voor de vervaardiging van andere chemische producten met voornamelijk industri�le of agrarische toepassing.
Groep B omvat de werkgevers :
1� die tussen 200 en 1.000 werknemers tewerkstellen en die niet opgenomen zijn in groep A;
2� die tussen 100 en 200 werknemers tewerkstellen en van wie de onderneming behoort tot de bedrijfstakken bedoeld bij het derde lid, 1� ;
3� die tussen 50 en 200 werknemers tewerkstellen en van wie de onderneming behoort tot de bedrijfstakken bedoeld bij het derde lid, 2� ;
4� die tussen 20 en 50 werknemers tewerkstellen en van wie de onderneming behoort tot de bedrijfstakken bedoeld bij het derde lid, 3�.
Groep C omvat de werkgevers die minder dan 200 werknemers tewerkstellen en die niet zijn opgenomen in de groepen A en B.
Groep D omvat de werkgevers die minder dan 20 werknemers tewerkstellen en waar de werkgever zelf de functie van preventieadviseur vervult.
Indien een technische bedrijfseenheid, bedoeld in artikel 35, � 3 van de wet moet worden ingedeeld in ��n van de groepen bedoeld in deze paragraaf wordt de activiteit van de technische bedrijfseenheid in aanmerking genomen.
� 2. Het aantal werknemers wordt berekend door het aantal kalenderdagen waarop elke werknemer, gedurende een periode van de vier trimesters die elk trimester voorafgaan, ingeschreven is in het personeelsregister waarvan het bijhouden wordt opgelegd door het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, of in elk ander document dat hiertoe bijgehouden wordt indien de werkgever aan de bepalingen van genoemd koninklijk besluit niet onderworpen is, te delen door driehonderd vijfenzestig.
Wanneer het werkelijke uurrooster van een werknemer niet drie vierde bereikt van het uurrooster dat het zijne zou zijn geweest indien hij voltijds tewerkgesteld was, wordt het aantal kalenderdagen waarop hij in het personeelsregister werd ingeschreven tijdens de in het eerste lid bedoelde periode gedeeld door twee.
Het aantal gelijkgestelde personen bedoeld in artikel 2, � 1, tweede lid, 1�, b) tot e) van de wet wordt berekend door het aantal uren waarop zij arbeid, stage of een vorm van arbeid verrichten tijdens een periode van vier trimesters die elk trimester voorafgaat, te delen door duizend zevenhonderd vijftig.
```

### wellbeing-at-work-code-2017 p-08684a2605397fb155124b6a (context by lk-2f6e6e02-cf40-4c6f-8db2-2b7d4a361f63)

```text
HOOFDSTUK II. - De opdrachten van de interne dienst
```

### wellbeing-at-work-code-2017 p-73bd2121d39f9470dea8614f (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-59. Wanneer de werknemers in aanraking komen met vuil of indien er een risico bestaat op intoxicatie of besmetting moeten de werknemers, vooraleer zij de refter binnenkomen, de handen wassen en hetzij zich omkleden, hetzij overkleding aantrekken.
Afdeling 6. - Rustlokalen
```

### wellbeing-at-work-code-2017 p-fa1f56790a630683192bb86e (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95)

```text
Art. III.1-60. Wanneer uit de risicoanalyse blijkt dat het voor bepaalde functies noodzakelijk is dat de werknemers rustpauzes nemen of wanneer dit blijkt uit de toepassing van specifieke bepalingen van de codex stelt de werkgever een rustlokaal te hunner beschikking.
Dit is inzonderheid het geval indien:
1� de werknemers worden blootgesteld aan thermische omgevingsfactoren die tot gevolg hebben dat periodes van aanwezigheid op de werkpost worden afgewisseld met rusttijden;
2� de werknemers worden blootgesteld aan lawaai of trillingen;
3� de werknemers werk verrichten dat een energieverbruik van meer dan 410 Watt tot gevolg heeft;
4� de werknemers werk verrichten dat een verhoogde blootstelling aan psychosociale risico's op het werk veroorzaakt;
5� de werknemers werk verrichten dat wachtdiensten inhoudt;
6� de arbeidstijd verdeeld over de dag wordt onderbroken;
7� de bevoegde preventieadviseur en het Comit� dit nodig achten.
```

### wellbeing-at-work-code-2017 p-baca40cafc8fd46cd00d1c54 (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8)

```text
Art. III.1-61. Het rustlokaal mag hetzij een bijgebouw zijn van de refter, hetzij ondergebracht zijn in een lokaal dat eventueel ook een ander doel dient.
Het is beschermd tegen de hinder die tot de inrichting van het rustlokaal aanleiding gaf.
De rustlokalen zijn uitgerust met voldoende tafels en stoelen met rugleuning, rekening houdend met het aantal werknemers.
Het aantal rustzitplaatsen, aangepast aan de bestemming van het lokaal, is gelijk aan het aantal werknemers dat er gelijktijdig moet over beschikken.
De plaats waar het rustlokaal zich bevindt wordt gesignaleerd overeenkomstig de bepalingen inzake de veiligheids- en gezondheidssignalering op het werk van titel 6 van dit boek.
Afdeling 7. - Lokaal voor de zwangere werkneemsters en de werkneemsters die borstvoeding geven
```

### wellbeing-at-work-code-2017 p-a3373b0c25772573d32fb690 (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8)

```text
Art. III.1-62. Zonder afbreuk te doen aan de toepassing van de bepalingen van een in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomst die algemeen verbindend is verklaard bij koninklijk besluit, stelt de werkgever een onopvallend en gesloten lokaal ter beschikking van:
1� de zwangere werkneemsters, waar zij in liggende positie kunnen rusten in aangepaste omstandigheden wat het comfort betreft;
2� de werkneemsters die borstvoeding geven om hen de mogelijkheid te geven om:
a) borstvoeding te geven, indien de aanwezigheid van het kind op de arbeidsplaats niet verboden is gelet op de risico's;
b) melk af te kolven en deze te bewaren in hygi�nische omstandigheden.
Dit lokaal is tevens uitgerust met een voorziening om zich te wassen.
Afdeling 8. - Dranken
```

### wellbeing-at-work-code-2017 p-ff5861b406fdf77e4959d701 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. II.9-47. Het ondervoorzitterschap van de Hoge Raad wordt waargenomen door de leidend ambtenaar HUA of de leidend ambtenaar TWW.
De in het eerste lid bedoelde personen vervullen de opdrachten van de voorzitter wanneer deze verhinderd is, volgens de volgorde bepaald in het huishoudelijke reglement."
BOEK III. - ARBEIDSPLAATSEN
TITEL 1. - BASISEISEN BETREFFENDE ARBEIDSPLAATSEN
HOOFDSTUK I. - Toepassingsgebied en algemene beginselen
```

### wellbeing-at-work-code-2017 p-aa0e03bae59da47b0a11d80b (cited by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-1. Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft.
Deze titel is niet van toepassing op:
1� buiten de onderneming of inrichting gebruikte transportmiddelen, noch op de arbeidsplaatsen binnen transportmiddelen;
2� tijdelijke of mobiele bouwplaatsen;
3� winningsindustrie�n;
4� vissersvaartuigen;
5� velden, bossen en andere terreinen die deel uitmaken van een landbouwbedrijf of bosbouwbedrijf doch buiten het bebouwde gebied van dat bedrijf gelegen zijn.
```

### wellbeing-at-work-code-2017 p-9a97cb8c4a9b7c252f002552 (context by lk-44b7be03-a5a8-4183-abfb-8233d92cfc95, lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-2. Onverminderd de toepassing van specifieke maatregelen die voortvloeien uit de risicoanalyse, is de werkgever er toe gehouden de nodige maatregelen te treffen opdat de arbeidsplaatsen te allen tijde zouden beantwoorden aan de bepalingen van deze titel.
De werkgever vraagt het voorafgaand advies van het Comit� over de maatregelen die getroffen worden in toepassing van deze titel.
Hij verstrekt tevens alle informatie aan het Comit� en aan de werknemers betreffende de maatregelen die getroffen worden in toepassing van deze titel.
```

### wellbeing-at-work-code-2017 p-1718936cf420323e0da6715f (cited by lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78)

```text
Art. I.4-41.Deze afdeling is van toepassing op :
1� [2 de werknemers met een handicap]2 die de werkgever in dienst moet nemen overeenkomstig artikel 21, � 1, van de wet van 16 april 1963 betreffende de sociale reclassering van de minder-validen, artikel 25 van de wet van 22 maart 1999 houdende diverse maatregelen inzake ambtenarenzaken en artikel 270 van het Waalse Wetboek van Sociale Actie en Gezondheid;
2� de jongeren op het werk zoals bedoeld in artikel X.3-12;
3� de werkneemsters tijdens de zwangerschap of die borstvoeding geven zoals bedoeld in artikel X.5-1;
4� de stagiairs, de leerlingen en de studenten als bedoeld in artikel 2, � 1, tweede lid, 1�, d) en e) van de wet;
5� de uitzendkrachten zoals bedoeld in artikel X.2-1;
6� de PWA'ers zoals bedoeld in artikel 4, � 2, van de wet;
[1 7� de dienstboden en het huispersoneel zoals gedefinieerd in artikel X.6-2.]1
----------
(1)<KB 2023-05-07/01, art. 2, 022; Inwerkingtreding : 15-05-2023>
(2)<KB 2024-05-12/20, art. 22, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-a222fa7e8f8f95306694e636 (cited by lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78)

```text
Art. I.4-42. De werkgever treft de nodige maatregelen opdat de in artikel I.4-41 bedoelde werknemers onderworpen worden aan een gepast gezondheidstoezicht.
De voorwaarden tot uitoefening van dit gezondheidstoezicht zijn vastgelegd in specifieke bepalingen van de codex die betrekking hebben op de bijzondere categorie�n werknemers bedoeld in artikel I.4-41.
```

### wellbeing-at-work-code-2017 p-d7d50bbe2c15f55a80937e46 (cited by lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78)

```text
Art. I.4-43. Voornoemd gepast gezondheidstoezicht wordt ingesteld om rekening te houden met de specifieke eigenschappen van de werknemers of de aard van de arbeidsrelatie bedoeld in artikel I.4-41, die tot gevolg hebben dat zij beschouwd worden als werknemers met bijzonder risico wegens hun grotere kwetsbaarheid of gevoeligheid, gebrek aan ervaring, verschillende ontwikkeling, en voor wie bijzondere maatregelen inzake bescherming en toezicht op de gezondheid moeten worden getroffen.
```

### wellbeing-at-work-code-2017 p-a27e0597a54483e246d9641e (context by lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78)

```text
Art. I.4-40.[1 De kenmerken en de gevolgen van de uitbreiding van het gezondheidstoezicht bedoeld bij artikel I.4-39 worden vastgelegd door de preventieadviseur-arbeidsarts in een document dat door hem ter beschikking wordt gehouden van de arts sociaal inspecteur van de algemene directie TWW. Deze laatste kan eveneens eender welke nieuwe gezondheidsbeoordeling opleggen die hij nodig acht.
De preventieadviseur-arbeidsarts verstrekt over de uitbreiding van het gezondheidstoezicht een globale rapportering aan het comit� [2 overeenkomstig artikel I.4-32, � 6]2.]1
----------
(1)<KB 2019-05-14/07, art. 10, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 21, 029; Inwerkingtreding : 20-06-2024>
Afdeling 7. - Bijzondere bepalingen voor bepaalde categorie�n werknemers
```

### wellbeing-at-work-code-2017 p-5256ed95a5ec06153b572a60 (context by lk-52226f8a-807d-4e0d-8d62-238bcc6bdc78, lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-44. De werkgever mag de werknemers die behoren tot ��n van de categorie�n bedoeld in artikel I.4-41 noch weigeren in dienst te nemen, noch ontslaan louter en alleen om het feit dat zij behoren tot ��n van die categorie�n.
HOOFDSTUK V. - De beslissing van de [1 preventieadviseur-arbeidsarts]1 betreffende de beoordeling van de gezondheid
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 1. - Toepassingsgebied
```

### wellbeing-at-work-code-2017 p-26cbdf92570b3570bc6b7533 (context by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.4-100.Behalve in geval van de beroepsprocedure bedoeld in de artikelen I.4-62 tot I.4-67, worden alle betwistingen of alle moeilijkheden die kunnen voortvloeien uit de bepalingen van deze titel behandeld door de [1 arts]1 sociaal inspecteur van de algemene directie TWW.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
TITEL 5. - EERSTE HULP
HOOFDSTUK I. - Definities
```

### wellbeing-at-work-code-2017 p-73b1ec21f7e7314ecf4c0d33 (cited by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-1. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder :
1� hulpverlener : werknemer die de eerste hulp op de arbeidsplaats verleent en die daartoe tenminste de vorming en de bijscholing heeft gevolgd bedoeld in hoofdstuk IV van deze titel, die aangepast zijn aan de risico's inherent aan de activiteiten van de werkgever;
2� verzorgingslokaal : lokaal dat gevestigd is op de arbeidsplaats of in de onmiddellijke omgeving er van, bestemd om het nodige materiaal te bevatten voor eerste hulp, om de werknemers die het slachtoffer zijn van een ongeval of die onwel worden op te vangen en te verzorgen, en desgevallend om ter beschikking te worden gesteld van werkneemsters tijdens de zwangerschap of werkneemsters die borstvoeding geven.
HOOFDSTUK II. - Algemene verplichtingen van de werkgever
```

### wellbeing-at-work-code-2017 p-ddb6969417bd8f0cd764342b (context by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-2. � 1. De werkgever is ertoe gehouden in functie van de aard van de activiteiten en van de resultaten van de risicoanalyse, de nodige maatregelen te treffen om :
1� de werknemers die slachtoffer zijn van een ongeval of die onwel geworden zijn, zo spoedig mogelijk eerste hulp te verlenen en indien nodig de diensten buiten de onderneming gespecialiseerd in medische noodhulp en reddingswerkzaamheden, of een verzorgingsinstelling te alarmeren;
2� voor zover er geen tegenindicaties bestaan, er voor te zorgen dat de betrokken werknemers vervoerd worden, naargelang het geval hetzij naar het verzorgingslokaal, hetzij naar hun woning, of naar een geschikte of vooraf bepaalde verzorgingsinstelling;
3� de nodige contacten te leggen met de diensten buiten de onderneming gespecialiseerd in medische noodhulp en reddingswerkzaamheden en de verzorgingsinstellingen waarop een beroep kan worden gedaan, opdat de betrokken werknemers zo snel mogelijk de gepaste medische hulp zouden bekomen.
� 2. De werkgever waakt erover dat de maatregelen bedoeld in � 1 kunnen toegepast worden op aannemers, onderaannemers en andere personen die aanwezig zijn op de arbeidsplaats.
```

### wellbeing-at-work-code-2017 p-d08e8df0dfcf4cfbef7f4e59 (cited by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-8. De vorming en bijscholing zorgen er voor dat de hulpverlener de kennis en de vaardigheden verwerft om de levensbedreigende medische toestand van personen te herkennen en daarbij de principes van de eerste hulp toe te passen in afwachting van het tussenkomen van de gespecialiseerde diensten, bedoeld in artikel I.5-2, � 1.
De basiskennis en -vaardigheden hebben betrekking op de doelstellingen, opgenomen als bijlage I.5-1.
De specifieke kennis en vaardigheden hebben betrekking op het verstrekken van eerste hulp aan werknemers die het slachtoffer zijn van een ongeval dat verband houdt met risico's die inherent zijn aan een specifieke activiteit van de werkgever en waarvoor de basiskennis en -vaardigheden inzake eerste hulp ontoereikend zijn.
```

### wellbeing-at-work-code-2017 p-953841121bb82aa2e2c87252 (cited by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-9.De werknemers die met vrucht een vorming en een jaarlijkse bijscholing inzake de basiskennis en -vaardigheden en de specifieke kennis en vaardigheden, nodig voor het verstrekken van de eerste hulp, hebben gevolgd bij een instelling die voorkomt op de lijst van instellingen of werkgevers die vorming en bijscholing aan hulpverleners verstrekken, gepubliceerd door de algemene directie HUA, worden vermoed te beschikken over de kennis en vaardigheden, bedoeld in artikel I.5-8.
In afwijking van het eerste lid, kan de bijscholing om de twee jaar plaatsvinden, op voorwaarde dat de werkgever aantoont, op basis van een voorafgaandelijke risicoanalyse die ter beschikking wordt gehouden van de met het toezicht belaste ambtenaar, en na voorafgaand advies van de [1 preventieadviseur-arbeidsarts]1 en van het Comit�, dat een bijscholing georganiseerd om de twee jaar geen afbreuk doet aan de kennis en vaardigheden waarover de werknemers die hij als hulpverlener heeft aangeduid in toepassing van deze titel moeten beschikken.
Wanneer een werknemer aangeduid als hulpverlener niet heeft kunnen deelnemen aan een voorziene bijscholingssessie, moet hij een andere bijscholingssessie volgen binnen de 12 maanden die volgen op de oorspronkelijk voorziene bijscholing. Indien hij tijdens deze periode niet heeft kunnen deelnemen aan een andere sessie, wordt deze werknemer niet langer geacht te beschikken over de kennis en de vaardigheden bedoeld in artikel I.5-8.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. - Organisatie van de cursussen
```

### wellbeing-at-work-code-2017 p-42c53349af4fdadf6603c768 (cited by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-10. De instellingen of werkgevers die een vorming en bijscholing verstrekken met het oog op het verwerven van de basiskennis en -vaardigheden van hulpverlener, voldoen aan de volgende voorwaarden :
1� er zorg voor dragen dat de inhoud van de cursussen beantwoordt aan de drie doelstellingen bedoeld in de bijlage I.5-1 en de best beschikbare praktijken voortdurend integreert;
2� op de gepaste tijdstippen beschikken over en alleen een beroep doen op lesgevers die geactualiseerde kennis en vaardigheden bezitten in de onderwezen materies;
3� over de gepaste middelen beschikken, inzonderheid leslokalen en les- en oefenmateriaal;
4� de cursus derwijze organiseren dat hij minimum 15 lesuren omvat, de pauzes niet inbegrepen, waarbij respectievelijk minimaal 3 lesuren gewijd worden aan doelstelling 1, 6 lesuren aan doelstelling 2 en 6 lesuren aan doelstelling 3;
5� jaarlijkse bijscholingen organiseren, die minimaal 4 lesuren omvatten en gericht zijn op het behoud van de basiskennis en -vaardigheden en het bijbrengen van nieuwe of ge�volueerde eerste hulppraktijken of -kennis;
6� het aantal cursisten per lesgever en per les beperken tot maximaal 15;
7� na het be�indigen van de cursus aan de cursisten een getuigschrift afleveren op basis van een competentie-evaluatie;
8� zich ertoe verbinden de voormelde vereisten voortdurend te eerbiedigen.
Werkgevers die eigen werknemers tot hulpverlener opleiden mogen voor de bijscholing van deze werknemers van het jaarlijks karakter van de bijscholing bedoeld in het eerste lid, 5�, afwijken onder dezelfde voorwaarden als bepaald in artikel I.5-9, tweede lid.
Afdeling 3. - Procedure om opgenomen te worden in de lijst bedoeld in artikel I.5-9
```

### wellbeing-at-work-code-2017 p-0fc080a4b663b863891f67a7 (context by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-11.[1 De aanvragen om opgenomen te worden in de lijst bedoeld in artikel I.5-9, evenals de erbij horende stukken, worden ingediend bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
Door het indienen van de aanvraag gaat de instelling de verbintenis aan om de voorwaarden bedoeld in artikel I.5-10 na te leven.]1
----------
(1)<KB 2024-05-12/20, art. 42, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-8267cd55137f163ccf934a4a (context by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-7. De met het toezicht belaste ambtenaren kunnen aan de werkgever aanvullingen bij het materiaal voor eerste hulp of een andere organisatie van de eerste hulpverlening opleggen.
HOOFDSTUK IV. - Vorming en bijscholing van hulpverleners
Afdeling 1. - De kennis en vaardigheden
```

### wellbeing-at-work-code-2017 p-fd3b3b9a75aadc251af83966 (context by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-12.De algemene directie HUA gaat na of de aanvraag volledig is en zendt ze vervolgens voor onderzoek, verslag en advies naar de algemene directie TWW.
De instellingen aan wie de algemene directie TWW een gunstig advies heeft gegeven met betrekking tot hun aanvraag, worden door de algemene directie HUA opgenomen in de lijst bedoeld in artikel I.5-9, die wordt gepubliceerd door de [1 FOD Werkgelegenheid]1.
Indien, na controle door de algemene directie TWW, en nadat de instelling werd gehoord, blijkt dat deze niet meer voldoet aan de voorwaarden bedoeld in artikel I.5-10, schrapt de algemene directie HUA de betrokken instelling van de lijst, bedoeld in artikel I.5-9.
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
Afdeling 4. - Specifieke kennis en vaardigheden
```

### wellbeing-at-work-code-2017 p-5ce1a139c427878468ccaa36 (cited by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.5-13. De cursussen voor het verwerven van specifieke kennis en vaardigheden worden georganiseerd door instellingen, sectoren, beroepsorganisaties of werkgevers, die voor het verstrekken van deze cursussen een beroep doen op personen of organisaties waarvan de bevoegdheid inzake het verstrekken van eerste hulp aan werknemers die het slachtoffer zijn van ongevallen of aandoeningen verbonden aan risico's die inherent zijn aan de specifieke activiteit van de onderneming, algemeen aanvaard is.
TITEL 6. - MAATREGELEN IN GEVAL VAN ARBEIDSONGEVAL
HOOFDSTUK I. - Maatregelen in geval van ernstig arbeidsongeval
Afdeling 1. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-df56bb43394b3598c3ac2b2b (context by lk-8260b0de-b775-43c4-bb62-bb3c10b0fddf)

```text
Art. I.6-1. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 94ter, � 1 en � 2 van de wet.
```

### wellbeing-at-work-code-2017 p-5489b82b46e1c1f2f1b16c14 (cited by lk-836508c8-f8e8-42be-8e75-9408f4a64cda, lk-8f77ec1d-2ab6-4df8-ae40-3845aa2baa86)

```text
Art. I.4-72.Het re-integratietraject bedoeld in dit hoofdstuk beoogt de re-integratie te bevorderen van de werknemer die het overeengekomen werk niet kan uitoefenen, door deze werknemer :
- ofwel tijdelijk een aangepast of een ander werk te geven in afwachting van het opnieuw uitoefenen van zijn overeengekomen werk,
- ofwel definitief een aangepast of een ander werk te geven indien de werknemer definitief ongeschikt is voor het uitoefenen van zijn overeengekomen werk.
[1 In geval van een arbeidsongeval of beroepsziekte, kan het re-integratietraject bedoeld in deze afdeling ten vroegste worden opgestart voor de werknemer die het overeengekomen werk niet kan uitoefenen, op het moment waarop de tijdelijke arbeidsongeschiktheid die voortvloeit uit dit arbeidsongeval of deze beroepsziekte een einde heeft genomen in overeenstemming met de arbeidsongevallen- en beroepsziektewetgeving.]1
Het Comit� neemt deel aan het ontwikkelen van een globale omkadering van het re-integratiebeleid dat in de onderneming wordt gevoerd, overeenkomstig artikel I.4-79.
----------
(1)<KB 2022-09-11/03, art. 8, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-59171ac552a6ae8a1925a868 (cited by lk-836508c8-f8e8-42be-8e75-9408f4a64cda, lk-8f77ec1d-2ab6-4df8-ae40-3845aa2baa86)

```text
Art. I.4-73.[1 � 1. [2 De preventieadviseur-arbeidsarts start een re-integratietraject op om de werkhervatting van een arbeidsongeschikte werknemer te faciliteren, op verzoek van:
1� de werknemer, of zijn behandelend arts als de werknemer hiermee instemt;
2� de werkgever, als de werknemer hiermee instemt of als uit de inschatting bedoeld in � 1/1 blijkt dat de werknemer arbeidspotentieel heeft.]2
Het re-integratietraject vangt aan op de dag volgend op de dag waarop de preventieadviseur-arbeidsarts dit verzoek ontvangt. De preventieadviseur-arbeidsarts verwittigt de werkgever vanaf het ogenblik dat hij een re-integratieverzoek, zoals bedoeld in � 1, 1� heeft ontvangen. De preventieadviseur-arbeidsarts verwittigt de adviserend arts vanaf het ogenblik dat hij een re-integratieverzoek, zoals bedoeld in � 1, 1� of 2� heeft ontvangen.
[2 � 1/1. De werkgever vraagt aan de preventieadviseur-arbeidsarts en zijn verpleegkundig personeel om een inschatting te maken van het arbeidspotentieel van een werknemer die sinds minstens 8 weken arbeidsongeschikt is.
De preventieadviseur-arbeidsarts en zijn verpleegkundig personeel maken de inschatting van het arbeidspotentieel volgens een gestandaardiseerde werkwijze, opgesteld door de beroepsverenigingen van preventieadviseurs-arbeidsartsen in overleg met de FOD Werkgelegenheid, en op basis van de volgende elementen:
1� door gebruik te maken van de beschikbare informatie over de gezondheidstoestand en de mogelijkheden van de werknemer, verstrekt door de behandelend arts, de adviserend arts, de werkgever en de werknemer, evenals andere beschikbare informatie uit het gezondheidsdossier van de werknemer;
2� door indien nodig de verpleegkundige te vragen zo snel mogelijk contact op te nemen met de werknemer met het oog op het invullen van een vragenlijst die moet toelaten het arbeidspotentieel in te schatten, waarvan het model op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
Als uit deze inschatting blijkt dat de arbeidsongeschikte werknemer arbeidspotentieel heeft, worden de werkgever en de werknemer hierover ge&#1103;nformeerd, en:
1� kan de werkgever de preventieadviseur-arbeidsarts verzoeken om de werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting, of om een re-integratietraject op te starten;
2� vraagt de werkgever die twintig of meer werknemers tewerkstelt, aan de preventieadviseur-arbeidsarts om een re-integratietraject op te starten uiterlijk zes maanden na het begin van de arbeidsongeschiktheid van de werknemer.]2
� 2. De preventieadviseur-arbeidsarts nodigt de werknemer voor wie hij een re-integratieverzoek heeft ontvangen, [2 via een aangetekende zending]2 uit voor een re-integratiebeoordeling om:
- na te gaan of de werknemer op termijn het overeengekomen werk, desgevallend mits een aanpassing van de werkpost, opnieuw zal kunnen uitoefenen;
- na te gaan of een werkhervatting kan worden overwogen, op basis van de gezondheidstoestand en de mogelijkheden van de werknemer;
- na te gaan aan welke voorwaarden en modaliteiten het werk en/of de werkpost moet(en) beantwoorden om aangepast te zijn aan de gezondheidstoestand en de mogelijkheden van de werknemer.
[2 De werkgever zorgt ervoor dat de preventieadviseur-arbeidsarts over de nodige informatie beschikt om de arbeidsongeschikte werknemer te kunnen contacteren. De preventieadviseur-arbeidsarts en de werkgever doen de nodige inspanningen om ervoor te zorgen dat de uitnodiging de werknemer bereikt. De uitnodiging vermeldt dat de adviserend arts ge&#1103;nformeerd wordt als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts, en dat de werknemer in dat geval gesanctioneerd kan worden overeenkomstig de wetgeving betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen]2.
[2 Als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts nadat hij 2 keer werd uitgenodigd, informeert de preventieadviseur-arbeidsarts de adviserend arts hierover en deelt de data van de uitnodigingen mee. Als de werknemer niet is ingegaan op de uitnodiging van de preventieadviseur-arbeidsarts, nadat hij 3 keer werd uitgenodigd, waarbij er telkens minstens 14 kalenderdagen tussen de uitnodigingen zit, wordt het re-integratietraject be�indigd, en worden de werkgever en de adviserend arts hierover ge�nformeerd.]2
� 3. Mits toestemming van de werknemer, kan de preventieadviseur-arbeidsarts met het oog op de re-integratiebeoordeling overleg plegen met de volgende personen:
1� de behandelend arts van de werknemer en/of de arts die het geneeskundig getuigschrift heeft opgemaakt;
2� de adviserend arts;
```

### wellbeing-at-work-code-2017 p-e4095f4f9745bb80b9ff78af (cited by lk-836508c8-f8e8-42be-8e75-9408f4a64cda, lk-8f77ec1d-2ab6-4df8-ae40-3845aa2baa86)

```text
3� andere preventieadviseurs, in het bijzonder als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale aandoeningen;
4� andere personen die kunnen bijdragen tot het slagen van de re-integratie, zoals de Terug Naar Werk Co�rdinator binnen het ziekenfonds bedoeld in artikel 100, � 1/1 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994, een (dis)ability-casemanager, een (arbeids)deskundige van de diensten en instellingen van de Gewesten en Gemeenschappen en/of hun partners, inzonderheid betreffende de mogelijkheden voor opleiding, aanpassingen aan de werkpost en/of begeleiding;
5� op vraag van de werknemer: de werkgever, met het oog op het bevorderen van het onderzoek naar de concrete mogelijkheden voor werk dat aangepast is aan de gezondheidstoestand van de werknemer.
De preventieadviseur-arbeidsarts onderzoekt indien nodig de werkpost van de werknemer met het oog op het nagaan van de mogelijkheden tot aanpassing van deze werkpost. Als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale aandoeningen, kan de preventieadviseur-arbeidsarts zich laten bijstaan door een preventieadviseur met deze specifieke deskundigheid.
De preventieadviseur-arbeidsarts maakt een verslag op van zijn bevindingen en van deze van de bij het overleg betrokken personen, dat wordt gevoegd in het gezondheidsdossier van de werknemer [2 en wordt, mits toestemming van de werknemer, gedeeld met de behandelend arts en de adviserend arts.]2
� 4. Op basis van zijn bevindingen na afloop van de onderzoeken en het overleg bedoeld in � 2 en � 3, neemt de preventieadviseur-arbeidsarts zo spoedig mogelijk ��n van de volgende beslissingen die hij vermeldt op het formulier voor de re-integratiebeoordeling:
a) BESLISSING A, die de volgende onderdelen bevat:
1� de vaststelling dat de werknemer op termijn het overeengekomen werk zal kunnen hervatten, desgevallend mits aanpassing van de werkpost, en in afwachting daarvan een aangepast of een ander werk kan uitvoeren;
2� de omschrijving van de voorwaarden en modaliteiten waaraan het aangepast of ander werk, en eventueel de werkpost, in tussentijd moet(en) beantwoorden, op basis van de huidige gezondheidstoestand en de mogelijkheden van de werknemer;
b) BESLISSING B, die de volgende onderdelen bevat:
1� de vaststelling dat de werknemer definitief ongeschikt is om het overeengekomen werk te verrichten, maar wel aangepast of ander werk kan uitvoeren. Hij neemt de medische verantwoording voor deze vaststelling op in het gezondheidsdossier van de werknemer;
2� de omschrijving van de voorwaarden en modaliteiten waaraan het aangepast of ander werk, en eventueel de werkpost, moet(en) beantwoorden, op basis van de huidige gezondheidstoestand en de mogelijkheden van de werknemer.
c) BESLISSING C, die de volgende onderdelen bevat:
1� de vaststelling dat het om medische redenen (voorlopig) niet mogelijk is om een re-integratiebeoordeling te doen, inzonderheid omdat het nog niet duidelijk is of de werknemer tijdelijk dan wel definitief ongeschikt is voor het overeengekomen werk of omdat de werknemer nog behandelingen moet ondergaan alvorens werkhervatting mogelijk is;
2� de kennisgeving dat het re-integratietraject wordt be�indigd, en ten vroegste 3 maanden na deze beslissing opnieuw kan worden opgestart, tenzij de preventieadviseur-arbeidsarts goede redenen heeft om van deze termijn af te wijken.
Bij de re-integratiebeoordeling en het bepalen van de voorwaarden en modaliteiten van het aangepast of ander werk heeft de preventieadviseur-arbeidsarts bijzondere aandacht voor de progressiviteit van de maatregelen die hij voorstelt, en houdt hij rekening met de mogelijkheden en eventuele beperkingen van de werknemer vanuit gezondheidsoverwegingen, evenals met de noodzakelijke en wenselijke aanpassingen van de taken en de relevante arbeidsomstandigheden en arbeidsvoorwaarden om de betrokken werknemer te kunnen re-integreren in medisch verantwoorde omstandigheden.
� 5. Uiterlijk binnen een termijn van 49 kalenderdagen, die aanvangt op de dag volgend op de dag waarop de preventieadviseur-arbeidsarts het re-integratieverzoek ontvangt, zorgt de preventieadviseur-arbeidsarts ervoor dat:
1� het formulier voor de re-integratiebeoordeling wordt overgemaakt aan de werkgever en aan de werknemer;
2� de adviserend arts op de hoogte wordt gebracht als hij beslissing C heeft genomen en het re-integratietraject werd be�indigd, zoals bedoeld in � 4, eerste lid, c);
3� de werknemer een toelichting ontvangt over de motieven voor de beslissing, evenals over de mogelijkheid om in voorkomend geval overeenkomstig artikel I.4-80 een beroep in te stellen tegen de vaststelling dat de werknemer definitief ongeschikt is om het overeengekomen werk te verrichten;
```

### wellbeing-at-work-code-2017 p-4e08f68b67891d524f4948c9 (context by lk-836508c8-f8e8-42be-8e75-9408f4a64cda)

```text
Art. I.4-71/4. [1 � 1. Met het oog op het faciliteren van de werkhervatting in geval van arbeidsongeschiktheid, informeert de werkgever alle werknemers regelmatig over de mogelijkheid om een bezoek voorafgaand aan de werkhervatting te vragen in geval van arbeidsongeschiktheid, en over hun rechten in dat verband.
� 2. De arbeidsongeschikte werknemer kan het bezoek voorafgaand aan de werkhervatting rechtstreeks vragen bij de preventieadviseur-arbeidsarts. Vanaf het ogenblik dat de preventieadviseur-arbeidsarts deze aanvraag ontvangt, informeert hij de werkgever, tenzij de werknemer hiervoor geen toestemming geeft.
� 3. De werkgever kan de preventieadviseur-arbeidsarts verzoeken om een arbeidsongeschikte werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting. Vanaf het ogenblik dat de preventieadviseur-arbeidsarts deze aanvraag ontvangt, informeert hij de werknemer.
De werknemer is niet verplicht om in te gaan op deze uitnodiging van de preventieadviseur-arbeidsarts. De preventieadviseur-arbeidsarts informeert de werkgever indien de werknemer niet ingaat op zijn uitnodiging.
� 4. De preventieadviseur-arbeidsarts nodigt de werknemer zo snel mogelijk uit voor het bezoek voorafgaand aan de werkhervatting, zodat hij op basis van de gezondheidstoestand van de werknemer en de resultaten van het onderzoek en overleg bedoeld in � 5, indien nodig maatregelen inzake aangepast of ander werk en/of een aanpassing van de werkpost kan voorstellen aan de werkgever met het oog op het faciliteren van de werkhervatting van de arbeidsongeschikte werknemer.
� 5. Indien nodig onderzoekt de preventieadviseur-arbeidsarts zo snel mogelijk de werkpost van de werknemer met het oog op het nagaan van de mogelijkheden tot aanpassing van deze werkpost. Als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale risico's op het werk, kan de preventieadviseur-arbeidsarts zich laten bijstaan door een preventieadviseur met deze specifieke deskundigheid.
Mits toestemming van de werknemer kan de preventieadviseur-arbeidsarts ook overleg plegen met andere personen die kunnen bijdragen tot het slagen van de re-integratie, inzonderheid de behandelend arts, de adviserend arts, de Terug Naar Werk Co&#1110;rdinator en/of de begeleider van de diensten en instellingen van de Gewesten en Gemeenschappen die deelnemen aan de socioprofessionele re-integratie.
� 6. De preventieadviseur-arbeidsarts formuleert, in voorkomend geval, zijn voorstellen betreffende het aangepast of ander werk en/of de aanpassingen van de werkpost op het formulier voor de gezondheidsbeoordeling.
� 7. De werkgever neemt de verplaatsingskosten van de werknemer voor het bezoek voorafgaand aan de werkhervatting voor zijn rekening.]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 8, 032; Inwerkingtreding : 01-01-2026>
Afdeling 2. [1 - Het re-integratietraject van de werknemer die het overeengekomen werk tijdelijk of definitief niet kan uitoefenen]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 7, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-2f23eb317ab6e507670a3812 (context by lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8)

```text
Art. III.1-63. In functie van de aard van het werk en de aard van de risico's, stelt de werkgever drinkwater of een andere drank ter beschikking van de werknemers.
Individuele drinkbekertjes, eventueel voor eenmalig gebruik, worden ter beschikking gesteld.
De distributiepunten zijn gemakkelijk bereikbaar.
```

### wellbeing-at-work-code-2017 p-3067a632b80098a1ba8021d0 (context by lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-38. � 1. De arbeidsplaatsen waar werkposten zijn ingericht zijn thermisch voldoende ge�soleerd, rekening houdend met de aard van de activiteit van de onderneming of instelling.
Ramen, bovenlichtvoorzieningen en glazen wanden zijn zodanig geconstrueerd dat, rekening houdend met de aard van het werk en de aard van de arbeidsplaats, overmatige zonnestraling op de arbeidsplaats wordt vermeden.
� 2. De temperatuur op de arbeidsplaats is gedurende de arbeidstijd afgestemd op het menselijk organisme, rekening houdend met de factoren bedoeld in artikel V.1-1, � 1.
� 3. De temperatuur in de lokalen waarin zich sociale voorzieningen bevinden is afgestemd op de specifieke bestemming van deze lokalen.
HOOFDSTUK VI. - Sociale voorzieningen
Afdeling 1. - Algemene bepalingen
```

### wellbeing-at-work-code-2017 p-35d7c8bc2703d7cb0b12bcc9 (cited by lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-39.De werkgever stelt de volgende sociale voorzieningen ter beschikking van de werknemers:
1� sanitaire installaties, inzonderheid kleedkamers, wastafels, douches en toiletten;
2� een refter;
3� een rustlokaal;
4� een lokaal voor de zwangere werkneemsters en de werkneemsters die borstvoeding geven.
Hij bepaalt de ligging, de inrichting en de uitrusting van de sociale voorzieningen na advies van de [1 preventieadviseur-arbeidsarts]1 en het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-ef86947d74fde23782eb21a6 (context by lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-40. De sociale voorzieningen en de lokalen waarin ze zich bevinden beantwoorden aan de minimumvoorschriften opgenomen in bijlage III.1-1.
De in het eerste lid bepaalde minimumvoorschriften zijn evenwel niet van toepassing indien aan ��n van de volgende voorwaarden wordt voldaan:
1� er bestaat een regelgeving die van toepassing is in een specifieke sector en die specifieke voorschriften betreffende de sociale voorzieningen voorziet;
2� uit de risicoanalyse blijkt dat de toepassing van andere maatregelen leidt tot een gelijkwaardig of beter resultaat.
```

### wellbeing-at-work-code-2017 p-8c9ed949bab88deffd214006 (context by lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-45. Er wordt voorzien in aparte kleedkamers, douches en toiletten voor mannen en vrouwen.
Wanneer er enkel wastafels aanwezig zijn, omdat er geen douches vereist zijn, wordt er voorzien in aparte wastafels voor mannen en vrouwen.
```

### wellbeing-at-work-code-2017 p-75a904cafe8e8d0d928d838d (cited by lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-46. � 1. De sociale voorzieningen die deel uitmaken van de woning van de werkgever, mogen de sociale voorzieningen bedoeld in artikel III.1-39 vervangen onder de volgende voorwaarden:
1� het aantal werknemers dat van deze voorzieningen gebruik moet maken is niet groter dan vijf;
2� er is geen specifiek risico op bevuiling, intoxicatie of besmetting vastgesteld;
3� deze woning omvat de arbeidsplaats zelf of ligt er onmiddellijk naast;
4� deze voorzieningen worden daadwerkelijk ter beschikking gesteld van de werknemers;
5� de bevoegde preventieadviseur heeft hierover een gunstig advies verstrekt en de werkgever geeft hem tijdens de werkuren toegang tot deze voorzieningen;
6� de werkgever geeft aan de met het toezicht belaste ambtenaar tijdens de werkuren toegang tot deze voorzieningen.
� 2. Indien er meerdere werkgevers eenzelfde onroerend goed gebruiken, mogen de sociale voorzieningen gemeenschappelijk voor al deze werkgevers ingericht worden.
In dat geval bevinden deze sociale voorzieningen zich in een gemeenschappelijk lokaal en werken de werkgevers samen voor de bepaling van de regels betreffende de ligging, de uitrusting, het onderhoud en het gebruik van deze voorzieningen.
Afdeling 2. - Kleedkamers
```

### wellbeing-at-work-code-2017 p-7a1b3ab0f14bc80c377c9fcc (context by lk-872f3f50-a38c-4d1e-b1c4-07e7112315c8, lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-47. De werkgever stelt een kleedkamer ter beschikking van de werknemers, wanneer deze werknemers van kledij dienen te wisselen.
Wanneer er geen kleedkamers vereist zijn, moet elke werknemer kunnen beschikken over een plaats om zijn kledij op te hangen.
```

### wellbeing-at-work-code-2017 p-637233e14ba8cc05032b3eb9 (context by lk-b19a4df1-f63d-472e-9110-060c55cfdaa8)

```text
Art. II.3-14. Dit hoofdstuk is van toepassing op de werkgevers en de daarmee gelijkgestelde personen, bedoeld in artikel 2 van de wet, alsook op de externe diensten waarop zij een beroep doen bij toepassing van de artikelen II.1-7 tot II.1-10.
```

### wellbeing-at-work-code-2017 p-39f217fa064c235d8866e495 (cited by lk-b19a4df1-f63d-472e-9110-060c55cfdaa8)

```text
Art. II.3-15. � 1. De werkgever is jaarlijks aan de externe dienst een forfaitaire minimumbijdrage per werknemer verschuldigd waarvan het bedrag wordt bepaald door de tariefgroep waartoe de werkgever behoort op grond van zijn hoofdactiviteit, zoals bepaald in bijlage II.3-1.
� 2. De forfaitaire minimumbijdrage bedoeld in � 1 bedraagt :
1� 41,50 euro in tariefgroep 1;
2� 60,50 euro in tariefgroep 2;
3� 75,50 euro in tariefgroep 3;
4� 95,50 euro in tariefgroep 4;
5� 112,00 euro in tariefgroep 5.
In afwijking van het eerste lid, bedraagt de forfaitaire minimumbijdrage voor werkgevers die maximum vijf werknemers tewerkstellen op 30 november van het jaar voorafgaand aan het jaar waarin de bijdrage is verschuldigd :
1� 35,50 euro in tariefgroep 1;
2� 51,50 euro in tariefgroep 2;
3� 64,00 euro in tariefgroep 3;
4� 81,00 euro in tariefgroep 4;
5� 95,00 euro in tariefgroep 5.
� 3. De werkgever is de forfaitaire minimumbijdrage verschuldigd voor een werknemer die gedurende een volledig kalenderjaar bij hem is geregistreerd via Dimona, of, bij ontstentenis hiervan, is ingeschreven in een document of register dat op een vergelijkbare wijze het personeelsbestand weergeeft.
Voor een werknemer die geen volledig kalenderjaar is geregistreerd bij de werkgever, is deze werkgever een twaalfde van de forfaitaire minimumbijdrage verschuldigd per kalendermaand waarin de werknemer ten minste ��n dag bij hem is geregistreerd. Indien er voor deze werknemer een individuele prestatie wordt geleverd, is de forfaitaire minimumbijdrage in haar geheel verschuldigd.
```

### wellbeing-at-work-code-2017 p-cc07b1aa3c3ff5bdbab54d35 (context by lk-b19a4df1-f63d-472e-9110-060c55cfdaa8)

```text
Art. II.3-16.� 1. De werkgever van groep C of D, die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, heeft in ruil voor de forfaitaire minimumbijdrage recht op de volgende algemene prestaties :
1� het actief meewerken aan het opstarten, uitvoeren en updaten van de risicoanalyse [2 door het opmaken en actualiseren van het beleidsadvies zoals bedoeld in artikel II.3-56]2;
2� het voorstellen van de preventiemaatregelen die moeten worden genomen op basis van de risicoanalyse op het niveau van de organisatie in haar geheel, op het niveau van elke groep van werkposten of functies en op het niveau van het individu, zoals voorzien in de artikelen [2 II.3-54, � 3, 3� en II.3-55, � 3, 3�]2;
3� [1 ...]1 het uitvoeren van de volgende preventieve handelingen in het kader van het gezondheidstoezicht die voorbehouden zijn aan de afdeling belast met het medisch toezicht :
a) [1 de voorafgaande gezondheidsbeoordeling, de periodieke gezondheidsbeoordeling en de aanvullende medische handelingen]1
b) de spontane raadplegingen;
c) de onderzoeken bij werkhervatting;
d) de bezoeken voorafgaand aan de werkhervatting;
e) het voortgezet gezondheidstoezicht;
f) de onderzoeken in het kader van de moederschapsbescherming, zoals bedoeld in artikel X.5-9;
[3 g) de re-integratiebeoordeling, op voorwaarde dat zij geleid heeft tot het aanbieden van een re-integratieplan zoals bedoeld in artikel I.4-74, � 2 en � 3;]3
4� het organiseren van een inzagerecht in het gezondheidsdossier, zoals bedoeld in artikel I.4-95, binnen een termijn van vijf werkdagen te rekenen vanaf de ontvangst door de externe dienst van het verzoek tot inzage;
5� het meewerken aan de analyse, in voorkomend geval aangevuld met een bevraging of een ander instrument, en het voorstellen van preventiemaatregelen inzake beeldschermwerk, zoals bedoeld in artikel VIII.2-3;
6� het meewerken aan de opleiding in verband met voedselhygi�ne en aan de analyse van de risico's inzake contact met voedingswaren, zoals bedoeld in hoofdstuk VII van titel 1 van boek VII;
7� het bijwonen van de vergaderingen van het Comit� overeenkomstig artikel II.7-25, eerste lid, 3� ;
8� met een maximum van vijf prestatie-uren van een preventieadviseur, het verlenen van bijstand naar aanleiding van een ernstig arbeidsongeval zoals bedoeld in artikel 94bis van de wet, van zodra de externe dienst hiervan kennis heeft, meer bepaald :
a) het voorstellen van bewarende maatregelen, zoals bedoeld in artikel 94septies, � 2 van de wet;
b) het uitvoeren van de onderzoeken van ernstige arbeidsongevallen;
9� het uitvoeren van de opdrachten van de preventieadviseur psychosociale aspecten die voortvloeien uit de behandeling van het individuele verzoek tot informele of formele psychosociale interventie van de werknemer in toepassing van hoofdstuk Vbis van de wet, met uitzondering van de prestaties in het kader van de formele psychosociale interventie die volgen op de mededeling van de identiteit van de verzoeker aan de werkgever;
10� [2 het verrichten van het verkennend bedrijfsbezoek en van de periodieke bedrijfsbezoeken met het oog op het opmaken en actualiseren van het beleidsadvies zoals bedoeld in artikel II.3-56;]2
```

### wellbeing-at-work-code-2017 p-b84d02040f40b16653c25047 (context by lk-b19a4df1-f63d-472e-9110-060c55cfdaa8)

```text
Art. II.3-19. � 1. De volgende prestaties in het kader van de opdrachten inzake risicobeheer worden aangerekend aan 115 euro per gepresteerd uur met toepassing van de wegingsfactoren bedoeld in artikel II.3-17, � 2 :
1� de prestaties die niet opgenomen zijn in artikel II.3-16, � 1, bij een werkgever van groep C of D die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd;
2� de prestaties die worden uitgevoerd na uitputting van de preventie-eenheden bedoeld in artikel II.3-17, bij een werkgever van groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd.
� 2. De volgende prestaties in het kader van de opdrachten inzake gezondheidstoezicht worden aangerekend aan 77,53 euro per prestatie of aan 115 euro per gepresteerd uur met toepassing van de wegingsfactoren bedoeld in artikel II.3-17, � 2 :
1� de preventieve handelingen in het kader van het gezondheidstoezicht die niet zijn opgenomen in artikel II.3-16, � 1, 3�, bij een werkgever van groep C of D die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd;
2� de preventieve handelingen in het kader van het gezondheidstoezicht die afzonderlijk moeten worden aangerekend na uitputting van de preventie-eenheden bedoeld in artikel II.3-17, bij een werkgever van groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd.
```

### wellbeing-at-work-code-2017 p-06fad1d9b98f1f8943e2126a (cited by lk-b19a4df1-f63d-472e-9110-060c55cfdaa8)

```text
Art. II.3-20. De forfaitaire minimumbijdragen worden gekoppeld aan het indexcijfer van de consumptieprijzen overeenkomstig de beginselen bepaald door de artikelen 2, 4, 5 en 6, 1� van de wet van 1 maart 1977 houdende inrichting van een stelsel waarbij sommige uitgaven in de overheidssector aan het indexcijfer van de consumptieprijzen van het Rijk worden gekoppeld.
```

### wellbeing-at-work-code-2017 p-ed3a2f92096baed1c8e8220e (cited by lk-b19a4df1-f63d-472e-9110-060c55cfdaa8)

```text
Artikel 4 van dezelfde wet, aangevuld met artikel 18, � 2 van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van het concurrentievermogen, voorziet dat enkel de gezuiverde gezondheidsindex in aanmerking mag worden genomen voor de sociale prestaties.
De basisspilindex bedraagt 101,02.
De bedragen in deze afdeling worden elk jaar op 1 januari aangepast aan de spilindex.
```

### wellbeing-at-work-code-2017 p-cdebd53359d222a75ba26592 (cited by lk-b19a4df1-f63d-472e-9110-060c55cfdaa8)

```text
Art. II.3-21.De werkgever stelt de externe dienst schriftelijk in gebreke indien deze dienst de prestaties bedoeld in artikel II.3-16 niet heeft uitgevoerd. Indien de externe dienst kennelijk in gebreke blijft om zijn prestaties alsnog uit te voeren, is de werkgever de forfaitaire minimumbijdrage bedoeld in artikel II.3-15 niet verschuldigd.
Een afschrift van de ingebrekestelling wordt voorgelegd aan het adviescomit� bedoeld in artikel II.3-22, volgens de modaliteiten bepaald in het [1 kwaliteitssysteem]1 van de externe dienst.
----------
(1)<KB 2024-05-12/20, art. 56, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK IV. - De organisatie van de externe dienst
```

### wellbeing-at-work-code-2017 p-e0eacc30db1928a470258405 (context by lk-b19a4df1-f63d-472e-9110-060c55cfdaa8)

```text
Art. II.3-22. Binnen de externe dienst wordt een adviescomit� opgericht dat paritair is samengesteld uit leden die de werkgevers vertegenwoordigen die de vereniging vormen, en uit leden die de werknemers van de werkgevers waarmee een overeenkomst werd gesloten, vertegenwoordigen.
De leden die de werknemers vertegenwoordigen worden aangeduid door de werknemersorganisaties die vertegenwoordigd zijn in de Hoge Raad.
Deze leden worden aangeduid voor een termijn van vier jaar en zijn herbenoembaar.
Hun aantal mag niet lager zijn dan drie en niet hoger dan vijf.
De leden die de werkgevers vertegenwoordigen worden aangeduid door de werkgeversorganisaties die vertegenwoordigd zijn in de Hoge Raad, en het aantal van deze leden mag niet hoger zijn dan het aantal van de leden die de werknemers vertegenwoordigen.
E�n van de leden van het adviescomit� neemt het voorzitterschap op.
Voor elk lid van het adviescomit� wordt een plaatsvervanger aangeduid die het werkend lid vervangt wanneer dit verhinderd is.
In geval van onenigheid omtrent de aanduiding van de leden die de werkgevers vertegenwoordigen of van de leden die de werknemers vertegenwoordigen, beslist de Vaste Operationele Commissie.
Het adviescomit� stelt een huishoudelijk reglement op waarin ten minste de nadere regels zijn opgenomen betreffende het vereiste aanwezigheidsquorum om rechtsgeldig te kunnen vergaderen evenals de wijze waarop wordt vastgesteld dat een akkoord werd bereikt.
```

### wellbeing-at-work-code-2017 p-8d639bccfb1cee05a7823a72 (cited by lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02)

```text
Art. I.4-67.Het beroep schorst de beslissing van de [1 preventieadviseur-arbeidsarts]1. Dit geldt niet voor het medisch onderzoek van een werknemer met een veiligheidsfunctie, een functie met verhoogde waakzaamheid, of een activiteit die een risico op blootstelling aan ioniserende stralingen inhoudt of van een zwangere werkneemster of een werkneemster die borstvoeding geeft, die op een werkpost is tewerkgesteld waarvan de beoordeling uitwijst dat deze een activiteit met een specifiek risico betreft.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 6. - Tussentijdse tewerkstelling tijdens de overleg- en beroepsprocedures
```

### wellbeing-at-work-code-2017 p-afafa6cbbc22e933a9517959 (cited by lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02)

```text
Art. I.4-68.� 1. De werkgever tracht, overeenkomstig de aanbevelingen van de [1 preventieadviseur-arbeidsarts]1, zo snel mogelijk elke werknemer, voor wie op het formulier voor de gezondheidsbeoordeling aanbevelingen in die zin zijn aangetekend, te werk te stellen op een andere werkpost of aan een andere activiteit waarvan hij de tewerkstellingsvoorwaarden bepaalt.
De werkgever die in de onmogelijkheid verkeert om een andere werkpost of activiteit aan te bieden zoals bedoeld in het eerste lid, moet dit aan de [1 arts]1 sociaal inspecteur van de algemene directie TWW kunnen verantwoorden.
� 2. De werknemer die in beroep gaat, mag, tot de dag van de definitieve beslissing, geen enkele vorm van loonverlies lijden. Tijdens die periode neemt hij elk werk aan dat naar het oordeel van de [1 preventieadviseur-arbeidsarts]1 bij zijn gezondheidstoestand past.
� 3. Zolang er geen definitieve beslissing omtrent de arbeidsgeschiktheid van de werknemer genomen is, is de definitieve arbeidsongeschiktheid niet bewezen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 7. - Gevolgen van de definitieve beslissing van de [1 preventieadviseur-arbeidsarts]1
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-bcac5af17f6e4d21acf4396b (context by lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02)

```text
Art. I.4-69.� 1. Het is verboden een werknemer te werk te stellen of te blijven tewerkstellen aan een veiligheidsfunctie, een functie met verhoogde waakzaamheid of aan activiteiten waaraan een risico voor blootstelling aan ioniserende stralingen is verbonden wanneer hij hiervoor door de [1 preventieadviseur-arbeidsarts]1 ongeschikt werd verklaard.
� 2. Het is verboden werkneemsters, die door de [1 preventieadviseur-arbeidsarts]1 hiervoor ongeschikt werden verklaard, aan het werk te stellen of te houden op werkposten waarvan de beoordeling heeft aangetoond dat er een bijzonder risico bestaat voor zwangere werkneemsters en werkneemsters die borstvoeding geven en waarvoor een aanpassing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden ge�ist.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-b3173ce04eeb6838da805847 (context by lk-e62edb64-2df1-4ce9-b953-29f7c59c1a02)

```text
Art. I.4-66.� 1. Indien een arts tijdens de beroepsprocedure een deskundig onderzoek vraagt, mag de termijn voor het nemen van de beslissing de termijn van eenendertig werkdagen vanaf de dag waarop het beroep behandeld werd niet overschrijden.
Tijdens de definitieve zitting nemen de drie artsen een beslissing bij meerderheid van stemmen.
Indien de door de werknemer aangeduide behandelende arts of de [1 preventieadviseur-arbeidsarts]1 afwezig is en in geval er geen akkoord wordt bereikt onder de aanwezige artsen, neemt de [1 arts]1 sociaal inspecteur van de algemene directie TWW zelf de beslissing.
� 2. De medische beslissing wordt door de [1 arts]1 sociaal inspecteur van de algemene directie TWW opgetekend in een verslag dat door de aanwezige artsen wordt ondertekend en in het gezondheidsdossier van de werknemer wordt bewaard.
Een afschrift van het verslag van de beslissing wordt door de [1 rts]1anspecteur van de algemene directie TWW onmiddellijk aan de werkgever en aan de werknemer bezorgd.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-0e12552061c601bb9ce167ed (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-24.Elke klacht over beroepsfouten die de [1 preventieadviseur-arbeidsarts]1 worden verweten, wordt meegedeeld aan de betrokken [1 arts]1 sociaal inspecteur van de algemene directie TWW die, wanneer na onderzoek waaruit blijkt dat de klacht gegrond is, de [1 Orde der artsen]1 ervan in kennis stelt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK IV. - De verschillende vormen van gezondheidsbeoordeling
Afdeling 1. - Voorafgaande gezondheidsbeoordeling
```

### wellbeing-at-work-code-2017 p-3d60d2d9bd035017904681f4 (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-25.[1 � 1.]1 De werkgever onderwerpt de volgende werknemers aan een voorafgaande gezondheidsbeoordeling :
1� de werknemers die in dienst worden genomen om te worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico;
2� de werknemers die in dienst zijn en aan wie een andere functie wordt toegewezen in de onderneming of inrichting, waardoor zij worden tewerkgesteld in een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico, waarin zij voorheen niet waren tewerkgesteld of waardoor zij voor het eerst in dergelijke functie of aan dergelijke activiteit worden tewerkgesteld.
De bepaling van het eerste lid, 2� is niet van toepassing indien de wijziging van functie het gevolg is van de toepassing van de bepalingen van hoofdstuk VI van deze titel.
[1 � 2. De werknemers die onderworpen zijn aan een voorafgaande gezondheidsbeoordeling overeenkomstig � 1, worden in elk geval na 12 maanden aan een periodieke gezondheidsbeoordeling onderworpen, om de gevoeligheid van de werknemer voor het specifieke risico waaraan hij is blootgesteld na te gaan. Vervolgens geldt de vastgelegde frequentie in functie van het risico zoals bedoeld in bijlage I.4-5.]1
----------
(1)<KB 2019-05-14/07, art. 8, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-326a95144945babc1fb4d3fa (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-26.Bij de voorafgaande gezondheidsbeoordeling neemt de [1 preventieadviseur-arbeidsarts]1 zijn beslissing betreffende de geschiktheid van de werknemer, en deelt hij ze mee aan de werknemer en de werkgever, op ��n van de volgende ogenblikken :
1� in het geval bedoeld in artikel I.4-25, 1�, vooraleer de werknemer effectief tewerkgesteld wordt in de desbetreffende functie of aan de desbetreffende activiteit;
2� in het geval bedoeld in artikel I.4-25, 2�, vooraleer de wijziging van de functie of activiteit wordt doorgevoerd en voor zover deze wijziging effectief gebeurt, onder voorbehoud van de beslissing van de [1 preventieadviseur-arbeidsarts]1.
In afwijking van het eerste lid, 1� mogen de voorafgaande gezondheidsbeoordeling en de betekening van de beslissing ook gebeuren vooraleer de arbeidsovereenkomst gesloten wordt, voor zover deze gezondheidsbeoordeling de laatste stap is in de procedure van werving en selectie en de arbeidsovereenkomst, onder voorbehoud van de beslissing van de [1 preventieadviseur-arbeidsarts]1, effectief tot stand komt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-0c107c1f71e1ccd68ad25317 (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-27.� 1. De voorafgaande gezondheidsbeoordeling bevat minstens volgende handelingen :
1� het uitvoeren en het optekenen van de beroepsanamnese en de medische voorgeschiedenis van de werknemer;
2� een klinisch onderzoek van de algemene gezondheidstoestand en biometrische onderzoeken indien de [1 preventieadviseur-arbeidsarts]1 dit noodzakelijk acht;
3� de opsporing van afwijkingen en contra-indicaties om de werkpost in te nemen of de activiteit daadwerkelijk uit te oefenen.
� 2. Deze beoordeling wordt aangevuld met de volgende bijkomende handelingen indien specifieke reglementaire bepalingen van de codex zulks vaststellen :
1� een gericht onderzoek of gerichte functionele tests toegespitst op de betrokken fysiologische systemen die moeten onderzocht worden omwille van de aard van de blootstelling of de vereisten van de uit te voeren activiteiten. De gekozen onderzoekstechnieken beantwoorden aan de beroepsnormen inzake veiligheid;
2� een specifiek biologisch toezicht waarbij betrouwbare en gevalideerde indicatoren gebruikt worden die specifiek zijn voor het chemisch agens en zijn metabolieten of voor het biologisch agens;
3� een test naar vroegtijdige en omkeerbare effecten ten gevolge van de blootstelling, bedoeld om het risico op te sporen;
4� een radiografisch onderzoek van de borstorganen indien dit vooraf gerechtvaardigd werd volgens de principes, bepaald in artikel 51 van het algemeen reglement ioniserende stralingen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-d695d723f611a7a35a610896 (cited by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-28.De [1 preventieadviseur-arbeidsarts]1 mag de in artikel I.4-25 bedoelde kandidaten en werknemers vrijstellen van alle of een deel van de handelingen die deel uitmaken van de voorafgaande gezondheidsbeoordeling indien zij deze onlangs hebben ondergaan, mits :
1� hij in kennis wordt gesteld van het resultaat van deze handelingen;
2� de tijdspanne die verstreken is sinds de uitvoering van die handelingen niet groter is dan het tijdsverloop tussen de periodieke gezondheidsbeoordelingen die worden voorzien voor de werknemers die een gelijkaardige werkpost bezetten of een gelijkaardige activiteit met welbepaald risico uitoefenen en onderworpen zijn aan het gezondheidstoezicht.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. [1 - Periodiek gezondheidstoezicht]1
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-f3a0737f90dc168cbe7e7a5f (context by lk-e6fb65d1-cea3-4e25-b85b-c5ceb66195aa)

```text
Art. I.4-29.[1 De werknemers bedoeld in artikel I.4-3, � 1 worden aan een periodiek gezondheidstoezicht onderworpen zoals bepaald in bijlage I.4-5.]1
----------
(1)<KB 2019-05-14/07, art. 9, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-46c0052a3dd4d3e67ad3d1b2 (context by lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895)

```text
Art. I.4-33.� 1. Op grond van de resultaten van de periodieke gezondheidsbeoordeling, en wanneer de gezondheidstoestand van de werknemer dit vereist, stelt de [1 preventieadviseur-arbeidsarts]1 aan de werkgever alle gepaste individuele en collectieve preventie- of beschermingsmaatregelen voor.
� 2. Die maatregelen kunnen er in bestaan :
1� de duur, intensiteit of frequentie van de blootstelling aan dergelijke agentia of belasting te verminderen;
2� een herinrichting of aanpassing van de werkpost of activiteit en/of de werkmethodes en/of de arbeidsomstandigheden voor te stellen;
3� vorming of informatie te verstrekken over de algemene preventie- en beschermingsmaatregelen die moeten worden toegepast;
4� de gezondheid te beoordelen van alle werknemers die een analoge blootstelling hebben ondergaan of die werden tewerkgesteld aan gelijkaardige activiteiten;
5� de risicoanalyse opnieuw uit te voeren met betrekking tot de specifieke risico's van de werkpost of activiteit, inzonderheid bij toepassing van een nieuwe techniek, het gebruik van een nieuw product of de verhoging van het werkritme;
6� de betrokken werknemer niet meer bloot te stellen aan een agens of belasting bedoeld in artikel I.4-1, � 2, 3� of de werknemer tijdelijk over te plaatsen van zijn werkpost of de uitgeoefende activiteit.
De maatregelen betreffende elke individuele werknemer worden genomen overeenkomstig de bepalingen van hoofdstuk V van deze titel die de beslissingen van de [1 preventieadviseur-arbeidsarts]1 regelen.
De collectieve maatregelen die genomen zijn worden ter kennis gebracht van het Comit�.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - Onderzoek bij werkhervatting [1 ...]1
----------
(1)<KB 2025-12-17/05, art. 3, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-32946baade452e2bca4537df (cited by lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895)

```text
Art. I.4-34.Na minstens vier opeenvolgende weken afwezigheid wegens om het even welke ziekte, aandoening of ongeval of wegens bevalling, worden de werknemers tewerkgesteld aan een veiligheidsfunctie, een functie met verhoogde waakzaamheid of een activiteit met welbepaald risico verplicht aan een onderzoek bij werkhervatting onderworpen. Mits toestemming van de werknemer kan de [1 preventieadviseur-arbeidsarts]1 overleg plegen met de behandelende arts en/of de adviserend [1 arts]1.
Op verzoek van de werknemer of wanneer de [1 preventieadviseur-arbeidsarts]1 het nodig oordeelt wegens de aard van de ziekte, de aandoening of het ongeval, kan het onderzoek bij werkhervatting plaatsvinden na een afwezigheid van kortere duur.
Dit onderzoek gebeurt ten vroegste op de dag waarop het werk of de dienst wordt hernomen en ten laatste op de tiende werkdag daarna.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-c198baaab7a8d2f41c387fd3 (cited by lk-eef1b6a2-aa2a-42b0-817a-8fcd1d2f4895)

```text
Art. I.4-35.Het onderzoek bij werkhervatting moet de [1 preventieadviseur-arbeidsarts]1 in staat stellen na te gaan of de werknemer nog steeds geschikt is voor de werkpost die hij voordien bezette of de activiteit die hij voordien uitoefende, en in geval van ongeschiktheid, de in artikel I.4-33 bedoelde gepaste preventie- of beschermingsmaatregelen te nemen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3/1. [1 Preventie van uitval]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 3, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-0cc428d46f5d5b6b68f55d2c (context by lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-55. De werknemers moeten de in dit hoofdstuk bedoelde sociale voorzieningen die hen ter beschikking worden gesteld gebruiken op het einde van de arbeidstijd en, in voorkomend geval, vooraleer de maaltijd te gebruiken.
Afdeling 4. - Toiletten
```

### wellbeing-at-work-code-2017 p-9b4654d1be7d731c6e4b65c6 (cited by lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-56. De toiletten bestaan uit ��n of meerdere individuele wc's en desgevallend urinoirs, samen met ��n of meerdere wastafels.
De toiletten zijn volledig gescheiden voor mannen en vrouwen, en bevinden zich dicht bij hun werkpost, de rustlokalen, de kleedkamers en de douches.
De werknemers moeten zich vrij naar de toiletten kunnen begeven.
```

### wellbeing-at-work-code-2017 p-5b675885483b339dec519e21 (cited by lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-57. Het aantal individuele wc's bedraagt tenminste 1 per 15 mannelijke werknemers die gelijktijdig worden tewerkgesteld en ten minste 1 per 15 vrouwelijke werknemers die gelijktijdig worden tewerkgesteld.
De individuele wc's voor de mannelijke werknemers kunnen worden vervangen door urinoirs, op voorwaarde dat het aantal individuele wc's ten minste 1 bedraagt per 25 mannelijke werknemers die gelijktijdig worden tewerkgesteld.
Per vier wc's of urinoirs is er ��n wastafel.
Afdeling 5. - Refters
```

### wellbeing-at-work-code-2017 p-2baf0f771f56030dcdc825f1 (context by lk-f1119b6b-4a30-4a2b-8e88-6d476484df42)

```text
Art. III.1-58.De refters worden ingericht in ��n of meer lokalen, volledig afgescheiden van de arbeidsplaats.
De werkgever moet geen refter ten behoeve van de werknemers inrichten indien hij daarover het akkoord bekomen heeft van het Comit�.
De werkgever mag toelaten dat werknemers die tewerkgesteld worden in eenzelfde kantoorruimte, daar de maaltijd gebruiken, voor zover de hygi�ne te allen tijde gewaarborgd is en de [1 preventieadviseur-arbeidsarts]1 en het Comit� over deze mogelijkheid een voorafgaand akkoord hebben gegeven.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-404d345fd16acbe23eedcf45 (cited by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-45.Dit hoofdstuk is van toepassing op de beslissingen van de [1 preventieadviseur-arbeidsarts]1 betreffende de beoordeling van de gezondheid in het kader van de preventieve medische onderzoeken bedoeld in artikel I.4-15, met uitzondering van de beslissingen van de [1 preventieadviseur-arbeidsarts]1 naar aanleiding van een re-integratiebeoordeling van de werknemer voor wie hij een re-integratieverzoek overeenkomstig artikel I.4-73 heeft ontvangen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. - Formulier voor de gezondheidsbeoordeling
```

### wellbeing-at-work-code-2017 p-611c88be207cac9a57b46af5 (cited by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-46.Het formulier voor de gezondheidsbeoordeling, [2 waarvan het model op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]2, is het document waarmee de [1 preventieadviseur-arbeidsarts]1 zijn beslissing na elk preventief medisch onderzoek meedeelt.
[2 ...]2
Zodra hij beschikt over alle beoordelingselementen, en meer bepaald over de resultaten van de handelingen bedoeld in artikel I.4-27, en nadat de maatregelen bedoeld in de artikelen I.4-53 tot I.4-56 werden getroffen, vult de [1 preventieadviseur-arbeidsarts]1 dit document [2 ...]2 in.
[2 De preventieadviseur-arbeidsarts bezorgt dit document aan de werkgever en de werknemer, op een manier die de vertrouwelijkheid van de medische en persoonsgegevens waarborgt. Hij voegt het ook toe aan het gezondheidsdossier van de werknemer, overeenkomstig artikel I.4-85.]2
Het formulier voor de gezondheidsbeoordeling mag geen enkele aanwijzing over de diagnose bevatten, noch enige andere formulering die de eerbiediging van de persoonlijke levenssfeer in het gedrang zou kunnen brengen.
Elke beperking inzake de arbeidsgeschiktheid vermeld op het formulier voor de gezondheidsbeoordeling gaat vergezeld van preventieve maatregelen zoals bedoeld in artikel I.4-33.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 23, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-20166f412ccd609056b9f018 (cited by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-47.Indien het gaat om een voorafgaande gezondheidsbeoordeling van een kandidaat of een werknemer, vermeldt de [1 preventieadviseur-arbeidsarts]1 op het formulier voor de gezondheidsbeoordeling dat de kandidaat of de werknemer ofwel voldoende arbeidsgeschikt is, ofwel definitief of voor een periode die hij bepaalt ongeschikt is.
De [1 preventieadviseur-arbeidsarts]1 motiveert elke verklaring tot arbeidsongeschiktheid die resulteert uit een voorafgaande gezondheidsbeoordeling. Om de gezondheidstoestand van de kandidaat of van de werknemer beter aan te passen aan en af te stemmen op een andere mogelijkheid van tewerkstelling, kan, op hun verzoek, de [1 preventieadviseur-arbeidsarts]1 de gegevens die deze beslissing tot arbeidsongeschiktheid staven naar de door de werknemer of door de kandidaat aangeduide behandelende arts zenden.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-32c2dba80223dc266dc93fe2 (cited by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-48.[1 Indien het gaat om een periodieke gezondheidsbeoordeling of een onderzoek bij werkhervatting van een werknemer die een veiligheidsfunctie of een functie met verhoogde waakzaamheid bekleedt ofwel belast is met een activiteit met een welbepaald risico verbonden aan de blootstelling aan ioniserende straling, vermeldt de preventieadviseur-arbeidsarts op het formulier voor de gezondheidsbeoordeling:
1� ofwel dat de werknemer in voldoende mate arbeidsgeschikt is;
2� ofwel dat het voor een periode die hij bepaalt verboden is de werknemer op de bewuste werkpost of activiteit te houden. In dat geval bepaalt hij op het formulier voor de gezondheidsbeoordeling de voorwaarden en modaliteiten waaraan het aangepast of ander werk moet beantwoorden;
3� ofwel dat het definitief verboden is de werknemer op de bewuste werkpost of activiteit te houden. In dat geval bepaalt hij op het formulier voor de gezondheidsbeoordeling de voorwaarden en modaliteiten waaraan het aangepast of ander werk moet beantwoorden;
4� ofwel dat de werknemer om medische redenen niet kan werken, en hem wordt aangeraden zijn behandelende arts te raadplegen.]1
----------
(1)<KB 2024-05-12/20, art. 24, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-72261d06cdbbe09cb7d225ac (cited by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-49.[1 Indien het om het even welk ander preventief medisch onderzoek betreft dan bedoeld in artikel I.4-47 en I.4-48, vermeldt de preventieadviseur-arbeidsarts op het formulier voor de gezondheidsbeoordeling:
1� ofwel dat de werknemer in voldoende mate arbeidsgeschikt is;
2� ofwel dat het aangeraden is dat de werknemer voor een periode die hij bepaalt aangepast of ander werk uitvoert. In dat geval bepaalt hij op het formulier voor de gezondheidsbeoordeling de voorwaarden en modaliteiten waaraan het aangepast of ander werk moet beantwoorden;
3� ofwel dat het aangeraden is dat de werknemer definitief aangepast of ander werk uitvoert. In dat geval bepaalt hij op het formulier voor de gezondheidsbeoordeling de voorwaarden en modaliteiten waaraan het aangepast of ander werk moet beantwoorden;
4� ofwel dat de werknemer om medische redenen niet kan werken, en hem wordt aangeraden zijn behandelende arts te raadplegen.]1
----------
(1)<KB 2024-05-12/20, art. 25, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-0ebe801779c198d9c04c60df (cited by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-50.Indien het gaat om een onderzoek van een zwangere werkneemster of een werkneemster die borstvoeding geeft, vermeldt de [1 preventieadviseur-arbeidsarts]1 op het formulier voor de gezondheidsbeoordeling dat de werkneemster :
1� ofwel voldoende geschikt is om haar activiteit zonder meer voort te zetten, of om haar activiteit voort te zetten onder de door hem bepaalde voorwaarden, of om de voorgestelde, nieuwe activiteit te verrichten voor een door hem bepaalde duur;
2� ofwel ongeschikt is om haar activiteit voort te zetten voor een door hem bepaalde duur of om de voorgestelde nieuwe activiteit te verrichten voor een door hem bepaalde duur en aldus verwijderd dient te worden;
3� [2 ofwel niet kan werken wegens een aandoening die geen verband houdt met de zwangerschap of de borstvoeding, en haar wordt aangeraden haar behandelende arts te raadplegen.]2
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 26, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-524c59adb6dade4e373aa1a5 (cited by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-51.Indien het gaat om een medisch onderzoek van een jongere op het werk zoals bedoeld in artikel X.3-12, of van een stagiair onderworpen aan een type van gezondheidstoezicht zoals bedoeld in boek X, titel 4, vermeldt de [1 preventieadviseur-arbeidsarts]1 op het formulier voor de gezondheidsbeoordeling ofwel dat de jongere of de stagiair voldoende geschikt is, ofwel dat de jongere of de stagiair geschikt is voor een betrekking waarvan hij de tewerkstellingsvoorwaarden bepaalt.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-18efc33d23202cd45e56069e (context by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-53.Vooraleer een tijdelijke of definitieve werkverandering van een werknemer voor te stellen of een beslissing tot arbeidsongeschiktheid te nemen, voert de [1 preventieadviseur-arbeidsarts]1 gepaste bijkomende onderzoeken uit, die ten laste vallen van de werkgever, inzonderheid wanneer de werknemer een aandoening heeft waarvan vermoed wordt dat ze beroepsgebonden is en waarvan de diagnose niet afdoende kon worden gesteld met de middelen bepaald voor de periodieke gezondheidsbeoordeling. Daarnaast doet de [1 preventieadviseur-arbeidsarts]1 navraag naar de sociale toestand van de werknemer, maakt hij een nieuwe risicoanalyse en onderzoekt hij ter plaatse welke maatregelen en aanpassingen het mogelijk zouden maken om de werknemer zijn werkpost of activiteit te laten behouden, rekening houdend met zijn mogelijkheden. De werknemer kan zich daarbij laten bijstaan door een werknemersvertegenwoordiger van het Comit� of bij ontstentenis daarvan door een syndicale vertegenwoordiger van zijn keuze.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-47f89d724756c785e371c575 (cited by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-54.Wanneer de [1 preventieadviseur-arbeidsarts]1 oordeelt dat de werknemer zijn werkpost kan behouden of zijn activiteiten kan voortzetten, vermeldt hij op het formulier voor de gezondheidsbeoordeling [2 ...]2 welke maatregelen moeten worden genomen om zo snel mogelijk de risicofactoren tot een minimum te beperken door de preventiemaatregelen toe te passen overeenkomstig de risicoanalyse.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 27, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-98ad44cceb625a6f97c53e9e (context by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-55.De werkgever, de [1 preventieadviseur-arbeidsarts]1, en in voorkomend geval andere preventieadviseurs, de werknemer en de werknemersvertegenwoordigers in het Comit�, of bij ontstentenis van het Comit�, de vakbondsafgevaardigden van zijn keuze plegen voorafgaandelijk overleg over de mogelijkheden voor ander werk en de maatregelen voor aanpassing van de werkposten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-ceb07e53b3162b87e6a60451 (context by lk-f329de0c-158e-4dcb-a9f9-54d317772965)

```text
Art. I.4-52.De werkgever rangschikt de formulieren voor de gezondheidsbeoordeling per werknemer. Zolang deze in de onderneming tewerkgesteld is, houdt de werkgever minstens de formulieren van de drie laatste jaren bij alsook alle formulieren waarop aanbevelingen vermeld staan.
Hij houdt ze op elk ogenblik ter beschikking van de [1 met het toezicht belaste ambtenaar]1.
----------
(1)<KB 2019-05-14/07, art. 11, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. - V��r elke beslissing te nemen maatregelen
```

