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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at 71a16d1787ec422f7412a50b85d1ed81b461c33c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at 71a16d1787ec422f7412a50b85d1ed81b461c33c"
 }
]
```

## lk-057a7bdd-6eee-439e-a260-082dacbcd041

- inputSha256: `2c0989691b43fc159db750035ea1e20b054f09a82dede9435ee30d0059e02c4e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (cited), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-057a7bdd-6eee-439e-a260-082dacbcd041","kind":"financial","title":"The employability budget of art. 39ter of the Employment Contracts Act is EUR 1,840 from 1 January to 31 December 2026 (Belgian Official Gazette notice of 13 November 2025, under art. 131)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e6","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht"},{"id":"e7","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025)."},{"id":"e8","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e9","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht."},{"id":"e10","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 1.892 EUR gebracht"}],"actor":{"text":"Worker dismissed by the employer with a theoretical notice of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Can use a one-off budget of EUR 1,840 for employability measures, instead of the base amount of EUR 1,800.","evidenceIds":["e8","e9","e6","e1"]},"conditions":[{"text":"The conditions and exceptions of art. 39ter apply: dismissal by the employer with a theoretical notice of at least 30 weeks, and no dismissal in a restructuring under the Generation Pact Act (see lk-92a95cf9-b547-4644-a79b-cd465c07e596).","evidenceIds":["e1","e2"]}],"timing":[{"text":"The budget is adjusted every year to the index of conventional wages of white-collar workers of the third quarter; new amounts apply from 1 January of the following year (art. 131). The 2026 amount therefore ends on 31 December 2026.","evidenceIds":["e3","e4","e5"]},{"text":"From 1 January 2027 the FOD WASO (official information, not law) gives EUR 1,892, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e10"]}],"quantities":[{"text":"EUR 1,840.","evidenceIds":["e8","e9","e6"]}],"limitations":["The amount comes from the archived Gazette notice (be-2025203331-gazette-article); the FOD WASO news item gives the same figure. The notice also prints the index formula; this record cites the resulting amount, not the formula.","This record covers 2026 only. From 1 January 2027 the FOD WASO (official information, not law) gives EUR 1,892, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","Neither text says which date decides which yearly amount applies (dismissal, request or use of the budget).","Split on 25 December 2026 from lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2; this record states only the indexed amount for 2026.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e8","e9","e6","e7"],"note":"Date given by the Gazette notice."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e5"],"note":"Exclusive: art. 131 sets a new amount from 1 January of each following year."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2","evidenceIds":["e6"],"note":"Successor for the indexed amount for 2026."}]}
```

## lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2

- inputSha256: `c19e4b0fc4d748f2a76b081a77ab6cae3fe9b28a6c164c799a3b6b4e8aa63ccd`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (cited), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), rva-infoblad-e21-construction-economic/p-f5d704cd7d3c28466829bd67 (context), rva-infoblad-e21-construction-economic/p-a72719a96ed494a959daa741 (cited), rva-infoblad-e21-construction-economic/p-849ce54bc54a0f3f69f90fb4 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2","kind":"financial","title":"Act of 3 July 1978 art. 29: additional allowance of EUR 5 (amount linked to the pivot index of 1 January 2024) per day covered by a temporary-unemployment benefit, except for force majeure, from the first day where the monthly wage does not exceed the threshold (EUR 4,000 in the Act, adjusted yearly under art. 131) and otherwise from the 27th day in the same year with the same employer (construction; RVA E21 amounts marked as guidance)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht,"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt,"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51,"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht."},{"id":"e17","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"bijkomende toeslag van 5,20 euro per dag (geïndexeerde bedrag, geldig vanaf 1 februari 2025) voor elke dag die gedekt wordt door een tijdelijke werkloosheidsuitkering:"},{"id":"e18","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"indien het bruto maandloon van uw arbeiders niet hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de eerste werkloosheidsdag voor elke dag gedekt door een tijdelijke werkloosheidsuitkering;"},{"id":"e19","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"indien het bruto maandloon van uw arbeiders hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de 27ste dag tijdelijke werkloosheid in hetzelfde kalenderjaar bij dezelfde werkgever. Voor de telling van de tijdelijke werkloosheidsdagen wordt geen rekening gehouden met de dagen tijdelijke werkloosheid wegens overmacht."},{"id":"e20","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"U moet deze toeslag betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e21","sourceId":"rva-infoblad-e21-construction-economic","passageId":"p-a72719a96ed494a959daa741","quote":"(*) Uitzondering: u moet deze toeslag niet betalen indien door een cao bij tijdelijke werkloosheid een percentage van het loon wordt gewaarborgd waardoor uw arbeiders een supplement ontvangen dat ten minste gelijk is aan de bijkomende toeslag."},{"id":"e22","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e23","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"c) 4.000 EUR, bedoeld bij artikel 29 (dat overeenstemt met een basisbedrag van 1.551,77 EUR op 1 januari 1985), op 4.284 EUR gebracht."},{"id":"e24","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 4.404 EUR gebracht."}],"actor":{"text":"Every worker (manual or white-collar, in any sector, including construction) whose employment contract is suspended and who is entitled to temporary-unemployment benefits, except where the suspension is for force majeure; and the worker's employer.","evidenceIds":["e1"]},"action":{"text":"The worker is entitled to an additional allowance of EUR 5 for each day covered by a temporary-unemployment benefit, on top of the statutory or agreed supplements of art. 51 § 8 and art. 77/4 § 7; the employer pays it unless a generally binding collective agreement charges it to the subsistence security fund (art. 29, first and third paragraphs). E21 states the same for construction workers.","evidenceIds":["e1","e2","e6","e11","e17","e20"]},"conditions":[{"text":"From the first day if the monthly wage does not exceed the threshold; if it exceeds the threshold, once the worker has more than 26 days of temporary unemployment in the same year with the same employer, for each covered day from the 27th day, days of temporary unemployment for force majeure not counted (art. 29, first paragraph). E21 states the same, with 'calendar year'.","evidenceIds":["e2","e3","e4","e18","e19"]}],"exceptions":[{"text":"Not due by the employer where the worker benefits from a collective agreement guaranteeing, in temporary unemployment, a percentage of the wage that gives at least the amount due under the first paragraph (art. 29, fourth paragraph). E21 states the same exception.","evidenceIds":["e7","e21"]},{"text":"Not due by the employer where a generally binding collective agreement charges it to the subsistence security fund (art. 29, third paragraph). For PC 124 no archived generally binding agreement was found that does so: the PC 124 agreement of 5 February 2026 (generally binding by royal decree of 22 October 2026) organises the art. 51 § 8 supplement and does not mention art. 29.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 29 was inserted by the Act of 5 November 2023 (art. 21) and amended by the Act of 22 December 2023 (arts. 100 and 101), all in force 1 January 2024; its inclusion in the yearly wage adjustment of art. 131 is in force from the same date.","evidenceIds":["e8","e9","e10","e15"]}],"quantities":[{"text":"Allowance: EUR 5 a day, linked to the pivot index in force on 1 January 2024 and raised or lowered under the Act of 2 August 1971 (art. 29, second paragraph). Guidance only (E21): EUR 5.20 a day as the indexed amount from 1 February 2025; the indexed amount at a later date is in no archived text and stays unknown.","evidenceIds":["e2","e5","e17"]},{"text":"Wage threshold: EUR 4,000 a month in the Act; art. 131 adjusts the wage amounts of art. 29 every year to the index of conventional wages for employees of the third quarter, the new amounts being published in the Gazette and taking effect on 1 January of the following year. From 1 January 2026 the amount is EUR 4,284 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331)); the FPS Employment news item gives the same figure. From 1 January 2027 the FOD WASO (official information, not law) gives EUR 4,404, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. Guidance only: E21 uses EUR 4,155 (the leaflet of 18 March 2025, so the 2025 amount). How art. 131's 1985 base-index formula is applied to an amount introduced in 2024 is not stated in the Act.","evidenceIds":["e2","e3","e12","e13","e14","e18","e16","e22","e23","e24"]}],"limitations":["Binding texts read: arts. 29 and 131 of the Act of 3 July 1978 (Justel consolidated text updated to 15 June 2026); the PC 124 agreement of 5 February 2026 as annexed to the royal decree of 22 October 2026 was searched for art. 29 and the allowance without result; an empty search does not prove that no other generally binding agreement charges it to a fund.","Guidance sources: RVA/ONEM employer leaflet E21 (rva-infoblad-e21-construction-economic, INSTRUCTION, update of 18 March 2025) and the FPS Employment notice of 24 November 2025 on the wage amounts from 1 January 2026 (fod-waso-employment-contracts-amounts-2026-01-01, INSTRUCTION). Neither is law. The threshold for 2026 comes from the Gazette notice; the indexed amount of the EUR 5 allowance stays unknown here.","Related record: lk-82b067c1-a315-410e-8251-29fd9f09288d (RVA T66 guidance with the same Act provisions); the art. 51 § 8 supplement in PC 124 is in lk-829a947b-1d97-4472-94db-ac9edd53818f.","For Flie: supplements are payroll items; Flie can at most count temporary-unemployment days per category as unvalidated company data.","LR5 improvement 2026-12-16: created by splitting lk-86a57bd3-b162-4802-890d-6788f9fc1cbd after two blind Opus initial reviews (run-lr5-opus-w14-955a-a and -b, 16 December 2026); it states art. 29 on the binding text, with the threshold's yearly adjustment under art. 131 and the leaflet's indexed figures as guidance only.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-86a57bd3-b162-4802-890d-6788f9fc1cbd","evidenceIds":["e17","e18","e19","e20","e21"],"note":"Atomic successor: the art. 29 additional allowance (the original's evidence e3 to e7), rebuilt on arts. 29 and 131."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e22","e23","e16","e8","e9","e10","e15"],"note":"The record states the wage threshold of EUR 4,284, which the Gazette notice of 13 November 2025 sets from 1 January 2026; that is the latest start among the parts stated. Art. 29 of the Act of 3 July 1978 itself applies from 1 January 2024, with lower thresholds in 2024 and 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rule. Art. 131 of the Act adjusts the threshold each 1 January, so the 2026 figure of EUR 4,284 holds until 31 December 2026; the 2027 notice is not archived."},"verifiedOn":"2026-12-29"}}
```

## lk-33499f3f-cf77-478a-965e-f6251b246055

- inputSha256: `075441f45f4e0838c793dce61e5d3415206107e4079f4a15bd97cf472dd03c02`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-4cd7c04021223aecd74b5524 (context), employment-contracts-act-1978/p-c9caaca4f9d198e00dbe85e2 (cited), employment-contracts-act-1978/p-41a4f362b8056ac07e725614 (context), employment-contracts-act-1978/p-f1402f477e596ee006c5045d (context), employment-contracts-act-1978/p-e900bc22f5372b9d493768e1 (cited), employment-contracts-act-1978/p-08ecacc5661819c036aa87de (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33499f3f-cf77-478a-965e-f6251b246055","kind":"threshold","title":"Arbitration clause valid only for senior employees above an indexed annual wage threshold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-e900bc22f5372b9d493768e1","quote":"De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-c9caaca4f9d198e00dbe85e2","quote":"<KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e7","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e8","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het arbitragebeding van bedienden;"},{"id":"e9","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e10","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"b) 32.200 EUR, bedoeld bij de artikelen 65 en 69, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 88.895 EUR gebracht."},{"id":"e11","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"De nieuwe bedragen op 01/01/2027 zullen zijn:\n45.692 euro,\n91.384 euro."}],"actor":{"text":"Employer and white-collar employee.","evidenceIds":["e1"]},"action":{"text":"An arbitration clause, otherwise excluded by article 13, is valid only for an employee earning above the threshold who is in charge of day-to-day management or has comparable management responsibility for a division or business unit.","evidenceIds":["e1","e3","e4"]},"quantities":[{"text":"Annual wage above EUR 32,200 (base amount, indexed). It is EUR 88,895 from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331), which names art. 69). The federal employment service (FOD WASO; official information, not law) confirms that the amounts decide, among other things, whether an arbitration clause for white-collar employees is lawful. From 1 January 2027 the FOD WASO (official information, not law) gives two yearly amounts, EUR 45,692 and EUR 91,384, without saying which provision each belongs to, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. The last amount in the archived text of the Act itself is EUR 66,441, from 1 January 2016.","evidenceIds":["e1","e2","e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Article 69, with article 13. The amounts change each year on 1 January; the archived Gazette notice covers 2026 only.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","The proposition is linked to REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) because it concerns arbitration clauses in employment contracts of senior white-collar employees."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-01-01","evidenceIds":["e5","e6"],"note":"Start of the wording with the base amount of EUR 32,200 in art. 69. The exception itself is older: the archived text also notes a change of art. 69 by a royal decree of 14 December 1984, but gives no start date for it. The indexed amounts have their own yearly start dates (see quantities). Art. 13 is older: the Act has been in force since 1 September 1978."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-504ab0db-b3cd-4992-a3ab-babb82100402

- inputSha256: `cab36182a2f55956c722e27115888b9b7d93f317f2a5f5afc01aa1bf774b5614`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-b8d00c6820f4e740a4088899 (context), employment-contracts-act-1978/p-79d7e5f02b18b8787d0530d2 (cited), employment-contracts-act-1978/p-fd994e92c6b8e4c23f983959 (cited), employment-contracts-act-1978/p-8bc7b51d1c3b2a050cdc2cdb (context), employment-contracts-act-1978/p-2fbf286b61b3b41a9aec17d4 (cited), employment-contracts-act-1978/p-0046eb510e0efb9291f79a08 (context), employment-contracts-act-1978/p-45afdad22fd4bd8305d241e2 (context), employment-contracts-act-1978/p-7624e41109c28d34f01f6afb (cited), employment-contracts-act-1978/p-f347f80fa509adfc5c59ed7e (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-504ab0db-b3cd-4992-a3ab-babb82100402","kind":"threshold","title":"Commercial representative non-compete: void below an indexed wage threshold, otherwise limited, written, with a lump sum capped at three months' wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"In de overeenkomsten waarin het jaarlijks loon ((16.100) EUR) niet te boven gaat, wordt het concurrentiebeding als onbestaande beschouwd."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"is de geldigheid van elk concurrentiebeding afhankelijk van de drievoudige voorwaarde dat het betrekking heeft op soortgelijke activiteiten, niet verder reikt dan twaalf maanden en beperkt is tot het gebied waarbinnen de handelsvertegenwoordiger zijn activiteit uitoefent."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"Het concurrentiebeding moet op straffe van nietigheid schriftelijk worden gesteld."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-2fbf286b61b3b41a9aec17d4","quote":"De forfaitaire vergoeding waarin de overeenkomst voorziet in geval van schending van het concurrentiebeding, mag niet hoger zijn dan een som gelijk aan drie maanden loon."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-2fbf286b61b3b41a9aec17d4","quote":"De werkgever kan evenwel een hogere vergoeding eisen, mits hij het bestaan en de omvang van het nadeel bewijst."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"aan de overeenkomst een einde wordt gemaakt door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-79d7e5f02b18b8787d0530d2","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-fd994e92c6b8e4c23f983959","quote":"<W 2013-12-26/08, art. 20, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-7624e41109c28d34f01f6afb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e11","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e12","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e15","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e16","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"a) 16.100 EUR, bedoeld bij de artikelen 22bis, 65 en 104, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 44.447 EUR gebracht;"},{"id":"e17","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"De nieuwe bedragen op 01/01/2027 zullen zijn:\n45.692 euro,\n91.384 euro."}],"actor":{"text":"Employer and commercial representative agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"The clause is deemed non-existent at or below the threshold; above it, it is valid only for similar activities, at most twelve months and the representative's territory, and only in writing.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the representative for urgent reason.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Threshold EUR 16,100 a year (base amount, indexed each 1 January under art. 131): EUR 44,447 from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331), which names art. 104). From 1 January 2027 the FOD WASO (official information, not law) gives two yearly amounts, EUR 45,692 and EUR 91,384, without saying which provision each belongs to, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. The last amount in the archived text of the Act itself is EUR 33,221, from 1 January 2016.","evidenceIds":["e1","e2","e12","e13","e14","e15","e16","e17"]},{"text":"Contractual lump sum for breach at most three months' wage; more only if the employer proves the damage.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The extractor renders legacy-encoded characters as U+FFFD; quotes keep the extracted characters. Read the original with its declared encoding before independent review.","Articles 104 and 106. The amounts change each year on 1 January; the archived Gazette notice covers 2026 only.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Art. 105 (p-8bc7b51d1c3b2a050cdc2cdb): a non-compete clause raises a presumption in favour of the representative that he or she brought in clients; the employer can prove the contrary. This record does not state the consequences of that presumption."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9","e10","e11"],"note":"Start of the current rule wording of art. 104. The rule on the first six months applies to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 20 and 112). The indexed amounts have their own yearly start dates (see quantities)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1

- inputSha256: `877861c044c418bf7c45f532a5ec6de80c5394b9699e91d9842852bbeb311b4f`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (context), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (cited), subcontracting-act-2024-05-15/p-1deed6bd109dfc19ea25614a (cited), subcontracting-act-2024-05-15/p-281147da8d5991ef81f293d4 (cited), subcontracting-act-2024-05-15/p-ee8edb3763b03a3aeaf9a89a (context), employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (cited), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (context), unified-status-act-2013-12-26/p-8625fb7fc8534d711469c8a2 (context), unified-status-act-2013-12-26/p-feaec25a417a101fad006eb9 (cited), unified-status-act-2013-12-26/p-b11c385528a7dd98e713336d (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-30d26be42ffcabbbb390ff23 (context), labour-act-2026-05-18/p-8a0f7a3ef613eb49b427f769 (cited), labour-act-2026-05-18/p-7ae0356ddb5dfc79a6e21ecd (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1","kind":"amendment","title":"Employment Contracts Act art. 39ter (replaced): EUR 1,800 (base amount, indexed yearly) employability budget for dismissed employees with a notice of at least 30 weeks (Act of 15 May 2024, art. 139)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-281147da8d5991ef81f293d4","quote":"tot een maximumbedrag dat overeenstemt met het eenmalig forfaitair budget"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen."},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld."},{"id":"e11","sourceId":"unified-status-act-2013-12-26","passageId":"p-feaec25a417a101fad006eb9","quote":"Per bedrijfstak dient tegen uiterlijk 1 januari 2019 in het paritair comit"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-feaec25a417a101fad006eb9","quote":"voor het resterende derde, maatregelen die de inzetbaarheid van de werknemer op de arbeidsmarkt verhogen."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1deed6bd109dfc19ea25614a","quote":"In artikel 131, tweede lid, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 november 2023, worden de woorden"},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"of op de met dat gedeelte overeenstemmende opzeggingsvergoeding"},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"in paragraaf 2, tweede lid, worden de woorden \"op het loon\" opgeheven;"},{"id":"e20","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"in paragraaf 5 worden de woorden \"binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan\" vervangen door de woorden \"voor 1 juni 2026\"."},{"id":"e21","sourceId":"labour-act-2026-05-18","passageId":"p-8a0f7a3ef613eb49b427f769","quote":"Inwerkingtreding : 11 juni 2026"},{"id":"e22","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e23","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht."},{"id":"e24","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 1.892 EUR gebracht"}],"actor":{"text":"An employee dismissed by the employer with a theoretical notice period of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Is entitled to a one-off flat budget for employability-enhancing measures (EUR 1,800 base amount, indexed yearly; see quantities), financed by employer contributions on part of the notice period; the National Employment Office reimburses actual costs up to that budget.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Where notice is worked, the employee may be absent with pay from the start of the notice period to follow the measures.","evidenceIds":["e3"]},{"text":"An employee dismissed with an indemnity in lieu of notice must remain available for the employability measures offered, until starting a new employment or self-employed activity (art. 39ter, § 3, fourth paragraph, consolidated text).","evidenceIds":["e10"]},{"text":"History: the earlier art. 39ter, inserted by art. 92 of the unified-status Act of 26 December 2013, asked each sector to provide by collective agreement, by 1 January 2019 at the latest, a dismissal package of two thirds notice and one third employability measures for a notice of at least 30 weeks; the Act of 15 May 2024 replaced it by the flat budget.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Not applicable to employees dismissed in a restructuring under art. 31 of the Act of 23 December 2005.","evidenceIds":["e4"]},{"text":"An employee who follows a transition trajectory under art. 37/13 has no right to paid absence for these measures during that trajectory (§ 3, third paragraph).","evidenceIds":["e6"]}],"timing":[{"text":"Art. 39ter in this wording is in force from 1 April 2025 (Justel annotation to the consolidated Employment Contracts Act, updated to 15 June 2026); the Act of 18 May 2026 (labour provisions, art. 10, in force 11 June 2026) changed only § 2, second paragraph, and the date of the evaluation in § 5: in § 2, second paragraph, it deleted the words 'op het loon', so the text no longer says that the employer contributions for the part of a worked notice above two thirds are withheld 'on the wage' (the French text replaces 'déduites' by 'retenues'), and in § 5 it replaced the two-year evaluation term by 'voor 1 juni 2026'.","evidenceIds":["e8","e9","e19","e20"]}],"quantities":[{"text":"EUR 1,800 is the base amount of the budget in art. 39ter, § 1 (the King may change it). It is financed by the employer contributions due on the part of the theoretical notice that exceeds two thirds of the notice, that threshold being at least 26 weeks (so the part above two thirds of the notice or above 26 weeks, whichever of the two is longer), or on the matching part of an indemnity in lieu of notice.","evidenceIds":["e1","e2","e7","e18"]},{"text":"Yearly indexation: art. 131, second and third paragraphs, of the Employment Contracts Act, as amended by art. 140 of the Act of 15 May 2024 (in force 1 April 2025), adjusts the budget determined by or under art. 39ter, § 1, every year to the index of conventional wages of white-collar workers of the third quarter; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the year after their adjustment. From 1 January 2026 it is EUR 1,840 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331)). From 1 January 2027 the FOD WASO (official information, not law) gives EUR 1,892, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e13","e14","e15","e16","e17","e22","e23","e24"]}],"limitations":["Amending Act of 15 May 2024 as archived from Justel (Gazette 21 June 2024), now checked against the consolidated Employment Contracts Act (employment-contracts-act-1978, Justel text updated to 15 June 2026), which shows the replaced art. 39ter in force from 1 April 2025 and amended only by art. 10 of the Act of 18 May 2026 on labour provisions.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Chapter in force on a date set by the King and at the latest 1 April 2025 (art. 143 of the Act); the Justel annotation confirms 1 April 2025 for art. 39ter. Art. 143 applies the chapter to dismissals from its entry into force.","Relevant only if Flie records absences during notice; Flie does not compute notice periods.","Second-reader check 2026-12-08: the paid-absence condition left out the exception in § 3, third paragraph (no paid absence during a transition trajectory under art. 37/13); it was added as an exception with quote e6. Also not recorded as claims: an employee dismissed with an indemnity in lieu of notice must stay available for the measures offered (§ 3, fourth paragraph), and art. 143 applies the chapter to dismissals from its entry into force.","Follow-up 2026-12-10: the 'later amendments not checked' point is settled against the consolidated Employment Contracts Act (updated to 15 June 2026): one later amendment, by the Act of 18 May 2026 (labour-act-2026-05-18, art. 10, from 11 June 2026), to § 2, second paragraph, and § 5; the EUR 1,800 and the other quoted rules are unchanged. The unified-status Act of 26 December 2013 (unified-status-act-2013-12-26, art. 92) gives the former sectoral regime, recorded as history. CBA 82 and the Act of 5 September 2001 (nlc-cba-82-outplacement-45-plus, employment-rate-outplacement-act-2001-09-05) concern the separate outplacement right, which art. 39ter names as one possible measure; they were not used as evidence here. The Act of 3 June 2026 on notice periods (notice-periods-act-2026-06-03, in force 1 August 2026) rewrites the art. 37/2 scales for short seniority only (the employer scale it replaces runs up to five years, at most fifteen weeks), so it does not change art. 39ter or its 30-week threshold.","LR5 improvement 2026-12-11: EUR 1,800 is now stated as the base amount, with the yearly indexation of art. 131, second and third paragraphs, of the Employment Contracts Act (inserted for this budget by art. 140 of the Act of 15 May 2024; consolidated art. 131, p-64839e5c2bc0c718cd0ff6dd) as a separate quantity. The 2026-12-10 follow-up remark that 'the EUR 1,800 ... [is] unchanged' concerns the wording of art. 39ter, not the amount due. The Gazette notice of the 2026 amount was archived on 25 December 2026 and is now cited; it gives EUR 666.67 as the matching base amount on 1 January 1985. Art. 131, third paragraph, still defines the base amount as the amount in force on 1 January 1985 and the starting index as that of the third quarter of 1984.","LR5 improvement 2026-12-11 (re-review): reworded the financing base in the first quantity. Art. 39ter, § 2 ('dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken') attaches the 26-week minimum to the two-thirds threshold, not to the financed part; the earlier wording 'exceeding two thirds of it, at least 26 weeks' could be read as a part of at least 26 weeks.","LR5 improvement 2026-12-11 (second re-review): the timing entry now states what art. 10 of the Act of 18 May 2026 (labour-act-2026-05-18, p-f8b8c21d2b3ecefc6036adf2, e19-e20; consolidated in p-20783b362f9a378287671cab as 'ingehouden [2 ...]2' and '[2 voor 1 juni 2026]2') changed. The Act of 15 May 2024 wording in p-cb1643e119db2f18ea0fb3c0 still reads 'ingehouden op het loon'. Who bears those contributions after the deletion is not stated in the archived text and is not recorded as a claim."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e9","e8","e21"],"note":"Start of the latest wording that this record states: art. 10 of the Act of 18 May 2026 changed § 2 and § 5 of art. 39ter. The right to the budget of EUR 1,800 and its yearly indexation are older: they apply from 1 April 2025, to dismissals from that date (art. 143 of the Act of 15 May 2024; Justel)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82b067c1-a315-410e-8251-29fd9f09288d

- inputSha256: `e532619386ca6f8301984c93403ff71967e12d46cefd38910dd3c1d0c46a24c9`
- dependencyDigests: `{}`
- passages: rva-temporary-unemployment-wage-ceiling-t66/p-77a5d4c15cc277916d26ea88 (context), rva-temporary-unemployment-wage-ceiling-t66/p-0a11205bdfa64dbc42859f72 (cited), rva-temporary-unemployment-wage-ceiling-t66/p-21128e7e785526e33b96000b (context), employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (cited), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (context), employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-bcad87965378cd70d1d1d41e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-ab474cfd3cc8fbfc187a0722 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-2278a1d7feb7f14b6f3e023d (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-5d3e6c0d481ab798eb129a96 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-14ee0df5c90e16f0410052f6 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-8fafc9570489895d4a059535 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-66ddfb44c7d0cad29350e9a2 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82b067c1-a315-410e-8251-29fd9f09288d","kind":"reference","title":"RVA leaflet T66 (guidance, not law) on the employer supplements during temporary unemployment, mapped to the Act of 3 July 1978: art. 51, section 8 (manual workers on technical-disruption, bad-weather or economic unemployment, at least EUR 2 a day) and art. 29 (EUR 5 a day, index-linked, any temporary unemployment except force majeure); the binding rules are held in their own records","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Si vous êtes un ouvrier et vous êtes mis en chômage temporaire pour accident technique, intempéries ou manque de travail pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire."},{"id":"e2","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant minimal du supplément s'élève à 2 € par jour de chômage."},{"id":"e3","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge d’un fonds de sécurité d’existence."},{"id":"e4","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"l’article 29 de la loi du 3 juillet 1978 relative aux contrats de travail prévoit que vous avez (*)droit à une indemnité supplémentaire de 5 € (montant de base non indexé) pour chaque jour couvert par une allocation de chômage temporaire"},{"id":"e5","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant de base de 5 € est lié à l'indice-pivot en vigueur au 1er janvier 2024."},{"id":"e6","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Vous avez droit à ce supplément pour tous les types de chômage temporaire, à l’exception du chômage temporaire pour force majeure."},{"id":"e7","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Si votre salaire mensuel brut n’est pas supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du premier jour de chômage"},{"id":"e8","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"vous avez droit à ce supplément à partir du 27e jour de chômage temporaire dans la même année calendrier et auprès du même employeur."},{"id":"e9","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Pour le comptage des jours de chômage temporaire, l’on ne tient pas compte des jours de chômage temporaire pour force majeure."},{"id":"e10","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge du Fonds de sécurité d’existence."},{"id":"e11","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"(*) Exception : Votre employeur ne doit pas payer ce supplément si une CCT garantit un pourcentage du salaire en cas de chômage temporaire"},{"id":"e12","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant minimal du supplément s'élève à 5 € par jour de chômage."},{"id":"e13","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"La Commission des plans d’entreprise peut autoriser une dérogation au montant minimum de 5 €, mais celui-ci ne peut pas être inférieur à 2 € par jour."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e22","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3"},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester"},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e26","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-ab474cfd3cc8fbfc187a0722","quote":"De vergoeding bedoeld in artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten (hierna \"wettelijke vergoeding\" genoemd) wordt uitbetaald door"},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e28","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"betaalt de werkgever de wettelijke vergoeding aan de arbeider."},{"id":"e29","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"De door de werkgever te betalen vergoeding bedraagt minimum 2 EUR per dag tijdelijke werkloosheid."},{"id":"e30","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-5d3e6c0d481ab798eb129a96","quote":"vordert Constructiv van de werkgever, binnen de perken zoals hierna bepaald, de terugbetaling van de bij artikel 13 bedoelde wettelijke vergoedingen"},{"id":"e31","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-5d3e6c0d481ab798eb129a96","quote":"Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);"},{"id":"e32","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-8fafc9570489895d4a059535","quote":"15 EUR/dag vanaf de 36ste tot en met de 44ste dag"},{"id":"e33","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-8fafc9570489895d4a059535","quote":"30 EUR/dag vanaf de 45ste tot en met de 60ste dag."},{"id":"e34","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e37","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e38","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e39","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"c) 4.000 EUR, bedoeld bij artikel 29 (dat overeenstemt met een basisbedrag van 1.551,77 EUR op 1 januari 1985), op 4.284 EUR gebracht."},{"id":"e40","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 4.404 EUR gebracht."}],"actor":{"text":"Worker on temporary unemployment, to whom leaflet T66 is addressed; the payment duties it describes fall on the employer under arts. 29 and 51, section 8, of the Act, unless a generally binding agreement charges the subsistence-security fund.","evidenceIds":["e1","e17","e27"]},"action":{"text":"Reference record, stating no rule of its own. The leaflet tells the worker of two supplements on top of the temporary-unemployment benefit, and both match the Act: the supplement of art. 51, section 8 (at least EUR 2 per day not worked, also for arts. 49 and 50) and the additional allowance of art. 29 (EUR 5 per day covered by a temporary-unemployment benefit). The binding rules lead and are held as atomic records: art. 51, section 8, in lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4 and, for joint committee 124, lk-829a947b-1d97-4472-94db-ac9edd53818f; art. 29 in lk-ac81ed72-edfd-432d-9177-a8d669016410 and lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2; the white-collar supplement of art. 77/4, section 7, in lk-5d00c73c-8c45-4903-be37-16048a905d2f.","evidenceIds":["e1","e2","e4","e19","e20","e14"]},"conditions":[{"text":"Art. 51, section 8 (binding): the manual worker is entitled to a supplement of at least EUR 2 per day not worked, also where art. 49 or art. 50 applies; the employer pays it unless a generally binding agreement charges the subsistence-security fund. Leaflet T66 states the same EUR 2 minimum and fund exception for manual workers on technical-disruption, bad-weather or economic unemployment.","evidenceIds":["e19","e20","e27","e1","e2","e3"]},{"text":"Art. 29 (binding, in force from 1 January 2024): every worker entitled to temporary-unemployment benefits, except for force majeure, is entitled to EUR 5 per covered day, linked to the pivot index of 1 January 2024; from the first day where the monthly wage does not exceed EUR 4,000 (adjusted yearly under art. 131), otherwise from the 27th day of temporary unemployment in the same year with the same employer, force-majeure days not counted. Leaflet T66 states the same base amounts and counting, with 'calendar year'.","evidenceIds":["e14","e15","e16","e21","e4","e5","e6","e7","e8","e9"]},{"text":"Joint committee 124, from 1 October 2025 to 30 September 2027 (agreement of 5 February 2026, made generally binding by the royal decree of 22 October 2026): the art. 51, section 8 'statutory indemnity' is paid by the payment institutions named in Constructiv's statutes within the agreement's limits (art. 13); for days of suspension under arts. 49, 50 or 51 for which Constructiv pays neither a frost or construction allowance nor the statutory indemnity, the employer pays it, at least EUR 2 a day (art. 14, c); detail in lk-829a947b-1d97-4472-94db-ac9edd53818f. No archived generally binding agreement was found that charges the art. 29 allowance to the sector fund; this rests on a search of the saved agreement only, so whether any other agreement does so stays unknown.","evidenceIds":["e26","e28","e29","e17","e34"]},{"text":"Joint committee 124, recovery, from 1 October 2025 to 30 September 2027 (agreement of 5 February 2026, art. 15): Constructiv recovers from the employer the statutory indemnities its payment institutions paid where more than 24 days of bad-weather or more than 24 days of economic unemployment (six-day week) were indemnified in the service year, frost periods not counted, and for economic unemployment adds EUR 15 a day from the 36th to the 44th day and EUR 30 a day from the 45th to the 60th day. So in construction the employer may bear the art. 51, section 8 cost even where the fund pays it first.","evidenceIds":["e30","e31","e32","e33","e34"]}],"exceptions":[{"text":"Art. 51, section 8, and art. 29: the employer does not pay where a collective agreement made generally binding by the King charges the payment to the subsistence-security fund (for joint committee 124 see the conditions on arts. 13 to 15 of the agreement of 5 February 2026). Leaflet T66 states the same fund exception for both supplements.","evidenceIds":["e27","e17","e3","e10"]},{"text":"Art. 29 only: the allowance is not due by the employer where the worker is covered by a collective agreement guaranteeing, during temporary unemployment, a wage percentage that gives at least the art. 29 amount. Leaflet T66 states the same exception.","evidenceIds":["e18","e11"]}],"timing":[{"text":"The PC 124 agreement applies from 1 October 2025 to 30 September 2027. Under art. 32 of the Act of 5 December 1968 the royal decree making it generally binding takes effect from the agreement's entry into force but never more than one year before its publication; the publication date (Belgian Official Gazette of 12 November 2026) and the resulting binding date are recorded in lk-829a947b-1d97-4472-94db-ac9edd53818f.","evidenceIds":["e34","e35","e36"]}],"quantities":[{"text":"Art. 51, section 8: at least EUR 2 per day (manual workers). Art. 29: EUR 5 base per day; EUR 4,000 base wage threshold; 27th day. Leaflet T66 adds, for white-collar employees on economic suspension (art. 77/4, section 7; record lk-5d00c73c-8c45-4903-be37-16048a905d2f), a minimum of EUR 5 a day, not below EUR 2 a day with a derogation; that point is guidance here.","evidenceIds":["e19","e14","e15","e12","e13"]},{"text":"The two art. 29 amounts move by different rules in the saved Act. The wage threshold is one of the wage amounts that art. 131 adjusts every year to the index of conventional wages for employees, with effect on 1 January; it is EUR 4,284 a month from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331); the FOD WASO news item gives the same figure). That figure holds only for 2026. From 1 January 2027 the FOD WASO (official information, not law) gives EUR 4,404, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. The EUR 5 allowance follows the pivot index under art. 29, second paragraph.","evidenceIds":["e22","e23","e24","e25","e38","e39","e40"]}],"limitations":["Research package rq-68a7c4110bd34d95671d22794ad5825d (p-0a11205bdfa64dbc42859f72).","Source type: RVA/ONEM worker information sheet T66 on the amount of the temporary-unemployment allowance, with the wage ceiling indexed on 1 September 2026; administrative guidance, not legislation.","9 December 2026, archived texts: the art. 29 wage threshold is adjusted yearly under art. 131 of the Act of 3 July 1978 (now cited), which the earlier note missed; the amount from 1 January 2026, EUR 4,284, is set in the Gazette notice of 13 November 2025 (be-2025203331-gazette-article, archived on 25 December 2026). Related existing proposition lk-86a57bd3-b162-4802-890d-6788f9fc1cbd (Dutch E21) and the French E21 page (p-0ab3c62d798a1b56f188197f) state EUR 4,155 and EUR 5.20 per day from 1 February 2025; that is the 2025 threshold, not a different reading. T66 and art. 29 give only the base amounts. The indexed amount of the EUR 5 allowance on a given date after 1 February 2025, in particular after the indexation of 1 September 2026, is in no saved text: the FOD WASO notice and the RVA amounts page (rva-temporary-unemployment-amounts) do not state it.","9 December 2026, archived texts: arts. 29, 51, § 8 and 131 of the Act of 3 July 1978 were read in the saved consolidated text and are cited; art. 77/4, § 7 (employees) was read as context. For PC 124, the sector CAO of 5 February 2026 was first read in an OCR copy (pc124-cao-2026-02-05-supplementary-unemployment-allowances, existing proposition lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7) and is now confirmed against the Gazette annex of the royal decree of 22 October 2026 (pc124-supplementary-unemployment-cao-binding-2026-10-22, now cited): it organises payment of the art. 51, § 8 indemnity and does not mention art. 29. An empty search does not prove that no other generally binding agreement charges the art. 29 allowance to a fund.","For Flie: supplements are payroll items; Flie can at most count temporary-unemployment days per category as unvalidated company data.","Reference record: each binding rule has its own record (see the action). It was not split, because that would only repeat those records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e38","e39","e22","e21","e34","e37"],"note":"Latest start among the parts stated: the wage threshold of EUR 4,284 (Gazette notice of 13 November 2025). Art. 29 of the Act applies from 1 January 2024, art. 51, section 8, from 1 January 2012 and the PC 124 agreement from 1 October 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rules of the Act. Two parts do end: the threshold of EUR 4,284 on 31 December 2026 (art. 131) and the PC 124 agreement on 30 September 2027."},"verifiedOn":"2026-12-29"}}
```

## lk-92a95cf9-b547-4644-a79b-cd465c07e596

- inputSha256: `feaba5e45e0b7e13d29ad37c877105dd6c6aed95d8b433e212e9d6fe24748b2e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-ea7c083b2db29a66dfed7fe5 (context), employment-contracts-act-1978/p-20783b362f9a378287671cab (cited), employment-contracts-act-1978/p-d4d34dbfd942098e8af3e421 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92a95cf9-b547-4644-a79b-cd465c07e596","kind":"financial","title":"Employability budget (EUR 1,800 base amount, indexed yearly) for workers dismissed by the employer with a theoretical notice of at least 30 weeks, financed by employer contributions on the part of the theoretical notice beyond two thirds of it and in any case beyond 26 weeks (Employment Contracts Act, art. 39ter, since 1 April 2025)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken"},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten."},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-20783b362f9a378287671cab","quote":"de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn"},{"id":"e14","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e15","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht."},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 1.892 EUR gebracht"}],"actor":{"text":"Worker dismissed by the employer with a theoretical notice of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Is entitled to a one-off budget for employability measures, requested from the RVA/ONEM; may be absent with pay during notice to follow the measures.","evidenceIds":["e1","e3","e5"]},"exceptions":[{"text":"Not for dismissals in a restructuring under the Generation Pact Act.","evidenceIds":["e4"]},{"text":"No paid absence for these measures during a transition path under art. 37/13 (§ 3, third paragraph).","evidenceIds":["e13"]}],"timing":[{"text":"Article 39ter in this wording was replaced by the Act of 15 May 2024, art. 139, in force 1 April 2025 per the archived footnote; the Act of 18 May 2026, art. 10 (in force 11 June 2026 per the archived footnote), changed only the wording of § 2, second paragraph, and the evaluation date in § 5, not the budget, its 30-week threshold or its financing.","evidenceIds":["e7","e12"]},{"text":"The indexed budget amounts take effect on 1 January of the year after their adjustment (art. 131).","evidenceIds":["e10"]}],"quantities":[{"text":"EUR 1,800 is the base amount of the budget in art. 39ter, § 1 (the King may raise or lower it). It is financed by the employer social contributions due on the part of the theoretical notice beyond two thirds of the notice, that threshold being at least 26 weeks (for a 30-week notice: the part beyond 26 weeks, i.e. 4 weeks), or on the matching part of an indemnity in lieu of notice; the RSZ withholds these contributions and transfers them to the RVA.","evidenceIds":["e1","e2","e6"]},{"text":"Yearly indexation: art. 131, second paragraph, of the same Act, as amended by the Act of 15 May 2024, art. 140 (in force 1 April 2025), adjusts the budget determined by or under art. 39ter, § 1, every year to the index of conventional wages of white-collar workers of the third quarter; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the following year. From 1 January 2026 it is EUR 1,840 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331); see lk-057a7bdd-6eee-439e-a260-082dacbcd041). From 1 January 2027 the FOD WASO (official information, not law) gives EUR 1,892, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e8","e9","e10","e11","e14","e15","e16"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","An evaluation was due before 1 June 2026 (§ 5); its outcome is not in the archive.","The same article is also recorded, from the amending Act, in lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1.","Split on 25 December 2026 from lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2; this record states only the right to the budget, its base amount, its yearly indexation and its financing.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-01","evidenceIds":["e7","e11"],"note":"Entry into force of the present art. 39ter and of the indexation in art. 131. The change of 11 June 2026 did not touch the budget."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the indexed amount changes each year on 1 January."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2","evidenceIds":["e1"],"note":"Successor for the right to the budget, its base amount, its yearly indexation and its financing."}]}
```

## lk-ac81ed72-edfd-432d-9177-a8d669016410

- inputSha256: `8d3cd792d8d1ee94f243f5a58fd0f317058a5757ae80b70bc5e5bbefb95a605a`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f069d740231f0176af28a1b3 (context), employment-contracts-act-1978-recopy-2026-12/p-69a0e5d305a2c00bac81c0b8 (cited), employment-contracts-act-1978-recopy-2026-12/p-7a62843a44a9ded1d72190ce (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ac81ed72-edfd-432d-9177-a8d669016410","kind":"financial","title":"Art. 29 temporary-unemployment supplement: EUR 5 a day (index-linked) per day covered by a temporary-unemployment benefit, except force majeure, from the first day for a monthly wage not above the art. 29 threshold (EUR 4,000, adjusted yearly under art. 131) and from the 27th day otherwise, paid by the employer in addition to the art. 51, § 8 and art. 77/4, § 7 supplements unless a fund or an equivalent wage-percentage agreement covers it","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"meer dan 26 dagen tijdelijke werkloosheid telt"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, § 8, en artikel 77/4"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-69a0e5d305a2c00bac81c0b8","quote":"(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>"},{"id":"e18","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e19","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"c) 4.000 EUR, bedoeld bij artikel 29 (dat overeenstemt met een basisbedrag van 1.551,77 EUR op 1 januari 1985), op 4.284 EUR gebracht."},{"id":"e20","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 4.404 EUR gebracht."}],"actor":{"text":"Employer of a worker whose employment contract is suspended and who is entitled to temporary-unemployment benefits, except where the suspension is due to force majeure.","evidenceIds":["e1","e5"]},"action":{"text":"Must pay the worker a supplement for each day covered by a temporary-unemployment benefit, in addition to (without prejudice to) the statutory or agreed supplements of art. 51, § 8 and art. 77/4, § 7.","evidenceIds":["e2","e5","e8"]},"conditions":[{"text":"Monthly wage not above the art. 29 threshold: the supplement is due for every covered day.","evidenceIds":["e2"]},{"text":"Monthly wage above the threshold: the supplement is due only once the worker counts more than 26 days of temporary unemployment with the same employer in the same year, and then for each covered day from the 27th day; days of temporary unemployment for force majeure are left out of the count.","evidenceIds":["e3","e9","e10"]}],"exceptions":[{"text":"Not for suspension of the contract due to force majeure.","evidenceIds":["e1"]},{"text":"The employer does not pay it if a collective agreement made generally binding by the King charges the payment to the subsistence-security fund.","evidenceIds":["e5"]},{"text":"The employer does not pay it if the worker is covered by a collective agreement that guarantees him, during temporary unemployment, a percentage of his wage, and only insofar as that percentage guarantees an amount at least equivalent to what he would receive under the first paragraph.","evidenceIds":["e6","e11"]}],"timing":[{"text":"Art. 29 in its current wording in force from 1 January 2024 (Act of 5 November 2023, art. 21; Act of 22 December 2023, arts. 100 and 101); its inclusion in the yearly adjustment of art. 131 also applies from 1 January 2024.","evidenceIds":["e7","e16","e17","e15"]}],"quantities":[{"text":"Supplement: EUR 5 per covered day, linked to the pivot index in force on 1 January 2024 and raised or lowered under the Act of 2 August 1971; the indexed amount is not in an archived legal text and is unknown here.","evidenceIds":["e2","e4"]},{"text":"Wage threshold: EUR 4,000 a month as written in art. 29. Under art. 131, the wage amounts of art. 29 are adjusted each year to the index of agreed wages for white-collar employees of the third quarter by the formula set there; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the following year. From 1 January 2026 the threshold is EUR 4,284 a month (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331)). From 1 January 2027 the FOD WASO (official information, not law) gives EUR 4,404, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e2","e12","e13","e14","e18","e19","e20"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","The threshold of EUR 4,284 holds for 2026 only; art. 131 sets a new amount from 1 January of each year. The indexed amount of the EUR 5 supplement is in no archived legal text. The notice also prints the index formula; this record cites the resulting amount, not the formula.","For PC 124: the agreement of 5 February 2026 on supplementary unemployment allowances and the statutory allowance (made generally binding by royal decree of 22 October 2026, published 12 November 2026; agreement in force from 1 October 2025 to 30 September 2027, while under art. 32 of the Act of 5 December 1968 the binding effect cannot go back more than one year before publication) charges to Constructiv only the statutory allowance of art. 51, § 8 and pays fixed daily allowances; it does not mention the art. 29 supplement and is not a wage-percentage agreement in the sense of art. 29, fourth paragraph. Whether another generally binding agreement charges the art. 29 supplement to Constructiv is unknown; the PC 126 notice of 2026 lists a sectoral takeover for that sector only.","No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-16: Verified in art. 29 and art. 131 of the archived Act and in the PC 124 agreement; the action now states the cumulation, the threshold quantity cites the art. 131 adjustment, the wage-percentage exception states its equivalence condition, and the PC 124 limitation reports what the archived agreement says.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7","e16","e17","e15"],"note":"Start of the wording quoted in this record: the date that Justel shows for Art. 29 and for its inclusion in the yearly adjustment of Art. 131. The change of Art. 131 on 1 April 2025 concerns only the budget of art. 39ter and is not quoted."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba57cc98-1ef1-48df-97cb-13456a40cb43

- inputSha256: `0d88779c3405915dc852b2aa538e80fc4e940f5eb79a920122ad3bf2ca84ba9e`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-5ec1a0b5eefe1f42daa5e418 (cited), employment-contracts-act-1978-recopy-2026-12/p-40b36279f31fd66a70b8f8a0 (cited), employment-contracts-act-1978-recopy-2026-12/p-935468092eba26ee8973c77b (cited), employment-contracts-act-1978-recopy-2026-12/p-d3fd3e69f84d33af01320aa9 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), unified-status-act-2013-12-26/p-47f88950b4c8709eaa6e7471 (context), unified-status-act-2013-12-26/p-3f64f6b79eb92a3933d93278 (cited), unified-status-act-2013-12-26/p-17be64f789f9aa7b9e503d9c (context), employment-contracts-act-1978-recopy-2026-12/p-ee8b2d0f85d835fb8bffbe51 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-5460b4850f86f3cada92aa4b (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-6f9764cc80371f7c767812fc (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-0206dbd04986d6b0f2093e0f (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e96b99a6a9c5f01cb2632fb3 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e0b889600dfee82182a9b3c7 (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-25050c81814fcd11fbd2fb7b (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-e7e33f61a660db31b622df1e (context), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-213e2bf76e10fa93ffd2f6e3 (cited), pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06/p-1e12845a83616471d792d1b4 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-92a00f778fd0a8e5a16bcb0a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-2ce66f540b5a8b0a69782967 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba57cc98-1ef1-48df-97cb-13456a40cb43","kind":"threshold","title":"Training repayment clause limits: at most three years, 80/50/20% by departure third, capped at 30% of annual pay; no effect in early or employer-caused terminations; subject to exceptions, including for lorry drivers' code 95 training in joint committee 124","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"kunnen niet het voorwerp uitmaken van een scholingsbeding."},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt beëindigd in het kader van een herstructurering"},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-935468092eba26ee8973c77b","quote":"<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e13","sourceId":"unified-status-act-2013-12-26","passageId":"p-3f64f6b79eb92a3933d93278","quote":"In artikel 22bis, § 6, eerste lid, van dezelfde wet"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"Het scholingsbeding wordt geacht onbestaande te zijn :\n- wanneer het jaarloon 16 100 euro niet overschrijdt;\n- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;\n[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;\n- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten."},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,"},{"id":"e17","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de modaliteiten inzake toepassing van het scholingsbeding."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e20","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten"},{"id":"e21","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra-"},{"id":"e22","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-6f9764cc80371f7c767812fc","quote":"gen worden door de werkgever."},{"id":"e23","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-0206dbd04986d6b0f2093e0f","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e24","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-0206dbd04986d6b0f2093e0f","quote":"1 september 2019."},{"id":"e25","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-25050c81814fcd11fbd2fb7b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e26","sourceId":"pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06","passageId":"p-213e2bf76e10fa93ffd2f6e3","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-3874b65e820b4486bed8247a","quote":"kost (pro rata temporis) terug te betalen."},{"id":"e29","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e30","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e31","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e32","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5ec1a0b5eefe1f42daa5e418","quote":"algemeen verbindend verklaard door de Koning kunnen bepaalde"},{"id":"e33","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e34","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"a) 16.100 EUR, bedoeld bij de artikelen 22bis, 65 en 104, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 44.447 EUR gebracht;"},{"id":"e35","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"De nieuwe bedragen op 01/01/2027 zullen zijn:\n45.692 euro,\n91.384 euro."},{"id":"e36","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming."},{"id":"e37","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is."},{"id":"e38","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid."},{"id":"e39","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-68b43383ad0fca03262c0083","quote":"een scholingsbeding bij de arbeidsovereenkomst worden gevoegd"},{"id":"e40","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-40b36279f31fd66a70b8f8a0","quote":"in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten."}],"actor":{"text":"Employer relying on a training repayment clause.","evidenceIds":["e1"]},"action":{"text":"May claim repayment only within the statutory limits and subject to the exceptions below.","evidenceIds":["e2","e3","e4","e5"]},"exceptions":[{"text":"The clause is deemed not to exist, so nothing can be claimed (art. 22bis, § 4), where annual pay does not exceed the indexed threshold; where the training is not a specific training giving new professional skills that can also be used outside the undertaking; where the training follows from a legal or regulatory provision for exercising the occupation for which the employee was hired; or where the training reaches neither 80 hours nor a value of twice the average minimum monthly income (reaching one of the two is enough). The first and third cases do not apply to training for an occupation or function on the regional lists of shortage occupations or hard-to-fill functions; the place of employment decides which regional list applies, and the King may draw up a list that differs from them (§ 8).","evidenceIds":["e14","e15","e37","e38"]},{"text":"No effect if the contract ends in the first six months, after that by the employer without urgent reason or by the employee for urgent reason, or in a restructuring as meant by the Act of 23 December 2005 on the Generation Pact and its implementing decrees; trainings under art. 21 of the Act of 7 October 2022 (mandatory training) cannot be covered.","evidenceIds":["e6","e7","e8","e10","e40"]},{"text":"Joint committee 124, drivers: the training, travel, examination and administrative costs of the training and further training for the professional competence of drivers (code 95) must be borne by the employer (agreement 123026/CO/124 of 12 June 2014, art. 7bis, inserted by agreement 155211/CO/124 of 30 September 2019; generally binding by the royal decree of 6 March 2020, Gazette of 13 May 2020, from 1 September 2019). Unlike art. 7 of that agreement on the tachograph card, art. 7bis provides for no repayment when the worker leaves. Read in this way these costs cannot be claimed back under a training clause, even where driver is on a regional list of shortage occupations; art. 7bis does not itself mention art. 22bis. The exclusion of training that the employer must provide free of charge under a statutory rule or a collective agreement (art. 22bis, § 9; Act of 7 October 2022, art. 21) can lead to the same result.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28","e29"]},{"text":"Joint committee 124, certificate of acquired competences or VCA attestation: art. 59 of agreement 181689/CO/124 of 26 June 2023 (until 31 December 2026) makes the worker repay the whole cost on leaving voluntarily or being dismissed for serious cause within one year. Whether that repayment is limited by art. 22bis is unresolved (see lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07). Art. 60 of the same agreement separately allows a training clause under art. 22bis to be added to the contract when the worker follows training. Whether the agreement is extended beyond 31 December 2026 is UNKNOWN here.","evidenceIds":["e30","e31","e39"]},{"text":"A generally binding joint-committee agreement may exclude categories of workers or training from the training clause altogether (art. 22bis, § 1, second paragraph).","evidenceIds":["e32"]}],"timing":[{"text":"Clause term: set having regard to the cost and the duration of the training, and never more than three years (§ 5).","evidenceIds":["e1","e36"]}],"quantities":[{"text":"Repayment cap: 80% (leaving before 1/3), 50% (1/3 to 2/3), 20% (after 2/3) of training cost; never above 30% of annual pay. The clause exists only where annual pay exceeds the § 4 threshold (EUR 16,100 base amount, indexed each 1 January; for shortage occupations, see the exceptions): EUR 44,447 from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331), which names art. 22bis). From 1 January 2027 the FOD WASO (official information, not law) gives two yearly amounts, EUR 45,692 and EUR 91,384, without saying which provision each belongs to, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. The last amount in the archived text of the Act itself is EUR 33,221, from 1 January 2016.","evidenceIds":["e2","e3","e4","e5","e9","e16","e17","e18","e19","e33","e34","e35"]}],"limitations":["Research package rq-5a14abf0831c6c1f48774f3c820fd756; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted.","Threshold of § 4: the amounts change each year on 1 January; the archived Gazette notice covers 2026 only.","No executable rule; empty collections do not imply absence.","Last case of § 4: the text reads 'geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen'. It is read here as 'neither ... nor'. The FOD WASO page on the training clause (website checked on 24 December 2026, not archived) reads it in the same way and gives EUR 4,467.22 as twice the average minimum monthly income from 1 July 2026. The form and contents of the clause (§§ 2 and 3) are stated in lk-c18c5e9e-272b-4bf7-8226-f8cbd3de1798.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-10","evidenceIds":["e11","e12","e13"],"note":"Start of the full wording quoted in this record; the latest change is the exclusion of mandatory training (Act of 7 October 2022, art. 22). The rule that the clause has no effect in the first six months applies only to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 13 and 112). An earlier wording applied before these dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e8d59948-85fa-4a49-b327-117f35ca8130

- inputSha256: `2409d33a5df1bfc37c9b071785c6c93bae696e787e93ab663593b74a7b25fe91`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3be9e4e8ed77da626ecc1883 (context), employment-contracts-act-1978-recopy-2026-12/p-af4ca1b32dee560937cf9513 (cited), employment-contracts-act-1978-recopy-2026-12/p-c306b6652645cb47a4c6b43f (cited), employment-contracts-act-1978-recopy-2026-12/p-f95308f099429ce76abbbfe9 (cited), employment-contracts-act-1978-recopy-2026-12/p-5c884887b5315d44bf1efc03 (cited), employment-contracts-act-1978-recopy-2026-12/p-4a9aa5e6674561305fbb1866 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d59948-85fa-4a49-b327-117f35ca8130","kind":"prohibition","title":"Non-compete clause for blue-collar workers: wage thresholds, four validity conditions, written form, no effect in first six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"1° het moet betrekking hebben op soortgelijke activiteiten;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorieën van functies of op functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn bepaald."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"gesloten collectieve arbeidsovereenkomst zijn uitgesloten."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het mag niet verder reiken dan 's lands grondgebied;"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de beëindiging van de overeenkomst voorafgaan."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade."},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5c884887b5315d44bf1efc03","quote":"<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e25","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e26","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;"},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e29","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e30","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"a) 16.100 EUR, bedoeld bij de artikelen 22bis, 65 en 104, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 44.447 EUR gebracht;"},{"id":"e31","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"b) 32.200 EUR, bedoeld bij de artikelen 65 en 69, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 88.895 EUR gebracht."},{"id":"e32","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"De nieuwe bedragen op 01/01/2027 zullen zijn:\n45.692 euro,\n91.384 euro."},{"id":"e33","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De paritaire comités of de paritaire subcomités kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak."}],"actor":{"text":"Employer and manual worker agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"A non-compete clause is deemed non-existent where the annual wage does not exceed the lower threshold and is otherwise valid only if it meets the statutory conditions and is in writing.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Annual wage above EUR 16,100 (base amount, indexed each 1 January under art. 131): EUR 44,447 from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331), which names art. 65 for both amounts). Between EUR 16,100 and EUR 32,200 (base amounts; EUR 44,447 and EUR 88,895 from 1 January 2026): the clause may be applied only to categories of functions or functions determined by an agreement concluded in a joint committee or sub-committee; where there is no such agreement, because those bodies do not function or could not agree and the conciliation procedure failed, the categories or functions may be designated at company level, on the initiative of the most willing party, by agreement between the employer and the representative workers' organisations (in persistent disagreement the most willing party may seek the advice of the commission of good offices set up by the collective agreement of 12 February 1970). Above EUR 32,200 (base amount; EUR 88,895 from 1 January 2026): the clause may be validly included, except for categories of functions or functions excluded by a joint-committee or sub-committee agreement or, failing such an agreement after a failed conciliation, set at company level under the same procedure. The last amounts in the archived text of the Act itself are EUR 33,221 and EUR 66,441, from 1 January 2016. From 1 January 2027 the FOD WASO (official information, not law) gives two yearly amounts, EUR 45,692 and EUR 91,384, without saying which provision each belongs to, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e1","e2","e10","e11","e12","e13","e14","e15","e16","e25","e26","e27","e28","e29","e30","e31","e32"]},{"text":"Similar activities, geographically limited to where the worker can really compete and never beyond Belgium, at most twelve months after the end of employment, and a single lump-sum compensation by the employer.","evidenceIds":["e8","e17","e18","e3","e4"]},{"text":"Written clause setting out the application of the conditions, on pain of nullity. Joint committees and sub-committees may specify how the conditions are applied in the light of the conditions of their sector (§ 2).","evidenceIds":["e6","e33"]}],"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the worker for urgent reason.","evidenceIds":["e7"]},{"text":"Employer may waive application within fifteen days of the end of the contract and then owes no compensation.","evidenceIds":["e4"]}],"timing":[{"text":"Waiver within 15 days of termination; clause runs at most 12 months.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Minimum compensation: half the gross wage for the period the clause applies, based on the last month's gross wage (variable pay: 12-month average).","evidenceIds":["e5","e19","e20"]},{"text":"On breach the worker repays the compensation received and pays an equivalent further amount; at the worker's request the court may reduce the contractually fixed amount, in particular having regard to the damage caused and the actual duration of compliance; at the employer's request the court may award higher damages, on proof of the existence and extent of the damage.","evidenceIds":["e9","e21","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 65. The amounts change each year on 1 January; the archived Gazette notice covers 2026 only. Whether joint committee 124 has designated functions for the band between the two thresholds, or excluded functions above the higher one, is UNKNOWN: no such agreement was looked up for this record.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e23","e24"],"note":"Start of the wording quoted in this record. The rule that the clause has no effect in the first six months applies to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 18 and 112). An earlier wording applied before this date. The indexed amounts have their own yearly start dates (see the first condition)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### employment-contracts-act-1978 p-ea7c083b2db29a66dfed7fe5 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> � 1. De werkgever kan de bij artikel 39, � 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
� 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978 p-20783b362f9a378287671cab (cited by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 39ter.[1 � 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
� 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, � 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
� 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
� 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
� 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomit� van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978 p-d4d34dbfd942098e8af3e421 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 40.[1 � 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst be�indigt zonder dringende reden v��r het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
� 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan v��r het verstrijken van de termijn zonder dringende reden be�indigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, � 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, v��r het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, be�indigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
� 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
� 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
� 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### be-2025203331-gazette-article p-3926df5d77a4429539b5393e (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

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
Belgisch Staatsblad
Inhoudstafel van 13 november 2025
Numac : 2025203331
2025203331
```

### be-2025203331-gazette-article p-6eb5cd030bb310d00067a6c0 (cited by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het algemene indexcijfer van de conventionele lonen voor bedienden (artikel 131)
Gezien het algemene indexcijfer van de conventionele lonen voor bedienden voor het derde trimester 1984 was vastgesteld op 185,9 (basis 100 in 1975) en voor het derde trimester 2025 145,78 (basis 100 in 2010) bedroeg, worden op 1 januari 2026 de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast volgens de volgende formule:
145,78./185,9 x 0,51362 x 0,736756 x 0, 750638
Dit resultaat wordt vermenigvuldigd met de bedragen die op 1 januari 1985 van toepassing waren.
0,51362 = omzettingscoëfficiënt basis 1975-1988
0,736756 = omzettingscoëfficiënt basis 1988-1997
0,750638 = omzettingscoëfficiënt basis 1997-2010
Op 1 januari 2026 wordt bijgevolg het bedrag van:
a) 16.100 EUR, bedoeld bij de artikelen 22bis, 65 en 104, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 44.447 EUR gebracht;
b) 32.200 EUR, bedoeld bij de artikelen 65 en 69, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 88.895 EUR gebracht.
c) 4.000 EUR, bedoeld bij artikel 29 (dat overeenstemt met een basisbedrag van 1.551,77 EUR op 1 januari 1985), op 4.284 EUR gebracht.
d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht.
```

### be-2025203331-gazette-article p-9162b00b88610d01ed0beecc (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-11-13&lg_txt=n&numac_search=2025203331 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 13 november 2025
JUSTEL - Geconsolideerde wetgeving
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### fod-waso-employment-contracts-amounts-2027-01-01 p-80f6f83ad1912dfdac96436c (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Printen
```

### fod-waso-employment-contracts-amounts-2027-01-01 p-06f48c8987dbcf5aee2aa5f6 (cited by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Aanpassing op 1 januari 2027 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
01 december 2026
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2027 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 30/11/2026).
De nieuwe bedragen op 01/01/2027 zullen zijn:
45.692 euro,
91.384 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2027 op 4.404 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheid bevorderende maatregelen (artikel 39ter, § 1 WAO), wordt op 01/01/2027 op 1.892 EUR gebracht.
```

### fod-waso-employment-contracts-amounts-2027-01-01 p-6bd786f05c48a80be7fbe324 (context by lk-057a7bdd-6eee-439e-a260-082dacbcd041, lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (cited by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2, lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### rva-infoblad-e21-construction-economic p-f5d704cd7d3c28466829bd67 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Wat is het bedrag van de uitkering voor tijdelijke werkloosheid?
In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Voor de leerlingen beoogd in artikel 1bis van het voormelde KB van 28.11.1969, is het bedrag van de uitkeringen een forfaitair bedrag.
```

### rva-infoblad-e21-construction-economic p-a72719a96ed494a959daa741 (cited by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Hebben uw arbeiders recht op een supplement bovenop hun uitkering?
De wet voorziet twee supplementen:
Een supplement voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Bij tijdelijke werkloosheid wegens werkgebrek op grond van economische oorzaken hebben uw arbeiders in de bouwsector recht op een supplement bovenop hun werkloosheidsuitkering voor elke dag waarop ze tijdelijk werkloos worden gesteld. Het minimumbedrag van het supplement bedraagt 2 euro per werkloosheidsdag.
U moet dit supplement betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van een Fonds voor Bestaanszekerheid.
Daarnaast voorziet de wet van 5 november 2023 houdende diverse bepalingen (BS 23.11.2023) dat uw arbeiders vanaf 1 januari 2024 mogelijks (*) ook nog recht hebben op een bijkomende toeslag van 5,20 euro per dag (geïndexeerde bedrag, geldig vanaf 1 februari 2025) voor elke dag die gedekt wordt door een tijdelijke werkloosheidsuitkering:
indien het bruto maandloon van uw arbeiders niet hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de eerste werkloosheidsdag voor elke dag gedekt door een tijdelijke werkloosheidsuitkering;
indien het bruto maandloon van uw arbeiders hoger is dan 4.155 euro, hebben ze recht op deze toeslag vanaf de 27ste dag tijdelijke werkloosheid in hetzelfde kalenderjaar bij dezelfde werkgever. Voor de telling van de tijdelijke werkloosheidsdagen wordt geen rekening gehouden met de dagen tijdelijke werkloosheid wegens overmacht.
Deze toeslag compenseert het feit dat het bedrag van de tijdelijke werkloosheidsuitkeringen (met uitzondering van tijdelijke werkloosheid wegens overmacht) vanaf 1 januari 2024 60% van het gemiddelde dagloon bedraagt.
U moet deze toeslag betalen, tenzij de betaling ervan door een algemeen verbindend verklaarde cao ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
(*) Uitzondering: u moet deze toeslag niet betalen indien door een cao bij tijdelijke werkloosheid een percentage van het loon wordt gewaarborgd waardoor uw arbeiders een supplement ontvangen dat ten minste gelijk is aan de bijkomende toeslag.
```

### rva-infoblad-e21-construction-economic p-849ce54bc54a0f3f69f90fb4 (context by lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2)

```text
Formulieren en attesten
C3.2-Werknemer
```

### employment-contracts-act-1978 p-4cd7c04021223aecd74b5524 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 68. (opgeheven) <W 1985-01-22/30, art. 63, 009>
```

### employment-contracts-act-1978 p-c9caaca4f9d198e00dbe85e2 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978 p-41a4f362b8056ac07e725614 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5�, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5�, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, � 1, eerste lid, 1� en 3� tot 7�, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978 p-f1402f477e596ee006c5045d (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-e900bc22f5372b9d493768e1 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 13. De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen.
```

### employment-contracts-act-1978 p-08ecacc5661819c036aa87de (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 14.De nietigheid van de overeenkomst kan niet worden ingeroepen ten aanzien van de rechten van de werknemer die voortvloeien uit de toepassing van deze wet wanneer arbeid wordt verricht :
1� ingevolge een overeenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2� in de speelzalen;
[1 3� door een werknemer die zich prostitueert.]1
----------
(1)<W 2022-02-21/06, art. 7, 101; Inwerkingtreding : 31-03-2022>
```

### employment-contracts-act-1978 p-45afdad22fd4bd8305d241e2 (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978 p-7624e41109c28d34f01f6afb (cited by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978 p-f347f80fa509adfc5c59ed7e (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### employment-contracts-act-1978 p-b8d00c6820f4e740a4088899 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 103. Wanneer de overeenkomst wordt be�indigd om een aan de werkgever te wijten dringende reden en het bedrag van de in artikel 101 bedoelde uitwinningsvergoeding het werkelijk geleden nadeel niet volledig vergoedt, kan de handelsvertegenwoordiger, mits hij de omvang van het beweerde nadeel bewijst, boven de in artikel 101 bedoelde vergoeding schadeloosstelling verkrijgen ten belope van het verschil tussen het bedrag van het werkelijk geleden nadeel en het bedrag van die vergoeding.
```

### employment-contracts-act-1978 p-79d7e5f02b18b8787d0530d2 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 104.In de overeenkomsten waarin het jaarlijks loon ((16.100) EUR) niet te boven gaat, wordt het concurrentiebeding als onbestaande beschouwd. <KB 1984-12-14/33, art. 7, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
In de overeenkomsten die in een jaarloon voorzien dat groter is dan dit bedrag, is de geldigheid van elk concurrentiebeding afhankelijk van de drievoudige voorwaarde dat het betrekking heeft op soortgelijke activiteiten, niet verder reikt dan twaalf maanden en beperkt is tot het gebied waarbinnen de handelsvertegenwoordiger zijn activiteit uitoefent.
Het concurrentiebeding heeft geen uitwerking wanneer hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij [1 na deze periode]1 aan de overeenkomst een einde wordt gemaakt door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden.
Het concurrentiebeding moet op straffe van nietigheid schriftelijk worden gesteld.
----------
```

### employment-contracts-act-1978 p-fd994e92c6b8e4c23f983959 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
(1)<W 2013-12-26/08, art. 20, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978 p-8bc7b51d1c3b2a050cdc2cdb (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 105. Het concurrentiebeding schept ten gunste van de handelsvertegenwoordiger een vermoeden dat hij een cli�nteel heeft aangebracht; de werkgever kan eventueel het tegenbewijs leveren.
```

### employment-contracts-act-1978 p-2fbf286b61b3b41a9aec17d4 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 106. De forfaitaire vergoeding waarin de overeenkomst voorziet in geval van schending van het concurrentiebeding, mag niet hoger zijn dan een som gelijk aan drie maanden loon.
De werkgever kan evenwel een hogere vergoeding eisen, mits hij het bestaan en de omvang van het nadeel bewijst.
```

### employment-contracts-act-1978 p-0046eb510e0efb9291f79a08 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 107. Behoudens in geval van zware fout of van bedrog, kan een beding waardoor de handelsvertegenwoordiger aansprakelijk wordt gesteld voor het onvermogen van de klant, maar uitwerking hebben ten belope van een som gelijk aan het commissieloon dat verband houdt met onverhaalbare vorderingen ten laste van de klant.
Elk delcrederebeding moet geschreven zijn.
TITEL V. _ DE ARBEIDSOVEREENKOMST VOOR DIENSTBODEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### subcontracting-act-2024-05-15 p-1ae8874e7bd71226e0701f79 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek.
HOOFDSTUK 10. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### subcontracting-act-2024-05-15 p-cb1643e119db2f18ea0fb3c0 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 139. Artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt vervangen als volgt:
"Art. 39ter. § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden op het loon.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan.".
```

### subcontracting-act-2024-05-15 p-1deed6bd109dfc19ea25614a (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 140. In artikel 131, tweede lid, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 november 2023, worden de woorden ", evenals het budget bepaald door of krachtens artikel 39ter, § 1," ingevoegd tussen de woorden "de loonbedragen bepaald bij de artikelen 22bis, 29, 65, 69, 86 en 104" en de woorden "aangepast aan het indexcijfer van de conventionele lonen".
```

### subcontracting-act-2024-05-15 p-281147da8d5991ef81f293d4 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 141. In artikel 7 van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 7 oktober 2022, worden volgende wijzigingen aangebracht:
1° in § 1, derde lid, worden de bepalingen onder zh) ingevoegd, luidende:
"de terugbetaling verzekeren, onder de voorwaarden en modaliteiten bepaald door de Koning, van het bedrag van de effectief gemaakte kosten van de inzetbaarheidsbevorderende maatregelen, bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten tot een maximumbedrag dat overeenstemt met het eenmalig forfaitair budget zoals vermeld in § 1 van dat artikel.";
2° er wordt een § 1nonies ingevoegd, luidende:
" § 1nonies. Voor de toepassing van § 1, derde lid, zh), wordt onder inzetbaarheidsbevorderende maatregelen verstaan elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
Worden uitgesloten van het toepassingsgebied van de terugbetaling bedoeld in § 1, derde lid, zh):
1° kosten met betrekking tot maatregelen die werden gevolgd door werknemers die werden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact;
2° kosten die ten laste worden genomen door een andere publieke instelling overeenkomstig een bepaling voorzien bij of krachtens een wet, decreet of ordonnantie;
3° de kosten met betrekking tot een procedure van outplacement bedoeld in artikel 6, § 1, IX, 12° van de besluitwet van 8 augustus 1980 tot hervorming der instellingen.
De terugbetaling bedoeld in § 1, derde lid, zh), wordt voor de toepassing van § § 11 en 13, tweede, derde en vierde lid, gelijkgesteld met een werkloosheidsregeling.
De Koning bepaalt de periode waarin de inzetbaarheidsbevorderende maatregelen moeten zijn gevolgd, de procedure volgens dewelke en de termijnen waarbinnen de terugbetaling wordt aangevraagd, berekend en toegekend. De Koning bepaalt in het bijzonder de nodige stukken opdat de aanvraag tot terugbetaling volledig zou zijn.
De Koning bepaalt de redenen op grond waarvan de Rijksdienst de terugbetaling kan weigeren en de wijze waarop deze beslissing wordt meegedeeld.
De Koning bepaalt de procedure die de Rijksdienst zal volgen om de terugvordering te bevelen van de onverschuldigd betaalde terugbetaling en de voorwaarden voor de terugvordering.".
```

### subcontracting-act-2024-05-15 p-ee8edb3763b03a3aeaf9a89a (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 142. In artikel 38 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, wordt paragraaf 3vicies bis, ingevoegd bij de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, vervangen als volgt:
" § 3vicies bis. Uit de opbrengst van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, maakt de Rijksdienst voor Sociale Zekerheid aan de Rijksdienst voor Arbeidsvoorziening, overeenkomstig de modaliteiten bepaald door de Koning, het gedeelte over waarvan het bedrag overeenstemt met het product van:
1° het eenmalig forfaitair budget bedoeld in artikel 39ter, § 1, eerste lid, van de voormelde wet van 3 juli 1978; en
2° het aantal werknemers voor wie tijdens de door de Koning te bepalen periode de eerste keer werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen in artikel 39ter van de voormelde wet van 3 juli 1978 bij de Rijksdienst voor Sociale Zekerheid werden aangegeven.
Het gedeelte van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van voormelde wet van 3 juli 1978 dat overblijft na de in het eerste lid bedoelde storting aan de Rijksdienst voor Arbeidsvoorziening, wordt in voorkomend geval door de Rijksdienst voor Sociale Zekerheid, overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid van de werknemers, overeenkomstig de modaliteiten bepaald door de Koning.
Het gedeelte van het aan de Rijksdienst voor Arbeidsvoorziening gestorte bedrag dat niet voor zijn wettelijk doel wordt aangewend, wordt door de Rijksdienst voor Arbeidsvoorziening overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de voormelde wet van 27 juni 1969, overeenkomstig de modaliteiten bepaald door de Koning.
De Rijksdienst voor Sociale Zekerheid deelt bij iedere storting aan de Rijksdienst voor Arbeidsvoorziening de volgende persoonsgegevens mee van iedere beëindigde arbeidsovereenkomst waarop de storting betrekking heeft:
1° het ondernemingsnummer van de werkgever;
2° het identificatienummer bedoeld in artikel 8, § 1, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid van de werknemer;
3° de naam en voornaam van de werknemer.
```

### unified-status-act-2013-12-26 p-8625fb7fc8534d711469c8a2 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 91. In artikel 17 van dezelfde wet worden de woorden "deze wet" vervangen door de woorden "deze afdeling".
Afdeling 4. - Bevorderen van de inzetbaarheid
```

### unified-status-act-2013-12-26 p-feaec25a417a101fad006eb9 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 92. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 39ter ingevoegd, luidende :
"Art. 39ter. Per bedrijfstak dient tegen uiterlijk 1 januari 2019 in het paritair comité of paritair subcomité een collectieve arbeidsovereenkomst, erin te voorzien dat een werknemer wiens arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, berekend overeenkomstig de bepalingen van deze wet, van minstens 30 weken, of een vergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, recht heeft op een ontslagpakket bestaande uit een te presteren opzeggingstermijn of een opzeggingsvergoeding, overeenstemmende met de opzeggingstermijn die twee derden van het ontslagpakket beloopt en, voor het resterende derde, maatregelen die de inzetbaarheid van de werknemer op de arbeidsmarkt verhogen.
De regeling kan in geen geval tot gevolg hebben dat de opzeggingstermijn, of vergoeding die gelijk is aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, lager wordt dan 26 weken.
De outplacementbegeleiding zoals bedoeld in afdeling 1 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers, vormt, wanneer van toepassing, een onderdeel van de één derde inzetbaarheidsverhogende maatregelen.
Tussen 1 januari 2019 en 30 juni 2019 zal de Nationale Arbeidsraad de regelingen per bedrijfstak inventariseren en evalueren.".
Afdeling 5. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers
```

### unified-status-act-2013-12-26 p-b11c385528a7dd98e713336d (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 93. Artikel 38 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers wordt aangevuld met een paragraaf 3quaterdecies, luidende :
" § 3quaterdecies. Wanneer na 1 januari 2019 een werknemer die is ontslagen en die voldoet aan de voorwaarden om recht te hebben op een ontslagpakket dat inzetbaarheidsverhogende maatregelen omvat zoals bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het hele ontslagpakket als opzeggingstermijn presteert of een opzeggingsvergoeding krijgt uitbetaald voor het geheel van die opzeggingstermijn of het nog te lopen deel na onmiddellijke beëindiging tijdens de duurtijd van de opzeggingstermijn, is op het loon betaald tijdens het deel van de opzeggingstermijn dat één derde van het ontslagpakket vertegenwoordigt en dat alleszins 26 weken overschrijdt of op het corresponderende deel van de vervangende opzeggingsvergoeding een bijzondere bijdrage verschuldigd van 1 % ten laste van de werknemer en 3 % ten laste van de werkgever.
Deze bijzondere bijdrage wordt geïnd door de bevoegde inningsinstelling.
Deze bijzondere bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling belast met de inning en de invordering van de bijdragen.
De opbrengst van de bijdrage wordt door de inningsinstelling gestort aan de RSZ-globaal beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
Afdeling 6. - Aanvullende vergoedingen bij eenzijdige beëindiging van de arbeidsovereenkomst door de werkgever
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### labour-act-2026-05-18 p-f8b8c21d2b3ecefc6036adf2 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 10. In artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "op het loon" opgeheven;
2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord "déduites" vervangen door het woord "retenues";
3° in paragraaf 5 worden de woorden "binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan" vervangen door de woorden "voor 1 juni 2026".
Afdeling 4. - Nachtarbeid
Onderafdeling 1. - Wijzigingen van de Arbeidswet van 16 maart 1971
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-30d26be42ffcabbbb390ff23 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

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
Dossiernummer : 2026051810
Naar boven
Naar boven
```

### labour-act-2026-05-18 p-8a0f7a3ef613eb49b427f769 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Titel
2026201467
18 MEI 2026. - Wet houdende diverse arbeidsbepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 juni 2026
Nummer: 2026201467
bladzijde: 29770
Dossiernummer: 2026-05-18/10
Inwerkingtreding : 11 juni 2026
Deze tekst heeft de volgende teksten gewijzigd:
1960040602 1960053001 1965040816 1971031602 1987012264 1987012597 1992012943 1998012225 2007012809 2022206360 1978070303 2001012803 2002022559
```

### labour-act-2026-05-18 p-7ae0356ddb5dfc79a6e21ecd (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### rva-temporary-unemployment-wage-ceiling-t66 p-77a5d4c15cc277916d26ea88 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
A combien s’élève votre allocation ?
A partir du 01.01.2024, vous percevez :
pour toutes les formes de chômage temporaire (excepté le chômage temporaire pour force majeure), 60 % de votre rémunération (éventuellement plafonnée);
en cas de chômage temporaire pour force majeure, 65 % de votre rémunération (éventuellement plafonnée).
Ces montants sont octroyés quelle que soit votre situation familiale.
Contrairement aux allocations qui sont payées en cas de chômage complet, les allocations en cas de chômage temporaire ne diminuent pas.
Si vous êtes travailleur à temps partiel avec maintien des droits et avec allocation de garantie de revenus, il est tenu compte de l’allocation de référence sur base de laquelle l’allocation de garantie de revenus est calculée.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-0a11205bdfa64dbc42859f72 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Avez-vous droit à un supplément en plus de vos allocations ?
La loi prévoit deux types de suppléments :
Un supplément prévu par l’article 51, §8 de la loi du 3 juillet 1978 relative aux contrats de travail pour les ouvriers;
Un supplément prévu par l’article 77/4, §7 de la loi du 3 juillet 1978 relative aux contrats de travail pour les employés.
Si vous êtes un ouvrier et vous êtes mis en chômage temporaire pour accident technique, intempéries ou manque de travail pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire.
​Le montant minimal du supplément s'élève à 2 € par jour de chômage.
Si vous êtes un employé et vous êtes mis en chômage temporaire pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire.
Le montant du supplément est fixé dans la CCT ou dans le plan d’entreprise qui prévoit l’introduction d’un régime de chômage temporaire pour cause de manque de travail pour raisons économiques pour les employés.
Le montant minimal du supplément s'élève à 5 € par jour de chômage.
La Commission des plans d’entreprise peut autoriser une dérogation au montant minimum de 5 €, mais celui-ci ne peut pas être inférieur à 2 € par jour.
Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge d’un fonds de sécurité d’existence.
En outre, l’article 29 de la loi du 3 juillet 1978 relative aux contrats de travail prévoit que vous avez (*)droit à une indemnité supplémentaire de 5 € (montant de base non indexé) pour chaque jour couvert par une allocation de chômage temporaire (en plus du supplément légal prévu à l’article 51, §8 et à l’article 77/4, §4 de la loi relative aux contrats de travail).
Ce supplément compense le fait que le montant de vos allocations de chômage temporaire (à l’exception du chômage temporaire pour force majeure) s’élève à 60 % de la rémunération journalière moyenne à partir du 1er janvier 2024.
Le montant de base de 5 € est lié à l'indice-pivot en vigueur au 1er janvier 2024.
Vous avez droit à ce supplément pour tous les types de chômage temporaire, à l’exception du chômage temporaire pour force majeure.
Si votre salaire mensuel brut n’est pas supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du premier jour de chômage pour chaque jour couvert par une allocation de chômage temporaire ;
Si votre salaire mensuel brut est supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du 27e jour de chômage temporaire dans la même année calendrier et auprès du même employeur.
​Pour le comptage des jours de chômage temporaire, l’on ne tient pas compte des jours de chômage temporaire pour force majeure.
Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge du Fonds de sécurité d’existence.
(*) Exception : Votre employeur ne doit pas payer ce supplément si une CCT garantit un pourcentage du salaire en cas de chômage temporaire qui vous permet de recevoir un supplément au moins égal à l’indemnité supplémentaire.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-21128e7e785526e33b96000b (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Pour plus d’informations concernant les montants indexés, consultez le site web du SPF ETCs.
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (context by lk-82b067c1-a315-410e-8251-29fd9f09288d; excerpt; retrieve the complete passage with source.passages)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aange
[... 1343 more characters]
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-bcad87965378cd70d1d1d41e (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 3. Wanneer vergoedingen-bouw werden toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek), vordert Constructiv van de werkgever de terugbetaling van de vergoedingen-bouw voor de dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen boven de vermelde drempel van 24 dagen (tot en met de 60ste dag). In dat geval wordt het bedrag dat de werkgever moet terugbetalen verhoogd met :
- 15 EUR/dag vanaf de 36ste tot en met de 44ste dag;
- 30 EUR/dag vanaf de 45ste tot en met de 60ste dag.
HOOFDSTUK VII. - Betalingsmodaliteiten van de wettelijke vergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-ab474cfd3cc8fbfc187a0722 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 13. De vergoeding bedoeld in artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten (hierna "wettelijke vergoeding" genoemd) wordt uitbetaald door de bij artikel 8 van de statuten van Constructiv beoogde uitbetalingsinstellingen, mits naleving van de procedures die ter zake in gemeen overleg worden vastgesteld met de raad van bestuur van Constructiv.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-2278a1d7feb7f14b6f3e023d (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 14. De betaling van de wettelijke vergoeding is als volgt geregeld :
a) Voor de arbeiders die houder zijn van een legitimatiekaart "rechthebbende" geldig voor het lopende dienstjaar is de wettelijke vergoeding begrepen in de vorstvergoedingen en vergoedingen-bouw die in toepassing van deze collectieve arbeidsovereenkomst worden toegekend.
b) Aan de arbeiders die niet bedoeld zijn onder a) en die de hoofdwerkloosheidsuitkering genieten, betalen de uitbetalingsinstellingen de wettelijke vergoeding :
- Voor de dagen tijdelijke werkloosheid waarvoor zij de vorstvergoeding in toepassing van hoofdstuk II van deze overeenkomst hadden kunnen genieten, mochten zij recht hebben gehad op deze vergoeding;
- Voor de andere dagen tijdelijke werkloosheid ten gevolge van gebrek aan werk om economische redenen, weerverlet of technische stoornis, ten belope van 60 dagen per dienstjaar (uitgedrukt in een regeling van 6 vergoedbare dagen per week).
De vergoeding bedraagt 2 EUR per dag tijdelijke werkloosheid uitgedrukt in een regeling van 5 vergoedbare dagen per week (het aantal vergoede dagen dat uitgedrukt is in een regeling van 6 vergoedbare dagen per week wordt omgezet naar het overeenstemmend aantal dagen in een regeling van 5 vergoedbare dagen per week).
c) Voor de dagen tijdelijke werkloosheid wegens schorsing van de arbeidsovereenkomst bedoeld in de artikelen 49, 50 en 51 van de voormelde wet van 3 juli 1978 waarvoor Constructiv noch een vorstvergoeding of vergoeding-bouw, noch de wettelijke vergoeding toekent, betaalt de werkgever de wettelijke vergoeding aan de arbeider.
Als bewijs van uitputting van zijn rechten bij Constructiv, ontvangt de arbeider van zijn uitbetalingsinstelling een attest dat hij aan zijn werkgever moet overhandigen om de betaling te bekomen. Het attest vermeldt de datum vanaf wanneer de werkgever moet tussenkomen tot op het einde van het dienstjaar. De door de werkgever te betalen vergoeding bedraagt minimum 2 EUR per dag tijdelijke werkloosheid.
HOOFDSTUK VIII. - Terugvorderingsmodaliteiten van de wettelijke vergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-5d3e6c0d481ab798eb129a96 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 15. § 1. Onverminderd de bepalingen van hoofdstuk VI van deze collectieve arbeidsovereenkomst, vordert Constructiv van de werkgever, binnen de perken zoals hierna bepaald, de terugbetaling van de bij artikel 13 bedoelde wettelijke vergoedingen (of het gedeelte van de vergoedingen-bouw dat daarmee overeenstemt), die de instellingen bedoeld in artikel 8 uitbetaald hebben aan de arbeiders die tijdelijk werkloos werden gesteld door die werkgever tijdens het lopende dienstjaar, wanneer het aantal wettelijke vergoedingen (hetzij alleen toegekend, hetzij als gedeelte van de vergoedingen-bouw) één of beide van de volgende twee drempels overschrijdt :
a) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);
b) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek).
Bij de berekening van deze drempels wordt geen rekening gehouden met de wettelijke vergoedingen betaald (hetzij alleen, hetzij als gedeelte van de vergoedingen-vorst) voor de vorstperiodes of periodes van blijvende sneeuw bedoeld in artikel 2. De wettelijke vergoedingen betaald voor deze vorstperiodes of periodes van blijvende sneeuw worden niet teruggevorderd.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-14ee0df5c90e16f0410052f6 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 2. Voor de arbeiders die houder zijn van een legitimatiekaart "rechthebbende" geldig voor het lopende dienstjaar, vordert Constructiv van de werkgever de terugbetaling van de wettelijke vergoedingen (als gedeelte van de vergoeding-bouw) :
a) Voor de eerste 24 dagen tijdelijke werkloosheid ingevolge weerverlet wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);
b) Voor de eerste 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek).
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-8fafc9570489895d4a059535 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 3. Voor de arbeiders die niet bedoeld zijn onder § 2 vordert Constructiv van de werkgever de terugbetaling van de wettelijke vergoedingen voor alle dagen tijdelijke werkloosheid ingevolge weerverlet en wegens gebrek aan werk om economische redenen (tot en met de 60ste dag), ook al werd slechts één van de twee voormelde drempels overschreden.
Indien de wettelijke vergoeding werd uitbetaald voor tijdelijke werkloosheid wegens gebrek aan werk om economische redenen, wordt het bedrag dat de werkgever moet terugbetalen verhoogd met :
- 15 EUR/dag vanaf de 36ste tot en met de 44ste dag:
- 30 EUR/dag vanaf de 45ste tot en met de 60ste dag.
HOOFDSTUK IX. - Algemene bepalingen
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-66ddfb44c7d0cad29350e9a2 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 16. De bij artikel 12 van de statuten van Constructiv voorziene patronale instelling is belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortspruiten uit de toepassing van deze collectieve arbeidsovereenkomst.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-22fe59e43e635d93bfd91e50 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 17. De bijzondere gevallen die niet op grond van de bepalingen van deze collectieve arbeidsovereenkomst kunnen worden opgelost worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK X. - Geldigheidsduur
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-e63ae39aa7295325930e6aa1 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 18. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (registratienummer 181715/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-a3ca05d5aa8a8962789d71f2 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-11-12&lg_txt=n&numac_search=2026202557 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 12 november 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### employment-contracts-act-1978-recopy-2026-12 p-f069d740231f0176af28a1b3 (context by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1° de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2° (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2°bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3° (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4° gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, § 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5° gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978-recopy-2026-12 p-69a0e5d305a2c00bac81c0b8 (cited by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, § 8, en artikel 77/4, § 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978-recopy-2026-12 p-7a62843a44a9ded1d72190ce (context by lk-ac81ed72-edfd-432d-9177-a8d669016410)

```text
Art. 30.(§ 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[§ 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1° [4 ...]4
2° wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3° sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2° en 3° inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts één werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2° en 3°, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
§ 3. (oude § 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(§ 3. (oude § 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (§ 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, § 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 § 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 § 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978-recopy-2026-12 p-045c7c94a290f9f00d18b0c7 (context by lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-3efe4ea3dd606134099805c9 (cited by lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, § 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1° het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2° het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3° het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4° het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-ac81ed72-edfd-432d-9177-a8d669016410, lk-ba57cc98-1ef1-48df-97cb-13456a40cb43, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### employment-contracts-act-1978-recopy-2026-12 p-5ec1a0b5eefe1f42daa5e418 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> § 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comité en algemeen verbindend verklaard door de Koning kunnen bepaalde categorieën van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
§ 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
§ 3. Het geschrift moet het volgende bevatten :
1° een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2° de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3° de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4° het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
§ 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978-recopy-2026-12 p-40b36279f31fd66a70b8f8a0 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
§ 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
§ 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt beëindigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
§ 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 § 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978-recopy-2026-12 p-935468092eba26ee8973c77b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-d3fd3e69f84d33af01320aa9 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van België, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van België, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### unified-status-act-2013-12-26 p-47f88950b4c8709eaa6e7471 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 12. In dezelfde wet wordt een artikel 37/11 ingevoegd, luidende :
"Art. 37/11. In geval van opzegging door de werkgever met het oog op een stelsel van werkloosheid met bedrijfstoeslag, kunnen de opzeggingstermijnen worden verkort tot minimaal 26 weken als de onderneming erkend is als onderneming in moeilijkheden of in herstructurering overeenkomstig hoofdstuk VII van het koninklijk besluit van 3 mei 2007 tot regeling van het stelsel van werkloosheid met bedrijfstoeslag.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden van deze mogelijkheid.".
Afdeling 2. - Wijzigingsbepalingen
```

### unified-status-act-2013-12-26 p-3f64f6b79eb92a3933d93278 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 13. In artikel 22bis, § 6, eerste lid, van dezelfde wet, ingevoegd bij de wet van 27 december 2006, worden de woorden "tijdens de proefperiode" vervangen door de woorden "gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst".
```

### unified-status-act-2013-12-26 p-17be64f789f9aa7b9e503d9c (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 14. In artikel 39, § 1, van dezelfde wet worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden "59, 82, 83, 84 en 115" vervangen door de woorden "37/2, 37/5, 37/6 en 37/11";
2° na het tweede lid worden de volgende twee leden ingevoegd :
"Wanneer het lopend loon of de voordelen verworven krachtens de overeenkomst geheel of gedeeltelijk veranderlijk zijn, wordt voor het veranderlijke gedeelte het gemiddelde genomen van de twaalf voorafgaande maanden of, in voorkomend, geval het gedeelte van die twaalf maanden tijdens hetwelk de werknemer in dienst was.
Voor de werknemers die forfaitair worden betaald, wordt het weekloon dat nodig is om de opzeggingsvergoeding te berekenen, verkregen door het maandloon te vermenigvuldigen met drie en te delen door dertien.".
```

### employment-contracts-act-1978-recopy-2026-12 p-ee8b2d0f85d835fb8bffbe51 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-5460b4850f86f3cada92aa4b (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 3. In de voormelde collectieve arbeidsovereenkomst van Art. 3. Dans la convention collective de travail précitée du 12 juin 2014
12 juni 2014 betreffende diverse arbeidsvoorwaarden wordt na hoofd- relative aux conditions de travail diverses, un nouveau chapitre Vbis est
stuk V (Kosten verbonden aan medische schifting en tachograaf) een inséré après le chapitre V (Frais liés à la sélection médicale et au
nieuw hoofdstuk Vbis ingevoerd dat als volgt luidt : tachygraphe), qui est rédigé comme suit :
″HOOFDSTUK Vbis. — Kosten verbonden aan de opleidingen vakbekwaam- ″CHAPITRE Vbis. — Coûts liés aux formations aptitude professionnelle
heid chauffeurs (code 95) des chauffeurs (code 95)
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-6f9764cc80371f7c767812fc (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-0206dbd04986d6b0f2093e0f (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e96b99a6a9c5f01cb2632fb3 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e0b889600dfee82182a9b3c7 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-25050c81814fcd11fbd2fb7b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à la modification de la
wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 convention collective de travail du 12 juin 2014 relative aux conditions
betreffende diverse arbeidsvoorwaarden. de travail diverses.
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-e7e33f61a660db31b622df1e (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-213e2bf76e10fa93ffd2f6e3 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
33848 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
HOOFDSTUK IV. — Diverse bepalingen CHAPITRE IV. — Dispositions diverses
```

### pc124-cao-2019-09-30-driver-code-95-training-costs-binding-royal-decree-2020-03-06 p-1e12845a83616471d792d1b4 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. De bijzondere aanvullende vorstvergoeding wordt aan de Art. 4. L’indemnité-gel complémentaire spéciale est payée aux ayants
gerechtigden respectievelijk in de loop van de maanden juni 2020 droit respectivement pendant le mois de juin 2020 et de juin 2021 par
en juni 2021 uitbetaald door Constructiv, op basis van de inlichtingen Constructiv, sur la base des renseignements fournis par les organismes
verstrekt door de bij artikel 8 van de statuten van Constructiv beoogde de paiement, visés à l’article 8 des statuts de Constructiv.
uitbetalingsinstellingen.
De vergoeding wordt slechts uitbetaald wanneer ze minimum L’indemnité n’est payée que lorsqu’elle s’élève à minimum 15 EUR.
15 EUR bedraagt. In voorkomend geval wordt ze samen met de Le cas échéant, elle est payée ensemble avec l’indemnité pour l’exercice
vergoeding voor het volgende dienstjaar uitbetaald indien het totaal suivant lorsque le montant total des indemnités s’élève à minimum
van de vergoedingen minimum 15 EUR bedraagt. 15 EUR.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-92a00f778fd0a8e5a16bcb0a (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 6. Les frais liés à la sélection et à la surveillance médicale des Art. 6. De kosten die verbonden zijn aan de geneeskundige schifting
conducteurs de véhicules à moteur, tel qu’instauré par l’arrêté royal en het geneeskundig toezicht op de bestuurders van motorvoertuigen,
du 23 mars 1998 (Moniteur belge du 30 avril 1998), sont pris en charge ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch
par l’employeur. Le coût administratif est remboursé par le travailleur Staatsblad van 30 april 1998), worden gedragen door de werkgever. De
s’il quitte volontairement l’entreprise ou est licencié pour motif grave administratieve kost wordt terugbetaald door de werknemer, indien hij
dans l’année d’obtention du permis. de onderneming vrijwillig verlaat of ontslagen wordt omwille van
dringende reden binnen het jaar van het bekomen van het bewijs.
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 60. Op het ogenblik dat de arbeider een opleiding volgt, kan Art. 60. Au moment où l’ouvrier suit une formation, une clause
een scholingsbeding bij de arbeidsovereenkomst worden gevoegd d’écolage peut être ajoutée au contrat de travail conformément à
overeenkomstig artikel 22bis in de wet op de arbeidsovereenkomsten l’article 22bis dans la loi du 3 juillet 1978 sur les contrats de travail.
van 3 juli 1978.
TITEL IV. — Aanvullende stelsels en maatregelen ter bevordering TITRE IV. — Régimes et mesures complémentaires de promotion
van de tewerkstelling de l’emploi
HOOFDSTUK I. — Ontwikkeling van specifieke opleidingsprogramma’s CHAPITRE Ier. — Développement de programmes spécifiques de formation
Afdeling 1. — De opleiding van ongeschoolde arbeiders Section 1re. — Formation des travailleurs non qualifiés
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-2ce66f540b5a8b0a69782967 (context by lk-ba57cc98-1ef1-48df-97cb-13456a40cb43)

```text
Art. 61. Constructiv stelt specifieke opleidingsmodules op die afge- Art. 61. Constructiv établit des modules spécifiques de formation
stemd zijn op de bedoelde arbeiders van de in artikel 1 ondernemingen adaptés aux ouvriers des entreprises visées à l’article 1er qui ne
die geen enkele beroepsbekwaamheid hebben. disposent d’aucune qualification professionnelle.
Het beheerscomité bedoeld in artikel 23 van de statuten van Le comité de gestion prévu à l’article 23 des statuts de Constructiv se
Constructiv spreekt zich uit over de aard en de duur van deze bij lid 1 prononce sur la nature et la durée des modules spécifiques visées à
bedoelde specifieke modules. l’alinéa 1er.
Afdeling 2. — De tewerkstellings- of opleidingspremies Section 2. — Les primes à l’emploi ou à la formation
```

### employment-contracts-act-1978-recopy-2026-12 p-3be9e4e8ed77da626ecc1883 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-af4ca1b32dee560937cf9513 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65.§ 1. Onder concurrentiebeding wordt verstaan het beding waarbij de werkman de verbintenis aangaat bij zijn vertrek uit de onderneming geen soortgelijke activiteiten uit te oefenen, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden bij een concurrerende werkgever, waardoor hij de mogelijkheid heeft de onderneming, die hij heeft verlaten, nadeel te berokkenen door de kennis, die eigen is aan die onderneming en die hij op industrieel of op handelsgebied in die onderneming heeft verworven, voor zichzelf of ten voordele van een concurrerende onderneming aan te wenden.
§ 2. Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorieën van functies of op functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn bepaald. Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure, mogen de categorieën van functies of de functies worden aangeduid op ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : de bedragen van 16 100 EUR en 32 200 EUR worden bij indexering respectievelijk gebracht op 25.277 EUR) en op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 25.921 EUR en op 51.842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
```

### employment-contracts-act-1978-recopy-2026-12 p-c306b6652645cb47a4c6b43f (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorieën van functies of voor de functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorieën van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in § 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978-recopy-2026-12 p-f95308f099429ce76abbbfe9 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1° het moet betrekking hebben op soortgelijke activiteiten;
2° het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de beëindiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comités of de paritaire subcomités kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978-recopy-2026-12 p-5c884887b5315d44bf1efc03 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4a9aa5e6674561305fbb1866 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65/1.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

