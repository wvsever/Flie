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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0

- inputSha256: `b38692ab7735384f5f18f94602676f5dbb909d879bb60e833e2e83650b7c7d3c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0","kind":"obligation","title":"Ghent NINF regulation, arts. 28 and 29 (Ghent supplementary provisions): in school environments and on major school cycle routes, site transport is avoided at school start and end times (school days 7:30-8:30 and 15:30-16:30, Wednesday 11:30-12:30); exceptionally this may be departed from with the City's agreement after prior discussion with the competent service and with the necessary flanking measures to guarantee the safety of pedestrians and cyclists","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en\neinduren van de scholen (d.i. op schooldagen tussen 7u30 en 8u30, tussen 15u30 en 16u30 uur en op woensdag\ntussen 11u30 en 12u30)."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Uitzonderlijk kan hiervan afgeweken worden mits akkoord van de Stad Gent na\nvoorafgaande bespreking met de bevoegde dienst en mits de nodige flankerende maatregelen om de veiligheid\nvan voetgangers en fietsers te garanderen."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en\neinduren van de scholen, zoals nader bepaald onder artikel 29."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e4"]},"action":{"text":"Avoid site transport in school environments and on major school cycle routes at school start and end times.","evidenceIds":["e3","e1"]},"conditions":[{"text":"School times are school days 7:30-8:30 and 15:30-16:30, and Wednesday 11:30-12:30.","evidenceIds":["e1"]}],"exceptions":[{"text":"Exceptionally, with the City's agreement after prior discussion with the competent service and with the necessary flanking measures to guarantee pedestrian and cyclist safety.","evidenceIds":["e2"]},{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e6","e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"quantities":[{"text":"School times 7:30-8:30, 15:30-16:30 and Wednesday 11:30-12:30.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e3","e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-148fdf4b-7510-4720-b31f-e4df6862da01

- inputSha256: `0ec32abf60d8de379c8a8056469740612400db7da83fcfd10221e3cf59d51ef0`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context), ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (cited), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-148fdf4b-7510-4720-b31f-e4df6862da01","kind":"obligation","title":"Ghent NINF regulation, art. 66, § 1, second paragraph (chapter III): the annual authorisation, and the proof of notification under art. 66, § 2, must always be able to be shown on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8a6e7707ab7cc4c4298a5711","quote":"De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding\novereenkomstig artikel 66 §2."}],"actor":{"text":"The text is passive and names no addressee; it concerns works or signalling carried out under an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Be able to show the annual authorisation and the proof of notification under art. 66, § 2 on site at all times.","evidenceIds":["e1"]},"timing":[{"text":"At all times (steeds) during the use on site.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","For Flie: a work order could hold the authorisation reference and the notification proof entered by the office, if the company switches such a field on; nothing is added by default.","LR5 improvement 2026-12-24: split from the compound record lk-6095ba47-8604-4349-88d0-4bab55e9ce40, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 66, §§ 1-2 with different actors and triggers; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6095ba47-8604-4349-88d0-4bab55e9ce40","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5

- inputSha256: `15552e9fb3d02b65c8784081164283a515b37102b0514395c35c8b57f23ae6f1`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5","kind":"reference","title":"Ghent NINF regulation, art. 66, § 2, third and fourth paragraphs (chapter III): the annual authorisation as such gives no priority over other occupations of public space; the holder can check via GIPOD, the City's digital portal or direct contact with the IPR whether a planned occupation conflicts with others; the IPR may always refuse the use of the authorisation at a given place or date because of a conflict with other occupations or other hindrance risks, and ask the holder to remove signalling already placed immediately","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Via GIPOD, het digitaal portaal van de Stad Gent of rechtstreekse contactname met de bevoegde\ndienst (IPR) kan de houder van de jaartoelating nagaan of de geplande inname al dan niet conflicteert\nmet andere innames."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"De jaartoelating verleent als zodanig geen prioriteit ten opzichte van andere\ninnames van publieke ruimte."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"De bevoegde dienst (IPR) kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren wegens conflict met andere innames of andere hinderrisico’s, en de houder van de\njaartoelating verzoeken om reeds geplaatste signalisatie onmiddellijk te verwijderen."}],"actor":{"text":"The competent service (IPR) of the City of Ghent, which may refuse a use, and the holder of an annual authorisation.","evidenceIds":["e3","e1"]},"action":{"text":"States the effect of the authorisation (no priority) and the IPR's power to refuse a use and to ask for immediate removal of signalling already placed.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The holder can check via GIPOD, the City's digital portal or direct contact with the IPR whether the planned occupation conflicts with other occupations.","evidenceIds":["e1"]},{"text":"The refusal may be based on a conflict with other occupations or other hindrance risks, at a given place and/or date.","evidenceIds":["e3"]}],"timing":[{"text":"The IPR may refuse at any time (steeds); removal of signalling already placed is requested immediately (onmiddellijk).","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","Kind reference: the record states the effect of the authorisation and a power of the authority; the text says the IPR may request removal and states no separate sanction in this paragraph.","LR5 improvement 2026-12-24: split from the compound record lk-6095ba47-8604-4349-88d0-4bab55e9ce40, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 66, §§ 1-2 with different actors and triggers; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6095ba47-8604-4349-88d0-4bab55e9ce40","evidenceIds":["e2","e3"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-242db395-7219-482f-860d-5e32f7751679

- inputSha256: `83f01346d22f2a9b3e6cc242a939707d5f172a7e8efb08d8259107664fad6c1a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-242db395-7219-482f-860d-5e32f7751679","kind":"obligation","title":"Ghent NINF regulation, art. 29 (Ghent supplementary provision): the start-up of works, including placing the necessary signalling, takes place outside peak hours, taking into account the reasonably expected morning and evening peaks (usually 7:00-9:00 and 16:30-18:30), except at locations where the start-up causes no traffic hindrance","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Het opstarten van werken (inclusief het plaatsen van de nodige signalisatie) gebeurt buiten de spitsuren, tenzij\nop locaties waar de opstart geen verkeershinder veroorzaakt."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Hierbij moet rekening gehouden worden met de\nredelijkerwijze te verwachten ochtend- en avondspitsuren (doorgaans tussen 7u00 – 9u00 en 16u30 – 18u30)."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The text is impersonal; it concerns the start-up of utility and infrastructure works in Ghent, which the client and its contractor organise.","evidenceIds":["e1"]},"action":{"text":"Start up works, including placing signalling, outside the reasonably expected morning and evening peak hours.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Peak hours are the reasonably expected morning and evening peaks, usually 7:00-9:00 and 16:30-18:30.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not required at locations where the start-up causes no traffic hindrance.","evidenceIds":["e1"]},{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"quantities":[{"text":"Peak hours usually 7:00-9:00 and 16:30-18:30.","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 29 also lets the City restrict the working hours and, where necessary on a reasoned request, extend them (passage p-b285d69e351670c4c9e74b50); the working-hours rule itself is recorded in lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75. \"Traffic hindrance\" is defined in art. 57 of the regulation.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-306e2eb3-3238-4099-8f24-a636c58d4a90

- inputSha256: `a0ac108eaf1caae69d481c51eb18b4a3ecda2808415c9293619e3f010d4361c7`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): site transport uses the higher road network as far as possible; for projects requiring large logistic movements the possibility of transport over water must always be considered, and for a water-bound site the client shows that water transport (or site set-up) is in fact impossible","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Het werftransport maakt zoveel mogelijk gebruik\nvan het hoger wegennet."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid\nvan transport over water overwogen worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Als het om een watergebonden werf gaat, toont de opdrachtgever\nde feitelijke onmogelijkheid van watertransport (of werfinrichting) aan."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally. The proof for a water-bound site lies with the client (opdrachtgever).","evidenceIds":["e4","e3"]},"action":{"text":"Route site transport over the higher road network as far as possible and consider transport over water for projects with large logistic movements.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Water transport must be considered for projects requiring large logistic movements.","evidenceIds":["e2"]},{"text":"For a water-bound site, the client shows the factual impossibility of water transport (or site set-up).","evidenceIds":["e3"]}],"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e6","e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e1","e2","e3"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb

- inputSha256: `624e77408b6fc5fd16bd30922453f93b053e77cb320d4775e0628d20520741d9`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb","kind":"prohibition","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): no site transport by tractor takes place inside the built-up area, in school environments or on school cycle routes","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op\nschoolfietsroutes."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Do not carry out site transport with tractors inside the built-up area, in school environments or on school cycle routes.","evidenceIds":["e1"]},"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-667bf021-c292-4914-8aaa-ac74f96982d0

- inputSha256: `d03bd502d487afda5cf4d7730aa241076b13564b69c976fce62e37103212dfa1`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (context), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-667bf021-c292-4914-8aaa-ac74f96982d0","kind":"deadline","title":"Ghent NINF regulation, art. 66, § 2, first and second paragraphs (chapter III): unless notification can go through GIPOD, each use of the annual authorisation is notified through the City of Ghent's digital portal within the term the college sets when granting the authorisation; urgent works are registered via GIPOD or the portal at the latest the day after the works, without prejudice to arts. 26.2 and 26.3; if the holder cannot meet these terms for any reason, the planned occupation may go ahead only with the competent service's prior consent by e-mail, and a technical problem with the portal that prevents timely notification is reported to the IPR without delay","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"§2. Tenzij de melding via GIPOD kan verlopen, moet elk gebruik van de jaartoelating via het digitaal\nportaal van de Stad Gent gemeld worden binnen de termijn die het college van burgemeester en\nschepenen bij de toekenning van de jaartoelating vaststelt."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"De registratie van dringende werken via\nGIPOD of het portaal van de Stad Gent gebeurt ten laatste de dag na de werken, onverminderd de\nnaleving van de deels afwijkende bepaling bij artikelen 26.2 en 26.3."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Indien de houder van de jaartoelating voormelde termijnen om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van de\nbevoegde dienst."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Indien de tijdige melding verhinderd wordt door een technisch probleem met het\ndigitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst (IPR)."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e3","e4"]},"action":{"text":"Notifies each use of the authorisation through GIPOD or the City's digital portal and registers urgent works.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Notification goes through the City's digital portal unless it can go through GIPOD.","evidenceIds":["e1"]},{"text":"If the holder cannot meet the terms for any reason, the planned occupation goes ahead only with the competent service's prior consent by e-mail.","evidenceIds":["e3"]},{"text":"If a technical problem with the digital portal prevents timely notification, this is reported to the competent service (IPR) without delay.","evidenceIds":["e4"]}],"timing":[{"text":"Planned use: within the term the college sets when granting the authorisation; urgent works: registration at the latest the day after the works, without prejudice to the partly derogating provision of arts. 26.2 and 26.3.","evidenceIds":["e1","e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","The notification term for planned works is set in each authorisation and is not in the regulation.","The art. 26.3 rules referred to are recorded in the successors of lk-5e377930-6684-40f9-baff-e1dc453e9cbb.","LR5 improvement 2026-12-24: split from the compound record lk-6095ba47-8604-4349-88d0-4bab55e9ce40, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 66, §§ 1-2 with different actors and triggers; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6095ba47-8604-4349-88d0-4bab55e9ce40","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-7ff0d588-464f-4cf9-bed6-64443aee17bb

- inputSha256: `12b3cd4346ff70efa8c724d50ee33152ceb9c47f92d0708b1f2270298257b96b`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context), ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (cited), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ff0d588-464f-4cf9-bed6-64443aee17bb","kind":"obligation","title":"Ghent NINF regulation, art. 66, § 1, first paragraph (chapter III): the annual authorisation may be used only for the permitted works or signalling, within the own activities of the undertaking that holds it; a holder that uses subcontractors stays directly liable towards the City of Ghent for compliance with the regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8a6e7707ab7cc4c4298a5711","quote":"§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader\nvan de eigen activiteiten van de onderneming die er de houder van is."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8a6e7707ab7cc4c4298a5711","quote":"Indien de houder van de\njaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks\naansprakelijk voor de naleving van dit reglement."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1","e2"]},"action":{"text":"Uses the authorisation only for the permitted works or signalling within its own activities, and remains directly liable towards the City for compliance with the regulation when it uses subcontractors.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The liability rule applies where the holder uses subcontractors.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","LR5 improvement 2026-12-24: split from the compound record lk-6095ba47-8604-4349-88d0-4bab55e9ce40, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 66, §§ 1-2 with different actors and triggers; this record states one of them. The original keeps its text and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6095ba47-8604-4349-88d0-4bab55e9ce40","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d

- inputSha256: `9504b7b07c07fe7b2465360a3fd6cb971324d8db17dcef710e676ae057fffb5d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d","kind":"deadline","title":"Ghent NINF regulation, art. 26.3 (category 3 works, Ghent partly derogating provision): for category 3 works not part of a wider project or development and not executable under an annual authorisation that affect access to shops, catering businesses, companies or community facilities or the permitted use of adjacent public domain for terraces, displays and similar, or that involve an interruption of utility supply, the operators are contacted directly at the latest 5 calendar days before the start of the works to discuss the best possible approach","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang\ntot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van\naanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een\nonderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de\nwerken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken."}],"actor":{"text":"The text does not name who contacts the operators (passive wording); the rule concerns category 3 works in Ghent not executable under an annual authorisation.","evidenceIds":["e4"]},"action":{"text":"Contact the operators directly to discuss the best possible approach.","evidenceIds":["e4"]},"conditions":[{"text":"The adapted rules of art. 26.3 apply to urgent works and category 3 works that are not part of a wider project or development (Ghent supplementary provision of art. 26); works that are part of one are not covered by this record (see the general art. 26 rules in lk-af5874ec-2555-4a6b-9dcd-179269958290).","evidenceIds":["e1"]},{"text":"The work is a category 3 work not executable under an annual authorisation and affects access to shops, catering businesses, companies or community facilities or the permitted use of adjacent public domain for terraces, displays and similar, or involves an interruption of utility supply.","evidenceIds":["e4"]},{"text":"Other or additional information and communication conditions may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e2"]}],"timing":[{"text":"At the latest 5 calendar days before the start of the works.","evidenceIds":["e4"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"quantities":[{"text":"5 calendar days.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The general Ghent supplementary provision of art. 26 sets a comparable 5-calendar-day operator contact for works in general; it is recorded in lk-af5874ec-2555-4a6b-9dcd-179269958290. Whether an annual authorisation exists at all depends on the commencement of chapter III (art. 69), which is unknown.","LR5 improvement 2026-12-24: split from the compound record lk-5e377930-6684-40f9-baff-e1dc453e9cbb, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined four separately amendable rules of art. 26.3 with different triggers and addressees; this record states one of them, and adds the scope qualifier of the Ghent supplementary provision of art. 26 (works not part of a wider project or development). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-de8ffefa-90f8-4c80-a518-632270a82272

- inputSha256: `1af70d3083486d0296b11c628ea694a836ee31510ce86d1bf50f1f6385d7dd3d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de8ffefa-90f8-4c80-a518-632270a82272","kind":"deadline","title":"Ghent NINF regulation, art. 26.3 (category 3 and urgent works, Ghent partly derogating provision): for category 3 and urgent works that are not part of a wider project or development, the contractor puts a card in the letterboxes of the residents of the premises in the direct vicinity at the latest on the day the work starts, stating the client's name, a description of the work (including, where applicable, general information on temporary and final repair), the execution term, a contact of the utility company or client (at least a phone number) and, where applicable, that the phone number for questions about the site signalling is on a board along the site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van\nde panden in de directe omgeving van het werk met:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Naam van de opdrachtgever"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over\ntijdelijk en definitief herstel)"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• de uitvoeringstermijn"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie\nterug te vinden is op een bord langs de werf"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in\nHoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating."}],"actor":{"text":"The contractor (aannemer) of the category 3 or urgent work in Ghent.","evidenceIds":["e4"]},"action":{"text":"Deliver a card to the letterboxes of the residents of the premises in the direct vicinity of the work.","evidenceIds":["e4"]},"conditions":[{"text":"The adapted rules of art. 26.3 apply to urgent works and category 3 works that are not part of a wider project or development (Ghent supplementary provision of art. 26); works that are part of one are not covered by this record (see the general art. 26 rules in lk-af5874ec-2555-4a6b-9dcd-179269958290).","evidenceIds":["e1"]},{"text":"The card states the client's name, a description of the work (including, where applicable, information, which may be general, on temporary and final repair), the execution term, a contact of the utility company or client (at least a phone number) and, where applicable, a note that the phone number for questions about the site signalling is on a board along the site.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Other or additional information and communication conditions may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e2"]}],"exceptions":[{"text":"For category 3 and urgent works executable under an annual authorisation (chapter III), the information duty is further regulated by that authorisation (art. 26.3); chapter III enters into force on a date the college sets (art. 69), which is unknown.","evidenceIds":["e10","e3"]}],"timing":[{"text":"At the latest on the day the work starts.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a checkbox on the work order could record that the card was delivered, if the company switches such a step on; nothing is added to the worker's screen by default.","LR5 improvement 2026-12-24: split from the compound record lk-5e377930-6684-40f9-baff-e1dc453e9cbb, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined four separately amendable rules of art. 26.3 with different triggers and addressees; this record states one of them, and adds the scope qualifier of the Ghent supplementary provision of art. 26 (works not part of a wider project or development). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f

- inputSha256: `dcc7420094d13c7f23c397775fd02c56d57c6cdb29b36dd415d7997630d51cb4`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): site routes are kept as clean as possible, among other things by covering loads that can cause much dust, in accordance with art. 45 of the royal decree of 1 December 1975","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen\ngeven, conform artikel 45 van het KB van 1/12/1975."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Keep site routes as clean as possible, among other things by covering loads that can cause much dust.","evidenceIds":["e1"]},"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The rule refers to art. 45 of the royal decree of 1 December 1975 (road traffic regulation, archived as road-code-1975, which has regional versions of art. 45); that article was not analysed for this record and its content is not stated here.","Art. 28 also states a principle on loading and unloading on the carriageway (sufficient and safe passage for pedestrians and cyclists), which is not part of this record.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (cited by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679)

```text
Artikel 29. Uren voor uitvoering van de werken
Aanvullende bepaling Stad Gent
De uren waarop gewerkt mag worden kunnen beperkt worden door de Stad Gent en kunnen zo nodig op basis
van een gemotiveerde aanvraag ook uitgebreid worden.
Het opstarten van werken (inclusief het plaatsen van de nodige signalisatie) gebeurt buiten de spitsuren, tenzij
op locaties waar de opstart geen verkeershinder veroorzaakt. Hierbij moet rekening gehouden worden met de
redelijkerwijze te verwachten ochtend- en avondspitsuren (doorgaans tussen 7u00 – 9u00 en 16u30 – 18u30).
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen (d.i. op schooldagen tussen 7u30 en 8u30, tussen 15u30 en 16u30 uur en op woensdag
tussen 11u30 en 12u30). Uitzonderlijk kan hiervan afgeweken worden mits akkoord van de Stad Gent na
voorafgaande bespreking met de bevoegde dienst en mits de nodige flankerende maatregelen om de veiligheid
van voetgangers en fietsers te garanderen.
Belevering van werven tussen 22u00 en 6u00 en uitvoering van werken buiten de normale uren (zoals
nachtwerk) is enkel mogelijk met de nodige voorafgaande toelating overeenkomstig de politiereglementering
van de Stad Gent.
Er wordt slechts gewerkt op werkdagen (art. 59) tussen 7 en 18 uur. Dit geldt voor alle activiteiten
die direct of indirect met het werk verbonden zijn zoals leveringen, transporten, werfinrichting e.d.
Hiervan kan alleen afgeweken worden als er toestemming is van de Stad Gent. Deze verplichting geldt
algemeen met uitzondering van dringende werken en klantaansluitingen categorie 3.
Klantaansluitingen categorie 3 mogen ook op zaterdag tussen 7 en 18 uur.
```

### ghent-infrastructure-works-regulation-2021 p-f30c9f7623d98a431c8ad1e4 (context by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679)

```text
De Stad Gent kan voor specifieke situaties ook specifieke uren voor uitvoering van de werken
opleggen.
Reglement over infrastructuur- en nutswerken in Gent - pag 30 van 56
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679, lk-306e2eb3-3238-4099-8f24-a636c58d4a90, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679, lk-306e2eb3-3238-4099-8f24-a636c58d4a90, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (context by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679, lk-306e2eb3-3238-4099-8f24-a636c58d4a90, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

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

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679, lk-306e2eb3-3238-4099-8f24-a636c58d4a90, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679, lk-306e2eb3-3238-4099-8f24-a636c58d4a90, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679, lk-306e2eb3-3238-4099-8f24-a636c58d4a90, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-de8ffefa-90f8-4c80-a518-632270a82272, lk-ff8e7068-1fa2-49c1-9f1e-c0066fe5463f)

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

### ghent-infrastructure-works-regulation-2021 p-1f15bd5ebbd1be7af7dfe25e (context by lk-148fdf4b-7510-4720-b31f-e4df6862da01, lk-7ff0d588-464f-4cf9-bed6-64443aee17bb)

```text
Artikel 66. Voorwaarden voor het gebruik van de jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-8a6e7707ab7cc4c4298a5711 (cited by lk-148fdf4b-7510-4720-b31f-e4df6862da01, lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5, lk-667bf021-c292-4914-8aaa-ac74f96982d0, lk-7ff0d588-464f-4cf9-bed6-64443aee17bb)

```text
§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader
van de eigen activiteiten van de onderneming die er de houder van is. Indien de houder van de
jaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks
aansprakelijk voor de naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding
overeenkomstig artikel 66 §2.
```

### ghent-infrastructure-works-regulation-2021 p-a40fdfe94250776da4819ed5 (cited by lk-148fdf4b-7510-4720-b31f-e4df6862da01, lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5, lk-667bf021-c292-4914-8aaa-ac74f96982d0, lk-7ff0d588-464f-4cf9-bed6-64443aee17bb)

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

### ghent-infrastructure-works-regulation-2021 p-091a92886ab9536122b2c69e (context by lk-1bb68545-edc7-4e19-9c90-4df6aa046cd5, lk-667bf021-c292-4914-8aaa-ac74f96982d0)

```text
§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van
burgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt.
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (context by lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-de8ffefa-90f8-4c80-a518-632270a82272)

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

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-de8ffefa-90f8-4c80-a518-632270a82272)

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

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (context by lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-de8ffefa-90f8-4c80-a518-632270a82272)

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

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (cited by lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-de8ffefa-90f8-4c80-a518-632270a82272)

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

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-de8ffefa-90f8-4c80-a518-632270a82272)

```text
einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk.
Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van
de panden in de directe omgeving van het werk met:
• Naam van de opdrachtgever
• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over
tijdelijk en definitief herstel)
• de uitvoeringstermijn
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie
terug te vinden is op een bord langs de werf
26.4. Niet naleving informatieplicht
Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie
aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen
of de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de
start van het werk dat de info geleverd moest worden volgens art. 24-26.
Tijdens de stilstand van de werken kan de Stad Gent minder hinder maatregelen opleggen of deze
ambtshalve treffen en de kosten (inclusief administratieve en personeelskosten) verhalen op de
opdrachtgever.
De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of
om de noodzakelijke informatie/melding van de start alsnog te bezorgen.
```

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-de8ffefa-90f8-4c80-a518-632270a82272)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

