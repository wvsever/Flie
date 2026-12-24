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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-04d5daca-752d-4658-b269-b0ad20372bf1

- inputSha256: `35eb4d342bab75820e1a561dd9081c9c1d38c0608ca6c4d7f0045a8a37a75f93`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04d5daca-752d-4658-b269-b0ad20372bf1","kind":"obligation","title":"Ghent NINF regulation, art. 28 (general execution rules, with a Ghent supplementary provision): unless agreed otherwise, all relevant provisions of the latest version of the SB 250 apply; the works are carried out in line with all execution modalities and conditions stipulated in the answer to the works request; in Ghent, besides the NINF regulation and other rules, the conditions for carrying out utility and infrastructure works are set in the applicable permits, and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders\nafgesproken."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor\neen werk gestipuleerde uitvoeringsmodaliteiten en voorwaarden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):\ndomeintoelating/reservatievergunning, signalisatievergunning/uitvoeringsvergunning, jaartoelating. In het\nkader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor carrying out utility or infrastructure works in Ghent (the City of Ghent sets conditions in the applicable permits).","evidenceIds":["e2","e3"]},"action":{"text":"Carries out the works in line with all execution modalities and conditions stipulated in the answer to the works request and the relevant provisions of the latest SB 250.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All relevant provisions of the most recent version of the SB 250 apply, unless agreed otherwise.","evidenceIds":["e1"]},{"text":"Ghent supplementary provision: besides the NINF regulation and other applicable rules, the conditions for carrying out utility and infrastructure works are set in the applicable permit(s): domain authorisation/reservation permit, signalling permit/execution permit, annual authorisation; under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it.","evidenceIds":["e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation; a company could keep these as standard work-order instructions for Ghent street works.","The SB 250 standard specification is still not archived (follow-up of 10 December 2026); its relevant provisions were not read.","Art. 66, § 4 (chapter III) requires art. 28 to be strictly observed also for works under an annual authorisation (see lk-43f2f1b0-24a0-4b20-983a-9f331671229f); chapter III enters into force on a date the college sets (art. 69), which is not archived.","Protection of existing infrastructure is in lk-073f965b-5781-45e3-93d2-c8779cd1e480; drainage and gullies are in lk-183630c5-a94a-4d04-82ee-8005ba758735.","LR5 improvement 2026-12-24: split from the compound record lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined independently amendable art. 28 rules (protection of existing infrastructure, drainage, and execution under the works-request answer, the SB 250 and the conditions of the applicable permits); this record states only execution under the works-request answer, the relevant SB 250 provisions and the conditions of the applicable permits. Quotations re-checked against the archived PDF.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9","evidenceIds":["e2"],"note":"Atomic successor: execution under the works-request answer, the SB 250 and the permit conditions (art. 28)."}]}
```

## lk-073f965b-5781-45e3-93d2-c8779cd1e480

- inputSha256: `84c4e1161e246461920c33664959358e72bb7b1080467758952c692c66bcee26`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (context), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (cited), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-073f965b-5781-45e3-93d2-c8779cd1e480","kind":"obligation","title":"Ghent NINF regulation, art. 28 (general execution rules): the contractor respects and keeps intact the infrastructure present (of utility companies, the domain manager and third parties); existing sewers, utility lines, (inspection) pits and house connections stay intact and may be moved or adapted only with the prior permission of the owner and/or manager; directional stones, frames, street pots, covers and marker posts met are left in place or, if they had to be removed temporarily, put back at the right level or coordinates; frames and street pots are placed so that normal operation of the devices is guaranteed; problems with other parts of the infrastructure are reported at once to the utility company concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de\ndomeinbeheerder, van derden, …) en houdt deze intact."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het\nverleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar\nen/of beheerder."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan\nlaat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,\nvermeld op de aanduidingsplaat, indien het voor de uitvoering van de werken noodzakelijk was ze\ntijdelijk te verwijderen."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De omkaderingen (ook onderkaders) en straatpotten worden zodanig\ngeplaatst, dat een normale bediening van de toestellen gewaarborgd is."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Ontmoet hij problemen met"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-62f487df23fefa1bfcb408c2","quote":"andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende\nnutsbedrijf."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor carrying out utility or infrastructure works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Respects and keeps intact the infrastructure present (of utility companies, the domain manager, third parties).","evidenceIds":["e1"]},"conditions":[{"text":"Existing sewers, utility lines, (inspection) pits and house connections stay intact; moving or adapting them is allowed only with the prior permission of the owner and/or manager.","evidenceIds":["e2"]},{"text":"Directional stones, frames, street pots, covers and marker posts encountered are left in place or, if removing them temporarily was necessary for the works, put back at the right level or according to the right coordinates stated on the marker plate; frames (also sub-frames) and street pots are placed so that normal operation of the devices is guaranteed.","evidenceIds":["e3","e4"]},{"text":"When the contractor meets problems with other parts of the infrastructure, it contacts the utility company concerned immediately.","evidenceIds":["e5","e6"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation; a company could keep these as standard work-order instructions for Ghent street works.","Art. 66, § 4 (chapter III) requires art. 28 to be strictly observed also for works under an annual authorisation (see lk-43f2f1b0-24a0-4b20-983a-9f331671229f); chapter III enters into force on a date the college sets (art. 69), which is not archived.","Drainage and gullies (art. 28) are in lk-183630c5-a94a-4d04-82ee-8005ba758735; execution under the works-request answer, the SB 250 and the permit conditions is in lk-04d5daca-752d-4658-b269-b0ad20372bf1.","LR5 improvement 2026-12-24: split from the compound record lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined independently amendable art. 28 rules (protection of existing infrastructure, drainage, and execution under the works-request answer, the SB 250 and the conditions of the applicable permits); this record states only the protection of existing infrastructure and street fittings, with the operation of frames and street pots and the duty to contact the utility company, which the original omitted. Quotations re-checked against the archived PDF.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9","evidenceIds":["e1"],"note":"Atomic successor: protection of existing infrastructure and street fittings (art. 28)."}]}
```

## lk-183630c5-a94a-4d04-82ee-8005ba758735

- inputSha256: `d1c78d04e9b024463f160a8eb8ca496cedb834d538212b028582ee053a950b77`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (cited), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-183630c5-a94a-4d04-82ee-8005ba758735","kind":"obligation","title":"Ghent NINF regulation, art. 28 (general execution rules): drainage is safeguarded at all times, and gullies must therefore stay free at all times, with specific attention when cleaning the road, storing, dewatering, executing and finishing the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-62f487df23fefa1bfcb408c2","quote":"Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.\nHieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij\nbemalingen, bij uitvoering en bij het beëindigen van de werken."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor carrying out utility or infrastructure works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Safeguards drainage at all times and keeps gullies free.","evidenceIds":["e1"]},"conditions":[{"text":"Specific attention when cleaning the road, during storage, dewatering, execution and finishing of the works.","evidenceIds":["e1"]}],"timing":[{"text":"At all times; the regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e1","e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation; a company could keep these as standard work-order instructions for Ghent street works.","Art. 66, § 4 (chapter III) requires art. 28 to be strictly observed also for works under an annual authorisation (see lk-43f2f1b0-24a0-4b20-983a-9f331671229f); chapter III enters into force on a date the college sets (art. 69), which is not archived.","The drainage sentence names no actor; this record reads it as addressed to the contractor, like the surrounding sentences of art. 28 ('De aannemer respecteert ...').","Protection of existing infrastructure is in lk-073f965b-5781-45e3-93d2-c8779cd1e480; execution under the works-request answer, the SB 250 and the permit conditions is in lk-04d5daca-752d-4658-b269-b0ad20372bf1.","LR5 improvement 2026-12-24: split from the compound record lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined independently amendable art. 28 rules (protection of existing infrastructure, drainage, and execution under the works-request answer, the SB 250 and the conditions of the applicable permits); this record states only drainage and gullies. Quotations re-checked against the archived PDF.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9","evidenceIds":["e1"],"note":"Atomic successor: drainage and gullies (art. 28)."}]}
```

## lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc

- inputSha256: `b5d66f6ef63f2374234765abf8c5dd29cb1b6a451cf3ee5e94f834d1935a1082`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-387b9ebd7903c0e80a923e3c (context), ghent-parking-annual-permit-regulation-2018/p-c77c4476f52f0d834ba95b4f (cited), ghent-parking-annual-permit-regulation-2018/p-11224b53ca19b8f5a4ab517b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 4, § 4: the applicant receives the new or renewed authorisation within 2 weeks after the favourable decision of the college of mayor and aldermen, or is notified of the refusal within the same term; if the college has not decided on a timely renewal application before 31 December, the running authorisation is extended by law until the date of notice of the decision on the renewal","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c77c4476f52f0d834ba95b4f","quote":"§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken\nna de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen\ndezelfde termijn in kennis gesteld van de weigeringsbeslissing."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c77c4476f52f0d834ba95b4f","quote":"Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een\ntijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege\nverlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag."}],"actor":{"text":"The City of Ghent, whose college of mayor and aldermen decides on an application for a new or renewed annual authorisation; the applicant receives the authorisation or the refusal notice.","evidenceIds":["e1","e2"]},"action":{"text":"The applicant receives the new or renewed authorisation after a favourable decision of the college, or is notified of the refusal decision.","evidenceIds":["e1"]},"conditions":[{"text":"Extension by law applies only to a renewal application submitted in time on which the college has not decided before 31 December.","evidenceIds":["e2"]}],"timing":[{"text":"Within 2 weeks after the college's favourable decision, or within the same term for notice of the refusal. A timely renewal not decided before 31 December: the running authorisation is extended by law until the date of notice of the decision on the renewal.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"2 weeks.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The application procedure and deadlines (art. 4, § 1) are in lk-f94e7944-3321-47e6-a512-33a32ec248c6. 'Tijdig ingediend' is not defined in § 4; the renewal deadline is in art. 4, § 1, b (before 1 November of the year of the running authorisation). Art. 4, § 4 states no consequence if the City misses the 2-week term.","LR5 improvement 2026-12-24: split from the compound record lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined the applicant's duties (art. 4, § 1) with the delivery term and the extension by law of art. 4, § 4, which have another actor and trigger; this record states art. 4, § 4 only. Quotations re-checked against the archived PDF.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6","evidenceIds":["e1"],"note":"Atomic successor: delivery of the decision and extension by law (art. 4, § 4)."}]}
```

## lk-e670c0a5-5660-4cfe-81fb-58f1db698a68

- inputSha256: `a25a8b43c720b03de84776e86dec31d00872c53c39d873d2245728a206e9f93f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-42ddf2911ac1140e0c8f1c06 (context), ghent-infrastructure-works-regulation-2021/p-e0ae1eb4b1aa82a148163679 (cited), ghent-infrastructure-works-regulation-2021/p-21bb3846f13cf40bf6396722 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e670c0a5-5660-4cfe-81fb-58f1db698a68","kind":"prohibition","title":"Ghent NINF regulation, art. 23: unless the City or police expressly allow it, it is prohibited during certain periods in certain zones (for example neighbourhood parties, markets, play streets and fairs) to carry out works (except urgent works), leave trenches and pits open, or bring in or store materials; the City draws up a non-exhaustive yearly list of dates and streets, preferably in GIPOD; the ban does not apply if the period or zone was not known and communicated when the signalling permit was granted or the work notified, although site securing can always be imposed; on breach the City may stop the works at once and require the site to be restored or secured, or do so itself at the client's cost","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Behoudens uitdrukkelijke toelating van de Stad Gent of de politie is het verboden tijdens bepaalde"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"periodes in bepaalde zones werken (met uitzondering van dringende werken) uit te voeren, sleuven"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"en putten open te laten liggen en materialen aan te voeren of te stockeren. Dit kan bijvoorbeeld gaan"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"om evenementen zoals buurtfeesten, markten, speelstraten, foren en dergelijke meer."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Jaarlijks wordt een lijst met data en straten opgemaakt. Deze lijst is niet limitatief en kan in de loop"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Dit tijdelijk verbod geldt niet als de afgebakende periode of zone nog niet gekend was en niet"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"materialen, …) kan de Stad Gent of de politie wel steeds opleggen."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"Bij overtreding van dit tijdelijk verbod kan de Stad Gent de werken onmiddellijk laten stilleggen en"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"het nutsbedrijf/ de opdrachtgever verplichten om de werfzone te herstellen of te beveiligen. Als dit\nniet gebeurt binnen de termijn die de Stad Gent oplegt, dan kan de Stad Gent dit ambtshalve laten\nuitvoeren en de kosten (inclusief administratieve en personeelskosten) doorrekenen aan de\nopdrachtgever/ het nutsbedrijf."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ae1eb4b1aa82a148163679","quote":"gecommuniceerd werd op het moment van de toekenning van de signalisatievergunning of op het\nmoment van de melding van een werk (voor werken die onder de jaarvergunning voor signalisatie\nvallen)."}],"actor":{"text":"Utility companies, clients and their contractors working in Ghent.","evidenceIds":["e1","e2"]},"action":{"text":"Do not carry out works, leave trenches or pits open, or bring in or store materials in the banned periods and zones without express permission.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Periods and zones are for example neighbourhood parties, markets, play streets and fairs; the City makes a yearly, non-exhaustive list of dates and streets that may change during the year.","evidenceIds":["e3","e4","e5"]},{"text":"On breach, the City may stop the works immediately and require the utility company or client to restore or secure the site zone; if this is not done within the term the City sets, the City may have it done ex officio and charge the costs (including administrative and staff costs) to the client or utility company.","evidenceIds":["e8","e10"]}],"exceptions":[{"text":"Urgent works are excepted.","evidenceIds":["e2"]},{"text":"The ban does not apply if the period or zone was not yet known and communicated when the signalling permit was granted or, for works under the annual signalling licence ('jaarvergunning voor signalisatie'), when the work was notified; securing the site can still always be imposed.","evidenceIds":["e6","e7","e11"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see office-entered Ghent blackout dates for a site's street; Flie does not import the City's list or GIPOD data.","The notification branch of the exception concerns works under the annual signalling licence; chapter III (annual authorisation for certain utility and infrastructure works and signalling) enters into force on a date the college sets (art. 69), which is not archived, and whether chapter III is the scheme art. 23 means by 'jaarvergunning voor signalisatie' was not verified.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3), the breach consequence states 'within the term the City sets' and the utility company or client as cost debtor, and the notification branch of the exception is limited to works under the annual signalling licence.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-f36d7316-5635-453d-9749-0356eb219ef4

- inputSha256: `5bf987187189ea28f2a6779209a6add2710e83dccec0982f5377625711ff0538`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-6ed354665db872aa68bd3505 (context), ghent-parking-annual-permit-regulation-2018/p-a301c20102e6ea7068ee8858 (cited), ghent-parking-annual-permit-regulation-2018/p-c63309678f8ba7539302fb9f (cited), ghent-parking-annual-permit-regulation-2018/p-bed2f363944e846b4ecfbc8a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f36d7316-5635-453d-9749-0356eb219ef4","kind":"obligation","title":"Ghent parking annual authorisation (2018), art. 5, §§ 1-2: the authorisation is used only for the holder's own business, which stays directly liable for subcontractors, and is shown on site with the notification proof; it covers only parking occupations with temporary E1 signs for construction or removal deliveries that hinder traffic not or minimally, last at most 5 consecutive calendar days, take at most 20 m, change no signalling and are not used for parking vehicles; any other occupation needs a timely regular permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de\nonderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op\nonderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de\nnaleving van dit reglement."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-a301c20102e6ea7068ee8858","quote":"De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van\nmelding overeenkomstig artikel 5,§3."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"§ 2. De jaartoelating mag enkel gebruikt worden voor de inname van parkeerplaatsen ten behoeve\nvan het leveren van goederen of diensten in het kader van bouwwerken of verhuizingen,\nmiddels het plaatsen van tijdelijke parkeerverbodsborden (type E1), voor zover de inname\nstrikt voldoet aan de volgende criteria:\na. Het verkeer wordt niet of minimaal belemmerd, en\nb. De inname duurt niet langer dan 5 opeenvolgende kalenderdagen, en\nc. De inname neemt in de lengte niet meer dan 20 meter in beslag, en\nd. De inname impliceert geen wijziging van de vaste of andere aanwezige signalisatie, en\ne. De inname wordt niet gebruikt voor het parkeren van voertuigen."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Deze criteria gelden per verschillende opdracht zoals gedefinieerd in artikel 3,§1. Het is\nderhalve niet toegestaan om op basis van de jaartoelating in het kader van eenzelfde opdracht\nparkeerplaatsen in te nemen voor langer dan 5 opeenvolgende kalenderdagen en/of voor meer\ndan 20 meter."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c63309678f8ba7539302fb9f","quote":"Elke inname door een houder van een jaartoelating die niet voldoet aan deze criteria, moet\ntijdig via de reguliere vergunningsprocedure aangevraagd worden."}],"actor":{"text":"The holder of the annual authorisation (also liable for its subcontractors).","evidenceIds":["e1"]},"action":{"text":"Uses the authorisation only for its own business activities and only for parking occupations with temporary E1 no-parking signs for delivering goods or services for construction works or removals, and can show the authorisation and the proof of notification on site at all times.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Per different job (as defined in art. 3, § 1), cumulatively: traffic is not or minimally obstructed; the occupation lasts no longer than 5 consecutive calendar days; it is at most 20 m long; it implies no change to fixed or other signalling; it is not used for parking vehicles. Within one and the same job the authorisation may therefore not be used to occupy parking places for longer than 5 consecutive calendar days and/or for more than 20 m.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Any occupation not meeting these criteria must be applied for in time through the regular permit procedure.","evidenceIds":["e5"]}],"quantities":[{"text":"At most 5 consecutive calendar days and 20 metres per job.","evidenceIds":["e3","e4"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The definition of 'different jobs' and the 20 m / 5-day scope of the authorisation (art. 3, § 1) are in lk-dd912544-4523-442d-9b18-113d7a7dc9ae.","LR5 improvement 2026-12-24: after claude-w25-rev-a (package lp-140d320578580442b110a2e3), the per-job limit follows the wording of art. 5, § 2 instead of a paraphrase about splitting a job.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."]}
```

## lk-f94e7944-3321-47e6-a512-33a32ec248c6

- inputSha256: `42f20249e29584414308e857346869e6e6ecabe4bc17baf66123267d1c59dfd8`
- dependencyDigests: `{}`
- passages: ghent-parking-annual-permit-regulation-2018/p-27b1d8010dfd1a6c0b09a68f (context), ghent-parking-annual-permit-regulation-2018/p-c6097faa1dd6e359e517adcf (cited), ghent-parking-annual-permit-regulation-2018/p-b078f69a9b0a86064b2ad01e (cited), ghent-parking-annual-permit-regulation-2018/p-ded2717da3a1b1fafbbc20d8 (cited), ghent-parking-annual-permit-regulation-2018/p-b37bdc293b80726901d7c6b1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f94e7944-3321-47e6-a512-33a32ec248c6","kind":"deadline","title":"Ghent parking annual authorisation (2018), art. 4, § 1: a new or renewed authorisation is applied for at the competent service through the application form on the City of Ghent website, with all information needed to assess eligibility; a first application proves at least 50 jobs a year with an activity report (new or growing companies may use a business plan); a new authorisation is applied for before 1 November of the preceding year or before 1 May of the same year, a renewal before 1 November of the running year; unless otherwise provided, each authorisation expires on 31 December","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"§ 1. De aanvraag voor het bekomen of het verlengen van een jaartoelating wordt ingediend bij de\nbevoegde dienst, via het aanvraagformulier op de website van de Stad Gent."},{"id":"e2","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Het bewijs dat de onderneming jaarlijks op het grondgebied van de Stad Gent ten minste 50\nverschillende opdrachten uitvoert, zoals bedoeld in artikel 3,§1, wordt bij de eerste aanvraag\ngeleverd aan de hand van een activiteitenverslag. Nieuwe ondernemingen en ondernemingen\nin groei kunnen de aanvraag motiveren met een ondernemingsplan waaruit blijkt dat deze\ndrempel in het eerstvolgende activiteitenjaar haalbaar is."},{"id":"e3","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Behoudens andersluidende bepaling verstrijkt elke jaartoelating op 31 december."},{"id":"e4","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"De aanvraag voor een nieuwe jaartoelating moet ingediend worden vóór 1 november van\nhet jaar dat voorafgaat aan het kalenderjaar waarin de onderneming er gebruik van wil\nmaken, of vóór 1 mei van datzelfde jaar."},{"id":"e5","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-b078f69a9b0a86064b2ad01e","quote":"Een onderneming die een jaartoelating wil verlengen, moet vóór 1 november van het jaar\nvan de lopende jaartoelating een verlengingsaanvraag indienen."},{"id":"e8","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"Door het indienen van de aanvraag verklaart de onderneming kennis te hebben genomen van\ndit reglement en alle bepalingen strikt te zullen naleven."},{"id":"e9","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-c6097faa1dd6e359e517adcf","quote":"De aanvraag moet alle nodige informatie bevatten om te beoordelen of de onderneming in\naanmerking komt voor een nieuwe of verlengde jaartoelating, overeenkomstig dit reglement."},{"id":"e10","sourceId":"ghent-parking-annual-permit-regulation-2018","passageId":"p-ded2717da3a1b1fafbbc20d8","quote":"§ 2. De aanvragen worden per aanvraagperiode in behandeling genomen, na het verstrijken van de\nuiterste indieningsdatum."}],"actor":{"text":"A company applying for or renewing an annual authorisation.","evidenceIds":["e1"]},"action":{"text":"Submits the application to the competent service through the application form on the City of Ghent website, with all information needed to assess whether the company qualifies for a new or renewed authorisation; by applying it declares it knows the regulation and will comply strictly.","evidenceIds":["e1","e8","e9"]},"conditions":[{"text":"First application: proof of at least 50 different jobs a year through an activity report; new and growing companies may support the application with a business plan showing the threshold is achievable in the next activity year.","evidenceIds":["e2"]}],"timing":[{"text":"New authorisation: before 1 November of the year preceding the year of use, or before 1 May of that same year. Renewal: before 1 November of the year of the running authorisation. Unless otherwise provided, each authorisation expires on 31 December. Applications are taken up per application period after the final submission date has passed.","evidenceIds":["e3","e4","e5","e10"]}],"limitations":["Source: City of Ghent, 'Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen' (council 19 November 2018, published 21 November 2018, in force 1 January 2019 under art. 9), PDF archived with SHA-256 a7c88563…470766, no version IDs. No amendment is listed in the copy; whether it was amended or repealed since was not verified.","It is an annual authorisation to reserve parking places with temporary E1 no-parking signs for construction or removal jobs (for example containers or removal lifts), not a parking permit for vans; occupations outside it follow the regular permit procedure of the police regulation on private occupation of the public road.","The 2019 transitional application dates (1 March and 1 June 2019) and art. 8 are spent.","The delivery of the decision within 2 weeks and the extension by law of a timely renewal not decided before 31 December (art. 4, § 4) are in lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc; the refusal grounds (art. 4, § 3) are in lk-2dfcab48-a869-41a8-a859-2ad206e4be8b. Art. 4, § 2 also says that the competent service checks completeness and conformity and that a renewal assessment takes past compliance into account, including the number of art. 5, § 3 notifications.","LR5 improvement 2026-12-24: split from the compound record lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined the applicant's application duties and deadlines (art. 4, § 1) with the City's delivery term and the extension by law (art. 4, § 4); this record states the application procedure and deadlines of art. 4, § 1, adds the 'unless otherwise provided' qualifier to the 31 December expiry in the title and the per-period handling of art. 4, § 2. Quotations re-checked against the archived PDF.","Research only, not legal advice. Flie decides no eligibility and never blocks a plan; dates the office types stay the company's own records."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0b028d0d-06c4-4e4d-9f36-a57d1ea086b6","evidenceIds":["e1"],"note":"Atomic successor: application procedure and deadlines (art. 4, § 1)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-04d5daca-752d-4658-b269-b0ad20372bf1, lk-073f965b-5781-45e3-93d2-c8779cd1e480)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-04d5daca-752d-4658-b269-b0ad20372bf1, lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-183630c5-a94a-4d04-82ee-8005ba758735)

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

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (cited by lk-04d5daca-752d-4658-b269-b0ad20372bf1, lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-183630c5-a94a-4d04-82ee-8005ba758735)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-04d5daca-752d-4658-b269-b0ad20372bf1)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-04d5daca-752d-4658-b269-b0ad20372bf1, lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-04d5daca-752d-4658-b269-b0ad20372bf1, lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-04d5daca-752d-4658-b269-b0ad20372bf1, lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-183630c5-a94a-4d04-82ee-8005ba758735, lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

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

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (context by lk-073f965b-5781-45e3-93d2-c8779cd1e480, lk-183630c5-a94a-4d04-82ee-8005ba758735)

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

### ghent-parking-annual-permit-regulation-2018 p-387b9ebd7903c0e80a923e3c (context by lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc)

```text
artikel 5,§3;
 Fraude of ander misbruik bij toepassing van de jaartoelating;
 Herhaalde inbreuken op de gebruiksvoorwaarden van de jaartoelating.
Bij weigering in een van de hierboven beschreven gevallen, kan de onderneming of haar
rechtsopvolger geen nieuwe aanvraag indienen voor het eerstvolgende kalenderjaar.
```

### ghent-parking-annual-permit-regulation-2018 p-c77c4476f52f0d834ba95b4f (cited by lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc)

```text
§ 4. De aanvrager ontvangt de nieuwe of verlengde jaartoelating binnen een termijn van 2 weken
na de gunstige beslissing van het college van burgemeester en schepenen, of wordt binnen
dezelfde termijn in kennis gesteld van de weigeringsbeslissing.
Indien het college van burgemeester en schepenen vóór 31 december niet beslist over een
tijdig ingediende verlengingsaanvraag, dan wordt de lopende jaartoelating van rechtswege
verlengd tot de datum van de kennisgeving van de beslissing over de verlengingsaanvraag.
```

### ghent-parking-annual-permit-regulation-2018 p-11224b53ca19b8f5a4ab517b (context by lk-a1fc1102-0bd8-4331-b9d9-ad401c5bdcdc)

```text
§ 5. Bij de nieuwe of verlengde jaartoelating ontvangt de aanvrager een digitaal bestand en de
technische vereisten voor de sticker bedoeld in artikel 5,§6. De aanvrager staat zelf in voor het
bestellen van de nodige hoeveelheid stickers bij een onderneming naar keuze. Het digitale
bestand is strikt gebonden aan de houder van de jaartoelating en mag niet verspreid worden.
```

### ghent-infrastructure-works-regulation-2021 p-42ddf2911ac1140e0c8f1c06 (context by lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

```text
Artikel 22. Jaarvergunning voor signalisatie
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De jaarvergunning voor signalisatie wordt geregeld in
Hoofdstuk III van dit reglement(Jaartoelating voor bepaalde nuts- en infrastructuurswerken en signalisatie).
(…)
```

### ghent-infrastructure-works-regulation-2021 p-e0ae1eb4b1aa82a148163679 (cited by lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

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

### ghent-infrastructure-works-regulation-2021 p-21bb3846f13cf40bf6396722 (context by lk-e670c0a5-5660-4cfe-81fb-58f1db698a68)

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

### ghent-parking-annual-permit-regulation-2018 p-6ed354665db872aa68bd3505 (context by lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
Artikel 5. Gebruiksvoorwaarden
```

### ghent-parking-annual-permit-regulation-2018 p-a301c20102e6ea7068ee8858 (cited by lk-f36d7316-5635-453d-9749-0356eb219ef4)

```text
§ 1. De jaartoelating mag enkel gebruikt worden voor de eigen bedrijfsactiviteiten van de
onderneming die er de houder van is. Indien de houder van de jaartoelating beroep doet op
onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks aansprakelijk voor de
naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van
melding overeenkomstig artikel 5,§3.
```

### ghent-parking-annual-permit-regulation-2018 p-c63309678f8ba7539302fb9f (cited by lk-f36d7316-5635-453d-9749-0356eb219ef4)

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

### ghent-parking-annual-permit-regulation-2018 p-bed2f363944e846b4ecfbc8a (context by lk-f36d7316-5635-453d-9749-0356eb219ef4)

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

### ghent-parking-annual-permit-regulation-2018 p-27b1d8010dfd1a6c0b09a68f (context by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
Artikel 4. Aanvraagprocedure
```

### ghent-parking-annual-permit-regulation-2018 p-c6097faa1dd6e359e517adcf (cited by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
§ 1. De aanvraag voor het bekomen of het verlengen van een jaartoelating wordt ingediend bij de
bevoegde dienst, via het aanvraagformulier op de website van de Stad Gent.
De aanvraag moet alle nodige informatie bevatten om te beoordelen of de onderneming in
aanmerking komt voor een nieuwe of verlengde jaartoelating, overeenkomstig dit reglement.
Het bewijs dat de onderneming jaarlijks op het grondgebied van de Stad Gent ten minste 50
verschillende opdrachten uitvoert, zoals bedoeld in artikel 3,§1, wordt bij de eerste aanvraag
geleverd aan de hand van een activiteitenverslag. Nieuwe ondernemingen en ondernemingen
in groei kunnen de aanvraag motiveren met een ondernemingsplan waaruit blijkt dat deze
drempel in het eerstvolgende activiteitenjaar haalbaar is.
Door het indienen van de aanvraag verklaart de onderneming kennis te hebben genomen van
dit reglement en alle bepalingen strikt te zullen naleven.
Behoudens andersluidende bepaling verstrijkt elke jaartoelating op 31 december.
a. Nieuwe aanvraag
Reglement over de jaartoelating voor tijdelijke inname van parkeerplaatsen - pag 2 van 6
De aanvraag voor een nieuwe jaartoelating moet ingediend worden vóór 1 november van
het jaar dat voorafgaat aan het kalenderjaar waarin de onderneming er gebruik van wil
maken, of vóór 1 mei van datzelfde jaar.
Voor een jaartoelating geldig in 2019 wordt de eerste aanvraagperiode afgesloten op 1
maart en de tweede op 1 juni 2019.
b. Verlenging
```

### ghent-parking-annual-permit-regulation-2018 p-b078f69a9b0a86064b2ad01e (cited by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
Een onderneming die een jaartoelating wil verlengen, moet vóór 1 november van het jaar
van de lopende jaartoelating een verlengingsaanvraag indienen.
```

### ghent-parking-annual-permit-regulation-2018 p-ded2717da3a1b1fafbbc20d8 (cited by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
§ 2. De aanvragen worden per aanvraagperiode in behandeling genomen, na het verstrijken van de
uiterste indieningsdatum.
De bevoegde dienst onderzoekt of de aanvraag volledig is en overeenstemt met de
voorwaarden van het reglement, en kan daarbij alle nuttige inlichtingen inwinnen bij de
aanvrager of derden.
Bij de beoordeling van een verlengingsaanvraag wordt ook rekening gehouden met de naleving
van de voorwaarden in de voorbije periode, met inbegrip van het aantal meldingen zoals
bedoeld in artikel 5,§3 van dit reglement.
De bevoegde dienst legt de aanvraag met een advies ten gronde voor aan het college van
burgemeester en schepenen.
```

### ghent-parking-annual-permit-regulation-2018 p-b37bdc293b80726901d7c6b1 (context by lk-f94e7944-3321-47e6-a512-33a32ec248c6)

```text
§ 3. De aanvraag voor het bekomen van een jaartoelating kan geweigerd worden wanneer de
onderneming niet beantwoordt aan de voorwaarden van dit reglement, of dienaangaande
valse of misleidende verklaringen heeft afgelegd.
De aanvraag voor het verlengen van een jaartoelating kan geweigerd worden in de volgende
gevallen:
 Vaststelling dat de onderneming niet meer beantwoordt aan de voorwaarden van dit
reglement, of dienaangaande valse of misleidende verklaringen heeft afgelegd;
 Vaststelling dat de onderneming op jaarbasis minder dan 50 meldingen deed conform
```

