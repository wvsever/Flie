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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 }
]
```

## lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e

- inputSha256: `fbd7ff4acf08ad988a3db111fe31990a9b647dbcb76e8c7f8d4a423e35bb2cea`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-4ea9edbadbadbd84d0be1c26 (context), ghent-infrastructure-works-regulation-2021/p-af2f6ba40463dfd35af265d6 (cited), ghent-infrastructure-works-regulation-2021/p-1674e4b145961627904ea04d (context), ghent-infrastructure-works-regulation-2021/p-7c1a42bba8555b215941cff1 (cited), ghent-infrastructure-works-regulation-2021/p-65b3ff26a99451306139a728 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-de75be82bbcf7048db669568 (context), ghent-infrastructure-works-regulation-2021/p-7d5f3879af7dfd1d60e2cb62 (context), ghent-infrastructure-works-regulation-2021/p-b4b24f13cfd99b433ab47082 (cited), ghent-infrastructure-works-regulation-2021/p-0c2e7b89bbd9259900032dbf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e","kind":"exception","title":"Ghent NINF regulation, art. 5 (blocking period, sperperiode): after category 1 works nobody may carry out new works for 2 years where the surface was only restored to its original state, or 5 years after a (re)design of the public domain or after an upgraded surface above a (synergy) utility work, the latter provided the synergy request was launched again (art. 13.3); exceptions to the ban are urgent works, customer connections for individual homes (later only unforeseeable ones), unforeseeable customer connections for others and extension or reinforcement works following unforeseeable specific customer requests, each to be notified or requested to the City; the City judges specific works and category 1 or 2 borings case by case, and the college may very exceptionally allow a further derogation for sufficiently reasoned public interest; the City may not refuse a work solely because of the blocking period where, for a (re)design of domain to be added to the public domain, its permit did not require the utilities of all utility companies to be laid and the client shows that the work is therefore needed (art. 5.3, point 3)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode is de periode na uitvoering van werken van categorie 1 waarin niemand nieuwe"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"werken mag uitvoeren."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode geldt 2 jaar na een (synergie)werk aan nutsinfrastructuur waarbij slechts een deel"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode geldt 5 jaar na het werk:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"a. bij een (her)inrichtingswerk van het openbaar domein."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode start (ook bij een gefaseerd werk) na voorlopige oplevering (inclusief alle"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"ingebruikname van dit werk (het vroegste van beide). Als een sperperiode geldt, start ze automatisch."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"1. Op het verbod om tijdens de sperperiode een werk uit te voeren, gelden volgende uitzonderingen"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"a) Dringende werken (art. 50.5);"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"b) Klantaansluitingen voor individuele woningen;"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"c) Onvoorzienbare klantaansluitingen (art. 53) andere dan voor individuele woningen;"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"d) Uitbreidingswerken of verzwaringswerken ten gevolge van onvoorzienbare specifieke"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"Als een opdrachtgever een beroep doet of wil doen op een van onderstaande uitzonderingen, dan"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"moet hij dit werk melden of aanvragen bij de Stad Gent (art. 17-18)."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"2. Voor specifieke werken (art. 50.6) en voor boringen van categorie 1 of 2, beoordeelt de Stad Gent"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"hoogst uitzonderlijk ook een afwijking op de sperperiode toestaan als de noodzaak hiertoe in relatie tot het"},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"klantaansluitingen (art. 53) voor individuele woningen tot de hier beschreven uitzondering"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"b. bij het opwaarderen van de bovenbouw boven een (synergie)werk aan nutsinfrastructuur (niet"},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"Voorwaarde is dat de synergie-aanvraag opnieuw gelanceerd werd (art. 13.3)."},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"louter hersteld in oorspronkelijke toestand) omdat de domeinbeheerder beslist mee te gaan in"},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"3. Als de Stad Gent, bij een (her)inrichtingswerk van domein dat zal toegevoegd worden aan het"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"openbaar domein, in de gepaste vergunning geen verplichting opnam tot aanleg van de"},{"id":"e24","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"nutsvoorzieningen van alle nutsbedrijven die actief zijn in de Stad Gent (die nutsbedrijven waaraan"},{"id":"e25","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"het daardoor nodig is om het werk uit te voeren binnen de sperperiode, dan mag de Stad Gent op"},{"id":"e26","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"de vraag* voor het werk geen negatief antwoord*** geven louter omwille van de sperperiode."},{"id":"e27","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b4b24f13cfd99b433ab47082","quote":"Een klantaansluiting of specifieke (klant)aanvraag is onvoorzienbaar als er geen akkoord is tussen de"}],"actor":{"text":"Anyone carrying out works in a Ghent street under a blocking period (the text says nobody, 'niemand', may carry out new works), including clients and their contractors; a client relying on an exception notifies or requests the work to the City; the City and its college decide on derogations.","evidenceIds":["e1","e2","e13","e14","e16"]},"action":{"text":"Do not carry out new works during the blocking period unless an exception applies and the work is notified or requested to the City.","evidenceIds":["e1","e2","e8","e13","e14"]},"conditions":[{"text":"The blocking period lasts 2 years after a (synergy) utility work where only part of the surface was opened and restored to its original state.","evidenceIds":["e3"]},{"text":"It lasts 5 years after the work (a) for a (re)design of the public domain, or (b) where the surface above a (synergy) utility work is upgraded (not merely restored to its original state) because the road manager decides to join in coordination with the utility company's works; case (b) applies on condition that the synergy request was launched again (art. 13.3).","evidenceIds":["e4","e5","e19","e21","e20"]}],"exceptions":[{"text":"Urgent works.","evidenceIds":["e8","e9"]},{"text":"Customer connections for individual homes; once utilities and GIPOD support it, only unforeseeable connections for individual homes.","evidenceIds":["e10","e17"]},{"text":"Unforeseeable customer connections other than for individual homes, and extension or reinforcement works following unforeseeable specific customer requests.","evidenceIds":["e11","e12","e27"]},{"text":"Specific works and category 1 or 2 borings are assessed by the City case by case.","evidenceIds":["e15"]},{"text":"The college may very exceptionally allow a further derogation if the need is sufficiently reasoned in relation to public utility or general interest.","evidenceIds":["e16"]},{"text":"Where, for a (re)design of domain to be added to the public domain, the City did not include in the relevant permit an obligation to lay the utilities of all utility companies active in Ghent, and the client shows that it is therefore necessary to carry out the work within the blocking period, the City may not give a negative answer to the request for the work solely because of the blocking period (art. 5.3, point 3).","evidenceIds":["e22","e23","e24","e25","e26"]}],"timing":[{"text":"The blocking period starts automatically after provisional acceptance or the record of commissioning of the work, whichever is earlier (art. 5.1).","evidenceIds":["e6","e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e18"]}],"quantities":[{"text":"2 years or 5 years.","evidenceIds":["e3","e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The start rule for the blocking period is in art. 5.1 (same passage as the durations). Art. 5.2 (p-1674e4b145961627904ea04d) governs making blocking periods known and is not a claim of this record: as long as blocking periods cannot be entered in GIPOD, the City keeps a digital list of the blocking periods of all works and sends it yearly to the clients, who pass the full lists to their contractors; once they can be entered, each client enters the start and end of the blocking period of its own works in GIPOD as soon as the work is provisionally accepted.","For Flie: a planner could see an office-entered note that a Ghent street is under a blocking period until a date; Flie does not import GIPOD blocking periods.","Not stated in the claims: works in the blocking period without a positive answer to the request or without notification, or wrongly carried out in the blocking period despite notification, are enforced under art. 20 (art. 5.4, p-65b3ff26a99451306139a728); art. 20 was not analysed here.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and -b), condition 2 and the title now state that the 5-year period after an upgraded surface applies only if the synergy request was launched again (art. 13.3), art. 5.3, point 3 (no refusal solely because of the blocking period) is an exception, and the limitation saying art. 5.2 was not read is corrected. Quotations re-checked against the archived text.","The categories of works, urgent works (art. 50.5) and specific works (art. 50.6) are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf). Art. 53 (p-b4b24f13cfd99b433ab47082, e27) defines when a customer connection or specific customer request is unforeseeable: in essence, where there is no agreement between the customer and the utility company at the time of the synergy request (for works that open only part of the surface and restore it to its original state) or at the last consultation meeting before the works (for a (re)design or a work with an upgraded surface); no separate record states art. 53.","LR5 improvement 2026-12-24: after two Opus final reviews, the actor now names everyone carrying out works, since art. 5 says nobody may carry out new works in the blocking period (claude-w25-rev-a f1), and a DEPENDS_ON link to the art. 50 definitions and a pointer to the art. 53 definition are added (claude-w25-rev-b f1). Quotations re-read against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e1","e9","e15"],"note":"The blocking period follows 'werken van categorie 1', and the exceptions refer to urgent works (art. 50.5) and specific works (art. 50.6); these are defined in art. 50, recorded in the target."}]}
```

## lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d

- inputSha256: `39fcd9f8a2a2f2e8c46cac7ed0c5c09c4d27f97d7d23c11d6ad2c85e293d08bd`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-28c65a554e44af7eabfbf693 (cited), ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (cited), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d","kind":"obligation","title":"Ghent NINF regulation, art. 38 (storage): the site zone may not be used to park passenger cars, and site vans or trucks may stand in it only if needed for the works and in line with the permit; materials, unregistered vehicles and equipment are stored on public domain only in the zones shown in the valid signalling plan, stacked in a safe place set in consultation with the City's contact person or the police, and secured and signalled as their permission requires; storage may start at the earliest five working days before the works and ends (including all waste, soil and residues) five working days after the repair; after one month of standstill storage is removed at once; non-reusable materials are removed at least twice a week and the public domain is free of them during weekends and holidays, more often where the City requires; non-compliant storage may be removed ex officio at the client's cost after a set term has passed, and at once in an acute safety problem","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De werfzone mag niet gebruikt worden voor het parkeren van personenvoertuigen. Het stallen van werfwagens"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Materialen voor de werken (zoals buizen, kabels,…), niet ingeschreven voertuigen, toestellen e.d."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"mogen slechts op het openbaar domein gestockeerd worden in de zones zoals aangegeven in het"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De stockage kan ten vroegste vijf werkdagen voor de aanvang van de werken beginnen, tenzij anders"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"afgesproken. De stockage (inclusief alle vuilnis, aarde, resten van materialen enz.) wordt beëindigd"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"vijf werkdagen na het uitvoeren van het herstel van de werken. Deze termijn kan mits toelating van"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Bij langdurig stilleggen van de werken (na 1 maand stilstand) wordt de stockage onmiddellijk"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"(lichte vrachtwagens of vrachtwagens) binnen de werfzone kan enkel indien dit noodzakelijk is voor de"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"De materialen worden op een veilige plaats gestapeld in afwachting van hergebruik of wegname."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"Deze plaats wordt bepaald in overleg met de contactpersoon van de Stad Gent of de politie."},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"de politie of de contactpersoon van de Stad Gent verlengd worden. De stockage wordt beveiligd en"},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"gesignaleerd conform de toelating afgeleverd door de politie of de contactpersoon van de Stad Gent."},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"verwijderd van het openbaar domein, tenzij anders afgesproken en voor zover in overeenstemming"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"met de signalisatievergunning (indien van toepassing)."},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-40ebc12a29a94fcbca3a6684","quote":"acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen."},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"uitvoering van de werken en voor zover dit conform is met de verleende vergunning. Zoniet moet er reglementair"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28c65a554e44af7eabfbf693","quote":"geparkeerd worden op een andere plaats."},{"id":"e24","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."}],"actor":{"text":"The utility company or client of works in Ghent and its contractor.","evidenceIds":["e9","e1"]},"action":{"text":"Store materials and park site vehicles on the public domain only as permitted, and clear storage and waste within the set terms.","evidenceIds":["e2","e3","e5"]},"conditions":[{"text":"The site zone may not be used to park passenger cars; site vans or trucks may stand there only if needed for the works and in line with the permit; otherwise vehicles must be parked lawfully elsewhere (Ghent interpretative note).","evidenceIds":["e1","e8","e22","e23"]},{"text":"Materials, unregistered vehicles and equipment are stored on public domain only in the zones of the valid signalling plan.","evidenceIds":["e2","e3"]},{"text":"The materials are stacked in a safe place pending reuse or removal; that place is set in consultation with the City's contact person or the police.","evidenceIds":["e14","e15"]},{"text":"The storage is secured and signalled in line with the permission given by the police or the City's contact person.","evidenceIds":["e16","e17"]},{"text":"Non-reusable materials are removed at least twice a week unless agreed otherwise, and the public domain is free of them during weekends and holiday periods; the City may require more frequent or daily removal in some places or during events.","evidenceIds":["e9","e10","e11"]},{"text":"If storage does not meet the rules, the City may summon the client to remove it within a set term and, if it is not removed by then, have it removed ex officio and recover the costs (including administrative costs) from the client; in an acute safety problem the City may have the storage removed ex officio at once.","evidenceIds":["e12","e20","e21"]}],"timing":[{"text":"Storage starts at the earliest five working days before the works, unless agreed otherwise.","evidenceIds":["e4"]},{"text":"Storage, including all waste, soil and material residues, ends five working days after the repair; the police or City contact may extend this.","evidenceIds":["e5","e6"]},{"text":"After one month of standstill, storage is removed from the public domain at once, unless agreed otherwise and in so far as this is in line with the signalling permit (if applicable).","evidenceIds":["e7","e18","e19"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e24"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e13"]}],"quantities":[{"text":"Five working days before and after; at least twice a week; one month standstill.","evidenceIds":["e4","e6","e9","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a Ghent site could show the office's storage window and a twice-weekly waste pick-up reminder; Flie tracks no vehicles or locations.","LR5 improvement 2026-12-24: after a blind Opus initial review (claude-w25-rev-a), the safe stacking place set with the City's contact person or the police, the securing and signalling of the storage, the signalling-permit proviso to removal after a standstill and the immediate ex officio removal in an acute safety problem are added from art. 38. Quotations re-checked against the archived text.","The parking rule comes from the Ghent interpretative note to art. 38 and concerns use of the site zone; it is kept in this record because the whole record concerns use of the site zone and public domain for the works. Working hours on working days are in lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75.","LR5 improvement 2026-12-24: after two Opus final reviews, the instruction to park lawfully elsewhere is added to the parking rule (claude-w25-rev-a f1, claude-w25-rev-b f1) and the art. 59 meaning of working day is stated (claude-w25-rev-b f2). Quotations re-read against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-63a7db1e-f6e3-462a-96eb-43baf5e67963

- inputSha256: `2775f37cbf59e6a5e3503e1bc66df9495c9b4b4bd4d071bf26700840a085cecb`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context), walloon-planning-code-codt-regulatory-part-fr/p-4eb7062e9e764f9c68aa0ce1 (context), walloon-planning-code-codt-regulatory-part-fr/p-2cfce0f63a3b626e66afea44 (cited), walloon-planning-code-codt-regulatory-part-fr/p-7bec84aa95e0e1d7c3f6f32d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63a7db1e-f6e3-462a-96eb-43baf5e67963","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definition 1° for the nomenclature: a technical cabinet is a cabinet installed near a telecommunication antenna or antenna site holding the technical elements needed for it to work, such as power distribution, back-up batteries, transmission elements and cooling systems, including its support, and the cabinets for the transport, distribution and private connections of electricity and gas holding the technical elements those installations need, such as gas pressure-reduction or connection cabinets, low- and medium-voltage electricity connection or switching cabinets, telecommunication cabinets and electricity and gas charging points","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"Au sens de la présente nomenclature, on entend par :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"télécommunication, des bornes de rechargement en électricité et en gaz ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e10","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e11","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e12","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-2cfce0f63a3b626e66afea44","quote":"Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025"}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e2"]},"action":{"text":"Read 'technical cabinet' in the nomenclature with this definition.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Antenna cabinets: a cabinet installed near a telecommunication antenna or antenna site, holding the technical elements needed for the antenna or antenna site to work properly (such as power distribution, back-up batteries, transmission elements and cooling systems), including its support.","evidenceIds":["e2","e3","e4","e8"]},{"text":"Energy cabinets: cabinets for the transport, distribution and private connections of electricity and gas holding the technical elements needed for those installations to work properly, such as gas pressure-reduction or connection cabinets, low- and medium-voltage electricity connection or switching cabinets, telecommunication cabinets and electricity and gas charging points.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e9"]},{"text":"The Justel consolidation updated to 12 October 2026 shows the decree of 10 April 2025 as the last Walloon act amending art. R.IV.1-1 (see limitations).","evidenceIds":["e10","e11","e12"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Split in LR5 from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1; passages: p-f96512b5e0e375bbdfa7fc53, p-10683a9cccc0438d9f27f8ff.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: none beyond a reference for office-entered notes on network or charging-point cabinets on Walloon sites; Flie does not decide permit consequences.","LR5 improvement 2026-12-24: split from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, which joined two unrelated, independently amendable definitions (1° technical cabinet, 16° high flood-risk zone), as a blind Opus initial review (claude-w25-rev-a) found; this record holds definition 1°. The flood-risk definition is in lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff. Quotations re-checked against the archived text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1, claude-w25-rev-b f1), limitation 0 now records what the Justel consolidation updated to 12 October 2026 shows for art. R.IV.1-1. Quotations re-read against the archived texts.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1","evidenceIds":["e2"],"note":"Atomic successor: definition 1° (technical cabinet)."}]}
```

## lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff

- inputSha256: `32a9ee21177974f06eb3f74cc8ea23f542061b4efe9852940fce4a04543eb0c7`
- dependencyDigests: `{"lk-dec778f0-b293-434c-b543-173c452ff437": "ea558585360c4ebb96eb1ff20f7993152ffacf589604a8988a440b613db3350b"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9b0a102d692cf54184863bc5 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-ff2c376e8a080c62277ca7c2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context), walloon-planning-code-codt-regulatory-part-fr/p-4eb7062e9e764f9c68aa0ce1 (context), walloon-planning-code-codt-regulatory-part-fr/p-2cfce0f63a3b626e66afea44 (cited), walloon-planning-code-codt-regulatory-part-fr/p-7bec84aa95e0e1d7c3f6f32d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definition 16° for the nomenclature: a zone subject to a high flood risk means that the zone of acts and works lies wholly or partly in a high-risk zone for watercourse overflow or on a high-risk concentrated-runoff axis identified in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code; in the Wallex consolidation of the table many rows (headings B, C, E to J, L to P, T, U, V, X and Y) apply only where the acts and works are not in such a zone","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"Au sens de la présente nomenclature, on entend par :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout ou en partie dans une"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa élevé par ruissellement concentré identifié dans la"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"cartographie de l’aléa d’inondation adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"implantées les installations visées par la nomenclature ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e11","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e12","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-2cfce0f63a3b626e66afea44","quote":"Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025"}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e2"]},"action":{"text":"Read 'zone subject to a high flood risk' in the nomenclature with this definition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"High flood risk: the zone of acts and works lies wholly or partly in a high-risk zone for watercourse overflow or a high-risk concentrated-runoff axis identified in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code.","evidenceIds":["e2","e3","e4"]},{"text":"The 'zone of acts and works' used in definition 16° is defined in definition 15°: the geographic perimeter in which the acts and works are carried out or the installations covered by the nomenclature are placed.","evidenceIds":["e8","e9"]},{"text":"In the Wallex consolidation of the table, many rows carry the situation condition that the acts and works are not located in a zone subject to a high flood risk, so their exemption or limited-impact status does not hold inside such a zone; the condition appears in rows under headings B, C, E to J, L to P, T, U, V, X and Y.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e5"]},{"text":"Rows U1, V1 and V2, which carry the flood condition, apply only from 1 July 2025 (art. 7, para. 2).","evidenceIds":["e10"]},{"text":"The Justel consolidation updated to 12 October 2026 shows the decree of 10 April 2025 as the last Walloon act amending art. R.IV.1-1 (see limitations).","evidenceIds":["e11","e12","e13"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: the rows that carry the high-flood-risk situation condition were counted in the Wallex consolidation (a text search of the extracted table, between 55 and 60 occurrences at the second reading of 10 December 2026, not about 70 as first noted); the list of headings is a navigation aid and each row must be read in the original. The flood-risk map itself is outside this source.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Split in LR5 from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1; passages: p-9b0a102d692cf54184863bc5, p-7239f1abcd0bd6ab4f3e6465.","For Flie: a Walloon site could carry an office-entered flag that the work zone is in a high flood-risk zone, taken from the official map; Flie does not look it up or decide permit consequences.","LR5 improvement 2026-12-24: split from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, which joined two unrelated, independently amendable definitions (1° technical cabinet, 16° high flood-risk zone), as a blind Opus initial review (claude-w25-rev-a) found; this record keeps definition 16° with the rows that carry the flood-zone situation condition. The technical-cabinet definition is in lk-63a7db1e-f6e3-462a-96eb-43baf5e67963. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1 and f2), definition 15° (zone of acts and works) is stated with a DEPENDS_ON link to lk-dec778f0-b293-434c-b543-173c452ff437, the 1 July 2025 start of rows U1, V1 and V2 is recorded, and limitation 0 now records what the Justel consolidation updated to 12 October 2026 shows. Quotations re-read against the archived texts.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1","evidenceIds":["e2"],"note":"Atomic successor: definition 16° (zone subject to a high flood risk) and the rows that carry it as a situation condition."},{"type":"DEPENDS_ON","target":"lk-dec778f0-b293-434c-b543-173c452ff437","evidenceIds":["e2","e8"],"note":"Definition 16° is built on the 'zone d'actes et travaux', defined in definition 15°, recorded in the target."}]}
```

## lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40

- inputSha256: `c034253877c53c8d2736d10d45d2d33c720577612bc7bf9ab20b3efddd0854ba`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40","kind":"obligation","title":"Ghent NINF regulation, art. 28: for category 1 works a works diary (dagboek van de werken) is always available for inspection on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Artikel 28. Algemene bepalingen bij de uitvoering van de werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Not named in the text: The sentence names no actor; it stands in art. 28 (general provisions on the execution of the works) among execution rules, after a sentence addressed to the contractor ('De aannemer handelt volgens de gemaakte afspraken').","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a works diary available for inspection on site.","evidenceIds":["e3"]},"conditions":[{"text":"Only for category 1 works.","evidenceIds":["e3"]}],"timing":[{"text":"Always ('steeds'); the text sets no other time limit.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passages: p-7ef260ef3c287ae5df51e714, p-6d7c6a72b01f5aaf54291b50.","Who keeps the diary and what it must contain are not stated in this sentence. Category 1 works are defined in art. 50.1 (an area of more than 50 m² or a length of more than 100 running metres opened, or a boring of more than 50 running metres), recorded in lk-8b58749c-7629-4e66-9b84-b9833325cadf.","For Flie: a site diary could be compiled from existing time and work-order records and shown on site; Flie does not decide the works category.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined art. 9 with the art. 28 site rules; this record states the art. 28 works-diary rule for category 1 works, with the actor left as unnamed in the text. Quotations re-checked against the archived text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1, claude-w25-rev-b f1), a DEPENDS_ON link to the art. 50 category definitions replaces the 'not analysed' limitation.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 28 works diary on site for category 1 works."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e3"],"note":"The rule applies to 'werken categorie 1', defined in art. 50, recorded in the target."}]}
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

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-7d5f3879af7dfd1d60e2cb62 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
Artikel 52. Einde van de werken
Reglement over infrastructuur- en nutswerken in Gent - pag 44 van 56
Het einde van de werken is het moment dat de toezichter van de opdrachtgever en de aannemer in
onderling overleg vaststellen dat het werk gedaan is en de hinder afgelopen is.
```

### ghent-infrastructure-works-regulation-2021 p-b4b24f13cfd99b433ab47082 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
Artikel 53. Onvoorziene klantaansluiting/specifieke (klant)aanvraag
Een klantaansluiting of specifieke (klant)aanvraag is onvoorzienbaar als er geen akkoord is tussen de
klant en het nutsbedrijf op het moment van de synergie-aanvraag voor een werk/synergiewerk aan
nutsinfrastructuur waarbij: 1) slechts een deel van de bovenbouw wordt opengebroken en 2) de
bovenbouw enkel wordt hersteld in oorspronkelijke toestand (niet opgewaardeerd). Bij
klantaansluitingen of specifieke (klant)aanvragen die op datzelfde moment gekend zijn, maar
waarover nog geen akkoord is, wordt besproken hoe dit zal worden aangepakt.
Een klantaansluiting of specifieke (klant)aanvraag is onvoorzienbaar als er geen akkoord is tussen de
klant en het nutsbedrijf op het moment van de laatste overlegvergadering over een werk
voorafgaand aan de aanvang der werken, in het geval van:
• een (her)inrichtingswerk van het openbaar domein. Dit kan ook gaan over de (her)inrichting van
een deel van het openbaar domein (bijvoorbeeld nieuw voetpad)
• een werk/synergiewerk aan nutsinfrastructuur waarbij de bovenbouw wordt opgewaardeerd
(niet louter hersteld in oorspronkelijke toestand).
Bij klantaansluitingen of specifieke (klant)aanvragen die op datzelfde moment gekend zijn, maar
waarover nog geen akkoord is, bespreken de opdrachtgever en de Stad Gent hoe dit zal worden
aangepakt.
```

### ghent-infrastructure-works-regulation-2021 p-0c2e7b89bbd9259900032dbf (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e)

```text
Artikel 54. Openbaar domein
Onder openbaar domein verstaan we in deze code:
openbaar domein of domein met openbaar karakter (bijvoorbeeld buurtwegen) of nog over te dragen
openbaar domein (bijvoorbeeld verkavelingen)
```

### ghent-infrastructure-works-regulation-2021 p-6a5946ba62e3cd1bf8af7a09 (context by lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d)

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

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d)

```text
Artikel 58. Werk
1. het aanvoeren en stockeren van materialen, niet-ingeschreven voertuigen, toestellen en
dergelijke meer, op of over het openbaar domein;
2. het aanleggen, verwijderen, uitbreiden, verplaatsen, vernieuwen, herstellen en/of onderhouden
van (nuts)voorzieningen (inclusief overkoppelingen, (huis)aansluitingen) en (gemeentelijke)
infrastructuurwerken, in, op, onder of over het openbaar domein
3. het verwijderen van alle vuilnis, aarde, resten van materialen en dergelijke meer, naar aanleiding
van de werken, van de werf en van het openbaar domein.
```

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-247d1d59-02b3-4305-bbd2-a7f5a9e5048d)

```text
Artikel 60. Bijlage met relevante wetgeving – leidraden
Standaardbestek 250 voor de wegenbouw : http://wegenenverkeer.be/documenten
Vademecum voetgangersvoorzieningen : http://wegenenverkeer.be/documenten/vademecum-
voetgangersvoorzieningen
Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare domein
https://wegenenverkeer.be/sites/awv/files/docs/MOW_MIN_2010_02_bis%5B1%5D.pdf (vermeld
in art. 15 en 28)
B.Vl.Reg. 08.01.2016 houdende goedkeuring van het technisch reglement voor de distributie van gas
in het Vlaamse Gewest (TRDG), B.S., 07.04.2016 Inforum 299682 (http://www.vreg.be/nl/technische-
reglementen):
Reglement over infrastructuur- en nutswerken in Gent - pag 46 van 56
“Art. III.3.3.23. Na goedkeuring van de offerte voor een eenvoudige aansluiting spreken de
aanvrager en de aardgasdistributienetbeheerder een uitvoeringsdatum af, waarbij de aanvrager
kan eisen dat de uitvoering gebeurt binnen vijftien werkdagen na de betaling. Enkel in
uitzonderlijke omstandigheden en na motivatie, kan de aardgasdistributienetbeheerder van die
termijn afwijken. (…)
```

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-bb75009463a6ed7e01954542 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-db7958dccc94889f3bb6142e (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-10683a9cccc0438d9f27f8ff (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-6f266f555cdf152b9d260ab3 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### walloon-planning-code-codt-regulatory-part-fr p-f952b1e481a4bb2b78a3091a (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Banque de données Justel
Dossier numéro : 2016122250
Haut de la page
Haut de la page
```

### walloon-planning-code-codt-regulatory-part-fr p-ff44a6af6ee89c51aaa36904 (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Titre
2017A70033
22 DECEMBRE 2016. - Code wallon du développement territorial - Partie règlementaire(NOTE : Consultation des versions antérieures à partir du 03-04-2017 et mise à jour au 12-10-2026)
Source: Service public de Wallonie
Publication: 3 avril 2017
Numéro: 2017A70033
page: 47208
Dossier numéro: 2016-12-22/50
Entrée en vigueur : 1 juin 2017
33 versions archivées
24 arrêtés d'exécution
```

### walloon-planning-code-codt-regulatory-part-fr p-56e578bbbfaf18d896967136 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Table des matières
```

### walloon-planning-code-codt-regulatory-part-fr p-45053659d0e8a837dfd01550 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. R.IV.1-1.[1 Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme ;
2° sont d'impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
Ne sont pas exonérés du permis d'urbanisme les actes et travaux qui visent la :
1° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe et qui se situent dans une zone de protection au sens de l'article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe d'un bien repris pastillé à l'inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d'un bien immobilier qui relève du petit patrimoine populaire et qui bénéficie ou qui a bénéficié de l'intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme du fonctionnaire délégué visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire du fonctionnaire délégué visé
a) à l'article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l'article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif du fonctionnaire délégué s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
```

### walloon-planning-code-codt-regulatory-part-fr p-ef1159c30b54c887428bef6a (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
4° espace de cours et jardins : l'espace au sol à vocation d'agrément lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué : a) soit, d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu ; b) soit, d'un jardin qui est l'espace végétalisé ; c) soit, d'une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes de télécommunications ou d'installations de télédistribution, de fibre optique, de transport et de distribution d'électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les concentrateurs, l'éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l'égouttage interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d'abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le transport et la distribution d'eau potable, d'électricité ou de gaz naturel ou pour l'épuration des eaux ;
11° unité fonctionnelle : un ensemble d'éléments qui sont situés à proximité l'un de l'autre et qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement, contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d'un volume isolé, situé sur la même propriété que le bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu'une véranda et qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture. " ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible puissance, de taille réduite et de portée limitée, comprenant différents éléments tels qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne, des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de communications électroniques public, qui peut être équipé d'une ou plusieurs antennes à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il s'agisse d'un réseau mobile ou fixe ;
15° zone d'actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d'inondation : la zone d'actes et travaux est située en tout ou en partie dans une zone d'aléa élevé par débordement de cours d'eau ou axe d'aléa élevé par ruissellement concentré identifié dans la cartographie de l'aléa d'inondation adoptée par l'autorité de bassin en application de l'article D.53-2 du livre II du Code de l'environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l'article 2.15.3 du Code de la route.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)
".]1
----------
(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>
```

### walloon-planning-code-codt-regulatory-part-fr p-cc2f3631fa45e2e0dcd6ad0e (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. R.IV.1-1_COMMUNAUTE_GERMANOPHONE.
Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme;
2° sont d'impact limité au sens des articles D.IV.15 et D.IV.48;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
[3 ...]3
[1 [3 ...]3]1
[2 Les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme [3 du Gouvernement]3 visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire [3 du Gouvernement]3 visé à l'article D.IV.16, alinéa 1er, 3° et 2°, si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif [3 du Gouvernement]3 s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution.]2
[2 Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
[4 2.1 bâtiment : construction autonome couverte accessible aux humains et appropriée ou destinée à protéger des humains, des animaux ou des objets;]4
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l'espace au sol [4 ...]4 lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué :
a) soit d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu,
```

### walloon-planning-code-codt-regulatory-part-fr p-4eb7062e9e764f9c68aa0ce1 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Urbanisme Avis d'annonce de projet (Erratum, voir M.B. 28-02-2020, p. 12090)
Annexe 24 (remplace l'annexe 26 du Code du Développement territorial) :
Urbanisme - Avis d'enquête publique (Erratum, voir M.B. 28-02-2020, p. 12092)
Annexe 25 (remplace l'annexe 27 du Code du Développement territorial) :
Aménagement du territoire Avis d'enquête publique (Erratum, voir M.B. 28-02-2020, p. 12094)]1
----------
(1)<ACG 2019-12-19/34, art. 90, 007; En vigueur : 01-01-2020>
(2)<ACG 2021-07-01/10, art. 4, 015; En vigueur : 01-09-2021>
(3)<ACG 2021-07-01/10, art. 19, 015; En vigueur : 01-09-2021>
(4)<ACG 2021-07-01/10, art. 20, 015; En vigueur : 01-09-2021>
(5)<ACG 2021-07-01/10, art. 21, 015; En vigueur : 01-09-2021>
(6)<ACG 2023-01-26/19, art. 10, 023; En vigueur : 01-02-2023>
(7)<ACG 2023-01-26/19, art. 11, 023; En vigueur : 01-02-2023>
(8)<ACG 2023-01-26/19, art. 12, 023; En vigueur : 01-02-2023>
```

### walloon-planning-code-codt-regulatory-part-fr p-2cfce0f63a3b626e66afea44 (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Fiche des modifications
Arrêté communauté germanophone du 27-08-2026 publié le 12-10-2026
Article modifié : R.IV.63-1
Arrêté région wallonne du 16-07-2026 publié le 30-07-2026
Article modifié : R.I.12-8
Arrêté région wallonne du 16-07-2026 publié le 30-07-2026
Articles modifiés :
R.IV.25-1; R.IV.25-2
Arrêté communauté germanophone du 04-12-2025 publié le 10-06-2026
Article modifié : R.IV.22-2
Arrêté région wallonne du 13-05-2026 publié le 27-05-2026
Articles modifiés :
R.I.13-1; R.IV.26-1; R.IV.26-2; R.IV.26-3; R.IV.30-1; R.IV.30-2; R.IV.30-3; R.IV.32-2; R.IV.37-1; R.IV.113/1-1; R.VIII.17; N29
Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025
Article modifié : R.IV.1-1
Arrêté région wallonne du 28-08-2025 publié le 22-09-2025
Articles modifiés :
R.IV.26-1; R.IV.26-3; R.IV.28-2; R.IV.30-1; R.IV.30-3; N4; N5; N5/1; N6; N7; N8; N9; N10; N11; N15
Arrêté région wallonne du 10-04-2025 publié le 29-04-2025
Articles modifiés :
```

### walloon-planning-code-codt-regulatory-part-fr p-7bec84aa95e0e1d7c3f6f32d (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
R.IV.1-1; R.IV.4-3; R.IV.35-1
Arrêté région wallonne du 25-04-2024 publié le 30-07-2024
Articles modifiés :
R.0.1-1; R.I.3-1.; R.I.11-3; R.I.11-4; R.I.11-5; R.I.11-7; R.I.12.2; R.I.12.4; R.i.12.5; R.i.12.7; ; R.II.45.4; R.II.47; R.II.49.1; R.II.49.2; R.II.50.1; R.II.51.1; R.II.52.1; R.II.66.1; R.IV.4-9; R.IV-66.1; R.IV.66.2; R.IV.97.1; R.V.1-1; R.V.4-1; R.VI.17.1; R.VI.25.2; R.VI.25.2; R.VI.29.1; R.VI.32.2; R.VI.51-1; R.VI.51-2; R.VI.51.3; R.VI.56-1; R.VI.56-2; R.VI.57-1; R.VI.57-2; R.VI.57-4; R.VI.57-5; R.VI.59-1; R.VII.3-1; R.VII.3-2
Articles modifiés :
R.VIII.4.1; R.VIII.8.1; R.VIII.10.1; R.VIII.31.1; R.VIII.33.1; R.VIII.34.2
Articles modifiés :
R.0.1-1; R.0.1-2; R.I.2-1; R.I.5-1; R.I.5-2; R.I.5-3; R.I.5-4; R.I.5-6; R.I.6-2; R.1.6-5; R.1.10-2; R.I.10-3; R.1.10-4; R.I.12-1; R.I.12-2; R.I.12-3; R.I.12-4; R.I.12-5; R.I.12-6; R.13-1
Articles modifiés :
R.II.21-9/1; R.II.33-1; R.II.33-2; R.II.36-3; R.II.36-5; R.II.36-6; R.II.36-10; R.II.37-11; R.II.42-1; R.II.45-1; R.II.54/4-1- R.II.54/5-2; R.II.54/7-; R.II.54/8-1; R.II.54/9-1- R.II.54/11; R.III.3-1; R.IV.1-1; R.IV.1-2; R.IV.4-1; R.IV.4-2; R.IV.4-5; R.IV.4-6; R.IV.4-7-R.IV.4-11; R.IV.22-1-R.IV.22-3; R.IV.26-1-R.IV.26-3; R.IV.30-1; R.IV.30-3; R.IV.35-1; R.IV.40-1; R.IV.45-2; R.IV.45-3; R.IV.54-1-R.IV.54.3; R.IV.54/2-1-R.IV.54/2-4; RIV.54/3-1
Articles modifiés :
RIV.54/5-1; R.IV.66-1; R.IV.69-1; R.IV.97-1; R.V.1-1; R.V.1-2; R.V.1-5; R.V.2-1; R.V.2-2; R.V.3-1; R.V.7-1; R.V.16/2-1-R.V.16/2-3; R.V.16/5-1; R.V.16/6-1; R.V.16/7-1; R.V.16/8-1; R.V.19-3; R.V.19-7; R.V.19-11; R.VI.59-1; R.VII.3-1-R.VII.3-2; R.VII.19-1-R.VII.19-2; R.VIII.5/4-1; R.VIII.5/11-1; R.VIII.12-1; R.VIII.31-1; R.VIII.33-1 ; R.VIII.40-1-R.VIII.45-1; R.VIII.54-1
Arrêté communauté germanophone du 18-04-2024 publié le 28-05-2024
Articles modifiés :
R.0.1-1; R.0.1-2; R.I.6-1; R.I.6-2; R.I.6-3; R.I.6-4; R.I.6-5
Articles modifiés :
RII.21-11; RII.36-5; RII.36-11; RII.37-14; RII.45-1; RII.57-1-; RII.57-1-3; RII.57-3-1- RII.57-3-2; RII.57-7-1; RII.57-9-1; R.IV.1-1; R.IV.1-2; R.IV.4-1; R.IV.4-3; R.IV.26-1; R.IV.26-2; R.IV.26-3; R.IV.28-1; R.IV.28-2; R.IV.35-1; R.IV.40-1; R.IV.45-5; R.IV.54-4; R.IV.54-5; R.IV.60-1; R.IV.72-1; R.IV.73-1; R.IV.73-1-1; R.IV.73-1-2; R.IV.109.5-1-R.IV.109.11-1; R.IV.109.7-1; R.VII.1ter-1; R.VII.1ter-2; R.VII.4-1; R.VII.18-1; R.VII.18-2
Articles modifiés :
R.VII.18-3; R.VIII.7-1; N
Articles modifiés :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9b0a102d692cf54184863bc5 (cited by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-ff2c376e8a080c62277ca7c2 (context by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-af2e06d7753d513165101bb0 (context by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7239f1abcd0bd6ab4f3e6465 (cited by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8b00f5507d8df4d335200e61 (context by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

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

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

