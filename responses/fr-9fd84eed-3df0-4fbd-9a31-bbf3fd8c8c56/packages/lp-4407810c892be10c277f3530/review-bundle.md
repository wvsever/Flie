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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at e68985e4cb1fdda2c1705742b4c87ac311dfda14"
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

## lk-1e42c036-4160-4262-9141-4c927da01c22

- inputSha256: `8b901473203faa4e8738de0bbae635179177832188b47763e6d8a5fcb3aa40ae`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-9becce572637a1801859e112 (context), ghent-infrastructure-works-regulation-2021/p-b229b762b6d4de838b74b80e (cited), ghent-infrastructure-works-regulation-2021/p-3b4196d25a73748592b0b1aa (cited), ghent-infrastructure-works-regulation-2021/p-39707b1995b4e6735a36c357 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (context), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1e42c036-4160-4262-9141-4c927da01c22","kind":"obligation","title":"Ghent NINF regulation, arts. 9 and 28: the client of the works appoints a sufficiently qualified supervisor (toezichter) independent of the contractor, preferably from its own organisation, reachable by the City's contact person during office hours, with a number reachable at all times after hours for defects or accidents, and mastering Dutch orally and in writing; a change of supervisor is notified to the City in writing beforehand; client, its appointee, successor and contractor must all comply with the code; someone who speaks Dutch must always be present on site, and for category 1 works a works diary is always available on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"De opdrachtgever voert controle en toezicht uit op de werken bij middel van een toezichter"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"onafhankelijk van de aannemer, bij voorkeur een vertegenwoordiger van de eigen organisatie."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"Zowel de opdrachtgever van de werken zelf als zijn aangestelde, zijn opvolger en de uitvoerder van"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"de werken moeten de bepalingen van deze code naleven."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"uitvoering van de werken. Deze toezichter is steeds bereikbaar voor de contactpersoon van de Stad"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Gent tijdens de kantooruren. Na de kantooruren moet een nummer ter beschikking te zijn, waar"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"steeds iemand te bereiken is bij defect of ongeval. De opdrachtgever zorgt ervoor dat de toezichter"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"zowel mondeling als schriftelijk het Nederlands beheerst."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Als de opdrachtgever tijdens de uitvoering van het werk een andere toezichter aanstelt voor het"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"werk, dan meldt hij dit vooraf schriftelijk aan de contactpersoon van de Stad Gent."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Ook voor de uitvoering van werken van categorie 3 en dringende werken duidt de opdrachtgever een"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (opdrachtgever) of utility or infrastructure works in Ghent; the rules on a Dutch speaker on site and on the works diary are worded without naming who must ensure them.","evidenceIds":["e1","e3","e12"]},"action":{"text":"Supervise the works through an independent, reachable, Dutch-speaking supervisor and keep the site staffed and documented as required.","evidenceIds":["e1","e2","e5","e8"]},"conditions":[{"text":"The supervisor is independent of the contractor, preferably a representative of the client's own organisation; for category 3 and urgent works too the client appoints a sufficiently qualified supervisor and/or a responsible contact person for the City.","evidenceIds":["e1","e2","e11"]},{"text":"The supervisor is reachable for the City's contact person during office hours; after office hours a number is available where someone can always be reached in case of a defect or accident.","evidenceIds":["e5","e6","e7"]},{"text":"The supervisor masters Dutch orally and in writing.","evidenceIds":["e7","e8"]},{"text":"The client, its appointee, its successor and the contractor must all comply with the code.","evidenceIds":["e3","e4"]},{"text":"Someone who speaks Dutch is always present on site; for category 1 works a works diary is always available for inspection on site.","evidenceIds":["e12","e13"]}],"timing":[{"text":"A change of supervisor during the works is notified in writing to the City's contact person beforehand.","evidenceIds":["e9","e10"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e14"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Ghent site could show the supervisor's and after-hours contact entered by the office, and a site diary kept from existing time and work-order records; Flie records no language skills of workers and makes no staffing decision from this proposition.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d

- inputSha256: `c6771f1952db8d7d0c663829076568507122aebabcf031507dbdf5dd8d3c19f5`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-28c65a554e44af7eabfbf693 (cited), ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (cited), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d","kind":"obligation","title":"Ghent NINF regulation, art. 38 (storage): the site zone may not be used to park passenger cars, and site vans or trucks may stand in it only if needed for the works and in line with the permit; materials, unregistered vehicles and equipment are stored on public domain only in the zones shown in the valid signalling plan, safely stacked; storage may start at the earliest five working days before the works and ends (including all waste, soil and residues) five working days after the repair; after one month of standstill storage is removed at once; non-reusable materials are removed at least twice a week and the public domain is free of them during weekends and holidays, more often where the City requires; non-compliant storage may be removed ex officio at the client's cost","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of works in Ghent and its contractor.","evidenceIds":["e9","e1"]},"action":{"text":"Store materials and park site vehicles on the public domain only as permitted, and clear storage and waste within the set terms.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The site zone may not be used to park passenger cars; site vans or trucks may stand there only if needed for the works and in line with the permit.","evidenceIds":["e1","e8"]},{"text":"Materials, unregistered vehicles and equipment are stored on public domain only in the zones of the valid signalling plan.","evidenceIds":["e2","e3"]},{"text":"Non-reusable materials are removed at least twice a week unless agreed otherwise, and the public domain is free of them during weekends and holiday periods; the City may require more frequent or daily removal in some places or during events.","evidenceIds":["e9","e10","e11"]},{"text":"If storage does not meet the rules, the City may set a term for its removal and then remove it ex officio at the client's cost.","evidenceIds":["e12"]}],"timing":[{"text":"Storage starts at the earliest five working days before the works, unless agreed otherwise.","evidenceIds":["e4"]},{"text":"Storage, including all waste, soil and material residues, ends five working days after the repair; the police or City contact may extend this.","evidenceIds":["e5","e6"]},{"text":"After one month of standstill, storage is removed from the public domain at once unless agreed otherwise.","evidenceIds":["e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"quantities":[{"text":"Five working days before and after; at least twice a week; one month standstill.","evidenceIds":["e4","e6","e9","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Ghent site could show the office's storage window and a twice-weekly waste pick-up reminder; Flie tracks no vehicles or locations.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2e5efb75-96bb-480c-8066-0756152ae4c4

- inputSha256: `7054d26b861ffa5668ba85e52a7d8c7db3ed64362978cf521806520c03eed21e`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (cited), ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","kind":"deadline","title":"Ghent NINF regulation, arts. 37.2-37.4 (repair terms): the client starts the definitive repair of the public domain immediately and at the latest within five working days after the works in the trench or pit (extendable with thorough reasons, such as weather, after consultation); where provisional repair applies it is carried out by the utility company or client within five working days after the end of the trench work; after a City warning about poor repair, which also counts as formal notice, the improved repair is done within ten working days unless agreed otherwise, and the client reports when it is done; where the City orders the definitive repair at the client's cost, it starts within ten working days after the trench works end","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"de opdrachtgever. Dit geldt tevens als formele ingebrekestelling."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De voorlopige herstelling wordt steeds uitgevoerd door het (nuts)bedrijf/ de opdrachtgever."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"voorlopig herstel uitgevoerd binnen de 5 werkdagen na het einde van het werk in de sleuf/put (tenzij"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Voorlopig herstel bij sleufwerken categorie 1 en 2 en specifieke werken worden aangevuld en"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verdicht worden met zandachtige grond (herbruik of geleverde zandachtige grond) van de onderkant"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of the works (and, for City-ordered repair, the City's contractor).","evidenceIds":["e1","e7"]},"action":{"text":"Carry out provisional, definitive and improved repairs within the set terms.","evidenceIds":["e1","e8","e6"]},"conditions":[{"text":"Provisional repair is always done by the utility company or client; for trench works of category 1 and 2 and specific works it is filled and compacted with sandy soil up to the top of the foundation.","evidenceIds":["e7","e9","e10"]},{"text":"A City warning about poor repair (with images) also counts as formal notice; the client reports when the improved repair is done.","evidenceIds":["e4","e5","e11"]}],"exceptions":[{"text":"The definitive-repair terms can be extended with thorough reasons (for example weather) and after consultation.","evidenceIds":["e3"]}],"timing":[{"text":"Definitive repair starts immediately and at the latest within five working days after the works in the trench or pit.","evidenceIds":["e1","e2"]},{"text":"Provisional repair at the end of the trench work within 5 working days, unless reasoned and in special circumstances.","evidenceIds":["e8"]},{"text":"Improved repair within ten working days after the City's warning, unless agreed otherwise.","evidenceIds":["e6"]},{"text":"Where the City orders definitive repair at the client's cost, it starts within ten working days after the trench works end.","evidenceIds":["e12"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"quantities":[{"text":"Five working days; ten working days.","evidenceIds":["e2","e8","e6","e12"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible due date for repair; dated photos already supported by work orders could document it.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-34213295-6ece-421d-85d7-f434d2cef4ab

- inputSha256: `34cdf5d9da39632c3cd5d762af448bf1dc20c4d6aa19a7149e0fee703577b7ac`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-e5ca61fa3cab9ad6b1f28a2b (context), ghent-infrastructure-works-regulation-2021/p-ced83d5701e6d405f71fa621 (cited), ghent-infrastructure-works-regulation-2021/p-bd63dec8d8070e34a4cbde92 (cited), ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-34213295-6ece-421d-85d7-f434d2cef4ab","kind":"obligation","title":"Ghent NINF regulation, art. 65, §§ 5-6 (chapter III): unless the college decides otherwise, the annual authorisation is valid from 1 January to 31 December and tacitly renewed; it is not transferable and lapses by law when the holder no longer carries out the works for which it was granted, where applicable on behalf of a utility company or public service","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ced83d5701e6d405f71fa621","quote":"§5. Tenzij anders bepaald door het college van burgemeester en schepenen, is de jaartoelating geldig\nvan 1 januari t.e.m. 31 december en wordt deze stilzwijgend verlengd."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-bd63dec8d8070e34a4cbde92","quote":"§6. De jaartoelating is niet overdraagbaar en vervalt van rechtswege wanneer de houder ervan de\nwerken waarvoor de jaartoelating verleend is, desgevallend in opdracht van een nutsmaatschappij of\nopenbare dienst, niet meer uitoefent."}],"actor":{"text":"The holder of an annual authorisation.","evidenceIds":["e1","e2"]},"action":{"text":"Holds an authorisation valid per calendar year and tacitly renewed, which it cannot transfer.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The college may decide otherwise on validity; the authorisation lapses by law when the holder no longer carries out the works concerned, where applicable for a utility company or public service.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Valid from 1 January to 31 December, tacitly renewed.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records."]}
```

## lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26

- inputSha256: `c1c5856f5f1e5d6157c8ccd64e00dd4476f1fbb8b15a22ad77d383b7a9057a28`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (cited), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26","kind":"reference","title":"Ghent NINF regulation, art. 69: the regulation enters into force on 1 April 2021 except chapter III (annual authorisation for certain utility and infrastructure works and signalling), whose commencement and any transitional rules the college sets, for example in relation to the expected amendment of the GIPOD decree; permits for utility and infrastructure works granted before 1 April 2021 remain valid unless a new decision is needed; the regulation is evaluated every two years, and art. 68 repeals the regulation on utility works of 24 June 2003","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating\nvoor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en\nschepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen\nvaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de\nuitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest\n(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit\nreglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De\nStad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds\nin uitvoering of concreet gepland zijn.\nTweejaarlijks wordt de werking van dit reglement geëvalueerd."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-447b5c75683b8eba0eaa4672","quote":"Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,\ngoedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding"}],"actor":{"text":"The City of Ghent (college of mayor and aldermen) and holders of utility and infrastructure works permits.","evidenceIds":["e1","e2"]},"action":{"text":"The regulation applies from 1 April 2021; the college sets when chapter III enters into force and may set transitional provisions.","evidenceIds":["e1"]},"exceptions":[{"text":"Permits for utility and infrastructure works granted before the entry into force remain valid unless a new decision is necessary, in which case the city aims at maximum continuity for works already in progress or concretely planned.","evidenceIds":["e2"]}],"timing":[{"text":"In force 1 April 2021 except chapter III; evaluated every two years; the 2003 utility-works regulation is repealed on entry into force.","evidenceIds":["e1","e2","e3"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","The college decision setting the commencement of chapter III was not found among the archived sources; it must be obtained before relying on any chapter III proposition (arts. 62-67). Follow-up 10 December 2026: still not archived (the city's regulation page lists only the 2021 regulation and the decision database was not reachable); the commencement stays unknown. This is missing information, not a conflict between legal sources, and Flie builds no rule from chapter III, so no open question is recorded.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records."]}
```

## lk-4009a054-2ed3-4733-ba50-b711010dfaa1

- inputSha256: `f791aa33681e707b0bbe7163f33e62d818a62f75ca0e814c62779fd64e7b3bf6`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-d1cfe907fdb9372241dc8396 (context), ghent-infrastructure-works-regulation-2021/p-e987cb01ddc1c9585b417abb (cited), ghent-infrastructure-works-regulation-2021/p-1b3a7fc699131a8d6edd6f5a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4009a054-2ed3-4733-ba50-b711010dfaa1","kind":"obligation","title":"Ghent NINF regulation, art. 63, § 3 (chapter III): works under an annual authorisation that cause traffic hindrance always need a signalling permit, unless other arrangements were made with the competent city service under the partly deviating provision of art. 21","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e987cb01ddc1c9585b417abb","quote":"§3. Voor werken met verkeershinder is altijd een signalisatievergunning vereist, tenzij er\nandersluidende afspraken zijn gemaakt met de bevoegde dienst van de Stad Gent zoals voorzien in\nde deels afwijkende bepaling onder artikel 21 van dit reglement."}],"actor":{"text":"The holder of an annual authorisation carrying out works with traffic hindrance.","evidenceIds":["e1"]},"action":{"text":"Obtains a signalling permit.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless other arrangements were made with the competent service of the City of Ghent as provided in the partly deviating provision under art. 21.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records."]}
```

## lk-43f2f1b0-24a0-4b20-983a-9f331671229f

- inputSha256: `3833893453dbef7ede4655d3fdcbaf31310544f9d7d67003bf6f637d98e03994`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (context), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (cited), ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (cited), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-43f2f1b0-24a0-4b20-983a-9f331671229f","kind":"reference","title":"Ghent NINF regulation, art. 66, §§ 3-4 (chapter III): the information duties of arts. 26.2 and 26.3 apply to works under an annual authorisation unless the college sets other conditions in it, and the general rules on execution of works (art. 28), working hours (art. 29) and site safety, hindrance-reduction and accessibility (art. 34) must also be strictly observed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-091a92886ab9536122b2c69e","quote":"§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van\nburgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-50ecfa17794aec7337e7f871","quote":"§4. De algemene bepalingen inzake de uitvoering van werken (artikel 28), de uren voor uitvoering\nvan de werken (artikel 29) en op het vlak van veiligheid van de werf, minderhinder-maatregelen en\ntoegankelijkheid (artikel 34) moeten ook in het kader van werken onder jaartoelating strikt nageleefd\nworden."}],"actor":{"text":"The holder of an annual authorisation carrying out works under it.","evidenceIds":["e1","e2"]},"action":{"text":"Complies with the information duties of arts. 26.2 and 26.3 and strictly with arts. 28 (general execution rules), 29 (hours) and 34 (site safety, hindrance reduction and accessibility).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The college may set other information conditions when granting the authorisation.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","Arts. 26, 28, 29 and 34 were not part of this batch and were read only for context: art. 26.3 requires, for category 3 and urgent works, a site board naming the client, a client phone number, the start date and expected end date, and a card to residents of nearby buildings at the latest on the start day; art. 29 (per the 6 December 2026 reading in the legal-sources register) sets working days 7:00-18:00. Their exact wording should be cited from their own passages."]}
```

## lk-4decdd2d-ec7a-4049-b184-138f9d1678ab

- inputSha256: `a0aebffb5bbd017d58da688501cba9f0999590b71aa2d0325424452f89a42313`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-35276fd92f53ec7f2720727f (context), ghent-infrastructure-works-regulation-2021/p-89a183b981e86cae49c23ccf (cited), ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (cited), ghent-infrastructure-works-regulation-2021/p-42ddf2911ac1140e0c8f1c06 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), road-works-signalling-ministerial-decree-1999/p-531bee79f0e545f0f4cac297 (context), road-works-signalling-ministerial-decree-1999/p-f700156632f75ea2e42c9cdd (cited), road-works-signalling-ministerial-decree-1999/p-b9f54714fe083f514e858f07 (context), road-works-signalling-ministerial-decree-1999/p-09163eaf5d12d26e7e46c833 (context), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (cited), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (context), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","kind":"deadline","title":"Ghent NINF regulation, art. 21 (signalling of works): the contractor submits its signalling plan (with diversions) for approval to the Ghent police or the City, which answer within one month for category 1 and 2 and specific works (except customer connections) and within five working days for category 3 works with traffic hindrance and customer connections (in Ghent without a guaranteed standard term); works start only after signalling under an approved plan; when signalling is missing or not compliant, the person responsible places or corrects it as soon as possible and at the latest within 1 hour if safety is at stake, or 24 hours otherwise, after notice by the City or police, failing which they may do it themselves and recover the costs; the signalling contact's name and phone number is shown past the works in yellow on a black board (ministerial decree of 7 May 1999), and under the Road Code (art. 78.1.1; in Flanders from 1 June 2027 Flemish traffic regulation art. 55) signalling is the duty of whoever carries out the works, with priority, prohibition, mandatory and parking signs only with the mayor's authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"indien van toepassing) ter goedkeuring voor bij de politie van de Stad Gent of de Stad Gent. De Stad"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"Gent/politie antwoordt binnen de maand nadat de signalisatie-aanvraag werd ingediend in het geval"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"antwoordt de Stad Gent binnen de vijf werkdagen nadat de signalisatie-aanvraag werd ingediend."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"mogen worden met een signalisatievergunning."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-395ec86b3b08b527bf0b65e8","quote":"b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e17","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."},{"id":"e18","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft."},{"id":"e19","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e20","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"2� de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1�."},{"id":"e21","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e22","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."}],"actor":{"text":"The contractor of the utility company or client (signalling plan); the person responsible for site signalling (corrections).","evidenceIds":["e1","e8"]},"action":{"text":"Obtain approval of the signalling plan before starting, and place or correct missing or non-compliant signalling within the set terms after notice.","evidenceIds":["e1","e7","e8"]},"conditions":[{"text":"Works may start only after the necessary signalling has been placed according to an approved signalling plan and after the other approvals and notifications.","evidenceIds":["e7"]},{"text":"The City may always require that certain category 3 works be carried out only with a signalling permit.","evidenceIds":["e6"]},{"text":"If the signalling is not put right within 1 hour or 24 hours, the City or police may place or remove it ex officio and the City may recover the costs, including administrative and staff costs.","evidenceIds":["e10","e11"]},{"text":"During the works the utility company or client has the site-signalling contact's name and phone number shown past the works, in yellow on a board with a black background, as the ministerial decree of 7 May 1999 requires; that decree has the contractor place the board between 50 m and 100 m past the work for its second-category works (roads above 50 km/h up to 90 km/h) and at most 30 m past it for third-category works (roads up to 50 km/h).","evidenceIds":["e13","e14","e15","e16"]},{"text":"Under the general road traffic regulation (art. 78.1.1), signalling works on the public road is the duty of whoever carries out the works, and priority, prohibition, mandatory, stopping and parking signs or temporary lane markings may be placed only with the authorisation of the mayor or the mayor's delegate (on roads other than motorways); in the Flemish Region the Flemish traffic regulation of 19 July 2024 repeats this in art. 55 and repeals the 1975 regulation (art. 61), both from 1 June 2027 (art. 62).","evidenceIds":["e17","e18","e19","e20","e21","e22"]}],"timing":[{"text":"The City or police answer a signalling request within one month for category 1 and 2 works and specific works (except customer connections), and within five working days for category 3 works with traffic hindrance and customer connections; Ghent does not guarantee that five-day standard term.","evidenceIds":["e2","e3","e4","e5"]},{"text":"After notice, signalling is placed or corrected as soon as possible and at the latest within 1 hour if safety is at stake, otherwise within 24 hours.","evidenceIds":["e8","e9","e10"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e12"]}],"quantities":[{"text":"One month; five working days; 1 hour; 24 hours.","evidenceIds":["e3","e4","e8","e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Ghent calls the signalling permit also an 'execution permit' (uitvoeringsvergunning) because it also governs occupation of the public domain and execution conditions.","For Flie: a site record could hold the approved signalling plan and permit dates entered by the office; a correction notice could be logged as a dated task. Flie does not apply for signalling permits.","Follow-up 2026-12-10: the ministerial decree of 7 May 1999 (`road-works-signalling-ministerial-decree-1999`, Justel consolidation; repealed for the Walloon Region from 1 March 2021), art. 78 of the Road Code of 1975 (`road-code-1975`) and the Flemish traffic regulation of 19 July 2024 (`flemish-traffic-regulation-government-decree-2024-07-19`, start moved to 1 June 2027) are now cited. Whether the ministerial decree of 1999 stays in force in Flanders once the 1975 regulation is repealed there, and whether a Flemish implementing decree replaces it, was not verified (Justel lists no implementing decree of the Flemish regulation). The SB 250 provision behind the 1-hour term is still not archived.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-56462e53-31b0-4239-975c-26c9e2bcf5c9

- inputSha256: `14ff753fcf925cd75ba07011db075e12cb1c2625ab6d7a94476e13ca4fd30ac2`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56462e53-31b0-4239-975c-26c9e2bcf5c9","kind":"obligation","title":"Ghent NINF regulation, art. 67 (chapter III): the college may amend an annual authorisation by reasoned decision when it does not fit certain works or signalling, and may amend, suspend or revoke it for repeated breaches of chapter III or other provisions of the regulation; suspension or revocation only after a notice of default by registered letter with e-mail copy and consideration of the holder's defence, which must reach the IPR in writing or electronically at the latest 30 calendar days after the (postal) date of the notice, the holder bearing the burden of proving timely filing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester en schepenen kan een jaartoelating op basis van een\ngemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor\nbepaalde werken en/of signalisatie.\nOnverminderd de toepassing van andere maatregelen of sancties binnen de bevoegdheden\nvan de Stad Gent, kunnen herhaalde inbreuken op onderhavig hoofdstuk aanleiding geven\ntot een wijziging, schorsing of opheffing van de jaartoelating op basis van een gemotiveerd\nbesluit van het college van burgemeester en schepenen.\nDe wijziging, schorsing of opheffing van de jaartoelating kan op basis van een gemotiveerd\nbesluit van het college van burgemeester en schepenen ook toegepast worden in geval van\nherhaalde inbreuken op andere bepalingen van dit reglement."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of\nopheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en\nkennisname van diens verweer, voor zover dit tijdig is ingediend. De ingebrekestelling gebeurt\nper aangetekend schrijven met e-mail kopie. Het verweer moet uiterlijk 30 kalenderdagen na\n(post)datum van de ingebrekestelling via schriftelijke of elektronische weg overgemaakt\nworden aan de bevoegde dienst (IPR). De bewijslast voor de tijdige indiening van het verweer\nna ingebrekestelling ligt bij de houder van de jaartoelating."}],"actor":{"text":"The holder of an annual authorisation facing amendment, suspension or revocation.","evidenceIds":["e2"]},"action":{"text":"May file a defence, in writing or electronically, with the competent IPR service after a notice of default, and bears the burden of proving that it was filed in time.","evidenceIds":["e2"]},"conditions":[{"text":"The college may amend the authorisation by reasoned decision when it is not or insufficiently tailored to certain works or signalling, and may amend, suspend or revoke it for repeated breaches of chapter III or of other provisions of the regulation.","evidenceIds":["e1"]},{"text":"Suspension or revocation only after a notice of default sent by registered letter with an e-mail copy, and after taking note of the holder's defence if filed in time.","evidenceIds":["e2"]}],"timing":[{"text":"Defence at the latest 30 calendar days after the (postal) date of the notice of default.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records."]}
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

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-1e42c036-4160-4262-9141-4c927da01c22, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-2e5efb75-96bb-480c-8066-0756152ae4c4, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-4decdd2d-ec7a-4049-b184-138f9d1678ab, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-1e42c036-4160-4262-9141-4c927da01c22, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-2e5efb75-96bb-480c-8066-0756152ae4c4, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-1e42c036-4160-4262-9141-4c927da01c22, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-2e5efb75-96bb-480c-8066-0756152ae4c4, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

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

### ghent-infrastructure-works-regulation-2021 p-9becce572637a1801859e112 (context by lk-1e42c036-4160-4262-9141-4c927da01c22)

```text
de contactgegevens van een of meerdere contactpersonen, ten laatste voor de start van de werken.
Als de Stad Gent tijdens de uitvoering van het werk een andere contactpersoon aanduidt, dan meldt
ze dit schriftelijk aan het nutsbedrijf/de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-b229b762b6d4de838b74b80e (cited by lk-1e42c036-4160-4262-9141-4c927da01c22)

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

### ghent-infrastructure-works-regulation-2021 p-3b4196d25a73748592b0b1aa (cited by lk-1e42c036-4160-4262-9141-4c927da01c22)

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

### ghent-infrastructure-works-regulation-2021 p-39707b1995b4e6735a36c357 (context by lk-1e42c036-4160-4262-9141-4c927da01c22)

```text
minderhinder-maatregelen en communicatie. Synergiën tussen werken worden maximaal aangemoedigd.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (context by lk-1e42c036-4160-4262-9141-4c927da01c22)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-1e42c036-4160-4262-9141-4c927da01c22)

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

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-1e42c036-4160-4262-9141-4c927da01c22)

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

### ghent-infrastructure-works-regulation-2021 p-e5ca61fa3cab9ad6b1f28a2b (context by lk-34213295-6ece-421d-85d7-f434d2cef4ab)

```text
§4. De Stad Gent kan bij de aanvrager of derden alle nuttige inlichtingen inwinnen om de aanvraag
te beoordelen, en legt de aanvraag binnen een streeftermijn van 30 dagen met een advies ten gronde
ter goedkeuring of weigering voor aan het college van burgemeester en schepenen.
```

### ghent-infrastructure-works-regulation-2021 p-ced83d5701e6d405f71fa621 (cited by lk-34213295-6ece-421d-85d7-f434d2cef4ab)

```text
§5. Tenzij anders bepaald door het college van burgemeester en schepenen, is de jaartoelating geldig
van 1 januari t.e.m. 31 december en wordt deze stilzwijgend verlengd.
```

### ghent-infrastructure-works-regulation-2021 p-bd63dec8d8070e34a4cbde92 (cited by lk-34213295-6ece-421d-85d7-f434d2cef4ab)

```text
§6. De jaartoelating is niet overdraagbaar en vervalt van rechtswege wanneer de houder ervan de
werken waarvoor de jaartoelating verleend is, desgevallend in opdracht van een nutsmaatschappij of
openbare dienst, niet meer uitoefent.
```

### ghent-infrastructure-works-regulation-2021 p-1f15bd5ebbd1be7af7dfe25e (context by lk-34213295-6ece-421d-85d7-f434d2cef4ab)

```text
Artikel 66. Voorwaarden voor het gebruik van de jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-58061a16b7c2c842845af468 (cited by lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9)

```text
Artikel 67. Maatregelen en sancties
Het college van burgemeester en schepenen kan een jaartoelating op basis van een
gemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor
bepaalde werken en/of signalisatie.
Onverminderd de toepassing van andere maatregelen of sancties binnen de bevoegdheden
van de Stad Gent, kunnen herhaalde inbreuken op onderhavig hoofdstuk aanleiding geven
tot een wijziging, schorsing of opheffing van de jaartoelating op basis van een gemotiveerd
besluit van het college van burgemeester en schepenen.
De wijziging, schorsing of opheffing van de jaartoelating kan op basis van een gemotiveerd
besluit van het college van burgemeester en schepenen ook toegepast worden in geval van
herhaalde inbreuken op andere bepalingen van dit reglement.
Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of
opheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en
kennisname van diens verweer, voor zover dit tijdig is ingediend. De ingebrekestelling gebeurt
per aangetekend schrijven met e-mail kopie. Het verweer moet uiterlijk 30 kalenderdagen na
(post)datum van de ingebrekestelling via schriftelijke of elektronische weg overgemaakt
worden aan de bevoegde dienst (IPR). De bewijslast voor de tijdige indiening van het verweer
na ingebrekestelling ligt bij de houder van de jaartoelating.
HOOFDSTUK IV. SLOTBEPALINGEN
```

### ghent-infrastructure-works-regulation-2021 p-d1cfe907fdb9372241dc8396 (context by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
§2. Tenzij anders bepaald, mag de jaartoelating enkel gebruikt worden voor de volgende innames:
a) Het uitvoeren van nuts- of infrastructuurwerken met een maximale opbraakzone van 3m² en
een maximumduur van 5 opeenvolgende werkdagen;
b) Het uitvoeren van nuts- en infrastructuurwerken zonder opbraak met een maximale inname
van 20m² en een maximumduur van 5 opeenvolgende werkdagen;
c) Het uitvoeren van onderhoudswerken met een maximale inname van 40m² en een
maximumduur van 5 opeenvolgende werkdagen.
```

### ghent-infrastructure-works-regulation-2021 p-e987cb01ddc1c9585b417abb (cited by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
§3. Voor werken met verkeershinder is altijd een signalisatievergunning vereist, tenzij er
andersluidende afspraken zijn gemaakt met de bevoegde dienst van de Stad Gent zoals voorzien in
de deels afwijkende bepaling onder artikel 21 van dit reglement.
```

### ghent-infrastructure-works-regulation-2021 p-1b3a7fc699131a8d6edd6f5a (context by lk-4009a054-2ed3-4733-ba50-b711010dfaa1)

```text
§4. Tenzij anders bepaald, mag de jaartoelating niet gebruikt worden voor het parkeren van
(werf)voertuigen.
```

### ghent-infrastructure-works-regulation-2021 p-a40fdfe94250776da4819ed5 (context by lk-43f2f1b0-24a0-4b20-983a-9f331671229f)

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

### ghent-infrastructure-works-regulation-2021 p-091a92886ab9536122b2c69e (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f)

```text
§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van
burgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt.
```

### ghent-infrastructure-works-regulation-2021 p-50ecfa17794aec7337e7f871 (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9)

```text
§4. De algemene bepalingen inzake de uitvoering van werken (artikel 28), de uren voor uitvoering
van de werken (artikel 29) en op het vlak van veiligheid van de werf, minderhinder-maatregelen en
toegankelijkheid (artikel 34) moeten ook in het kader van werken onder jaartoelating strikt nageleefd
worden.
Reglement over infrastructuur- en nutswerken in Gent - pag 51 van 56
```

### ghent-infrastructure-works-regulation-2021 p-35276fd92f53ec7f2720727f (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
termijn;
c. Als de opdrachtgever niet herstelde binnen de opgelegde termijn of als de opdrachtgever
slecht herstelde, dan laat de Stad Gent ambtshalve het herstel uitvoeren door een aannemer
aangesteld door de Stad Gent.
3. In beide gevallen van ambtshalve herstel:
• meldt de Stad Gent dit aan de opdrachtgever en stuurt bewijsmateriaal mee met duidelijke
foto’s;
• kan de Stad Gent haar gemaakte kosten (inclusief administratieve en personeelskosten)
verhalen op de opdrachtgever.
Afdeling 4. Begin en uitvoering van de werken
Interpretatieve nota Stad Gent
De Stad Gent kan binnen haar bevoegdheden, in het kader van het NINF-reglement en het minderhinder-beleid,
steeds voorwaarden opleggen of maatregelen/sancties toepassen die niet uitdrukkelijk voorzien zijn in de Code.
```

### ghent-infrastructure-works-regulation-2021 p-89a183b981e86cae49c23ccf (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Artikel 21. (Aanvraag) Signalisatie van werken
Interpretatieve nota Stad Gent
De ‘signalisatievergunning’ wordt door de Stad Gent ook aangeduid als ‘uitvoeringsvergunning’, omdat deze
vergunning naast de vereiste toelating voor tijdelijke signalisatie ook de toegestane inname van het openbaar
domein, minderhinder-maatregelen en andere uitvoeringsvoorwaarden regelt.
De bevoegde dienst is de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte (IPR).
Deels afwijkende bepaling Stad Gent
Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard
antwoordtermijn van 5 werkdagen. De snelle behandeling van signalisatieaanvragen voor dergelijke werken is
mede afhankelijk van verwachte hinder en de mate waarin nutsmaatschappijen en hun aannemers het NINF-
reglement en het minderhinder-beleid naleven. Er kunnen hieromtrent bilaterale afspraken gemaakt worden
met de bevoegde dienst. De Stad Gent kan steeds opleggen dat bepaalde werken categorie 3 enkel uitgevoerd
mogen worden met een signalisatievergunning.
De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen
indien van toepassing) ter goedkeuring voor bij de politie van de Stad Gent of de Stad Gent. De Stad
Gent/politie antwoordt binnen de maand nadat de signalisatie-aanvraag werd ingediend in het geval
van werken van categorie 1 en 2 en specifieke werken (met uitzondering van klantaansluitingen). In
Reglement over infrastructuur- en nutswerken in Gent - pag 22 van 56
het geval van categorie 3 werken met verkeershinder en in het geval van klantaansluitingen
antwoordt de Stad Gent binnen de vijf werkdagen nadat de signalisatie-aanvraag werd ingediend.
```

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
De signalisatie aanvraag mag parallel ingediend worden met de vraag* voor het werk. Voor
signalisatieaanvragen waarvoor de urgentie wordt vermeld in de vraag*, houdt de Stad Gent de
beoordelingsperiode zo kort mogelijk.
De aanvraag vermeldt o.a. ook:
• De naam van de opdrachtgever
• Het dossiernummer van de opdrachtgever
• de naam van de verantwoordelijke voor de aangebrachte signalisatie; een telefoonnummer dat
24 uur op 24 en 7 dagen op 7 bereikbaar is
• De aannemer en zijn/haar werfleider en hun coördinaten (naam, adres, telefoonnummer en/of
GSM nummer).
• de werfzone op plan met aanduiding van de laad- en loszones (in het geval van werken van
categorie 1 en 2 en specifieke werken)
• de aanduiding van de stapelruimte op plan (in het geval van werken van categorie 1 en 2 en
specifieke werken)
• voorstel van afspraken met de relevante diensten als de huisvuilophaling, het openbaar vervoer
of de noodhulp niet meer kan verzekerd worden door de omvang of door de aard van de werken
• hoe de signalisatie rekening houdt met het STOP-beginsel (art. 4, al. 2, 1° Mobiliteitsdecreet) en
voldoende duidelijk is voor de zwakke weggebruikers
• omleidingssignalisatie indien van toepassing. De aanvraag doet hiervoor een voorstel.
• Voorstel van startdatum en duur van de werken
```

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
In de signalisatievergunning voor werken kan de Stad Gent onder meer opnemen:
• specifieke 'minder hinder' voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden,
• Een tijdsvenster voor de uitvoering van werken. Dit tijdsvenster en het tijdsvenster in het
antwoord*** op de vraag* (van zodra gekend) worden op elkaar afgestemd.
• Bijzondere voorwaarden voor de uitvoering van de werken.
De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd
signalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken
(art.17), …) en meldingen zijn gebeurd.
De signalisatievergunningverlener (of de contactpersoon van de Stad Gent na overleg met de
vergunningverlener) kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij
bezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en
de aannemer past de signalisatie onmiddellijk aan.
Tijdens de duur van de werken zorgt het nutsbedrijf / de opdrachtgever ervoor dat het aanspreekpunt
werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het
werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende
het signaleren van werken en verkeersbelemmeringen op de openbare weg).
Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen
werd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de
Reglement over infrastructuur- en nutswerken in Gent - pag 23 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals
bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de
melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd
gebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve
plaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf). Bij acute veiligheidsproblemen
kan de Stad Gent ook onmiddellijk ambtshalve optreden.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs
en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-42ddf2911ac1140e0c8f1c06 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Artikel 22. Jaarvergunning voor signalisatie
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De jaarvergunning voor signalisatie wordt geregeld in
Hoofdstuk III van dit reglement(Jaartoelating voor bepaalde nuts- en infrastructuurswerken en signalisatie).
(…)
```

### road-works-signalling-ministerial-decree-1999 p-531bee79f0e545f0f4cac297 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in ��n richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER", van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3� Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
3.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
3.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan be�nvloeden.
3.2.1� Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf de inrichting geplaatst op de plaats waar het werk begint; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, mag onder het gevaarsbord aangebracht worden indien tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid vereiste.
Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31, of een beter aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2� Signalisatie ter plaatse aan het begin van het werk :
```

### road-works-signalling-ministerial-decree-1999 p-f700156632f75ea2e42c9cdd (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.2.3� Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
```

### road-works-signalling-ministerial-decree-1999 p-b9f54714fe083f514e858f07 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 4. Werken van 3e categorie.
4.1. Werken die het verkeer sterk hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat ten minste een rijstrook of de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan.
4.1.1� Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.1.2� Signalisatie ter plaatse aan het begin van het werk :
a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, wordt geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal lichten mag niet kleiner zijn dan drie.
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in ��n richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de opstelling van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER" van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag vervangen worden door of aangevuld met de inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.1.3� Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
```

### road-works-signalling-ministerial-decree-1999 p-09163eaf5d12d26e7e46c833 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
4.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
4.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan be�nvloeden.
4.2.1� Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting, aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.2.2� Signalisatie ter plaatse aan het begin van het werk :
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag vervangen worden door of aangevuld met een inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.2.3� Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
```

### road-works-signalling-ministerial-decree-1999 p-395ec86b3b08b527bf0b65e8 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt een gang aangebracht langsheen het volledige werk van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
```

### road-works-signalling-ministerial-decree-1999 p-60f4bf01e0b014bb43515700 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 5. Werken van 4e categorie.
5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen.
5.1.1� signalisatie op afstand :
een verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op 50 m v��r het begin van het werk.
5.1.2� signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit moet aan het begin van het werk geplaatst worden. Er moet ten minste ��n oranjegeel knipperlicht op de inrichting geplaatst worden.
5.1.3� zijdelingse signalisatie :
a) Langsheen het werk wordt een gang aangebracht van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
b) De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt, wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit en op gepaste manier verlicht.
Wanneer verkeerskegels worden gebruikt, hebben zij een minimale hoogte van 0,40 m.
c) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
d) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of gele lampen.
5.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
```

### road-code-1975 p-b3f415516615927788474732 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
77.8. <Ingevoegd bij KB 1997-07-16/32, art. 14, 2�; Inwerkingtreding : 01-10-1997> Een dambordmarkering die bestaat uit witte vierkanten, mag op de grond worden aangebracht.
[3 Zij bakent af:
- de bijzonder overrijdbare bedding voorbehouden aan voertuigen van geregelde diensten voor gemeenschappelijk vervoer,
- de plaats die deze beddingen met elkaar verbindt of het begin of einde aankondigt van die bedding,
- een overweg.]3
Stilstaan en parkeren op deze markering is verboden.
----------
(1)<W 2022-05-15/07, art. 12, 099; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-07-30/21, art. 26, 100; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-07-30/21, art. 27, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK IV. - ALLERHANDE BEPALINGEN.
```

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 78. SIGNALEREN VAN WERKEN EN VERKEERSBELEMMERINGEN.
78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert.
Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :
- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;
- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft.
De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden.
78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze be�indigd zijn.
78.2. De verkeersbelemmeringen moeten worden gesignaleerd :
- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;
- hetzij door hem die de belemmering in het leven geroepen heeft.
Ingeval deze laatste in gebreke blijft, neemt de overheid die het beheer van de openbare weg heeft, deze verplichting op zich; de kosten die hieruit voortvloeien kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
Art. 78_WAALS_GEWEST.
<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>
```

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1� ze kunnen de bestuurders verblinden;
2� ze kunnen de bestuurders in dwaling brengen;
3� ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4� ze kunnen van ver met verkeersborden worden verward;
5� ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1� tot en met 4�, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1� de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2� de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1�.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn be�indigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1� de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2� diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 60. Het is verboden:
1� de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2� luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

