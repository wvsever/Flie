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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe

- inputSha256: `694ef1b643995b4ee1c8f5a24657f7cc98d9aeb6d6933cfa7b942a62778d8d50`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (context), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (cited), ghent-infrastructure-works-regulation-2021/p-c780b2026f51ef4f22db87f0 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe","kind":"obligation","title":"Ghent NINF regulation, art. 26.4: the client of the works includes monetary penalties per day of non-compliance with the information duties in its contracts with the executing contractors, undertakes to apply them to actual breaches and, at the City's request, must show that they were applied","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"26.4. Niet naleving informatieplicht"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b7a89f0c957dd015d5487809","quote":"De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b7a89f0c957dd015d5487809","quote":"haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b7a89f0c957dd015d5487809","quote":"passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b7a89f0c957dd015d5487809","quote":"de geldstraffen zijn toegepast bij effectieve overtredingen."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The client (opdrachtgever) of utility or infrastructure works in Ghent, in its contracts with the executing parties (uitvoerders).","evidenceIds":["e2","e3"]},"action":{"text":"Stipulate a penalty per day of non-compliance with the information duties, apply it to actual breaches and prove this on the City's request.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Trigger: non-compliance with the information duties (the start notice and the written information to residents of arts. 24 to 26).","evidenceIds":["e1","e6","e2"]},{"text":"The penalty is per day of non-compliance.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e7"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e8"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Art. 26.4 also lets the City postpone or halt the works, impose or take nuisance measures at the client's cost and give the information itself at the client's cost; those City sanctions are not stated here. Art. 26.3 leaves the information duty for category 3 and urgent works carried out under an annual authorisation to that authorisation (chapter III, whose entry into force was not verified).","LR5 improvement 2026-12-15: split from the compound record lk-0fe14d8b-0acf-4175-b6b9-23524c64c44e, which blind Opus initial reviews (run-lr5-opus-w6-5aed-b, with -a noting the title error, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states the art. 26.4 penalty clause (information duties, per day) only; arts. 30, 34.3 and 41 are in lk-0d710966-0c00-4a5b-813d-000249f9176f, lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3, lk-58dd5299-9084-49d6-baf4-a9c6faec4a85. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: a contractor working for a utility company or other client in Ghent can expect such penalty clauses; Flie's dated time, work-order and photo records may help show compliance, but Flie computes no penalties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0fe14d8b-0acf-4175-b6b9-23524c64c44e","evidenceIds":["e2"],"note":"Atomic successor: art. 26.4 penalty clause for breaches of the information duties (per day)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e7"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-58dd5299-9084-49d6-baf4-a9c6faec4a85

- inputSha256: `199d076886b2cfe26ff6917edc98cce63435443a9eda0b8d46e34f461e66cfb7`
- dependencyDigests: `{"lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9": "33abe4f1ae47613b52fc3908d1afd6cc3c8e8ed384829d6c854871f806808bdd"}`
- passages: ghent-infrastructure-works-regulation-2021/p-953dbb5d48b889ab0c5b270a (context), ghent-infrastructure-works-regulation-2021/p-6de29d516c5dff88767ae988 (cited), ghent-infrastructure-works-regulation-2021/p-473262deed4be2bba04bb28b (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-58dd5299-9084-49d6-baf4-a9c6faec4a85","kind":"obligation","title":"Ghent NINF regulation, art. 41: the client of the works provides monetary penalties in its contract with the contractor for exceeding the agreed execution term, at a rate per day of delay, undertakes to apply them to actual breaches and, at the City's request, must show that they were applied","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"Artikel 41. Termijn voor uitvoering van de werken"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor het overschrijden van"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"de afgesproken termijn voor uitvoering van werken. De geldstraf geldt per dag van overschrijding. De"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"opdrachtgever engageert zich om deze geldstraffen toe te passen bij effectieve overtredingen. Op"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6de29d516c5dff88767ae988","quote":"vraag van de Stad Gent moet de opdrachtgever aantonen dat de geldstraffen zijn toegepast bij"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The client (opdrachtgever) of utility or infrastructure works in Ghent, in its contract with the contractor.","evidenceIds":["e2"]},"action":{"text":"Stipulate a penalty per day of exceeding the agreed execution term, apply it to actual breaches and prove this on the City's request.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Trigger: exceeding the agreed execution term of the works (art. 41).","evidenceIds":["e1","e2","e3"]},{"text":"The penalty applies per day of delay.","evidenceIds":["e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e6"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The execution term itself (permit date, coordination meeting, consultation and extension) is stated in lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9.","LR5 improvement 2026-12-15: split from the compound record lk-0fe14d8b-0acf-4175-b6b9-23524c64c44e, which blind Opus initial reviews (run-lr5-opus-w6-5aed-b, with -a noting the title error, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states the art. 41 penalty clause (execution term, per day) only; arts. 26.4, 30 and 34.3 are in lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe, lk-0d710966-0c00-4a5b-813d-000249f9176f, lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: a contractor working for a utility company or other client in Ghent can expect such penalty clauses; Flie's dated time, work-order and photo records may help show compliance, but Flie computes no penalties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0fe14d8b-0acf-4175-b6b9-23524c64c44e","evidenceIds":["e2"],"note":"Atomic successor: art. 41 penalty clause for exceeding the agreed execution term (per day)."},{"type":"DEPENDS_ON","target":"lk-0f453106-66f7-43a4-b70f-4da9ad8a42c9","evidenceIds":["e2","e3"],"note":"The penalty applies to exceeding the execution term agreed under art. 41, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e6"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6929ff17-cd80-43ce-8598-e7a619a08e91

- inputSha256: `4f013913e2f2bff4f9d10f4ccf6cf0051a031db94068bb99e35c4488acb3e216`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-548792ca6996d5c6362bd068 (context), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (cited), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (cited), ghent-infrastructure-works-regulation-2021/p-9de581a0ae088f528ecc8275 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6929ff17-cd80-43ce-8598-e7a619a08e91","kind":"obligation","title":"Ghent NINF regulation, art. 37.1 (break-up and repair technique): the utility company or client of works on Ghent public domain carries out the works under the SB 250 standard specification and repairs the work zone by the rules of the art with original materials, reusing only undamaged ones; reusable paving and road fittings are broken up carefully, cleaned and sorted; concrete and bituminous paving is sawn over its full thickness before break-up, bituminous material is never reused (not even for temporary repair) and re-laying cut asphalt slabs or using cold asphalt is not allowed; in footpaths and cycle paths (except monolithic paving, repaired per SB 250) the repair width equals the trench width and the client answers for the result 30 cm on each side; the City may require an exposed kerb next to the trench to be re-laid, and may set extra repair conditions for works it allows in the 5-year closed period","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"De werken worden uitgevoerd overeenkomstig het SB 250."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"Het (nuts)bedrijf / de opdrachtgever herstelt de werkzone volgens de regels van de kunst en met"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"oorspronkelijke materialen. Alleen onbeschadigde materialen mogen hergebruikt worden."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"opgebroken, gereinigd en gesorteerd."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"Verhardingen in beton en bitumineuze verhardingen worden steeds over de volledige dikte ingezaagd"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"alvorens te worden opgebroken. Bitumineuze verhardingen mogen niet hergebruikt worden, ook niet"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"voor tijdelijk herstel. Het herplaatsen van uitgesneden asfaltplakken of gebruik van koud asfalt is niet"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"Bij plaatsing van een leiding in het fiets- en/of voetpad (met uitzondering van monoliete"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"opdrachtgever is tevens verantwoordelijk voor het resultaat van het herstel naast de sleuf (30 cm"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"Als de sleuf zich juist naast de boordsteen bevindt en de boordsteen komt vrij te staan, dan kan de"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"Stad Gent verplichten dat het (nuts)bedrijf / de opdrachtgever deze opnieuw plaatst waarbij de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"Bij monoliete verhardingen gebeurt de herstelling"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-cce4afbed54507ca931e0766","quote":"Als de Stad Gent een werk toelaat in de sperperiode van 5 jaar, dan kan ze bijkomende voorwaarden"}],"actor":{"text":"The utility company or client (opdrachtgever) of utility or infrastructure works on Ghent public domain.","evidenceIds":["e2"]},"action":{"text":"Carries out the works under SB 250 and repairs the work zone by the rules of the art with original materials, reusing only undamaged materials.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Paving in reusable materials and road fittings are broken up very carefully, cleaned and sorted.","evidenceIds":["e4"]},{"text":"Concrete and bituminous paving is always sawn over the full thickness before break-up; bituminous material is never reused, not even for temporary repair; re-laying cut asphalt slabs and using cold asphalt are not allowed.","evidenceIds":["e5","e6","e7"]},{"text":"For a line in a cycle path or footpath (except monolithic paving) the repair width equals the trench width, and the client also answers for the result of the repair 30 cm left and right of the trench; monolithic paving is repaired as SB 250 provides.","evidenceIds":["e8","e9","e13"]},{"text":"Where the trench lies right next to the kerb and the kerb becomes exposed, the City may require the utility company or client to re-lay it, with gutters and kerbs fully cleaned before re-laying.","evidenceIds":["e11","e12"]},{"text":"Where the City allows works in the 5-year closed period (sperperiode), it may impose additional repair conditions so that the repair is not visible in the surface layer.","evidenceIds":["e14"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e10"]}],"quantities":[{"text":"30 cm on each side of the trench.","evidenceIds":["e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","SB 250 was not read; it is not archived (its publisher host was not reachable from the archive environment at the follow-up of 10 December 2026). The repair deadlines of arts. 37.2-37.4 are recorded in lk-2e5efb75-96bb-480c-8066-0756152ae4c4.","LR5 improvement 2026-12-11: split from the compound record lk-82b44d87-c8ca-4864-b5c1-0c2bba39bd64, which two LR5 reviews (ATOMICITY, MAJOR) found joined the client's repair duties, the Ghent supplementary road-marking rule and the qualification rule for category 3 repairs. This successor records the art. 37.1 repair technique; per the reviews (CONDITIONS, MINOR) the kerb re-laying power, the SB 250 rule for monolithic paving and the closed-period conditions were added from the same passages. Quotations come from the original (evidence renumbered) plus four new quotations.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-82b44d87-c8ca-4864-b5c1-0c2bba39bd64","evidenceIds":["e2"],"note":"Atomic successor: the art. 37.1 repair technique duties of the utility company or client, which the original stated together with the road-marking rule and the category 3 qualification rule."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e10"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c9d65b0-0f6d-40f0-b1a0-289ccab06364

- inputSha256: `d71097b8b02603e19851856d77a2b4d6c44068998352058d3fda5afe39a2aebb`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-548792ca6996d5c6362bd068 (context), ghent-infrastructure-works-regulation-2021/p-75986075d44efe85382a5c99 (cited), ghent-infrastructure-works-regulation-2021/p-cce4afbed54507ca931e0766 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c9d65b0-0f6d-40f0-b1a0-289ccab06364","kind":"obligation","title":"Ghent NINF regulation, art. 37 (Ghent supplementary provision on break-up and repair): road markings must always be restored to their original state and colour, unless the City of Ghent decides otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"authorityType":"LEGISLATION","evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"Wegmarkeringen moeten steeds hersteld worden in hun oorspronkelijke staat en kleur, tenzij anders bepaald"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-75986075d44efe85382a5c99","quote":"Aanvullende bepaling Stad Gent"}],"actor":{"text":"Not named in the provision; read in the context of art. 37, the party that repairs the work zone after utility or infrastructure works on Ghent public domain (the utility company or client). This attribution is an inference.","evidenceIds":["e1"]},"action":{"text":"Restores road markings to their original state and colour.","evidenceIds":["e1"]},"conditions":[{"text":"The rule is a Ghent supplementary provision (aanvullende bepaling Stad Gent) placed before art. 37.1, not part of the VVSG Code text of art. 37.1.","evidenceIds":["e3","e1"]}],"exceptions":[{"text":"Unless the City of Ghent decides otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","LR5 improvement 2026-12-11: split from the compound record lk-82b44d87-c8ca-4864-b5c1-0c2bba39bd64, whose title attributed this rule to art. 37.1; an LR5 review (ATOMICITY, MAJOR) noted that it is a Ghent supplementary provision at the head of art. 37. Quotation from the original (evidence renumbered) plus the heading 'Aanvullende bepaling Stad Gent'.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-82b44d87-c8ca-4864-b5c1-0c2bba39bd64","evidenceIds":["e1"],"note":"Atomic successor: the Ghent supplementary road-marking rule, which the original stated together with the art. 37.1 repair duties."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e2"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-95425184-4d2b-400d-8c96-aac83b372335

- inputSha256: `d24e6ce9c45a40d32af3b61f7d6facd011d77d1ea62326cfa6fcc51fdc35fe30`
- dependencyDigests: `{"lk-36d0d842-76b1-4126-86a3-c2c2d9b61050": "3e947aa8d81b6bb470b12bea0e94045efb2a709a9f10a3c7b6ef2014a5b06754"}`
- passages: ghent-infrastructure-works-regulation-2021/p-3e61319e3e1fd3cf2be8774a (context), ghent-infrastructure-works-regulation-2021/p-e7ee5e766185cffe91d25eb0 (cited), ghent-infrastructure-works-regulation-2021/p-1e110d704d3e559aaf3d3c72 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95425184-4d2b-400d-8c96-aac83b372335","kind":"deadline","title":"Ghent NINF regulation, art. 44 (guarantee period): from provisional acceptance a guarantee period of four months runs after a provisional repair and of two years after a definitive repair, during which the utility company or client is responsible for repairing all defects arising from the works and repairs defects in the executed work as quickly as possible; for hidden defects the clients undertake to invoke the ten-year liability legislation; under a Ghent interpretative note the article does not apply to works where the City of Ghent is client or co-client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"Artikel 44. Waarborgperiode"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"Interpretatieve nota Stad Gent"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"Dit artikel is niet van toepassing op werken waarbij de Stad Gent (mede)opdrachtgever is."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"Vanaf het ogenblik van de voorlopige oplevering, begint bij de voorlopige herstelling de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"waarborgperiode van vier maanden en bij een definitieve herstelling de waarborgperiode van twee"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"Binnen deze periodes is het nutsbedrijf / de opdrachtgever verantwoordelijk voor het herstel van alle"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"gebreken die zouden ontstaan ten gevolge van de werken. Voor gebreken aan het uitgevoerde werk,"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"herstelt het nutsbedrijf / de opdrachtgever zo snel mogelijk."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e7ee5e766185cffe91d25eb0","quote":"De opdrachtgevers garanderen dat ze voor verborgen gebreken de wetgeving rond 10-jarige"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The utility company or client of the works in Ghent.","evidenceIds":["e6"]},"action":{"text":"Repair all defects arising from the works during the guarantee period, and defects in the executed work as quickly as possible.","evidenceIds":["e6","e7","e8"]},"conditions":[{"text":"For hidden defects the clients guarantee that they will invoke the legislation on ten-year liability.","evidenceIds":["e9"]}],"exceptions":[{"text":"Ghent interpretative note on art. 44: the article does not apply to works where the City of Ghent is client or co-client.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"The guarantee period runs from provisional acceptance: four months after a provisional repair, two years after a definitive repair.","evidenceIds":["e4","e5"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e10"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e11"]}],"quantities":[{"text":"4 months; 2 years.","evidenceIds":["e5"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The exclusion of works with the City as (co-)client is printed under the heading 'Interpretatieve nota Stad Gent', not in the reproduced VVSG Code text; the regulation says Ghent's additions bind in Ghent. The ten-year liability legislation is not analysed here.","LR5 improvement 2026-12-15: split from the compound record lk-e0c3e9b5-0436-4135-9d36-bc5bde1cca36, which blind Opus initial reviews (run-lr5-opus-w6-5aed-a and -b, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states art. 44 (guarantee period) only, with its exclusion marked as a Ghent interpretative note; arts. 42, 43 and 45 are in lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf, lk-36d0d842-76b1-4126-86a3-c2c2d9b61050, lk-4c6ac52d-e72c-4519-9c56-7578e4d948d0. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: a work order's handover data could hold the provisional acceptance date and a company-entered guarantee end date; Flie decides nothing about liability.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e0c3e9b5-0436-4135-9d36-bc5bde1cca36","evidenceIds":["e4"],"note":"Atomic successor: art. 44 (guarantee period and its Ghent exclusion)."},{"type":"DEPENDS_ON","target":"lk-36d0d842-76b1-4126-86a3-c2c2d9b61050","evidenceIds":["e4"],"note":"The guarantee period starts at the provisional acceptance of art. 43."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e10"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf

- inputSha256: `d5fb057df84452973d0ed97d5c89b1801dca384fc226753ac7d9c50661cc6b6a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-6de29d516c5dff88767ae988 (context), ghent-infrastructure-works-regulation-2021/p-473262deed4be2bba04bb28b (cited), ghent-infrastructure-works-regulation-2021/p-3e61319e3e1fd3cf2be8774a (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf","kind":"deadline","title":"Ghent NINF regulation, art. 42 (final check): the utility company or client enters the end of the works in GIPOD immediately (except category 3 works); before provisional acceptance it carries out a final check at the latest on the next working day after the works end, attended by its supervisor and the contractor, visually checking under SB 250 the repair of the public domain and missing street furniture, signalling and other elements; before provisional acceptance missing elements are renewed at its cost with identical new ones unless otherwise agreed with the City's contact person, and other defects are remedied as far as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"Het nutsbedrijf / de opdrachtgever geeft het einde van de werken (met uitzondering van categorie 3"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"werken) onmiddellijk in GIPOD."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"Voor de voorlopige oplevering voert het nutsbedrijf / de opdrachtgever een eindcontrole uit op de"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"uitgevoerde werken. De eindcontrole wordt verricht ten laatste op de eerstvolgende werkdag na het"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"beëindigen van de werken. Bij deze controle is aanwezig: de toezichter van het nutsbedrijf / de"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"opdrachtgever en de aannemer."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"Bij deze eindcontrole, volgens de bepalingen van het SB 250, wordt visueel de herstelling van het"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"openbaar domein gecontroleerd. Tevens wordt nazicht gedaan op ontbrekend straatmeubilair,"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"in voorkomend geval het ontbrekende door het (nuts)bedrijf/ de opdrachtgever op zijn kosten"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"vernieuwd met nieuwe elementen die identiek zijn aan de oorspronkelijke, tenzij anders bepaald na"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-473262deed4be2bba04bb28b","quote":"overleg met de contactpersoon van de Stad Gent. Ook andere gebreken worden zoveel als mogelijk"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The utility company or client of the works, with its supervisor and the contractor present at the final check.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Enter the end of the works in GIPOD, carry out the final check and renew missing elements before provisional acceptance.","evidenceIds":["e1","e3","e9"]},"conditions":[{"text":"The final check, under the SB 250 standard specifications, visually checks the repair of the public domain and missing street furniture, signalling and all other elements on the public domain; the client's supervisor and the contractor attend.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Missing elements are renewed at the client's cost with new elements identical to the original ones, unless otherwise decided after consultation with the City's contact person; other defects are remedied as far as possible before provisional acceptance.","evidenceIds":["e9","e10","e11"]}],"exceptions":[{"text":"The immediate GIPOD entry of the end of the works does not apply to category 3 works.","evidenceIds":["e1","e2"]}],"timing":[{"text":"End of works entered in GIPOD immediately.","evidenceIds":["e2"]},{"text":"Final check at the latest on the first working day after the works end.","evidenceIds":["e4","e5"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e12"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e13"]}],"quantities":[{"text":"Next working day.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The categories of works are defined in art. 50 (category 1: more than 50 m2 or 100 running metres opened, or a bore of more than 50 m; category 2: more than 3 m2 or 10 running metres opened, or a bore of more than 10 m up to 50 m, if not category 1; passages p-8d2ee2828bee1ad8d386320a and p-e99c37bf6ca6f947fc35e56d); the definition of specific works in art. 50 was not analysed here.","'Working day' is defined in art. 59 and 'end of the works' in art. 52; neither definition was re-read here. SB 250 (the Flemish standard specifications for road works) is not archived.","LR5 improvement 2026-12-15: split from the compound record lk-e0c3e9b5-0436-4135-9d36-bc5bde1cca36, which blind Opus initial reviews (run-lr5-opus-w6-5aed-a and -b, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states art. 42 (GIPOD end-of-works entry and final check) only; arts. 43, 44 and 45 are in lk-36d0d842-76b1-4126-86a3-c2c2d9b61050, lk-95425184-4d2b-400d-8c96-aac83b372335, lk-4c6ac52d-e72c-4519-9c56-7578e4d948d0. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: a Ghent work order could record the end of works and the final-check date entered by the office; Flie sends nothing to GIPOD.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e0c3e9b5-0436-4135-9d36-bc5bde1cca36","evidenceIds":["e1"],"note":"Atomic successor: art. 42 (GIPOD end-of-works entry and final check)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e12"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b43b6694-3a1c-41dc-802e-7b80192a3d37

- inputSha256: `78670c915926086915d3f4127f6cd4cb7e43e162099cb2e0694a64cc27261f84`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-c780b2026f51ef4f22db87f0 (cited), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b43b6694-3a1c-41dc-802e-7b80192a3d37","kind":"deadline","title":"Ghent NINF regulation, art. 27 (state-of-place report): the utility company or client, or its appointee, may draw up a state-of-place report (plaatsbeschrijving) at its own cost, in which the City's contact person may take part; the report is optional, but if it is made it takes place at the latest before the works start and consists of minutes with the necessary date-stamped photos or dated video, the client's name and the file number; if the City is invited, the invitation is sent at least 1 week ahead and the report and annexes are handed to the City's contact person before the works start","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"Het nutsbedrijf / de opdrachtgever of zijn aangestelde kan op eigen kosten een plaatsbeschrijving"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"opstellen. De contactpersoon van de Stad Gent, of een door hem aangeduide vervanger, kan aan de"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"de plaatsbeschrijving. Als ze de Stad Gent uitnodigt, dan stuurt ze hiervoor een uitnodiging minstens"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"1 week op voorhand."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"Als een plaatsbeschrijving wordt gemaakt, dan moet deze ten laatste voor aanvang van de werken"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"Voor plaatsbeschrijvingen waarbij de Stad Gent is uitgenodigd wordt de plaatsbeschrijving en de"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"bijlagen uiterlijk voor de aanvang van de werken aan de contactpersoon van de Stad Gent"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"De plaatsbeschrijving bestaat uit een proces-verbaal, voorzien van de nodige foto's (met"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"datumafdruk) of video (op datum), de naam van de opdrachtgever en het dossiernummer. Het"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"beeldmateriaal geeft een duidelijk referentiepunt."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The utility company or client of works in Ghent, or its appointee.","evidenceIds":["e1"]},"action":{"text":"May draw up a state-of-place report at its own cost; making it is optional, and only its form and timing bind once it is made.","evidenceIds":["e1","e5"]},"conditions":[{"text":"The City's contact person, or a substitute he designates, may take part in the report.","evidenceIds":["e2"]},{"text":"Form: minutes with the necessary photos with date stamp or video with date, the client's name and the file number; the images give a clear reference point.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"If a report is made, it takes place at the latest before the works start.","evidenceIds":["e5"]},{"text":"If the City is invited, the invitation is sent at least 1 week ahead, and the report with its annexes is handed to the City's contact person at the latest before the works start.","evidenceIds":["e3","e4","e6","e7"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e11"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e12"]}],"quantities":[{"text":"At least 1 week ahead for the invitation to the City.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The presumption that applies when works start without a contradictory report or accepted dated images, and the meaning of 'contradictory', are stated in lk-f4485451-7633-4a6a-ab4f-86aea44916d0.","LR5 improvement 2026-12-15: split from the compound record lk-88cd17b8-af1b-4376-9920-c7f5c3916a5c, which blind Opus initial reviews (run-lr5-opus-w6-5aed-b, with -a noting the kind, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states the optional report procedure (form and timing) only, with kind 'deadline' because the report itself is optional. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: Flie's work-order photos (with capture time) could serve as the dated images of a company's own state-of-place record before a Ghent street job; whether they are accepted as proof is for the parties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-88cd17b8-af1b-4376-9920-c7f5c3916a5c","evidenceIds":["e1"],"note":"Atomic successor: art. 27, optional state-of-place report, its form and timing."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e11"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3

- inputSha256: `a66de003a1d5e2730b68c3605cf6607b8976008f6daa6d7b544e9b40bb3d3510`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-89bbb28ec197e9f88cdaf21e (context), ghent-infrastructure-works-regulation-2021/p-2d969d5facbffdab07e45ea5 (cited), ghent-infrastructure-works-regulation-2021/p-28cec38bca482112ca74ff2b (cited), ghent-infrastructure-works-regulation-2021/p-7e1a362b8fecd53ff19d749e (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3","kind":"obligation","title":"Ghent NINF regulation, art. 34.3: the client of the works provides monetary penalties in its contract with the contractor for breaches of the accessibility and nuisance-limitation arrangements, undertakes to apply them to actual breaches and, at the City's request, must show that they were applied; the article does not say the penalty is per day","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2d969d5facbffdab07e45ea5","quote":"34.3. Overtreden van de afspraken inzake veiligheid en minder hinder"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28cec38bca482112ca74ff2b","quote":"De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor overtredingen tegen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28cec38bca482112ca74ff2b","quote":"de afspraken inzake toegankelijkheid/minder hinder. De opdrachtgever engageert zich om deze"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28cec38bca482112ca74ff2b","quote":"geldstraffen toe te passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28cec38bca482112ca74ff2b","quote":"opdrachtgever aantonen dat de geldstraffen zijn toegepast bij effectieve overtredingen."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The client (opdrachtgever) of utility or infrastructure works in Ghent, in its contract with the contractor.","evidenceIds":["e2"]},"action":{"text":"Stipulate penalties for breaches of the accessibility and nuisance-limitation arrangements, apply them to actual breaches and prove this on the City's request.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Trigger: breaches of the arrangements on accessibility and nuisance limitation (art. 34.3, headed breaches of the arrangements on safety and nuisance limitation).","evidenceIds":["e1","e3"]},{"text":"Art. 34.3 does not say that the penalty is per day.","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e6"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The penalty text continues art. 34.3 on PDF page 34 after the words 'zoals beschreven in art. 21-22'; the passage index labels it 'Art. 21-22' mechanically. Art. 34.3 also lets the City apply statutory sanctions, demand remedy within a set term, act ex officio at the client's cost or halt the works; those City sanctions are not stated here. The penalty clause names accessibility and nuisance limitation, not safety.","LR5 improvement 2026-12-15: split from the compound record lk-0fe14d8b-0acf-4175-b6b9-23524c64c44e, which blind Opus initial reviews (run-lr5-opus-w6-5aed-b, with -a noting the title error, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states the art. 34.3 penalty clause (accessibility and nuisance limitation) only, correcting the original title's reference to art. 34.1; arts. 26.4, 30 and 41 are in lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe, lk-0d710966-0c00-4a5b-813d-000249f9176f, lk-58dd5299-9084-49d6-baf4-a9c6faec4a85. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: a contractor working for a utility company or other client in Ghent can expect such penalty clauses; Flie's dated time, work-order and photo records may help show compliance, but Flie computes no penalties.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0fe14d8b-0acf-4175-b6b9-23524c64c44e","evidenceIds":["e2"],"note":"Atomic successor: art. 34.3 penalty clause for breaches of the accessibility and nuisance-limitation arrangements."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e6"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f4485451-7633-4a6a-ab4f-86aea44916d0

- inputSha256: `1a8bcf5f6675dc7fb358cc6d7132338e166a96e47e935a9776453c3d9c83e70d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-c780b2026f51ef4f22db87f0 (cited), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (cited), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4485451-7633-4a6a-ab4f-86aea44916d0","kind":"definition","title":"Ghent NINF regulation, art. 27 (presumption of good condition): if the works start without a prior contradictory state-of-place report, or without clear dated images accepted by all partners as sufficient proof, the site zone is presumed to have been in good condition before the works; for category 3 works it is presumed to have been in the same condition as the surrounding domain; a report is contradictory if the parties had the chance to comment when it was drawn up and all parties sign it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"De plaatsbeschrijving is tegensprekelijk als de partijen de kans kregen om hun opmerkingen door te"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"geven wanneer deze plaatsbeschrijving opgesteld wordt en als alle partijen de plaatsbeschrijving ook"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"Als de werken aanvangen zonder dat er voorafgaandelijk een tegensprekelijke plaatsbeschrijving"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-c780b2026f51ef4f22db87f0","quote":"wordt opgesteld of zonder dat er duidelijk beeldmateriaal met datum is dat door alle partners"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-80555a0ddae329c320c2d636","quote":"aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-80555a0ddae329c320c2d636","quote":"verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-80555a0ddae329c320c2d636","quote":"werfzone in dezelfde staat verkeert als het omliggende domein."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit"}],"actor":{"text":"The utility company or client of works in Ghent (and, through it, its contractor), against whom the presumption operates.","evidenceIds":["e3","e5"]},"action":{"text":"Legal consequence: without a prior contradictory report or dated images accepted by all partners, the site zone is presumed to have been in good condition before the works.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Trigger: the works start without a prior contradictory report and without clear dated images accepted by all partners as sufficient proof.","evidenceIds":["e3","e4","e5"]},{"text":"A report is contradictory if the parties had the chance to give their remarks when it was drawn up and all parties also sign it.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"For category 3 works the presumption is instead that the site zone was in the same condition as the surrounding domain.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The presumption attaches to the start of the works.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (annual authorisation), whose date the college of mayor and aldermen sets (art. 69).","evidenceIds":["e8"]},{"text":"Transitional rule (art. 69): permits for utility and infrastructure works granted before the regulation came into force remain valid unless a new decision is necessary.","evidenceIds":["e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Whether the presumption can be rebutted, and by what proof, is not stated in art. 27 and was not researched. The optional report procedure (form and timing) is stated in lk-b43b6694-3a1c-41dc-802e-7b80192a3d37. Kind 'definition' is used for this legal presumption, as for other presumptions in the corpus.","LR5 improvement 2026-12-15: split from the compound record lk-88cd17b8-af1b-4376-9920-c7f5c3916a5c, which blind Opus initial reviews (run-lr5-opus-w6-5aed-b, with -a noting the kind, package lp-5aed5e84c740c0fc6295e401) found bundled separate rules with different triggers; this successor states the presumption of good condition and the meaning of 'contradictory' only. Quotations re-checked against the archived PDF extraction. The original keeps its text and history.","For Flie: dated work-order photos taken before a Ghent street job may help a company show the prior state; Flie claims no contradictory status and does not decide whether the presumption applies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-88cd17b8-af1b-4376-9920-c7f5c3916a5c","evidenceIds":["e3"],"note":"Atomic successor: art. 27 presumption of good condition when no contradictory report or accepted dated images exist."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e8"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual admission), on which this record does not rely. Permits given under the earlier regulation stay valid under its transitional rule. Later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-233411d0-29a2-4580-bfad-992a4c85757c

- inputSha256: `4b75c2c31cf9330c15743582314f53ed3025c8519a6e41731bc593d4707ed44e`
- dependencyDigests: `{}`
- passages: income-tax-code-art-315/p-19bf9d7c02e4b179891ff14a (context), income-tax-code-art-315/p-26c00c43a1bc8fb588f07987 (cited), act-2025-12-18-various-tax/p-b52183f04a3a0616d88a5858 (context), act-2025-12-18-various-tax/p-ace9fbd6fb1370ed05f08a11 (cited), act-2025-12-18-various-tax/p-995d3ce85fe98cc9702c0964 (context), act-2025-12-18-various-tax/p-0dc9892827ce8b007da8032a (context), act-2025-12-18-various-tax/p-e3c3b77cdd030fbcb49e8522 (cited), act-2025-12-18-various-tax/p-31a6db3f51ac99d75a45585a (context), act-2025-12-18-various-tax/p-cf7e9a975e0b6aeb9fbe0baf (context), act-2025-12-18-various-tax/p-4b765a058a4155c7af6b920f (cited), act-2025-12-18-various-tax/p-727d529f916b1d50440cfd3b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-233411d0-29a2-4580-bfad-992a4c85757c","kind":"obligation","title":"Income Tax Code 1992 art. 315: taxpayers must produce, on request and without removal, all books and documents needed to determine taxable income, and keep them available at the place where they were kept, drawn up or sent until the end of the seventh year or financial year after the taxable period","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"income-tax-code-art-315","passageId":"p-26c00c43a1bc8fb588f07987","quote":"is verplicht de administratie, op haar verzoek, zonder verplaatsing, met het oog op het nazien ervan, alle boeken en bescheiden voor te leggen die noodzakelijk zijn om het bedrag van zijn belastbare inkomsten te bepalen."},{"id":"e2","sourceId":"income-tax-code-art-315","passageId":"p-26c00c43a1bc8fb588f07987","quote":"Eenieder die onderhevig is aan de personenbelasting, de vennootschapsbelasting, de rechtspersonenbelasting of de belasting van niet-inwoners"},{"id":"e3","sourceId":"income-tax-code-art-315","passageId":"p-26c00c43a1bc8fb588f07987","quote":"tot het verstrijken van het zevende jaar of boekjaar volgend op het belastbaar tijdperk."},{"id":"e4","sourceId":"income-tax-code-art-315","passageId":"p-26c00c43a1bc8fb588f07987","quote":"Behoudens wanneer zij door het gerecht in beslag genomen zijn, of behoudens afwijking toegestaan door de administratie"},{"id":"e5","sourceId":"income-tax-code-art-315","passageId":"p-26c00c43a1bc8fb588f07987","quote":"ter beschikking van de administratie worden bewaard in het kantoor, agentschap, bijhuis of elk ander beroeps- of privélokaal van de belastingplichtige"},{"id":"e6","sourceId":"income-tax-code-art-315","passageId":"p-26c00c43a1bc8fb588f07987","quote":"2° strekt zich uit, voor vennootschappen, tot de registers van de aandelen en obligaties op naam, alsmede tot de presentielijsten van de algemene vergaderingen."},{"id":"e7","sourceId":"income-tax-code-art-315","passageId":"p-26c00c43a1bc8fb588f07987","quote":"Art. 315, derde lid, is van toepassing vanaf het aanslagjaar 2023"},{"id":"e8","sourceId":"income-tax-code-art-315","passageId":"p-26c00c43a1bc8fb588f07987","quote":"De voorgaande aanslagjaren blijven onderworpen aan de bepalingen die van toepassing waren voor de inwerkingtreding van de huidige wet"},{"id":"e9","sourceId":"act-2025-12-18-various-tax","passageId":"p-ace9fbd6fb1370ed05f08a11","quote":"In artikel 315, derde lid, van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 20 november 2022, wordt het woord \"tiende\" vervangen door het woord \"zevende\"."},{"id":"e10","sourceId":"act-2025-12-18-various-tax","passageId":"p-e3c3b77cdd030fbcb49e8522","quote":"Deze afdeling is van toepassing vanaf het aanslagjaar 2023."},{"id":"e11","sourceId":"act-2025-12-18-various-tax","passageId":"p-4b765a058a4155c7af6b920f","quote":"Inwerkingtreding : 9 januari 2026"}],"actor":{"text":"Any person subject to personal income tax, corporate tax, legal-entity tax or non-resident tax, including a construction company and a self-employed contractor.","evidenceIds":["e2"]},"action":{"text":"Produces to the tax administration, on its request and without removing them, all books and documents needed to determine taxable income, and keeps those books and documents available to the administration at the office, agency, branch or other professional or private premises where they were kept, drawn up or sent.","evidenceIds":["e1","e5"]},"conditions":[{"text":"For companies, the production duty extends to registers of registered shares and bonds and to attendance lists of general meetings; points 1°, 3° and 4° add items for residents, legal entities and certain loans.","evidenceIds":["e6"]}],"exceptions":[{"text":"The retention duty does not apply to books and documents seized by the courts, or where the administration allows a derogation.","evidenceIds":["e4"]}],"timing":[{"text":"Retention runs until the end of the seventh year or financial year following the taxable period.","evidenceIds":["e3"]},{"text":"The seven-year period in the third paragraph (the retention duty) results from art. 91 of the Act of 18 December 2025, which replaced 'tiende' (tenth) by 'zevende' (seventh) in the wording last amended by the Act of 20 November 2022; under art. 96 of the 2025 Act this applies from assessment year 2023. The Fisconetplus annotations above the article (editorial notes, not law) record that the third paragraph applies from assessment year 2023 and that earlier assessment years remain under the provisions that applied before the 2022 Act.","evidenceIds":["e9","e10","e7","e8"]}],"limitations":["Research package rq-7ad44c366cbb5fba0240995104b684e3.","Source: Income Tax Code 1992 art. 315, Fisconetplus text as archived (income-tax-code-art-315), and arts. 91 and 96 of the Act of 18 December 2025 containing various provisions as published (act-2025-12-18-various-tax; art. 91 stands in Title 2, Chapter 2, Section 1, which art. 96 closes). The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified. Between the 2022 and 2025 Acts the third paragraph read ten years, per the wording art. 91 replaces; the 2022 Act itself is not archived. The retention period that applied before assessment year 2023 is not in the archived text and was not verified. The Fisconetplus page carries a second annotation naming arts. 91 and 96 of the 2025 Act (passage p-19bf9d7c02e4b179891ff14a). The matching VAT retention history is in lk-c1939f28-27f2-4e03-9b49-0e0b47953c49.","Payroll and time records that support wage costs are likely among the documents needed to determine taxable income, but which Flie records fall within 'books and documents' was not verified. Art. 315bis (electronic records and software) and the related VAT and accounting retention rules (see Code of Economic Law art. III.86, lk-856c1db1-49d8-4904-b3f6-65d72e75ee7a) were not read in this batch.","For Flie: a retention policy that erases data before the end of the seventh year after the taxable period may conflict with this duty for records that are tax documents; the company decides which records it keeps where. Flie's retention settings were not compared.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-09","evidenceIds":["e10","e11"],"note":"Entry into force of the Act of 18 December 2025, which made the period in art. 315 of the Income Tax Code seven years. Under its art. 96 the change works back to assessment year 2023; the archived text gives no calendar day for that, so the later, certain date is used. The duty to keep and produce books is older, with a period of ten years just before this Act."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-18d6ecc4-a4b1-46d6-88ed-4e20bac44ab5

- inputSha256: `3f787c6a505768608593d38369366a60383fb488a53775f7b18f40b183d3cdd8`
- dependencyDigests: `{}`
- passages: judicial-code-part-4-civil-procedure-1967/p-f3af61ceb2e9036af203fc84 (context), judicial-code-part-4-civil-procedure-1967/p-216a2d55024eb536949cb6d5 (cited), judicial-code-part-4-civil-procedure-1967/p-92455d35ab4fd34475e5cdae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18d6ecc4-a4b1-46d6-88ed-4e20bac44ab5","kind":"exception","title":"Judicial Code art. 1385quinquies: at the request of the party ordered, the judge who imposed a penalty payment may cancel it, suspend it for a period or reduce it where compliance with the main order is permanently or temporarily, wholly or partly impossible, but not for penalties forfeited before the impossibility arose; since 17 August 2020 the other party may ask for an additional or higher penalty where the party ordered persistently fails to comply","jurisdiction":"BE","regulatoryIds":["REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-216a2d55024eb536949cb6d5","quote":"De rechter die een dwangsom heeft opgelegd, kan op vordering van de veroordeelde de dwangsom opheffen, de looptijd ervan opschorten gedurende de door hem te bepalen termijn of de dwangsom verminderen ingeval van blijvende of tijdelijke, gehele of gedeeltelijke onmogelijkheid voor de veroordeelde om aan de hoofdveroordeling te voldoen."},{"id":"e2","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-216a2d55024eb536949cb6d5","quote":"Voor zover de dwangsom verbeurd was voordat de onmogelijkheid intrad, kan de rechter haar niet opheffen of verminderen."},{"id":"e3","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-216a2d55024eb536949cb6d5","quote":"De partij op wier verzoek reeds een dwangsom werd opgelegd, kan aan de rechter vragen om een bijkomende dwangsom op te leggen of om de opgelegde dwangsom te verhogen wanneer de veroordeelde aanhoudend in gebreke blijft uitvoering te geven aan de hoofdveroordeling."},{"id":"e4","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-216a2d55024eb536949cb6d5","quote":"(1)<W 2020-07-31/03, art. 37, 181; Inwerkingtreding : 17-08-2020>"}],"actor":{"text":"The party ordered under a penalty payment, the party that obtained it, and the judge who imposed it.","evidenceIds":["e1","e3"]},"action":{"text":"The judge who imposed the penalty may, on the ordered party's claim, cancel, suspend or reduce it on the ground of impossibility (not for penalties forfeited before the impossibility arose); the party that obtained it may ask the judge for an additional or higher penalty on persistent non-compliance.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Ground for relief: permanent or temporary, total or partial impossibility of complying with the main order.","evidenceIds":["e1"]},{"text":"Ground for an increase: persistent failure to comply with the main order.","evidenceIds":["e3"]}],"exceptions":[{"text":"Penalties already forfeited before the impossibility arose cannot be cancelled or reduced.","evidenceIds":["e2"]}],"limitations":["Source: Judicial Code Part IV, Justel consolidated text (Dutch), copy saved on 5 December 2026 (`judicial-code-part-4-civil-procedure-1967`); the copy's latest amendment annotations take effect on 1 September 2026. Amendments published after the copy was taken were not checked.","The third paragraph was inserted by the Act of 31 July 2020 with effect from 17 August 2020, according to the copy's annotation; its transitional effect on penalties imposed earlier was not researched.","What counts as impossibility (for example a refused permit, a neighbour denying access, or a conflicting administrative order) is decided case by case. No case law was read. How courts apply this article to construction disputes (for example neighbour nuisance or a stop of works) is a jurisprudence question for DSP-L11 and is not answered here.","For Flie (proposed DSP-P5, not built): a company that cannot comply because of another order or a missing permit is told that relief requires a request to the judge who imposed the penalty, through its lawyer; a design alternative, a new permit or the neighbour's consent does not by itself stop a penalty from being forfeited (scenarios DSP-S04, DSP-S15).","LR5 improvement 2026-12-10: \"only the judge\" replaced by the article's permissive wording (reviews run-dsp-opus-58bf-a f1, run-dsp-opus-58bf-b f1). Splitting out the 2020 increase rule (review b f2) is deferred to the next DSP-L02 batch.","Research proposition authored on 10 December 2026 by an Opus session of the DSP workstream, not reviewed and not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-08-17","evidenceIds":["e4"],"note":"Judicial Code: latest marker of the article relied on is the Act of 31 July 2020, art. 37, in force on 17 August 2020. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7eced298-a7ee-4563-9c9b-90737e9a874b

- inputSha256: `f5d8001af49357007a30919a581844f9c2964d3b26b642de7a37889856e22f0c`
- dependencyDigests: `{}`
- passages: judicial-code-part-4-civil-procedure-1967/p-deb3f66fd3085c148f3391c8 (context), judicial-code-part-4-civil-procedure-1967/p-650382d9c8dcdd892f8e90f0 (cited), judicial-code-part-4-civil-procedure-1967/p-996e6e73c6afcb1c18c1b4c3 (context), judicial-code-part-5-seizure-1967/p-9424ef0a75257137f8a9cea2 (context), judicial-code-part-5-seizure-1967/p-d3f2f576f6a10b407806a76b (cited), judicial-code-part-5-seizure-1967/p-dcc8f9f8288d49ff2b24193f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7eced298-a7ee-4563-9c9b-90737e9a874b","kind":"deadline","title":"Judicial Code art. 1385bis, third and fourth paragraphs: a penalty payment cannot be forfeited before the decision that sets it has been served (betekend), and the judge may set a period after which only it can be forfeited","jurisdiction":"BE","regulatoryIds":["REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-650382d9c8dcdd892f8e90f0","quote":"De dwangsom kan niet worden verbeurd vóór de betekening van de uitspraak waarbij zij is vastgesteld."},{"id":"e2","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-650382d9c8dcdd892f8e90f0","quote":"De rechter kan bepalen dat de veroordeelde pas na verloop van een zekere termijn de dwangsom zal kunnen verbeuren"},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-d3f2f576f6a10b407806a76b","quote":"Geen veroordelende beslissing kan worden ten uitvoer gelegd dan nadat zij aan de partij is betekend."},{"id":"e4","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-650382d9c8dcdd892f8e90f0","quote":"(1)<W 2018-07-30/18, art. 42, 169; Inwerkingtreding : 24-08-2018>"}],"actor":{"text":"The party ordered under a penalty payment and the party that obtained it.","evidenceIds":["e1"]},"action":{"text":"No penalty is forfeited for non-compliance before service of the decision, nor before the end of any grace period the judge set.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Service (betekening) of the decision that sets the penalty is a precondition of forfeiture.","evidenceIds":["e1","e3"]}],"timing":[{"text":"Both conditions apply together: no forfeiture before service of the decision and, where the judge set a period, also not before that period has run. When that period starts is whatever the decision says.","evidenceIds":["e1","e2"]}],"limitations":["Source: Judicial Code Part IV, Justel consolidated text (Dutch), copy saved on 5 December 2026 (`judicial-code-part-4-civil-procedure-1967`); the copy's latest amendment annotations take effect on 1 September 2026. Amendments published after the copy was taken were not checked.","What service (betekening) is, is defined in Judicial Code Part I (art. 32), which is not saved; it is understood to mean service by a bailiff. Whether a decision has been served, on whom and when are case facts Flie cannot know and must ask for. Part V art. 1495 (e3) likewise bars enforcing any order before service.","For Flie (proposed DSP-P4, not built): the restriction record needs the service date and the operative grace period as verified inputs; without them any penalty exposure is shown as unknown, never as accruing (scenarios DSP-S02, DSP-S10, DSP-S16).","LR5 improvement 2026-12-10: timing corrected — service and the grace period are cumulative, not alternatives (reviews run-dsp-opus-58bf-a f1, run-dsp-opus-58bf-b f1, MAJOR); bailiff definition marked as from an unsaved text and art. 1495 cited (f2).","Research proposition authored on 10 December 2026 by an Opus session of the DSP workstream, not reviewed and not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from judicial-code-part-4-civil-procedure-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-08-24","evidenceIds":["e4"],"note":"Judicial Code, art. 1385bis: latest marker is the Act of 30 July 2018, art. 42, in force on 24 August 2018. This may be later than necessary: art. 1495, also relied on, was last amended from 9 June 2018, and an earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8693455c-f216-411c-9362-330f6889ca1c

- inputSha256: `3a3ba216208ba890580f9d84e2f0c8618ef196fdcf8990a1b22cf71e325b9651`
- dependencyDigests: `{}`
- passages: judicial-code-part-4-civil-procedure-1967/p-deb3f66fd3085c148f3391c8 (context), judicial-code-part-4-civil-procedure-1967/p-650382d9c8dcdd892f8e90f0 (cited), judicial-code-part-4-civil-procedure-1967/p-996e6e73c6afcb1c18c1b4c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8693455c-f216-411c-9362-330f6889ca1c","kind":"prohibition","title":"Judicial Code art. 1385bis, first and second paragraphs: at a party's request a judge may order the other party to pay a penalty payment (dwangsom) if the main order is not complied with, without prejudice to damages; no penalty payment may be imposed for an order to pay a sum of money or for claims on the performance of employment contracts; it may be requested for the first time on opposition or appeal","jurisdiction":"BE","regulatoryIds":["REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-650382d9c8dcdd892f8e90f0","quote":"De rechter kan op vordering van een der partijen de wederpartij veroordelen tot betaling van een geldsom, dwangsom genaamd, voor het geval dat aan de hoofdveroordeling niet wordt voldaan [1 of als de bepalingen betreffende de vertrouwelijkheid van bedrijfsgeheimen, bedoeld in artikel 871bis, niet worden nageleefd]1, onverminderd het recht op schadevergoeding indien daartoe gronden zijn."},{"id":"e2","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-650382d9c8dcdd892f8e90f0","quote":"Een dwangsom kan echter niet worden opgelegd in geval van een veroordeling tot betaling van een geldsom, noch ten aanzien van de vorderingen ter zake van de nakoming van arbeidsovereenkomsten."},{"id":"e3","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-650382d9c8dcdd892f8e90f0","quote":"De dwangsom kan ook voor het eerst in verzet of in hoger beroep worden gevorderd."},{"id":"e4","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-650382d9c8dcdd892f8e90f0","quote":"(1)<W 2018-07-30/18, art. 42, 169; Inwerkingtreding : 24-08-2018>"}],"actor":{"text":"A judge, the party that obtains a main order, and the party ordered to comply with it.","evidenceIds":["e1"]},"action":{"text":"A penalty payment may be imposed only on a party's claim, to secure compliance with a main order (or with the confidentiality rules of art. 871bis); it must not be imposed for an order to pay money or for employment-contract performance claims.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A party must claim the penalty payment; the article does not provide for one of the judge's own motion.","evidenceIds":["e1"]},{"text":"The penalty attaches to non-compliance with the main order (or, since 2018, with the trade-secret confidentiality rules of art. 871bis).","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded: an order to pay a sum of money, and claims on the performance of employment contracts.","evidenceIds":["e2"]}],"timing":[{"text":"The claim may first be made on opposition or on appeal.","evidenceIds":["e3"]}],"limitations":["Source: Judicial Code Part IV, Justel consolidated text (Dutch), copy saved on 5 December 2026 (`judicial-code-part-4-civil-procedure-1967`); the copy's latest amendment annotations take effect on 1 September 2026. Amendments published after the copy was taken were not checked.","Consequence for payment disputes: an order to pay an invoice cannot carry a penalty payment under this article; enforcement of a money judgment follows Part V (attachment), not art. 1385bis. Whether a mixed order (for example to complete works or else pay) can carry one is a question of case law not read here.","Unverified background, not read: art. 1385bis is understood to implement the Benelux Uniform Law on penalty payments, whose interpretation by the Benelux Court of Justice is authoritative. Neither the Benelux Convention nor that case law is saved. No case law was read. How courts apply this article to construction disputes (for example neighbour nuisance or a stop of works) is a jurisprudence question for DSP-L11 and is not answered here.","For Flie (proposed DSP-P4, not built): a penalty payment is recorded only as the court ordered it, as a conditional exposure; Flie never infers one from a money claim and never adds one the order does not contain (scenario DSP-S16).","LR5 improvement 2026-12-10: Benelux statement marked as unverified background, and the art. 871bis ground added to the action (reviews run-dsp-opus-58bf-a f1, f2, run-dsp-opus-58bf-b f1).","Research proposition authored on 10 December 2026 by an Opus session of the DSP workstream, not reviewed and not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-08-24","evidenceIds":["e4"],"note":"Judicial Code, art. 1385bis: latest marker is the Act of 30 July 2018, art. 42, in force on 24 August 2018. An earlier wording on the penalty payment applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7

- inputSha256: `fb51d2fde2ad194a7e241e52e810bf9c6d1763257dbc2ad42d25a92be8e9456f`
- dependencyDigests: `{}`
- passages: judicial-code-part-4-civil-procedure-1967/p-72fb32cb4cedcd9a28f229d1 (context), judicial-code-part-4-civil-procedure-1967/p-b0cba1bbc06cd0444b7e0cd0 (cited), judicial-code-part-4-civil-procedure-1967/p-35b17bfc1c9be05b33a5379c (context), judicial-code-part-5-seizure-1967/p-9424ef0a75257137f8a9cea2 (context), judicial-code-part-5-seizure-1967/p-d3f2f576f6a10b407806a76b (cited), judicial-code-part-5-seizure-1967/p-dcc8f9f8288d49ff2b24193f (context), judicial-code-part-4-civil-procedure-1967/p-b2dc31030d8d320192a31b17 (cited), judicial-code-part-4-civil-procedure-1967/p-93649030add545b31621facf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7","kind":"obligation","title":"Judicial Code art. 1039: an interim order (kort geding) does not prejudice the merits of the case, and is provisionally enforceable notwithstanding opposition or appeal, without security unless the judge ordered one; as a rule a condemnatory order is enforced only after service (art. 1495), but in extreme necessity the judge may order enforcement on the minute (art. 1041)","jurisdiction":"BE","regulatoryIds":["REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-b0cba1bbc06cd0444b7e0cd0","quote":"Art. 1039.De beschikkingen in kort geding brengen geen nadeel toe aan de zaak zelf; zij zijn uitvoerbaar bij voorraad niettegenstaande verzet of hoger beroep en, zonder borgtocht indien de rechter niet heeft bevolen dat er een wordt gesteld."},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-d3f2f576f6a10b407806a76b","quote":"Geen veroordelende beslissing kan worden ten uitvoer gelegd dan nadat zij aan de partij is betekend."},{"id":"e3","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-b2dc31030d8d320192a31b17","quote":"Bij uiterste noodzaak kan de rechter in kort geding of het hof bevel geven tot tenuitvoerlegging van de beschikking of van het arrest (op) de minuut."},{"id":"e4","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-b0cba1bbc06cd0444b7e0cd0","quote":"(1)<W 2017-07-06/24, art. 142, 154; Inwerkingtreding : 03-08-2017>"}],"actor":{"text":"Parties to interim proceedings (kort geding) and the party against whom an interim order is given.","evidenceIds":["e1"]},"action":{"text":"An interim order is provisionally enforceable: as a rule, once served, it can be enforced while opposition or an appeal against it is pending; it does not decide the merits.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Security (borgtocht) is required for enforcement only if the judge ordered it.","evidenceIds":["e1"]},{"text":"As a rule, enforcement of a condemnatory decision requires prior service on the party (art. 1495, first paragraph).","evidenceIds":["e2"]}],"exceptions":[{"text":"In extreme necessity the interim judge or the court may order enforcement of the interim order on the minute (art. 1041, second paragraph); whether service is then still needed is not stated in the saved text and was not researched.","evidenceIds":["e3"]}],"limitations":["Source: Judicial Code Part IV, Justel consolidated text (Dutch), copy saved on 5 December 2026 (`judicial-code-part-4-civil-procedure-1967`); the copy's latest amendment annotations take effect on 1 September 2026. Amendments published after the copy was taken were not checked.","The conditions for an interim order (urgency, competence of the president under art. 584) are in Judicial Code Part III, which is not saved; see the DSP source register. This proposition states only the effect of an order once given.","Reading, not quoted law: \"does not prejudice the merits\" is taken to mean that the interim order does not bind the court that later decides the merits, not that the order may be ignored until then; no source for this reading was read. No case law was read. How courts apply this article to construction disputes (for example neighbour nuisance or a stop of works) is a jurisprudence question for DSP-L11 and is not answered here.","For Flie (proposed DSP-P4, not built): a recorded interim order stays in force in the restriction record while an appeal or opposition is recorded; Flie never treats a pending appeal as lifting it and never releases a restriction automatically (scenarios DSP-S02, DSP-S04).","LR5 improvement 2026-12-10: \"enforceable at once\" replaced by \"provisionally enforceable\" and the service requirement of Part V art. 1495 added (reviews run-dsp-opus-58bf-a f1, run-dsp-opus-58bf-b f1, f2). Related articles in the saved copies, not used as evidence: art. 1398 (provisional enforcement at the enforcing party's risk, lk-25478b45-b3e3-40ce-863f-ba4dc70600d4) and art. 1402 (appeal judges cannot prohibit or suspend enforcement, without prejudice to art. 1066, second paragraph, 6°, not read).","LR5 improvement 2026-12-10 (second round): the service requirement is bounded to condemnatory decisions (art. 1495) and the art. 1041 exception for enforcement on the minute is quoted (e3) (final review run-dsp-opus-58bf-c f1 MAJOR, run-dsp-opus-58bf-d f1).","Research proposition authored on 10 December 2026 by an Opus session of the DSP workstream, not reviewed and not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-08-03","evidenceIds":["e4"],"note":"Judicial Code, art. 1039: latest marker is the Act of 6 July 2017, art. 142, in force on 3 August 2017. Of art. 1495 only the unmarked first paragraph is relied on; its second paragraph changed from 9 June 2018."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e111bca8-51d5-480d-8487-3f92342bf663

- inputSha256: `25e7017cc44d740ceee11b4254b8e4c3bbea90587950c75e7df2cdca0a36f983`
- dependencyDigests: `{}`
- passages: judicial-code-part-4-civil-procedure-1967/p-585fdd5438c74dcc9be491ad (context), judicial-code-part-4-civil-procedure-1967/p-bfa2eb848fbf54e4845afb8e (cited), judicial-code-part-4-civil-procedure-1967/p-eed58f508e168f256ecbd6a4 (cited), judicial-code-part-4-civil-procedure-1967/p-5005dfeeb5f4cd44d3bc4ee4 (context), judicial-code-part-4-civil-procedure-1967/p-45b6c12433337e253a4fcac9 (context), judicial-code-part-4-civil-procedure-1967/p-363c58b2dc0f89c0a3680ed0 (cited), judicial-code-part-4-civil-procedure-1967/p-9bdf0c6d16cd567e317defe4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e111bca8-51d5-480d-8487-3f92342bf663","kind":"deadline","title":"Judicial Code arts. 1035 and 1036: an interim claim (kort geding) is heard by the president of the court or the judge replacing the president; the summons period is at least two days, and in urgent cases the president may allow a summons at a set hour, even on holidays and from day to day or hour to hour","jurisdiction":"BE","regulatoryIds":["REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-bfa2eb848fbf54e4845afb8e","quote":"Op de dag en het uur bepaald in het reglement van de rechtbank, wordt de vordering in kort geding gebracht op de zitting, gehouden door de voorzitter van de rechtbank of door de rechter die hem vervangt."},{"id":"e2","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-bfa2eb848fbf54e4845afb8e","quote":"De termijn van dagvaarding bedraagt ten minste twee dagen."},{"id":"e3","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-eed58f508e168f256ecbd6a4","quote":"In spoedeisende gevallen kan de voorzitter evenwel bij een beschikking verlof geven om ter zitting of te zijnen huize te dagvaarden op het bepaalde uur, zelfs op feestdagen en van dag tot dag of van uur tot uur."},{"id":"e4","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-bfa2eb848fbf54e4845afb8e","quote":"Heeft de verweerder geen woon- of verblijfplaats of geen gekozen woonplaats in België, dan wordt de termijn verlengd overeenkomstig artikel 55."},{"id":"e5","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-363c58b2dc0f89c0a3680ed0","quote":"Inwerkingtreding : 1 november 1970"}],"actor":{"text":"A claimant bringing an interim claim, the defendant summoned, and the president of the court.","evidenceIds":["e1","e3"]},"action":{"text":"Bring the interim claim before the president at the hearing set by the court's rules, with a summons period of at least two days unless the president allows a shorter one in an urgent case.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The shorter summons needs a permission (beschikking) of the president and an urgent case.","evidenceIds":["e3"]}],"exceptions":[{"text":"Where the defendant has no domicile, residence or elected domicile in Belgium, the period is extended under art. 55.","evidenceIds":["e4"]}],"quantities":[{"text":"Minimum summons period: two days.","evidenceIds":["e2"]}],"limitations":["Source: Judicial Code Part IV, Justel consolidated text (Dutch), copy saved on 5 December 2026 (`judicial-code-part-4-civil-procedure-1967`); the copy's latest amendment annotations take effect on 1 September 2026. Amendments published after the copy was taken were not checked.","The extension under art. 55 is quoted from the saved copy. Art. 55 (Judicial Code Part I) is not saved, so the length of the extension is not stated here.","How the two days are counted (art. 52 et seq., Part I) is not saved; Flie must not compute a hearing or summons date from this proposition (scenario DSP-S10).","For Flie: context only. It explains why an interim order can arrive within days of a neighbour's complaint, which supports prompt escalation in triage; no date is calculated.","LR5 improvement 2026-12-10: the art. 55 extension is now quoted (e4) and the limitation on the quotation corrected (reviews run-dsp-opus-58bf-a f1, run-dsp-opus-58bf-b f1).","Research proposition authored on 10 December 2026 by an Opus session of the DSP workstream, not reviewed and not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from judicial-code-part-4-civil-procedure-1967 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1970-11-01","evidenceIds":["e5"],"note":"Judicial Code, arts. 1035 and 1036 carry no amendment marker; the header of the archived part gives entry into force on 1 November 1970."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f77f992a-00de-4954-9c34-d1fced6402c0

- inputSha256: `03c8c20ccefde4dd538ffdb4dc3a56f713251c3a1bfd777c97b557348c3d10ce`
- dependencyDigests: `{}`
- passages: judicial-code-part-4-civil-procedure-1967/p-84038bcf1f0316606954abf6 (context), judicial-code-part-4-civil-procedure-1967/p-072bd34ae6a6f344e5782bc2 (cited), judicial-code-part-4-civil-procedure-1967/p-fbcaab14f5e4102dae60f90c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f77f992a-00de-4954-9c34-d1fced6402c0","kind":"reference","title":"Judicial Code art. 962: a judge may order experts to make findings or give technical advice, also where a dispute really and immediately threatens to arise; the judge may appoint the experts the parties agree on and departs from their choice only by a reasoned decision; the experts advise only on the mission set in the judgment unless the parties agree otherwise; the judge need not follow the advice where it conflicts with the judge's conviction","jurisdiction":"BE","regulatoryIds":["REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-072bd34ae6a6f344e5782bc2","quote":"Art. 962.De rechter kan, ter oplossing van een voor hem gebracht geschil of ingeval een geschil werkelijk en dadelijk dreigt te ontstaan, deskundigen gelasten vaststellingen te doen of een technisch advies te geven."},{"id":"e2","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-072bd34ae6a6f344e5782bc2","quote":"De rechter kan daarbij de deskundigen aanwijzen waarover partijen het eens zijn. Hij kan van de keuze van de partijen slechts afwijken bij een met redenen omklede beslissing."},{"id":"e3","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-072bd34ae6a6f344e5782bc2","quote":"Behoudens overeenstemming tussen de partijen, geven de deskundigen alleen advies over de in het vonnis bepaalde opdracht."},{"id":"e4","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-072bd34ae6a6f344e5782bc2","quote":"(Hij is niet verplicht het advies van de deskundigen te volgen, indien het strijdig is met zijn overtuiging.)"},{"id":"e5","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-072bd34ae6a6f344e5782bc2","quote":"(1)<W 2009-12-30/14, art. 20, 106; Inwerkingtreding : 25-01-2010>"}],"actor":{"text":"The judge, the parties to a dispute or threatened dispute, and court-appointed experts.","evidenceIds":["e1","e2"]},"action":{"text":"The judge may order a judicial expertise limited to findings or technical advice; the judge need not follow the expert's advice where it conflicts with the judge's conviction.","evidenceIds":["e1","e4"]},"conditions":[{"text":"A dispute is before the judge, or a dispute really and immediately threatens to arise.","evidenceIds":["e1"]},{"text":"Departing from the experts the parties agreed on requires a reasoned decision.","evidenceIds":["e2"]}],"exceptions":[{"text":"By agreement of the parties the experts may advise beyond the mission set in the judgment.","evidenceIds":["e3"]}],"limitations":["Source: Judicial Code Part IV, Justel consolidated text (Dutch), copy saved on 5 December 2026 (`judicial-code-part-4-civil-procedure-1967`); the copy's latest amendment annotations take effect on 1 September 2026. Amendments published after the copy was taken were not checked.","Only art. 962 was read. The procedure of the expertise (arts. 963 to 991bis: recusation, installation meeting, timetable, costs and provisions, final report) is in the same saved copy and remains to be researched in DSP-L02's next batch.","Whether an expert's findings on construction defects bind parties outside the proceedings is not addressed. No case law was read. How courts apply this article to construction disputes (for example neighbour nuisance or a stop of works) is a jurisprudence question for DSP-L11 and is not answered here.","For Flie (proposed DSP-P2, not built): the evidence export should let a company hand its own site records to an expert without altering the originals; Flie does not act as or replace an expert.","LR5 improvement 2026-12-10: \"not bound by the advice\" narrowed to the article's wording (review run-dsp-opus-58bf-b f1, INFO).","Research proposition authored on 10 December 2026 by an Opus session of the DSP workstream, not reviewed and not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-25","evidenceIds":["e5"],"note":"Judicial Code, art. 962: latest marker is the Act of 30 December 2009, art. 20, in force on 25 January 2010. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-25478b45-b3e3-40ce-863f-ba4dc70600d4

- inputSha256: `70f9dcbf766bf7dbdbfdace847e7f00dc141a9dd11c1b0c64b0ee6efe097e200`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-fd35d0e7eedc01aa60075ad3 (context), judicial-code-part-5-seizure-1967/p-0750e28bedc8f7845fbf4c77 (cited), judicial-code-part-5-seizure-1967/p-a45b286686901b8780d87c5a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25478b45-b3e3-40ce-863f-ba4dc70600d4","kind":"financial","title":"Judicial Code art. 1398: provisional enforcement of a judgment is carried out solely at the risk of the party that instructs it, and without security unless the judge ordered it, without prejudice to the rules on consignment","jurisdiction":"BE","regulatoryIds":["REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-0750e28bedc8f7845fbf4c77","quote":"De voorlopige tenuitvoerlegging van het vonnis geschiedt alleen op risico van de partij die daartoe last geeft."},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-0750e28bedc8f7845fbf4c77","quote":"Zij geschiedt zonder borgstelling indien de rechter deze niet heeft bevolen en onverminderd de regels inzake kantonnement."},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-0750e28bedc8f7845fbf4c77","quote":"(1)<W 2015-10-19/01, art. 42, 091; Inwerkingtreding : 01-11-2015. Overgangsbepalingen : art. 50, L2>"}],"actor":{"text":"A party that enforces a judgment before it is final.","evidenceIds":["e1"]},"action":{"text":"A party enforcing a judgment provisionally bears the risk of that enforcement if the judgment is later reversed.","evidenceIds":["e1"]},"conditions":[{"text":"Security is required only if the judge ordered it; the rules on consignment (kantonnement, arts. 1403 to 1407bis) remain applicable.","evidenceIds":["e2"]}],"limitations":["Source: Judicial Code Part V, Justel consolidated text (Dutch), copy saved on 5 December 2026 (`judicial-code-part-5-seizure-1967`). Amendments published after the copy was taken were not checked.","Wording in force since 1 November 2015 (Act of 19 October 2015, art. 42, per the annotation; its transitional provision, art. 50, was not read). The extent of the enforcing party's liability after reversal (restitution, damages) is not stated in the quoted text and was not researched. Related articles in the saved copy, not used as evidence: art. 1400 (security set by the judge), art. 1404 (a debtor under an enforceable decision open to opposition or appeal may consign) and art. 1406 (the judge may exclude consignment).","For Flie (proposed DSP-P4, not built): in the exposure view, amounts recovered by provisional enforcement are shown as possibly repayable until the judgment can no longer be challenged by ordinary appeal, not as settled recoveries.","LR5 improvement 2026-12-10: consignment range corrected to arts. 1403 to 1407bis, 2015 annotation and related articles added (reviews run-dsp-opus-58bf-a f1, f2, run-dsp-opus-58bf-b f1).","Research proposition authored on 10 December 2026 by an Opus session of the DSP workstream, not reviewed and not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-11-01","evidenceIds":["e3"],"note":"Marker on art. 1398 of the Judicial Code (Act of 19 October 2015, art. 42). The transitional rule in art. 50 of that Act is not archived, so older cases may follow another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583

- inputSha256: `1fb3fc56d886d42650466f12db0e92e4b1db1cf892d4f2d590a887754102cecf`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-a129f637d0360debb59a1f17 (context), judicial-code-part-5-seizure-1967/p-fd35d0e7eedc01aa60075ad3 (cited), judicial-code-part-5-seizure-1967/p-0750e28bedc8f7845fbf4c77 (context), judicial-code-part-5-seizure-1967/p-9424ef0a75257137f8a9cea2 (context), judicial-code-part-5-seizure-1967/p-d3f2f576f6a10b407806a76b (cited), judicial-code-part-5-seizure-1967/p-dcc8f9f8288d49ff2b24193f (context), judicial-code-part-5-seizure-1967/p-463b0519daa0b7ca9334cc71 (context), judicial-code-part-5-seizure-1967/p-b1eb0f267d70411c7d882e5d (cited), judicial-code-part-5-seizure-1967/p-1e1c027bb7b3b09ff0d68e6b (context), judicial-code-part-5-seizure-1967/p-3e3c2e05d131dcf582987127 (context), judicial-code-part-5-seizure-1967/p-f794589b30d03c3556a46ae1 (cited), judicial-code-part-5-seizure-1967/p-5c3dadc76bc22c473a16ad51 (context), judicial-code-part-4-civil-procedure-1967/p-35b17bfc1c9be05b33a5379c (context), judicial-code-part-4-civil-procedure-1967/p-b2dc31030d8d320192a31b17 (cited), judicial-code-part-4-civil-procedure-1967/p-93649030add545b31621facf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583","kind":"obligation","title":"Judicial Code art. 1397: unless the law provides otherwise or the judge orders otherwise by a specially reasoned decision, final judgments are provisionally enforceable notwithstanding appeal and without security unless ordered; subject to the same reservations, opposition or appeal by a defaulting party against a default judgment suspends its enforcement; interlocutory judgments, including all provisional measures, are provisionally enforceable by law; as a rule a condemnatory decision is enforced only after service (art. 1495), subject to enforcement on the minute of an interim order in extreme necessity (art. 1041)","jurisdiction":"BE","regulatoryIds":["REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fd35d0e7eedc01aa60075ad3","quote":"Behoudens de uitzonderingen die de wet bepaalt of tenzij de rechter, ambtshalve of op verzoek van een van de partijen, bij met bijzondere redenen omklede beslissing anders beveelt, onverminderd artikel 1414, zijn de eindvonnissen uitvoerbaar bij voorraad, zulks niettegenstaande hoger beroep en zonder zekerheidsstelling indien de rechter deze niet heeft bevolen."},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fd35d0e7eedc01aa60075ad3","quote":"Behoudens de uitzonderingen die de wet bepaalt of tenzij de rechter, ambtshalve of op verzoek van een van de partijen, bij met bijzondere redenen omklede beslissing anders beveelt en onverminderd artikel 1414, schorsen verzet of hoger beroep van de versteklatende partij tegen eindvonnissen die bij verstek zijn gewezen daarvan de tenuitvoerlegging."},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fd35d0e7eedc01aa60075ad3","quote":"Vonnissen alvorens recht te doen, waartoe alle voorlopige maatregelen behoren, zijn van rechtswege uitvoerbaar bij voorraad."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-d3f2f576f6a10b407806a76b","quote":"Geen veroordelende beslissing kan worden ten uitvoer gelegd dan nadat zij aan de partij is betekend."},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-b1eb0f267d70411c7d882e5d","quote":"kunnen de rechters in hoger beroep]1 in geen geval de tenuitvoerlegging van de vonnissen verbieden of doen schorsen, zulks op straffe van nietigheid."},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f794589b30d03c3556a46ae1","quote":"Verzet en hoger beroep schorsen de tenuitvoerlegging:"},{"id":"e7","sourceId":"judicial-code-part-4-civil-procedure-1967","passageId":"p-b2dc31030d8d320192a31b17","quote":"Bij uiterste noodzaak kan de rechter in kort geding of het hof bevel geven tot tenuitvoerlegging van de beschikking of van het arrest (op) de minuut."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fd35d0e7eedc01aa60075ad3","quote":"(1)<W 2017-07-06/24, art. 155, 100; Inwerkingtreding : 03-08-2017>"},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f794589b30d03c3556a46ae1","quote":"(2)<W 2017-07-06/24, art. 157, 100; Inwerkingtreding : 03-08-2017>"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-b1eb0f267d70411c7d882e5d","quote":"(1)<W 2017-07-06/24, art. 158, 100; Inwerkingtreding : 03-08-2017>"}],"actor":{"text":"Parties to civil proceedings, in particular a party considering whether an appeal stops a judgment against it.","evidenceIds":["e1"]},"action":{"text":"As a rule a final judgment can be enforced pending appeal, unless a statutory exception applies or the judge excluded provisional enforcement by a specially reasoned decision; as a rule opposition or appeal by the defaulting party suspends enforcement of a default judgment, subject to the same reservations; judgments before deciding, including provisional measures, are provisionally enforceable by law. As a rule a condemnatory decision is enforced only after service.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The default rule yields to statutory exceptions and to a specially reasoned decision of the judge, and is without prejudice to art. 1414.","evidenceIds":["e1"]},{"text":"As a rule no condemnatory decision can be enforced before it has been served on the party (art. 1495, first paragraph).","evidenceIds":["e4"]}],"exceptions":[{"text":"Opposition or appeal by the defaulting party suspends enforcement of a default judgment, again subject to statutory exceptions and a contrary reasoned decision.","evidenceIds":["e2"]},{"text":"Statutory exceptions include art. 1399, under which opposition and appeal suspend enforcement of certain judgments (status of persons, certain family-court judgments, disciplinary decisions); none of these is a construction dispute.","evidenceIds":["e6"]},{"text":"Appeal judges may in no case prohibit or suspend enforcement of judgments, without prejudice to art. 1066, second paragraph, 6° (not read).","evidenceIds":["e5"]},{"text":"In extreme necessity the interim judge or the court may order enforcement of the interim order on the minute (art. 1041, second paragraph); whether service is then still needed is not stated in the saved text and was not researched.","evidenceIds":["e7"]}],"limitations":["Source: Judicial Code Part V, Justel consolidated text (Dutch), copy saved on 5 December 2026 (`judicial-code-part-5-seizure-1967`). Amendments published after the copy was taken were not checked.","The saved text of art. 1397 carries the annotation of the Act of 6 July 2017 (in force 3 August 2017); neighbouring arts. 1398, 1399 and 1495 carry the annotation of the Act of 19 October 2015 with \"Overgangsbepalingen: art. 50, L2\". Neither Act's transitional provisions are saved or were read, so which wording governs a case brought before those dates is unknown (scenario DSP-S14).","Further rules in the saved Part V that bear on enforcement and were not used as evidence: art. 1401 (provisional enforcement excluded by the first judge can be asked for on appeal), art. 1414 (every judgment allows conservatory attachment, which art. 1397 preserves) and art. 1495, second paragraph (a money judgment still open to the defaulting party's opposition or appeal cannot be enforced until one month after service unless provisional enforcement was ordered). Whether a given judgment is final, interlocutory or by default, and what it says about enforceability, are case facts.","For Flie (proposed DSP-P4 and DSP-P5, not built): recording an appeal never lifts a recorded restriction or stops a recorded penalty exposure; Flie asks the company's lawyer to confirm enforceability and never concludes that work may resume because of an appeal (scenarios DSP-S04, DSP-S10).","LR5 improvement 2026-12-10: action and title no longer say \"only\" and \"always at once\"; statutory exceptions (art. 1399), art. 1402 and the service requirement (art. 1495) added; the unread 2015 transition is no longer described (reviews run-dsp-opus-58bf-a f1, f2, run-dsp-opus-58bf-b f1, f2, f3; f1 MAJOR).","LR5 improvement 2026-12-10 (second round): \"enforcement always requires prior service\" bounded to condemnatory decisions (art. 1495) and the art. 1041 exception quoted (e7) (final review run-dsp-opus-58bf-c f1 MAJOR, run-dsp-opus-58bf-d f1).","Research proposition authored on 10 December 2026 by an Opus session of the DSP workstream, not reviewed and not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-08-03","evidenceIds":["e8","e9","e10"],"note":"Latest marker on the quoted parts: arts. 1397, 1399 and 1402 of the Judicial Code (Act of 6 July 2017, arts. 155, 157 and 158). The 2018 marker in art. 1495 is on its second paragraph, which is not used here. The transitional rules of the amending Acts are not archived, so older cases may follow another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0602dc92-17be-460f-8854-f7408f3052c4

- inputSha256: `261b404cd6fd1710e2abb4a5376ccf4757d0b2ea64b9161681ecb9c191aebf5e`
- dependencyDigests: `{}`
- passages: kb-wib-92-art-2bis-income-2026/p-214f2200e2e73bb90ee6fc4e (cited), income-tax-code-art-21-income-2026/p-655144864a6d9f70e85a09ce (cited), income-tax-code-art-21-income-2026/p-0d0e912fca0b2afb7e0ab019 (cited), income-tax-code-art-21-income-2026/p-1c3c55a95683ce7151b7bf42 (cited), income-tax-code-art-21-income-2027/p-5e88c447d5700526af6964fc (context), income-tax-code-art-21-income-2027/p-456a3c86012e24402803b439 (cited), income-tax-code-art-21-income-2027/p-d86928aab5f24520a3d2cb0c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0602dc92-17be-460f-8854-f7408f3052c4","kind":"deadline","title":"Start-up loans through a crowdfunding platform, yearly document of the borrowing company (royal decree implementing the Income Tax Code 1992 (KB/WIB 92), art. 2bis, FisconetPlus text for income 2026, with Income Tax Code 1992 art. 21, first paragraph, 13°, income 2026 and 2027): a company referred to in art. 21, first paragraph, 13° — a small company registered in the Crossroads Bank for Enterprises for at most 48 months that borrows from a natural person, outside the lender's professional activity, through a crowdfunding platform licensed as crowdfunding service provider, for at least four years at an interest rate payable yearly, refinancing loans excluded, the loans being granted by taxpayers who subscribe to investment instruments issued by the company that materialise the loans, in an offer under the Act of 11 July 2018 and Regulation 2017/1129 — draws up each year before 31 March, from the year after the loan was concluded, a document stating the interest paid in the previous year and confirming whether it met the conditions of art. 21, first paragraph, 13° for the whole previous year (or since the loan date); it hands the document to the lender within the same period and sends a copy electronically to the tax administration (electronic transmission since 1 January 2020); the lender keeps its copy available to the administration","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"De in artikel 21, eerste lid, 13°, van het Wetboek van de inkomstenbelastingen 1992 bedoelde ondernemingen moeten, vanaf het jaar dat volgt op het jaar waarin de beoogde lening werd afgesloten, jaarlijks vóór 31 maart een document opstellen dat:"},{"id":"e2","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"a) het bedrag vermeldt van de gedurende het vorige jaar betaalde interesten;"},{"id":"e3","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"b) bevestigt of de onderneming al dan niet gedurende het volledige voorafgaande jaar of, indien de lening in de loop van het voorafgaande jaar werd afgesloten, gedurende het volledige gedeelte van dit jaar vanaf de datum waarop de lening werd afgesloten, voldeed aan de voorwaarden opgenomen in artikel 21, eerste lid, 13°, van hetzelfde Wetboek."},{"id":"e4","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"Het in het eerste lid bedoelde document moet binnen de in het eerste lid bedoelde termijn worden overhandigd aan de kredietgever."},{"id":"e5","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"Een afschrift van het in het eerste lid bedoelde document moet langs elektronische weg aan de administratie worden bezorgd binnen de in het eerste lid bedoelde termijn."},{"id":"e6","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"De kredietgever moet zijn exemplaar van de bedoelde documenten ter beschikking houden van de administratie."},{"id":"e7","sourceId":"kb-wib-92-art-2bis-income-2026","passageId":"p-214f2200e2e73bb90ee6fc4e","quote":"Art. 2bis, derde lid, is van toepassing vanaf 01.01.2020 (art. 1 en 6, KB 28.06.2019 - B.S. 08.07.2019; Numac: 2019030580)"},{"id":"e8","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-0d0e912fca0b2afb7e0ab019","quote":"13° onverminderd de toepassing van artikel 18, eerste lid, 4°, en tweede lid, interesten met betrekking tot de eerste schijf van 16.270 euro (geïndexeerd bedrag) per jaar en per belastingplichtige van nieuwe buiten de beroepswerkzaamheid van de kredietgever afgesloten leningen die gedurende vier jaar werd uitgeleend door een natuurlijk persoon aan een onderneming met tussenkomst van een erkend crowdfundingplatform teneinde die onderneming in staat te stellen nieuwe economische initiatieven te financieren, mits de volgende voorwaarden worden nageleefd:"},{"id":"e9","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-0d0e912fca0b2afb7e0ab019","quote":"a) de kredietnemer wordt aangemerkt als kleine vennootschap;"},{"id":"e10","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-0d0e912fca0b2afb7e0ab019","quote":"b) de kredietnemer is sinds ten hoogste 48 maanden ingeschreven in de Kruispuntbank van Ondernemingen of in een gelijkaardig register in een andere lidstaat van de europese Economische Ruimte;"},{"id":"e11","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-0d0e912fca0b2afb7e0ab019","quote":"c) de leningen zijn afgesloten op basis van een jaarlijks te betalen interestvoet voor een minimale looptijd van 4 jaar;"},{"id":"e12","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-0d0e912fca0b2afb7e0ab019","quote":"d) de herfinancieringsleningen worden niet in aanmerking genomen voor de toepassing van deze maatregel;"},{"id":"e13","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-0d0e912fca0b2afb7e0ab019","quote":"e) het Belgische crowdfundingplatform of het crowdfundingplatform naar het recht van een andere lidstaat van de europese Economische Ruimte moet als crowdfundingdienstverlener zijn vergund door de Autoriteit voor Financiële Diensten en Markten of door de bevoegde autoriteit van de lidstaat van herkomst"},{"id":"e14","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-1c3c55a95683ce7151b7bf42","quote":"De Koning bepaalt de wijze waarop het bewijs moet worden geleverd dat aan de in het eerste lid, 13°, vermelde voorwaarden wordt voldaan."},{"id":"e15","sourceId":"income-tax-code-art-21-income-2027","passageId":"p-456a3c86012e24402803b439","quote":"a) de kredietnemer wordt aangemerkt als kleine vennootschap;"},{"id":"e16","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-0d0e912fca0b2afb7e0ab019","quote":"f) de leningen worden aan de startende ondernemingen verstrekt door de belastingplichtigen die op beleggingsinstrumenten inschrijven, die deze leningen materialiseren en die door deze ondernemingen worden uitgegeven in het kader van een aanbieding tot verkoop of tot inschrijving conform de wet van 11 juli 2018 op de aanbieding aan het publiek van beleggingsinstrumenten en de toelating van beleggingsinstrumenten tot de verhandeling op een gereglementeerde markt en Verordening 2017/1129"},{"id":"e17","sourceId":"income-tax-code-art-21-income-2026","passageId":"p-655144864a6d9f70e85a09ce","quote":"[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027"}],"actor":{"text":"A company referred to in art. 21, first paragraph, 13° of the Income Tax Code 1992: a borrower that has taken a qualifying loan from a natural person through a recognised crowdfunding platform.","evidenceIds":["e1","e8"]},"action":{"text":"Each year draws up a document stating the interest paid in the previous year and confirming whether it met the conditions of art. 21, first paragraph, 13° during the whole previous year or, for a loan concluded during that year, since the loan date; hands it to the lender and sends a copy electronically to the administration. The lender keeps its copy available to the administration.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The loan is a new loan concluded outside the lender's professional activity, lent for four years by a natural person to a company through a recognised crowdfunding platform to finance new economic initiatives.","evidenceIds":["e8"]},{"text":"The borrower counts as a small company and has been registered in the Crossroads Bank for Enterprises (or a similar register in another EEA state) for at most 48 months.","evidenceIds":["e9","e10","e15"]},{"text":"The loan carries an interest rate payable yearly for a minimum term of four years; refinancing loans do not count.","evidenceIds":["e11","e12"]},{"text":"The crowdfunding platform is licensed as crowdfunding service provider by the FSMA or the competent authority of its home member state.","evidenceIds":["e13"]},{"text":"The loans are granted to the start-up companies by taxpayers who subscribe to investment instruments that materialise these loans and that the companies issue in an offer for sale or subscription under the Act of 11 July 2018 on public offers of investment instruments and Regulation (EU) 2017/1129 (point f)).","evidenceIds":["e16"]},{"text":"Art. 21 lets the King set how proof that the conditions of 13° are met is given; art. 2bis is the provision that does so.","evidenceIds":["e14","e1"]}],"timing":[{"text":"From the year after the year in which the loan was concluded, each year before 31 March; the document is handed to the lender and the copy sent to the administration within the same period.","evidenceIds":["e1","e4","e5"]},{"text":"The third paragraph (electronic transmission of the copy) applies from 1 January 2020 (royal decree of 28 June 2019).","evidenceIds":["e7","e5"]}],"quantities":[{"text":"The exemption covers interest on the first slice of 16,270 euro (indexed amount, income 2026) per year and per taxpayer.","evidenceIds":["e8"]}],"limitations":["Quoted from FisconetPlus: KB/WIB 92 art. 2bis as shown for income 2026 (source kb-wib-92-art-2bis-income-2026; the page for income 2027 was byte-identical and is not kept) and Income Tax Code 1992 art. 21 for income 2026 (source income-tax-code-art-21-income-2026); the page for income 2027 (source income-tax-code-art-21-income-2027) has the same text of 13°, and e15 quotes it for the small-company condition. FisconetPlus pages carry no version dates, so the check reports this proposition as UNDATED. The 2027 page heads its amounts '[Geïndexeerde bedragen - Inkomsten 2026]'; the indexed 16,270 euro is therefore the amount for income 2026, and the amount for income 2027 was not verified.","Successor of lk-d6bb4248-2bd6-44f1-b0e4-9a0c3e41e452, which quotes art. 2bis as inserted by the royal decree of 28 April 2017. What changed: the copy for the administration must now be sent electronically ('langs elektronische weg'), from 1 January 2020 by the royal decree of 28 June 2019; the rest of art. 2bis reads the same. The conditions of art. 21, first paragraph, 13° quoted here are the current ones; their 2017 wording is not saved, so whether the crowdfunding-platform condition already applied in 2017 is not settled.","The tax exemption belongs to the lender (a natural person); the borrowing company's only duty quoted here is the yearly document. What 'kleine vennootschap' means (Code of Companies and Associations) was not read; point f) of art. 21, first paragraph, 13° is quoted (e16), but the Act of 11 July 2018 and Regulation (EU) 2017/1129 it refers to are not archived and were not read. The electronic channel to use and the document's form are not in the sources.","For a construction company this matters only if it is a young small company financed through crowdfunding loans; Flie could at most hold a yearly office reminder before 31 March as the company's own task, never file anything. The register entry on invoicing, tax and payment fits only loosely.","LR5 improvement 2026-12-11: added condition f) of Income Tax Code art. 21, first paragraph, 13° (e16, from the cited passage p-0d0e912fca0b2afb7e0ab019; the income-2027 page has the same wording) to the conditions and title, and corrected the limitation that said point f) was not read.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e17"],"note":"Start of the income year 2026, for which the archived text of art. 21 of the Income Tax Code 1992 and the amount of EUR 16,270 are given; this is read from the heading, not from a commencement article. The reporting duty is older (electronic copy since 1 January 2020). The archived text for income 2027 shows the same amount."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-11f7fa4a-050f-4528-a949-15d338adf9cb

- inputSha256: `e7311d0aab95ae4dfdde4aae03905385312df98d448e3ec3f4910ff0a6e298e0`
- dependencyDigests: `{}`
- passages: late-payment-act-2002/p-20547e0ba458190aac595e03 (cited), late-payment-act-2002/p-e42fd119ecf9fb9f4d062793 (cited), late-payment-act-2002/p-788bcc64bb20e674dace1e58 (context), late-payment-act-2002/p-3fdf329e8d0269e8a3b7b0b2 (context), late-payment-act-2002/p-1912915b20b445aedaa71c88 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-11f7fa4a-050f-4528-a949-15d338adf9cb","kind":"reference","title":"Late Payment Act 2002, art. 10: an action to stop grossly unfair payment clauses or practices is brought and handled as in summary proceedings, by adversarial petition signed by a lawyer; the judgment is provisionally enforceable and the clerk sends each decision within eight days to the professional bodies and competent ministers","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"late-payment-act-2002","passageId":"p-e42fd119ecf9fb9f4d062793","quote":"De vordering tot staking wordt ingesteld en behandeld zoals in kortgeding."},{"id":"e2","sourceId":"late-payment-act-2002","passageId":"p-e42fd119ecf9fb9f4d062793","quote":"Ze kan worden ingesteld bij verzoekschrift op tegenspraak overeenkomstig de artikelen 1034ter tot 1034sexies van het Gerechtelijk Wetboek. Ze wordt door een advocaat ondertekend."},{"id":"e3","sourceId":"late-payment-act-2002","passageId":"p-e42fd119ecf9fb9f4d062793","quote":"Het vonnis is uitvoerbaar bij voorraad, niettegenstaande elk rechtsmiddel, en zonder borgtocht."},{"id":"e4","sourceId":"late-payment-act-2002","passageId":"p-e42fd119ecf9fb9f4d062793","quote":"Elke beslissing wordt binnen acht dagen en door toedoen van de griffier van het bevoegde rechtscollege meegedeeld aan de bevoegde beroepsoverheden en aan de bevoegde ministers."},{"id":"e5","sourceId":"late-payment-act-2002","passageId":"p-1912915b20b445aedaa71c88","quote":"stelt het bestaan vast en beveelt de staking van het gebruik van contractuele bedingen [1 of praktijken]1 die een kennelijke onbillijkheid behelzen in de zin van artikel 7."},{"id":"e6","sourceId":"late-payment-act-2002","passageId":"p-20547e0ba458190aac595e03","quote":"de beroepsregulerende overheid of een beroepsvereniging of een interprofessionele vereniging met rechtspersoonlijkheid."},{"id":"e7","sourceId":"late-payment-act-2002","passageId":"p-20547e0ba458190aac595e03","quote":"de belanghebbenden;"},{"id":"e8","sourceId":"late-payment-act-2002","passageId":"p-20547e0ba458190aac595e03","quote":"de minister of ministers die voor de betrokken aangelegenheid bevoegd zijn;"},{"id":"e9","sourceId":"late-payment-act-2002","passageId":"p-1912915b20b445aedaa71c88","quote":"(1)<W 2013-11-22/12, art. 10, 004; Inwerkingtreding : 16-03-2013>"}],"actor":{"text":"Interested parties, competent ministers or professional bodies and associations bringing an action to stop the use of grossly unfair payment clauses or practices (arts. 8-9).","evidenceIds":["e5","e6","e7","e8"]},"action":{"text":"Bring the action as in summary proceedings, possibly by adversarial petition signed by a lawyer; the judgment is enforceable notwithstanding appeal and without security.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The court clerk communicates each decision within eight days to the competent professional authorities and ministers.","evidenceIds":["e4"]}],"limitations":["Research package rq-fe31747271d1c4bf5e489803b38244fc.","Source: Act of 2 August 2002 on combating late payment in commercial transactions (late-payment-act-2002), Justel consolidated Dutch text with updates to 1 June 2022. The passages have no version ID; amendments after that date and force on 8 December 2026 were not verified against the Belgian Official Gazette.","The extracted text replaces the degree sign and some accented letters with a replacement character; quotes are cut to avoid them.","Arts. 8-9 (court competence and who may act) were read as context. Court procedure is outside Flie's scope; recorded for completeness only.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-03-16","evidenceIds":["e9"],"note":"The quoted wording of the Act of 2 August 2002 on late payment in commercial transactions, including the words on practices, has effect from 16 March 2013 (Act of 22 November 2013, art. 10). The amending Act was published only on 10 December 2013 but has effect from that earlier date. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (context by lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe)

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

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe)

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

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (cited by lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe, lk-b43b6694-3a1c-41dc-802e-7b80192a3d37, lk-f4485451-7633-4a6a-ab4f-86aea44916d0)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-c780b2026f51ef4f22db87f0 (cited by lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe, lk-b43b6694-3a1c-41dc-802e-7b80192a3d37, lk-f4485451-7633-4a6a-ab4f-86aea44916d0)

```text
Artikel 27. Plaatsbeschrijving
Het nutsbedrijf / de opdrachtgever of zijn aangestelde kan op eigen kosten een plaatsbeschrijving
opstellen. De contactpersoon van de Stad Gent, of een door hem aangeduide vervanger, kan aan de
plaatsbeschrijving deelnemen. Het nutsbedrijf of haar aangestelde kan de Stad Gent uitnodigen voor
de plaatsbeschrijving. Als ze de Stad Gent uitnodigt, dan stuurt ze hiervoor een uitnodiging minstens
1 week op voorhand.
Reglement over infrastructuur- en nutswerken in Gent - pag 28 van 56
Als een plaatsbeschrijving wordt gemaakt, dan moet deze ten laatste voor aanvang van de werken
plaatsvinden.
Voor plaatsbeschrijvingen waarbij de Stad Gent is uitgenodigd wordt de plaatsbeschrijving en de
bijlagen uiterlijk voor de aanvang van de werken aan de contactpersoon van de Stad Gent
overhandigd.
De plaatsbeschrijving bestaat uit een proces-verbaal, voorzien van de nodige foto's (met
datumafdruk) of video (op datum), de naam van de opdrachtgever en het dossiernummer. Het
beeldmateriaal geeft een duidelijk referentiepunt.
De plaatsbeschrijving is tegensprekelijk als de partijen de kans kregen om hun opmerkingen door te
geven wanneer deze plaatsbeschrijving opgesteld wordt en als alle partijen de plaatsbeschrijving ook
tekenen.
Als de werken aanvangen zonder dat er voorafgaandelijk een tegensprekelijke plaatsbeschrijving
wordt opgesteld of zonder dat er duidelijk beeldmateriaal met datum is dat door alle partners
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe, lk-58dd5299-9084-49d6-baf4-a9c6faec4a85, lk-6929ff17-cd80-43ce-8598-e7a619a08e91, lk-6c9d65b0-0f6d-40f0-b1a0-289ccab06364, lk-95425184-4d2b-400d-8c96-aac83b372335, lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf, lk-b43b6694-3a1c-41dc-802e-7b80192a3d37, lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3, lk-f4485451-7633-4a6a-ab4f-86aea44916d0)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe, lk-58dd5299-9084-49d6-baf4-a9c6faec4a85, lk-6929ff17-cd80-43ce-8598-e7a619a08e91, lk-6c9d65b0-0f6d-40f0-b1a0-289ccab06364, lk-95425184-4d2b-400d-8c96-aac83b372335, lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf, lk-b43b6694-3a1c-41dc-802e-7b80192a3d37, lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3, lk-f4485451-7633-4a6a-ab4f-86aea44916d0)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-42f42834-9bef-4f37-bbb7-3eda2ac216fe, lk-58dd5299-9084-49d6-baf4-a9c6faec4a85, lk-6929ff17-cd80-43ce-8598-e7a619a08e91, lk-6c9d65b0-0f6d-40f0-b1a0-289ccab06364, lk-95425184-4d2b-400d-8c96-aac83b372335, lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf, lk-b43b6694-3a1c-41dc-802e-7b80192a3d37, lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3, lk-f4485451-7633-4a6a-ab4f-86aea44916d0)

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

### ghent-infrastructure-works-regulation-2021 p-953dbb5d48b889ab0c5b270a (context by lk-58dd5299-9084-49d6-baf4-a9c6faec4a85)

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

### ghent-infrastructure-works-regulation-2021 p-6de29d516c5dff88767ae988 (cited by lk-58dd5299-9084-49d6-baf4-a9c6faec4a85, lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf)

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

### ghent-infrastructure-works-regulation-2021 p-473262deed4be2bba04bb28b (cited by lk-58dd5299-9084-49d6-baf4-a9c6faec4a85, lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf)

```text
Artikel 42. Eindcontrole
Het nutsbedrijf / de opdrachtgever geeft het einde van de werken (met uitzondering van categorie 3
werken) onmiddellijk in GIPOD.
Voor de voorlopige oplevering voert het nutsbedrijf / de opdrachtgever een eindcontrole uit op de
uitgevoerde werken. De eindcontrole wordt verricht ten laatste op de eerstvolgende werkdag na het
beëindigen van de werken. Bij deze controle is aanwezig: de toezichter van het nutsbedrijf / de
opdrachtgever en de aannemer.
Bij deze eindcontrole, volgens de bepalingen van het SB 250, wordt visueel de herstelling van het
openbaar domein gecontroleerd. Tevens wordt nazicht gedaan op ontbrekend straatmeubilair,
signalisatie en alle andere elementen op het openbaar domein. Voor de voorlopige oplevering wordt
in voorkomend geval het ontbrekende door het (nuts)bedrijf/ de opdrachtgever op zijn kosten
vernieuwd met nieuwe elementen die identiek zijn aan de oorspronkelijke, tenzij anders bepaald na
overleg met de contactpersoon van de Stad Gent. Ook andere gebreken worden zoveel als mogelijk
opgelost nog voor de voorlopige oplevering.
```

### ghent-infrastructure-works-regulation-2021 p-548792ca6996d5c6362bd068 (context by lk-6929ff17-cd80-43ce-8598-e7a619a08e91, lk-6c9d65b0-0f6d-40f0-b1a0-289ccab06364)

```text
Artikel 36. Overkoppelingen bij een werk van categorie 1 en 2
Overkoppelingen worden bij werken van categorie 1 en 2 als onderdeel van het sleufwerk
gecoördineerd en zoveel als mogelijk simultaan uitgevoerd. Dit geldt voor wegenwerken en louter
nutswerken.
```

### ghent-infrastructure-works-regulation-2021 p-75986075d44efe85382a5c99 (cited by lk-6929ff17-cd80-43ce-8598-e7a619a08e91, lk-6c9d65b0-0f6d-40f0-b1a0-289ccab06364)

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

### ghent-infrastructure-works-regulation-2021 p-cce4afbed54507ca931e0766 (cited by lk-6929ff17-cd80-43ce-8598-e7a619a08e91, lk-6c9d65b0-0f6d-40f0-b1a0-289ccab06364)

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

### ghent-infrastructure-works-regulation-2021 p-9de581a0ae088f528ecc8275 (context by lk-6929ff17-cd80-43ce-8598-e7a619a08e91)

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

### ghent-infrastructure-works-regulation-2021 p-3e61319e3e1fd3cf2be8774a (context by lk-95425184-4d2b-400d-8c96-aac83b372335, lk-9d302ff5-cd6b-4cbb-91a9-64dc2a0e6bbf)

```text
Artikel 43. Voorlopige oplevering
Voor werken van categorie 1 en 2 en specifieke werken nodigt de opdrachtgever de Stad Gent uit op
de voorlopige oplevering op het moment dat de werken in staat van oplevering zijn (geen zichtbare
gebreken meer na de laatste overkoppelingen) Als de Stad Gent aanwezig wil zijn, dan beslist de Stad
Gent in overleg wanneer de voorlopige oplevering plaats vindt.
Reglement over infrastructuur- en nutswerken in Gent - pag 40 van 56
De voorlopige oplevering wordt in een proces-verbaal opgesteld. Ze kan pas worden toegestaan als
er een ondertekend akkoord (al dan niet met opmerkingen en afspraken rond de termijnen van
uitvoering) is tussen de Stad Gent en de opdrachtgever. Als de Stad Gent niet binnen de 2 weken
gereageerd heeft op de uitnodiging voor de voorlopige oplevering, dan geldt dit als stilzwijgend
akkoord.
Als de voorlopige oplevering wordt geweigerd of slechts gedeeltelijk wordt toegekend of
opmerkingen bevat, dan stelt de opdrachtgever zijn aannemer hiervan in kennis via het proces-
verbaal, met vermelding van de nog uit te voeren werken, hoe gering ook, evenals van de planning
voor het uitvoeren van de werken. Het (nuts)bedrijf/ de opdrachtgever moet de mankementen en
opmerkingen herstellen of oplossen binnen een termijn vastgelegd in overleg met de Stad Gent.
Zoniet kan de Stad Gent maatregelen van ambtswege nemen en de kosten (inclusief administratieve
en personeelskosten) verhalen op het nutsbedrijf / de opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-e7ee5e766185cffe91d25eb0 (cited by lk-95425184-4d2b-400d-8c96-aac83b372335)

```text
Artikel 44. Waarborgperiode
Interpretatieve nota Stad Gent
Dit artikel is niet van toepassing op werken waarbij de Stad Gent (mede)opdrachtgever is.
Vanaf het ogenblik van de voorlopige oplevering, begint bij de voorlopige herstelling de
waarborgperiode van vier maanden en bij een definitieve herstelling de waarborgperiode van twee
jaar te lopen.
Binnen deze periodes is het nutsbedrijf / de opdrachtgever verantwoordelijk voor het herstel van alle
gebreken die zouden ontstaan ten gevolge van de werken. Voor gebreken aan het uitgevoerde werk,
herstelt het nutsbedrijf / de opdrachtgever zo snel mogelijk.
De opdrachtgevers garanderen dat ze voor verborgen gebreken de wetgeving rond 10-jarige
aansprakelijkheid zullen doen gelden.
```

### ghent-infrastructure-works-regulation-2021 p-1e110d704d3e559aaf3d3c72 (context by lk-95425184-4d2b-400d-8c96-aac83b372335)

```text
Artikel 45. Definitieve oplevering
Ten laatste 2 maand voor de waarborgperiode verstrijkt, meldt de opdrachtgever dit aan de Stad
Gent. De melding door de opdrachtgever geldt zodra dit geautomatiseerd kan worden, (bij voorkeur
in GIPOD).
Als de Stad Gent ten laatste 1 maand voor het verstrijken van de waarborgperiode geen opmerkingen
heeft gesignaleerd, dan mag de opdrachtgever overgaan tot de definitieve oplevering.
Afdeling 6. Klachtenbehandeling
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (cited by lk-b43b6694-3a1c-41dc-802e-7b80192a3d37, lk-f4485451-7633-4a6a-ab4f-86aea44916d0)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-89bbb28ec197e9f88cdaf21e (context by lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3)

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

### ghent-infrastructure-works-regulation-2021 p-2d969d5facbffdab07e45ea5 (cited by lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3)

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

### ghent-infrastructure-works-regulation-2021 p-28cec38bca482112ca74ff2b (cited by lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3)

```text
art. 21-22.
Bij het niet naleven van de afspraken inzake toegankelijkheid/minder hinder kan de Stad Gent de
opdrachtgever aanmanen om de afspraken alsnog in orde te brengen binnen een vooropgestelde
termijn. Als dit niet binnen de vooropgestelde termijn is uitgevoerd, dan kan de Stad Gent de
maatregelen ambtshalve uitvoeren en de kosten (inclusief administratieve en personeelskosten)
verhalen op de opdrachtgever. De Stad Gent kan er ook voor kiezen om de werken stil te leggen tot
de noodzakelijke maatregelen getroffen zijn door de opdrachtgever.
De opdrachtgever voorziet geldstraffen in haar contract met de aannemer voor overtredingen tegen
de afspraken inzake toegankelijkheid/minder hinder. De opdrachtgever engageert zich om deze
geldstraffen toe te passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de
opdrachtgever aantonen dat de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-7e1a362b8fecd53ff19d749e (context by lk-d2bd44e8-8330-43c5-ad73-cf70c7dc41d3)

```text
Artikel 35. Aanzienlijke wijzigingen tijdens de uitvoering van werken
Voor werken van categorie 1 en 2 en specifieke werken:
Reglement over infrastructuur- en nutswerken in Gent - pag 34 van 56
Aanzienlijke wijzigingen kunnen alleen worden uitgevoerd mits akkoord van de Stad Gent. De
contactpersoon van de Stad Gent beslist of hij hiervoor akkoord kan geven of eerst nog moet
terugkoppelen met andere organen/diensten binnen de Stad Gent. De contactpersoon van de Stad
Gent kan er in bepaalde gevallen ook op wijzen dat een procedure (bijvoorbeeld nieuwe vraag* voor
een werk, aanvraag signalisatie, …) opnieuw gestart moet worden.
Als de wijzigingen een invloed hebben op de verkeersveiligheid van eender welke weggebruiker, dan
brengt het (nuts)bedrijf / de opdrachtgever de Stad Gent hiervan direct op de hoogte. In onderling
overleg worden dan de gepaste maatregelen op verkeerstechnisch gebied vastgelegd.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (context by lk-f4485451-7633-4a6a-ab4f-86aea44916d0)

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

### income-tax-code-art-315 p-19bf9d7c02e4b179891ff14a (context by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Art. 315, derde lid, is van toepassing vanaf het aanslagjaar 2023 (art. 91 en 96, W 18.12.2025 - B.S. 30.12.2025; Numac: 2025009647)
```

### income-tax-code-art-315 p-26c00c43a1bc8fb588f07987 (cited by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Art. 315, derde lid, is van toepassing vanaf het aanslagjaar 2023 (art. 92 en 102, 1ste lid, W 20.11.2022 - B.S. 30.11.2022; Numac: 2022034191; erratum B.S. 05.12.2022)
[De voorgaande aanslagjaren blijven onderworpen aan de bepalingen die van toepassing waren voor de inwerkingtreding van de huidige wet (art. 102, 2de lid, W 20.11.2022 - B.S. 30.11.2022; Numac: 2022034191; erratum B.S. 05.12.2022)]
Eenieder die onderhevig is aan de personenbelasting, de vennootschapsbelasting, de rechtspersonenbelasting of de belasting van niet-inwoners is verplicht de administratie, op haar verzoek, zonder verplaatsing, met het oog op het nazien ervan, alle boeken en bescheiden voor te leggen die noodzakelijk zijn om het bedrag van zijn belastbare inkomsten te bepalen.
De verplichting tot voorlegging:
1° omvat, voor rijksinwoners, de boeken en bescheiden betreffende de in artikel 307, § 1/1, eerste lid, vermelde rekeningen, levensverzekeringsovereenkomsten en juridische constructies;
2° strekt zich uit, voor vennootschappen, tot de registers van de aandelen en obligaties op naam, alsmede tot de presentielijsten van de algemene vergaderingen.
3° omvat, voor rechtspersonen, de boeken en bescheiden betreffende de in artikel 307, § 1/3, vermelde juridische constructies.
4° omvat, voor de in artikel 307, § 1/1, d), vermelde belastingplichtigen, de boeken en bescheiden betreffende de in artikel 21, eerste lid, 13°, vermelde leningen.
Behoudens wanneer zij door het gerecht in beslag genomen zijn, of behoudens afwijking toegestaan door de administratie, moeten de boeken en bescheiden aan de hand waarvan het bedrag van de belastbare inkomsten kan worden vastgesteld, ter beschikking van de administratie worden bewaard in het kantoor, agentschap, bijhuis of elk ander beroeps- of privélokaal van de belastingplichtige waar die boeken en bescheiden werden gehouden, opgesteld of toegezonden, tot het verstrijken van het zevende jaar of boekjaar volgend op het belastbaar tijdperk.
```

### act-2025-12-18-various-tax p-b52183f04a3a0616d88a5858 (context by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Artikel 83 is van toepassing vanaf 1 januari 2026.
De artikelen 88 en 89 treden in werking op 1 januari 2031.
De artikelen 66, 77, 78, d), en 80 tot 82 zijn van toepassing vanaf aanslagjaar 2031.
HOOFDSTUK 2. - Procedure
Afdeling 1. - Wijzigingen aangebracht aan de aanslagtermijnen en de onderzoektermijnen van het Wetboek van de inkomstenbelastingen 1992
```

### act-2025-12-18-various-tax p-ace9fbd6fb1370ed05f08a11 (cited by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Art. 91. In artikel 315, derde lid, van het Wetboek van de inkomstenbelastingen 1992, laatstelijk gewijzigd bij de wet van 20 november 2022, wordt het woord "tiende" vervangen door het woord "zevende".
```

### act-2025-12-18-various-tax p-995d3ce85fe98cc9702c0964 (context by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Art. 92. In artikel 315bis, vijfde lid, van hetzelfde Wetboek, ingevoegd bij de wet van 6 juli 1994 en laatstelijk gewijzigd bij de wet van 20 november 2022, wordt het woord "tiende" vervangen door het woord "zevende".
```

### act-2025-12-18-various-tax p-0dc9892827ce8b007da8032a (context by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Art. 95. Artikel 354/1 van hetzelfde Wetboek, ingevoegd bij de wet van 20 november 2022, wordt vervangen als volgt:
"Art. 354/1. De aanvullende termijn bedoeld in artikel 354, § 1, tweede lid, kan, wanneer deze uitsluitend voortvloeit uit het feit dat een aangifte complex is, niet worden toegepast, voor het vierde jaar voorzien in dat artikel, op de vestiging van een belasting met betrekking tot de complexe aangifte indien het gaat om:
a) gewestelijke belastingen, heffingen en retributies als bedoeld in artikel 198, § 1, 5° ;
b) geldboeten, verbeurdverklaringen en straffen van alle aard als bedoeld in artikel 53, 6° ;
c) de niet-aftrekbare autokosten als bedoeld in artikel 66, § 1, of artikel 198bis;
d) de niet-aftrekbare receptiekosten en kosten voor relatiegeschenken als bedoeld in artikel 53, 8° of 11° ;
e) de niet-aftrekbare restaurantkosten als bedoeld in artikel 53, 8° bis of 11° ;
f) de kosten voor niet-specifieke beroepskledij als bedoeld in artikel 53, 7° of 11° ;
g) de sociale voordelen, met inbegrip van voordelen voor maaltijdcheques, sport- of cultuurcheques, of ecocheques als bedoeld in artikel 38, § 1.".
```

### act-2025-12-18-various-tax p-e3c3b77cdd030fbcb49e8522 (cited by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Art. 96. Deze afdeling is van toepassing vanaf het aanslagjaar 2023.
Afdeling 2. - Wijzigingen aangebracht aan de verjaringstermijnen voor de vordering tot voldoening van de belasting in het Wetboek van de belasting over de toegevoegde waarde
```

### act-2025-12-18-various-tax p-31a6db3f51ac99d75a45585a (context by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Art. 97. In artikel 60 van het Wetboek van de belasting over de toegevoegde waarde, vervangen bij de wet van 17 december 2012 en laatstelijk gewijzigd bij de wet van 23 november 2023, worden de volgende wijzigingen aangebracht:
1° in paragraaf 3, wordt het woord "tien" vervangen door het woord "zeven";
2° in paragraaf 4, eerste lid, wordt het woord "tien" vervangen door het woord "zeven".
```

### act-2025-12-18-various-tax p-cf7e9a975e0b6aeb9fbe0baf (context by lk-233411d0-29a2-4580-bfad-992a4c85757c)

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
Dossiernummer : 2025121806
Naar boven
Naar boven
```

### act-2025-12-18-various-tax p-4b765a058a4155c7af6b920f (cited by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Titel
2025009647
18 DECEMBER 2025. - Wet houdende diverse bepalingen
Bron: Kanselarij van de Eerste Minister
Publicatie: 30 december 2025
Nummer: 2025009647
bladzijde: 97989
Dossiernummer: 2025-12-18/06
Inwerkingtreding : 9 januari 2026
Erratum :Publicatie van 15 januari 2026, nummer 2026200051, bladzijde 2114, Rechtzetting beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2000012029 2000012173 2000012174 2005021175 2008003294 2012021092 2012003257 2013203870 2016022135 2021033910 2024005174 2024011458 2018031445 1971031602 1981001048 1991003014 1927030201 1978070303 2011022356 2023048600 1994021117 2024202431 2010A09589 1969070305
```

### act-2025-12-18-various-tax p-727d529f916b1d50440cfd3b (context by lk-233411d0-29a2-4580-bfad-992a4c85757c)

```text
Inhoudstafel
TITEL I. - ALGEMENE BEPALING
```

### judicial-code-part-4-civil-procedure-1967 p-f3af61ceb2e9036af203fc84 (context by lk-18d6ecc4-a4b1-46d6-88ed-4e20bac44ab5)

```text
Art. 1385quater.<W 31-01-1984, art. 2> De dwangsom, eenmaal verbeurd, komt ten volle toe aan de partij die de veroordeling heeft verkregen. Deze partij kan de dwangsom ten uitvoer leggen krachtens de titel waarbij zij is vastgesteld.
[1 De dwangsom uitgesproken door de arbeidsgerechten op vraag van het arbeidsauditoraat in uitvoering van artikel 138bis, § 2, eerste lid, wordt met alle rechtsmiddelen geïnd door de administratie der registratie en domeinen.]1
----------
(1)<W 2010-06-06/06, art. 16, 112; Inwerkingtreding : 01-07-2001>
```

### judicial-code-part-4-civil-procedure-1967 p-216a2d55024eb536949cb6d5 (cited by lk-18d6ecc4-a4b1-46d6-88ed-4e20bac44ab5)

```text
Art. 1385quinquies.<W 31-01-1984, art. 2> De rechter die een dwangsom heeft opgelegd, kan op vordering van de veroordeelde de dwangsom opheffen, de looptijd ervan opschorten gedurende de door hem te bepalen termijn of de dwangsom verminderen ingeval van blijvende of tijdelijke, gehele of gedeeltelijke onmogelijkheid voor de veroordeelde om aan de hoofdveroordeling te voldoen.
Voor zover de dwangsom verbeurd was voordat de onmogelijkheid intrad, kan de rechter haar niet opheffen of verminderen.
[1 De partij op wier verzoek reeds een dwangsom werd opgelegd, kan aan de rechter vragen om een bijkomende dwangsom op te leggen of om de opgelegde dwangsom te verhogen wanneer de veroordeelde aanhoudend in gebreke blijft uitvoering te geven aan de hoofdveroordeling.]1
----------
(1)<W 2020-07-31/03, art. 37, 181; Inwerkingtreding : 17-08-2020>
```

### judicial-code-part-4-civil-procedure-1967 p-92455d35ab4fd34475e5cdae (context by lk-18d6ecc4-a4b1-46d6-88ed-4e20bac44ab5)

```text
Art. 1385sexies. <W 31-01-1984, art. 2> De dwangsom kan gedurende het faillissement van de veroordeelde niet worden verbeurd.
Dwangsommen die vóór de faillietverklaring verbeurd zijn, worden in het passief van het faillissement niet toegelaten.
```

### judicial-code-part-4-civil-procedure-1967 p-deb3f66fd3085c148f3391c8 (context by lk-7eced298-a7ee-4563-9c9b-90737e9a874b, lk-8693455c-f216-411c-9362-330f6889ca1c)

```text
Art. 1385.
<Opgeheven bij W 2018-06-18/03, art. 117,7°, 167; Inwerkingtreding : 31-03-2019>
HOOFDSTUK XXIII. _ <W 31-01-1980, art. 2> De dwangsom.
```

### judicial-code-part-4-civil-procedure-1967 p-650382d9c8dcdd892f8e90f0 (cited by lk-7eced298-a7ee-4563-9c9b-90737e9a874b, lk-8693455c-f216-411c-9362-330f6889ca1c)

```text
Art. 1385bis.<W 31-01-1980, art. 2> De rechter kan op vordering van een der partijen de wederpartij veroordelen tot betaling van een geldsom, dwangsom genaamd, voor het geval dat aan de hoofdveroordeling niet wordt voldaan [1 of als de bepalingen betreffende de vertrouwelijkheid van bedrijfsgeheimen, bedoeld in artikel 871bis, niet worden nageleefd]1, onverminderd het recht op schadevergoeding indien daartoe gronden zijn. Een dwangsom kan echter niet worden opgelegd in geval van een veroordeling tot betaling van een geldsom, noch ten aanzien van de vorderingen ter zake van de nakoming van arbeidsovereenkomsten.
De dwangsom kan ook voor het eerst in verzet of in hoger beroep worden gevorderd.
De dwangsom kan niet worden verbeurd vóór de betekening van de uitspraak waarbij zij is vastgesteld.
De rechter kan bepalen dat de veroordeelde pas na verloop van een zekere termijn de dwangsom zal kunnen verbeuren
----------
(1)<W 2018-07-30/18, art. 42, 169; Inwerkingtreding : 24-08-2018>
```

### judicial-code-part-4-civil-procedure-1967 p-996e6e73c6afcb1c18c1b4c3 (context by lk-7eced298-a7ee-4563-9c9b-90737e9a874b, lk-8693455c-f216-411c-9362-330f6889ca1c)

```text
Art. 1385ter. <W 31-01-1984, art. 2> De rechter kan de dwangsom hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding vaststellen. In de laatste twee gevallen kan de rechter eveneens een bedrag bepalen waarboven geen dwangsom meer verbeurd wordt.
```

### judicial-code-part-5-seizure-1967 p-9424ef0a75257137f8a9cea2 (context by lk-7eced298-a7ee-4563-9c9b-90737e9a874b, lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7, lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1494. Geen uitvoerend beslag op roerend of onroerend goed mag worden gelegd dan krachtens een uitvoerbare titel en wegens vaststaande en zekere zaken.
(Wanneer voornoemd beslag echter gelegd wordt om de betaling te verkrijgen van vervallen termijnen van een schuldvordering betreffende periodieke inkomsten, kan het ook plaatsvinden om de betaling te verkrijgen van de nog te vervallen termijnen, naarmate die vervallen.) <W 2000-05-29/36, art. 6, 035; Inwerkingtreding : 01-07-2001>
```

### judicial-code-part-5-seizure-1967 p-d3f2f576f6a10b407806a76b (cited by lk-7eced298-a7ee-4563-9c9b-90737e9a874b, lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7, lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1495.Geen veroordelende beslissing kan worden ten uitvoer gelegd dan nadat zij aan de partij is betekend.
Onverminderd het bewarend beslag bedoeld in artikel 1414, kan de veroordeling tot betaling van een som geld, die het voorwerp is van een beslissing [1 waartegen nog [2 verzet of hoger beroep door een versteklatende partij]2 openstaat]1, niet worden ten uitvoer gelegd voor het verstrijken van een maand na de betekening van de beslissing, tenzij voorlopige tenuitvoerlegging daarvan is gelast.
Die bepalingen gelden op straffe van nietigheid van de daden van tenuitvoerlegging.
----------
(1)<W 2015-10-19/01, art. 48, 091; Inwerkingtreding : 01-11-2015. Overgangsbepalingen : art. 50, L2>
(2)<W 2018-05-25/02, art. 56, 104; Inwerkingtreding : 09-06-2018>
```

### judicial-code-part-5-seizure-1967 p-dcc8f9f8288d49ff2b24193f (context by lk-7eced298-a7ee-4563-9c9b-90737e9a874b, lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7, lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1496.[1 Voor zover het wordt nageleefd, zal elk afbetalingsplan dat door tussenkomst van een gerechtsdeurwaarder in het kader van de invordering van een geldsom tot stand komt, de schorsing van de middelen van tenuitvoerlegging die strekken tot de betaling van deze geldsom tot gevolg hebben.
Als de schuldenaar om een afbetalingsregeling verzoekt dan wordt, na akkoord van de schuldeiser, door de gerechtsdeurwaarder via gewone brief of via elektronische weg bevestigd dat de schuldeiser en de schuldenaar betalingsfaciliteiten zijn overeengekomen en dewelke dat zijn, met uitdrukkelijk vermelding van de bedragen en termijnen.
Bij niet-naleving van het afbetalingsplan, vraagt de gerechtsdeurwaarder per herinneringsbrief of met alle passende communicatiemiddelen om binnen acht kalenderdagen te rekenen vanaf de derde werkdag volgend op de datum van verzending van de herinnering de betaling van de overeenkomstig het afbetalingsplan vervallen bedragen of van een met de gerechtsdeurwaarder overeen te komen bedrag te verrichten, met vermelding dat wanneer hieraan niet voldaan wordt, de uitvoering onmiddellijk wordt voortgezet. Wanneer de herinnering langs elektronische weg wordt verzonden, vangt de termijn van acht kalenderdagen aan op de kalenderdag die volgt op de dag waarop de herinnering werd verzonden aan de schuldenaar.]1
----------
(1)<W 2024-05-15/20, art. 14, 139; Inwerkingtreding : 01-10-2024>
```

### judicial-code-part-4-civil-procedure-1967 p-72fb32cb4cedcd9a28f229d1 (context by lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7)

```text
Art. 1038. Wanneer de voorzitter machtiging verleent tot een maatregel van onderzoek, geschiedt dit onderzoek met inachtneming van de gewone regels, behoudens het recht van de voorzitter om in geval van noodzaak alle termijnen van rechtspleging te verkorten.
```

### judicial-code-part-4-civil-procedure-1967 p-b0cba1bbc06cd0444b7e0cd0 (cited by lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7)

```text
Art. 1039.De beschikkingen in kort geding brengen geen nadeel toe aan de zaak zelf; zij zijn uitvoerbaar bij voorraad niettegenstaande verzet of hoger beroep en, zonder borgtocht indien de rechter niet heeft bevolen dat er een wordt gesteld.
(opgeheven) <W 15-7-1970, art. 37>
[1 ...]1
(opgeheven) <W 15-7-1970, art. 37>
----------
(1)<W 2017-07-06/24, art. 142, 154; Inwerkingtreding : 03-08-2017>
```

### judicial-code-part-4-civil-procedure-1967 p-35b17bfc1c9be05b33a5379c (context by lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7, lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1040. Artikel 1035 is van toepassing op de termijnen voor verschijning voor het hof van beroep en voor het arbeidshof.
In spoedeisende gevallen, kan de eerste voorzitter bij beschikking verlof geven om te dagvaarden op de zitting binnen een termijn die hij bepaalt.
(Op het hoger beroep wordt uitspraak gedaan overeenkomstig artikel 1066.) <W 1992-08-03/31, art. 41, 020; Inwerkingtreding : 01-01-1993>
```

### judicial-code-part-4-civil-procedure-1967 p-b2dc31030d8d320192a31b17 (cited by lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7, lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1041. De minuten van de beschikkingen en de arresten in kort geding worden ter griffie neergelegd.
Bij uiterste noodzaak kan de rechter in kort geding of het hof bevel geven tot tenuitvoerlegging van de beschikking of van het arrest (op) de minuut. <W 15-7-1970, art 38>
BOEK III_ RECHTSMIDDELEN.
EERSTE TITEL. _ Algemene bepalingen.
```

### judicial-code-part-4-civil-procedure-1967 p-93649030add545b31621facf (context by lk-92eeb115-b4e7-4a1d-93b5-89c77cdeeab7, lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1042. Voor zover de bepalingen van dit boek er niet van afwijken zijn de regels van het geding toepasselijk op de rechtsmiddelen.
```

### judicial-code-part-4-civil-procedure-1967 p-585fdd5438c74dcc9be491ad (context by lk-e111bca8-51d5-480d-8487-3f92342bf663)

```text
Art. 1034sexies.<Ingevoegd bij W 1992-08-03/31, art. 40, 020; Inwerkingtreding : 01-01-1993> [1 De partijen worden]1 door de griffier bij gerechtsbrief opgeroepen om te verschijnen op de zitting die de rechter bepaalt. Bij de oproeping wordt een afschrift van het verzoekschrift gevoegd.
----------
(1)<W 2018-10-14/18, art. 18, 173; Inwerkingtreding : 01-02-2019>
TITEL VI._ Inleiding en behandeling van de vordering in kort geding.
```

### judicial-code-part-4-civil-procedure-1967 p-bfa2eb848fbf54e4845afb8e (cited by lk-e111bca8-51d5-480d-8487-3f92342bf663)

```text
Art. 1035. Op de dag en het uur bepaald in het reglement van de rechtbank, wordt de vordering in kort geding gebracht op de zitting, gehouden door de voorzitter van de rechtbank of door de rechter die hem vervangt.
De termijn van dagvaarding bedraagt ten minste twee dagen. Heeft de verweerder geen woon- of verblijfplaats of geen gekozen woonplaats in België, dan wordt de termijn verlengd overeenkomstig artikel 55.
```

### judicial-code-part-4-civil-procedure-1967 p-eed58f508e168f256ecbd6a4 (cited by lk-e111bca8-51d5-480d-8487-3f92342bf663)

```text
Art. 1036. In spoedeisende gevallen kan de voorzitter evenwel bij een beschikking verlof geven om ter zitting of te zijnen huize te dagvaarden op het bepaalde uur, zelfs op feestdagen en van dag tot dag of van uur tot uur.
```

### judicial-code-part-4-civil-procedure-1967 p-5005dfeeb5f4cd44d3bc4ee4 (context by lk-e111bca8-51d5-480d-8487-3f92342bf663)

```text
Art. 1037.In [1 scheepvaartzaken]1n kan dagvaarding in kort geding van dag tot dag of van uur tot uur geschieden zonder beschikking, en bij verstek kan terstond recht worden gedaan.
[1 De dagvaarding in kort geding bevat de keuze van woonplaats van alle eisers in België. De rechter kan zijn beslissing ambtshalve uitstellen indien de eisers geen woonplaats hebben gekozen totdat de keuze van woonplaats is gedaan.
Verzet of hoger beroep tegen de beschikking in kort geding wordt aan de gekozen woonplaats betekend door middel van een deurwaardersexploot. Het eerste lid is op het verzet en het hoger beroep tegen de beschikking in kort geding van overeenkomstige toepassing.]1
----------
(1)<W 2019-05-08/14, art. 55, 182; Inwerkingtreding : 01-09-2020>
```

### judicial-code-part-4-civil-procedure-1967 p-45b6c12433337e253a4fcac9 (context by lk-e111bca8-51d5-480d-8487-3f92342bf663)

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
Dossiernummer : 1967101004
Naar boven
Naar boven
```

### judicial-code-part-4-civil-procedure-1967 p-363c58b2dc0f89c0a3680ed0 (cited by lk-e111bca8-51d5-480d-8487-3f92342bf663)

```text
Titel
1967101055
10 OKTOBER 1967. - GERECHTELIJK WETBOEK - Deel IV : BURGERLIJKE RECHTSPLEGING. (art. 664 tot 1385octiesdecies) (NOTA : artikelen 1231.38 ; 1231.39 gewijzigd met ingang op een onbepaalde datum door W 2018-06-18/03, art. 159-160, 167; Inwerkingtreding : onbepaald ) (NOTA : art. 1235ter/4 gewijzigd met ingang op een onbepaalde datum bij W 2018-07-30/54, art. 4; Inwerkingtreding : onbepaald ) (NOTA : Raadpleging van vroegere versies vanaf 12-06-1985 en tekstbijwerking tot 27-10-2026)
Publicatie: 31 oktober 1967
Nummer: 1967101055
bladzijde: 11360
Dossiernummer: 1967-10-10/04
Inwerkingtreding : 1 november 1970
Deze tekst wijzigt de volgende tekst:
1967101055
213 gearchiveerde versies
55 uitvoeringbesluiten
```

### judicial-code-part-4-civil-procedure-1967 p-9bdf0c6d16cd567e317defe4 (context by lk-e111bca8-51d5-480d-8487-3f92342bf663)

```text
Inhoudstafel
EERSTE BOEK_ RECHTSBIJSTAND.
HOOFDSTUK I. - Omschrijving. <ingevoegd bij W 2006-07-01/72, art. 2; Inwerkingtreding : 10-08-2006>
```

### judicial-code-part-4-civil-procedure-1967 p-84038bcf1f0316606954abf6 (context by lk-f77f992a-00de-4954-9c34-d1fced6402c0)

```text
Art. 961/3. [1 De rechter kan van de opsteller van de schriftelijke verklaring te allen tijde een verhoor afnemen.]1
----------
(1)<Ingevoegd bij W 2012-07-16/04, art. 7, 117; Inwerkingtreding : 13-08-2012>
Afdeling VI. _ Deskundigenonderzoek.
Onderafdeling 1. Algemene bepaling. <ingevoegd bij W 2007-05-15/62, art. 3; Inwerkingtreding : 01-09-2007 ; zie ook art. 34>
```

### judicial-code-part-4-civil-procedure-1967 p-072bd34ae6a6f344e5782bc2 (cited by lk-f77f992a-00de-4954-9c34-d1fced6402c0)

```text
Art. 962.De rechter kan, ter oplossing van een voor hem gebracht geschil of ingeval een geschil werkelijk en dadelijk dreigt te ontstaan, deskundigen gelasten vaststellingen te doen of een technisch advies te geven.
[1 De rechter kan daarbij de deskundigen aanwijzen waarover partijen het eens zijn. Hij kan van de keuze van de partijen slechts afwijken bij een met redenen omklede beslissing.
Behoudens overeenstemming tussen de partijen, geven de deskundigen alleen advies over de in het vonnis bepaalde opdracht.]1
(Hij is niet verplicht het advies van de deskundigen te volgen, indien het strijdig is met zijn overtuiging.) <W 2007-05-15/62, art. 4, 093; Inwerkingtreding : 01-09-2007 ; zie ook art. 34>
----------
(1)<W 2009-12-30/14, art. 20, 106; Inwerkingtreding : 25-01-2010>
```

### judicial-code-part-4-civil-procedure-1967 p-fbcaab14f5e4102dae60f90c (context by lk-f77f992a-00de-4954-9c34-d1fced6402c0)

```text
Art. 963.[1 § 1. Met uitzondering van de beslissingen genomen met toepassing van de artikelen 971, 979, 987, eerste lid, en 991, zijn de belissingen die het verloop van de procedure van het deskundigenonderzoek regelen niet vatbaar voor verzet of hoger beroep.
§ 2. De beslissingen die het onderwerp kunnen zijn van een gewoon rechtsmiddel in de zin van § 1 zijn uitvoerbaar bij voorraad, niettegenstaande verzet of hoger beroep. In afwijking van artikel 1068, eerste lid, maakt het hoger beroep tegen deze beslissingen de andere aspecten van het geschil zelf niet aanhangig bij de rechter in hoger beroep.]1
----------
(1)<Hersteld bij W 2009-12-30/14, art. 21, 106; Inwerkingtreding : 25-01-2010>
```

### judicial-code-part-5-seizure-1967 p-fd35d0e7eedc01aa60075ad3 (cited by lk-25478b45-b3e3-40ce-863f-ba4dc70600d4, lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1397.[1 Behoudens de uitzonderingen die de wet bepaalt of tenzij de rechter, ambtshalve of op verzoek van een van de partijen, bij met bijzondere redenen omklede beslissing anders beveelt, onverminderd artikel 1414, zijn de eindvonnissen uitvoerbaar bij voorraad, zulks niettegenstaande hoger beroep en zonder zekerheidsstelling indien de rechter deze niet heeft bevolen.
Behoudens de uitzonderingen die de wet bepaalt of tenzij de rechter, ambtshalve of op verzoek van een van de partijen, bij met bijzondere redenen omklede beslissing anders beveelt en onverminderd artikel 1414, schorsen verzet of hoger beroep van de versteklatende partij tegen eindvonnissen die bij verstek zijn gewezen daarvan de tenuitvoerlegging.
Vonnissen alvorens recht te doen, waartoe alle voorlopige maatregelen behoren, zijn van rechtswege uitvoerbaar bij voorraad.]1
----------
(1)<W 2017-07-06/24, art. 155, 100; Inwerkingtreding : 03-08-2017>
```

### judicial-code-part-5-seizure-1967 p-0750e28bedc8f7845fbf4c77 (cited by lk-25478b45-b3e3-40ce-863f-ba4dc70600d4, lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1398.[1 De voorlopige tenuitvoerlegging van het vonnis geschiedt alleen op risico van de partij die daartoe last geeft.
Zij geschiedt zonder borgstelling indien de rechter deze niet heeft bevolen en onverminderd de regels inzake kantonnement.]1
----------
(1)<W 2015-10-19/01, art. 42, 091; Inwerkingtreding : 01-11-2015. Overgangsbepalingen : art. 50, L2>
```

### judicial-code-part-5-seizure-1967 p-a45b286686901b8780d87c5a (context by lk-25478b45-b3e3-40ce-863f-ba4dc70600d4)

```text
Art. 1398/1.[1 In afwijking van [3 artikel 1397, tweede lid]3, en behalve specifieke bepalingen [2 of tenzij de rechter, ambtshalve of op verzoek van een van de partijen, bij met bijzondere redenen omklede beslissing anders beveelt,]2 [3 schorsen verzet of hoger beroep van de versteklatende partij]3 tegen het eindvonnis gewezen door de rechter van de familierechtbank de tenuitvoerlegging daarvan niet.
[2 ...]2]1
----------
(1)<W 2015-10-19/01, art. 43, 091; Inwerkingtreding : 01-11-2015. Overgangsbepalingen : art. 50, L2>
(2)<W 2017-07-06/24, art. 156, 100; Inwerkingtreding : 03-08-2017>
(3)<W 2018-05-25/02, art. 55, 104; Inwerkingtreding : 09-06-2018>
```

### judicial-code-part-5-seizure-1967 p-a129f637d0360debb59a1f17 (context by lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1396. Onverminderd de bij de wet bepaalde middelen van nietigheid, draagt de beslagrechter zorg dat de bepalingen inzake bewarende beslagen en middelen tot tenuitvoerlegging worden nagekomen.
Hij kan, zelfs ambtshalve, zich een verslag over de stand van de rechtspleging door de optredende of aangestelde openbare of ministeriële ambtenaren doen overhandigen.
Stelt hij een verzuim vast, dan geeft hij daarvan kennis aan de procureur des Konings, die oordeelt welke tuchtrechtelijke gevolgen zulks medebrengen.
HOOFDSTUK III. - Voorlopige tenuitvoerlegging.
```

### judicial-code-part-5-seizure-1967 p-463b0519daa0b7ca9334cc71 (context by lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1401.[1 Indien de eerste rechters de voorlopige tenuitvoerlegging hebben uitgesloten, kan deze altijd worden verzocht bij het hoger beroep.]1
[2 In elk geval wordt het aangevochten vonnis uitvoerbaar bij voorraad wanneer het rolrecht dat ten laste werd gelegd van de appellant ingevolge dit vonnis, niet werd betaald binnen een termijn van drie maanden die begint te lopen vanaf de beroepsakte. De griffier levert, op vraag van een partij, een attest af van de overschrijding van deze termijn.]2
----------
(1)<W 2015-10-19/01, art. 47, 091; Inwerkingtreding : 01-11-2015. Overgangsbepalingen : art. 50, L2>
(2)<W 2018-10-14/18, art. 26, 110; Inwerkingtreding : 01-02-2019>
```

### judicial-code-part-5-seizure-1967 p-b1eb0f267d70411c7d882e5d (cited by lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1402.[1 Onverminderd de toepassing van artikel 1066, tweede lid, 6°, kunnen de rechters in hoger beroep]1 in geen geval de tenuitvoerlegging van de vonnissen verbieden of doen schorsen, zulks op straffe van nietigheid.
----------
(1)<W 2017-07-06/24, art. 158, 100; Inwerkingtreding : 03-08-2017>
HOOFDSTUK IV. - Kantonnement.
```

### judicial-code-part-5-seizure-1967 p-1e1c027bb7b3b09ff0d68e6b (context by lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1403. De schuldenaar tegen wie bewarend beslag is gedaan of toegestaan, kan in elke stand van het geding het beslagene bevrijden of het beslag verhinderen door in de Deposito- en Consignatiekas of in handen van een erkende of aangestelde sekwester een bedrag in bewaring te geven, toereikend om tot waarborg te strekken voor de schuld in hoofdsom, intrest en kosten.
Is het beslag gedaan op geldsommen, dan kan deze bewaargeving geschieden met het in beslag genomen geld; is het op andere goederen gedaan, dan kan de bewaargeving geschieden met de opbrengst van de verkoop van al die goederen of van een deel ervan.
De schuldenaar wendt zich vooraf tot de beslagrechter, die bepaalt op welke wijze en onder welke voorwaarden de gelden in bewaring worden gegeven en, indien daartoe grond bestaat, de in beslag genomen goederen geheel of ten dele worden verkocht.
```

### judicial-code-part-5-seizure-1967 p-3e3c2e05d131dcf582987127 (context by lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1398/2.
<Opgeheven bij W 2015-10-19/01, art. 44, 091; Inwerkingtreding : 01-11-2015. Overgangsbepalingen : art. 50, L2>
```

### judicial-code-part-5-seizure-1967 p-f794589b30d03c3556a46ae1 (cited by lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1399.[1 Verzet en hoger beroep schorsen de tenuitvoerlegging:
1° van de eindvonnissen inzake de staat van personen;
2° de vonnissen uitgesproken door de rechter van de familierechtbank die zitting neemt in het kader van zaken die worden geacht spoedeisend te zijn of zaken waarvoor de spoedeisendheid wordt aangevoerd in de zin van artikel 1253ter/4, en die betrekking hebben op geschillen inzake formaliteiten betreffende de voltrekking van het huwelijk, de opheffing van het verbod op het huwelijk van minderjarigen en de toestemming daartoe;
[2 3° van de beslissingen in tuchtzaken.]2
[2 De tenuitvoerlegging van het vonnis wordt eveneens geschorst gedurende de termijn waarbinnen verzet of hoger beroep kan worden aangetekend.]2
De voorlopige tenuitvoerlegging van [2 de vonnissen bedoeld in het eerste lid, 1° en 2°,]2 kan niet worden toegestaan.]1
----------
(1)<W 2015-10-19/01, art. 45, 091; Inwerkingtreding : 01-11-2015. Overgangsbepalingen : art. 50, L2>
(2)<W 2017-07-06/24, art. 157, 100; Inwerkingtreding : 03-08-2017>
```

### judicial-code-part-5-seizure-1967 p-5c3dadc76bc22c473a16ad51 (context by lk-e64aaa5c-f639-4112-95ba-3dfbb6b00583)

```text
Art. 1400.§ 1. [1 De rechter kan aan de voorlopige tenuitvoerlegging de voorwaarde verbinden dat een zekerheid wordt gesteld, die hij bepaalt en waarvoor hij, zo nodig, de modaliteiten vaststelt.]1
§ 2. De zekerheid is van rechtswege bevrijd wanneer de consignatie door de veroordeelde partij gedaan is overeenkomstig artikel 1404.
----------
(1)<W 2015-10-19/01, art. 46, 091; Inwerkingtreding : 01-11-2015. Overgangsbepalingen : art. 50, L2>
```

### kb-wib-92-art-2bis-income-2026 p-214f2200e2e73bb90ee6fc4e (cited by lk-0602dc92-17be-460f-8854-f7408f3052c4)

```text
Art. 2bis, derde lid, is van toepassing vanaf 01.01.2020 (art. 1 en 6, KB 28.06.2019 - B.S. 08.07.2019; Numac: 2019030580)
De in artikel 21, eerste lid, 13°, van het Wetboek van de inkomstenbelastingen 1992 bedoelde ondernemingen moeten, vanaf het jaar dat volgt op het jaar waarin de beoogde lening werd afgesloten, jaarlijks vóór 31 maart een document opstellen dat:
a) het bedrag vermeldt van de gedurende het vorige jaar betaalde interesten;
b) bevestigt of de onderneming al dan niet gedurende het volledige voorafgaande jaar of, indien de lening in de loop van het voorafgaande jaar werd afgesloten, gedurende het volledige gedeelte van dit jaar vanaf de datum waarop de lening werd afgesloten, voldeed aan de voorwaarden opgenomen in artikel 21, eerste lid, 13°, van hetzelfde Wetboek.
Het in het eerste lid bedoelde document moet binnen de in het eerste lid bedoelde termijn worden overhandigd aan de kredietgever.
Een afschrift van het in het eerste lid bedoelde document moet langs elektronische weg aan de administratie worden bezorgd binnen de in het eerste lid bedoelde termijn.
De kredietgever moet zijn exemplaar van de bedoelde documenten ter beschikking houden van de administratie.
```

### income-tax-code-art-21-income-2026 p-655144864a6d9f70e85a09ce (cited by lk-0602dc92-17be-460f-8854-f7408f3052c4)

```text
Art. 21, eerste lid, 11°, tweede lid (ingevoegd), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden (01.07.2026) (art. 13 en 18, 2de lid, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027​​]
De inkomsten van roerende goederen en kapitalen omvatten niet:
1° (...)
2° inkomsten van aandelen, andere dan die vermeld in artikel 17, § 1, 6°, 19, § 1, eerste lid, 4° en 19bis, betaald of toegekend bij gehele of gedeeltelijke verdeling van het maatschappelijk vermogen of bij verkrijging van eigen aandelen door een beleggingsvennootschap die in het land van haar fiscale woonplaats, een belastingregeling geniet die afwijkt van het gemeen recht;
3° inkomsten uit Belgische overheidsfondsen en uit leningen van voormalig Belgisch Kongo die zijn uitgegeven met vrijstelling van Belgische zakelijke en personele belastingen, of van elke belasting;
4° loten van effecten van leningen;
5° de eerste schijf van 1.020 euro (geïndexeerd bedrag) per jaar van de inkomsten uit spaardeposito's die zonder overeengekomen vaste termijn of opzeggingstermijn zijn ontvangen door de in artikel 56, § 2, 2°, a, bedoelde kredietinstellingen, met dien verstande dat:
- deze deposito's bovendien moeten voldoen aan de vereisten die de Koning stelt op advies van de Nationale Bank van België en de Autoriteit voor Financiële Diensten en Markten, ieder wat zijn bevoegdheden betreft, wat de munt betreft waarin deze deposito's luiden en de voorwaarden en wijze van terugneming en opneming, evenals wat de structuur, het niveau en de wijze van berekening van de vergoeding ervan betreft, of, voor de deposito's die zijn ontvangen door kredietinstellingen die in een andere lidstaat van de europese Economische Ruimte zijn gevestigd, deze deposito's aan analoge vereisten moeten voldoen zoals vastgesteld door de gelijkwaardige bevoegde overheidsinstanties van de andere lidstaat;
- als opzeggingstermijn in de zin van deze bepaling niet worden beschouwd de termijnen die slechts een waarborg zijn die de depositaris voor zich heeft bedongen;
- wanneer de spaardeposito is uitgedrukt in een vreemde munt, de omvorming in euro een keer per jaar plaats vindt op 31 december of bij de definitieve vereffening van het deposito;
6° (...)
7° inkomsten uit effecten van leningen voor de herfinanciering van leningen gesloten door de Nationale Maatschappij voor de Huisvesting en de Nationale Landmaatschappij of door het Amortisatiefonds van de leningen voor de sociale huisvesting. Deze bepaling geldt slechts voor de leningen toegestaan bij de koninklijke besluiten van 25 november 1986, 5 december 1986, 9 maart 1987, 27 april 1987 en 18 juni 1987;
8° inkomsten van roerende goederen en kapitalen, die in het kader van het pensioensparen worden verleend of toegekend aan daartoe erkende instellingen voor collectieve belegging of aan houders van een individuele spaarrekening ter zake van de in die rekening begrepen activa, voor zover aan de op dat stuk gestelde vereisten is voldaan en de gestorte bedragen in het kader van het pensioensparen voor belastingvermindering in aanmerking zijn genomen; de Koning neemt bijzondere maatregelen voor de toepassing van en de controle op deze bepaling;
9° inkomsten die zijn begrepen in kapitalen en afkoopwaarden betreffende levensverzekeringscontracten gesloten door een natuurlijke persoon, zoals die in artikel 19, § 1, eerste lid, 3°, worden omschreven, in elk van de volgende gevallen:
a) wanneer de belastingplichtige die het contract heeft aangegaan alleen zichzelf heeft verzekerd en de voordelen van het contract bij leven bedongen zijn ten eigen gunste en het contract voorziet in het betalen bij het overlijden van een kapitaal gelijk aan ten minste 130 % van het totaal van de gestorte premies;
b) wanneer het contract gesloten is voor meer dan acht jaar en de kapitalen of afkoopwaarden effectief worden betaald meer dan acht jaar na het sluiten van het contract.
10° de eerste schijf van 200 euro (geïndexeerd bedrag) van interesten betaald of toegekend door hetzij overeenkomstig artikel 8:5 van het Wetboek van vennootschappen en verenigingen erkende sociale ondernemingen, hetzij door vennootschappen gevestigd in een andere lidstaat van de Europese Economische Ruimte die er onderworpen zijn aan een wetgeving gelijkaardig aan de bepalingen van het Wetboek van vennootschappen en verenigingen die van toepassing zijn op de overeenkomstig artikel 8:5 van dat Wetboek erkende sociale ondernemingen:
- die erkend zijn zowel door de minister van Financiën als door de minister of ministers die bevoegd zijn tot de verlening ervan of, voor de vennootschappen gevestigd in een andere lidstaat van de europese Economische Ruimte, erkend zijn op een gelijkaardige manier;
- die uitsluitend als maatschappelijk doel hebben:
```

### income-tax-code-art-21-income-2026 p-0d0e912fca0b2afb7e0ab019 (cited by lk-0602dc92-17be-460f-8854-f7408f3052c4)

```text
a) de bijstand aan personen;
b) de vernieuwing van afgedankte bedrijfsruimtes;
c) de bescherming van het leefmilieu, daaronder begrepen de recyclage;
d) de natuurbescherming en het natuurbehoud;
e) de verwerving, het bouwen, de vernieuwing, de verkoop of het verhuren van sociale huisvesting;
f) de hulp aan ontwikkelingslanden;
g) de productie van duurzame energie;
h) de vorming;
i) de financiering van de hierboven bedoelde vennootschappen,
en voor zover hun statuten bepalen dat in geval van vereffening het volledige netto-actief opnieuw wordt geïnvesteerd in andere sociale onderneming of in een andere vennootschap gevestigd in een andere lidstaat van de Europese Economische Ruimte die er onderworpen is aan een wetgeving gelijkaardig aan de bepalingen van het Wetboek van vennootschappen en verenigingen die van toepassing zijn op de onder het vorig streepje vermelde sociale ondernemingen.
11° de dividenden bedoeld in artikel 18, eerste lid, 2°ter en 2°quater, in de mate dat hun toekenning of betaalbaarstelling voortkomt van een vermindering van de liquidatiereserve bedoeld in de artikelen 184quater of 541, of de dividenden van buitenlandse oorsprong in zoverre hun toekenning of betaalbaarstelling het gevolg is van analoge bepalingen of gelijkaardige gevolgen heeft genomen door een andere lidstaat van de europese Economische Ruimte.
Wanneer blijkt dat de genieter van de in het eerste lid bedoelde dividenden binnen de drie jaar volgend op de datum van toekenning of betaalbaarstelling van deze dividenden rechtstreeks of onrechtstreeks de functie van bedrijfsleider als bedoeld in artikel 32, eerste lid, uitoefent in een vennootschap die dezelfde of gelijkaardige activiteiten verricht als deze van de vennootschap die de dividenden heeft uitgekeerd, worden deze dividenden alsnog aangemerkt als belastbare inkomsten van roerende goederen en kapitalen in het belastbaar tijdperk waarin het voormelde feit zich voor het eerst binnen deze termijn van drie jaar voordoet, behoudens indien de belastingplichtige kan bewijzen dat de hierboven bedoelde handelingen hoofdzakelijk door andere motieven verantwoord zijn dan het verkrijgen van het in het eerste lid bedoelde voordeel.
12° inkomsten die zijn toegekend of betaalbaar gesteld door een entiteit die voor ten minste één van de drie afgelopen belastbare tijdperken aangemerkt werd als een juridische constructie of tussenconstructie, in de mate dat wordt aangetoond dat de door een juridische constructie verkregen inkomsten, die reeds in hoofde van een natuurlijke persoon of een in de artikelen 220 bedoelde rechtspersoon in toepassing van artikel 5/1, 18, eerste lid, 3°/1, of 220/1, in België hun belastingregime hebben ondergaan, in deze eerstgenoemde inkomsten voorkomen;
13° onverminderd de toepassing van artikel 18, eerste lid, 4°, en tweede lid, interesten met betrekking tot de eerste schijf van 16.270 euro (geïndexeerd bedrag) per jaar en per belastingplichtige van nieuwe buiten de beroepswerkzaamheid van de kredietgever afgesloten leningen die gedurende vier jaar werd uitgeleend door een natuurlijk persoon aan een onderneming met tussenkomst van een erkend crowdfundingplatform teneinde die onderneming in staat te stellen nieuwe economische initiatieven te financieren, mits de volgende voorwaarden worden nageleefd:
a) de kredietnemer wordt aangemerkt als kleine vennootschap;
b) de kredietnemer is sinds ten hoogste 48 maanden ingeschreven in de Kruispuntbank van Ondernemingen of in een gelijkaardig register in een andere lidstaat van de europese Economische Ruimte;
c) de leningen zijn afgesloten op basis van een jaarlijks te betalen interestvoet voor een minimale looptijd van 4 jaar;
d) de herfinancieringsleningen worden niet in aanmerking genomen voor de toepassing van deze maatregel;
e) het Belgische crowdfundingplatform of het crowdfundingplatform naar het recht van een andere lidstaat van de europese Economische Ruimte moet als crowdfundingdienstverlener zijn vergund door de Autoriteit voor Financiële Diensten en Markten of door de bevoegde autoriteit van de lidstaat van herkomst, overeenkomstig artikel 12 van Verordening (EU) nr. 2020/1503 van het Europees Parlement en de Raad van 7 oktober 2020 betreffende Europese crowdfundingdienstverleners voor bedrijven en tot wijziging van Verordening (EU) 2017/1129 en Richtlijn (EU) 2019/1937.
f) de leningen worden aan de startende ondernemingen verstrekt door de belastingplichtigen die op beleggingsinstrumenten inschrijven, die deze leningen materialiseren en die door deze ondernemingen worden uitgegeven in het kader van een aanbieding tot verkoop of tot inschrijving conform de wet van 11 juli 2018 op de aanbieding aan het publiek van beleggingsinstrumenten en de toelating van beleggingsinstrumenten tot de verhandeling op een gereglementeerde markt en Verordening 2017/1129 van het Europees Parlement en de Raad van 14 juni 2017 betreffende het prospectus dat moet worden gepubliceerd wanneer effecten aan het publiek worden aangeboden of tot de handel op een gereglementeerde markt worden toegelaten en tot intrekking van richtlijn 2003/71/EG.
```

### income-tax-code-art-21-income-2026 p-1c3c55a95683ce7151b7bf42 (cited by lk-0602dc92-17be-460f-8854-f7408f3052c4)

```text
14° de eerste schijf van 833 euro (geïndexeerd bedrag) van de in artikel 18, eerste lid, 1°, bedoelde dividenden, met uitzondering van dividenden uitgekeerd door juridische constructies of bij toepassing van artikel 5/1 verkregen door tussenkomst van juridische constructies, van dividenden van instellingen voor collectieve belegging en van dividenden die zijn verkregen door tussenkomst van gemeenschappelijke beleggingsfondsen.
15° dividenden uitgekeerd door een vennootschap in de mate dat de belastingplichtige heeft aangetoond dat zij voortvloeien uit de realisatie van de bestanddelen die naar het buitenland zijn overgebracht als gevolg van één van de verrichtingen bedoeld in artikel 18, eerste lid, 2°quater, en tot ten hoogste het bedrag dat in toepassing van die bepaling in hoofde van de belastingplichtige als dividend werd aangemerkt.
Voor de toepassing van het eerste lid, 12°, en artikel 5/1, § 1, derde lid, worden de oudst verkregen inkomsten geacht eerst te zijn uitgekeerd, en worden de inkomsten geacht in België hun belastingregime niet te hebben ondergaan, indien deze buiten het toepassingsgebied van dit Wetboek vallen of krachtens dit Wetboek of een verdrag worden vrijgesteld.
De Koning bepaalt de wijze waarop het bewijs moet worden geleverd dat aan de in het eerste lid, 13°, vermelde voorwaarden wordt voldaan.
De Koning wijzigt desgevallend het in het eerste lid, 14°, vermelde bedrag zodat het na toepassing van artikel 178 gelijk is aan 800 euro voor de inkomsten die worden betaald of toegekend in 2019. Onverminderd de toepassing van artikel 178, blijft het aldus gewijzigde bedrag van toepassing op de inkomsten die vanaf 1 januari 2019 worden betaald of toegekend.
```

### income-tax-code-art-21-income-2027 p-5e88c447d5700526af6964fc (context by lk-0602dc92-17be-460f-8854-f7408f3052c4)

```text
Art. 21, eerste lid, 11°, tweede lid (ingevoegd), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op vanaf diezelfde datum toegekende of betaalbaar gestelde dividenden (01.07.2026) (art. 13 en 18, 2de lid, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
[Geïndexeerde bedragen - Inkomsten 2026​​]
De inkomsten van roerende goederen en kapitalen omvatten niet:
1° (...)
2° inkomsten van aandelen, andere dan die vermeld in artikel 17, § 1, 6°, 19, § 1, eerste lid, 4° en 19bis, betaald of toegekend bij gehele of gedeeltelijke verdeling van het maatschappelijk vermogen of bij verkrijging van eigen aandelen door een beleggingsvennootschap die in het land van haar fiscale woonplaats, een belastingregeling geniet die afwijkt van het gemeen recht;
3° inkomsten uit Belgische overheidsfondsen en uit leningen van voormalig Belgisch Kongo die zijn uitgegeven met vrijstelling van Belgische zakelijke en personele belastingen, of van elke belasting;
4° loten van effecten van leningen;
5° de eerste schijf van 1.020 euro (geïndexeerd bedrag) per jaar van de inkomsten uit spaardeposito's die zonder overeengekomen vaste termijn of opzeggingstermijn zijn ontvangen door de in artikel 56, § 2, 2°, a, bedoelde kredietinstellingen, met dien verstande dat:
- deze deposito's bovendien moeten voldoen aan de vereisten die de Koning stelt op advies van de Nationale Bank van België en de Autoriteit voor Financiële Diensten en Markten, ieder wat zijn bevoegdheden betreft, wat de munt betreft waarin deze deposito's luiden en de voorwaarden en wijze van terugneming en opneming, evenals wat de structuur, het niveau en de wijze van berekening van de vergoeding ervan betreft, of, voor de deposito's die zijn ontvangen door kredietinstellingen die in een andere lidstaat van de europese Economische Ruimte zijn gevestigd, deze deposito's aan analoge vereisten moeten voldoen zoals vastgesteld door de gelijkwaardige bevoegde overheidsinstanties van de andere lidstaat;
- als opzeggingstermijn in de zin van deze bepaling niet worden beschouwd de termijnen die slechts een waarborg zijn die de depositaris voor zich heeft bedongen;
- wanneer de spaardeposito is uitgedrukt in een vreemde munt, de omvorming in euro een keer per jaar plaats vindt op 31 december of bij de definitieve vereffening van het deposito;
6° (...)
7° inkomsten uit effecten van leningen voor de herfinanciering van leningen gesloten door de Nationale Maatschappij voor de Huisvesting en de Nationale Landmaatschappij of door het Amortisatiefonds van de leningen voor de sociale huisvesting. Deze bepaling geldt slechts voor de leningen toegestaan bij de koninklijke besluiten van 25 november 1986, 5 december 1986, 9 maart 1987, 27 april 1987 en 18 juni 1987;
8° inkomsten van roerende goederen en kapitalen, die in het kader van het pensioensparen worden verleend of toegekend aan daartoe erkende instellingen voor collectieve belegging of aan houders van een individuele spaarrekening ter zake van de in die rekening begrepen activa, voor zover aan de op dat stuk gestelde vereisten is voldaan en de gestorte bedragen in het kader van het pensioensparen voor belastingvermindering in aanmerking zijn genomen; de Koning neemt bijzondere maatregelen voor de toepassing van en de controle op deze bepaling;
9° inkomsten die zijn begrepen in kapitalen en afkoopwaarden betreffende levensverzekeringscontracten gesloten door een natuurlijke persoon, zoals die in artikel 19, § 1, eerste lid, 3°, worden omschreven, in elk van de volgende gevallen:
a) wanneer de belastingplichtige die het contract heeft aangegaan alleen zichzelf heeft verzekerd en de voordelen van het contract bij leven bedongen zijn ten eigen gunste en het contract voorziet in het betalen bij het overlijden van een kapitaal gelijk aan ten minste 130 % van het totaal van de gestorte premies;
b) wanneer het contract gesloten is voor meer dan acht jaar en de kapitalen of afkoopwaarden effectief worden betaald meer dan acht jaar na het sluiten van het contract.
10° de eerste schijf van 200 euro (geïndexeerd bedrag) van interesten betaald of toegekend door hetzij overeenkomstig artikel 8:5 van het Wetboek van vennootschappen en verenigingen erkende sociale ondernemingen, hetzij door vennootschappen gevestigd in een andere lidstaat van de Europese Economische Ruimte die er onderworpen zijn aan een wetgeving gelijkaardig aan de bepalingen van het Wetboek van vennootschappen en verenigingen die van toepassing zijn op de overeenkomstig artikel 8:5 van dat Wetboek erkende sociale ondernemingen:
- die erkend zijn zowel door de minister van Financiën als door de minister of ministers die bevoegd zijn tot de verlening ervan of, voor de vennootschappen gevestigd in een andere lidstaat van de europese Economische Ruimte, erkend zijn op een gelijkaardige manier;
- die uitsluitend als maatschappelijk doel hebben:
```

### income-tax-code-art-21-income-2027 p-456a3c86012e24402803b439 (cited by lk-0602dc92-17be-460f-8854-f7408f3052c4)

```text
a) de bijstand aan personen;
b) de vernieuwing van afgedankte bedrijfsruimtes;
c) de bescherming van het leefmilieu, daaronder begrepen de recyclage;
d) de natuurbescherming en het natuurbehoud;
e) de verwerving, het bouwen, de vernieuwing, de verkoop of het verhuren van sociale huisvesting;
f) de hulp aan ontwikkelingslanden;
g) de productie van duurzame energie;
h) de vorming;
i) de financiering van de hierboven bedoelde vennootschappen,
en voor zover hun statuten bepalen dat in geval van vereffening het volledige netto-actief opnieuw wordt geïnvesteerd in andere sociale onderneming of in een andere vennootschap gevestigd in een andere lidstaat van de Europese Economische Ruimte die er onderworpen is aan een wetgeving gelijkaardig aan de bepalingen van het Wetboek van vennootschappen en verenigingen die van toepassing zijn op de onder het vorig streepje vermelde sociale ondernemingen.
11° de dividenden bedoeld in artikel 18, eerste lid, 2°ter en 2°quater, in de mate dat hun toekenning of betaalbaarstelling voortkomt van een vermindering van de liquidatiereserve bedoeld in de artikelen 184quater of 541, of de dividenden van buitenlandse oorsprong in zoverre hun toekenning of betaalbaarstelling het gevolg is van analoge bepalingen of gelijkaardige gevolgen heeft genomen door een andere lidstaat van de europese Economische Ruimte.
Wanneer blijkt dat de genieter van de in het eerste lid bedoelde dividenden binnen de drie jaar volgend op de datum van toekenning of betaalbaarstelling van deze dividenden rechtstreeks of onrechtstreeks de functie van bedrijfsleider als bedoeld in artikel 32, eerste lid, uitoefent in een vennootschap die dezelfde of gelijkaardige activiteiten verricht als deze van de vennootschap die de dividenden heeft uitgekeerd, worden deze dividenden alsnog aangemerkt als belastbare inkomsten van roerende goederen en kapitalen in het belastbaar tijdperk waarin het voormelde feit zich voor het eerst binnen deze termijn van drie jaar voordoet, behoudens indien de belastingplichtige kan bewijzen dat de hierboven bedoelde handelingen hoofdzakelijk door andere motieven verantwoord zijn dan het verkrijgen van het in het eerste lid bedoelde voordeel.
12° inkomsten die zijn toegekend of betaalbaar gesteld door een entiteit die voor ten minste één van de drie afgelopen belastbare tijdperken aangemerkt werd als een juridische constructie of tussenconstructie, in de mate dat wordt aangetoond dat de door een juridische constructie verkregen inkomsten, die reeds in hoofde van een natuurlijke persoon of een in de artikelen 220 bedoelde rechtspersoon in toepassing van artikel 5/1, 18, eerste lid, 3°/1, of 220/1, in België hun belastingregime hebben ondergaan, in deze eerstgenoemde inkomsten voorkomen;
13° onverminderd de toepassing van artikel 18, eerste lid, 4°, en tweede lid, interesten met betrekking tot de eerste schijf van 16.270 euro (geïndexeerd bedrag) per jaar en per belastingplichtige van nieuwe buiten de beroepswerkzaamheid van de kredietgever afgesloten leningen die gedurende vier jaar werd uitgeleend door een natuurlijk persoon aan een onderneming met tussenkomst van een erkend crowdfundingplatform teneinde die onderneming in staat te stellen nieuwe economische initiatieven te financieren, mits de volgende voorwaarden worden nageleefd:
a) de kredietnemer wordt aangemerkt als kleine vennootschap;
b) de kredietnemer is sinds ten hoogste 48 maanden ingeschreven in de Kruispuntbank van Ondernemingen of in een gelijkaardig register in een andere lidstaat van de europese Economische Ruimte;
c) de leningen zijn afgesloten op basis van een jaarlijks te betalen interestvoet voor een minimale looptijd van 4 jaar;
d) de herfinancieringsleningen worden niet in aanmerking genomen voor de toepassing van deze maatregel;
e) het Belgische crowdfundingplatform of het crowdfundingplatform naar het recht van een andere lidstaat van de europese Economische Ruimte moet als crowdfundingdienstverlener zijn vergund door de Autoriteit voor Financiële Diensten en Markten of door de bevoegde autoriteit van de lidstaat van herkomst, overeenkomstig artikel 12 van Verordening (EU) nr. 2020/1503 van het Europees Parlement en de Raad van 7 oktober 2020 betreffende Europese crowdfundingdienstverleners voor bedrijven en tot wijziging van Verordening (EU) 2017/1129 en Richtlijn (EU) 2019/1937.
f) de leningen worden aan de startende ondernemingen verstrekt door de belastingplichtigen die op beleggingsinstrumenten inschrijven, die deze leningen materialiseren en die door deze ondernemingen worden uitgegeven in het kader van een aanbieding tot verkoop of tot inschrijving conform de wet van 11 juli 2018 op de aanbieding aan het publiek van beleggingsinstrumenten en de toelating van beleggingsinstrumenten tot de verhandeling op een gereglementeerde markt en Verordening 2017/1129 van het Europees Parlement en de Raad van 14 juni 2017 betreffende het prospectus dat moet worden gepubliceerd wanneer effecten aan het publiek worden aangeboden of tot de handel op een gereglementeerde markt worden toegelaten en tot intrekking van richtlijn 2003/71/EG.
```

### income-tax-code-art-21-income-2027 p-d86928aab5f24520a3d2cb0c (context by lk-0602dc92-17be-460f-8854-f7408f3052c4)

```text
14° de eerste schijf van 833 euro (geïndexeerd bedrag) van de in artikel 18, eerste lid, 1°, bedoelde dividenden, met uitzondering van dividenden uitgekeerd door juridische constructies of bij toepassing van artikel 5/1 verkregen door tussenkomst van juridische constructies, van dividenden van instellingen voor collectieve belegging en van dividenden die zijn verkregen door tussenkomst van gemeenschappelijke beleggingsfondsen.
15° dividenden uitgekeerd door een vennootschap in de mate dat de belastingplichtige heeft aangetoond dat zij voortvloeien uit de realisatie van de bestanddelen die naar het buitenland zijn overgebracht als gevolg van één van de verrichtingen bedoeld in artikel 18, eerste lid, 2°quater, en tot ten hoogste het bedrag dat in toepassing van die bepaling in hoofde van de belastingplichtige als dividend werd aangemerkt.
Voor de toepassing van het eerste lid, 12°, en artikel 5/1, § 1, derde lid, worden de oudst verkregen inkomsten geacht eerst te zijn uitgekeerd, en worden de inkomsten geacht in België hun belastingregime niet te hebben ondergaan, indien deze buiten het toepassingsgebied van dit Wetboek vallen of krachtens dit Wetboek of een verdrag worden vrijgesteld.
De Koning bepaalt de wijze waarop het bewijs moet worden geleverd dat aan de in het eerste lid, 13°, vermelde voorwaarden wordt voldaan.
De Koning wijzigt desgevallend het in het eerste lid, 14°, vermelde bedrag zodat het na toepassing van artikel 178 gelijk is aan 800 euro voor de inkomsten die worden betaald of toegekend in 2019. Onverminderd de toepassing van artikel 178, blijft het aldus gewijzigde bedrag van toepassing op de inkomsten die vanaf 1 januari 2019 worden betaald of toegekend.
```

### late-payment-act-2002 p-20547e0ba458190aac595e03 (cited by lk-11f7fa4a-050f-4528-a949-15d338adf9cb)

```text
Art. 9.De vordering tot staking, bedoeld in artikel 8, wordt ingesteld op verzoek van :
1° de belanghebbenden;
2° de minister of ministers die voor de betrokken aangelegenheid bevoegd zijn;
3° de beroepsregulerende overheid of een beroepsvereniging of een interprofessionele vereniging met rechtspersoonlijkheid.
[2 De instanties bedoeld in het vorige lid, 3°, kunnen]2 in rechte optreden voor de verdediging van hun statutair omschreven collectieve belangen.
[1 De vordering tot staking ingesteld op verzoek van een in het eerste lid, 3°, bedoelde instantie, kan, afzonderlijk of gezamenlijk, worden ingesteld tegen verscheidene ondernemingen uit dezelfde economische sector of tegen hun professionele verenigingen of interprofessionele verenigingen die gebruik maken dan wel het gebruik aanbevelen van dezelfde of van soortgelijke algemene contractuele bedingen of praktijken.]1
----------
(1)<W 2013-11-22/12, art. 11, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2018-12-21/09, art. 146, 007; Inwerkingtreding : 10-01-2019>
```

### late-payment-act-2002 p-e42fd119ecf9fb9f4d062793 (cited by lk-11f7fa4a-050f-4528-a949-15d338adf9cb)

```text
Art. 10. De vordering tot staking wordt ingesteld en behandeld zoals in kortgeding.
Ze kan worden ingesteld bij verzoekschrift op tegenspraak overeenkomstig de artikelen 1034ter tot 1034sexies van het Gerechtelijk Wetboek. Ze wordt door een advocaat ondertekend.
Het vonnis is uitvoerbaar bij voorraad, niettegenstaande elk rechtsmiddel, en zonder borgtocht.
Elke beslissing wordt binnen acht dagen en door toedoen van de griffier van het bevoegde rechtscollege meegedeeld aan de bevoegde beroepsoverheden en aan de bevoegde ministers.
Bovendien moet de griffier van het rechtscollege waarbij beroep wordt aangetekend tegen dergelijke beslissing, onverwijld de bevoegde beroepsoverheden en de bevoegde ministers daaromtrent inlichten.
```

### late-payment-act-2002 p-788bcc64bb20e674dace1e58 (context by lk-11f7fa4a-050f-4528-a949-15d338adf9cb)

```text
Art. 11. De voorzitter van de bevoegde rechtbank kan bevelen dat zijn beslissing of de samenvatting die hij opstelt, wordt aangeplakt tijdens de door hem bepaalde termijn, zowel buiten als binnen de inrichting van de overtreder en dat zijn vonnis of de samenvatting ervan in kranten of op enige andere wijze wordt bekendgemaakt, dit alles op kosten van de overtreder.
HOOFDSTUK IV. - Slotbepalingen.
```

### late-payment-act-2002 p-3fdf329e8d0269e8a3b7b0b2 (context by lk-11f7fa4a-050f-4528-a949-15d338adf9cb)

```text
Art. 7.Contractuele bedingen die afwijken van de bepalingen van dit hoofdstuk worden door de rechter, op verzoek van de schuldeiser, herzien indien zij, alle omstandigheden in aanmerking genomen, met inbegrip van de goede handelspraktijken en de aard van het produkt of de dienst, een kennelijke onbillijkheid jegens de schuldeiser behelzen, met dien verstande dat de door de rechter bepaalde billijke voorwaarden aan de schuldeiser niet meer rechten kunnen verlenen dan deze waarover hij krachtens de bepalingen van dit hoofdstuk zou beschikken.
Bij de beoordeling van het kennelijke onbillijk karakter in de zin van het vorige lid zal de rechter onder meer nagaan [1 of het contractueel beding een kennelijk onevenwicht schept tussen de rechten en plichten van de partijen ten nadele van de schuldeiser en]1 of de schuldenaar objectieve redenen heeft om af te wijken van de bepalingen van dit hoofdstuk.
[1 Voor de toepassing van het eerste lid worden contractuele bedingen of praktijken die de betaling van interest voor betalingsachterstand uitsluiten, als kennelijk onbillijk beschouwd.
Voor de toepassing van het eerste lid worden contractuele bedingen of praktijken die een vergoeding van invorderingskosten als bedoeld in artikel 6 uitsluiten, vermoed kennelijk onbillijk te zijn.]1
Ieder beding dat strijdig is met de bepalingen van dit artikel wordt voor niet-geschreven gehouden.
----------
(1)<W 2013-11-22/12, art. 9, 004; Inwerkingtreding : 16-03-2013>
HOOFDSTUK III. - Vordering tot staking.
```

### late-payment-act-2002 p-1912915b20b445aedaa71c88 (cited by lk-11f7fa4a-050f-4528-a949-15d338adf9cb)

```text
Art. 8.De voorzitter van de rechtbank van eerste aanleg of, indien de vordering wordt ingesteld tegen [2 ondernemingen als bedoeld in artikel 573, eerste lid, 1°, van het Gerechtelijk Wetboek]2 of hun beroepsverenigingen of interprofessionele verenigingen, de voorzitter van de [3 ondernemingsrechtbank]3, stelt het bestaan vast en beveelt de staking van het gebruik van contractuele bedingen [1 of praktijken]1 die een kennelijke onbillijkheid behelzen in de zin van artikel 7.
----------
(1)<W 2013-11-22/12, art. 10, 004; Inwerkingtreding : 16-03-2013>
(2)<W 2014-03-26/33, art. 10, 005; Inwerkingtreding : 01-07-2014>
(3)<W 2018-04-15/14, art. 252, 008; Inwerkingtreding : 01-11-2018>
```

