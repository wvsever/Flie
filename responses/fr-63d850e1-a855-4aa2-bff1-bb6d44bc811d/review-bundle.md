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
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 54ec4f76bd2dd6265e261789ab017a162fe5c0b9"
 }
]
```

## lk-e33a316d-51fc-481c-b73c-ff489872a91e

- inputSha256: `9ca3cef49b7fb64ab116b32023fabca7c4fa692f66b87f8752531355406be732`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-324be30163c7ac364833d18f (context), wellbeing-at-work-code-2017/p-e565e9368486a9b48ada731b (cited), wellbeing-at-work-code-2017/p-ef07d0061e847ee8f5f23057 (context), wellbeing-at-work-code-2017/p-db27031cb63eb49a938f7380 (cited), wellbeing-at-work-code-2017/p-b7535a3328916ade87a34162 (cited), wellbeing-at-work-code-2017/p-db5cf05cee75a39215fbbfed (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e33a316d-51fc-481c-b73c-ff489872a91e","kind":"obligation","title":"Prevention advisers must examine a workstation whenever a worker employed there is exposed to increased or new risks, on their own initiative or at the request of the employer or the workers concerned (Code art. II.1-6, § 1, 1°, b); for group A and B employers this task always belongs to the internal service (art. II.1-8)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e565e9368486a9b48ada731b","quote":"Om deze opdrachten te vervullen zijn de preventieadviseurs ertoe gehouden ten minste de volgende taken uit te oefenen :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"worden de opdrachten en taken bedoeld in de artikelen II.1-4 tot II.1-6 uitgeoefend door de interne dienst of de externe dienst."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e565e9368486a9b48ada731b","quote":"de werkposten onderzoeken telkens wanneer een werknemer die op die werkpost wordt tewerkgesteld wordt blootgesteld aan de verhoging van de risico's of aan nieuwe risico's;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e565e9368486a9b48ada731b","quote":"op eigen initiatief, op vraag van de werkgever of op vraag van de betrokken werknemers"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b7535a3328916ade87a34162","quote":"Bij de werkgevers van groep A en B worden de volgende opdrachten en taken steeds vervuld door de interne dienst :"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b7535a3328916ade87a34162","quote":"a) b) c) e) f) g) h) i), 2"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The prevention advisers of the internal or the external service for prevention and protection at work (art. II.1-7: the tasks of arts. II.1-4 to II.1-6 are performed by the internal or the external service, subject to arts. II.1-8 to II.1-11).","evidenceIds":["e1","e2"]},"action":{"text":"Examine the workstation concerned.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Trigger: a worker employed at that workstation is exposed to increased risks or to new risks.","evidenceIds":["e3"]},{"text":"The examination is made on the adviser's own initiative, at the request of the employer or at the request of the workers concerned.","evidenceIds":["e4"]},{"text":"Allocation: for group A and B employers task b) is always performed by the internal service (art. II.1-8, 2°). Art. II.1-9 does not reserve it for group C, so there and in group D the internal or the external service may perform it (art. II.1-7).","evidenceIds":["e5","e6","e2"]}],"limitations":["Research package rq-2cfdb43305d825c446dd2d314ea1d92a (wellbeing-at-work-code-2017). Passages: p-e565e9368486a9b48ada731b (Art. II.1-6), p-db27031cb63eb49a938f7380 (Art. II.1-7).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Art. II.1-6, § 1, 1° lists the minimum tasks a) to k) 'in het kader van de permanente risicoanalyse en het opstellen en het bijsturen van het globaal preventieplan en het jaaractieplan'; this record states one of them. The other tasks (a, e to h, j, k) and points 2° to 6° (reports, accident record card, documents on work equipment and PPE, notifications, Committee secretariat, the art. I.2-11 document) are not stated here.","Relevance to Flie: a change of task or site that brings new risks could prompt the office to ask for a workstation examination; Flie cannot decide whether risks have increased.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: split from the compound record lk-862b7494-d1c1-426b-b8e9-6d1e009601c4, which two blind Opus initial reviews (run-lr5-opus-w4-75a8-a and -b, 12 December 2026) found bundled four tasks of art. II.1-6, § 1, 1° with different triggers (b, c, d, i) and different allocation between the internal and the external service (arts. II.1-8 to II.1-10). This successor states only task b) (workstation examination on increased or new risks); the allocation rules were added from the archived arts. II.1-2, II.1-8, II.1-9 and II.1-10."],"relationships":[{"type":"SPLIT_FROM","target":"lk-862b7494-d1c1-426b-b8e9-6d1e009601c4","evidenceIds":["e3"],"note":"Atomic successor: task b), the event-triggered workstation examination."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.1-6, Art. II.1-7, Art. II.1-8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-912eba7e-74d4-429e-89a9-fc3a44542d12

- inputSha256: `803ea1f1117b5c04900039d80e890427f596065b65f763c8ecf722b095c7eef2`
- dependencyDigests: `{}`
- passages: fps-employment-internal-prevention-service-models/p-3f7da4f0f49c8fdb77ba15e2 (cited), fps-employment-internal-prevention-service-models/p-4300126222e37ff993f940b6 (cited), fps-employment-internal-prevention-service-models/p-babe26c95dcfdd4dbb9d5758 (context), fps-employment-internal-prevention-service-models/p-8271ac4bc72458f48be1438a (context), wellbeing-at-work-code-2017/p-ef07d0061e847ee8f5f23057 (cited), wellbeing-at-work-code-2017/p-db27031cb63eb49a938f7380 (cited), wellbeing-at-work-code-2017/p-b7535a3328916ade87a34162 (cited), wellbeing-at-work-code-2017/p-324be30163c7ac364833d18f (context), wellbeing-at-work-code-2017/p-e565e9368486a9b48ada731b (cited), wellbeing-at-work-code-2017/p-db5cf05cee75a39215fbbfed (cited), wellbeing-at-work-code-2017/p-d63b63cf62881737c1d618f2 (cited), wellbeing-at-work-code-2017/p-5a911fe88016124f5a7b193a (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-912eba7e-74d4-429e-89a9-fc3a44542d12","kind":"obligation","title":"Internal prevention service page (guidance, not law) on the tasks of the prevention services, checked against Codex arts. II.1-6 to II.1-10: the prevention advisers of the internal or the external service examine workplaces thoroughly at least once a year, investigate accidents and incidents, keep the legal documentation and draw up the reports (monthly reports for groups A, B and C, quarterly reports for employers with fewer than 50 workers not in group B, the annual report, and the accident record sheet or the accident declaration form); some tasks always stay internal (the page gives examples for groups A, B and C; the binding lists are in arts. II.1-8 and II.1-9); in group C without an adviser with level I or II training and in group D, the risk analysis, investigations after accidents causing four or more days of incapacity and tasks to prevent serious accidents recurring always go to an external service (art. II.1-10)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"ten minste één maal per jaar een grondig onderzoek verrichten van de arbeidsplaatsen en van de werkposten,"},{"id":"e2","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"onderzoeken doen naar de arbeidsongevallen en incidenten"},{"id":"e3","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"het opstellen van de maandverslagen, driemaandelijkse verslagen, jaarverslagen en arbeidsongevallensteekkaarten"},{"id":"e4","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"In groep A en B gaat het bijvoorbeeld om de risicoanalyse, de medewerking bij het onthaal van werknemers, de instructies en de opleiding."},{"id":"e5","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"De opdrachten met betrekking tot de risicoanalyse en bepaalde onderzoeken naar arbeidsongevallen moeten steeds uitgevoerd worden door een externe dienst bij de werkgevers van groep C, waar geen preventieadviseur met aanvullende opleiding aanwezig is en bij werkgevers van groep D."},{"id":"e6","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"Wanneer een werkgever geen departement voor gezondheidstoezicht heeft, worden de opdrachten ervan vervuld door een externe dienst."},{"id":"e7","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-3f7da4f0f49c8fdb77ba15e2","quote":"deelnemen aan het onderzoek naar de oorzaken van de arbeidsongevallen;"},{"id":"e8","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"bijhouden van de documentatie betreffende de wetgeving, de voorgeschreven documenten"},{"id":"e9","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"Deze opdrachten en taken kunnen uitgevoerd worden door zowel de interne dienst als een externe dienst."},{"id":"e10","sourceId":"fps-employment-internal-prevention-service-models","passageId":"p-4300126222e37ff993f940b6","quote":"Voor de werkgevers van groep C gaat het ook om bijvoorbeeld onderzoeken van de arbeidsplaatsen en taken in verband met de opmaak van verslagen."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"worden de opdrachten en taken bedoeld in de artikelen II.1-4 tot II.1-6 uitgeoefend door de interne dienst of de externe dienst."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e565e9368486a9b48ada731b","quote":"het opstellen bij de werkgevers van de groepen A, B en C van de maandverslagen en bij de werkgevers die minder dan 50 werknemers tewerkstellen en die niet behoren tot groep B van de driemaandelijkse verslagen"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e565e9368486a9b48ada731b","quote":"het opstellen van het jaarverslag"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e565e9368486a9b48ada731b","quote":"het opstellen van de arbeidsongevallensteekkaart"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e565e9368486a9b48ada731b","quote":"het invullen van het formulier voor de aangifte van het arbeidsongeval, overeenkomstig artikel I.6-12;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b7535a3328916ade87a34162","quote":"Bij de werkgevers van groep A en B worden de volgende opdrachten en taken steeds vervuld door de interne dienst"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db5cf05cee75a39215fbbfed","quote":"Bij de werkgevers van de groep C wordt de interne dienst steeds belast met de opdrachten bedoeld in artikel II.1-4, tweede lid, 7"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d63b63cf62881737c1d618f2","quote":"Bij de werkgevers van de groep C waarbij de interne dienst geen preventieadviseur heeft die met vrucht een aanvullende vorming niveau I of II"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d63b63cf62881737c1d618f2","quote":"verrichten van onderzoeken op de arbeidsplaats na een arbeidsongeval op de arbeidsplaats met vier of meer dagen arbeidsongeschiktheid tot gevolg;"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d63b63cf62881737c1d618f2","quote":"teneinde de herhaling van ernstige arbeidsongevallen te voorkomen."},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d63b63cf62881737c1d618f2","quote":"Bij de werkgevers van groep D worden de opdrachten en taken bedoeld in"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d63b63cf62881737c1d618f2","quote":"zijn steeds verplicht een beroep te doen op een externe dienst."},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ef07d0061e847ee8f5f23057","quote":"<KB 2024-05-12/20, art. 49, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Prevention advisers of the internal service or, where the employer uses one, the external service (Codex art. II.1-7; the page says the tasks can be performed by both).","evidenceIds":["e11","e9"]},"action":{"text":"Perform at least one thorough examination of workplaces and workstations a year, investigate accidents at work and incidents, keep the documentation on legislation and prescribed documents, and draw up the reports. The page lists monthly, quarterly and annual reports and accident record sheets; which report applies depends on the group and headcount under Codex art. II.1-6 § 1, 2°: monthly reports for employers of groups A, B and C, quarterly reports for employers with fewer than 50 workers that are not in group B, the annual report, and the accident record sheet or the accident declaration form under art. I.6-12.","evidenceIds":["e1","e2","e7","e8","e3","e12","e13","e14","e15"]},"conditions":[{"text":"Some basic tasks must always be done internally. The page gives examples ('bijvoorbeeld'), not a closed list: for groups A and B the risk analysis, cooperation in welcoming workers, instructions and training; for group C also workplace examinations and tasks related to drawing up reports. The binding lists are Codex art. II.1-8 (groups A and B) and art. II.1-9 (group C), which refer to numbered tasks of arts. II.1-4 and II.1-6.","evidenceIds":["e4","e10","e16","e17"]}],"exceptions":[{"text":"In group C without a prevention adviser who completed level I or II additional training, and in group D, the risk analysis, the workplace investigations after an accident causing four or more days of incapacity, and the tasks the employer gives to prevent serious accidents recurring are always done by an external service (Codex art. II.1-10 §§ 2-3; the page says 'certain accident investigations').","evidenceIds":["e5","e18","e19","e20","e21"]},{"text":"Without an internal department for medical health surveillance, the employer must always use an external service for it (Codex art. II.1-10 § 1).","evidenceIds":["e6","e22"]}],"timing":[{"text":"Thorough workplace examination: at least once a year.","evidenceIds":["e1"]}],"limitations":["Research package rq-e40caebdcd077e015ced942730cc85d9 (fps-employment-internal-prevention-service-models). Passages p-4300126222e37ff993f940b6 and p-3f7da4f0f49c8fdb77ba15e2.","Source: FOD WASO web page 'Interne dienst voor preventie en bescherming op het werk' (archived snapshot, linking to the 2025 annual report and the accident record sheet). This is explanatory guidance, not law; it summarises Welfare Act arts. 34 to 37 and the Codex on well-being at work (book II, title 1), which the page itself did not quote; Codex arts. II.1-6 to II.1-10 (wellbeing-at-work-code-2017) were read for this record in the LR5 improvement. Current force on 8 December 2026 not certified.","The models of the reports and of the accident record sheet are linked documents (DOCX) that were not archived with the page, except the code list (fps-employment-accident-codes).","For Flie: an office-side accident and incident log, and a yearly workplace-examination reminder, would support these tasks; reports to authorities remain the company's.","LR5 improvement 2026-12-11: two LR5 reviews found that the action listed all reports as if each applied, that the actor was the internal service alone and that the group C internal tasks were missing; the reports are now stated by group and headcount under Codex art. II.1-6 § 1, 2°, the actor is the internal or external service (art. II.1-7), the page's lists are marked as examples with the binding arts. II.1-8 and II.1-9, and the four-days-of-incapacity qualifier of art. II.1-10 § 2 is added. Binding records: reports lk-a582d665-b5b3-4976-a42b-904aeed1969d, yearly examination and investigations lk-862b7494-d1c1-426b-b8e9-6d1e009601c4. The task list and the internal/external allocation stay in one record because both summarise the same guidance passage.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e23","e24"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.1-6, Art. II.1-7, Art. II.1-8, Art. II.1-9, Art. II.1-10. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d4abe70-4882-4256-a92b-eba32128e394

- inputSha256: `3d41567a6b7cb74d084faa7e3886979c1ef5d2a588d801f50790fcd9487c98bf`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-ef07d0061e847ee8f5f23057 (context), wellbeing-at-work-code-2017/p-db27031cb63eb49a938f7380 (cited), wellbeing-at-work-code-2017/p-b7535a3328916ade87a34162 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d4abe70-4882-4256-a92b-eba32128e394","kind":"obligation","title":"Employer keeps an identification document of the internal service (identity, tasks, composition, competences, means, Committee advice) available to the inspector, separately, in the annual report or annexed to the external-service contract (Code art. II.1-7)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"worden de opdrachten en taken bedoeld in de artikelen II.1-4 tot II.1-6 uitgeoefend door de interne dienst of de externe dienst."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"De werkgever moet het in het vierde lid bedoelde identificatiedocument, hetzij apart, hetzij als deel van het jaarverslag van de dienst, hetzij als een bijlage bij de overeenkomst met de externe dienst ter beschikking houden van de met het toezicht belaste ambtenaar."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"de identificatie van de werkgever;"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"de samenstelling van de interne dienst, het aantal preventieadviseurs, hun kwalificaties en hun prestatieduur;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"Dit document vermeldt :"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"de opdrachten die door de interne dienst worden verricht"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"de vaardigheden die vertegenwoordigd zijn in de interne dienst"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"middelen waarover de interne dienst beschikt;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"de adviezen van het Comit"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"wanneer het gaat om de opdracht inzake gezondheidstoezicht, een kopie van de erkenning verleend door"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-db27031cb63eb49a938f7380","quote":"<KB 2024-05-12/20, art. 50, 029; Inwerkingtreding : 20-06-2024>"}],"actor":{"text":"Every employer (the tasks of the prevention service are carried out by the internal or the external service).","evidenceIds":["e1","e2"]},"action":{"text":"Keeps the identification document of the internal service available to the labour inspector, either on its own, as part of the service's annual report or as an annex to the contract with the external service.","evidenceIds":["e2"]},"conditions":[{"text":"The document states the employer's identification, the tasks the internal service performs, its composition (number of prevention advisers, qualifications, time), its competences and means, the Committee's advice and, for health surveillance, the approval copy.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10"]}],"limitations":["Research package rq-2cfdb43305d825c446dd2d314ea1d92a (wellbeing-at-work-code-2017). Passages: p-db27031cb63eb49a938f7380 (Art. II.1-7).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","All seven items of the list are quoted, some only in part because of U+FFFD.","Relevance to Flie: the company could store this document as an attached company record; Flie does not produce it.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.1-7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527

- inputSha256: `6a2a1df136533e2a225762a2c016e7f2f5d081e9290e8bf543d4c57c6309776c`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-0607278c8995da0bec129e00 (context), wellbeing-at-work-code-2017/p-4ac301ea67946bf09c997a19 (cited), wellbeing-at-work-code-2017/p-0316f9bfcfcf57a498a7b09f (cited), wellbeing-at-work-code-2017/p-8647453ddc771bdab898e1b9 (context), wellbeing-at-work-code-2017/p-e4f88de8c78c2ea7342936c2 (cited), wellbeing-at-work-code-2017/p-2a7609ac4c0ff3053431146d (cited), wellbeing-at-work-code-2017/p-b17d63d0d85663519fc68876 (context), wellbeing-at-work-code-2017/p-d8830999138076d0b85675dd (cited), wellbeing-at-work-code-2017/p-6feae6c64c281cf6426a2ea8 (cited), wellbeing-at-work-code-2017/p-52af36501fe69342716f2e37 (context), wellbeing-at-work-code-2017/p-ae887d5765e7c311a3191580 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527","kind":"reference","title":"A group of employers may set up a common internal prevention service if the chapter II conditions are met and it offers demonstrable added value; it is 'large' with more than ten employers, more than 2000 workers or its own medical department, otherwise 'small'; a small service is notified to the HUA directorate with a current list of employers, a large service needs the Minister's authorisation on the responsible employer's application on the FPS form (Code arts. II.2-1, II.2-2, II.2-4, II.2-5, II.2-9, II.2-10)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers bestaat uit meer dan tien werkgevers;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers stelt in totaal meer dan 2000 werknemers tewerk"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"De groep van werkgevers beschikt over een eigen departement belast met het medisch toezicht."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"op voorwaarde dat deze gemeenschappelijke interne dienst een aantoonbare meerwaarde biedt voor het preventiebeleid van de betrokken werkgevers"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2a7609ac4c0ff3053431146d","quote":"een actuele lijst van alle bij de gemeenschappelijke interne dienst betrokken werkgevers, hun hoofdactiviteit en aantal werknemers;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"kunnen werkgevers een gemeenschappelijke interne dienst voor preventie en bescherming op het werk oprichten overeenkomstig de bepalingen in deze titel"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"opgericht door een groep van werkgevers die aan geen van de criteria bedoeld in 1"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-6feae6c64c281cf6426a2ea8","quote":"meldt de oprichting van de gemeenschappelijke interne dienst zo snel mogelijk aan de algemene directie HUA, en maakt eveneens een actuele lijst van alle betrokken werkgevers over"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4f88de8c78c2ea7342936c2","quote":"De Minister kan aan de verantwoordelijke werkgever, die optreedt namens een groep van werkgevers"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-e4f88de8c78c2ea7342936c2","quote":"de toelating geven om voor de groep van werkgevers een grote gemeenschappelijke interne dienst op te richten overeenkomstig de procedure bepaald in dit hoofdstuk"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-2a7609ac4c0ff3053431146d","quote":"De verantwoordelijke werkgever dient de aanvraag tot oprichting van een gemeenschappelijke interne dienst in bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld."},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"en voor het bevorderen van het welzijn op het werk van hun werknemers"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"Een groep van werkgevers mag een kleine gemeenschappelijke interne dienst oprichten als:"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"de procedure bepaald in hoofdstuk III van deze titel gevolgd wordt;"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"Een groep van werkgevers mag een grote gemeenschappelijke interne dienst oprichten als:"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"de procedure bepaald in hoofdstuk IV van deze titel wordt gevolgd;"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0316f9bfcfcf57a498a7b09f","quote":"de werkingsregels bepaald in hoofdstuk V van deze titel worden nageleefd."},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"Een groep van werkgevers mag een gemeenschappelijke interne dienst oprichten als de volgende voorwaarden vervuld zijn:"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"de gemeenschappelijke interne dienst is bevoegd voor alle werknemers die door de betrokken werkgevers worden tewerkgesteld;"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er bestaat een juridische, economische, geografische of technische band tussen de betrokken werkgevers;"},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er wordt aangetoond dat de gemeenschappelijke interne dienst een duidelijke meerwaarde heeft voor de betrokken werkgevers en een effici"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er bestaat een akkoord tussen de betrokken werkgevers over de organisatie van de gemeenschappelijke interne dienst"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"minstens de helft van een voltijdse betrekking bedraagt;"},{"id":"e26","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"elke betrokken werkgever duidt een contactpersoon aan die tewerkgesteld is in de onderneming of instelling van die werkgever"},{"id":"e27","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er bestaat een akkoord tussen de betrokken werkgevers als zij een beroep wensen te doen op de deskundigheden ergonomie, arbeidshygi"},{"id":"e28","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"er bestaat een akkoord van alle betrokken Comit"},{"id":"e29","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"vragen de betrokken werkgevers de tussenkomst van de ambtenaar belast met het toezicht."},{"id":"e30","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"neemt de ambtenaar een gemotiveerde beslissing over de oprichting van de gemeenschappelijke interne dienst"},{"id":"e31","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"berekend overeenkomstig artikel II.1-2"},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4ac301ea67946bf09c997a19","quote":"<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>"},{"id":"e33","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d8830999138076d0b85675dd","quote":"<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>"}],"actor":{"text":"A group of employers wishing to set up a common internal service for prevention and protection at work.","evidenceIds":["e4"]},"action":{"text":"May set up a common internal service if the conditions below are met. Small service: one of the employers notifies the establishment to the HUA directorate-general as soon as possible and sends a current list of all the employers concerned; the archived text provides for a notification only, with no authorisation step. Large service: the Minister may authorise it; the responsible employer, acting for the group, files the application with the HUA directorate-general on the FPS form, attaching the documents showing that the chapter II conditions are met, a current list of the employers concerned with their main activity and headcount and, where applicable, the agreements on an existing medical department and on a management committee.","evidenceIds":["e8","e10","e11","e12","e13","e6"]},"conditions":[{"text":"A large common service is one whose group has more than ten employers, more than 2000 workers in total (counted under art. II.1-2 par. 2) or its own medical-surveillance department; any other is small. A small service follows the procedure of chapter III of title 2 (notification), a large one that of chapter IV (authorisation).","evidenceIds":["e1","e2","e31","e3","e9","e16","e18"]},{"text":"A common service must offer demonstrable added value for the prevention policy of the employers concerned and for promoting the well-being at work of their workers.","evidenceIds":["e4","e14"]},{"text":"A group may set up a small service only if the chapter II conditions are met, the chapter III procedure is followed and the chapter V operating rules are complied with; it may set up a large service only if the chapter II conditions are met, the chapter IV procedure is followed and the chapter V operating rules are complied with (art. II.2-2 pars. 2 and 3).","evidenceIds":["e15","e16","e17","e18","e19"]},{"text":"The chapter II conditions of art. II.2-4 are cumulative: the service is competent for all workers of the employers concerned; there is a legal, economic, geographical or technical link between the employers; a clear added value and a more efficient prevention policy than separate internal services are shown; the employers agree on the organisation of the service, with a minimum time for its advisers such that the sole or leading prevention adviser spends at least half of a full-time post on prevention tasks; each employer designates a contact person; the employers agree where they wish to use the ergonomics, occupational hygiene or psychosocial expertise of workers of one or more of them; and all the Committees concerned agree on the establishment, the appointment of the advisers and their working time. Failing the Committees' agreement the employers ask the inspector to intervene, who hears the parties and, if no conciliation is reached, takes a reasoned decision on the establishment.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]}],"limitations":["Research package rq-2cfdb43305d825c446dd2d314ea1d92a (wellbeing-at-work-code-2017). Passages: p-4ac301ea67946bf09c997a19 (Art. II.2-1), p-0316f9bfcfcf57a498a7b09f (Art. II.2-2), p-8647453ddc771bdab898e1b9 (Art. II.2-3), p-2a7609ac4c0ff3053431146d (Art. II.2-10); also read: p-d8830999138076d0b85675dd (Art. II.2-4), p-6feae6c64c281cf6426a2ea8 (Art. II.2-5), p-e4f88de8c78c2ea7342936c2 (Art. II.2-9). Revised after an independent review (Fable, 10 December 2026); the review no longer binds and a new review is needed.","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Title 2 was replaced by the royal decree of 26 March 2024 (in force 1 July 2024 per the Justel footnotes). Chapter III and IV procedures were read only in arts. II.2-5, II.2-9 and II.2-10; arts. II.2-6 (change of the service, agreement of all employers and Committees) and II.2-7 (notification of a changed employer list; duty to apply for authorisation when a large-service criterion is met), arts. II.2-11 to II.2-16 (rest of the large-service procedure) and II.2-17 (operating rules, one shared external service) were seen or skimmed and are not separately proposed. The public-sector case of art. II.2-2 par. 4 (an employer obliged to set up several internal services under art. 36 of the Act) is not proposed.","Unresolved currency doubt (bounded): the archived art. II.2-3 (an application 'tot oprichting van een gemeenschappelijke interne dienst' by 'de aanvrager' on the FPS form) carries a footnote of the royal decree of 12 May 2024 (art. 54, in force 20 June 2024) and stands under a chapter heading marked repealed, while the rest of title 2 carries the replacement by the royal decree of 26 March 2024. Its wording does not fit the new structure, in which a small service is notified (art. II.2-5) and a large one is applied for by the responsible employer (art. II.2-10 par. 1). It is therefore unknown whether art. II.2-3 is the text in force after 1 July 2024 or a remnant of the old title shown by the consolidation; the two royal decrees as published in the Belgian Official Gazette are not archived and were not read. This proposition does not rely on art. II.2-3 (passage p-8647453ddc771bdab898e1b9) and does not state that an application is required for a small service.","Relevance to Flie: low; noted for completeness. One company per installation, so Flie would not model a group of employers.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e32","e33"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.2-1, Art. II.2-2, Art. II.2-10, Art. II.2-5, Art. II.2-9, Art. II.2-4. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951

- inputSha256: `ffae8bef8ab2d57edc038d18d29c5d507c6c80f9f80742bfb498f0ee1cd43fb4`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-cc07b1aa3c3ff5bdbab54d35 (context), wellbeing-at-work-code-2017/p-ec362a9d4585dd73c37f8ec3 (cited), wellbeing-at-work-code-2017/p-8906b79cd40dccb2f7fa1b2b (cited), wellbeing-at-work-code-2017/p-09b0d6b1ec35ea51d1ebcb82 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951","kind":"financial","title":"For group A, B or C employers with a level I/II prevention adviser the flat-rate contribution is converted into prevention units of EUR 150, spent first on health surveillance and psychosocial tasks; leftover units carry over and shortfalls are charged separately; EUR 150 is the amount printed in the Code, and whether art. II.3-20 indexes it is not established (Code arts. II.3-16 § 2, II.3-17)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"wordt de forfaitaire minimumbijdrage omgezet in preventie-eenheden zoals bepaald in artikel II.3-17, die bij voorrang worden besteed aan de volgende prestaties :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"De overblijvende preventie-eenheden zijn overdraagbaar."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"garandeert de externe dienst niettemin dat deze prestaties worden uitgevoerd; in dat geval worden deze prestaties afzonderlijk aangerekend."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-8906b79cd40dccb2f7fa1b2b","quote":"Een preventie-eenheid bedraagt 150 euro."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"Voor de werkgever van groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"de preventieve handelingen in het kader van het gezondheidstoezicht, evenals het organiseren van het inzagerecht in het gezondheidsdossier, zoals bedoeld in"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"het uitvoeren van de opdrachten van de preventieadviseur psychosociale aspecten, tenzij de werkgever binnen zijn interne dienst beschikt over een preventieadviseur psychosociale aspecten;"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"kunnen deze preventie-eenheden door de werkgever, in overleg met de externe dienst, worden opgenomen onder de vorm van andere prestaties die rechtstreeks verband houden met het preventiebeleid van de onderneming."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer of group A, B or C that has a prevention adviser with level I or II complementary training in its internal service, and its external service.","evidenceIds":["e1","e5"]},"action":{"text":"The flat-rate minimum contribution is converted into prevention units, spent first on health-surveillance acts, access to the health file and (unless the internal service has one) the psychosocial prevention adviser's tasks.","evidenceIds":["e1","e6","e7"]},"conditions":[{"text":"Remaining units may be used for other prevention services in agreement with the external service and are transferable; if units are insufficient the priority services are still performed and charged separately.","evidenceIds":["e2","e3","e8"]}],"quantities":[{"text":"One prevention unit is EUR 150 (art. II.3-17, context passage).","evidenceIds":["e4"]}],"limitations":["Research package rq-58c4aac587652241f28bc1cf26420a7e (wellbeing-at-work-code-2017). Passages: p-ec362a9d4585dd73c37f8ec3 (Art. II.3-16). Context passages outside the packages: p-8906b79cd40dccb2f7fa1b2b (Art. II.3-17).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Art. II.3-17 (weighting factors per hour) is a context passage outside the package. EUR 150 is the amount printed in the Code. Art. II.3-20 (read in the second-opinion review) links the flat-rate minimum contributions to the consumer price index and says 'the amounts in this section' are adjusted every 1 January; the chapter has no section heading in the archived text, so whether that covers the prevention unit is not established. Art. II.3-16 § 3 (employer with its own medical-surveillance department) was read and is not modelled. Relevance to Flie: informative only.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.3-16, Art. II.3-17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8cc57292-fc76-4d9d-89c9-bf9725ac3c0d

- inputSha256: `9dc459539a6a3201d9c007b58fa8a593a2d0b06b360249ecff78c39c1ccf2b4e`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-39f217fa064c235d8866e495 (context), wellbeing-at-work-code-2017/p-cc07b1aa3c3ff5bdbab54d35 (cited), wellbeing-at-work-code-2017/p-ec362a9d4585dd73c37f8ec3 (cited), wellbeing-at-work-code-2017/p-8906b79cd40dccb2f7fa1b2b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8cc57292-fc76-4d9d-89c9-bf9725ac3c0d","kind":"obligation","title":"For a group C or D employer without a level I/II prevention adviser, the flat-rate contribution covers listed services: policy advice and risk-analysis help, health assessments and surveillance acts, access to the health file within five working days, up to five hours' help after a serious work accident, psychosocial requests (not the formal-intervention services that follow disclosure of the requester's identity to the employer) and company visits (Code art. II.3-16 § 1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"heeft in ruil voor de forfaitaire minimumbijdrage recht op de volgende algemene prestaties :"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"het actief meewerken aan het opstarten, uitvoeren en updaten van de risicoanalyse"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"de voorafgaande gezondheidsbeoordeling, de periodieke gezondheidsbeoordeling en de aanvullende medische handelingen"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"binnen een termijn van vijf werkdagen te rekenen vanaf de ontvangst door de externe dienst van het verzoek tot inzage;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"met een maximum van vijf prestatie-uren van een preventieadviseur, het verlenen van bijstand naar aanleiding van een ernstig arbeidsongeval zoals bedoeld in artikel 94bis van de wet"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"het uitvoeren van de onderzoeken van ernstige arbeidsongevallen;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"het online beschikbaar houden van een inventaris van de bij de werkgever uitgevoerde prestaties"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"De werkgever van groep C of D, die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"het uitvoeren van de opdrachten van de preventieadviseur psychosociale aspecten die voortvloeien uit de behandeling van het individuele verzoek tot informele of formele psychosociale interventie van de werknemer"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"het verrichten van het verkennend bedrijfsbezoek en van de periodieke bedrijfsbezoeken"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"het organiseren van een inzagerecht in het gezondheidsdossier, zoals bedoeld in artikel I.4-95,"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"afleveren van een beleidsadvies over het preventiebeleid van de werkgever"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"het voorstellen van bewarende maatregelen, zoals bedoeld in artikel 94septies,"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"met uitzondering van de prestaties in het kader van de formele psychosociale interventie die volgen op de mededeling van de identiteit van de verzoeker aan de werkgever;"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"de re-integratiebeoordeling, op voorwaarde dat zij geleid heeft tot het aanbieden van een re-integratieplan zoals bedoeld in artikel I.4-74, "},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"van zodra de externe dienst hiervan kennis heeft, meer bepaald :"},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"het voorstellen van de preventiemaatregelen die moeten worden genomen op basis van de risicoanalyse"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-cc07b1aa3c3ff5bdbab54d35","quote":"het bijwonen van de vergaderingen van het Comit"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-ec362a9d4585dd73c37f8ec3","quote":"<KB 2022-09-11/03, art. 20, 020; Inwerkingtreding : 01-10-2022>"}],"actor":{"text":"External service for prevention and protection at work, towards an employer of group C or D that has no prevention adviser with level I or II complementary training in its internal service.","evidenceIds":["e1","e8"]},"action":{"text":"Provides, in return for the flat-rate minimum contribution, the general services listed in art. II.3-16 § 1 (twelve points), including active help with the risk analysis, proposals for prevention measures, the health-surveillance acts, the right of access to the health file, attending Committee meetings, assistance after a serious work accident, the tasks of the psychosocial prevention adviser arising from a worker's individual request for informal or formal psychosocial intervention, the exploratory and periodic company visits, the policy advice and an online inventory of services performed. Points 5° and 6° (screen work, food hygiene) are not restated here.","evidenceIds":["e1","e2","e3","e7","e9","e10","e11","e12","e17","e18"]},"conditions":[{"text":"The re-integration assessment (3°, g) is included only if it led to offering a re-integration plan under art. I.4-74, §§ 2 and 3.","evidenceIds":["e15"]}],"exceptions":[{"text":"Excluded from point 9°: the services in the context of the formal psychosocial intervention that follow the communication of the requester's identity to the employer.","evidenceIds":["e14"]}],"timing":[{"text":"Access to the health file is organised within five working days from the external service's receipt of the request.","evidenceIds":["e4"]}],"quantities":[{"text":"Assistance after a serious work accident within the meaning of art. 94bis of the Welfare Act is included up to a maximum of five hours of a prevention adviser, from the moment the external service knows of the accident; it covers proposing conservatory (precautionary) measures under art. 94septies, § 2 of the Act and investigating the serious accident.","evidenceIds":["e5","e16","e13","e6"]}],"limitations":["Research package rq-58c4aac587652241f28bc1cf26420a7e (wellbeing-at-work-code-2017). Passages: p-cc07b1aa3c3ff5bdbab54d35 (Art. II.3-16), p-ec362a9d4585dd73c37f8ec3 (Art. II.3-16).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The list was amended by royal decrees of 14 May 2019, 14 August 2021 and 11 September 2022 (Justel footnotes); later changes after 3 June 2026 were not checked. Services beyond the list, including the excluded formal-intervention services and re-integration assessments that did not lead to a plan, are not covered by the flat-rate contribution; their charging (art. II.3-19) was not analysed here.","Relevance to Flie: a serious-accident entry in Flie could remind the office that the external service's included help exists; the duty to report serious accidents is in the Welfare Act art. 94bis (not read here) and existing proposition lk-6d62c761.","The text frames the list as the employer's entitlement ('heeft ... recht op'); it is recorded as the external service's correlative obligation.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: after two blind Opus initial reviews (run-lr5-opus-w4-75a8-a and -b), added the 9° exclusion of formal-intervention services after the requester's identity is communicated to the employer (e14), the 3° g) condition on the re-integration assessment (e15), the 8° trigger 'as soon as the external service knows' (e16), points 2° and 7° in the action (e17, e18), 'conservatory' for 'bewarende' measures, and the entitlement framing."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-01","evidenceIds":["e19"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.3-16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3

- inputSha256: `f1e9692b7ff18bd3afc5a346348bf99f3b36c65c854fe67f016f2fda1c716b76`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-09b0d6b1ec35ea51d1ebcb82 (context), wellbeing-at-work-code-2017/p-b84d02040f40b16653c25047 (cited), wellbeing-at-work-code-2017/p-06fad1d9b98f1f8943e2126a (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3","kind":"financial","title":"External-service work outside the flat-rate package is charged at EUR 115 per hour (risk management) or EUR 77.53 per act or EUR 115 per hour (health surveillance), with the art. II.3-17 weighting factors; amounts as printed in the Code, and whether art. II.3-20 indexes them is not established (Code art. II.3-19)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b84d02040f40b16653c25047","quote":"De volgende prestaties in het kader van de opdrachten inzake risicobeheer worden aangerekend aan 115 euro per gepresteerd uur met toepassing van de wegingsfactoren bedoeld in artikel II.3-17"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b84d02040f40b16653c25047","quote":"worden aangerekend aan 77,53 euro per prestatie of aan 115 euro per gepresteerd uur"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b84d02040f40b16653c25047","quote":"de prestaties die niet opgenomen zijn in artikel II.3-16"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b84d02040f40b16653c25047","quote":"de prestaties die worden uitgevoerd na uitputting van de preventie-eenheden bedoeld in artikel II.3-17"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b84d02040f40b16653c25047","quote":"bij een werkgever van groep C of D die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-b84d02040f40b16653c25047","quote":"bij een werkgever van groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"External service for prevention and protection at work, invoicing its employer clients.","evidenceIds":["e1"]},"action":{"text":"Charges risk-management services at EUR 115 per hour worked and health-surveillance acts at EUR 77.53 per act or EUR 115 per hour, with the weighting factors of art. II.3-17.","evidenceIds":["e1","e2"]},"conditions":[{"text":"This applies to services not included in the art. II.3-16 § 1 package (group C/D without level I/II adviser) and to services after the prevention units are used up (group A/B/C with level I/II adviser).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research package rq-58c4aac587652241f28bc1cf26420a7e (wellbeing-at-work-code-2017). Passages: p-b84d02040f40b16653c25047 (Art. II.3-19).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","The amounts are those printed in the Code. Art. II.3-20 (read in the second-opinion review) links the flat-rate minimum contributions to the consumer price index and says 'the amounts in this section' are adjusted every 1 January; the chapter has no section heading in the archived text, so whether that covers these rates is not established, and their 2026 value was not verified. Travel costs and laboratory or medical analyses may be charged separately under art. II.3-18 (context, not quoted). Relevance to Flie: informative only.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.3-19."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-31ca63a6-e8ab-482f-accc-41cc76187e42

- inputSha256: `dd7b7d5881791a0ebc0f4b6b527ab52921a26ca60fdb3d9058ce36cb0011b825`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-fafca7c4d57f85695afd51e6 (context), wellbeing-at-work-code-2017/p-c7a105f3b694b0c9c36001f2 (cited), wellbeing-at-work-code-2017/p-d2d72d25be6f86de6a2ee71c (context), wellbeing-at-work-code-2017/p-e50aaf5b317268f9db0a42e0 (context), wellbeing-at-work-code-2017/p-23148e9e10e6b33b356d0972 (cited), wellbeing-at-work-code-2017/p-637233e14ba8cc05032b3eb9 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31ca63a6-e8ab-482f-accc-41cc76187e42","kind":"obligation","title":"An employer that needs an external prevention service uses a single external service; a second is required for a technical unit in a region where the first is not approved, and allowed for permanent special competences or per technical business unit (Code art. II.3-2)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"Telkens de werkgever een beroep doet of beroep moet doen op een externe dienst om de opdrachten uit te voeren bedoeld in hoofdstuk II van titel 1 van dit boek doet hij beroep op"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"In afwijking van het eerste lid moet de werkgever een beroep doen op een tweede externe dienst wanneer een technische bedrijfseenheid gelegen is op het grondgebied van een"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"mag deze een beroep doen op een tweede externe dienst wanneer de technische bedrijfseenheid op voortdurende wijze beroep moet doen op bijzondere bekwaamheden en op technische middelen"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"In elke technische bedrijfseenheid voert een enkele externe dienst het geheel van de in het eerste lid bedoelde opdrachten uit."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-23148e9e10e6b33b356d0972","quote":"De overeenkomst wordt gesloten voor onbepaalde tijd."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"enkele externe dienst."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"waarvoor de eerste dienst niet over de erkenning beschikt, bedoeld in artikel 40,"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"die nodig zijn voor de uitvoering van voornoemde opdrachten en die niet aanwezig zijn in de eerste externe dienst."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"kan de werkgever een beroep doen op een andere externe dienst voor elke technische bedrijfseenheid die opgericht is."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-23148e9e10e6b33b356d0972","quote":"met naleving van een opzeggingstermijn van ten minste zes maanden die aanvangt op de eerste dag van de maand die volgt op deze waarin de opzegging werd gegeven en die eindigt op 31 december van, al naargelang het geval, het lopende of het volgende kalenderjaar."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-23148e9e10e6b33b356d0972","quote":"ambtshalve, wanneer de externe dienst niet meer erkend is;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c7a105f3b694b0c9c36001f2","quote":"<KB 2024-05-12/20, art. 57, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Employer that uses, or must use, an external service for prevention and protection at work.","evidenceIds":["e1"]},"action":{"text":"Uses one single external service for the tasks of book II title 1 chapter II ('één enkele externe dienst'; 'één' is garbled in the extraction, so the quote is split).","evidenceIds":["e1","e6"]},"exceptions":[{"text":"It must use a second external service for a technical business unit in a federated entity where the first service is not approved.","evidenceIds":["e2","e7"]},{"text":"It may use a second external service where a technical unit permanently needs special competences and technical means the first service lacks, and may use a different service per technical business unit, but one service per unit performs all tasks.","evidenceIds":["e3","e4","e8","e9"]}],"timing":[{"text":"Context (art. II.3-13, not in the package): the written contract with the external service is concluded for an indefinite period; it ends automatically when the external service is no longer approved, or by notice from either party of at least six months, starting on the first day of the month after the notice and ending on 31 December of the current or the following calendar year.","evidenceIds":["e5","e10","e11"]}],"limitations":["Research package rq-2cfdb43305d825c446dd2d314ea1d92a (wellbeing-at-work-code-2017). Passages: p-c7a105f3b694b0c9c36001f2 (Art. II.3-2). Context passages outside the packages: p-23148e9e10e6b33b356d0972 (Art. II.3-13).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Context passage p-23148e9e10e6b33b356d0972 (art. II.3-13) was read for the contract terms; the other contract clauses it lists are not modelled.","Relevance to Flie: Flie could hold the name of the company's external service as a company setting; it does not choose or verify it.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.3-2, Art. II.3-13. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-81750199-9440-4454-aa0f-bb7e0f27a305

- inputSha256: `b3c5dfcdbf8a0ce4672df34efbb0034ff1d62205566705c41c436204e97ef319`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-d5a8b4dc9b7033d2bd39e465 (context), wellbeing-at-work-code-2017/p-f30f5914008c00786ad12b43 (cited), wellbeing-at-work-code-2017/p-b7dd02cb728d53727844e2db (context)

```json
{"schemaVersion":"1.2.0","id":"lk-81750199-9440-4454-aa0f-bb7e0f27a305","kind":"deadline","title":"Within two months after the contract, the external service gives a group C or D employer without a level I/II adviser general information on sector hazards, good practices and tools, the included services and the policy advice, and the online inventory (Code art. II.3-52)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"Zo snel mogelijk en uiterlijk binnen de 2 maanden na het sluiten van de overeenkomst bedoeld in artikel II.3-13, bezorgt de externe dienst aan de werkgever die behoort tot groep C of D"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"de specifieke gevaren die verbonden zijn aan de sector en/of aan de activiteiten van de onderneming, op basis van de beschikbare informatie;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"de werking van de elektronische inventaris bedoeld in artikel II.3-37 zodat de werkgever deze kan raadplegen."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"Deze informatie maakt deel uit van het beleidsadvies zoals bedoeld in artikel II.3-56."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht de aanvullende vorming niveau I of II heeft be"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"verbonden goede praktijken en preventiemaatregelen, evenals praktische hulpmiddelen en tools die de werkgever kunnen helpen bij het ontwikkelen van een doeltreffend preventiebeleid;"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"de prestaties waarop de werkgever recht heeft conform artikel II.3-16,"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"en in het bijzonder over het beleidsadvies en hoe het kan worden geraadpleegd, bij voorkeur op elektronische wijze;"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f30f5914008c00786ad12b43","quote":"<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"External service for prevention and protection at work.","evidenceIds":["e1"]},"action":{"text":"Gives a group C or D employer without a level I/II prevention adviser general information on the hazards of its sector and activities, related good practices, prevention measures and tools, the services included under art. II.3-16 § 1 (including how to consult the policy advice) and how the electronic inventory works.","evidenceIds":["e1","e2","e3","e5","e6","e7","e8"]},"conditions":[{"text":"The information forms part of the policy advice of art. II.3-56.","evidenceIds":["e4"]}],"timing":[{"text":"As soon as possible and at the latest within two months after the contract with the employer is concluded.","evidenceIds":["e1"]}],"limitations":["Research package rq-58c4aac587652241f28bc1cf26420a7e (wellbeing-at-work-code-2017). Passages: p-f30f5914008c00786ad12b43 (Art. II.3-52).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Inserted by the royal decree of 14 August 2021, in force 1 January 2022 (Justel footnote). The information forms part of the policy advice (art. II.3-56, context not quoted beyond this). Relevance to Flie: a company setting could hold the contract date to remind the office; Flie does not check the service's performance.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.3-52. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad87d47b-3da1-4b1e-8984-fe636914d65f

- inputSha256: `f953b67b3d437b181f3c7f7cbbf21345504f46d5a190a1c7f9a3c3eeaaeb4470`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-b7dd02cb728d53727844e2db (context), wellbeing-at-work-code-2017/p-02bdc22e7dc856e024ebe063 (cited), wellbeing-at-work-code-2017/p-d239be2f3c1332b6d0f713e2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad87d47b-3da1-4b1e-8984-fe636914d65f","kind":"deadline","title":"The external service's exploratory company visit takes place within 12 months (tariff groups 1-2) or 6 months (groups 3-5) after the contract; for employers with dispersed or temporary workplaces such as construction sites it covers the head office and one or more typical sites proposed by the employer (Code art. II.3-54)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"binnen 12 maanden na het sluiten van de overeenkomst bedoeld in artikel II.3-13 voor de werkgevers die behoren tot tariefgroep 1 of 2;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"binnen 6 maanden na het sluiten van de overeenkomst bedoeld in artikel II.3-13 voor de werkgevers die behoren tot de tariefgroep 3, 4 of 5."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"Voor werkgevers met arbeidsplaatsen die geografisch verspreid en/of tijdelijk zijn, zoals vestigingen of werven, bestaat het verkennend bedrijfsbezoek uit een bezoek aan de hoofdzetel"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"type-arbeidsplaatsen die worden voorgesteld door de werkgever en een preventieadviseur van de interne dienst."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"het in kaart brengen en wegen van de aanwezige risico's en het voorstellen van de 5 prioritaire risico's in de onderneming;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"te adviseren voor welke functies en/of werkposten gezondheidstoezicht nodig is."},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"Voor de werkgever die behoort tot groep C of D, die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht de aanvullende vorming niveau I of II heeft be"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"beoogt het verkennend bedrijfsbezoek, als onderdeel van de actieve medewerking aan de risicoanalyse, ten minste een aanvulling van het beleidsadvies met de volgende elementen :"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"de identificatie van de in de onderneming aanwezige gevaren in alle domeinen van welzijn op het werk;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"het formuleren van aanbevelingen en/of het voorstellen van concrete en specifiek op de onderneming afgestemde preventiemaatregelen om de prioritaire risico's doeltreffend aan te pakken;"},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"Het verkennend bedrijfsbezoek vindt plaats :"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"Voor de werkgever die behoort tot groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be"},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"de kennisname van de gevaren en risico's zoals die voortvloeien uit de risicoanalyse van de werkgever en zoals vastgesteld tijdens het bedrijfsbezoek;"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"te adviseren voor welke bijkomende opdrachten en taken een beroep kan worden gedaan op de externe dienst, ter aanvulling van het identificatiedocument bedoeld in artikel II.1-7."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-02bdc22e7dc856e024ebe063","quote":"<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"External service for prevention and protection at work, with the employer.","evidenceIds":["e1"]},"action":{"text":"Carries out an exploratory company visit. Its minimum aim depends on the employer: (a) group C or D employer whose internal service has no prevention adviser with level I or II training: at least supplement the policy advice with hazard identification, mapping and weighting of risks with the 5 priority risks, tailored recommendations or prevention measures, and advice on which functions or workstations need health surveillance (§ 3); (b) group A, B or C employer with such an adviser: at least take note of the hazards and risks from the employer's risk analysis and the visit, advise on health surveillance, and advise on extra tasks for which the external service can be called on (§ 4).","evidenceIds":["e5","e6","e8","e9","e10","e11","e14","e15","e16"]},"conditions":[{"text":"For employers with geographically dispersed or temporary workplaces such as construction sites, the visit consists of a visit to the head office plus one or more typical workplaces proposed by the employer and a prevention adviser of the internal service.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Within 12 months after the contract for tariff groups 1-2, within 6 months for tariff groups 3-5.","evidenceIds":["e1","e2","e13"]}],"limitations":["Research package rq-58c4aac587652241f28bc1cf26420a7e (wellbeing-at-work-code-2017). Passages: p-02bdc22e7dc856e024ebe063 (Art. II.3-54). Context passages outside the packages: p-d239be2f3c1332b6d0f713e2 (Art. II.3-55).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Inserted by the royal decree of 14 August 2021, in force 1 January 2022 (Justel footnote). That decree is not archived and was not read; whether employers whose contract was concluded before 1 January 2022 must receive an exploratory visit, and any transitional rule, is unknown. Art. II.3-55 (periodic visits at least every 24 or 36 months; for dispersed or temporary workplaces a visit schedule with timing agreed with the employer and an internal prevention adviser after the Committee's advice, § 2) is a separate periodic-visit duty, kept here only as context. The tariff group of construction in annex II.3-1 was not read.","Relevance to Flie: Flie's site list could help the company propose 'typical' sites for the visit; any site visit planning stays the company's decision.","Art. II.3-54 does not itself name who carries out the visit; the external service follows from art. II.3-16 § 1, 10°.","LR5 improvement 2026-12-12: two blind Opus initial reviews (run-lr5-opus-w4-c10d-a and -b) (minor findings) noted that the art. II.3-55 § 2 visit schedule was mixed into the condition, that § 4 was missing from the action and that the transitional position was not stated; the schedule moved to limitations as context and its two quotes (e7, e12) were removed, the § 4 branch was added with quotes and the action states both branches by employer group, and the unread amending decree is recorded.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.3-54. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-17c8c7b6-4eaa-4b58-ba9d-22a681fbafee

- inputSha256: `63383a69f8d82d33a7e9f48fe25ef6315b8b64ffd93302fed47c7efa854ea753`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-a92ed72b28cba4b0ef73b709 (context), wellbeing-at-work-code-2017/p-a758e0e8c3700c5475258fab (cited), wellbeing-at-work-code-2017/p-bc6e625e8ac31aff1e87b475 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-17c8c7b6-4eaa-4b58-ba9d-22a681fbafee","kind":"deadline","title":"When the employer changes external service, the old service tells it which documents it holds (policy advice, health files) and transfers them to the employer or the new service within three months (Code art. II.3-57)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a758e0e8c3700c5475258fab","quote":"Als de werkgever van externe dienst verandert, informeert de externe dienst hem over de documenten en informatie die door de externe dienst bewaard worden met betrekking tot het welzijnsbeleid bij deze werkgever, inzonderheid wat betreft beleidsadviezen, gezondheidsdossiers, enz."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a758e0e8c3700c5475258fab","quote":"De externe dienst draagt deze documenten en informatie binnen 3 maanden na de verandering van externe dienst over aan de werkgever of aan de nieuwe externe dienst"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a758e0e8c3700c5475258fab","quote":"<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>"}],"actor":{"text":"The former external service for prevention and protection at work, when an employer changes external service.","evidenceIds":["e1"]},"action":{"text":"Informs the employer which documents and information it keeps about the employer's well-being policy (notably policy advice and health files) and transfers them to the employer or to the new external service.","evidenceIds":["e1","e2"]},"timing":[{"text":"Within three months after the change of external service.","evidenceIds":["e2"]}],"limitations":["Research package rq-58c4aac587652241f28bc1cf26420a7e (wellbeing-at-work-code-2017). Passages: p-a758e0e8c3700c5475258fab (Art. II.3-57).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Inserted by the royal decree of 14 August 2021, in force 1 January 2022. Health files stay under medical confidentiality rules (book I title 4, existing proposition lk-a4f22ad5). Relevance to Flie: none directly; Flie holds no health files.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. II.3-57. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85

- inputSha256: `950579f3a7e6dab49e05bb7b146720da0debd5a3c6c4858cd001676015944c3a`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-1fb800e8c72f9baac137dbdb (cited), wellbeing-at-work-code-2017/p-0a59be2706b22b1a9f4000bf (cited), wellbeing-at-work-code-2017/p-a7524f4631431c65873cca95 (context), wellbeing-at-work-code-2017/p-6eeb846ef69585f5ea01f601 (context), wellbeing-at-work-code-2017/p-9e08ee96816cd9481dbf4eb6 (context), wellbeing-at-work-code-2017/p-bbbab405b511f40ee7eacd80 (cited), wellbeing-at-work-code-2017/p-b8cf2aca6728d2519cc6788d (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85","kind":"threshold","title":"A prevention adviser's basic knowledge (art. II.1-20) is presumed when he followed a basic course of at least 40 hours at an institution on the Minister's list, which issues a certificate of attendance (Code arts. II.4-24, II.4-25)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0a59be2706b22b1a9f4000bf","quote":"zich ertoe verbinden dat de basiscursus minimum 40 uren bestrijkt;"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0a59be2706b22b1a9f4000bf","quote":"zich ertoe verbinden aan de cursisten die de cursus hebben gevolgd, een getuigschrift van deelname af te leveren."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-1fb800e8c72f9baac137dbdb","quote":"De preventieadviseurs die een basiscursus hebben gevolgd bij een instelling die voorkomt op een door de Minister bekend te maken lijst van cursussen, worden geacht te hebben voldaan aan de vereiste van de basiskennis bedoeld in artikel II.1-20."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bbbab405b511f40ee7eacd80","quote":"met de werkgevers en werknemers van ondernemingen van buitenaf die in de eigen onderneming werkzaamheden uitvoeren;"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bbbab405b511f40ee7eacd80","quote":"de technieken in verband met de risicoanalyse;"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bbbab405b511f40ee7eacd80","quote":"de maatregelen in verband met de hygi"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bbbab405b511f40ee7eacd80","quote":"de organisatie van de eerste hulp bij werknemers die slachtoffer worden van een ongeval of die onwel worden"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bbbab405b511f40ee7eacd80","quote":"de wijze van verslaggeving."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0a59be2706b22b1a9f4000bf","quote":"de inhoud van de cursus moet beantwoorden aan de bepalingen van artikel II.1-20;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0a59be2706b22b1a9f4000bf","quote":"beschikken over en zich ertoe verbinden alleen een beroep te zullen doen op lesgevers die praktijkervaring hebben in de onderwezen materies;"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0a59be2706b22b1a9f4000bf","quote":"over de gepaste middelen beschikken, inzonderheid leslokalen en lesmateriaal;"},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Prevention advisers of the internal service and the institutions giving the basic course.","evidenceIds":["e3"]},"action":{"text":"A prevention adviser who followed a basic course at an institution on the Minister's published list is presumed to have the basic knowledge required by art. II.1-20 (risk analysis, coordination with outside contractors, hygiene, first aid, reporting).","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"To be listed, the institution must offer course content that matches art. II.1-20, have and use only teachers with practical experience, have suitable means (rooms and teaching material), commit to a basic course of at least 40 hours and commit to deliver a certificate of attendance.","evidenceIds":["e1","e2","e9","e10","e11"]}],"quantities":[{"text":"Minimum 40 hours.","evidenceIds":["e1"]}],"limitations":["Research package rq-fc4fd9141cf14c8788f67275323fbae4 (wellbeing-at-work-code-2017). Passages: p-0a59be2706b22b1a9f4000bf (Art. II.4-25). Context passages outside the packages: p-1fb800e8c72f9baac137dbdb (Art. II.4-24), p-bbbab405b511f40ee7eacd80 (Art. II.1-20).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Art. II.4-24 and art. II.1-20 are context passages outside the package. The current ministerial list of courses was not consulted. Whether the presumption is the only way to show basic knowledge was not established. That the employer himself acts as prevention adviser in group D follows from art. II.1-2 (existing proposition lk-2f6e6e02), not from the passages cited here.","Relevance to Flie: a small construction employer that is its own prevention adviser (group D) could keep the attendance certificate as a company document; Flie does not validate it.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.4-25, Art. II.4-24, Art. II.1-20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-14d182b3-c92d-45ad-b839-e1b1bdba664a

- inputSha256: `09729718ad2d22bd57af1175892b1f480b9f333616b55f2e2f2f220a1765aec1`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-a54df528c1111d16f17dede2 (context), wellbeing-at-work-code-2017/p-7f005dd1eaa9f075c3f7122f (cited), wellbeing-at-work-code-2017/p-6aa183d06e5759b3f9b39a39 (context), wellbeing-at-work-code-2017/p-a395e37401a2ce947ff25af1 (context), wellbeing-at-work-code-2017/p-3c63e3c5f622af9d8e2a68c0 (cited), wellbeing-at-work-code-2017/p-a65a2654c29e2b921a89f6a1 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14d182b3-c92d-45ad-b839-e1b1bdba664a","kind":"threshold","title":"Complementary training of prevention advisers: level I is open to holders of a university bachelor's degree or a bachelor's degree of higher education at university level and level II to holders of an upper-secondary certificate; the multidisciplinary basic module lasts at least 120 hours, the level I specialisation at least 280 hours and the level II specialisation at least 90 hours within one year (Code arts. II.4-4, II.4-8)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7f005dd1eaa9f075c3f7122f","quote":"Worden toegelaten tot de aanvullende vorming van niveau I de kandidaten die houder zijn van een bachelordiploma van een universiteit of van een bachelordiploma van hoger onderwijs op universitair niveau."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7f005dd1eaa9f075c3f7122f","quote":"Worden toegelaten tot de aanvullende vorming van niveau II de kandidaten die houder zijn van een getuigschrift van hoger secundair onderwijs of hogere secundaire leergangen."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7f005dd1eaa9f075c3f7122f","quote":"De kandidaten moeten in dit geval niveau I verwerven binnen de vier jaar na de overgang."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7f005dd1eaa9f075c3f7122f","quote":"kunnen kandidaten die de basiscursus bedoeld in artikel II.4-24 hebben gevolgd en die bewijzen een nuttige praktische ervaring te bezitten van minstens vijf jaar in een interne of externe dienst, worden toegelaten tot de vorming van niveau II."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3c63e3c5f622af9d8e2a68c0","quote":"Het lesrooster van de multidisciplinaire basismodule beslaat ten minste 120 uren."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3c63e3c5f622af9d8e2a68c0","quote":"Het lesrooster van de specialisatiemodule van niveau I beslaat ten minste 280 uren."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3c63e3c5f622af9d8e2a68c0","quote":"Het lesrooster van de specialisatiemodule van niveau II beslaat ten minste 90 uren, gespreid over maximum"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7f005dd1eaa9f075c3f7122f","quote":"kunnen kandidaten die houder zijn van een getuigschrift van aanvullende vorming van niveau II en die bewijzen een nuttige praktische ervaring te bezitten van minstens vijf jaar in een interne of externe dienst, worden toegelaten tot de specialisatiemodule van niveau I om een aanvullende vorming van niveau I te verwerven."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-7f005dd1eaa9f075c3f7122f","quote":"De praktische ervaring bedoeld in het voorgaande lid geldt niet voor de kandidaten waarvan de werkgever overgaat van groep C of B naar groep A."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-3c63e3c5f622af9d8e2a68c0","quote":"jaar."},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"Candidate prevention advisers and the organisers of the complementary training.","evidenceIds":["e1","e2"]},"action":{"text":"Admission to level I requires a (university-level) bachelor's degree; admission to level II requires an upper-secondary certificate.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"By derogation, holders of a level II certificate who prove at least five years of useful practical experience in an internal or external service may enter the level I specialisation module; that experience is not required of candidates whose employer moves from group C or B to group A, who must then obtain level I within four years of the change. Candidates who followed the basic course of art. II.4-24 and prove at least five years of such experience may enter the level II training.","evidenceIds":["e3","e4","e8","e9"]}],"quantities":[{"text":"The multidisciplinary basic module lasts at least 120 hours, the level I specialisation at least 280 hours and the level II specialisation at least 90 hours spread over at most one year ('maximum één jaar'; 'één' is garbled in the extraction, so the quote is split).","evidenceIds":["e5","e6","e7","e10"]}],"limitations":["Research package rq-fc4fd9141cf14c8788f67275323fbae4 (wellbeing-at-work-code-2017). Passages: p-7f005dd1eaa9f075c3f7122f (Art. II.4-4), p-3c63e3c5f622af9d8e2a68c0 (Art. II.4-8).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","Arts. II.4-7, II.4-10, II.4-11, II.4-16, II.4-20, II.4-22 and II.4-30 (course content, teachers, evaluation, approval of courses, specialisation modules and refresher organisers) were read and are not separately proposed; they bind course organisers, not the employer.","Relevance to Flie: a construction company in group B (50-200 workers) needs a level II head of the internal service (see the art. II.1-21 proposition); Flie could hold the adviser's certificate as a company document only.","Research proposition reviewed by Fable against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: the title said level I is open to 'bachelor holders'; art. II.4-4 § 1 (e1) admits only holders of a university bachelor's degree or of a bachelor's degree of higher education at university level, so the title now says so, matching the action (review lp-0439d12591725f445042337e)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.4-4, Art. II.4-8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3744d36d-8034-47f3-b71a-3f8bcd95965e

- inputSha256: `dd5aaea6bbe53c336d98fcfc2a487dba15fb6a68275bddf880909df988eba430`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-19251975ec089da0411d6fa6 (context), wellbeing-at-work-code-2017/p-074154ba2b0e41c58a02261e (cited), wellbeing-at-work-code-2017/p-5d695206095e4b996595e80f (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (context), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (cited), wellbeing-at-work-code-2017/p-51455303ad40b1e13002c864 (context), wellbeing-at-work-code-2017/p-52682db42f0d3c8b54006529 (context), wellbeing-at-work-code-2017/p-4d27a86a043db8ab1f34df0e (cited), wellbeing-at-work-code-2017/p-1f896527baf211fd80253e28 (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3744d36d-8034-47f3-b71a-3f8bcd95965e","kind":"prohibition","title":"An EDTC must carry out itself the inspections for which it is approved; subcontracting is allowed only in exceptional cases or for sub-tasks of inspections that require a special skill (Code art. II.5-13, § 1)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-074154ba2b0e41c58a02261e","quote":"Deze titel is van toepassing op de EDTC."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"EDTC : externe dienst voor technische controles op de werkplaats als bedoeld in artikel 40, "},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4d27a86a043db8ab1f34df0e","quote":"De EDTC moet de controles waarvoor hij erkend is zelf uitvoeren."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4d27a86a043db8ab1f34df0e","quote":"Uitbesteding is slechts toegelaten in uitzonderlijke gevallen of voor het uitvoeren van deeltaken van controles die een bijzondere vaardigheid vereisen."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4d27a86a043db8ab1f34df0e","quote":"De EDTC brengt de werkgever op de hoogte van elke uitbesteding."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4d27a86a043db8ab1f34df0e","quote":"De uitbesteding moet voor de werkgever aanvaardbaar zijn."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"An approved external service for technical inspections at the workplace (EDTC; art. I.1-3, 12°), to which Title II.5 applies (art. II.5-1).","evidenceIds":["e1","e2"]},"action":{"text":"Carry out itself the inspections for which it is approved; do not subcontract them.","evidenceIds":["e3"]},"exceptions":[{"text":"Subcontracting is allowed only in exceptional cases or for carrying out sub-tasks of inspections that require a special skill; in addition, the EDTC informs the employer of every subcontracting and the subcontracting must be acceptable to the employer (art. II.5-13, § 3; stated as its own duty in the sibling record lk-a8f22151-3ff3-4651-8fae-dde48bebb87f).","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-fc4fd9141cf14c8788f67275323fbae4 (wellbeing-at-work-code-2017). Passages: p-4d27a86a043db8ab1f34df0e (Art. II.5-13), p-074154ba2b0e41c58a02261e (Art. II.5-1), p-0701321eb9b851f63a8831d9 (Art. I.1-3).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","This duty binds the EDTC, not the construction company. A company that engages an EDTC is not bound by § 1, but under art. II.5-13, § 3 it must be informed of every subcontracting, and subcontracting must be acceptable to it; the text does not say how the employer expresses acceptance or what follows if it does not accept.","Art. II.5-13, § 2 (the EDTC declares the subcontracted sub-tasks and the identity, qualifications and contract terms of subcontractors in its application for approval) concerns the approval procedure and is not proposed here. 'Uitzonderlijke gevallen' is not defined.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: split from the compound record lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f, which two blind Opus initial reviews (run-lr5-opus-w4-75a8-a and -b, 12 December 2026) found joined three articles with two actors and different triggers (EDTC report content, art. II.5-11; late-inspection notice and the employer's information of the Committee, art. II.5-12; subcontracting, art. II.5-13) and recorded the subcontracting rule as a condition of the report duty. This successor states only art. II.5-13, § 1 (own performance, limited subcontracting).","LR5 improvement 2026-12-12: after two blind Opus final reviews (run-lr5-opus-w4-fin-75a81-a and -b) found that the record omitted art. II.5-13, § 3 and that the limitation 'affected only as the recipient' understated the employer's say, the exception now states that permitted subcontracting must also be notified to and acceptable to the employer, quoting § 3, and the limitation was rewritten. The § 3 duty itself stays in lk-a8f22151-3ff3-4651-8fae-dde48bebb87f."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f","evidenceIds":["e4"],"note":"Atomic successor: art. II.5-13, § 1, which the original omitted."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.5-1, Art. I.1-3, Art. II.5-13."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5259132f-2fe5-4381-9605-122d946cc741

- inputSha256: `7a28e8ca27030336b29dabd71855b102682dd76b8048c9ffa3de18a526367f22`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-19251975ec089da0411d6fa6 (context), wellbeing-at-work-code-2017/p-074154ba2b0e41c58a02261e (cited), wellbeing-at-work-code-2017/p-5d695206095e4b996595e80f (context), wellbeing-at-work-code-2017/p-5ff3104d6d2f6932944fab0c (context), wellbeing-at-work-code-2017/p-0701321eb9b851f63a8831d9 (cited), wellbeing-at-work-code-2017/p-51455303ad40b1e13002c864 (context), wellbeing-at-work-code-2017/p-a532e54f307203f8c2ff7537 (context), wellbeing-at-work-code-2017/p-52682db42f0d3c8b54006529 (cited), wellbeing-at-work-code-2017/p-4d27a86a043db8ab1f34df0e (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5259132f-2fe5-4381-9605-122d946cc741","kind":"deadline","title":"If an EDTC engaged by an employer cannot carry out an inspection by the time fixed under the legal provisions, it must tell the employer within the ten days preceding the last day on which the inspection should normally have taken place (Code art. II.5-12, first sentence)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-074154ba2b0e41c58a02261e","quote":"Deze titel is van toepassing op de EDTC."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-0701321eb9b851f63a8831d9","quote":"EDTC : externe dienst voor technische controles op de werkplaats als bedoeld in artikel 40, "},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-52682db42f0d3c8b54006529","quote":"Indien een werkgever voor een controle een beroep doet op een EDTC en deze laatste de controle niet kan uitvoeren voor het ogenblik vastgesteld krachtens de wettelijke bepalingen"},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-52682db42f0d3c8b54006529","quote":"deelt de dienst dit mee aan de werkgever binnen een termijn van tien dagen die voorafgaat aan de laatste dag waarop de controle normaal had moeten worden uitgevoerd."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"An approved external service for technical inspections at the workplace (EDTC; art. I.1-3, 12°), to which Title II.5 applies (art. II.5-1).","evidenceIds":["e1","e2"]},"action":{"text":"Inform the employer that it cannot carry out the inspection in time.","evidenceIds":["e4"]},"conditions":[{"text":"Trigger: an employer has called on the EDTC for an inspection and the EDTC cannot carry it out by the time fixed under the legal provisions.","evidenceIds":["e3"]}],"timing":[{"text":"Within a period of ten days preceding the last day on which the inspection should normally have been carried out.","evidenceIds":["e4"]}],"limitations":["Research package rq-fc4fd9141cf14c8788f67275323fbae4 (wellbeing-at-work-code-2017). Passages: p-52682db42f0d3c8b54006529 (Art. II.5-12), p-074154ba2b0e41c58a02261e (Art. II.5-1), p-0701321eb9b851f63a8831d9 (Art. I.1-3).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-word.","This duty binds the EDTC, not the construction company; a company that engages an EDTC is affected only as the recipient. The employer's own duty to inform the Committee is a separate successor record.","The text does not say whether a notice given earlier than ten days before the last day is allowed or required; read literally the window is the ten days before that day.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-12: split from the compound record lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f, which two blind Opus initial reviews (run-lr5-opus-w4-75a8-a and -b, 12 December 2026) found joined three articles with two actors and different triggers (EDTC report content, art. II.5-11; late-inspection notice and the employer's information of the Committee, art. II.5-12; subcontracting, art. II.5-13) and recorded the subcontracting rule as a condition of the report duty. This successor states only the EDTC's notice to the employer under art. II.5-12, first sentence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8817f5f1-3bf9-4afc-a8e5-af47650dd90f","evidenceIds":["e4"],"note":"Atomic successor: art. II.5-12, first sentence, the EDTC's notice to the employer."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. II.5-1, Art. I.1-3, Art. II.5-12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-324be30163c7ac364833d18f (context by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
Art. II.1-5.Naast de samenwerking voor het uitvoeren van de opdrachten bedoeld in artikel II.1-4 zijn de volgende opdrachten voorbehouden aan de [1 preventieadviseur-arbeidsartsen]1, die behoren tot het departement of de afdeling belast met het medisch toezicht :
1� het onderzoeken van de wisselwerking tussen de mens en de arbeid en hierdoor bijdragen tot een betere afstemming van de mens op zijn taak enerzijds en de aanpassing van het werk aan de mens anderzijds;
2� het gezondheidstoezicht op de werknemers verzekeren inzonderheid om :
a) te vermijden dat werknemers worden tewerkgesteld aan taken waarvan zij, wegens hun gezondheidstoestand, normaal de risico's niet kunnen dragen en te vermijden dat personen tot het werk worden toegelaten die getroffen zijn door ernstige besmettelijke aandoeningen of die een gevaar voor de veiligheid inhouden van de andere werknemers;
b) de tewerkstellingskansen te bevorderen voor iedereen, onder meer door het voorstellen van aangepaste werkmethodes, het voorstellen van aanpassingen van de werkpost en het zoeken naar aangepast werk, ook voor personen met een beperkte arbeidsgeschiktheid;
c) zo vroeg mogelijk beroepsziekten en de aandoeningen gebonden aan de arbeid op te sporen, de werknemers te informeren en te adviseren over de aandoeningen en gebreken waardoor zij zijn getroffen en mee te werken aan het opsporen en de studie van de risicofactoren die van invloed zijn op beroepsziekten en aandoeningen gebonden aan de uitvoering van het werk;
3� toezicht houden op de organisatie van de eerste hulp van de werknemers die het slachtoffer zijn van een ongeval of die onwel worden.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-e565e9368486a9b48ada731b (cited by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
Art. II.1-6.� 1. Om deze opdrachten te vervullen zijn de preventieadviseurs ertoe gehouden ten minste de volgende taken uit te oefenen :
1� in het kader van de permanente risicoanalyse en het opstellen en het bijsturen van het globaal preventieplan en het jaaractieplan :
a) verrichten van veelvuldige en systematische onderzoeken op de arbeidsplaats, hetzij op eigen initiatief, hetzij op vraag van de werkgever, hetzij binnen de kortst mogelijke tijd na een aanvraag van de werknemers of hun vertegenwoordigers;
b) op eigen initiatief, op vraag van de werkgever of op vraag van de betrokken werknemers de werkposten onderzoeken telkens wanneer een werknemer die op die werkpost wordt tewerkgesteld wordt blootgesteld aan de verhoging van de risico's of aan nieuwe risico's;
c) ten minste ��n maal per jaar een grondig onderzoek verrichten van de arbeidsplaatsen en van de werkposten;
d) onderzoeken doen naar aanleiding van arbeidsongevallen en incidenten die zich op de arbeidsplaats hebben voorgedaan;
e) de nuttige, de nodige en pertinente onderzoeken en opsporingen verrichten voor de verbetering van het welzijn van de werknemers;
f) zelf analyses of controles uitvoeren of doen uitvoeren onder de voorwaarden bepaald door de wet en de codex;
g) kennis nemen van de fabricageproc�d�s, werkmethodes en arbeidsprocessen en ze ter plaatse onderzoeken en maatregelen voorstellen om de risico's te verhelpen die eruit voortvloeien;
h) de nodige documentatie bijhouden waarvan de inhoud bepaald is in bijlage II.1-1;
i) in geval van dringende noodzakelijkheid en de onmogelijkheid om op de directie beroep te doen, zelf de nodige maatregelen treffen om de oorzaken van het gevaar of de hinder te verhelpen;
j) de taken uitvoeren die de werkgever hen geeft, teneinde de herhaling van ernstige arbeidsongevallen te voorkomen;
k) kennis nemen van de elementen van de arbeidsorganisatie, de arbeidsinhoud, de arbeidsvoorwaarden, de arbeidsomstandigheden en de interpersoonlijke relaties op het werk die aanleiding kunnen geven tot psychosociale risico's op het werk;
2� in het kader van het beheer en de werking van de dienst te zorgen voor :
a) het opstellen bij de werkgevers van de groepen A, B en C van de maandverslagen en bij de werkgevers die minder dan 50 werknemers tewerkstellen en die niet behoren tot groep B van de driemaandelijkse verslagen [1 waarvan het model op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]1;
b) het opstellen van het jaarverslag [1 waarvan de modellen op de website van de FOD Werkgelegenheid ter beschikking worden gesteld]1;
c) het opstellen van de arbeidsongevallensteekkaart [1 waarvan het model op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]1 of het invullen van het formulier voor de aangifte van het arbeidsongeval, overeenkomstig artikel I.6-12;
3� de documenten op te stellen, aan te vullen of te viseren in het kader van de keuze, de aankoop, het gebruik en het onderhoud van arbeidsmiddelen en PBM;
4� de kennisgevingen die in toepassing van de wet en de codex aan de overheid moeten worden verricht bij te houden;
5� taken in het kader van het secretariaatswerk van het Comit� te verrichten zoals bepaald in artikel II.7-24;
```

### wellbeing-at-work-code-2017 p-ef07d0061e847ee8f5f23057 (cited by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12, lk-9d4abe70-4882-4256-a92b-eba32128e394)

```text
6� bijhouden van het document bedoeld in artikel I.2-11, tweede lid, 9�.
� 2. In het kader van de opdrachten inzake gezondheidstoezicht bepaald in artikel II.1-5 zijn volgende taken voorbehouden aan de afdeling belast met het medisch toezicht :
a) ervoor zorgen dat de werknemers die het slachtoffer zijn van een ongeval of die onwel worden, de eerste hulp krijgen, tenzij andere medische diensten opgericht in toepassing van de arbeidsongevallenwet van 10 april 1971 hiermee belast zijn;
b) de aangifte doen van beroepsziekten.
----------
(1)<KB 2024-05-12/20, art. 49, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-db27031cb63eb49a938f7380 (cited by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12, lk-9d4abe70-4882-4256-a92b-eba32128e394)

```text
Art. II.1-7.Onverminderd de bepalingen van de artikelen II.1-8 tot II.1-11 worden de opdrachten en taken bedoeld in de artikelen II.1-4 tot II.1-6 uitgeoefend door de interne dienst of de externe dienst.
Onverminderd de bepaling van artikel II.1-10, kunnen alle opdrachten en taken bedoeld in het eerste lid worden uitgeoefend door de interne dienst, indien deze over de vereiste bekwaamheid beschikt.
De werkgever moet het in het vierde lid bedoelde identificatiedocument, hetzij apart, hetzij als deel van het jaarverslag van de dienst, hetzij als een bijlage bij de overeenkomst met de externe dienst ter beschikking houden van de met het toezicht belaste ambtenaar.
Dit document vermeldt :
1� de identificatie van de werkgever;
2� de opdrachten die door de interne dienst worden verricht, eventueel middels een verwijzing naar de desbetreffende bepalingen van deze titel;
3� de samenstelling van de interne dienst, het aantal preventieadviseurs, hun kwalificaties en hun prestatieduur;
4� de vaardigheden die vertegenwoordigd zijn in de interne dienst, zodat de opdrachten volledig en doeltreffend kunnen worden vervuld;
5� de administratieve, technische en financi�le middelen waarover de interne dienst beschikt;
6� de adviezen van het Comit�;
7� wanneer het gaat om de opdracht inzake gezondheidstoezicht, een kopie van de erkenning verleend door [1 de bevoegde overheid]1.
----------
(1)<KB 2024-05-12/20, art. 50, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-b7535a3328916ade87a34162 (cited by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12, lk-9d4abe70-4882-4256-a92b-eba32128e394)

```text
Art. II.1-8. Bij de werkgevers van groep A en B worden de volgende opdrachten en taken steeds vervuld door de interne dienst :
1� de opdrachten van artikel II.1-4, eerste lid en tweede lid, 1�, 5�, 7�, 8�, 9�, 10�, 11�, 12�, 13�, 14�, 15� en 16� ;
2� de taken opgesomd in artikel II.1-6, � 1, 1�, a) b) c) e) f) g) h) i), 2�, 3�, 4� en 5� ;
3� de opdrachten en taken bedoeld in artikel II.1-11 indien beroep gedaan wordt op een externe dienst.
```

### wellbeing-at-work-code-2017 p-db5cf05cee75a39215fbbfed (cited by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
Art. II.1-9. Bij de werkgevers van de groep C wordt de interne dienst steeds belast met de opdrachten bedoeld in artikel II.1-4, tweede lid, 7�, 13� en 16� en de taken bedoeld in artikel II.1-6, � 1, 1�, a) c) h) i), 2�, 3�, 4� en 5� evenals met de opdrachten en taken bedoeld in artikel II.1-11 indien beroep gedaan wordt op een externe dienst.
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12, lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951, lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3, lk-31ca63a6-e8ab-482f-accc-41cc76187e42, lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85, lk-14d182b3-c92d-45ad-b839-e1b1bdba664a, lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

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

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12, lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951, lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3, lk-31ca63a6-e8ab-482f-accc-41cc76187e42, lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85, lk-14d182b3-c92d-45ad-b839-e1b1bdba664a, lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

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

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-e33a316d-51fc-481c-b73c-ff489872a91e, lk-912eba7e-74d4-429e-89a9-fc3a44542d12, lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951, lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3, lk-31ca63a6-e8ab-482f-accc-41cc76187e42, lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85, lk-14d182b3-c92d-45ad-b839-e1b1bdba664a, lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### fps-employment-internal-prevention-service-models p-3f7da4f0f49c8fdb77ba15e2 (cited by lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
Opdrachten en taken
De werkgevers worden ondergebracht in vier groepen (A, B, C en D) naargelang het aantal werknemers dat zij tewerkstellen en de aard van het risico waaraan werknemers zijn blootgesteld. Als de onderneming verschillende activiteiten heeft die niet allemaal hetzelfde risiconiveau hebben, geldt dat de indeling wordt gebaseerd op de activiteit(en) met het hoogste risico, rekening houdend met het totaal aantal aan die activiteit(en) blootgestelde werknemers. De overgang naar een andere groep kan echter ook het gevolg zijn van het totaal aantal in de onderneming tewerkgestelde werknemers, van zodra bepaalde grenzen (1000, 200) worden bereikt.
Groep A omvat de werkgevers die in totaal meer dan 1000 werknemers tewerkstellen. Dit aantal wordt verminderd tot 500, 200 of zelfs 50, als het aantal werknemers die bepaalde risicovolle activiteiten verrichten, deze grens bereikt (bv. 500 werknemers voor de industrie voor waterwinning, -zuivering en -distributie; 200 werknemers voor de bouwnijverheid; 50 werknemers voor de petrochemische industrie);
Groep B omvat de werkgevers die in totaal tussen de 200 en de 1000 werknemers tewerkstellen. Dit aantal wordt verminderd tot 100; 50 of zelfs 20, als het aantal werknemers die bepaalde risicovolle activiteiten verrichten, een bepaalde grens bereikt (bv. 100 werknemers voor de industrie voor winning, reiniging en distributie van water; 50 werknemers voor de bouwnijverheid; 20 werknemers voor de petrochemische industrie);
Groep C omvat de werkgevers die minder dan 200 werknemers tewerkstellen die geen specifieke risico's hebben;
Groep D omvat de werkgevers die minder dan 20 werknemers tewerkstellen en waar de werkgever zelf de functie van preventieadviseur vervult.
De opdeling in groepen is van belang voor de vaststelling van de basisopdrachten die steeds uitgevoerd moeten worden door de interne dienst alsook voor de bepaling van de aanvullende opleiding van de preventieadviseur die al dan niet belast is met de leiding van de interne dienst.
De opdrachten van de interne dienst bestaan in advies geven betreffende:
de medewerking aan de identificatie van de gevaren en het geven van advies over de risicoanalyse, het globaal preventieplan en het jaaractieplan;
deelnemen aan het onderzoek naar de oorzaken van de arbeidsongevallen;
het geven van advies over de verschillende thema's die betrekking hebben op de hele codex over het welzijn op het werk, met inbegrip van het werken met derden;
het geven van advies over het opstellen van instructies, over informatie, onthaal en vorming van de werknemers;
het ter beschikking staan van de aanwezige personen in de onderneming voor alle vragen met betrekking tot de toepassing van de wetgeving;
meewerken aan de toepassing van de maatregelen die genomen moeten worden bij ernstig en onmiddellijk gevaar, de uitwerking van de interne noodprocedures en de organisatie van de eerste hulp.
Naast de voornoemde opdrachten hebben de preventieadviseurs-arbeidsartsen exclusieve opdrachten:
het onderzoek van de wisselwerking tussen de mens en de arbeid, en het onderzoek naar de harmonisering van beide;
het gezondheidstoezicht verzekeren;
toezicht houden op de organisatie van de eerste hulp en de dringende verzorging.
Deze opdrachten resulteren in een aantal concrete taken, namelijk activiteiten die uitgevoerd moeten worden om de opdrachten te vervullen, zoals:
de uitvoering van het onderzoek van de arbeidsplaatsen en werkposten, op eigen initiatief, op verzoek van de werkgever, de werknemers of het comité;
```

### fps-employment-internal-prevention-service-models p-4300126222e37ff993f940b6 (cited by lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
ten minste één maal per jaar een grondig onderzoek verrichten van de arbeidsplaatsen en van de werkposten,
onderzoeken doen naar de arbeidsongevallen en incidenten, alsook alle andere onderzoeksdaden verrichten die als relevant worden beschouwd voor de verbetering van het welzijn van de werknemers;
analyses en controles uitvoeren of laten uitvoeren;
kennis nemen van de fabricageprocédés, werkmethodes, arbeidsprocessen en de andere elementen van de arbeidsorganisatie en ze onderzoeken, zodat maatregelen ter vermindering van de risico's kunnen worden voorgesteld;
bijhouden van de documentatie betreffende de wetgeving, de voorgeschreven documenten, de inventaris van bepaalde toestellen en machines, gevaarlijke stoffen en mengsels, en emissiepunten met betrekking tot de lucht- en waterverontreiniging;
het opstellen van de maandverslagen, driemaandelijkse verslagen, jaarverslagen en arbeidsongevallensteekkaarten waarvan de modellen terug te vinden zijn onder het tabblad Documentatie > Procedures en formulieren;
follow-up van de klassieke procedure inzake "preventiebeleid";
bijhouden van de mededelingen aan de overheid.
De preventieadviseurs-arbeidsartsen moeten erop toezien dat de werknemers de eerste hulp krijgen en ze moeten aangifte van beroepsziekten doen.
Deze opdrachten en taken kunnen uitgevoerd worden door zowel de interne dienst als een externe dienst. Niettemin moeten bepaalde basistaken en -opdrachten steeds intern uitgevoerd worden. In groep A en B gaat het bijvoorbeeld om de risicoanalyse, de medewerking bij het onthaal van werknemers, de instructies en de opleiding. Wat de taken betreft, gaat het bijvoorbeeld om de procedure inzake aankoop van arbeidsmiddelen. Voor de werkgevers van groep C gaat het ook om bijvoorbeeld onderzoeken van de arbeidsplaatsen en taken in verband met de opmaak van verslagen.
Wanneer een werkgever geen departement voor gezondheidstoezicht heeft, worden de opdrachten ervan vervuld door een externe dienst.
De opdrachten met betrekking tot de risicoanalyse en bepaalde onderzoeken naar arbeidsongevallen moeten steeds uitgevoerd worden door een externe dienst bij de werkgevers van groep C, waar geen preventieadviseur met aanvullende opleiding aanwezig is en bij werkgevers van groep D.
In alle gevallen heeft de interne dienst een belangrijke coördinatieopdracht wanneer een beroep gedaan wordt op een externe dienst.
```

### fps-employment-internal-prevention-service-models p-babe26c95dcfdd4dbb9d5758 (context by lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
Adviezen van de Hoge Raad voor preventie en bescherming op het werk
Advies nr. 172 van 29/07/2013: ontwerp KB tot wijziging van aantal bepalingen inzake interne diensten en eerste hulp met betrekking tot lichte ongevallen en bijscholing (PDF, 163.23 KB)
Advies nr. 116 van 16 februari 2007 over het ontwerp van koninklijk besluit tot herstelling van artikel 29 en tot opheffing van artikel 30 van het koninklijk besluit van 27 maart 1998 betreffende het beleid inzake het welzijn van de werknemers bij de uitvoering van hun werk. (Ondernemingsjaarverslag) (PDF, 26.11 KB)
Advies nr. 106 van 13 oktober 2006 over het ontwerp van koninklijk besluit tot invoeging van bijlagen I, II, III en IV in het koninklijk besluit van 27 maart 1998 betreffende de interne dienst voor preventie en bescherming op het werk (PDF, 8.96 KB)
Advies nr. 37 van 12 oktober 2001 met betrekking tot de modellen van jaarverslag van de externe en interne diensten voor preventie en bescherming op het werk (PDF, 62.51 KB)
Advies nr. 8 van 2 maart 1998 met betrekking tot een ontwerp van koninklijk besluit betreffende het dynamisch risicobeheersingsmodel, een ontwerp van koninklijk besluit betreffende de interne dienst voor preventie en bescherming op het werk en een ontwerp van koninklijk besluit betreffende de externe diensten voor preventie en bescherming op het werk (PDF, 166.23 KB)
```

### fps-employment-internal-prevention-service-models p-8271ac4bc72458f48be1438a (context by lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
De structuur van de interne dienst in de openbare sector
Indien het syndicaal statuut van de wet van 19 december 1974 van toepassing is gelden de volgende regels:
verschillende hoog overlegcomités met één overheidsdienst = één interne dienst per hoog overlegcomité, zoals bijvoorbeeld in het onderwijs;
één hoog overlegcomité met één overheidsdienst = één interne dienst;
één hoog overlegcomité met verschillende overheidsdiensten = één interne dienst per overheidsdienst;
één overheidsdienst met basisoverlegcomités voor ten minste 50 personeelsleden = één interne dienst met eventueel afdelingen.
Indien een ander syndicaal statuut dat voorziet in maatregelen betreffende veiligheid en gezondheid, van toepassing is, gelden de volgende regels:
één overheidsdienst = één interne dienst;
één overheidsdienst met verschillende overlegorganen elk voor ten minste 50 werknemers = één interne dienst met eventueel afdelingen.
Indien er geen syndicaal statuut is, of indien het syndicaal statuut niet voorziet in maatregelen betreffende veiligheid en gezondheid, geldt dezelfde regeling als voor de privésector.
```

### wellbeing-at-work-code-2017 p-d63b63cf62881737c1d618f2 (cited by lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
Art. II.1-10. � 1. De werkgevers waarvan de interne dienst geen departement heeft dat belast is met het medisch gezondheidstoezicht dat beantwoordt aan de bepalingen van artikel II.1-12, � 2, zijn steeds verplicht een beroep te doen op een externe dienst.
De externe dienst verricht in dat geval steeds de volgende opdrachten en taken :
1� de opdrachten bedoeld in artikel II.1-5;
2� de taken bedoeld in artikel II.1-6, � 2, b).
� 2. Bij de werkgevers van de groep C waarbij de interne dienst geen preventieadviseur heeft die met vrucht een aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, worden de volgende opdrachten en taken steeds verricht door een externe dienst :
1� de opdrachten bedoeld in artikel II.1-4, eerste en tweede lid, 1� ;
2� verrichten van onderzoeken op de arbeidsplaats na een arbeidsongeval op de arbeidsplaats met vier of meer dagen arbeidsongeschiktheid tot gevolg;
3� de opdrachten en taken die de werkgever hen geeft in toepassing van de artikelen I.6-1 tot I.6-6, teneinde de herhaling van ernstige arbeidsongevallen te voorkomen.
� 3. Bij de werkgevers van groep D worden de opdrachten en taken bedoeld in � 2 steeds verricht door een externe dienst.
```

### wellbeing-at-work-code-2017 p-5a911fe88016124f5a7b193a (context by lk-912eba7e-74d4-429e-89a9-fc3a44542d12)

```text
Art. II.1-11. Onverminderd de bepalingen van de artikelen II.1-8 tot II.1-10, is de interne dienst, telkens wanneer een beroep gedaan wordt op een externe dienst, steeds belast met de volgende opdrachten :
1� de samenwerking met de externe dienst organiseren;
2� de co�rdinatie verzekeren met de externe dienst door aan deze externe dienst alle nuttige informatie te verstrekken die zij nodig heeft voor het vervullen van haar opdrachten;
3� in het kader van de risicoanalyse samenwerken met de externe dienst, door de preventieadviseur van de externe dienst te vergezellen bij onderzoekingen op de arbeidsplaats en hem bij te staan bij het onderzoeken van de oorzaken van arbeidsongevallen en beroepsziekten en bij het opstellen van inventarissen;
4� meewerken met de externe dienst in het kader van de implementatie van de preventiemaatregelen die op basis van de risicoanalyse zijn vastgesteld inzonderheid door advies te verstrekken in verband met de maatregelen inzake propaganda en inzake het onthaal, de informatie, de vorming en de sensibilisering van de werknemers en inzake het opstellen van de instructies ten behoeve van de werknemers;
5� het meewerken aan de uitwerking van de procedures te volgen bij ernstig en onmiddellijk gevaar, en aan de organisatie van de eerste hulp.
HOOFDSTUK III. - De organisatie en werking van de interne dienst
```

### wellbeing-at-work-code-2017 p-0607278c8995da0bec129e00 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.1-25.De preventieadviseurs hebben het recht en de plicht alle contacten die nodig zijn voor de uitvoering van hun opdrachten te onderhouden met de externe dienst, de EDTC en alle andere diensten of instellingen die gespecialiseerd zijn of bijzonder bevoegd zijn op het gebied van arbeidsveiligheid, gezondheid, arbeidshygi�ne, ergonomie, leefmilieu en psychosociale aspecten van de arbeid of op het gebied van de [1 personen met een handicap]1, onder dezelfde voorwaarden als deze bepaald in artikel II.1-3, vierde lid.
----------
(1)<KB 2024-05-12/20, art. 53, 029; Inwerkingtreding : 20-06-2024>
TITEL 2. - DE GEMEENSCHAPPELIJKE INTERNE DIENST VOOR PREVENTIE EN BESCHERMING OP HET WERK
HOOFDSTUK I. [1 - Algemene bepalingen en definities]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-4ac301ea67946bf09c997a19 (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-1.[1 Voor de toepassing van de bepalingen van deze titel wordt verstaan onder:
1� een grote gemeenschappelijke interne dienst: een gemeenschappelijke interne dienst voor preventie en bescherming op het werk, opgericht door een groep van werkgevers die minstens aan ��n van de volgende criteria beantwoordt:
- De groep van werkgevers bestaat uit meer dan tien werkgevers;
- De groep van werkgevers stelt in totaal meer dan 2000 werknemers tewerk, berekend overeenkomstig artikel II.1-2, � 2;
- De groep van werkgevers beschikt over een eigen departement belast met het medisch toezicht.
2� een kleine gemeenschappelijke interne dienst: een gemeenschappelijke interne dienst voor preventie en bescherming op het werk, opgericht door een groep van werkgevers die aan geen van de criteria bedoeld in 1� beantwoordt.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK II.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-0316f9bfcfcf57a498a7b09f (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-2.[1 � 1. In toepassing van artikel 38, � 1 van de wet, kunnen werkgevers een gemeenschappelijke interne dienst voor preventie en bescherming op het werk oprichten overeenkomstig de bepalingen in deze titel, op voorwaarde dat deze gemeenschappelijke interne dienst een aantoonbare meerwaarde biedt voor het preventiebeleid van de betrokken werkgevers en voor het bevorderen van het welzijn op het werk van hun werknemers.
� 2. Een groep van werkgevers mag een kleine gemeenschappelijke interne dienst oprichten als:
- de voorwaarden bepaald in hoofdstuk II van deze titel vervuld zijn;
- de procedure bepaald in hoofdstuk III van deze titel gevolgd wordt;
- de werkingsregels bepaald in hoofdstuk V van deze titel worden nageleefd.
� 3. Een groep van werkgevers mag een grote gemeenschappelijke interne dienst oprichten als:
- de voorwaarden bepaald in hoofdstuk II van deze titel vervuld zijn;
- de procedure bepaald in hoofdstuk IV van deze titel wordt gevolgd;
- de werkingsregels bepaald in hoofdstuk V van deze titel worden nageleefd.
� 4. Een werkgever in de publieke sector die meerdere interne diensten moet oprichten krachtens artikel 36 van de wet mag eveneens een gemeenschappelijke interne dienst oprichten onder de voorwaarden bepaald in � 2 of � 3 al naargelang het geval.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK III.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-8647453ddc771bdab898e1b9 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-3.[1 De aanvrager dient een aanvraag tot oprichting van een gemeenschappelijke interne dienst, evenals de erbij horende stukken, in bij de algemene directie HUA, en gebruikt hiertoe het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.]1
----------
(1)<KB 2024-05-12/20, art. 54, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. [1 - Voorwaarden voor de oprichting van een gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-e4f88de8c78c2ea7342936c2 (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-9.[1 De Minister kan aan de verantwoordelijke werkgever, die optreedt namens een groep van werkgevers zoals bedoeld in artikel II.2-1, 1�, de toelating geven om voor de groep van werkgevers een grote gemeenschappelijke interne dienst op te richten overeenkomstig de procedure bepaald in dit hoofdstuk.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-2a7609ac4c0ff3053431146d (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-10.[1 � 1. De verantwoordelijke werkgever dient de aanvraag tot oprichting van een gemeenschappelijke interne dienst in bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
� 2. De verantwoordelijke werkgever voegt bij de aanvraag:
1� de vereiste documenten om aan te tonen dat de voorwaarden bedoeld in hoofdstuk II vervuld zijn;
2� een actuele lijst van alle bij de gemeenschappelijke interne dienst betrokken werkgevers, hun hoofdactiviteit en aantal werknemers;
3� in voorkomend geval, het akkoord tussen de betrokken werkgevers dat zij de opname wensen in de gemeenschappelijke interne dienst van een bestaand departement belast met het medisch toezicht, evenals de erkenning van dit departement door de bevoegde overheden;
4� in voorkomend geval, het akkoord van de betrokken werkgevers en van de betrokken Comit�s over de oprichting en de bevoegdheden van een beheerscomit� voor de gemeenschappelijke interne dienst. Dit beheerscomit� bestaat uit alle betrokken werkgevers en uit vertegenwoordigers van de werknemers, en kan inzonderheid worden belast met:
- het aanstellen, vervangen en verwijderen van de preventieadviseurs, en hun prestatieduur;
- het toetreden van werkgevers tot de gemeenschappelijke dienst en zich terugtrekken van werkgevers uit de gemeenschappelijke interne dienst;
- het ontbinden van de gemeenschappelijke interne dienst;
- financieel beheer van de gemeenschappelijke interne dienst;
- het toezicht op het beleid en de activiteiten van de gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK VII.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-b17d63d0d85663519fc68876 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-11.[1 De algemene directie TWW onderzoekt de aanvraag, en geeft een gemotiveerd advies over de oprichting van de gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-d8830999138076d0b85675dd (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-4.[1 Een groep van werkgevers mag een gemeenschappelijke interne dienst oprichten als de volgende voorwaarden vervuld zijn:
1� de gemeenschappelijke interne dienst is bevoegd voor alle werknemers die door de betrokken werkgevers worden tewerkgesteld;
2� er bestaat een juridische, economische, geografische of technische band tussen de betrokken werkgevers;
3� er wordt aangetoond dat de gemeenschappelijke interne dienst een duidelijke meerwaarde heeft voor de betrokken werkgevers en een effici�nter preventiebeleid mogelijk maakt ten opzichte van de afzonderlijke interne diensten van deze werkgevers, inzonderheid omdat:
- er een groter aantal preventieadviseurs aanwezig is;
- er een groter aantal preventiedisciplines vertegenwoordigd is;
- de preventieadviseurs beschikken over een hoger niveau van aanvullende vorming;
- er meer tijd aan preventietaken wordt besteed;
4� er bestaat een akkoord tussen de betrokken werkgevers over de organisatie van de gemeenschappelijke interne dienst, met inbegrip van het aantal preventieadviseurs, hun niveau van vorming en de leiding van de gemeenschappelijke interne dienst. De minimumprestatieduur van de preventieadviseurs van de gemeenschappelijke interne dienst wordt bepaald zodat de aan de interne dienst toegewezen opdrachten en taken bij alle betrokken werkgevers te allen tijde volledig en doeltreffend worden vervuld, en zodat de tijdsbesteding voor preventietaken van de enige of leidinggevende preventieadviseur van de gemeenschappelijke interne dienst minstens de helft van een voltijdse betrekking bedraagt;
5� elke betrokken werkgever duidt een contactpersoon aan die tewerkgesteld is in de onderneming of instelling van die werkgever, en die
- hetzij een preventieadviseur is die deel uitmaakt van de gemeenschappelijke interne dienst,
- hetzij een ander personeelslid dat minstens beschikt over een voldoende kennis van de wetgeving inzake het welzijn op het werk zoals bedoeld in artikel II.1-20;
6� er bestaat een akkoord tussen de betrokken werkgevers als zij een beroep wensen te doen op de deskundigheden ergonomie, arbeidshygi�ne of psychosociale aspecten van de arbeid, voor zover werknemers van ��n of meerdere betrokken werkgevers over de deskundigheid beschikken bedoeld in artikel II.3-30, � 1, eerste lid, 3�, 4� of 5�;
7� er bestaat een akkoord van alle betrokken Comit�s zoals bedoeld in artikel I.1-3, 14�, met betrekking tot de oprichting van de gemeenschappelijke interne dienst, de aanstelling van de preventieadviseurs en hun prestatieduur.
Bij gebrek aan een akkoord van alle betrokken Comit�s zoals bedoeld in 7�, vragen de betrokken werkgevers de tussenkomst van de ambtenaar belast met het toezicht. Deze ambtenaar hoort de betrokken partijen en poogt de standpunten met elkaar te verzoenen. Als er geen verzoening wordt bereikt, neemt de ambtenaar een gemotiveerde beslissing over de oprichting van de gemeenschappelijke interne dienst en bezorgt deze aan de betrokken werkgevers, die de betrokken Comit�s hiervan zo snel mogelijk in kennis stellen.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK III. [1 - Procedure voor de oprichting en wijziging van een kleine gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-6feae6c64c281cf6426a2ea8 (cited by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-5.[1 E�n van de betrokken werkgevers meldt de oprichting van de gemeenschappelijke interne dienst zo snel mogelijk aan de algemene directie HUA, en maakt eveneens een actuele lijst van alle betrokken werkgevers over.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-52af36501fe69342716f2e37 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-6.[1 Bij elke wijziging die een impact kan hebben op de gemeenschappelijke interne dienst, wordt nagegaan of de voorwaarden bedoeld in hoofdstuk II nog steeds vervuld zijn, en indien nodig wordt de organisatie van de gemeenschappelijke interne dienst aangepast. Over deze aanpassingen is een akkoord vereist van alle betrokken werkgevers en van de betrokken Comit�s.
Dit is ook van toepassing wanneer een werkgever wil toetreden of zich wil terugtrekken uit een bestaande gemeenschappelijke interne dienst.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK IV.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-ae887d5765e7c311a3191580 (context by lk-d5c8df29-9f47-4fa2-b8a2-80bd7153d527)

```text
Art. II.2-8.[1 � 1. De groep van werkgevers mag een beroep doen op deze gemeenschappelijke interne dienst zolang de voorwaarden bepaald in hoofdstuk II en III vervuld zijn; indien deze voorwaarden niet of niet langer vervuld zijn, zijn alle betrokken werkgevers ertoe gehouden te beschikken over een eigen interne dienst zoals bepaald in artikel 33 van de wet.
� 2. De ontbinding van de gemeenschappelijke interne dienst vereist een akkoord van alle betrokken werkgevers en van de betrokken Comit�s. E�n van de betrokken werkgevers meldt dit zo snel mogelijk aan de algemene directie HUA.]1
----------
(1)<KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK VI.
<Opgeheven bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
HOOFDSTUK IV. [1 - Procedure voor de oprichting en wijziging van een grote gemeenschappelijke interne dienst]1
----------
(1)<Ingevoegd bij KB 2024-03-26/08, art. 1, 028; Inwerkingtreding : 01-07-2024>
```

### wellbeing-at-work-code-2017 p-cc07b1aa3c3ff5bdbab54d35 (cited by lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951, lk-8cc57292-fc76-4d9d-89c9-bf9725ac3c0d)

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

### wellbeing-at-work-code-2017 p-ec362a9d4585dd73c37f8ec3 (cited by lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951, lk-8cc57292-fc76-4d9d-89c9-bf9725ac3c0d)

```text
11� [2 het onder verantwoordelijkheid van een preventieadviseur bedoeld in artikel II.3-36, afleveren van een beleidsadvies over het preventiebeleid van de werkgever, zoals bedoeld in artikel II.3-56;]2
12� het online beschikbaar houden van een inventaris van de bij de werkgever uitgevoerde prestaties, zoals bedoeld in de artikelen II.3-37 en II.3-38.
[2 ...]2
� 2. Voor de werkgever van groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, wordt de forfaitaire minimumbijdrage omgezet in preventie-eenheden zoals bepaald in artikel II.3-17, die bij voorrang worden besteed aan de volgende prestaties :
a) de preventieve handelingen in het kader van het gezondheidstoezicht, evenals het organiseren van het inzagerecht in het gezondheidsdossier, zoals bedoeld in � 1, 3� en 4� ;
b) het uitvoeren van de opdrachten van de preventieadviseur psychosociale aspecten, tenzij de werkgever binnen zijn interne dienst beschikt over een preventieadviseur psychosociale aspecten;
Indien er preventie-eenheden overblijven na het uitvoeren van de prestaties bedoeld in het eerste lid, kunnen deze preventie-eenheden door de werkgever, in overleg met de externe dienst, worden opgenomen onder de vorm van andere prestaties die rechtstreeks verband houden met het preventiebeleid van de onderneming. De overblijvende preventie-eenheden zijn overdraagbaar.
Indien er onvoldoende preventie-eenheden zijn om de in het eerste lid bedoelde prestaties te kunnen leveren, garandeert de externe dienst niettemin dat deze prestaties worden uitgevoerd; in dat geval worden deze prestaties afzonderlijk aangerekend.
� 3. De werkgever die binnen de interne dienst beschikt over een departement belast met het medisch toezicht, is aan de externe dienst een bijdrage verschuldigd die overeenstemt met de prestaties die uitdrukkelijk en gedetailleerd worden vermeld in de overeenkomst gesloten met toepassing van artikel II.3-13, eerste lid, 1� en 2�.
----------
(1)<KB 2019-05-14/07, art. 14, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2021-08-14/03, art. 4, 018; Inwerkingtreding : 01-01-2022>
(3)<KB 2022-09-11/03, art. 20, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-8906b79cd40dccb2f7fa1b2b (cited by lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951, lk-8cc57292-fc76-4d9d-89c9-bf9725ac3c0d)

```text
Art. II.3-17.� 1. Een preventie-eenheid bedraagt 150 euro.
Preventie-eenheden kunnen door de werkgever worden opgenomen door middel van prestaties door het personeel van de externe dienst zoals bepaald in � 2, of door omzetting van de kostprijs van de prestaties zoals bedoeld in artikel II.3-18.
� 2. De werkgever kan de preventie-eenheden opnemen door middel van prestaties vanwege de externe dienst met toepassing van de volgende wegingsfactoren, die rekening houden met de gemiddelde kostprijs per door het personeel van een externe dienst gepresteerd uur, bruto uurloonkost, extralegale voordelen en overheadkosten inbegrepen :
a) 1 preventie-eenheid per gepresteerd uur door een preventieadviseur deskundig op het gebied van arbeidsveiligheid, zoals bedoeld in artikel II.3-30, � 1, eerste lid, 1� ;
b) 1,25 preventie-eenheden per gepresteerd uur door een [1 preventieadviseur-arbeidsarts]1, zoals bedoeld in artikel II.3-30, � 1, eerste lid, 2� ;
c) 1 preventie-eenheid per gepresteerd uur door een preventieadviseur deskundig op het gebied van de ergonomie, zoals bedoeld in artikel II.3-30, � 1, eerste lid, 3� ;
d) 1 preventie-eenheid per gepresteerd uur door een preventieadviseur deskundig op het gebied van arbeidshygi�ne, zoals bedoeld in artikel II.3-30, � 1, eerste lid, 4� ;
e) 1 preventie-eenheid per gepresteerd uur door een preventieadviseur deskundig op het gebied van psychosociale aspecten van de arbeid, zoals bedoeld in artikel II.3-30, � 1, eerste lid, 5� ;
f) 0,75 preventie-eenheden per gepresteerd uur door een persoon die de preventieadviseur bijstaat en die met vrucht een erkende aanvullende vorming tot preventieadviseur van ten minste niveau II be�indigd heeft;
g) 0,75 preventie-eenheden per gepresteerd uur door een verpleegkundige die de [1 preventieadviseur-arbeidsarts]1 bijstaat.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-09b0d6b1ec35ea51d1ebcb82 (context by lk-7dbfbcd3-2966-49e5-af8b-d33a761fe951, lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3)

```text
Art. II.3-18.Worden beschouwd als aanvulling op de prestaties bedoeld in artikel II.3-16, � 1 en � 2, eerste lid, en kunnen door de externe dienst afzonderlijk aan de werkgever worden aangerekend :
1� de technische handelingen in het kader van de opdrachten inzake risicobeheer en die deel uitmaken van de analyse- en expertisemethoden, inzonderheid onderzoeken, controles en metingen die een laboratoriumanalyse vergen;
2� [1 de bijkomende technische handelingen in het kader van de opdrachten inzake gezondheidstoezicht die niet door de externe dienst zelf kunnen worden uitgevoerd]1, inzonderheid de kosten van de analyses, radiologische onderzoeken, gerichte onderzoeken of gerichte functionele tests, die worden aangerekend conform de erelonen die zijn opgenomen in de nomenclatuur van de gezondheidsprestaties, die is opgesteld in uitvoering van artikel 35 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkering, geco�rdineerd op 14 juli 1994;
3� de re�le verplaatsingskosten van de preventieadviseurs en van de personen die hen bijstaan.
----------
(1)<KB 2019-05-14/07, art. 24, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-39f217fa064c235d8866e495 (context by lk-8cc57292-fc76-4d9d-89c9-bf9725ac3c0d)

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

### wellbeing-at-work-code-2017 p-b84d02040f40b16653c25047 (cited by lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3)

```text
Art. II.3-19. � 1. De volgende prestaties in het kader van de opdrachten inzake risicobeheer worden aangerekend aan 115 euro per gepresteerd uur met toepassing van de wegingsfactoren bedoeld in artikel II.3-17, � 2 :
1� de prestaties die niet opgenomen zijn in artikel II.3-16, � 1, bij een werkgever van groep C of D die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd;
2� de prestaties die worden uitgevoerd na uitputting van de preventie-eenheden bedoeld in artikel II.3-17, bij een werkgever van groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd.
� 2. De volgende prestaties in het kader van de opdrachten inzake gezondheidstoezicht worden aangerekend aan 77,53 euro per prestatie of aan 115 euro per gepresteerd uur met toepassing van de wegingsfactoren bedoeld in artikel II.3-17, � 2 :
1� de preventieve handelingen in het kader van het gezondheidstoezicht die niet zijn opgenomen in artikel II.3-16, � 1, 3�, bij een werkgever van groep C of D die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd;
2� de preventieve handelingen in het kader van het gezondheidstoezicht die afzonderlijk moeten worden aangerekend na uitputting van de preventie-eenheden bedoeld in artikel II.3-17, bij een werkgever van groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd.
```

### wellbeing-at-work-code-2017 p-06fad1d9b98f1f8943e2126a (context by lk-76632ddd-f1aa-4d74-a006-89ef979b1bc3)

```text
Art. II.3-20. De forfaitaire minimumbijdragen worden gekoppeld aan het indexcijfer van de consumptieprijzen overeenkomstig de beginselen bepaald door de artikelen 2, 4, 5 en 6, 1� van de wet van 1 maart 1977 houdende inrichting van een stelsel waarbij sommige uitgaven in de overheidssector aan het indexcijfer van de consumptieprijzen van het Rijk worden gekoppeld.
```

### wellbeing-at-work-code-2017 p-fafca7c4d57f85695afd51e6 (context by lk-31ca63a6-e8ab-482f-accc-41cc76187e42)

```text
Art. II.3-1. Voor de toepassing van de bepalingen van deze titel wordt verstaan onder de preventieadviseur : de preventieadviseur van de externe dienst die gespecialiseerd is in ��n van de disciplines bedoeld in artikel II.3-29 en voldoet aan de voorwaarden van artikel II.3-30.
```

### wellbeing-at-work-code-2017 p-c7a105f3b694b0c9c36001f2 (cited by lk-31ca63a6-e8ab-482f-accc-41cc76187e42)

```text
Art. II.3-2.Telkens de werkgever een beroep doet of beroep moet doen op een externe dienst om de opdrachten uit te voeren bedoeld in hoofdstuk II van titel 1 van dit boek doet hij beroep op ��n enkele externe dienst.
De externe dienst voert de in het eerste lid bedoelde opdrachten uit, werkt samen met de interne dienst en staat ter beschikking van de werkgever, van de leden van de hi�rarchische lijn en van de werknemers, inzonderheid door hen alle nuttige informatie en adviezen te verstrekken.
In afwijking van het eerste lid moet de werkgever een beroep doen op een tweede externe dienst wanneer een technische bedrijfseenheid gelegen is op het grondgebied van een [1 gefedereerde entiteit]1 waarvoor de eerste dienst niet over de erkenning beschikt, bedoeld in artikel 40, � 3, vierde lid van de wet.
In afwijking van het eerste lid en onverminderd de mogelijkheid waarin artikel II.1-3, vierde lid voor de werkgever voorziet, mag deze een beroep doen op een tweede externe dienst wanneer de technische bedrijfseenheid op voortdurende wijze beroep moet doen op bijzondere bekwaamheden en op technische middelen die nodig zijn voor de uitvoering van voornoemde opdrachten en die niet aanwezig zijn in de eerste externe dienst.
In afwijking van het eerste lid, kan de werkgever een beroep doen op een andere externe dienst voor elke technische bedrijfseenheid die opgericht is. In elke technische bedrijfseenheid voert een enkele externe dienst het geheel van de in het eerste lid bedoelde opdrachten uit.
----------
(1)<KB 2024-05-12/20, art. 57, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-d2d72d25be6f86de6a2ee71c (context by lk-31ca63a6-e8ab-482f-accc-41cc76187e42)

```text
Art. II.3-3.De werkgever die op eigen initiatief of op vraag van het Comit�, beslist om ofwel een beroep te doen op meer dan ��n externe dienst, ofwel om de opdrachten van de interne dienst toe te vertrouwen aan de externe dienst, ofwel om de interne dienst de opdrachten te laten uitvoeren die hij had toevertrouwd aan een externe dienst, ofwel om te veranderen van externe dienst, vraagt het voorafgaand advies van de bevoegde Comit�s.
Indien geen overeenstemming wordt bereikt, vraagt de werkgever het advies van de met het toezicht belaste ambtenaar.
Deze ambtenaar hoort de betrokken partijen en poogt de standpunten te verzoenen.
Indien geen verzoening wordt bereikt, verstrekt de met het toezicht belaste ambtenaar een advies waarvan [1 bij aangetekende zending]1 kennis wordt gegeven aan de werkgever.
De werkgever stelt het Comit� in kennis van het advies van de met het toezicht belaste ambtenaar binnen een termijn van dertig dagen na de kennisgeving, vooraleer hij de beslissing neemt.
[1 ...]1
----------
(1)<KB 2024-05-12/20, art. 58, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. - Oprichting van de externe dienst en algemene principes betreffende het beheer
```

### wellbeing-at-work-code-2017 p-e50aaf5b317268f9db0a42e0 (context by lk-31ca63a6-e8ab-482f-accc-41cc76187e42)

```text
Art. II.3-12. De werkingsopbrengsten van de externe dienst worden aangewend om de dienst in staat te stellen de opdrachten te vervullen die hem zijn toevertrouwd in toepassing van de wet en de codex.
Wat overblijft, moet uitsluitend worden besteed aan :
1� het verrichten van wetenschappelijk onderzoek met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk;
2� het uitwerken van specifieke actieprogramma's met betrekking tot het welzijn van de werknemers bij de uitvoering van hun werk in de ondernemingen of instellingen of voor een bepaalde sector.
```

### wellbeing-at-work-code-2017 p-23148e9e10e6b33b356d0972 (cited by lk-31ca63a6-e8ab-482f-accc-41cc76187e42)

```text
Art. II.3-13. De externe dienst sluit met de werkgever die op zijn diensten een beroep doet een schriftelijke overeenkomst die aan het voorafgaand advies van het Comit� werd voorgelegd, en waarin inzonderheid de volgende bedingen zijn opgenomen :
1� de opdracht of de opdrachten die aan de externe dienst worden toevertrouwd;
2� de aard, de omvang en de minimumduur van de prestaties die aan de werkgever zullen worden geleverd om elk van de overeengekomen opdrachten te vervullen;
3� de middelen die de werkgever ter beschikking stelt van de externe dienst onder de vorm van lokalen en uitrusting in zijn onderneming of instelling;
4� de wijze waarop samengewerkt wordt met de interne dienst;
5� de betrekkingen met het Comit�;
6� de wijze waarop de overeenkomst wordt be�indigd, inzonderheid de weerslag ervan op de aanpassing van de forfaitaire bijdragen bedoeld in artikel II.3-15.
De overeenkomst wordt gesloten voor onbepaalde tijd. Zij wordt be�indigd :
1� ambtshalve, wanneer de externe dienst niet meer erkend is;
2� door opzegging door ��n van de partijen, met naleving van een opzeggingstermijn van ten minste zes maanden die aanvangt op de eerste dag van de maand die volgt op deze waarin de opzegging werd gegeven en die eindigt op 31 december van, al naargelang het geval, het lopende of het volgende kalenderjaar.
De overeenkomst wordt ter beschikking gehouden van de met het toezicht belaste ambtenaar.
De externe dienst is ertoe gehouden de opdrachten die het voorwerp zijn van de overeenkomst zelf uit te voeren.
HOOFDSTUK III. - Verplichte forfaitaire minimumbijdragen uit hoofde van de prestaties van de externe diensten
```

### wellbeing-at-work-code-2017 p-637233e14ba8cc05032b3eb9 (context by lk-31ca63a6-e8ab-482f-accc-41cc76187e42)

```text
Art. II.3-14. Dit hoofdstuk is van toepassing op de werkgevers en de daarmee gelijkgestelde personen, bedoeld in artikel 2 van de wet, alsook op de externe diensten waarop zij een beroep doen bij toepassing van de artikelen II.1-7 tot II.1-10.
```

### wellbeing-at-work-code-2017 p-d5a8b4dc9b7033d2bd39e465 (context by lk-81750199-9440-4454-aa0f-bb7e0f27a305)

```text
Art. II.3-51. De Vaste Operationele Commissie heeft als opdracht :
1� advies te verstrekken over de aanvragen tot erkenning, de aanvragen tot hernieuwing van de erkenning, de aanvragen tot uitbreiding van de territoriale bevoegdheid en de aanvragen tot uitbreiding van de sectorale bevoegdheid;
2� adviezen en voorstellen te formuleren over de erkenningsvoorwaarden, inzonderheid wat de principes van integrale kwaliteitszorg betreft;
3� de jaarverslagen en financi�le verslagen die door de externe dienst worden opgesteld te onderzoeken.
HOOFDSTUK VII. [1 - Specifieke opdrachten van de externe dienst]1
----------
(1)<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-f30f5914008c00786ad12b43 (cited by lk-81750199-9440-4454-aa0f-bb7e0f27a305)

```text
Art. II.3-52. [1 Zo snel mogelijk en uiterlijk binnen de 2 maanden na het sluiten van de overeenkomst bedoeld in artikel II.3-13, bezorgt de externe dienst aan de werkgever die behoort tot groep C of D, die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht de aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, de algemene informatie die betrekking heeft op :
1� de specifieke gevaren die verbonden zijn aan de sector en/of aan de activiteiten van de onderneming, op basis van de beschikbare informatie;
2� de aan 1� verbonden goede praktijken en preventiemaatregelen, evenals praktische hulpmiddelen en tools die de werkgever kunnen helpen bij het ontwikkelen van een doeltreffend preventiebeleid;
3� de prestaties waarop de werkgever recht heeft conform artikel II.3-16, � 1, en in het bijzonder over het beleidsadvies en hoe het kan worden geraadpleegd, bij voorkeur op elektronische wijze;
4� de werking van de elektronische inventaris bedoeld in artikel II.3-37 zodat de werkgever deze kan raadplegen.
Deze informatie maakt deel uit van het beleidsadvies zoals bedoeld in artikel II.3-56.]1
----------
(1)<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-b7dd02cb728d53727844e2db (context by lk-81750199-9440-4454-aa0f-bb7e0f27a305, lk-ad87d47b-3da1-4b1e-8984-fe636914d65f)

```text
Art. II.3-53. [1 � 1. De externe dienst brengt op regelmatige basis een bedrijfsbezoek bij alle aangesloten werkgevers.
In functie van de risico's en de grootte van de onderneming, worden deze bedrijfsbezoeken uitgevoerd door een preventieadviseur bedoeld in artikel II.3-36, of onder de verantwoordelijkheid van een preventieadviseur, door een persoon die de preventieadviseur bijstaat en die met succes een erkende aanvullende vorming niveau II heeft gevolgd. Deze persoon is vertrouwd met de specifieke risico's en preventiemaatregelen in de sector.
� 2. Wanneer tijdens een bedrijfsbezoek wordt vastgesteld dat er in de onderneming specifieke risico's aanwezig zijn die de tussenkomst van een preventieadviseur met een specifieke deskundigheid noodzakelijk maken, wordt dit zowel aan de werkgever en zijn interne dienst, als aan de externe dienst doorgegeven met het oog op verdere opvolging.
� 3. Elk bedrijfsbezoek omvat in elk geval een rondgang van de arbeidsplaatsen, samen met de werkgever en een preventieadviseur van de interne dienst.
De externe dienst bezorgt aan de werkgever een verslag van het bedrijfsbezoek waarin de vaststellingen gedaan tijdens het bedrijfsbezoek zo concreet en duidelijk mogelijk worden weergegeven, desgevallend ondersteund door beeldmateriaal.
De externe dienst informeert de werkgever en de preventieadviseur van de interne dienst over de timing van het volgende bedrijfsbezoek en van andere opdrachten en taken, inzonderheid wat betreft het gezondheidstoezicht.]1
----------
(1)<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-02bdc22e7dc856e024ebe063 (cited by lk-ad87d47b-3da1-4b1e-8984-fe636914d65f)

```text
Art. II.3-54. [1 � 1. Het verkennend bedrijfsbezoek vindt plaats :
1� binnen 12 maanden na het sluiten van de overeenkomst bedoeld in artikel II.3-13 voor de werkgevers die behoren tot tariefgroep 1 of 2;
2� binnen 6 maanden na het sluiten van de overeenkomst bedoeld in artikel II.3-13 voor de werkgevers die behoren tot de tariefgroep 3, 4 of 5.
� 2. Voor werkgevers met arbeidsplaatsen die geografisch verspreid en/of tijdelijk zijn, zoals vestigingen of werven, bestaat het verkennend bedrijfsbezoek uit een bezoek aan de hoofdzetel, aangevuld met een bezoek aan ��n of meerdere type-arbeidsplaatsen die worden voorgesteld door de werkgever en een preventieadviseur van de interne dienst.
� 3. Voor de werkgever die behoort tot groep C of D, die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht de aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, beoogt het verkennend bedrijfsbezoek, als onderdeel van de actieve medewerking aan de risicoanalyse, ten minste een aanvulling van het beleidsadvies met de volgende elementen :
1� de identificatie van de in de onderneming aanwezige gevaren in alle domeinen van welzijn op het werk;
2� het in kaart brengen en wegen van de aanwezige risico's en het voorstellen van de 5 prioritaire risico's in de onderneming;
3� het formuleren van aanbevelingen en/of het voorstellen van concrete en specifiek op de onderneming afgestemde preventiemaatregelen om de prioritaire risico's doeltreffend aan te pakken;
4� te adviseren voor welke functies en/of werkposten gezondheidstoezicht nodig is.
� 4. Voor de werkgever die behoort tot groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, beoogt het verkennend bedrijfsbezoek ten minste :
1� de kennisname van de gevaren en risico's zoals die voortvloeien uit de risicoanalyse van de werkgever en zoals vastgesteld tijdens het bedrijfsbezoek;
2� te adviseren voor welke functies en/of werkposten gezondheidstoezicht nodig is;
3� te adviseren voor welke bijkomende opdrachten en taken een beroep kan worden gedaan op de externe dienst, ter aanvulling van het identificatiedocument bedoeld in artikel II.1-7.]1
----------
(1)<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-d239be2f3c1332b6d0f713e2 (context by lk-ad87d47b-3da1-4b1e-8984-fe636914d65f)

```text
Art. II.3-55. [1 � 1. De periodieke bedrijfsbezoeken gebeuren op regelmatige basis, en minstens met de volgende frequentie :
1� voor de werkgever die behoort tot groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht de aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21: minstens ��n keer per 24 maanden.
2� voor de werkgever die behoort tot groep C of D, die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht de aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21 :
a) Minstens ��n keer per 36 maanden indien de werkgever behoort tot tariefgroep 1 of 2 zoals bedoeld in bijlage II.3-1;
b) Minstens ��n keer per 24 maanden indien de werkgever behoort tot tariefgroep 3, 4 of 5 zoals bedoeld in bijlage II.3-1.
� 2. Voor werkgevers met arbeidsplaatsen die geografisch verspreid en/of tijdelijk zijn, zoals vestigingen of werven, wordt in overleg met de werkgever en een preventieadviseur van zijn interne dienst, en na advies van het comit�, een bezoekschema, met inbegrip van een timing, vastgelegd om dergelijke arbeidsplaatsen met een zekere regelmaat te bezoeken.
� 3. Voor de werkgever die behoort tot groep C of D, die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht de aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, beoogt het periodiek bedrijfsbezoek, als onderdeel van de actieve medewerking aan de risicoanalyse, ten minste een actualisering van het beleidsadvies, door :
1� het opvolgen van de evolutie van de in de onderneming aanwezige gevaren en risico's, met inbegrip van het in kaart brengen van eventuele nieuwe risico's, waarbij rekening wordt gehouden met eventuele ernstige arbeidsongevallen, psychosociale interventies en de globale rapportering over de resultaten van het periodiek gezondheidstoezicht zoals bedoeld in artikel I.4-32, � 6, evenals met een globale analyse van arbeidsongevallen, incidenten en beroepsziekten sinds het vorige bedrijfsbezoek;
2� desgevallend het her-wegen van de in de onderneming aanwezige risico's in functie van genomen preventiemaatregelen, nieuwe risico's en vaststellingen sinds het vorige bedrijfsbezoek, evenals het voorstellen van de 5 prioritaire risico's;
3� het opvolgen van de genomen preventiemaatregelen sinds het vorige bedrijfsbezoek en in voorkomend geval het actualiseren of bijsturen van de aanbevelingen en de concrete en specifiek op de onderneming afgestemde preventiemaatregelen om de prioritaire risico's doeltreffend aan te pakken;
4� in voorkomend geval, het actualiseren van het advies bedoeld in artikel II.3-54, � 3, 4� over de functies en/of werkposten waarvoor gezondheidstoezicht nodig is;
5� de evaluatie door de externe dienst van het effect van zijn acties en van de gehanteerde methodiek bij de werkgever, met het oog op het eventueel aanpassen van deze methodiek.
� 4. Bij de werkgever die behoort tot groep A, B of C die in zijn interne dienst beschikt over een preventieadviseur die met vrucht een aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, beoogt het periodiek bedrijfsbezoek :
1� kennisname van de evolutie van de gevaren en risico's zoals die voortvloeien uit de risicoanalyse van de werkgever en zoals vastgesteld tijdens het bedrijfsbezoek;
2� in voorkomend geval, het actualiseren van het advies bedoeld in artikel II.3-54, � 4, 2� over de functies en/of werkposten waarvoor gezondheidstoezicht nodig is;
3� te adviseren voor welke bijkomende opdrachten en taken een beroep kan worden gedaan op de externe dienst, ter aanvulling van het identificatiedocument bedoeld in artikel II.1-7.]1
----------
(1)<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-a92ed72b28cba4b0ef73b709 (context by lk-17c8c7b6-4eaa-4b58-ba9d-22a681fbafee)

```text
Art. II.3-56. [1 � 1. Het beleidsadvies is een dynamisch instrument om de werkgever die behoort tot groep C of D die in zijn interne dienst niet beschikt over een preventieadviseur die met vrucht de aanvullende vorming niveau I of II heeft be�indigd zoals bepaald in artikel II.1-21, bij te staan bij het ontwikkelen van een doeltreffend preventiebeleid op maat van de onderneming, onder meer door :
- het verstrekken van informatie;
- het voorstellen van 5 preventieprioriteiten voor de onderneming;
- het doen van aanbevelingen en het voorstellen van concrete en specifiek op de onderneming afgestemde preventiemaatregelen om de werkgever in staat te stellen deze preventieprioriteiten aan te pakken.
Het beleidsadvies draagt eveneens bij tot het optimaliseren van de samenwerking tussen de werkgever, zijn interne dienst en zijn externe dienst.
� 2. Het beleidsadvies is het resultaat van de actieve medewerking aan de risicoanalyse, dat wordt opgebouwd in verschillende fases en bestaat uit de volgende elementen :
1� naar aanleiding van het sluiten van de overeenkomst met de externe dienst: de informatie die verstrekt wordt bij de aansluiting zoals bedoeld in artikel II.3-52;
2� naar aanleiding van het verkennend bedrijfsbezoek en de periodieke bedrijfsbezoeken: het resultaat van deze bedrijfsbezoeken zoals bepaald in artikel II.3-54, � 3 en II.3-55, � 3;
3� In de periodes tussen de periodieke bedrijfsbezoeken wordt het beleidsadvies aangevuld met relevante informatie naar aanleiding van :
a) eventuele tussentijdse bezoeken aan de arbeidsplaatsen;
b) psychosociale interventies;
c) (ernstige) arbeidsongevallen;
d) vaststellingen op grond van het gezondheidstoezicht;
e) bijkomende vragen van de werkgever.
Het beleidsadvies wordt regelmatig, en minstens naar aanleiding van het periodiek bedrijfsbezoek, geactualiseerd. De externe dienst zorgt ervoor dat de historiek van de wijzigingen aan het beleidsadvies, de data van deze wijzigingen, evenals de naam van de preventieadviseur of van de persoon die hem bijstaat, en die de wijzigingen heeft aangebracht, zichtbaar zijn voor de werkgever.
� 3. Het beleidsadvies wordt besproken met de werkgever en met het comit�.]1
----------
(1)<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-a758e0e8c3700c5475258fab (cited by lk-17c8c7b6-4eaa-4b58-ba9d-22a681fbafee)

```text
Art. II.3-57. [1 Als de werkgever van externe dienst verandert, informeert de externe dienst hem over de documenten en informatie die door de externe dienst bewaard worden met betrekking tot het welzijnsbeleid bij deze werkgever, inzonderheid wat betreft beleidsadviezen, gezondheidsdossiers, enz. De externe dienst draagt deze documenten en informatie binnen 3 maanden na de verandering van externe dienst over aan de werkgever of aan de nieuwe externe dienst, om de continu�teit van de dienstverlening te verzekeren.]1
----------
(1)<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>
```

### wellbeing-at-work-code-2017 p-bc6e625e8ac31aff1e87b475 (context by lk-17c8c7b6-4eaa-4b58-ba9d-22a681fbafee)

```text
Art. II.3-58. [1 Alle documenten bedoeld in dit hoofdstuk worden ter beschikking gehouden van de met het toezicht belaste ambtenaren.]1
----------
(1)<Ingevoegd bij KB 2021-08-14/03, art. 7, 018; Inwerkingtreding : 01-01-2022>
TITEL 4. - VORMING EN BIJSCHOLING VAN DE PREVENTIEADVISEURS
HOOFDSTUK I. - Algemene bepalingen
```

### wellbeing-at-work-code-2017 p-1fb800e8c72f9baac137dbdb (cited by lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85)

```text
Art. II.4-24. De preventieadviseurs die een basiscursus hebben gevolgd bij een instelling die voorkomt op een door de Minister bekend te maken lijst van cursussen, worden geacht te hebben voldaan aan de vereiste van de basiskennis bedoeld in artikel II.1-20.
```

### wellbeing-at-work-code-2017 p-0a59be2706b22b1a9f4000bf (cited by lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85)

```text
Art. II.4-25. Om op de in artikel II.4-24 bedoelde lijst te kunnen worden opgenomen, moeten de instellingen die de basiscursus verstrekken met het oog op het verwerven van de basiskennis bedoeld in artikel II.1-20, aan de volgende voorwaarden voldoen :
1� de inhoud van de cursus moet beantwoorden aan de bepalingen van artikel II.1-20;
2� beschikken over en zich ertoe verbinden alleen een beroep te zullen doen op lesgevers die praktijkervaring hebben in de onderwezen materies;
3� zich ertoe verbinden dat de basiscursus minimum 40 uren bestrijkt;
4� over de gepaste middelen beschikken, inzonderheid leslokalen en lesmateriaal;
5� zich ertoe verbinden aan de cursisten die de cursus hebben gevolgd, een getuigschrift van deelname af te leveren.
```

### wellbeing-at-work-code-2017 p-a7524f4631431c65873cca95 (context by lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85)

```text
Art. II.4-26.[1 De aanvragen om opgenomen te worden op de lijst bedoeld in artikel II.4-24, worden ingediend bij de algemene directie HUA aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld.
Door het indienen van de aanvraag gaat de instelling de verbintenis aan om de voorwaarden bedoeld in artikel II.4-25 na te leven.]1
----------
(1)<KB 2024-05-12/20, art. 73, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-6eeb846ef69585f5ea01f601 (context by lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85)

```text
Art. II.4-23. De bepalingen van dit hoofdstuk hebben betrekking op de basiskennis die in toepassing van artikel II.1-20 wordt vereist van de preventieadviseurs.
```

### wellbeing-at-work-code-2017 p-9e08ee96816cd9481dbf4eb6 (context by lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85)

```text
Art. II.1-19.� 1. De werkgever duidt de preventieadviseurs of hun tijdelijke plaatsvervangers aan, vervangt hen of verwijdert hen uit hun functie, na voorafgaand akkoord van het Comit�.
Wanneer het de preventieadviseur betreft die belast is met de leiding van een interne dienst die uit verschillende afdelingen bestaat en de preventieadviseurs die hem bijstaan, is het voorafgaand akkoord van alle Comit�s vereist.
Wanneer het een preventieadviseur betreft die werkzaam is in een interne dienst die niet uit afdelingen bestaat, is het voorafgaand akkoord van het Comit� vereist.
Wanneer het de preventieadviseur betreft die werkzaam is in een afdeling, is het voorafgaand akkoord vereist van het Comit� dat bevoegd is voor de technische bedrijfseenheid waarvoor de afdeling werd opgericht.
� 2. In geval geen akkoord bereikt wordt binnen ��n of meerdere Comit�s, vraagt de werkgever het advies van de met het toezicht belaste ambtenaar.
Deze ambtenaar hoort de betrokken partijen en poogt de standpunten met elkaar te verzoenen.
Indien geen verzoening wordt bereikt, verstrekt de met het toezicht belaste ambtenaar een advies waarvan [2 bij aangetekende zending]2 kennis wordt gegeven aan de werkgever.
De werkgever stelt het Comit� in kennis van het advies van de met het toezicht belaste ambtenaar binnen een termijn van dertig dagen na de kennisgeving, vooraleer hij de beslissing neemt.
[2 ...]2
� 3. De bepalingen van � 1 en � 2 zijn, wat de aanduiding betreft, niet van toepassing op de diensthoofden voor veiligheid, gezondheid en verfraaiing van de werkplaatsen en hun adjuncten die volgens de bepalingen van artikel 833.2.1. ARAB aangeduid waren v��r 10 april 1998, evenmin als op de [1 arbeidsartsen]1 die volgens de bepalingen van artikel 112 ARAB aangeduid waren v��r 10 april 1998, en die de functie van preventieadviseur blijven uitoefenen en voor zover zij die functie in dezelfde onderneming, instelling of technische bedrijfseenheid blijven uitoefenen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2024-05-12/20, art. 52, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-bbbab405b511f40ee7eacd80 (cited by lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85)

```text
Art. II.1-20. De preventieadviseurs bezitten voldoende kennis van de wetgeving inzake het welzijn van de werknemers bij de uitvoering van hun werk van toepassing in de onderneming of instelling waarin zij hun opdracht vervullen, en hebben de nodige technische en wetenschappelijke kennis om de activiteiten bedoeld in hoofdstuk II van deze titel te kunnen vervullen.
Deze kennis heeft inzonderheid betrekking op :
1� de technieken in verband met de risicoanalyse;
2� de co�rdinatie van preventieactiviteiten :
- in de interne dienst;
- tussen de interne en externe dienst;
- met de werkgevers en werknemers van ondernemingen van buitenaf die in de eigen onderneming werkzaamheden uitvoeren;
3� de maatregelen in verband met de hygi�ne op de arbeidsplaatsen;
4� de organisatie van de eerste hulp bij werknemers die slachtoffer worden van een ongeval of die onwel worden en de maatregelen te nemen in geval van een ernstig en onmiddellijk gevaar;
5� de opdrachten van de preventieadviseurs bedoeld in titel 7 van dit boek;
6� de wijze van verslaggeving.
```

### wellbeing-at-work-code-2017 p-b8cf2aca6728d2519cc6788d (context by lk-7ac6be35-8ce9-4b48-b55b-437c061d9a85)

```text
Art. II.1-21. � 1. Bij de werkgevers van groep A en B dient een preventieadviseur met vrucht de aanvullende vorming bepaald in titel 4 van dit boek te hebben gevolgd.
Bij de werkgevers die behoren tot groep A moeten de preventieadviseurs die de opdrachten bedoeld in artikel II.1-4 vervullen het bewijs leveren dat zij met vrucht een erkende cursus van ten minste niveau II hebben be�indigd, en moet de preventieadviseur die de opdrachten bedoeld in artikel II.1-4 vervult en belast is met de leiding van de dienst het bewijs leveren dat hij met vrucht een erkende cursus van niveau I heeft be�indigd en ten minste twee jaar ervaring heeft als preventieadviseur in een interne dienst.
Bij de technische bedrijfseenheden die behoren tot groep A, moeten de preventieadviseurs die de opdrachten bedoeld in artikel II.1-4 vervullen het bewijs leveren dat zij met vrucht een erkende cursus van ten minste niveau II hebben be�indigd, en moet de preventieadviseur die de opdrachten bedoeld in artikel II.1-4 vervult en die belast is met de leiding van de afdeling het bewijs leveren dat hij met vrucht een erkende cursus van niveau I heeft be�indigd en ten minste twee jaar ervaring heeft als preventieadviseur in een interne dienst.
Bij de werkgevers die behoren tot groep B, moet de preventieadviseur die de opdrachten bedoeld in artikel II.1-4 vervult en die belast is met de leiding van de dienst het bewijs leveren dat hij met vrucht een erkende cursus van ten minste niveau II heeft be�indigd.
Bij de technische bedrijfseenheden die behoren tot groep B moet de preventieadviseur die de opdrachten bedoeld in artikel II.1-4 vervult en die belast is met de leiding van de afdeling het bewijs leveren dat hij met vrucht een erkende cursus van ten minste niveau II heeft be�indigd.
Personen die in het bezit zijn van een diploma, getuigschrift of andere titel waaruit blijkt dat zij de vereiste kwalificatie bezitten om in een lidstaat van de Europese Unie de functie van preventieadviseur te mogen uitoefenen, kunnen, naargelang van het niveau van deze kwalificatie, bij werkgevers van groep A of B, de functie van preventieadviseur uitoefenen, op voorwaarde dat zij kunnen aantonen dat zij bij een inrichter met vrucht de vakken van de multidisciplinaire basismodule en van de specialisatiemodule gevolgd hebben, die betrekking hebben op de juridische en sociale aspecten van deze functie in Belgi�.
� 2. In afwijking van � 1, volstaat het dat de preventieadviseur die de opdrachten bedoeld in artikel II.1-5 vervult, het bewijs levert dat hij beantwoordt aan de vereisten gesteld in artikel II.3-30, � 1, eerste lid, 2�, zelfs wanneer hij belast wordt met de leiding van de interne dienst of van een afdeling.
```

### wellbeing-at-work-code-2017 p-a54df528c1111d16f17dede2 (context by lk-14d182b3-c92d-45ad-b839-e1b1bdba664a)

```text
Art. II.4-3. � 1. De aanvullende vorming niveau I bestaat uit een multidisciplinaire basismodule en een specialisatiemodule niveau I.
De aanvullende vorming niveau II bestaat uit een multidisciplinaire basismodule en een specialisatiemodule niveau II.
� 2. De inhoud van de multidisciplinaire basismodule is bepaald in bijlage II.4-2.
De inhoud van de specialisatiemodule niveau I is bepaald in bijlage II.4-3.
De inhoud van de specialisatiemodule niveau II is bepaald in bijlage II.4-4.
Afdeling 2. - Toelatingsvoorwaarden
```

### wellbeing-at-work-code-2017 p-7f005dd1eaa9f075c3f7122f (cited by lk-14d182b3-c92d-45ad-b839-e1b1bdba664a)

```text
Art. II.4-4. � 1. Worden toegelaten tot de aanvullende vorming van niveau I de kandidaten die houder zijn van een bachelordiploma van een universiteit of van een bachelordiploma van hoger onderwijs op universitair niveau.
� 2. Worden toegelaten tot de aanvullende vorming van niveau II de kandidaten die houder zijn van een getuigschrift van hoger secundair onderwijs of hogere secundaire leergangen.
� 3. In afwijking van � 1, kunnen kandidaten die houder zijn van een getuigschrift van aanvullende vorming van niveau II en die bewijzen een nuttige praktische ervaring te bezitten van minstens vijf jaar in een interne of externe dienst, worden toegelaten tot de specialisatiemodule van niveau I om een aanvullende vorming van niveau I te verwerven.
De praktische ervaring bedoeld in het voorgaande lid geldt niet voor de kandidaten waarvan de werkgever overgaat van groep C of B naar groep A. De kandidaten moeten in dit geval niveau I verwerven binnen de vier jaar na de overgang.
� 4. In afwijking van � 2, kunnen kandidaten die de basiscursus bedoeld in artikel II.4-24 hebben gevolgd en die bewijzen een nuttige praktische ervaring te bezitten van minstens vijf jaar in een interne of externe dienst, worden toegelaten tot de vorming van niveau II.
Afdeling 3. - Organisatie van de aanvullende vorming
```

### wellbeing-at-work-code-2017 p-6aa183d06e5759b3f9b39a39 (context by lk-14d182b3-c92d-45ad-b839-e1b1bdba664a)

```text
Art. II.4-5. De multidisciplinaire basismodule en de specialisatiemodules niveau I en II worden georganiseerd door inrichters die beantwoorden aan de bepalingen van deze afdeling.
```

### wellbeing-at-work-code-2017 p-a395e37401a2ce947ff25af1 (context by lk-14d182b3-c92d-45ad-b839-e1b1bdba664a)

```text
Art. II.4-7. De cursusmodules moeten voldoende gericht zijn op de praktijk en doorweven zijn van de principes van de wet.
De cursisten moeten voldoende in contact komen met de sociale partners en andere actoren binnen het bedrijf.
```

### wellbeing-at-work-code-2017 p-3c63e3c5f622af9d8e2a68c0 (cited by lk-14d182b3-c92d-45ad-b839-e1b1bdba664a)

```text
Art. II.4-8. � 1. Het lesrooster van de multidisciplinaire basismodule beslaat ten minste 120 uren.
� 2. Het lesrooster van de specialisatiemodule van niveau I beslaat ten minste 280 uren.
Het lesrooster van de specialisatiemodule van niveau II beslaat ten minste 90 uren, gespreid over maximum ��n jaar.
```

### wellbeing-at-work-code-2017 p-a65a2654c29e2b921a89f6a1 (context by lk-14d182b3-c92d-45ad-b839-e1b1bdba664a)

```text
Art. II.4-9. � 1. De organisatie van de cursusmodules wordt overgelaten aan het vrij initiatief van de inrichters voor zover de bepalingen van dit hoofdstuk en de criteria van de bijlagen II.4-2, II.4-3 en II.4-4 worden nageleefd.
� 2. Een inrichter mag slechts cursussen aanvullende vorming organiseren die de multidisciplinaire basismodule en ��n of beide specialisatiemodules omvatten.
� 3. De organisatie en de omkadering van de aanvullende vorming van niveau I zijn van universitair niveau.
```

### wellbeing-at-work-code-2017 p-19251975ec089da0411d6fa6 (context by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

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

### wellbeing-at-work-code-2017 p-074154ba2b0e41c58a02261e (cited by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

```text
Art. II.5-1. Deze titel is van toepassing op de EDTC.
De in het eerste lid bedoelde technische controles hebben betrekking op onderzoeken en controles die in toepassing van de wettelijke en reglementaire bepalingen worden uitgevoerd met betrekking tot inzonderheid machines, installaties, arbeidsmiddelen en beschermingsmiddelen, met het oog op het vaststellen van hun conformiteit met de wetgeving en met het oog op het opsporen van gebreken die een invloed kunnen hebben op het welzijn van de werknemers bij de uitvoering van hun werk.
```

### wellbeing-at-work-code-2017 p-5d695206095e4b996595e80f (context by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

```text
Art. II.5-2.� 1. De EDTC's worden erkend overeenkomstig de bepalingen van deze titel.
� 2. Enkel de EDTC's erkend volgens de bepalingen van deze titel mogen de benaming "Externe dienst voor technische controles op de werkplaats, erkend door de [1 FOD Werkgelegenheid]1" dragen.
� 3. Enkel keuringsinstellingen geaccrediteerd volgens de norm NBN EN ISO/IEC 17020 "Algemene criteria voor het functioneren van verschillende soorten instellingen die keuringen uitvoeren" kunnen worden erkend als EDTC.
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
HOOFDSTUK II. - Erkenningsvoorwaarden
```

### wellbeing-at-work-code-2017 p-5ff3104d6d2f6932944fab0c (context by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

```text
Art. I.1-2. Onverminderd de bijzondere bepalingen van de codex die een specifiek toepassingsgebied vaststellen, is de codex over het welzijn op het werk van toepassing op de werkgevers en de werknemers en op de daarmee gelijkgestelde personen bedoeld in artikel 2, � 1 van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.
HOOFDSTUK III. - Definities
```

### wellbeing-at-work-code-2017 p-0701321eb9b851f63a8831d9 (cited by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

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

### wellbeing-at-work-code-2017 p-51455303ad40b1e13002c864 (context by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

```text
20� [2 AREI: het Algemeen Reglement op de elektrische installaties, goedgekeurd bij het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie;]2
21� het algemeen reglement ioniserende stralingen : het koninklijk besluit van 20 juli 2001 houdende algemeen reglement op de bescherming van de bevolking, van de werknemers en het leefmilieu tegen het gevaar van de ioniserende stralingen;
[2 22� de FOD Werkgelegenheid: de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]2
----------
(1)<KB 2024-05-12/20, art. 1, 029; Inwerkingtreding : 20-06-2024>
(2)<KB 2024-05-12/20, art. 2, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-52682db42f0d3c8b54006529 (cited by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

```text
Art. II.5-12. Indien een werkgever voor een controle een beroep doet op een EDTC en deze laatste de controle niet kan uitvoeren voor het ogenblik vastgesteld krachtens de wettelijke bepalingen, deelt de dienst dit mee aan de werkgever binnen een termijn van tien dagen die voorafgaat aan de laatste dag waarop de controle normaal had moeten worden uitgevoerd. De werkgever deelt dit feit onverwijld mee aan het Comit�.
```

### wellbeing-at-work-code-2017 p-4d27a86a043db8ab1f34df0e (cited by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e, lk-5259132f-2fe5-4381-9605-122d946cc741)

```text
Art. II.5-13. � 1. De EDTC moet de controles waarvoor hij erkend is zelf uitvoeren. Uitbesteding is slechts toegelaten in uitzonderlijke gevallen of voor het uitvoeren van deeltaken van controles die een bijzondere vaardigheid vereisen.
� 2. Bij de aanvraag tot erkenning deelt de EDTC uitdrukkelijk mee welke deeltaken van controles worden uitbesteed. De identiteit en de kwalificaties van de onderaannemers en de modaliteiten van de contracten van onderaanneming worden meegedeeld bij de aanvraag tot erkenning.
� 3. De EDTC brengt de werkgever op de hoogte van elke uitbesteding. De uitbesteding moet voor de werkgever aanvaardbaar zijn.
```

### wellbeing-at-work-code-2017 p-1f896527baf211fd80253e28 (context by lk-3744d36d-8034-47f3-b71a-3f8bcd95965e)

```text
Art. II.5-14. De EDTC's zijn ertoe gehouden de schriftelijke instructies na te leven die hun door de leidend ambtenaar HUA worden gegeven voor het uitvoeren van de keuringen waarvoor ze erkend zijn.
```

### wellbeing-at-work-code-2017 p-a532e54f307203f8c2ff7537 (context by lk-5259132f-2fe5-4381-9605-122d946cc741)

```text
Art. II.5-11. In elk verslag wordt duidelijk vermeld welke de conclusies van de controle zijn en welke maatregelen het bedrijf eventueel moet uitvoeren. Tevens wordt in het verslag vermeld voor welke datum de volgende controle moet plaatsvinden.
```

