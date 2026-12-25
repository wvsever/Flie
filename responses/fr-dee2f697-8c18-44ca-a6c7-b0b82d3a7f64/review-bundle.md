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
  "seconds": 14.8,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 }
]
```

## lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e

- inputSha256: `b557b75e37dabeeafe4d875f2dd67083cb1c213adf7e447c5e7a16c9a80cc7a5`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-4ea9edbadbadbd84d0be1c26 (context), ghent-infrastructure-works-regulation-2021/p-af2f6ba40463dfd35af265d6 (cited), ghent-infrastructure-works-regulation-2021/p-1674e4b145961627904ea04d (context), ghent-infrastructure-works-regulation-2021/p-7c1a42bba8555b215941cff1 (cited), ghent-infrastructure-works-regulation-2021/p-65b3ff26a99451306139a728 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-de75be82bbcf7048db669568 (context), ghent-infrastructure-works-regulation-2021/p-7d5f3879af7dfd1d60e2cb62 (context), ghent-infrastructure-works-regulation-2021/p-b4b24f13cfd99b433ab47082 (cited), ghent-infrastructure-works-regulation-2021/p-0c2e7b89bbd9259900032dbf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e","kind":"exception","title":"Ghent NINF regulation, art. 5 (blocking period, sperperiode): after category 1 works nobody may carry out new works for 2 years where the surface was only restored to its original state, or 5 years after a (re)design of the public domain or after an upgraded surface above a (synergy) utility work, the latter provided the synergy request was launched again (art. 13.3); exceptions to the ban are urgent works, customer connections for individual homes (later only unforeseeable ones), unforeseeable customer connections for others and extension or reinforcement works following unforeseeable specific customer requests, each to be notified or requested to the City; the City judges specific works and category 1 or 2 borings case by case, and the college may very exceptionally allow a further derogation for sufficiently reasoned public interest; the City may not refuse a work solely because of the blocking period where, for a (re)design of domain to be added to the public domain, its permit did not require the utilities of all utility companies to be laid and the client shows that the work is therefore needed (art. 5.3, point 3)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode is de periode na uitvoering van werken van categorie 1 waarin niemand nieuwe"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"werken mag uitvoeren."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode geldt 2 jaar na een (synergie)werk aan nutsinfrastructuur waarbij slechts een deel"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode geldt 5 jaar na het werk:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"a. bij een (her)inrichtingswerk van het openbaar domein."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"De sperperiode start (ook bij een gefaseerd werk) na voorlopige oplevering (inclusief alle"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"ingebruikname van dit werk (het vroegste van beide). Als een sperperiode geldt, start ze automatisch."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"1. Op het verbod om tijdens de sperperiode een werk uit te voeren, gelden volgende uitzonderingen"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"a) Dringende werken (art. 50.5);"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"b) Klantaansluitingen voor individuele woningen;"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"c) Onvoorzienbare klantaansluitingen (art. 53) andere dan voor individuele woningen;"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"d) Uitbreidingswerken of verzwaringswerken ten gevolge van onvoorzienbare specifieke"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"Als een opdrachtgever een beroep doet of wil doen op een van onderstaande uitzonderingen, dan"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"moet hij dit werk melden of aanvragen bij de Stad Gent (art. 17-18)."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"2. Voor specifieke werken (art. 50.6) en voor boringen van categorie 1 of 2, beoordeelt de Stad Gent"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"hoogst uitzonderlijk ook een afwijking op de sperperiode toestaan als de noodzaak hiertoe in relatie tot het"},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7c1a42bba8555b215941cff1","quote":"klantaansluitingen (art. 53) voor individuele woningen tot de hier beschreven uitzondering"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"b. bij het opwaarderen van de bovenbouw boven een (synergie)werk aan nutsinfrastructuur (niet"},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"Voorwaarde is dat de synergie-aanvraag opnieuw gelanceerd werd (art. 13.3)."},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-af2f6ba40463dfd35af265d6","quote":"louter hersteld in oorspronkelijke toestand) omdat de domeinbeheerder beslist mee te gaan in"},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"3. Als de Stad Gent, bij een (her)inrichtingswerk van domein dat zal toegevoegd worden aan het"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"openbaar domein, in de gepaste vergunning geen verplichting opnam tot aanleg van de"},{"id":"e24","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"nutsvoorzieningen van alle nutsbedrijven die actief zijn in de Stad Gent (die nutsbedrijven waaraan"},{"id":"e25","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"het daardoor nodig is om het werk uit te voeren binnen de sperperiode, dan mag de Stad Gent op"},{"id":"e26","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-65b3ff26a99451306139a728","quote":"de vraag* voor het werk geen negatief antwoord*** geven louter omwille van de sperperiode."},{"id":"e27","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b4b24f13cfd99b433ab47082","quote":"Een klantaansluiting of specifieke (klant)aanvraag is onvoorzienbaar als er geen akkoord is tussen de"}],"actor":{"text":"Anyone carrying out works in a Ghent street under a blocking period (the text says nobody, 'niemand', may carry out new works), including clients and their contractors; a client relying on an exception notifies or requests the work to the City; the City and its college decide on derogations.","evidenceIds":["e1","e2","e13","e14","e16"]},"action":{"text":"Do not carry out new works during the blocking period unless an exception applies and the work is notified or requested to the City.","evidenceIds":["e1","e2","e8","e13","e14"]},"conditions":[{"text":"The blocking period lasts 2 years after a (synergy) utility work where only part of the surface was opened and restored to its original state.","evidenceIds":["e3"]},{"text":"It lasts 5 years after the work (a) for a (re)design of the public domain, or (b) where the surface above a (synergy) utility work is upgraded (not merely restored to its original state) because the road manager decides to join in coordination with the utility company's works; case (b) applies on condition that the synergy request was launched again (art. 13.3).","evidenceIds":["e4","e5","e19","e21","e20"]}],"exceptions":[{"text":"Urgent works.","evidenceIds":["e8","e9"]},{"text":"Customer connections for individual homes; once utilities and GIPOD support it, only unforeseeable connections for individual homes.","evidenceIds":["e10","e17"]},{"text":"Unforeseeable customer connections other than for individual homes, and extension or reinforcement works following unforeseeable specific customer requests.","evidenceIds":["e11","e12","e27"]},{"text":"Specific works and category 1 or 2 borings are assessed by the City case by case.","evidenceIds":["e15"]},{"text":"The college may very exceptionally allow a further derogation if the need is sufficiently reasoned in relation to public utility or general interest.","evidenceIds":["e16"]},{"text":"Where, for a (re)design of domain to be added to the public domain, the City did not include in the relevant permit an obligation to lay the utilities of all utility companies active in Ghent, and the client shows that it is therefore necessary to carry out the work within the blocking period, the City may not give a negative answer to the request for the work solely because of the blocking period (art. 5.3, point 3).","evidenceIds":["e22","e23","e24","e25","e26"]}],"timing":[{"text":"The blocking period starts automatically after provisional acceptance or the record of commissioning of the work, whichever is earlier (art. 5.1).","evidenceIds":["e6","e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e18"]}],"quantities":[{"text":"2 years or 5 years.","evidenceIds":["e3","e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The start rule for the blocking period is in art. 5.1 (same passage as the durations). Art. 5.2 (p-1674e4b145961627904ea04d) governs making blocking periods known and is not a claim of this record: as long as blocking periods cannot be entered in GIPOD, the City keeps a digital list of the blocking periods of all works and sends it yearly to the clients, who pass the full lists to their contractors; once they can be entered, each client enters the start and end of the blocking period of its own works in GIPOD as soon as the work is provisionally accepted.","For Flie: a planner could see an office-entered note that a Ghent street is under a blocking period until a date; Flie does not import GIPOD blocking periods.","Not stated in the claims: works in the blocking period without a positive answer to the request or without notification, or wrongly carried out in the blocking period despite notification, are enforced under art. 20 (art. 5.4, p-65b3ff26a99451306139a728); art. 20 was not analysed here.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and -b), condition 2 and the title now state that the 5-year period after an upgraded surface applies only if the synergy request was launched again (art. 13.3), art. 5.3, point 3 (no refusal solely because of the blocking period) is an exception, and the limitation saying art. 5.2 was not read is corrected. Quotations re-checked against the archived text.","The categories of works, urgent works (art. 50.5) and specific works (art. 50.6) are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf). Art. 53 (p-b4b24f13cfd99b433ab47082, e27) defines when a customer connection or specific customer request is unforeseeable: in essence, where there is no agreement between the customer and the utility company at the time of the synergy request (for works that open only part of the surface and restore it to its original state) or at the last consultation meeting before the works (for a (re)design or a work with an upgraded surface); no separate record states art. 53.","LR5 improvement 2026-12-24: after two Opus final reviews, the actor now names everyone carrying out works, since art. 5 says nobody may carry out new works in the blocking period (claude-w25-rev-a f1), and a DEPENDS_ON link to the art. 50 definitions and a pointer to the art. 53 definition are added (claude-w25-rev-b f1). Quotations re-read against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e1","e9","e15"],"note":"The blocking period follows 'werken van categorie 1', and the exceptions refer to urgent works (art. 50.5) and specific works (art. 50.6); these are defined in art. 50, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e18"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. The narrower exception for customer connections follows only once the utilities and GIPOD support it (art. 5.3), a moment the archive does not date. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-073f965b-5781-45e3-93d2-c8779cd1e480

- inputSha256: `ba365fac12780bf1eeecdc48b4d6038d153914fc50a3c0ec991f22f7b4da13bd`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (context), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (cited), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-073f965b-5781-45e3-93d2-c8779cd1e480","kind":"obligation","title":"Ghent NINF regulation, art. 28 (general execution rules): the contractor respects and keeps intact the infrastructure present (of utility companies, the domain manager and third parties); existing sewers, utility lines, (inspection) pits and house connections stay intact and may be moved or adapted only with the prior permission of the owner and/or manager; directional stones, frames, street pots, covers and marker posts met are left in place or, if they had to be removed temporarily, put back at the right level or coordinates; frames and street pots are placed so that normal operation of the devices is guaranteed; problems with other parts of the infrastructure are reported at once to the utility company concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de\ndomeinbeheerder, van derden, …) en houdt deze intact."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het\nverleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar\nen/of beheerder."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan\nlaat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,\nvermeld op de aanduidingsplaat, indien het voor de uitvoering van de werken noodzakelijk was ze\ntijdelijk te verwijderen."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De omkaderingen (ook onderkaders) en straatpotten worden zodanig\ngeplaatst, dat een normale bediening van de toestellen gewaarborgd is."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Ontmoet hij problemen met"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-62f487df23fefa1bfcb408c2","quote":"andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende\nnutsbedrijf."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor carrying out utility or infrastructure works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Respects and keeps intact the infrastructure present (of utility companies, the domain manager, third parties).","evidenceIds":["e1"]},"conditions":[{"text":"Existing sewers, utility lines, (inspection) pits and house connections stay intact; moving or adapting them is allowed only with the prior permission of the owner and/or manager.","evidenceIds":["e2"]},{"text":"Directional stones, frames, street pots, covers and marker posts encountered are left in place or, if removing them temporarily was necessary for the works, put back at the right level or according to the right coordinates stated on the marker plate; frames (also sub-frames) and street pots are placed so that normal operation of the devices is guaranteed.","evidenceIds":["e3","e4"]},{"text":"When the contractor meets problems with other parts of the infrastructure, it contacts the utility company concerned immediately.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation; a company could keep these as standard work-order instructions for Ghent street works.","Art. 66, § 4 (chapter III) requires art. 28 to be strictly observed also for works under an annual authorisation (see lk-43f2f1b0-24a0-4b20-983a-9f331671229f); chapter III enters into force on a date the college sets (art. 69), which is not archived.","Drainage and gullies (art. 28) are in lk-183630c5-a94a-4d04-82ee-8005ba758735; execution under the works-request answer, the SB 250 and the permit conditions is in lk-04d5daca-752d-4658-b269-b0ad20372bf1.","LR5 improvement 2026-12-24: split from the compound record lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined independently amendable art. 28 rules (protection of existing infrastructure, drainage, and execution under the works-request answer, the SB 250 and the conditions of the applicable permits); this record states only the protection of existing infrastructure and street fittings, with the operation of frames and street pots and the duty to contact the utility company, which the original omitted. Quotations re-checked against the archived PDF.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9","evidenceIds":["e1"],"note":"Atomic successor: protection of existing infrastructure and street fittings (art. 28)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e7"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-08ca0413-c76e-4895-a19a-2ace8dc20689

- inputSha256: `0c4337367c87b79bd50ce9f1a34cff03d45f600a80b9fc4fc72b780ed0b176de`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (cited), ghent-infrastructure-works-regulation-2021/p-62a490f95b10d816b2de4e54 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08ca0413-c76e-4895-a19a-2ace8dc20689","kind":"threshold","title":"Ghent NINF regulation, art. 39.1: when underground cables and pipes are laid, a cover of at least 60 cm is provided, unless legislation provides an explicit exception or the City of Ghent permits an exception after a request (vraag*) of the client; for utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, 'vraag' is read as 'announcement of works' (art. 61, footnote *)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,\ntenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de\nopdrachtgever toestemming geeft voor uitzondering."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The text is passive; it concerns whoever lays underground cables and pipes in the Ghent public domain (the client and its contractor).","evidenceIds":["e1"]},"action":{"text":"Lay underground cables and pipes with a cover of at least 60 cm.","evidenceIds":["e1"]},"exceptions":[{"text":"Not where legislation provides an explicit exception, or where the City permits an exception after a request (vraag*) of the client.","evidenceIds":["e1"]},{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (as amended by art. 9 of the decree of 16 March 2012), the terms 'vraag'/'vragen' in the Code are read as 'announcement of works' (art. 61, footnote *).","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"quantities":[{"text":"Cover at least 60 cm.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The sentence after the cover rule says that house connections are made according to the rules of the art (passage p-b8cc7d3dc0d64284db57099c); whether this displaces the 60 cm cover for house connections is not stated. The interpretative note to art. 39.1 defines 'rules of the art' broadly (European and Belgian law, standards, technical specifications, reference specifications and craft customs).","Which legislative exceptions to the cover exist was not researched.","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e3"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0

- inputSha256: `af74d67a178d2d9bffc4988756846d32136fe49cfa971ed2b83debd0085bb8be`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0","kind":"obligation","title":"Ghent NINF regulation, arts. 28 and 29 (Ghent supplementary provisions): in school environments and on major school cycle routes, site transport is avoided at school start and end times (school days 7:30-8:30 and 15:30-16:30, Wednesday 11:30-12:30); exceptionally this may be departed from with the City's agreement after prior discussion with the competent service and with the necessary flanking measures to guarantee the safety of pedestrians and cyclists","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en\neinduren van de scholen (d.i. op schooldagen tussen 7u30 en 8u30, tussen 15u30 en 16u30 uur en op woensdag\ntussen 11u30 en 12u30)."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Uitzonderlijk kan hiervan afgeweken worden mits akkoord van de Stad Gent na\nvoorafgaande bespreking met de bevoegde dienst en mits de nodige flankerende maatregelen om de veiligheid\nvan voetgangers en fietsers te garanderen."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en\neinduren van de scholen, zoals nader bepaald onder artikel 29."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e4"]},"action":{"text":"Avoid site transport in school environments and on major school cycle routes at school start and end times.","evidenceIds":["e3","e1"]},"conditions":[{"text":"School times are school days 7:30-8:30 and 15:30-16:30, and Wednesday 11:30-12:30.","evidenceIds":["e1"]}],"exceptions":[{"text":"Exceptionally, with the City's agreement after prior discussion with the competent service and with the necessary flanking measures to guarantee pedestrian and cyclist safety.","evidenceIds":["e2"]},{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e6","e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"quantities":[{"text":"School times 7:30-8:30, 15:30-16:30 and Wednesday 11:30-12:30.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e3","e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e7"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0c8add47-2095-4c99-b972-a5fb1f539d60

- inputSha256: `fa20c1f667f002ea2a4bbd363f4b024f8f5ce8c4addfdecdeb0625d360b0d7ad`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (cited), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0c8add47-2095-4c99-b972-a5fb1f539d60","kind":"obligation","title":"Ghent NINF regulation, art. 26 (Ghent supplementary provision on information of residents): an additional residents' letter is delivered for connections, house connections and other works that belong to the same permitted development or project but follow in a later phase and can therefore be taken for new works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Een bijkomende bewonersbrief moet bedeeld worden bij koppelingen, huisaansluitingen en andere werken die\ntot dezelfde vergunde aanleg of project behoren maar in een latere fase volgen en daardoor als nieuwe werken\ngeïnterpreteerd kunnen worden."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde\ntermijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The provision uses passive wording and does not name who delivers the letter; it concerns utility and infrastructure works in Ghent other than urgent works and category 3 works not part of a wider project or development.","evidenceIds":["e1","e2"]},"action":{"text":"Deliver an additional residents' letter for the later-phase works.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to connections, house connections and other works that belong to the same permitted development or project but follow in a later phase and can therefore be interpreted as new works.","evidenceIds":["e1"]},{"text":"For category 1 and 2 and specific works, the principles of this supplementary provision apply unless the permit or prior agreements with the City provide otherwise (art. 26.2).","evidenceIds":["e3"]},{"text":"Other or additional conditions on information and communication may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e4"]},{"text":"The City may refuse the start of the works or stop them if the information duty is not fulfilled.","evidenceIds":["e5"]}],"exceptions":[{"text":"Urgent works and category 3 works that are not part of a wider project or development follow adapted rules (art. 26.3; see lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-de8ffefa-90f8-4c80-a518-632270a82272 and lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d).","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e6"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The provision states no term for the additional letter; whether the 7-calendar-day term for works affecting mobility or accessibility (lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15) or the 48-hour term of art. 26.2 (lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75) applies to it is not stated and stays unknown.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the additional residents' letter for later-phase works). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e6"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-183630c5-a94a-4d04-82ee-8005ba758735

- inputSha256: `7474514029d25cc0c99c67dbaec4900686746d2e9487b83c8df36fc09b36744c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (cited), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-183630c5-a94a-4d04-82ee-8005ba758735","kind":"obligation","title":"Ghent NINF regulation, art. 28 (general execution rules): drainage is safeguarded at all times, and gullies must therefore stay free at all times, with specific attention when cleaning the road, storing, dewatering, executing and finishing the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-62f487df23fefa1bfcb408c2","quote":"Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.\nHieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij\nbemalingen, bij uitvoering en bij het beëindigen van de werken."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor carrying out utility or infrastructure works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Safeguards drainage at all times and keeps gullies free.","evidenceIds":["e1"]},"conditions":[{"text":"Specific attention when cleaning the road, during storage, dewatering, execution and finishing of the works.","evidenceIds":["e1"]}],"timing":[{"text":"At all times; the regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e1","e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation; a company could keep these as standard work-order instructions for Ghent street works.","Art. 66, § 4 (chapter III) requires art. 28 to be strictly observed also for works under an annual authorisation (see lk-43f2f1b0-24a0-4b20-983a-9f331671229f); chapter III enters into force on a date the college sets (art. 69), which is not archived.","The drainage sentence names no actor; this record reads it as addressed to the contractor, like the surrounding sentences of art. 28 ('De aannemer respecteert ...').","Protection of existing infrastructure is in lk-073f965b-5781-45e3-93d2-c8779cd1e480; execution under the works-request answer, the SB 250 and the permit conditions is in lk-04d5daca-752d-4658-b269-b0ad20372bf1.","LR5 improvement 2026-12-24: split from the compound record lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined independently amendable art. 28 rules (protection of existing infrastructure, drainage, and execution under the works-request answer, the SB 250 and the conditions of the applicable permits); this record states only drainage and gullies. Quotations re-checked against the archived PDF.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9","evidenceIds":["e1"],"note":"Atomic successor: drainage and gullies (art. 28)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e2"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-242db395-7219-482f-860d-5e32f7751679

- inputSha256: `4f3156990cbfbae9c0b0d558d543c11b9a48f8c80e8dec45802744b8ade84c28`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-242db395-7219-482f-860d-5e32f7751679","kind":"obligation","title":"Ghent NINF regulation, art. 29 (Ghent supplementary provision): the start-up of works, including placing the necessary signalling, takes place outside peak hours, taking into account the reasonably expected morning and evening peaks (usually 7:00-9:00 and 16:30-18:30), except at locations where the start-up causes no traffic hindrance","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Het opstarten van werken (inclusief het plaatsen van de nodige signalisatie) gebeurt buiten de spitsuren, tenzij\nop locaties waar de opstart geen verkeershinder veroorzaakt."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Hierbij moet rekening gehouden worden met de\nredelijkerwijze te verwachten ochtend- en avondspitsuren (doorgaans tussen 7u00 – 9u00 en 16u30 – 18u30)."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The text is impersonal; it concerns the start-up of utility and infrastructure works in Ghent, which the client and its contractor organise.","evidenceIds":["e1"]},"action":{"text":"Start up works, including placing signalling, outside the reasonably expected morning and evening peak hours.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Peak hours are the reasonably expected morning and evening peaks, usually 7:00-9:00 and 16:30-18:30.","evidenceIds":["e2"]}],"exceptions":[{"text":"Not required at locations where the start-up causes no traffic hindrance.","evidenceIds":["e1"]},{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"quantities":[{"text":"Peak hours usually 7:00-9:00 and 16:30-18:30.","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 29 also lets the City restrict the working hours and, where necessary on a reasoned request, extend them (passage p-b285d69e351670c4c9e74b50); the working-hours rule itself is recorded in lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75. \"Traffic hindrance\" is defined in art. 57 of the regulation.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e5"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2d02afc8-895e-446f-8017-448de87876d9

- inputSha256: `7ee7f5eace63966073e5a414024db6cd4a205239f5f41c6ed8aea856040d08c4`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d02afc8-895e-446f-8017-448de87876d9","kind":"obligation","title":"Ghent NINF regulation, art. 26.3 (category 3 and urgent works, Ghent partly derogating provision): at every category 3 work and urgent work that is not part of a wider project or development, a board at the site states the client's name, a phone number of the client, the start date and the expected end date or execution term, from the start until the (provisional) repair of the work","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de\nopdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in\nHoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating."}],"actor":{"text":"The text does not name who places the board (it says a board at the site states the details); the details are those of the client of the category 3 or urgent work in Ghent.","evidenceIds":["e4"]},"action":{"text":"Keep a site board with the client's name, a client phone number, the start date and the expected end date or execution term.","evidenceIds":["e4","e5"]},"conditions":[{"text":"The adapted rules of art. 26.3 apply to urgent works and category 3 works that are not part of a wider project or development (Ghent supplementary provision of art. 26); works that are part of one are not covered by this record (see the general art. 26 rules in lk-af5874ec-2555-4a6b-9dcd-179269958290).","evidenceIds":["e1"]},{"text":"Other or additional information and communication conditions may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e2"]}],"exceptions":[{"text":"For category 3 and urgent works executable under an annual authorisation (chapter III), the information duty is further regulated by that authorisation (art. 26.3); chapter III enters into force on a date the college sets (art. 69), which is unknown.","evidenceIds":["e6","e3"]}],"timing":[{"text":"From the start until and including the (provisional) repair of the work.","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a work order photo of the site board could document compliance, if the company switches such a step on; nothing is added to the worker's screen by default.","LR5 improvement 2026-12-24: split from the compound record lk-5e377930-6684-40f9-baff-e1dc453e9cbb, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined four separately amendable rules of art. 26.3 with different triggers and addressees; this record states one of them, and adds the scope qualifier of the Ghent supplementary provision of art. 26 (works not part of a wider project or development). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","evidenceIds":["e4","e5"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e3"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), whose own start is not dated in the archive. The exception for works under an annual authorisation (art. 26.3) can take effect only once chapter III is in force. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3706cf84-71bc-4398-9874-adf8414df3b9

- inputSha256: `d967705579627e8dfac9a08baf0d54bb5fba54d0fa82c614e99c27e64464f8b2`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (context), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (cited), ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (cited), ghent-infrastructure-works-regulation-2021/p-28c65a554e44af7eabfbf693 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3706cf84-71bc-4398-9874-adf8414df3b9","kind":"obligation","title":"Ghent NINF regulation, art. 37.3 (improved repair): the City may require the client to improve or redo any badly repaired work; its warning (with images) also counts as formal notice; the improved repair is done within ten working days after the warning unless agreed otherwise, the client may request a deviation from that term with thorough reasons (for example weather) and reports when the improved repair is done; if it is again bad or late the City may again require improved repair or repair ex officio at the client's cost under art. 37.5; for works carried out in the blocking period, art. 37.5 lets the City have bad repairs repaired ex officio from the next working day after warning (at once for acute safety reasons), while outside the blocking period the City always gives the responsible client the chance to obtain improved repair from its contractor","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"De Stad Gent kan bij elk werk dat slecht hersteld is de opdrachtgever verplichten om het herstel te"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"verbeteren of te herdoen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Bij vaststelling van slecht herstel stuurt de Stad Gent een verwittiging (inclusief beeldmateriaal) aan"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"de opdrachtgever. Dit geldt tevens als formele ingebrekestelling."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het verbeterd herstel gebeurt binnen de tien werkdagen na de verwittiging door de Stad Gent, tenzij"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"anders overeengekomen. Mits grondige motivatie (bijvoorbeeld weersomstandigheden) kan de"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever afwijking van deze termijn aanvragen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"Ter controle kan de Stad Gent proeven zoals voorzien in het SB 250 eisen ten laste van de"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"opdrachtgever. De opdrachtgever meldt dat het verbeterd herstel is uitgevoerd. Indien nodig wordt"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"nieuwe/verbeterde herstel niet is uitgevoerd binnen de door de Stad Gent opgelegde termijn, dan"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"kan de Stad Gent de opdrachtgever opnieuw verplichten tot verbeterd herstel volgens de procedure"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"zoals beschreven in dit artikel. Dan kan de Stad Gent er ook voor kiezen om ambtshalve te herstellen"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"ten laste van de opdrachtgever zoals beschreven in art. 37.5."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De Stad Gent kan elk werk dat is uitgevoerd in de sperperiode en dat slecht hersteld is onmiddellijk"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"ambtshalve laten herstellen op kosten van de opdrachtgever verantwoordelijk voor het slechte"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"herstel. De kosten zijn inclusief administratieve en personeelskosten."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"De Stad Gent kan ambtshalve herstel starten op de eerstvolgende werkdag na het verwittigen van de"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"opdrachtgever die verantwoordelijk is voor het slechte herstel. Als herstel nodig is omwille van acute"},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"veiligheidsredenen, dan kan dit onmiddellijk."},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"Buiten de sperperiode van werken geeft de Stad Gent de opdrachtgever die verantwoordelijk is voor"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6a5946ba62e3cd1bf8af7a09","quote":"slecht herstel steeds de kans om verbeterd herstel af te dwingen bij haar uitvoerder zoals beschreven"},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works (the utility company or other client) whose work is badly repaired; the City of Ghent warns and may repair ex officio.","evidenceIds":["e1","e3","e14"]},"action":{"text":"Carry out the improved repair within the term after the City's warning and report that it is done.","evidenceIds":["e1","e5","e9"]},"conditions":[{"text":"The City may require the client to improve or redo the repair of any badly repaired work; on finding bad repair it sends the client a warning with images, which also counts as formal notice.","evidenceIds":["e1","e2","e3","e4"]},{"text":"The client reports that the improved repair has been done; for checking, the City may require tests under SB 250 at the client's cost.","evidenceIds":["e8","e9"]},{"text":"If the improved repair is again badly done or not done within the term the City set, the City may again require improved repair under the same procedure, or choose to repair ex officio at the client's cost under art. 37.5.","evidenceIds":["e10","e11","e12","e13"]}],"exceptions":[{"text":"The client may, with thorough reasons (for example weather), request a deviation from the ten-working-day term.","evidenceIds":["e6","e7"]},{"text":"Art. 37.5: the City may have any work carried out in the blocking period that is badly repaired repaired ex officio at once, at the cost (including administrative and personnel costs) of the client responsible; it may start on the next working day after warning that client, and at once for acute safety reasons. Outside the blocking period the City always gives the responsible client the chance to obtain improved repair from its contractor as described in art. 37.3; for works in the blocking period the ten-working-day improved-repair window is therefore not assured.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]}],"timing":[{"text":"Improved repair within ten working days after the City's warning, unless agreed otherwise.","evidenceIds":["e5","e6"]},{"text":"Art. 37.5: ex officio repair may start on the next working day after the warning, and at once for acute safety reasons.","evidenceIds":["e17","e18","e19"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e22"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e23"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The blocking period (sperperiode) is set in art. 5 (lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e). The SB 250 standard specification (some chapters are archived, for example sb250-v5-0-chapter-22-maintenance-and-repair) was not read for this record. Art. 37.5 is stated here only as it limits the improved-repair term; its invoicing rules are not claims of this record.","For Flie: a Ghent work order could carry the date of a City warning and an office-visible due date for the improved repair, and dated photos could document it.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4 (claude-w25-rev-a f1, ATOMICITY, MAJOR); this record holds the improved repair of art. 37.3 and adds the art. 37.5 ex officio repair for works in the blocking period (claude-w25-rev-a f2, claude-w25-rev-b f1) and the art. 59 meaning of working day. Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e5"],"note":"Atomic successor: the improved repair after a City warning (art. 37.3), with the art. 37.5 limit for works in the blocking period."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e23"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26

- inputSha256: `1d0ada5450d3c653c6ad1ed17555e858809bc451b9293bf06c929b2cd9f0bad0`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (cited), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26","kind":"reference","title":"Ghent NINF regulation, arts. 68-69: the regulation enters into force on 1 April 2021 except chapter III (annual authorisation for certain utility and infrastructure works and signalling), whose commencement and any transitional rules the college sets, for example in relation to the expected amendment of the GIPOD decree; permits for utility and infrastructure works granted before 1 April 2021 remain valid unless a new decision is needed; the regulation is evaluated every two years, and art. 68 repeals the regulation on utility works of 24 June 2003","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating\nvoor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en\nschepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen\nvaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de\nuitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest\n(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit\nreglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De\nStad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds\nin uitvoering of concreet gepland zijn.\nTweejaarlijks wordt de werking van dit reglement geëvalueerd."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-447b5c75683b8eba0eaa4672","quote":"Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,\ngoedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding"}],"actor":{"text":"The City of Ghent (college of mayor and aldermen) and holders of utility and infrastructure works permits.","evidenceIds":["e1","e2"]},"action":{"text":"The regulation applies from 1 April 2021; the college sets when chapter III enters into force and may set transitional provisions.","evidenceIds":["e1"]},"exceptions":[{"text":"Permits for utility and infrastructure works granted before the entry into force remain valid unless a new decision is necessary, in which case the city aims at maximum continuity for works already in progress or concretely planned.","evidenceIds":["e2"]}],"timing":[{"text":"In force 1 April 2021 except chapter III; evaluated every two years; the 2003 utility-works regulation is repealed on entry into force.","evidenceIds":["e1","e2","e3"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","The college decision setting the commencement of chapter III was not found among the archived sources; it must be obtained before relying on any chapter III proposition (arts. 62-67). Follow-up 10 December 2026: still not archived (the city's regulation page lists only the 2021 regulation and the decision database was not reachable); the commencement stays unknown. This is missing information, not a conflict between legal sources, and Flie builds no rule from chapter III, so no open question is recorded.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","LR5 improvement 2026-12-24: the title now names arts. 68-69, since it also states the art. 68 repeal. No amendment of the regulation is archived under its source ID; whether it was amended after 25 January 2021 and whether it is still in force on 24 December 2026 was not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e1"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), whose start the college sets and which is not dated in the archive; the record says so. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47ab3252-091d-46b8-bb12-eb59596a0fa5

- inputSha256: `d17661248b1b8c05aa7f36dfa8b4b1943646bd1c5f026354a0c367e183805d38`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (cited), ghent-infrastructure-works-regulation-2021/p-2d969d5facbffdab07e45ea5 (context), ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47ab3252-091d-46b8-bb12-eb59596a0fa5","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): before the start of a weekend or holiday period of at least two calendar days, all trenches and pits in the public domain are filled (even provisionally) to paving level and, inside built-up areas, the part still to be re-paved is less than 50 m of the trench length, with signalling placed by the utility company or client; the re-paving rule does not apply to urgent works, and the City's contact person and the utility company or client may agree an exception for technical reasons","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,\ngelden volgende regels:\n(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het\nniveau van de bestrating en\n(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de\nsleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de\nopdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89bbb28ec197e9f88cdaf21e","quote":"In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan\nop deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij\noverkoppelingen i.k.v. een werk kan op de bepaling over herbestrating een uitzondering worden\ntoegestaan."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e3"]},"action":{"text":"Before a weekend or holiday period of at least two calendar days, fill all trenches and pits in the public domain to paving level and, inside built-up areas, leave less than 50 m of trench length to be re-paved, signalled.","evidenceIds":["e1"]},"conditions":[{"text":"Applies before the start of the weekend or of a holiday period of at least two calendar days.","evidenceIds":["e1"]},{"text":"All trenches and pits in the public domain are filled (even provisionally) to the level of the paving.","evidenceIds":["e1"]},{"text":"Inside built-up areas the part still to be re-paved must be less than 50 m of the trench length; the (utility) company or client places signalling at that part.","evidenceIds":["e1"]},{"text":"These rules sit among the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e3"]}],"exceptions":[{"text":"The re-paving rule does not apply to urgent works.","evidenceIds":["e1"]},{"text":"In consultation between the City's contact person and the utility company or client, an exception to 'these provisions' may be allowed for technical reasons, among other things to the re-paving rule for connections (overkoppelingen) within a work. In the archived PDF this paragraph is indented under the bullet on weekends and holiday periods, so it appears to refer to these rules; the text does not say expressly whether it also covers the other measures of art. 34.1.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"quantities":[{"text":"Weekend or holiday period of at least two calendar days; under 50 m of trench length left to re-pave inside built-up areas.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces these points as measures that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients; the weekend and holiday rules themselves are worded as rules that apply ('gelden volgende regels'). The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","For Flie: a Friday or pre-holiday checklist item on a Ghent trench work order (trenches filled, length left to re-pave) could be offered as an office-configured option, off by default for workers.","LR5 improvement 2026-12-24: split from the compound record lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately listed measures of art. 34.1 with different triggers, quantities and exceptions; this record states one of them (the rules before a weekend or holiday period of at least two calendar days). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e4"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25

- inputSha256: `aaecbfb3d3fc24387c219636dcc3b9584ce7be2a059d58e7de0387c6cc14a25d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (context), ghent-infrastructure-works-regulation-2021/p-b8372c142e7e0d48167e6889 (cited), ghent-infrastructure-works-regulation-2021/p-95bfec469df38ba967146870 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25","kind":"obligation","title":"Ghent NINF regulation, art. 17.3: the utility company reports every change from the original works request to the City of Ghent, and the City may require it to file a new request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"Het nutsbedrijf meldt iedere wijziging t.o.v. de oorspronkelijke vraag* aan de Stad Gent. De Stad Gent\nkan verplichten dat het nutsbedrijf een nieuwe vraag* moet indienen."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company that filed a works request.","evidenceIds":["e1"]},"action":{"text":"Report every change from the original request to the City.","evidenceIds":["e1"]},"conditions":[{"text":"The City may require the utility company to file a new request.","evidenceIds":["e1"]}],"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *).","evidenceIds":["e2","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-09","evidenceIds":["e3","e4"],"note":"Latest start among the parts used: art. 4.1.27, § 1, second paragraph, of the Flemish Energy Decree, which defines the network operators in the exception, is quoted in the archived version that starts on 9 April 2022. The Ghent rule itself is in force from 1 April 2021 (art. 69 of the Ghent infrastructure works regulation), and an earlier wording of the Energy Decree may have applied until then. Later amendments of the Ghent regulation were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57

- inputSha256: `964e1224877e4af1def25e19b2caa3a19f9ff32949690ef2bac98cc082e32caa`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (cited), ghent-infrastructure-works-regulation-2021/p-6a5946ba62e3cd1bf8af7a09 (context), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57","kind":"obligation","title":"Ghent NINF regulation, art. 37.4 (definitive repair by the City at the client's cost): where the surface must be repaired because of works by another client, the City may itself order the repair and charge that client in the listed cases (category 1, 2 and specific works in the 5-year blocking period; works in specific materials or pavings for which the City gave reasoned notice that specialised repair must be agreed beforehand; category 3 and urgent works in those two situations once GIPOD and the clients are ready; category 3 and urgent works in the guarantee period of a work with a 5-year blocking period, if workable agreements can be made and improved repair training for utility contractors proves not to work); the client sends a digital confirmation of the order at the latest before the works start; the definitive repair starts within ten working days after the trench works end, extendable with thorough reasons after consultation; only repair work actually delivered is charged, at market prices","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"Als bovenbouw omwille van werken door een andere opdrachtgever hersteld moet worden, dan kan"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"de Stad Gent er zelf voor kiezen om opdracht te geven voor het herstel en om de kosten door te"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"rekenen aan die opdrachtgever in onderstaande gevallen:"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken van categorie 1, 2 en specifieke werken in de sperperiode van 5 jaar"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken in specifieke materialen/bestratingen waarvan de Stad Gent in de algemene toelating"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"voor werken of bij de vraag* voor een werk gemotiveerd heeft aangegeven dat er voorafgaand"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"aan de werken afspraken moeten gemaakt worden over gespecialiseerd herstel"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"• Bij werken van categorie 3 en bij dringende werken in bovenstaande twee situaties, zodra"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"sperperiodes en zones met specifieke materialen/bestratingen in GIPOD kunnen ingegeven"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"worden, zodra de opdrachtgevers klaar zijn om alle geplande werken van categorie 3 en dringende"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geven en zodra GIPOD beide informatiestromen kan combineren."},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"• Bij werken van categorie 3 en bij dringende werken in de waarborgperiode (art. 44) van een werk"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"met een sperperiode van 5 jaar, indien hiervoor werkbare afspraken kunnen gemaakt worden"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"tussen de Stad Gent en de opdrachtgever en indien de verbeterde opleiding tot herstel voor"},{"id":"e16","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"nutsaannemers niet blijkt te werken."},{"id":"e17","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De Stad Gent kan hiervoor een algemeen geldende afspraak maken met opdrachtgevers of kan hierin"},{"id":"e18","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"per werk of per fase van een werk een afspraak maken."},{"id":"e19","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"Ten laatste voor de start van de werken, verzendt het (nuts)bedrijf/ de opdrachtgever een digitale"},{"id":"e20","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"bevestiging van de opdracht aan de Stad Gent of aan de aannemer van de Stad Gent. In dit laatste"},{"id":"e21","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geval wordt tegelijkertijd een kopie digitaal overgemaakt aan de Stad Gent."},{"id":"e22","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"De definitieve herstelling wordt binnen tien werkdagen na het beëindigen van de werken in de"},{"id":"e23","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"sleuf/put gestart. Deze termijn kan mits grondige motivatie (o.a. weersomstandigheden, concreet"},{"id":"e24","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"geplande heraanleg openbaar domein, …) en mits overleg worden verlengd."},{"id":"e25","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"Alleen werkelijk geleverde herstelprestaties worden doorgerekend. Het herstel moet gebeuren tegen"},{"id":"e26","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71ba7e7ffb082b70e2ef16be","quote":"marktconforme prijzen."},{"id":"e27","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"uitgevoerd door de aannemer van de Stad Gent. Hij herstelt ook voorlopig voor situaties zoals"},{"id":"e28","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"herstel in opdracht van de opdrachtgever en definitief herstel door de aannemer van de Stad Gent is"},{"id":"e29","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e30","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent, which may order the definitive repair; the client (utility company or other client) whose works make the repair necessary, which confirms the order and bears the cost. The start term is worded passively; art. 37.2 refers to definitive repair by the City's contractor in this case.","evidenceIds":["e2","e3","e19","e22","e27","e28"]},"action":{"text":"Where the City chooses to order the definitive repair in a listed case, the client sends a digital confirmation of the order before the works start and bears the cost of the repair actually delivered; the repair starts within the term.","evidenceIds":["e3","e19","e22","e25"]},"conditions":[{"text":"The City may itself order the repair of the surface and charge the costs to the client whose works make it necessary, in these cases: works of category 1, 2 and specific works in the 5-year blocking period; works in specific materials or pavings for which the City stated with reasons, in the general authorisation for works or in the request for a work, that agreements on specialised repair must be made before the works; works of category 3 and urgent works in those two situations, once blocking periods and zones with specific materials can be entered in GIPOD, the clients are ready to enter all planned category 3 and urgent works and GIPOD can combine both information flows; and works of category 3 and urgent works in the guarantee period (art. 44) of a work with a 5-year blocking period, if workable agreements can be made between the City and the client and the improved repair training for utility contractors proves not to work.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},{"text":"The City may make a generally applicable agreement with clients on this, or an agreement per work or per phase of a work.","evidenceIds":["e17","e18"]},{"text":"At the latest before the works start, the utility company or client sends a digital confirmation of the order to the City or to the City's contractor; in the latter case a copy goes digitally to the City at the same time.","evidenceIds":["e19","e20","e21"]},{"text":"Only repair work actually delivered is charged, and the repair must be done at market prices.","evidenceIds":["e25","e26"]}],"exceptions":[{"text":"The ten-working-day start term can be extended with thorough reasons (among others weather or a concretely planned redesign of the public domain) and after consultation.","evidenceIds":["e23","e24"]}],"timing":[{"text":"The definitive repair starts within ten working days after the works in the trench or pit end.","evidenceIds":["e22","e23"]},{"text":"The digital confirmation is sent at the latest before the works start.","evidenceIds":["e19"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e29"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e30"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e22"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The categories, urgent works and specific works are defined in art. 50 (lk-8b58749c-7629-4e66-9b84-b9833325cadf); the blocking period is in art. 5 (lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e). The guarantee period (art. 44) was not analysed. Whether the GIPOD conditions of the third case were met on any date was not verified.","For Flie: a Ghent work order could carry an office note that the City orders the definitive repair and the date the digital confirmation was sent; Flie does not compute costs.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4, as a blind Opus review (claude-w25-rev-a f1, ATOMICITY, MAJOR) found the art. 37.4 City power with its own case list distinct from the client's repair terms; this record holds art. 37.4 and adds the client's digital confirmation and the charging of actual work at market prices. Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e1"],"note":"Atomic successor: art. 37.4 definitive repair ordered by the City at the client's cost (cases, confirmation, start term, charging)."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e5","e9"],"note":"The cases refer to works of category 1, 2 and 3, specific works and urgent works, defined in art. 50, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e30"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. The cases for category 3 and urgent works that depend on GIPOD follow only once GIPOD and the clients are ready (art. 37.4), a moment the archive does not date. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb

- inputSha256: `3707dcddef4a01172ca23f0a69ef0356d24735d1c69b220bdd4b5e518debe322`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb","kind":"prohibition","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): no site transport by tractor takes place inside the built-up area, in school environments or on school cycle routes","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op\nschoolfietsroutes."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Do not carry out site transport with tractors inside the built-up area, in school environments or on school cycle routes.","evidenceIds":["e1"]},"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from the compound record lk-65b93859-8a85-4a37-b0c0-25dec156da2b, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 28 and 29 with different triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e5"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47

- inputSha256: `c60cd7a75f7afcf645b82268a0c2e668816cc179403ff01a8e898c71cc52e6b8`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a82c3bf9e1480eeaedcb3d04 (cited), ghent-infrastructure-works-regulation-2021/p-658c9df2648bbe28862d33cc (cited), ghent-infrastructure-works-regulation-2021/p-2c80f4f87d67fad0f638b61c (context), ghent-infrastructure-works-regulation-2021/p-64a74abaa1357db01a8d1188 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47","kind":"obligation","title":"Ghent NINF regulation, art. 17 and 17.1 (works request, Ghent supplementary provision): before carrying out category 1 or 2 works (including connections) or specific works on the public domain or municipal infrastructure, the utility company submits their execution to the City of Ghent; Ghent applies the bundled digital request, which the client files digitally at the earliest after the ten-working-day answer period of the GIPOD synergy request, bundled with the other clients that reacted positively to that synergy request; for utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree the request is read as an announcement of works (art. 61, footnote *)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Vooraleer onderstaande werken uit te voeren op het openbaar domein of aan gemeentelijke\ninfrastructuur legt het nutsbedrijf de uitvoering van de werken voor aan de Stad Gent:\n• Categorie 1 (inclusief overkoppelingen)\n• Categorie 2 (inclusief overkoppelingen)\n• Specifiek werk"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Elke gemeente kiest één van beide systemen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"De Stad Gent past het systeem van de gebundelde digitale aanvraag toe."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"De opdrachtgever dient de vraag* digitaal (bijvoorbeeld per mail) in ten vroegste na het verstrijken\nvan de antwoordtermijn (tien werkdagen – art.13.2) voor de synergie-aanvraag in GIPOD."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Als er andere opdrachtgevers positief reageerden op de synergie-aanvraag, dan dienen de\nopdrachtgevers de vraag* digitaal en gebundeld in."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or other client (opdrachtgever) of category 1, 2 or specific works in Ghent.","evidenceIds":["e1","e4"]},"action":{"text":"Submit the execution of the works to the City before carrying them out, by a digital request filed in the bundled system.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Category 1 works (including connections), category 2 works (including connections) and specific works on the public domain or municipal infrastructure.","evidenceIds":["e1"]},{"text":"Each municipality chooses one of the two request systems of the Code; Ghent applies the bundled digital request.","evidenceIds":["e2","e3"]},{"text":"Where other clients reacted positively to the synergy request, the clients file their requests digitally and bundled.","evidenceIds":["e5"]}],"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *).","evidenceIds":["e6","e7"]}],"timing":[{"text":"At the earliest after the ten-working-day answer period of the GIPOD synergy request (art. 13.2) has expired.","evidenceIds":["e4"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e8"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","The content of the request is set in art. 19, which is not part of this record.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1","e4"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-04-09","evidenceIds":["e7","e8"],"note":"Latest start among the parts used: art. 4.1.27, § 1, second paragraph, of the Flemish Energy Decree, which defines the network operators in the exception, is quoted in the archived version that starts on 9 April 2022. The Ghent rule itself is in force from 1 April 2021 (art. 69 of the Ghent infrastructure works regulation), and an earlier wording of the Energy Decree may have applied until then. Later amendments of the Ghent regulation were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba

- inputSha256: `f0a2e337426a9ad99b18b61f920834b077aceb68c388d164c89137ec2cbfabc6`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-9becce572637a1801859e112 (context), ghent-infrastructure-works-regulation-2021/p-b229b762b6d4de838b74b80e (cited), ghent-infrastructure-works-regulation-2021/p-3b4196d25a73748592b0b1aa (cited), ghent-infrastructure-works-regulation-2021/p-39707b1995b4e6735a36c357 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba","kind":"obligation","title":"Ghent NINF regulation, art. 9: the client of the works supervises them through a sufficiently qualified supervisor (toezichter) independent of the contractor, preferably from its own organisation, reachable by the City's contact person during office hours, with a number where someone can always be reached after hours in case of a defect or accident, and mastering Dutch orally and in writing; several clients carrying out works in synergy (including connections) jointly appoint one contact person independent of the contractor; for category 3 and urgent works too the client appoints a sufficiently qualified supervisor and/or a responsible contact person for the City; a change of supervisor during the works is notified in writing to the City's contact person beforehand","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"Artikel 9. Toezichter en/of contactpersoon van de opdrachtgever"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"De opdrachtgever voert controle en toezicht uit op de werken bij middel van een toezichter"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"onafhankelijk van de aannemer, bij voorkeur een vertegenwoordiger van de eigen organisatie."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"De opdrachtgever duidt een toezichter aan, die voldoende gekwalificeerd is voor de opvolging en de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"uitvoering van de werken. Deze toezichter is steeds bereikbaar voor de contactpersoon van de Stad"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Gent tijdens de kantooruren. Na de kantooruren moet een nummer ter beschikking te zijn, waar"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"steeds iemand te bereiken is bij defect of ongeval. De opdrachtgever zorgt ervoor dat de toezichter"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"zowel mondeling als schriftelijk het Nederlands beheerst."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Als verscheidene opdrachtgevers werken in synergie (inclusief overkoppelingen) uitvoeren, dan"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"stellen zij samen één contactpersoon aan, onafhankelijk van de aannemer."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Ook voor de uitvoering van werken van categorie 3 en dringende werken duidt de opdrachtgever een"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"voldoende gekwalificeerde toezichter en/of een verantwoordelijke contactpersoon aan voor de Stad"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"Als de opdrachtgever tijdens de uitvoering van het werk een andere toezichter aanstelt voor het"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-3b4196d25a73748592b0b1aa","quote":"werk, dan meldt hij dit vooraf schriftelijk aan de contactpersoon van de Stad Gent."},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (opdrachtgever) of utility or infrastructure works in Ghent; for works in synergy, the several clients jointly.","evidenceIds":["e2","e9"]},"action":{"text":"Supervise the works through a qualified, independent, reachable and Dutch-speaking supervisor appointed by the client.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The supervisor is sufficiently qualified for following up and carrying out the works, and independent of the contractor, preferably a representative of the client's own organisation.","evidenceIds":["e2","e3","e4","e5"]},{"text":"The supervisor is always reachable for the City's contact person during office hours; after office hours a number must be available where someone can always be reached in case of a defect or accident.","evidenceIds":["e5","e6","e7"]},{"text":"The client ensures that the supervisor masters Dutch orally and in writing.","evidenceIds":["e7","e8"]},{"text":"Where several clients carry out works in synergy (including connections), they jointly appoint one contact person, independent of the contractor.","evidenceIds":["e9","e10"]},{"text":"For category 3 and urgent works too, the client appoints a sufficiently qualified supervisor and/or a responsible contact person for the City.","evidenceIds":["e11","e12"]}],"timing":[{"text":"A change of supervisor during the works is notified in writing to the City's contact person beforehand.","evidenceIds":["e13","e14"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passages: p-b229b762b6d4de838b74b80e, p-3b4196d25a73748592b0b1aa.","Art. 9 also lets the City, where it finds a lack of supervision and control, contact the client and seek a solution in consensus, and sanction consequences of poor supervision under the code; these are not claims of this record. The general duty to comply with the code and the client's duty to make the contractor comply are in lk-710a62e7-dc10-4ad4-b237-b26956862549.","For Flie: a Ghent site could show the supervisor's and after-hours contact entered by the office; Flie records no language skills and makes no staffing decision from this proposition.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined art. 9 with the separate art. 28 site rules; this record states the art. 9 supervisor and contact-person duties and adds the joint contact person for synergy works. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 9 supervisor and contact-person duties of the client, including the joint contact person for synergy works and the change notice."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e15"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3

- inputSha256: `79877e6809ea36044f45fe23388af548a444c44ec6cbe84398745a7d913db247`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-b1791cc18234c0bde984bcc9 (cited), ghent-infrastructure-works-regulation-2021/p-7dc7c2dcf124da8d3150385f (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3","kind":"obligation","title":"Ghent NINF regulation, art. 32: longitudinal borings can only be allowed with the permission of the City of Ghent","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The text is passive; it concerns whoever carries out borings for works in the Ghent public domain (the client and its contractor).","evidenceIds":["e1"]},"action":{"text":"Carry out a longitudinal boring only with the City's permission.","evidenceIds":["e1"]},"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e2"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-0c8add47-2095-4c99-b972-a5fb1f539d60, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-242db395-7219-482f-860d-5e32f7751679, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-47ab3252-091d-46b8-bb12-eb59596a0fa5, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-0c8add47-2095-4c99-b972-a5fb1f539d60, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-242db395-7219-482f-860d-5e32f7751679, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-47ab3252-091d-46b8-bb12-eb59596a0fa5, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-056a8daf-6cd5-4dc5-b60a-a842a50c7d4e, lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-0c8add47-2095-4c99-b972-a5fb1f539d60, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-242db395-7219-482f-860d-5e32f7751679, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26, lk-47ab3252-091d-46b8-bb12-eb59596a0fa5, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba, lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3)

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

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-242db395-7219-482f-860d-5e32f7751679, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb)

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

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (cited by lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-242db395-7219-482f-860d-5e32f7751679)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (cited by lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-242db395-7219-482f-860d-5e32f7751679)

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

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689)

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

### ghent-infrastructure-works-regulation-2021 p-b8cc7d3dc0d64284db57099c (cited by lk-08ca0413-c76e-4895-a19a-2ace8dc20689)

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

### ghent-infrastructure-works-regulation-2021 p-62a490f95b10d816b2de4e54 (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689)

```text
uitvoering van de werken vanaf de aanvang tot de voorlopige oplevering wordt onmiddellijk gemeld.
Ze wordt onmiddellijk ter plaatse beveiligd in afwachting van een herstelling door het nutsbedrijf /
de opdrachtgever in overleg met de Stad Gent.
Tijdens de kantooruren wordt de schade onmiddellijk gemeld aan de contactpersoon van de Stad
Gent voor het betreffende werk. Buiten de kantooruren en indien de veiligheid in het gedrang komt
gebeurt deze melding onmiddellijk bij de contactpersoon van de Stad Gent (indien bereikbaar) en bij
de wachtdienst van de politie. Ten laatste op de eerstvolgende werkdag contacteert het nutsbedrijf/
de opdrachtgever de contactpersoon van de Stad Gent.
Als de schade een gevaar vormt voor de openbare veiligheid, dan beveiligt de opdrachtgever (zijn
aangestelde) het werk onmiddellijk, wordt noodzakelijke signalisatie aangebracht binnen de
termijnen zoals beschreven in art. 21 en voert de opdrachtgever (zijn aangestelde) de herstelling in
overleg zo snel mogelijk uit. In de andere gevallen (indien geen gevaar voor de openbare veiligheid)
start de opdrachtgever de herstellingen binnen de vijf werkdagen. Bij ontstentenis van genomen
maatregelen en na ingebrekestelling kan de Stad Gent van ambtswege maatregelen treffen en de
kosten (incl. administratieve en personeelskosten) verhalen op het/de in gebreke gebleven
(nuts)bedrijf/ opdrachtgever
Het herstel van door de werken veroorzaakte schade en de vervanging van alle door de werken
beschadigde materialen gebeurt op kosten van de opdrachtgever.
In het geval van schade aan beplanting en bomen in het openbaar domein ten gevolge van de werken
wordt op vraag van de Stad Gent en op kosten van de opdrachtgever een waardebepaling gedaan
```

### ghent-infrastructure-works-regulation-2021 p-706c9ad9c6a09b1497361087 (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
kabels en leidingen (KLIP-decreet), Inforum 228349
K.B. 25.01.2001 betreffende de tijdelijke of mobiele bouwplaatsen, Inforum 167859
M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare
weg, Inforum 151617
Wet 04.08.1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, Inforum
103512
Wet 21.03.1991 betreffende de hervorming van sommige economische overheidsbedrijven, Inforum
13570, artikel 97 en volgende
K.B. 21.09.1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij
het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere
producten door middel van leidingen, Inforum 207046.
Wet 12.04.1965 betreffende het vervoer van gasachtige producten en andere door middel van
leidingen, Inforum 27510
Wet 06.04.1960 betreffende de uitvoering van bouwwerken, Inforum 299757
Wet 17.01.1938 tot regeling van het gebruik door de openbare besturen, de verenigingen van
gemeenten en concessiehouders van openbare diensten of van diensten van openbaar nut, van de
openbare domeinen van de Staat, van de provinciën en van de gemeenten, voor het aanleggen en
het onderhouden van leidingen en inzonderheid van gas- en waterleidingen, Inforum 27492
Wet 10.03.1925 op de elektriciteitsvoorziening, Inforum 27439
```

### ghent-infrastructure-works-regulation-2021 p-26deffcd2207b7c4970d34f8 (cited by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
Artikel 61. Voetnoten – relevante wetgeving met nood tot duiding
*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden
de begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”.
**“Bij gebreke aan een beslissing in onderling overleg binnen een redelijke termijn, hebben de
nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van 08.05.2009
(Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) alsnog de
mogelijkheid om de datum waarop de aangekondigde werken zullen starten over te maken aan de
Reglement over infrastructuur- en nutswerken in Gent - pag 48 van 56
Stad Gent. Bij de bepaling van deze startdatum trachten zij zoveel als mogelijk rekening te houden
met de verzuchtingen van de Stad Gent.”
***“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt
het begrip “antwoord***/antwoordt***” in deze code gelezen als “overleg/treedt in overleg”.
**** Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt dit
```

### ghent-infrastructure-works-regulation-2021 p-c58db03dfcea82ce068862cb (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
artikel 18.1 gelezen als volgt:
Om werken categorie 3 of dringende werken te mogen uitvoeren op het openbaar domein, beschikt
het nutsbedrijf over een algemene toelating**** voor dergelijke werken van de Stad Gent.
```

### ghent-infrastructure-works-regulation-2021 p-f30c9f7623d98a431c8ad1e4 (context by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679)

```text
De Stad Gent kan voor specifieke situaties ook specifieke uren voor uitvoering van de werken
opleggen.
Reglement over infrastructuur- en nutswerken in Gent - pag 30 van 56
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-0c52b7b3-ad6f-4011-8c59-e7f379fcb3e0, lk-242db395-7219-482f-860d-5e32f7751679, lk-4f0203c2-064e-47b3-8e3a-8db0a3e8a7eb)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-2d1093284d0b9608052853a5 (context by lk-0c8add47-2095-4c99-b972-a5fb1f539d60)

```text
E-mail adres :
Aard van de werken (indien gekend):
Startdatum van de werken (indien gekend):
Einde van de werken (indien gekend):
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (cited by lk-0c8add47-2095-4c99-b972-a5fb1f539d60, lk-2d02afc8-895e-446f-8017-448de87876d9)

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

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-0c8add47-2095-4c99-b972-a5fb1f539d60, lk-2d02afc8-895e-446f-8017-448de87876d9)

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

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (context by lk-0c8add47-2095-4c99-b972-a5fb1f539d60, lk-2d02afc8-895e-446f-8017-448de87876d9)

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

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (cited by lk-2d02afc8-895e-446f-8017-448de87876d9)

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

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-2d02afc8-895e-446f-8017-448de87876d9)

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

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-2d02afc8-895e-446f-8017-448de87876d9)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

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

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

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

### ghent-infrastructure-works-regulation-2021 p-7838b0f4d7fb1ee176e188a5 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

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

### ghent-infrastructure-works-regulation-2021 p-71ba7e7ffb082b70e2ef16be (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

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

### ghent-infrastructure-works-regulation-2021 p-6a5946ba62e3cd1bf8af7a09 (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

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

### ghent-infrastructure-works-regulation-2021 p-28c65a554e44af7eabfbf693 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9)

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

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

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

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-3706cf84-71bc-4398-9874-adf8414df3b9, lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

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

### ghent-infrastructure-works-regulation-2021 p-58061a16b7c2c842845af468 (context by lk-3ec51f95-b0b9-4b3e-ace7-08751bd54d26)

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

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
(zoals het degelijk vastmaken van verkeersborden, palen en voeten).
De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze
opgesteld, en mag geen belemmering vormen voor het veilig en vlot verkeer op de rijweg, voet- en fietspaden.
De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De
veiligheid voor voetgangers en fietsers moet altijd worden gegarandeerd. Voor de plaatsing van de borden kan
enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot
verkeer van voetgangers en fietsers zo min mogelijk in het gedrag komt.
Borden ‘fietsers afstappen’ zijn in principe niet toegestaan.
Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering
van hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te
voorzien.
Hierbij moet rekening gehouden worden met o.a. volgende maatregelen :
• de openbare veiligheid garanderen (onder meer signalisatie);
• ervoor zorgen dat de verkeersafwikkeling gebeurt door toepassen van het STOP-beginsel (art. 4,
al. 2, 1° Mobiliteitsdecreet) met specifieke aandacht voor de zwakke weggebruiker en onder meer
door uitvoering in verschillende fasen
• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten
permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd
met een personenbruggetje voorzien van zijdelingse steunen;
• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers
```

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (cited by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de
openbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als
het voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het
voetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds.
• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch
onvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan
de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen
specifieke afspraken gemaakt worden over deze termijnen.
• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van
de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal
openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk
toelating voor heeft gegeven.
• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,
gelden volgende regels:
(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het
niveau van de bestrating en
(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de
sleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de
opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken.
Reglement over infrastructuur- en nutswerken in Gent - pag 33 van 56
```

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (cited by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
In overleg tussen de contactpersoon van de Stad Gent en het nutsbedrijf/ de opdrachtgever kan
op deze bepalingen een uitzondering worden toegestaan om technische redenen. Onder meer bij
overkoppelingen i.k.v. een werk kan op de bepaling over herbestrating een uitzondering worden
toegestaan.
De Stad Gent kan, voor zover gemotiveerd door specifieke omstandigheden, specifieke ‘minder
hinder’ voorwaarden en voorwaarden inzake toegankelijkheid opleggen in haar antwoord*** op de
vraag* voor een werk of in een signalisatievergunning of in haar toelating voor inname openbaar
domein.
34.2. Veiligheid van de werf
Interpretatieve nota Stad Gent
Onder het begrip veiligheid van de werf worden ook in- en uitrijbewegingen en andere manoeuvres op of langs
de werf, die de veiligheid in het gedrang kunnen brengen, verstaan.
De werkzaamheden worden uitgevoerd rekening houdend met de openbare veiligheid en met
respect voor de privé-eigendom. Het nutsbedrijf / de opdrachtgever schikt zich naar de wetgeving
voor de signalisatie van werken en hindernissen op de openbare weg en zorgt ervoor dat alle vereiste
veiligheidsbepalingen in acht worden genomen zoals beschreven in de reglementen en wettelijke
bepalingen.
Deze bepalingen zijn van toepassing op de volledige duurtijd van de werken van bij de aanvang tot
het einde van de werken, ongeacht de opdrachtgever / aannemer / uitvoerder en ongeacht eventueel
tijdelijke onderbrekingen van de effectieve werken.
```

### ghent-infrastructure-works-regulation-2021 p-2d969d5facbffdab07e45ea5 (context by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
De Stad Gent kan, voor zover specifieke omstandigheden dit vereisen, specifieke voorwaarden
opleggen naar veiligheid van de werf en tijdelijke afwerking van de werf in functie van de omgeving
van het werk.
34.3. Overtreden van de afspraken inzake veiligheid en minder hinder
Bij het niet naleven van de afspraken inzake veiligheid en minder hinder uit deze code en uit de van
toepassing zijnde wetgeving, kan de Stad Gent de sancties uit de van toepassing zijnde wetgeving
toepassen op de opdrachtgever.
Bij het niet naleven van de afspraken inzake veiligheid worden sancties opgelegd zoals beschreven in
```

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (context by lk-47ab3252-091d-46b8-bb12-eb59596a0fa5)

```text
Artikel 34. Veiligheid van de werf, minderhinder maatregelen en toegankelijkheid
34.1. Minderhindermaatregelen en toegankelijkheid
Aanvullende bepaling Stad Gent
De Stad Gent kan in het kader van haar minderhinder-beleid steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Terzake wordt o.m. ook verwezen naar de aanvullende en afwijkende bepalingen bij artikel 26 (Informatieplicht
naar de bewoners), artikel 28 (Algemene bepalingen bij de uitvoering van de werken) en artikel 29 (Uren voor
de uitvoering van de werken).
Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven.
De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst
worden en is onmiddellijk erna te verwijderen.
Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de
uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden
geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website
van de Stad Gent.
Reglement over infrastructuur- en nutswerken in Gent - pag 32 van 56
De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat
parkeerplaatsen niet langer dan noodzakelijk onttrokken worden aan het publiek gebruik, desgevallend
overeenkomstig de vergunning
De vergunninghouder neemt alle redelijke maatregelen ter voorkoming van misbruiken, ongevallen of hinder
```

### ghent-infrastructure-works-regulation-2021 p-4109fff44837f8ca864f4dcd (context by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25)

```text
III.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo
kort mogelijk.
17.3. Afspraken die gelden voor beide systemen om vragen* voor werken in te dienen
Bij onvolledige vragen* (niet alles is ingediend zoals beschreven in art. 19) meldt de Stad Gent dit zo
snel mogelijk (streeftermijn is 2 weken). De beoordelingstermijn start pas als de vraag* vervolledigd
is.
In haar antwoord*** vermeldt de Stad Gent de coördinaten van haar contactpersoon en kan de Stad
Gent onder meer opnemen:
1. Een beoordeling of het werk al dan niet in een sperperiode valt en of het dus al dan niet mag
uitgevoerd worden (volgens art. 5)
2. Een tijdsvenster voor de uitvoering van de werken. Dit tijdsvenster en het tijdsvenster in de
signalisatievergunning (zodra gekend) worden op elkaar afgestemd.
3. Bijzondere voorwaarden voor de uitvoering van de werken voor zover bijzondere omstandigheden
dit vereisen.
4. Een tijdelijk verbod voor uitvoering van werken indien de uitvoering van het werk wordt gevraagd
in een periode of zone van de lijst die de Stad Gent hiervoor jaarlijks opmaakt (art. 23). Alle
antwoorden*** op de vraag* voor werken zijn onder voorbehoud van andere werken of periodes
of zones op deze lijst.
5. Afspraken rond de fasering van de werken
6. Specifieke voorwaarden inzake start van de werken
```

### ghent-infrastructure-works-regulation-2021 p-b8372c142e7e0d48167e6889 (cited by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25)

```text
7. Afspraken over het al dan niet gelijktijdig werken aan één of beide zijden (pare en onpare zijde)
van de straat
8. Voorwaarden over herstel over de volledige breedte indien dit vereist is volgens het SB 250 of in
het geval van werken in de sperperiode van 5 jaar (art 37.1).
9. Specifieke voorwaarden voor (tijdelijk) herstel als een specifieke situatie dit vereist
10. In het geval van bestaande specifieke materialen: afspraken over gespecialiseerd herstel
11. Specifieke technische bepalingen voortbouwend op het SB 250 als een specifieke situatie dit
vereist (art. 3 en art 37.1)
12. Specifieke ‘minder hinder’ voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden (art. 34.1)
13. Specifieke voorwaarden naar communicatie in overleg (zie art. 26)
14. De afspraak om uitgenodigd te worden op de werfvergaderingen van een werk
De werken moeten starten binnen een jaar na een positief antwoord***. Zo niet moet het nutsbedrijf
binnen het eerste jaar een verlenging vragen* of een nieuwe vraag* indienen.
Het nutsbedrijf meldt iedere wijziging t.o.v. de oorspronkelijke vraag* aan de Stad Gent. De Stad Gent
kan verplichten dat het nutsbedrijf een nieuwe vraag* moet indienen.
```

### ghent-infrastructure-works-regulation-2021 p-95bfec469df38ba967146870 (context by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25)

```text
Artikel 18. Algemene toelating voor en melding van werken
Afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 18 van 56
Dit artikel is niet van toepassing in de Stad Gent. De algemene toelating voor werken en het melden van werken
wordt geregeld in Hoofdstuk III van dit reglement (Jaartoelating voor bepaalde nuts- en infrastructuurwerken
en signalisatie).
18.1. Algemene toelating voor werken ****
(…)
18.2. Melding van werken die onder de algemene toelating vallen
(…)
```

### flemish-energy-decree-2009 p-4b3641c70424770fe35bb2d6 (context by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
Met uitzondering van de uitoefening van de rechten, vermeld in artikel 4.1.23, § 3/1, kan de uitoefening door de netbeheerder van de rechten, vermeld in artikel 4.1.23, de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht, als vermeld in het eerste lid, wil uitoefenen, dan moet de netbeheerder de ondergrondse lijnen of leidingen, de bovengrondse lijnen en de steunen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen, voor zover deze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken netbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de betrokken netbeheerder.
De betrokken netbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (cited by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (context by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (context by lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57)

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

### ghent-infrastructure-works-regulation-2021 p-a82c3bf9e1480eeaedcb3d04 (cited by lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
Artikel 17. Vraag* voor werken
Interpretatieve nota Stad Gent
De Stad Gent hanteert in het kader van de beslissing over de vraag voor werken, zoals bedoeld in de Code, ook
de termen ‘reservatievergunning’ of ’domeintoelating’. Het gaat dan over de beslissing van het college van
burgemeester en schepenen over de vraag om op het openbaar domein van de Stad Gent, in een bepaalde
periode, bepaalde nuts- of infrastructuurwerken te mogen uitvoeren. Afhankelijk van deze beslissing, kunnen de
werken vervolgens concreet ingepland worden en zal de uitvoerder de nodige
signalisatie/uitvoeringsvergunning aanvragen of eventueel gebruik maken van een jaartoelating, voor zover het
NINF-reglement dit toelaat.
De bevoegde dienst is de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte (IPR).
Aanvullende bepaling Stad Gent
De Stad Gent past het systeem van de gebundelde digitale aanvraag toe. Hierbij dient maximaal gestreefd te
worden naar synergie en coördinatie tussen verschillende nuts- en/of infrastructuurwerken. De redenen van een
vastgesteld gebrek aan synergie en coördinatie zijn op eenvoudig verzoek te motiveren door de betrokken
partij(en).
Onverminderd de ter zake geldende rechten en verplichtingen voor nutsmaatschappijen, behoudt de Stad Gent
zich in het kader van het NINF-reglement en het minderhinder-beleid het recht voor om specifieke voorwaarden
Reglement over infrastructuur- en nutswerken in Gent - pag 16 van 56
verbinden aan de domeintoelating/reservatievergunning, alsook om te weigeren of bepalen dat de
aangevraagde werken in een bepaalde periode worden uitgevoerd.
```

### ghent-infrastructure-works-regulation-2021 p-658c9df2648bbe28862d33cc (cited by lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
Vooraleer onderstaande werken uit te voeren op het openbaar domein of aan gemeentelijke
infrastructuur legt het nutsbedrijf de uitvoering van de werken voor aan de Stad Gent:
• Categorie 1 (inclusief overkoppelingen)
• Categorie 2 (inclusief overkoppelingen)
• Specifiek werk
De inhoud van de vraag* is beschreven in art. 19.
Er bestaan 2 systemen om een vraag* in te dienen: 1) ‘gebundelde digitale vraag*’ of 2) ‘individuele
vraag*’’. Elke gemeente kiest één van beide systemen
Het systeem van de ‘gebundelde digitale vraag*’ kan ingaan voor steden en gemeenten die voor dit
systeem kiezen.
17.1. Gebundelde digitale vraag*
De opdrachtgever dient de vraag* digitaal (bijvoorbeeld per mail) in ten vroegste na het verstrijken
van de antwoordtermijn (tien werkdagen – art.13.2) voor de synergie-aanvraag in GIPOD.
Als er andere opdrachtgevers positief reageerden op de synergie-aanvraag, dan dienen de
opdrachtgevers de vraag* digitaal en gebundeld in. De verschillende vragen* van elke opdrachtgever
in het synergiewerk worden in één bundel aan de Stad Gent overgemaakt.
De Stad Gent antwoordt*** ten laatste binnen 6 weken vanaf de dag waarop de vraag* werd
ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om
andere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de
gemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke
```

### ghent-infrastructure-works-regulation-2021 p-2c80f4f87d67fad0f638b61c (context by lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
termijnen en ze meldt dit binnen de 6 weken.
De Stad Gent geeft op een gebundelde vraag* een antwoord*** dat ze bezorgt aan elke
opdrachtgever die meegaat in het synergie-werk.
Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact
op met de Stad Gent om in onderling overleg te beslissen over de startdatum**.
Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en
III.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo
kort mogelijk.
17.2. Individuele vraag*
Elke opdrachtgever dient de vraag* digitaal (of op papier als de Stad Gent dit vraagt) in zonder te
wachten op het resultaat van de synergie-aanvraag.
De Stad Gent antwoordt*** ten laatste binnen 2 maanden vanaf de dag waarop de vraag* werd
ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om
andere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de
gemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke
termijnen en ze meldt dit binnen de 6 weken.
Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact
op met de Stad Gent om in onderling overleg te beslissen over de startdatum**.
Reglement over infrastructuur- en nutswerken in Gent - pag 17 van 56
Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en
```

### ghent-infrastructure-works-regulation-2021 p-64a74abaa1357db01a8d1188 (context by lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47)

```text
Artikel 16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan de Stad
Gent als (mede)opdrachtgever
Bij werken andere dan nutswerken met een andere instantie dan de Stad Gent als
(mede)opdrachtgever (De Lijn, Aquafin, rioolbeheerder, …) wordt een van de instanties aangesteld
als bouwheer. In regel trekt de bouwheer de coördinatie en studie. Art. 15 is van toepassing waarbij
de vermelding “de Stad Gent” moet vervangen worden door bouwheer. Tenzij anders geldende
afspraken werden gemaakt.
De nutsbedrijven worden in kennis gesteld van bepalingen in de samenwerkingsovereenkomst die
hierop zouden afwijken.
Afdeling 3. Vraag* voor werken, algemene toelating voor werken en melding van
werken
```

### ghent-infrastructure-works-regulation-2021 p-9becce572637a1801859e112 (context by lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba)

```text
de contactgegevens van een of meerdere contactpersonen, ten laatste voor de start van de werken.
Als de Stad Gent tijdens de uitvoering van het werk een andere contactpersoon aanduidt, dan meldt
ze dit schriftelijk aan het nutsbedrijf/de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-b229b762b6d4de838b74b80e (cited by lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba)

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

### ghent-infrastructure-works-regulation-2021 p-3b4196d25a73748592b0b1aa (cited by lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba)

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

### ghent-infrastructure-works-regulation-2021 p-39707b1995b4e6735a36c357 (context by lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba)

```text
minderhinder-maatregelen en communicatie. Synergiën tussen werken worden maximaal aangemoedigd.
```

### ghent-infrastructure-works-regulation-2021 p-171393f550d1f238da220974 (context by lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3)

```text
Artikel 31. Keuringen en beproevingen
Nutsbedrijven / opdrachtgevers moeten een systematiek hebben om alle werken van hun aannemers
in het openbaar domein steekproefsgewijs te controleren door middel van verdichtingsproeven. De
Stad Gent kan die systematiek opvragen en indien daar aanleiding toe is in overleg bijsturen.
De Stad Gent moet het toepassen van de systematiek steeds kunnen controleren onder meer met
beschikbare resultaten van proeven.
Als de Stad Gent dit vraagt voor werken van categorie 1 en 2 en specifieke werken die per
uitzondering worden toegestaan in de waarborgperiode en sperperiode van werken met nieuwe
bovenbouw, dan voert de opdrachtgever alle proeven zoals opgenomen in het SB 250 uit, op eigen
kosten. De opdrachtgever moet de Stad Gent uitnodigen voor proeven op werken zoals beschreven
in deze alinea.
De Stad Gent kan vragen om uitgenodigd te worden bij proeven op bepaalde werken. De
opdrachtgever kan hierop ingaan.
De Stad Gent kan beslissen om in eigen opdracht extra beproevingen te doen. Dan is de kost voor de
Stad Gent, tenzij de proef slecht herstel aan het licht brengt. In dat laatste geval is de kost voor de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-b1791cc18234c0bde984bcc9 (cited by lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3)

```text
Artikel 32. Boringen
Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft.
Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in
uitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer.
```

### ghent-infrastructure-works-regulation-2021 p-7dc7c2dcf124da8d3150385f (context by lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3)

```text
Artikel 33. Definitief buiten dienst gestelde leidingen
In het geval van werken met de Stad Gent als bouwheer of medeopdrachtgever voorziet de betrokken
kabel- en leidingbeheerder om alle bij de studiefase gekende definitief buiten dienst gestelde
leidingen, die door de werkzaamheden zichtbaar worden in een gegraven sleuf of ander grondwerk
van de geplande werken van de bouwheer of medeopdrachtgever te verwijderen. Dit geldt ook voor
Reglement over infrastructuur- en nutswerken in Gent - pag 31 van 56
loutere nutswerken met louter nutsbedrijven als opdrachtgever als door het verwijderen het
uitwijken naar de rijweg kan vermeden worden.
Het knippen en verwijderen gebeurt steeds in opdracht en op kosten van de betrokken kabel- en
leidingbeheerder.
Tijdens de uitvoering van de werken wordt nagegaan of de verwijdering effectief kan plaatsvinden.
Bijvoorbeeld: als een leiding vrijkomt omdat andere leidingen verplaatst moeten worden, dan kan
verwijdering wel. Als er echter leidingen louter en alleen verplaatst moeten worden om een definitief
buitendienst gestelde leiding te verwijderen, dan geldt deze regeling niet. Er kunnen specifieke
afspraken over gemaakt worden.
Dit geldt ook voor recent definitief buitendienst gestelde leidingen die vrij komen te liggen als er
omwille van het werk nog eens gegraven moet worden.
Ingeval van de aanwezigheid van leidingen waarvan de beheerder niet gekend is en indien deze
leidingen de werken hindert, dan nodigt de uitvoerder van de werken en de opdrachtgever van het
werk alle leidingenbeheerders die geregistreerd zijn in KLIP en KLIM in de werkzone uit om ten laatste
```

