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
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 }
]
```

## lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc

- inputSha256: `1ba8060d3b464cb957d5e16707da6c84cc0c9fb0136e1e805bfec41fd10826a8`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-387b9ebd7903c0e80a923e3c (context), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (cited), ghent-parking-annual-permit-regulation-2018/p-11224b53ca19b8f5a4ab517b (context), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 4, § 4: the applicant receives the new or renewed authorisation within 2 weeks after the favourable decision of the college of mayor and aldermen, or is notified of the refusal within the same term; if the college has not decided on a timely renewal application before 31 December, the running authorisation is extended by law until the date of notice of the decision on the renewal","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c77c4476f52f0d834ba95b4f","quote":"§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken\nna de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen\ndezelfde termijn in kennis gesteld van de weigeringsbeslissing."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c77c4476f52f0d834ba95b4f","quote":"Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een\ntijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege\nverlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."}],"actor":{"text":"The City of Ghent, whose college of mayor and aldermen decides on an application for a new or renewed annual authorisation; the applicant receives the authorisation or the refusal notice.","evidenceIds":["e1","e2"]},"action":{"text":"The applicant receives the new or renewed authorisation after a favourable decision of the college, or is notified of the refusal decision.","evidenceIds":["e1"]},"conditions":[{"text":"Extension by law applies only to a renewal application submitted in time on which the college has not decided before 31 December.","evidenceIds":["e2"]}],"timing":[{"text":"Within 2 weeks after the college's favourable decision, or within the same term for notice of the refusal. A timely renewal not decided before 31 December: the running authorisation is extended by law until the date of notice of the decision on the renewal.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"2 weeks.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The application procedure and deadlines (art. 4, § 1) are in lk-f94e7944-3321-47e6-a512-33a32ec248c6. 'Tijdig ingediend' is not defined in § 4; the renewal deadline is in art. 4, § 1, b (before 1 November of the year of the running authorisation). Art. 4, § 4 states no consequence if the City misses the 2-week term.","LR5 improvement 2026-12-24: split from the compound record lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined the applicant's duties (art. 4, § 1) with the delivery term and the extension by law of art. 4, § 4, which have another actor and trigger; this record states art. 4, § 4 only. Quotations re-checked against the archived PDF.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Art. 9 of the Ghent regulation on the annual authorisation for temporary occupation of parking places: in force from 1 January 2019. Art. 8 has a transitional rule for authorisations issued or renewed in 2018. The archived copy shows no amendment; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6","evidenceIds":["e1"],"note":"Atomic successor: delivery of the decision and extension by law (art. 4, § 4)."}]}
```

## lk-a322feac-95d1-4081-8cbe-ca0721aef401

- inputSha256: `e4c151384401df766adec2c7642fb5597681659d7a0c64d5ee691c7690076f97`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (context), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (cited), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (context), ghent-parking-annual-permit-regulation-2018/p-32bfbfff4557861f8d6d586f (context), ghent-parking-annual-permit-regulation-2018/p-e8a02fb793e424093205045d (cited), ghent-parking-annual-permit-regulation-2018/p-48d13cf751c2d0f982799bad (context), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a322feac-95d1-4081-8cbe-ca0721aef401","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 2: the annual authorisation may be used only to occupy parking places for delivering goods or services for construction works or removals by placing temporary E1 no-parking signs, and only if, per different job, traffic is not or minimally obstructed, the occupation lasts at most 5 consecutive calendar days, takes at most 20 m, implies no change to fixed or other signalling and is not used for parking vehicles; any occupation by a holder that does not meet these criteria must be applied for in time through the regular permit procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"§ 2. De jaartoelating mag enkel gebruikt worden voor de inname van parkeerplaatsen ten behoeve\nvan het leveren van goederen of diensten in het kader van bouwwerken of verhuizingen,\nmiddels het plaatsen van tijdelijke parkeerverbodsborden (type E1), voor zover de inname\nstrikt voldoet aan de volgende criteria:\na. Het verkeer wordt niet of minimaal belemmerd, en\nb. De inname duurt niet langer dan 5 opeenvolgende kalenderdagen, en\nc. De inname neemt in de lengte niet meer dan 20 meter in beslag, en\nd. De inname impliceert geen wijziging van de vaste of andere aanwezige signalisatie, en\ne. De inname wordt niet gebruikt voor het parkeren van voertuigen."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Deze criteria gelden per verschillende opdracht zoals gedefinieerd in artikel 3,§1. Het is\nderhalve niet toegestaan om op basis van de jaartoelating in het kader van eenzelfde opdracht\nparkeerplaatsen in te nemen voor langer dan 5 opeenvolgende kalenderdagen en/of voor meer\ndan 20 meter."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Elke inname door een houder van een jaartoelating die niet voldoet aan deze criteria, moet\ntijdig via de reguliere vergunningsprocedure aangevraagd worden."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Reguliere vergunningsprocedure: de procedure voor het bekomen van een voorafgaande\nschriftelijke vergunning zoals vereist door het politiereglement op de privatieve ingebruikneming\nvan de openbare weg van de Stad Gent."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1","e3"]},"action":{"text":"Uses the authorisation only for occupying parking places for delivering goods or services for construction works or removals, by placing temporary no-parking signs (type E1), where the occupation strictly meets the criteria.","evidenceIds":["e1"]},"conditions":[{"text":"Per different job (as defined in art. 3, § 1), cumulatively: traffic is not or minimally obstructed; the occupation lasts no longer than 5 consecutive calendar days; it is at most 20 m long; it implies no change to fixed or other signalling; it is not used for parking vehicles. Within one and the same job the authorisation may therefore not be used to occupy parking places for longer than 5 consecutive calendar days and/or for more than 20 m.","evidenceIds":["e1","e2"]},{"text":"Any occupation by a holder of an annual authorisation that does not meet these criteria must be applied for in time through the regular permit procedure, which art. 2 defines as the procedure for obtaining a prior written permit as required by the City of Ghent police regulation on private use of the public road.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"At most 5 consecutive calendar days and 20 metres per different job.","evidenceIds":["e1","e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The definition of 'different jobs' and the 20 m / 5-day scope of the authorisation (art. 3, § 1) are in lk-dd912544-4523-442d-9b18-113d7a7dc9ae. The prior written permit duty of the police regulation on private occupation of the public road (chapter 6, art. 1, § 1) is in lk-4a39188c-ed04-4655-b3e9-187007d8d19c; neither that regulation (as archived, last amended 20 December 2021) nor the parking regulation sets a term for applying 'tijdig' (in time), so how early to apply is unknown.","LR5 improvement 2026-12-24: split from the compound record lk-f36d7316-5635-453d-9749-0356eb219ef4, which the final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-5ad7d3aabd2442c83216477c) found joined separately amendable rules of art. 5, §§ 1-2 with different triggers; this record states one of them from the archived text. The original keeps its text and history. The regular-permit sentence is stated as a condition (the route for occupations outside the criteria), not as an exception.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e5"],"note":"Art. 9 of the Ghent regulation on the annual authorisation for temporary occupation of parking places: in force from 1 January 2019. Art. 8 has a transitional rule for authorisations issued or renewed in 2018. The archived copy shows no amendment; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f36d7316-5635-453d-9749-0356eb219ef4","evidenceIds":["e1"],"note":"Atomic successor: use criteria per job and the regular-permit route (art. 5, § 2)."}]}
```

## lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2

- inputSha256: `429f06d423b1f1617a85c151c077cfeef9ff9a74b11c9efcf052f8d103f331c7`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-6ed354665db872aa68bd3505 (context), ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (cited), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, § 1, second paragraph: the annual authorisation, and the proof of notification under art. 5, § 3, must always be able to be shown on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van\nmelding overeenkomstig artikel 5,§3."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."}],"actor":{"text":"The text is passive and names no addressee; it concerns occupations made under an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Be able to show the annual authorisation and the proof of notification under art. 5, § 3 on site at all times.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The notification of each use through the City's digital portal, and the confirmation the holder receives (art. 5, § 3), are in lk-bea43a2e-7995-4986-a6cc-0c1c70d57702. Art. 5, § 1 does not say in what form the authorisation or the proof is shown.","For Flie: a work order could hold the authorisation reference and the notification confirmation entered by the office, if the company switches such a field on; nothing is added by default.","LR5 improvement 2026-12-24: split from the compound record lk-f36d7316-5635-453d-9749-0356eb219ef4, which the final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-5ad7d3aabd2442c83216477c) found joined separately amendable rules of art. 5, §§ 1-2 with different triggers; this record states one of them from the archived text. The original keeps its text and history.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e2"],"note":"Art. 9 of the Ghent regulation on the annual authorisation for temporary occupation of parking places: in force from 1 January 2019. Art. 8 has a transitional rule for authorisations issued or renewed in 2018. The archived copy shows no amendment; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f36d7316-5635-453d-9749-0356eb219ef4","evidenceIds":["e1"],"note":"Atomic successor: on-site showing of the authorisation and the notification proof (art. 5, § 1, second paragraph)."}]}
```

## lk-bea43a2e-7995-4986-a6cc-0c1c70d57702

- inputSha256: `27ad018a918edb13f5ba8e31664a9ec267f19047248eb2549b28cce5a488078b`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (context), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (cited), ghent-parking-annual-permit-regulation-2018/p-9bc0fa972af22bb19bf47fe9 (cited), ghent-parking-annual-permit-regulation-2018/p-448c1c6dad2be2996dd6d4f4 (context), ghent-parking-annual-permit-regulation-2018/p-9664e1f4e6159f7102f0a644 (context), ghent-parking-annual-permit-regulation-2018/p-a5e71f17c2bd4711e17ca7df (cited), ghent-parking-annual-permit-regulation-2018/p-eace0a80a4f7287264615d4e (context), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-bea43a2e-7995-4986-a6cc-0c1c70d57702","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 5, § 3: each use of the annual authorisation is notified at the latest 4 working days before the desired start through the city's digital portal; a later occupation needs the competent service's prior e-mail consent, a portal failure is reported without delay, and the authorisation gives no priority over other occupations of public space","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"§ 3. Elk gebruik van de jaartoelating moet ten laatste 4 werkdagen voor de gewenste aanvang\ngemeld worden via het digitaal portaal op de website van de Stad Gent. De houder van de\njaartoelating ontvangt een bevestiging van de melding."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"Indien de houder van de jaartoelating voormelde termijn om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van\nde bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem\nmet het digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-bed2f363944e846b4ecfbc8a","quote":"Via het digitaal portaal kan de houder van de jaartoelating nagaan of de geplande inname al\ndan niet conflicteert met andere innames. De jaartoelating verleent als zodanig geen prioriteit\nten opzichte van andere innames van publieke ruimte."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-9bc0fa972af22bb19bf47fe9","quote":"§ 4. De bevoegde dienst kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren om redenen van mobiliteit, veiligheid of leefbaarheid, en de houder van de\njaartoelating verzoeken om reeds geplaatste parkeerverbodsborden en/of andere signalisatie\nonmiddellijk te verwijderen."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a5e71f17c2bd4711e17ca7df","quote":"§ 2. De kosten verbonden aan de maatregel van artikel 7,§1,a en b kunnen verhaald worden op de\nhouder van de jaartoelating. De maatregel kan zelfs zonder aanmaning van de houder van de\njaartoelating toegepast worden om redenen van veiligheid of hinder, of wanneer de inname\nniet of niet tijdig aangekondigd werd overeenkomstig de procedure van artikel 5,§3."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Notifies each use through the digital portal on the City of Ghent website and receives a confirmation. Consequence of a missing or late notification (art. 7, § 2): the City's measures of art. 7, § 1, a and b (invalidating signalling ex officio by covering it or a similar measure, or moving or removing signalling or any other unpermitted occupation ex officio) may be applied even without prior notice to the holder when the occupation was not or not timely announced under art. 5, § 3, and their costs may be recovered from the holder.","evidenceIds":["e1","e5"]},"conditions":[{"text":"If the term cannot be met for whatever reason, the occupation may only go ahead with the competent service's prior consent by e-mail; a technical problem with the portal preventing timely notification is reported to the service without delay.","evidenceIds":["e2"]}],"exceptions":[{"text":"The authorisation gives no priority over other occupations of public space; the service may always refuse a use at a given place or date for mobility, safety or liveability reasons and ask for immediate removal of signs already placed.","evidenceIds":["e3","e4"]}],"timing":[{"text":"At the latest 4 working days before the desired start.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","'Werkdagen' is not defined in this regulation.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3), added the art. 7, §§ 1-2 consequence of a missing or late notification.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e6"],"note":"Art. 9 of the Ghent regulation on the annual authorisation for temporary occupation of parking places: in force from 1 January 2019. Art. 8 has a transitional rule for authorisations issued or renewed in 2018. The archived copy shows no amendment; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221

- inputSha256: `1778d19e0fe52b17666be9cd6112ec4591370b054f887aadd789347f51e33b94`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-9bc0fa972af22bb19bf47fe9 (context), ghent-parking-annual-permit-regulation-2018/p-448c1c6dad2be2996dd6d4f4 (cited), ghent-parking-annual-permit-regulation-2018/p-d2be7ab781e3bf58f7df885b (cited), ghent-parking-annual-permit-regulation-2018/p-aeb6d04c65ad11b38b53632e (context), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (context), ghent-parking-annual-permit-regulation-2018/p-11224b53ca19b8f5a4ab517b (cited), ghent-parking-annual-permit-regulation-2018/p-2b155fdcd5af9d1fa3bc3859 (context), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 5, §§ 5-6: no-parking signs and any other legally required signalling are placed in full conformity with traffic rules before the occupation starts and removed immediately after; the no-parking signs are placed at the latest 48 hours before the start, which is also the deadline for reporting, through the city's e-form, the number plates of vehicles parked between the signs at that moment; each sign's blue sub-plate carries a transparent sticker 'Jaartoelating' with the reference number, dates and hours limited to what is necessary, and the holder's name and phone number on the back","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-448c1c6dad2be2996dd6d4f4","quote":"§ 5. De parkeerverbodsborden en eventuele andere wettelijk vereiste signalisatie moeten vóór de\naanvang van de inname volledig conform de verkeersreglementering geplaatst worden en zijn\nonmiddellijk erna te verwijderen. De houder van de jaartoelating kan zo nodig verplicht worden\nom op eigen kosten bijkomende signalisatie te plaatsen."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-448c1c6dad2be2996dd6d4f4","quote":"De parkeerverbodsborden worden ten laatste 48u vóór de aanvang van de inname geplaatst,\ntevens de uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op\ndat moment tussen de borden geparkeerd staan. Deze kennisgeving moet steeds gebeuren via\nhet daartoe bestemde e-formulier op de website van de Stad Gent."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"§ 6. Het blauwe onderbord van elk geplaatst parkeerverbodsbord moet voorzien zijn van een\ntransparante sticker met de vermelding ‘Jaartoelating’ en het aan de jaartoelating verbonden\nreferentienummer, conform het digitaal model en de technische vereisten bedoeld in artikel\n4,§5. Gebruik van deze sticker door derden is uitsluitend toegestaan in het kader van\nonderaanneming in opdracht van de houder van de jaartoelating, overeenkomstig artikel 5,§1."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"De data en uren op het blauwe onderbord zijn zodanig in te vullen dat parkeerplaatsen niet\nlanger dan noodzakelijk onttrokken worden aan het publiek gebruik."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-d2be7ab781e3bf58f7df885b","quote":"Op de rugzijde van elk geplaatst parkeerverbodsbord staan de naam en het telefoonnummer\nvan de houder van de jaartoelating duidelijk leesbaar en onuitwisbaar vermeld."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-11224b53ca19b8f5a4ab517b","quote":"§ 5. Bij de nieuwe of verlengde jaartoelating ontvangt de aanvrager een digitaal bestand en de\ntechnische vereisten voor de sticker bedoeld in artikel 5,§6. De aanvrager staat zelf in voor het\nbestellen van de nodige hoeveelheid stickers bij een onderneming naar keuze. Het digitale\nbestand is strikt gebonden aan de houder van de jaartoelating en mag niet verspreid worden."},{"id":"e7","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."}],"actor":{"text":"The holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Places the no-parking signs and other legally required signalling fully in line with the traffic rules before the occupation starts, removes them immediately afterwards, and reports the number plates of vehicles parked between the signs through the city's e-form; may be required to place additional signalling at its own cost.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Each sign's blue sub-plate carries a transparent sticker reading 'Jaartoelating' with the reference number, made from the digital file and technical requirements the holder receives (the holder orders stickers itself; the file may not be distributed); third parties may use the sticker only as subcontractors of the holder; dates and hours are filled in so that parking places are not withdrawn longer than necessary; the back of each sign shows the holder's name and phone number legibly and indelibly.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"Signs placed at the latest 48 hours before the start of the occupation, which is also the deadline for reporting the plates of vehicles parked between them.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The sign-marking rules of art. 5, § 6 (with the sticker file of art. 4, § 5) are kept with the placement rules of art. 5, § 5 because they have the same actor (the holder) and govern the same no-parking signs placed under § 5; they are separate paragraphs and could be split if amended separately.","LR5 improvement 2026-12-24: after claude-w25-rev-a (package lp-140d320578580442b110a2e3), the title states that the 48-hour term applies only to the no-parking signs; other signalling must be in place before the occupation starts. The non-split is explained.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e7"],"note":"Art. 9 of the Ghent regulation on the annual authorisation for temporary occupation of parking places: in force from 1 January 2019. Art. 8 has a transitional rule for authorisations issued or renewed in 2018. The archived copy shows no amendment; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dd912544-4523-442d-9b18-113d7a7dc9ae

- inputSha256: `61bc15bd5a6d5924c9a540cdefb4c8ca017cb29e46d44faacf3ddbd032a598fc`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-42a4f60870d79e807cc9ed67 (context), ghent-parking-annual-permit-regulation-2018/p-32bfbfff4557861f8d6d586f (cited), ghent-parking-annual-permit-regulation-2018/p-e8a02fb793e424093205045d (cited), ghent-parking-annual-permit-regulation-2018/p-48d13cf751c2d0f982799bad (context), ghent-parking-annual-permit-regulation-2018/p-88201575c1ae0024afe49f5f (cited), ghent-parking-annual-permit-regulation-2018/p-2e1f711b40e59eed1b028c39 (cited), ghent-parking-annual-permit-regulation-2018/p-27b1d8010dfd1a6c0b09a68f (context), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-dd912544-4523-442d-9b18-113d7a7dc9ae","kind":"threshold","title":"Ghent annual authorisation for temporary occupation of parking places (2018), arts. 1 and 3: companies that carry out at least 50 different jobs a year in Ghent needing temporary parking occupation for construction works or removals qualify; each different job may occupy at most 20 m of parking places for at most 5 consecutive calendar days with temporary E1 no-parking signs under a notification system instead of the regular permit; construction jobs at the same location count as different only with at least 7 calendar days between them; the regulation does not apply to Groep Gent or to utility and infrastructure works and maintenance of the city's public domain","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-32bfbfff4557861f8d6d586f","quote":"Dit reglement bepaalt de aanvraagprocedure en de gebruiksvoorwaarden voor een jaartoelating om\ntijdelijk parkeerplaatsen in te nemen, in afwijking van de reguliere vergunningsprocedure.\nDeze jaartoelating is bedoeld voor ondernemingen die op het grondgebied van de Stad Gent op\nregelmatige basis goederen of diensten leveren in het kader van bouwwerken of verhuizingen (bvb.\nplaatsen van bouwcontainers of verhuisliften)."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"Ondernemingen die jaarlijks in Gent ten minste 50 verschillende opdrachten uitvoeren waarbij\nhet noodzakelijk is om tijdelijk parkeerplaatsen in te nemen, conform de voorwaarden van dit\nreglement, komen in aanmerking voor een jaartoelating."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"Worden voor de toepassing van dit reglement als ‘verschillende opdrachten’ beschouwd:\n Opdrachten in het kader van bouwwerken op verschillende locaties;\n Opdrachten in het kader van bouwwerken op eenzelfde locatie, uitgevoerd op\nverschillende momenten met een tussenperiode van ten minste 7 kalenderdagen;\n Opdrachten in het kader van verhuizingen vanuit, naar of binnen Gent, uitgevoerd op\nverschillende locaties of op verschillende momenten."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-88201575c1ae0024afe49f5f","quote":"De jaartoelating biedt de mogelijkheid om voor de uitvoering van elke verschillende opdracht\nparkeerplaatsen in te nemen ten belope van maximum 20 meter en voor een maximumduur\nvan 5 opeenvolgende kalenderdagen, middels het plaatsen van tijdelijke parkeerverbods-\nborden (type E1), via een meldingssysteem dat afwijkt van de reguliere vergunningsprocedure\nvan de Stad Gent."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-2e1f711b40e59eed1b028c39","quote":"§ 2. Dit reglement is niet van toepassing op:\na. Jaartoelatingen toegekend aan de organisaties en diensten van Groep Gent;\nb. Jaartoelatingen voor de uitvoering van nuts- en infrastructuurwerken en onderhoud van het\nopenbaar domein van de Stad Gent."},{"id":"e6","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Inname van parkeerplaatsen: privatief gebruik van een deel van de openbare weg waar eenieder\nvolgens de verkeersreglementering voertuigen mag parkeren (niet-voorbehouden parkeerplaatsen)."},{"id":"e7","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Bouwwerken: alle activiteiten verbonden aan het bouwen of verbouwen van een gebouw."},{"id":"e8","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-e8a02fb793e424093205045d","quote":"Verhuizingen: alle activiteiten verbonden aan het verhuizen van goederen tussen verschillende\nadressen, met uitzondering van de belevering van bedrijven en handelszaken."},{"id":"e9","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."}],"actor":{"text":"Companies that regularly deliver goods or services in Ghent in connection with construction works (building or renovating a building) or removals (moving goods between different addresses, excluding deliveries to companies and shops).","evidenceIds":["e1","e7","e8"]},"action":{"text":"May obtain an annual authorisation to occupy non-reserved public parking places temporarily with E1 no-parking signs through a notification system that departs from the regular permit procedure.","evidenceIds":["e1","e4","e6"]},"conditions":[{"text":"At least 50 different jobs a year in Ghent that need temporary parking occupation; different jobs are construction jobs at different locations, construction jobs at the same location at different moments at least 7 calendar days apart, or removals from, to or within Ghent at different locations or moments.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Not applicable to annual authorisations for organisations and services of Groep Gent, nor to those for utility and infrastructure works and maintenance of the City of Ghent's public domain.","evidenceIds":["e5"]}],"quantities":[{"text":"Per different job: at most 20 metres of parking places, for at most 5 consecutive calendar days.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","Art. 5, § 2 restates the 20 m and 5 consecutive calendar days per different job as binding use criteria; see lk-f36d7316-5635-453d-9749-0356eb219ef4.","LR5 improvement 2026-12-24: after claude-w25-rev-a (package lp-140d320578580442b110a2e3), added the definition of removals (art. 2) and a cross-reference to the art. 5, § 2 use criteria.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e9"],"note":"Art. 9 of the Ghent regulation on the annual authorisation for temporary occupation of parking places: in force from 1 January 2019. Art. 8 has a transitional rule for authorisations issued or renewed in 2018. The archived copy shows no amendment; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f94e7944-3321-47e6-a512-33a32ec248c6

- inputSha256: `32a35b4fcba195c95b7dc5f9a165a3071f788a7b0dbc6ab5890dc4e28e1a0d59`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-27b1d8010dfd1a6c0b09a68f (context), ghent-parking-annual-permit-regulation-2018/p-c6097faa1dd6e359e517adcf (cited), ghent-parking-annual-permit-regulation-2018/p-b078f69a9b0a86064b2ad01e (cited), ghent-parking-annual-permit-regulation-2018/p-ded2717da3a1b1fafbbc20d8 (cited), ghent-parking-annual-permit-regulation-2018/p-b37bdc293b80726901d7c6b1 (context), ghent-parking-annual-permit-regulation-2018/p-aaad461ff3d546b9a951de56 (context), ghent-parking-annual-permit-regulation-2018/p-f8b481a49099b23e3bf852b0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f94e7944-3321-47e6-a512-33a32ec248c6","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 4, § 1: a new or renewed authorisation is applied for at the competent service through the application form on the City of Ghent website, with all information needed to assess eligibility; a first application proves at least 50 jobs a year with an activity report (new or growing companies may use a business plan); a new authorisation is applied for before 1 November of the preceding year or before 1 May of the same year, a renewal before 1 November of the running year; unless otherwise provided, each authorisation expires on 31 December","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"§ 1. De aanvraag voor het bekomen of het verlengen van een jaartoelating wordt ingediend bij de\nbevoegde dienst, via het aanvraagformulier op de website van de Stad Gent."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Het bewijs dat de onderneming jaarlijks op het grondgebied van de Stad Gent ten minste 50\nverschillende opdrachten uitvoert, zoals bedoeld in artikel 3,§1, wordt bij de eerste aanvraag\ngeleverd aan de hand van een activiteitenverslag. Nieuwe ondernemingen en ondernemingen\nin groei kunnen de aanvraag motiveren met een ondernemingsplan waaruit blijkt dat deze\ndrempel in het eerstvolgende activiteitenjaar haalbaar is."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Behoudens andersluidende bepaling verstrijkt elke jaartoelating op 31 december."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"De aanvraag voor een nieuwe jaartoelating moet ingediend worden vóór 1 november van\nhet jaar dat voorafgaat aan het kalenderjaar waarin de onderneming er gebruik van wil\nmaken, of vóór 1 mei van datzelfde jaar."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b078f69a9b0a86064b2ad01e","quote":"Een onderneming die een jaartoelating wil verlengen, moet vóór 1 november van het jaar\nvan de lopende jaartoelating een verlengingsaanvraag indienen."},{"id":"e8","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Door het indienen van de aanvraag verklaart de onderneming kennis te hebben genomen van\ndit reglement en alle bepalingen strikt te zullen naleven."},{"id":"e9","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"De aanvraag moet alle nodige informatie bevatten om te beoordelen of de onderneming in\naanmerking komt voor een nieuwe of verlengde jaartoelating, overeenkomstig dit reglement."},{"id":"e10","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-ded2717da3a1b1fafbbc20d8","quote":"§ 2. De aanvragen worden per aanvraagperiode in behandeling genomen, na het verstrijken van de\nuiterste indieningsdatum."},{"id":"e11","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-f8b481a49099b23e3bf852b0","quote":"Dit reglement treedt in werking op 1 januari 2019."},{"id":"e12","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Voor een jaartoelating geldig in 2019 wordt de eerste aanvraagperiode afgesloten op 1\nmaart en de tweede op 1 juni 2019."}],"actor":{"text":"A company applying for or renewing an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Submits the application to the competent service through the application form on the City of Ghent website, with all information needed to assess whether the company qualifies for a new or renewed authorisation; by applying it declares it knows the regulation and will comply strictly.","evidenceIds":["e1","e8","e9"]},"conditions":[{"text":"First application: proof of at least 50 different jobs a year through an activity report; new and growing companies may support the application with a business plan showing the threshold is achievable in the next activity year.","evidenceIds":["e2"]}],"timing":[{"text":"New authorisation: before 1 November of the year preceding the year of use, or before 1 May of that same year. Renewal: before 1 November of the year of the running authorisation. Unless otherwise provided, each authorisation expires on 31 December. Applications are taken up per application period after the final submission date has passed.","evidenceIds":["e3","e4","e5","e10"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The 2019 transitional application dates (1 March and 1 June 2019) and art. 8 are spent.","The delivery of the decision within 2 weeks and the extension by law of a timely renewal not decided before 31 December (art. 4, § 4) are in lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc; the refusal grounds (art. 4, § 3) are in lk-2dfcab48-a869-41a8-a859-2ad206e4be8b. Art. 4, § 2 also says that the competent service checks completeness and conformity and that a renewal assessment takes past compliance into account, including the number of art. 5, § 3 notifications.","LR5 improvement 2026-12-24: split from the compound record lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined the applicant's application duties and deadlines (art. 4, § 1) with the City's delivery term and the extension by law (art. 4, § 4); this record states the application procedure and deadlines of art. 4, § 1, adds the 'unless otherwise provided' qualifier to the 31 December expiry in the title and the per-period handling of art. 4, § 2. Quotations re-checked against the archived PDF.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e11","e12"],"note":"Start of the first year in which all application dates in this record apply. The Ghent regulation on the annual authorisation for parking places is in force from 1 January 2019 (Art. 9), but Art. 4 § 1, a set other closing dates (1 March and 1 June 2019) for authorisations valid in 2019. So this date is derived, and later than strictly necessary: the other parts, and the 1 November 2019 deadline for 2020, already applied in 2019. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6","evidenceIds":["e1"],"note":"Atomic successor: application procedure and deadlines (art. 4, § 1)."}]}
```

## lk-297dae84-ea58-4cc1-b11e-65621c612915

- inputSha256: `f199224e648fcf353ac75a7f7ce24b7ce3d8ab5cdf1db798357cd06117d25495`
- dependencyDigests: `{}`
- passages: ghent-utility-works-retribution/p-82b256db813ecd94f9bc1ed8 (context), ghent-utility-works-retribution/p-5e1e142d35234a8171e0f9e9 (cited), ghent-utility-works-retribution/p-1d94c7e16f7ad9f65c4ac81a (context), ghent-utility-works-retribution/p-74e8f9c075b059282fdcb7f8 (cited), ghent-utility-works-retribution/p-b09c2cc77b3c69143c624e5b (cited), ghent-utility-works-retribution/p-1d2e03314e2acf2a2300ed02 (cited), ghent-utility-works-retribution/p-6fe3923ac0ed19bd6acb7cb2 (context), ghent-utility-works-retribution/p-f7e6cad7527a47437811c875 (context), ghent-utility-works-retribution/p-2c2c266684c1ef3d28c9e586 (cited), ghent-utility-works-retribution/p-8e4c6723a6dde9b85c7931ca (context)

```json
{"schemaVersion":"1.2.0","id":"lk-297dae84-ea58-4cc1-b11e-65621c612915","kind":"deadline","title":"Ghent retribution on utility works on municipal public domain, arts. 1, 3 § 5, 4 and 5: the retribution for use of public domain for utility works under the NINF regulation is owed by the owner of the utility (not for works for or at the request of the city), may be replaced by an annual rate set by the college for intermunicipal associations whose statutes provide for it, and is paid within 30 days after the payment invitation, authorisation or approval is sent; a reminder is sent by registered letter with €20 administrative costs and the amount is recovered by enforcement order under art. 177 of the Local Government Decree or through the courts","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-utility-works-retribution","passageId":"p-5e1e142d35234a8171e0f9e9","quote":"De Stad Gent heft een retributie voor het gebruik van het gemeentelijk openbaar domein naar\naanleiding van werken aan nutsvoorzieningen die onder de toepassing vallen van het vigerend\nstedelijk reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement). De retributie is niet\nverschuldigd indien de werken worden uitgevoerd in voorbereiding van of in het kader van\ninfrastructuurwerken in opdracht van de Stad Gent, of indien het werken zijn die uitgevoerd worden\nop verzoek van de Stad Gent."},{"id":"e2","sourceId":"ghent-utility-works-retribution","passageId":"p-b09c2cc77b3c69143c624e5b","quote":"De retributie is verschuldigd door de eigenaar van de nutsvoorziening."},{"id":"e3","sourceId":"ghent-utility-works-retribution","passageId":"p-74e8f9c075b059282fdcb7f8","quote":"§ 5. In afwijking van § 1 tot en met § 4 machtigt de gemeenteraad het college van burgemeester en\nschepenen om een jaarlijks tarief vast te stellen voor werken aan nutsvoorzieningen door\nintergemeentelijke samenwerkingsverbanden die hierin in hun eigen statuten voorzien."},{"id":"e4","sourceId":"ghent-utility-works-retribution","passageId":"p-1d2e03314e2acf2a2300ed02","quote":"De retributie wordt betaald binnen de 30 dagen na toezending van de betalingsuitnodiging, de\ntoelating of de goedkeuring.\nWanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden € 20\nadministratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via\ndwangbevel overeenkomstig artikel 177, tweede lid van het Decreet over het Lokaal Bestuur van 22\ndecember 2017, of in voorkomend geval langs gerechtelijke weg."},{"id":"e5","sourceId":"ghent-utility-works-retribution","passageId":"p-5e1e142d35234a8171e0f9e9","quote":"Artikel 1. Omschrijving van de prestatie [gewijzigd gemeenteraad december 2025; treedt in werking\n01/01/2026]"},{"id":"e6","sourceId":"ghent-utility-works-retribution","passageId":"p-2c2c266684c1ef3d28c9e586","quote":"Artikel 3. Tarief [gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]"}],"actor":{"text":"The owner of the utility.","evidenceIds":["e2"]},"action":{"text":"Pays the retribution for the use of Ghent municipal public domain for works on utilities that fall under the NINF regulation.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"Not owed for works in preparation of or within infrastructure works commissioned by the City of Ghent or works carried out at its request; the college may set an annual rate for utility works by intermunicipal associations whose statutes provide for it.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Within 30 days after the payment invitation, the authorisation or the approval is sent.","evidenceIds":["e4"]}],"quantities":[{"text":"A required reminder is sent by registered mail with €20 administrative costs; the full amount is recovered by enforcement order under art. 177, second paragraph, of the Local Government Decree of 22 December 2017, or through the courts.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, 'Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein' (council 18 December 2019, amended 30 May 2023, 25 September 2023 and 17 December 2025; arts. 1 and 3 in force 1 January 2026, art. 2 from 1 July 2023), PDF archived with SHA-256 5fb585a4…bc545, no version IDs.","The retribution is owed by the owner of the utility (art. 4), not by the contractor; a contractor working for a utility may only need the categories to plan its work and the permit route.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","The rates (unit rates €1.50, €1.90 and €2.30 per m² per day and an annual point-works lump sum of €15,248, indexed to the October 2025 health index) are in art. 3 and are not part of this proposition."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e5","e6"],"note":"Latest start among the parts this record states: Arts. 1 and 3 of the Ghent retribution regulation on utility works, as amended in December 2025. Arts. 4 and 5 carry no amendment marker; their earlier start is not stated in the archive. An earlier wording of Arts. 1 and 3 may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1

- inputSha256: `7ac30fdfe308f9cdbd9d68eebf1d678690e0b86fc06d1ae84b69fe666fbf3e1d`
- dependencyDigests: `{}`
- passages: ghent-utility-works-retribution/p-1d94c7e16f7ad9f65c4ac81a (cited), ghent-utility-works-retribution/p-64c9aaf2c928c2ae978db0e4 (cited), ghent-utility-works-retribution/p-efd1302d2611e6538ddc7402 (cited), ghent-utility-works-retribution/p-f7e6cad7527a47437811c875 (cited), ghent-utility-works-retribution/p-2c2c266684c1ef3d28c9e586 (context), ghent-utility-works-retribution/p-5e1e142d35234a8171e0f9e9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1","kind":"definition","title":"Ghent retribution on utility works on municipal public domain, art. 2 (version from 1 July 2023): large and small works (categories 1 and 2 of the NINF regulation) open more than 3 m² and more than 10 running metres, or bore more than 10 m, with occupied area computed on the actual trench width but at least 2 m, excluding a protected corridor for active road users and counting each part of a m² as a full m²; point works (category 3) on underground utilities are completed, including paving repair, within at most 5 consecutive working days and open at most 3 m² and 10 m or bore at most 10 m; urgent works are works of any size that must be done immediately for safety, continuity of the utility function or to prevent further damage","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-utility-works-retribution","passageId":"p-64c9aaf2c928c2ae978db0e4","quote":"§ 1. Als groot en klein werk (cat. 1 & 2 cfr. NINF-reglement) wordt bedoeld elk werk waarbij een\noppervlak (al dan niet een sleuf) van meer dan 3m² en een lengte van meer dan 10 lopende meter\nwordt opengebroken of een boring van meer dan 10 lopende meter wordt uitgevoerd.\nDe werkelijk ingenomen grondoppervlakte wordt bij sleufwerken berekend op basis van de werkelijke\nbreedte van de sleufwerken maar steeds met een minimum breedte van twee meter voor sleuf,\nopstelling signalisatie, overslag, materiaal en materieel.\nHet aanbrengen van een veilige en afschermde corridor voor de actieve weggebruiker wordt niet\nmeegenomen in deze berekening.\nBij de berekening van de ingenomen oppervlakte wordt elk deel van een m² als een volledige m² in\nrekening gebracht."},{"id":"e2","sourceId":"ghent-utility-works-retribution","passageId":"p-efd1302d2611e6538ddc7402","quote":"§ 2. Als puntwerk (cat. 3 cfr. NINF-reglement) wordt bedoeld werken aan ondergrondse\nnutsvoorzieningen waarbij het werk (incl. bestratingsherstel) wordt uitgevoerd binnen een periode\nvan maximaal 5 opeenvolgende werkdagen en een oppervlak (al dan niet een sleuf) van minder dan\nof gelijk aan 3m² en een lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken\nof een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd."},{"id":"e3","sourceId":"ghent-utility-works-retribution","passageId":"p-f7e6cad7527a47437811c875","quote":"§ 3. Als dringend werk wordt bedoeld elk werk, onafhankelijk van de grootte, dat onmiddellijk moet\nuitgevoerd worden voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening\nof om verdere schade te voorkomen."},{"id":"e4","sourceId":"ghent-utility-works-retribution","passageId":"p-1d94c7e16f7ad9f65c4ac81a","quote":"Artikel 2. Definities [gewijzigd gemeenteraad mei 2023; treedt in werking 01/07/2023]"}],"actor":{"text":"Utility works on Ghent municipal public domain that fall under the NINF regulation.","evidenceIds":["e1"]},"action":{"text":"Are classified as large/small works (categories 1 and 2), point works (category 3) or urgent works for the retribution.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Categories 1 and 2: an area (trench or not) of more than 3 m² and a length of more than 10 running metres opened, or a bore of more than 10 running metres. Occupied area for trench works on the actual width with a minimum of 2 m for trench, signalling, transfer, material and equipment; a safe protected corridor for active road users is not counted; each part of a m² counts as a full m².","evidenceIds":["e1"]},{"text":"Category 3 point works: works on underground utilities completed (including paving repair) within at most 5 consecutive working days, opening at most 3 m² and at most 10 running metres or a bore of at most 10 running metres.","evidenceIds":["e2"]},{"text":"Urgent works: any work, regardless of size, that must be carried out immediately for safety, for continuity of the utility function or service, or to prevent further damage.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 2 as amended in May 2023, in force 1 July 2023.","evidenceIds":["e4"]}],"quantities":[{"text":"Thresholds of 3 m², 10 running metres and 5 consecutive working days; minimum computed trench width of 2 m.","evidenceIds":["e1","e2"]}],"limitations":["Source: City of Ghent, 'Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein' (council 18 December 2019, amended 30 May 2023, 25 September 2023 and 17 December 2025; arts. 1 and 3 in force 1 January 2026, art. 2 from 1 July 2023), PDF archived with SHA-256 5fb585a4…bc545, no version IDs.","The retribution is owed by the owner of the utility (art. 4), not by the contractor; a contractor working for a utility may only need the categories to plan its work and the permit route.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e4"],"note":"Start of the present wording of Art. 2 of the Ghent retribution regulation on utility works (amended in May 2023), as its heading states. The amendments of 25 September 2023 and 17 December 2025 are not marked at Art. 2. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-200e6aa6-6207-4c0b-81c9-f712880c39dc

- inputSha256: `0d734f11d0aa7092154031f1e82e9aaf58a8ffed7f7a278404399f2e4f3deb8d`
- dependencyDigests: `{}`
- passages: klip-delegation-decree-2014/p-8879b82f31bdca30659dc886 (cited), klip-delegation-decree-2014/p-6bbb3682fb737d549841ac50 (cited), klip-delegation-decree-2014/p-7d5cd054ce432e69f17e95b3 (context), klip-amendment-decree-2014-01-17/p-bea4ff0cfef6249324cc4df3 (context), klip-amendment-decree-2014-01-17/p-0e11d027dbcbdd76896ee526 (cited), klip-amendment-decree-2014-01-17/p-1b96f3a95dd53294d54c5f8f (cited), klip-amendment-decree-2014-01-17/p-109fc6d41dadaf29ef9b0ed9 (context), klip-amendment-decree-2014-01-17/p-ab9a8a2c2f9c0a34f8dbf1f1 (cited), klip-amendment-decree-2014-01-17/p-cc6ce89586378b3f9328ae2f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-200e6aa6-6207-4c0b-81c9-f712880c39dc","kind":"amendment","title":"KLIP delegation decree of 6 June 2014, art. 2: the decree of 17 January 2014 amending the KLIP decree of 14 March 2008 on how a plan request is handled enters into force on 1 January 2016, except its art. 3, 3° (the PMKL is set and introduced after approval by the Flemish Government), which enters into force on the date this government decree enters into force","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"klip-delegation-decree-2014","passageId":"p-6bbb3682fb737d549841ac50","versionId":"1252735","versionStart":"2014-10-16","quote":"Het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, treedt in werking op 1 januari 2016"},{"id":"e2","sourceId":"klip-delegation-decree-2014","passageId":"p-6bbb3682fb737d549841ac50","versionId":"1252735","versionStart":"2014-10-16","quote":"met uitzondering van artikel 3, 3°, dat in werking treedt op datum van inwerkingtreding van dit besluit."},{"id":"e3","sourceId":"klip-delegation-decree-2014","passageId":"p-8879b82f31bdca30659dc886","versionId":"1252733","quote":"Gelet op het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, artikel 13;"},{"id":"e4","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-0e11d027dbcbdd76896ee526","versionId":"1232225","versionStart":"2016-01-01","quote":"3° in het eerste lid, 4°, worden de woorden \"de invoering ervan in het KLIP\" vervangen door de zinsnede \"een PMKL, het vaststellen en invoeren ervan na goedkeuring door de Vlaamse Regering, het onderhoud en het gebruik ervan in het KLIP;\";"},{"id":"e5","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-ab9a8a2c2f9c0a34f8dbf1f1","versionId":"1232235","versionStart":"2016-01-01","quote":"De Vlaamse Regering bepaalt voor elk artikel van dit decreet, of voor onderdelen ervan, de datum van inwerkingtreding."},{"id":"e6","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-1b96f3a95dd53294d54c5f8f","versionId":"1232226","versionStart":"2016-01-01","quote":"« § 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het AGIV."},{"id":"e7","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-1b96f3a95dd53294d54c5f8f","versionId":"1232226","versionStart":"2016-01-01","quote":"De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren"}],"actor":{"text":"The Flemish Government, setting the entry into force of the KLIP amendment decree of 17 January 2014 on the basis of that decree's art. 13, which lets it set the date for each article or part of an article.","evidenceIds":["e3","e5"]},"action":{"text":"Puts the decree of 17 January 2014 amending the KLIP decree (handling of a plan request) into force.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 3, 3° of the amending decree enters into force on the date this government decree itself enters into force, not on 1 January 2016. Art. 3, 3° amends art. 4, first subparagraph, 4° of the KLIP decree so that the agency's task covers a PMKL, set and introduced after approval by the Flemish Government, its maintenance and its use in KLIP.","evidenceIds":["e2","e4"]}],"timing":[{"text":"1 January 2016 for the amending decree, except art. 3, 3°.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Context only, not a rule of this record: from 1 January 2016, art. 4 of the amending decree inserts a fee of EUR 10 per plan request submitted through KLIP, owed to the AGIV, which the Flemish Government may adjust or diversify; the fee rule is stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad.","evidenceIds":["e1","e6","e7"]}],"limitations":["Source: Flemish Government decree of 6 June 2014 (delegation for approving IMKL and PMKL and entry into force of the KLIP amendment of 17 January 2014) as archived from Codex Vlaanderen open data. The archived Codex metadata give the Gazette publication date 6 October 2014 (BSDatum, numac 2014036672) and a document start date of 16 October 2014, and Codex dates arts. 2 and 3 (version 1252735 for art. 2) from 16 October 2014. These are publisher metadata: the copy holds no entry-into-force article of the government decree itself, and the Gazette text is not archived, so the commencement date of art. 3, 3° of the amending decree (16 October 2014 on the Codex reading) is not verified against the Gazette.","Follow-up 10 December 2026, corrected 24 December 2026: the amending decree of 17 January 2014 is archived (klip-amendment-decree-2014-01-17, Codex, Gazette 10 February 2014) and was read: art. 3, 3° (PMKL) is quoted above and art. 13 is the delegation the government decree uses. Codex's version dates show every article of the amending decree, art. 3 included, from 1 January 2016, but Codex's commentary on art. 3 (version 1232225) states that art. 3, 3° entered into force on 16 October 2014 (BVR 6 June 2014, B.S. 6 October 2014), and its commentary on art. 13 (version 1232235) states that the decree enters into force on 1 January 2016 except art. 3, 3° on 16 October 2014. That commentary is publisher metadata, not law, and is consistent with art. 2 of the government decree; the 16 October 2014 date remains unverified against the Gazette. The register (REG-21d350fa) records the KLIP decree's art. 8 in its version from 1 January 2016, consistent with this commencement.","Context, not part of this commencement rule: art. 4 of the amending decree, in force from 1 January 2016 under art. 2 of this government decree, inserts a fee of EUR 10 per plan request owed to the AGIV, which the Flemish Government may adjust or diversify (e6, e7). The fee rule, its diversification by the fee decree of 8 September 2017 and its indexation from 1 February 2026 are stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad. The AGIV named in art. 4 is now 'het agentschap' in the current KLIP decree.","Historical commencement provision: it fixes a past date and creates no current duty by itself.","LR5 improvement 2026-12-24: the EUR 10 fee was removed from the title and kept in quantities only as marked context pointing to lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad, and the source notes now state the archived Codex Gazette date (6 October 2014) and Codex's commentary giving 16 October 2014 for art. 3, 3° (blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-01-01","evidenceIds":["e1","e2"],"note":"Art. 2 of the Flemish Government decree of 6 June 2014 puts the KLIP amendment decree of 17 January 2014 into force on 1 January 2016. The exception that the record states, Art. 3, 3° of the amendment decree, started earlier, with the decree of 6 June 2014 itself (Codex version start 16 October 2014)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336

- inputSha256: `59d306be599d12a4f65c203e7d4fe878557413002377cab6611e954465cead01`
- dependencyDigests: `{}`
- passages: klip-gigabit-decree-2026/p-e5cb1250b90df026b8b7c42e (context), klip-gigabit-decree-2026/p-6c2e4700eeceb3fa60c78fe8 (cited), klip-gigabit-decree-2026/p-94286962816dcaecb6dc3571 (context), klip-gigabit-decree-2026/p-cb4820bfce490430577c17b2 (context), klip-gigabit-decree-2026/p-2ae59d89dfe9c12d33e81543 (cited), klip-gigabit-decree-2026/p-5f9a3db7b647e54c1c042a2f (context), klip-gigabit-decree-2026-justel/p-68e40fe8727145a574c5e27e (context), klip-gigabit-decree-2026-justel/p-b8cf56478a2a57a4e7910082 (cited), klip-gigabit-decree-2026-justel/p-865059a9ee34950a3d90a619 (context), eu-gigabit-infrastructure-act-2024-1309/p-f7a2c15973eb6f728c58dfe2 (context), eu-gigabit-infrastructure-act-2024-1309/p-2a014a8e397da066df025d96 (cited), eu-gigabit-infrastructure-act-2024-1309/p-d54207350bf721a7c404980d (context), flemish-gipod-decree-2014/p-4ff74b44b45e4c0915ce7a94 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (cited), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-88e9e00094e7dfd85d4a4eb2 (context), flemish-gipod-decree-2014/p-8c6e08ff955c74c8fffb07a2 (cited), flemish-gipod-decree-2014/p-13b9fe3b0d9c112a2507b9a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336","kind":"deadline","title":"GIPOD decree art. 11/1, § 1, first and second subparagraphs (inserted by art. 16 of the decree of 3 July 2026, Gazette 13 July 2026, in force 23 July 2026 according to Codex and Justel; implements Regulation (EU) 2024/1309, applicable from 12 November 2025): for every work (werk: a planned occupation of the public road other than for ground works or events, art. 3, 13°) larger than 50 m² the initiatiefnemer, or the person it designates, enters a project request in GIPOD at the latest sixty days before the planned start, unless a coordination meeting it organised took place at the latest six months before the planned start; the municipality, domain managers, regular transport companies and cable and pipe operators whose cooperation zone overlaps the ground-works zone are invited","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"Aan hoofdstuk 5 van hetzelfde decreet, gewijzigd bij het decreet van 17 december 2021, wordt een artikel 11/1 toegevoegd, dat luidt als volgt:"},{"id":"e2","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"Voor elk werk dat groter is dan 50 m2, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk zestig dagen voor de geplande start van het werk."},{"id":"e3","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"Als uiterlijk zes maanden voor de geplande start van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid."},{"id":"e4","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen."},{"id":"e5","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"Als de samenwerkingszone van de volgende partijen overlapt met de grondwerkzone, nodigt de initiatiefnemer al de volgende partijen uit voor de coördinatievergadering:"},{"id":"e6","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"1° de gemeente in kwestie;\n2° de domeinbeheerders;\n3° de maatschappijen voor geregeld vervoer;\n4° de beheerders van kabels en leidingen."},{"id":"e7","sourceId":"klip-gigabit-decree-2026","passageId":"p-2ae59d89dfe9c12d33e81543","versionId":"1546563","versionStart":"2026-07-23","quote":"In artikel 2 van het GIPOD-decreet van 4 april 2014, gewijzigd bij het decreet van 10 november 2017, wordt het tweede lid opgeheven."},{"id":"e8","sourceId":"klip-gigabit-decree-2026-justel","passageId":"p-b8cf56478a2a57a4e7910082","quote":"Publicatie: 13 juli 2026"},{"id":"e9","sourceId":"klip-gigabit-decree-2026-justel","passageId":"p-b8cf56478a2a57a4e7910082","quote":"Inwerkingtreding : 23 juli 2026"},{"id":"e10","sourceId":"eu-gigabit-infrastructure-act-2024-1309","passageId":"p-2a014a8e397da066df025d96","quote":"2. Zij is van toepassing met ingang van 12 november 2025."},{"id":"e11","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;"},{"id":"e12","sourceId":"flemish-gipod-decree-2014","passageId":"p-99f3481021252dffe47169d6","versionId":"1546589","versionStart":"2026-07-23","quote":"7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;"},{"id":"e13","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;"},{"id":"e14","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;"},{"id":"e15","sourceId":"flemish-gipod-decree-2014","passageId":"p-8c6e08ff955c74c8fffb07a2","versionId":"1546595","versionStart":"2026-07-23","quote":"Voor elk werk dat groter is dan 50 m², geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk zestig dagen voor de geplande start van het werk."},{"id":"e16","sourceId":"flemish-gipod-decree-2014","passageId":"p-8c6e08ff955c74c8fffb07a2","versionId":"1546595","versionStart":"2026-07-23","quote":"Als uiterlijk zes maanden voor de geplande start van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid."}],"actor":{"text":"The initiatiefnemer of a work, or the natural or legal person it designated. The GIPOD decree defines the initiatiefnemer as the natural or legal person who carries out an occupation (inname) of the public road or has it carried out (art. 3, 7°).","evidenceIds":["e2","e11","e12"]},"action":{"text":"Enters a project request (projectaanvraag) in GIPOD for every work larger than 50 m²; the provision is inserted as art. 11/1 in chapter 5 of the GIPOD decree of 4 April 2014.","evidenceIds":["e1","e2","e7","e15"]},"conditions":[{"text":"The work is larger than 50 m². In the GIPOD decree a 'werk' is a planned occupation (inname) of the public road other than an occupation for ground works or events (art. 3, 13°), and an 'inname' is an activity that takes up a zone of the public road for ground works, urgent ground works, works or events (art. 3, 7°/0/1); works that occupy no public road are outside these definitions.","evidenceIds":["e2","e12","e13"]},{"text":"A project request (projectaanvraag) is a request by an initiatiefnemer to cooperate with other initiatiefnemers, in order to create a project in which ground works, works or both are carried out in a coordinated way (art. 3, 8°/2).","evidenceIds":["e14"]}],"exceptions":[{"text":"Exempt if a coordination meeting took place at the latest six months before the planned start of the works. The initiatiefnemer organises the meeting to align works in the ground-works zone and invites the municipality, the domain managers, the regular transport companies and the cable and pipe operators whose cooperation zone overlaps the ground-works zone.","evidenceIds":["e3","e4","e5","e6","e16"]}],"timing":[{"text":"At the latest sixty days before the planned start of the work.","evidenceIds":["e2","e15"]},{"text":"Art. 11/1 applies from 23 July 2026: the decree, published in the Gazette on 13 July 2026, has no entry-into-force article and Justel gives 23 July 2026. The Regulation it implements applies from 12 November 2025.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Threshold: work larger than 50 m²; sixty days; six months.","evidenceIds":["e2","e3"]}],"limitations":["Source: Flemish decree of 3 July 2026 implementing Regulation (EU) 2024/1309 (gigabit infrastructure), archived from Codex Vlaanderen open data (art. 16, version 1546570, dated from 23 July 2026) and, since 10 December 2026, as the Justel text (klip-gigabit-decree-2026-justel: Gazette 13 July 2026, p. 37195, numac 2026005305). The decree has no entry-into-force article (its last article, art. 23, repeals the decree of 10 November 2017); Justel gives 23 July 2026, the same date as Codex. Both dates are publisher metadata, not a provision of the decree; no source gives another date. Art. 16 inserts art. 11/1 into the GIPOD decree of 4 April 2014 ('hetzelfde decreet', identified through art. 9 of the amending decree); the consolidated GIPOD decree is archived separately (flemish-gipod-decree-2014); its art. 11/1, § 1 (Codex version 1546595, from 23 July 2026, no end date) has the same wording for the first and second subparagraphs (e15, e16), save that it writes 'm²' where the amending decree writes 'm2'. The Justel text of art. 16 has the same wording as the Codex text quoted here.","Regulation (EU) 2024/1309 (eu-gigabit-infrastructure-act-2024-1309, read 10 December 2026) applies from 12 November 2025 (art. 19(2)), with arts. 5(6) and 11(6) from 11 May 2024, art. 17 from 15 May 2024, art. 10(1) to (3) from 12 February 2026 and arts. 4(3), 6(1), 7(2) and (3) and 12(1) to (3) from 12 May 2026 (art. 19(3)). Its art. 5 (coordination of civil works) obliges public bodies and network operators whose civil works are wholly or partly publicly funded to meet reasonable written coordination requests, made as early as possible and at least one month before the final project is submitted for a permit, and lets Member States exempt civil works of limited size (for example by value, size or duration) or linked to national critical infrastructure (art. 5(5)). Reading, not stated in the decree: the 50 m² threshold and the critical-infrastructure clause of art. 11/1 use that option. The Flemish article goes further than the Regulation by applying to every initiatiefnemer of a work larger than 50 m²; nothing in the saved texts makes that a conflict, and the Regulation's dates do not make art. 11/1 apply before 23 July 2026.","Second opinion 10 December 2026: the definitions of the consolidated GIPOD decree (flemish-gipod-decree-2014, art. 3, Codex version 1546589 from 23 July 2026) were read and are quoted above: 'initiatiefnemer' (7°), 'inname' (7°/0/1), 'werk' (13°) and 'projectaanvraag' (8°/2). On those definitions art. 11/1 concerns planned occupations of the public road other than ground works or events, not building work on private ground that occupies no public road; ground works of category 1 have their own project-request rule in art. 11, which is not part of this proposition. 'Coördinatievergadering' and 'samenwerkingszone' are not defined in art. 3 (art. 10 describes the cooperation zone). Whether a small contractor is the initiatiefnemer of a given occupation (it 'carries out or has carried out' the occupation), how the 50 m² is measured and whether an exemption list exists remain unknown (as the register REG-21d350fa also notes).","'Uiterlijk zes maanden voor de geplande start' is read as a meeting held no later than six months before the start (that is, six months or more before); a reading of 'within the last six months' is grammatically less likely but not excluded. The wording is not interpreted further here. The Justel text of 13 July 2026 has the same wording, so the ambiguity is in the published text; it is a question of reading, not a conflict between sources, and Flie shows only advisory, dated help here.","Whether a project request entered fewer than sixty days ahead is refused, or what sanction applies, is not in the passage; the GIPOD decree's administrative sanctions chapter was not read.","LR5 improvement 2026-12-17: lk-bd9ab673-f35a-4d9b-8c72-15862cc4ad9f (art. 11/1, § 1 from the consolidated GIPOD decree) was merged into this record; the MERGED_FROM back-edge and the consolidated Codex passage p-8c6e08ff955c74c8fffb07a2 (version 1546595 from 23 July 2026) were added as e15 and e16, and the first limitation no longer says the consolidated text was not compared. The rest of the record was re-checked against art. 11/1, § 1, first and second subparagraphs, in that version and against art. 3 (version 1546589): no other change. The answer and linking terms of the third to fifth subparagraphs are in lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e9","e2"],"note":"Start of Art. 11/1 of the GIPOD Decree of 4 April 2014, inserted by Art. 16 of the Flemish Decree of 3 July 2026. That decree has no start clause; the date is the one Justel shows, and Codex gives the same version start. The definitions quoted from Art. 3 have the same version start."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"MERGED_FROM","target":"lk-bd9ab673-f35a-4d9b-8c72-15862cc4ad9f","evidenceIds":["e15","e16"],"note":"lk-bd9ab673-f35a-4d9b-8c72-15862cc4ad9f stated art. 11/1, § 1, first and second subparagraphs from the consolidated GIPOD decree (version 1546595) with the same quotations; it is merged into this record."}]}
```

## lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40

- inputSha256: `af6ab7f43cd22c8e5bc2d9c0e2863134427ce7a249d93dc46225e1fa50dee442`
- dependencyDigests: `{"lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336": "59d306be599d12a4f65c203e7d4fe878557413002377cab6611e954465cead01"}`
- passages: klip-gigabit-decree-2026/p-e5cb1250b90df026b8b7c42e (context), klip-gigabit-decree-2026/p-6c2e4700eeceb3fa60c78fe8 (cited), klip-gigabit-decree-2026/p-94286962816dcaecb6dc3571 (cited), klip-gigabit-decree-2026/p-c4110a3878ad382d57dbd65b (context), klip-gigabit-decree-2026-justel/p-68e40fe8727145a574c5e27e (context), klip-gigabit-decree-2026-justel/p-b8cf56478a2a57a4e7910082 (cited), klip-gigabit-decree-2026-justel/p-865059a9ee34950a3d90a619 (context), eu-gigabit-infrastructure-act-2024-1309/p-f7a2c15973eb6f728c58dfe2 (context), eu-gigabit-infrastructure-act-2024-1309/p-2a014a8e397da066df025d96 (cited), eu-gigabit-infrastructure-act-2024-1309/p-d54207350bf721a7c404980d (context), eu-gigabit-infrastructure-act-2024-1309/p-024aa56d348552ac9fabeb30 (context), eu-gigabit-infrastructure-act-2024-1309/p-3b09cc7daff7fd3d0fc3eb3c (cited), eu-gigabit-infrastructure-act-2024-1309/p-a71f8e2f43e79d90d83ed923 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (context), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-1f5ea6647be7806e4b7bd2a9 (context), flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (cited), flemish-gipod-decree-2014/p-2a9564610d4a8904a9140f25 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40","kind":"deadline","title":"GIPOD decree art. 11/1, § 1, third to fifth subparagraphs, and § 2 (inserted by the decree of 3 July 2026, Gazette 13 July 2026, in force 23 July 2026 according to Codex and Justel; implements Regulation (EU) 2024/1309, applicable from 12 November 2025): the initiatiefnemer who enters a project request sets a response term of at least twenty days and a term of at least fifty-five days for recipients who answered positively to couple a ground work, both counted from the day after the recipients received the request; no answer, or no coupling in time, counts as a negative answer; there is no duty to respond where the zone includes critical national or Flemish infrastructure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden."},{"id":"e2","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De termijn bedraagt minstens twintig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen."},{"id":"e3","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger."},{"id":"e4","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, een grondwerk moeten koppelen."},{"id":"e5","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De termijn bedraagt minstens vijfenvijftig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen."},{"id":"e6","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vierde lid, geldt dat als een negatief antwoord."},{"id":"e7","sourceId":"klip-gigabit-decree-2026","passageId":"p-94286962816dcaecb6dc3571","versionId":"1546570","versionStart":"2026-07-23","quote":"Er is geen verplichting om in te gaan op de projectaanvraag, vermeld in paragraaf 1, als de zone van de synergieaanvraag kritieke nationale of Vlaamse infrastructuur omvat."},{"id":"e8","sourceId":"klip-gigabit-decree-2026-justel","passageId":"p-b8cf56478a2a57a4e7910082","quote":"Publicatie: 13 juli 2026"},{"id":"e9","sourceId":"klip-gigabit-decree-2026-justel","passageId":"p-b8cf56478a2a57a4e7910082","quote":"Inwerkingtreding : 23 juli 2026"},{"id":"e10","sourceId":"eu-gigabit-infrastructure-act-2024-1309","passageId":"p-2a014a8e397da066df025d96","quote":"2. Zij is van toepassing met ingang van 12 november 2025."},{"id":"e11","sourceId":"eu-gigabit-infrastructure-act-2024-1309","passageId":"p-3b09cc7daff7fd3d0fc3eb3c","quote":"De lidstaten kunnen, op basis van naar behoren gerechtvaardigde en evenredige redenen, bepalen welke soorten civiele werken worden geacht van beperkte omvang te zijn, bijvoorbeeld in termen van waarde, grootte of duur, of verband houden met nationale kritieke infrastructuur, en kunnen worden vrijgesteld van de verplichting om civiele werken te coördineren op grond van lid 2."},{"id":"e12","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;"},{"id":"e13","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;"},{"id":"e14","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;"},{"id":"e15","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;"},{"id":"e16","sourceId":"flemish-gipod-decree-2014","passageId":"p-0d424b20f8ea420e5675c2cf","versionId":"1440061","versionStart":"2022-01-01","quote":"Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt."},{"id":"e17","sourceId":"flemish-gipod-decree-2014","passageId":"p-0d424b20f8ea420e5675c2cf","versionId":"1440061","versionStart":"2022-01-01","quote":"De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag."}],"actor":{"text":"The initiatiefnemer who enters the project request in GIPOD; the recipients of the project request. On the reading of art. 10 of the GIPOD decree (not stated in art. 11/1), the recipients are the initiatiefnemers whose cooperation zone covers the zone of the project request.","evidenceIds":["e1","e4","e16","e17"]},"action":{"text":"The initiatiefnemer sets the term in which recipients must answer and the term in which recipients that answered positively must couple a ground work; recipients answer and, if positive, couple a ground work within those terms.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The project request is the one of § 1, entered for a 'werk' larger than 50 m²: in the GIPOD decree a planned occupation of the public road other than for ground works or events (art. 3, 13°); a project request is a request to cooperate with other initiatiefnemers to carry out ground works, works or both in a coordinated way (art. 3, 8°/2).","evidenceIds":["e1","e13","e15"]}],"exceptions":[{"text":"There is no obligation to respond to the project request where the zone includes critical national or Flemish infrastructure. The GIPOD decree defines critical national infrastructure as the infrastructure designated as critical under the Act of 1 July 2011 on the security and protection of critical infrastructures (art. 3, 7°/1); it does not define Flemish critical infrastructure, for which the Flemish Government may draw up a list. The clause names the zone of the 'synergieaanvraag', which the decree defines separately as a request to cooperate in order to create a synergy (art. 3, 10°); it is read here as the zone of the project request. Regulation (EU) 2024/1309 lets Member States exempt civil works linked to national critical infrastructure from the coordination duty (art. 5(5)); reading: the Flemish clause uses that option.","evidenceIds":["e7","e11","e12","e14"]}],"timing":[{"text":"Response term: at least twenty days after the day on which the recipients received the project request; no answer within it counts as a negative answer.","evidenceIds":["e2","e3"]},{"text":"Coupling term: at least fifty-five days after the day on which the recipients received the project request; no coupling within it by a recipient that answered positively counts as a negative answer.","evidenceIds":["e5","e6"]},{"text":"Art. 11/1 applies from 23 July 2026: the decree, published in the Gazette on 13 July 2026, has no entry-into-force article and Justel gives 23 July 2026. The Regulation it implements applies from 12 November 2025.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Minimum terms of 20 and 55 days, counted from the day after the recipients received the project request.","evidenceIds":["e2","e5"]}],"limitations":["Source: Flemish decree of 3 July 2026 implementing Regulation (EU) 2024/1309 (gigabit infrastructure), archived from Codex Vlaanderen open data (art. 16, version 1546570, dated from 23 July 2026) and, since 10 December 2026, as the Justel text (klip-gigabit-decree-2026-justel: Gazette 13 July 2026, p. 37195, numac 2026005305). The decree has no entry-into-force article (its last article, art. 23, repeals the decree of 10 November 2017); Justel gives 23 July 2026, the same date as Codex. Both dates are publisher metadata, not a provision of the decree; no source gives another date. Art. 16 inserts art. 11/1 into the GIPOD decree of 4 April 2014 ('hetzelfde decreet', identified through art. 9 of the amending decree); the consolidated GIPOD decree is archived separately (flemish-gipod-decree-2014) and its art. 11/1 (Codex version 1546595 from 23 July 2026, no later or future version in the copy) was compared on 24 December 2026: it has the same wording as the quoted text of art. 16, including 'projectvraag' and 'synergieaanvraag'. The Justel text of art. 16 has the same wording as the Codex text quoted here.","Regulation (EU) 2024/1309 (eu-gigabit-infrastructure-act-2024-1309, read 10 December 2026) applies from 12 November 2025 (art. 19(2)), with arts. 5(6) and 11(6) from 11 May 2024, art. 17 from 15 May 2024, art. 10(1) to (3) from 12 February 2026 and arts. 4(3), 6(1), 7(2) and (3) and 12(1) to (3) from 12 May 2026 (art. 19(3)). Its art. 5 (coordination of civil works) obliges public bodies and network operators whose civil works are wholly or partly publicly funded to meet reasonable written coordination requests, made as early as possible and at least one month before the final project is submitted for a permit, and lets Member States exempt civil works of limited size (for example by value, size or duration) or linked to national critical infrastructure (art. 5(5)). Reading, not stated in the decree: the 50 m² threshold and the critical-infrastructure clause of art. 11/1 use that option. The Flemish article goes further than the Regulation by applying to every initiatiefnemer of a work larger than 50 m²; nothing in the saved texts makes that a conflict, and the Regulation's dates do not make art. 11/1 apply before 23 July 2026.","Second opinion 10 December 2026: the definitions of the consolidated GIPOD decree (flemish-gipod-decree-2014, art. 3, Codex version 1546589 from 23 July 2026) were read; 'werk' (13°), 'projectaanvraag' (8°/2), 'synergieaanvraag' (10°) and 'kritieke nationale infrastructuur' (7°/1) are quoted above, and 'initiatiefnemer' is the natural or legal person who carries out an occupation of the public road or has it carried out (7°). On those definitions art. 11/1 concerns planned occupations of the public road other than ground works or events. Who the 'recipients' of a project request are is not stated in art. 11/1; art. 10 of the GIPOD decree (Codex version 1440061 from 1 January 2022, read 24 December 2026) makes every initiatiefnemer enter a cooperation zone covering at least its existing operating area, that zone determines the area for which it receives cooperation requests, and a cooperation request can be a project request (e16, e17); reading, not stated in the text: the recipients are the initiatiefnemers whose cooperation zone covers the zone of the project request; whether a small contractor is an initiatiefnemer or a recipient in a given case, and how the 50 m² is measured, remain unknown (as the register REG-21d350fa also notes).","The fourth subparagraph says 'projectvraag' and § 2 says 'synergieaanvraag' where the rest of the article says 'projectaanvraag'. 'Projectvraag' is not a defined term and is read as a drafting variation. 'Synergieaanvraag' is a separately defined term of the GIPOD decree (art. 3, 10°: a request to cooperate in order to create a synergy), different from 'projectaanvraag' (art. 3, 8°/2); § 2 is read here as meaning the zone of the project request of § 1, which the text does not say and which is not verified. The Justel text of 13 July 2026 has the same words, so they are the published wording, not a Codex transcription error.","'Kritieke nationale infrastructuur' is defined in art. 3, 7°/1 of the GIPOD decree by reference to the Act of 1 July 2011, which was not read for this proposition; which infrastructure is designated under it is not public knowledge in the saved texts. Flemish critical infrastructure is not defined; the Flemish Government may draw up a list, which is not archived.","LR5 improvement 2026-12-24: added art. 10 of the GIPOD decree as the basis for who receives a project request, recorded the comparison with the consolidated art. 11/1, and added a DEPENDS_ON edge to lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, which states the triggering duty of art. 11/1, § 1, first subparagraph (blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-23","evidenceIds":["e9","e1"],"note":"Start of Art. 11/1 of the GIPOD Decree of 4 April 2014, inserted by Art. 16 of the Flemish Decree of 3 July 2026. That decree has no start clause; the date is the one Justel shows, and Codex gives the same version start. Art. 10, used to identify the recipients, is older (version of 1 January 2022)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336","evidenceIds":["e1"],"note":"The terms apply to the project request 'vermeld in het eerste lid' of art. 11/1, § 1, whose duty to enter it for every work larger than 50 m² is stated in lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336."}]}
```

## lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb

- inputSha256: `c6b330355cdfc43c22717eae317cc216338d63d192f4eb20c977f50d82ad4b9b`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-3e56931c129aa21cdc0b316e (context), pipelines-act-1965/p-60d3ca0162820a8fb22442f2 (cited), pipelines-act-1965/p-ba6a0cbb4b4516e1cb61d956 (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-106075a4d6f6db30207f0222 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), pipelines-works-royal-decree-1988/p-cfa2db442a03726a42c2d2b1 (context), pipelines-works-royal-decree-1988/p-23a10ca2bb29e9230b5493b4 (cited), pipelines-works-royal-decree-1988/p-23be97f8ecf0ecb2ea793b70 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb","kind":"financial","title":"Act of 12 April 1965 on the transport of gaseous and other products by pipeline, art. 19: breach \"(van artikel 22)\" of the Act and of the decrees implementing it is punished with eight days to one month of imprisonment and a fine of €2.48 to €2,478.94 (nominal amounts), or one of these; on recidivism the fine is doubled and imprisonment is fifteen days to three years; Book I of the Criminal Code, including chapter VII and art. 85, applies; arts. 523 and 525 of the Criminal Code apply to intentional damage to or destruction of any gas transport installation; for facts from 1 September 2026, Criminal Code Book I art. 78, § 1 reads the penalty as a level 1 penalty with the fine amounts multiplied by 8 (€19.84 to €19,831.52), and for earlier facts the fine is increased by the surcharge decimes applicable at the time of the facts","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-60d3ca0162820a8fb22442f2","quote":"van deze wet en van de besluiten gesteld tot uitvoering van deze wet wordt gestraft met gevangenisstraf van acht dagen tot een maand en met geldboete van [1 2,48 euro tot 2.478,94 euro ]1, of met"},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-60d3ca0162820a8fb22442f2","quote":"In geval van herhaling wordt de geldboete verdubbeld en wordt de overtreder gestraft met gevangenisstraf van vijftien dagen tot drie jaar."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-60d3ca0162820a8fb22442f2","quote":"De bepalingen van het Eerste Boek van het Strafwetboek met inbegrip van hoofdstuk VII en artikel 85 zijn toepasselijk op de in het eerste lid bedoelde overtredingen."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-60d3ca0162820a8fb22442f2","quote":"De artikelen 523 en 525 van het Strafwetboek zijn toepasselijk op de opzettelijke beschadiging of vernieling van eender welke gasvervoerinstallatie."},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-60d3ca0162820a8fb22442f2","quote":"W 2012-01-08/02, art. 98, 029; Inwerkingtreding : 21-01-2012"},{"id":"e6","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e7","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1"},{"id":"e8","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek."},{"id":"e9","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen"},{"id":"e10","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-2c025f9cf55afa75c207eb8e","quote":"legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald."},{"id":"e11","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e12","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-23a10ca2bb29e9230b5493b4","quote":"Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8"}],"actor":{"text":"Whoever commits a breach covered by art. 19, first paragraph; for intentional damage to or destruction of a gas transport installation, the perpetrator under arts. 523 and 525 of the Criminal Code.","evidenceIds":["e1","e4"]},"action":{"text":"Breach of the Act and of its implementing decrees, which include the royal decree of 21 September 1988 (based on art. 16, first paragraph, 8°), is punished with imprisonment and a fine, or one of these; on recidivism the fine is doubled and the imprisonment raised.","evidenceIds":["e1","e2","e12"]},"conditions":[{"text":"Book I of the Criminal Code, including chapter VII and art. 85, applies to the offences of the first paragraph; the new Book I applies to offences under special laws unless they provide otherwise (Criminal Code art. 77).","evidenceIds":["e3","e6"]},{"text":"Arts. 523 and 525 of the Criminal Code apply to intentional damage to or destruction of any gas transport installation.","evidenceIds":["e4"]}],"timing":[{"text":"The Act of 29 February 2024 introducing Book I of the Criminal Code entered into force on 1 September 2026; for facts from that date art. 78 applies, and for facts before it the fine is increased by the surcharge decimes applicable at the time of the facts (Act of 5 March 1952).","evidenceIds":["e11","e8","e9"]},{"text":"The fine amounts in euro were set by the act of 8 January 2012, art. 98, in force 21 January 2012, according to the Justel note.","evidenceIds":["e5"]}],"quantities":[{"text":"Nominal penalty in art. 19: eight days to one month of imprisonment and a fine of €2.48 to €2,478.94, or one of these; on recidivism the fine is doubled and imprisonment is fifteen days to three years.","evidenceIds":["e1","e2"]},{"text":"For facts from 1 September 2026: Criminal Code art. 78, § 1 reads a special-law penalty whose maximum is eight days to twelve months of imprisonment as a level 1 penalty; the minimum and maximum fine are the special-law amounts multiplied by 8, giving €19.84 to €19,831.52; the judge may not impose a heavier penalty than the special law provides (§ 6).","evidenceIds":["e7","e8","e10"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Belgian Official Gazette 7 May 1965, numac 1965041214, in force 17 June 1965), Justel consolidation with text updates to 20 July 2026, as archived by the project (SHA-256 b9226473…5feec8e8), plain text without version IDs. The title note marks the Act repealed for the Walloon Region as regards environmental protection for installations covered by the decree of 11 March 1999; its effect on the cited articles was not verified. Amendment notes are as printed in the copy; the authentic Gazette texts were not verified.","In art. 19 the words \"(van artikel 22)\", inserted by the act of 29 April 1999, leave open whether the article covers every implementing decree or only art. 22 and its decrees; that reading, who the offender is for a given breach of the 1988 decree, how this criminal penalty relates to the administrative fine of art. 17/2, § 1, 2° (lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed), how art. 78 reads the recidivism penalty (up to three years' imprisonment), the other consequences of art. 78 (§§ 3-5 on attempt, chapter VII and mitigating circumstances, which art. 19, second paragraph, bears on), and how the references to arts. 523 and 525 and to chapter VII and art. 85 of the Criminal Code read after the new Criminal Code entered into force were not established.","Context: art. 20/1, § 2 lets the King set criminal penalties of at most six months' imprisonment and a fine of €495.79 for provisions of implementing decrees He designates. The archived text of the royal decree of 21 September 1988 contains no article designating provisions for criminal penalties under art. 20/1, § 2. Justel's list of the 185 implementing decrees of the Act (`pipelines-act-1965-implementing-decrees-list`, a secondary source giving titles only, saved 10 December 2026) shows no decree made under art. 20/1, § 2; the only penalty decree in it is the royal decree of 15 March 1966 on penalties for breaches of gas-transport commitments, which predates art. 20/1 and, per the archive note of 10 December 2026, rests on art. 16, 7°. Such a designation may not exist; its absence is not proven. The cap is not converted under art. 78 here because no penalty set under it was found.","LR5 improvement 2026-12-24: split from the compound record lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined five provisions with different actors and legal effects: the art. 16, first paragraph, 8° delegation (lk-a37fed2c-3073-4429-8cbd-089bfa93da3f), the art. 17/2, § 1 administrative fine (lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed) and the art. 19 criminal penalty (lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb); art. 17/1, § 2 and art. 20/1, § 2 are kept as context. Quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e11","e7","e8"],"note":"Latest start among the parts: Art. 78 of the new Book I of the Criminal Code, under Art. 38 of the Act of 29 February 2024 as amended. The penalty in Art. 19 of the Act of 12 April 1965 has applied in its euro wording since 21 January 2012; for facts before 1 September 2026 the record gives the older surcharge rule. How the references in Art. 19 to the old Criminal Code now read is not established."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 19 (criminal penalty for breaching the Act and its implementing decrees, recidivism, arts. 523 and 525), read under Criminal Code art. 78."}]}
```

## lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31

- inputSha256: `4a7b00f5dc110543224dff7189f02e21678a3b518945a6a28f0a173682627f01`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-d8a999ae06461bc0ec502cde (context), pipelines-act-1965/p-a3a03e43e7e0f39852745745 (cited), pipelines-act-1965/p-501d06a2775a9bbc231b24fe (context), pipelines-act-1965/p-949b442a216388765b8a7ec6 (context), pipelines-act-1965/p-f833bfac94260ffd2dc02151 (cited), pipelines-act-1965/p-5602acb4b04c73924e25b6e3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31","kind":"deadline","title":"Gas Act of 12 April 1965, art. 12 (as replaced by the act of 8 May 2014, from 1 March 2017): the owner of private land burdened with the art. 11 easement, or the person entitled to build on it or to enclose it with an impenetrable wall or fence, may require the transport installations to be moved or, if necessary, removed at the cost of the easement holder, but must notify the easement holder in writing at least six months before starting the intended works; if they build without requiring a move, the easement holder keeps the right to supervise the installations and carry out the works needed for their operation, maintenance and repair","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"De vervoerinstallaties moeten worden verplaatst of, zo nodig, weggenomen op verzoek van de eigenaar van het bezwaarde erf of van degene die het recht heeft om er bouwwerken op uit te voeren of om het te omsluiten met een ondoordringbare muur of omheining."},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"De kosten veroorzaakt door het verplaatsen of wegnemen van de vervoerinstallaties komen ten laste van de gerechtigde op de erfdienstbaarheid; echter, de in het derde lid vermelde personen moeten minstens zes maanden voor zij de voorgenomen werken aanvangen, de gerechtigde op de erfdienstbaarheid hiervan schriftelijk verwittigen."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"Indien de betrokkenen waarvan sprake in het derde lid dit recht uitoefenen zonder de verplaatsing of het wegnemen van de vervoerinstallaties te eisen, behoudt de gerechtigde op de erfdienstbaarheid het recht om het toezicht op deze installaties uit te oefenen en om de werken uit te voeren die nodig zijn voor hun werking, hun onderhoud en hun herstelling."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-a3a03e43e7e0f39852745745","quote":"<W 2014-05-08/23, art. 26, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1"},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-f833bfac94260ffd2dc02151","quote":"\"ondoordringbare muur\" : de muur die bestemd is om de toegang tot een private grond te verhinderen;"},{"id":"e6","sourceId":"pipelines-act-1965","passageId":"p-f833bfac94260ffd2dc02151","quote":"\"ondoordringbare omheining\" : de omheining gelijkwaardig aan een muur bestemd om de toegang tot een private grond te verhinderen."},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-f833bfac94260ffd2dc02151","quote":"De omheiningen van weilanden, velden of bossen worden, ongeacht het gebruikte materiaal, niet beschouwd als ondoordringbare omheiningen."}],"actor":{"text":"The owner of private land burdened with the gas transport easement, or the person entitled to build on it or to enclose it with an impenetrable wall or fence.","evidenceIds":["e1"]},"action":{"text":"Notifies the easement holder (the transport operator) in writing before starting the intended works, and may require the installations to be moved or removed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If they build or enclose without requiring a move, the easement holder keeps the right to supervise the installations and to carry out works for their operation, maintenance and repair.","evidenceIds":["e3"]},{"text":"An impenetrable wall is a wall intended to prevent access to private land; an impenetrable fence is a fence equivalent to a wall intended to prevent access to private land; fences of meadows, fields or woods are never impenetrable fences, whatever the material (art. 1, 72° and 73°).","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Written notice at least six months before the intended works start. Art. 12 in this wording since 1 March 2017 (act of 8 May 2014, art. 26).","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Costs of moving or removing the installations are borne by the easement holder.","evidenceIds":["e2"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Gas Act), consolidated Dutch text from the Justel database as archived (SHA-256 b9226473…f8e8; text updated to 20 July 2026 according to the title note). The archived extraction carries no version dates or IDs for this article. The act's scope is set by art. 2 (transport installations for supplying distribution system operators, large end customers of at least one million m³ per year, transit and the other listed purposes; hydrogen transport excluded by art. 2, § 5); it does not cover local distribution networks, which are regional matters. The authentic Belgian Official Gazette text and the other implementing royal decrees were not read. Follow-up 10 December 2026: the royal decree of 21 September 1988 on works near transport installations (pipelines-works-royal-decree-1988) was read; it sets a protected zone of 15 metres on either side of the installations, consultation of the central contact point, notice to the transport operators, trial trenches and a signed record before works in the zone, and is covered by separate propositions (lk-e2500539, lk-09c76cb5, lk-608832f4, lk-304408ba (split into lk-844199d1, lk-098a2972 and lk-7957585d), lk-414514ef, lk-80ae8983, lk-dfe85876). The Justel extraction shows replacement characters (�) for some accented letters and no cleaner copy is archived, so affected sentences are described rather than quoted.","The notice duty is that of the owner or person entitled to build; whether a contractor acting for them may or must send it was not established. The royal decree setting the purchase-request period of art. 12, first paragraph was not identified in the archive (10 December 2026).","LR5 improvement 2026-12-24: the purchase request of art. 12, first and second paragraphs (the owner of the burdened private land may, within a period set by the King, notify the minister that it asks the easement holder to buy the occupied part of the land; failing an amicable sale with the permit holder, art. 14 applies; passage p-a3a03e43e7e0f39852745745) is an independent right, not a condition of the move or removal request, and is no longer listed as a condition. The actor no longer adds the owner's contractor, which the text does not name. Added the definitions of impenetrable wall and fence (art. 1, 72° and 73°), under which fences of meadows, fields or woods never count.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-03-01","evidenceIds":["e4"],"note":"Start of the present Art. 12 of the Act of 12 April 1965, replaced by Art. 26 of the Act of 8 May 2014 (Justel marker, which names the Royal Decree of 1 December 2016). The definitions quoted from Art. 1 started earlier, on 14 June 2014. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281

- inputSha256: `92442f6361ab4a1c3dc2042aad49d6fcffb0528d665f0745bd717add2dd43bc5`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-819c7dab541423cbc8eb333a (context), pipelines-act-1965/p-cc91632bf9e2dcbf906b81a5 (cited), pipelines-act-1965/p-d8a992b53d90a8d0e00b9176 (context), pipelines-act-1965/p-c47fc768b94e8c3962c1ae22 (context), pipelines-act-1965/p-87b9a7e1ae44ef51c2ebc0cc (cited), pipelines-act-1965/p-7aecb89bbd5086c5ac79e779 (context), pipelines-act-1965/p-12e29a511cc5fc53a9f5da48 (context), pipelines-act-1965/p-21ff3b2bb7fa13d8b42af425 (cited), pipelines-act-1965/p-d97d61ab7b28f7dd6632fde3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281","kind":"financial","title":"Gas Act of 12 April 1965, art. 9, third paragraph: the State, province and municipality have the same right as the King under the second paragraph to have the location or route of gas transport installations on their public domain changed; the changes are at the cost of the operator where imposed for public safety, landscape protection, a public service, waterways, canals and public roads, or changes in access to properties along the public road, and otherwise at the cost of the State, province or municipality, which may then ask for a prior price estimate and, if the price is disputed, carry out the works themselves","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"heeft het recht alle werken uit te voeren, onder, op of boven het openbaar domein, die nodig zijn voor de oprichting, de werking en het onderhoud in goede staat van de gasvervoerinstallaties."},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"en met inachtneming van alle ter zake geldende wets- en verordeningsbepalingen."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"Ditzelfde recht bezitten ook de Staat, de provincie en de gemeente ten aanzien van de gasvervoerinstallaties op hun openbaar domein opgericht."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"De aldus verrichte wijzigingen geschieden op kosten van degene die de gasvervoerinstallatie exploiteert, indien zij zijn opgelegd hetzij terwille van de openbare veiligheid, hetzij terwille van de vrijwaring van het landschapsschoon, hetzij in het belang van een openbare dienst of van de waterlopen, kanalen en openbare wegen, hetzij wegens verandering in de toegangen tot de eigendommen gelegen langs de openbare weg."},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"In de andere gevallen komen de kosten ten laste van de Staat, de provincie of de gemeente; deze laatste kunnen dan een voorafgaande prijsberekening vragen; als er onenigheid is over de prijs van de uit te voeren werken, kunnen zij ze zelf uitvoeren."},{"id":"e6","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"heeft het Grondwettelijk Hof het achtste tot elfde lid van artikel 9 vernietigd"},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"Wanneer 's lands belang het vereist, heeft de Koning het recht de ligging of het"},{"id":"e8","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"De kosten van deze wijzigingen komen ten laste van degene die de gasvervoerinstallatie exploiteert."},{"id":"e9","sourceId":"pipelines-act-1965","passageId":"p-87b9a7e1ae44ef51c2ebc0cc","quote":"(NOTA : Art. 9 ; 13 ; 15/1 gewijzigd met ingang op een onbepaalde datum bij W 2014-05-08/23, art. 23; 27; 28, 035; Inwerkingtreding"},{"id":"e10","sourceId":"pipelines-act-1965","passageId":"p-21ff3b2bb7fa13d8b42af425","quote":"de procedure en de formaliteiten die in acht moeten worden genomen bij elk in artikel 9 bedoeld gebruik van het openbaar domein, of wanneer de centrale, provinciale of gemeentelijke overheden, overeenkomstig hetzelfde artikel, de op hun openbaar domein aangelegde vervoerinstallaties willen doen wijzigen;"},{"id":"e11","sourceId":"pipelines-act-1965","passageId":"p-cc91632bf9e2dcbf906b81a5","quote":"<W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>"}],"actor":{"text":"The operator of the gas transport installation (cost bearer; under the first paragraph the holder of a transport permit carries out its works on the public domain in accordance with the permit conditions and all applicable laws and regulations) and the State, province or municipality on whose public domain the installation lies.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Where the public authority has the location or route of a transport installation on its public domain changed for one of the listed reasons (including public roads and waterways), the operator bears the cost; in other cases the authority bears it.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Second paragraph: where the national interest requires it, the King may have the location or route of the gas transport installation and the related works changed, at the operator's cost. The 'same right' of the State, province and municipality in the third paragraph is this right, for installations on their own public domain.","evidenceIds":["e7","e8","e3"]},{"text":"Art. 16, first paragraph, 3°: the King sets the procedure and formalities for each use of the public domain under art. 9 and for the case where central, provincial or municipal authorities want to have installations on their public domain changed.","evidenceIds":["e10"]}],"exceptions":[{"text":"In the other cases the cost is borne by the State, province or municipality, which may ask for a prior price estimate and, if the price is disputed, carry out the works itself.","evidenceIds":["e5"]}],"timing":[{"text":"The Justel note records that the Constitutional Court annulled the eighth to eleventh paragraphs of art. 9 (inserted in 2014) in so far as they apply to regional public domain; the three paragraphs quoted here are the first to third paragraphs shown in the archived text, not the annulled ones.","evidenceIds":["e6"]},{"text":"The title note of the archived text says arts. 9, 13 and 15/1 are amended by the act of 8 May 2014, arts. 23, 27 and 28, with effect from a date not yet fixed; the three paragraphs stated here are the text shown as in force, and the amended version is future law without an entry-into-force date in the archived text.","evidenceIds":["e9"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Gas Act), consolidated Dutch text from the Justel database as archived (SHA-256 b9226473…f8e8; text updated to 20 July 2026 according to the title note). The archived extraction carries no version dates or IDs for this article. The act's scope is set by art. 2 (transport installations for supplying distribution system operators, large end customers of at least one million m³ per year, transit and the other listed purposes; hydrogen transport excluded by art. 2, § 5); it does not cover local distribution networks, which are regional matters. The authentic Belgian Official Gazette text and the other implementing royal decrees were not read. Follow-up 10 December 2026: the royal decree of 21 September 1988 on works near transport installations (pipelines-works-royal-decree-1988) was read; it sets a protected zone of 15 metres on either side of the installations, consultation of the central contact point, notice to the transport operators, trial trenches and a signed record before works in the zone, and is covered by separate propositions (lk-e2500539, lk-09c76cb5, lk-608832f4, lk-304408ba (split into lk-844199d1, lk-098a2972 and lk-7957585d), lk-414514ef, lk-80ae8983, lk-dfe85876). The Justel extraction shows replacement characters (�) for some accented letters and no cleaner copy is archived, so affected sentences are described rather than quoted.","The archived text shows art. 9 with three paragraphs and a note that the Constitutional Court (judgment 08/2016 of 21 January 2016) annulled the eighth to eleventh paragraphs inserted by the act of 8 May 2014 in so far as they apply to regional public domain; the title note says arts. 9, 13 and 15/1 were amended by that act with effect from a date not yet fixed. The cost-allocation rules for relocations (definitions in art. 1, 47°-49°, and the compensation fund of art. 13/1) were not read in full. How the paragraphs in force relate to the inserted, partly annulled paragraphs was not established.","Relevant to a road-works contractor only indirectly: who pays for moving a transport pipeline in a public road project is settled between the authority and the operator.","LR5 improvement 2026-12-24: narrowed to the third paragraph of art. 9 (relocation at the request of the State, province or municipality and its cost), following the review finding that the first paragraph is a different rule: the first paragraph gives the holder of a transport permit the right to carry out all works under, on or above the public domain needed to build, operate and maintain gas transport installations, in accordance with the permit conditions and all applicable laws and regulations; it is kept only as context for the actor and is no longer stated as a condition of the cost rule. Added the title note on the future-law amendment of 2014 (e9) and art. 16, first paragraph, 3° (e10); implementing decrees under art. 16, 3° were not read, and point 3° is repealed for the Brussels-Capital Region as regards worksites.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-06-05","evidenceIds":["e11"],"note":"Latest amendment marker in the quoted part of Art. 9 of the Act of 12 April 1965: it is on the first paragraph, which the record uses for the permit holder. The cost rule in the third paragraph has no marker and may be older. The change of Art. 9 by Art. 23 of the Act of 8 May 2014 has no start date in the archived text and is not covered by this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed

- inputSha256: `1f0aa0b1ae8b62f259d5e7e65ad246a44bc3e20e5c9117b4568bbe2c9f53ea98`
- dependencyDigests: `{}`
- passages: pipelines-act-1965/p-b5ffa2b7f18fd23bd3d7e4b3 (context), pipelines-act-1965/p-2f9ca5aeefd788a3ff215383 (cited), pipelines-act-1965/p-dfbde299ea804137a1d591a7 (context), pipelines-works-royal-decree-1988/p-cfa2db442a03726a42c2d2b1 (context), pipelines-works-royal-decree-1988/p-23a10ca2bb29e9230b5493b4 (cited), pipelines-works-royal-decree-1988/p-23be97f8ecf0ecb2ea793b70 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed","kind":"financial","title":"Act of 12 April 1965 on the transport of gaseous and other products by pipeline, art. 17/2, § 1, 2° (inserted by the act of 8 May 2014, in force 14 June 2014): whoever breaches the Act or one of its implementing decrees taken on the basis of arts. 16 and 17 (such as the royal decree of 21 September 1988 on works near transport installations, based on art. 16, first paragraph, 8°) is punished with an administrative fine of €50 to €20,000; for concurrent offences the fines are added up without exceeding four times the maximum, and undertakings are civilly liable for the fines imposed on their directors, managers or agents; an appeal lies to the Brussels court of first instance and suspends the decision","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"De volgende personen worden bestraft met een administratieve geldboete van 50 tot 20.000 euro :"},{"id":"e2","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"zij die de bepalingen van deze wet of een van de uitvoeringsbesluiten ervan die genomen zijn op basis van de artikelen 16 en 17 overtreden."},{"id":"e3","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"In geval van samenloop van inbreuken worden de bedragen van de administratieve boetes bij elkaar opgeteld, zonder dat hun totaal het vierdubbele van het maximum voorzien in het eerste lid kan overschrijden."},{"id":"e4","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"De ondernemingen zijn burgerlijk aansprakelijk voor de geldboetes waartoe hun beheerders, zaakvoerders of mandatarissen voor dergelijke inbreuken veroordeeld worden."},{"id":"e5","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"Ingevoegd bij W 2014-05-08/23, art. 37, 035; Inwerkingtreding : 14-06-2014"},{"id":"e6","sourceId":"pipelines-works-royal-decree-1988","passageId":"p-23a10ca2bb29e9230b5493b4","quote":"Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8"},{"id":"e7","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"kan binnen de door de Koning bepaalde termijn voor betaling van de geldboete, bij de rechtbank van eerste aanleg van Brussel beroep aantekenen tegen de beslissing om een geldboete op te leggen."},{"id":"e8","sourceId":"pipelines-act-1965","passageId":"p-2f9ca5aeefd788a3ff215383","quote":"Het beroep schorst de uitvoering van de beslissing."}],"actor":{"text":"Anyone who breaches the Act or an implementing decree based on arts. 16 and 17; undertakings are civilly liable for the fines of their directors, managers or agents.","evidenceIds":["e2","e4"]},"action":{"text":"Is punishable with an administrative fine for breaching the Act or an implementing decree based on arts. 16 and 17, which includes the royal decree of 21 September 1988 (based on art. 16, first paragraph, 8°).","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"For concurrent offences the administrative fines are added up, but their total may not exceed four times the maximum of the first paragraph.","evidenceIds":["e3"]}],"timing":[{"text":"Art. 17/2 inserted by the act of 8 May 2014, art. 37, in force 14 June 2014 according to the Justel note; the person fined may appeal to the Brussels court of first instance within the period the King sets for payment, and the appeal suspends the decision.","evidenceIds":["e5","e7","e8"]}],"quantities":[{"text":"Administrative fine of €50 to €20,000; total for concurrent offences at most four times the maximum (€80,000).","evidenceIds":["e1","e3"]}],"limitations":["Source: Act of 12 April 1965 on the transport of gaseous and other products by pipeline (Belgian Official Gazette 7 May 1965, numac 1965041214, in force 17 June 1965), Justel consolidation with text updates to 20 July 2026, as archived by the project (SHA-256 b9226473…5feec8e8), plain text without version IDs. The title note marks the Act repealed for the Walloon Region as regards environmental protection for installations covered by the decree of 11 March 1999; its effect on the cited articles was not verified. Amendment notes are as printed in the copy; the authentic Gazette texts were not verified.","Not established: who the offender is for a given breach of the 1988 decree (client, designer or contractor), how this administrative fine relates to the criminal penalty of art. 19 for the same facts (lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb), which officials the King has designated under § 2, and the period and payment rules set by the King (§§ 3-4). § 2/1 allows a warning to stop the act under art. XV.31 of the Code of Economic Law. § 4, last paragraph, declares Book I of the Criminal Code applicable, including chapter VII and art. 85; how that reference reads after the new Book I entered into force on 1 September 2026, and whether Criminal Code art. 78 has any bearing on this administrative fine, were not established; the amounts are stated as printed in the Act.","LR5 improvement 2026-12-24: split from the compound record lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined five provisions with different actors and legal effects: the art. 16, first paragraph, 8° delegation (lk-a37fed2c-3073-4429-8cbd-089bfa93da3f), the art. 17/2, § 1 administrative fine (lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed) and the art. 19 criminal penalty (lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb); art. 17/1, § 2 and art. 20/1, § 2 are kept as context. Quotations re-checked against the archived text.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, vehicle or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-06-14","evidenceIds":["e5"],"note":"Start of Art. 17/2 of the Act of 12 April 1965, inserted by Art. 37 of the Act of 8 May 2014 (Justel marker). The later insertion of § 2/1 on 21 December 2023 does not touch the quoted parts."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-aa0e49a5-3bda-4bc5-b708-c844a6b02ed4","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 17/2, § 1, 2° (administrative fine for breaching implementing decrees based on arts. 16 and 17)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-parking-annual-permit-regulation-2018 p-387b9ebd7903c0e80a923e3c (context by lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc)

```text
artikel 5,§3;
 Fraude of ander misbruik bij toepassing van de jaartoelating;
 Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.
Bij weigering in een van de hierboven beschreven gevallen, kan de onderneming of haar
rechtsopvolger geen nieuwe aanvraag indienen voor het eerstvolgende kalenderjaar.
```

### ghent-parking-annual-permit-regulation-2018 p-c77c4476f52f0d834ba95b4f (cited by lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken
na de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen
dezelfde termijn in kennis gesteld van de weigeringsbeslissing.
Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een
tijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege
verlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag.
```

### ghent-parking-annual-permit-regulation-2018 p-11224b53ca19b8f5a4ab517b (cited by lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 5. Bij de nieuwe of verlengde jaartoelating ontvangt de aanvrager een digitaal bestand en de
technische vereisten voor de sticker bedoeld in artikel 5,§6. De aanvrager staat zelf in voor het
bestellen van de nodige hoeveelheid stickers bij een onderneming naar keuze. Het digitale
bestand is strikt gebonden aan de houder van de jaartoelating en mag niet verspreid worden.
```

### ghent-parking-annual-permit-regulation-2018 p-aaad461ff3d546b9a951de56 (context by lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc, lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2, lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221, lk-dd912544-4523-442d-9b18-113d7a7dc9ae, lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
Artikel 8. Overgangsbepalingen
Jaartoelatingen die in 2018 zijn uitgereikt of verlengd, worden van rechtswege verlengd in 2019 tot
de datum van de kennisgeving van de beslissing over een nieuwe aanvraag onder dit reglement, op
voorwaarde dat de aanvraag ingediend is vóór het verstrijken van de eerste aanvraagperiode zoals
bepaald in artikel 4,§1,a. Zoniet vervalt de jaartoelating van rechtswege op 1 maart 2019.
```

### ghent-parking-annual-permit-regulation-2018 p-f8b481a49099b23e3bf852b0 (cited by lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc, lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2, lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221, lk-dd912544-4523-442d-9b18-113d7a7dc9ae, lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
Artikel 9. Inwerkingtreding
Dit reglement treedt in werking op 1 januari 2019. Tweejaarlijks wordt de werking van dit
reglement geëvalueerd.
(einde reglement)
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 6 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-a301c20102e6ea7068ee8858 (cited by lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2)

```text
§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de
onderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op
onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de
naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van
melding overeenkomstig artikel 5,§3.
```

### ghent-parking-annual-permit-regulation-2018 p-c63309678f8ba7539302fb9f (cited by lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2, lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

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

### ghent-parking-annual-permit-regulation-2018 p-bed2f363944e846b4ecfbc8a (cited by lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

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

### ghent-parking-annual-permit-regulation-2018 p-32bfbfff4557861f8d6d586f (cited by lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 1. Doel
Dit reglement bepaalt de aanvraagprocedure en de gebruiksvoorwaarden voor een jaartoelating om
tijdelijk parkeerplaatsen in te nemen, in afwijking van de reguliere vergunningsprocedure.
Deze jaartoelating is bedoeld voor ondernemingen die op het grondgebied van de Stad Gent op
regelmatige basis goederen of diensten leveren in het kader van bouwwerken of verhuizingen (bvb.
plaatsen van bouwcontainers of verhuisliften).
```

### ghent-parking-annual-permit-regulation-2018 p-e8a02fb793e424093205045d (cited by lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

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

### ghent-parking-annual-permit-regulation-2018 p-48d13cf751c2d0f982799bad (context by lk-a322feac-95d1-4081-8cbe-ca0721aef401, lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 3. Doelgroep en toepassingsgebied
```

### ghent-parking-annual-permit-regulation-2018 p-6ed354665db872aa68bd3505 (context by lk-b69d6621-c605-459e-8fb6-39a1dccbd3d2)

```text
Artikel 5. Gebruiksvoorwaarden
```

### ghent-parking-annual-permit-regulation-2018 p-9bc0fa972af22bb19bf47fe9 (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 4. De bevoegde dienst kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum
steeds weigeren om redenen van mobiliteit, veiligheid of leefbaarheid, en de houder van de
jaartoelating verzoeken om reeds geplaatste parkeerverbodsborden en/of andere signalisatie
onmiddellijk te verwijderen.
```

### ghent-parking-annual-permit-regulation-2018 p-448c1c6dad2be2996dd6d4f4 (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702, lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 5. De parkeerverbodsborden en eventuele andere wettelijk vereiste signalisatie moeten vóór de
aanvang van de inname volledig conform de verkeersreglementering geplaatst worden en zijn
onmiddellijk erna te verwijderen. De houder van de jaartoelating kan zo nodig verplicht worden
om op eigen kosten bijkomende signalisatie te plaatsen.
De parkeerverbodsborden worden ten laatste 48u vóór de aanvang van de inname geplaatst,
tevens de uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op
dat moment tussen de borden geparkeerd staan. Deze kennisgeving moet steeds gebeuren via
het daartoe bestemde e-formulier op de website van de Stad Gent.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 4 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-9664e1f4e6159f7102f0a644 (context by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

```text
§ 1. Onverminderd de toepassing van andere wettelijke en reglementaire bepalingen, kunnen
inbreuken op onderhavig reglement aanleiding geven tot volgende maatregelen of sancties:
a. Ambtshalve ongeldig maken van signalisatie door overplakking of gelijkaardige maatregel;
b. Ambtshalve verplaatsen of verwijderen van signalisatie of enige andere onvergunde inname;
c. Een geldboete in het kader van de gemeentelijke administratieve sancties;
d. Intrekking van de jaartoelating.
```

### ghent-parking-annual-permit-regulation-2018 p-a5e71f17c2bd4711e17ca7df (cited by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

```text
§ 2. De kosten verbonden aan de maatregel van artikel 7,§1,a en b kunnen verhaald worden op de
houder van de jaartoelating. De maatregel kan zelfs zonder aanmaning van de houder van de
jaartoelating toegepast worden om redenen van veiligheid of hinder, of wanneer de inname
niet of niet tijdig aangekondigd werd overeenkomstig de procedure van artikel 5,§3.
```

### ghent-parking-annual-permit-regulation-2018 p-eace0a80a4f7287264615d4e (context by lk-bea43a2e-7995-4986-a6cc-0c1c70d57702)

```text
§ 3. De sanctie van artikel 7,§1,d kan toegepast worden na vaststelling van
 Fraude of ander misbruik bij toepassing van de jaartoelating;
 Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.
Na intrekking van de jaartoelating kan de onderneming of haar rechtsopvolger geen nieuwe
aanvraag indienen voor het eerstvolgende kalenderjaar.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 5 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-d2be7ab781e3bf58f7df885b (cited by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 6. Het blauwe onderbord van elk geplaatst parkeerverbodsbord moet voorzien zijn van een
transparante sticker met de vermelding ‘Jaartoelating’ en het aan de jaartoelating verbonden
referentienummer, conform het digitaal model en de technische vereisten bedoeld in artikel
4,§5. Gebruik van deze sticker door derden is uitsluitend toegestaan in het kader van
onderaanneming in opdracht van de houder van de jaartoelating, overeenkomstig artikel 5,§1.
De data en uren op het blauwe onderbord zijn zodanig in te vullen dat parkeerplaatsen niet
langer dan noodzakelijk onttrokken worden aan het publiek gebruik.
Op de rugzijde van elk geplaatst parkeerverbodsbord staan de naam en het telefoonnummer
van de houder van de jaartoelating duidelijk leesbaar en onuitwisbaar vermeld.
```

### ghent-parking-annual-permit-regulation-2018 p-aeb6d04c65ad11b38b53632e (context by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 7. De houder van de jaartoelating neemt alle redelijke maatregelen ter voorkoming van
misbruiken, ongevallen of hinder (zoals het degelijk vastmaken van verkeersborden, palen en
voeten). De geplaatste signalisatie mag geen belemmering vormen voor het veilig en vlot
verkeer op de rijweg, voet- en fietspaden. De borden worden op of tegen de parkeerstrook of
op de berm geplaatst, niet op het voet- of fietspad. Hiervan mag enkel afgeweken worden als
er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het veilig en vlot verkeer
van voetgangers en fietsers zo min mogelijk in het gedrag komt.
```

### ghent-parking-annual-permit-regulation-2018 p-2b155fdcd5af9d1fa3bc3859 (context by lk-d00e8688-1645-4bd6-a8f1-b9ad64c7d221)

```text
§ 6. De Stad Gent is in geen geval verantwoordelijk voor vertragingen die te wijten zijn aan de
aanvrager zelf of aan derden.
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 3 van 6
```

### ghent-parking-annual-permit-regulation-2018 p-42a4f60870d79e807cc9ed67 (context by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
Artikel 9. Inwerkingtreding ....................................................................................................................................... 6
Reglement
```

### ghent-parking-annual-permit-regulation-2018 p-88201575c1ae0024afe49f5f (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
§ 1. Dit reglement is bedoeld voor ondernemingen die op regelmatige basis goederen of diensten
leveren in het kader van bouwwerken of verhuizingen op het grondgebied van de Stad Gent.
Ondernemingen die jaarlijks in Gent ten minste 50 verschillende opdrachten uitvoeren waarbij
het noodzakelijk is om tijdelijk parkeerplaatsen in te nemen, conform de voorwaarden van dit
reglement, komen in aanmerking voor een jaartoelating.
Worden voor de toepassing van dit reglement als ‘verschillende opdrachten’ beschouwd:
 Opdrachten in het kader van bouwwerken op verschillende locaties;
 Opdrachten in het kader van bouwwerken op eenzelfde locatie, uitgevoerd op
verschillende momenten met een tussenperiode van ten minste 7 kalenderdagen;
 Opdrachten in het kader van verhuizingen vanuit, naar of binnen Gent, uitgevoerd op
verschillende locaties of op verschillende momenten.
De jaartoelating biedt de mogelijkheid om voor de uitvoering van elke verschillende opdracht
parkeerplaatsen in te nemen ten belope van maximum 20 meter en voor een maximumduur
van 5 opeenvolgende kalenderdagen, middels het plaatsen van tijdelijke parkeerverbods-
borden (type E1), via een meldingssysteem dat afwijkt van de reguliere vergunningsprocedure
van de Stad Gent.
```

### ghent-parking-annual-permit-regulation-2018 p-2e1f711b40e59eed1b028c39 (cited by lk-dd912544-4523-442d-9b18-113d7a7dc9ae)

```text
§ 2. Dit reglement is niet van toepassing op:
a. Jaartoelatingen toegekend aan de organisaties en diensten van Groep Gent;
b. Jaartoelatingen voor de uitvoering van nuts- en infrastructuurwerken en onderhoud van het
openbaar domein van de Stad Gent.
```

### ghent-parking-annual-permit-regulation-2018 p-27b1d8010dfd1a6c0b09a68f (context by lk-dd912544-4523-442d-9b18-113d7a7dc9ae, lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
Artikel 4. Aanvraagprocedure
```

### ghent-parking-annual-permit-regulation-2018 p-c6097faa1dd6e359e517adcf (cited by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
§ 1. De aanvraag voor het bekomen of het verlengen van een jaartoelating wordt ingediend bij de
bevoegde dienst, via het aanvraagformulier op de website van de Stad Gent.
De aanvraag moet alle nodige informatie bevatten om te beoordelen of de onderneming in
aanmerking komt voor een nieuwe of verlengde jaartoelating, overeenkomstig dit reglement.
Het bewijs dat de onderneming jaarlijks op het grondgebied van de Stad Gent ten minste 50
verschillende opdrachten uitvoert, zoals bedoeld in artikel 3,§1, wordt bij de eerste aanvraag
geleverd aan de hand van een activiteitenverslag. Nieuwe ondernemingen en ondernemingen
in groei kunnen de aanvraag motiveren met een ondernemingsplan waaruit blijkt dat deze
drempel in het eerstvolgende activiteitenjaar haalbaar is.
Door het indienen van de aanvraag verklaart de onderneming kennis te hebben genomen van
dit reglement en alle bepalingen strikt te zullen naleven.
Behoudens andersluidende bepaling verstrijkt elke jaartoelating op 31 december.
a. Nieuwe aanvraag
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 2 van 6
De aanvraag voor een nieuwe jaartoelating moet ingediend worden vóór 1 november van
het jaar dat voorafgaat aan het kalenderjaar waarin de onderneming er gebruik van wil
maken, of vóór 1 mei van datzelfde jaar.
Voor een jaartoelating geldig in 2019 wordt de eerste aanvraagperiode afgesloten op 1
maart en de tweede op 1 juni 2019.
b. Verlenging
```

### ghent-parking-annual-permit-regulation-2018 p-b078f69a9b0a86064b2ad01e (cited by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
Een onderneming die een jaartoelating wil verlengen, moet vóór 1 november van het jaar
van de lopende jaartoelating een verlengingsaanvraag indienen.
```

### ghent-parking-annual-permit-regulation-2018 p-ded2717da3a1b1fafbbc20d8 (cited by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
§ 2. De aanvragen worden per aanvraagperiode in behandeling genomen, na het verstrijken van de
uiterste indieningsdatum.
De bevoegde dienst onderzoekt of de aanvraag volledig is en overeenstemt met de
voorwaarden van het reglement, en kan daarbij alle nuttige inlichtingen inwinnen bij de
aanvrager of derden.
Bij de beoordeling van een verlengingsaanvraag wordt ook rekening gehouden met de naleving
van de voorwaarden in de voorbije periode, met inbegrip van het aantal meldingen zoals
bedoeld in artikel 5,§3 van dit reglement.
De bevoegde dienst legt de aanvraag met een advies ten gronde voor aan het college van
burgemeester en schepenen.
```

### ghent-parking-annual-permit-regulation-2018 p-b37bdc293b80726901d7c6b1 (context by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
§ 3. De aanvraag voor het bekomen van een jaartoelating kan geweigerd worden wanneer de
onderneming niet beantwoordt aan de voorwaarden van dit reglement, of dienaangaande
valse of misleidende verklaringen heeft afgelegd.
De aanvraag voor het verlengen van een jaartoelating kan geweigerd worden in de volgende
gevallen:
 Vaststelling dat de onderneming niet meer beantwoordt aan de voorwaarden van dit
reglement, of dienaangaande valse of misleidende verklaringen heeft afgelegd;
 Vaststelling dat de onderneming op jaarbasis minder dan 50 meldingen deed conform
```

### ghent-utility-works-retribution p-82b256db813ecd94f9bc1ed8 (context by lk-297dae84-ea58-4cc1-b11e-65621c612915)

```text
Retributie op werken aan
nutsvoorzieningen op het
gemeentelijke openbaar domein
Goedgekeurd in de gemeenteraad van 18 december 2019
Gewijzigd in de gemeenteraad van 30 mei 2023, 25 september 2023 en 17 december 2025
Bekendgemaakt op 19 december 2019, 5 juni 2023, 27 september 2023 en 18 december 2025
```

### ghent-utility-works-retribution p-5e1e142d35234a8171e0f9e9 (cited by lk-297dae84-ea58-4cc1-b11e-65621c612915, lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1)

```text
Artikel 1. Omschrijving van de prestatie [gewijzigd gemeenteraad december 2025; treedt in werking
01/01/2026]
De Stad Gent heft een retributie voor het gebruik van het gemeentelijk openbaar domein naar
aanleiding van werken aan nutsvoorzieningen die onder de toepassing vallen van het vigerend
stedelijk reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement). De retributie is niet
verschuldigd indien de werken worden uitgevoerd in voorbereiding van of in het kader van
infrastructuurwerken in opdracht van de Stad Gent, of indien het werken zijn die uitgevoerd worden
op verzoek van de Stad Gent.
```

### ghent-utility-works-retribution p-1d94c7e16f7ad9f65c4ac81a (cited by lk-297dae84-ea58-4cc1-b11e-65621c612915, lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1)

```text
Artikel 2. Definities [gewijzigd gemeenteraad mei 2023; treedt in werking 01/07/2023]
```

### ghent-utility-works-retribution p-74e8f9c075b059282fdcb7f8 (cited by lk-297dae84-ea58-4cc1-b11e-65621c612915)

```text
§ 5. In afwijking van § 1 tot en met § 4 machtigt de gemeenteraad het college van burgemeester en
schepenen om een jaarlijks tarief vast te stellen voor werken aan nutsvoorzieningen door
intergemeentelijke samenwerkingsverbanden die hierin in hun eigen statuten voorzien.
```

### ghent-utility-works-retribution p-b09c2cc77b3c69143c624e5b (cited by lk-297dae84-ea58-4cc1-b11e-65621c612915)

```text
Artikel 4. Schuldenaar
De retributie is verschuldigd door de eigenaar van de nutsvoorziening.
```

### ghent-utility-works-retribution p-1d2e03314e2acf2a2300ed02 (cited by lk-297dae84-ea58-4cc1-b11e-65621c612915)

```text
Artikel 5. Inning
De retributie wordt betaald binnen de 30 dagen na toezending van de betalingsuitnodiging, de
toelating of de goedkeuring.
Wanneer een aanmaning vereist is, wordt deze aangetekend verstuurd en worden € 20
administratiekosten aangerekend. Het volledig verschuldigde bedrag zal ingevorderd worden via
dwangbevel overeenkomstig artikel 177, tweede lid van het Decreet over het Lokaal Bestuur van 22
december 2017, of in voorkomend geval langs gerechtelijke weg.
Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein – pag 3 van 3
```

### ghent-utility-works-retribution p-6fe3923ac0ed19bd6acb7cb2 (context by lk-297dae84-ea58-4cc1-b11e-65621c612915)

```text
§ 4. De tarieven in dit reglement worden jaarlijks geïndexeerd aan de hand van deze formule:
Nieuw Tarief = Basistarief x Nieuwe index
Basisindex
Nieuw tarief: het tarief voor het komende kalenderjaar
Basistarief: het tarief in dit reglement
Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein – pag 2 van 3
Basisindex: de gezondheidsindex van oktober 2025
Nieuwe index: de gezondheidsindex van oktober voorafgaand aan het kalenderjaar waarin het tarief
geldt
Het nieuwe tarief wordt telkens afgerond.
Forfait puntwerken met
Eenheidstarief 1 Eenheidstarief 2 Eenheidstarief 3 goedkeuring of toelating
op jaarbasis
Basistarief € 1,50 € 1,90 € 2,30 € 15248
Afronding € 0,10 € 0,10 € 0,10 € 1,00
```

### ghent-utility-works-retribution p-f7e6cad7527a47437811c875 (cited by lk-297dae84-ea58-4cc1-b11e-65621c612915, lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1)

```text
§ 3. Als dringend werk wordt bedoeld elk werk, onafhankelijk van de grootte, dat onmiddellijk moet
uitgevoerd worden voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening
of om verdere schade te voorkomen.
Retributie op werken aan nutsvoorzieningen op het gemeentelijke openbaar domein – pag 1 van 3
```

### ghent-utility-works-retribution p-2c2c266684c1ef3d28c9e586 (cited by lk-297dae84-ea58-4cc1-b11e-65621c612915, lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1)

```text
Artikel 3. Tarief [gewijzigd gemeenteraad december 2025; treedt in werking 01/01/2026]
```

### ghent-utility-works-retribution p-8e4c6723a6dde9b85c7931ca (context by lk-297dae84-ea58-4cc1-b11e-65621c612915)

```text
§ 1. De retributie naar aanleiding van werken waarvoor een afzonderlijke goedkeuring of toelating
verleend werd, is verschuldigd zodra de werken op het openbaar domein beëindigd zijn en bestaat
uit een basisretributie, die in voorkomend geval wordt vermeerderd met een bijkomende retributie.
Elk deel van een kalenderdag wordt als een volledige kalenderdag in rekening gebracht.
De retributie naar aanleiding van puntwerken waarvoor een goedkeuring of toelating op jaarbasis
werd verleend, bestaat uit een jaarlijks forfait en is van toepassing vanaf het moment dat de
nutsmaatschappij of haar uitvoerende aannemer(s) over deze toelating beschikken.
De retributie naar aanleiding van dringende werken wordt berekend volgens de effectief ingenomen
oppervlakte en effectieve uitvoeringsduur aan eenheidstarief 1.
```

### ghent-utility-works-retribution p-64c9aaf2c928c2ae978db0e4 (cited by lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1)

```text
§ 1. Als groot en klein werk (cat. 1 & 2 cfr. NINF-reglement) wordt bedoeld elk werk waarbij een
oppervlak (al dan niet een sleuf) van meer dan 3m² en een lengte van meer dan 10 lopende meter
wordt opengebroken of een boring van meer dan 10 lopende meter wordt uitgevoerd.
De werkelijk ingenomen grondoppervlakte wordt bij sleufwerken berekend op basis van de werkelijke
breedte van de sleufwerken maar steeds met een minimum breedte van twee meter voor sleuf,
opstelling signalisatie, overslag, materiaal en materieel.
Het aanbrengen van een veilige en afschermde corridor voor de actieve weggebruiker wordt niet
meegenomen in deze berekening.
Bij de berekening van de ingenomen oppervlakte wordt elk deel van een m² als een volledige m² in
rekening gebracht.
```

### ghent-utility-works-retribution p-efd1302d2611e6538ddc7402 (cited by lk-7cb0b267-2193-4c80-a3e2-a7ae9df35ed1)

```text
§ 2. Als puntwerk (cat. 3 cfr. NINF-reglement) wordt bedoeld werken aan ondergrondse
nutsvoorzieningen waarbij het werk (incl. bestratingsherstel) wordt uitgevoerd binnen een periode
van maximaal 5 opeenvolgende werkdagen en een oppervlak (al dan niet een sleuf) van minder dan
of gelijk aan 3m² en een lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken
of een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd.
```

### klip-delegation-decree-2014 p-8879b82f31bdca30659dc886 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse Regering,
Gelet op het KLIP-decreet van 14 maart 2008, artikel 4, gewijzigd bij het decreet van 17 januari 2014;
Gelet op het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, artikel 13;
Gelet op het advies van de Inspectie van Financiën, gegeven op 3 april 2014;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 22 april 2014;
Gelet op advies 56.260/1 van de Raad van State, gegeven op 27 mei 2014, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de minister-president van de Vlaamse Regering;
Na beraadslaging,
Besluit :
```

### klip-delegation-decree-2014 p-6bbb3682fb737d549841ac50 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
Het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, treedt in werking op 1 januari 2016, met uitzondering van artikel 3, 3°, dat in werking treedt op datum van inwerkingtreding van dit besluit.
```

### klip-delegation-decree-2014 p-7d5cd054ce432e69f17e95b3 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### klip-amendment-decree-2014-01-17 p-bea4ff0cfef6249324cc4df3 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
Aan artikel 2, § 1, van het KLIP-decreet van 14 maart 2008 wordt een punt 15° toegevoegd, dat luidt als volgt :
« 15° presentatiemodel Kabels en Leidingen, hierna PMKL te noemen : het geheel van visualisatieafspraken met als doel de wijze van voorstelling van IMKL-conforme informatie over kabels en leidingen van KLB's te standaardiseren zodat die informatie via het KLIP op uniforme wijze aan de planaanvragers meegedeeld kan worden. ».
```

### klip-amendment-decree-2014-01-17 p-0e11d027dbcbdd76896ee526 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 4 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, worden de woorden "het beheer en de dienstverlening" vervangen door de woorden "het beheer, de dienstverlening en het vaststellen van de gebruiksvoorwaarden";
2° aan het eerste lid, 3°, wordt de zinsnede ", van de informatie die door de KLB via het KLIP in IMKL aan het AGIV wordt meegedeeld en van de informatie die door het AGIV in PMKL via het KLIP aan de planaanvrager ter beschikking wordt gesteld, gedurende een periode van tien jaar vanaf de dag na de planaanvraag" toegevoegd;
3° in het eerste lid, 4°, worden de woorden "de invoering ervan in het KLIP" vervangen door de zinsnede "een PMKL, het vaststellen en invoeren ervan na goedkeuring door de Vlaamse Regering, het onderhoud en het gebruik ervan in het KLIP;";
4° aan het eerste lid worden een punt 5° en een punt 6° toegevoegd, die luiden als volgt :
« 5° het innen van de retributies, verschuldigd aan het AGIV voor het gebruik van het KLIP;
6° alle andere taken die rechtstreeks of onrechtstreeks kunnen bijdragen tot de verwezenlijking van de taken, vermeld in punt 1° tot en met 5°, en het doel, vermeld in artikel 3. »;
5° in het tweede lid wordt de zinsnede "4°" vervangen door de zinsnede "5°".
```

### klip-amendment-decree-2014-01-17 p-1b96f3a95dd53294d54c5f8f (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 5 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° het bestaande eerste lid, dat paragraaf 1 wordt, wordt vervangen door wat volgt :
« § 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het AGIV.
De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren, een regeling vaststellen voor de gevallen waarin de retributie niet of te laat betaald wordt, en de nadere regels en praktische voorwaarden voor de inning van de retributie vaststellen. »;
2° in het bestaande tweede lid, dat paragraaf 2 wordt, worden de woorden "bepalen voor het" vervangen door de woorden "vaststellen voor het bepalen en".
```

### klip-amendment-decree-2014-01-17 p-109fc6d41dadaf29ef9b0ed9 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 20 van hetzelfde decreet worden tussen het woord "verlenen" en de woorden "van de verplichtingen" de woorden "van een of meer" ingevoegd.
```

### klip-amendment-decree-2014-01-17 p-ab9a8a2c2f9c0a34f8dbf1f1 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse Regering bepaalt voor elk artikel van dit decreet, of voor onderdelen ervan, de datum van inwerkingtreding.
```

### klip-amendment-decree-2014-01-17 p-cc6ce89586378b3f9328ae2f (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 8 van hetzelfde decreet, gewijzigd bij het decreet van 10 december 2010, worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden "en uiterlijk twintig werkdagen voor de aanvang van de grondwerken" opgeheven;
2° het tweede lid wordt opgeheven.
```

### klip-gigabit-decree-2026 p-e5cb1250b90df026b8b7c42e (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Aan artikel 11 van hetzelfde decreet, vervangen bij het decreet van 17 december 2021, wordt een paragraaf 5 toegevoegd, die luidt als volgt:
“§5. Er is geen verplichting om in te gaan op de sleufsynergieaanvraag, vermeld in paragraaf 3, als de zone van de sleufsynergieaanvraag kritieke nationale of Vlaamse kritieke infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.”.
```

### klip-gigabit-decree-2026 p-6c2e4700eeceb3fa60c78fe8 (cited by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Aan hoofdstuk 5 van hetzelfde decreet, gewijzigd bij het decreet van 17 december 2021, wordt een artikel 11/1 toegevoegd, dat luidt als volgt:
“Art. 11/1. §1. Voor elk werk dat groter is dan 50 m2, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk zestig dagen voor de geplande start van het werk.
Als uiterlijk zes maanden voor de geplande start van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid. De coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen. Als de samenwerkingszone van de volgende partijen overlapt met de grondwerkzone, nodigt de initiatiefnemer al de volgende partijen uit voor de coördinatievergadering:
1° de gemeente in kwestie;
2° de domeinbeheerders;
3° de maatschappijen voor geregeld vervoer;
4° de beheerders van kabels en leidingen.
De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden. De termijn bedraagt minstens twintig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen. Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, een grondwerk moeten koppelen. De termijn bedraagt minstens vijfenvijftig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen.
Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vierde lid, geldt dat als een negatief antwoord.
```

### klip-gigabit-decree-2026 p-94286962816dcaecb6dc3571 (cited by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
§2. Er is geen verplichting om in te gaan op de projectaanvraag, vermeld in paragraaf 1, als de zone van de synergieaanvraag kritieke nationale of Vlaamse infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.”.
```

### klip-gigabit-decree-2026 p-cb4820bfce490430577c17b2 (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336)

```text
In artikel 6.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, gewijzigd bij de decreten van 25 april 2014, 10 november 2017 en 10 juni 2022, wordt paragraaf 4 opgeheven.
```

### klip-gigabit-decree-2026 p-2ae59d89dfe9c12d33e81543 (cited by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336)

```text
In artikel 2 van het GIPOD-decreet van 4 april 2014, gewijzigd bij het decreet van 10 november 2017, wordt het tweede lid opgeheven.
```

### klip-gigabit-decree-2026 p-5f9a3db7b647e54c1c042a2f (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336)

```text
In artikel 3 van hetzelfde decreet, gewijzigd bij de decreten van 10 november 2017, 17 december 2021 en 2 december 2022, worden de volgende wijzigingen aangebracht:
1° punt 2°/1, 2°/2, 2°/3, 3°/1 en 7°/2 worden opgeheven;
2° in punt 5°/1 worden de woorden “voor de coördinatie van de civiele werken” vervangen door de zinsnede “, vermeld in artikel 16/4”;
3° er wordt een punt 5°/1/1 ingevoegd, dat luidt als volgt:
“5°/1/1 Gigabitinfrastructuurverordening: verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (Gigabitinfrastructuurverordening);”.
```

### klip-gigabit-decree-2026-justel p-68e40fe8727145a574c5e27e (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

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
Dossiernummer : 2026070301
Naar boven
Naar boven
```

### klip-gigabit-decree-2026-justel p-b8cf56478a2a57a4e7910082 (cited by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Titel
2026005305
3 JULI 2026. - Decreet tot wijziging van diverse regelingen, wat betreft de uitvoering van verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronische communicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (gigabitinfrastructuurverordening)
Bron: Vlaamse Overheid
Publicatie: 13 juli 2026
Nummer: 2026005305
bladzijde: 37195
Dossiernummer: 2026-07-03/01
Inwerkingtreding : 23 juli 2026
Deze tekst heeft de volgende teksten gewijzigd:
1992036312 2008201457 2013035861 2014035450 2017040792 1991021064
```

### klip-gigabit-decree-2026-justel p-865059a9ee34950a3d90a619 (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### eu-gigabit-infrastructure-act-2024-1309 p-f7a2c15973eb6f728c58dfe2 (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Artikel 18
Intrekking
1. Richtlijn 2014/61/EU wordt met ingang van 11 mei 2024 ingetrokken.
2. In afwijking van lid 1 van dit artikel blijven, wanneer de bepalingen van deze verordening ter vervanging van de bepalingen van Richtlijn 2014/61/EU vanaf een latere datum van toepassing zijn, de volgende overeenkomstige bepalingen van die richtlijn tot diezelfde datum van kracht, zoals hieronder uiteengezet:
a) | artikel 4, leden 2 en 3, artikel 4, lid 4, eerste zin, artikel 6, leden 1, 2, 3 en 5, en artikel 7, leden 1 en 2, van die richtlijn blijven van kracht tot en met 12 mei 2026;
b) | artikel 8, leden 1 tot en met 4, van die richtlijn blijft van kracht tot en met 12 februari 2026.
3. Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in de bijlage.
```

### eu-gigabit-infrastructure-act-2024-1309 p-2a014a8e397da066df025d96 (cited by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Artikel 19
Inwerkingtreding en toepassing
1. Deze verordening treedt in werking op de derde dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Zij is van toepassing met ingang van 12 november 2025.
3. In afwijking van lid 2 van dit artikel:
a) | zijn artikel 5, lid 6, en artikel 11, lid 6, van toepassing met ingang van 11 mei 2024;
b) | is artikel 17 van toepassing met ingang van 15 mei 2024;
c) | is artikel 10, leden 1, 2 en 3, van toepassing met ingang van 12 februari 2026;
d) | zijn artikel 4, lid 3, artikel 6, lid 1, artikel 7, leden 2 en 3, en artikel 12, leden 1, 2 en 3, van toepassing met ingang van 12 mei 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 29 april 2024.
Voor het Europees
De voorzitter
R. METSOLA
Parlement Voor de Raad
De voorzitter
M. MICHEL
(1) PB C 349 van 29.9.2023, blz. 116.
(2) Standpunt van het Europees Parlement van 23 april 2024 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 29 april 2024.
(3) Richtlijn (EU) 2018/1972 van het Europees Parlement en de Raad van 11 december 2018 tot vaststelling van het Europees wetboek voor elektronische communicatie (PB L 321 van 17.12.2018, blz. 36).
```

### eu-gigabit-infrastructure-act-2024-1309 p-d54207350bf721a7c404980d (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
(4) Besluit (EU) 2022/2481 van het Europees Parlement en de Raad van 14 december 2022 tot vaststelling van het beleidsprogramma voor het digitale decennium tot 2030 (PB L 323 van 19.12.2022, blz. 4).
(5) Verordening (EU) 2023/588 van het Europees Parlement en de Raad van 15 maart 2023 tot vaststelling van het programma van de Unie voor beveiligde connectiviteit voor de periode 2023-2027 (PB L 79 van 17.3.2023, blz. 1).
(6) Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronischecommunicatienetwerken met hoge snelheid (PB L 155 van 23.5.2014, blz. 1).
(7) Aanbeveling (EU) 2020/1307 van de Commissie van 18 september 2020 betreffende een gemeenschappelijke toolbox van de Unie om de kosten van de uitrol van netwerken met zeer hoge capaciteit te verlagen en een tijdige en investeringsvriendelijke toegang tot 5G-radiospectrum te waarborgen, ter bevordering van de connectiviteit als ondersteuning van het economisch herstel na de COVID-19-crisis in de Unie (PB L 305 van 21.9.2020, blz. 33).
(8) Richtlijn 2002/77/EG van de Commissie van 16 september 2002 betreffende de mededinging op de markten voor elektronische-communicatienetwerken en -diensten (PB L 249 van 17.9.2002, blz. 21).
(9) Richtlijn (EU) 2022/2555 van het Europees Parlement en de Raad van 14 december 2022 betreffende maatregelen voor een hoog gezamenlijk niveau van cyberbeveiliging in de Unie, tot wijziging van Verordening (EU) nr. 910/2014 en Richtlijn (EU) 2018/1972 en tot intrekking van Richtlijn (EU) 2016/1148 (NIS 2-richtlijn) (PB L 333 van 27.12.2022, blz. 80).
(10) Aanbeveling (EU) 2020/2245 van de Commissie van 18 december 2020 betreffende relevante producten- en dienstenmarkten in de elektronische-communicatiesector die aan regelgeving ex ante kunnen worden onderworpen overeenkomstig Richtlijn (EU) 2018/1972 van het Europees Parlement en de Raad tot vaststelling van het Europees wetboek voor elektronische communicatie, 18.12.2020, C(2020) 8750 (PB L 439 van 29.12.2020, blz. 23).
(11) Richtlijn 2007/2/EG van het Europees Parlement en de Raad van 14 maart 2007 tot oprichting van een infrastructuur voor ruimtelijke informatie in de Gemeenschap (Inspire) (PB L 108 van 25.4.2007, blz. 1).
(12) Richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen (PB L 153 van 18.6.2010, blz. 13).
(13) Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt (PB L 376 van 27.12.2006, blz. 36).
(14) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(15) Artikel 3, lid 1, punt a), van Verordening (EU) 2021/1058 van het Europees Parlement en de Raad van 24 juni 2021 inzake het Europees Fonds voor regionale ontwikkeling en het Cohesiefonds (PB L 231 van 30.6.2021, blz. 60).
(16) Artikel 8 van Verordening (EU) 2021/694 van het Europees Parlement en de Raad van 29 april 2021 tot oprichting van het programma Digitaal Europa en tot intrekking van Besluit (EU) 2015/2240 (PB L 166 van 11.5.2021, blz. 1).
(17) Artikel 3 van Verordening (EU) 2021/241 van het Europees Parlement en de Raad van 12 februari 2021 tot instelling van de herstel- en veerkrachtfaciliteit (PB L 57 van 18.2.2021, blz. 17).
(18) Verordening (EU) 2018/1971 van het Europees Parlement en de Raad van 11 december 2018 tot instelling van het Orgaan van Europese regulerende instanties voor elektronische communicatie (Berec) en het Bureau voor ondersteuning van Berec (Berec-Bureau), tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Verordening (EG) nr. 1211/2009 (PB L 321 van 17.12.2018, blz. 1).
(19) Verordening (EU) 2015/2120 van het Europees Parlement en de Raad van 25 november 2015 tot vaststelling van maatregelen betreffende open-internettoegang en tot wijziging van Richtlijn 2002/22/EG inzake de universele dienst en gebruikersrechten met betrekking tot elektronische-communicatienetwerken en -diensten en Verordening (EU) nr. 531/2012 betreffende roaming op openbare mobielecommunicatienetwerken binnen de Unie (PB L 310 van 26.11.2015, blz. 1).
(20) Verordening (EU) 2022/612 van het Europees Parlement en de Raad van 6 april 2022 betreffende roaming op openbare mobielecommunicatienetwerken binnen de Unie (PB L 115 van 13.4.2022, blz. 1).
(21) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
BIJLAGE
Concordantietabel
```

### flemish-gipod-decree-2014 p-4ff74b44b45e4c0915ce7a94 (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336)

```text
Dit decreet wordt aangehaald als: GIPOD-decreet van 4 april 2014.
```

### flemish-gipod-decree-2014 p-99f3481021252dffe47169d6 (cited by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
In dit decreet wordt verstaan onder:
1° agentschap: het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf, opgericht krachtens het decreet van 2 december 2022 houdende machtiging tot oprichting van het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf in de vorm van een naamloze vennootschap;
2° ...
2° /1 ...;
2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;
2° /2 ...;
2° /3 ...;
3° evenement: een geplande inname voor een gebeurtenis waarbij muziek, kunst, cultuur, sport, religie, wetenschap, een economische activiteit, of een combinatie daarvan centraal staat;
3° /0/1 evenementenzone: een zone die de plaats van de geplande inname aangeeft voor de organisatie van een evenement;
3° /1 ...;
4° Generiek Informatieplatform Openbaar Domein, hierna GIPOD te noemen: het elektronisch informatiesysteem voor de uitwisseling van informatie over innames en geplande hinder en voor de ontsluiting voor het grote publiek over innames, geplande hinder en omleidingen;
5° ...
5° /1 geschillencommissie: de geschillencommissie, vermeld in artikel 16/4;
5°/1/1 Gigabitinfrastructuurverordening: verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (Gigabitinfrastructuurverordening);
5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;
5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;
6° Grootschalig Referentie Bestand, hierna GRB te noemen: het databanksysteem, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand;
6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;
7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;
7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;
```

### flemish-gipod-decree-2014 p-6db8908ee5b05f887ebb5b51 (cited by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;
7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;
7° /2 ...;
8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;
8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;
8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;
8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;
8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;
8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;
9° synergie: de registratie van een samenwerking tussen initiatiefnemers om welbepaalde werken gecoördineerd uit te voeren;
10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;
11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;
12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;
13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;
```

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-88e9e00094e7dfd85d4a4eb2 (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336)

```text
§5. Er is geen verplichting om in te gaan op de sleufsynergieaanvraag, vermeld in paragraaf 3, als de zone van de sleufsynergieaanvraag kritieke nationale of Vlaamse kritieke infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### flemish-gipod-decree-2014 p-8c6e08ff955c74c8fffb07a2 (cited by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336)

```text
§1. Voor elk werk dat groter is dan 50 m², geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk zestig dagen voor de geplande start van het werk.
Als uiterlijk zes maanden voor de geplande start van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid. De coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen. Als de samenwerkingszone van de volgende partijen overlapt met de grondwerkzone, nodigt de initiatiefnemer al de volgende partijen uit voor de coördinatievergadering:
1° de gemeente in kwestie;
2° de domeinbeheerders;
3° de maatschappijen voor geregeld vervoer;
4° de beheerders van kabels en leidingen.
De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden. De termijn bedraagt minstens twintig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen. Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, een grondwerk moeten koppelen. De termijn bedraagt minstens vijfenvijftig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen.
Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vierde lid, geldt dat als een negatief antwoord.
```

### flemish-gipod-decree-2014 p-13b9fe3b0d9c112a2507b9a2 (context by lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336)

```text
§2. Er is geen verplichting om in te gaan op de projectaanvraag, vermeld in paragraaf 1, als de zone van de synergieaanvraag kritieke nationale of Vlaamse infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.
```

### klip-gigabit-decree-2026 p-c4110a3878ad382d57dbd65b (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
In hoofdstuk 10 van hetzelfde decreet wordt vóór artikel 16 een opschrift ingevoegd, dat luidt als volgt:
“Afdeling 1. Administratieve sancties”.
```

### eu-gigabit-infrastructure-act-2024-1309 p-024aa56d348552ac9fabeb30 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Artikel 4
Transparantie over fysieke infrastructuur
1. Om overeenkomstig artikel 3 om toegang tot fysieke infrastructuur te kunnen verzoeken, heeft een exploitant het recht om op verzoek via een centraal informatiepunt elektronisch toegang te krijgen tot de volgende minimuminformatie over bestaande fysieke infrastructuur:
a) | gegeorefereerde locatie en route;
b) | type en huidig gebruik van de infrastructuur;
c) | een contactpunt.
Dergelijke minimuminformatie is toegankelijk , onder evenredige, niet-discriminerende en transparante voorwaarden en in ieder geval uiterlijk tien werkdagen na de datum van indiening van het verzoek om toegang tot informatie. In naar behoren gemotiveerde gevallen kan die termijn één keer worden verlengd met vijf werkdagen. Exploitanten die om toegang verzoeken, worden via een centraal informatiepunt in kennis gesteld van iedere verlenging van de termijn.
Elke exploitant die op grond van dit artikel om toegang tot informatie verzoekt, specificeert in welk geografisch gebied hij voornemens is elementen van VHC-netwerken of bijbehorende faciliteiten uit te rollen.
De toegang tot de minimuminformatie kan worden beperkt of geweigerd op voorwaarde dat dat noodzakelijk is met het oog op de veiligheid van bepaalde gebouwen die eigendom zijn of onder zeggenschap staan van overheidsinstanties, de veiligheid en integriteit van de netwerken, de nationale veiligheid, de veiligheid van nationale kritieke infrastructuur, de volksgezondheid of de openbare veiligheid, of om redenen van vertrouwelijkheid of handels- en bedrijfsgeheimen.
2. Bovenop de in lid 1, eerste alinea, bedoelde minimuminformatie kunnen de lidstaten informatie over bestaande fysieke infrastructuur vragen, zoals informatie over het bezettingsniveau van de fysieke infrastructuur.
3. Netwerkexploitanten en overheidsinstanties stellen ten minste de in lid 1 bedoelde minimuminformatie en, indien van toepassing, de in lid 2 bedoelde bijkomende informatie beschikbaar via een centraal informatiepunt en in elektronisch formaat, en elke actualisering van die informatie stellen zij onmiddellijk beschikbaar. Indien netwerkexploitanten of overheidsinstanties niet voldoen aan dit lid, kunnen de bevoegde autoriteiten verzoeken dat de ontbrekende in lid 1 bedoelde informatie binnen tien werkdagen na de datum van ontvangst van een dergelijk verzoek, in elektronische vorm beschikbaar wordt gesteld via een centraal informatiepunt, onverminderd de mogelijkheid voor de lidstaten om sancties op te leggen aan netwerkexploitanten en overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur wegens niet-naleving van die verplichting.
4. Gedurende een zo kort mogelijke overgangsperiode van ten hoogste twaalf maanden kunnen de lidstaten gemeenten met minder dan 3 500 inwoners vrijstellen van de in lid 3 bedoelde verplichting. De lidstaten stellen een stappenplan op met termijnen voor het beschikbaar stellen van de in lid 1 bedoelde minimuminformatie via een centraal informatiepunt in elektronisch formaat. Die vrijstellingen en de stappenplannen worden via een centraal informatiepunt bekendgemaakt. Tijdens die overgangsperiode zorgen die gemeenten ervoor dat de beschikbare informatie toegankelijk is voor exploitanten.
5. Netwerkexploitanten en overheidsinstanties voldoen op specifiek schriftelijk verzoek van een exploitant aan redelijke verzoeken om specifieke elementen van hun fysieke infrastructuur ter plaatse te inspecteren. In dergelijke verzoeken worden de betrokken elementen van de fysieke infrastructuur met het oog op de uitrol van elementen van VHC-netwerken of bijbehorende faciliteiten gespecificeerd. Verzoeken om inspecties ter plaatse van de gespecificeerde elementen van de fysieke infrastructuur worden onder evenredige, niet-discriminerende en transparante voorwaarden ingewilligd binnen één maand na de datum van ontvangst van het verzoek, met inachtneming van de in lid 1, vierde alinea, vastgestelde beperkingen. De lidstaten kunnen gedetailleerde voorschriften vaststellen met betrekking tot de administratieve aspecten van de verzoeken.
6. De lidstaten kunnen, op basis van naar behoren gerechtvaardigde en evenredige redenen, bepalen welke nationale kritieke infrastructuur zoals gedefinieerd in het nationale recht, of welke delen daarvan, niet onderworpen is (zijn) aan de verplichtingen van de leden 1, 3 en 5.
7. De leden 1, 3 en 5 zijn niet van toepassing indien:
a) | de fysieke infrastructuur in technisch opzicht niet geschikt is voor de uitrol van VHC-netwerken of bijbehorende faciliteiten;
b) | de verplichting tot het verstrekken van informatie over bepaalde bestaande soorten fysieke infrastructuur op grond van lid 1, eerste alinea, onevenredig zou zijn op basis van een door de lidstaten uitgevoerde kosten-batenanalyse en van overleg met belanghebbenden, of
c) | de fysieke infrastructuur niet onder de toegangsverplichtingen overeenkomstig artikel 3, lid 10, valt.
De rechtvaardiging, criteria en voorwaarden voor de toepassing van dergelijke uitzonderingen worden via een centraal informatiepunt bekendgemaakt en aan de Commissie meegedeeld.
8. Exploitanten die op grond van dit artikel toegang tot informatie krijgen, nemen passende maatregelen om ervoor te zorgen dat de vertrouwelijkheid en handels- en bedrijfsgeheimen worden gewaarborgd. Daartoe houden zij de informatie vertrouwelijk en gebruiken zij die uitsluitend voor de uitrol van hun netwerken.
```

### eu-gigabit-infrastructure-act-2024-1309 p-3b09cc7daff7fd3d0fc3eb3c (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40; excerpt; retrieve the complete passage with source.passages)

```text
[... 2877 characters before]
diend door een onderneming die openbare elektronischecommunicatienetwerken aanbiedt of gemachtigd is die aan te bieden, en dat is gericht aan een onderneming die openbare elektronischecommunicatienetwerken aanbiedt of gemachtigd is die aan te bieden, kan als onredelijk worden beschouwd indien aan de twee volgende voorwaarden is voldaan:
a) | het verzoek heeft betrekking op een gebied dat het voorwerp is geweest van een van de volgende zaken: i) | een prognose van het bereik van breedbandnetwerken, met inbegrip van VHC-netwerken op grond van artikel 22, lid 1, van Richtlijn (EU) 2018/1972; ii) | een uitnodiging om het voornemen kenbaar te maken om VHC-netwerken uit te rollen op grond van artikel 22, lid 3, van Richtlijn (EU) 2018/1972; iii) | een openbare raadpleging bij de toepassing van staatssteunregels van de Unie;
b) | de verzoekende onderneming heeft geen blijk gegeven van haar voornemen om in het onder punt a) bedoelde gebied VHC-netwerken uit te rollen in een van de recentste van de in dat punt genoemde procedures voor de periode waarin het verzoek om coördinatie is ingediend.
Indien een verzoek om coördinatie op grond van de eerste alinea als onredelijk wordt beschouwd, rolt de onderneming die openbare elektronischecommunicatienetwerken aanbiedt of gemachtigd is die aan te bieden en die de coördinatie van civiele werken weigert, fysieke infrastructuur uit met voldoende capaciteit om aan mogelijke toekomstige redelijke behoeften voor toegang door derden te voldoen.
5. De lidstaten kunnen, op basis van naar behoren gerechtvaardigde en evenredige redenen, bepalen welke soorten civiele werken worden geacht van beperkte omvang te zijn, bijvoorbeeld in termen van waarde, grootte of duur, of verband houden met nationale kritieke infrastructuur, en kunnen worden vrijgesteld van de verplichting om civiele werken te coördineren op grond van lid 2. De rechtvaardiging, criteria en voorwaarden voor de toepassing van uitzonderingen voor dergelijke soorten civiele werken worden bekendgemaakt via een centraal informatiepunt.
De lidstaten kunnen besluiten dat overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur en netwerkexploitanten de leden 2 en 4 niet mogen toepassen op soorten civiele werken die verband houden met nationale kritieke infrastructuur of om redenen van nationale veiligheid die op grond van de eerste alinea van dit lid door de lidstaten zijn vastgesteld.
Overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur en netwerkexploitanten kunnen besluiten de leden 2 en 4 niet toe te passen op soorten werken waarvan de lidstaten op grond van de eerste alinea van dit lid hebben vastgesteld dat de omvang beperkt is.
6. Uiterlijk op 12 november 2025 verstrekt Berec, na raadpleging van de belanghebbenden, de nationale instanties voor geschillenbeslechting en andere bevoegde organen of agentschappen van de Unie in de relevante sectoren, naargelang het geval, en rekening houdend met beproefde beginselen en de specifieke situatie van elke lidstaat, in nauwe samenwerking met de Commissie, richtsnoeren voor de toepassing van dit artikel, met name met betrekking tot:
a) | de verdeling van de kosten in verband met de coördinatie van civiele werken zoals bedoeld in lid 1;
b) | de criteria waaraan de organen voor geschillenbeslechting zich moeten houden bi
[... 296 characters after]
```

### eu-gigabit-infrastructure-act-2024-1309 p-a71f8e2f43e79d90d83ed923 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Artikel 6
Transparantie over geplande civiele werken
1. Met het oog op onderhandelingen over overeenkomsten met betrekking tot de coördinatie van civiele werken zoals bedoeld in artikel 5, stelt elke netwerkexploitant en elke overheidsinstantie die eigenaar is van of zeggenschap heeft over fysieke infrastructuur via een centraal informatiepunt de volgende minimuminformatie in elektronische vorm beschikbaar:
a) | de gegeorefereerde locatie en het type werken;
b) | de elementen van de betrokken fysieke infrastructuur;
c) | de datum waarop de werken naar verwachting zullen aanvangen en de duur ervan;
d) | de geraamde datum voor de indiening van het definitieve project bij de bevoegde autoriteiten met het oog op het verkrijgen van vergunningen, indien van toepassing;
e) | een contactpunt.
De netwerkexploitant en de overheidsinstantie die eigenaar is van of zeggenschap heeft over fysieke infrastructuur zorgen ervoor dat de in de eerste alinea bedoelde informatie voor geplande civiele werken in verband met zijn fysieke infrastructuur correct en actueel is en onmiddellijk beschikbaar wordt gesteld via een centraal informatiepunt, zodra de netwerkexploitant over de informatie beschikt voor zijn geplande civiele werkzaamheden in de komende zes maanden en, in ieder geval en indien een vergunning wordt beoogd, uiterlijk twee maanden voordat de vergunningsaanvraag voor het eerst bij de bevoegde autoriteiten wordt ingediend.
Exploitanten hebben het recht om op gemotiveerd verzoek via een centraal informatiepunt toegang te krijgen tot de in de eerste alinea bedoelde minimuminformatie in elektronische vorm. In het verzoek om toegang tot informatie wordt vermeld in welk gebied de verzoekende exploitant voornemens is elementen van VHC-netwerken of bijbehorende faciliteiten uit te rollen. Binnen tien werkdagen na de datum van ontvangst van het verzoek om toegang tot informatie wordt de gevraagde informatie onder evenredige, niet-discriminerende en transparante voorwaarden beschikbaar gesteld. In naar behoren gemotiveerde gevallen kan die termijn één keer worden verlengd met vijf werkdagen. De toegang tot de minimuminformatie mag alleen worden beperkt of geweigerd indien dat noodzakelijk is met het oog op de veiligheid en integriteit van de netwerken, de nationale veiligheid, de veiligheid van kritieke infrastructuur, de volksgezondheid of de openbare veiligheid, of om redenen van vertrouwelijkheid of handels- en bedrijfsgeheimen.
2. De lidstaten kunnen, op basis van naar behoren gerechtvaardigde en evenredige redenen, bepalen welke soorten civiele werken worden geacht van beperkte omvang te zijn, bijvoorbeeld in termen van waarde, grootte of duur, of verband houden met nationale kritieke infrastructuur, en welke noodsituaties of redenen van nationale veiligheid rechtvaardigen dat de verplichting om de minimuminformatie beschikbaar te stellen niet van toepassing is op grond van lid 1. De rechtvaardiging, criteria en voorwaarden voor de toepassing van uitzonderingen voor dergelijke soorten civiele werken worden bekendgemaakt via een centraal informatiepunt.
De lidstaten kunnen besluiten dat overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur en netwerkexploitanten lid 1 niet mogen toepassen op soorten civiele werken die verband houden met nationale kritieke infrastructuur of om redenen van nationale veiligheid die op grond van de eerste alinea van dit lid door de lidstaten zijn vastgesteld.
Overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur en netwerkexploitanten kunnen besluiten lid 1 niet toe te passen op informatie over soorten civiele werken die beperkt zijn in omvang en om de door de lidstaten op grond van de eerste alinea van dit lid vastgestelde noodredenen.
```

### flemish-gipod-decree-2014 p-1f5ea6647be7806e4b7bd2a9 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
De gemeente, of een natuurlijk persoon of rechtspersoon die de gemeente heeft aangewezen, geeft de hinder die de inname veroorzaakt in het GIPOD in als een geplande inname leidt tot minstens een van de volgende situaties:
1° er wordt een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers;
2° er wordt een deel van een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of het gebruik van tijdelijke verkeerslichten;
3° eenrichtingsverkeer wordt opgeheven of ingesteld;
4° een straat wordt afgesloten;
5° er wordt een omleiding ingesteld.
Bij hinder wordt minstens een duidelijke beschrijving ingegeven van de hinder en van de hinderzone waarin de hinder zich bevindt en ook van de gevolgen van de hinder, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
In het tweede lid wordt verstaan onder hinderzone: de plaats op de openbare weg waar de gevolgen van een inname zich voordoen.
De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3.
```

### flemish-gipod-decree-2014 p-0d424b20f8ea420e5675c2cf (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Om samenwerkingsaanvragen van andere initiatiefnemers te kunnen ontvangen en beantwoorden, geeft elke initiatiefnemer in het GIPOD een samenwerkingszone in die minstens zijn bestaande werkingsgebied dekt. Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt.
De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag.
```

### flemish-gipod-decree-2014 p-2a9564610d4a8904a9140f25 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Als een omleiding wordt ingesteld voor een grondwerk, een werk of een evenement, wordt die in het GIPOD ingegeven.
De Vlaamse Regering bepaalt:
1° de informatie die minstens moet worden ingegeven bij de omleiding;
2° de procedure die de verschillende betrokken actoren moeten volgen bij het ingeven van een omleiding in het GIPOD;
3° de verantwoordelijkheden voor de betrokken actoren bij de ingave en het beheer van informatie over de omleiding in het GIPOD;
4° de uiterlijke termijnen waarbinnen de omleidingen in het GIPOD moeten zijn ingegeven.
```

### pipelines-act-1965 p-3e56931c129aa21cdc0b316e (context by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Art. 18/6. [1 De artikelen XV.69, XV.71, XV.73 en XV.74 van het Wetboek van economisch recht zijn toepasselijk op de strafrechtelijke inbreuken bedoeld in artikel 18/4.]1
----------
(1)<Ingevoegd bij W 2023-11-05/07, art. 70, 062; Inwerkingtreding : 21-12-2023>
```

### pipelines-act-1965 p-60d3ca0162820a8fb22442f2 (cited by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Art. 19. Overtreding (van artikel 22) van deze wet en van de besluiten gesteld tot uitvoering van deze wet wordt gestraft met gevangenisstraf van acht dagen tot een maand en met geldboete van [1 2,48 euro tot 2.478,94 euro ]1, of met één van die straffen alleen. In geval van herhaling wordt de geldboete verdubbeld en wordt de overtreder gestraft met gevangenisstraf van vijftien dagen tot drie jaar. <W 1999-04-29/43, art. 20, 003; Inwerkingtreding : 05-06-2002>
De bepalingen van het Eerste Boek van het Strafwetboek met inbegrip van hoofdstuk VII en artikel 85 zijn toepasselijk op de in het eerste lid bedoelde overtredingen.
De artikelen 523 en 525 van het Strafwetboek zijn toepasselijk op de opzettelijke beschadiging of vernieling van eender welke gasvervoerinstallatie.
----------
(1)<W 2012-01-08/02, art. 98, 029; Inwerkingtreding : 21-01-2012>
```

### pipelines-act-1965 p-ba6a0cbb4b4516e1cb61d956 (context by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Art. 19bis. [1 De aardgasondernemingen aan de Algemene Directie Energie, op straffe van dwangsom van een maximumbedrag van 1 % van de jaaromzet van de betrokken activiteit in België, alle informatie mede die ze nodig heeft voor de uitoefening van zijn opdrachten krachtens deze wet.]1
----------
(1)<Ingevoegd bij W 2012-01-08/02, art. 99, 029; Inwerkingtreding : 21-01-2012>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (cited by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-106075a4d6f6db30207f0222 (context by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
§ 8. Behoudens indien de wet anders bepaalt, moet in de wettelijke bepalingen die voor hun toepassing verwijzen naar een strafdrempel van een gevangenisstraf van minimum een jaar, deze verwijzing worden gelezen als een verwijzing naar een gevangenisstraf van niveau 2, bepaald door artikel 36."
HOOFDSTUK 3. - Wijzigingsbepalingen
Afdeling 1.
<Opgeheven bij W 2026-03-16/08, art. 125, 003; Inwerkingtreding : 31-08-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### pipelines-works-royal-decree-1988 p-cfa2db442a03726a42c2d2b1 (context by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb, lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed)

```text
Art. 8.[1 De minister bevoegd voor Energie is belast met de uitvoering van dit besluit.]1
----------
(1)<KB 2019-04-22/17, art. 8, 004; Inwerkingtreding : 01-07-2019>
```

### pipelines-works-royal-decree-1988 p-23a10ca2bb29e9230b5493b4 (cited by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb, lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed)

```text
Aanhef
Gelet op de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen, inzonderheid op artikel 16, eerste lid, 8°, gewijzigd door de wet van 28 juli 1987;
Overwegende dat de bepalingen opgenomen in artikel 2, 2°, alsook in de hoofdstukken III, IV, V, VI en VII van de voormelde wet van 12 april 1965, werden uitgebreid door het koninklijk besluit van 15 juni 1967 tot het vervoer door middel van leidingen van vloeibare en/of vloeibaar gemaakte koolwaterstoffen andere dan deze beoogd door artikel 1, littera a, van deze wet, door het koninklijk besluit van 15 juni 1967 tot dit van pekel, natronloog en afvalvloeistoffen en door het koninklijk besluit van 14 maart 1969 tot dit van zuurstof in gasvormige toestand;
Overwegende dat de bepalingen van de artikelen 3, tweede lid, 6 tot en met 13, 15, eerste lid, 16 en 21 van de voormelde wet van 12 april 1965 door het koninklijk besluit van 19 februari 1971 van toepassing werden verklaard op het vervoer van nijverheidsafvalwaters door middel van collectoren langs het Albertkanaal;
Overwegende dat de uitbaters van ondergrondse installaties van openbaar nut een bijzondere kennis bezitten van de ondergrond, en dat zij veelvuldig en snel moeten kunnen tussenkomen;
Gelet op het advies van de Raad van State;
Op de voordracht van Onze Vice-Eerste Minister, Minister van Economische Zaken en het Plan en van Onze Staatssecretaris voor Energie,
.....
```

### pipelines-works-royal-decree-1988 p-23be97f8ecf0ecb2ea793b70 (context by lk-206e938b-fc9b-448e-a8d6-f7c1d3b08feb, lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed)

```text
Wijziging(en)
Koninklijk Besluit van 22-04-2019 gepubliceerd op 09-05-2019
Gewijzigde artikelen :
1; 2-5; 5/1; 6; 6/1-6/4; 7; 8
Koninklijk Besluit van 20-06-2007 gepubliceerd op 10-07-2007
Gewijzigde artikelen :
2; 3
Koninklijk Besluit van 18-01-2006 gepubliceerd op 31-01-2006
Gewijzigde artikelen :
1; 2; 3
```

### pipelines-act-1965 p-d8a999ae06461bc0ec502cde (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
Art. 11.[1 Het gebruik waartoe het openbaar domein of privéterreinen die gedeeltelijk worden bezet, is bestemd, moet worden geëerbiedigd.]1 Deze bezetting brengt generlei bezitsberoving mee, maar vormt een wettelijke erfdienstbaarheid van openbaar nut die elke daad verbiedt welke de gasvervoerinstallatie of de exploitatie ervan kan schaden.
[1 ...]1.
[1 ...]1.
----------
(1)<W 2014-05-08/23, art. 25, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-a3a03e43e7e0f39852745745 (cited by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
Art. 12.[1 De eigenaar van het private erf dat met de erfdienstbaarheid zoals voorzien in artikel 11 is bezwaard, kan binnen de termijn door de Koning bepaald, aan de minister laten weten dat hij aan de gerechtigde van die erfdienstbaarheid vraagt het bezette gedeelte van het terrein aan te kopen.
Wanneer tussen de eigenaar van het bezwaarde erf en de houder van een vervoervergunning geen overeenstemming wordt bereikt over een verkoop in der minne, is het hiernavolgende artikel 14 van toepassing.
De vervoerinstallaties moeten worden verplaatst of, zo nodig, weggenomen op verzoek van de eigenaar van het bezwaarde erf of van degene die het recht heeft om er bouwwerken op uit te voeren of om het te omsluiten met een ondoordringbare muur of omheining.
Indien de betrokkenen waarvan sprake in het derde lid dit recht uitoefenen zonder de verplaatsing of het wegnemen van de vervoerinstallaties te eisen, behoudt de gerechtigde op de erfdienstbaarheid het recht om het toezicht op deze installaties uit te oefenen en om de werken uit te voeren die nodig zijn voor hun werking, hun onderhoud en hun herstelling.
De kosten veroorzaakt door het verplaatsen of wegnemen van de vervoerinstallaties komen ten laste van de gerechtigde op de erfdienstbaarheid; echter, de in het derde lid vermelde personen moeten minstens zes maanden voor zij de voorgenomen werken aanvangen, de gerechtigde op de erfdienstbaarheid hiervan schriftelijk verwittigen.]1
----------
(1)<W 2014-05-08/23, art. 26, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-501d06a2775a9bbc231b24fe (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
Art. 13. De gerechtigde op de erfdienstbaarheid, bepaald in artikel 11, is verplicht een vergoeding te betalen aan de eigenaar van het erf dat met deze erfdienstbaarheid bezwaard is of aan hen die de werkelijke rechten bezitten welke aan dit erf verbonden zijn.
Deze vergoeding kan ineens uitbetaald worden, en geldt dan als een forfaitaire vergoeding; zij kan ook worden uitbetaald in de vorm van een jaarlijkse vooruit te betalen uitkering.
De (houder van een vervoervergunning) moet bovendien de schade vergoeden die berokkend wordt door de werken welke hij uitvoert voor de oprichting of gedurende de exploitatie van zijn gasvervoerinstallaties, alsook de schade aan derden berokkend, hetzij uit hoofde van de werken, hetzij door de benuttiging van het erf dat met de erfdienstbaarheid bezwaard is; de vergoedingen voor de berokkende schade komen volledig ten laste van deze houder; zij zijn verschuldigd aan de personen aan wie de schade berokkend wordt; hun bedrag wordt vastgesteld hetzij in der minne, hetzij door de rechtbanken. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
```

### pipelines-act-1965 p-949b442a216388765b8a7ec6 (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
55° " kwetsbare afnemer " : elke beschermde huishoudelijke afnemer in de zin van het punt 54° evenals elke eindafnemer die door de Gewesten als kwetsbaar wordt beschouwd;
56° " gesloten industrieel net " : een net binnen een geografisch afgebakende industriële of commerciële locatie of een locatie met gedeelde diensten dat in de eerste plaats bestemd is om de eindafnemers die op deze locatie gevestigd zijn te bedienen, dat geen huishoudelijke afnemers bevoorraadt en waarin :
a) de exploitatie of het productieproces van de gebruikers van dat net om specifieke technische of veiligheidsredenen geïntegreerd is; of
b) het aardgas wordt gedistribueerd aan de eigenaar of beheerder van het gesloten distributienet of de daarmee verwante bedrijven;
57° " beheerder van gesloten industrieel net " : natuurlijke of rechtspersoon, eigenaar van een gesloten industrieel net, of die beschikt over een gebruiksrecht op een dergelijk net. De natuurlijke of rechtspersoon die een eindafnemer via zijn aansluitingspunt aan het aardgasvervoersnet zonder financiële prestatie of compensatie laat afnemen, is geen beheerder van een gesloten industrieel net;
58° " gebruiker van een gesloten industrieel net " : een eindafnemer aangesloten op een gesloten industrieel net;
59° " transactie " : alle verrichtingen die leiden tot een controlewijziging van de beheerder van het aardgasvervoersnet en die van aard zijn om de naleving van de eisen van onafhankelijkheid van de artikel en 8/3 tot 8/6 en 15/1, § 2 in het gedrang te brengen en die met toepassing van artikel 8, § 4bis aan de Commissie moeten worden meegedeeld,
60° [12 "interconnector": een vervoersleiding die een grens tussen lidstaten overschrijdt of overspant met de bedoeling de nationale vervoersnetten van die lidstaten aan elkaar te koppelen, of een vervoersleiding tussen een lidstaat en een derde land tot aan het grondgebied van de lidstaten of tot aan de territoriale wateren van die lidstaat;]12
[6 60° bis: "beheerder van een interconnector": een natuurlijke of rechtspersoon die het beheer van een interconnector verzorgt en aangewezen is overeenkomstig artikel 8/1bis.]6
61° " aardgasderivaat " : een financieel instrument, bedoeld in de bepalingen die de punten 5, 6 en 7 van deel C van bijlage I bij Richtlijn 2004/39/EG van het Europees Parlement en de Raad van 21 april 2004 betreffende markten voor financiële instrumenten omzetten, wanneer het genoemde instrument betrekking heeft op aardgas;
62° " variabele energieprijs " : de prijs van de energiecomponent binnen een variabel contract die de leverancier aanrekent aan huishoudelijke eindafnemers en K.M.O.'s en die met regelmatige tussenpozen geïndexeerd wordt op basis van een contractueel overeengekomen indexeringsformule (exclusief nettarieven, taksen en heffingen);
63° [11 kmo's : de eindafnemers met een jaarlijks verbruik van minder dan 100 MWh gas voor het geheel, per eindafnemer, van hun toegangspunten op het transmissie-/vervoersnet en/of distributienet.]11 [4 ;]4 ]2
[4 64° "voorwetenschap" : elke voorwetenschap in de betekenis van artikel 2, (1), van de Verordening (EU) nr. 1227/2011;
65° "marktmanipulatie" : elke marktmanipulatie in de betekenis van artikel 2, (2), van de Verordening (EU) nr. 1227/2011;
66° "poging tot markmanipulatie" : elke poging tot marktmanipulatie in de betekenis van artikel 2, (3), van de Verordening (EU) nr. 1227/2011;
67° "Voor groothandel bestemde energieproducten" : elk voor de groothandel bestemd energieproduct in de betekenis van artikel 2, (4), van de Verordening (EU) nr. 1227/2011;
68° "verbruikscapaciteit" : de verbruikscapaciteit in de betekenis van artikel 2, (5), van de Verordening (EU) nr. 1227/2011;
69° "groothandelsmarkt voor energie" : de groothandelsmarkt voor energie in de betekenis van artikel 2, (6), van de Verordening (EU) nr. 1227/2011;]4
[4 70° "bebouwde grond" : de grond waarop zich een gebouw bevindt dat hoofdzakelijk of uitsluitend als functie heeft om personen op duurzame wijze in onder te brengen;
71° "niet bebouwde grond" : elke andere grond dan deze bedoeld in 70° ;
```

### pipelines-act-1965 p-f833bfac94260ffd2dc02151 (cited by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
72° "ondoordringbare muur" : de muur die bestemd is om de toegang tot een private grond te verhinderen;
73° "ondoordringbare omheining" : de omheining gelijkwaardig aan een muur bestemd om de toegang tot een private grond te verhinderen. De omheiningen van weilanden, velden of bossen worden, ongeacht het gebruikte materiaal, niet beschouwd als ondoordringbare omheiningen.]4
[7 74°[17 ...]17
75° [17 ...]17
[8 76° [17 ...]17
[7 77° [17 ...]17
78° [17 ...]17
[10 79° "netten voor warmtevoorziening op afstand": geheel van leidingen voor de warmtevoorziening vanuit een centrale productie-installatie om het verwarmen van gebouwen en de levering van huishoudelijk warm water te garanderen;]10
[13 80° "actief product" : het aanbod van een energieleveringscontract aan huishoudelijke afnemers en/of kmo's dat door hen kan worden onderschreven via de website of app van de leverancier en/of via prijsvergelijkers, al dan niet aangevuld met andere publieke kanalen;
81° "goedkoopste equivalent product" : het aanbod van een standaardcontract voor levering van aardgas aan huishoudelijke afnemers en/of kmo's dat de laagste prijs draagt binnen het gamma van de leverancier en dat dezelfde kenmerken heeft als het lopende contract van de afnemer, met name op het vlak van vaste of variabele prijs, duurtijd van de overeenkomst in geval van een bepaalde duur, diensten die zijn inbegrepen in de overeenkomst, exclusief online of niet, groene of grijze energie;]13
[14 82° "reserveprijs": de minimumprijs waartegen de beheerder van de opslaginstallatie voor aardgas akkoord gaat om de opslagcapaciteit te verkopen en waartegen hij de veiling start;
83° "Verordening (EU) 2017/1938": Verordening (EU) 2017/1938 van het Europees Parlement en de Raad van 25 oktober 2017 betreffende maatregelen tot veiligstelling van de gasleveringszekerheid en houdende intrekking van Verordening (EU) nr. 994/2010;]14
[15 84° "vaste vergoeding": forfaitaire vergoeding voor administratieve kosten of abonnementskosten die leveranciers of tussenpersonen kunnen aanrekenen aan eindafnemers;
85° "warmtebedrijf": elke natuurlijke of rechtspersoon die via netten voor warmtevoorziening op afstand warmte levert.]15
(NOTA : bij arrest nr 117/2013 van 07-08-2013 (B.S. 27-09-2013, eerste editie, p. 68336-68380), heeft het Grondwettelijk Hof de woorden « in de eerste plaats » en « , dat geen huishoudelijke afnemers bevoorraadt » in artikel 1, 56° vernietigd en de tweede zin in artikel 1, 57° vernietigd)
----------
(1)<W 2011-06-11/13, art. 2, 028; Inwerkingtreding : 11-07-2011>
(2)<W 2012-01-08/02, art. 55, 029; Inwerkingtreding : 21-01-2012>
(3)<W 2014-03-26/06, art. 2, 034; Inwerkingtreding : 01-04-2014>
(4)<W 2014-05-08/23, art. 19, 035; Inwerkingtreding : 14-06-2014>
```

### pipelines-act-1965 p-5602acb4b04c73924e25b6e3 (context by lk-52fd9287-2776-4a49-8e1d-2a1bf65c4c31)

```text
(5)<W 2015-07-08/01, art. 2, 037; Inwerkingtreding : 26-07-2015>
(6)<W 2016-12-25/03, art. 3, 039; Inwerkingtreding : 08-01-2017>
(7)<W 2017-07-31/04, art. 2, 041; Inwerkingtreding : 19-08-2017>
(8)<W 2017-07-31/04, art. 2, 041; Inwerkingtreding : 01-06-2019>
(9)<W 2019-05-09/10, art. 2, 042; Inwerkingtreding : 24-06-2019>
(10)<W 2019-05-02/30, art. 1, 043; Inwerkingtreding : 01-01-2020>
(11)<W 2020-06-12/10, art. 2, 047; Inwerkingtreding : 01-09-2021>
(12)<W 2021-05-18/04, art. 3, 048; Inwerkingtreding : 06-06-2021>
(13)<W 2021-06-04/21, art. 2, 053; Inwerkingtreding : 01-01-2022>
(14)<W 2022-02-14/04, art. 7, 054; Inwerkingtreding : 16-02-2022>
(15)<W 2022-02-28/03, art. 2, 055; Inwerkingtreding : 18-03-2022>
(16)<W 2023-05-21/02, art. 13, 060; Inwerkingtreding : 17-06-2023>
(17)<W 2026-03-11/08, art. 3, 067; Inwerkingtreding : 12-05-2026>
```

### pipelines-act-1965 p-819c7dab541423cbc8eb333a (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 8/7. [1 Onder voorbehoud van artikel 4 worden alle vervoerinstallaties, ongeacht de begunstigde ervan, en alle werken uitgevoerd voor de aanleg en de uitbating van deze installaties, op onweerlegbare wijze geacht van openbaar nut te zijn.
De Koning bepaalt de nadere regels van het eerste lid van dit artikel.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 22, 035; Inwerkingtreding : 01-03-2017>
```

### pipelines-act-1965 p-cc91632bf9e2dcbf906b81a5 (cited by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 9.De (houder van een vervoervergunning) heeft het recht alle werken uit te voeren, onder, op of boven het openbaar domein, die nodig zijn voor de oprichting, de werking en het onderhoud in goede staat van de gasvervoerinstallaties. Deze werken moeten worden uitgevoerd overeenkomstig (de voorwaarden die in de vervoervergunning zijn vermeld), en met inachtneming van alle ter zake geldende wets- en verordeningsbepalingen. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
Wanneer 's lands belang het vereist, heeft de Koning het recht de ligging of het tracé van de gasvervoerinstallatie en de desbetreffende werken te doen wijzigen. De kosten van deze wijzigingen komen ten laste van degene die de gasvervoerinstallatie exploiteert.
Ditzelfde recht bezitten ook de Staat, de provincie en de gemeente ten aanzien van de gasvervoerinstallaties op hun openbaar domein opgericht. De aldus verrichte wijzigingen geschieden op kosten van degene die de gasvervoerinstallatie exploiteert, indien zij zijn opgelegd hetzij terwille van de openbare veiligheid, hetzij terwille van de vrijwaring van het landschapsschoon, hetzij in het belang van een openbare dienst of van de waterlopen, kanalen en openbare wegen, hetzij wegens verandering in de toegangen tot de eigendommen gelegen langs de openbare weg. In de andere gevallen komen de kosten ten laste van de Staat, de provincie of de gemeente; deze laatste kunnen dan een voorafgaande prijsberekening vragen; als er onenigheid is over de prijs van de uit te voeren werken, kunnen zij ze zelf uitvoeren.
(NOTA : bij arrest nr 08/2016 van 21-01-2016 (B.St. 17-03-2016, p. 18178), heeft het Grondwettelijk Hof het achtste tot elfde lid van artikel 9 vernietigd, ingevoegd bij artikel 23 van W 2014-05-08/23, in zoverre zij van toepassing zijn op het openbaar domein bedoeld in artikel 6, § 1, X, eerste lid, 1° tot 5°, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen)
```

### pipelines-act-1965 p-d8a992b53d90a8d0e00b9176 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 10.Na onderzoek kan de Koning van openbaar nut verklaren het oprichten van een gasvervoerinstallatie onder, op of boven [1 het geheel of een deel van de private niet bebouwde gronden en die niet volledig omsloten zijn met een ondoordringbare muur of omheining]1.
Deze verklaring van openbaar nut verleent aan (de houder van een vervoervergunning), ten voordele van wie zij wordt gedaan, het recht gasvervoerinstallaties op te richten onder, op of boven deze private gronden, het toezicht op deze installaties te houden en de werken uit te voeren die nodig zijn voor de werking en het onderhoud ervan, onder de voorwaarden welke in die verklaring zijn genoemd. <W 1999-04-29/43, art. 8, 003; Inwerkingtreding : 05-06-2002>
[1 met de uitvoering van de werken van aanleg van de vervoerinstallatie mag slechts een aanvang worden genomen]1 twee maanden nadat de belanghebbende eigenaars en huurders op de hoogte zijn gebracht bij ter post aangetekend schrijven.
----------
(1)<W 2014-05-08/23, art. 24, 035; Inwerkingtreding : 01-03-2017 (KB 2016-12-01/37, art. 31, 1°)>
```

### pipelines-act-1965 p-c47fc768b94e8c3962c1ae22 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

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
Dossiernummer : 1965041230
Naar boven
Naar boven
```

### pipelines-act-1965 p-87b9a7e1ae44ef51c2ebc0cc (cited by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Titel
1965041214
12 APRIL 1965. - Wet betreffende het vervoer van gasachtige produkten en andere door middel van leidingen. (NOTA : opgeheven voor het Waalse Gewest, wat betreft de milieubescherming voor de in het decreet van 11 maart 1999 betreffende de milieuvergunning bedoelde inrichtingen, bij DWG 1999-03-11/39, art. 175; Inwerkingtreding : 01-10-2002) (NOTA : Art. 9 ; 13 ; 15/1 gewijzigd met ingang op een onbepaalde datum bij W 2014-05-08/23, art. 23; 27; 28, 035; Inwerkingtreding : onbepaald ) (NOTA : Raadpleging van vroegere versies vanaf 23-09-1987 en tekstbijwerking tot 20-07-2026)
Publicatie: 7 mei 1965
Nummer: 1965041214
bladzijde: 5260
Dossiernummer: 1965-04-12/30
Inwerkingtreding : 17 juni 1965
67 gearchiveerde versies
185 uitvoeringbesluiten
```

### pipelines-act-1965 p-7aecb89bbd5086c5ac79e779 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Inhoudstafel
HOOFDSTUK I. - Definities.
```

### pipelines-act-1965 p-12e29a511cc5fc53a9f5da48 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 15/28. [1 Onverminderd artikel 15/26, § 4 kan de Federale Overheidsdienst Financiën, bij ontstentenis van betaling of laattijdige betaling van het bedrag bedoeld in artikel 15/26, § 1 de beheerder van het aardgasvervoersnet, na hem te hebben gehoord of naar behoren te hebben opgeroepen, een verhoging van de bijdrage opleggen van maximum 10 % van het bedrag bedoeld in artikel 15/26, § 2. Deze verhoging wordt ingevorderd zoals de bijdrage bedoeld in artikel 15/26, § 1.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 20, 058; Inwerkingtreding : 30-12-2022>
HOOFDSTUK V. - [1 Uitvoering van de wet, de veiligheidsregels en Technische Codes voor de vervoerinstallaties]1
----------
(1)<W 2014-05-08/23, art. 33, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-21ff3b2bb7fa13d8b42af425 (cited by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
Art. 16.Voor de uitvoering van deze wet bepaalt de Koning onder meer :
1° [1 ...]1;
2° welke overheden of diensten, behalve provincies en gemeenten, moeten worden geraadpleegd en binnen welke termijn zij hun advies moeten geven;
3° de procedure en de formaliteiten die in acht moeten worden genomen bij elk in artikel 9 bedoeld gebruik van het openbaar domein, of wanneer de centrale, provinciale of gemeentelijke overheden, overeenkomstig hetzelfde artikel, de op hun openbaar domein aangelegde vervoerinstallaties willen doen wijzigen;
4° de procedure die moet worden gevolgd voor de verklaring van openbaar nut bedoeld in artikel 10, en binnen welke termijn gevolg moet worden gegeven aan een aanvraag tot verklaring van openbaar nut;
5° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002>
6° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002>
7° de [2 schadebedingen]2 die mogen worden gesteld in geval van niet-nakoming van de verbintenissen inzake gasvervoer;
(8° de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren.) [1 Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.]1 <W 1987-07-28/34, art. 1, 002; Inwerkingtreding : 1987-10-03>
De Koning bepaalt ook de schaal van de maximumretributies die de Staat, de provincie of de gemeente, overeenkomstig artikel 13, als vergoeding voor de bezetting van zijn openbaar of privaat domein mag heffen, alsmede de schaal van de minimumuitkeringen die krachtens hetzelfde artikel aan private personen verschuldigd zijn.
----------
(1)<W 2014-05-08/23, art. 34, 035; Inwerkingtreding : 14-05-2016>
(2)<W 2022-04-28/25, art. 32, 057; Inwerkingtreding : 01-01-2023>
Art. 16_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
Voor de uitvoering van deze wet bepaalt de Koning onder meer :
1° [1 ...]1;
2° welke overheden of diensten, behalve provincies en gemeenten, moeten worden geraadpleegd en binnen welke termijn zij hun advies moeten geven;
3° (NOTA : punt 3° opgeheven voor her Brussels Hoofdstedelijk Gewest voor zover het op de bouwplaatsen betrekking heeft. <ORD 2008-07-03/43, art. 91, 021; Inwerkingtreding : 01-11-2013>) de procedure en de formaliteiten die in acht moeten worden genomen bij elk in artikel 9 bedoeld gebruik van het openbaar domein, of wanneer de centrale, provinciale of gemeentelijke overheden, overeenkomstig hetzelfde artikel, de op hun openbaar domein aangelegde vervoerinstallaties willen doen wijzigen;
4° de procedure die moet worden gevolgd voor de verklaring van openbaar nut bedoeld in artikel 10, en binnen welke termijn gevolg moet worden gegeven aan een aanvraag tot verklaring van openbaar nut;
5° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002, voorzover art. 15/3 invoegt in deze wet>
```

### pipelines-act-1965 p-d97d61ab7b28f7dd6632fde3 (context by lk-5a80efe5-45e2-46c8-a4ea-e8ff50fe7281)

```text
6° (...); <W 1999-04-29/43, art. 16, 003; Inwerkingtreding : 05-06-2002, voorzover art. 15/3 invoegt in deze wet>
7° de [2 schadebedingen]2 die mogen worden gesteld in geval van niet-nakoming van de verbintenissen inzake gasvervoer;
(8° de voorschriften die moeten worden in acht genomen door eenieder die, in de nabijheid van vervoerinstallaties door middel van leidingen, werken uitvoert, doet uitvoeren of beoogt uit te voeren.) [1 Deze voorschriften kunnen veiligheidsverplichtingen voorzien ten laste van de natuurlijke en rechtspersonen die werken uitvoeren in de nabijheid van leidingen, zonder afbreuk te doen aan de bepalingen van hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk en haar uitvoeringsbesluiten.]1 <W 1987-07-28/34, art. 1, 002; Inwerkingtreding : 1987-10-03>
De Koning bepaalt ook de schaal van de maximumretributies die de Staat, de provincie of de gemeente, overeenkomstig artikel 13, als vergoeding voor de bezetting van zijn openbaar of privaat domein mag heffen, alsmede de schaal van de minimumuitkeringen die krachtens hetzelfde artikel aan private personen verschuldigd zijn.
----------
(1)<W 2014-05-08/23, art. 34, 035; Inwerkingtreding : 14-05-2016>
(2)<W 2022-04-28/25, art. 32, 057; Inwerkingtreding : 01-01-2023>
```

### pipelines-act-1965 p-b5ffa2b7f18fd23bd3d7e4b3 (context by lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed)

```text
Art. 17/1. [1 § 1. De vervoerinstallaties moeten worden ontworpen, gebouwd, geëxploiteerd en buiten gebruik gesteld overeenkomstig de regels voorzien in artikelen 16 en 17.
De houder van een vervoervergunning bouwt, exploiteert, onderhoudt, ontwikkelt en stelt een vervoerinstallatie buiten gebruik op een economische en veilige wijze en zet de redelijke middelen in om de veiligheid van goederen en personen te verzekeren, met respect voor het milieu.
§ 2. De verplichtingen voorzien in § 1 van dit artikel worden in hoofde van de houder van een vervoervergunning als voldaan beschouwd wanneer deze laatste deze wet en de uitvoeringsbesluiten voorzien in artikelen 16 en 17 van de wet alsook de vervoervergunning(en) naleeft.
Zonder afbreuk te doen aan de verplichtingen in hoofde van de betrokkenen bij de uitvoering van werken in de nabijheid van vervoerinstallaties bedoeld in het koninklijk besluit van 21 september 1988, moeten de vervoerinstallaties aan de interne en externe belastingen kunnen weerstaan waaraan zij kunnen worden onderworpen in normale bedrijfsomstandigheden zoals beschreven in de Technische Codes. Deze verplichting van de houder van de vervoervergunning is een middelenverbintenis.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 36, 035; Inwerkingtreding : 14-05-2016>
```

### pipelines-act-1965 p-2f9ca5aeefd788a3ff215383 (cited by lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed)

```text
Art. 17/2.[1 § 1. De volgende personen worden bestraft met een administratieve geldboete van 50 tot 20.000 euro :
1° zij die zich verzetten tegen de onderzoeken en naspeuringen die krachtens deze wet plaatsvinden, zij die weigeren de informatie te verstrekken die zij krachtens deze wet verplicht zijn aan te leveren of zij die hen opzettelijk onjuiste of onvolledige informatie geven;
2° zij die de bepalingen van deze wet of een van de uitvoeringsbesluiten ervan die genomen zijn op basis van de artikelen 16 en 17 overtreden.
In geval van samenloop van inbreuken worden de bedragen van de administratieve boetes bij elkaar opgeteld, zonder dat hun totaal het vierdubbele van het maximum voorzien in het eerste lid kan overschrijden.
De ondernemingen zijn burgerlijk aansprakelijk voor de geldboetes waartoe hun beheerders, zaakvoerders of mandatarissen voor dergelijke inbreuken veroordeeld worden.
§ 2. Onverminderd de bevoegdheden van de officieren van gerechtelijke politie wijst de Koning de ambtenaren van de Overheidsdienst Economie, K.MO., Middenstand en Energie aan die bevoegd zijn om de inbreuken op deze wet en op de besluiten die in uitvoering ervan genomen zijn op te sporen en vast te stellen. Hun processen-verbaal zijn rechtsgeldig tot bewijs van het tegendeel.
[2 § 2/1. Wanneer is vastgesteld dat een handeling een inbreuk op deze wet of één van haar uitvoeringsbesluiten vormt, kunnen de ambtenaren bedoeld in paragraaf 2, een waarschuwing richten tot de overtreder waarbij die tot stopzetting van de handeling wordt aangemaand, overeenkomstig artikel XV.31 van het Wetboek van economisch recht.]2
§ 3. De daartoe gemachtigde agenten kunnen na inzage van de processen-verbaal waarin een inbreuk op de bepalingen van deze wet zijn vastgesteld en die zijn opgesteld door de agenten bedoeld in § 2, de overtreders voorstellen een som te betalen die bepaald wordt met toepassing van § 1, waardoor de openbare vordering teniet wordt gedaan. De betalings- en inningsmodaliteiten worden door de Koning bepaald.
§ 4. De natuurlijke of rechtspersoon aan wie een administratieve geldboete wordt opgelegd kan binnen de door de Koning bepaalde termijn voor betaling van de geldboete, bij de rechtbank van eerste aanleg van Brussel beroep aantekenen tegen de beslissing om een geldboete op te leggen.
Het beroep wordt ingediend via verzoekschrift op tegenspraak op basis van de artikelen 1034bis en volgens van het Gerechtelijk Wetboek.
Het beroep schorst de uitvoering van de beslissing.
De voorschriften van het eerste boek van het Strafwetboek zijn van toepassing, met inbegrip van Hoofdstuk VII en artikel 85.]1
----------
(1)<Ingevoegd bij W 2014-05-08/23, art. 37, 035; Inwerkingtreding : 14-06-2014>
(2)<W 2023-11-05/07, art. 64, 062; Inwerkingtreding : 21-12-2023>
HOOFDSTUK VI. - (Sancties). <W 1999-04-29/43, art. 18; Inwerkingtreding : 24-10-2000>
```

### pipelines-act-1965 p-dfbde299ea804137a1d591a7 (context by lk-792ffef5-bf3c-4d2d-8cce-5dfa7c3e1fed)

```text
Art. 18.<W 2008-12-22/32, art. 68, 023; Inwerkingtreding : 29-12-2008> § 1. Onverminderd de bevoegdheden van de officieren van gerechtelijke politie, wijst de Koning de ambtenaren van de Federale Overheidsdienst Economie, KMO, Middenstand en Energie aan die bevoegd zijn om de overtredingen bedoeld in artikel 19 en 20/1 op te sporen en vast te stellen; hun proces-verbaal heeft bewijskracht tot het tegenbewijs wordt geleverd.
De in het eerste lid bedoelde ambtenaren kunnen :
1° gebouwen, werkplaatsen en hun aanhorigheden tijdens de openings- of werkuren betreden, wanneer dat voor de uitoefening van hun opdracht noodzakelijk is;
2° alle dienstige vaststellingen doen, zich documenten, stukken, boeken en voorwerpen die bij de opsporing en vaststelling nodig zijn, doen vertonen en die in beslag nemen.
Wanneer deze handelingen de kenmerken van een huiszoeking vertonen, mogen ze door de in het eerste lid bedoelde ambtenaren enkel worden gesteld met machtiging van de onderzoeksrechter of de voorzitter van de rechtbank van eerste aanleg die daartoe bij verzoekschrift is aangezocht.
§ 2. De Koning wijst de ambtenaren van de Federale Overheidsdienst Economie, KMO, Middenstand en Energie aan die belast zijn met de administratieve controle op de naleving van deze wet en haar uitvoeringsbesluiten.
§ 3. Onverminderd artikel 8 van het Wetboek van Strafvordering, wijst de Koning de leden van het Directiecomité en de personeelsleden van de Commissie aan die bekleed zijn met de hoedanigheid van officier van gerechtelijke politie.
De leden bedoeld in het voorgaande lid zijn bevoegd om inbreuken op [1 het artikel [2 15/14, § 2, tweede lid, 5° bis]2, 12° en 13°, 16° tot 18°, 20°, 23° en 25°, op het artikel 15/14bis, op het artikel 15/14ter, op het artikel 15/16, § 1, [2 evenals op artikelen 3, 4 en 5 van de Verordening (EU) nr. 1227/2011]2 wat betreft de uitvoering van de opdrachten van de commissie bedoeld in het artikel [2 15/14, § 2, tweede lid, 5° bis]2, 12° en 13°, 16° tot 18°, 23° en 25°, op het artikel 15/14bis, op het artikel 15/14ter en op het artikel 15/16, § 1bis]1, van deze wet en op de uitvoeringsbesluiten ervan op te sporen en vast te stellen, door middel van processen-verbaal die bewijs opleveren tot het tegendeel. Hiertoe kunnen zij :
1° gebouwen, werkplaatsen en hun aanhorigheden tijdens de openings- of werkuren betreden, wanneer zulks voor de uitoefening van hun opdracht noodzakelijk is;
2° alle dienstige vaststellingen doen, zich documenten, stukken, boeken en voorwerpen die bij de opsporing en vaststelling van inbreuken nodig zijn, doen vertonen en die in beslag nemen;
3° alle inlichtingen verzamelen en alle geschreven of mondelinge verklaringen of getuigenissen afnemen;
4° bijstand verlenen in het kader van de uitvoering van de beslissingen van de Commissie.
[2 Om de toepassing van de artikelen 3, 4 en 5 van de Verordening (EU) nr. 1227/2011 te garanderen kan de commissie eisen dat haar, in het kader van en met het oog op het onderzoek, bestaande overzichten van telefoon- en dataverkeer worden bezorgd.]2
Wanneer die daden de kenmerken van een huiszoeking dragen, mogen ze alleen met toepassing van de artikelen 87 tot 90 van het Wetboek van Strafvordering worden ingesteld.
[2 Wanneer de handelingen de kenmerken hebben van het afluisteren van telefoonverkeer, kunnen zij enkel gesteld worden met toepassing van de artikelen 90ter tot 90decies van het Wetboek van strafvordering.
Wanneer een persoon een verklaring of gelijk welke schriftelijke of mondelinge getuigentis aflegt overeenkomstig § 3, tweede lid, 2°, wordt hij bijgestaan door een raadsman.]2
De leden bedoeld in het eerste lid, kunnen voor de uitvoering van hun opdrachten een beroep doen op de openbare macht en beschikken over alle middelen die aan de agenten van de openbare macht worden toegekend. Onverminderd de bijzondere wetten die de geheimhouding van de verklaringen garanderen, zijn de openbare besturen gehouden hun bijstand te verlenen aan deze leden in de uitoefening van hun opdrachten. De leden kunnen eveneens de bijstand vorderen van de overtreder of van zijn aangestelden.
De leden bedoeld in het eerste lid oefenen hun opdracht van officier van gerechtelijke politie uit volgens de regels bepaald door een koninklijk besluit overlegd in Ministerraad, op voorstel van de commissie. Zij leggen de eed af voor de Minister van Justitie, overeenkomstig de bepalingen in uitvoering van het decreet van 31 juli 1831. In hun hoedanigheid van officier van gerechtelijke politie, zijn zij onderworpen aan het toezicht van de procureur-generaal.
----------
(1)<W 2012-01-08/02, art. 97, 029; Inwerkingtreding : 21-01-2012>
```

