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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at 4fc102f3a62d925f399624b6fa1d2f41724c9afe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.0,
  "detail": "run by the remote factory executor at 4fc102f3a62d925f399624b6fa1d2f41724c9afe"
 }
]
```

## lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e

- inputSha256: `f46a5060b6f7ad6b03b92cc2271a26a0cf07f00f690c245698c815b14a7f106f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-4ea9edbadbadbd84d0be1c26 (context), ghent-infrastructure-works-regulation-2021/p-af2f6ba40463dfd35af265d6 (cited), ghent-infrastructure-works-regulation-2021/p-1674e4b145961627904ea04d (context), ghent-infrastructure-works-regulation-2021/p-7c1a42bba8555b215941cff1 (cited), ghent-infrastructure-works-regulation-2021/p-65b3ff26a99451306139a728 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e","kind":"exception","title":"Ghent NINF regulation, art. 5 (blocking period, sperperiode): after category 1 works nobody may carry out new works for 2 years where the surface was only restored to its original state, or 5 years after a (re)design of the public domain or an upgraded surface; exceptions to the ban are urgent works, customer connections for individual homes (later only unforeseeable ones), unforeseeable customer connections for others and extension or reinforcement works following unforeseeable specific customer requests, each to be notified or requested to the City; the City judges specific works and category 1 or 2 borings case by case, and the college may very exceptionally allow a further derogation for sufficiently reasoned public interest","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode is de periode na uitvoering van werken van categorie 1 waarin niemand nieuwe"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"werken mag uitvoeren."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode geldt 2 jaar na een (synergie)werk aan nutsinfrastructuur waarbij slechts een deel"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode geldt 5 jaar na het werk:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"a. bij een (her)inrichtingswerk van het openbaar domein."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode start (ook bij een gefaseerd werk) na voorlopige oplevering (inclusief alle"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"ingebruikname van dit werk (het vroegste van beide). Als een sperperiode geldt, start ze automatisch."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"1. Op het verbod om tijdens de sperperiode een werk uit te voeren, gelden volgende uitzonderingen"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"a) Dringende werken (art. 50.5);"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"b) Klantaansluitingen voor individuele woningen;"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"c) Onvoorzienbare klantaansluitingen (art. 53) andere dan voor individuele woningen;"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"d) Uitbreidingswerken of verzwaringswerken ten gevolge van onvoorzienbare specifieke"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"Als een opdrachtgever een beroep doet of wil doen op een van onderstaande uitzonderingen, dan"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"moet hij dit werk melden of aanvragen bij de Stad Gent (art. 17-18)."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"2. Voor specifieke werken (art. 50.6) en voor boringen van categorie 1 of 2, beoordeelt de Stad Gent"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"hoogst uitzonderlijk ook een afwijking op de sperperiode toestaan als de noodzaak hiertoe in relatie tot het"},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"klantaansluitingen (art. 53) voor individuele woningen tot de hier beschreven uitzondering"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"b. bij het opwaarderen van de bovenbouw boven een (synergie)werk aan nutsinfrastructuur (niet"}],"actor":{"text":"Clients of works in a Ghent street under a blocking period; the City and its college deciding derogations.","evidenceIds":["e13","e16"]},"action":{"text":"Do not carry out new works during the blocking period unless an exception applies and the work is notified or requested to the City.","evidenceIds":["e1","e2","e8","e13","e14"]},"conditions":[{"text":"The blocking period lasts 2 years after a (synergy) utility work where only part of the surface was opened and restored to its original state.","evidenceIds":["e3"]},{"text":"It lasts 5 years after a (re)design of the public domain or after an upgraded surface above a utility synergy work.","evidenceIds":["e4","e5","e19"]}],"exceptions":[{"text":"Urgent works.","evidenceIds":["e8","e9"]},{"text":"Customer connections for individual homes; once utilities and GIPOD support it, only unforeseeable connections for individual homes.","evidenceIds":["e10","e17"]},{"text":"Unforeseeable customer connections other than for individual homes, and extension or reinforcement works following unforeseeable specific customer requests.","evidenceIds":["e11","e12"]},{"text":"Specific works and category 1 or 2 borings are assessed by the City case by case.","evidenceIds":["e15"]},{"text":"The college may very exceptionally allow a further derogation if the need is sufficiently reasoned in relation to public utility or general interest.","evidenceIds":["e16"]}],"timing":[{"text":"The blocking period starts automatically after provisional acceptance or the record of commissioning of the work, whichever is earlier (art. 5.1).","evidenceIds":["e6","e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e18"]}],"quantities":[{"text":"2 years or 5 years.","evidenceIds":["e3","e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The start rule for the blocking period is in art. 5.1 (same passage as the durations); art. 5.2 on making the period known was not read.","For Flie: a planner could see an office-entered note that a Ghent street is under a blocking period until a date; Flie does not import GIPOD blocking periods.","Not stated in the claims: art. 5.1 adds, after the upgraded-surface case, the condition that the synergy request was launched again (art. 13.3); art. 5.3, point 3, bars the City from refusing a work solely because of the blocking period where its permit for domain to be added to the public domain did not require all utilities to be laid and the client shows the work is therefore needed; works in breach are enforced under art. 20 (art. 5.4).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-148a1311-5c8a-4a7a-8354-1384b5675788

- inputSha256: `5fa6e9f39f82bfccc73744dee6b35d9de670b8abf71c9d0bd5299101eb24b72a`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-148a1311-5c8a-4a7a-8354-1384b5675788","kind":"reference","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025): acts and works exempt from a planning permit remain subject to the Walloon energy performance of buildings (PEB) decree of 28 November 2013 and its implementing decrees, as that decree provides","jurisdiction":"BE-WAL","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"De handelingen en werken die zijn vrijgesteld van vergunningen doen geen afbreuk aan de toepassing van het"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"decreet van 28 november 2013 betreffende de energieprestatie van gebouwen en zijn uitvoeringsbesluiten overeen-"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"Whoever carries out acts and works exempt from a planning permit under the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e3"]},"action":{"text":"The permit exemption does not set aside the PEB decree of 28 November 2013 and its implementing decrees, which apply in accordance with their own provisions.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e5"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Which PEB duties apply to a permit-exempt work (for example a renovation without permit) depends on the PEB decree itself, which is not read here; see the regulatory register entry for energy performance.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: a permit-exempt Walloon job is not automatically free of PEB paperwork; any PEB checklist per site stays company-entered information, without a rule built on this proposition.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1

- inputSha256: `ce0abe79be357c9b244cd81269df1293d95831826fe90604a052a14ba534b7b6`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9b0a102d692cf54184863bc5 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-ff2c376e8a080c62277ca7c2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definitions for the nomenclature: a zone subject to a high flood risk means the zone of acts and works lies wholly or partly in a high-risk zone for river overflow or on a high-risk concentrated-runoff axis in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code; a technical cabinet covers cabinets near telecom antennas and cabinets for transport, distribution and private connections of electricity and gas, including connection and switching cabinets and electricity and gas charging points; in the Wallex consolidation of the table many rows (headings B, C, E to J, L to P, T, U, V, X and Y) apply only where the works are not in such a zone","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout ou en partie dans une"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa élevé par ruissellement concentré identifié dans la"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"cartographie de l’aléa d’inondation adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"télécommunication, des bornes de rechargement en électricité et en gaz ;"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"zone soumise à un aléa élevé d’inondation."}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e4"]},"action":{"text":"Read 'zone subject to a high flood risk' and 'technical cabinet' in the nomenclature with these definitions.","evidenceIds":["e1","e4","e7"]},"conditions":[{"text":"High flood risk: the zone of acts and works lies wholly or partly in a high-risk zone for watercourse overflow or a high-risk concentrated-runoff axis identified in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code.","evidenceIds":["e1","e2","e3"]},{"text":"Technical cabinet: a cabinet near a telecommunication antenna or antenna site holding the technical elements it needs, and cabinets for the transport, distribution and private connection of electricity and gas holding the needed technical elements, including telecommunication cabinets and electricity and gas charging points.","evidenceIds":["e4","e5","e6","e7"]},{"text":"In the Wallex consolidation of the table, many rows carry the situation condition that the acts and works are not located in a zone subject to a high flood risk, so their exemption or limited-impact status does not hold inside such a zone; the condition appears in rows under headings B, C, E to J, L to P, T, U, V, X and Y.","evidenceIds":["e9","e10"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e8"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: the rows that carry the high-flood-risk situation condition were counted in the Wallex consolidation (a text search of the extracted table, between 55 and 60 occurrences at the second reading of 10 December 2026, not about 70 as first noted); the list of headings is a navigation aid and each row must be read in the original. The flood-risk map itself is outside this source.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: a Walloon site could carry an office-entered flag that the work zone is in a high flood-risk zone, taken from the official map; Flie does not look it up or decide permit consequences.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197

- inputSha256: `c6ab738b7353e3616a93bdf4540386b396c2d2b5a8b08cafc3cca662a3511659`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), gazette-2025-04-29-codt-r-iv-1-1/p-9bf0feb03a2be12bbf219053 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (context), gazette-2025-04-29-codt-r-iv-1-1/p-c2298017ea6abf5f29bb7946 (context), gazette-2025-04-29-codt-r-iv-1-1/p-e0ab354a5fdcc528aa76cd8e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-aab43ae710ad9822d18b9a88 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-3e9e2de9493bbbb6a50c8851 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-98a541db009ed06cb06cfe7a (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-96b304cae3af762884f18318 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197","kind":"amendment","title":"Walloon government decree of 10 April 2025 (Official Gazette 29 April 2025), arts. 1 and 7: art. R.IV.1-1 of the CoDT regulatory part, last amended by the decree of 25 April 2024, is replaced by a new nomenclature of acts, works and installations exempt from planning permit, of limited impact or not requiring an architect; the decree enters into force on 1 May 2025, except headings U1 (farm reception areas), V1 (mobile tourist shelters up to 50 m² in campsites) and V2 (terraces in tourist campsites) of art. 1, which enter into force on 1 July 2025","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"Artikel 1. Artikel R.IV.1-1 van het Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel, laatstelijk"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"Art. 7. Dit besluit treedt in werking op 1 mei 2025."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-e0ab354a5fdcc528aa76cd8e","quote":"In afwijking van het eerste lid 1, treden de rubrieken U1, V1 en V2 vermeld in artikel 1 in werking op 1 juli 2025."},{"id":"e8","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Utiliser habituellement un terrain pour le"},{"id":"e9","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"15°, b en vue de réaliser une « aire d’accueil à la"},{"id":"e10","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-8b00f5507d8df4d335200e61","quote":"V Structure Le placement d’un ou plusieurs abris mobiles au"},{"id":"e11","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"touristique et de a) l’abri mobile a une superficie maximale"},{"id":"e12","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-3e9e2de9493bbbb6a50c8851","quote":"loisirs de 50,00 m2 ;"},{"id":"e13","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"La construction d’une terrasse avec ou sans"},{"id":"e14","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-98a541db009ed06cb06cfe7a","quote":"Code wallon du Tourisme dans un camping"}],"actor":{"text":"The Walloon government, amending the CoDT regulatory part.","evidenceIds":["e1","e5"]},"action":{"text":"Art. R.IV.1-1, as last amended by the decree of 25 April 2024, is replaced in full by the new text.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"In the Wallex consolidation of the table, heading U1 is habitually using land to place mobile installations for a farm reception area ('aire d'accueil à la ferme') under the Walloon Tourism Code, including the utility connections needed to service the land; V1 is placing one or more mobile shelters of at most 50 m² in a tourist campsite, farm campsite or authorised caravan site; V2 is building a terrace in a tourist campsite. In the rendered table all three are marked as exempt from a planning permit and not requiring an architect.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"In force on 1 May 2025.","evidenceIds":["e3","e6"]},{"text":"Headings U1, V1 and V2 of the new nomenclature enter into force on 1 July 2025.","evidenceIds":["e4","e7"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: what headings U1, V1 and V2 cover is now read from the Wallex consolidation (p-7239f1abcd0bd6ab4f3e6465, p-8b00f5507d8df4d335200e61, p-3e9e2de9493bbbb6a50c8851, p-98a541db009ed06cb06cfe7a). The column marks (exempt, limited impact, no architect) do not survive text extraction; that the three rows are marked exempt and without an architect is a reading of the rendered table, not a quotation. None of the three concerns ordinary building work. Transitional rules for pending applications, if any, were not found in the passages read.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: a dated reference for any company-entered note on Walloon permit exemptions; works before 1 May 2025 fall under the earlier text.","Related: lk-e03f1d26-d2d1-4660-a107-abad6710afed (architect exemptions in arts. R.IV.1-1 and R.IV.1-2), which already cites art. 7 for its timing.","Related: lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (envelope, insulation and window rows A1, A3 and A7) and lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06 (road and network rows W1 to W4), new in the follow-up of 10 December 2026.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd

- inputSha256: `6de1f3df3bf5bf75ad7a2956d7f18e09e8b45ef6f510dc4bd37f18ef2e725e7d`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9bf0feb03a2be12bbf219053 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-heritage-code-2023-fr/p-6d2c4dcdfd73552a058a82da (cited), walloon-heritage-code-2023-fr/p-4b6b44f45e9f95c8cd772bd2 (cited), walloon-heritage-code-2023-fr/p-b36f894d2360e60e468cb182 (context), walloon-heritage-code-2023-fr/p-2a5423cc298209bd50facd61 (context), walloon-heritage-code-2023-fr/p-e26f243b07cf1a675e76d037 (cited), walloon-heritage-code-2023-fr/p-1984526b3ca533f0e1cae189 (context), walloon-heritage-code-2023-fr/p-e82ff38302e8c308ff9bb8e7 (context), walloon-heritage-code-2023-fr/p-5a1bf7c8658ff5770846537b (cited), walloon-heritage-code-2023-fr/p-5cfda94e04799584dd96a1c9 (context), walloon-heritage-code-2023-fr/p-f3ef6e10fe9aaf16d81c5c8d (context), walloon-heritage-code-2023-fr/p-7e1a4a6c302bf746e5f5ae69 (context), walloon-heritage-code-2023-fr/p-859c071852fe12b30b7d4b2c (cited), walloon-heritage-code-2023-fr/p-a2bac79230cb9c1cd1e51f8c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd","kind":"exception","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the Walloon government decree of 10 April 2025, in force 1 May 2025): whatever the nomenclature says, acts and works are not exempt from the planning permit when they change the envelope of, extend, destroy or demolish a building, construction or installation, or (re)build a veranda or annex volume, in a protection zone under art. D.3, 45°, of the Walloon Heritage Code or on a property marked (pastillé) in the regional heritage inventory, or when they change, destroy, demolish or move small popular heritage that receives or received regional financial support; a protection zone is the perimeter set around a classified property (Heritage Code arts. D.3, 45°, and D.16), a marked property is an inventory entry the heritage service has marked for particular value, listed in the Official Gazette (art. D.32), and small popular heritage covers the government-recognised categories (arts. D.3, 33°, and D.85)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"Van een stedenbouwkundige vergunning worden niet vrijgesteld, de handelingen en werken die betrekking"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"beschermingszone in de zin van artikel D.3, 45°, van het Waalse Ergoedwetboek;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"met stippen in de gewestelijke inventaris van het erfgoed;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e11","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-4b6b44f45e9f95c8cd772bd2","quote":"45� la zone de protection : la zone �tablie autour d'un bien class� et d�limit�e par un p�rim�tre fix� en fonction des exigences de la conservation int�gr�e de ce bien;"},{"id":"e12","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-e26f243b07cf1a675e76d037","quote":"Art. D.16. � 1er. L'arr�t� de classement d'un bien peut �tablir une zone de protection autour du bien concern�."},{"id":"e13","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-5a1bf7c8658ff5770846537b","quote":"Le service d�sign� par le Gouvernement peut pastiller un bien inscrit � l'inventaire r�gional du patrimoine."},{"id":"e14","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-5a1bf7c8658ff5770846537b","quote":"La pastille vise tout bien inscrit dot� d'une valeur patrimoniale particuli�re"},{"id":"e15","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-5a1bf7c8658ff5770846537b","quote":"La liste des biens inscrits � l'inventaire r�gional patrimonial pastill�s et ses mises � jour sont publi�es au Moniteur belge et sur le site internet du service d�sign� par le Gouvernement."},{"id":"e16","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-6d2c4dcdfd73552a058a82da","quote":"33� le petit patrimoine populaire wallon : l'ensemble des petits �l�ments du patrimoine, class�s ou non class�s, qui rel�vent des cat�gories reconnues par le Gouvernement"},{"id":"e17","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-859c071852fe12b30b7d4b2c","quote":"Art. D.85. Le Gouvernement �tablit ou met � jour la liste des cat�gories de biens qui rel�vent du petit patrimoine populaire wallon."}],"actor":{"text":"Whoever carries out acts and works that the nomenclature of art. R.IV.1-1 would otherwise exempt from a planning permit (the owner or applicant, and the contractor carrying them out).","evidenceIds":["e1","e7"]},"action":{"text":"The listed acts and works are not exempt from the planning permit, so the nomenclature's exemption cannot be relied on for them.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Changing the envelope of a building, construction or installation, extending, destroying or demolishing it, or building or rebuilding a veranda or annex volume, located in a protection zone within the meaning of art. D.3, 45°, of the Walloon Heritage Code.","evidenceIds":["e2","e3","e8"]},{"text":"The same acts on a property marked (pastillé) in the regional heritage inventory.","evidenceIds":["e4","e9"]},{"text":"Changing, destroying, demolishing or moving an immovable good of small popular heritage that benefits or has benefited from the Region's financial support.","evidenceIds":["e5","e6"]},{"text":"Walloon Heritage Code, definitions behind the conditions: a protection zone (art. D.3, 45°) is the zone set around a classified property, bounded by a perimeter fixed for its integrated conservation, and is set by the classification decree or later by the government (art. D.16); a marked (pastillé) property is a property in the regional heritage inventory that the designated service has marked for its particular heritage value, and the list of marked properties is published in the Official Gazette and on the service's website (art. D.32, §§ 2-3); small popular Walloon heritage is the small heritage elements, classified or not, in categories the government recognises (arts. D.3, 33°, and D.85).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e10"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: the Heritage Code definitions are now read in `walloon-heritage-code-2023-fr` (Justel consolidation updated to 3 July 2026; the code is in force from 1 June 2024; the extraction shows accented letters as replacement characters, quoted as extracted). In that consolidation the inventory article is numbered D.32, although its chapter heading in the index navigation reads D.20-D.31. The government's list of small-popular-heritage categories and the published lists of protection zones and marked properties were not read; whether a given site lies in such a zone or is marked needs those official lists or the municipality.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: a Walloon site record could hold the company's own note that the site is in a heritage protection zone or on a marked inventory property, so that office staff check the permit position; Flie does not decide whether a permit is required and builds no block on this.","Related: lk-e03f1d26-d2d1-4660-a107-abad6710afed (architect exemptions in arts. R.IV.1-1 and R.IV.1-2), which already cites art. 7 for its timing.","Related: lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (envelope rows A1, A3 and A7) and lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06 (road and network rows W1 to W4), whose exemptions this non-exemption overrides where it applies.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ba7662c5-2014-4395-a804-0ddf4d32cd33

- inputSha256: `ebc670e945c801bdf1266b5106cc7a111552e0e2eae518f09e572f86a670c8a3`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ba7662c5-2014-4395-a804-0ddf4d32cd33","kind":"reference","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025): classing acts and works as of limited impact does not set aside, as the decretal part of the Code provides, the delegated official's prior binding opinion of art. D.IV.17, his prior compulsory opinion of art. D.IV.16, first paragraph, 2° (where the application involves a deviation) and 3° (where it involves deviations from the land-use map or the regional planning guide), or his optional prior opinion when the municipal college asks for it","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"Overeenkomstig het decreetgevend deel van het Wetboek doen de handelingen en werken met een beperkte"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"1° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld in artikel D.IV.17 ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"The municipal college deciding a permit application for acts and works of limited impact, and the delegated official (fonctionnaire délégué) giving opinions.","evidenceIds":["e1","e5","e6"]},"action":{"text":"For limited-impact acts and works, the delegated official's prior opinions required by the decretal part of the Code still apply.","evidenceIds":["e1","e6"]},"conditions":[{"text":"The prior binding opinion of art. D.IV.17.","evidenceIds":["e2","e7"]},{"text":"The prior compulsory opinion of art. D.IV.16, first paragraph, 2°, if the application involves a deviation, and 3°, if it involves one or more deviations from the land-use map or the regional planning guide.","evidenceIds":["e3","e4"]},{"text":"The optional prior opinion of the delegated official if the municipal college asks for it.","evidenceIds":["e5"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e8"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Arts. D.IV.16, D.IV.17 and D.IV.48 of the decretal part were not read here; which procedure a limited-impact application follows and its time limits are not stated.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: documentation only; a project record may hold the permit procedure and opinions the company or its architect reports, without any rule built on this proposition.","The Dutch translation in the same Gazette words point 2° as a prior 'eensluidend' (binding) opinion, where the French text has 'avis préalable obligatoire' (compulsory opinion); the claims follow the French text, in which the decree was adopted. The Dutch version is quoted only for the introductory sentence and point 1°.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-dec778f0-b293-434c-b543-173c452ff437

- inputSha256: `ea558585360c4ebb96eb1ff20f7993152ffacf589604a8988a440b613db3350b`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9b0a102d692cf54184863bc5 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-ff2c376e8a080c62277ca7c2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-cf6727183531cdc8b38a0a8d (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-dec778f0-b293-434c-b543-173c452ff437","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definitions for the nomenclature: footprint (emprise au sol) is the vertical projection on the ground measured from the outside of the walls, excluding traditional projections such as oriels, uncovered cantilevered balconies and roof overhangs; envelope is all walls of the protected volume, thermally protected from outside air or water, the ground and adjacent spaces; an annex volume is an isolated construction on the same property forming a functional unit with the main building; a secondary volume is a volume adjoining the main building, other than a veranda, forming a functional unit with it; the zone of acts and works is the perimeter in which the works are carried out","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-bb75009463a6ed7e01954542","quote":"protégé, du point de vue thermique, de l’environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le bâtiment principal et"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et qui forme une unité"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture."},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"2° grondinneming : het oppervlak dat overeenkomt met de verticale projectie op de grond, berekend van de"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-6f266f555cdf152b9d260ab3","quote":"3° bouwschil : geheel van muren van het beschermde volume, gevormd door alle ruimten van een gebouw dat"},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1 (applicants, architects, contractors and authorities).","evidenceIds":["e9"]},"action":{"text":"Read the nomenclature's terms with these definitions.","evidenceIds":["e1","e4","e6","e7","e9"]},"conditions":[{"text":"Footprint: the surface of the vertical projection on the ground, calculated from the outside of the walls of the installation or construction, except traditional projections or architectural elements such as oriels, uncovered cantilevered balconies and roof overhangs.","evidenceIds":["e1","e2","e3","e10"]},{"text":"Envelope: all walls of the protected volume, made up of all spaces of a building that are thermally protected from the outside environment (air or water), the ground and all adjacent spaces.","evidenceIds":["e4","e5","e11"]},{"text":"Annex volume: an isolated volume on the same property as the main building, forming a functional unit with it.","evidenceIds":["e6"]},{"text":"Secondary volume: a volume adjoining the main building, other than a veranda, forming a functional unit with it; it may be connected to the main volume by a roofed element.","evidenceIds":["e7","e8"]},{"text":"Zone of acts and works: the geographic perimeter in which the acts and works are carried out or the installations placed.","evidenceIds":["e9"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e12"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","The list also defines technical cabinet, yard and garden space, technical installation of point Y, pergola, property, beehive and apiary, technical site, functional unit, limited-range wireless access point, high flood-risk zone and active mobility device; only the building-related ones are stated here (see the separate proposition for the flood-risk zone and technical cabinets).","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: these definitions could label office-entered site data (for example an annex or veranda job) but Flie computes no footprint or exemption.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f2c2d730-422b-4198-b29c-6b09e32a826c

- inputSha256: `87a538b6509c539cb21bd58f7a7955fea1658d3636f242f9a05ec01a10f46549`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (cited), gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (cited), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (cited), gazette-1999-05-21-works-signalling-annexes/p-fee49b85d050e6f92a2c3c96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2c2d730-422b-4198-b29c-6b09e32a826c","kind":"definition","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 1.11, 2.1 and 2.2 (Gazette 21 May 1999): works are classed in six categories by the highest authorised speed (1: motorways and roads above 90 km/h; 2: above 50 up to 90 km/h; 3: 50 km/h or less; 4: off the carriageway but dangerous to pedestrians, cyclists and moped riders; 5: works in daylight with visibility of about 200 m; 6: mobile works), and within a category as strongly hindering (at least one lane or a lane's width taken) or hardly hindering","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"1.11. Lorsque, sur une voie publique, différentes limitations de vitesse"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"sont instaurées, la vitesse maximale autorisée la plus élevée est prise en"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"Les chantiers sont classés en six catégories"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est supérieure à 50 km/h, et inférieure ou"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est inférieure ou égale à 50 km/h;"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 4ème catégorie, les chantiers établis en dehors de la chaussée,"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 5ème catégorie, les chantiers exécutés entre le lever et la tombée"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-110b1d121225e73ac5693b8f","quote":"- à la 6ème catégorie, les chantiers mobiles qui gênent momentané-"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1. Chantiers gênant fortement la circulation."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"telle qu’au moins une bande, ou la largeur d’une bande de circulation"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2. Chantiers gênant peu la circulation."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"openbare wegen waar de maximum toegelaten snelheid hoger is dan"}],"actor":{"text":"Whoever signals works on the public road, who must determine the category that sets the required signalling.","evidenceIds":["e1","e3"]},"action":{"text":"Class the works in one of six categories, taking the highest authorised speed where a road carries several speed limits.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Category 1: works on motorways and on public roads where the maximum authorised speed is above 90 km/h.","evidenceIds":["e4","e14"]},{"text":"Category 2: above 50 km/h and at most 90 km/h; category 3: at most 50 km/h.","evidenceIds":["e5","e6"]},{"text":"Category 4: works outside the carriageway that are a danger for pedestrians, cyclists and riders of two-wheeled mopeds.","evidenceIds":["e7"]},{"text":"Category 5: works carried out between sunrise and nightfall when one can see clearly up to about 200 m; category 6: mobile works that hinder traffic briefly by their low speed or frequent stops.","evidenceIds":["e8","e9"]},{"text":"Strongly hindering works take, at any point, at least one traffic lane or the width of one lane from traffic on the carriageway; hardly hindering works take less, or stand outside the carriageway but influence its traffic.","evidenceIds":["e10","e11","e12","e13"]}],"quantities":[{"text":"Speed bands: above 90 km/h; above 50 up to 90 km/h; 50 km/h or less; visibility of about 200 m for category 5.","evidenceIds":["e4","e5","e6","e8","e14"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passages p-2370dc931f62dac1d304ba39 and p-110b1d121225e73ac5693b8f (art. 1.11) lie outside the assigned packages and are cited as context; the strongly/hardly hindering split is quoted for category 1 and repeated in the same words for categories 2 and 3.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-f684bb25-24b0-442d-81e4-9f1528aacaf9

- inputSha256: `e48c63f393d2ac002c44daf03d588f1e5994278beed807e3a1b490e0f69d93ae`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-e439fe66e9b0c0a79eeda02c (context), gazette-1999-05-21-works-signalling-annexes/p-c9a0b0afb2cccae62f3dca47 (cited), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (cited), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-34ea0f2769bf9db3863bb059 (context), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (cited), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), brussels-public-road-code-2024/p-e2dc7a2077e5e43de5862971 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (cited), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f684bb25-24b0-442d-81e4-9f1528aacaf9","kind":"amendment","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 11-13 (Gazette 21 May 1999): repeals the ministerial decree of 25 March 1977; signalling under authorisations issued before its entry into force may follow the 1977 decree except for category 1 works; it enters into force on the first day of the second month after publication, and arts. 3 to 7 on the first day of the fifth month","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c9a0b0afb2cccae62f3dca47","quote":"Art. 11. L’arrêté ministériel du 25 mars 1977 relatif à la signalisation"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8f01a8b093aaf17488b7d8b8","quote":"Art. 12. S’agissant des autorisations délivrées conformément à l’arti-"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8f01a8b093aaf17488b7d8b8","quote":"du présent arrêté, la signalisation des chantiers à l’exception des"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8f01a8b093aaf17488b7d8b8","quote":"chantiers de 1ère catégorie, peut être placée comme prévu dans l’arrêté"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"cinquième mois qui suit sa publication au Moniteur belge."},{"id":"e9","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Inwerkingtreding : 1 juli 1999"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-54296e676f09d4a8ced7b778","quote":"Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité,"},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e12","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e14","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e15","sourceId":"brussels-public-road-code-2024","passageId":"p-f368821688ec54215b77d170","quote":"Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven."},{"id":"e16","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1"}],"actor":{"text":"The Minister of the Interior and the Secretary of State for Security, as authors of the decree.","evidenceIds":["e1","e10"]},"action":{"text":"Repeal the ministerial decree of 25 March 1977 on signalling works and obstacles on the public road and set a transitional rule and the entry into force.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For authorisations under art. 78.1.1 of the Road Code issued before the entry into force, the signalling of works other than category 1 may be placed as under the 1977 decree.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Entry into force on the first day of the second month after publication in the Gazette, except arts. 3 to 7 (categories 2 to 6), on the first day of the fifth month after publication.","evidenceIds":["e5","e6","e7","e8"]},{"text":"With publication on 21 May 1999, Justel records the entry into force as 1 July 1999; by the same count arts. 3 to 7 would start on 1 October 1999, a date the copies do not state.","evidenceIds":["e9"]},{"text":"Repeal for the Walloon Region: art. 72 of the Walloon government decree of 16 December 2020 repeals the decree and art. 73 puts that decree into force on 1 March 2021.","evidenceIds":["e11","e12"]},{"text":"The Flemish traffic regulation (art. 61, in force on 1 June 2027 under art. 62) and the Brussels code of the public road (art. 25, in force on 1 June 2027 under art. 26) repeal the royal decree of 1 December 1975; neither article names the ministerial decree of 7 May 1999.","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-c9a0b0afb2cccae62f3dca47 (art. 11) lies outside the assigned packages and is cited as context. The transitional rule concerns authorisations issued before mid-1999 and has no practical effect today; recorded as history.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-ff0353e4-f795-433e-9056-a28b80085b23

- inputSha256: `e88ad1012e88770fe313ac53e82ec0d16fca6591b2a13aafb32ec8e5b563adea`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context), gazette-1999-05-21-works-signalling-annexes/p-e7c965988ff729d493b9bad5 (cited), gazette-1999-05-21-works-signalling-annexes/p-29eacceba3dda7c1ce469a24 (cited), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (cited), gazette-1999-05-21-works-signalling-annexes/p-1a298527228db7e6bd4c7a08 (cited), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (cited), gazette-1999-05-21-works-signalling-annexes/p-f3114b3d29009e609fb30c25 (cited), gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ff0353e4-f795-433e-9056-a28b80085b23","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 4 (category 3: roads of 50 km/h or less; Gazette 21 May 1999): A31 about 150 m before the works, an optional 30 km/h C43 where the layout requires it, an annex 4 barrier with a D1 sign with its lower edge at least 1.50 m above the ground and at least three amber flashing lights, cones at least 0.40 m high, lateral beacons at most 30 m apart, F47 at most 25 m beyond the end, and a pedestrian and cyclist corridor of 1.50 m or 2 m, exceptionally 1 m","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"a) Le signal A31 est placé à environ 150 m du dispositif placé à"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"à 30 km/h peut être placé."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"au maximum au-delà de la fin du chantier, ou après le dernier dispositif"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"b) Si l’emplacement du chantier oblige les piétons et les conducteurs"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Art. 4. Chantiers de 3ème catégorie."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"au-dessus de la barrière; son bord inférieur se trouve au moins"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"1,50 m du sol."}],"actor":{"text":"Whoever signals category 3 works (roads with a maximum speed of 50 km/h or less).","evidenceIds":["e14"]},"action":{"text":"Place the advance, start, lateral and end signalling art. 4 prescribes.","evidenceIds":["e1","e4","e7"]},"conditions":[{"text":"A 30 km/h C43 sign may be placed where the layout of the place requires it.","evidenceIds":["e2","e3"]},{"text":"Where traffic is forbidden in both directions, each end barrier carries a C3 sign, possibly with \"except local traffic\".","evidenceIds":["e15"]},{"text":"Hardly hindering works (art. 4.2.3° b): where pedestrians, cyclists and moped riders must leave the pavement or cycle path for the carriageway, a corridor is laid out along the works, separated from the works by a sufficiently rigid device or a protective net.","evidenceIds":["e9","e10","e11","e17"]}],"exceptions":[{"text":"In exceptional circumstances of the place the corridor may be reduced to 1 m.","evidenceIds":["e12"]}],"quantities":[{"text":"A31 about 150 m before the device at the start of the works.","evidenceIds":["e1"]},{"text":"Start barrier with a D1 sign whose lower edge is at least 1.50 m above the ground and at least three amber flashing lights at most 1 m apart; traffic cones at least 0.40 m high; lateral beacons at most 30 m apart; F47 and end-of-prohibition signs at most 25 m beyond the end.","evidenceIds":["e5","e6","e7","e8","e13","e16","e18","e19","e20"]},{"text":"Corridor at least 1.50 m for one category of users, at least 2 m where pedestrians, cyclists and moped riders share it.","evidenceIds":["e10","e11"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-e7c965988ff729d493b9bad5 (start of art. 4) lies outside the assigned packages and is cited as context. Category 3 covers most urban street works of small contractors; the panel rule of this category is in the separate panel proposition of this batch.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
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

### ghent-infrastructure-works-regulation-2021 p-65b3ff26a99451306139a728 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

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

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-bb75009463a6ed7e01954542 (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-db7958dccc94889f3bb6142e (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-10683a9cccc0438d9f27f8ff (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-6f266f555cdf152b9d260ab3 (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-9b0a102d692cf54184863bc5 (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-ff2c376e8a080c62277ca7c2 (context by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-dec778f0-b293-434c-b543-173c452ff437)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-af2e06d7753d513165101bb0 (context by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7239f1abcd0bd6ab4f3e6465 (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8b00f5507d8df4d335200e61 (cited by lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-9bf0feb03a2be12bbf219053 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-96b304cae3af762884f18318 (context by lk-4b885440-edcc-40ea-b6d2-f6eb43d7d197)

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

### walloon-heritage-code-2023-fr p-6d2c4dcdfd73552a058a82da (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
17° la fiche patrimoniale : l'outil d'évaluation patrimoniale d'un bien relevant du patrimoine, évolutif et établi par le service désigné par le Gouvernement, qui constitue une aide à la décision dans le cadre d'une inscription sur la liste de sauvegarde, d'une demande de classement, de déclassement ou de requalification, d'une demande d'autorisation patrimoniale ou d'établissement d'un plan opérationnel patrimonial;
18° le fonctionnaire délégué de l'Urbanisme : l'agent visé à l'article D.I.3 du CoDT;
19° les fouilles archéologiques : les opérations archéologiques qui impliquent la modification d'un bien ou d'un terrain, par le creusement, le décapage ou le prélèvement d'un ou plusieurs biens archéologiques, destinée à améliorer la connaissance par l'enregistrement et l'exploitation des données récoltées, parmi lesquelles on distingue les fouilles :
a) de sauvetage : les fouilles relatives à un bien, un terrain ou un site archéologique en cours de destruction totale ou partielle;
b) préventives : les fouilles relatives à un bien ou un terrain menacé de destruction totale ou partielle dans un délai rapproché et de manière inéluctable, en particulier dans le cadre d'un projet d'aménagement ou d'urbanisme;
c) de programme : les fouilles planifiées à long terme et nécessaires à l'étude d'un thème scientifique précis ou d'un site archéologique dans son intégralité;
20° l'inventaire régional du patrimoine : l'outil de recensement du patrimoine bâti et non bâti de la compétence de la Région wallonne, qui présente, en tout ou en partie, une valeur patrimoniale au regard des intérêts et des critères visés à l'article D.2;
21° la liste de sauvegarde : la liste des biens protégés à titre temporaire en raison d'une menace de destruction, de démolition ou de modification, provisoire ou définitive, et qui sont susceptibles d'être classés;
22° le ministre : le ministre qui a les monuments et les sites au sens de l'article 6, § 1er, I, 7°, de la loi spéciale du 8 août 1980 de réformes institutionnelles dans ses attributions;
23° le monument : la réalisation architecturale, sculpturale ou végétale isolée, en ce compris les éléments immobilisés par incorporation ou destination et les biens mobiliers qui en font partie intégrante, notamment l'équipement complémentaire et les éléments décoratifs, et qui présente une valeur patrimoniale au regard des critères et intérêts visés à l'article D.2;
24° les opérations archéologiques : l'ensemble des opérations relatives aux prospections, aux sondages, aux fouilles et aux suivis archéologiques, en ce compris l'établissement des rapports y relatifs et leur publication;
25° le patrimoine exceptionnel : l'ensemble des biens classés qui présentent un intérêt patrimonial majeur à l'échelle régionale et dont la liste est déterminée par un arrêté du Gouvernement;
26° le patrimoine mondial : tout bien ou ensemble de biens dont la valeur universelle exceptionnelle est reconnue par l'Organisation des Nations Unies pour l'Education, la Science et la Culture, en abrégé l'UNESCO, en application de la Convention concernant la protection du patrimoine mondial culturel et naturel;
27° le permis d'environnement : le permis visé à l'article 1er, alinéa 1er, 1°, du décret du 11 mars 1999 relatif au permis d'environnement;
28° [1 ...]1
29° le permis d'urbanisation : le permis visé à l'article D.IV.2, § 1er, du CoDT;
30° le permis d'urbanisme : le permis visé à l'article D.IV.4 du CoDT;
31° [1 ...]1
32° le permis unique : le permis visé à l'article 1er, 12°, du décret du 11 mars 1999 relatif au permis d'environnement;
33° le petit patrimoine populaire wallon : l'ensemble des petits éléments du patrimoine, classés ou non classés, qui relèvent des catégories reconnues par le Gouvernement et qui présentent un intérêt patrimonial et culturel, qui sont visibles depuis l'espace public ou accessibles au public, qui servent de référence à une population locale ou contribuent à son sentiment d'appartenance;
```

### walloon-heritage-code-2023-fr p-4b6b44f45e9f95c8cd772bd2 (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
34° le plan opérationnel patrimonial : l'acte administratif préalable à la mise en oeuvre d'actes et de travaux qui ne nécessitent pas un permis, à caractère récurrent ou qui nécessitent un phasage, ainsi qu'à l'organisation d'événements ou d'activités à caractère récurrent;
35° le pôle " Aménagement du territoire " : le pôle visé à l'article 1er du décret du 6 novembre 2008 portant rationalisation de la fonction consultative;
36° le propriétaire : toute personne physique ou morale de droit public ou de droit privé, titulaire d'un droit réel de propriété, de copropriété, d'usufruit, de servitude, d'emphytéose ou de superficie sur un bien;
37° la prospection : l'opération archéologique destinée à repérer des biens et des sites archéologiques sans y apporter de modifications;
38° la réaffectation : la modification, partielle ou totale, de la fonction d'un bien classé ou assimilé, afin d'éviter sa dégradation ou son abandon ou afin de l'adapter aux besoins et aux exigences de la nouvelle fonction qui lui est assignée, tout en conservant les caractéristiques patrimoniales qui ont justifié le classement du bien;
39° la restauration : l'ensemble des actes et travaux, autres que ceux relevant de l'entretien visé au 15°, qui portent sur un bien classé ou assimilé, réalisés en vue de conserver et révéler les caractéristiques qui ont justifié sa protection, de l'assainir, de conserver son authenticité et de permettre son appropriation par la communauté, ainsi que sa valorisation et sa réaffectation éventuelle;
40° le site : l'oeuvre de la nature ou l'oeuvre combinée de l'homme et de la nature qui constitue un espace de valeur patrimoniale au regard des critères et intérêts visés à l'article D.2, suffisamment caractéristique et cohérent pour faire l'objet d'une délimitation topographique;
41° le site archéologique : le terrain, la formation géologique ou pédologique, le bâtiment, l'ensemble de bâtiments ou le site ayant recelé, recelant ou étant présumé receler des biens archéologiques;
42° les sondages archéologiques : les opérations archéologiques qui impliquent la modification de l'état du sous-sol ou du bâti, destinée à s'assurer de l'existence de biens archéologiques ou de l'existence, de la nature et de l'étendue d'un site archéologique, à l'exception de l'utilisation de matériel qui permet la détection ou la recherche d'objets métalliques ou ferromagnétiques en vue de les extraire du sol ou de l'eau conformément au chapitre 8 du titre 4;
43° le suivi archéologique : l'opération archéologique qui consiste en une surveillance, par le service désigné par le Gouvernement, d'actes et travaux réalisés dans le cadre de la mise en oeuvre d'un permis d'urbanisme, d'un permis d'urbanisation, d'un permis d'environnement [2 ou d'un permis unique]2 et en la possibilité pour le service désigné par le Gouvernement d'interrompre momentanément lesdits actes et travaux, localement ou complètement, afin de réaliser les enregistrements graphiques et descriptifs, et le cas échéant de procéder à des fouilles archéologiques;
44° la valorisation : toute action ou mesure qui consiste à faire connaître et à augmenter les qualités reconnues d'un ou plusieurs éléments du patrimoine relevant des compétences de la Région, au travers de la réalisation d'actes et travaux, de la mise en oeuvre des éléments visés à l'article D.131 ou par la réalisation de diverses actions de diffusion ou de promotion;
45° la zone de protection : la zone établie autour d'un bien classé et délimitée par un périmètre fixé en fonction des exigences de la conservation intégrée de ce bien;
46° la zone tampon : l'aire qui entoure un bien ou un ensemble de biens inscrit sur la liste du patrimoine mondial dont l'usage et l'aménagement sont soumis à des restrictions particulières afin d'assurer un surcroît de protection à ce bien ou cet ensemble de biens et afin d'en préserver la valeur universelle exceptionnelle.
----------
(1)<DRW 2023-12-13/11, art. 259, 005; En vigueur : 01-08-2024>
(2)<DRW 2023-12-13/11, art. 260, 005; En vigueur : 01-08-2024>
CHAPITRE 3. - Les modalités de communication et le calcul des délais
```

### walloon-heritage-code-2023-fr p-b36f894d2360e60e468cb182 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.4. Le Gouvernement détermine les communications, les envois ou les réceptions visés dans le Code pour lesquels il est donné date certaine, quel que soit le procédé utilisé.
Le Gouvernement peut déterminer la liste des procédés qu'il reconnaît comme permettant de donner date certaine à la communication, à l'envoi et à la réception.
Les recommandés électroniques sont conformes aux dispositions du décret du 27 mars 2014 relatif aux communications par voie électronique entre les usagers et les autorités publiques wallonnes et de ses arrêtés d'exécution.
```

### walloon-heritage-code-2023-fr p-2a5423cc298209bd50facd61 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.15. § 1er. L'arrêté de classement est publié au Moniteur belge et sur le site internet du service désigné par le Gouvernement.
L'arrêté de classement est notifié :
1° au propriétaire du bien;
2° au collège communal;
3° à la Commission;
4° à la Commission communale ou, à défaut, au pôle " Aménagement du territoire ";
5° aux personnes visées à l'article D.12, alinéa 2, 2° à 7°, à la base de la demande de classement;
6° au fonctionnaire délégué de l'Urbanisme.
Dans les quinze jours de la notification visée à l'alinéa 2, le propriétaire en donne connaissance, par envoi, à la personne qui a la jouissance du bien, sous peine d'être tenu responsable solidairement en cas de violation des dispositions du Code ou du CoDT dont l'application découle du classement du bien. La notification au propriétaire fait mention de cette obligation.
Dans les quinze jours de la réception de la notification, le collège communal annonce l'arrêté de classement par voie d'affiches à la maison communale et sur les lieux concernés et ce, pendant trente jours au minimum, ainsi que sur le site internet de la commune si elle en dispose.
L'arrêté de classement prend ses effets à l'égard des autorités et des personnes mentionnées à l'alinéa 2 dès sa notification ou à partir de sa publication au Moniteur belge si celle-ci est antérieure.
Les mesures de publicité visées par le présent paragraphe visent à informer le public du classement d'un bien et ne portent pas sur l'identification du propriétaire du bien qui fait l'objet de l'arrêté de classement. Sont publiées uniquement les informations relatives à l'identification du bien et à la motivation du classement.
§ 2. La décision de refus de procéder au classement du bien est notifiée :
1° au propriétaire du bien;
2° au collège communal; 3° à la Commission;
4° aux personnes visées à l'article D.12, alinéa 2, 2° à 7°, à la base de la demande de classement;
5° au fonctionnaire délégué de l'Urbanisme.
Section 2. - La zone de protection
```

### walloon-heritage-code-2023-fr p-e26f243b07cf1a675e76d037 (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.16. § 1er. L'arrêté de classement d'un bien peut établir une zone de protection autour du bien concerné.
§ 2. Postérieurement au classement d'un bien, le Gouvernement peut établir une zone de protection ou modifier une zone de protection existante afin d'assurer la conservation intégrée de ce bien.
L'établissement d'une zone de protection ou la modification d'une zone de protection existante s'effectue conformément aux articles D.12 à D.15.
§ 3. Le Gouvernement peut fixer les procédures et les modalités complémentaires en lien avec l'établissement ou la modification d'une zone de protection.
Section 3. - La modification de l'arrêté de classement ou le déclassement
```

### walloon-heritage-code-2023-fr p-1984526b3ca533f0e1cae189 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.17. Le Gouvernement peut entamer la procédure de modification d'un arrêté de classement ou la procédure de déclassement d'un bien classé sur la base, soit :
1° de la fiche patrimoniale;
2° de l'examen de l'adéquation de la mesure de protection adoptée par rapport aux critères et intérêts visés à l'article D.2 ou s'il est établi que des circonstances nouvelles intervenues depuis la date de l'arrêté de classement ont eu pour effet de diminuer ou supprimer la valeur patrimoniale d'un bien au regard de ces critères et intérêts.
La modification d'un arrêté de classement ou le déclassement d'un bien classé s'effectue conformément aux articles D.12 à D.15.
Section 4. - Les écussons et les panneaux
```

### walloon-heritage-code-2023-fr p-e82ff38302e8c308ff9bb8e7 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.31. Sauf disposition contraire prévue dans l'arrêté de classement, tout bien classé est placé sous le régime organisé par le chapitre Ier de la Convention de La Haye du 14 mai 1954 pour la protection des biens culturels en cas de conflit armé.
CHAPITRE 6. - L'inventaire régional du patrimoine
```

### walloon-heritage-code-2023-fr p-5a1bf7c8658ff5770846537b (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.32. § 1er. L'inventaire régional du patrimoine constitue un recensement du patrimoine bâti et non bâti de Wallonie qui présente, en tout ou en partie, une valeur patrimoniale au niveau local au regard des critères et des intérêts visés à l'article D.2. Il a pour objectifs la connaissance, la protection et la gestion des biens inscrits, ainsi que la sensibilisation du public à ceux-ci.
§ 2. Le service désigné par le Gouvernement dresse la liste des biens inscrits à l'inventaire régional du patrimoine.
Le service désigné par le Gouvernement peut pastiller un bien inscrit à l'inventaire régional du patrimoine. La pastille vise tout bien inscrit doté d'une valeur patrimoniale particulière, sans distinction de typologie ou d'époque, traduite par la concentration de plusieurs critères et intérêts visés à l'article D.2.
Le collège communal ou la Commission peut d'initiative proposer au service désigné par le Gouvernement une inscription ou un retrait d'un bien à l'inventaire régional du patrimoine, ainsi que l'apposition ou le retrait d'une pastille d'un bien déjà inscrit à l'inventaire régional du patrimoine. La proposition de retrait d'un bien ou de la pastille est justifiée par la disparition dudit bien ou des caractéristiques qui ont justifié son inscription.
§ 3. L'inventaire régional du patrimoine et ses mises à jour sont publiés sur le site internet du service désigné par le Gouvernement. La liste des biens inscrits à l'inventaire régional patrimonial pastillés et ses mises à jour sont publiées au Moniteur belge et sur le site internet du service désigné par le Gouvernement.
Les mesures de publicité visées à l'alinéa 1er visent à informer le public de l'inscription d'un bien à l'inventaire régional du patrimoine ou de l'apposition d'une pastille sur un bien inscrit à l'inventaire régional du patrimoine. Elles ne portent pas sur l'identification du propriétaire du bien. Sont publiées uniquement les informations relatives à l'identification du bien et à la motivation de l'inscription à l'inventaire régional du patrimoine ou de l'apposition de la pastille.
§ 4. Le Gouvernement arrête les modalités relatives à l'établissement, la mise à jour et la publication de l'inventaire régional du patrimoine, ainsi que de la pastille.
TITRE 3. - Les outils de conservation du patrimoine
CHAPITRE 1er. - La fiche patrimoniale
```

### walloon-heritage-code-2023-fr p-5cfda94e04799584dd96a1c9 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.33. Une fiche patrimoniale comprend au minimum :
1° l'évaluation patrimoniale du bien effectuée sur la base des critères et des intérêts visés à l'article D.2, en vue de justifier sa protection;
2° les indications techniques qui se rapportent à l'état physique général et à la conservation du bien, établies sur la base d'une reconnaissance visuelle des pathologies qui l'affectent.
La fiche patrimoniale est rédigée par le service désigné par le Gouvernement. Elle peut être complétée, modifiée et actualisée par le service désigné par le Gouvernement.
Le Gouvernement arrête un modèle-type et le contenu complémentaire éventuel de la fiche patrimoniale.
CHAPITRE 2. - L'autorisation patrimoniale
Section 1e. - La demande d'autorisation patrimoniale
```

### walloon-heritage-code-2023-fr p-f3ef6e10fe9aaf16d81c5c8d (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.3.Pour l'application du Code, l'on entend par :
1° les actes et travaux conservatoires d'urgence : les actes et travaux réversibles exécutés ou projetés aux fins d'assurer sans délai la sauvegarde de tout ou de la partie d'un bien classé ou assimilé menacé en raison de conditions climatiques inhabituelles, d'une catastrophe naturelle ou d'un événement fortuit;
2° l'Administration du Patrimoine : l'Agence wallonne du Patrimoine au sens du décret du 12 juillet 2017 érigeant l'Agence wallonne du Patrimoine en service administratif à comptabilité autonome et portant dissolution de l'Institut du Patrimoine wallon;
3° l'autorisation patrimoniale : l'acte administratif préalable à la mise en oeuvre d'actes et travaux ou la réalisation d'événements ou d'activités portant sur un bien classé ou assimilé, qui encadre et fixe les interventions envisagées afin de conserver les critères et intérêts qui ont justifié la mesure de protection du bien;
4° le bien archéologique : tout vestige matériel, y compris paléontologique, ou sa trace, situé sur le sol, sous le sol ou sous les eaux, envisagé comme un témoignage de l'activité de l'homme ou de son environnement, d'époques ou de civilisations révolues, indépendamment de sa valeur artistique;
5° le bien assimilé : tout bien inscrit sur la liste de sauvegarde ou soumis provisoirement aux effets du classement;
6° le bien classé : tout bien qui fait l'objet d'une mesure de classement au titre de monument, de site, d'ensemble architectural ou de site archéologique en raison de sa valeur patrimoniale au regard des critères et intérêts visés à l'article D.2 afin d'en assurer sa protection;
7° la carte archéologique : l'outil cartographique qui détermine des périmètres contenant tout ensemble de biens immobiliers bâtis ou non bâtis qui, en tout ou en partie, soit ont fait l'objet d'une découverte d'un ou plusieurs biens archéologiques, soit sont recensés comme ayant recelé, recelant ou étant présumés receler des biens archéologiques;
8° le certificat d'urbanisme n° 2 : le certificat visé à l'article D.IV.I, § 3, 2°, du CoDT;
9° le CoDT : le Code du Développement territorial;
10° la Commission : la Commission royale des Monuments, Sites et Fouilles, en abrégé : C.R.M.S.F.;
11° la Commission communale : la Commission consultative communale d'Aménagement du Territoire et de Mobilité, en abrégé " C.C.A.T.M. ", visée à l'article D.I.7 du CoDT;
12° la conservation intégrée : l'ensemble des mesures qui, dans le respect des caractéristiques qui ont justifié la protection d'un bien, ont pour finalité :
a) d'assurer sa pérennité;
b) de veiller à son maintien dans le cadre d'un environnement approprié, bâti ou non bâti;
c) de déterminer une affectation adéquate en vue de l'adapter, de manière durable, aux besoins sociaux, économiques, démographiques, énergétiques, environnementaux ou d'accessibilité;
13° la découverte fortuite : toute mise au jour imprévue ou par le pur effet du hasard d'un ou de plusieurs biens archéologiques;
14° l'ensemble architectural : le groupement de constructions qui forme un ensemble cohérent, en ce compris les éventuels éléments qui les relient, par son intégration dans le paysage et dans le contexte bâti et non bâti existant, et qui présente une valeur patrimoniale au regard des critères et intérêts visés à l'article D.2;
15° l'entretien : l'ensemble des actes et travaux préventifs ou curatifs, provisoires ou définitifs, qui ne modifie ni l'aspect extérieur ou intérieur, ni les matériaux, ni les structures portantes, ni le volume construit, ni les caractéristiques qui ont justifié la protection d'un bien classé ou assimilé;
16° l'étude préalable : l'ensemble des études scientifiques, techniques, historiques et documentaires nécessaires à l'élaboration d'un projet d'entretien ou de restauration et qui peuvent alimenter un fonds documentaire géré par le service désigné par le Gouvernement;
```

### walloon-heritage-code-2023-fr p-7e1a4a6c302bf746e5f5ae69 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.84. Selon les modalités arrêtées par le Gouvernement, la Région wallonne peut recueillir toute documentation relative au patrimoine et en assurer la conservation et la diffusion, le cas échéant, au travers d'un centre régional de documentation, y compris une matériauthèque.
CHAPITRE 3. - Le petit patrimoine populaire wallon
```

### walloon-heritage-code-2023-fr p-859c071852fe12b30b7d4b2c (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.85. Le Gouvernement établit ou met à jour la liste des catégories de biens qui relèvent du petit patrimoine populaire wallon.
TITRE 6. - Les métiers du patrimoine
```

### walloon-heritage-code-2023-fr p-a2bac79230cb9c1cd1e51f8c (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.86. Selon les dispositions arrêtées par le Gouvernement, le service désigné par le Gouvernement assure la conservation des savoir-faire, la formation aux techniques traditionnelles et aux nouvelles technologies dans les métiers du patrimoine, ainsi que leur transmission, médiation et valorisation.
Les missions visées à l'alinéa 1er consistent à :
1° offrir des formations théoriques et pratiques qui ont trait aux métiers et techniques du patrimoine, en concertation avec les organismes régionaux de formation, et mettre en place un système de reconnaissance de ces formations;
2° organiser une infrastructure d'accueil qui contribue au bon fonctionnement de ces formations;
3° recueillir toute documentation relative aux métiers du patrimoine et en assurer la conservation et la diffusion;
4° organiser des manifestations et des activités qui visent, notamment, à rencontrer les objectifs fixés par la Fédération Européenne pour les Métiers du Patrimoine bâti;
5° conclure des accords et coopérer avec les institutions compétentes en la matière et s'associer aux initiatives de la Région wallonne en matière de formation, d'insertion socio-professionnelle, d'action et de cohésion sociales ainsi qu'avec le secteur de l'enseignement ou avec les associations professionnelles dans les secteurs de la construction, de l'ingénierie et de l'artisanat;
6° assurer la promotion des formations aux métiers du patrimoine en Belgique et à l'étranger, ainsi que leur diffusion dans le cadre de la coopération internationale.
TITRE 7. - Les aides
CHAPITRE 1er. - L'assistance
```

### gazette-2025-04-29-codt-r-iv-1-1 p-cf6727183531cdc8b38a0a8d (context by lk-dec778f0-b293-434c-b543-173c452ff437)

```text
10° reeds ingerichte technische locatie: de gronden waarop zich installaties bevinden voor de productie, het
transport en de distributie van drinkwater, elektriciteit of aardgas of voor de waterverdamping;″
11° functionele eenheid: een geheel van elementen, gelegen in elkaars nabijheid en die afzonderlijk verschillende
functies kunnen uitoefenen maar samen bijdragen tot het vervullen van één enkele hoofdfunctie;
12° bijgebouw: daaronder verstaan, een alleenstaand bouwvolume, ondergebracht op hetzelfde eigendom als het
hoofdgebouw en dat er een functionele eenheid mee vormt;
13° secundair volume : een ander bouwvolume als aanbouw aan het hoofdgebouw dan een veranda en die er een
functionele eenheid mee vormt; het secundair bouwvolume kan door een dakelement op het hoofdgebouw aangesloten
worden. ″;
14° draadloze netwerktoegangsapparatuur met laag vermogen van kleine omvang die binnen een klein bereik
werkt, bestaande uit verschillende operationele onderdelen, zoals een signaalverwerkingseenheid, een radiofrequentie-
eenheid, een antennesysteem, kabelverbindingen en een behuizing en die gebruikmaakt van vergunningsplichtig of
vergunningvrij radiospectrum of van een combinatie van beide, deel kan uitmaken van een openbaar elektronische-
communicatienetwerk, uitgerust is met een of meerdere antennes met lage visuele impact, en aan de gebruikers
toegang tot elektronischecommunicatienetwerken verleent, ongeacht of de onderliggende netwerktopologie mobiel
dan wel vast is;
15° zone van handelingen en werken: de geografische omtrek waarbinnen de handelingen en werken worden
uitgevoerd of de installaties die onder de nomenclatuur vallen, zich bevinden;
16° zone met een hoog overstromingsrisico: de zone waar handelingen en werken worden uitgevoerd, bevindt zich
geheel of gedeeltelijk in een zone met een hoog overstromingsrisico als gevolg van het overlopen van waterlopen of
```

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
1.5.2. En dehors des heures de travail, notamment le soir ainsi que 1.5.2. Buiten de werkuren, ondermeer ’s avonds evenals gedurende
pendant les week-ends et chaque fois que les travaux sont interrompus de weekends en telkens als het werk voor een bepaalde tijd onderbro-
pour une période déterminée, les signaux qui ne sont plus nécessaires ken wordt, worden de verkeersborden die er alsdan niet meer nodig
sont masqués efficacement ou enlevés. zijn, afdoende bedekt of weggenomen.
1.6. Si une barrière est placée au début du chantier, elle occupe une 1.6. Indien aan het begin van het werk een hek geplaatst wordt,
largeur au moins égale à celle qui est nécessaire pour exécuter les beslaat het een breedte die minstens gelijk is aan deze welke nodig is
travaux en toute sécurité. om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Si l’emplacement du chantier entraı̂ne une déviation de la 1.7. Wanneer de inplanting van een werk een omlegging van het
circulation, un itinéraire complet de cette déviation est signalé. verkeer meebrengt, wordt een volledige reisweg van deze omlegging
gesignaleerd.
Si le début de la déviation ne coı̈ncide pas avec celui du chantier, la Indien het begin van de omlegging niet samenvalt met dat van het
signalisation doit être placée à l’endroit où cette déviation débute. werk, moet de signalisatie geplaatst worden op de plaats waar deze
omlegging aanvangt.
1.8. Sauf dans des cas exceptionnels, les signaux C43 ne peuvent 1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden
indiquer des limitations de vitesse autres que celles prévues par le C43 geen andere snelheidsbeperkingen aanduiden dan die welke door
présent arrêté. dit besluit voorzien zijn.
1.9. En principe, la signalisation à distance n’est placée que sur la voie 1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht
publique où les travaux sont effectués. op de openbare weg waar het werk uitgevoerd wordt.
Elle peut également être placée sur d’autres voies publiques quand la Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op
disposition des lieux le justifie. andere openbare wegen aangebracht worden.
```

### gazette-1999-05-21-works-signalling-annexes p-2370dc931f62dac1d304ba39 (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
1.10. Il peut être fait usage de dispositifs montés ou non sur véhicules 1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op
et destinés à absorber les chocs. een voertuig bevestigd, mogen gebruikt worden.
1.11. Lorsque, sur une voie publique, différentes limitations de vitesse 1.11. Wanneer op een openbare weg verschillende snelheidsbeperkin-
sont instaurées, la vitesse maximale autorisée la plus élevée est prise en gen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid
compte pour fixer la catégorie du chantier. rekening gehouden om de categorie van het werk vast te stellen.
Les chantiers sont classés en six catégories De werken worden in zes categorieën gerangschikt.
Appartiennent : Behoren :
- à la 1ère catégorie, les chantiers établis sur autoroutes et sur les - tot de 1e categorie, de werken ingeplant op autosnelwegen en op
voies publiques où la vitesse maximale autorisée est supérieure à openbare wegen waar de maximum toegelaten snelheid hoger is dan
90 km/h; 90 km/h;
- à la 2ème catégorie, les chantiers établis sur les voies publiques où - tot de 2e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est supérieure à 50 km/h, et inférieure ou de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of
égale à 90 km/h; gelijk aan 90 km/h;
- à la 3ème catégorie, les chantiers établis sur les voies publiques où - tot de 3e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est inférieure ou égale à 50 km/h; de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- à la 4ème catégorie, les chantiers établis en dehors de la chaussée, - tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan
mais qui représentent un danger pour les piétons, les cyclistes et les maar die een gevaar betekenen voor de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues; bestuurders van tweewielige bromfietsen;
- à la 5ème catégorie, les chantiers exécutés entre le lever et la tombée - tot de 5e categorie, de werken die uitgevoerd worden tussen het
du jour et lorsqu’il est possible de voir distinctement jusqu’à une aanbreken van de dag en het vallen van de avond en wanneer het
```

### gazette-1999-05-21-works-signalling-annexes p-110b1d121225e73ac5693b8f (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
distance d’environ 200 m; mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- à la 6ème catégorie, les chantiers mobiles qui gênent momentané- - tot de 6e categorie, de mobiele werken die vanwege hun relatief lage
ment la circulation à cause de leur vitesse de déplacement faible ou verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het
d’arrêts fréquents, dus à l’exécution de travaux. uitvoeren van werken slechts kortstondig het verkeer hinderen.
17810 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-1890f7854f91c6503fef282d (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
Art. 2. Chantiers de 1ère catégorie. Art. 2. Werken van 1e categorie.
2.1. Chantiers gênant fortement la circulation. 2.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers, qui à un endroit quelconque, ont une largeur Het betreft werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande, ou la largeur d’une bande de circulation minste één rijstrook of de breedte van één rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
2.1.1. Sur les autoroutes. 2.1.1. Op de autosnelwegen.
2.1.1.1° Signalisation à distance : 2.1.1.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du signal A31; elles peuvent être adaptées à la disposition vanaf het verkeersbord A31; zij mogen aangepast worden aan de
des lieux. plaatsgesteldheid.
b) Le signal A31 est placé à 150 m au moins du chantier. Si la b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het
disposition des lieux le permet, un guidage est aménagé à partir de ce werk. Indien de plaatsgesteldheid het toelaat, wordt een geleiding
signal. vanaf dit verkeersbord uitgezet.
Si le signal A31 est placé à un endroit plus éloigné, la distance Indien het verkeersbord A31 geplaatst wordt op een plaats die verder
approximative à laquelle le chantier est établi, doit être mentionnée sur af ligt, moet de afstand waarop het werk opgesteld is, bij benadering
un panneau additionnel du type I de l’annexe 1 au présent arrêté. vermeld worden op een onderbord van het type I van bijlage 1 bij dit
besluit.
Dans ce cas, le guidage commence également à cet endroit. In dit geval begint de geleiding eveneens op deze plaats.
Le guidage est réalisé par les dispositifs du type I de l’annexe 2 au De geleiding wordt aangebracht door de middelen van type I van
présent arrêté. bijlage 2 bij dit besluit.
```

### gazette-1999-05-21-works-signalling-annexes p-de5c16a312d907ecb21857f5 (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
Ces balises sont distantes entre elles de 5 m au maximum. Deze bakens zijn ten hoogste 5 m van elkaar verwijderd.
Deux signaux D1 au moins, espacés d’environ 50 m et dont la flèche Er worden ten minste twee verkeersborden D1, waarvan de pijl
est inclinée vers le sol sous un angle d’environ 45°, sont placés onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst
au-dessus des balises. boven de bakens, op ongeveer 50 m van elkaar.
Alternativement au moins une balise sur deux est pourvue d’un Afwisselend wordt minstens één baken op twee voorzien van een
éclairage réalisé au moyen de lampes de couleur blanche ou jaunâtre. verlichting met witte of geelachtige lampen.
Le dispositif du type I de l’annexe 3 au présent arrêté peut être placé. De inrichting van type I van bijlage 3 bij dit besluit mag worden
Dans ce cas, les signaux A31 et D1 sont incorporés dans ce dispositif. geplaatst. In dit geval, worden de verkeersborden A31 en D1 opgeno-
men in de inrichting.
c) Les signaux du modèle F79 à F85 sont placés à 1.500 m et répétés c) De verkeersborden van het model F79 tot F85 worden geplaatst op
à 1.000 m et 250 m. 1.500 m en herhaald op 1.000 m en op 250 m.
Sur le premier signal, un feu jaune-orange clignotant est installé. Op het eerste verkeersbord wordt een oranjegeel knipperlicht
aangebracht.
d) Un signal C43 limitant la vitesse à 90 km/h est placé à 1.100 m; il d) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt
est annoncé à 300 m par un signal identique complété par un panneau geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een
additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
Un signal C43 limitant la vitesse à 70 km/h est placé à 500 m, et Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt
répété à 150 m. geplaatst op 500 m en herhaald op 150 m.
Toutefois, si la disposition des lieux l’exige, un signal C43 limitant la Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een
```

### gazette-1999-05-21-works-signalling-annexes p-287071603d125224bb44fc8b (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
a) Lorsque sur les bandes de circulation ou la partie de la chaussée a) Indien op de rijstroken of het gedeelte van de rijbaan alle verkeer
toute circulation est interdite, le dispositif du type II de l’annexe 3 au verboden is, wordt de inrichting van type II van bijlage 3 bij dit besluit
présent arrêté est placé. geplaatst.
Le signal routier A31 n’est pas apposé sur le dispositif. Het verkeersbord A31 wordt niet op de inrichting aangebracht.
Le dispositif est placé sur chaque bande de circulation qui est fermée Deze inrichting wordt geplaatst op elke rijstrook die voor het verkeer
à la circulation. wordt afgesloten.
b) Lorsque sur la partie de la chaussée qui est fermée à la circulation, b) Indien op het gedeelte van de rijbaan dat voor het verkeer gesloten
la circulation locale est autorisée, un dispositif de l’annexe 4 au présent wordt het plaatselijk verkeer wordt toegelaten, wordt een inrichting
arrêté est placé. van bijlage 4 bij dit besluit geplaatst.
Au-dessus de la barrière, en son milieu, un signal C3 est apposé, Boven het hek wordt in het midden een verkeersbord C3 aange-
complété par un panneau additionnel « EXCEPTE CIRCULATION bracht, aangevuld met een onderbord « UITGEZONDERD PLAATSE-
LOCALE » du type II de l’annexe 1 au présent arrêté; le bord inférieur LIJK VERKEER » van het type II van bijlage 1 bij dit besluit; de
de ce signal se trouve au moins à 1,50 m du sol. onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m
boven de grond.
Un feu jaune-orange clignotant est placé au-dessus de ce signal. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
2.1.2.3° Signalisation latérale : 2.1.2.3° Zijdelingse signalisatie :
La signalisation prévue à l’article 2.1.1. 3° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 3° is
applicable. van toepassing.
2.1.2.4° Signalisation de fin de chantier : 2.1.2.4° Signalisatie van het einde van het werk :
La signalisation prévue à l’article 2.1.1. 4° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 4° is
```

### gazette-1999-05-21-works-signalling-annexes p-25112819795af3ee67e15fb5 (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
applicable. van toepassing.
2.2. Chantiers gênant peu la circulation. 2.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers qui à un endroit quelconque ont une largeur telle Het betreft de werken die op welke plaats ook, zo breed zijn dat
que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
2.2.1. Sur les autoroutes. 2.2.1. Op de autosnelwegen.
2.2.1.1° Signalisation à distance : 2.2.1.1° Signalisatie op afstand :
A. L’aménagement du chantier entraı̂ne un rétrécissement de la A. De inrichting van het werk brengt een rijbaanversmalling mee.
chaussée.
a) Les distances mentionnées ci-après sont approximatives et a) De hierna vermelde afstanden zijn benaderend en worden gemeten
mesurées à partir du signal A31; elles peuvent être adaptées à la vanaf het verkeersbord A31; zij mogen aangepast worden aan de
disposition des lieux. plaatsgesteldheid.
b) Le signal A31 est placé à 150 m au moins du chantier. Si la b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het
disposition des lieux le permet, un guidage est aménagé à partir de ce werk. Indien de plaatsgesteldheid het toelaat, wordt te beginnen vanaf
signal. dit verkeersbord, een geleiding uitgezet.
17812 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
Si le signal A31 est placé à un endroit plus éloigné, la distance Indien het verkeersbord A31 geplaatst wordt op een plaats die verder
approximative à laquelle le chantier est établi est mentionnée sur un af ligt, wordt de afstand waarop het werk ingeplant is, bij benadering
```

### gazette-1999-05-21-works-signalling-annexes p-fee49b85d050e6f92a2c3c96 (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
panneau additionnel du type I de l’annexe 1 au présent arrêté. Dans ce vermeld op een onderbord van het type I van bijlage 1 bij dit besluit. In
cas, le guidage commence également à cet endroit. dit geval begint de geleiding eveneens op deze plaats.
Le guidage est réalisé au moyen des dispositifs du type I de De geleiding wordt aangebracht door de middelen van type I van
l’annexe 2 au présent arrêté. bijlage 2 bij dit besluit.
Ces balises sont espacées de 5 m au maximum. Alternativement, au Deze bakens zijn ten hoogste 5 m van elkaar verwijderd. Afwisselend
moins une balise sur deux est pourvue d’un éclairage réalisé au moyen wordt minstens één baken op twee voorzien van een verlichting met
de lampes de couleur blanche ou jaunâtre. witte of geelachtige lampen.
c) Un signal C43 limitant la vitesse à 90 km/h est placé à 400 m; il est c) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt
annoncé à 300 m par un signal identique complété par un panneau geplaatst op 400 m; het wordt op 300 m aangekondigd door een
additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
Le signal limitant la vitesse à 90 km/h est répété à 150 m. Toutefois, Het verkeersbord dat de snelheid tot 90 km/h beperkt, wordt
si la disposition des lieux l’exige, un signal C43 limitant la vitesse à herhaald op 150 m. Indien de plaatsgesteldheid het vereist, wordt op
70 km/h sera placé à 150 m. 150 m evenwel een verkeersbord C43 geplaatst dat de snelheid beperkt
tot 70 km/h.
d) Un signal A7 est placé à 150 m, au même endroit que le signal C43 d) Een verkeersbord A7 wordt geplaatst op 150 m, op dezelfde plaats
précité. als voormeld verkeersbord C43.
Le signal A7 est annoncé à 1.000 m par un signal identique complété Het verkeersbord A7 wordt op 1.000 m aangekondigd door een
par un panneau additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
```

### gazette-1999-05-21-works-signalling-annexes p-e439fe66e9b0c0a79eeda02c (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 10. Sans préjudice des dispositions des articles 51 et 78.2. du Art. 10. Onverminderd de bepalingen van de artikelen 51 en 78.2
règlement général sur la police de la circulation routière, les mesures les van het algemeen reglement op de politie van het wegverkeer, moeten
plus appropriées doivent être prises pour garantir la sécurité de la ter verzekering van de verkeersveiligheid de best geschikte maatrege-
circulation. len genomen worden.
De plus, entre la tombée et le lever du jour ainsi qu’en toute Tussen het vallen van de avond en het aanbreken van de dag en in
circonstance où il n’est plus possible de voir distinctement jusqu’à une alle omstandigheden wanneer het niet meer mogelijk is duidelijk te
distance d’environ 200 m, les obstacles sont signalés par des feux zien tot op een afstand van ongeveer 200 m, worden de verkeersbe-
d’intensité lumineuse suffisante. lemmeringen bovendien gesignaleerd door lichten met een voldoende
lichtsterkte.
CHAPITRE III. — Disposition finale HOOFDSTUK III. — Slotbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-c9a0b0afb2cccae62f3dca47 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 11. L’arrêté ministériel du 25 mars 1977 relatif à la signalisation Art. 11. Het ministerieel besluit van 25 maart 1977 betreffende het
des chantiers et des obstacles sur la voie publique est abrogé. signaleren van werken en verkeersbelemmeringen op de openbare weg
wordt opgeheven.
CHAPITRE IV. — Disposition transitoire HOOFDSTUK IV. — Overgangsbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-8f01a8b093aaf17488b7d8b8 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 12. S’agissant des autorisations délivrées conformément à l’arti- Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het
cle 78.1.1. de l’arrêté royal du 1er décembre 1975 portant règlement koninklijk besluit van 1 december 1975 houdende algemeen reglement
général sur la police de la circulation routière, avant la mise en vigueur op de politie van het wegverkeer, afgegeven v——r de datum van de
du présent arrêté, la signalisation des chantiers à l’exception des inwerkingtreding van dit besluit, mag de signalisatie voor de werken
chantiers de 1ère catégorie, peut être placée comme prévu dans l’arrêté geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart
ministériel du 25 mars 1977 relatif à la signalisation des chantiers et des 1977 betreffende het signaleren van werken en verkeersbelemmeringen
obstacles sur la voie publique. op de openbare weg, met uitzondering voor de werken van de 1ste
categorie.
CHAPITRE V. — Mise en vigueur HOOFDSTUK V. — Inwerkingtreding
```

### gazette-1999-05-21-works-signalling-annexes p-95eacb4181f3c5b0b762b9b6 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 13. Le présent arrêté entre en vigueur le premier jour du Art. 13. Dit besluit treedt in werking de eerste dag van de tweede
deuxième mois qui suit sa publication au Moniteur belge, à l’exception maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad,
des articles 3 à 7 compris, qui entrent en vigueur le premier jour du met uitzondering van de artikelen 3 tot en met 7, die in werking treden
cinquième mois qui suit sa publication au Moniteur belge. de eerste dag van de vijfde maand na die waarin zij zijn bekendge-
maakt in het Belgisch Staatsblad.
Bruxelles, le 7 mai 1999. Brussel, 7 mei 1999.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17823
ANNEXE 1 BIJLAGE 1
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
```

### gazette-1999-05-21-works-signalling-annexes p-1ce1bf5a282d87e020e7b698 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
J. PEETERS J. PEETERS
17824 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 2 BIJLAGE 2
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17825
Pour la signalisation d’un même chantier, le balisage qui est placé à Voor de signalisatie van eenzelfde werk moeten de bakens die rechts
droite ou à gauche du conducteur, doit être du même type. of links van de bestuurder worden geplaatst van hetzelfde type zijn.
17826 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17827
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
17828 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 3 BIJLAGE 3
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-34ea0f2769bf9db3863bb059 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit
1er décembre 1975 déterminant les caractéristiques de certains disques, van 1 december 1975 tot vaststelling van de kenmerken van bepaalde
signalisations et plaques, prescrits par le règlement général sur la police schijven, bebakeningen en platen die voorgeschreven zijn door het
de la circulation routière modifié par les arrêtés ministériels des algemeen reglement op de politie van het wegverkeer, gewijzigd bij de
15 avril 1980, 25 mars 1987, 26 novembre 1997 et 9 octobre 1998, les mots ministeriële besluiten van 15 april 1980, 25 maart 1987, 26 novem-
« et les chefs de groupes » sont remplacés par les mots « , les chefs de ber 1997 en 9 oktober 1998, worden de woorden « en de groepsleiders »
groupes et les surveillants de chantiers ». vervangen door de woorden « , de groepsleiders en de werfopzich-
ters ».
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au Art. 2. Dit besluit treedt in werking de dag waarop het in het
Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1430 [C − 99/14134] N. 99 — 1430 [C − 99/14134]
7 MAI 1999. — Arrêté ministériel relatif à la signalisation 7 MEI 1999. — Ministerieel besluit betreffende het signaleren
des chantiers et des obstacles sur la voie publique van werken en verkeersbelemmeringen op de openbare weg
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, notamment l’article 60.2.; algemeen reglement op de politie van het wegverkeer, inzonderheid op
```

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
artikel 60.2.;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que le présent arrêté est une des mesures essentielles Overwegende dat dit besluit één van de essentiële maatregelen is
arrêtées par le Ministre des Transports et le Secrétaire d’Etat à la waartoe de Minister van Vervoer en de Staatssecretaris voor Veiligheid
Sécurité dans le cadre du programme d’urgence visant à accroı̂tre la hebben besloten in het kader van het urgentieprogramma om de
sécurité du transport par route; que de nombreux accidents, dont veiligheid van het wegvervoer te verhogen; dat heel wat ongevallen,
certains graves et mortels, sont survenus à hauteur de chantiers sur la waarvan sommige ernstig en met dodelijke afloop, gebeurd zijn ter
voie publique et qu’il convient de renforcer la signalisation minimale hoogte van werken op de openbare weg en dat het bijgevolg
desdits chantiers; qu’il convient en outre de mieux prendre en compte noodzakelijk is de minimale signalisatie van deze werken te verbeteren;
la sécurité des usagers faibles; que ces mesures doivent être prises sans dat bovendien beter rekening moet gehouden worden met de veilig-
délai, heid van de zwakke weggebruikers; dat deze maatregelen zonder
verwijl moeten uitgevaardigd worden,
Arrêtent : Besluiten :
CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 60. Het is verboden:
1° de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### brussels-public-road-code-2024 p-e2dc7a2077e5e43de5862971 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 24. Artikel 3 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt aangevuld met een punt 15°, luidend als volgt :
"de havenkapiteins en adjunct-havenkapiteins en de haveninspecteurs, als bedoeld in de wet van 5 mei 1936 tot vaststelling van het statuut der havenkapiteins, evenals de leidend ambtenaar, de adjunct-leidend ambtenaar of de ambtenaar van niveau A die daartoe is aangesteld door de raad van bestuur van de publiekrechtelijke Gewestelijke Vennootschap van de Haven van Brussel als bedoeld in de ordonnantie van de Brusselse Hoofdstedelijke Regering van 3 december 1992 betreffende de exploitatie en de ontwikkeling van het kanaal, de haven, de voorhaven, en de aanhorigheden ervan in het Brusselse Hoofdstedelijk Gewest, en dit in het exclusieve kader van de controles die worden verricht op de openbare weg van het havendomein, als afgebakend door de bijlagen 2 en 3 bedoeld in artikel 1, tweede lid, van het besluit van de Brusselse Hoofdstedelijke Executieve van 27 mei 1993 houdende bepaling van het bestek waaraan de Haven van Brussel is onderworpen."
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### gazette-1999-05-21-works-signalling-annexes p-5fb78e4aabd41adbba7c7986 (context by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Dans ce cas : In dit geval wordt :
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, bestuurders van tweewielige bromfietsen scheidt van dat van de andere
est réalisé et éclairé conformément aux dispositions du a) ci-dessus; weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen
van a) hierboven;
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues du chantier lui-même est bestuurders van tweewielige bromfietsen scheidt van het werk zelf,
réalisé, sur toute sa longueur, soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige
soit par un filet de protection, et éclairé de manière adéquate. inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4° Signalisation de fin de chantier : 3.2.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier, ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
```

### gazette-1999-05-21-works-signalling-annexes p-e7c965988ff729d493b9bad5 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Art. 4. Chantiers de 3ème catégorie. Art. 4. Werken van 3e categorie.
4.1. Chantiers gênant fortement la circulation. 4.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande ou la largeur d’une bande de circulation minste een rijstrook of de breedte van een rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
17816 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
4.1.1° Signalisation à distance : 4.1.1° Signalisatie op afstand :
a) Le signal A31 est placé à environ 150 m du dispositif placé à a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de
l’endroit où commence le chantier. inrichting aangebracht op de plaats waar het werk begint.
Cette distance peut être adaptée à la disposition des lieux; dans ce Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat
cas, ce signal est complété par un panneau additionnel du type I de geval wordt dit verkeersbord aangevuld met een onderbord van het
l’annexe 1 au présent arrêté. type I van bijlage 1 bij dit besluit.
b) Il peut être fait usage des signaux du modèle F79 à F85. b) Verkeersborden van het model F79 tot F85 mogen gebruikt
worden.
c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43
à 30 km/h peut être placé. dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce geplaatst. In dit geval worden de verkeersborden A31 en C43 opgeno-
dispositif. men in de inrichting.
4.1.2° Signalisation sur place au début du chantier. 4.1.2° Signalisatie ter plaatse aan het begin van het werk :
```

### gazette-1999-05-21-works-signalling-annexes p-29eacceba3dda7c1ce469a24 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est Een verkeersbord D1 waarvan de pijl onder een hoek van onge-
placé au-dessus de la barrière; son bord inférieur se trouve au moins à veer 45° naar beneden gericht is, wordt geplaatst boven het hek; de
1,50 m du sol. Un feu jaune-orange clignotant est placé au-dessus de ce onderrand van het verkeersbord bevindt zich op ten minste 1,50 m
signal. boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeers-
bord geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
sont fixés à une distance maximale d’un mètre l’un de l’autre. Le vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal
nombre de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
b) Si pour une raison quelconque, la barrière n’empêche pas b) Indien om een of andere reden het hek niet helemaal de toegang
entièrement d’avoir accès à la chaussée ou à la partie de la chaussée verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het
soustraite à la circulation, des cônes de trafic sont placés pendant le jour verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst
dans le prolongement de la barrière afin d’indiquer efficacement toute in het verlengde van het hek, ten einde gans het gedeelte van de
la partie de la voie publique rendue inaccessible aux usagers. openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is,
afdoende aan te duiden.
c) Si la circulation n’est autorisée que dans un seul sens sur la partie c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor
de la chaussée encore accessible à la circulation, la barrière placée à het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt
l’extrémité opposée du chantier et qui interdit la circulation sur cette boven het hek, geplaatst aan het tegenovergestelde uiteinde van het
même partie de la chaussée, est surmontée en son milieu par un signal werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het
```

### gazette-1999-05-21-works-signalling-annexes p-23aa6f252b711503fac6d435 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17817
4.1.4° Signalisation de fin de chantier : 4.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
au maximum au-delà de la fin du chantier, ou après le dernier dispositif verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het
de balisage. einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 50 m au maximum au-delà de la fin du b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
4.2. Chantiers gênant peu la circulation. 4.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers, qui à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
4.2.1° Signalisation à distance : 4.2.1° Signalisatie op afstand :
a) Le signal A31 est placé à environ 150 m du dispositif placé à a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de
```

### gazette-1999-05-21-works-signalling-annexes p-5e3eb4f14cb9ba3f295718ef (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
l’endroit où commence le chantier. inrichting, aangebracht op de plaats waar het werk begint.
Cette distance peut être adaptée à la disposition des lieux; dans ce Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit
cas, ce signal est complété par un panneau additionnel du type I de geval wordt dit verkeersbord aangevuld met een onderbord van het
l’annexe 1 au présent arrêté. type I van bijlage 1 bij dit besluit.
b) Il peut être fait usage de signaux du modèle F79 à F85. b) Verkeersborden van het model F79 tot F85 mogen gebruikt
worden.
c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43
à 30 km/h peut être placé. dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce geplaatst. In dit geval, worden de verkeersborden A31 en C43
dispositif. opgenomen in de inrichting.
4.2.2° Signalisation sur place au début du chantier : 4.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
```

### gazette-1999-05-21-works-signalling-annexes p-1a298527228db7e6bd4c7a08 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
Le dispositif peut être remplacé ou complété par un dispositif du Deze inrichting mag vervangen worden door of aangevuld met een
type I de l’annexe 3 au présent arrêté sur lequel le signal D1 est apposé. inrichting van type I van bijlage 3 bij dit besluit waarop het
verkeersbord D1 is aangebracht.
4.2.3° Signalisation latérale : 4.2.3° Zijdelingse signalisatie :
a) Le balisage latéral est réalisé par un des dispositifs du type II de a) De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van
0,40 m. ten minste 0,40 m.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
b) Si l’emplacement du chantier oblige les piétons et les conducteurs b) Indien de inplanting van het werk de voetgangers, de fietsers en de
de bicyclettes et de cyclomoteurs à deux roues de quitter le trottoir ou bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of
la piste cyclable et de circuler sur la chaussée, un couloir est aménagé het fietspad te verlaten en de rijbaan te volgen, wordt een gang
le long du chantier : aangebracht langsheen het volledige werk van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
```

### gazette-1999-05-21-works-signalling-annexes p-26b5d3a4b167b4d65171631b (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu midden een verkeersbord C1 aangebracht, waarvan de onderrand zich
jaune-orange clignotant est placé au-dessus de ce signal. op ten minste 1,50 m boven de grond bevindt. Een oranjegeel
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de opstelling van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmonté en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″ van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé sous a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag vervangen worden door of
dispositif du type I de l’annexe 3 au présent arrêté sur lequel le signal aangevuld met de inrichting van type I van bijlage 3 bij dit besluit
D1 est apposé. waarop het verkeersbord D1 is aangebracht.
4.1.3° Signalisation latérale : 4.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van
0,40 m. ten minste 0,40 m.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
```

### gazette-1999-05-21-works-signalling-annexes p-f3114b3d29009e609fb30c25 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
17818 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
Dans ce cas : In dit geval wordt :
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, bestuurders van tweewielige bromfietsen scheidt van dat van de andere
est réalisé et éclairé conformément aux dispositions du a) ci-dessus; weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen
van a) hierboven;
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues du chantier lui-même, est bestuurders van tweewielige bromfietsen scheidt van het werk zelf,
réalisé sur toute la longueur, soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige
soit par un filet de protection, et éclairé de manière adéquate. inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4° Signalisation de fin de chantier : 4.2.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
au maximum au-delà de la fin du chantier ou après le dernier dispositif verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het
de balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 30 m au maximum au-delà de la fin du b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
```

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

