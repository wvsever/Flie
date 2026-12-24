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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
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

## lk-db0f7221-43a8-4274-a64d-af8a5f5af37f

- inputSha256: `a60daa9d4e64d09af685d538e74f56c29733293620960abb6505586e2cb4613b`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (cited), ghent-public-domain-works-tax-2026/p-4d5a9580fdd441b95fc96f25 (cited), ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (context), flemish-housing-codex-decree-2020-07-17/p-aa5c6e125742df4b1a68103a (context), flemish-housing-codex-decree-2020-07-17/p-c6b3de1aea68a81ae666bc24 (cited), flemish-housing-codex-decree-2020-07-17/p-8add31f4fbbfb38d57eba10e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db0f7221-43a8-4274-a64d-af8a5f5af37f","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6, second paragraph (version from 1 February 2026): occupations by members of Groep Gent, by recognised worship institutions whose deficits the city must cover under the decree on recognised worship, and in the context of a social housing project (as defined in art. 2 by reference to art. 1.3, § 1, 70° of the Vlaamse Codex Wonen) are exempt from the tax, pro rata to gross floor area for a mixed building project, for the first three assessment years in which the site runs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor de innames:\na. door leden van Groep Gent\nb. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform\nhet Decreet betreffende de materiële organisatie en werking van de erkende erediensten,\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nDeze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4d5a9580fdd441b95fc96f25","quote":"Sociaal woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet\nom te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te\nverbeteren, zoals bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-60272f386187ece97cbba5d6","quote":"Elke inname naar aanleiding van werken in of aan het openbaar domein zelf is uitgesloten van de\ntoepassing van dit belastingreglement.\nElke inname op de waterwegen is uitgesloten van de toepassing van dit belastingreglement."},{"id":"e6","sourceId":"flemish-housing-codex-decree-2020-07-17","passageId":"p-c6b3de1aea68a81ae666bc24","versionId":"1544698","versionStart":"2026-09-08","quote":"70° woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet om te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te verbeteren.\nEen woonproject is sociaal wanneer het de realisatie van sociale huurwoningen, sociale koopwoningen of sociale kavels, met inbegrip van de eventuele gemeenschappelijke voorzieningen en bescheiden huurwoningen betreft.\nEen sociaal woonproject is gemengd wanneer aan minstens één van de volgende voorwaarden is voldaan:"}],"actor":{"text":"Members of Groep Gent, recognised worship institutions whose deficits the City of Ghent must cover, and taxpayers whose occupation takes place in the context of a social housing project (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the tax for those occupations.","evidenceIds":["e1"]},"conditions":[{"text":"For a mixed building project ('gemengd bouwproject') the exemption applies pro rata to the gross floor area. In the archived copy this sentence is indented under item c (social housing project) and is read as qualifying that exemption; the text does not say so expressly, and 'gemengd bouwproject' is not defined in the regulation. The Codex provision referred to in art. 2 sets its own conditions for when a social housing project is 'gemengd' (mixed); whether that notion bears on the regulation's different term is not settled by the text.","evidenceIds":["e2","e6"]},{"text":"'Sociaal woonproject' (art. 2): a social housing project or another housing project set up to house families or single persons or to improve their housing situation, as referred to in art. 1.3, § 1, 70° of the Vlaamse Codex Wonen. That Codex provision gives these words as its definition of 'woonproject' and then says that a housing project is social when it concerns the realisation of social rental dwellings, social purchase dwellings or social plots, including any common facilities and modest rental dwellings. Whether exemption (c) covers only social housing projects in that Codex sense or every housing project within the words copied into art. 2 is not settled by the regulation's text: UNKNOWN, the company decides with its own adviser.","evidenceIds":["e3","e6"]},{"text":"Scope (art. 1): the regulation excludes from its application every occupation in connection with works in or on the public domain itself and every occupation on the waterways.","evidenceIds":["e5"]}],"timing":[{"text":"These exemptions are limited to the first three assessment years in which the site runs.","evidenceIds":["e2"]},{"text":"Art. 6 is marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-93cf6fce-dd0b-434a-b3f2-215023fbc526, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the Groep Gent, recognised worship and social housing exemption of the second paragraph of art. 6, with its three-year limit only. Quotations re-checked against the archived text. The art. 2 definition of 'sociaal woonproject' was added (MINOR finding).","LR5 improvement 2026-12-24: added the art. 1 scope exclusions (occupations for works in or on the public domain itself, occupations on the waterways) as a condition with evidence from art. 1 (SCOPE, MINOR, final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-faff0ee2b335db8a1884c4a0).","LR5 improvement 2026-12-24: added evidence from the archived Vlaamse Codex Wonen, art. 1.3, § 1, 70°, flagged as UNKNOWN whether exemption (c) is limited to social housing projects in the Codex sense, and removed the statement that the Codex is not archived (CONDITIONS, MAJOR, final review claude-w25-rev-b); the pro rata sentence is now tied to item c as the layout shows, without stating it as settled, and the Codex notion of a mixed social housing project is mentioned without being applied (LOGIC, MINOR, final review claude-w25-rev-a).","Art. 6(c) refers to 'Artikel 2.§ 5', but art. 2 is an unnumbered list of definitions; the reference is read as the art. 2 definition of 'sociaal woonproject'. The decree on recognised worship is not archived and was not read; who belongs to 'Groep Gent' is not defined in the copy. The Vlaamse Codex Wonen is archived (`flemish-housing-codex-decree-2020-07-17`) only with the version of art. 1.3 from 8 September 2026 (version 1544698); the versions in force when the regulation was adopted and earlier in 2026 were not read.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","evidenceIds":["e1"],"note":"Atomic successor: art. 6, second paragraph (Groep Gent, worship and social housing exemption)."}]}
```

## lk-eff50574-7e9a-459e-aaac-defb1baf0ce1

- inputSha256: `053a631283cc38cd0def5a1970544c037ea412ed96dd208587f62e29caa9bb80`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eff50574-7e9a-459e-aaac-defb1baf0ce1","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): for projects requiring large logistic movements, the possibility of transport over water must always be considered","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid\nvan transport over water overwogen worden."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Consider the possibility of transport over water.","evidenceIds":["e1"]},"conditions":[{"text":"The project requires large logistic movements.","evidenceIds":["e1"]}],"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The archived regulation uses 'large logistic movements' (grote logistieke bewegingen) only in this provision and does not define it; it does not say who must consider water transport or how the consideration is shown; that stays unknown. The client's proof for a water-bound site is recorded in lk-f438df9f-53d0-40df-a12a-7260e61dddcb.","For Flie: a planner could see the company's own note of this Ghent site-transport principle; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2

- inputSha256: `7cd241f7bc813e7cc99a215a9a73af2a53612f1d920965b0805fac49c5236080`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2","kind":"deadline","title":"Ghent NINF regulation, art. 26.2 (category 1 and 2 and specific works, Ghent partly derogating provision): before the works start, the utility company or client sends the City of Ghent a digital copy of the written information letter to residents","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal\neen kopie van deze brief ."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken\ntenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"26.2. Werken van categorie 1 en 2 en specifieke werken"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of category 1 and 2 and specific works in Ghent.","evidenceIds":["e1","e3"]},"action":{"text":"Send the City a digital copy of the residents' letter before the works start.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to category 1 and 2 and specific works (art. 26.2).","evidenceIds":["e3"]},{"text":"The copy is of the written information that art. 26.2 requires the utility company or client to give the residents in the immediate surroundings at least 48 hours before the start (lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Before the works start.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The text sets no specific consequence for a missing copy; whether the City's power to refuse or stop the works when the information duty is not fulfilled (Ghent supplementary provision; art. 26.4) reaches it is not stated.","Art. 66, § 3 (chapter III, whose commencement date is unknown) applies the information duty of art. 26.2 to works under an annual authorisation unless the college sets other conditions (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the digital copy of the residents' letter to the City). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-f438df9f-53d0-40df-a12a-7260e61dddcb

- inputSha256: `c2e1c42e08ebb297f164d63d2ad94734417847402a0af41c9d962f6561aebceb`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f438df9f-53d0-40df-a12a-7260e61dddcb","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): for a water-bound site, the client (opdrachtgever) shows the factual impossibility of water transport (or site set-up)","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Als het om een watergebonden werf gaat, toont de opdrachtgever\nde feitelijke onmogelijkheid van watertransport (of werfinrichting) aan."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (opdrachtgever) of the works; art. 28 states the site-transport principles, of which this is one.","evidenceIds":["e1","e2"]},"action":{"text":"Show the factual impossibility of water transport (or site set-up).","evidenceIds":["e1"]},"conditions":[{"text":"The site is a water-bound site (watergebonden werf).","evidenceIds":["e1"]}],"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The archived regulation uses 'water-bound site' (watergebonden werf) only in this provision and does not define it, nor does it say to whom, when or in what form the impossibility is shown; that stays unknown.","For Flie: a planner could see the company's own note of this Ghent proof requirement on a site; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8

- inputSha256: `7e6639c24936e26c251b9885795f21fb6ab261e5d138e6670548dbba381fd367`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8","kind":"prohibition","title":"Ghent NINF regulation, art. 66, § 2, second paragraph, first sentence (chapter III): if the holder of the annual authorisation cannot meet the aforementioned terms for any reason, the planned occupation may go ahead only with the competent service's prior consent by e-mail","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Indien de houder van de jaartoelating voormelde termijnen om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van de\nbevoegde dienst."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Does not let the planned occupation go ahead without the competent service's prior consent by e-mail.","evidenceIds":["e1"]},"conditions":[{"text":"The holder cannot meet the aforementioned terms, for whatever reason.","evidenceIds":["e1"]}],"timing":[{"text":"The consent must be given before the occupation (voorafgaande toestemming).","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","'The aforementioned terms' (voormelde termijnen) refers to the terms of the first paragraph of art. 66, § 2, recorded in lk-2f038ede-36d4-4e02-af32-f5804280a7f0 and lk-592c9ff4-aa09-48a7-acd0-d3d67ee51c08; which of them a given case concerns was not analysed further.","LR5 improvement 2026-12-24: split from lk-667bf021-c292-4914-8aaa-ac74f96982d0, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined four separately amendable rules of art. 66, § 2, first and second paragraphs (planned-use notification, urgent-works registration, prior e-mail consent when the terms cannot be met, report of a portal failure) with different triggers or actors; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-667bf021-c292-4914-8aaa-ac74f96982d0","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa

- inputSha256: `10e2aac5a301c2e079aa0f9c8e3fd96dd54bee72b2fff484b38a06d0202ac596`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa","kind":"reference","title":"Ghent NINF regulation, art. 66, § 2, fourth paragraph (chapter III): the competent service (IPR) may always refuse the use of the annual authorisation at a given place and/or date because of a conflict with other occupations or other hindrance risks, and ask the holder to remove signalling already placed immediately","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"De bevoegde dienst (IPR) kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren wegens conflict met andere innames of andere hinderrisico’s, en de houder van de\njaartoelating verzoeken om reeds geplaatste signalisatie onmiddellijk te verwijderen."}],"actor":{"text":"The competent service (IPR) of the City of Ghent; the request to remove signalling is addressed to the holder of the annual authorisation.","evidenceIds":["e1"]},"action":{"text":"May refuse the use of the annual authorisation at a given place and/or date, and may ask the holder to remove signalling already placed immediately.","evidenceIds":["e1"]},"conditions":[{"text":"The refusal is based on a conflict with other occupations or other hindrance risks, at a given place and/or date.","evidenceIds":["e1"]}],"timing":[{"text":"The IPR may refuse at any time (steeds); removal of signalling already placed is requested immediately (onmiddellijk).","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it.","Kind reference: the record states a power of the authority; the text says the IPR may request removal and states no separate sanction in this paragraph.","The no-priority effect of the authorisation (third paragraph) is recorded in lk-8ba3bdbf-580d-43dd-a9cb-db9dd6061643.","LR5 improvement 2026-12-24: split from lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5, which an Opus final review (claude-w25-rev-a, package lp-fe76d1d47e62209137695a57) found joined two separately amendable rules of art. 66, § 2, third and fourth paragraphs (the no-priority effect of the authorisation and the IPR power to refuse a use and request removal of signalling) with different actors; the other final review (claude-w25-rev-b) passed it but found the conflict check misfiled as a condition of the refusal power. This record states one of the two rules. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (context by lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e)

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

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (cited by lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e)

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

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context by lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e)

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

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

```text
Artikel 28. Algemene bepalingen bij de uitvoering van de werken
Aanvullende bepaling Stad Gent
Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor
de uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):
domeintoelating/reservatievergunning, signalisatievergunning/uitvoeringsvergunning, jaartoelating. In het
kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden.
Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op
schoolfietsroutes.
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen, zoals nader bepaald onder artikel 29. Het werftransport maakt zoveel mogelijk gebruik
van het hoger wegennet. Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid
van transport over water overwogen worden. Als het om een watergebonden werf gaat, toont de opdrachtgever
de feitelijke onmogelijkheid van watertransport (of werfinrichting) aan.
Bij laad- en losbewegingen op de rijweg wordt steeds maximaal aandacht gegeven aan een voldoende en veilige
doorgang voor voetgangers en fietsers;
Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen
geven, conform artikel 45 van het KB van 1/12/1975.
De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert
```

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (context by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

```text
alle bepalingen van deze code. Deze bepalingen uit de code worden zoveel als mogelijk afgestemd
met de ‘Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare
domein in Vlaanderen’.
Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders
afgesproken.
De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor
een werk gestipuleerde uitvoeringsmodaliteiten en voorwaarden.
Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt.
Reglement over infrastructuur- en nutswerken in Gent - pag 29 van 56
Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf.
De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de
domeinbeheerder, van derden, …) en houdt deze intact.
Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het
verleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar
en/of beheerder.
Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan
laat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,
vermeld op de aanduidingsplaat, indien het voor de uitvoering van de werken noodzakelijk was ze
tijdelijk te verwijderen. De omkaderingen (ook onderkaders) en straatpotten worden zodanig
geplaatst, dat een normale bediening van de toestellen gewaarborgd is. Ontmoet hij problemen met
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-eff50574-7e9a-459e-aaac-defb1baf0ce1, lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2, lk-f438df9f-53d0-40df-a12a-7260e61dddcb)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2)

```text
Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of
project, gelden aangepaste regels.
De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is.
26.1. Algemene principes inzake communicatie met de bewoners
De Stad Gent en de nutsbedrijven / de opdrachtgevers streven ernaar om de burger, de
handelszaken, de bedrijven, … tijdig te informeren over de geplande werken via alle beschikbare
kanalen zodat deze zich maximaal kunnen voorbereiden op de voorziene hinder.
De opdrachtgever maakt voldoende afspraken over toegankelijkheid en beleveringen o.a. met de
handelaren.
26.2. Werken van categorie 1 en 2 en specifieke werken
Deels afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 26 van 56
De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde
termijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent.
Het nutsbedrijf / de opdrachtgever bezorgt aan de bewoners in de directe omgeving van de werken
tenminste 48 uur voor de start van de werken schriftelijk onderstaande informatie:
• Naam van de opdrachtgever(s)
• Beschrijving van de werken (inclusief indien van toepassing: overkoppelingen, informatie (dit mag
algemeen zijn) over tijdelijk en definitief herstel)
• Plaats
```

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (cited by lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2)

```text
• Vermoedelijke startdatum
• Uitvoeringstermijn
• Vermoedelijke hinder – standaard beschrijving mag
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Contact van de werfverantwoordelijke (minstens een telefoonnummer)
• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een
bord langs de werf
• Fasering van de werken (standaard beschrijving mag)
• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang
of door de aard van de werken)
Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal
een kopie van deze brief .
Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de
opdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn.
Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,
behalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt. Als de Stad
Gent meer uitgebreide communicatie-initiatieven wenst te nemen, dan gebeurt dit in samenwerking
met de nutsbedrijven/ andere opdrachtgevers.
Aanzienlijke verlenging van de duurtijd van de werken of veranderingen in de fasering worden met
de Stad Gent besproken (volgens art. 41) en worden in overleg met de Stad Gent gemeld aan de
```

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (context by lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2)

```text
inwoners.
26.3. Werken van categorie 3 en dringende werken
Deels afwijkende bepaling Stad Gent
Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in
Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating.
Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang
tot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van
aanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een
onderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de
werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken.
Reglement over infrastructuur- en nutswerken in Gent - pag 27 van 56
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld
worden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte
(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden
gebracht.
Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de
opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (context by lk-f28927fc-e8cd-495f-aae1-2ef467ff58b2)

```text
Artikel 26. Informatieplicht naar de bewoners
Aanvullende bepaling Stad Gent
Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en
infrastructuurwerken, de concrete omvang en de duur (begin- en einddatum) van de hinder, eventuele
omleidingen voor verschillende vervoersmodi, eventuele maatregelen en afspraken rond afvalinzameling,
belevering, … en de contactgegevens (naam, mail, telefoon) van de opdrachtgever/piloot, de uitvoerder
(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie.
Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die
tot dezelfde vergunde aanleg of project behoren maar in een latere fase volgen en daardoor als nieuwe werken
geïnterpreteerd kunnen worden.
Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de
bewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden..
Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-
voorzieningen, dan wel het vergund gebruik van aanpalend openbaar domein voor terrassen, uitstallingen e.d.
of bij werken die gepaard gaan met een onderbreking van de toelevering van nutsvoorzieningen, moet ten
laatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters
om de best mogelijke aanpak te bespreken
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
```

### ghent-infrastructure-works-regulation-2021 p-8a6e7707ab7cc4c4298a5711 (context by lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8, lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa)

```text
§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader
van de eigen activiteiten van de onderneming die er de houder van is. Indien de houder van de
jaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks
aansprakelijk voor de naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding
overeenkomstig artikel 66 §2.
```

### ghent-infrastructure-works-regulation-2021 p-a40fdfe94250776da4819ed5 (cited by lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8, lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa)

```text
§2. Tenzij de melding via GIPOD kan verlopen, moet elk gebruik van de jaartoelating via het digitaal
portaal van de Stad Gent gemeld worden binnen de termijn die het college van burgemeester en
schepenen bij de toekenning van de jaartoelating vaststelt. De registratie van dringende werken via
GIPOD of het portaal van de Stad Gent gebeurt ten laatste de dag na de werken, onverminderd de
naleving van de deels afwijkende bepaling bij artikelen 26.2 en 26.3.
Indien de houder van de jaartoelating voormelde termijnen om welke reden dan ook niet kan
naleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van de
bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem met het
digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst (IPR).
Via GIPOD, het digitaal portaal van de Stad Gent of rechtstreekse contactname met de bevoegde
dienst (IPR) kan de houder van de jaartoelating nagaan of de geplande inname al dan niet conflicteert
met andere innames. De jaartoelating verleent als zodanig geen prioriteit ten opzichte van andere
innames van publieke ruimte.
De bevoegde dienst (IPR) kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum
steeds weigeren wegens conflict met andere innames of andere hinderrisico’s, en de houder van de
jaartoelating verzoeken om reeds geplaatste signalisatie onmiddellijk te verwijderen.
```

### ghent-infrastructure-works-regulation-2021 p-091a92886ab9536122b2c69e (context by lk-f774914b-e3d9-47ee-80b4-b9c0360fc9e8, lk-f93435eb-4fe7-45d8-9eec-5caf701ffdfa)

```text
§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van
burgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt.
```

