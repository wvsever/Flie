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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d

- inputSha256: `6a2a6f6803175d30e7508bc6f9eaf5041a07b47e0568ac95f289408015d9630d`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (context), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2026/p-4d5a9580fdd441b95fc96f25 (cited), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d","kind":"financial","title":"Ghent public-domain works occupation tax 2026, art. 3: a later start of the site is taken into account only from a request to the competent administration, made before the permitted start of the occupation, to change the permit's start date; an earlier end only from a request, made after the occupation has fully ended, to stop the permit early","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan\nde bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van\nde vergunning te wijzigen."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het vroeger beëindigen van de werf kan slechts rekening\nworden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige\nbeëindiging van de inname, om de vergunning vroegtijdig stop te zetten."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4d5a9580fdd441b95fc96f25","quote":"Bevoegde administratie: de dienst die de vergunning voor de inname van het openbaar\ndomein heeft afgeleverd."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"}],"actor":{"text":"The taxpayer for an occupation of the public domain for works whose site starts later or ends earlier than permitted (2026 regulation).","evidenceIds":["e1","e2"]},"action":{"text":"To have a later start taken into account, requests the competent administration, before the permitted start, to change the permit's start date; to have an earlier end taken into account, requests it, after the occupation has fully ended, to stop the permit early.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A later start counts only from the request; the request must be made before the permitted start of the occupation.","evidenceIds":["e1"]},{"text":"An earlier end counts only from the request; the request is made after the occupation has fully ended.","evidenceIds":["e2"]},{"text":"'Bevoegde administratie' (art. 2): the service that issued the permit for the occupation of the public domain.","evidenceIds":["e3"]}],"timing":[{"text":"Later start: request before the permitted start. Earlier end: request after the occupation has fully ended; the change counts from the request.","evidenceIds":["e1","e2"]},{"text":"The copy states validity from 1 February 2026 to 31 December 2026 and no validity from 1 January 2027.","evidenceIds":["e4","e5"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the later-start and earlier-end requests of art. 3 only. Quotations re-checked against the archived text.","The taxpayer in 2026 is the 'bouwheer' (art. 5, not in this batch's passages); a contractor applying as 'bouwheer' is irrefutably the taxpayer, and all listed persons are jointly liable. Whether the contractor or the client sends the start and end notices is not stated in art. 3; the permit conditions govern the notice.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3 (later-start and earlier-end requests)."}]}
```

## lk-1ef1351b-c8d4-4f2b-8ad9-8504a439c97e

- inputSha256: `e705f94b153f08fe5c379e6a963e19545f0d743c8a4da1ceba77e4705ea99fe2`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-ef8fcde9a420c56d31868d46 (context), ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (cited), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ef1351b-c8d4-4f2b-8ad9-8504a439c97e","kind":"prohibition","title":"Ghent general conditions for public-space occupations (not law), 2.3, second indent: ground anchors in the public road and soiling of or damage to the paving are not allowed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-62075e0ea8740e95b256eb31","quote":"> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn\nniet toegelaten;"}],"actor":{"text":"The applicant and holder of a Ghent public-space occupation permit.","evidenceIds":["e1"]},"action":{"text":"Places no ground anchors in the public road and does not soil or damage the paving.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","LR5 improvement 2026-12-24: split from the compound record lk-f0402c2e-533e-4109-a2af-d1e3b6380764, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the ban on ground anchors and on soiling or damaging the paving of 2.3, second indent only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f0402c2e-533e-4109-a2af-d1e3b6380764","evidenceIds":["e1"],"note":"Atomic successor: 2.3, second indent (ground anchors and paving)."}]}
```

## lk-314f8d31-a053-4599-8b8d-ff6dac47de10

- inputSha256: `c7a9ba4f77802be14e8a94d0157c3adc95026658d551e9dd3da275e89a3b9179`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-314f8d31-a053-4599-8b8d-ff6dac47de10","kind":"financial","title":"Ghent public-domain works occupation tax 2026, art. 3: the number of calendar days stated on the permit is taken into account only on condition that the start and end of the occupation were notified in writing to the Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte, as further set in the permit conditions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden\ngehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname\naan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.\nDeze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de\nvergunningsvoorwaarden."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"}],"actor":{"text":"The taxpayer for an occupation of the public domain for works (2026 regulation); art. 3 does not say who sends the notice.","evidenceIds":["e1"]},"action":{"text":"Notifies the start and the end of the occupation in writing to the Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte, so that the number of calendar days on the permit can be taken into account.","evidenceIds":["e1"]},"conditions":[{"text":"The notice is given in accordance with the further provisions of the permit conditions.","evidenceIds":["e1"]}],"timing":[{"text":"The copy states validity from 1 February 2026 to 31 December 2026 and no validity from 1 January 2027.","evidenceIds":["e2","e3"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the written start and end notification of art. 3 only. Quotations re-checked against the archived text.","Art. 3 does not say what is taken into account when the notice is missing.","The taxpayer in 2026 is the 'bouwheer' (art. 5, not in this batch's passages); a contractor applying as 'bouwheer' is irrefutably the taxpayer, and all listed persons are jointly liable. Whether the contractor or the client sends the start and end notices is not stated in art. 3; the permit conditions govern the notice.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3 (written start and end notification)."}]}
```

## lk-36d8ed7d-2579-45f9-9942-d6b8276ca883

- inputSha256: `e8bdc9f1bce605972a86e9cf022c2833955f5293ba388fb09a1383e402e29d8d`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-ef8fcde9a420c56d31868d46 (context), ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (cited), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-36d8ed7d-2579-45f9-9942-d6b8276ca883","kind":"obligation","title":"Ghent general conditions for public-space occupations (not law), 2.3, first indent: the applicant is always responsible for any damage due to the occupation and bears the cost of the necessary repairs; any damage is reported to the Dienst Wegen, Bruggen en Waterlopen for repair","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-62075e0ea8740e95b256eb31","quote":"> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en\ndraagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld\naan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );"}],"actor":{"text":"The applicant for a Ghent public-space occupation permit.","evidenceIds":["e1"]},"action":{"text":"Is responsible for any damage due to the occupation, bears the cost of the necessary repairs and reports any damage to the Dienst Wegen, Bruggen en Waterlopen for repair.","evidenceIds":["e1"]},"timing":[{"text":"No term is set for reporting damage.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","LR5 improvement 2026-12-24: split from the compound record lk-f0402c2e-533e-4109-a2af-d1e3b6380764, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the damage liability and damage reporting of 2.3, first indent only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f0402c2e-533e-4109-a2af-d1e3b6380764","evidenceIds":["e1"],"note":"Atomic successor: 2.3, first indent (damage liability and reporting)."}]}
```

## lk-601ce02f-7a5f-4d15-965c-a604b69afb69

- inputSha256: `464958564a46429682dbd88823469eb1b38518759d1b3074fdbad54a7f921d15`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (context), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-601ce02f-7a5f-4d15-965c-a604b69afb69","kind":"obligation","title":"Ghent general conditions for public-space occupations (not law), 2.4, first indent: as the works evolve, unforeseen adjustments may be needed; if the permit holder defaults, the mayor or a delegate may impose the required signalling corrections, and all costs of an ex officio intervention by the city because the holder defaults are borne by the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen\nnoodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of\nzijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen."},{"id":"e2","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"Indien het\ngemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,\nzijn alle daaruit voortvloeiende kosten ten laste van deze laatste;"}],"actor":{"text":"The holder of a Ghent public-space occupation permit; the mayor or a delegate.","evidenceIds":["e1"]},"action":{"text":"If the holder defaults, the mayor or a delegate may impose the required corrections to the signalling; the holder bears all costs that follow from an ex officio intervention of the city.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The holder of the permit defaults ('in gebreke blijft').","evidenceIds":["e1","e2"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","LR5 improvement 2026-12-24: split from the compound record lk-f0402c2e-533e-4109-a2af-d1e3b6380764, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the signalling corrections and the cost of ex officio intervention of 2.4, first indent only. Quotations re-checked against the archived text. The cost rule is stated as a consequence of the holder's default, not as an exception.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f0402c2e-533e-4109-a2af-d1e3b6380764","evidenceIds":["e1"],"note":"Atomic successor: 2.4, first indent (signalling corrections and ex officio costs)."}]}
```

## lk-67ebad50-4854-42a5-8ae5-63510d5b46c1

- inputSha256: `574c81b06d64fc3bd4541aeabee4d45c8ed54054dfc9c827ae0731d5d4c9cfc2`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context), ghent-works-execution-police-regulation/p-b0d7ccd56f66e0517b189624 (cited), ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-67ebad50-4854-42a5-8ae5-63510d5b46c1","kind":"prohibition","title":"Ghent police regulation on the execution of works, art. 11, § 1: a private occupation of the public road for works may in no way serve as parking space for passenger cars","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-b0d7ccd56f66e0517b189624","quote":"§1.De privatieve ingebruikneming van de openbare weg voor het uitvoeren\nvan werken mag op geen enkele manier dienen als parkeerruimte voor\npersonenvoertuigen."}],"actor":{"text":"The holder of a private occupation of the public road for works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Does not use the occupation in any way as parking space for passenger cars.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states § 1 of art. 11 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4","evidenceIds":["e1"],"note":"Atomic successor: art. 11, § 1 (no parking of passenger cars)."}]}
```

## lk-ad9fe821-fc63-4fa9-85ec-1660c164819d

- inputSha256: `e4295332d0d4a9819b25a0fe432435a1527122b19ff22fe7e4be70eadc10fb90`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (context), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad9fe821-fc63-4fa9-85ec-1660c164819d","kind":"obligation","title":"Ghent general conditions for public-space occupations (not law), 2.4, second indent: special incidents or changes are reported immediately to the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst\nWegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte."}],"actor":{"text":"The holder of a Ghent public-space occupation permit (the indent names no actor).","evidenceIds":["e1"]},"action":{"text":"Reports special incidents or changes immediately to the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte.","evidenceIds":["e1"]},"timing":[{"text":"Immediately ('onmiddellijk').","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","LR5 improvement 2026-12-24: split from the compound record lk-f0402c2e-533e-4109-a2af-d1e3b6380764, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the immediate report of special incidents or changes of 2.4, second indent only. Quotations re-checked against the archived text.","'Bijzondere voorvallen of wijzigingen' is not defined.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f0402c2e-533e-4109-a2af-d1e3b6380764","evidenceIds":["e1"],"note":"Atomic successor: 2.4, second indent (immediate report of incidents or changes)."}]}
```

## lk-b1190254-123a-41c3-8971-97d0eed7b8d9

- inputSha256: `34525f7544203548ec31c2fbcba320b3801caedd97422b52d2627fc1f0db8e73`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1190254-123a-41c3-8971-97d0eed7b8d9","kind":"financial","title":"Ghent public-domain works occupation tax 2026, art. 3: for computing the tax, areas in square metres are rounded up to the next square metre and lengths in running metres to the next metre","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar\nde bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar\nde bovenliggende meter."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"}],"actor":{"text":"The City of Ghent computing the tax on occupation of the public domain for works (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Rounds areas in square metres up to the next square metre and lengths in running metres up to the next metre.","evidenceIds":["e1"]},"timing":[{"text":"The copy states validity from 1 February 2026 to 31 December 2026 and no validity from 1 January 2027.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rounding up to the next whole square metre or running metre.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the rounding rule of art. 3 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3 (rounding of square and running metres)."}]}
```

## lk-d39daded-7d91-4041-b088-44ff1ff423aa

- inputSha256: `95db466536c54d012b8e71fa8e0ca13e1f9a404febdc39bdc8e4b00aa0ab456f`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (context), ghent-works-execution-police-regulation/p-f51b6c262851184bc1201a51 (cited), ghent-works-execution-police-regulation/p-6a816a381324403efd3963fd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d39daded-7d91-4041-b088-44ff1ff423aa","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 11, § 3: where occupying the pavement leaves pedestrians less than 1.20 m of free passage, an obstacle-free emergency pavement of 1.20 m free width, also accessible to wheelchair users, is laid, save deviations allowed by the mayor in exceptional cases","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-f51b6c262851184bc1201a51","quote":"§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer\naanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden\naangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor\nrolstoelgebruikers."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-f51b6c262851184bc1201a51","quote":"In uitzonderlijke gevallen kan de burgemeester afwijkingen\ntoestaan."}],"actor":{"text":"The holder of an occupation of the pavement for works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Lays an obstacle-free emergency pavement of 1.20 m free width that is also accessible to wheelchair users.","evidenceIds":["e1"]},"conditions":[{"text":"The occupation of the pavement leaves less than 1.20 m of free passage for pedestrians.","evidenceIds":["e1"]}],"exceptions":[{"text":"In exceptional cases the mayor may allow deviations.","evidenceIds":["e2"]}],"quantities":[{"text":"Free passage below 1.20 m triggers the duty; the emergency pavement has 1.20 m free width.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states § 3 of art. 11 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4","evidenceIds":["e1"],"note":"Atomic successor: art. 11, § 3 (emergency pavement)."}]}
```

## lk-d44ee91a-4d52-4852-b440-7f36c259b3b5

- inputSha256: `60aac7d49dda46a2816605ff659b5b5c96c35d20ff2eae880e137b8edcda2efb`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-b0d7ccd56f66e0517b189624 (context), ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (cited), ghent-works-execution-police-regulation/p-f51b6c262851184bc1201a51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d44ee91a-4d52-4852-b440-7f36c259b3b5","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 11, § 2: the public road may not be occupied earlier than one working day before the works begin, save an exception by the mayor in duly justified circumstances; after the works and at the latest on the permit's expiry date the occupation ends immediately","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor\nde aanvang van de werken."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"In behoorlijk verantwoorde omstandigheden kan de\nburgemeester hierop een uitzondering toestaan."},{"id":"e3","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"Na de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning\ndient de inname onmiddellijk op te houden."}],"actor":{"text":"The holder of an occupation of the public road for works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Occupies the public road no earlier than one working day before the works begin and ends the occupation immediately after the works, at the latest on the permit's expiry date.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"In duly justified circumstances the mayor may allow an exception to the one-working-day limit.","evidenceIds":["e2"]}],"timing":[{"text":"Start of the occupation: at the earliest one working day before the works begin.","evidenceIds":["e1"]},{"text":"End: immediately after the works, and at the latest on the permit's expiry date.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states § 2 of art. 11 only. Quotations re-checked against the archived text.","§ 5 (notice to the city when the occupation ends wholly or partly; extension on a reasoned application before the expiry date) is stated in lk-0d1bff74-2050-47f8-9d9e-9bac03baa80c. The mayor's exception in § 2 is attached to the one-working-day limit; the text does not state one for the end of the occupation.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-c23f12fe-4d00-444f-8cb8-89a55ef45ed4","evidenceIds":["e1"],"note":"Atomic successor: art. 11, § 2 (start and end of the occupation)."}]}
```

## lk-f2179501-bd91-4434-9622-a287a3278508

- inputSha256: `1545dbf7e1a679d6e9e5b93466d557f18f60056aac32736f8d85ed7fdb49c2fe`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-ef8fcde9a420c56d31868d46 (context), ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (cited), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2179501-bd91-4434-9622-a287a3278508","kind":"prohibition","title":"Ghent general conditions for public-space occupations (not law), 2.3, third indent: bicycle racks, anchored street furniture and traffic signs may not be moved or removed on one's own initiative; the city services concerned remove them if this is approved in the accompanying permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-62075e0ea8740e95b256eb31","quote":"> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief\nworden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,"},{"id":"e2","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"indien goedgekeurd in bijhorende vergunning."}],"actor":{"text":"The applicant and holder of a Ghent public-space occupation permit.","evidenceIds":["e1"]},"action":{"text":"Does not move or remove bicycle racks, anchored street furniture or traffic signs on its own initiative.","evidenceIds":["e1"]},"exceptions":[{"text":"The city services concerned remove them if this is approved in the accompanying permit.","evidenceIds":["e1","e2"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","LR5 improvement 2026-12-24: split from the compound record lk-f0402c2e-533e-4109-a2af-d1e3b6380764, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the ban on moving street furniture and traffic signs of 2.3, third indent only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f0402c2e-533e-4109-a2af-d1e3b6380764","evidenceIds":["e1"],"note":"Atomic successor: 2.3, third indent (bicycle racks, street furniture and traffic signs)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-public-domain-works-tax-2026 p-4af6eb5cdb8ee82af408bb3c (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-b1190254-123a-41c3-8971-97d0eed7b8d9)

```text
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
```

### ghent-public-domain-works-tax-2026 p-3e07410383b2dc4ba49bb2f4 (cited by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-b1190254-123a-41c3-8971-97d0eed7b8d9)

```text
Artikel 3. Berekeningsgrondslag
De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het
openbaar domein, de ingenomen parkeerstrook en de doorstromingshinder. De
opeenvolgende overlappende inname van het openbaar domein door eenzelfde of
verschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf.
Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de
oppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd.
Voor het berekenen van de belasting wordt de oppervlakte in vierkante meter afgerond naar
de bovenliggende vierkante meter. De oppervlaktes in lopende meters worden afgerond naar
de bovenliggende meter.
Met het later starten van de werf kan slechts rekening worden gehouden vanaf het verzoek aan
de bevoegde administratie, vóór de vergunde start van de inname, om de aanvangsdatum van
de vergunning te wijzigen. Met het vroeger beëindigen van de werf kan slechts rekening
worden gehouden vanaf het verzoek aan de bevoegde administratie, nà de volledige
beëindiging van de inname, om de vergunning vroegtijdig stop te zetten.
Met het op de vergunning vermelde aantal kalenderdagen kan slechts rekening worden
gehouden op voorwaarde van de schriftelijke melding van de start en het einde van de inname
aan de bevoegde Dienst Wegen, Bruggen en Waterlopen - Afdeling Innames Publieke Ruimte.
Deze kennisgeving gebeurt conform de verdere bepalingen opgenomen in de
vergunningsvoorwaarden.
```

### ghent-public-domain-works-tax-2026 p-8df0d2472e57c4da48909bc8 (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-b1190254-123a-41c3-8971-97d0eed7b8d9)

```text
Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan
wordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het
proces-verbaal staat vermeld.
Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in
aanmerking genomen die in het betreffend proces-verbaal staat vermeld.
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (context by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-b1190254-123a-41c3-8971-97d0eed7b8d9)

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

### ghent-public-domain-works-tax-2026 p-4d5a9580fdd441b95fc96f25 (cited by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d)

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

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (cited by lk-1c1d822f-af86-4c6a-9c0c-8e56911aca2d, lk-314f8d31-a053-4599-8b8d-ff6dac47de10, lk-b1190254-123a-41c3-8971-97d0eed7b8d9)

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

### ghent-public-space-occupation-general-conditions p-ef8fcde9a420c56d31868d46 (context by lk-1ef1351b-c8d4-4f2b-8ad9-8504a439c97e, lk-36d8ed7d-2579-45f9-9942-d6b8276ca883, lk-f2179501-bd91-4434-9622-a287a3278508)

```text
belasting. Als een reglementair geparkeerd voertuig wordt getakeld dat hinder veroorzaakt voor
de uitvoering van de activiteiten waarvoor een vergunning tot private ingebruikneming van de
openbare weg werd afgeleverd dan moet de belasting betaald worden door de houder van de
vergunning.
2.2. Algemene verkeersveiligheid
> ongeacht de opdrachtgever of de uitvoerder kan de burgemeester, bij werken met belangrijke
verkeershinder na overleg met de aanvrager, de uitvoering geheel of gedeeltelijk buiten de
normale werkuren opleggen;
> toegangswegen tot woningen mogen niet gevaarlijk zijn. Putten en gevaarlijke plaatsen worden
gesignaleerd, ook ’s nachts, conform wettelijke bepalingen;
> de houder van het besluit zal zorgen dat alle woningen steeds bereikbaar zijn voor de
hulpdiensten;
> indien door de inname de toegang tot een erf van een andere eigenaar wordt gehinderd, dient
de aanvrager in het bezit te zijn van een schriftelijk onderling akkoord;
> alle verlichting dient te functioneren vanaf het invallen van de duisternis tot zonsopgang en bij
mist, sneeuwval en hevige regen en telkens wanneer de zichtbaarheid minder dan 200 meter
bedraagt. Er wordt terdege aandacht besteed aan het functioneren van de
signalisatieverlichting;
> wanneer geen verlichting is voorgeschreven en wanneer het tijdens de dag niet meer mogelijk is
te zien tot op een afstand van ongeveer 200m, moet het werk gestaakt worden en het normale
```

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (cited by lk-1ef1351b-c8d4-4f2b-8ad9-8504a439c97e, lk-36d8ed7d-2579-45f9-9942-d6b8276ca883, lk-601ce02f-7a5f-4d15-965c-a604b69afb69, lk-ad9fe821-fc63-4fa9-85ec-1660c164819d, lk-f2179501-bd91-4434-9622-a287a3278508)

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

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (cited by lk-1ef1351b-c8d4-4f2b-8ad9-8504a439c97e, lk-36d8ed7d-2579-45f9-9942-d6b8276ca883, lk-601ce02f-7a5f-4d15-965c-a604b69afb69, lk-ad9fe821-fc63-4fa9-85ec-1660c164819d, lk-f2179501-bd91-4434-9622-a287a3278508)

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

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context by lk-601ce02f-7a5f-4d15-965c-a604b69afb69, lk-ad9fe821-fc63-4fa9-85ec-1660c164819d, lk-f2179501-bd91-4434-9622-a287a3278508)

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

### ghent-works-execution-police-regulation p-0f7ed3412bf88e27e3623301 (context by lk-67ebad50-4854-42a5-8ae5-63510d5b46c1)

```text
Artikel 11
```

### ghent-works-execution-police-regulation p-b0d7ccd56f66e0517b189624 (cited by lk-67ebad50-4854-42a5-8ae5-63510d5b46c1, lk-d44ee91a-4d52-4852-b440-7f36c259b3b5)

```text
§1.De privatieve ingebruikneming van de openbare weg voor het uitvoeren
van werken mag op geen enkele manier dienen als parkeerruimte voor
personenvoertuigen.
```

### ghent-works-execution-police-regulation p-dec8d94ab1a7880a1ef0ed76 (cited by lk-67ebad50-4854-42a5-8ae5-63510d5b46c1, lk-d39daded-7d91-4041-b088-44ff1ff423aa, lk-d44ee91a-4d52-4852-b440-7f36c259b3b5)

```text
§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor
de aanvang van de werken. In behoorlijk verantwoorde omstandigheden kan de
burgemeester hierop een uitzondering toestaan.
Na de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning
dient de inname onmiddellijk op te houden.
```

### ghent-works-execution-police-regulation p-f51b6c262851184bc1201a51 (cited by lk-d39daded-7d91-4041-b088-44ff1ff423aa, lk-d44ee91a-4d52-4852-b440-7f36c259b3b5)

```text
§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer
aanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden
aangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor
rolstoelgebruikers. In uitzonderlijke gevallen kan de burgemeester afwijkingen
toestaan.
```

### ghent-works-execution-police-regulation p-6a816a381324403efd3963fd (context by lk-d39daded-7d91-4041-b088-44ff1ff423aa)

```text
§4.Onverminderd het algemeen reglement op de politie van het wegverkeer en
de bepalingen betreffende het signaleren van werken en verkeersbelemmeringen
op de openbare weg, moet bij de vergunningsaanvraag een beschrijving
opgegeven worden met betrekking tot de verkeerssignalisatie.
```

