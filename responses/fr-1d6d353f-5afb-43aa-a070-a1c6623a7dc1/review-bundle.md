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
  "detail": "run by the remote factory executor at 23f7005f08fe81734bb9f8f652bdb255dcb3c611"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at 23f7005f08fe81734bb9f8f652bdb255dcb3c611"
 }
]
```

## lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e

- inputSha256: `7835f8516e75126a84c3a18cd282587f7041c812d2bc0ef8d9721d18be91fe4a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-4ea9edbadbadbd84d0be1c26 (context), ghent-infrastructure-works-regulation-2021/p-af2f6ba40463dfd35af265d6 (cited), ghent-infrastructure-works-regulation-2021/p-1674e4b145961627904ea04d (context), ghent-infrastructure-works-regulation-2021/p-7c1a42bba8555b215941cff1 (cited), ghent-infrastructure-works-regulation-2021/p-65b3ff26a99451306139a728 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-de75be82bbcf7048db669568 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e","kind":"exception","title":"Ghent NINF regulation, art. 5 (blocking period, sperperiode): after category 1 works nobody may carry out new works for 2 years where the surface was only restored to its original state, or 5 years after a (re)design of the public domain or after an upgraded surface above a (synergy) utility work, the latter provided the synergy request was launched again (art. 13.3); exceptions to the ban are urgent works, customer connections for individual homes (later only unforeseeable ones), unforeseeable customer connections for others and extension or reinforcement works following unforeseeable specific customer requests, each to be notified or requested to the City; the City judges specific works and category 1 or 2 borings case by case, and the college may very exceptionally allow a further derogation for sufficiently reasoned public interest; the City may not refuse a work solely because of the blocking period where, for a (re)design of domain to be added to the public domain, its permit did not require the utilities of all utility companies to be laid and the client shows that the work is therefore needed (art. 5.3, point 3)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode is de periode na uitvoering van werken van categorie 1 waarin niemand nieuwe"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"werken mag uitvoeren."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode geldt 2 jaar na een (synergie)werk aan nutsinfrastructuur waarbij slechts een deel"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode geldt 5 jaar na het werk:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"a. bij een (her)inrichtingswerk van het openbaar domein."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode start (ook bij een gefaseerd werk) na voorlopige oplevering (inclusief alle"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"ingebruikname van dit werk (het vroegste van beide). Als een sperperiode geldt, start ze automatisch."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"1. Op het verbod om tijdens de sperperiode een werk uit te voeren, gelden volgende uitzonderingen"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"a) Dringende werken (art. 50.5);"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"b) Klantaansluitingen voor individuele woningen;"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"c) Onvoorzienbare klantaansluitingen (art. 53) andere dan voor individuele woningen;"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"d) Uitbreidingswerken of verzwaringswerken ten gevolge van onvoorzienbare specifieke"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"Als een opdrachtgever een beroep doet of wil doen op een van onderstaande uitzonderingen, dan"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"moet hij dit werk melden of aanvragen bij de Stad Gent (art. 17-18)."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"2. Voor specifieke werken (art. 50.6) en voor boringen van categorie 1 of 2, beoordeelt de Stad Gent"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"hoogst uitzonderlijk ook een afwijking op de sperperiode toestaan als de noodzaak hiertoe in relatie tot het"},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"klantaansluitingen (art. 53) voor individuele woningen tot de hier beschreven uitzondering"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"b. bij het opwaarderen van de bovenbouw boven een (synergie)werk aan nutsinfrastructuur (niet"},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"Voorwaarde is dat de synergie-aanvraag opnieuw gelanceerd werd (art. 13.3)."},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"louter hersteld in oorspronkelijke toestand) omdat de domeinbeheerder beslist mee te gaan in"},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"3. Als de Stad Gent, bij een (her)inrichtingswerk van domein dat zal toegevoegd worden aan het"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"openbaar domein, in de gepaste vergunning geen verplichting opnam tot aanleg van de"},{"id":"e24","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"nutsvoorzieningen van alle nutsbedrijven die actief zijn in de Stad Gent (die nutsbedrijven waaraan"},{"id":"e25","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"het daardoor nodig is om het werk uit te voeren binnen de sperperiode, dan mag de Stad Gent op"},{"id":"e26","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"de vraag* voor het werk geen negatief antwoord*** geven louter omwille van de sperperiode."}],"actor":{"text":"Clients of works in a Ghent street under a blocking period; the City and its college deciding derogations.","evidenceIds":["e13","e16"]},"action":{"text":"Do not carry out new works during the blocking period unless an exception applies and the work is notified or requested to the City.","evidenceIds":["e1","e2","e8","e13","e14"]},"conditions":[{"text":"The blocking period lasts 2 years after a (synergy) utility work where only part of the surface was opened and restored to its original state.","evidenceIds":["e3"]},{"text":"It lasts 5 years after the work (a) for a (re)design of the public domain, or (b) where the surface above a (synergy) utility work is upgraded (not merely restored to its original state) because the road manager decides to join in coordination with the utility company's works; case (b) applies on condition that the synergy request was launched again (art. 13.3).","evidenceIds":["e4","e5","e19","e21","e20"]}],"exceptions":[{"text":"Urgent works.","evidenceIds":["e8","e9"]},{"text":"Customer connections for individual homes; once utilities and GIPOD support it, only unforeseeable connections for individual homes.","evidenceIds":["e10","e17"]},{"text":"Unforeseeable customer connections other than for individual homes, and extension or reinforcement works following unforeseeable specific customer requests.","evidenceIds":["e11","e12"]},{"text":"Specific works and category 1 or 2 borings are assessed by the City case by case.","evidenceIds":["e15"]},{"text":"The college may very exceptionally allow a further derogation if the need is sufficiently reasoned in relation to public utility or general interest.","evidenceIds":["e16"]},{"text":"Where, for a (re)design of domain to be added to the public domain, the City did not include in the relevant permit an obligation to lay the utilities of all utility companies active in Ghent, and the client shows that it is therefore necessary to carry out the work within the blocking period, the City may not give a negative answer to the request for the work solely because of the blocking period (art. 5.3, point 3).","evidenceIds":["e22","e23","e24","e25","e26"]}],"timing":[{"text":"The blocking period starts automatically after provisional acceptance or the record of commissioning of the work, whichever is earlier (art. 5.1).","evidenceIds":["e6","e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e18"]}],"quantities":[{"text":"2 years or 5 years.","evidenceIds":["e3","e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The start rule for the blocking period is in art. 5.1 (same passage as the durations). Art. 5.2 (p-1674e4b145961627904ea04d) governs making blocking periods known and is not a claim of this record: as long as blocking periods cannot be entered in GIPOD, the City keeps a digital list of the blocking periods of all works and sends it yearly to the clients, who pass the full lists to their contractors; once they can be entered, each client enters the start and end of the blocking period of its own works in GIPOD as soon as the work is provisionally accepted.","For Flie: a planner could see an office-entered note that a Ghent street is under a blocking period until a date; Flie does not import GIPOD blocking periods.","Not stated in the claims: works in the blocking period without a positive answer to the request or without notification, or wrongly carried out in the blocking period despite notification, are enforced under art. 20 (art. 5.4, p-65b3ff26a99451306139a728); art. 20 was not analysed here.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and -b), condition 2 and the title now state that the 5-year period after an upgraded surface applies only if the synergy request was launched again (art. 13.3), art. 5.3, point 3 (no refusal solely because of the blocking period) is an exception, and the limitation saying art. 5.2 was not read is corrected. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1

- inputSha256: `0f242cadedd65ba66daa02bc430a767e289d0625b4295ee922decfc1859acda8`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9b0a102d692cf54184863bc5 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-ff2c376e8a080c62277ca7c2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definitions for the nomenclature: a zone subject to a high flood risk means the zone of acts and works lies wholly or partly in a high-risk zone for river overflow or on a high-risk concentrated-runoff axis in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code; a technical cabinet covers cabinets near telecom antennas and cabinets for transport, distribution and private connections of electricity and gas, including connection and switching cabinets and electricity and gas charging points; in the Wallex consolidation of the table many rows (headings B, C, E to J, L to P, T, U, V, X and Y) apply only where the works are not in such a zone","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout ou en partie dans une"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa élevé par ruissellement concentré identifié dans la"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"cartographie de l’aléa d’inondation adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"télécommunication, des bornes de rechargement en électricité et en gaz ;"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"zone soumise à un aléa élevé d’inondation."}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e4"]},"action":{"text":"Read 'zone subject to a high flood risk' and 'technical cabinet' in the nomenclature with these definitions.","evidenceIds":["e1","e4","e7"]},"conditions":[{"text":"High flood risk: the zone of acts and works lies wholly or partly in a high-risk zone for watercourse overflow or a high-risk concentrated-runoff axis identified in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code.","evidenceIds":["e1","e2","e3"]},{"text":"Technical cabinet: a cabinet near a telecommunication antenna or antenna site holding the technical elements it needs, and cabinets for the transport, distribution and private connection of electricity and gas holding the needed technical elements, including telecommunication cabinets and electricity and gas charging points.","evidenceIds":["e4","e5","e6","e7"]},{"text":"In the Wallex consolidation of the table, many rows carry the situation condition that the acts and works are not located in a zone subject to a high flood risk, so their exemption or limited-impact status does not hold inside such a zone; the condition appears in rows under headings B, C, E to J, L to P, T, U, V, X and Y.","evidenceIds":["e9","e10"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e8"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: the rows that carry the high-flood-risk situation condition were counted in the Wallex consolidation (a text search of the extracted table, between 55 and 60 occurrences at the second reading of 10 December 2026, not about 70 as first noted); the list of headings is a navigation aid and each row must be read in the original. The flood-risk map itself is outside this source.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: a Walloon site could carry an office-entered flag that the work zone is in a high flood-risk zone, taken from the official map; Flie does not look it up or decide permit consequences.","LR5 improvement 2026-12-24: split into lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff (definition 16°, high flood-risk zone, with the rows that carry it) and lk-63a7db1e-f6e3-462a-96eb-43baf5e67963 (definition 1°, technical cabinet). This record keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining two unrelated, independently amendable definitions of art. R.IV.1-1 (1° technical cabinet and 16° zone subject to a high flood risk, with the rows that carry the flood condition); a blind Opus initial review (claude-w25-rev-a, package lp-139a3a75f0c298d27ef33cf8) found it compound. Original meaning and history are kept unchanged.","successorIds":["lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","lk-63a7db1e-f6e3-462a-96eb-43baf5e67963"]}}
```

## lk-1e42c036-4160-4262-9141-4c927da01c22

- inputSha256: `0aee89737b3d8728a387d0dd7a43a8b6f299f2f62a73ca48862b0bd1137fc979`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-9becce572637a1801859e112 (context), ghent-infrastructure-works-regulation-2021/p-b229b762b6d4de838b74b80e (cited), ghent-infrastructure-works-regulation-2021/p-3b4196d25a73748592b0b1aa (cited), ghent-infrastructure-works-regulation-2021/p-39707b1995b4e6735a36c357 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (context), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e42c036-4160-4262-9141-4c927da01c22","kind":"obligation","title":"Ghent NINF regulation, arts. 9 and 28: the client of the works appoints a sufficiently qualified supervisor (toezichter) independent of the contractor, preferably from its own organisation, reachable by the City's contact person during office hours, with a number reachable at all times after hours for defects or accidents, and mastering Dutch orally and in writing; a change of supervisor is notified to the City in writing beforehand; client, its appointee, successor and contractor must all comply with the code; someone who speaks Dutch must always be present on site, and for category 1 works a works diary is always available on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"De opdrachtgever voert controle en toezicht uit op de werken bij middel van een toezichter"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"onafhankelijk van de aannemer, bij voorkeur een vertegenwoordiger van de eigen organisatie."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"Zowel de opdrachtgever van de werken zelf als zijn aangestelde, zijn opvolger en de uitvoerder van"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"de werken moeten de bepalingen van deze code naleven."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"uitvoering van de werken. Deze toezichter is steeds bereikbaar voor de contactpersoon van de Stad"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Gent tijdens de kantooruren. Na de kantooruren moet een nummer ter beschikking te zijn, waar"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"steeds iemand te bereiken is bij defect of ongeval. De opdrachtgever zorgt ervoor dat de toezichter"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"zowel mondeling als schriftelijk het Nederlands beheerst."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Als de opdrachtgever tijdens de uitvoering van het werk een andere toezichter aanstelt voor het"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"werk, dan meldt hij dit vooraf schriftelijk aan de contactpersoon van de Stad Gent."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Ook voor de uitvoering van werken van categorie 3 en dringende werken duidt de opdrachtgever een"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (opdrachtgever) of utility or infrastructure works in Ghent; the rules on a Dutch speaker on site and on the works diary are worded without naming who must ensure them.","evidenceIds":["e1","e3","e12"]},"action":{"text":"Supervise the works through an independent, reachable, Dutch-speaking supervisor and keep the site staffed and documented as required.","evidenceIds":["e1","e2","e5","e8"]},"conditions":[{"text":"The supervisor is independent of the contractor, preferably a representative of the client's own organisation; for category 3 and urgent works too the client appoints a sufficiently qualified supervisor and/or a responsible contact person for the City.","evidenceIds":["e1","e2","e11"]},{"text":"The supervisor is reachable for the City's contact person during office hours; after office hours a number is available where someone can always be reached in case of a defect or accident.","evidenceIds":["e5","e6","e7"]},{"text":"The supervisor masters Dutch orally and in writing.","evidenceIds":["e7","e8"]},{"text":"The client, its appointee, its successor and the contractor must all comply with the code.","evidenceIds":["e3","e4"]},{"text":"Someone who speaks Dutch is always present on site; for category 1 works a works diary is always available for inspection on site.","evidenceIds":["e12","e13"]}],"timing":[{"text":"A change of supervisor during the works is notified in writing to the City's contact person beforehand.","evidenceIds":["e9","e10"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e14"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Ghent site could show the supervisor's and after-hours contact entered by the office, and a site diary kept from existing time and work-order records; Flie records no language skills of workers and makes no staffing decision from this proposition.","LR5 improvement 2026-12-24: split into lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba (art. 9 supervisor and contact person), lk-710a62e7-dc10-4ad4-b237-b26956862549 (art. 9 compliance and its enforcement on the executor), lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e (art. 28 Dutch speaker on site) and lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40 (art. 28 works diary for category 1). This record keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the client's art. 9 supervisor duties, the art. 9 compliance duty and the separate art. 28 site rules (Dutch speaker on site; works diary for category 1 works), which have different actors and triggers; two blind Opus initial reviews (claude-w25-rev-a and -b, package lp-139a3a75f0c298d27ef33cf8) found it compound. Original meaning and history are kept unchanged.","successorIds":["lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba","lk-710a62e7-dc10-4ad4-b237-b26956862549","lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e","lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40"]}}
```

## lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d

- inputSha256: `f1cae0611c6a36d38800db7a3d66859b57ca20d2b95e5e9a816f7f935e18bfc9`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-28c65a554e44af7eabfbf693 (cited), ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (cited), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d","kind":"obligation","title":"Ghent NINF regulation, art. 38 (storage): the site zone may not be used to park passenger cars, and site vans or trucks may stand in it only if needed for the works and in line with the permit; materials, unregistered vehicles and equipment are stored on public domain only in the zones shown in the valid signalling plan, stacked in a safe place set in consultation with the City's contact person or the police, and secured and signalled as their permission requires; storage may start at the earliest five working days before the works and ends (including all waste, soil and residues) five working days after the repair; after one month of standstill storage is removed at once; non-reusable materials are removed at least twice a week and the public domain is free of them during weekends and holidays, more often where the City requires; non-compliant storage may be removed ex officio at the client's cost after a set term has passed, and at once in an acute safety problem","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De materialen worden op een veilige plaats gestapeld in afwachting van hergebruik of wegname."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Deze plaats wordt bepaald in overleg met de contactpersoon van de Stad Gent of de politie."},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"de politie of de contactpersoon van de Stad Gent verlengd worden. De stockage wordt beveiligd en"},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"gesignaleerd conform de toelating afgeleverd door de politie of de contactpersoon van de Stad Gent."},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"verwijderd van het openbaar domein, tenzij anders afgesproken en voor zover in overeenstemming"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"met de signalisatievergunning (indien van toepassing)."},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen."}],"actor":{"text":"The utility company or client of works in Ghent and its contractor.","evidenceIds":["e9","e1"]},"action":{"text":"Store materials and park site vehicles on the public domain only as permitted, and clear storage and waste within the set terms.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The site zone may not be used to park passenger cars; site vans or trucks may stand there only if needed for the works and in line with the permit.","evidenceIds":["e1","e8"]},{"text":"Materials, unregistered vehicles and equipment are stored on public domain only in the zones of the valid signalling plan.","evidenceIds":["e2","e3"]},{"text":"The materials are stacked in a safe place pending reuse or removal; that place is set in consultation with the City's contact person or the police.","evidenceIds":["e14","e15"]},{"text":"The storage is secured and signalled in line with the permission given by the police or the City's contact person.","evidenceIds":["e16","e17"]},{"text":"Non-reusable materials are removed at least twice a week unless agreed otherwise, and the public domain is free of them during weekends and holiday periods; the City may require more frequent or daily removal in some places or during events.","evidenceIds":["e9","e10","e11"]},{"text":"If storage does not meet the rules, the City may summon the client to remove it within a set term and, if it is not removed by then, have it removed ex officio and recover the costs (including administrative costs) from the client; in an acute safety problem the City may have the storage removed ex officio at once.","evidenceIds":["e12","e20","e21"]}],"timing":[{"text":"Storage starts at the earliest five working days before the works, unless agreed otherwise.","evidenceIds":["e4"]},{"text":"Storage, including all waste, soil and material residues, ends five working days after the repair; the police or City contact may extend this.","evidenceIds":["e5","e6"]},{"text":"After one month of standstill, storage is removed from the public domain at once, unless agreed otherwise and in so far as this is in line with the signalling permit (if applicable).","evidenceIds":["e7","e18","e19"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"quantities":[{"text":"Five working days before and after; at least twice a week; one month standstill.","evidenceIds":["e4","e6","e9","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Ghent site could show the office's storage window and a twice-weekly waste pick-up reminder; Flie tracks no vehicles or locations.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a), the safe stacking place set with the City's contact person or the police, the securing and signalling of the storage, the signalling-permit proviso to removal after a standstill and the immediate ex officio removal in an acute safety problem are added from art. 38. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2e5efb75-96bb-480c-8066-0756152ae4c4

- inputSha256: `fd8a8d954391090922cbb5632300c2a37733803be0c5f162276b719e5d3aaf1c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (cited), ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","kind":"deadline","title":"Ghent NINF regulation, arts. 37.2-37.4 (repair terms): the client starts the definitive repair of the public domain immediately and at the latest within five working days after the works in the trench or pit (extendable with thorough reasons, such as weather, after consultation); where provisional repair applies it is carried out by the utility company or client within five working days after the end of the trench work; after a City warning about poor repair, which also counts as formal notice, the improved repair is done within ten working days unless agreed otherwise, and the client reports when it is done; the client may request a deviation from that term with thorough reasons; where the City orders the definitive repair at the client's cost (in the cases listed in art. 37.4), it starts within ten working days after the trench works end, extendable with thorough reasons after consultation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"de opdrachtgever. Dit geldt tevens als formele ingebrekestelling."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever afwijking van deze termijn aanvragen."},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"sleuf/put gestart. Deze termijn kan mits grondige motivatie (o.a. weersomstandigheden, concreet"},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geplande heraanleg openbaar domein, …) en mits overleg worden verlengd."},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te"},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating"},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"• Bij werken van categorie 3 en bij dringende werken in de waarborgperiode (art. 44) van een werk"}],"actor":{"text":"The utility company or client of the works (and, for City-ordered repair, the City's contractor).","evidenceIds":["e1","e7"]},"action":{"text":"Carry out provisional, definitive and improved repairs within the set terms.","evidenceIds":["e1","e8","e6"]},"conditions":[{"text":"Provisional repair is always done by the utility company or client; for trench works of category 1 and 2 and specific works it is filled and compacted with sandy soil up to the top of the foundation.","evidenceIds":["e7","e9","e10"]},{"text":"A City warning about poor repair (with images) also counts as formal notice; the client reports when the improved repair is done.","evidenceIds":["e4","e5","e11"]},{"text":"The City may itself order the definitive repair and charge the costs to the client whose works make the repair necessary in the cases listed in art. 37.4: category 1, 2 and specific works in the 5-year blocking period; works in specific materials or pavings for which the City stated with reasons, in the general authorisation or in its answer to the request, that agreements on specialised repair must be made before the works; category 3 and urgent works in those two situations once GIPOD and the clients are ready for it; and category 3 and urgent works in the guarantee period (art. 44) of a work with a 5-year blocking period, if workable agreements can be made and the improved repair training for utility contractors proves not to work.","evidenceIds":["e18","e19","e20","e21","e22","e23"]}],"exceptions":[{"text":"The terms for starting the definitive repair by the client can be extended with thorough reasons (for example weather) and after consultation (art. 37.3).","evidenceIds":["e2","e3"]},{"text":"With thorough reasons (for example weather) the client may request a deviation from the ten-working-day term for the improved repair (art. 37.3).","evidenceIds":["e6","e14","e15"]},{"text":"The ten-working-day term for starting a definitive repair ordered by the City can be extended with thorough reasons (among others weather or a concretely planned redesign of the public domain) and after consultation (art. 37.4).","evidenceIds":["e12","e16","e17"]}],"timing":[{"text":"Definitive repair starts immediately and at the latest within five working days after the works in the trench or pit.","evidenceIds":["e1","e2"]},{"text":"Provisional repair at the end of the trench work within 5 working days, unless reasoned and in special circumstances.","evidenceIds":["e8"]},{"text":"Improved repair within ten working days after the City's warning, unless agreed otherwise.","evidenceIds":["e6"]},{"text":"Where the City orders definitive repair at the client's cost, it starts within ten working days after the trench works end.","evidenceIds":["e12"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"quantities":[{"text":"Five working days; ten working days.","evidenceIds":["e2","e8","e6","e12"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible due date for repair; dated photos already supported by work orders could document it.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and -b), the client's request for a deviation from the ten-working-day improved-repair term (art. 37.3), the extension of the ten-working-day start term for City-ordered repair (art. 37.4) and the art. 37.4 cases in which the City may order the repair are added. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197

- inputSha256: `5fdea04ef6c3bf8e3b3d4f74f99e94821e1c3114e78bfa5522cd026991f9b1ef`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-9bf0feb03a2be12bbf219053 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-3e9e2de9493bbbb6a50c8851 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-98a541db009ed06cb06cfe7a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-00a06159517ec6b08d0fb67b (context), gazette-2025-04-29-codt-r-iv-1-1/p-52aef291b22cc3abaa5801b3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-0e53278068c0a07add82da94 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-cedef6ce7cf5359ddbe84f52 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","kind":"amendment","title":"Walloon government decree of 10 April 2025 (Official Gazette 29 April 2025), arts. 1 and 7: art. R.IV.1-1 of the CoDT regulatory part, last amended by the decree of 25 April 2024, is replaced by a new nomenclature of acts, works and installations exempt from planning permit, of limited impact or not requiring an architect; the decree enters into force on 1 May 2025, except headings U1 (farm reception areas), V1 (mobile tourist shelters up to 50 m² in authorised campsites or caravan sites) and V2 (terraces in tourist campsites) of art. 1, which enter into force on 1 July 2025; each of the three rows is exempt only under its own conditions and outside a zone subject to a high flood risk; art. 4 gives a nomenclature that produces effects until 30 June 2025 (its table does not extract, content not read)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"Artikel 1. Artikel R.IV.1-1 van het Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel, laatstelijk"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"Art. 7. Dit besluit treedt in werking op 1 mei 2025."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Utiliser habituellement un terrain pour le"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"15°, b en vue de réaliser une « aire d’accueil à la"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b00f5507d8df4d335200e61","quote":"V Structure Le placement d’un ou plusieurs abris mobiles au"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"touristique et de a) l’abri mobile a une superficie maximale"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"loisirs de 50,00 m2 ;"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"La construction d’une terrasse avec ou sans"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Code wallon du Tourisme dans un camping"},{"id":"e15","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"soit conforme aux prescriptions décrétales et"},{"id":"e16","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"règlementaires du plan de secteur."},{"id":"e17","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e18","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e19","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b00f5507d8df4d335200e61","quote":"tourisme, aux conditions cumulatives suivantes :"},{"id":"e20","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"b) son placement ou sa construction ne"},{"id":"e21","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"nécessite pas de modification sensible du"},{"id":"e22","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"- dans un camping touristique ou dans"},{"id":"e23","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"- dans un terrain de caravanage"},{"id":"e24","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Communauté germanophone du 9"},{"id":"e25","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e26","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e27","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"l’article 249 AGW, alinéa 1er, 3° et alinéa 2 du"},{"id":"e28","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Implantation : au niveau du sol."},{"id":"e29","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Condition : la création ne requiert pas de"},{"id":"e30","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-96b304cae3af762884f18318","quote":"l’article R.IV.4-3."},{"id":"e31","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-0e53278068c0a07add82da94","quote":"Art. 4. Sans préjudice de l’article 1er, la nomenclature qui suit produit ses effets jusqu’au 30 juin 2025 :"}],"actor":{"text":"The Walloon government, amending the CoDT regulatory part.","evidenceIds":["e1","e5"]},"action":{"text":"Art. R.IV.1-1, as last amended by the decree of 25 April 2024, is replaced in full by the new text.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"In the Wallex consolidation of the table, heading U1 is habitually using land to place mobile installations (art. D.IV.4, para. 1, 15°, b) for a farm reception area ('aire d'accueil à la ferme') under art. 252/1.D of the Walloon Tourism Code, including installing or transforming the utility connections needed to service the land, provided that it conforms to the decree and regulatory prescriptions of the sector plan.","evidenceIds":["e8","e9","e15","e16"]},{"text":"Heading V1 is placing one or more mobile shelters (art. 1 D, 2° of the Walloon Tourism Code) under cumulative conditions: the shelter has an area of at most 50 m²; placing or building it needs no significant change of the soil relief; and it is located in a tourist campsite or farm campsite authorised under the Walloon Tourism Code, in a caravan site authorised under the decree of 4 March 1991 or in a campsite authorised under the decree of the German-speaking Community of 9 May 1994.","evidenceIds":["e10","e19","e11","e12","e20","e21","e22","e23","e24"]},{"text":"Heading V2 is building a terrace, with or without balustrades, that meets art. 249 AGW, para. 1, 3° and para. 2 of the Walloon Tourism Code in a tourist campsite, at ground level and without a significant change of the soil relief within the meaning of art. R.IV.4-3.","evidenceIds":["e13","e27","e14","e28","e29","e30"]},{"text":"Rows U1, V1 and V2 each carry the situation condition that the acts and works are not located in a zone subject to a high flood risk. In the rendered table the three rows are marked, under their conditions, as exempt from a planning permit and not requiring an architect.","evidenceIds":["e17","e18","e25","e26"]}],"timing":[{"text":"In force on 1 May 2025.","evidenceIds":["e3","e6"]},{"text":"Headings U1, V1 and V2 of the new nomenclature enter into force on 1 July 2025.","evidenceIds":["e4","e7"]},{"text":"Art. 4: without prejudice to art. 1, the nomenclature set out in art. 4 produces effects until 30 June 2025; its table does not extract as text from the archived Gazette copy, so its content is not stated here.","evidenceIds":["e31"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: what headings U1, V1 and V2 cover is now read from the Wallex consolidation (p-7239f1abcd0bd6ab4f3e6465, p-8b00f5507d8df4d335200e61, p-3e9e2de9493bbbb6a50c8851, p-98a541db009ed06cb06cfe7a). The column marks (exempt, limited impact, no architect) do not survive text extraction; that the three rows are marked exempt and without an architect is a reading of the rendered table, not a quotation. None of the three concerns ordinary building work. The row marks were rechecked on 24 December 2026 in a layout extraction of the archived Wallex PDF (marks in the 'exonérés du permis' and 'ne requièrent pas l'intervention obligatoire d'un architecte' columns for U1, V1 and V2). Art. 4 of the decree (p-0e53278068c0a07add82da94) is a transitional rule: without prejudice to art. 1, a nomenclature produces effects until 30 June 2025; its table does not extract from the archived Gazette copy and was not read. Arts. 2 and 3 replace cross-references to nomenclature headings in arts. R.IV.4-3 and R.IV.35-1 (p-e67da76f9a42bee3c95a10b1, p-52aef291b22cc3abaa5801b3), and arts. 5 and 6 repeal arts. 43 and 45, 2° of the decree of 25 April 2024 and amend its art. 152 (p-a8ab4775f2fee0128032e300, p-7941befad215c45d62493969); these consequential changes are not claims of this record. Other transitional rules for pending applications were not found in the passages read.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: a dated reference for any company-entered note on Walloon permit exemptions; works before 1 May 2025 fall under the earlier text, and from 1 May to 30 June 2025 the art. 4 nomenclature (not read) also produced effects.","Related: lk-e03f1d26-d2d1-4660-a107-abad6710afed (architect exemptions in arts. R.IV.1-1 and R.IV.1-2), which already cites art. 7 for its timing.","Related: lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (envelope, insulation and window rows A1, A3 and A7) and lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06 (road and network rows W1 to W4), new in the follow-up of 10 December 2026.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and -b), the conditions of rows U1 (sector-plan conformity), V1 (cumulative conditions, including the German-speaking Community campsites) and V2 (art. 249 AGW of the Tourism Code, ground level, no significant relief change) and their high-flood-risk situation condition are stated, and the art. 4 transitional nomenclature and the consequential changes of arts. 2, 3, 5 and 6 are recorded. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba

- inputSha256: `3d7cc73432d998959dd5f6d6a246712230039f4ac97f739cee9c8c2d5afececf`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-9becce572637a1801859e112 (context), ghent-infrastructure-works-regulation-2021/p-b229b762b6d4de838b74b80e (cited), ghent-infrastructure-works-regulation-2021/p-3b4196d25a73748592b0b1aa (cited), ghent-infrastructure-works-regulation-2021/p-39707b1995b4e6735a36c357 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba","kind":"obligation","title":"Ghent NINF regulation, art. 9: the client of the works supervises them through a sufficiently qualified supervisor (toezichter) independent of the contractor, preferably from its own organisation, reachable by the City's contact person during office hours, with a number where someone can always be reached after hours in case of a defect or accident, and mastering Dutch orally and in writing; several clients carrying out works in synergy (including connections) jointly appoint one contact person independent of the contractor; for category 3 and urgent works too the client appoints a sufficiently qualified supervisor and/or a responsible contact person for the City; a change of supervisor during the works is notified in writing to the City's contact person beforehand","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"Artikel 9. Toezichter en/of contactpersoon van de opdrachtgever"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"De opdrachtgever voert controle en toezicht uit op de werken bij middel van een toezichter"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"onafhankelijk van de aannemer, bij voorkeur een vertegenwoordiger van de eigen organisatie."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"De opdrachtgever duidt een toezichter aan, die voldoende gekwalificeerd is voor de opvolging en de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"uitvoering van de werken. Deze toezichter is steeds bereikbaar voor de contactpersoon van de Stad"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Gent tijdens de kantooruren. Na de kantooruren moet een nummer ter beschikking te zijn, waar"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"steeds iemand te bereiken is bij defect of ongeval. De opdrachtgever zorgt ervoor dat de toezichter"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"zowel mondeling als schriftelijk het Nederlands beheerst."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Als verscheidene opdrachtgevers werken in synergie (inclusief overkoppelingen) uitvoeren, dan"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"stellen zij samen één contactpersoon aan, onafhankelijk van de aannemer."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Ook voor de uitvoering van werken van categorie 3 en dringende werken duidt de opdrachtgever een"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"voldoende gekwalificeerde toezichter en/of een verantwoordelijke contactpersoon aan voor de Stad"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Als de opdrachtgever tijdens de uitvoering van het werk een andere toezichter aanstelt voor het"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"werk, dan meldt hij dit vooraf schriftelijk aan de contactpersoon van de Stad Gent."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (opdrachtgever) of utility or infrastructure works in Ghent; for works in synergy, the several clients jointly.","evidenceIds":["e2","e9"]},"action":{"text":"Supervise the works through a qualified, independent, reachable and Dutch-speaking supervisor appointed by the client.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The supervisor is sufficiently qualified for following up and carrying out the works, and independent of the contractor, preferably a representative of the client's own organisation.","evidenceIds":["e2","e3","e4","e5"]},{"text":"The supervisor is always reachable for the City's contact person during office hours; after office hours a number must be available where someone can always be reached in case of a defect or accident.","evidenceIds":["e5","e6","e7"]},{"text":"The client ensures that the supervisor masters Dutch orally and in writing.","evidenceIds":["e7","e8"]},{"text":"Where several clients carry out works in synergy (including connections), they jointly appoint one contact person, independent of the contractor.","evidenceIds":["e9","e10"]},{"text":"For category 3 and urgent works too, the client appoints a sufficiently qualified supervisor and/or a responsible contact person for the City.","evidenceIds":["e11","e12"]}],"timing":[{"text":"A change of supervisor during the works is notified in writing to the City's contact person beforehand.","evidenceIds":["e13","e14"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passages: p-b229b762b6d4de838b74b80e, p-3b4196d25a73748592b0b1aa.","Art. 9 also lets the City, where it finds a lack of supervision and control, contact the client and seek a solution in consensus, and sanction consequences of poor supervision under the code; these are not claims of this record. The general duty to comply with the code and the client's duty to make the contractor comply are in lk-710a62e7-dc10-4ad4-b237-b26956862549.","For Flie: a Ghent site could show the supervisor's and after-hours contact entered by the office; Flie records no language skills and makes no staffing decision from this proposition.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined art. 9 with the separate art. 28 site rules; this record states the art. 9 supervisor and contact-person duties and adds the joint contact person for synergy works. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 9 supervisor and contact-person duties of the client, including the joint contact person for synergy works and the change notice."}]}
```

## lk-63a7db1e-f6e3-462a-96eb-43baf5e67963

- inputSha256: `ed8731393b1556d14037f74dc2211682102f7c12cd89e6e04b075248b90dbcaf`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63a7db1e-f6e3-462a-96eb-43baf5e67963","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definition 1° for the nomenclature: a technical cabinet is a cabinet installed near a telecommunication antenna or antenna site holding the technical elements needed for it to work, such as power distribution, back-up batteries, transmission elements and cooling systems, including its support, and the cabinets for the transport, distribution and private connections of electricity and gas holding the technical elements those installations need, such as gas pressure-reduction or connection cabinets, low- and medium-voltage electricity connection or switching cabinets, telecommunication cabinets and electricity and gas charging points","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"Au sens de la présente nomenclature, on entend par :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"télécommunication, des bornes de rechargement en électricité et en gaz ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e2"]},"action":{"text":"Read 'technical cabinet' in the nomenclature with this definition.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Antenna cabinets: a cabinet installed near a telecommunication antenna or antenna site, holding the technical elements needed for the antenna or antenna site to work properly (such as power distribution, back-up batteries, transmission elements and cooling systems), including its support.","evidenceIds":["e2","e3","e4","e8"]},{"text":"Energy cabinets: cabinets for the transport, distribution and private connections of electricity and gas holding the technical elements needed for those installations to work properly, such as gas pressure-reduction or connection cabinets, low- and medium-voltage electricity connection or switching cabinets, telecommunication cabinets and electricity and gas charging points.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e9"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Split in LR5 from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1; passages: p-f96512b5e0e375bbdfa7fc53, p-10683a9cccc0438d9f27f8ff.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: none beyond a reference for office-entered notes on network or charging-point cabinets on Walloon sites; Flie does not decide permit consequences.","LR5 improvement 2026-12-24: split from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, which joined two unrelated, independently amendable definitions (1° technical cabinet, 16° high flood-risk zone), as a blind Opus initial review (claude-w25-rev-a) found; this record holds definition 1°. The flood-risk definition is in lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1","evidenceIds":["e2"],"note":"Atomic successor: definition 1° (technical cabinet)."}]}
```

## lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff

- inputSha256: `a3a514bee8db86556edb3666cb7a0779f61d097fb13c3e0b7564e562a44c3039`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9b0a102d692cf54184863bc5 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-ff2c376e8a080c62277ca7c2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definition 16° for the nomenclature: a zone subject to a high flood risk means that the zone of acts and works lies wholly or partly in a high-risk zone for watercourse overflow or on a high-risk concentrated-runoff axis identified in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code; in the Wallex consolidation of the table many rows (headings B, C, E to J, L to P, T, U, V, X and Y) apply only where the acts and works are not in such a zone","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"Au sens de la présente nomenclature, on entend par :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout ou en partie dans une"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa élevé par ruissellement concentré identifié dans la"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"cartographie de l’aléa d’inondation adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"zone soumise à un aléa élevé d’inondation."}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e2"]},"action":{"text":"Read 'zone subject to a high flood risk' in the nomenclature with this definition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"High flood risk: the zone of acts and works lies wholly or partly in a high-risk zone for watercourse overflow or a high-risk concentrated-runoff axis identified in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code.","evidenceIds":["e2","e3","e4"]},{"text":"In the Wallex consolidation of the table, many rows carry the situation condition that the acts and works are not located in a zone subject to a high flood risk, so their exemption or limited-impact status does not hold inside such a zone; the condition appears in rows under headings B, C, E to J, L to P, T, U, V, X and Y.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e5"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: the rows that carry the high-flood-risk situation condition were counted in the Wallex consolidation (a text search of the extracted table, between 55 and 60 occurrences at the second reading of 10 December 2026, not about 70 as first noted); the list of headings is a navigation aid and each row must be read in the original. The flood-risk map itself is outside this source.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Split in LR5 from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1; passages: p-9b0a102d692cf54184863bc5, p-7239f1abcd0bd6ab4f3e6465.","For Flie: a Walloon site could carry an office-entered flag that the work zone is in a high flood-risk zone, taken from the official map; Flie does not look it up or decide permit consequences.","LR5 improvement 2026-12-24: split from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, which joined two unrelated, independently amendable definitions (1° technical cabinet, 16° high flood-risk zone), as a blind Opus initial review (claude-w25-rev-a) found; this record keeps definition 16° with the rows that carry the flood-zone situation condition. The technical-cabinet definition is in lk-63a7db1e-f6e3-462a-96eb-43baf5e67963. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1","evidenceIds":["e2"],"note":"Atomic successor: definition 16° (zone subject to a high flood risk) and the rows that carry it as a situation condition."}]}
```

## lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e

- inputSha256: `aa9e1bf2608e1996b63fbb0d1348693629e2adb0a267ff30ddd9b4534e2f3a9f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e","kind":"obligation","title":"Ghent NINF regulation, art. 28: someone who speaks Dutch must always be present on the site of utility or infrastructure works in Ghent","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Artikel 28. Algemene bepalingen bij de uitvoering van de werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Not named in the text: The sentence names no actor; it stands in art. 28 (general provisions on the execution of the works) among execution rules, after a sentence addressed to the contractor ('De aannemer handelt volgens de gemaakte afspraken').","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ensure that someone who speaks Dutch is always present on site.","evidenceIds":["e3"]},"timing":[{"text":"Always ('steeds'); the text sets no other time limit.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passages: p-7ef260ef3c287ae5df51e714, p-6d7c6a72b01f5aaf54291b50.","Who must ensure the presence is not stated; the text does not say what level of Dutch suffices. The supervisor's own language requirement under art. 9 is in lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba.","For Flie: Flie records no language skills of workers and makes no staffing decision from this proposition.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined art. 9 with the art. 28 site rules; this record states the art. 28 rule on a Dutch speaker on site, with the actor left as unnamed in the text. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 28 rule that a Dutch speaker is always present on site."}]}
```

## lk-710a62e7-dc10-4ad4-b237-b26956862549

- inputSha256: `1a7ee044f57ad5b33ce476ce207e8e8a2356342ff6179b4e86a2608d64e045b3`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-9becce572637a1801859e112 (context), ghent-infrastructure-works-regulation-2021/p-b229b762b6d4de838b74b80e (cited), ghent-infrastructure-works-regulation-2021/p-3b4196d25a73748592b0b1aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-710a62e7-dc10-4ad4-b237-b26956862549","kind":"obligation","title":"Ghent NINF regulation, art. 9: the client of the works, its appointee, its successor and the executor of the works must all comply with the code; the client includes compliance with the code in the assignment of the executor of the works and checks and enforces that the executor complies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"Artikel 9. Toezichter en/of contactpersoon van de opdrachtgever"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"Zowel de opdrachtgever van de werken zelf als zijn aangestelde, zijn opvolger en de uitvoerder van"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"de werken moeten de bepalingen van deze code naleven."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"De opdrachtgever van de werken neemt de naleving van de code mee op in de opdracht van de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"uitvoerder van de werken; hij controleert en dwingt af dat die de code naleeft."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works, its appointee, its successor and the executor of the works; for the contractual duty, the client.","evidenceIds":["e2","e4"]},"action":{"text":"Comply with the code; the client includes compliance in the executor's assignment and checks and enforces it.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"All four (the client itself, its appointee, its successor and the executor of the works) must comply with the provisions of the code.","evidenceIds":["e2","e3"]},{"text":"The client includes compliance with the code in the assignment of the executor of the works, and checks and enforces that the executor complies with the code.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e6"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passage: p-b229b762b6d4de838b74b80e.","The Ghent interpretative note to art. 9 stresses that coordination and supervision remain the responsibility of clients and executors and that the City may take measures, such as refusing a permit, after repeated shortcomings; it is not a claim of this record.","For Flie: a subcontract or work-order template could carry an office-entered reference to the Ghent code; Flie does not decide whether the code applies or is complied with.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22 after two blind Opus initial reviews (claude-w25-rev-a and -b); this record states the art. 9 compliance duty and adds the client's duty to include compliance in the executor's assignment and to check and enforce it. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 9 duty of all parties to comply with the code and the client's duty to impose and enforce it on the executor."}]}
```

## lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40

- inputSha256: `a677021f35a5e84df0b0a6794c2bb78d647f8a73e43a08bf9da834775c5b52c2`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40","kind":"obligation","title":"Ghent NINF regulation, art. 28: for category 1 works a works diary (dagboek van de werken) is always available for inspection on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Artikel 28. Algemene bepalingen bij de uitvoering van de werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Not named in the text: The sentence names no actor; it stands in art. 28 (general provisions on the execution of the works) among execution rules, after a sentence addressed to the contractor ('De aannemer handelt volgens de gemaakte afspraken').","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a works diary available for inspection on site.","evidenceIds":["e3"]},"conditions":[{"text":"Only for category 1 works.","evidenceIds":["e3"]}],"timing":[{"text":"Always ('steeds'); the text sets no other time limit.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passages: p-7ef260ef3c287ae5df51e714, p-6d7c6a72b01f5aaf54291b50.","Who keeps the diary and what it must contain are not stated in this sentence; the definition of category 1 works elsewhere in the regulation was not analysed for this record.","For Flie: a site diary could be compiled from existing time and work-order records and shown on site; Flie does not decide the works category.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined art. 9 with the art. 28 site rules; this record states the art. 28 works-diary rule for category 1 works, with the actor left as unnamed in the text. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 28 works diary on site for category 1 works."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-4ea9edbadbadbd84d0be1c26 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
Artikel 4. Naleving van de code
Aanvullende bepaling Stad Gent
De Stad Gent behoudt zich het recht voor om op basis van haar bevoegdheden als lokaal bestuur en in het kader
van het Gentse minderhinder-beleid alle nuttige maatregelen nemen om de naleving van het NINF-reglement
te verzekeren. Zo kan naast de maatregelen en sancties die de Code voorziet bvb. ook beslist worden om, na
herhaalde vaststelling van inbreuken, geen vergunning te verlenen tot er voldoende garanties zijn dat werken
effectief volgens de reglementering uitgevoerd zullen worden.
Partijen streven er naar om geschillen over de correcte naleving van deze code zoveel als mogelijk in
der minne op te lossen, maar erkennen ook de noodzaak aan toezicht op de code en sanctionering
bij niet naleving van de code.
Deze code beschrijft proportionele procedures voor de handhaving en proportionele sancties bij de
bepalingen waarvoor een handhavingsmogelijkheid noodzakelijk is. (art. 5.2, 5.4, 18.1, 20, 21, 22,
26.4, 30, 34.3, 37, 39.2, 41, 48).
Geschillen over de naleving van deze code behoren tot de bevoegdheid van de rechtbank territoriaal
bevoegd voor de betrokken gemeente.
```

### ghent-infrastructure-works-regulation-2021 p-af2f6ba40463dfd35af265d6 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
Artikel 5. Sperperiode
De sperperiode is de periode na uitvoering van werken van categorie 1 waarin niemand nieuwe
werken mag uitvoeren.
5.1. Duur van de sperperiode
De sperperiode start (ook bij een gefaseerd werk) na voorlopige oplevering (inclusief alle
overkoppelingen en inclusief alle hiermee verband houdende werken) van dit werk of na PV van
ingebruikname van dit werk (het vroegste van beide). Als een sperperiode geldt, start ze automatisch.
De sperperiode geldt 2 jaar na een (synergie)werk aan nutsinfrastructuur waarbij slechts een deel
van de bovenbouw wordt opengebroken in functie van het werk aan de nutsinfrastructuur en waarbij
de bovenbouw enkel wordt hersteld in oorspronkelijke toestand (niet opgewaardeerd).
De sperperiode geldt 5 jaar na het werk:
a. bij een (her)inrichtingswerk van het openbaar domein.
Dit kan ook gaan over de (her)inrichting van een deel van het openbaar domein (bijvoorbeeld
nieuw voetpad) of van domein dat zal toegevoegd worden aan het openbaar domein
b. bij het opwaarderen van de bovenbouw boven een (synergie)werk aan nutsinfrastructuur (niet
louter hersteld in oorspronkelijke toestand) omdat de domeinbeheerder beslist mee te gaan in
coördinatie met werken van het nutsbedrijf (bijvoorbeeld opwaardering van een voetpad boven
een synergiewerk van nutsleidingen in dat voetpad).
Voorwaarde is dat de synergie-aanvraag opnieuw gelanceerd werd (art. 13.3).
5.2. Kenbaar maken van de sperperiode
```

### ghent-infrastructure-works-regulation-2021 p-1674e4b145961627904ea04d (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
1. Zolang sperperiodes niet kunnen ingegeven worden in GIPOD:
Reglement over infrastructuur- en nutswerken in Gent - pag 7 van 56
De Stad Gent houdt een digitale lijst bij van de sperperiodes van alle werken (eigen werken en werken
van andere opdrachtgevers). Deze lijsten bevatten minimaal de straten en huisnummers waar de
sperperiode geldt en het begin en het einde van de sperperiode.
De Stad Gent maakt deze lijst jaarlijks digitaal over aan de opdrachtgevers (zodra dit kan gebeurt dit
in GIPOD). De Stad Gent kan deze lijst ook tijdens het jaar actualiseren en een geactualiseerde lijst
doorsturen. De opdrachtgevers geven de volledige lijsten door aan hun uitvoerders.
2. Zodra sperperiodes kunnen ingegeven worden in GIPOD:
Elke opdrachtgever duidt voor de eigen werken het begin en het einde van sperperiode aan in GIPOD,
zodra het werk voorlopig is opgeleverd. Als dit niet correct gebeurt en na ingebrekestelling, dan kan
de Stad Gent dit ambtshalve ingeven en de kosten (incl. administratieve en personeelskosten)
doorrekenen. Zodra mogelijk worden sperperiodes in GIPOD automatisch gekoppeld aan een werk
bij ingave van de voorlopige oplevering van een werk (in tussentijd te koppelen aan de ingave van
het einde van een werk).
Zodra de nutsbedrijven en leidingenbeheerders klaar zijn om geplande werken categorie 3 vooraf in
te geven in GIPOD en zodra GIPOD klaar is om dit proces (informatie van geplande werken categorie
3 vergelijken met informatie van sperperiodes) uit te voeren, vermelden zij aan de Stad Gent bij de
melding van het werk categorie 3 (art. 24, laatste alinea) dat het werk in een sperperiode valt.
5.3. Uitzonderingen op de sperperiode
```

### ghent-infrastructure-works-regulation-2021 p-7c1a42bba8555b215941cff1 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
Aanvullende bepaling Stad Gent
Naast de uitzonderingen vermeld in de Code kan het college van burgemeester en schepenen van de Stad Gent
hoogst uitzonderlijk ook een afwijking op de sperperiode toestaan als de noodzaak hiertoe in relatie tot het
openbaar nut of algemeen belang afdoende gemotiveerd is.
Als een opdrachtgever een beroep doet of wil doen op een van onderstaande uitzonderingen, dan
moet hij dit werk melden of aanvragen bij de Stad Gent (art. 17-18).
1. Op het verbod om tijdens de sperperiode een werk uit te voeren, gelden volgende uitzonderingen
:
a) Dringende werken (art. 50.5);
b) Klantaansluitingen voor individuele woningen;
Zodra de nutsbedrijven klaar zijn om geplande werken categorie 3 vooraf in te geven en zodra
GIPOD klaar is om dit proces (informatie van geplande klantaansluitingen vergelijken met
informatie van sperperiodes) te ondersteunen, zullen enkel nog onvoorzienbare
klantaansluitingen (art. 53) voor individuele woningen tot de hier beschreven uitzondering
behoren.
c) Onvoorzienbare klantaansluitingen (art. 53) andere dan voor individuele woningen;
d) Uitbreidingswerken of verzwaringswerken ten gevolge van onvoorzienbare specifieke
(klant)aanvragen (art. 53).
2. Voor specifieke werken (art. 50.6) en voor boringen van categorie 1 of 2, beoordeelt de Stad Gent
werk per werk of het al dan niet mag uitgevoerd worden in de sperperiode.
```

### ghent-infrastructure-works-regulation-2021 p-65b3ff26a99451306139a728 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
3. Als de Stad Gent, bij een (her)inrichtingswerk van domein dat zal toegevoegd worden aan het
openbaar domein, in de gepaste vergunning geen verplichting opnam tot aanleg van de
nutsvoorzieningen van alle nutsbedrijven die actief zijn in de Stad Gent (die nutsbedrijven waaraan
de Stad Gent volgens art. 4.2.20. VCRO advies kan vragen) en als de opdrachtgever aantoont dat
Reglement over infrastructuur- en nutswerken in Gent - pag 8 van 56
het daardoor nodig is om het werk uit te voeren binnen de sperperiode, dan mag de Stad Gent op
de vraag* voor het werk geen negatief antwoord*** geven louter omwille van de sperperiode.
5.4. Overtreding van de sperperiode
Werken in de sperperiode zonder positief antwoord*** op de vraag* of zonder melding of onterecht
werken in de sperperiode (ondanks melding) worden gehandhaafd volgens art. 20.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-1e42c036-4160-4262-9141-4c927da01c22, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-2e5efb75-96bb-480c-8066-0756152ae4c4, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-710a62e7-dc10-4ad4-b237-b26956862549, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-1e42c036-4160-4262-9141-4c927da01c22, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-2e5efb75-96bb-480c-8066-0756152ae4c4, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-710a62e7-dc10-4ad4-b237-b26956862549, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-1e42c036-4160-4262-9141-4c927da01c22, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-2e5efb75-96bb-480c-8066-0756152ae4c4, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-710a62e7-dc10-4ad4-b237-b26956862549, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-de75be82bbcf7048db669568 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
Artikel 6. Installaties
Aanvullende bepaling Stad Gent
De gewenste locatie van de installatie(s) moet steeds duidelijk worden aangegeven in de vraag voor werken,
aangevuld met een technische fiche en schets met voor- en zijaanzichten. Indien dit niet het geval is, kan uit de
beslissing geen impliciete goedkeuring over dit punt afgeleid worden.
Nieuwe installaties (volledig nieuw) worden in overleg met de Stad Gent geïntegreerd in het ontwerp
en streefbeeld van het openbaar domein. De zichtbare installaties van nutsinfrastructuur worden in
overleg met de Stad Gent en de opdrachtgever zo onkruidvrij mogelijk aangelegd.
Voor volledige vervanging van installaties door installaties met beduidend grotere afmetingen, wordt
een vraag* voor het werk ingediend (art. 17-18) en wordt in overleg gegaan met de Stad Gent.
Om de toegankelijkheid van het openbaar domein te garanderen, voldoet de plaatsing van nieuwe
zichtbare installaties of volledige vervanging van zichtbare installaties aan het Vademecum
Voetgangersvoorzieningen (verwijzing in bijlage (art. 60)).
In ieder geval dienen de beheerders van deze zichtbare installaties deze in goede staat te houden vrij
van graffiti en affiches.
De naam of het kenteken van de huidige eigenaar is steeds aanwezig op de zichtbare infrastructuur
van het (nuts)bedrijf. Bij nieuwe zichtbare infrastructuur geldt dit onmiddellijk. De Stad Gent kan dit
ook vragen voor bestaande zichtbare infrastructuur.
Bij niet naleving na twee schriftelijke kennisgevingen aan de eigenaar van de zichtbare infrastructuur,
kan de Stad Gent ambtshalve herstellen, graffiti en affiches verwijderen en de naam of het kenteken
```

### gazette-2025-04-29-codt-r-iv-1-1 p-bb75009463a6ed7e01954542 (context by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
protégé, du point de vue thermique, de l’environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l’espace au sol à vocation d’agrément lié à une habitation situé soit à l’arrière, soit
à l’avant, soit sur le côté de celle-ci et constitué : a) soit, d’une cour qui est l’espace pourvu d’un revêtement en dur ou
en matériau discontinu ; b) soit, d’un jardin qui est l’espace végétalisé ; c) soit, d’une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes
de télécommunications ou d’installations de télédistribution, de fibre optique, de transport et de distribution
d’électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au
sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les
concentrateurs, l’éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de
stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes
électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l’égouttage
interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de
support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d’abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le
transport et la distribution d’eau potable, d’électricité ou de gaz naturel ou pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et qui, pris séparément
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9b0a102d692cf54184863bc5 (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
peuvent avoir des fonctions différentes mais qui, conjointement, contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le bâtiment principal et
qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et qui forme une unité
fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture.
»;
14° point d’accès sans fil à portée limitée : un équipement d’accès sans fil au réseau à faible puissance, de taille
réduite et de portée limitée, comprenant différents éléments tels qu’une unité de traitement du signal, une unité de
radiofréquence, un système d’antenne, des connections câblées et un boitier, et utilisant le spectre radioélectrique sous
licence ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence et en exemption de
licence, qui peut être utilisé comme une partie d’un réseau de communications électroniques public, qui peut être
équipé d’une ou plusieurs antennes à faible impact visuel, et qui permet l’accès sans fil des utilisateurs aux réseaux de
communications électroniques quelle que soit la topologie de réseau sous-jacente, qu’il s’agisse d’un réseau mobile ou
fixe ;
15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou
implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout ou en partie dans une
zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa élevé par ruissellement concentré identifié dans la
cartographie de l’aléa d’inondation adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code
de l’environnement ;
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ff2c376e8a080c62277ca7c2 (context by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non motorisé au sens du 2.15.2,
1°, et les cycles motorisés au sens de l’article 2.15.3 du Code de la route.
45482 MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD
0
61
7 #8
1!9
1
0(:+<)10+'.2$%&*2
1
1 1
/0*12$%+-3)412
:%+*1.';.*1+0*2
$%&'()*+,-.1
9
=>#=1
!
"#
1
5#"#
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### gazette-2025-04-29-codt-r-iv-1-1 p-db7958dccc94889f3bb6142e (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963)

```text
Artikel 1. Artikel R.IV.1-1 van het Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel, laatstelijk
gewijzigd bij het besluit van de Waalse Regering van 25 april 2024, wordt vervangen door wat volgt:
″Art. R.IV.1-1. Handelingen, werken en installaties vrijgesteld van de stedenbouwkundige vergunning, met een
beperkte impact of die de verplichte medewerking van een architect niet vereisen.
Volgende nomenclatuur bepaalt de handelingen, werken en installaties die:
1° vrijgesteld worden van een stedenbouwkundige vergunning;
2° een beperkte impact hebben in de zin van de artikelen D.IV.16 en D.IV.48;
3° niet de verplichte tussenkomst van een architect vereisen.
Van een stedenbouwkundige vergunning worden niet vrijgesteld, de handelingen en werken die betrekking
hebben op:
1° de wijziging van de bouwschil van een gebouw, van een bouwwerk of van een installatie, de uitbreiding,
vernietiging of sloop ervan en de bouw of herbouw van een veranda of van een bijgebouw en die zich bevinden in een
beschermingszone in de zin van artikel D.3, 45°, van het Waalse Ergoedwetboek;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45521
2° de wijziging van de bouwschil van een gebouw, van een bouwwerk of een van installatie, de uitbreiding,
vernietiging of sloop ervan en de bouw of herbouw van een veranda of van een bijgebouw van een goed opgenomen
met stippen in de gewestelijke inventaris van het erfgoed;
3° de wijziging, de vernietiging, de sloop of de verplaatsing van een onroerend goed dat tot het klein
volkspatrimonium behoort en dat in aanmerking komt of is gekomen voor de financiële tegemoetkoming van het
Gewest.″;
```

### gazette-2025-04-29-codt-r-iv-1-1 p-10683a9cccc0438d9f27f8ff (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963)

```text
Overeenkomstig het decreetgevend deel van het Wetboek doen de handelingen en werken met een beperkte
impact geen afbreuk aan:
1° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld in artikel D.IV.17 ;
2° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld
a) in artikel D.IV.16, eerste lid, 2°, indien de aanvraag een afwijking inhoudt;
b) in artikel D.IV.16, eerste de lid, 3°, wanneer de aanvraag één of meerdere afwijkingen inhoudt ten opzichte van
de bodembestemmingskaart of de gewestelijke handleiding voor stedenbouw″;
3° het facultatief voorafgaand advies van de gedelegeerde ambtenaar indien het gemeentecollege hierom vraagt.
De handelingen en werken die zijn vrijgesteld van vergunningen doen geen afbreuk aan de toepassing van het
decreet van 28 november 2013 betreffende de energieprestatie van gebouwen en zijn uitvoeringsbesluiten overeen-
komstig de bepalingen van dit decreet;
In de zin van deze nomenclatuur wordt verstaan onder :
1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor
telecommunicatieantennes en waarin de nodige technische elementen geplaatst zijn voor de goede werking van een
telecommunicatieantenne of een locatie voor telecommunicatieantennes, zoals elektriciteitsdistributie, noodbatterijen,
transmissie-elementen en koelsystemen, met inbegrip van het steunelement; kasten voor het transport, de distributie
en de particuliere aansluiting van elektriciteit en gas, waarin de technische elementen zijn ondergebracht die nodig zijn
voor de goede werking van deze installaties, zoals gasverbindingskasten, laag- en middenspanningskasten voor het
aansluiten of afsluiten van elektriciteit, telecommunicatiekasten, laad- en losstations voor elektriciteit en gas;
2° grondinneming : het oppervlak dat overeenkomt met de verticale projectie op de grond, berekend van de
```

### gazette-2025-04-29-codt-r-iv-1-1 p-6f266f555cdf152b9d260ab3 (context by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963)

```text
buitenkant van de muren, installatie of constructie, met uitzondering van het traditionele uitspringend deel of de
architectonische elementen zoals erkers, onbedekte overhangende balkons en dakoverstekken;
3° bouwschil : geheel van muren van het beschermde volume, gevormd door alle ruimten van een gebouw dat
thermisch beschermd wordt van de buitenomgeving (lucht of water), van de bodem en alle omgevende ruimtes;″
4° binnenplaats en tuin: de bij een woning behorende grondoppervlakte voor belevingsdoeleinden, gelegen hetzij
aan de achterzijde, hetzij aan de voorzijde of aan de zijkant van de woning en bestaande uit: a) een binnenplaats, zijnde
de ruimte voorzien van een verhard oppervlak of discontinu materiaal; b) een tuin, zijnde de begroeide ruimte; c) een
combinatie van deze twee elementen;
5° technische installatie bedoeld in punt Y : de technische uitrustingen, geplaatst in de nabijheid van de
telecommunicatieantennes of kabeltelevisie-, glasvezel-, elektriciteits- en gastransmissie- en -distributie-installaties en
die nodig zijn voor de goede werking en de veiligheid van de locatie, zoals aan de grond vastgemaakte kabels, de
kabelgoten die bovenop aan de grond vastgemaakte kabels gevestigd zijn, de roostervloerplaten, de behuizing voor
radiomodules op afstand, de verlichting, de verwijderbare veiligheidshandleiders, de bliksemafleidsystemen of de
stabilisatieplaten voor masten, meet-, elektrische beveiligings- en nulpunttransformatoren, batterijen, generatoren,
geluidsschermen rond transformatoren, ondergrondse kuipen, tanks en vaten, interne drainage;
6° pergola: de kleine tuinstructuur bestaande uit dakvormige balken, ondersteund door kolommen, die
klimplanten ondersteunen;
7° eigendom: een in feite en in rechte homogeen onroerend geheel;
8° bijenkorf: structuur waarin een bijenvolk ondergebracht is ;
9° bijenkast: een gebouw, opgetrokken om bijenkorven in onder te brengen ;
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-af2e06d7753d513165101bb0 (context by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
d’une construction ou d’une installation dûment
autorisée.
Pour la mise en œuvre d’un programme
d’action sur les rivières par une approche
intégrée et sectorisée visé à l’article D. 33/3 du
Livre II du Code de l’environnement,
constituant le Code de l’eau, qui concerne :
3 x x
a) les travaux de remblais ou de déblais
n’excédant pas 50 centimètres ;
b) le dépôt et l’étalement des produits
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7239f1abcd0bd6ab4f3e6465 (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
provenant des travaux de curage d’un
cours d’eau.
U Utilisation d’un Utiliser habituellement un terrain pour le
terrain pour placement d’une ou plusieurs installations
dépôts et mobiles au sens de l’article D.IV.4, alinéa 1er,
installations 15°, b en vue de réaliser une « aire d’accueil à la
mobiles ferme » au sens de l’article 252/1.D du Code
wallon du Tourisme, en ce compris l’installation
ou la transformation des impétrants nécessaires
1 x x
à la viabilisation du terrain, pour autant qu’elle
soit conforme aux prescriptions décrétales et
règlementaires du plan de secteur.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Utiliser habituellement un terrain pour :
a) le dépôt d’un ou plusieurs véhicules
usagés, de mitrailles, de matériaux ou de
déchets ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8b00f5507d8df4d335200e61 (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
le placement d’une ou plusieurs installations
mobiles, telles que roulottes, caravanes,
2 véhicules désaffectés et tentes, à l’exception x x
des installations mobiles autorisées par une
autorisation visée par le Code wallon du
tourisme, le décret du 4 mars 1991 relatif aux
conditions d’exploitation des terrains de
caravanage ou le décret de la Communauté
germanophone du 9 mai 1994.
V Structure Le placement d’un ou plusieurs abris mobiles au
destinée à 1 sens de l’article 1er D, 2° du Code wallon du x x
l’hébergement tourisme, aux conditions cumulatives suivantes :
91
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
```

### ghent-infrastructure-works-regulation-2021 p-9becce572637a1801859e112 (context by lk-1e42c036-4160-4262-9141-4c927da01c22, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-710a62e7-dc10-4ad4-b237-b26956862549)

```text
de contactgegevens van een of meerdere contactpersonen, ten laatste voor de start van de werken.
Als de Stad Gent tijdens de uitvoering van het werk een andere contactpersoon aanduidt, dan meldt
ze dit schriftelijk aan het nutsbedrijf/de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-b229b762b6d4de838b74b80e (cited by lk-1e42c036-4160-4262-9141-4c927da01c22, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-710a62e7-dc10-4ad4-b237-b26956862549)

```text
Artikel 9. Toezichter en/of contactpersoon van de opdrachtgever
Interpretatieve nota Stad Gent
De Stad Gent benadrukt dat de coördinatie van en het toezicht op de werken, conform de reglementering en het
Gentse minderhinder-beleid, onder de verantwoordelijkheid van de opdrachtgevers en de uitvoerders valt. Het
toezicht dat de Stad Gent zelf bij aanvang, tijdens en/of op het einde van werken organiseert, ontslaat hen op
geen enkele manier van deze eigen verantwoordelijkheid.
Bij herhaalde vaststelling van tekortkomingen op dit vlak en wanneer er na overleg geen of onvoldoende
verbetering is, kan de Stad Gent binnen haar bevoegdheden – naast de sancties die de Code voorziet – alle
nuttige maatregelen nemen om de adequate naleving te verzekeren. Zo kan bvb. ook beslist worden om geen
vergunning te verlenen tot er voldoende garanties zijn dat werken effectief volgens de reglementering
uitgevoerd zullen worden.
De coördinatie van de werken zelf en het toezicht op de werken is de taak van de opdrachtgevers van
de werken.
Zowel de opdrachtgever van de werken zelf als zijn aangestelde, zijn opvolger en de uitvoerder van
de werken moeten de bepalingen van deze code naleven.
De opdrachtgever van de werken neemt de naleving van de code mee op in de opdracht van de
uitvoerder van de werken; hij controleert en dwingt af dat die de code naleeft.
De opdrachtgever voert controle en toezicht uit op de werken bij middel van een toezichter
onafhankelijk van de aannemer, bij voorkeur een vertegenwoordiger van de eigen organisatie.
De opdrachtgever duidt een toezichter aan, die voldoende gekwalificeerd is voor de opvolging en de
```

### ghent-infrastructure-works-regulation-2021 p-3b4196d25a73748592b0b1aa (cited by lk-1e42c036-4160-4262-9141-4c927da01c22, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-710a62e7-dc10-4ad4-b237-b26956862549)

```text
uitvoering van de werken. Deze toezichter is steeds bereikbaar voor de contactpersoon van de Stad
Gent tijdens de kantooruren. Na de kantooruren moet een nummer ter beschikking te zijn, waar
Reglement over infrastructuur- en nutswerken in Gent - pag 10 van 56
steeds iemand te bereiken is bij defect of ongeval. De opdrachtgever zorgt ervoor dat de toezichter
zowel mondeling als schriftelijk het Nederlands beheerst.
Als verscheidene opdrachtgevers werken in synergie (inclusief overkoppelingen) uitvoeren, dan
stellen zij samen één contactpersoon aan, onafhankelijk van de aannemer.
Ook voor de uitvoering van werken van categorie 3 en dringende werken duidt de opdrachtgever een
voldoende gekwalificeerde toezichter en/of een verantwoordelijke contactpersoon aan voor de Stad
Gent.
Als de opdrachtgever tijdens de uitvoering van het werk een andere toezichter aanstelt voor het
werk, dan meldt hij dit vooraf schriftelijk aan de contactpersoon van de Stad Gent.
Als de Stad Gent een tekort aan toezicht en controle vaststelt, dan contacteert zij de opdrachtgever
en wordt hiervoor in consensus met de opdrachtgever een oplossing gezocht. Meetbare doelen en
vaste evaluatiemomenten in lijn met de afspraken in de code kunnen hiervoor afgesproken worden.
Mogelijke gevolgen van slecht toezicht die zich voordoen (bijvoorbeeld slecht herstel, gebrek aan
opvolging, melding, …) kan de Stad Gent sanctioneren volgens de bepalingen in deze code.
Afdeling 2. Planning, coördinatie en studie van de werken
Interpretatieve nota Stad Gent
De Stad Gent vraagt reeds in de fase van coördinatie en studie van een werk bijzondere aandacht voor
```

### ghent-infrastructure-works-regulation-2021 p-39707b1995b4e6735a36c357 (context by lk-1e42c036-4160-4262-9141-4c927da01c22, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba)

```text
minderhinder-maatregelen en communicatie. Synergiën tussen werken worden maximaal aangemoedigd.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-1e42c036-4160-4262-9141-4c927da01c22, lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-1e42c036-4160-4262-9141-4c927da01c22, lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-1e42c036-4160-4262-9141-4c927da01c22, lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-6a5946ba62e3cd1bf8af7a09 (context by lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-2e5efb75-96bb-480c-8066-0756152ae4c4)

```text
herstel. De kosten zijn inclusief administratieve en personeelskosten.
De Stad Gent kan ambtshalve herstel starten op de eerstvolgende werkdag na het verwittigen van de
opdrachtgever die verantwoordelijk is voor het slechte herstel. Als herstel nodig is omwille van acute
veiligheidsredenen, dan kan dit onmiddellijk.
De Stad Gent stuurt bewijsmateriaal (beeldmateriaal) naar de opdrachtgever van het slecht herstelde
werk.
De Stad Gent factureert de kosten (inclusief administratieve en personeelskosten) door aan de
opdrachtgever verantwoordelijk voor het slecht herstelde werk of de aannemer die herstelt richt de
factuur rechtstreeks aan die opdrachtgever.
Buiten de sperperiode van werken geeft de Stad Gent de opdrachtgever die verantwoordelijk is voor
slecht herstel steeds de kans om verbeterd herstel af te dwingen bij haar uitvoerder zoals beschreven
in art. 37.3.
Reglement over infrastructuur- en nutswerken in Gent - pag 37 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28c65a554e44af7eabfbf693 (cited by lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d)

```text
Artikel 38. Stockage
Interpretatieve nota Stad Gent
De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens
(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de
uitvoering van de werken en voor zover dit conform is met de verleende vergunning. Zoniet moet er reglementair
geparkeerd worden op een andere plaats.
Stockage wordt ten laatste vijf werkdagen na het uitvoeren van het herstel van de werken beëindigd.
Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d.
mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het
geldige signalisatieplan.
De materialen worden op een veilige plaats gestapeld in afwachting van hergebruik of wegname.
Deze plaats wordt bepaald in overleg met de contactpersoon van de Stad Gent of de politie.
De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders
afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd
vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van
de politie of de contactpersoon van de Stad Gent verlengd worden. De stockage wordt beveiligd en
gesignaleerd conform de toelating afgeleverd door de politie of de contactpersoon van de Stad Gent.
Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk
verwijderd van het openbaar domein, tenzij anders afgesproken en voor zover in overeenstemming
met de signalisatievergunning (indien van toepassing).
```

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (cited by lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d)

```text
Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare
materialen van het openbaar domein, tenzij andersluidende afspraken werden gemaakt op het
voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes
vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld
in het centrum, of bij bepaalde gebeurtenissen of manifestaties, zoals bijvoorbeeld een markt of een
optreden, kan de Stad Gent verplichten dat de niet-herbruikbare materialen afkomstig van de
opbraak met een hogere frequentie, of zelfs dagelijks van het openbaar domein wordt verwijderd.
Bij vaststelling van stockage die niet voldoet aan de regels kan de Stad Gent de opdrachtgever
aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de
opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen
en de kosten (inclusief administratieve kosten) verhalen op de opdrachtgever. In het geval van een
acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (inclusief datum)
als bewijs.
```

### ghent-infrastructure-works-regulation-2021 p-b8cc7d3dc0d64284db57099c (context by lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d)

```text
Artikel 39. Schade
39.1. Preventie van schade
Interpretatieve nota Stad Gent
De regels van de kunst omvatten een te volgen werkwijze volgens Europese of Belgische wetgeving,
reglementering en normen, technische specificaties, technische voorlichtingen, referentiebestekken en/of
ambachtelijke gewoonten. Aannemers moeten zich regelmatig informeren omtrent de evolutie van de regels
van de kunst en de concrete verwoording ervan in referentiedocumenten.
Reglement over infrastructuur- en nutswerken in Gent - pag 38 van 56
De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht
besteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,
verkeerslussen, …
Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,
tenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de
opdrachtgever toestemming geeft voor uitzondering. Bij huisaansluitingen wordt er gewerkt volgens
de regels van de kunst.
In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van
minimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht.
39.2. Schade aan en in het openbaar domein
Alle schade aan het openbaar domein en aan gemeentelijke installaties, groenvoorzieningen,
meubilair, ondergrondse infrastructuur, … in het openbaar domein die wordt veroorzaakt door de
```

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-2e5efb75-96bb-480c-8066-0756152ae4c4)

```text
opdrachtgever is tevens verantwoordelijk voor het resultaat van het herstel naast de sleuf (30 cm
links van de sleuf en 30 cm rechts van de sleuf). Bij monoliete verhardingen gebeurt de herstelling
zoals bepaald in het SB 250.
Als de Stad Gent een werk toelaat in de sperperiode van 5 jaar, dan kan ze bijkomende voorwaarden
opleggen over het herstel om te vermijden dat het herstel in de bovenbouw zichtbaar is. De Stad
Gent schrijft deze voorwaarde in, in haar antwoord*** op de vraag* voor het werk.
Reglement over infrastructuur- en nutswerken in Gent - pag 35 van 56
Herstel van werken categorie 3, in opdracht van het nutsbedrijf of derde opdrachtgever (andere dan
de Stad Gent), mag alleen nog uitgevoerd worden door personen met een geldig certificaat van de
opleiding ‘herstel standaardbestrating puntwerken’.
37.2. Voorlopige herstelling
De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet
onmiddellijk (binnen de vijf werkdagen) definitief kan herstellen of als het definitief herstel wordt
uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals
bepaald in art. 34.1 inzake minder hinder en toegankelijkheid of indien gevraagd door specifieke
omstandigheden.
De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever.
Als voorlopig herstel van toepassing is aan het einde van het werk in de sleuf/put, dan wordt het
voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij
gemotiveerd en mits bijzondere omstandigheden).
```

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (cited by lk-2e5efb75-96bb-480c-8066-0756152ae4c4)

```text
De Stad Gent kan voorwaarden stellen over de termijn tussen voorlopig herstel en definitief herstel.
Voor zover de Stad Gent geen opdrachtgever is van het definitief herstel. De periode tussen voorlopig
herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is
bepaald in art. 37.4.
Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en
verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant
tot de bovenkant van de fundering. Daarop komen kleinschalige materialen/magere beton/asfalt op
hetzelfde niveau van de bestrating. In verband met de uitvoeringsmethoden van voorlopig herstel
kan de Stad Gent steeds specifieke afspraken maken met de opdrachtgever.
37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel
Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein
onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen
kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden
verlengd.
De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te
verbeteren of te herdoen
Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan
de opdrachtgever. Dit geldt tevens als formele ingebrekestelling.
Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij
anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de
```

### ghent-infrastructure-works-regulation-2021 p-7838b0f4d7fb1ee176e188a5 (cited by lk-2e5efb75-96bb-480c-8066-0756152ae4c4)

```text
opdrachtgever afwijking van deze termijn aanvragen.
Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de
opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt
er ter plaatse gegaan.
Als het ‘verbeterd’ herstel door de opdrachtgever opnieuw slecht is uitgevoerd of als het
nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan
kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure
zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen
ten laste van de opdrachtgever zoals beschreven in art. 37.5.
Reglement over infrastructuur- en nutswerken in Gent - pag 36 van 56
37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever
Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan
de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te
rekenen aan die opdrachtgever in onderstaande gevallen:
• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar
• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating
voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand
aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel
• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra
sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven
```

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (context by lk-2e5efb75-96bb-480c-8066-0756152ae4c4)

```text
Artikel 37. Opbraak en herstel
Aanvullende bepaling Stad Gent
Wegmarkeringen moeten steeds hersteld worden in hun oorspronkelijke staat en kleur, tenzij anders bepaald
door de Stad Gent.
37.1. Algemeen
De werken worden uitgevoerd overeenkomstig het SB 250.
Het (nuts)bedrijf / de opdrachtgever herstelt de werkzone volgens de regels van de kunst en met
oorspronkelijke materialen. Alleen onbeschadigde materialen mogen hergebruikt worden.
Verhardingen in herbruikbare materialen ( tegels, straatstenen, ...) alsook aanhorigheden van de
wegen (boordstenen, rioolkolken, deksels, straatgoten, trottoirbanden...) worden zeer omzichtig
opgebroken, gereinigd en gesorteerd.
Als de sleuf zich juist naast de boordsteen bevindt en de boordsteen komt vrij te staan, dan kan de
Stad Gent verplichten dat het (nuts)bedrijf / de opdrachtgever deze opnieuw plaatst waarbij de
straatgoten en trottoirbanden voor het herplaatsen volledig gezuiverd worden.
Verhardingen in beton en bitumineuze verhardingen worden steeds over de volledige dikte ingezaagd
alvorens te worden opgebroken. Bitumineuze verhardingen mogen niet hergebruikt worden, ook niet
voor tijdelijk herstel. Het herplaatsen van uitgesneden asfaltplakken of gebruik van koud asfalt is niet
toegestaan.
Bij plaatsing van een leiding in het fiets- en/of voetpad (met uitzondering van monoliete
verhardingen) gebeurt de herstelling over een breedte gelijk aan de sleufbreedte. Het nutsbedrijf /
```

### ghent-infrastructure-works-regulation-2021 p-71ba7e7ffb082b70e2ef16be (cited by lk-2e5efb75-96bb-480c-8066-0756152ae4c4)

```text
worden, zodra de opdrachtgevers klaar zijn om alle geplande werken van categorie 3 en dringende
werken (indien deze dringende werken in de toekomst zouden ingegeven worden in GIPOD) in te
geven en zodra GIPOD beide informatiestromen kan combineren.
• Bij werken van categorie 3 en bij dringende werken in de waarborgperiode (art. 44) van een werk
met een sperperiode van 5 jaar, indien hiervoor werkbare afspraken kunnen gemaakt worden
tussen de Stad Gent en de opdrachtgever en indien de verbeterde opleiding tot herstel voor
nutsaannemers niet blijkt te werken.
De Stad Gent kan hiervoor een algemeen geldende afspraak maken met opdrachtgevers of kan hierin
per werk of per fase van een werk een afspraak maken.
Ten laatste voor de start van de werken, verzendt het (nuts)bedrijf/ de opdrachtgever een digitale
bevestiging van de opdracht aan de Stad Gent of aan de aannemer van de Stad Gent. In dit laatste
geval wordt tegelijkertijd een kopie digitaal overgemaakt aan de Stad Gent.
De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de
sleuf/put gestart. Deze termijn kan mits grondige motivatie (o.a. weersomstandigheden, concreet
geplande heraanleg openbaar domein, …) en mits overleg worden verlengd.
Alleen werkelijk geleverde herstelprestaties worden doorgerekend. Het herstel moet gebeuren tegen
marktconforme prijzen.
37.5. Ambtshalve definitief herstel door de Stad Gent
De Stad Gent kan elk werk dat is uitgevoerd in de sperperiode en dat slecht hersteld is onmiddellijk
ambtshalve laten herstellen op kosten van de opdrachtgever verantwoordelijk voor het slechte
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9bf0feb03a2be12bbf219053 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
§ 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Gelet op Verordening (EU) 2022/2577 van de Raad van 22 december 2022 tot vaststelling van een kader om de inzet
van hernieuwbare energie te versnellen;
Gelet op de Richlijn (EU) 2023/2413 van het Europees Parlement en de Raad van 18 oktober 2033 tot wijziging van
Richtlijn (EU) 2018/2001, Verordening (EU) 2018/1999 en Richtlijn 98/70/EG wat de bevordering van energie uit
hernieuwbare bronnen betreft, en tot intrekking van Richtlijn (EU) 2015/652 van de Raad;
Gelet op het decreet van 29 april 2024 betreffende het versneld uitrollen van hernieuwbare energiebronnen;
Gelet op het besluit van de Waalse Regering van 15 februari 2024 ter vervanging van het reglementair gedeelte van
het Waalse Erfgoedwetboek en houdende diverse bepalingen;
Gelet op het besluit van de Waalse Regering van 23 juli 2024 tot uitstel van de inwerkingtreding van de artikelen 43
en 45, 2°, alsook van bepaalde bijlagen bij het besluit van de Waalse Regering van 25 april 2024 tot wijziging van het
Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel en tot opheffing van diverse bepalingen ter zake
Gelet op het advies van de Overkoepelende Groep Overstromingen, uitgebracht op 28 november 2024;
Op de voordracht van de Minister van Ruimtelijk Beleid;
Na beraadslaging,
Besluit:
```

### gazette-2025-04-29-codt-r-iv-1-1 p-c2298017ea6abf5f29bb7946 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
Art. 6. In artikel 152 van hetzelfde besluit van 25 april 2024, zoals gewijzigd bij het besluit van de Waalse Regering
van 23 juli 2024, worden de volgende wijzigingen aangebracht:
1° in het tweede lid, worden de woorden ″43, 1° tot 26°, a), 45, 2°″ opgeheven;
2° in het tweede lid, wordt de zin ″Het laatste lid van artikel 43, waarbij een rubriek ″Z/1″, ″Handelszaken″ wordt
ingevoegd, treedt in werking op 1 augustus 2024.″ opgeheven.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-e0ab354a5fdcc528aa76cd8e (cited by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
Art. 7. Dit besluit treedt in werking op 1 mei 2025.
In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-aab43ae710ad9822d18b9a88 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
Art. 8. De Minister van Ruimtelijke Ordening is belast met de uitvoering van dit besluit.
Namen, 10 april 2025.
Voor de Regering:
De Minister-President en Minister van Begroting, Financiën, Onderzoek en Dierenwelzijn,
A. DOLIMONT
De Minister van Ruimtelijk Beleid, Infrastructuren, Mobiliteit en Plaatselijke Besturen,
F. DESQUESNES
AUTRES ARRETES — ANDERE BESLUITEN
SERVICE PUBLIC FEDERAL MOBILITE ET TRANSPORTS FEDERALE OVERHEIDSDIENST MOBILITEIT EN VERVOER
[C − 2025/003011] [C − 2025/003011]
8 AVRIL 2025. — Arrêté ministériel relatif à l’agrément d’un centre 8 APRIL 2025. — Ministerieel besluit betreffende de erkenning
d’examens pratiques dans le cadre de la navigation de plaisance van een praktijktestcentrum in het kader van de pleziervaart
La Ministre de la mer du Nord et Le Ministre de la Mobilite, De Minister van Noordzee en de Minister van Mobiliteit,
Vu le Code belge de la Navigation, l’article 5.2.2.6 ; Gelet op het Belgisch Scheepvaartwetboek, artikel 5.2.2.6;
Vu l’arrêté royal du 28 juin 2019 relatif à la navigation de plaisance, Gelet op het koninklijk besluit van 28 juni 2019 betreffende de
l’article 4.17 ; pleziervaart, artikel 4.17;
Considérant que le demandeur remplit toutes les conditions prévues Overwegende dat de aanvrager voldoet aan alle voorwaarden
aux articles 4.17 à 4.19 de l’arrêté royal du 28 juin 2019 relatif à la bepaald in de artikelen 4.17 tot en met 4.19 van het koninklijk besluit
navigation de plaisance, van 28 juni 2019 betreffende de pleziervaart,
Arrêtent : Besluiten:
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-3e9e2de9493bbbb6a50c8851 (cited by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
touristique et de a) l’abri mobile a une superficie maximale
loisirs de 50,00 m2 ;
b) son placement ou sa construction ne
nécessite pas de modification sensible du
relief du sol ;
c) il est situé :
- dans un camping touristique ou dans
un camping à la ferme autorisé en
vertu du Code wallon du Tourisme ;
- dans un terrain de caravanage
autorisé en vertu du décret du 4
mars 1991 relatif aux conditions
d’exploitation des terrains de
caravanage ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-98a541db009ed06cb06cfe7a (cited by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
- dans un camping autorisé en vertu
du décret du Conseil de la
Communauté germanophone du 9
mai 1994 sur le camping et les
terrains de camping.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
La construction d’une terrasse avec ou sans
balustrades qui respecte les conditions de
l’article 249 AGW, alinéa 1er, 3° et alinéa 2 du
Code wallon du Tourisme dans un camping
touristique.
Situation :
2 x x
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Implantation : au niveau du sol.
Condition : la création ne requiert pas de
modification sensible du relief du sol au sens de
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-96b304cae3af762884f18318 (cited by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
l’article R.IV.4-3.
La construction de cabanes en bois ou le
3 placement de tentes, tipis, yourtes et bulles en x x
zone forestière.
L’enlèvement ou la démolition des
hébergements touristiques ou de loisirs, de
4 terrasses visés aux points 1 à 3 pour autant que x x
les déchets provenant de la démolition ou de
l’enlèvement soient évacués.
92
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-00a06159517ec6b08d0fb67b (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
Actes / travaux /
Descriptions/caractéristiques
installations
Actes et travaux Pour autant qu'il n'y ait pas d'élargissement de
sur le domaine l'assiette des voiries, le renouvellement des
public de la fondations et du revêtement des voiries,
voirie, des voies bermes, bordures, trottoirs, îlots et places
ferrées et des 1 publiques, à l'exception des changements de x x
cours d’eau revêtements constitués de pierres naturelles et,
pour les places publiques, pour autant que les
actes et travaux n’augmentent pas la superficie
des revêtements en matériau imperméable.
La pose, le renouvellement, le déplacement ou
l'enlèvement des éléments accessoires tels que
2 les radars, parapets, les glissières et bordures de x x
sécurité, à l'exception des murs de soutènement
et des écrans anti-bruits.
L'installation, le déplacement, la transformation
ou l'extension des réseaux de fluides, d’une
pression inférieure ou égale à 20 bars pour le
```

### gazette-2025-04-29-codt-r-iv-1-1 p-52aef291b22cc3abaa5801b3 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
Art. 3. Dans l’article R.IV.35-1 du même Code, les mots :
- « A4 » sont remplacés à chaque fois par les mots « A6 » ;
- « A5 » sont remplacés à chaque fois par les mots « A3 » ;
- « A9 » sont remplacés à chaque fois par les mots « A10 » ;
- « A11 » sont remplacés à chaque fois par les mots « A12 » ;
- « F2 » sont remplacés à chaque fois par les mots « F3 » ;
- « J6 » sont remplacés à chaque fois par les mots « J8 » ;
- « L2 » sont remplacés à chaque fois par les mots « L4 » ;
- « Y14 » sont remplacés à chaque fois par les mots « Y16 ».
Dans le même article, les mots « - le placement d’un appareil de conditionnement d’air dans les conditions visées
à l’article R.IV.1-1, B 7 ; » sont abrogés.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-0e53278068c0a07add82da94 (cited by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
Art. 4. Sans préjudice de l’article 1er, la nomenclature qui suit produit ses effets jusqu’au 30 juin 2025 :
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45519
50
6 "7
08
0
/'9*;(0/*&-1#$%)1
0

0
0
./)01#$*,2(301
9$*)0-&:-)0*/)1
#$%&'()*+,-0
8
<="<0

!"
0
4"!"0
```

### gazette-2025-04-29-codt-r-iv-1-1 p-cedef6ce7cf5359ddbe84f52 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

```text
0 1253349569763389596 6766 0 4528357298923853456
0
C35486D9E344F436 63488968646
GHIJKLKMNOPQRMKOSROGHRTUKRVTOUMTNIHHINUSMTO
LSWUHKTOIROTKMTOPKOHQIVNUJHKOXYZ[Y\]OIHUM^IO_KV]O
`abc6E646 46d4689548646e6IUVKOPQIJJRKUHOfOHIO
?0*9*+(0*/)1 #$%)1 g 48F46hOIROTKMTOPKOHQIVNUJHKOijik_YXOPROlSPKO

8"0 
0 6963869d56ng8F9
m9 85F4c6462KOJSLGVUTOHQUMTNIHHINUSMO
>0
@
0 0B0 fOHIOoUIWUHUTINUSMO3PRON6dK4VV5I6UF
M]O
G
389356245598456 6
SRVOIRNIMNOpRQKHHKO 6 6
"
8448"
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

