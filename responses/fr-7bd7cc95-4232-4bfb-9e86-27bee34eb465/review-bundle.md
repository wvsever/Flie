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
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-20ada791-f2fa-44ac-bcbf-ebf989c979a1

- inputSha256: `9abe48fc1c085cbd5f519341231af8cb9b0d5d8c46f793828d5defe8808fdbc4`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-ffed25ab68a9f5388834b10b (context), ghent-works-execution-police-regulation/p-7c625551aba8685cd5784181 (cited), ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20ada791-f2fa-44ac-bcbf-ebf989c979a1","kind":"exception","title":"Ghent police regulation on the execution of works, art. 10, third and fourth paragraphs: for small works or permanent maintenance works carried out by or for utility companies a global annual permit is issued, as to both duration and extent; whoever the client or executor, a separate permit must be requested when the works last more than 5 calendar days","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in\nopdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale\njaarvergunning afgeleverd."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Ongeacht de opdrachtgever of uitvoerder moet een afzonderlijke\nvergunning aangevraagd worden wanneer de werken meer dan 5\nkalenderdagen duren."}],"actor":{"text":"Utility companies (nutsbedrijven), and whoever carries out small works or permanent maintenance works by or for them in Ghent.","evidenceIds":["e1"]},"action":{"text":"Small works or permanent maintenance works carried out by or for utility companies are covered by a global annual permit, issued as to both duration and extent, instead of a permit for each works.","evidenceIds":["e1"]},"conditions":[{"text":"Whoever the client or executor, a separate permit must be requested when the works last more than 5 calendar days.","evidenceIds":["e2"]}],"quantities":[{"text":"More than 5 calendar days: a separate permit is needed.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-3429a2d5-47c0-4e63-b348-be7c61595bf6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the utility annual permit of the third and fourth paragraphs of art. 10, with its 5-day limit only. Quotations re-checked against the archived text.","The 5-day sentence follows the annual-permit sentence and is read here as limiting the global annual permit (works covered by it need a separate permit when they last more than 5 calendar days). Its words 'Ongeacht de opdrachtgever of uitvoerder' could also be read as a rule for all works; the text does not settle this.","The regulation does not define 'kleine werken', 'permanente onderhoudswerken' or 'nutsbedrijven'.","The NINF regulation's chapter III (annual authorisation) refers to this article; whether that chapter is in force is not in the copies (see the NINF propositions).","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3429a2d5-47c0-4e63-b348-be7c61595bf6","evidenceIds":["e1"],"note":"Atomic successor: art. 10, third and fourth paragraphs (utility global annual permit and the 5-day limit)."}]}
```

## lk-54ce8eaa-595a-4e40-a057-259fc8dbd51f

- inputSha256: `2977a2199d85ea15ca82fc36b7c7c5ecab9e026dfd52475b1586d97e456a0033`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-ffed25ab68a9f5388834b10b (context), ghent-works-execution-police-regulation/p-7c625551aba8685cd5784181 (cited), ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-54ce8eaa-595a-4e40-a057-259fc8dbd51f","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 10, fifth paragraph: utility companies contractually indemnify the city against third-party claims in connection with ('hierbij') their works on the public road","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren\ntegen aanspraken van derden."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in\nopdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale\njaarvergunning afgeleverd."}],"actor":{"text":"Utility companies (nutsbedrijven) carrying out works, or having them carried out, on the public road in Ghent.","evidenceIds":["e1","e2"]},"action":{"text":"Contractually indemnify the city administration against third-party claims.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-3429a2d5-47c0-4e63-b348-be7c61595bf6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the utility companies' indemnity of the fifth paragraph of art. 10 only. Quotations re-checked against the archived text.","'Hierbij' is read as referring to the utility regime of the preceding paragraphs (global annual permit); the text does not say in which contract or form the indemnity is given or which claims it covers beyond 'aanspraken van derden'.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3429a2d5-47c0-4e63-b348-be7c61595bf6","evidenceIds":["e1"],"note":"Atomic successor: art. 10, fifth paragraph (utility companies' indemnity of the city)."}]}
```

## lk-56288edb-65e4-4c4a-948f-8244ef2620bf

- inputSha256: `2dcaf1212c379730b82f4b438613fd4eae726ce18a1aeb6e2efc6b07babf1425`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (context), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2026/p-4d5a9580fdd441b95fc96f25 (cited), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-56288edb-65e4-4c4a-948f-8244ef2620bf","kind":"financial","title":"Ghent public-domain works occupation tax 2026, art. 3, first paragraph: the tax is computed from the duration and area of the occupation of the public domain, the parking strip taken and the traffic-flow hindrance; successive overlapping occupations of the public domain by the same or different contractors at the same location or address count as one site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"De belasting wordt berekend in functie van de duur en de oppervlakte van de inname van het\nopenbaar domein, de ingenomen parkeerstrook en de doorstromingshinder."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"De\nopeenvolgende overlappende inname van het openbaar domein door eenzelfde of\nverschillende aannemers op eenzelfde locatie of adres wordt beschouwd als één werf."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4d5a9580fdd441b95fc96f25","quote":"Doorstromingshinder: hinder voor de normale doorstroming van het verkeer, veroorzaakt door\nde werf, in de vorm van een omleiding voor één of meedere verkeersmodi."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"}],"actor":{"text":"The City of Ghent assessing the tax on occupation of the public domain for works (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Computes the tax from the duration and area of the occupation of the public domain, the parking strip taken and the traffic-flow hindrance, treating successive overlapping occupations by the same or different contractors at the same location or address as one site.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Doorstromingshinder' (art. 2): hindrance to the normal flow of traffic caused by the site, in the form of a diversion for one or more transport modes.","evidenceIds":["e3"]}],"timing":[{"text":"The copy states validity from 1 February 2026 to 31 December 2026 and no validity from 1 January 2027.","evidenceIds":["e4","e5"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the tax basis and the one-site rule of the first paragraph of art. 3 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3, first paragraph (tax basis and one-site rule)."}]}
```

## lk-5e284861-b8e9-4dce-9ffe-2aa981b3b745

- inputSha256: `bb2b55388200ad998dbd7d4568c3667ded6230179b6bd0b3f82432437c51bbba`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-27d96df0f92d568c1216d5fe (context), ghent-works-execution-police-regulation/p-3612cafe1d032664333c1a42 (cited), ghent-works-execution-police-regulation/p-9e22508a80e4cb80c521558d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e284861-b8e9-4dce-9ffe-2aa981b3b745","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 4: excavations are shored to prevent movement of the road or underground pipes and to prevent accidents","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-3612cafe1d032664333c1a42","quote":"De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse\nleidingen te beletten en om ongevallen te voorkomen."}],"actor":{"text":"Whoever carries out excavations in Ghent (art. 4 names no actor).","evidenceIds":["e1"]},"action":{"text":"Shores the excavations to prevent movement of the road or the underground pipes and to prevent accidents.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-4befe027-2b1c-434e-aac1-d95bf3acf874, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states art. 4 (shoring of excavations) only. Quotations re-checked against the archived text.","Art. 4 sets no depth threshold, method or exception.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4befe027-2b1c-434e-aac1-d95bf3acf874","evidenceIds":["e1"],"note":"Atomic successor: art. 4 (shoring of excavations)."}]}
```

## lk-858cdf60-be4f-479a-ab5c-240473cd7a36

- inputSha256: `14f1341a8b0a8a9ae67ac660ad4b93465bb57aed16bf0022af172dc79948ca54`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-9e22508a80e4cb80c521558d (context), ghent-works-execution-police-regulation/p-dc6905821748d417dd27e29b (cited), ghent-works-execution-police-regulation/p-c38a2411c7e029c8201065fe (context)

```json
{"schemaVersion":"1.2.0","id":"lk-858cdf60-be4f-479a-ab5c-240473cd7a36","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 6: works that may spread dust or waste onto the surrounding properties or the public road may start only after impermeable screens are in place, save an exception granted by the mayor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dc6905821748d417dd27e29b","quote":"Behoudens uitzondering toegestaan door de burgemeester, mogen de werken\ndie stof of afval op de omringende eigendommen of op de openbare weg kunnen\nverspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare\nschermen."}],"actor":{"text":"Whoever carries out works in Ghent that may spread dust or waste onto the surrounding properties or the public road.","evidenceIds":["e1"]},"action":{"text":"Starts such works only after placing impermeable screens.","evidenceIds":["e1"]},"conditions":[{"text":"The works may spread dust or waste onto the surrounding properties or the public road.","evidenceIds":["e1"]}],"exceptions":[{"text":"The mayor may grant an exception.","evidenceIds":["e1"]}],"timing":[{"text":"The screens are in place before the works start.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-4befe027-2b1c-434e-aac1-d95bf3acf874, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states art. 6 (impermeable screens, with the mayor's exception) only. Quotations re-checked against the archived text.","Art. 6 does not specify the screens beyond 'ondoordringbaar' or how the mayor's exception is requested.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4befe027-2b1c-434e-aac1-d95bf3acf874","evidenceIds":["e1"],"note":"Atomic successor: art. 6 (impermeable screens before dust- or waste-producing works)."}]}
```

## lk-893616b6-6385-4a72-b7c5-30ab4510e8de

- inputSha256: `2bc55ccb8cfcc392dfa72e32b71381c37ab44e6030cd8a45f6c14ace32e56f4a`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (cited), ghent-public-domain-works-tax-2026/p-bcd879ef59488dfc4c54d3f2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-893616b6-6385-4a72-b7c5-30ab4510e8de","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6, last paragraph (version from 1 February 2026): occupations included and delimited in a cooperation agreement or an addendum to it are exempt from the tax, provided the agreement expressly grants the exemption as the city's share in the cooperation, against exceptional, concrete efforts or investments of the contractor or client for the MinderHinder policy or other city policy objectives","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor innames die zijn opgenomen en afgebakend in een\nsamenwerkingsovereenkomst of addendum aan een dergelijke samenwerkingsovereenkomst,\nvoor zover daarin uitdrukkelijk de vrijstelling van deze belasting is voorzien als aandeel van de\nStad Gent in de samenwerking, en dit tegenover de uitzonderlijke, concrete inspanningen of\ninvesteringen van de aannemer of bouwheer in functie van het MinderHinder-beleid of andere"},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-187f29a3b8ad3a108e64514a","quote":"beleidsdoelstellingen van Stad Gent."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"}],"actor":{"text":"Taxpayers whose occupation is included and delimited in a cooperation agreement with the City of Ghent or an addendum to it (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the tax for those occupations.","evidenceIds":["e1"]},"conditions":[{"text":"The agreement or addendum expressly provides the exemption from this tax as the city's share in the cooperation, against exceptional, concrete efforts or investments of the contractor or client for the MinderHinder policy or other policy objectives of the City of Ghent.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 6 is marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-93cf6fce-dd0b-434a-b3f2-215023fbc526, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the cooperation-agreement exemption of the last paragraph of art. 6 only. Quotations re-checked against the archived text. The three-year limit of the second paragraph ('Deze vrijstellingen') is placed before this paragraph and is not stated as applying to it.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","evidenceIds":["e1"],"note":"Atomic successor: art. 6, last paragraph (cooperation-agreement exemption)."}]}
```

## lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d

- inputSha256: `a9f477e73f9afbe427f915c5c8cbc5df462f7de186472f8f3420b6dd1714eb1a`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context), ghent-public-domain-works-tax-2026/p-3e07410383b2dc4ba49bb2f4 (cited), ghent-public-domain-works-tax-2026/p-8df0d2472e57c4da48909bc8 (cited), ghent-public-domain-works-tax-2026/p-cf2ce98eeec874c041a78cad (context), ghent-public-domain-works-tax-2026/p-ab7d065d548b1916e576fd23 (cited), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d","kind":"financial","title":"Ghent public-domain works occupation tax 2026, art. 3: start, end and area of the occupation are presumed, unless the contrary is proven, to match the site permit(s); where a larger area is occupied than the permit states, or the occupation takes place without a valid city permit, the area in the official report (proces-verbaal) is taken into account","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-3e07410383b2dc4ba49bb2f4","quote":"Er wordt vermoed – tenzij het tegendeel bewezen wordt – dat het begin, het einde en de\noppervlakte van de inname overeenkomen met wat in de werfvergunning(en) is vastgelegd."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-8df0d2472e57c4da48909bc8","quote":"Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan\nwordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het\nproces-verbaal staat vermeld."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-8df0d2472e57c4da48909bc8","quote":"Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in\naanmerking genomen die in het betreffend proces-verbaal staat vermeld."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"OPGELET: DIT REGLEMENT IS NIET MEER GELDIG VANAF 1 JANUARI 2027"},{"id":"e5","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-ab7d065d548b1916e576fd23","quote":"Geldig van 1 februari 2026 tot en met 31 december 2026"}],"actor":{"text":"The City of Ghent assessing the tax, and the taxpayer who may rebut the presumption (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Takes the start, end and area of the occupation to be those set in the site permit(s), unless the contrary is proven.","evidenceIds":["e1"]},"exceptions":[{"text":"Where a larger area is occupied than the permit states, the tax is computed on the area stated in the official report.","evidenceIds":["e2"]},{"text":"Where the occupation takes place without a valid city permit, the area stated in the official report concerned is taken into account.","evidenceIds":["e3"]}],"timing":[{"text":"The copy states validity from 1 February 2026 to 31 December 2026 and no validity from 1 January 2027.","evidenceIds":["e4","e5"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-aee653a9-f834-468a-9715-51efc863e3ad, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the presumption from the permit and the official-report area of art. 3 only. Quotations re-checked against the archived text. The sentence on occupations without a valid city permit was added (COVERAGE, MINOR).","Art. 3 does not say how the contrary is proven or who draws up the official report; art. 4 separately doubles the rates for a site without a permit or the part not provided in the permit.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-aee653a9-f834-468a-9715-51efc863e3ad","evidenceIds":["e1"],"note":"Atomic successor: art. 3 (presumption from the permit; official-report area)."}]}
```

## lk-92142b5f-e688-4514-bacd-51d31fdf34b4

- inputSha256: `e02c9fa57bafa9f34fea792367ddfe984d970a981cbc8fc3812253f3a744664c`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-83bbcc458605bcf5a8a50d8e (context), ghent-works-execution-police-regulation/p-4882cf8abb994123fc980afb (cited), ghent-works-execution-police-regulation/p-db1cc38212a8dc9c781a43f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92142b5f-e688-4514-bacd-51d31fdf34b4","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 1, second paragraph: for new buildings and major renovation works a hoarding at least 2.40 m high is erected, if possible sloping outward at the top at an angle of 45°; its doors do not open outward, have locks and are closed every day at the end of the working day","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-4882cf8abb994123fc980afb","quote":"Bij nieuwbouw en belangrijke verbouwingswerken moet een afsluiting van tenminste\n2m40 hoog opgericht worden, zo mogelijk bovenaan naar buiten hellend in een hoek\nvan 45°."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-4882cf8abb994123fc980afb","quote":"De deuren aangebracht in de afsluiting mogen niet naar buiten opengaan;\nze moeten voorzien zijn van sloten en worden iedere dag gesloten bij het beëindigen\nvan de werkdag."}],"actor":{"text":"Whoever carries out new building works or major renovation works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Erects a hoarding at least 2.40 m high, if possible sloping outward at the top at an angle of 45°.","evidenceIds":["e1"]},"conditions":[{"text":"The works are new building ('nieuwbouw') or major renovation works ('belangrijke verbouwingswerken').","evidenceIds":["e1"]},{"text":"The doors in the hoarding do not open outward, have locks and are closed every day at the end of the working day.","evidenceIds":["e2"]}],"timing":[{"text":"The doors are closed every day at the end of the working day.","evidenceIds":["e2"]}],"quantities":[{"text":"Hoarding height at least 2.40 m; top sloping outward at 45° where possible.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the hoarding duty of the second paragraph of art. 1 for new buildings and major renovations only. Quotations re-checked against the archived text.","What counts as 'belangrijke verbouwingswerken' is not defined.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15","evidenceIds":["e1"],"note":"Atomic successor: art. 1, second paragraph (hoarding for new buildings and major renovations)."}]}
```

## lk-ac50eb13-9a64-4957-b81b-1437399903dd

- inputSha256: `a30a53feb14834a385892edd140ab3333df7936b38698934e2d231c2afc42bb5`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-83bbcc458605bcf5a8a50d8e (context), ghent-works-execution-police-regulation/p-4882cf8abb994123fc980afb (cited), ghent-works-execution-police-regulation/p-db1cc38212a8dc9c781a43f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac50eb13-9a64-4957-b81b-1437399903dd","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 1, first paragraph: all possible precautions are taken to prevent passers-by and neighbours being injured, soiled or hindered, the convenience and safety of traffic being endangered and the public road being damaged or soiled","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-4882cf8abb994123fc980afb","quote":"Alle mogelijke voorzorgen dienen te worden genomen om te beletten dat\nvoorbijgangers en omwonenden worden gewond, bevuild of gehinderd of dat\nhet gemak en de veiligheid van het verkeer in het gedrang wordt gebracht en\nde openbare weg wordt beschadigd en/of bevuild."}],"actor":{"text":"Whoever carries out works in Ghent (art. 1 names no specific actor).","evidenceIds":["e1"]},"action":{"text":"Takes all possible precautions to prevent passers-by and neighbours being injured, soiled or hindered, the convenience and safety of traffic being endangered, and the public road being damaged or soiled.","evidenceIds":["e1"]},"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the general precaution duty of the first paragraph of art. 1 only. Quotations re-checked against the archived text.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-75bfcb40-92bc-4b9c-959c-ed57b1714d15","evidenceIds":["e1"],"note":"Atomic successor: art. 1, first paragraph (general precautions)."}]}
```

## lk-db0f7221-43a8-4274-a64d-af8a5f5af37f

- inputSha256: `009d9b7b5a70cae95bb232291d918bc0cc28c22af0babe0a73e8dbf65297abf5`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context), ghent-public-domain-works-tax-2026/p-60272f386187ece97cbba5d6 (context), ghent-public-domain-works-tax-2026/p-4d5a9580fdd441b95fc96f25 (cited), ghent-public-domain-works-tax-2026/p-4af6eb5cdb8ee82af408bb3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db0f7221-43a8-4274-a64d-af8a5f5af37f","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6, second paragraph (version from 1 February 2026): occupations by members of Groep Gent, by recognised worship institutions whose deficits the city must cover under the decree on recognised worship, and in the context of a social housing project (as defined in art. 2 by reference to art. 1.3, § 1, 70° of the Vlaamse Codex Wonen) are exempt from the tax, pro rata to gross floor area for a mixed building project, for the first three assessment years in which the site runs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de belasting voor de innames:\na. door leden van Groep Gent\nb. door de erkende erediensten waar Stad Gent verplicht is de tekorten bij te passen conform\nhet Decreet betreffende de materiële organisatie en werking van de erkende erediensten,\nc. die plaatsvinden in het kader van een sociaal woonproject zoals bedoeld in Artikel 2.§ 5."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Wanneer de inname om een gemengd bouwproject gaat, is de vrijstelling pro rata van\ntoepassing in verhouding tot de bruto vloeroppervlakte.\nDeze vrijstellingen zijn beperkt tot de eerste drie aanslagjaren waarin de werf loopt."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-4d5a9580fdd441b95fc96f25","quote":"Sociaal woonproject: een sociaal woonproject of een ander woonproject dat wordt opgezet\nom te voorzien in de huisvesting van gezinnen of alleenstaanden of om hun woonsituatie te\nverbeteren, zoals bedoeld in artikel 1.3 §1. 70° van het Vlaamse Codex Wonen."},{"id":"e4","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"}],"actor":{"text":"Members of Groep Gent, recognised worship institutions whose deficits the City of Ghent must cover, and taxpayers whose occupation takes place in the context of a social housing project (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the tax for those occupations.","evidenceIds":["e1"]},"conditions":[{"text":"For a mixed building project the exemption applies pro rata to the gross floor area.","evidenceIds":["e2"]},{"text":"'Sociaal woonproject' (art. 2): a social housing project or another housing project set up to house families or single persons or to improve their housing situation, as referred to in art. 1.3, § 1, 70° of the Vlaamse Codex Wonen.","evidenceIds":["e3"]}],"timing":[{"text":"These exemptions are limited to the first three assessment years in which the site runs.","evidenceIds":["e2"]},{"text":"Art. 6 is marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e4"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-93cf6fce-dd0b-434a-b3f2-215023fbc526, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the Groep Gent, recognised worship and social housing exemption of the second paragraph of art. 6, with its three-year limit only. Quotations re-checked against the archived text. The art. 2 definition of 'sociaal woonproject' was added (MINOR finding).","Art. 6(c) refers to 'Artikel 2.§ 5', but art. 2 is an unnumbered list of definitions; the reference is read as the art. 2 definition of 'sociaal woonproject'. The Vlaamse Codex Wonen and the decree on recognised worship are not archived and were not read; who belongs to 'Groep Gent' is not defined in the copy.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","evidenceIds":["e1"],"note":"Atomic successor: art. 6, second paragraph (Groep Gent, worship and social housing exemption)."}]}
```

## lk-f48c9d03-4b3e-489c-b8b2-957176d15830

- inputSha256: `5ac227dbca3d62dd81a2f06bed89568a61c7e14fa49ea92a7761506902a2f11a`
- dependencyDigests: `{}`
- passages: ghent-public-domain-works-tax-2026/p-bffe24dce684bc21b33769d5 (context), ghent-public-domain-works-tax-2026/p-78d7b7494c6d3380331c8693 (cited), ghent-public-domain-works-tax-2026/p-187f29a3b8ad3a108e64514a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f48c9d03-4b3e-489c-b8b2-957176d15830","kind":"exception","title":"Ghent public-domain works occupation tax 2026, art. 6, first paragraph (version from 1 February 2026): the first calendar day counted from the site start date in the permit, or from a later start date notified under art. 3, is exempt from the base tax and the parking-strip surcharge; a site that starts without a permit cannot benefit, even if it obtains a permit later, and for the same location the exemption applies again only when the last occupation ended at least 3 months earlier","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Er is een vrijstelling van de basisbelasting en de toeslag ingenomen parkeerstrook voor de\neerste kalenderdag te rekenen vanaf de aanvangsdatum van de werf voorzien in de\nvergunning, of vanaf de latere startdatum indien deze conform Artikel 3 werd gemeld."},{"id":"e2","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"De werf\ndie start zonder vergunning kan niet genieten van deze vrijstelling, zelfs al zou zij later alsnog\neen vergunning verkrijgen. Om opnieuw voor eenzelfde locatie van deze vrijstelling te genieten,\nmoet de laatste inname reeds 3 maanden beëindigd zijn."},{"id":"e3","sourceId":"ghent-public-domain-works-tax-2026","passageId":"p-78d7b7494c6d3380331c8693","quote":"Artikel 6. Vrijstellingen [gewijzigd gemeenteraad januari 2026; treedt in werking 01/02/2026]"}],"actor":{"text":"Taxpayers for occupations of the public domain for works in Ghent (2026 regulation).","evidenceIds":["e1"]},"action":{"text":"Are exempt from the base tax and the parking-strip surcharge for the first calendar day counted from the site start date set in the permit, or from the later start date if it was notified in accordance with art. 3.","evidenceIds":["e1"]},"conditions":[{"text":"A site that starts without a permit cannot benefit, even if it later obtains a permit.","evidenceIds":["e2"]},{"text":"To benefit again for the same location, the last occupation must have ended at least 3 months earlier.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 6 is marked as amended by the council in January 2026, in force 1 February 2026.","evidenceIds":["e3"]}],"quantities":[{"text":"One calendar day; 3 months since the end of the last occupation at the same location.","evidenceIds":["e1","e2"]}],"limitations":["Source: City of Ghent, tax regulation 'Belasting op de inname van het openbaar domein voor het uitvoeren van werken' (council 17 December 2025, amended 27 January 2026, published 18 December 2025 and 29 January 2026), PDF archived with SHA-256 0d537877…1885a, no version IDs. The copy's header says it is valid from 1 February 2026 to 31 December 2026 and 'niet meer geldig vanaf 1 januari 2027', while art. 1 still levies the tax for the assessment years 2026 to 2031 and art. 4 lists rates to 2031; the header and the 2027-2031 regulation (`ghent-public-domain-works-tax-2027-2031`, art. 9) indicate that this text governs only 2026. Follow-up 10 December 2026: settled without an open question: the same council's later regulation levies the same tax for the assessment years 2027 to 2031 and its art. 9 treats occupations running past 31 December 2026 as starting on 1 January 2027, so from 1 January 2027 the later regulation governs those years; the city's regulation page (`ghent-public-domain-works-tax-page`, guidance, quoted in lk-d965db7c-0945-4d40-b518-c5db7d3d450e) lists this regulation as valid from 1 February to 31 December 2026. Neither copy has an express repeal clause, and the council decision of 27 October 2026 itself was not archived.","LR5 improvement 2026-12-24: split from the compound record lk-93cf6fce-dd0b-434a-b3f2-215023fbc526, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the one-day exemption of the first paragraph of art. 6 only. Quotations re-checked against the archived text.","The exemption covers the base tax and the parking-strip surcharge only; the text does not extend it to the traffic-flow hindrance surcharge of art. 4.","Research only, not legal advice. Flie computes no tax and shows no amount; office-typed dates stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-93cf6fce-dd0b-434a-b3f2-215023fbc526","evidenceIds":["e1"],"note":"Atomic successor: art. 6, first paragraph (one-day exemption)."}]}
```

## lk-fa7495b8-6a80-4b5b-b9fa-341fbedfa130

- inputSha256: `abe0856c81715cb0cfd6a05ac082e2e01bc6f5918f45acc0119c1e26680e410b`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-ffed25ab68a9f5388834b10b (context), ghent-works-execution-police-regulation/p-7c625551aba8685cd5784181 (cited), ghent-works-execution-police-regulation/p-0f7ed3412bf88e27e3623301 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa7495b8-6a80-4b5b-b9fa-341fbedfa130","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 10, last paragraph: for works with major traffic hindrance the mayor may, whoever the client or executor and after consulting the applicant, impose execution wholly or partly outside normal working hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7c625551aba8685cd5784181","quote":"Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met\nbelangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel\nof gedeeltelijk buiten de normale werkuren opleggen."}],"actor":{"text":"The mayor of Ghent, as to works with major traffic hindrance, whoever the client or executor; the applicant must then carry out the works as imposed.","evidenceIds":["e1"]},"action":{"text":"May impose that the works be carried out wholly or partly outside normal working hours.","evidenceIds":["e1"]},"conditions":[{"text":"The works cause major traffic hindrance ('belangrijke verkeershinder').","evidenceIds":["e1"]},{"text":"The applicant has been consulted first.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from the compound record lk-3429a2d5-47c0-4e63-b348-be7c61595bf6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-2dd140a354661d36fff441e5) found joined independently amendable rules (ATOMICITY, MAJOR). This record states the mayor's power to impose off-hours execution in the last paragraph of art. 10 only. Quotations re-checked against the archived text.","The regulation defines neither 'belangrijke verkeershinder' nor 'normale werkuren'. The city's general conditions for public-space occupations (an instruction, not law) repeat this power in 2.2 (lk-cc99acd1-62b8-4d52-b6b8-2384f55738ac); the NINF record lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75 also mentions it as context.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3429a2d5-47c0-4e63-b348-be7c61595bf6","evidenceIds":["e1"],"note":"Atomic successor: art. 10, last paragraph (mayor's power to impose execution outside normal working hours)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-works-execution-police-regulation p-ffed25ab68a9f5388834b10b (context by lk-20ada791-f2fa-44ac-bcbf-ebf989c979a1, lk-54ce8eaa-595a-4e40-a057-259fc8dbd51f, lk-fa7495b8-6a80-4b5b-b9fa-341fbedfa130)

```text
Artikel 9
Op de afsluitingen moet goed leesbaar door de uitvoerder van de werken een bord
worden aangebracht met zijn naam, adres en telefoonnummer. Bij gebrek aan
afsluiting dienen de gegevens elders op de werf goed leesbaar aangebracht te
worden.
```

### ghent-works-execution-police-regulation p-7c625551aba8685cd5784181 (cited by lk-20ada791-f2fa-44ac-bcbf-ebf989c979a1, lk-54ce8eaa-595a-4e40-a057-259fc8dbd51f, lk-fa7495b8-6a80-4b5b-b9fa-341fbedfa130)

```text
Artikel 10
De werken op de openbare weg, alsook de werken die gepaard gaan met een
privatieve ingebruikneming van de openbare weg, zijn slechts toegelaten mits een
voorafgaande vergunning, afgeleverd door de burgemeester, zoals bepaald in het
politiereglement op de privatieve inname van de openbare weg of het openbaar
domein.
In deze vergunning kunnen voorwaarden opgelegd worden teneinde de hinder tot
een minimum te beperken, zowel voor de weggebruikers als voor de omwonenden.
Voor de kleine werken of permanente onderhoudswerken uitgevoerd door of in
opdracht van nutsbedrijven wordt, zowel inzake tijdsduur als omvang, een globale
jaarvergunning afgeleverd.
Ongeacht de opdrachtgever of uitvoerder moet een afzonderlijke
vergunning aangevraagd worden wanneer de werken meer dan 5
kalenderdagen duren.
De nutsbedrijven dienen hierbij het stadsbestuur contractueel te vrijwaren
tegen aanspraken van derden.
Ongeacht de opdrachtgever of uitvoerder kan de burgemeester, bij werken met
belangrijke verkeershinder en na overleg met de aanvrager, de uitvoering geheel
of gedeeltelijk buiten de normale werkuren opleggen.
```

### ghent-works-execution-police-regulation p-0f7ed3412bf88e27e3623301 (context by lk-20ada791-f2fa-44ac-bcbf-ebf989c979a1, lk-54ce8eaa-595a-4e40-a057-259fc8dbd51f, lk-fa7495b8-6a80-4b5b-b9fa-341fbedfa130)

```text
Artikel 11
```

### ghent-public-domain-works-tax-2026 p-4af6eb5cdb8ee82af408bb3c (context by lk-56288edb-65e4-4c4a-948f-8244ef2620bf, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

```text
Zakelijk gerechtigde: de houder van één van de volgende zakelijke rechten:
a. de volle eigendom;
b. het recht van opstal of van erfpacht;
c. het vruchtgebruik.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 1 van 4
```

### ghent-public-domain-works-tax-2026 p-3e07410383b2dc4ba49bb2f4 (cited by lk-56288edb-65e4-4c4a-948f-8244ef2620bf, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d)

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

### ghent-public-domain-works-tax-2026 p-8df0d2472e57c4da48909bc8 (cited by lk-56288edb-65e4-4c4a-948f-8244ef2620bf, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d)

```text
Indien een grotere oppervlakte wordt ingenomen dan in de vergunning wordt vermeld, dan
wordt bij de berekening van de belasting de oppervlakte in aanmerking genomen die in het
proces-verbaal staat vermeld.
Als de inname zonder geldige stedelijke vergunning gebeurt wordt de oppervlakte in
aanmerking genomen die in het betreffend proces-verbaal staat vermeld.
```

### ghent-public-domain-works-tax-2026 p-60272f386187ece97cbba5d6 (context by lk-56288edb-65e4-4c4a-948f-8244ef2620bf, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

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

### ghent-public-domain-works-tax-2026 p-4d5a9580fdd441b95fc96f25 (cited by lk-56288edb-65e4-4c4a-948f-8244ef2620bf, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f)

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

### ghent-public-domain-works-tax-2026 p-ab7d065d548b1916e576fd23 (cited by lk-56288edb-65e4-4c4a-948f-8244ef2620bf, lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d)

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

### ghent-works-execution-police-regulation p-27d96df0f92d568c1216d5fe (context by lk-5e284861-b8e9-4dce-9ffe-2aa981b3b745)

```text
Artikel 3
De werken worden begonnen onmiddellijk na het uitvoeren van de
voorgeschreven veiligheidsmaatregelen. Ze worden - behoudens overmacht -
zonder onderbreking voortgezet ten einde binnen de kortst mogelijke termijn
beëindigd te zijn.
```

### ghent-works-execution-police-regulation p-3612cafe1d032664333c1a42 (cited by lk-5e284861-b8e9-4dce-9ffe-2aa981b3b745)

```text
Artikel 4
De uitgravingen moeten gestut worden om beweging in de weg of de ondergrondse
leidingen te beletten en om ongevallen te voorkomen.
```

### ghent-works-execution-police-regulation p-9e22508a80e4cb80c521558d (context by lk-5e284861-b8e9-4dce-9ffe-2aa981b3b745, lk-858cdf60-be4f-479a-ab5c-240473cd7a36)

```text
Artikel 5
Onverminderd de bewerkingen nodig voor hun plaatsing, moeten de materialen
derwijze op de bouwwerf aangevoerd worden dat ze met een minimum van stof
en lawaai kunnen worden verwerkt.
Het is verboden om bouwmaterialen op de bouwwerven te leveren tussen 22 uur en
6 uur, behalve met toelating van de burgemeester.
```

### ghent-works-execution-police-regulation p-dc6905821748d417dd27e29b (cited by lk-858cdf60-be4f-479a-ab5c-240473cd7a36)

```text
Artikel 6
Behoudens uitzondering toegestaan door de burgemeester, mogen de werken
die stof of afval op de omringende eigendommen of op de openbare weg kunnen
verspreiden, slechts aangevat worden na het aanbrengen van ondoordringbare
schermen.
```

### ghent-works-execution-police-regulation p-c38a2411c7e029c8201065fe (context by lk-858cdf60-be4f-479a-ab5c-240473cd7a36)

```text
Artikel 7
Het is verboden afval of materiaal afkomstig van de werken weg te gooien of achter
te laten op de openbare weg of te laten terechtkomen in afwateringsinrichtingen.
Niet-verontreinigd bemalingswater moet bij voorkeur opnieuw in de bodem
gebracht worden. Wanneer dat redelijkerwijs niet mogelijk is, moet het niet-
verontreinigd bemalingswater geloosd worden in een oppervlaktewater, een
kunstmatige afvoerweg voor hemelwater of een leiding voor hemelwater. Het lozen
in de openbare riolering is slechts toegestaan wanneer het conform de beste
beschikbare technieken niet mogelijk is zich op een andere manier van het water
te ontdoen.
De aannemer is verplicht afbraakwerken en puin te besproeien ten einde het opjagen
van stof te vermijden.
Als de openbare weg door de werken of door vervoer van of naar de bouwwerf
bevuild wordt, moet de aannemer hem onverwijld schoonmaken.
```

### ghent-public-domain-works-tax-2026 p-bffe24dce684bc21b33769d5 (context by lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-f48c9d03-4b3e-489c-b8b2-957176d15830)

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

### ghent-public-domain-works-tax-2026 p-78d7b7494c6d3380331c8693 (cited by lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-f48c9d03-4b3e-489c-b8b2-957176d15830)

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

### ghent-public-domain-works-tax-2026 p-187f29a3b8ad3a108e64514a (cited by lk-893616b6-6385-4a72-b7c5-30ab4510e8de, lk-db0f7221-43a8-4274-a64d-af8a5f5af37f, lk-f48c9d03-4b3e-489c-b8b2-957176d15830)

```text
beleidsdoelstellingen van Stad Gent.
Belasting op de inname van het openbaar domein voor het uitvoeren van werken - pag 3 van 4
```

### ghent-public-domain-works-tax-2026 p-bcd879ef59488dfc4c54d3f2 (context by lk-893616b6-6385-4a72-b7c5-30ab4510e8de)

```text
Artikel 7. Inning
Deze belasting is een kohierbelasting. De belasting moet betaald worden binnen de twee maanden
na de verzending van het aanslagbiljet.
Verwijl- en moratoriuminteresten zijn op deze belasting toepasselijk zoals betreffende de
Rijksbelastingen op de inkomsten.
```

### ghent-public-domain-works-tax-2026 p-cf2ce98eeec874c041a78cad (context by lk-8dac96a9-24fa-4d5d-b5cb-0af8e33c027d)

```text
Artikel 4. Tarief
De tarieven zijn als volgt:
2026 2027 2028 2029 2030 2031
BASISTARIEVEN
t/m 15m² (€/dag) 1,68 1,72 1,75 1,75 1,79 1,86
>15m²-100m² (€/m²/dag) 0,28 0,29 0,29 0,30 0,31 0,31
>100m²-300m² (€/m²/dag) 0,42 0,43 0,44 0,45 0,46 0,47
>300m² (€/m²/dag) 0,56 0,58 0,59 0,60 0,61 0,62
TOESLAGEN
Ingenomen parkeerstrook
(€/m/dag) 0,63 0,64 0,66 0,67 0,68 0,70
Doorstroomhinder (€/dag) 90,00 92,00 94,00 96,00 98,00 100,00
Minimumbelasting
(€/werf/aanslagjaar) 51,00 52,00 53,00 54,00 55,00 56,00
Maximumbelasting
(€/werf/1e aanslagjaar) 89.000 91.500 92.500 94.500 96.500 98.500
Maximumbelasting
(€/werf/2de aanslagjaar) 133.000 135.500 138.500 141.000 144.000 147.000
Maximumbelasting
(€/werf/3de en volgende
```

### ghent-works-execution-police-regulation p-83bbcc458605bcf5a8a50d8e (context by lk-92142b5f-e688-4514-bacd-51d31fdf34b4, lk-ac50eb13-9a64-4957-b81b-1437399903dd)

```text
Politiereglement betreffende de uitvoering van werken
Goedgekeurd in de gemeenteraad van 3 december 1991
Gewijzigd in de gemeenteraad van 21 maart 2005, 24 november 2014, 20 februari
2017, 27 juni 2023
Bekendgemaakt op 13 december 1991, 27 maart 2005, 1 december 2014,
23 februari 2017, 29 juni 2023
```

### ghent-works-execution-police-regulation p-4882cf8abb994123fc980afb (cited by lk-92142b5f-e688-4514-bacd-51d31fdf34b4, lk-ac50eb13-9a64-4957-b81b-1437399903dd)

```text
Artikel 1
Alle mogelijke voorzorgen dienen te worden genomen om te beletten dat
voorbijgangers en omwonenden worden gewond, bevuild of gehinderd of dat
het gemak en de veiligheid van het verkeer in het gedrang wordt gebracht en
de openbare weg wordt beschadigd en/of bevuild.
Bij nieuwbouw en belangrijke verbouwingswerken moet een afsluiting van tenminste
2m40 hoog opgericht worden, zo mogelijk bovenaan naar buiten hellend in een hoek
van 45°. De deuren aangebracht in de afsluiting mogen niet naar buiten opengaan;
ze moeten voorzien zijn van sloten en worden iedere dag gesloten bij het beëindigen
van de werkdag.
```

### ghent-works-execution-police-regulation p-db1cc38212a8dc9c781a43f0 (context by lk-92142b5f-e688-4514-bacd-51d31fdf34b4, lk-ac50eb13-9a64-4957-b81b-1437399903dd)

```text
Artikel 2
Behoudens overmacht, is de uitvoerder van de werken verplicht de burgemeester of
zijn gevolmachtigde over de aard van de werken in te lichten minstens 14 dagen vóór
het begin van de werken.
Bij overmacht dient de burgemeester of zijn gevolmachtigde nog dezelfde
dag ingelicht te worden.
```

