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

## lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e

- inputSha256: `e3d0043f7342f11834b6cca3cb000f2adbb53100204197ce07a418da556a8d25`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e","kind":"obligation","title":"Ghent NINF regulation, art. 28: someone who speaks Dutch must always be present on the site of utility or infrastructure works in Ghent","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Artikel 28. Algemene bepalingen bij de uitvoering van de werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Not named in the text: The sentence names no actor; it stands in art. 28 (general provisions on the execution of the works) among execution rules, after a sentence addressed to the contractor ('De aannemer handelt volgens de gemaakte afspraken').","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ensure that someone who speaks Dutch is always present on site.","evidenceIds":["e3"]},"timing":[{"text":"Always ('steeds'); the text sets no other time limit.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passages: p-7ef260ef3c287ae5df51e714, p-6d7c6a72b01f5aaf54291b50.","Who must ensure the presence is not stated; the text does not say what level of Dutch suffices. The supervisor's own language requirement under art. 9 is in lk-5e86d9f5-b1c0-4e06-9ce9-b2be974066ba.","For Flie: Flie records no language skills of workers and makes no staffing decision from this proposition.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined art. 9 with the art. 28 site rules; this record states the art. 28 rule on a Dutch speaker on site, with the actor left as unnamed in the text. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 28 rule that a Dutch speaker is always present on site."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e4"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-710a62e7-dc10-4ad4-b237-b26956862549

- inputSha256: `011c701e4325b3a1f1b684e33e1043ad8d8632d707934e07b30de50ece9d5a3a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-9becce572637a1801859e112 (context), ghent-infrastructure-works-regulation-2021/p-b229b762b6d4de838b74b80e (cited), ghent-infrastructure-works-regulation-2021/p-3b4196d25a73748592b0b1aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-710a62e7-dc10-4ad4-b237-b26956862549","kind":"obligation","title":"Ghent NINF regulation, art. 9: the client of the works, its appointee, its successor and the executor of the works must all comply with the code; the client includes compliance with the code in the assignment of the executor of the works and checks and enforces that the executor complies","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"Artikel 9. Toezichter en/of contactpersoon van de opdrachtgever"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"Zowel de opdrachtgever van de werken zelf als zijn aangestelde, zijn opvolger en de uitvoerder van"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"de werken moeten de bepalingen van deze code naleven."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"De opdrachtgever van de werken neemt de naleving van de code mee op in de opdracht van de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b229b762b6d4de838b74b80e","quote":"uitvoerder van de werken; hij controleert en dwingt af dat die de code naleeft."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of the works, its appointee, its successor and the executor of the works; for the contractual duty, the client.","evidenceIds":["e2","e4"]},"action":{"text":"Comply with the code; the client includes compliance in the executor's assignment and checks and enforces it.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"All four (the client itself, its appointee, its successor and the executor of the works) must comply with the provisions of the code.","evidenceIds":["e2","e3"]},{"text":"The client includes compliance with the code in the assignment of the executor of the works, and checks and enforces that the executor complies with the code.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e6"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passage: p-b229b762b6d4de838b74b80e.","The Ghent interpretative note to art. 9 stresses that coordination and supervision remain the responsibility of clients and executors and that the City may take measures, such as refusing a permit, after repeated shortcomings; it is not a claim of this record.","For Flie: a subcontract or work-order template could carry an office-entered reference to the Ghent code; Flie does not decide whether the code applies or is complied with.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22 after two blind Opus initial reviews (claude-w25-rev-a and -b); this record states the art. 9 compliance duty and adds the client's duty to include compliance in the executor's assignment and to check and enforce it. Quotations re-checked against the archived text.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 9 duty of all parties to comply with the code and the client's duty to impose and enforce it on the executor."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e6"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-80e62468-8e05-4810-8074-4283fe193b6b

- inputSha256: `fbc00ad7f1d424b955ab1bd2f19935c523ba43209073fec91ae31ba84cad6b1c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-f8fd940861d7d4415d66c64d (context), ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (cited), ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80e62468-8e05-4810-8074-4283fe193b6b","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (Ghent supplementary provision on signalling): permitted signalling is fully placed in line with the traffic rules before the occupation starts and removed immediately after; parking-ban signs are placed at the latest 48 hours before the occupation, the deadline for reporting the number plates of vehicles parked between the signs through the City's e-form; dates and hours on the blue sub-sign keep parking places out of use no longer than needed; signs stand on or against the parking strip or verge, not on the footpath or cycle path, unless there is in fact no other option; 'cyclists dismount' signs are in principle not allowed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"worden en is onmiddellijk erna te verwijderen."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Borden ‘fietsers afstappen’ zijn in principe niet toegestaan."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The holder of the signalling permit for works in Ghent (the client or its contractor).","evidenceIds":["e7"]},"action":{"text":"Place, maintain and remove permitted signalling according to the Ghent principles.","evidenceIds":["e7","e1","e11"]},"conditions":[{"text":"Signalling is fully placed in line with the traffic rules before the occupation starts and removed immediately after it.","evidenceIds":["e1","e2"]},{"text":"Number plates of vehicles parked between the signs at that moment are reported through the City's e-form; the regulation makes the 48-hour mark before the occupation starts the final deadline for that report.","evidenceIds":["e3","e4","e5"]},{"text":"Dates and hours on the blue sub-sign keep parking places out of public use no longer than necessary.","evidenceIds":["e6"]},{"text":"Signs are placed on or against the parking strip or on the verge, not on the footpath or cycle path; 'cyclists dismount' signs are in principle not allowed.","evidenceIds":["e8","e10"]}],"exceptions":[{"text":"Signs may be placed elsewhere only if there is in fact no other possibility and pedestrian and cyclist flow is hindered as little as possible.","evidenceIds":["e9"]}],"timing":[{"text":"Parking-ban signs at the latest 48 hours before the occupation starts.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e12"]}],"quantities":[{"text":"48 hours.","evidenceIds":["e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner reminder 48 hours before a Ghent occupation, entered by the office, could prompt placing parking-ban signs; a dated photo could document placement if the company switches such a step on.","Follow-up 2026-12-10: 'the traffic rules' are, for works signalling, art. 78 of the Road Code of 1975 (`road-code-1975`; in Flanders replaced by arts. 55-57 of the Flemish traffic regulation of 19 July 2024 from 1 June 2027) and the ministerial decree of 7 May 1999 (`road-works-signalling-ministerial-decree-1999`); see lk-4decdd2d-ec7a-4049-b184-138f9d1678ab for the duty to signal and the mayor's authorisation. The rule on placing parking-ban signs 48 hours ahead is Ghent's own; the federal or Flemish rules on advance notice of temporary parking bans were not checked.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e12"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-855b1645-f8f7-405f-9fce-d3b1e94733e5

- inputSha256: `f6d892d600aa3eaf7923fe4ca7e088ead6707863f93e88aa715f0acadb44320f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (cited), ghent-infrastructure-works-regulation-2021/p-62a490f95b10d816b2de4e54 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-855b1645-f8f7-405f-9fce-d3b1e94733e5","kind":"obligation","title":"Ghent NINF regulation, art. 39.1: the contractor takes appropriate measures to prevent damage, paying attention among other things to trees, greenery and other plantings, sewer house connections and traffic loops","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht\nbesteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,\nverkeerslussen, …"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor (aannemer) of works in the Ghent public domain.","evidenceIds":["e1"]},"action":{"text":"Take appropriate measures to prevent damage.","evidenceIds":["e1"]},"conditions":[{"text":"Attention is paid among other things to trees, greenery and other plantings, sewer house connections and traffic loops; the list is open ('o.a.', '…').","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The interpretative note to art. 39.1 defines 'rules of the art' broadly (European and Belgian law, standards, technical specifications, reference specifications and craft customs).","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e2"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45

- inputSha256: `17842680227cb311de1aae7b3254efddcabaca267a76bdb5e99c01c83a552db7`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-5aa7cd4c3a8da393766bebf1 (context), ghent-infrastructure-works-regulation-2021/p-953dbb5d48b889ab0c5b270a (cited), ghent-infrastructure-works-regulation-2021/p-6de29d516c5dff88767ae988 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45","kind":"obligation","title":"Ghent NINF regulation, art. 40 (stopping works): if the safety of staff, residents or traffic cannot be guaranteed or the works do not follow the agreements, the City or the police may by reasoned decision, without any compensation for the utility company or client, stop the approved works temporarily, partly or wholly, impose changes and even order their termination with restoration of the site; this is discussed beforehand except for measures needed in an acute safety problem, and does not diminish the responsibilities of the utility company or client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"Als de veiligheid van personeel, omwonenden en/of verkeer niet kan worden gegarandeerd of als"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"niet volgens de afspraken wordt gewerkt, dan kan de Stad Gent of de politie, met gemotiveerde"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"beslissing, zonder dat het nutsbedrijf / de opdrachtgever op enige vergoeding aanspraak kan maken,"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"de goedgekeurde werken tijdelijk, gedeeltelijk of geheel stilleggen, alsook wijzigingen doorvoeren en"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"zelfs de stopzetting bevelen met herstelling van de site in haar oorspronkelijke toestand. Hierover"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-953dbb5d48b889ab0c5b270a","quote":"veiligheidsprobleem. Door de tussenkomst van de Stad Gent wordt geen afbreuk gedaan aan de"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent or the police (power); the utility company or client (bears the consequences).","evidenceIds":["e2","e3"]},"action":{"text":"By reasoned decision, stop approved works temporarily, partly or wholly, impose changes or order termination with restoration of the site.","evidenceIds":["e2","e4","e5"]},"conditions":[{"text":"The safety of staff, residents or traffic cannot be guaranteed, or the works are not carried out according to the agreements.","evidenceIds":["e1","e2"]},{"text":"No compensation is due to the utility company or client; the City's intervention does not reduce their responsibilities.","evidenceIds":["e3","e6"]}],"exceptions":[{"text":"Prior consultation takes place, except for measures needed in an acute safety problem.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Other articles give similar stop powers for specific breaches (information duty, working hours, temporary bans, accessibility).","For Flie: a stoppage ordered by the City could be logged by the office on the work order with its date and reason; it has no effect on workers' time records beyond what the company enters.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e7"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-981ff420-40eb-4599-8f7f-ba902eda61a9

- inputSha256: `64ff29091b8252f9573aa08c295b580566c353233591c182602e0bad48bdcb32`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-e0ae1eb4b1aa82a148163679 (context), ghent-infrastructure-works-regulation-2021/p-21bb3846f13cf40bf6396722 (cited), ghent-infrastructure-works-regulation-2021/p-85da86c78ed141e59baf6f88 (context), ghent-infrastructure-works-regulation-2021/p-c8d52e3674027e8ae6009c51 (cited), ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-981ff420-40eb-4599-8f7f-ba902eda61a9","kind":"deadline","title":"Ghent NINF regulation, art. 24 (start of works): the client of category 1 or 2 works or specific works (or of a new phase when the City asks) gives the City a completed notification form (model of art. 25) at the latest five working days before the start, entered in GIPOD once GIPOD allows it; public transport, waste collection and emergency services are also told five working days ahead where the works risk hindering them or need a diversion; the notification states how the residents' information duty of art. 26 was met, unless this was already done beforehand, and the City may refuse the start or stop the works if it was not; the City may set its own system and term for category 3 notifications","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Stad Gent, ten laatste vijf werkdagen voor de aanvang van (synergie)werken van categorie 1 of 2 of"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"specifieke werken of een nieuwe fase binnen zo’n werk (indien melding van de start van de fases"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"gevraagd door de Stad Gent) een ingevuld meldingsblad volgens het model in art. 25. Zodra GIPOD"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Het nutsbedrijf/ de opdrachtgever (andere dan de Stad Gent) of zijn/haar aangestelde bezorgt de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"huisvuilinzameling, de noodhulp (de politie, brandweer, ambulance) het risico lopen te worden"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"gehinderd of een wegomlegging noodzakelijk is, dan worden zij eveneens ten laatste vijf werkdagen"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"Bij de melding van start van de werken moet duidelijk aangegeven worden op welke manier de informatieplicht"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"In afwachting van een adequate oplossing via GIPOD, behoudt de Stad Gent zich recht voor om een eigen"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c8d52e3674027e8ae6009c51","quote":"Nummer wachtdienst (24 uur op 24 uur en 7 dagen op 7 bereikbaar)"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-21bb3846f13cf40bf6396722","quote":"van artikel 26 vervuld werd, tenzij dit reeds op voorhand is gebeurd."}],"actor":{"text":"The utility company or client (other than the City) of the works, or its appointee.","evidenceIds":["e4"]},"action":{"text":"Notify the start of the works to the City with the art. 25 notification form, and to affected services.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"Applies to (synergy) works of category 1 or 2, specific works, and a new phase of such a work where the City asks for phase notifications.","evidenceIds":["e1","e2","e3"]},{"text":"The form (art. 25) includes, among other things, a 24/7 standby number, place, nature, start date and expected end date (including repair) and contractor details.","evidenceIds":["e10"]},{"text":"Public transport, household waste collection and emergency services (police, fire brigade, ambulance) are also notified, likewise at the latest five working days before, when they risk being hindered or a diversion is needed.","evidenceIds":["e5","e6"]},{"text":"The notification states how the information duty of art. 26 was fulfilled, unless this was already done beforehand; if the information duty was not fulfilled, the City may refuse the start or stop the works.","evidenceIds":["e7","e12","e8"]}],"exceptions":[{"text":"For category 3 works the City reserves its own system and term for notification, pending a GIPOD solution.","evidenceIds":["e9"]}],"timing":[{"text":"At the latest five working days before the start of the works or phase; entered in GIPOD as soon as GIPOD allows.","evidenceIds":["e1","e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e11"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The rest of art. 24 (a later passage) adds that a start delayed by more than one week must be announced to the City and residents; not stated here.","For Flie: a Ghent work order could carry an office reminder five working days before its planned start to send the notification; Flie sends nothing to the City or GIPOD.","Not stated in the claims: for category 3 works the Code text of art. 24 has the client send the City a digital overview list of started works at the latest on the first working day after the start (or at the moment of the start where it reports in real time); Ghent's partly derogating provision reserves the City's own system and term for these notifications.","LR5 improvement 2026-12-24: condition 3 now carries the proviso of the Ghent partly derogating provision to art. 24 ('tenzij dit reeds op voorhand is gebeurd': unless this was already done beforehand).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e11"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Entry of the notification in GIPOD follows only once GIPOD allows it (art. 24), a moment the archive does not date. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15

- inputSha256: `5c0c6ab441f63f6275a50abf18d799630e02a349bbc2cea2654c3f6d0e721106`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (cited), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15","kind":"deadline","title":"Ghent NINF regulation, art. 26 (Ghent supplementary provision on information of residents): communication is given in time and clearly about the nature and reason of the utility and infrastructure works, the concrete extent and duration (start and end date) of the hindrance, any diversions per mode of transport, any arrangements on waste collection and deliveries, and the contact details of the client or pilot, the site manager and, if different, the person responsible for signalling; where the works affect mobility in or accessibility of one or more streets, the residents' letter is delivered at the latest 7 calendar days before the start of the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Er moet tijdig en duidelijk gecommuniceerd worden over de aard en het waarom van de nuts- en\ninfrastructuurwerken, de concrete omvang en de duur (begin- en einddatum) van de hinder, eventuele\nomleidingen voor verschillende vervoersmodi, eventuele maatregelen en afspraken rond afvalinzameling,\nbelevering, … en de contactgegevens (naam, mail, telefoon) van de opdrachtgever/piloot, de uitvoerder\n(werfverantwoordelijke) en – indien verschillend – de verantwoordelijke voor de signalisatie."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die de mobiliteit in en/of de bereikbaarheid van een of meerdere straten impacteren, de moet de\nbewonersbrief uiterlijk 7 kalenderdagen vóór de start van de werken bedeeld worden.."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,\nbehalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde\ntermijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie\naan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen\nof de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de\nstart van het werk dat de info geleverd moest worden volgens art. 24-26."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The provision uses passive wording and does not name who communicates; it concerns utility and infrastructure works in Ghent other than urgent works and category 3 works not part of a wider project or development. For category 1 and 2 and specific works, art. 26.2 says each client takes the initiative for the information about its own works, unless the City decides otherwise during the prior consultation.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Communicate in time and clearly about the works with the listed content and, where the works affect mobility in or accessibility of one or more streets, deliver the residents' letter at the latest 7 calendar days before the start.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The communication covers the nature and reason of the works, the concrete extent and duration (start and end date) of the hindrance, any diversions for the different modes of transport, any measures and arrangements on waste collection, deliveries and similar, and the contact details (name, e-mail, telephone) of the client or pilot, the executing contractor (site manager) and, if different, the person responsible for signalling.","evidenceIds":["e1"]},{"text":"The 7-calendar-day term applies to works that affect mobility in and/or accessibility of one or more streets.","evidenceIds":["e2"]},{"text":"For category 1 and 2 and specific works, the principles of this supplementary provision, including its terms, apply unless the permit or prior agreements with the City provide otherwise (art. 26.2).","evidenceIds":["e5"]},{"text":"Other or additional conditions on information and communication may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e6"]},{"text":"The City may refuse the start of the works or stop them if the information duty is not fulfilled. Under art. 26.4, if the start notification or the written information to residents was not given or not given in time, the City may postpone the start or stop the works until the necessary information is delivered plus the minimum term before the start in which it had to be given under arts. 24-26.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"Urgent works and category 3 works that are not part of a wider project or development follow adapted rules (art. 26.3; see lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-de8ffefa-90f8-4c80-a518-632270a82272 and lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d).","evidenceIds":["e3"]}],"timing":[{"text":"The residents' letter is delivered at the latest 7 calendar days before the start of the works where they affect mobility in or accessibility of one or more streets; the general communication must be given in time (no term stated).","evidenceIds":["e2","e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e9"]}],"quantities":[{"text":"7 calendar days before the start.","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Where category 1 and 2 and specific works affect mobility or accessibility, the 48-hour written information of art. 26.2 (lk-3c3483c4-5e90-427f-a9fa-965e8ccb8a75) applies as well; the text does not say whether one letter can meet both.","For Flie: an office reminder tied to a Ghent work order's planned start (7 calendar days) could help the company meet this term; Flie sends no letters itself and keeps no residents' data.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the content of the communication and the 7-calendar-day residents' letter of the Ghent supplementary provision). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e9"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a4eb74ff-0415-472d-82aa-024c35d68d96

- inputSha256: `eaf98325f49dd8c0d34672ee8b13d8dee3287dd4efcd831bb0ba7716232f84fb`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-35276fd92f53ec7f2720727f (context), ghent-infrastructure-works-regulation-2021/p-89a183b981e86cae49c23ccf (cited), ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4eb74ff-0415-472d-82aa-024c35d68d96","kind":"deadline","title":"Ghent regulation on infrastructure and utility works, art. 21: the contractor submits its signalling plan for approval to the Ghent police or the City; works start only after signalling has been placed under an approved plan","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen\nindien van toepassing) ter goedkeuring voor bij de politie van de Stad Gent of de Stad Gent."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd\nsignalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken\n(art.17), …) en meldingen zijn gebeurd."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"De Stad Gent kan steeds opleggen dat bepaalde werken categorie 3 enkel uitgevoerd\nmogen worden met een signalisatievergunning."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij\nbezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en\nde aannemer past de signalisatie onmiddellijk aan."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"antwoordt binnen de maand nadat de signalisatie-aanvraag werd ingediend in het geval\nvan werken van categorie 1 en 2 en specifieke werken (met uitzondering van klantaansluitingen)."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"het geval van categorie 3 werken met verkeershinder en in het geval van klantaansluitingen\nantwoordt de Stad Gent binnen de vijf werkdagen nadat de signalisatie-aanvraag werd ingediend."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard\nantwoordtermijn van 5 werkdagen."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor of the utility company or client.","evidenceIds":["e1"]},"action":{"text":"Submits its signalling plan, with diversions where applicable, for approval to the police of the City of Ghent or to the City, and starts the works only after the necessary signalling has been placed according to an approved plan and the other required approvals and notifications have been given.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The City may always require that certain category 3 works be carried out only with a signalling permit.","evidenceIds":["e4"]},{"text":"The permit issuer may give additional written directions for safety or mobility; the contractor adapts the signalling at once.","evidenceIds":["e5"]}],"timing":[{"text":"The City or the police answer within one month of the signalling request for category 1 and 2 works and specific works, except customer connections.","evidenceIds":["e6"]},{"text":"The City answers within five working days for category 3 works with traffic hindrance and for customer connections; by a partly derogating provision Ghent does not guarantee that term for them.","evidenceIds":["e7","e8"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e9"]}],"quantities":[{"text":"One month; five working days.","evidenceIds":["e6","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Ghent calls the signalling permit also an 'execution permit' (uitvoeringsvergunning) because it also governs occupation of the public domain and execution conditions.","For Flie: a site record could hold the approved signalling plan and permit dates entered by the office; a correction notice could be logged as a dated task. Flie does not apply for signalling permits.","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only the approval of the signalling plan in Ghent (art. 21).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e2"],"note":"Atomic successor: the approval of the signalling plan in Ghent (art. 21)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e9"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a881ccb4-35c4-40cc-923a-174bb6babe71

- inputSha256: `ab4b2537a2afb39696c12dee8ff257b3bf76d885486922c91b212e1385501e89`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (cited), ghent-infrastructure-works-regulation-2021/p-7838b0f4d7fb1ee176e188a5 (cited), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (context), ghent-infrastructure-works-regulation-2021/p-71ba7e7ffb082b70e2ef16be (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a881ccb4-35c4-40cc-923a-174bb6babe71","kind":"deadline","title":"Ghent NINF regulation, art. 37.3, para. 1 (definitive repair by the client): the utility company or client starts the definitive repair of the public domain immediately and at the latest within five working days after the works in the trench or pit; the term can be extended with thorough reasons (for example weather) and after consultation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"37.3. Definitief herstel door de opdrachtgever en verplichting tot verbeterd herstel"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"Het (nuts)bedrijf/ de opdrachtgever start met de definitieve herstelling van het openbaar domein"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"onmiddellijk (ten laatste binnen de vijf werkdagen) na de werken in de sleuf/put. Deze termijnen"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-9de581a0ae088f528ecc8275","quote":"kunnen mits grondige motivatie (bijvoorbeeld weersomstandigheden) en mits overleg worden"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"De opdrachtgever herstelt voorlopig als hij (per uitzondering zoals bepaald in art. 37.3, al. 1) niet"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7838b0f4d7fb1ee176e188a5","quote":"37.4. Definitief herstel door de Stad Gent op kosten van de opdrachtgever"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of the works.","evidenceIds":["e1","e2"]},"action":{"text":"Start the definitive repair of the public domain within the term.","evidenceIds":["e2","e3"]},"exceptions":[{"text":"The term can be extended with thorough reasons (for example weather) and after consultation.","evidenceIds":["e3","e4"]},{"text":"Where, by way of exception under art. 37.3, para. 1, the client cannot repair definitively at once (within five working days), it repairs provisionally under art. 37.2; in the cases of art. 37.4 the City may itself order the definitive repair at the client's cost.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The definitive repair starts immediately and at the latest within five working days after the works in the trench or pit.","evidenceIds":["e2","e3"]},{"text":"'Werkdagen' are Monday to Friday except statutory public holidays (art. 59).","evidenceIds":["e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e8"]}],"quantities":[{"text":"Five working days.","evidenceIds":["e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Where by way of exception the client cannot repair definitively at once, it repairs provisionally under art. 37.2 (lk-e1ed32d0-c88a-4e69-9a42-e8c7875a0a87); in the cases of art. 37.4 the City may itself order the definitive repair at the client's cost (lk-4c57eaa2-ec63-4149-9a2d-a48388f03a57). The improved repair after a City warning is in lk-3706cf84-71bc-4398-9874-adf8414df3b9.","For Flie: a Ghent work order could carry the date the trench work ended and an office-visible start date for the definitive repair.","LR5 improvement 2026-12-24: split from the compound record lk-2e5efb75-96bb-480c-8066-0756152ae4c4 (claude-w25-rev-a f1, ATOMICITY, MAJOR); this record holds the client's definitive-repair start term of art. 37.3, para. 1, and adds the art. 59 meaning of working day (claude-w25-rev-b f1). Quotations re-read against the archived text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2e5efb75-96bb-480c-8066-0756152ae4c4","evidenceIds":["e2"],"note":"Atomic successor: the client's start term for the definitive repair (art. 37.3, para. 1)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e8"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ad28743a-bd60-4ce7-b726-547b8dbb1920

- inputSha256: `adea2a660d4bf95731a6c770cec47c6aa79bc7e9301c73d3eb7daf87eed0c536`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad28743a-bd60-4ce7-b726-547b8dbb1920","kind":"obligation","title":"Ghent NINF regulation, art. 28 (Ghent supplementary provision): site transport uses the higher road network as far as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Het werftransport maakt zoveel mogelijk gebruik\nvan het hoger wegennet."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor; art. 28 states the site-transport principles impersonally.","evidenceIds":["e2"]},"action":{"text":"Route site transport over the higher road network as far as possible.","evidenceIds":["e1"]},"exceptions":[{"text":"Execution conditions are also set in the applicable permit(s), and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it (art. 28, Ghent supplementary provision).","evidenceIds":["e4","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The water-transport principles of the same provision are recorded in lk-eff50574-7e9a-459e-aaac-defb1baf0ce1 and lk-f438df9f-53d0-40df-a12a-7260e61dddcb.","For Flie: a planner could see the company's own note of this Ghent site-transport principle; no automatic routing, tracking or block is implied.","LR5 improvement 2026-12-24: split from lk-306e2eb3-3238-4099-8f24-a636c58d4a90, which two Opus final reviews (claude-w25-rev-a and -b, package lp-fe76d1d47e62209137695a57) found joined three separately amendable rules of art. 28 (higher road network, water transport for large logistic projects, the client's proof for a water-bound site) with different triggers or actors; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-306e2eb3-3238-4099-8f24-a636c58d4a90","evidenceIds":["e1"],"note":"Atomic successor of the compound record, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e5"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b3dd9174-3526-4a08-8ab5-0e7535da0388

- inputSha256: `fe27da1a5db805457ea3d1befc13bcf2e52b2e13e93b0cdd3092e410e1e39f5d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (cited), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3dd9174-3526-4a08-8ab5-0e7535da0388","kind":"obligation","title":"Ghent NINF regulation, art. 26.2 (category 1 and 2 and specific works, Ghent partly derogating provision): a board at the site states the name of the client, a telephone number of the client, the start date and the expected end date or the execution term","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-f76a9bcdf6b63d95926d69d0","quote":"Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de\nopdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"26.2. Werken van categorie 1 en 2 en specifieke werken"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of\nom de noodzakelijke informatie/melding van de start alsnog te bezorgen."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The provision uses passive wording and does not name who places the board; it applies to category 1 and 2 and specific works in Ghent, and the board names the client.","evidenceIds":["e1","e2"]},"action":{"text":"Have a board at the site stating the client's name and telephone number, the start date and the expected end date or execution term.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to category 1 and 2 and specific works (art. 26.2).","evidenceIds":["e2"]},{"text":"The City may also urge the client to place the information boards along the site (art. 26.4).","evidenceIds":["e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 26.2 states no period during which the board must stay (unlike the board of art. 26.3 for category 3 and urgent works, 'from the start until (provisional) repair', lk-2d02afc8-895e-446f-8017-448de87876d9).","Art. 66, § 3 (chapter III, whose commencement date is unknown) applies the information duty of art. 26.2 to works under an annual authorisation unless the college sets other conditions (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","For Flie: a work order photo of the site board could document compliance, if the company switches such a step on; nothing is added to the worker's screen by default.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the site board of art. 26.2). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e4"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40

- inputSha256: `3cab2fa7c9f47392b3f7a8e1d577402aa613075886576334191a36c716fcab69`
- dependencyDigests: `{"lk-8b58749c-7629-4e66-9b84-b9833325cadf": "746c1274e7c9e1a9540471861a54662fe7957d06e5b6139d7e560141b811d090"}`
- passages: ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40","kind":"obligation","title":"Ghent NINF regulation, art. 28: for category 1 works a works diary (dagboek van de werken) is always available for inspection on site","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Artikel 28. Algemene bepalingen bij de uitvoering van de werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Not named in the text: The sentence names no actor; it stands in art. 28 (general provisions on the execution of the works) among execution rules, after a sentence addressed to the contractor ('De aannemer handelt volgens de gemaakte afspraken').","evidenceIds":["e1","e2","e3"]},"action":{"text":"Keep a works diary available for inspection on site.","evidenceIds":["e3"]},"conditions":[{"text":"Only for category 1 works.","evidenceIds":["e3"]}],"timing":[{"text":"Always ('steeds'); the text sets no other time limit.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Split in LR5 from lk-1e42c036-4160-4262-9141-4c927da01c22; passages: p-7ef260ef3c287ae5df51e714, p-6d7c6a72b01f5aaf54291b50.","Who keeps the diary and what it must contain are not stated in this sentence. Category 1 works are defined in art. 50.1 (an area of more than 50 m² or a length of more than 100 running metres opened, or a boring of more than 50 running metres), recorded in lk-8b58749c-7629-4e66-9b84-b9833325cadf.","For Flie: a site diary could be compiled from existing time and work-order records and shown on site; Flie does not decide the works category.","LR5 improvement 2026-12-24: split from the compound record lk-1e42c036-4160-4262-9141-4c927da01c22, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined art. 9 with the art. 28 site rules; this record states the art. 28 works-diary rule for category 1 works, with the actor left as unnamed in the text. Quotations re-checked against the archived text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1, claude-w25-rev-b f1), a DEPENDS_ON link to the art. 50 category definitions replaces the 'not analysed' limitation.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1e42c036-4160-4262-9141-4c927da01c22","evidenceIds":["e1","e3"],"note":"Atomic successor: art. 28 works diary on site for category 1 works."},{"type":"DEPENDS_ON","target":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","evidenceIds":["e3"],"note":"The rule applies to 'werken categorie 1', defined in art. 50, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e4"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b

- inputSha256: `090a873c3d2340d1c252916f376b93295292ecc8103da096235d07a57ba78e99`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (cited), ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (context), ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (hindrance-reduction measures and accessibility): entrances and passages to garages are interrupted as briefly as possible unless technically unavoidable, and, unless otherwise agreed with the City and communicated to those concerned, access is made possible at the end of each day; specific arrangements may be made on these terms","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-11fb3f72bd9ff76763bc360c","quote":"• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch\nonvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan\nde betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen\nspecifieke afspraken gemaakt worden over deze termijnen."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering\nvan hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te\nvoorzien.\nHierbij moet rekening gehouden worden met o.a. volgende maatregelen :"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City, utility companies and other clients of works in Ghent, which commit to limit hindrance in carrying out their works.","evidenceIds":["e2"]},"action":{"text":"Interrupt garage entrances and passages as briefly as possible and make access possible at the end of each day.","evidenceIds":["e1"]},"conditions":[{"text":"Entrances or passages to garages are interrupted as briefly as possible, unless technically unavoidable.","evidenceIds":["e1"]},{"text":"Unless otherwise agreed with the City and communicated to those concerned, access is made possible at the end of each day; specific arrangements may be made on these terms.","evidenceIds":["e1"]},{"text":"This is among the measures to be taken into account under the commitment of the City and the clients to limit hindrance as far as possible.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 34.1 introduces this point as a measure that 'must be taken into account' in limiting hindrance, under a commitment of the City and the clients. The City may impose further conditions in its answer or permits, and art. 34.3 lets it order compliance, act ex officio at the client's cost or stop the works.","Art. 34.1 lets the City's contact person and the utility company or client agree an exception to 'these provisions' for technical reasons; in the archived PDF that paragraph is indented under the bullet on weekends and holiday periods (lk-47ab3252-091d-46b8-bb12-eb59596a0fa5), and whether it also covers this measure is not stated.","Art. 66, § 4 (chapter III, whose commencement date is unknown) requires art. 34 to be strictly observed also for works under an annual authorisation (lk-43f2f1b0-24a0-4b20-983a-9f331671229f).","LR5 improvement 2026-12-24: split from the compound record lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately listed measures of art. 34.1 with different triggers, quantities and exceptions; this record states one of them (garage entrances interrupted as briefly as possible and access restored at the end of each day). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d1745a70-1d13-43ba-86e1-cc8b8509eeba","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e3"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d

- inputSha256: `516c7c6bded3af980ec5233c1edfd6d3a4ae0349973ae657ff6daf941ecbc8b4`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (context), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d","kind":"deadline","title":"Ghent NINF regulation, art. 26.3 (category 3 works, Ghent partly derogating provision): for category 3 works not part of a wider project or development and not executable under an annual authorisation that affect access to shops, catering businesses, companies or community facilities or the permitted use of adjacent public domain for terraces, displays and similar, or that involve an interruption of utility supply, the operators are contacted directly at the latest 5 calendar days before the start of the works to discuss the best possible approach","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang\ntot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van\naanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een\nonderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de\nwerken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken."}],"actor":{"text":"The text does not name who contacts the operators (passive wording); the rule concerns category 3 works in Ghent not executable under an annual authorisation.","evidenceIds":["e4"]},"action":{"text":"Contact the operators directly to discuss the best possible approach.","evidenceIds":["e4"]},"conditions":[{"text":"The adapted rules of art. 26.3 apply to urgent works and category 3 works that are not part of a wider project or development (Ghent supplementary provision of art. 26); works that are part of one are not covered by this record (see the general art. 26 rules in lk-af5874ec-2555-4a6b-9dcd-179269958290).","evidenceIds":["e1"]},{"text":"The work is a category 3 work not executable under an annual authorisation and affects access to shops, catering businesses, companies or community facilities or the permitted use of adjacent public domain for terraces, displays and similar, or involves an interruption of utility supply.","evidenceIds":["e4"]},{"text":"Other or additional information and communication conditions may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e2"]}],"timing":[{"text":"At the latest 5 calendar days before the start of the works.","evidenceIds":["e4"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"quantities":[{"text":"5 calendar days.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The general Ghent supplementary provision of art. 26 sets a comparable 5-calendar-day operator contact for works in general; it is recorded in lk-af5874ec-2555-4a6b-9dcd-179269958290. Whether an annual authorisation exists at all depends on the commencement of chapter III (art. 69), which is unknown.","LR5 improvement 2026-12-24: split from the compound record lk-5e377930-6684-40f9-baff-e1dc453e9cbb, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined four separately amendable rules of art. 26.3 with different triggers and addressees; this record states one of them, and adds the scope qualifier of the Ghent supplementary provision of art. 26 (works not part of a wider project or development). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","evidenceIds":["e4"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e3"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), whose own start is not dated in the archive. The exclusion of works under an annual authorisation (art. 26.3) can take effect only once chapter III is in force. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d563c5a0-88a6-42a6-a453-7472a0e781f3

- inputSha256: `d22ff9843a2be269ddfe5d88c103a55d82108c3ea55a5dc4e1f6373399e65ec5`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2d1093284d0b9608052853a5 (context), ghent-infrastructure-works-regulation-2021/p-7683de519c08418c654d433f (cited), ghent-infrastructure-works-regulation-2021/p-ebf7f2dbc7f56f0ed74e3fbf (cited), ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d563c5a0-88a6-42a6-a453-7472a0e781f3","kind":"deadline","title":"Ghent NINF regulation, art. 26 (Ghent supplementary provision on information of residents): where works affect access to shops, catering businesses, businesses or community facilities, or the permitted use of adjoining public domain for terraces, displays and the like, or where works involve an interruption of utility supply, the operators are contacted directly at the latest 5 calendar days before the start of the works to discuss the best possible approach","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Bij werken die impact hebben op de toegang tot handels- en horecazaken, bedrijven of gemeenschaps-\nvoorzieningen, dan wel het vergund gebruik van aanpalend openbaar domein voor terrassen, uitstallingen e.d.\nof bij werken die gepaard gaan met een onderbreking van de toelevering van nutsvoorzieningen, moet ten\nlaatste 5 kalenderdagen vóór de start van de werken rechtstreeks contact opgenomen worden met de uitbaters\nom de best mogelijke aanpak te bespreken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"Voor dringende werken en werken van categorie 3, die geen onderdeel uitmaken van een ruimere aanleg of\nproject, gelden aangepaste regels."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De principes van voorgaande aanvullende bepaling zijn van toepassing, met inbegrip van de daarin vermelde\ntermijnen, tenzij anders voorzien in de vergunning of op basis van voorafgaande afspraken met de Stad Gent."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7683de519c08418c654d433f","quote":"Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)\nopgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van\nde werken."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ebf7f2dbc7f56f0ed74e3fbf","quote":"De Stad Gent kan de start van de werken weigeren of werken stilleggen als de informatieplicht niet vervuld is."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The provision uses passive wording and does not name who contacts the operators; it concerns utility and infrastructure works in Ghent other than urgent works and category 3 works not part of a wider project or development.","evidenceIds":["e1","e2"]},"action":{"text":"Contact the operators directly, at the latest 5 calendar days before the start, to discuss the best possible approach.","evidenceIds":["e1"]},"conditions":[{"text":"Applies where the works affect access to shops and catering businesses, businesses or community facilities, or the permitted use of adjoining public domain for terraces, displays and the like, or where the works involve an interruption of the supply of utilities.","evidenceIds":["e1"]},{"text":"For category 1 and 2 and specific works, the principles of this supplementary provision, including its terms, apply unless the permit or prior agreements with the City provide otherwise (art. 26.2).","evidenceIds":["e3"]},{"text":"Other or additional conditions on information and communication may be imposed through the required permit(s) or follow from agreements between the City and the client of the works.","evidenceIds":["e4"]},{"text":"The City may refuse the start of the works or stop them if the information duty is not fulfilled.","evidenceIds":["e5"]}],"exceptions":[{"text":"Urgent works and category 3 works that are not part of a wider project or development follow adapted rules (art. 26.3; see lk-e55e4392-f3e3-4ac0-9da4-046a446e476c, lk-2d02afc8-895e-446f-8017-448de87876d9, lk-de8ffefa-90f8-4c80-a518-632270a82272 and lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d).","evidenceIds":["e2"]}],"timing":[{"text":"At the latest 5 calendar days before the start of the works.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e6"]}],"quantities":[{"text":"5 calendar days before the start.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 26.4 names the start notification and the written information to residents; whether its postponement until the information is delivered plus the minimum term also covers this operator contact is not stated. Art. 26.1 adds that the client makes sufficient arrangements on accessibility and deliveries with, among others, the traders; not stated as a claim here.","For category 3 works not part of a wider project and not executable under an annual authorisation, art. 26.3 holds its own 5-calendar-day operator contact (lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d).","For Flie: an office reminder 5 calendar days before a Ghent work order's planned start could help the company meet this term; Flie contacts no operators itself.","LR5 improvement 2026-12-24: split from the compound record lk-af5874ec-2555-4a6b-9dcd-179269958290, which two blind Opus final reviews (claude-w25-rev-a and -b, package lp-bfed980fbc5da35e9ef38cdb) found joined separately amendable duties of art. 26 with different triggers, recipients and terms; this record states one of them (the 5-calendar-day direct contact with operators). The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-af5874ec-2555-4a6b-9dcd-179269958290","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e6"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75

- inputSha256: `4d1ae44e4eea48de199ebcc2127cab4a1c04cbe7bede29a72da16f5a12ecfe3c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-3eb44514aee0ce259a03137e (context), ghent-infrastructure-works-regulation-2021/p-134b1838ea9ecbd9fb564b8e (cited), ghent-infrastructure-works-regulation-2021/p-8e86c0e097e2b8cdcac8be20 (context), ghent-infrastructure-works-regulation-2021/p-2423092d1cfc36ffc3be8a5e (cited), ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75","kind":"obligation","title":"Ghent NINF regulation, arts. 29 and 59: utility and infrastructure works in Ghent are carried out only on working days (Monday to Friday except public holidays) between 7:00 and 18:00, including all directly or indirectly linked activities such as deliveries, transport and site set-up, unless the City allows otherwise; urgent works and category 3 customer connections are excepted, and category 3 customer connections may also be done on Saturday 7:00-18:00; deliveries between 22:00 and 6:00 and night work need prior permission under the Ghent police regulations; the City may restrict or, on reasoned request, extend the hours","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Er wordt slechts gewerkt op werkdagen (art. 59) tussen 7 en 18 uur. Dit geldt voor alle activiteiten"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"die direct of indirect met het werk verbonden zijn zoals leveringen, transporten, werfinrichting e.d."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Hiervan kan alleen afgeweken worden als er toestemming is van de Stad Gent. Deze verplichting geldt"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"algemeen met uitzondering van dringende werken en klantaansluitingen categorie 3."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Klantaansluitingen categorie 3 mogen ook op zaterdag tussen 7 en 18 uur."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Belevering van werven tussen 22u00 en 6u00 en uitvoering van werken buiten de normale uren (zoals"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"nachtwerk) is enkel mogelijk met de nodige voorafgaande toelating overeenkomstig de politiereglementering"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"De uren waarop gewerkt mag worden kunnen beperkt worden door de Stad Gent en kunnen zo nodig op basis"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-134b1838ea9ecbd9fb564b8e","quote":"Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2423092d1cfc36ffc3be8a5e","quote":"Als de afspraken uit deze code over de uren voor de uitvoering van de werken en over de daarmee"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or other client (opdrachtgever) of the works and its contractor working on Ghent public domain.","evidenceIds":["e1","e10"]},"action":{"text":"Work only on working days between 7:00 and 18:00, for the works and every activity directly or indirectly linked to them, unless the City of Ghent allows a deviation.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A working day is Monday to Friday, except public holidays.","evidenceIds":["e9"]},{"text":"The City may restrict the permitted hours and, where needed, extend them on a reasoned request.","evidenceIds":["e8"]}],"exceptions":[{"text":"The general rule does not apply to urgent works and category 3 customer connections; category 3 customer connections may also be carried out on Saturday between 7:00 and 18:00.","evidenceIds":["e4","e5"]},{"text":"Site deliveries between 22:00 and 6:00 and work outside normal hours, such as night work, are possible only with prior permission under the Ghent police regulations.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e11"]}],"quantities":[{"text":"Hours 7:00-18:00 on working days; Saturday 7:00-18:00 for category 3 customer connections; deliveries 22:00-6:00 only with permission.","evidenceIds":["e1","e5","e6"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 30 lets the City stop works that breach the hours and transport rules and requires clients to stipulate penalties for it in their contracts (separate proposition). The federal rules on Saturday, Sunday and public-holiday work are a separate question (REG-bc1cc87f).","For Flie: the City's hours could be shown as a planning note on a Ghent site record entered by the office, with planned shifts outside 7:00-18:00 flagged for the planner to check against the permit; the worker's check-in is never blocked on it.","Follow-up 2026-12-10: the police regulation on public peace and safety (`ghent-public-peace-safety-police-regulation-2026`, council 29 September 2026, published 1 October 2026) is archived; its art. 7 is a general ban on night noise from 22:00 to 6:00 and holds no permission procedure (its art. 5 permission by the mayor covers sound amplification only). Corrected at the second reading of 10 December 2026: the Ghent police regulation on the execution of works is archived as well (`ghent-works-execution-police-regulation`), contrary to the earlier statement here. Its art. 5 holds the 'prior permission under the police regulations' for night deliveries (the mayor's permission for deliveries of building materials between 22:00 and 6:00). For night work it holds no separate permission procedure: art. 10 makes works on the public road subject to the mayor's prior permit under the police regulation on private occupation of the public road, in which conditions can be imposed, and lets the mayor impose execution outside normal working hours. The city's general conditions for occupation permits (`ghent-public-space-occupation-general-conditions`, guidance, not law) say that any deviation from the ban on deliveries and night noise between 22:00 and 6:00 must be stated explicitly in the permit, and cite art. 6 of the works regulation where the archived text has the delivery ban in art. 5. Whether these regulations were amended after the archived versions was not checked. These rules are cumulative, not a conflict between sources: the working-hours rule, the delivery ban with the mayor's permission and the night-noise ban can all be met.","LR5 improvement 2026-12-24: narrowed to the NINF working-hours rule (arts. 29 and 59). The separate rules of other instruments formerly stated here as conditions are not part of this record: the ban on delivering building materials to building sites between 22:00 and 6:00 except with the mayor's permission (art. 5 of the Ghent police regulation on the execution of works) and the night-noise ban of art. 7 of the Ghent police regulation on public peace and safety are stated in lk-8eaeec2d-08a3-457f-a9ce-a368b15dbe3f; the mayor's power under art. 10 of the works regulation to impose execution wholly or partly outside normal working hours for works with major traffic hindrance is stated in lk-3429a2d5-47c0-4e63-b348-be7c61595bf6. Those records carry their own actors, scope and versions and apply alongside this one. The stop power and penalty clauses of NINF art. 30 are mentioned only in the limitation above.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e11"],"note":"Art. 69 of the Ghent regulation on utility and infrastructure works: in force from 1 April 2021, except chapter III (annual authorisation), on which this record does not rely. Permits given before that date stay valid under the transitional rule of Art. 69. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40)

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

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-710a62e7-dc10-4ad4-b237-b26956862549, lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-a4eb74ff-0415-472d-82aa-024c35d68d96, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-710a62e7-dc10-4ad4-b237-b26956862549, lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-a4eb74ff-0415-472d-82aa-024c35d68d96, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-6efc732b-10ae-4cd6-bb78-fb71582c6e9e, lk-710a62e7-dc10-4ad4-b237-b26956862549, lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45, lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-a4eb74ff-0415-472d-82aa-024c35d68d96, lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-ad28743a-bd60-4ce7-b726-547b8dbb1920, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-b42b73da-5b20-47ea-b290-65fb6f3b8c40, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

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

### ghent-infrastructure-works-regulation-2021 p-9becce572637a1801859e112 (context by lk-710a62e7-dc10-4ad4-b237-b26956862549)

```text
de contactgegevens van een of meerdere contactpersonen, ten laatste voor de start van de werken.
Als de Stad Gent tijdens de uitvoering van het werk een andere contactpersoon aanduidt, dan meldt
ze dit schriftelijk aan het nutsbedrijf/de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-b229b762b6d4de838b74b80e (cited by lk-710a62e7-dc10-4ad4-b237-b26956862549)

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

### ghent-infrastructure-works-regulation-2021 p-3b4196d25a73748592b0b1aa (context by lk-710a62e7-dc10-4ad4-b237-b26956862549)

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

### ghent-infrastructure-works-regulation-2021 p-f8fd940861d7d4415d66c64d (context by lk-80e62468-8e05-4810-8074-4283fe193b6b)

```text
op de eerstvolgende werkdag na verwittiging ter plaatse te komen om de leiding te identificeren in
aanwezigheid van de opdrachtgever van het werk. Alle kabel- en leidingbeheerders delen ten laatste
op het einde van die werkdag schriftelijk of op mail (om de verantwoordelijkheid duidelijk vast te
leggen) mee of ze eigenaar of beheerder zijn van de onbekende leiding of niet.
Als een kabel- en leidingbeheerder pas later een beslissing neemt of niet uitgenodigd werd omdat hij
niet correct geregistreerd was in KLIP/KLIM, dan zijn de stilstandskosten van de (wegenis)aannemer
te zijner laste. Als geen van de kabel en leidingbeheerders acht eigenaar of beheerder te zijn van de
nutsleiding die hinder oplevert voor de werken, dan beslist de opdrachtgever van het werk om de
leiding te laten identificeren door deze te laten knippen. In opdracht van de opdrachtgever van het
werk wordt de leiding op een veilige manier geknipt door een leidingenbedrijf of een ander bedrijf
die over de nodige expertise beschikt. Noch de opdrachtgever van het werk, noch de uitvoerder van
het knippen van de leiding zijn aansprakelijk voor eventuele schade die het gevolg kan zijn van het
knippen ervan. Het leidingenbedrijf dat eigenaar van die leiding is, is hiervoor wel aansprakelijk. Na
dit knippen is het type leiding gekend en in regel ook de eigenaar of beheerder van de leiding.
```

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (cited by lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b)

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

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b)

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

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (cited by lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b)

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

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (context by lk-855b1645-f8f7-405f-9fce-d3b1e94733e5)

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

### ghent-infrastructure-works-regulation-2021 p-b8cc7d3dc0d64284db57099c (cited by lk-855b1645-f8f7-405f-9fce-d3b1e94733e5)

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

### ghent-infrastructure-works-regulation-2021 p-62a490f95b10d816b2de4e54 (context by lk-855b1645-f8f7-405f-9fce-d3b1e94733e5)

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

### ghent-infrastructure-works-regulation-2021 p-5aa7cd4c3a8da393766bebf1 (context by lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45)

```text
zoals bepaald in het SB 250. De schade wordt hersteld volgens dit artikel. Bij onmogelijkheid tot
herstel komen de compensaties/vergoedingen zoals bepaald in het SB 250 de eigenaar van de
beplanting toe.
Bij beschadiging van bestaande installaties, verwittigt diegene die de schade heeft veroorzaakt de
betrokken eigenaar.
```

### ghent-infrastructure-works-regulation-2021 p-953dbb5d48b889ab0c5b270a (cited by lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45)

```text
Artikel 40. Stilleggen van de werken
Als de veiligheid van personeel, omwonenden en/of verkeer niet kan worden gegarandeerd of als
niet volgens de afspraken wordt gewerkt, dan kan de Stad Gent of de politie, met gemotiveerde
beslissing, zonder dat het nutsbedrijf / de opdrachtgever op enige vergoeding aanspraak kan maken,
de goedgekeurde werken tijdelijk, gedeeltelijk of geheel stilleggen, alsook wijzigingen doorvoeren en
zelfs de stopzetting bevelen met herstelling van de site in haar oorspronkelijke toestand. Hierover
wordt vooraf overlegd, tenzij voor maatregelen die noodzakelijk zijn bij een acuut
Reglement over infrastructuur- en nutswerken in Gent - pag 39 van 56
veiligheidsprobleem. Door de tussenkomst van de Stad Gent wordt geen afbreuk gedaan aan de
verantwoordelijkheden van het nutsbedrijf / de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-6de29d516c5dff88767ae988 (context by lk-8d004f67-0c0a-41f3-bf15-1d1fb5062b45)

```text
Artikel 41. Termijn voor uitvoering van de werken
In de signalisatievergunning kan de Stad Gent verplichten dat de werken tegen een bepaalde datum
(binnen een redelijke termijn) worden uitgevoerd. De opdrachtgever kan overleg vragen als ze de
termijn niet redelijk vindt. De Stad Gent moet ingaan op de vraag tot overleg.
Bij een werk met de Stad Gent als bouwheer, worden de termijnen voor uitvoering voor elke partner-
opdrachtgever definitief afgesproken tijdens de coördinatievergadering over de uitvoering met de
aannemer. De aannemer voert zo snel mogelijk en binnen de afgesproken termijn de werken uit om
de uitvoeringstermijn en de hinder te beperken.
Als blijkt dat de uitvoeringstermijn niet gehaald zal worden, dan kan de opdrachtgever steeds overleg
vragen met de Stad Gent (bijvoorbeeld over gevallen van overmacht). De Stad Gent beslist over het
al dan niet verschuiven van de einddatum.
De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor het overschrijden van
de afgesproken termijn voor uitvoering van werken. De geldstraf geldt per dag van overschrijding. De
opdrachtgever engageert zich om deze geldstraffen toe te passen bij effectieve overtredingen. Op
vraag van de Stad Gent moet de opdrachtgever aantonen dat de geldstraffen zijn toegepast bij
effectieve overtredingen.
Afdeling 5. Einde van de werken
```

### ghent-infrastructure-works-regulation-2021 p-e0ae1eb4b1aa82a148163679 (context by lk-981ff420-40eb-4599-8f7f-ba902eda61a9)

```text
Artikel 23. Tijdelijk verbod voor uitvoering van werken in bepaalde perioden en zones
Behoudens uitdrukkelijke toelating van de Stad Gent of de politie is het verboden tijdens bepaalde
periodes in bepaalde zones werken (met uitzondering van dringende werken) uit te voeren, sleuven
en putten open te laten liggen en materialen aan te voeren of te stockeren. Dit kan bijvoorbeeld gaan
om evenementen zoals buurtfeesten, markten, speelstraten, foren en dergelijke meer.
Jaarlijks wordt een lijst met data en straten opgemaakt. Deze lijst is niet limitatief en kan in de loop
van het jaar aangepast worden. De Stad Gent geeft deze informatie bij voorkeur in in GIPOD.
Dit tijdelijk verbod geldt niet als de afgebakende periode of zone nog niet gekend was en niet
gecommuniceerd werd op het moment van de toekenning van de signalisatievergunning of op het
moment van de melding van een werk (voor werken die onder de jaarvergunning voor signalisatie
vallen). Het beveiligen van de werf (afsluiten sleuven en putten, veilige aanvoer en stockage van
materialen, …) kan de Stad Gent of de politie wel steeds opleggen.
Bij overtreding van dit tijdelijk verbod kan de Stad Gent de werken onmiddellijk laten stilleggen en
het nutsbedrijf/ de opdrachtgever verplichten om de werfzone te herstellen of te beveiligen. Als dit
niet gebeurt binnen de termijn die de Stad Gent oplegt, dan kan de Stad Gent dit ambtshalve laten
uitvoeren en de kosten (inclusief administratieve en personeelskosten) doorrekenen aan de
opdrachtgever/ het nutsbedrijf.
```

### ghent-infrastructure-works-regulation-2021 p-21bb3846f13cf40bf6396722 (cited by lk-981ff420-40eb-4599-8f7f-ba902eda61a9)

```text
Artikel 24. Melding van de start van de werken
Deels afwijkende bepaling Stad Gent
In afwachting van een adequate oplossing via GIPOD, behoudt de Stad Gent zich recht voor om een eigen
systeem en termijn toe te passen voor de melding van werken categorie 3. Het college van burgemeester en
schepenen kan hiervoor nadere regels vaststellen.
Bij de melding van start van de werken moet duidelijk aangegeven worden op welke manier de informatieplicht
van artikel 26 vervuld werd, tenzij dit reeds op voorhand is gebeurd. De Stad Gent kan de start van de werken
weigeren of werken stilleggen als de informatieplicht niet vervuld is.
Reglement over infrastructuur- en nutswerken in Gent - pag 24 van 56
Bij de melding van de start van de werken van categorie 1 en 2 en specifieke werken, wordt zoveel
als mogelijk gebruik gemaakt van GIPOD.
Het nutsbedrijf/ de opdrachtgever (andere dan de Stad Gent) of zijn/haar aangestelde bezorgt de
Stad Gent, ten laatste vijf werkdagen voor de aanvang van (synergie)werken van categorie 1 of 2 of
specifieke werken of een nieuwe fase binnen zo’n werk (indien melding van de start van de fases
gevraagd door de Stad Gent) een ingevuld meldingsblad volgens het model in art. 25. Zodra GIPOD
dit toelaat, worden deze gegevens ingegeven in GIPOD.
Als door de omvang of door de aard van de werken de diensten van het openbaar vervoer, de
huisvuilinzameling, de noodhulp (de politie, brandweer, ambulance) het risico lopen te worden
gehinderd of een wegomlegging noodzakelijk is, dan worden zij eveneens ten laatste vijf werkdagen
voor de aanvang van werken van categorie 1 of categorie 2 of specifieke werken of een nieuwe fase
```

### ghent-infrastructure-works-regulation-2021 p-85da86c78ed141e59baf6f88 (context by lk-981ff420-40eb-4599-8f7f-ba902eda61a9)

```text
binnen zo’n werk, gelijktijdig met het stadsbestuur verwittigd van de werkelijke begindatum van de
werken evenals van de gevolgen hiervan.
Als de start van een werk langer dan 1 week (kalenderdagen) na de gemelde startdatum plaatsvindt,
dan zorgt de opdrachtgever ervoor dat de Stad Gent en de andere diensten aan wie ook de eerste
startdatum gemeld werd, verwittigd worden van het uitstel (te bevestigen per e-mail) en van (indien
mogelijk) de juiste startdatum. De opdrachtgever zorgt er ook voor dat de bewoners in de directe
omgeving van de werken indien mogelijk 48 uur voor de exacte start van het werk opnieuw per brief
worden ingelicht over de juiste startdatum. Indien mogelijk wordt relevante signalisatie (bijvoorbeeld
parkeerverbod) ook aangepast aan de juiste startdatum.
Bij werken categorie 3 bezorgt het nutsbedrijf/ de opdrachtgever aan de Stad Gent ten laatste op de
eerstvolgende werkdag na de start van het werk digitaal een overzichtslijst van de gestarte werken
met de informatie zoals in art. 25 opgelijst. Voor opdrachtgevers die reeds beschikken over een
systeem in real time gebeurt de melding ten laatste op het moment van de start van het werk (voor
zover de melding in real time technisch mogelijk is)
```

### ghent-infrastructure-works-regulation-2021 p-c8d52e3674027e8ae6009c51 (cited by lk-981ff420-40eb-4599-8f7f-ba902eda61a9)

```text
Artikel 25. Meldingsblad voor de start van een werk
Naam van het nutsbedrijf (piloot in het geval van nutswerken in synergie):
Adres :
Postnr. + plaats :
E-mail adres :
Telefoon toezichter :
Nummer wachtdienst (24 uur op 24 uur en 7 dagen op 7 bereikbaar)
Plaats van de werken:
Dossiernummer:
Aard van de werken:
Startdatum van de werken:
Vermoedelijk einde van de werken (inclusief herstel):
Per aannemer
Naam van de aannemer
Adres :
Reglement over infrastructuur- en nutswerken in Gent - pag 25 van 56
Postnr. + plaats :
Contactpersoon :
Telefoon
GSM:
```

### ghent-infrastructure-works-regulation-2021 p-2d1093284d0b9608052853a5 (context by lk-981ff420-40eb-4599-8f7f-ba902eda61a9, lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3)

```text
E-mail adres :
Aard van de werken (indien gekend):
Startdatum van de werken (indien gekend):
Einde van de werken (indien gekend):
```

### ghent-infrastructure-works-regulation-2021 p-7683de519c08418c654d433f (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3)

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

### ghent-infrastructure-works-regulation-2021 p-ebf7f2dbc7f56f0ed74e3fbf (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3)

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

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d, lk-d563c5a0-88a6-42a6-a453-7472a0e781f3)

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

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d)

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

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388, lk-cf8911aa-e4a3-4084-8395-c9cf432f2b3d)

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

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-9c5129b6-66ae-407b-b992-a2c3e7bfaf15, lk-b3dd9174-3526-4a08-8ab5-0e7535da0388)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-35276fd92f53ec7f2720727f (context by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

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

### ghent-infrastructure-works-regulation-2021 p-89a183b981e86cae49c23ccf (cited by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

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

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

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

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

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

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (context by lk-a4eb74ff-0415-472d-82aa-024c35d68d96)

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

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-a881ccb4-35c4-40cc-923a-174bb6babe71)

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

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (cited by lk-a881ccb4-35c4-40cc-923a-174bb6babe71)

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

### ghent-infrastructure-works-regulation-2021 p-7838b0f4d7fb1ee176e188a5 (cited by lk-a881ccb4-35c4-40cc-923a-174bb6babe71)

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

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (context by lk-a881ccb4-35c4-40cc-923a-174bb6babe71)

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

### ghent-infrastructure-works-regulation-2021 p-71ba7e7ffb082b70e2ef16be (context by lk-a881ccb4-35c4-40cc-923a-174bb6babe71)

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

### ghent-infrastructure-works-regulation-2021 p-3eb44514aee0ce259a03137e (context by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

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

### ghent-infrastructure-works-regulation-2021 p-134b1838ea9ecbd9fb564b8e (cited by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 59. Werkdag
Maandag t.e.m. vrijdag, met uitzondering van wettelijke feestdagen.
```

### ghent-infrastructure-works-regulation-2021 p-8e86c0e097e2b8cdcac8be20 (context by lk-a881ccb4-35c4-40cc-923a-174bb6babe71, lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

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

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (context by lk-c3b17a7a-e446-4128-9d5d-4269b57dbf4b)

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

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (cited by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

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

### ghent-infrastructure-works-regulation-2021 p-f30c9f7623d98a431c8ad1e4 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
De Stad Gent kan voor specifieke situaties ook specifieke uren voor uitvoering van de werken
opleggen.
Reglement over infrastructuur- en nutswerken in Gent - pag 30 van 56
```

### ghent-infrastructure-works-regulation-2021 p-2423092d1cfc36ffc3be8a5e (cited by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

```text
Artikel 30. Overtreding van de afspraken over de uren voor uitvoering van de werken en over
werftransporten
Als de afspraken uit deze code over de uren voor de uitvoering van de werken en over de daarmee
verbonden activiteiten zoals werftransporten (art. 29) niet worden nageleefd, dan kan de Stad Gent
het werk stilleggen.
Tijdens de stilstand kan de Stad Gent indien noodzakelijk, minder hinder maatregelen opleggen. Als
hieraan niet tijdig gevolg gegeven wordt, dan kan de Stad Gent de minder hinder maatregelen
ambtshalve nemen en de kosten (inclusief administratieve en personeelskosten) doorrekenen aan de
opdrachtgever.
De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor overtredingen tegen
de uren voor uitvoering van de werken en de daarmee verbonden activiteiten zoals werftransporten
(art. 29). De opdrachtgever engageert zich om deze geldstraffen toe te passen bij effectieve
overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat de geldstraffen zijn
toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-171393f550d1f238da220974 (context by lk-d6caaf9a-16d3-4c32-aa4d-3894f613cf75)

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

