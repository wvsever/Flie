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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.1,
  "detail": "run by the remote factory executor at 998796909882ec5698edeb161bcc020234751c1d"
 }
]
```

## lk-f2e26f9a-4834-412e-be65-27ef0749911f

- inputSha256: `3be9d3299e41fbdfa84291d6d9518778b9e1770e0fcc37e957491ff50c7e30b1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-29fca285325490240506693a (context), wellbeing-at-work-code-2017/p-32b2b19009bb24d4edb37aae (cited), wellbeing-at-work-code-2017/p-ad10a47392abdb9656cf827e (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2e26f9a-4834-412e-be65-27ef0749911f","kind":"obligation","title":"Art. IV.3-7, 4°: workers may ride on mechanically driven mobile work equipment only on safe places specially fitted for it, and where work must be done during movement the speed is adapted as needed (Code art. IV.3-7)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"De werkgever treft de nodige maatregelen opdat de mobiele arbeidsmiddelen worden gebruikt in overeenstemming met volgende specifieke bepalingen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"het meerijden van werknemers op mechanisch voortbewogen mobiele arbeidsmiddelen is slechts toegestaan op speciaal daartoe ingerichte veilige plaatsen."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"Als tijdens de verplaatsing werkzaamheden moeten worden uitgevoerd, moet de snelheid zo nodig worden aangepast;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers use mobile work equipment: the employer takes the necessary measures so that mobile work equipment is used in line with the specific rules of art. IV.3-7.","evidenceIds":["e1"]},"action":{"text":"Ensures workers ride on mechanically driven mobile work equipment only on safe places specially fitted for that purpose; and, where work must be carried out during movement, ensures the speed is adapted as needed.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-698d9fb5b33b88363934cf95dffaebc4 (wellbeing-at-work-code-2017). Passage: p-32b2b19009bb24d4edb37aae (Art. IV.3-7).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 10 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Relevance to Flie: none directly; this is a rule on how equipment is used on site.","LR5 improvement 2026-12-10: split from the compound record lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e (art. IV.3-7), which two independent reviews found had filed points 2° to 5° as conditions of the driver-training duty although art. IV.3-7 lists five parallel duties; this record states point 4° only. The original keeps its text and history.","LR5 improvement 2026-12-10: the speed sentence of point 4° ('Als tijdens de verplaatsing werkzaamheden moeten worden uitgevoerd, moet de snelheid zo nodig worden aangepast') moved from conditions into the action as a second, conditional duty, after two independent reviews found that filing it as a condition made the riding rule apply only when work is done during movement. The two limbs stay in one record because art. IV.3-7 states them together as point 4°, as the record for point 3° does.","Not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: point 4° of art. IV.3-7, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. IV.3-7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f6e5f11a-59c9-41a1-92f6-0fe10ff8d4ad

- inputSha256: `ea8eb3c1366a41651c4adecfa6501e3f0a903621e1400e9a42f63b8bb2ce0d4d`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-29fca285325490240506693a (context), wellbeing-at-work-code-2017/p-32b2b19009bb24d4edb37aae (cited), wellbeing-at-work-code-2017/p-ad10a47392abdb9656cf827e (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6e5f11a-59c9-41a1-92f6-0fe10ff8d4ad","kind":"obligation","title":"Art. IV.3-7, 2°: where work equipment moves within a work zone, the employer takes the necessary measures so that adequate traffic rules are set and followed (Code art. IV.3-7)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"De werkgever treft de nodige maatregelen opdat de mobiele arbeidsmiddelen worden gebruikt in overeenstemming met volgende specifieke bepalingen:"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-32b2b19009bb24d4edb37aae","quote":"wanneer een arbeidsmiddel zich binnen een werkzone beweegt, moeten adequate verkeersregels worden vastgesteld en nageleefd;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer whose workers use mobile work equipment: the employer takes the necessary measures so that mobile work equipment is used in line with the specific rules of art. IV.3-7.","evidenceIds":["e1"]},"action":{"text":"Ensures adequate traffic rules are set and followed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies when work equipment moves within a work zone.","evidenceIds":["e2"]}],"limitations":["Research package rq-698d9fb5b33b88363934cf95dffaebc4 (wellbeing-at-work-code-2017). Passage: p-32b2b19009bb24d4edb37aae (Art. IV.3-7).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 10 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The Code passage read does not say what the traffic rules must contain. Relevance to Flie: none directly; this is a site organisation measure, and Flie must not present a site note as compliance.","LR5 improvement 2026-12-10: split from the compound record lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e (art. IV.3-7), which two independent reviews found had filed points 2° to 5° as conditions of the driver-training duty although art. IV.3-7 lists five parallel duties; this record states point 2° only. The original keeps its text and history.","Not legal advice and not an executable rule; empty claim arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a3fea9c4-80e8-4fce-a244-a4f677898e3e","evidenceIds":["e1","e2"],"note":"Atomic successor: point 2° of art. IV.3-7, taken from the same passage as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. IV.3-7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1bd810b9-2e18-4806-bb5e-09238ad94274

- inputSha256: `deb3dbe4ed53416bf29d9fbeb416f290caa0881bab5258efd87130ec6135903b`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-690dc0e78e656e6b099b5ee3 (context), wellbeing-at-work-code-2017/p-09b6008e51af2a9473e64f65 (cited), wellbeing-at-work-code-2017/p-82f621a833e856a9a8297de7 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1bd810b9-2e18-4806-bb5e-09238ad94274","kind":"obligation","title":"Codex on well-being at work art. IV.5-15: only workers who have acquired the knowledge and skills of art. IV.5-14 may work on a scaffold or help erect, dismantle or alter it, and they follow the assembly scheme and the instruction note","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-09b6008e51af2a9473e64f65","quote":"Alleen werknemers die de in artikel IV.5-14 bedoelde kennis en vaardigheden hebben verworven mogen op een steiger werken of meewerken aan de montage, de demontage of het ombouwen ervan."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-09b6008e51af2a9473e64f65","quote":"De werknemers moeten de instructies naleven die voorkomen in het montage-, demontage- en ombouwschema"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers and workers on scaffolds.","evidenceIds":["e1"]},"action":{"text":"Allow only trained workers to work on a scaffold or take part in its erection, dismantling or alteration; workers follow the scheme and the instruction note.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-de722190374ebc9715669009f8143825 (wellbeing-at-work-code-2017). Assigned passages p-09b6008e51af2a9473e64f65.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. IV.5-14 (context, not assigned) lists the training content; it is summarised in the regulatory register (REG-1f24a830) and was not turned into a proposition here.","For Flie: a per-worker scaffold training record with an office warning is possible; it must never block check-in.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e3"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. IV.5-15."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3a9f5bf7-5c62-4c8e-a45d-c83e8abadd98

- inputSha256: `2a8e407899801b4b77361696f11e99e9d43f83fee38474e9c3f985a9d8ac3e52`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-734670898330594a72b68665 (context), wellbeing-at-work-code-2017/p-420c1171c6e51b8783b725d8 (cited), wellbeing-at-work-code-2017/p-d00fbcc373fc1768252c4a41 (context), wellbeing-at-work-code-2017/p-d2a0708a07465d43696a1539 (cited), wellbeing-at-work-code-2017/p-164ac1f41e2e040aee5046e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a9f5bf7-5c62-4c8e-a45d-c83e8abadd98","kind":"obligation","title":"Workers wear work clothing during their normal activities when these are soiling and need no protective clothing; the employer provides it free of charge from the start of the work, renews it in good time and stays its owner, involves the competent prevention adviser and the Committee in choosing it, and a collective agreement may set its nature, renewal frequency or an allowance; clothing meant to protect against risks is PPE (Codex arts. IX.3-1 and IX.3-3)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden en zorgt ten gepaste tijde voor de hernieuwing ervan. Hij blijft eigenaar van die werkkledij."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"betrekt de werkgever de bevoegde preventieadviseur alsook het Comit"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"kan een collectieve arbeidsovereenkomst nadere regels bepalen betreffende de aard van de werkkledij en de frequentie voor de hernieuwing ervan, of een premie of vergoeding vaststellen voor het aanschaffen of hernieuwen van deze werkkledij."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"<KB 2023-06-11/05, art. 4, 025; Inwerkingtreding : 01-08-2023>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"(2)<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d2a0708a07465d43696a1539","quote":"<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-420c1171c6e51b8783b725d8","quote":"<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>"}],"actor":{"text":"Employer whose workers carry out soiling activities.","evidenceIds":["e1","e3"]},"action":{"text":"Provide work clothing free of charge from the start of the work, renew it in good time and remain its owner; involve the competent prevention adviser and the Committee in its choice. Workers wear it during normal activities.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Applies where the activities are soiling and carry no risks requiring protective clothing; clothing meant to protect against risks is PPE governed by title 2.","evidenceIds":["e1","e2"]},{"text":"A collective labour agreement may set further rules on the type and renewal frequency or an allowance for buying or renewing it.","evidenceIds":["e5"]}],"timing":[{"text":"According to the Justel amendment notes (annotations, not rule text), art. IX.3-3 was replaced by the royal decree of 11 June 2023 with effect from 1 August 2023, and its opening words were changed by the royal decree of 12 May 2024 with effect from 20 June 2024.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-420c1171c6e51b8783b725d8, p-d2a0708a07465d43696a1539.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. IX.3-1 § 2 (uniforms prescribed by royal decree or a generally binding agreement are not work clothing unless also meant against soiling) is noted but not separately analysed. Whether a PC 124 collective agreement sets work-clothing rules or allowances was not checked here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e8","e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. IX.3-3, Art. IX.3-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-0580c936-4ac0-4f5c-b8c7-36d7e9934e96

- inputSha256: `373bde2f8acf2ad6944735552ede3f1daec56d5dfd5b3db1787847e20c7e28da`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-d2a0708a07465d43696a1539 (context), wellbeing-at-work-code-2017/p-164ac1f41e2e040aee5046e2 (cited), wellbeing-at-work-code-2017/p-5e54b71b444a53fd32f553f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0580c936-4ac0-4f5c-b8c7-36d7e9934e96","kind":"prohibition","title":"The employer cleans, repairs and maintains work clothing at its own cost with as little allergenic products as possible, and may not leave this to the worker even against an allowance, unless a collective agreement allows it where the risk analysis shows no risk from taking the clothing home, the prevention adviser and the Committee advised beforehand and the workers received instructions (Codex art. IX.3-4)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"De werkgever zorgt, of laat op zijn kosten zorgen, voor de reiniging van de werkkledij door middel van producten die zo weinig mogelijk allergeen zijn en voor de herstelling en het onderhoud in de normale staat van gebruik."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"Het is verboden de werknemer zelf te laten instaan voor de reiniging, de herstelling en het onderhoud van zijn werkkledij, zelfs tegen de betaling van een premie of vergoeding."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"kan een collectieve arbeidsovereenkomst toelaten dat de werknemers zelf instaan voor de reiniging, de herstelling en het onderhoud van hun werkkledij tegen betaling van een premie of vergoeding, indien de volgende voorwaarden worden vervuld:"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"geen risico kunnen vormen voor de werknemer, andere personen of het milieu, indien de werknemer deze werkkledij mee naar huis neemt;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"geven een voorafgaand advies over de toelating voor de werknemer om zelf in te staan voor de reiniging, de herstelling of het onderhoud van de werkkledij;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"de werknemers hebben de nodige instructies ontvangen om de reiniging, de herstelling en het onderhoud van de werkkledij adequaat te verrichten."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"blijven van toepassing na die datum, voor zover de werkgever de bepalingen van deze paragraaf toepast."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"r 1 augustus 2023, blijven van toepassing na die datum"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"die zijn opgenomen in een algemeen verbindend verklaarde collectieve arbeidsovereenkomst die werd gesloten"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-164ac1f41e2e040aee5046e2","quote":"<KB 2023-06-11/05, art. 5, 025; Inwerkingtreding : 01-08-2023>"}],"actor":{"text":"Employer providing work clothing.","evidenceIds":["e1"]},"action":{"text":"Clean (with products as little allergenic as possible), repair and maintain work clothing at its own cost; do not make the worker responsible for it, even against an allowance.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"A collective agreement may allow workers to do it themselves against an allowance if the risk analysis shows the substances on the clothing pose no risk when taken home, the competent prevention adviser and the Committee advised beforehand, and the workers received the necessary instructions.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Provisions on self-cleaning in generally binding collective agreements concluded before 1 August 2023 remain applicable, provided the employer applies this paragraph.","evidenceIds":["e7","e8","e9"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-164ac1f41e2e040aee5046e2.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Whether a PC 124 or company collective agreement makes use of this exception was not checked. Allowances for work clothing may have payroll and social-security effects not read here.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. IX.3-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-64b3313d-8c67-41a7-98ea-24116d1886da

- inputSha256: `9b635f1460cc3350c193e868ea6c6c1a2dae05693cd05e2ea622d26e37a78710`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-164ac1f41e2e040aee5046e2 (context), wellbeing-at-work-code-2017/p-5e54b71b444a53fd32f553f0 (cited), wellbeing-at-work-code-2017/p-8c46bd367e83ac087cdcd339 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64b3313d-8c67-41a7-98ea-24116d1886da","kind":"prohibition","title":"Taking work clothing home is prohibited, except where activities take place at different workplaces, the ban is not feasible for organisational reasons and a risk analysis shows the clothing poses no risk to the worker, others or the environment, or where a collective agreement under art. IX.3-4 § 3 applies (Codex art. IX.3-5)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5e54b71b444a53fd32f553f0","quote":"Het is verboden de werkkledij mee naar huis te nemen."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5e54b71b444a53fd32f553f0","quote":"de activiteiten worden op verschillende arbeidsplaatsen uitgeoefend;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5e54b71b444a53fd32f553f0","quote":"het verbod is om organisatorische redenen niet uitvoerbaar;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5e54b71b444a53fd32f553f0","quote":"blijkt dat de werkkledij geen risico vormt voor de werknemer, andere personen of het leefmilieu]1."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5e54b71b444a53fd32f553f0","quote":"de werkkledij mee naar huis nemen ingeval een collectieve arbeidsovereenkomst zoals bedoeld in artikel IX.3-4,"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5e54b71b444a53fd32f553f0","quote":"<KB 2023-06-11/05, art. 6, 025; Inwerkingtreding : 01-08-2023>"}],"actor":{"text":"Workers provided with work clothing; their employer.","evidenceIds":["e1"]},"action":{"text":"Do not take work clothing home.","evidenceIds":["e1"]},"exceptions":[{"text":"Allowed when all three apply: activities at different workplaces; the ban is organisationally not feasible; a risk analysis shows no risk to the worker, others or the environment.","evidenceIds":["e2","e3","e4"]},{"text":"Also allowed where a collective agreement under art. IX.3-4 § 3 applies.","evidenceIds":["e5"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-5e54b71b444a53fd32f553f0.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Construction work on changing sites will often meet the first two conditions; the risk analysis remains the employer's. Flie should not decide this.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-01","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. IX.3-5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-933e74e0-8b43-485b-a879-9b69ce4d5f39

- inputSha256: `bc0f52ad93deb52f91d427e81f1aa75f9f6ecf1902e4863846c7b4fad5b81152`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-ae1e8c3ca12d197ca7c4ad45 (context), wellbeing-at-work-code-2017/p-47f36fc23b1835e765ca1d44 (cited), wellbeing-at-work-code-2017/p-444a980b5e9180fe44cd4c72 (cited), wellbeing-at-work-code-2017/p-60054fd6a397ab82fee7ba0f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-933e74e0-8b43-485b-a879-9b69ce4d5f39","kind":"obligation","title":"Codex on well-being at work arts. V.4-18 and V.4-19: a worker who did medium or heavy work at a relative overpressure above 1,200 hPa may return to a hyperbaric environment or to heavy or medium work within 12 hours after decompression only with the occupational physician's consent; a worker regularly working at an absolute overpressure above 1,200 hPa gets an uninterrupted rest period of 48 hours every week","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f36fc23b1835e765ca1d44","quote":"onder een relatieve overdruk van meer dan 1.200 hectopascal mag enkel met de toestemming van de"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f36fc23b1835e765ca1d44","quote":"binnen een termijn van 12 uur na de uitschutting opnieuw in een hyperbare omgeving worden toegelaten of met zwaar of halfzwaar werk worden belast."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-444a980b5e9180fe44cd4c72","quote":"De werkgever moet elke werknemer die geregeld onder een volstrekte overdruk van meer dan 1.200 hectopascal werkt, wekelijks een ononderbroken rustperiode van 48 uur toekennen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f36fc23b1835e765ca1d44","quote":"De werknemer die halfzwaar of zwaar werk heeft verricht"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-47f36fc23b1835e765ca1d44","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer of workers in hyperbaric work.","evidenceIds":["e3","e4"]},"action":{"text":"Do not readmit the worker to hyperbaric or heavy work within 12 hours of decompression without the occupational physician's consent; grant a weekly uninterrupted 48-hour rest to workers regularly above 1,200 hPa.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The 12-hour rule applies after medium or heavy work at a relative overpressure above 1,200 hPa.","evidenceIds":["e4","e1"]}],"timing":[{"text":"12 hours after decompression; 48 hours uninterrupted rest per week.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Overpressure above 1,200 hPa (relative in art. V.4-18, absolute in art. V.4-19, as the text says).","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-6c82e1501d9c3af1dc797c1c2f1775af (wellbeing-at-work-code-2017). Assigned passages p-444a980b5e9180fe44cd4c72, p-47f36fc23b1835e765ca1d44.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Art. V.4-18 says relative overpressure and art. V.4-19 absolute overpressure; the difference is reproduced as written and was not interpreted.","Interaction with working-time law (rest periods) was not examined.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e5","e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. V.4-18, Art. V.4-19. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5

- inputSha256: `85748853c0b11d28c1e9c0bf875780be8a64944a803f4a1f271028d5146ae293`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-adf634ad0669bfbe42c9d5d1 (context), wellbeing-at-work-code-2017/p-faeebbfb9a2b6872ee2d0693 (cited), wellbeing-at-work-code-2017/p-d19da0564681c8f16d35afa8 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5","kind":"obligation","title":"Codex on well-being at work art. V.4-24: only divers holding a certificate of professional competence and a fitness certificate may carry out diving work; the certificate follows training by a recognised Belgian or foreign body (military diver certificates count as equivalent), and the fitness certificate is issued by a physician with specific diving experience under sector practice","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"Enkel de duikers die beschikken over het getuigschrift van beroepsbekwaamheid en een geschiktheidattest mogen duikwerkzaamheden uitvoeren."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"Deze opleiding wordt georganiseerd door een Belgische instelling die hiervoor erkend is volgens de gebruiken eigen aan de sector of door een buitenlandse instelling"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"Het getuigschrift van militair duiker wordt gelijkgesteld met het getuigschrift van beroepsbekwaamheid."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-faeebbfb9a2b6872ee2d0693","quote":"De arts die het geschiktheidattest uitreikt moet beschikken over een specifieke ervaring op het vlak van risico's verbonden aan duikwerkzaamheden"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers of divers and the divers themselves.","evidenceIds":["e1"]},"action":{"text":"Let only divers with a certificate of professional competence and a fitness certificate dive.","evidenceIds":["e1"]},"conditions":[{"text":"The certificate follows training by a recognised Belgian body or a foreign body recognised in its country; a military diver certificate is equivalent.","evidenceIds":["e2","e3"]},{"text":"The fitness certificate is issued by a physician with specific diving experience.","evidenceIds":["e4"]}],"limitations":["Research package rq-6c82e1501d9c3af1dc797c1c2f1775af (wellbeing-at-work-code-2017). Assigned passages p-faeebbfb9a2b6872ee2d0693.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Rare in small construction companies; recorded for completeness. Sector practice for recognition was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. V.4-24."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219

- inputSha256: `84aa7d9da5e26760e3e9e98103a5cafc6cdabde5cbd1cce2cd5cd69e8aedcbb4`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (cited), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (cited), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219","kind":"obligation","title":"Codex on well-being at work art. VI.3-38 § 3: unless the risk analysis shows it is unnecessary, asbestos work areas are marked off and signposted, accessible only to workers who need to enter, with places to eat and drink without contamination; work and protective clothing are stored apart from ordinary clothes and may not be taken home (laundered by the company or a specialised laundry in sealed packaging); showers are provided in dusty work; PPE is checked before and cleaned after each use; respirators are never permanent and limited to the strict minimum with rest breaks set after advice of the Committee and the occupational physician, individually fitted, with yearly fit tests and fit checks before each use","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"afgebakend en gesignaleerd met borden die het gevaar van asbest aanduiden"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"enkel de werknemers die ze voor hun werk of hun functie moeten betreden, hebben toegang tot deze plaatsen;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"Het is de werknemers verboden de werkkledij en beschermkledij buiten het bedrijf te brengen."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"In dat geval wordt de kledij in hermetisch gesloten verpakkingen vervoerd;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"indien het werk in een stoffige atmosfeer gebeurt, worden passende en adequate sanitaire voorzieningen met douches ter beschikking gesteld van de werknemers;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"voor ieder gebruik gecontroleerd en na ieder gebruik gereinigd en tijdig hersteld en vervangen;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"mag dit niet blijvend zijn en wordt het voor iedere werknemer tot het strikt noodzakelijke beperkt."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"worden rustpauzes voorzien, afhankelijk van de fysieke en klimatologische belasting."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"De bepaling van de rustperiodes gebeurt na voorafgaand advies van de leden van het Comit"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"en in samenspraak met de betrokken werknemers."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"<KB 2025-12-19/29, art. 20, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Every employer whose workers are exposed to asbestos.","evidenceIds":["e1"]},"action":{"text":"Mark off and signpost work areas and restrict access; provide uncontaminated places to eat and drink; keep work and protective clothing apart and inside the company; provide showers in dusty work; check and clean PPE; limit respirator use, with rest breaks and individually fitted respirators.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Rest periods are set after the prior advice of the Committee members and the occupational physician, in consultation with the workers concerned.","evidenceIds":["e12","e13"]}],"exceptions":[{"text":"These § 3 measures do not apply where the risk analysis shows they are unnecessary.","evidenceIds":["e1"]}],"timing":[{"text":"Fit tests yearly; fit checks before each use.","evidenceIds":["e11"]}],"limitations":["Research package rq-088a12889ab6324717d205eaac3460c0 (wellbeing-at-work-code-2017). Assigned passages p-4895cfdfd4bddcf0c4ddbb37, p-9bc0a7bc684cb62744262ee8.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The fit-test sentence was inserted by the royal decree of 19 December 2025 (in force 22 December 2025); the word 'vóór' is broken in the extraction, so evidence e11 ends before it.","For Flie: a yearly fit-test date per worker could be kept as an office reminder; Flie must not block check-in on it. Rest breaks with respirators are paid working time questions not settled here.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VI.3-38. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-706395b9-04f5-4b35-b086-de633fda7063

- inputSha256: `b7467905007aad3c8c18a74fe06c8f345aad0d6437347d7b39311c5b80bc07f0`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-68cf8520ac43b9878181fc89 (context), wellbeing-at-work-code-2017/p-f1e7ccc80eaf0f65cf67934e (cited), wellbeing-at-work-code-2017/p-0f3ab301be6e0c1122e6f2a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-706395b9-04f5-4b35-b086-de633fda7063","kind":"threshold","title":"Codex on well-being at work art. VI.3-68: the basic training for asbestos demolition and removal workers covers the art. VI.3-37 § 2 content, regulations, techniques and risks, equipment limiting fibre release, PPE, emergency and decontamination procedures and waste handling, ends with an evaluation and lasts at least 32 hours for removal workers and site managers or 8 hours for workers doing only simple operations; the yearly refresher lasts at least 8 hours and always includes correct use of respiratory protection; half of both is practical exercise simulating a removal site without asbestos","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"de technieken voor sloop en verwijdering van asbest of asbesthoudende materialen en de daaraan verbonden risico's voor het welzijn;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"De opleiding wordt afgesloten met een evaluatie van de deelnemers"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"32 uur voor werknemers belast met het slopen of verwijderen van asbest of asbesthoudende materialen en voor werfleiders;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"8 uur voor werknemers die uitsluitend eenvoudige handelingen verrichten zoals bedoeld in artikel VI.3-54."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"bevat in elk geval een module over het juiste gebruik van ademhalingsbescherming."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"De duur van de jaarlijkse bijscholing bedraagt ten minste 8 uur"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"zijn voor de helft gewijd aan praktijkoefeningen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"De basisopleiding heeft tot doel om aan werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f1e7ccc80eaf0f65cf67934e","quote":"<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"Workers carrying out asbestos demolition or removal, and site managers (and their employers).","evidenceIds":["e8"]},"action":{"text":"Follow a basic training with the listed content, ending with an evaluation, and a yearly refresher including respiratory protection.","evidenceIds":["e1","e2","e5","e6"]},"timing":[{"text":"Refresher every year.","evidenceIds":["e6"]}],"quantities":[{"text":"Basic training at least 32 hours (removal workers and site managers) or 8 hours (simple operations only); yearly refresher at least 8 hours; half of both practical.","evidenceIds":["e3","e4","e6","e7"]}],"limitations":["Research package rq-088a12889ab6324717d205eaac3460c0 (wellbeing-at-work-code-2017). Assigned passages p-f1e7ccc80eaf0f65cf67934e.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Article replaced by the royal decree of 19 December 2025 (in force 22 December 2025). Arts. VI.3-37 and VI.3-67 (who gives the training, proof of attendance) are summarised in the regulatory register (REG-1f24a830) and were not read for this proposition.","Overlap: existing proposition lk-cc437424-1686-4550-a92c-70dab1f9bca0 states the durations, the practical half and the respiratory-protection module of art. VI.3-68, together with art. VI.3-67, from the amending royal decree of 19 December 2025 (asbestos-codex-amendment-royal-decree-2025-12-19); this proposition adds the list of subjects and the final evaluation from the consolidated Codex.","For Flie: an asbestos training record per worker (basic course hours, last refresher date) with a yearly reminder fits the existing training-record idea; Flie must not block check-in or certify competence.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VI.3-68. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38

- inputSha256: `53931228ac1b863ec18d1498b58d0afc05cf3a01f864d76ec67af9bb1fb872b9`
- dependencyDigests: `{"lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0": "9379b43092bbf9703eb91f94bcf89801d512e795c8959251d874bdd98af4e977", "lk-deb1178f-c50d-4c9d-a04a-fae77829c236": "4173a7e33c8dfc41745f7e30654bd47a31a59eeab0a87a00d34e1f46b8947cfd"}`
- passages: wellbeing-at-work-code-2017/p-8662a5687d6e965715d351ce (cited), wellbeing-at-work-code-2017/p-4f0a5af4af88f5c5d4aff43c (cited), wellbeing-at-work-code-2017/p-978a7f39c401646ab7c828c8 (context), wellbeing-at-work-code-2017/p-2e13fc2b194c1e38eafd1c97 (context), welfare-act-1996/p-5c984489b05c2b8df2b5ed20 (context), welfare-act-1996/p-3ab1e924d89b64a881e5081a (cited), welfare-act-1996/p-d3b004e1ab151490adc1c667 (context), wellbeing-at-work-code-2017/p-255f3e3cc540e047213b6c92 (cited), wellbeing-at-work-code-2017/p-1cd3cdbc6e3098192a3d1c97 (cited), wellbeing-at-work-code-2017/p-19e1f3f34c95ff810de28a55 (context), wellbeing-at-work-code-2017/p-16f8037e5e50330c83281713 (cited), wellbeing-at-work-code-2017/p-411569aeacdc4f6bc15666f7 (context), wellbeing-at-work-code-2017/p-815fa7730379833a757b4fd9 (context), wellbeing-at-work-code-2017/p-72e97cdb7fbaa679f6b0c058 (cited), wellbeing-at-work-code-2017/p-26b62002128c9ed1198f9185 (context), wellbeing-at-work-code-2017/p-45a98a69b63c4a1f4588852e (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38","kind":"obligation","title":"Codex on well-being at work arts. VI.4-2, first paragraph, and VI.4-4: undertakings carrying out demolition or removal work in which significant quantities of asbestos may be released (art. 6bis, first and second paragraphs, of the Welfare Act; art. VI.4-1, 2°) must hold a recognition; to be recognised the applicant must be an EEA-established company with a certified quality system, technical and organisational competence for the techniques applied for, lasting cooperation with its staff, knowledge of the well-being legislation, a fixed storage place, only trained staff, at least three trained persons including a site manager for the sealed-zone technique, separate zones and site managers where several recognised companies share a site, no workers made available by another employer, only recognised subcontractors and the notifications of arts. VI.3-27 and VI.3-28","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4f0a5af4af88f5c5d4aff43c","quote":"De ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren zoals bedoeld in artikel 6bis"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4f0a5af4af88f5c5d4aff43c","quote":"moeten beschikken over een erkenning overeenkomstig de voorwaarden en modaliteiten bepaald in dit hoofdstuk."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8662a5687d6e965715d351ce","quote":"sloop- of verwijderingswerkzaamheden : sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"Om erkend te worden, voldoet de aanvrager aan de volgende voorwaarden"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"in overeenstemming met de Belgische wetgeving of met die van een andere lidstaat van de Europese Economische Ruimte en haar hoofdzetel binnen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"het bewijs leveren dat hij een kwaliteitsborgingsysteem toepast"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"het referentieel te kunnen naleven bedoeld in bijlage VI.4-2;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"Deze duurzame samenwerking wordt vermoed aanwezig te zijn indien de personen op wie de onderneming een beroep doet, met deze onderneming verbonden zijn door middel van een arbeidsovereenkomst van onbepaalde duur"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"kennis hebben van de wetgeving inzake welzijn op het werk, inzonderheid boek VI, titel 2 en 3 van deze codex en het koninklijk besluit van 25 januari 2001 betreffende de tijdelijke of mobiele bouwplaatsen;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"over een vaste plaats beschikken waar de technische installaties, arbeidsmiddelen en PBM worden opgeslagen;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"die de basisopleiding en de jaarlijkse bijscholingen bedoeld in de artikelen VI.3-67 tot VI.3-72 gevolgd hebben;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"minstens drie personen zoals bedoeld in 7"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"moeten de zones en taken van elke erkende onderneming duidelijk afgebakend zijn en moet elke erkende onderneming een eigen werfleider inzetten;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"geen beroep doen op ter beschikking gestelde werknemers voor het uitvoeren van de sloop- of verwijderingswerkzaamheden;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"indien de erkende onderneming een beroep doet op onderaanneming, moeten alle onderaannemers eveneens erkende ondernemingen zijn;"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"de meldingen doen overeenkomstig de artikelen VI.3-27 en VI.3-28."},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden."},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"mogen werkgevers die uitsluitend in hun eigen onderneming sloop- of verwijderingswerkzaamheden door middel van de techniek van de eenvoudige handelingen willen uitvoeren, deze werkzaamheden uitvoeren als zij voldoen aan de voorwaarden bedoeld in afdeling 2 en dit melden aan de algemene directie HUA."},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-255f3e3cc540e047213b6c92","quote":"<KB 2025-12-19/29, art. 43, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4f0a5af4af88f5c5d4aff43c","quote":"<KB 2025-12-19/29, art. 41, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1cd3cdbc6e3098192a3d1c97","quote":"<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-16f8037e5e50330c83281713","quote":"<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e26","sourceId":"wellbeing-at-work-code-2017","passageId":"p-72e97cdb7fbaa679f6b0c058","quote":"<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e27","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"},{"id":"e28","sourceId":"welfare-act-1996","passageId":"p-3ab1e924d89b64a881e5081a","quote":"<Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>"}],"actor":{"text":"Undertakings that carry out demolition or removal work in which significant quantities of asbestos may be released, as meant in art. 6bis, first and second paragraphs, of the Welfare Act (art. VI.4-1, 2°, gives the same meaning for this chapter).","evidenceIds":["e1","e3","e5"]},"action":{"text":"Hold a recognition granted under the conditions and modalities of Book VI, Title 4, chapter I; to be recognised, meet the conditions of art. VI.4-4, 1° to 12°.","evidenceIds":["e2","e6"]},"conditions":[{"text":"Scope: for this chapter, demolition or removal work means demolition or removal work in which significant quantities of asbestos may be released (art. VI.4-1, 2°), the threshold of art. 6bis of the Welfare Act, whose second paragraph requires an employer carrying out such work to be recognised and whose first paragraph requires every employer to call on a recognised undertaking for such work done in its undertaking. 'Significant quantities' is not quantified in the passages read.","evidenceIds":["e3","e4","e5"]},{"text":"Art. VI.4-4, 1° to 3°: be an undertaking established under Belgian law or the law of another EEA member state with its head office in a member state; prove, by a certificate of an accredited certification body, that it applies a quality assurance system meeting annex VI.4-1; show the technical and organisational competence to comply with the technical referential of annex VI.4-2 for the techniques named in the application.","evidenceIds":["e6","e7","e8","e9"]},{"text":"Art. VI.4-4, 4° to 6°: ensure lasting cooperation with the persons it uses, presumed for open-ended employment contracts, persons whose legal position is regulated unilaterally by the public authority, or partners named in the application; know the well-being legislation, in particular Book VI, Titles 2 and 3, of the Code and the royal decree of 25 January 2001 on temporary or mobile construction sites; have a fixed place where technical installations, work equipment and PPE are stored.","evidenceIds":["e10","e11","e12"]},{"text":"Art. VI.4-4, 7° to 9°: deploy for the work only persons under 4° who completed the basic training and annual refreshers of arts. VI.3-67 to VI.3-72; for the hermetically sealed zone technique deploy at least three such persons, at least one trained as site manager; where several recognised undertakings work on one site, delimit each one's zones and tasks clearly and let each deploy its own site manager.","evidenceIds":["e13","e14","e15"]},{"text":"Art. VI.4-4, 10° to 12°: do not use workers made available by another employer (ter beschikking gestelde werknemers) for the demolition or removal work; where it subcontracts, all subcontractors must also be recognised; make the notifications of arts. VI.3-27 and VI.3-28.","evidenceIds":["e16","e17","e18"]}],"exceptions":[{"text":"Asbestos demolition and removal is done only by undertakings recognised under Book VI, Title 4 (art. VI.3-50, first paragraph); by derogation, the simple operations of art. VI.3-54 may also be done by undertakings on the list of art. VI.4-23 and by employers that do them only in their own undertaking, meet the conditions of Section 2 and notify the HUA directorate (art. VI.3-50, second paragraph; art. VI.4-20, second paragraph). These routes are stated in lk-a9bbe44e-d9d7-48ce-a6d8-243ad6e1b0b1. Whether simple operations are works in which significant quantities of asbestos may be released is not stated in the texts read.","evidenceIds":["e19","e20","e21"]}],"timing":[{"text":"Art. VI.4-2 was replaced and art. VI.4-4 (opening words, 1°, 3°, 4° and new 7° to 12°) amended by the royal decree of 19 December 2025 (arts. 41 and 43), in force 22 December 2025.","evidenceIds":["e22"]}],"limitations":["Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy, wellbeing-at-work-code-2017, passages p-4f0a5af4af88f5c5d4aff43c (art. VI.4-2), p-255f3e3cc540e047213b6c92 (art. VI.4-4), p-8662a5687d6e965715d351ce (art. VI.4-1), p-16f8037e5e50330c83281713 (art. VI.3-50), p-72e97cdb7fbaa679f6b0c058 (art. VI.4-20)) and the Welfare Act of 4 August 1996 (welfare-act-1996, passage p-3ab1e924d89b64a881e5081a, art. 6bis). Amendments after those dates and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters, so some stop mid-phrase.","Art. 6bis of the Welfare Act is stated on its own in lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0 (first paragraph: call on a recognised undertaking) and lk-deb1178f-c50d-4c9d-a04a-fae77829c236 (second paragraph: the performing employer must be recognised), the successors of lk-1e26acac-3b30-4ca8-a73c-cb650dca10af. The restriction of art. VI.4-2, second paragraph (an employer recognised only for work in its own undertaking may not do such work for third parties) is a limit on the scope of such a recognition, not an exception to this duty; it is stated as a condition in lk-deb1178f-c50d-4c9d-a04a-fae77829c236 and not repeated here. The application procedure (art. VI.4-5) is stated in lk-1917d175-a48c-4fc8-90b0-2753cbab730b.","Annexes VI.4-1 (quality system) and VI.4-2 (technical referential) were not read for this record; the referential is partly stated in lk-de868649-83c3-4e2d-a304-72bbb714022f. Arts. VI.4-12 (recognition limited to the techniques in the recognition decision; list on the FPS website except own-undertaking employers), VI.4-13 (duration and renewal) and VI.4-14 to VI.4-17 (changes, supervision, lapse, suspension and withdrawal) were seen in context and are not stated here.","Overlap: conditions 4° and 7° to 12° of art. VI.4-4 are also stated, from the amending royal decree of 19 December 2025, in the successors of lk-370dc726-e0bf-4284-b1b0-f8cf59f32248 (lk-2f529a8b-1c7d-4c65-90a1-4c6bf85fe1a2, lk-2a786cd3-fc85-4fc7-a773-cc95eb27b2f6, lk-13f83b20-7a98-4a63-a650-fdba87fe650d, lk-8c925c0e-e6f3-475b-907d-ec08b4335c91, lk-0fe7b2c4-a28c-41d9-9184-c88e037142fa, lk-8d0b4bfe-0349-4c8c-82c6-1a527aef95c1). This record keeps them as part of the full list of recognition conditions in the consolidated Code.","'Ter beschikking gestelde werknemers' is translated literally; whether it covers every form of making workers available, such as temporary agency work, was not verified against the Act of 24 July 1987.","For Flie: the 'no workers made available' and 'only recognised subcontractors' rules suggest an office warning when a worker made available by another employer (for example an agency worker) or an unrecognised subcontractor is assigned to an asbestos-removal work order; the recognition status would be company-entered data. This must never block check-in.","LR5 improvement 2026-12-12: split from the compound record lk-a77c5244-0880-4e46-9f1f-5a1721a8707d, which a blind final review (run-lr5-opus-w3-fin2G3-b, package lp-b0c4ba476a3d222f790dbd24) found joined the recognition duty and its conditions, the own-undertaking restriction of art. VI.4-2, second paragraph (filed as an exception), and the application procedure of art. VI.4-5. This successor holds art. VI.4-2, first paragraph, and art. VI.4-4; the restriction is left to lk-deb1178f-c50d-4c9d-a04a-fae77829c236 and the procedure to lk-1917d175-a48c-4fc8-90b0-2753cbab730b. Wording verified against the archived Code; conditions 1° to 3° and 5° are now stated in full and dated by the amending decree.","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a77c5244-0880-4e46-9f1f-5a1721a8707d","evidenceIds":["e2","e6"],"note":"Atomic successor: the recognition duty of art. VI.4-2, first paragraph, and the recognition conditions of art. VI.4-4."},{"type":"DEPENDS_ON","target":"lk-deb1178f-c50d-4c9d-a04a-fae77829c236","evidenceIds":["e1","e3","e5"],"note":"Carried from lk-a77c5244-0880-4e46-9f1f-5a1721a8707d: art. VI.4-2 requires recognition for the demolition or removal work meant in art. 6bis, second paragraph, of the Welfare Act (the performing employer must be recognised); art. VI.4-1, 2°, gives the same significant-quantity threshold."},{"type":"DEPENDS_ON","target":"lk-cae3745b-3bc2-4571-87b1-69eaf73a44b0","evidenceIds":["e1","e4"],"note":"Art. VI.4-2 also names the work of art. 6bis, first paragraph, of the Welfare Act, for which every employer must call on a recognised undertaking; the recognition required here is the one that duty refers to."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e23","e24","e25","e26","e27","e28"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VI.4-2, Art. VI.4-4, Art. VI.3-50, Art. VI.4-20, Art. VI.4-1, Art. 6bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1917d175-a48c-4fc8-90b0-2753cbab730b

- inputSha256: `e7ff13336029ac6a36f324e4dfda47f9dbc5b2c3c2223695f2cf104615a4277c`
- dependencyDigests: `{"lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38": "53931228ac1b863ec18d1498b58d0afc05cf3a01f864d76ec67af9bb1fb872b9"}`
- passages: wellbeing-at-work-code-2017/p-1cd3cdbc6e3098192a3d1c97 (context), wellbeing-at-work-code-2017/p-45a98a69b63c4a1f4588852e (cited), wellbeing-at-work-code-2017/p-3769324eb1928cbc0aaf20f7 (context), wellbeing-at-work-code-2017/p-2e13fc2b194c1e38eafd1c97 (context), wellbeing-at-work-code-2017/p-8662a5687d6e965715d351ce (cited), wellbeing-at-work-code-2017/p-4f0a5af4af88f5c5d4aff43c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1917d175-a48c-4fc8-90b0-2753cbab730b","kind":"obligation","title":"Codex on well-being at work art. VI.4-5: an applicant for recognition, or renewal of recognition, for asbestos demolition or removal work files the application and its supporting documents with the general directorate HUA on the form published on the FPS Employment website; the application states in particular the types of demolition or asbestos-removal techniques it covers","jurisdiction":"BE","regulatoryIds":["REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"De aanvrager dient een aanvraag tot erkenning of hernieuwing van erkenning, evenals de erbij horende stukken, in bij de"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"de soorten technieken voor sloop- of asbestverwijderingswerken waarop de erkenningsaanvraag betrekking heeft."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8662a5687d6e965715d351ce","quote":"die een erkenning of een hernieuwing van erkenning aanvraagt om de in artikel 6bis, eerste en tweede lid van de wet bedoelde werkzaamheden te mogen uitvoeren;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"<KB 2024-05-12/20, art. 116, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"<KB 2025-12-19/29, art. 44, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-45a98a69b63c4a1f4588852e","quote":"<KB 2025-12-19/29, art. 44, 033; Inwerkingtreding : 22-12-2025>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8662a5687d6e965715d351ce","quote":"<KB 2025-12-19/29, art. 40, 033; Inwerkingtreding : 22-12-2025>"}],"actor":{"text":"The applicant: any undertaking that applies for a recognition or a renewal of recognition to be allowed to carry out the work meant in art. 6bis, first and second paragraphs, of the Welfare Act (art. VI.4-1, 1°).","evidenceIds":["e4"]},"action":{"text":"File the application for recognition or renewal, with its supporting documents, with the general directorate HUA, using the form made available on the FPS Employment website; state in the application in particular the types of demolition or asbestos-removal techniques it covers.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Art. VI.4-5, § 1, replaced by the royal decree of 12 May 2024 (art. 116), in force 20 June 2024; 'general directorate' HUA inserted by the royal decree of 19 December 2025 (art. 44), in force 22 December 2025. § 3 is repealed (shown as '...').","evidenceIds":["e5","e6"]}],"limitations":["Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy, wellbeing-at-work-code-2017, passage p-45a98a69b63c4a1f4588852e (art. VI.4-5); context p-8662a5687d6e965715d351ce (art. VI.4-1) and p-3769324eb1928cbc0aaf20f7 (art. VI.4-6)). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign with U+FFFD; quotes avoid it.","The form itself and the list of supporting documents on the FPS Employment website were not read. Art. VI.4-6 lets the general directorate HUA require any further relevant documents, evidence and information it considers necessary (a power of the authority, not a duty of the applicant until asked). Art. VI.4-13, § 2, sets the renewal deadline (at the latest six months before expiry, otherwise the recognition lapses) and exempts unchanged documents of art. VI.4-5, § 1, on renewal; that deadline is not stated in this record. The royal decree of 12 May 2024 that introduced the website form is described in lk-b6a379b0-eb2e-47df-8de0-b213b58d9dc6.","The recognition duty and its conditions are stated in lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38; the techniques named in the application bound the recognition (art. VI.4-12, § 1, seen in context, not stated here).","For Flie: nothing to build; filing a recognition application is outside the application's scope and Flie never files it.","LR5 improvement 2026-12-12: split from the compound record lk-a77c5244-0880-4e46-9f1f-5a1721a8707d, which a blind final review (run-lr5-opus-w3-fin2G3-b, package lp-b0c4ba476a3d222f790dbd24) found joined the recognition duty, the own-undertaking restriction and this application procedure. This successor holds art. VI.4-5 only, now including renewal applications (verified in the archived Code).","Research proposition only, not validated, not legal advice and not an executable rule; empty claim arrays do not establish the absence of further conditions, exceptions or deadlines."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a77c5244-0880-4e46-9f1f-5a1721a8707d","evidenceIds":["e2","e3"],"note":"Atomic successor: the application procedure of art. VI.4-5."},{"type":"DEPENDS_ON","target":"lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38","evidenceIds":["e1","e4"],"note":"The application is for the recognition required by art. VI.4-2 under the conditions of art. VI.4-4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-22","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VI.4-5, Art. VI.4-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-034c640c-bef9-4e25-9bad-abce8ba6ad13

- inputSha256: `6990cc89e3eabf3c0be867cde7109e00c122b6be98c2839173050f55d2aca5d6`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-cf47b6219c6204e3073b8923 (context), wellbeing-at-work-code-2017/p-5847f44b5dd9af406d03742f (cited), wellbeing-at-work-code-2017/p-24cb3e6af08192803e42b43b (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-034c640c-bef9-4e25-9bad-abce8ba6ad13","kind":"obligation","title":"Codex on well-being at work art. VII.1-35: work clothing and protective equipment possibly contaminated by biological agents are taken off on leaving the work zone, kept apart from other clothing, and disinfected and cleaned or destroyed; the costs of hygiene measures may not be charged to workers","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5847f44b5dd9af406d03742f","quote":"bij het verlaten van de werkzone worden uitgetrokken"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5847f44b5dd9af406d03742f","quote":"van andere kledij gescheiden worden bewaard;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5847f44b5dd9af406d03742f","quote":"dergelijke kledij en beschermende uitrusting ontsmet en gereinigd of zo nodig vernietigd wordt."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5847f44b5dd9af406d03742f","quote":"mogen niet ten laste komen van de werknemers."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5847f44b5dd9af406d03742f","quote":"De werkgever moet ervoor zorgen dat:"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers whose workers' clothing may be contaminated by biological agents.","evidenceIds":["e5"]},"action":{"text":"Ensure contaminated clothing and equipment are removed on leaving the zone, stored separately and disinfected, cleaned or destroyed.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Hygiene costs are not charged to workers.","evidenceIds":["e4"]}],"limitations":["Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-5847f44b5dd9af406d03742f.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Applies through art. VII.1-18 also to unintended exposure unless the risk assessment says otherwise.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. VII.1-35."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-6afcd544-60ba-4302-90b2-77d469514e3b

- inputSha256: `b7137f8ab2e9e311617feb5c5c8180266aefbbd866a46317b16355f412f4f77e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5847f44b5dd9af406d03742f (context), wellbeing-at-work-code-2017/p-24cb3e6af08192803e42b43b (cited), wellbeing-at-work-code-2017/p-2b493694d273dbb5da7430c2 (context), wellbeing-at-work-code-2017/p-3a830ae57adb1306a5ce5577 (context), wellbeing-at-work-code-2017/p-313b5b0c043fce25b63a8ca8 (cited), wellbeing-at-work-code-2017/p-972d7ecd33390a2304ec0ce1 (cited), wellbeing-at-work-code-2017/p-9970137737a6eb60099c5dfa (context), wellbeing-at-work-code-2017/p-ee077b1b70ee34f7e9520e45 (context), wellbeing-at-work-code-2017/p-edf28d32bf0df7f72e2dab72 (cited), wellbeing-at-work-code-2017/p-e7005e9e7291c5af686c8f12 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6afcd544-60ba-4302-90b2-77d469514e3b","kind":"obligation","title":"Codex on well-being at work arts. VII.1-36, VII.1-39 and VII.1-40: workers and Committee members get sufficient training on biological risks, precautions, hygiene, protective equipment and incident measures, at the start of the work, adapted to new risks and repeated periodically where needed; written instructions, posted where appropriate, set the procedure for accidents or serious incidents and group 4 agents; workers and the Committee are informed immediately of any accident or incident possibly releasing an agent that can cause infection or serious disease, and as soon as possible of causes and measures","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"een voldoende en adequate opleiding op basis van alle beschikbare gegevens krijgen"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"worden gegeven bij de aanvang van het werk waarbij de werknemers met biologische agentia in aanraking komen;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"indien nodig, op gezette tijden worden herhaald."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313b5b0c043fce25b63a8ca8","quote":"De werkgever verstrekt op de arbeidsplaats schriftelijke instructies, in voorkomend geval via aanplakbiljetten"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-313b5b0c043fce25b63a8ca8","quote":"er zich een ongeval of ernstig incident voordoet met een biologisch agens;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-972d7ecd33390a2304ec0ce1","quote":"onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-972d7ecd33390a2304ec0ce1","quote":"zo snel mogelijk op de hoogte stellen van ieder ongeval of ernstig incident, de oorzaken ervan"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"worden aangepast aan de ontwikkeling van de risico"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-24cb3e6af08192803e42b43b","quote":"De werkgever neemt passende maatregelen opdat de werknemers en de leden van het Comit"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"Indien de resultaten van de risicoanalyse aantonen dat de werkzaamheid niet het welbewuste voornemen impliceert te werken met een biologisch agens of een dergelijk agens te gebruiken, maar wel onopzettelijke blootstelling van de werknemers aan een biologisch agens met zich kan brengen, zoals bij de werkzaamheden van de indicatieve lijst bedoeld bij het volgende lid"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"is de werkgever gehouden de maatregelen toe te passen van de artikelen VII.1-10 tot VII.1-13, VII.1-15 tot VII.1-17 en VII.1-33 tot VII.1-81, tenzij uit de risicobeoordeling blijkt dat dit niet noodzakelijk is."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-edf28d32bf0df7f72e2dab72","quote":"<KB 2024-10-06/03, art. 1, 031; Inwerkingtreding : 31-10-2024>"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers of workers exposed to biological agents.","evidenceIds":["e9"]},"action":{"text":"Train workers and Committee members; give written instructions for accidents and serious incidents; inform workers and Committee members immediately of any accident or incident that may have released a biological agent that can cause infection or serious human disease, and as soon as possible of any accident or serious incident, its causes and the measures taken or to be taken (art. VII.1-40).","evidenceIds":["e1","e4","e5","e6","e7"]},"exceptions":[{"text":"Unintentional exposure (art. VII.1-18, first paragraph, as replaced by the royal decree of 6 October 2024, in force 31 October 2024): where the risk analysis shows that the activity involves no deliberate intention to work with or use a biological agent but may involve unintentional exposure of workers, as in the activities of the indicative list of its second paragraph, the employer applies arts. VII.1-33 to VII.1-81, which include arts. VII.1-36, VII.1-39 and VII.1-40, unless the risk assessment shows that this is not necessary.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Training at the start of the work, adapted to new risks and repeated periodically where needed.","evidenceIds":["e2","e8","e3"]},{"text":"Inform workers and the Committee immediately of a possible release, and as soon as possible of causes and measures.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-30aa1fb2b6778c3cda35e4dccadc0ea8 (wellbeing-at-work-code-2017). Assigned passages p-24cb3e6af08192803e42b43b, p-313b5b0c043fce25b63a8ca8, p-972d7ecd33390a2304ec0ce1.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","For Flie: an incident report on a work order with notification to the office is a plausible feature; Flie does not inform the Committee itself.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: added the art. VII.1-18 exception (p-edf28d32bf0df7f72e2dab72, e10 to e12): for activities with only unintentional exposure to biological agents these duties apply unless the employer's risk assessment shows them unnecessary. Construction work is not named in the non-exhaustive indicative list ('inzonderheid'); whether a site involves such exposure is for the employer's risk analysis; the in-force date 31 October 2024 is taken from the archived amendment note. Formal review set to null pending re-review.","LR5 improvement 2026-12-10: added the art. VII.1-40 duty to inform (e6, e7, p-972d7ecd33390a2304ec0ce1) to the action, where it was stated only in the title and timing. Art. VII.1-17 (p-ee077b1b70ee34f7e9520e45) requires only the principles of good occupational safety and hygiene where the risk analysis shows exposure only to a group 1 agent without identifiable health risk; the text read does not state whether arts. VII.1-36, VII.1-39 and VII.1-40 then still apply, so that remains unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-10-31","evidenceIds":["e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VII.1-18, Art. VII.1-36, Art. VII.1-39, Art. VII.1-40. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-632bb23c-4f0c-40b1-a856-c496d55331f0

- inputSha256: `fee70c3981e74acc24f52052a672bafcd7f63c30a51a53df8e72da138e20ea31`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fd93665df07f2ffa71b96c27 (context), wellbeing-at-work-code-2017/p-044a3916da8156f99cd36d90 (cited), wellbeing-at-work-code-2017/p-0b1e44420158142497a03921 (context), wellbeing-at-work-code-2017/p-9b508560336bb57d9a463215 (context), wellbeing-at-work-code-2017/p-dbe7859c4c77943f26ecc5cf (cited), wellbeing-at-work-code-2017/p-55be4c39ebfe693b4c5d1199 (context), wellbeing-at-work-code-2017/p-e867783428ce827191b33868 (context), wellbeing-at-work-code-2017/p-5b3efcbca2017300606e02d5 (cited), wellbeing-at-work-code-2017/p-9bdfe54b7477dce46f54f860 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-632bb23c-4f0c-40b1-a856-c496d55331f0","kind":"obligation","title":"Codex on well-being at work arts. VIII.3-4, VIII.3-7 and VIII.3-10: where manual handling cannot be avoided the employer organises workstations for optimal handling conditions and prevents or limits back injury risks; workers get adequate training and precise information on how to handle loads, the risks of incorrect handling and the individual risk factors; workers handling loads with a risk of back injury undergo periodic health assessment","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-044a3916da8156f99cd36d90","quote":"Wanneer niet kan worden voorkomen dat de werknemers lasten manueel moeten hanteren"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-044a3916da8156f99cd36d90","quote":"hij richt de werkposten zodanig in dat het hanteren kan gebeuren in optimale voorwaarden"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-044a3916da8156f99cd36d90","quote":"worden voorkomen of beperkt door passende maatregelen te treffen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbe7859c4c77943f26ecc5cf","quote":"zorgt de werkgever ervoor dat de werknemers een adequate opleiding krijgen en nauwkeurige inlichtingen ontvangen"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-dbe7859c4c77943f26ecc5cf","quote":"over de manier waarop lasten gehanteerd moeten worden;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5b3efcbca2017300606e02d5","quote":"De werkgever onderwerpt de werknemers die manueel lasten moeten hanteren met risico voor met name rugletsel aan een periodieke gezondheidsbeoordeling."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-044a3916da8156f99cd36d90","quote":"<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers whose workers must handle loads manually.","evidenceIds":["e1"]},"action":{"text":"Organise workstations for optimal handling and limit back-injury risks; train and inform workers; arrange periodic health assessments.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies where manual handling cannot be avoided (art. VIII.3-3).","evidenceIds":["e1"]}],"limitations":["Research package rq-cad559b35248e5aa89aa213704c17e54 (wellbeing-at-work-code-2017). Assigned passages p-044a3916da8156f99cd36d90, p-5b3efcbca2017300606e02d5, p-dbe7859c4c77943f26ecc5cf.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","The frequency of the periodic health assessment follows book I title 4 (annex I.4-5), covered by existing proposition lk-000ce0a7.","For Flie: a training record (manual handling instruction date) fits the training-record idea; optional only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VIII.3-4, Art. VIII.3-7, Art. VIII.3-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-25d1425c-41a5-43fd-b946-44c12c8365d3

- inputSha256: `a4ba17cde5abaec264922ca14154e7c465ebafbaab5d163132f9e84a1440fe98`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5b3efcbca2017300606e02d5 (context), wellbeing-at-work-code-2017/p-9bdfe54b7477dce46f54f860 (cited), wellbeing-at-work-code-2017/p-42ac1e244335c3fd1f87d323 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25d1425c-41a5-43fd-b946-44c12c8365d3","kind":"obligation","title":"Codex on well-being at work art. VIII.4-1: for every activity performed standing the employer carries out a risk analysis considering whether standing is continuous or usual and the duration and intensity of static load; where it shows a risk, each worker has a rest seat to sit on at intervals or, if the work does not allow it, can work seated at intervals; rest or seated work time reaches at least a quarter of an hour in each half of the working day, taken at the earliest after one and a half and at the latest after two and a half hours of work, unless the occupational physician sets other times","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"voor elke activiteit die staande wordt verricht, een risicoanalyse uit te voeren"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"evenals met de duur en de intensiteit van de blootstelling aan de statische belasting"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"dat elke betrokken werknemer over een rustzitplaats beschikt waarop hij bij tussenpozen of na bepaalde tijdruimten kan gaan zitten."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"organiseert de werkgever de activiteiten op dergelijke wijze dat deze werknemer bij tussenpozen of na bepaalde tijdruimten zittend kan werken op een werkzitplaats."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"De rusttijden of de zittende werktijden moeten ten minste een kwartier tijdens de eerste helft van de arbeidsdag en ten minste een kwartier tijdens de tweede helft van de arbeidsdag bereiken."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"ten vroegste na anderhalf uur en ten laatste na twee en een half uur prestaties."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"kan, rekening houdend met de risico's waaraan de werknemer wordt blootgesteld of rekening houdend met de resultaten van het gezondheidstoezicht, andere rusttijden of zittende werktijden vaststellen"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"Indien uit de resultaten van de risicoanalyse bedoeld in"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bdfe54b7477dce46f54f860","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Every employer with activities performed standing.","evidenceIds":["e1"]},"action":{"text":"Carry out a risk analysis of standing work; where there is a risk, provide a rest seat or seated work at intervals.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The measures apply where the risk analysis shows a risk.","evidenceIds":["e8"]},{"text":"The occupational physician may set other times.","evidenceIds":["e7"]}],"timing":[{"text":"At least a quarter of an hour in each half of the working day, taken no earlier than 1.5 hours and no later than 2.5 hours of work.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-cad559b35248e5aa89aa213704c17e54 (wellbeing-at-work-code-2017). Assigned passages p-9bdfe54b7477dce46f54f860.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Whether these breaks are paid working time is not stated here.","Construction site work is mostly not static standing; the applicability depends on the risk analysis (the researcher's reading).","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. VIII.4-1. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e05a8d09-90d8-40d6-8a68-4fd061f92747

- inputSha256: `46488dd20f32dad1b0ed6a348b7027acddbf5848952f6e1ebf6f8f1fd0fdcd16`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8c46bd367e83ac087cdcd339 (context), wellbeing-at-work-code-2017/p-5537dac534d3dd69b3d043bd (cited), wellbeing-at-work-code-2017/p-b01f47a96e0ad132888118b4 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e05a8d09-90d8-40d6-8a68-4fd061f92747","kind":"definition","title":"For the Codex title on night and shift work, night work is all work between 20:00 and 06:00; a night worker is a worker who performs night work or night services provided for in his work schedule within the meaning of the royal decree of 16 April 1998; shift work and the shift worker are defined by work in successive shifts on a roster (Codex art. X.1-1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5537dac534d3dd69b3d043bd","quote":"nachtarbeid : alle arbeid die tussen 20 en 6 uur wordt verricht;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5537dac534d3dd69b3d043bd","quote":"nachtarbeider : iedere werknemer die nachtarbeid verricht of iedere werknemer die nachtprestaties verricht waarin zijn arbeidsregeling voorziet, in de zin van artikel 1 van het koninklijk besluit van 16 april 1998"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-5537dac534d3dd69b3d043bd","quote":"ploegenarbeid : elke regeling van de arbeid in ploegen, waarbij werknemers na elkaar op dezelfde werkplek werken, volgens een bepaald rooster"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employers whose workers perform night or shift work (Codex book X title 1).","evidenceIds":["e1"]},"action":{"text":"Apply these definitions: night work is all work between 20:00 and 06:00; a night worker performs night work or night services foreseen in his work schedule (RD 16 April 1998 art. 1); shift work is work in successive shifts at the same workplace on a roster, so that workers work at different times over a period.","evidenceIds":["e1","e2","e3"]},"quantities":[{"text":"Night work window: from 20:00 to 06:00.","evidenceIds":["e1"]}],"limitations":["Research package rq-5640b5c0df8caecf7323564ac99f7029. Passages cited: p-5537dac534d3dd69b3d043bd.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","This well-being definition is for the Codex only. The Labour Act and the royal decree of 16 April 1998 (night work for working-time purposes) are archived as labour-act-1971 and night-work-royal-decree-1998-04-16 and use other limits for some sectors (see the follow-up below); Flie must not reuse this window for pay or working-time rules without checking those texts.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Follow-up 2026-12-09: the Labour Act is archived as labour-act-1971 (Justel text updated to 1 June 2026) and the royal decree of 16 April 1998 as night-work-royal-decree-1998-04-16 (Justel text updated to 1 June 2026); art. 35 of the Act and art. 1 of the decree were read. They confirm the claim: art. 35, § 1 (p-d2468476d92d8240d8cc36be) defines night work as work performed between 20:00 and 06:00, the same window as Codex art. X.1-1, 1°, and art. 1 of the decree (p-66a0821b79e6d5ac220c1e84) defines a work schedule with night services as one with work between 20:00 and 06:00, excluding schedules that employ only workers who work exclusively between 06:00 and 24:00 or who usually start from 05:00. For working-time purposes art. 35, § 2 departs from this for the distribution sector and related sectors, e-commerce included, where night work is work between 23:00 and 06:00; the Codex definition has no such departure. Current force not certified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. X.1-1."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7

- inputSha256: `79981440e8e866a82a69a6c80d7e1f50864de67823118ee2c9cbcc20d8cb00cf`
- dependencyDigests: `{"lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e": "e09ecf06558723f76f2a39ad37d38ffc1d3725ffea86692961eeaccff27a629d"}`
- passages: wellbeing-at-work-code-2017/p-04fca2c22aca0347d32e240c (context), wellbeing-at-work-code-2017/p-f40b2c7d1a27abe42b5ffefe (cited), wellbeing-at-work-code-2017/p-96abc1599e236e48d373ee35 (context), wellbeing-at-work-code-2017/p-8f35528d4fc493630fc20167 (context), wellbeing-at-work-code-2017/p-3fc67eed0a3aa60eeebd906a (cited), wellbeing-at-work-code-2017/p-dd0d50b379299f39c100bd49 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7","kind":"obligation","title":"On reception the user (or a designated member of the hierarchical line) gives every agency worker information on the post's risks, line duties, the internal service, welfare facilities, spontaneous consultation, first aid and danger zones and emergency measures, gives the specific safety instructions and ensures sufficient training; the reception person also organises the reception, designates an experienced worker to accompany the agency worker and signs under his name a document that the well-being information and instructions were given, for which the workstation sheet or a register with its number may serve; the user notifies its prevention adviser and occupational physician as soon as an agency worker is employed (Codex arts. X.2-11 and I.2-11)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"De gebruiker of een lid van de hi"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"geeft elke uitzendkracht de relevante informatie over inzonderheid :"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"alle risico's verbonden aan de werkpost;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"de organisatie van de eerste hulpverlening;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"de lokalisatie van de gevaarlijke toegangszones en de maatregelen genomen in spoedgevallen en in geval van ernstig en onmiddellijk gevaar;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"bezorgt aan de uitzendkracht de specifieke veiligheidsinstructies die nodig zijn om de risico's eigen aan de werkpost of activiteit en de risico's verbonden aan de arbeidsplaats te voorkomen;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"neemt de nodige maatregelen opdat de uitzendkracht een voldoende en aangepaste opleiding krijgt"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"De werkpostfiche of een register dat het identificatienummer van de fiche bevat, kan dienen als document bedoeld in artikel I.2-11, tweede lid,"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"Zodra een uitzendkracht tewerkgesteld is, verwittigt de gebruiker de bevoegde preventieadviseur van de interne dienst en de [1 preventieadviseur-arbeidsarts]1"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"de verplichtingen van de hi"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"de opdrachten en de bevoegdheden van de interne dienst;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"de toegang tot de sociale voorzieningen;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"de wijze van uitoefening van het recht op de spontane raadpleging;"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"en betrekt hen bij de in dit artikel bedoelde bijzondere maatregelen."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"De persoon belast met het onthaal bedoeld in"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"oefent de taken uit bedoeld in artikel I.2-11, tweede lid,"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"het onthaal van elke beginnende werknemer organiseren en een ervaren werknemer aanduiden die ermee belast is deze te begeleiden."},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"belast met het organiseren van het onthaal, tekent onder zijn naam een document waaruit blijkt dat in het kader van zijn taken bedoeld onder"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3fc67eed0a3aa60eeebd906a","quote":"de nodige inlichtingen en instructies werden verstrekt met betrekking tot het welzijn op het werk."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f40b2c7d1a27abe42b5ffefe","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"User undertaking of agency workers, or the member of the hierarchical line designated for reception.","evidenceIds":["e1"]},"action":{"text":"Give every agency worker relevant information, in particular on all risks of the post, the line's duties, the internal service, access to welfare facilities, spontaneous consultation, first-aid organisation and dangerous zones and emergency measures; hand over the specific safety instructions; ensure sufficient and adapted training; notify the competent prevention adviser and the occupational physician as soon as an agency worker is employed and involve them. The person in charge of the reception performs the tasks of art. I.2-11, second paragraph, 9°: organise the reception, designate an experienced worker to accompany the agency worker, and sign under his own name a document showing that the necessary information and instructions on well-being at work were given.","evidenceIds":["e2","e3","e4","e5","e6","e7","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19"]},"conditions":[{"text":"The workstation sheet, or a register containing its identification number, can serve as the document required by art. I.2-11 for the reception task.","evidenceIds":["e8"]}],"timing":[{"text":"Notification of the prevention adviser and occupational physician: as soon as an agency worker is employed.","evidenceIds":["e9"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-f40b2c7d1a27abe42b5ffefe (Art. X.2-11), p-3fc67eed0a3aa60eeebd906a (Art. I.2-11, second paragraph, 9°).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. I.2-21 was not read. A per-worker onboarding checklist in Flie could record that the reception took place, as company data; it must not block check-in.","LR5 improvement 2026-12-10: added the reception tasks that art. X.2-11 § 2 imports from art. I.2-11, second paragraph, 9° (organise the reception, designate an experienced worker to accompany, sign a document that the information and instructions were given), read in the archived text, with a DEPENDS_ON link to lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e, which states art. I.2-11; replaced the note that art. I.2-11 was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-2ea41258-8fb8-4e69-b647-d80d6cc4888e","evidenceIds":["e15","e16","e17","e18","e19"],"note":"Art. X.2-11 § 2 makes the reception person perform the tasks of art. I.2-11, second paragraph, 9°, whose content is stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. X.2-11, Art. I.2-11. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b775567a-c5d0-4056-9001-7078b1bfd2c6

- inputSha256: `05c65045024b6271f3c152750c63d218ea1a66e4360a0be983c7452b12950265`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-1d95737bb46d6bb5a767da25 (context), wellbeing-at-work-code-2017/p-c5017784164864b3b219f11c (cited), wellbeing-at-work-code-2017/p-00bca84a22204d18aa770113 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b775567a-c5d0-4056-9001-7078b1bfd2c6","kind":"prohibition","title":"Agency workers may not be employed on asbestos demolition or asbestos removal works, nor on fumigation work under the royal decree of 14 January 1992 (Codex art. X.2-16)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c5017784164864b3b219f11c","quote":"Het is verboden uitzendkrachten te werk te stellen :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c5017784164864b3b219f11c","quote":"aan afbraakwerken van asbest en verwijdering van asbest;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c5017784164864b3b219f11c","quote":"aan de werkzaamheden bedoeld in het koninklijk besluit van 14 januari 1992 houdende reglementering van begassingen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"User undertakings and temporary-work agencies.","evidenceIds":["e1"]},"action":{"text":"Do not employ agency workers on asbestos demolition or removal works or on fumigation work.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-c5017784164864b3b219f11c.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Whether other legislation (the temporary-work act and PC 124 agreements) adds further bans on agency work in construction was not checked here. Flie could warn when an agency worker is planned on a site or work order flagged as asbestos removal; it must not decide legality.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e4"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. X.2-16."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4c598661-ea7a-4ba4-86a3-308784159b00

- inputSha256: `446d8b32a6e3d80e4c0e30436238cbf2d645d65376653a13944781b5af9a1f03`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-c5017784164864b3b219f11c (context), wellbeing-at-work-code-2017/p-00bca84a22204d18aa770113 (cited), wellbeing-at-work-code-2017/p-49e0be6677e590770d9e62bc (cited), wellbeing-at-work-code-2017/p-f83c51610148bbdf1f32407a (context), wellbeing-at-work-code-2017/p-ea27eb23e5f559702cf5732b (context), wellbeing-at-work-code-2017/p-a529772133db06f0e25e2f3f (cited), wellbeing-at-work-code-2017/p-cdc27900721e58b7c59b49d6 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c598661-ea7a-4ba4-86a3-308784159b00","kind":"prohibition","title":"The user and the agency may not put an agency worker on a post or function for which a required workstation sheet was not drawn up and about which the worker was not informed, and the user may not move the agency worker to another post with risks other than those on the sheet that would themselves require a sheet (Codex arts. X.2-17 and X.2-18)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-00bca84a22204d18aa770113","quote":"Het is de gebruiker en het uitzendbureau verboden een uitzendkracht tewerk te stellen aan een werkpost of functie waarvoor geen werkpostfiche werd opgesteld en waarover de uitzendkracht niet ge"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-00bca84a22204d18aa770113","quote":"wanneer deze werkpostfiche moet worden opgesteld in toepassing van artikel X.2-3,"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-49e0be6677e590770d9e62bc","quote":"Het is de gebruiker verboden een uitzendkracht tewerk te stellen aan een andere werkpost of functie indien deze werkpost of deze functie andere risico's inhoudt dan deze die vermeld zijn op de werkpostfiche"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a529772133db06f0e25e2f3f","quote":"voor elke uitzendkracht die tewerkgesteld wordt op een werkpost of functie waarvoor gezondheidstoezicht verplicht is."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-49e0be6677e590770d9e62bc","quote":"en die impliceren dat een werkpostfiche wordt opgesteld, in toepassing van artikel X.2-3,"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"User undertaking and temporary-work agency.","evidenceIds":["e1"]},"action":{"text":"Do not employ an agency worker on a post or function without the required workstation sheet and without informing the worker; the user does not move the agency worker to another post or function with other risks than on the sheet that would require a sheet.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Applies where a workstation sheet must be drawn up under art. X.2-3 § 2 (posts with compulsory health surveillance).","evidenceIds":["e2","e4"]}],"limitations":["Research package rq-e3e825f55ceb9b19d50b069430a659ed. Passages cited: p-00bca84a22204d18aa770113, p-49e0be6677e590770d9e62bc.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Flie could keep a reference to the sheet per agency assignment and warn when an agency worker is planned on a work order of another risk type; this is a warning, not a block.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e6"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. X.2-17, Art. X.2-18, Art. X.2-3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-29fca285325490240506693a (context by lk-f2e26f9a-4834-412e-be65-27ef0749911f, lk-f6e5f11a-59c9-41a1-92f6-0fe10ff8d4ad)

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

### wellbeing-at-work-code-2017 p-32b2b19009bb24d4edb37aae (cited by lk-f2e26f9a-4834-412e-be65-27ef0749911f, lk-f6e5f11a-59c9-41a1-92f6-0fe10ff8d4ad)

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

### wellbeing-at-work-code-2017 p-ad10a47392abdb9656cf827e (context by lk-f2e26f9a-4834-412e-be65-27ef0749911f, lk-f6e5f11a-59c9-41a1-92f6-0fe10ff8d4ad)

```text
Art. IV.4-1. Wanneer arbeidsmiddelen voor het hijsen of heffen van lasten vast worden opgesteld, moet er worden gezorgd voor hun stevigheid en stabiliteit tijdens het gebruik, met name rekening houdend met de te hijsen of te heffen lasten en de belastingen waaraan de ophangings- of bevestigingspunten aan de draagconstructies worden onderworpen.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-f2e26f9a-4834-412e-be65-27ef0749911f, lk-f6e5f11a-59c9-41a1-92f6-0fe10ff8d4ad, lk-1bd810b9-2e18-4806-bb5e-09238ad94274, lk-933e74e0-8b43-485b-a879-9b69ce4d5f39, lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5, lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, lk-034c640c-bef9-4e25-9bad-abce8ba6ad13, lk-6afcd544-60ba-4302-90b2-77d469514e3b, lk-632bb23c-4f0c-40b1-a856-c496d55331f0, lk-e05a8d09-90d8-40d6-8a68-4fd061f92747, lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7, lk-b775567a-c5d0-4056-9001-7078b1bfd2c6, lk-4c598661-ea7a-4ba4-86a3-308784159b00)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-f2e26f9a-4834-412e-be65-27ef0749911f, lk-f6e5f11a-59c9-41a1-92f6-0fe10ff8d4ad, lk-1bd810b9-2e18-4806-bb5e-09238ad94274, lk-933e74e0-8b43-485b-a879-9b69ce4d5f39, lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5, lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, lk-034c640c-bef9-4e25-9bad-abce8ba6ad13, lk-6afcd544-60ba-4302-90b2-77d469514e3b, lk-632bb23c-4f0c-40b1-a856-c496d55331f0, lk-e05a8d09-90d8-40d6-8a68-4fd061f92747, lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7, lk-b775567a-c5d0-4056-9001-7078b1bfd2c6, lk-4c598661-ea7a-4ba4-86a3-308784159b00)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-f2e26f9a-4834-412e-be65-27ef0749911f, lk-f6e5f11a-59c9-41a1-92f6-0fe10ff8d4ad, lk-1bd810b9-2e18-4806-bb5e-09238ad94274, lk-933e74e0-8b43-485b-a879-9b69ce4d5f39, lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5, lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, lk-034c640c-bef9-4e25-9bad-abce8ba6ad13, lk-6afcd544-60ba-4302-90b2-77d469514e3b, lk-632bb23c-4f0c-40b1-a856-c496d55331f0, lk-e05a8d09-90d8-40d6-8a68-4fd061f92747, lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7, lk-b775567a-c5d0-4056-9001-7078b1bfd2c6, lk-4c598661-ea7a-4ba4-86a3-308784159b00)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### wellbeing-at-work-code-2017 p-690dc0e78e656e6b099b5ee3 (context by lk-1bd810b9-2e18-4806-bb5e-09238ad94274)

```text
Art. IV.5-14. � 1. De werkgever die werknemers tewerkstelt die zullen werken op een steiger zorgt ervoor dat deze werknemers een opleiding ontvangen die hen in staat stelt de kennis en vaardigheden te verwerven die noodzakelijk zijn voor de uitvoering van hun taken.
Deze opleiding heeft inzonderheid betrekking op:
1� de maatregelen ter preventie van de risico's dat personen of voorwerpen vallen;
2� de veiligheidsmaatregelen bij veranderende weersomstandigheden die afbreuk zouden kunnen doen aan de veiligheid van de betrokken steiger;
3� de voorwaarden inzake toelaatbare belasting.
� 2. De werkgever die werknemers tewerkstelt die zullen meewerken aan de montage, de demontage of het ombouwen van een steiger zorgt ervoor dat deze werknemers een opleiding ontvangen die hen in staat stelt de kennis en vaardigheden te verwerven die noodzakelijk zijn voor de uitvoering van hun taken.
Deze opleiding heeft inzonderheid betrekking op:
1� het begrijpen van het montage-, demontage- of ombouwschema van de betreffende steiger;
2� het veilig monteren, demonteren of ombouwen van de betreffende steiger;
3� de maatregelen bedoeld in � 1, tweede lid;
4� ieder ander risico dat de montage-, demontage- of ombouwwerkzaamheden met zich kunnen brengen.
```

### wellbeing-at-work-code-2017 p-09b6008e51af2a9473e64f65 (cited by lk-1bd810b9-2e18-4806-bb5e-09238ad94274)

```text
Art. IV.5-15. Alleen werknemers die de in artikel IV.5-14 bedoelde kennis en vaardigheden hebben verworven mogen op een steiger werken of meewerken aan de montage, de demontage of het ombouwen ervan.
De werknemers moeten de instructies naleven die voorkomen in het montage-, demontage- en ombouwschema bedoeld in artikel IV.5-9 en in de instructienota bedoeld in artikel IV.5-10.
HOOFDSTUK IV. - Specifieke bepalingen betreffende het gebruik van toegangs- en positioneringstechnieken met touwen
```

### wellbeing-at-work-code-2017 p-82f621a833e856a9a8297de7 (context by lk-1bd810b9-2e18-4806-bb5e-09238ad94274)

```text
Art. IV.5-16. Het gebruik van toegangs- en positioneringstechnieken met touwen voor het uitvoeren van werkzaamheden op hoogte die een systematisch of herhaaldelijk karakter hebben, is verboden.
```

### wellbeing-at-work-code-2017 p-734670898330594a72b68665 (context by lk-3a9f5bf7-5c62-4c8e-a45d-c83e8abadd98)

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

### wellbeing-at-work-code-2017 p-420c1171c6e51b8783b725d8 (cited by lk-3a9f5bf7-5c62-4c8e-a45d-c83e8abadd98)

```text
Art. IX.3-1.[1 � 1. De werknemers dragen tijdens hun normale activiteiten werkkledij, indien de aard van de activiteiten bevuilend is en deze activiteiten geen risico's inhouden die het dragen van beschermende kledij noodzakelijk maken.
De kledij die bedoeld is om de werknemer te beschermen tegen risico's, ongeacht of ze ook tegen bevuiling beschermt, is een PBM waarop de bepalingen van titel 2 van dit boek van toepassing zijn.
� 2. Indien de werknemers, hetzij wegens de uitoefening van een overheidsfunctie, hetzij wegens gebruiken die eigen zijn aan het beroep en die toegelaten zijn door het bevoegd paritair comit�, verplicht zijn een uniform of gestandaardiseerde kledij te dragen die voorgeschreven is door een koninklijk besluit of een algemeen verbindend verklaarde collectieve arbeidsovereenkomst, wordt dit uniform of deze gestandaardiseerde kledij niet beschouwd als werkkledij, tenzij dit uniform of deze gestandaardiseerde kledij eveneens bedoeld is om te vermijden dat de werknemer zich vuil maakt door de aard van zijn activiteiten.]1
----------
(1)<KB 2023-06-11/05, art. 2, 025; Inwerkingtreding : 01-08-2023>
HOOFDSTUK II. - Technische voorwaarden
```

### wellbeing-at-work-code-2017 p-d00fbcc373fc1768252c4a41 (context by lk-3a9f5bf7-5c62-4c8e-a45d-c83e8abadd98)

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

### wellbeing-at-work-code-2017 p-d2a0708a07465d43696a1539 (cited by lk-3a9f5bf7-5c62-4c8e-a45d-c83e8abadd98, lk-0580c936-4ac0-4f5c-b8c7-36d7e9934e96)

```text
Art. IX.3-3.[1 [2 De werkgever stelt]2 zonder kosten voor de werknemers, werkkledij ter beschikking van de werknemers vanaf het begin van hun werkzaamheden en zorgt ten gepaste tijde voor de hernieuwing ervan. Hij blijft eigenaar van die werkkledij.
Rekening houdend met de criteria vastgelegd in artikel IX.3-2, � 1, betrekt de werkgever de bevoegde preventieadviseur alsook het Comit� bij de keuze van de werkkledij.
Zonder afbreuk te doen aan dit artikel, kan een collectieve arbeidsovereenkomst nadere regels bepalen betreffende de aard van de werkkledij en de frequentie voor de hernieuwing ervan, of een premie of vergoeding vaststellen voor het aanschaffen of hernieuwen van deze werkkledij.]1
----------
(1)<KB 2023-06-11/05, art. 4, 025; Inwerkingtreding : 01-08-2023>
(2)<KB 2024-05-12/20, art. 129, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-164ac1f41e2e040aee5046e2 (cited by lk-3a9f5bf7-5c62-4c8e-a45d-c83e8abadd98, lk-0580c936-4ac0-4f5c-b8c7-36d7e9934e96, lk-64b3313d-8c67-41a7-98ea-24116d1886da)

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

### wellbeing-at-work-code-2017 p-5e54b71b444a53fd32f553f0 (cited by lk-0580c936-4ac0-4f5c-b8c7-36d7e9934e96, lk-64b3313d-8c67-41a7-98ea-24116d1886da)

```text
Art. IX.3-5.� 1. Het is verboden de werkkledij mee naar huis te nemen.
� 2. In afwijking van � 1, mag de werknemer de werkkledij mee naar huis nemen onder de volgende voorwaarden:
1� de activiteiten worden op verschillende arbeidsplaatsen uitgeoefend;
2� het verbod is om organisatorische redenen niet uitvoerbaar;
3� [1 uit de resultaten van een risicoanalyse zoals bedoeld in artikel IX.3-4, � 3, eerste lid, 1� blijkt dat de werkkledij geen risico vormt voor de werknemer, andere personen of het leefmilieu]1.
[1 Bovendien mag de werknemer, in afwijking van � 1, de werkkledij mee naar huis nemen ingeval een collectieve arbeidsovereenkomst zoals bedoeld in artikel IX.3-4, � 3, van toepassing is.]1
----------
(1)<KB 2023-06-11/05, art. 6, 025; Inwerkingtreding : 01-08-2023>
```

### wellbeing-at-work-code-2017 p-8c46bd367e83ac087cdcd339 (context by lk-64b3313d-8c67-41a7-98ea-24116d1886da, lk-e05a8d09-90d8-40d6-8a68-4fd061f92747)

```text
Art. IX.3-6. De werkgever kan maatregelen nemen zodat de werkkledij voorbehouden wordt aan eenzelfde werknemer omwille van de lichamelijke kenmerken van deze werknemer en rekening houdend met de aard, de duur of de verscheidenheid van de uitgeoefende activiteiten.
BOEK X. - WERKORGANISATIE EN BIJZONDERE WEKNEMERSCATEGORIEEN
TITEL 1. - NACHTARBEIDERS EN WERKNEMERS IN PLOEGENDIENST
```

### wellbeing-at-work-code-2017 p-ae1e8c3ca12d197ca7c4ad45 (context by lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Art. V.4-16.De betrokken werknemer wordt onderworpen aan een [1 ...]1 periodieke gezondheidsbeoordeling.
Die beoordeling bestaat in een algemeen klinisch onderzoek dat, naar gelang van het geval wordt aangevuld met gerichte onderzoeken met het oog op de vroegtijdige opsporing van aandoeningen die het gevolg zijn van blootstelling in een hyperbare omgeving.
Die gerichte onderzoeken omvatten :
1� een onderzoek van de ademhalingsorganen en van de longfunctie;
2� een onderzoek van de keel-, neus- en oorholten met daarbij in het bijzonder een audiometrie;
3� een bloedonderzoek;
4� een radiologisch onderzoek van de bovenste en onderste ledematen. Dit onderzoek wordt om de vijf jaar herhaald wanneer de gezondheidstoestand van de werknemer en zijn medische antecedenten dit rechtvaardigen.
----------
(1)<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>
Art.V.4-17 .Zodra de [2 preventieadviseur-arbeidsarts]2 de [1 ...]1 periodieke gezondheidsbeoordeling heeft verricht, stelt hij aan de werkgever de gepaste individuele en collectieve preventiemaatregelen voor die ten aanzien van elke werknemer moeten worden genomen.
De individuele maatregelen kunnen, in voorkomend geval, bestaan in een verbod voor de betrokken werknemer om werkzaamheden in een hyperbare omgeving uit te voeren. Zij worden genomen overeenkomstig de bepalingen van boek I, titel 4, hoofdstuk V.
----------
(1)<KB 2019-05-14/07, art. 19, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 5. - Werkhervatting
```

### wellbeing-at-work-code-2017 p-47f36fc23b1835e765ca1d44 (cited by lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Art. V.4-18.De werknemer die halfzwaar of zwaar werk heeft verricht, zoals bepaald in artikel V.1-1, � 1, eerste lid, 5�, onder een relatieve overdruk van meer dan 1.200 hectopascal mag enkel met de toestemming van de [1 preventieadviseur-arbeidsarts]1 binnen een termijn van 12 uur na de uitschutting opnieuw in een hyperbare omgeving worden toegelaten of met zwaar of halfzwaar werk worden belast.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-444a980b5e9180fe44cd4c72 (cited by lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Art. V.4-19. De werkgever moet elke werknemer die geregeld onder een volstrekte overdruk van meer dan 1.200 hectopascal werkt, wekelijks een ononderbroken rustperiode van 48 uur toekennen.
Afdeling 6.
<Opgeheven bij KB 2018-02-07/05, art. 2, 003; Inwerkingtreding : 08-03-2018>
```

### wellbeing-at-work-code-2017 p-60054fd6a397ab82fee7ba0f (context by lk-933e74e0-8b43-485b-a879-9b69ce4d5f39)

```text
Art. V.4-20.
<Opgeheven bij KB 2018-02-07/05, art. 2, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK III. - Bepalingen betreffende de duikwerkzaamheden
Afdeling 1. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-adf634ad0669bfbe42c9d5d1 (context by lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5)

```text
Art. V.4-23. De werkgever vermeldt de volgende aanvullende inlichtingen in het bij artikel V.4-12 bedoelde register voor werkzaamheden in een hyperbare omgeving:
1� het gevolgde duikprofiel: de diepte, de duur, de duikinterval;
2� de druk van de duik, de decompressieprocedure en het eventueel gebruik van zuivere zuurstof tijdens de decompressiefase;
3� het type van de gebruikte duikuitrusting.
Afdeling 3. - Voorwaarden om de activiteit van duiker uit te oefenen
```

### wellbeing-at-work-code-2017 p-faeebbfb9a2b6872ee2d0693 (cited by lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5)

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

### wellbeing-at-work-code-2017 p-d19da0564681c8f16d35afa8 (context by lk-6104b7d5-e4ae-478f-86ba-a512a30f77f5)

```text
Art. V.4-25.
<Opgeheven bij KB 2018-02-07/05, art. 3, 003; Inwerkingtreding : 08-03-2018>
HOOFDSTUK IV. - Werkzaamheden in persluchtcaissons
Afdeling 1. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-c91c062c823529c83049891d (context by lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219)

```text
Art. VI.3-37.[1 � 1. Onverminderd de toepassing van de specifieke bepalingen van de artikelen VI.3-67 tot VI.3-72, verschaft de werkgever een passende theoretische en praktische opleiding aan alle werknemers die aan asbest worden of kunnen worden blootgesteld.
Deze opleiding wordt verstrekt voorafgaand aan de eerste mogelijke blootstelling en vervolgens jaarlijks, alsook wanneer aanvullende opleidingsbehoeften worden vastgesteld. De preventieadviseur-arbeidsarts en het Comit� geven een voorafgaand advies over het opleidingsprogramma en zijn uitvoering.
De duur van deze opleiding wordt afgestemd op de taken van de betrokken werknemers.
� 2. De inhoud van deze opleiding is voor de werknemers gemakkelijk te begrijpen. Zij wordt afgestemd op de kenmerken van het beroep van de werknemers en de specifieke taken en werkmethoden die met het beroep gepaard gaan. Zij verschaft hun de nodige actuele kennis en vaardigheden inzake preventie en veiligheid, met name met betrekking tot:
1� de eigenschappen van asbest en de effecten van asbest op de gezondheid bij blootstelling aan asbest, met inbegrip van het synergetische effect van roken;
2� de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
3� de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
4� de vereisten en voorschriften inzake het gezondheidstoezicht;
5� de veilige werkmethoden, beschermingsmiddelen en meettechnieken;
6� het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen;
7� de noodprocedures, met inbegrip van eerste hulp op de bouwplaats;
8� de ontsmettingsprocedures;
9� de verwijdering van afvalstoffen;
10� de reglementering inzake de bescherming van werknemers tegen de blootstelling aan asbest.
� 3. Deze opleiding wordt gegeven door een lesgever met aantoonbare actuele kennis van en praktijkervaring met de beroepsblootstelling aan asbest ingevolge de werkzaamheden van de werknemers waarvoor de opleiding bedoeld is.
Het gebruikte les- en cursusmateriaal, en de documentatie die aantoont dat de lesgever voldoet aan deze voorwaarden, worden ter beschikking gehouden van de met het toezicht belaste ambtenaar.
� 4. Iedere werknemer die de opleiding heeft gevolgd, krijgt een bewijs van deelname waarop de datum, duur, taal en inhoud van de opleiding worden vermeld, evenals de naam en kwalificatie van de lesgever.]1
----------
(1)<KB 2025-12-19/29, art. 19, 033; Inwerkingtreding : 22-12-2025>
Afdeling 6. - Algemene technische preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-9bc0a7bc684cb62744262ee8 (cited by lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219)

```text
Art. VI.3-38.� 1. [2 Onder voorbehoud van de toepassing van boek VI, titel 2, wordt bij alle werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, de blootstelling van werknemers aan stof afkomstig van asbest of asbesthoudende materialen op de arbeidsplaats tot een minimum beperkt en wordt zij in ieder geval zo laag gehouden als technisch mogelijk is onder de grenswaarde bedoeld in artikel VI.3-2, 4�.]2
De werkgever neemt hiertoe de volgende maatregelen :
a) v��r aanvang van de werken stelt hij de [1 preventieadviseur-arbeidsarts]1 en de preventieadviseur arbeidsveiligheid hiervan op de hoogte;
b) [2 het aantal werknemers dat aan asbeststof wordt of kan worden blootgesteld, wordt zo klein mogelijk gehouden;]2
c) [2 de werkproc�d�s zijn zo ingericht dat er geen asbeststof vrijkomt of, indien dat onmogelijk is, dat wordt vermeden dat asbeststof vrijkomt in de lucht, door middel van maatregelen zoals:
- de onderdrukking van asbeststof;
- de afzuiging van asbeststof bij de bron;
- het continu laten neerslaan van in de lucht zwevende asbestvezels;]2
d) enkel handwerktuigen en mechanische werktuigen met lage snelheid die enkel grof stof of snijdsels doen ontstaan, mogen gebruikt worden;
e) alle lokalen en uitrustingen die dienen voor de behandeling van asbest of die met asbest of asbesthoudend materiaal in contact komen, kunnen en worden doeltreffend en regelmatig gereinigd en onderhouden;
f) asbest en materialen waaruit asbestvezels vrijkomen of stof dat asbest bevat, worden opgeborgen en vervoerd in daartoe geschikte gesloten verpakkingen die voldoende bestand zijn tegen stoten en scheuren en gekenmerkt overeenkomstig de bepalingen van de bijlage bij het koninklijk besluit van 23 oktober 2001;
[2 g) de werknemers ondergaan een passende ontsmettingsprocedure;
h) bij werkzaamheden in gesloten ruimten wordt adequate bescherming gewaarborgd;]2
� 2. V��r de aanvang van de werken stelt de werkgever de procedures vast om het afval te verwijderen.
Er worden maatregelen genomen om te beletten dat asbestafval zou gemengd worden met ander bouw- en sloopafval.
De afvalstoffen worden zo spoedig mogelijk verzameld, verpakt volgens de bepalingen van � 1, tweede lid, f) en van de arbeidsplaats weggevoerd.
De in deze paragraaf bedoelde afvalstoffen worden vervolgens behandeld overeenkomstig de in het betrokken Gewest geldende bepalingen.
� 3. Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :
a) de plaatsen waar de werken worden uitgevoerd, worden, volgens de bepalingen van artikel VI.2-6, afgebakend en gesignaleerd met borden die het gevaar van asbest aanduiden en de gevolgen die het voor de gezondheid kan hebben;
b) enkel de werknemers die ze voor hun werk of hun functie moeten betreden, hebben toegang tot deze plaatsen;
```

### wellbeing-at-work-code-2017 p-4895cfdfd4bddcf0c4ddbb37 (cited by lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219)

```text
c) er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;
d) de passende werkkledij en beschermkledij die overeenkomstig de bepalingen van boek IX, titel 2 en 3 ter beschikking wordt gesteld van de werknemers, worden dermate opgeborgen dat de werk- en de beschermkledij de normale kledij niet kunnen besmetten.
Het is de werknemers verboden de werkkledij en beschermkledij buiten het bedrijf te brengen.
Indien het bedrijf niet zelf voor de reiniging ervan zorgt, wordt werkkledij en beschermkledij gewassen in daartoe bijzonder uitgeruste, buiten het bedrijf gelegen wasserijen. In dat geval wordt de kledij in hermetisch gesloten verpakkingen vervoerd;
e) indien het werk in een stoffige atmosfeer gebeurt, worden passende en adequate sanitaire voorzieningen met douches ter beschikking gesteld van de werknemers;
f) de PBM worden, overeenkomstig de desbetreffende bepalingen, op een daartoe aangewezen plaats bewaard, voor ieder gebruik gecontroleerd en na ieder gebruik gereinigd en tijdig hersteld en vervangen;
g) wanneer de blootstelling niet met andere middelen kan worden beperkt en de naleving van de grenswaarde het dragen van individuele ademhalingstoestellen vereist, mag dit niet blijvend zijn en wordt het voor iedere werknemer tot het strikt noodzakelijke beperkt. Voor werkzaamheden waarbij het dragen van individuele ademhalingstoestellen vereist is, worden rustpauzes voorzien, afhankelijk van de fysieke en klimatologische belasting. [2 De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v��r elk gebruik.]2
De bepaling van de rustperiodes gebeurt na voorafgaand advies van de leden van het Comit� en van de [1 preventieadviseur-arbeidsarts]1 en in samenspraak met de betrokken werknemers.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2025-12-19/29, art. 20, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-9cb23d4c0184f4d73c072cf3 (context by lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219)

```text
Art. VI.3-39.De werkgever zorgt ervoor dat geen enkele werknemer wordt blootgesteld aan een asbestconcentratie in de lucht die groter is dan de grenswaarde.
Bij overschrijding van de grenswaarde wordt het werk onderbroken. De oorzaken van de overschrijding worden opgespoord en er worden zo snel mogelijk passende maatregelen genomen om deze situatie te verhelpen.
De werkgever vraagt het advies van de [1 preventieadviseur-arbeidsarts]1 en het Comit� over deze maatregelen.
In spoedeisende gevallen informeert de werkgever het Comit� over de getroffen maatregelen.
Het is verboden het werk te hervatten zolang er geen passende maatregelen ter bescherming van de betrokken werknemers genomen zijn.
Om de doeltreffendheid van die maatregelen na te gaan, laat de werkgever het asbestgehalte in de lucht onmiddellijk opnieuw meten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK VIII.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-68cf8520ac43b9878181fc89 (context by lk-706395b9-04f5-4b35-b086-de633fda7063)

```text
Art. VI.3-67.[1 � 1. Alle werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, met inbegrip van werfleiders, volgen de basisopleiding bedoeld in deze afdeling vooraleer deze werkzaamheden aan te vatten.
Zij volgen eveneens een jaarlijkse bijscholing. Werknemers die de jaarlijkse bijscholing niet hebben gevolgd, mogen deze werkzaamheden niet langer uitvoeren tot zij opnieuw de basisopleiding gevolgd hebben.
� 2. Voor het verstrekken van de basisopleiding en de bijscholing doet de werkgever een beroep op een externe organisator die vermeld is op de "lijst van organisatoren van opleidingen en bijscholingen inzake asbestverwijdering" bedoeld in artikel VI.3-71.]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-f1e7ccc80eaf0f65cf67934e (cited by lk-706395b9-04f5-4b35-b086-de633fda7063)

```text
Art. VI.3-68.[1 � 1. De basisopleiding heeft tot doel om aan werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, de kennis en vaardigheden te verschaffen die nodig zijn om deze werkzaamheden uit te voeren zonder risico's voor hun welzijn op het werk.
Daartoe omvat deze opleiding minstens de volgende onderwerpen:
1� de inhoud bepaald in artikel VI.3-37, � 2;
2� de reglementering inzake sloop en verwijdering van asbest of asbesthoudende materialen;
3� de technieken voor sloop en verwijdering van asbest of asbesthoudende materialen en de daaraan verbonden risico's voor het welzijn;
4� het gebruik van technologische apparatuur en machines om het vrijkomen en de verspreiding van asbestvezels tijdens de arbeidsprocessen te beperken;
5� de specifieke regels voor het gebruik van PBM, de noodprocedures en de ontsmettingsprocedures die voortvloeien uit het feit dat het gaat om sloop- en verwijderingswerkzaamheden;
6� de specifieke regels en technieken voor het behandelen, inzamelen en afvoeren van asbestafval.
De opleiding wordt zo goed mogelijk afgestemd op de kenmerken van het beroep van de werknemers en de daaraan verbonden specifieke taken en werkmethoden.
De opleiding wordt afgesloten met een evaluatie van de deelnemers die nagaat of zij de kennis en vaardigheden bedoeld in dit artikel hebben verworven.
De duur van de basisopleiding bedraagt ten minste:
1� 32 uur voor werknemers belast met het slopen of verwijderen van asbest of asbesthoudende materialen en voor werfleiders;
2� in afwijking van punt 1�, 8 uur voor werknemers die uitsluitend eenvoudige handelingen verrichten zoals bedoeld in artikel VI.3-54.
� 2. De jaarlijkse bijscholing wordt toegespitst op vastgestelde opleidingsbehoeften en, in voorkomend geval, op aangepaste of nieuwe technieken of werkmethoden. De bijscholing moet niet alle onderwerpen van de basisopleiding hernemen, maar bevat in elk geval een module over het juiste gebruik van ademhalingsbescherming.
De duur van de jaarlijkse bijscholing bedraagt ten minste 8 uur en is gericht op de specifieke taken van de werknemers die sloop- en verwijderingswerkzaamheden van asbest of asbesthoudende materialen uitvoeren, of, voor werfleiders, op de specifieke taken van de werfleiders.
� 3. De basisopleiding en de jaarlijkse bijscholing zijn voor de helft gewijd aan praktijkoefeningen waarbij de werkomstandigheden van een bouwplaats voor de sloop of verwijdering van asbest of asbesthoudende materialen worden gesimuleerd, zonder dat hiervoor asbest of asbesthoudende materialen worden gebruikt.]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-0f3ab301be6e0c1122e6f2a3 (context by lk-706395b9-04f5-4b35-b086-de633fda7063)

```text
Art. VI.3-69.[1 � 1. Iedere werknemer die geslaagd is voor de basisopleiding ontvangt een opleidingsgetuigschrift met de volgende vermeldingen:
1� de naam en voornaam van de werknemer;
2� de datum/data van de opleiding;
3� de duur van de opleiding;
4� de inhoud van de opleiding;
5� de taal waarin de opleiding gegeven werd;
6� de evaluatie van de opleiding;
7� de naam, kwalificatie en contactgegevens van de organisator die de opleiding heeft verstrekt.
� 2. Na afloop van een jaarlijkse bijscholing ontvangen alle aanwezigen een bewijs van deelname.]1
----------
(1)<KB 2025-12-19/29, art. 32, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-8662a5687d6e965715d351ce (cited by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, lk-1917d175-a48c-4fc8-90b0-2753cbab730b)

```text
Art. VI.4-1.Voor de toepassing van [1 dit hoofdstuk]1 wordt verstaan onder :
1� de aanvrager : elke onderneming [1 ...]1, die een erkenning of een hernieuwing van erkenning aanvraagt om de in artikel 6bis, eerste en tweede lid van de wet bedoelde werkzaamheden te mogen uitvoeren;
2� sloop- of verwijderingswerkzaamheden : sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen;
3� soorten technieken voor sloop- of asbestverwijderingswerken : de technieken voor sloop - of asbestverwijderingswerken bedoeld in titel 3 van dit boek.
----------
(1)<KB 2025-12-19/29, art. 40, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-4f0a5af4af88f5c5d4aff43c (cited by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, lk-1917d175-a48c-4fc8-90b0-2753cbab730b)

```text
Art. VI.4-2.[1 De ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren zoals bedoeld in artikel 6bis, eerste en tweede lid van de wet, moeten beschikken over een erkenning overeenkomstig de voorwaarden en modaliteiten bepaald in dit hoofdstuk.
Werkgevers die uitsluitend erkend worden voor het uitvoeren van sloop- of verwijderingswerkzaamheden in hun eigen onderneming, mogen geen sloop- of verwijderingswerkzaamheden bij derden verrichten.]1
----------
(1)<KB 2025-12-19/29, art. 41, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-978a7f39c401646ab7c828c8 (context by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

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

### wellbeing-at-work-code-2017 p-2e13fc2b194c1e38eafd1c97 (context by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, lk-1917d175-a48c-4fc8-90b0-2753cbab730b)

```text
Art. VI.3-73. [1 Indien een nieuwe methode of werkwijze een beter resultaat waarborgt en de bescherming van de werknemer bij toepassing ervan gelijkwaardig of beter is en deze methode niet conform is met ��n of meerdere bepalingen in deze titel, kan er een afwijking gevraagd worden aan de leidend ambtenaar TWW.
In dat geval legt de werkgever die de werken zal uitvoeren de volgende documenten ter goedkeuring voor aan de leidend ambtenaar TWW:
1� een gedetailleerde beschrijving van de nieuwe methode of werkwijze, gebruikte installaties en werktuigen, en de structuren/materialen waarop deze zal toegepast worden;
2� een lijst van de bepalingen waarvan wordt afgeweken;
3� een motivering die aantoont dat deze nieuwe methode een beter resultaat waarborgt en minstens een equivalent beschermingsniveau garandeert;
4� een werkplan.
De leidend ambtenaar TWW kan de werkgever vragen om een voorstel voor een proefwerf waar de nieuwe methode zal worden uitgevoerd en gevalideerd, in de aanwezigheid van een met het toezicht belaste ambtenaar. Na uitvoering van de proefwerf wordt de validering van de methode voorgelegd aan de leidend ambtenaar TWW.
Nadat de goedkeuring bedoeld in het tweede lid, werd verkregen, wordt deze gevoegd bij het werkplan, en worden de werken gemeld overeenkomstig artikel VI.3-27.
Deze goedkeuring wordt uitsluitend verleend aan de onderneming die deze heeft aangevraagd en voor de werf waarvoor deze werd aangevraagd of, indien uitdrukkelijk vermeld, voor andere werven van dezelfde onderneming.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 33, 033; Inwerkingtreding : 22-12-2025>
TITEL 4. [1 - Specifieke bepalingen voor asbestverwijderaars]1
----------
(1)<KB 2025-12-19/29, art. 38, 033; Inwerkingtreding : 22-12-2025>
HOOFDSTUK I. [1 - Erkenning van ondernemingen die sloop- of verwijderingswerkzaamheden uitvoeren waarbij belangrijke hoeveelheden asbest kunnen vrijkomen]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
Afdeling 1. [1 - Algemene bepalingen en definities]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### welfare-act-1996 p-5c984489b05c2b8df2b5ed20 (context by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

```text
Art. 6.ledere werknemer moet in zijn doen en laten op de arbeidsplaats, overeenkomstig zijn opleiding en de door de werkgever gegeven instructies, naar zijn beste vermogen zorg dragen voor zijn eigen veiligheid en gezondheid en deze van de andere betrokken personen.
Daartoe moeten de werknemers vooral, overeenkomstig hun opleiding en de door de werkgever gegeven instructies :
1° op de juiste wijze gebruik maken van machines, toestellen, gereedschappen, gevaarlijke stoffen, vervoermiddelen en andere middelen;
2° op de juiste wijze gebruik maken van de persoonlijke beschermingsmiddelen die hun ter beschikking zijn gesteld en die na gebruik weer opbergen;
3° de specifieke veiligheidsvoorzieningen van met name machines, toestellen, gereedschappen, installaties en gebouwen niet willekeurig uitschakelen, veranderen of verplaatsen en deze voorzieningen op de juiste manier gebruiken;
4° de werkgever en de interne dienst voor preventie en bescherming op het werk onmiddellijk op de hoogte brengen van iedere werksituatie waarvan zij redelijkerwijs kunnen vermoeden dat deze een ernstig en onmiddellijk gevaar voor de veiligheid en de gezondheid met zich brengt, alsmede van elk vastgesteld gebrek in de beschermingssystemen;
5° bijstand verlenen aan de werkgever en de interne dienst voor preventie en bescherming op het werk, zolang dat nodig is om hen in staat te stellen alle taken uit te voeren of aan alle verplichtingen te voldoen die met het oog op het welzijn van de werknemers bij de uitvoering van hun werk zijn opgelegd;
6° bijstand verlenen aan de werkgever en de interne dienst voor preventie en bescherming op het werk, zolang dat nodig is, opdat de werkgever ervoor kan zorgen dat het arbeidsmilieu en de arbeidsomstandigheden veilig zijn en geen risico's opleveren voor de veiligheid en de gezondheid binnen hun werkterrein.
(7° op positieve wijze bijdragen tot het preventiebeleid dat wordt tot stand gebracht in het kader van de bescherming van de werknemers tegen geweld, pesterijen en ongewenst seksueel gedrag op het werk, zich onthouden van iedere daad van geweld, pesterijen of ongewenst seksueel gedrag op het werk en zich onthouden van elk wederrechtelijk gebruik [1 van de procedures]1.) <W 2002-06-11/31, art. 4, 006; Inwerkingtreding : 01-07-2002>
De Koning kan de verplichtingen van de werknemers nader bepalen en verder uitwerken met toepassing van of ter voorkoming van specifieke risicosituaties.
----------
(1)<W 2014-02-28/21, art. 3, 029; Inwerkingtreding : 01-09-2014>
Hoofdstuk IIbis. - Specifieke bepalingen betreffende ondernemingen met een bepaalde risicovolle activiteiten. <Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005>
```

### welfare-act-1996 p-3ab1e924d89b64a881e5081a (cited by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

```text
Art. 6bis. <Ingevoegd bij W 2004-12-27/30, art. 157, Inwerkingtreding : 01-01-2005> Elke werkgever is verplicht om voor in zijn bedrijf verrichte sloop- of verwijderingswerkzaamheden waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, een beroep te doen op een daartoe erkende onderneming.
Elke werkgever, die sloop- of verwijderingswerkzaamheden uitvoert waarbij belangrijke hoeveelheden asbest kunnen vrijkomen, moet, met het oog op de bescherming van de werknemers waarop hij een beroep doet voor het uitvoeren van die werken, erkend worden.
De Koning bepaalt de voorwaarden waaronder en de nadere regels volgens welke de ondernemingen bedoeld in het eerste lid en de werkgevers bedoeld in het tweede lid kunnen erkend worden, wat de technische bekwaamheden waarover men moet beschikken betreft om de werken uit te voeren, de beschermingsmiddelen voor de werknemers, alsook hun vorming en informatie.
De Koning kan, bij besluit overlegd in Ministerraad, de in het eerste en tweede lid bedoelde verplichting uitbreiden tot die gevallen waar het niet correct uitvoeren van zeer gespecialiseerde werkzaamheden aanleiding kan geven tot een ernstig probleem voor de werknemers.
```

### welfare-act-1996 p-d3b004e1ab151490adc1c667 (context by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

```text
Art. 6ter. [1 De werken bedoeld in artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vormen het voorwerp van een voorafgaande aangifte bij de daartoe door de Koning aangeduide overheid.
Deze aangifte gebeurt overeenkomstig de bepalingen van artikel 30bis van voormelde wet van 27 juni 1969 en de uitvoeringsbesluiten ervan.
De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 3, 026; Inwerkingtreding : 01-01-2014>
HOOFDSTUK III. - (Bijzondere bepalingen betreffende tewerkstelling op eenzelfde arbeidsplaats of op aanpalende of naburige arbeidsplaatsen.) <W 2007-06-03/81, art. 86; Inwerkingtreding : 02-08-2007>
```

### wellbeing-at-work-code-2017 p-255f3e3cc540e047213b6c92 (cited by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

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

### wellbeing-at-work-code-2017 p-1cd3cdbc6e3098192a3d1c97 (cited by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, lk-1917d175-a48c-4fc8-90b0-2753cbab730b)

```text
Afdeling 3. [1 - Erkenningsprocedure]1
----------
(1)<KB 2025-12-19/29, art. 39, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-19e1f3f34c95ff810de28a55 (context by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

```text
Art. VI.3-49. In toepassing van de bepalingen van de artikelen VI.3-22, VI.3-23, VI.3-36 en VI.3-37 verstrekt hij aan de werknemers inlichtingen over de aard en het verloop van de werken en de specifieke bescherming in elk stadium ervan. Deze inlichtingen zijn in een schriftelijk document voor de werknemers beschikbaar.
HOOFDSTUK X. - Specifieke technische preventiemaatregelen bij sloop- en verwijderingswerken van asbest of asbesthoudend materiaal
Afdeling 1. - Organisatie van de werkzaamheden
```

### wellbeing-at-work-code-2017 p-16f8037e5e50330c83281713 (cited by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

```text
Art. VI.3-50.De sloop- en verwijderingswerken van asbest of asbesthoudend materiaal worden slechts uitgevoerd door ondernemingen die erkend zijn overeenkomstig titel 4 van dit boek.
[1 In afwijking van het bepaalde in het eerste lid, kunnen de eenvoudige handelingen, bedoeld in artikel VI.3-54, eveneens worden uitgevoerd door ondernemingen die opgenomen zijn in de lijst bedoeld in artikel VI.4-23, evenals door de werkgevers bedoeld in artikel VI.4-20 tweede lid, onder de aldaar vermelde voorwaarden.]1
----------
(1)<KB 2025-12-19/29, art. 26, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-411569aeacdc4f6bc15666f7 (context by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

```text
Art. VI.3-51.Voor alle sloop- of verwijderingswerken van asbest of asbesthoudende materialen stelt de werkgever een werkplan op.
Naast de gegevens bedoeld in artikel VI.3-43, tweede lid b) tot f) bepaalt dit werkplan :
a) dat het asbest en het asbesthoudend materiaal worden verwijderd voordat sloopwerkzaamheden worden uitgevoerd, behalve wanneer deze verwijdering voor de werknemers een groter risico zou inhouden dan het asbest of de asbesthoudende materialen niet te verwijderen;
b) de procedure die zal worden gevolgd wanneer de sloop- en verwijderingswerkzaamheden van asbest of asbesthoudend materiaal be�indigd zijn, om vast te stellen dat er geen risico's van blootstelling aan asbest op de arbeidsplaats meer zijn bij de hervatting van het werk.
[1 Dit werkplan wordt nauwgezet gevolgd. Indien tijdens de uitvoering van de werken blijkt dat er, om technische of om veiligheidsredenen, van dit plan moet afgeweken worden, wordt dit omstandig gemotiveerd in een aanvulling bij het werkplan.]1
----------
(1)<KB 2023-02-12/02, art. 10, 021; Inwerkingtreding : 09-03-2023>
Afdeling 2. -Toe te passen technieken
```

### wellbeing-at-work-code-2017 p-815fa7730379833a757b4fd9 (context by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

```text
Art. VI.4-19. [1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1� de techniek van de eenvoudige handelingen: de techniek bedoeld in artikel VI.3-54;
2� soorten asbesthoudende materialen en hun toepassingen: soorten asbesthoudende materialen en hun toepassingen, bedoeld in de niet-limitatieve lijst in bijlage VI.4-3.]1
----------
(1)<Ingevoegd bij KB 2025-12-19/29, art. 56, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-72e97cdb7fbaa679f6b0c058 (cited by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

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

### wellbeing-at-work-code-2017 p-26b62002128c9ed1198f9185 (context by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38)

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

### wellbeing-at-work-code-2017 p-45a98a69b63c4a1f4588852e (cited by lk-ea9e7ed5-4a49-418b-ab99-61ba1d34cc38, lk-1917d175-a48c-4fc8-90b0-2753cbab730b)

```text
Art. VI.4-5.� 1. [1 De aanvrager dient een aanvraag tot erkenning of hernieuwing van erkenning, evenals de erbij horende stukken, in bij de [2 algemene directie]2 HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
� 2. De aanvraag vermeldt [1 inzonderheid]1 de soorten technieken voor sloop- of asbestverwijderingswerken waarop de erkenningsaanvraag betrekking heeft.
� 3. [1 ...]1
----------
(1)<KB 2024-05-12/20, art. 116, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2025-12-19/29, art. 44, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-3769324eb1928cbc0aaf20f7 (context by lk-1917d175-a48c-4fc8-90b0-2753cbab730b)

```text
Art. VI.4-6.[1 ...]1
De algemene directie HUA kan, indien zij dit nodig acht, alle terzake doende bijkomende documenten, bewijsstukken en inlichtingen eisen.
----------
(1)<KB 2025-12-19/29, art. 45, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-cf47b6219c6204e3073b8923 (context by lk-034c640c-bef9-4e25-9bad-abce8ba6ad13)

```text
Art. VII.1-34.De werkgever is ertoe gehouden de werknemers PBM en werkkledij te verschaffen overeenkomstig de bepalingen van boek IX, titels 2 en 3.
Voor werkzaamheden waarbij er een risico bestaat voor [1 het welzijn]1 van de werknemers door werk met biologische agentia stelt hij bovendien passende beschermende kleding of andere geschikte bijzondere kleding ter beschikking van de werknemers.
Hij neemt de nodige maatregelen opdat al de noodzakelijke beschermende uitrusting:
1� op correcte wijze op een daartoe aangewezen plaats wordt bewaard;
2� zo mogelijk v��r, maar in ieder geval na ieder gebruik wordt gecontroleerd en gereinigd;
3� indien defect, wordt hersteld of vervangen voordat zij weer wordt gebruikt.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-5847f44b5dd9af406d03742f (cited by lk-034c640c-bef9-4e25-9bad-abce8ba6ad13, lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-35. De werkgever moet ervoor zorgen dat:
1� de werkkledij en de beschermende uitrusting, met inbegrip van de in artikel VII.1-34, tweede lid bedoelde passende beschermende kledij of andere geschikte bijzondere kledij, die door biologische agentia verontreinigd kunnen zijn, bij het verlaten van de werkzone worden uitgetrokken en, alvorens de onder punt 2� bedoelde maatregelen worden genomen, van andere kledij gescheiden worden bewaard;
2� dergelijke kledij en beschermende uitrusting ontsmet en gereinigd of zo nodig vernietigd wordt.
De kosten van de hygi�nische maatregelen mogen niet ten laste komen van de werknemers.
HOOFDSTUK IX. - Opleiding en voorlichting van de werknemers en hun vertegenwoordigers
```

### wellbeing-at-work-code-2017 p-24cb3e6af08192803e42b43b (cited by lk-034c640c-bef9-4e25-9bad-abce8ba6ad13, lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-36. De werkgever neemt passende maatregelen opdat de werknemers en de leden van het Comit� een voldoende en adequate opleiding op basis van alle beschikbare gegevens krijgen, met name in de vorm van voorlichting en instructies met betrekking tot:
1� mogelijke risico's voor de gezondheid;
2� voorzorgsmaatregelen om blootstelling te voorkomen;
3� hygi�nische voorschriften;
4� het dragen en gebruiken van beschermende uitrusting en kledij;
5� de door de werknemers te nemen maatregelen in geval van en ter voorkoming van incidenten.
Deze opleiding moet:
1� worden gegeven bij de aanvang van het werk waarbij de werknemers met biologische agentia in aanraking komen;
2� worden aangepast aan de ontwikkeling van de risico's en aan het ontstaan van nieuwe risico's;
3� indien nodig, op gezette tijden worden herhaald.
```

### wellbeing-at-work-code-2017 p-2b493694d273dbb5da7430c2 (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-37. De leden van het Comit� krijgen inzage in anonieme collectieve informatie.
```

### wellbeing-at-work-code-2017 p-3a830ae57adb1306a5ce5577 (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-38. De werkgever verstrekt de leden van het Comit� de in de artikelen VII.1-75 en VII.1-81 bedoelde informatie.
HOOFDSTUK X. - Maatregelen inzake informatie voor specifieke situaties
```

### wellbeing-at-work-code-2017 p-313b5b0c043fce25b63a8ca8 (cited by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-39. De werkgever verstrekt op de arbeidsplaats schriftelijke instructies, in voorkomend geval via aanplakbiljetten, die ten minste de procedure vermelden die moet worden gevolgd ingeval:
1� er zich een ongeval of ernstig incident voordoet met een biologisch agens;
2� er gewerkt wordt met een biologisch agens van groep 4.
```

### wellbeing-at-work-code-2017 p-972d7ecd33390a2304ec0ce1 (cited by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-40. De werkgever moet de werknemers en de leden van het Comit� onmiddellijk op de hoogte stellen van ieder ongeval of incident dat mogelijkerwijs heeft geleid tot het vrijkomen van een biologisch agens dat een infectie of ernstige ziekte bij de mens kan veroorzaken.
Bovendien moet de werkgever de werknemers en de leden van het Comit� zo snel mogelijk op de hoogte stellen van ieder ongeval of ernstig incident, de oorzaken ervan en van de genomen of te nemen maatregelen om de situatie te verhelpen.
```

### wellbeing-at-work-code-2017 p-9970137737a6eb60099c5dfa (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-41.De werknemers delen elk ongeval of incident met een biologisch agens mee aan de werkgever, de bevoegde preventieadviseur of de [1 preventieadviseur-arbeidsarts]1.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK XI. - Gezondheidstoezicht
```

### wellbeing-at-work-code-2017 p-ee077b1b70ee34f7e9520e45 (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-17. Indien de resultaten van de risicoanalyse aantonen dat de blootstelling of de eventuele blootstelling verband houdt met een biologisch agens van groep 1 zonder identificeerbaar risico voor de gezondheid van de werknemers, inclusief de levende, verzwakte vaccins, is de werkgever ertoe gehouden de principes voor een goede arbeidsveiligheid en -hygi�ne na te leven.
```

### wellbeing-at-work-code-2017 p-edf28d32bf0df7f72e2dab72 (cited by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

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

### wellbeing-at-work-code-2017 p-e7005e9e7291c5af686c8f12 (context by lk-6afcd544-60ba-4302-90b2-77d469514e3b)

```text
Art. VII.1-19.In diensten op het gebied van de gezondheidszorg en de diergeneeskunde omvatten de maatregelen voor een adequate bescherming van [1 het welzijn]1 van de betrokken werknemers inzonderheid:
1� de omschrijving van passende ontsmettings- en desinfectieprocedures;
2� de uitwerking van procedures voor veilige omgang met en verwijdering van besmette afvalmaterialen.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-fd93665df07f2ffa71b96c27 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-3. De werkgever is ertoe gehouden passende organisatorische maatregelen te nemen, passende middelen te gebruiken, of zulke middelen aan de werknemers te bezorgen, inzonderheid arbeidsmiddelen voor het heffen van lasten, om te voorkomen dat de werknemers lasten manueel moeten hanteren.
```

### wellbeing-at-work-code-2017 p-044a3916da8156f99cd36d90 (cited by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-4.Wanneer niet kan worden voorkomen dat de werknemers lasten manueel moeten hanteren, treft de werkgever de volgende maatregelen, waarbij hij rekening houdt met de risicoanalyse bedoeld in artikel VIII.3-2:
1� hij richt de werkposten zodanig in dat het hanteren kan gebeuren in optimale voorwaarden betreffende [1 het welzijn]1;
2� hij ziet er op toe dat de risico's voor met name rugletsel, worden voorkomen of beperkt door passende maatregelen te treffen.
----------
(1)<KB 2024-05-12/20, art. 125, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-0b1e44420158142497a03921 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-5.De werkgever stelt de risicoanalyse en de preventiemaatregelen bedoeld in de artikelen VIII.3-2 tot VIII.3-4 vast, na het advies van de bevoegde preventieadviseur en de [1 preventieadviseur-arbeidsarts]1 en dat van het Comit� te hebben ingewonnen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9b508560336bb57d9a463215 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-6. De werkgever informeert de werknemers over alle maatregelen die, in toepassing van deze titel, betreffende het manueel hanteren van lasten worden genomen.
De werknemers ontvangen inzonderheid algemene aanwijzingen en, telkens wanneer het mogelijk is, nauwkeurige inlichtingen betreffende het gewicht van de last en het zwaartepunt of de zwaarste kant, wanneer het gewicht van de inhoud van een verpakking niet over het middelpunt is verdeeld.
```

### wellbeing-at-work-code-2017 p-dbe7859c4c77943f26ecc5cf (cited by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-7. Bovendien zorgt de werkgever ervoor dat de werknemers een adequate opleiding krijgen en nauwkeurige inlichtingen ontvangen :
1� over de manier waarop lasten gehanteerd moeten worden;
2� over de risico's die zij lopen wanneer de werkzaamheden niet op een technisch correcte manier worden uitgevoerd;
3� de risicofactoren bedoeld in artikel VIII.3-2, tweede lid, 5�.
```

### wellbeing-at-work-code-2017 p-55be4c39ebfe693b4c5d1199 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-8. De werkgever treft de nodige maatregelen opdat de werknemers belast met het manueel hanteren van lasten worden onderworpen aan een passend gezondheidstoezicht.
Het gezondheidstoezicht wordt uitgeoefend overeenkomstig de bepalingen van boek I, titel 4.
```

### wellbeing-at-work-code-2017 p-e867783428ce827191b33868 (context by lk-632bb23c-4f0c-40b1-a856-c496d55331f0)

```text
Art. VIII.3-9. Vooraleer hen met dit werk te belasten, onderwerpt de werkgever de werknemers belast met het manueel hanteren van lasten met risico voor met name rugletsel aan een voorafgaande gezondheidsbeoordeling.
Deze beoordeling omvat inzonderheid een onderzoek van het spierstelsel en beendergestel, en een cardiovasculair onderzoek.
```

### wellbeing-at-work-code-2017 p-5b3efcbca2017300606e02d5 (cited by lk-632bb23c-4f0c-40b1-a856-c496d55331f0, lk-25d1425c-41a5-43fd-b946-44c12c8365d3)

```text
Art. VIII.3-10.De werkgever onderwerpt de werknemers die manueel lasten moeten hanteren met risico voor met name rugletsel aan een periodieke gezondheidsbeoordeling.
[1 ...]1
[1 ...]1
----------
(1)<KB 2019-05-14/07, art. 15, 008; Inwerkingtreding : 21-06-2019>
TITEL 4. [1 - Werkzitplaatsen en rustzitplaatsen]1
----------
(1)<KB 2024-03-19/08, art. 3, 027; Inwerkingtreding : 25-05-2024>
```

### wellbeing-at-work-code-2017 p-9bdfe54b7477dce46f54f860 (cited by lk-632bb23c-4f0c-40b1-a856-c496d55331f0, lk-25d1425c-41a5-43fd-b946-44c12c8365d3)

```text
Art. VIII.4-1.� 1. De werkgever is ertoe gehouden voor elke activiteit die staande wordt verricht, een risicoanalyse uit te voeren overeenkomstig artikel I.2 6.
Deze risicoanalyse houdt rekening met het feit of de activiteit aanhoudend of doorgaans staande wordt uitgeoefend, evenals met de duur en de intensiteit van de blootstelling aan de statische belasting, teneinde elk risico voor het welzijn van de werknemers te beoordelen.
� 2. Indien uit de resultaten van de risicoanalyse bedoeld in � 1, blijkt dat er een risico voor het welzijn van de werknemers bestaat, neemt de werkgever de nodige maatregelen om ervoor te zorgen dat elke betrokken werknemer over een rustzitplaats beschikt waarop hij bij tussenpozen of na bepaalde tijdruimten kan gaan zitten.
Wanneer de aard van de activiteiten van de betrokken werknemer niet toelaat een rustzitplaats te gebruiken, organiseert de werkgever de activiteiten op dergelijke wijze dat deze werknemer bij tussenpozen of na bepaalde tijdruimten zittend kan werken op een werkzitplaats.
� 3. De rusttijden of de zittende werktijden moeten ten minste een kwartier tijdens de eerste helft van de arbeidsdag en ten minste een kwartier tijdens de tweede helft van de arbeidsdag bereiken.
Deze rusttijden of deze zittende werktijden moeten genomen worden ten vroegste na anderhalf uur en ten laatste na twee en een half uur prestaties.
De [1 preventieadviseur-arbeidsarts]1 kan, rekening houdend met de risico's waaraan de werknemer wordt blootgesteld of rekening houdend met de resultaten van het gezondheidstoezicht, andere rusttijden of zittende werktijden vaststellen, dan deze bepaald in het eerste en tweede lid.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-42ac1e244335c3fd1f87d323 (context by lk-25d1425c-41a5-43fd-b946-44c12c8365d3)

```text
Art. VIII.4-2.Voor de werknemers die activiteiten uitoefenen waarvan de aard verenigbaar is met zittend werk, stelt de werkgever een werkzitplaats ter beschikking.
```

### wellbeing-at-work-code-2017 p-5537dac534d3dd69b3d043bd (cited by lk-e05a8d09-90d8-40d6-8a68-4fd061f92747)

```text
Art. X.1-1. Voor de toepassing van deze titel wordt verstaan onder :
1� nachtarbeid : alle arbeid die tussen 20 en 6 uur wordt verricht;
2� nachtarbeider : iedere werknemer die nachtarbeid verricht of iedere werknemer die nachtprestaties verricht waarin zijn arbeidsregeling voorziet, in de zin van artikel 1 van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid;
3� ploegenarbeid : elke regeling van de arbeid in ploegen, waarbij werknemers na elkaar op dezelfde werkplek werken, volgens een bepaald rooster, ook bij toerbeurt en al dan niet continu, met als gevolg dat de werknemers over een bepaalde periode van dagen of weken op verschillende tijden moeten werken;
4� werknemer in ploegendienst: iedere werknemer die volgens een dienstrooster in ploegenarbeid werkt.
```

### wellbeing-at-work-code-2017 p-b01f47a96e0ad132888118b4 (context by lk-e05a8d09-90d8-40d6-8a68-4fd061f92747)

```text
Art. X.1-2-. � 1. Onverminderd de toepassing van artikel I.2-6, verricht de werkgever een risicoanalyse van alle nacht- en ploegenarbeid om te achterhalen welke nachtprestaties bijzondere risico's of lichamelijke of geestelijke spanningen voor de werknemer met zich meebrengen, en rekening houdend met de risico's inherent aan nacht- of ploegenarbeid.
� 2. Om de prestaties te achterhalen die bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengen moet de werkgever in zijn risicoanalyse volgende punten vaststellen, nader bepalen en evalueren :
1� de oorzaken en de graad van de verminderde waakzaamheid van de werknemer, die reeds zelf is verminderd omwille van de biologische desactivering tijdens de nacht;
2� de oorzaken en graad van de verhoging van de biologische activering, veroorzaakt door de nachtprestatie die bijzondere risico's of lichamelijke of geestelijke spanningen met zich meebrengt.
Een indicatieve lijst van de onder 1� en 2� bedoelde prestaties is opgenomen in bijlage X.1-1.
```

### wellbeing-at-work-code-2017 p-04fca2c22aca0347d32e240c (context by lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7)

```text
Art. X.2-10. De gebruiker zorgt ervoor dat het werk wordt uitgevoerd in de beste omstandigheden, opdat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De gebruiker neemt, voorafgaand aan elke door een uitzendkracht nieuw uitgeoefende activiteit, de volgende maatregelen :
1� zich vergewissen van de bijzondere beroepskwalificatie van de uitzendkracht;
2� zonder kosten voor de uitzendkracht ter beschikking stellen van de werkkledij overeenkomstig de bepalingen van boek IX, titel 3;
3� zonder kosten voor de uitzendkracht ter beschikking stellen van passende PBM overeenkomstig de bepalingen van boek IX, titel 2;
4� nagaan of de uitzendkracht die onderworpen is aan gezondheidstoezicht medisch geschikt werd verklaard om de te begeven werkpost of functie te bekleden aan de hand van het formulier voor de gezondheidsbeoordeling of een afdruk uit de centrale gegevensbank, bedoeld in artikel X.2-13.
```

### wellbeing-at-work-code-2017 p-f40b2c7d1a27abe42b5ffefe (cited by lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7)

```text
Art. X.2-11.� 1. De gebruiker of een lid van de hi�rarchische lijn dat voor het onthaal door de gebruiker werd aangeduid :
1� geeft elke uitzendkracht de relevante informatie over inzonderheid :
a) alle risico's verbonden aan de werkpost;
b) de verplichtingen van de hi�rarchische lijn;
c) de opdrachten en de bevoegdheden van de interne dienst;
d) de toegang tot de sociale voorzieningen;
e) de wijze van uitoefening van het recht op de spontane raadpleging;
f) de organisatie van de eerste hulpverlening;
g) de lokalisatie van de gevaarlijke toegangszones en de maatregelen genomen in spoedgevallen en in geval van ernstig en onmiddellijk gevaar;
2� bezorgt aan de uitzendkracht de specifieke veiligheidsinstructies die nodig zijn om de risico's eigen aan de werkpost of activiteit en de risico's verbonden aan de arbeidsplaats te voorkomen;
3� neemt de nodige maatregelen opdat de uitzendkracht een voldoende en aangepaste opleiding krijgt overeenkomstig artikel I.2-21.
� 2. De persoon belast met het onthaal bedoeld in � 1, oefent de taken uit bedoeld in artikel I.2-11, tweede lid, 9�.
De werkpostfiche of een register dat het identificatienummer van de fiche bevat, kan dienen als document bedoeld in artikel I.2-11, tweede lid, 9�.
� 3. Zodra een uitzendkracht tewerkgesteld is, verwittigt de gebruiker de bevoegde preventieadviseur van de interne dienst en de [1 preventieadviseur-arbeidsarts]1 en betrekt hen bij de in dit artikel bedoelde bijzondere maatregelen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-96abc1599e236e48d373ee35 (context by lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7)

```text
Art. X.2-12. De gebruiker vergewist er zich van dat de betrokken interne of externe dienst, in toepassing van de artikelen II.1-5 en II.1-6, in het bijzonder de volgende taken verricht :
1� de arbeidsplaatsen bezoeken en de werkpost onderzoeken die de uitzendkracht bezet of zal bezetten met het oog op de opmaak van de werkpostfiche;
2� een eventuele collectieve aanpassing van deze werkpost voorstellen;
3� het uitvoeren van de gezondheidsbeoordelingen bedoeld in artikel X.2-7, � 2, en in voorkomend geval de spontane raadplegingen.
HOOFDSTUK IV. - Centrale gegevensbank
```

### wellbeing-at-work-code-2017 p-8f35528d4fc493630fc20167 (context by lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7)

```text
Art. I.2-10. De werkgever betrekt de leden van de hi�rarchische lijn en de diensten voor preventie en bescherming op het werk bij de uitwerking, programmatie, uitvoering en evaluatie van het dynamisch risicobeheersingssysteem, het schriftelijk globaal preventieplan en het schriftelijk jaaractieplan.
Hij raadpleegt tevens het Comit�.
De werkgever legt het schriftelijk vastgelegde globaal preventieplan bij elke wijziging of aanpassing vooraf ter advies voor aan het Comit�.
De werkgever legt het ontwerp van jaaractieplan voor advies voor aan het Comit� uiterlijk de eerste dag van de tweede maand voorafgaand aan het begin van het dienstjaar waarop het betrekking heeft.
Het jaaractieplan mag niet worden uitgevoerd voordat het Comit� zijn advies heeft verstrekt of, bij ontstentenis daarvan v��r het begin van het dienstjaar waarop het slaat.
```

### wellbeing-at-work-code-2017 p-3fc67eed0a3aa60eeebd906a (cited by lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7)

```text
Art. I.2-11. .- De leden van de hi�rarchische lijn voeren, elk binnen hun bevoegdheid en op hun niveau, het beleid van de werkgever met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk uit.
Hiertoe hebben zij inzonderheid de volgende taken :
1� voorstellen en adviezen formuleren aan de werkgever in het kader van het dynamisch risicobeheersingssysteem;
2� ongevallen en incidenten die zich op de arbeidsplaats hebben voorgedaan onderzoeken en maatregelen voorstellen om dergelijke ongevallen en incidenten te voorkomen;
3� een effectieve controle uitoefenen op de arbeidsmiddelen, de collectieve en persoonlijke beschermingsmiddelen en de gebruikte stoffen en mengsels teneinde onregelmatigheden vast te stellen en maatregelen te nemen om hieraan een einde te maken;
4� opsporen van de psychosociale risico's verbonden aan het werk en waken over de tijdige behandeling ervan;
5� tijdig het advies inwinnen van de diensten voor preventie en bescherming op het werk;
6� controleren of de verdeling van de taken op een zodanige wijze geschiedt dat de verschillende taken worden uitgevoerd door werknemers die de daartoe vereiste bekwaamheid hebben en de vereiste opleiding en instructies hebben ontvangen;
7� waken over de naleving van de instructies die in toepassing van de wetgeving inzake het welzijn van de werknemers bij de uitvoering van hun werk moeten worden verstrekt;
8� zich ervan vergewissen dat de werknemers de inlichtingen die zij gekregen hebben in toepassing van de wetgeving inzake het welzijn van de werknemers bij de uitvoering van hun werk goed begrijpen en in praktijk brengen;
9� het onthaal van elke beginnende werknemer organiseren en een ervaren werknemer aanduiden die ermee belast is deze te begeleiden. Het door de werkgever aangeduid lid van de hi�rarchische lijn, belast met het organiseren van het onthaal, tekent onder zijn naam een document waaruit blijkt dat in het kader van zijn taken bedoeld onder 7� en 8� de nodige inlichtingen en instructies werden verstrekt met betrekking tot het welzijn op het werk.
```

### wellbeing-at-work-code-2017 p-dd0d50b379299f39c100bd49 (context by lk-142d8f47-64ae-4bfb-ba61-ba39c15c7cc7)

```text
Art. I.2-12.De werkgever evalueert regelmatig, in overleg met de leden van de hi�rarchische lijn en de diensten voor preventie en bescherming op het werk, het dynamisch risicobeheersingssysteem.
Hij houdt hierbij inzonderheid rekening met :
1� de jaarverslagen van de diensten voor preventie en bescherming op het werk;
2� de adviezen van het Comit� en, in voorkomend geval, deze van de met het toezicht belaste ambtenaar;
3� de gewijzigde omstandigheden die een aanpassing van de strategie in verband met het verrichten van een risicoanalyse op basis waarvan preventiemaatregelen worden vastgesteld, noodzakelijk maken;
4� de ongevallen, incidenten of feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk die zich in de onderneming of instelling hebben voorgedaan;
[1 5� de globale rapportering over de resultaten van het periodiek gezondheidstoezicht zoals bedoeld in artikel I.4-32, � 6;
6� in voorkomend geval het beleidsadvies van de externe dienst.]1
Rekening houdend met deze evaluatie stelt de werkgever ten minste ��nmaal om de vijf jaar een nieuw globaal preventieplan op volgens de bepalingen van artikel I.2-8.
----------
(1)<KB 2021-08-14/03, art. 3, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-1d95737bb46d6bb5a767da25 (context by lk-b775567a-c5d0-4056-9001-7078b1bfd2c6)

```text
Art. X.2-15. � 1. Elk uitzendbureau is aan het Sociaal Fonds voor de uitzendkrachten opgericht door het paritair comit� voor de uitzendarbeid, een forfaitaire bijdrage verschuldigd per voltijds equivalent tewerkgestelde uitzendkracht.
Deze forfaitaire bijdrage stemt, voor een uitzendkracht die als arbeider wordt tewerkgesteld, overeen met 47,54 EUR.
Deze bijdrage stemt, voor een uitzendkracht die als bediende wordt tewerkgesteld, overeen met 9,50 EUR.
De bijdragen bedoeld in de leden 2 en 3 worden ge�ndexeerd overeenkomstig de bepalingen van artikel II.3-20.
� 2. Voor de berekening van het aantal tewerkgestelde uitzendkrachten, wordt rekening gehouden met het aantal voltijds equivalent tewerkgestelde uitzendkrachten dat is tewerkgesteld in het jaar voorafgaand aan dat waarvoor de bijdrage moet worden vastgesteld.
Het aantal voltijds equivalent tewerkgestelde uitzendkrachten wordt vastgesteld door middel van een jaargemiddelde dat verkregen wordt door het aantal aan de Rijksdienst voor Sociale Zekerheid aangegeven dagen te delen door het aantal werkdagen, met afronding naar boven.
� 3. Het Sociaal Fonds voor de uitzendkrachten, bedoeld in � 1, bepaalt, overeenkomstig de bepalingen van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid :
1� de voorwaarden en nadere regels betreffende de betaling van de bijdragen verschuldigd door de uitzendbureaus;
2� de voorwaarden en nadere regels betreffende de terugbetaling aan het uitzendbureau van de kosten verbonden aan het gezondheidstoezicht dat daadwerkelijk werd uitgevoerd;
3� de verhoging van de bijdragen bedoeld in � 1;
4� de voorwaarden en nadere regels voor de bestemming van de bijdragen die overblijven na de terugbetaling bedoeld in 2� ;
5� de voorwaarden en nadere regels van het beheer van de centrale gegevensbank.
HOOFDSTUK VI. - Verbodsbepalingen
```

### wellbeing-at-work-code-2017 p-c5017784164864b3b219f11c (cited by lk-b775567a-c5d0-4056-9001-7078b1bfd2c6, lk-4c598661-ea7a-4ba4-86a3-308784159b00)

```text
Art. X.2-16. Het is verboden uitzendkrachten te werk te stellen :
1� aan afbraakwerken van asbest en verwijdering van asbest;
2� aan de werkzaamheden bedoeld in het koninklijk besluit van 14 januari 1992 houdende reglementering van begassingen.
```

### wellbeing-at-work-code-2017 p-00bca84a22204d18aa770113 (cited by lk-b775567a-c5d0-4056-9001-7078b1bfd2c6, lk-4c598661-ea7a-4ba4-86a3-308784159b00)

```text
Art. X.2-17. Het is de gebruiker en het uitzendbureau verboden een uitzendkracht tewerk te stellen aan een werkpost of functie waarvoor geen werkpostfiche werd opgesteld en waarover de uitzendkracht niet ge�nformeerd werd, wanneer deze werkpostfiche moet worden opgesteld in toepassing van artikel X.2-3, � 2.
```

### wellbeing-at-work-code-2017 p-49e0be6677e590770d9e62bc (cited by lk-4c598661-ea7a-4ba4-86a3-308784159b00)

```text
Art. X.2-18. Het is de gebruiker verboden een uitzendkracht tewerk te stellen aan een andere werkpost of functie indien deze werkpost of deze functie andere risico's inhoudt dan deze die vermeld zijn op de werkpostfiche, en die impliceren dat een werkpostfiche wordt opgesteld, in toepassing van artikel X.2-3, � 2.
TITEL 3. - JONGEREN OP HET WERK
HOOFDSTUK I. - Toepassingsgebied en definities
```

### wellbeing-at-work-code-2017 p-f83c51610148bbdf1f32407a (context by lk-4c598661-ea7a-4ba4-86a3-308784159b00)

```text
Art. X.3-1. Deze titel is van toepassing op de in artikel I.1-2 bedoelde personen, voor zover het de jongeren op het werk betreft.
```

### wellbeing-at-work-code-2017 p-ea27eb23e5f559702cf5732b (context by lk-4c598661-ea7a-4ba4-86a3-308784159b00)

```text
Art. X.2-2. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder:
1� werkpostfiche: de werkpostfiche uitzendarbeid zoals beschreven in artikel X.2-3, � 2;
2� gebruiker: de persoon bij wie een uitzendkracht ter beschikking wordt gesteld;
3� kantoor: plaatselijke vestiging van een uitzendbureau.
HOOFDSTUK II. - Werkpostfiche
```

### wellbeing-at-work-code-2017 p-a529772133db06f0e25e2f3f (cited by lk-4c598661-ea7a-4ba4-86a3-308784159b00)

```text
Art. X.2-3.� 1. Onder voorbehoud van de toepassing van artikel 17 van voormelde wet van 24 juli 1987, moet de gebruiker v��r de terbeschikkingstelling van de uitzendkracht, aan het uitzendbureau alle inlichtingen verstrekken betreffende de vereiste beroepskwalificatie en de specifieke kenmerken van de werkpost.
� 2. Met het oog hierop stelt de gebruiker een werkpostfiche op, waarvan een model als bijlage X.2-1 is toegevoegd, voor elke uitzendkracht die tewerkgesteld wordt op een werkpost of functie waarvoor gezondheidstoezicht verplicht is.
De werkpostfiches worden opgesteld in samenwerking met de bevoegde preventieadviseur van de interne dienst en de [1 preventieadviseur-arbeidsarts]1.
De gebruiker vermeldt op de werkpostfiche tenminste de volgende inlichtingen die gebaseerd zijn op de risicoanalyse, bedoeld in artikel I.2-6 :
1� de unieke identificatie van de werkpostfiche evenals de datum waarop deze is ingevuld, zoals bedoeld in rubriek A van bijlage X.2-1;
2� zijn gegevens, zoals bedoeld in rubriek B van bijlage X.2-1;
3� de precieze beschrijving van de eigenschappen van de werkpost of de functie, zoals bedoeld in rubriek E van bijlage X.2-1;
4� de onmiddellijke toepassing van de maatregelen verbonden aan de moederschapsbescherming, zoals bedoeld in rubriek F van bijlage X.2-1;
5� de aanduiding van de verplichting van gezondheidstoezicht, zoals bedoeld in rubriek G van bijlage X.2-1;
6� wanneer het gezondheidstoezicht verplicht is, de aanduiding van de aard van de werkpost of activiteit, door in voorkomend geval de aard van het specifieke risico aan te duiden, waarvan de lijst zich bevindt in rubriek G van bijlage X.2-1;
7� de aard van de werkkledij of PBM die moeten gedragen worden, waarvan de lijst zich bevindt in rubriek H van bijlage X.2-1;
8� in voorkomend geval, de aanduiding van de aard van de vereiste opleiding, bedoeld in rubriek I van bijlage X.2-1;
� 3. De gebruiker vraagt het advies van het Comit� over de werkpostfiche en bezorgt deze vervolgens aan het uitzendbureau.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-cdc27900721e58b7c59b49d6 (context by lk-4c598661-ea7a-4ba4-86a3-308784159b00)

```text
Art. X.2-4. Het uitzendbureau vermeldt de volgende inlichtingen op de werkpostfiche :
1� zijn gegevens en de datum van de afgifte van een kopie aan de uitzendkracht, zoals bedoeld in rubriek C van bijlage X.2-1;
2� de gegevens van de uitzendkracht, zoals bedoeld in rubriek D van bijlage X.2-1.
```

