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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 402baf6cb1618b4cbc48c44c93df2c6158e8b4ce"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 402baf6cb1618b4cbc48c44c93df2c6158e8b4ce"
 }
]
```

## lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e

- inputSha256: `9098be18c3be7084426020496b454335cc055175a613ca693c98f80a5a3f7bcf`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (context), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e","kind":"obligation","title":"Ghent general conditions for public-space occupations (not law), 2.4, first indent: as the works evolve, unforeseen adjustments may be needed; if the permit holder defaults, the mayor or a delegate may impose the required corrections to the signalling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen\nnoodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of\nzijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen."}],"actor":{"text":"The mayor of Ghent or a delegate; the rule concerns the holder of a Ghent public-space occupation permit who defaults.","evidenceIds":["e1"]},"action":{"text":"May impose the required corrections to the signalling when the holder of the permit defaults.","evidenceIds":["e1"]},"conditions":[{"text":"Unforeseen adjustments may be needed as the works evolve in time and space, and the holder of the permit defaults ('in gebreke blijft').","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","LR5 improvement 2026-12-24: split from lk-601ce02f-7a5f-4d15-965c-a604b69afb69, which a blind Opus final review (claude-w25-rev-b, package lp-aa0cf1501daa2e4e676f8913) found joined this power with the holder's cost liability (ATOMICITY, MAJOR). This record states the first two sentences of 2.4, first indent, only; the third sentence (costs of an ex officio intervention borne by the holder) is stated in lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3. Quotation re-checked against the archived text.","The text says 'kunnen ... opleggen' (may impose): a power, not a duty of the mayor. It does not state how the corrections are imposed or a term for carrying them out.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-601ce02f-7a5f-4d15-965c-a604b69afb69","evidenceIds":["e1"],"note":"Atomic successor: 2.4, first indent, first two sentences (mayor's power to impose signalling corrections)."}]}
```

## lk-1de6a659-0dad-43f1-853c-ab6890f0535a

- inputSha256: `e8a9f7f49eb07549b268321bb58c108696c2eeeb151f1c6126015edb28449ebf`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-6ed354665db872aa68bd3505 (context), ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (cited), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1de6a659-0dad-43f1-853c-ab6890f0535a","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 1, first paragraph: the annual authorisation may be used only for the own business activities of the company that holds it; a holder that uses subcontractors stays directly liable towards the City of Ghent for compliance with the regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de\nonderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op\nonderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de\nnaleving van dit reglement."}],"actor":{"text":"The company that holds the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Uses the authorisation only for its own business activities, and remains directly liable towards the City of Ghent for compliance with the regulation when it uses subcontractors.","evidenceIds":["e1"]},"conditions":[{"text":"The liability rule applies where the holder uses subcontractors.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The sticker rules of art. 5, § 6 are in lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221; its second sentence allows third parties to use the 'Jaartoelating' sticker only in the context of subcontracting on behalf of the holder, in accordance with art. 5, § 1.","LR5 improvement 2026-12-24: split from the compound record lk-f36d7316-5635-453d-9749-0356eb219ef4, which the final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-5ad7d3aabd2442c83216477c) found joined separately amendable rules of art. 5, §§ 1-2 with different triggers; this record states one of them from the archived text. The original keeps its text and history.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f36d7316-5635-453d-9749-0356eb219ef4","evidenceIds":["e1"],"note":"Atomic successor: own business use and liability for subcontractors (art. 5, § 1, first paragraph)."}]}
```

## lk-1fa09e80-8fa8-4619-801d-4812c6606b43

- inputSha256: `552af8e95c3bf8d6ba643352e1b8c84e59641f38a66df8ede1ef7751aca60e86`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-b0d7ccd56f66e0517b189624 (context), ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (cited), ghent-works-execution-police-regulation/p-f51b6c262851184bc1201a51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fa09e80-8fa8-4619-801d-4812c6606b43","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 11, § 2, third sentence: after the works are carried out, and at the latest on the permit's expiry date, the occupation of the public road must stop immediately","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"Na de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning\ndient de inname onmiddellijk op te houden."}],"actor":{"text":"Whoever occupies the public road in Ghent for works (the sentence is impersonal).","evidenceIds":["e1"]},"action":{"text":"Ends the occupation immediately after the works are carried out, and at the latest on the permit's expiry date.","evidenceIds":["e1"]},"timing":[{"text":"End: immediately after the works, and at the latest on the permit's expiry date.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from lk-d44ee91a-4d52-4852-b440-7f36c259b3b5, which a blind Opus final review (claude-w25-rev-b, package lp-aa0cf1501daa2e4e676f8913) found joined the start and end limits of art. 11, § 2 (ATOMICITY, MAJOR). This record states the third sentence of § 2 only; the start limit and the mayor's exception are stated in lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812. The text of § 2 states no exception for the end of the occupation. Quotation re-checked against the archived text.","§ 5 (notice to the city when the occupation ends wholly or partly; extension on a reasoned application before the expiry date) is stated in lk-0d1bff74-2050-47f8-9d9e-9bac03baa80c.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d44ee91a-4d52-4852-b440-7f36c259b3b5","evidenceIds":["e1"],"note":"Atomic successor: art. 11, § 2, third sentence (end of the occupation)."}]}
```

## lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812

- inputSha256: `d8e596ebc0de3010e40ee81442d03a3c977471006386d17ad2ab57167bc26050`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-b0d7ccd56f66e0517b189624 (context), ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (cited), ghent-works-execution-police-regulation/p-f51b6c262851184bc1201a51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812","kind":"prohibition","title":"Ghent police regulation on the execution of works, art. 11, § 2, first and second sentences: the public road may not be occupied earlier than one working day before the works begin; in duly justified circumstances the mayor may allow an exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor\nde aanvang van de werken."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"In behoorlijk verantwoorde omstandigheden kan de\nburgemeester hierop een uitzondering toestaan."}],"actor":{"text":"Whoever occupies the public road in Ghent for works (the sentence is impersonal); the mayor for the exception.","evidenceIds":["e1","e2"]},"action":{"text":"Does not occupy the public road earlier than one working day before the works begin.","evidenceIds":["e1"]},"exceptions":[{"text":"In duly justified circumstances the mayor may allow an exception to the one-working-day limit.","evidenceIds":["e2"]}],"timing":[{"text":"Start of the occupation: at the earliest one working day before the works begin.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from lk-d44ee91a-4d52-4852-b440-7f36c259b3b5, which a blind Opus final review (claude-w25-rev-b, package lp-aa0cf1501daa2e4e676f8913) found joined the start and end limits of art. 11, § 2 (ATOMICITY, MAJOR). This record states the first and second sentences of § 2 (start limit and the mayor's exception) only; the end of the occupation is stated in lk-1fa09e80-8fa8-4619-801d-4812c6606b43. Quotations re-checked against the archived text.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d44ee91a-4d52-4852-b440-7f36c259b3b5","evidenceIds":["e1"],"note":"Atomic successor: art. 11, § 2, first and second sentences (start limit and the mayor's exception)."}]}
```

## lk-a322feac-95d1-4081-8cbe-ca0721aef401

- inputSha256: `d3f81dcff23e661e0e42903e47d218166507f3af271dc149842845d819b4d375`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (context), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (cited), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (context), ghent-parking-annual-permit-regulation-2018/p-32bfbfff4557861f8d6d586f (context), ghent-parking-annual-permit-regulation-2018/p-e8a02fb793e424093205045d (cited), ghent-parking-annual-permit-regulation-2018/p-48d13cf751c2d0f982799bad (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a322feac-95d1-4081-8cbe-ca0721aef401","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 2: the annual authorisation may be used only to occupy parking places for delivering goods or services for construction works or removals by placing temporary E1 no-parking signs, and only if, per different job, traffic is not or minimally obstructed, the occupation lasts at most 5 consecutive calendar days, takes at most 20 m, implies no change to fixed or other signalling and is not used for parking vehicles; any occupation by a holder that does not meet these criteria must be applied for in time through the regular permit procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"§ 2. De jaartoelating mag enkel gebruikt worden voor de inname van parkeerplaatsen ten behoeve\nvan het leveren van goederen of diensten in het kader van bouwwerken of verhuizingen,\nmiddels het plaatsen van tijdelijke parkeerverbodsborden (type E1), voor zover de inname\nstrikt voldoet aan de volgende criteria:\na. Het verkeer wordt niet of minimaal belemmerd, en\nb. De inname duurt niet langer dan 5 opeenvolgende kalenderdagen, en\nc. De inname neemt in de lengte niet meer dan 20 meter in beslag, en\nd. De inname impliceert geen wijziging van de vaste of andere aanwezige signalisatie, en\ne. De inname wordt niet gebruikt voor het parkeren van voertuigen."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Deze criteria gelden per verschillende opdracht zoals gedefinieerd in artikel 3,§1. Het is\nderhalve niet toegestaan om op basis van de jaartoelating in het kader van eenzelfde opdracht\nparkeerplaatsen in te nemen voor langer dan 5 opeenvolgende kalenderdagen en/of voor meer\ndan 20 meter."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Elke inname door een houder van een jaartoelating die niet voldoet aan deze criteria, moet\ntijdig via de reguliere vergunningsprocedure aangevraagd worden."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Reguliere vergunningsprocedure: de procedure voor het bekomen van een voorafgaande\nschriftelijke vergunning zoals vereist door het politiereglement op de privatieve ingebruikneming\nvan de openbare weg van de Stad Gent."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1","e3"]},"action":{"text":"Uses the authorisation only for occupying parking places for delivering goods or services for construction works or removals, by placing temporary no-parking signs (type E1), where the occupation strictly meets the criteria.","evidenceIds":["e1"]},"conditions":[{"text":"Per different job (as defined in art. 3, § 1), cumulatively: traffic is not or minimally obstructed; the occupation lasts no longer than 5 consecutive calendar days; it is at most 20 m long; it implies no change to fixed or other signalling; it is not used for parking vehicles. Within one and the same job the authorisation may therefore not be used to occupy parking places for longer than 5 consecutive calendar days and/or for more than 20 m.","evidenceIds":["e1","e2"]},{"text":"Any occupation by a holder of an annual authorisation that does not meet these criteria must be applied for in time through the regular permit procedure, which art. 2 defines as the procedure for obtaining a prior written permit as required by the City of Ghent police regulation on private use of the public road.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"At most 5 consecutive calendar days and 20 metres per different job.","evidenceIds":["e1","e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The definition of 'different jobs' and the 20 m / 5-day scope of the authorisation (art. 3, § 1) are in lk-dd912544-4523-442d-9b18-113d7a7dc9ae. The prior written permit duty of the police regulation on private occupation of the public road (chapter 6, art. 1, § 1) is in lk-4a39188c-ed04-4655-b3e9-187007d8d19c; neither that regulation (as archived, last amended 20 December 2021) nor the parking regulation sets a term for applying 'tijdig' (in time), so how early to apply is unknown.","LR5 improvement 2026-12-24: split from the compound record lk-f36d7316-5635-453d-9749-0356eb219ef4, which the final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-5ad7d3aabd2442c83216477c) found joined separately amendable rules of art. 5, §§ 1-2 with different triggers; this record states one of them from the archived text. The original keeps its text and history. The regular-permit sentence is stated as a condition (the route for occupations outside the criteria), not as an exception.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f36d7316-5635-453d-9749-0356eb219ef4","evidenceIds":["e1"],"note":"Atomic successor: use criteria per job and the regular-permit route (art. 5, § 2)."}]}
```

## lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2

- inputSha256: `685b29b404013dcc81d5c358701933eed549fc52c18c60ebfc5f9a063e65c725`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-6ed354665db872aa68bd3505 (context), ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (cited), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 1, second paragraph: the annual authorisation, and the proof of notification under art. 5, § 3, must always be able to be shown on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van\nmelding overeenkomstig artikel 5,§3."}],"actor":{"text":"The text is passive and names no addressee; it concerns occupations made under an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Be able to show the annual authorisation and the proof of notification under art. 5, § 3 on site at all times.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The notification of each use through the City's digital portal, and the confirmation the holder receives (art. 5, § 3), are in lk-bea43a2e-7995-4986-a6cc-0c1c70d57702. Art. 5, § 1 does not say in what form the authorisation or the proof is shown.","For Flie: a work order could hold the authorisation reference and the notification confirmation entered by the office, if the company switches such a field on; nothing is added by default.","LR5 improvement 2026-12-24: split from the compound record lk-f36d7316-5635-453d-9749-0356eb219ef4, which the final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-5ad7d3aabd2442c83216477c) found joined separately amendable rules of art. 5, §§ 1-2 with different triggers; this record states one of them from the archived text. The original keeps its text and history.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f36d7316-5635-453d-9749-0356eb219ef4","evidenceIds":["e1"],"note":"Atomic successor: on-site showing of the authorisation and the notification proof (art. 5, § 1, second paragraph)."}]}
```

## lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3

- inputSha256: `ce52ee9e28a0d5abeed65194a6a9b66620d5dcdd2baa37dad05659e47d853224`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (context), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3","kind":"financial","title":"Ghent general conditions for public-space occupations (not law), 2.4, first indent: if the city intervenes ex officio because the permit holder defaults, all costs that follow from it are borne by the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"Indien het\ngemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,\nzijn alle daaruit voortvloeiende kosten ten laste van deze laatste;"}],"actor":{"text":"The holder of a Ghent public-space occupation permit ('de houder van de toelating', 'deze laatste').","evidenceIds":["e1"]},"action":{"text":"Bears all costs that follow from an ex officio intervention of the city administration made because the holder defaults.","evidenceIds":["e1"]},"conditions":[{"text":"The city administration ('gemeentebestuur') intervenes ex officio because the holder of the permit defaults ('in gebreke blijft').","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","LR5 improvement 2026-12-24: split from lk-601ce02f-7a5f-4d15-965c-a604b69afb69, which a blind Opus final review (claude-w25-rev-b, package lp-aa0cf1501daa2e4e676f8913) found joined the mayor's power to impose signalling corrections with this cost liability (ATOMICITY, MAJOR). This record states the third sentence of 2.4, first indent, only; the mayor's power to impose signalling corrections is stated in lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e. Quotation re-checked against the archived text.","The sentence stands in 2.4 ('Wijzigende omstandigheden van de werken') after the signalling sentence and itself names no subject matter for the intervention; whether it reaches defaults outside 2.4 is not stated. 2.7 separately provides removal or placement of signalling ex officio 'op kosten en risico van de overtreder'. The text sets no amount and no procedure for recovering the costs.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-601ce02f-7a5f-4d15-965c-a604b69afb69","evidenceIds":["e1"],"note":"Atomic successor: 2.4, first indent, third sentence (costs of an ex officio intervention borne by the holder)."}]}
```

## lk-db0f7221-43a8-4274-a64d-af8a5f5af37f

- inputSha256: `a60daa9d4e64d09af685d538e74f56c29733293620960abb6505586e2cb4613b`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (cited), ghent-public-domain-works-tax-2026/p-4d5a9580fdd441b95fc96f25 (cited), ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (context), flemish-housing-codex-decree-2020-07-17/p-aa5c6e125742df4b1a68103a (context), flemish-housing-codex-decree-2020-07-17/p-c6b3de1aea68a81ae666bc24 (cited), flemish-housing-codex-decree-2020-07-17/p-8add31f4fbbfb38d57eba10e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db0f7221-43a8-4274-a64d-af8a5f5af37f","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6, second paragraph (version from 1 February 2026): occupations by members of Groep Gent, by recognised worship institutions whose deficits the city must cover under the decree on recognised worship, and in the context of a social housing project (as defined in art. 2 by reference to art. 1.3, § 1, 70° of the Vlaamse Codex Wonen) are exempt from the tax, pro rata to gross floor area for a mixed building project, for the first three assessment years in which the site runs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor de innames:\na. door leden van Groep Gent\nb. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform\nhet Decreet betreffende de materiële organisatie en werking van de erkende erediensten,\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nDeze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4d5a9580fdd441b95fc96f25","quote":"Sociaal woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet\nom te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te\nverbeteren, zoals bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-60272f386187ece97cbba5d6","quote":"Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de\ntoepassing van dit belastingreglement.\nElke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement."},{"id":"e6","sourceId":"flemish-housing-codex-decree-2020-07-17","passageId":"p-c6b3de1aea68a81ae666bc24","versionId":"1544698","versionStart":"2026-09-08","quote":"70° woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet om te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te verbeteren.\nEen woonproject is sociaal wanneer het de realisatie van sociale huurwoningen, sociale koopwoningen of sociale kavels, met inbegrip van de eventuele gemeenschappelijke voorzieningen en bescheiden huurwoningen betreft.\nEen sociaal woonproject is gemengd wanneer aan minstens één van de volgende voorwaarden is voldaan:"}],"actor":{"text":"Members of Groep Gent, recognised worship institutions whose deficits the City of Ghent must cover, and taxpayers whose occupation takes place in the context of a social housing project (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the tax for those occupations.","evidenceIds":["e1"]},"conditions":[{"text":"For a mixed building project ('gemengd bouwproject') the exemption applies pro rata to the gross floor area. In the archived copy this sentence is indented under item c (social housing project) and is read as qualifying that exemption; the text does not say so expressly, and 'gemengd bouwproject' is not defined in the regulation. The Codex provision referred to in art. 2 sets its own conditions for when a social housing project is 'gemengd' (mixed); whether that notion bears on the regulation's different term is not settled by the text.","evidenceIds":["e2","e6"]},{"text":"'Sociaal woonproject' (art. 2): a social housing project or another housing project set up to house families or single persons or to improve their housing situation, as referred to in art. 1.3, § 1, 70° of the Vlaamse Codex Wonen. That Codex provision gives these words as its definition of 'woonproject' and then says that a housing project is social when it concerns the realisation of social rental dwellings, social purchase dwellings or social plots, including any common facilities and modest rental dwellings. Whether exemption (c) covers only social housing projects in that Codex sense or every housing project within the words copied into art. 2 is not settled by the regulation's text: UNKNOWN, the company decides with its own adviser.","evidenceIds":["e3","e6"]},{"text":"Scope (art. 1): the regulation excludes from its application every occupation in connection with works in or on the public domain itself and every occupation on the waterways.","evidenceIds":["e5"]}],"timing":[{"text":"These exemptions are limited to the first three assessment years in which the site runs.","evidenceIds":["e2"]},{"text":"Art. 6 is marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-93cf6fce-dd0b-434a-b3f2-215023fbc526, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the Groep Gent, recognised worship and social housing exemption of the second paragraph of art. 6, with its three-year limit only. Quotations re-checked against the archived text. The art. 2 definition of 'sociaal woonproject' was added (MINOR finding).","LR5 improvement 2026-12-24: added the art. 1 scope exclusions (occupations for works in or on the public domain itself, occupations on the waterways) as a condition with evidence from art. 1 (SCOPE, MINOR, final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-faff0ee2b335db8a1884c4a0).","LR5 improvement 2026-12-24: added evidence from the archived Vlaamse Codex Wonen, art. 1.3, § 1, 70°, flagged as UNKNOWN whether exemption (c) is limited to social housing projects in the Codex sense, and removed the statement that the Codex is not archived (CONDITIONS, MAJOR, final review claude-w25-rev-b); the pro rata sentence is now tied to item c as the layout shows, without stating it as settled, and the Codex notion of a mixed social housing project is mentioned without being applied (LOGIC, MINOR, final review claude-w25-rev-a).","Art. 6(c) refers to 'Artikel 2.§ 5', but art. 2 is an unnumbered list of definitions; the reference is read as the art. 2 definition of 'sociaal woonproject'. The decree on recognised worship is not archived and was not read; who belongs to 'Groep Gent' is not defined in the copy. The Vlaamse Codex Wonen is archived (`flemish-housing-codex-decree-2020-07-17`) only with the version of art. 1.3 from 8 September 2026 (version 1544698); the versions in force when the regulation was adopted and earlier in 2026 were not read.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","evidenceIds":["e1"],"note":"Atomic successor: art. 6, second paragraph (Groep Gent, worship and social housing exemption)."}]}
```

## lk-db736c56-3905-4760-ae71-413eda225edd

- inputSha256: `c2f3d72e2b34f78565b20400762e7e6bd54deb23a0f9b359eabca8661fd7f78e`
- dependencyDigests: `{}`
- passages: flemish-sewage-plant-discharge-decree-2014/p-53f2b9264b03920873ed8ea5 (context), flemish-sewage-plant-discharge-decree-2014/p-eafafcd57f1d64287f5463ef (cited), flemish-sewage-plant-discharge-decree-2014/p-bd6e5be734238273df198db7 (context), flemish-sewage-plant-discharge-decree-2014/p-022a43be5b3b959dfcef0457 (context), flemish-sewage-plant-discharge-decree-2014/p-8c09f0add4ebabaaf3d0438d (cited), flemish-sewage-plant-discharge-decree-2014/p-aade5b0955b018c8a23af991 (context), flemish-sewage-plant-discharge-decree-2014/p-200fc8e16e24fda813b5f2de (cited), flemish-sewage-plant-discharge-decree-2014/p-15128e1911ae8518f0c7f65f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db736c56-3905-4760-ae71-413eda225edd","kind":"obligation","title":"Flemish Government decree of 21 February 2014 on discharging industrial waste water onto a public sewage treatment plant, art. 10, third paragraph (Codex version from 19 April 2014): a sanitation contract under chapter 3 of the decree (permanent discharge, temporary discharge or dewatering) is void by law if the discharge is started without a valid timetable; the termination fee remains due in any case","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd."},{"id":"e2","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-eafafcd57f1d64287f5463ef","versionId":"1237948","versionStart":"2014-04-19","quote":"Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld."},{"id":"e3","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-8c09f0add4ebabaaf3d0438d","versionId":"1237945","versionStart":"2014-04-19","quote":"Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke investeringsmaatregelen vereist, worden de specifieke investeringskosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:"},{"id":"e4","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-8c09f0add4ebabaaf3d0438d","versionId":"1237945","versionStart":"2014-04-19","quote":"5° de verbrekingsvergoeding ingeval van vroegtijdige stopzetting van de overeenkomst."},{"id":"e5","sourceId":"flemish-sewage-plant-discharge-decree-2014","passageId":"p-200fc8e16e24fda813b5f2de","versionId":"1237973","versionStart":"2014-04-19","quote":"Behalve in geval van tegenstrijdige wettelijke bepalingen blijven de saneringscontracten die gesloten zijn ter uitvoering van het besluit, vermeld in het eerste lid, geldig."}],"actor":{"text":"The operator ('exploitant') of a discharge under a sanitation contract with nv Aquafin concluded under chapter 3 of the decree, that is for a permanent discharge, a temporary discharge or a discharge resulting from dewatering ('bronbemaling'); emergency-discharge contracts (chapter 4) are not covered.","evidenceIds":["e1"]},"action":{"text":"If the discharge is started without a valid timetable, the sanitation contract is void by law; the termination fee remains due in any case.","evidenceIds":["e1"]},"conditions":[{"text":"The timetable is drawn up before the discharge in consultation between Aquafin and the operator (art. 10, second paragraph; see lk-bcdef1f4-9507-45c8-9cf6-cedfb3dea4a6).","evidenceIds":["e2"]}],"limitations":["Source: flemish-sewage-plant-discharge-decree-2014 (Codex Vlaanderen WetgevingDocument 1023994, the Flemish Government decree of 21 February 2014), archived from Codex on 9 December 2026; Codex shows arts. 6, 10, 23, 25 and 29 in versions from 19 April 2014 and arts. 1, 9 and 22 in versions from 1 January 2019, all without an end date. A consolidation is not the Official Gazette: the Gazette texts were not read.","The termination fee is identified only by art. 7, 5° (p-8c09f0add4ebabaaf3d0438d, e3 and e4), a separate contract-content rule given here as context: it requires the sanitation contract, where processing the operator's waste water requires specific investment measures, to describe at least the termination fee ('verbrekingsvergoeding') in case of early termination of the agreement; the fee is therefore set in the contract, not in the decree. Which fee is meant by art. 10, third paragraph, for a contract without specific investment measures is not stated in the articles read and stays unknown. What makes a timetable 'valid' beyond art. 10, first and second paragraphs, is not stated.","Art. 10 stands in chapter 3 of the decree, headed 'Saneringscontracten voor permanente lozingen, tijdelijke lozingen en bronbemalingen' (arts. 5 to 12 in the table of contents of the archived Codex consolidation). Sanitation contracts for emergency discharges ('noodlozingen') are dealt with in chapter 4, headed 'Saneringscontracten voor noodlozingen' (arts. 13 to 21): art. 18 provides a separate type contract for emergency discharges (p-6e12565affd7b1d05a268dc0) and art. 14 allows such a contract to be concluded up to ninety days after the end of the emergency discharge (p-9ae8d9c6bae4f9e1e1ec266f), both in versions from 19 April 2014 without an end date. This record therefore does not cover emergency-discharge contracts.","Art. 35, second paragraph (e5), keeps sanitation contracts concluded under the repealed Flemish Government decree of 21 October 2005 valid, except in case of conflicting legal provisions; whether art. 10, third paragraph, applies to such earlier contracts is not stated in the articles read and stays unknown.","The other rules of the original record lk-4d4b032b-5974-42d5-acf8-3308a46ce843 are held in its successors lk-24398a0f-d212-4645-adcd-7583cb2141a2, lk-61bd4112-aed0-4a5e-af71-b7db78fadd6b, lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c, lk-db736c56-3905-4760-ae71-413eda225edd, lk-da7b3cbb-2023-4bc5-88d6-5b84b8b17869 (contract scope, application, timetable and 48-hour report, nullity, 28-day signature); lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c is itself split into lk-bcdef1f4-9507-45c8-9cf6-cedfb3dea4a6 (timetable content and its drawing up before the discharge) and lk-5eeea191-519c-437c-8d76-832016aeb6f5 (48-hour report of the actual dates for dewatering). The VLAREM II art. 5.53.6.1.3, § 5, consent rule for more than 10 m³ per hour and the sub-rubric 53.2 classification are recorded in lk-a1f28b26-9ed2-44e4-aa0c-e5e4a9fad2fd and lk-5875fe4f-d972-44ae-8b6a-f33198eb3a8d (see also lk-c6609597-61d5-4679-a3d0-26f2ce7bc3ac) and are not repeated here.","Who is the 'exploitant' of site dewatering (the contractor, the developer or the client) is not settled by the passages; which dewatering discharges need a sanitation contract is for the company to confirm with Aquafin.","LR5 improvement 2026-12-23: split from lk-4d4b032b-5974-42d5-acf8-3308a46ce843, which the blind Opus reviews claude-w25-rev-a and claude-w25-rev-b of packages lp-e650922b9c3e07e9c7ce253c, lp-5bfde4cae4baa1a4d9535071 and lp-6a98f951f92a63f3366e6dcf (23 December 2026) found joined separately amendable rules of four instruments; this record holds the nullity without a valid timetable (art. 10, third paragraph).","LR5 improvement 2026-12-24: after the blind Opus INITIAL_REVIEW claude-w25-rev-b of package lp-209c899219fc96b02a949969 (finding f1), added art. 7, 5°, on the termination fee, limited to contracts with specific investment measures as art. 7 states; the timetable cross-reference now points to lk-bcdef1f4-9507-45c8-9cf6-cedfb3dea4a6, successor of the split lk-e5e86b49-5175-4f50-ac65-3cb3c5dac59c.","LR5 improvement 2026-12-24: after the Opus FINAL_REVIEW results claude-w25-rev-a and claude-w25-rev-b of package lp-28058b6729f12ff281f7a5ca (finding f1, SCOPE; finding f2, ATOMICITY), limited the title and actor to chapter 3 contracts (permanent discharge, temporary discharge, dewatering), recorded that emergency-discharge contracts of chapter 4 (arts. 14 and 18) are not covered, and moved the art. 7, 5°, termination-fee content rule out of the action into the limitations; after the Opus FINAL_REVIEW claude-20261224-lr7-dates-66 of package lp-9aed477df02bdee323fd6edb (finding f1), added the art. 35, second paragraph, transitional rule (e5).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4d4b032b-5974-42d5-acf8-3308a46ce843","evidenceIds":["e1"],"note":"Atomic successor (art. 10, third paragraph) of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-19","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 10, Art. 7 and Art. 35, the latest version start among the quoted passages. An earlier version may have applied before this date. Art. 35, second paragraph (e5), keeps sanitation contracts concluded under the repealed decree of 21 October 2005 valid except in case of conflicting legal provisions."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e70f8c51-92f3-4755-88a1-2699ab3b27af

- inputSha256: `920bb4413f9b3b5a5cdeda1c6923a643b5da522d0eae3e2f9fb94f8a7d20bd71`
- dependencyDigests: `{}`
- passages: flemish-soil-decree-2006/p-12efa0a57e1be1d0aa94dcab (context), flemish-soil-decree-2006/p-a4e58a1ec9e4c885bd802b7e (cited), flemish-soil-decree-2006/p-83d5f8b683a96fb93e7be36d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e70f8c51-92f3-4755-88a1-2699ab3b27af","kind":"obligation","title":"OVAM remediation corrective proposal or new project","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-soil-decree-2006","passageId":"p-a4e58a1ec9e4c885bd802b7e","versionId":"1083043","versionStart":"2008-06-01","quote":"Als de OVAM tijdens de uitvoering van de bodemsaneringswerken op basis van eigen bevindingen of op basis van een verslag van de bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, van oordeel is dat de maatregelen ter behandeling van de bodemverontreiniging, vermeld in het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject, niet of in onvoldoende mate leiden tot de resultaten vastgelegd in het conformiteitsattest, kan ze de verplichting opleggen om binnen een welbepaalde termijn een voorstel tot kleine of grote wijziging of aanvulling van het conformverklaard bodemsaneringsproject of conformverklaard beperkt bodemsaneringsproject op te stellen en bij de OVAM in te dienen."},{"id":"e2","sourceId":"flemish-soil-decree-2006","passageId":"p-a4e58a1ec9e4c885bd802b7e","versionId":"1083043","versionStart":"2008-06-01","quote":"In voorkomend geval kan de OVAM de verplichting opleggen om binnen een welbepaalde termijn een nieuw bodemsaneringsproject of nieuw beperkt bodemsaneringsproject op te stellen en aan de OVAM te bezorgen."}],"actor":{"text":"OVAM. Art. 64 does not name the person on whom OVAM imposes the duty (unknown).","evidenceIds":["e1","e2"]},"action":{"text":"OVAM may impose the duty to draw up and submit to OVAM, within a set term, a proposal for a small or large change or supplement of the conformity-declared soil remediation project or conformity-declared limited soil remediation project (e1); where appropriate, OVAM may impose the duty to draw up and deliver to OVAM, within a set term, a new soil remediation project or new limited soil remediation project (e2). Both are discretionary powers of OVAM ('kan').","evidenceIds":["e1","e2"]},"conditions":[{"text":"During the execution of the soil remediation works.","evidenceIds":["e1"]},{"text":"OVAM bases its judgment on its own findings or on a report of the soil remediation expert under whose direction the works are carried out.","evidenceIds":["e1"]},{"text":"OVAM judges that the measures for treating the soil contamination in the conformity-declared (limited) soil remediation project do not, or not sufficiently, lead to the results laid down in the conformity certificate.","evidenceIds":["e1"]}],"timing":[{"text":"Within a specific term that OVAM sets when it imposes the duty; the decree sets no length.","evidenceIds":["e1","e2"]}],"limitations":["Draft reading of archived Article 64. (Codex version 1083043; publisher start 2008-06-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","LR5 improvement 2026-12-24: the action now states a duty to draw up and submit a proposal (not to carry out changes) and includes the limited-project variants; the actor is OVAM only, because art. 64 does not name the addressee of the imposed duty (art. 63 speaks of the 'opdrachtgever' of the project or works, context only, not stated here as the addressee); the art. 64 trigger is moved into conditions and the OVAM-set term into timing. Kind 'obligation' is kept because the rule concerns an obligation OVAM imposes; OVAM's power itself is discretionary.","LR5 improvement 2026-12-24: art. 65 (Codex version 1083044, from 2008-06-01, end date to be determined by the Flemish Government) lets all interested parties appeal OVAM's decisions under arts. 63 and 64 to the Flemish Government under arts. 153 to 155; that appeal is a separate rule not covered here. The archived future version 1429122 of art. 65 reads only '...' and its start date is to be determined by the Flemish Government; its effect is unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 64, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (context by lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e, lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (cited by lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e, lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context by lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e, lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

### ghent-parking-annual-permit-regulation-2018 p-6ed354665db872aa68bd3505 (context by lk-1de6a659-0dad-43f1-853c-ab6890f0535a, lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2)

```text
Artikel 5. Gebruiksvoorwaarden
```

### ghent-parking-annual-permit-regulation-2018 p-a301c20102e6ea7068ee8858 (cited by lk-1de6a659-0dad-43f1-853c-ab6890f0535a, lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2)

```text
§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de
onderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op
onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de
naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van
melding overeenkomstig artikel 5,§3.
```

### ghent-parking-annual-permit-regulation-2018 p-c63309678f8ba7539302fb9f (cited by lk-1de6a659-0dad-43f1-853c-ab6890f0535a, lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2)

```text
§ 2. De jaartoelating mag enkel gebruikt worden voor de inname van parkeerplaatsen ten behoeve
van het leveren van goederen of diensten in het kader van bouwwerken of verhuizingen,
middels het plaatsen van tijdelijke parkeerverbodsborden (type E1), voor zover de inname
strikt voldoet aan de volgende criteria:
a. Het verkeer wordt niet of minimaal belemmerd, en
b. De inname duurt niet langer dan 5 opeenvolgende kalenderdagen, en
c. De inname neemt in de lengte niet meer dan 20 meter in beslag, en
d. De inname impliceert geen wijziging van de vaste of andere aanwezige signalisatie, en
e. De inname wordt niet gebruikt voor het parkeren van voertuigen.
Deze criteria gelden per verschillende opdracht zoals gedefinieerd in artikel 3,§1. Het is
derhalve niet toegestaan om op basis van de jaartoelating in het kader van eenzelfde opdracht
parkeerplaatsen in te nemen voor langer dan 5 opeenvolgende kalenderdagen en/of voor meer
dan 20 meter.
Elke inname door een houder van een jaartoelating die niet voldoet aan deze criteria, moet
tijdig via de reguliere vergunningsprocedure aangevraagd worden.
```

### ghent-works-execution-police-regulation p-b0d7ccd56f66e0517b189624 (context by lk-1fa09e80-8fa8-4619-801d-4812c6606b43, lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812)

```text
§1.De privatieve ingebruikneming van de openbare weg voor het uitvoeren
van werken mag op geen enkele manier dienen als parkeerruimte voor
personenvoertuigen.
```

### ghent-works-execution-police-regulation p-dec8d94ab1a7880a1ef0ed76 (cited by lk-1fa09e80-8fa8-4619-801d-4812c6606b43, lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812)

```text
§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor
de aanvang van de werken. In behoorlijk verantwoorde omstandigheden kan de
burgemeester hierop een uitzondering toestaan.
Na de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning
dient de inname onmiddellijk op te houden.
```

### ghent-works-execution-police-regulation p-f51b6c262851184bc1201a51 (context by lk-1fa09e80-8fa8-4619-801d-4812c6606b43, lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812)

```text
§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer
aanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden
aangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor
rolstoelgebruikers. In uitzonderlijke gevallen kan de burgemeester afwijkingen
toestaan.
```

### ghent-parking-annual-permit-regulation-2018 p-bed2f363944e846b4ecfbc8a (context by lk-a322feac-95d1-4081-8cbe-ca0721aef401)

```text
§ 3. Elk gebruik van de jaartoelating moet ten laatste 4 werkdagen voor de gewenste aanvang
gemeld worden via het digitaal portaal op de website van de Stad Gent. De houder van de
jaartoelating ontvangt een bevestiging van de melding.
Indien de houder van de jaartoelating voormelde termijn om welke reden dan ook niet kan
naleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van
de bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem
met het digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst.
Via het digitaal portaal kan de houder van de jaartoelating nagaan of de geplande inname al
dan niet conflicteert met andere innames. De jaartoelating verleent als zodanig geen prioriteit
ten opzichte van andere innames van publieke ruimte.
```

### ghent-parking-annual-permit-regulation-2018 p-32bfbfff4557861f8d6d586f (context by lk-a322feac-95d1-4081-8cbe-ca0721aef401)

```text
Artikel 1. Doel
Dit reglement bepaalt de aanvraagprocedure en de gebruiksvoorwaarden voor een jaartoelating om
tijdelijk parkeerplaatsen in te nemen, in afwijking van de reguliere vergunningsprocedure.
Deze jaartoelating is bedoeld voor ondernemingen die op het grondgebied van de Stad Gent op
regelmatige basis goederen of diensten leveren in het kader van bouwwerken of verhuizingen (bvb.
plaatsen van bouwcontainers of verhuisliften).
```

### ghent-parking-annual-permit-regulation-2018 p-e8a02fb793e424093205045d (cited by lk-a322feac-95d1-4081-8cbe-ca0721aef401)

```text
Artikel 2. Definities
In dit reglement hebben de onderstaande termen de ernaast vermelde betekenis.
Inname van parkeerplaatsen: privatief gebruik van een deel van de openbare weg waar eenieder
volgens de verkeersreglementering voertuigen mag parkeren (niet-voorbehouden parkeerplaatsen).
Verkeersreglementering: alle verkeersregels die wettelijk zijn vastgesteld, met inbegrip van de
aanvullende verkeersreglementen van de Stad Gent.
Reguliere vergunningsprocedure: de procedure voor het bekomen van een voorafgaande
schriftelijke vergunning zoals vereist door het politiereglement op de privatieve ingebruikneming
van de openbare weg van de Stad Gent.
Parkeerverbodsbord: verkeersbord van het type E1 (parkeerverbod), met een blauw onderbord dat
aanduidt tijdens welke periode het verbod geldt.
Bouwwerken: alle activiteiten verbonden aan het bouwen of verbouwen van een gebouw.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 1 van 6
Verhuizingen: alle activiteiten verbonden aan het verhuizen van goederen tussen verschillende
adressen, met uitzondering van de belevering van bedrijven en handelszaken.
Groep Gent: het geheel van publiekrechtelijke organisaties die specifiek actief zijn op het
grondgebied van de Stad Gent en waarvan de doelstellingen en activiteiten volledig of voor een
significant deel voortvloeien uit het Strategisch Meerjarenplan zoals goedgekeurd door de
democratisch verkozen organen van de Stad.
```

### ghent-parking-annual-permit-regulation-2018 p-48d13cf751c2d0f982799bad (context by lk-a322feac-95d1-4081-8cbe-ca0721aef401)

```text
Artikel 3. Doelgroep en toepassingsgebied
```

### ghent-public-domain-works-tax-2026 p-bffe24dce684bc21b33769d5 (context by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Artikel 5. Belastingplichtige
De belastingplichtige is de bouwheer van de uit te voeren werken. De aanvrager van de
vergunning tot inname van het openbaar domein of andere toelating, die zichzelf als bouwheer
aanduidt, wordt onweerlegbaar als belastingplichtige aangeduid.
Als de bouwheer niet gekend is, is de belastingplichtige de zakelijk gerechtigde van het
onroerend goed waaraan de werken worden uitgevoerd.
Als de zakelijk gerechtigde een vruchtgebruiker is en de werken ten laste vallen van de naakte
eigenaar, is de belastingplichtige de naakte eigenaar.
Allen zijn hoofdelijk aansprakelijk tot het betalen van de belasting.
```

### ghent-public-domain-works-tax-2026 p-78d7b7494c6d3380331c8693 (cited by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]
Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de
eerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de
vergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld. De werf
die start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog
een vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,
moet de laatste inname reeds 3 maanden beëindigd zijn.
Er is een vrijstelling van de belasting voor de innames:
a. door leden van Groep Gent
b. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform
het Decreet betreffende de materiële organisatie en werking van de erkende erediensten,
c. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5.
Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van
toepassing in verhouding tot de bruto vloeroppervlakte.
Deze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt.
Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een
samenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,
voor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de
Stad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of
investeringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere
```

### ghent-public-domain-works-tax-2026 p-187f29a3b8ad3a108e64514a (context by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (cited by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Artikel 1. Belastbaar feit
De Stad Gent heft voor de aanslagjaren 2026 tot en met 2031 een belasting op de inname van het
openbaar domein voor het uitvoeren van werken.
Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de
toepassing van dit belastingreglement.
Elke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement.
Het heffen van deze belasting houdt geen toelating in om het openbaar domein in gebruik te
nemen.
```

### ghent-public-domain-works-tax-2026 p-4d5a9580fdd441b95fc96f25 (cited by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Artikel 2. Definities
Inname van het openbaar domein voor het uitvoeren van werken en hierna ook omschreven
als “inname” of “werf”: elke inname van het openbaar domein voor de uitvoering van werken
waarvoor een vergunning of andere toelating van de Stad Gent vereist is. Hiermee wordt onder
meer bedoeld steigers, werfinrichtingen, bouwkranen, bouwliften, dakliften, hoogtewerkers,
werfafsluitingen, werfketen, werftoiletten, stroomgroepen, opslag van materieel of materiaal,
gevelschoring, big-bags, puincontainers, betonmolens, betonbakken, silo’s en de tijdelijke
parkeerverbodsborden die ten behoeve van de werf geplaatst worden.
Ook containers die op het openbaar domein geplaatst zijn om activiteiten voort te zetten die
door (ver)bouwwerken of andere werken niet meer op hun oorspronkelijke locatie kunnen
doorgaan, worden als een werf beschouwd.
Doorstromingshinder: hinder voor de normale doorstroming van het verkeer, veroorzaakt door
de werf, in de vorm van een omleiding voor één of meedere verkeersmodi.
Bevoegde administratie: de dienst die de vergunning voor de inname van het openbaar
domein heeft afgeleverd.
Openbaar domein: het geheel van het openbaar domein en de openbare wegen, ongeacht het
eigendomsstatuut van die laatste.
Sociaal woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet
om te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te
verbeteren, zoals bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen.
```

### ghent-public-domain-works-tax-2026 p-4af6eb5cdb8ee82af408bb3c (context by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
```

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (context by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Belasting op de inname van het
openbaar domein voor het
uitvoeren van werken
OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027
Goedgekeurd in de gemeenteraad van 17 december 2025
Gewijzigd door de gemeenteraad van 27 januari 2026
Bekendgemaakt op 18 december 2025, 29 januari 2026
Geldig van 1 februari 2026 tot en met 31 december 2026
```

### flemish-housing-codex-decree-2020-07-17 p-aa5c6e125742df4b1a68103a (context by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
59° vervangingsbouw: een gebouw of woning volledig afbreken en op hetzelfde perceel een of meer nieuwe woningen oprichten;
59°/1 verwerkingsverantwoordelijke: de persoon, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming;
60° Vlaamse besturen:
a) de Vlaamse ministeries, agentschappen en openbare instellingen;
b) de Vlaamse provincies, gemeenten en districten;
c) de Vlaamse gemeentelijke en provinciale extern verzelfstandigde agentschappen;
d) de Vlaamse verenigingen van provincies en gemeenten, vermeld in de wet van 22 december 1986 betreffende de intercommunales, en de samenwerkingsvormen, vermeld in het decreet van 6 juli 2001 houdende de intergemeentelijke samenwerking;
e) de Vlaamse openbare centra voor maatschappelijk welzijn en de verenigingen, vermeld in hoofdstuk 12 van de organieke wet van 8 juli 1976 betreffende de Openbare Centra voor Maatschappelijk Welzijn;
f) de polders, vermeld in de wet van 3 juni 1957 betreffende de polders, en de wateringen, vermeld in de wet van 5 juli 1956 betreffende de wateringen;
g) de Vlaamse kerkfabrieken en de instellingen die belast zijn met het beheer van de temporaliën van de erkende erediensten;
61° Vlaamse Codex Ruimtelijke Ordening: de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
61°/1 Vlaamse Dienstenintegrator: de Vlaamse dienstenintegrator, vermeld in artikel 3 van het decreet van 13 juli 2012 houdende oprichting en organisatie van een Vlaamse Dienstenintegrator;
62° Vlaamse semipublieke rechtspersonen: rechtspersonen die niet behoren tot de Vlaamse besturen, doch met één of meer Vlaamse besturen een bijzondere band vertonen, doordat zij voldoen aan beide hiernavolgende voorwaarden:
a) hun werkzaamheden worden in hoofdzaak gefinancierd of gesubsidieerd door één of meer Vlaamse besturen;
b) hun werking is rechtstreeks of onrechtstreeks onderworpen aan enig toezicht in hoofde van een Vlaams bestuur middels één van de hiernavolgende regimes:
1) een administratief toezicht;
2) een toezicht op de aanwending van de werkingsmiddelen;
3) de aanwijzing, door een Vlaams bestuur, van ten minste de helft van de leden van de directie, van de raad van bestuur, of van de raad van toezicht;
63° Vlabinvest apb: het Agentschap voor Woon- en Zorginfrastructuurbeleid voor Vlaams-Brabant, opgericht als het Agentschap voor Grond- en Woonbeleid voor Vlaams-Brabant bij artikel 1 van het besluit van de provincieraad van Vlaams-Brabant van 22 oktober 2013, en omgevormd tot het Agentschap voor Woon- en Zorginfrastructuurbeleid voor Vlaams-Brabant bij besluit van de provincieraad van Vlaams-Brabant;
64° welzijnsvereniging: een vereniging als vermeld in deel 3, titel 4, hoofdstuk 2, van het decreet van 22 december 2017 over het lokaal bestuur;
```

### flemish-housing-codex-decree-2020-07-17 p-c6b3de1aea68a81ae666bc24 (cited by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
65° werkdag: elke kalenderdag, behalve een zaterdag, een zondag of een wettelijke feestdag;
65° /1 werkingsgebied: een werkingsgebied als vermeld in artikel 4.37;
66° woning: elk onroerend goed of het deel ervan dat hoofdzakelijk bestemd is voor de huisvesting van een gezin of alleenstaande;
67° woonbehoeftig: verkerend in een feitelijke economische en maatschappelijke situatie waarin een behoorlijke huisvesting slechts kan worden verworven of behouden met extra of omvattende steun;
68° woongebied: de gebieden die:
a) ofwel geordend worden door een ruimtelijk uitvoeringsplan en sorteren onder de categorie van gebiedsaanduiding “wonen”;
b) ofwel geordend worden door een plan van aanleg en aangewezen zijn als woongebied in de zin van artikel 5.1.0 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerp-gewestplannen en de gewestplannen;
69° wooninspecteur: het personeelslid van de dienst die door de Vlaamse Regering belast is met het woonbeleid en die belast is met de handhaving van de woningkwaliteitsbewaking, vermeld in boek 3, deel 9, die met toepassing van artikel 1.8, § 2, tweede lid, door de Vlaamse Regering aangewezen wordt als wooninspecteur;
70° woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet om te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te verbeteren.
Een woonproject is sociaal wanneer het de realisatie van sociale huurwoningen, sociale koopwoningen of sociale kavels, met inbegrip van de eventuele gemeenschappelijke voorzieningen en bescheiden huurwoningen betreft.
Een sociaal woonproject is gemengd wanneer aan minstens één van de volgende voorwaarden is voldaan:
a) het woonproject omvat of realiseert een menging van sociale huurwoningen met sociale koopwoningen en/of bescheiden huurwoningen;
b) de sociale huurwoningen en/of sociale koopwoningen worden zodanig geïntegreerd in de bestaande woonstructuur dat er een menging ontstaat met woningen van de privésector;
71° woonreservegebied: de als dusdanig op een plan van aanleg aangewezen gebieden;
72° woonuitbreidingsgebied: de gebieden, aangewezen in een plan van aanleg op grond van artikel 5.1.1 van het koninklijk besluit van 28 december 1972 betreffende de inrichting en de toepassing van de ontwerpgewestplannen en de gewestplannen;
73° woonwagen: een woongelegenheid, gekenmerkt door flexibiliteit en verplaatsbaarheid, bestemd voor permanente en niet-recreatieve bewoning;
74° ...;
75° zorgvoorziening: een voorziening van een door de Vlaamse Gemeenschap erkende organisatie die activiteiten uitoefent op het domein van de zorgverstrekking, de gezondheidsopvoeding, de preventieve gezondheidszorg, het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de personen met een handicap, de ouderen, de jeugdbescherming of de sociale hulpverlening aan gedetineerden met het oog op hun sociale reintegratie, vermeld in artikel 5, § 1, I en II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van organisaties die activiteiten uitoefenen op het domein van het medisch verantwoord sporten en centra voor leerlingenbegeleiding.
De Vlaamse Regering kan de betekenis van bovengenoemde begrippen nader omschrijven, met uitzondering van de punten 3°, 6°, 11°, 12°, 14°, 15°, 20°, 26°, 32°, 39°, 40°, 43°, 45°, 46°, 47°, 60°, 61°, 62°, 68°, 71°, 72°, 74° en 75°.
```

### flemish-housing-codex-decree-2020-07-17 p-8add31f4fbbfb38d57eba10e (context by lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
§2. De Vlaamse Regering bepaalt per vorm van steunverlening de criteria voor de evaluatie van de feitelijke situatie, bedoeld in paragraaf 1, eerste lid, 67°, waarbij de inkomensgrenzen telkens worden vastgesteld in verhouding tot de gezinssamenstelling.
De Vlaamse Regering kan een bijzondere regeling treffen ten aanzien van de huurder, die niet onder de toepassing valt van boek 6 en wiens recht op wonen wordt uitgeoefend met toepassing van woonbehoeftigheidsvoorwaarden die niet werden bepaald volgens het eerste lid, wanneer de betrokken woning een sociale huurwoning wordt.
```

### flemish-sewage-plant-discharge-decree-2014 p-53f2b9264b03920873ed8ea5 (context by lk-db736c56-3905-4760-ae71-413eda225edd)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke exploitatiemaatregelen vereist, worden de specifieke exploitatiekosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het tarief van de specifieke exploitatiekosten;
2° de wijze van de facturatie van de specifieke exploitatiekosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke exploitatiekosten aan de exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-eafafcd57f1d64287f5463ef (cited by lk-db736c56-3905-4760-ae71-413eda225edd)

```text
Het saneringscontract bevat een tijdschema waarop minstens de begin- en einddatum van de lozing vermeld zijn. In geval van een tijdelijke lozing vermeldt het tijdschema ook de tijdstippen waarop het afvalwater geloosd kan worden. In geval van een lozing ten gevolge van een bronbemaling kan de begin- en einddatum indicatief aangegeven worden, waarbij de exploitant uiterlijk 48 uur na respectievelijk de start ende beëindiging van de lozing de nv Aquafin op de hoogte brengt van de werkelijke begin- en einddatum.
Het saneringscontract vermeldt de geldigheidsduur van het tijdschema en de procedure voor het vastleggen van een hernieuwd tijdschema. Het tijdschema wordt in elk geval voorafgaand aan de lozing in overleg tussen de nv Aquafin en de exploitant opgesteld.
Het saneringscontract is van rechtswege nietig als de lozing aangevat wordt zonder een geldig tijdschema. In elk geval blijft de verbrekingsvergoeding verschuldigd.
```

### flemish-sewage-plant-discharge-decree-2014 p-bd6e5be734238273df198db7 (context by lk-db736c56-3905-4760-ae71-413eda225edd)

```text
Het saneringscontract vermeldt de toegelaten vuilvrachten, alsook de samenstelling en het debiet van het afvalwater dat tijdens de lozing verwerkt kan worden. Die zijn in overeenstemming met de bepalingen van de vergunning van de exploitant en kunnen, in aanvulling op het tijdschema, vermeld in artikel 10, tijdsgebonden zijn.
```

### flemish-sewage-plant-discharge-decree-2014 p-022a43be5b3b959dfcef0457 (context by lk-db736c56-3905-4760-ae71-413eda225edd)

```text
De economische toezichthouder stelt, in overleg met de nv Aquafin, de nadere vorm van en de richtlijnen voor de saneringscontracten vast. Er zijn minstens typecontracten beschikbaar voor permanente lozingen, tijdelijke lozingen en bronbemalingen.
De nv Aquafin bepaalt, onder toezicht van de economische toezichthouder, de berekeningswijze en de tarieven van de kosten.
```

### flemish-sewage-plant-discharge-decree-2014 p-8c09f0add4ebabaaf3d0438d (cited by lk-db736c56-3905-4760-ae71-413eda225edd)

```text
Als de verwerking van het bedrijfsafvalwater van de exploitant specifieke investeringsmaatregelen vereist, worden de specifieke investeringskosten expliciet opgenomen in het saneringscontract. Het saneringscontract beschrijft daarbij minstens:
1° de motivering, de wijze van vaststelling en het bedrag van de specifieke investeringskosten;
2° de wijze van de facturatie van de specifieke investeringskosten aan de exploitant;
3° de voorwaarden voor het aanrekenen van de specifieke investeringskosten aan de exploitant;
4° de eigenaar van de investeringen;
5° de verbrekingsvergoeding ingeval van vroegtijdige stopzetting van de overeenkomst.
```

### flemish-sewage-plant-discharge-decree-2014 p-aade5b0955b018c8a23af991 (context by lk-db736c56-3905-4760-ae71-413eda225edd)

```text
De nv Aquafin bezorgt aan de VMM, op eenvoudig verzoek:
1° een overzicht van de aanvragen om een saneringscontract te sluiten, waarbij de data van de ontvangst van het contractvoorstel door de exploitant vermeld zijn;
2° een overzicht per exploitant van de kosten die in het voorgaande jaar aangerekend zijn, opgesplitst per type van kosten;
3° een overzicht van de evolutie van de verwerkbaarheid van het contractueel gesaneerde bedrijfsafvalwater per exploitant.
```

### flemish-sewage-plant-discharge-decree-2014 p-200fc8e16e24fda813b5f2de (cited by lk-db736c56-3905-4760-ae71-413eda225edd)

```text
Het besluit van de Vlaamse Regering van 21 oktober 2005 houdende vaststelling van de regels inzake contractuele sanering van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie, gewijzigd bij het besluit van de Vlaamse Regering van 29 mei 2009, en de omzendbrief LNW 2005/01 met betrekking tot verwerking van het bedrijfsafvalwater via de openbare zuiveringsinfrastructuur van 23 september 2005, worden opgeheven.
Behalve in geval van tegenstrijdige wettelijke bepalingen blijven de saneringscontracten die gesloten zijn ter uitvoering van het besluit, vermeld in het eerste lid, geldig.
```

### flemish-sewage-plant-discharge-decree-2014 p-15128e1911ae8518f0c7f65f (context by lk-db736c56-3905-4760-ae71-413eda225edd)

```text
In artikel 4.2.2.3.1 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 9 mei 2008 en gewijzigd bij het besluit van de Vlaamse Regering van 23 december 2011, wordt punt 7° vervangen door wat volgt:
"7° om het lozen van bedrijfsafvalwater op een rioolwaterzuiveringsinstallatie te beoordelen, gelden als regels de criteria, vermeld in artikel 2 en 3 van het besluit van de Vlaamse Regering van 21 februari 2014 houdende vaststelling van de regels inzake het lozen van bedrijfsafvalwater op een openbare rioolwaterzuiveringsinstallatie.".
```

### flemish-soil-decree-2006 p-12efa0a57e1be1d0aa94dcab (context by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Behalve in de gevallen waarvoor de beroepsprocedure in artikel 146 tot en met 152 geregeld is, kan elke belanghebbende tegen de beslissingen van de OVAM, vermeld in artikel 58, § 1, en de beslissingen van de OVAM, genomen krachtens artikel 59, bij de Vlaamse Regering een beroep indienen overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

### flemish-soil-decree-2006 p-a4e58a1ec9e4c885bd802b7e (cited by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Als de OVAM tijdens de uitvoering van de bodemsaneringswerken op basis van eigen bevindingen of op basis van een verslag van de bodemsaneringsdeskundige onder wiens leiding de bodemsaneringswerken worden uitgevoerd, van oordeel is dat de maatregelen ter behandeling van de bodemverontreiniging, vermeld in het conformverklaard bodemsaneringsproject of het conformverklaard beperkt bodemsaneringsproject, niet of in onvoldoende mate leiden tot de resultaten vastgelegd in het conformiteitsattest, kan ze de verplichting opleggen om binnen een welbepaalde termijn een voorstel tot kleine of grote wijziging of aanvulling van het conformverklaard bodemsaneringsproject of conformverklaard beperkt bodemsaneringsproject op te stellen en bij de OVAM in te dienen.
In voorkomend geval kan de OVAM de verplichting opleggen om binnen een welbepaalde termijn een nieuw bodemsaneringsproject of nieuw beperkt bodemsaneringsproject op te stellen en aan de OVAM te bezorgen.
```

### flemish-soil-decree-2006 p-83d5f8b683a96fb93e7be36d (context by lk-e70f8c51-92f3-4755-88a1-2699ab3b27af)

```text
Alle belanghebbenden kunnen tegen de beslissing van de OVAM, vermeld in artikelen 63 en 64, een beroep indienen bij de Vlaamse Regering overeenkomstig de bepalingen van artikel 153 tot en met 155.
```

