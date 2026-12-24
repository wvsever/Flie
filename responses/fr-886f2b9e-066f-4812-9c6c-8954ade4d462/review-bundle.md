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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.5,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 }
]
```

## lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387

- inputSha256: `b1998864e70097c55119176935274ced29e62b1b5fea82c424553e950362e924`
- dependencyDigests: `{}`
- passages: pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (context), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387","kind":"definition","title":"PC 124 category II (agreement 123570, art. 6): workers not fully familiar with a trade of arts. 8 and 9, and workers who show some skill in their usual work, with a list of example functions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Tot de categorie II behoren de arbeiders die niet volledig vertrouwd"},{"id":"e2","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Behoren verder tot deze categorie : de arbeiders die bij de uitvoering"},{"id":"e3","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"zijn met één der in de artikelen 8 en 9 opgesomde beroepen."},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"van hun gewoon werk enige vaardigheid aan de dag leggen."},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Onder meer worden volgende taken door de arbeiders van"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"gewone betonwerkers; gewone polijsters van beton; grondwerkers;"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b9e32635c48d9dbfaa44adcd","quote":"Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"asbest of van asbesthoudende materialen, zijn eveneens van toepassing"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"op de arbeiders actief in de verwerking en het afvoeren van zwak"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"gebonden asbestafval."},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd"},{"id":"e22","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e23","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."}],"actor":{"text":"Blue-collar workers under joint committee 124.","evidenceIds":["e1","e2"]},"action":{"text":"Category II covers workers who are not fully familiar with one of the trades listed in arts. 8 and 9, and also workers who show some skill in carrying out their usual work.","evidenceIds":["e1","e3","e2","e4"]},"conditions":[{"text":"The list of functions is given 'among others' ('onder meer'): for example ordinary concrete workers, navvies, mason's and plasterer's assistants, demolishers and rail layers, certain work in compressed air, asbestos demolition or removal workers who use specific protective equipment and are exposed to asbestos (also the workers of art. 11bis, see the next condition), and operators of simple lifting equipment.","evidenceIds":["e5","e6","e7","e8","e12","e13","e14","e15"]},{"text":"Since 1 December 2021 the category provisions for asbestos demolition and removal workers also apply to workers engaged in processing and removing weakly bound asbestos waste (art. 11bis, inserted by art. 4 of agreement 172483/CO/124; see lk-e9100432-4505-45e0-8f68-dbe1270807b8).","evidenceIds":["e12","e13","e14","e15","e11"]},{"text":"For both asbestos groups category II is only the starting category: art. 6, as replaced from 1 December 2021, raises their wage to at least that of category II A, or moves them to II A or III, in the cases it lists (certificate and evaluations, or no enrolment in the training within a year of hiring); see lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25.","evidenceIds":["e8","e21","e22","e23","e12","e13","e14","e15"]}],"timing":[{"text":"In force from 1 July 2014 for an indefinite period (agreement 123570, art. 15), made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015). The asbestos item was replaced, and art. 11bis inserted, from 1 December 2021 by agreement 172483/CO/124, made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced item and art. 11bis are generally binding from 22 December 2021.","evidenceIds":["e9","e10","e11","e12","e16","e17","e18","e19","e20"]}],"limitations":["Category II A (art. 7) and categories III and IV (arts. 8 and 9) are separate rules and are not stated here. Amendments after 2022 were not searched for.","Split on 23 December 2026 from lk-69851fdc-ced9-456e-86f0-5c1685dc143d; this record states only the definition of category II.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e1"],"note":"Atomic successor: the definition of category II."}]}
```

## lk-110377b1-8485-4e3d-a7bd-856be708a419

- inputSha256: `bd2eb5ddd9b4d6544a63142a8f1bd7f5d1f05d584e9b414c88cd8637d1724bdb`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (context), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (cited), pc124-cao-2019-09-30-travel/p-43f9ce0dcb244d3b48eab490 (cited), pc124-cao-2019-09-30-travel/p-64e5cffe60d8112a01a355a9 (cited), pc124-cao-2019-09-30-travel/p-614438400750d4ea88618e54 (cited), pc124-cao-2019-09-30-travel/p-264f6e03578ba20b36661db6 (cited), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (cited), pc124-cao-2019-09-30-travel/p-8dbfdef2d688257b87aea9eb (context), pc124-cao-2019-09-30-travel/p-ad7d129ea825d1542ad3d7ff (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-110377b1-8485-4e3d-a7bd-856be708a419","kind":"financial","title":"PC 124 travel CAO 2019 art. 5 §§ 1-3: mobility allowance due for all kilometres when the daily distance is at least 10 km; 2019 per-km base amounts","actor":{"text":"PC 124 blue-collar worker, or young person employed under a contract in a dual learning scheme (art. 1 of the agreement), travelling between home and work (or pick-up point).","evidenceIds":["e1","e22"]},"action":{"text":"Receives a mobility allowance for all actually travelled kilometres when the actual total daily distance is at least 10 km (for a worker driving staff, see the exception for § 5).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"The provisions on the mobility allowance also apply to young people employed under a contract in a dual learning scheme (art. 1, third paragraph, of the 2019 agreement). The text extends only the mobility allowance to them, not the reimbursement of travel costs.","evidenceIds":["e22"]}],"exceptions":[{"text":"A worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance (art. 6).","evidenceIds":["e7","e8"]},{"text":"The § 3 base amounts do not apply where § 4 (worker travelling alone to the site in a company vehicle at the employer's request, no collective transport possible) or § 5 (worker driving staff to and from the workplace outside working hours in a vehicle provided by the employer) sets a different amount. The § 5 allowance is set per kilometre actually travelled from the first kilometre, not only from a daily distance of 10 km; it is recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c.","evidenceIds":["e9","e10","e12","e13"]}],"timing":[{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so this rule is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"2019 text: train travellers EUR 0.0870 per km on the train card (§ 2); other means: base amount per km (return) by daily distance band, from EUR 0.0619 (0-59 km) to EUR 0.0868 (260 km and more), multiplied by total kilometres (§ 3).","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","Only the 260 km row of the § 3 table (p-614438400750d4ea88618e54) and § 1 were assigned; §§ 2-3 were read as context. The amounts are the 2019 values. The amending agreements of 26 June 2023 (which replaced the § 4 table) and 5 February 2026 do not amend art. 5 §§ 1-3 or § 5, and a signatory union's copy of scale B valid from 1 February 2026 (pc124-barema-b-2026-02-01, secondary source) applies the same § 3 rates (1 km EUR 0.0619; 60 km EUR 4.0560; 260 km EUR 22.5680). The § 2 train rate was not cross-checked against scale A, and indexation by any other text was not checked.","The deposited text of the agreement of 5 February 2026 (pc124-cao-2026-02-05-travel, arts. 3 and 6) adds to art. 1 that, from 1 January 2026, journeys to and from the place where planned winter training is given also give rise to the travel interventions, including this mobility allowance (see lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47); no royal decree making that agreement generally binding is archived.","Art. 5 § 5 derogates in terms from §§ 3 and 4 and not from § 1; that the 10 km minimum does not apply to it is read from the words 'vanaf de eerste kilometer'. The union's copy of scale B valid from 1 February 2026 (pc124-barema-b-2026-02-01, secondary source) lists the staff-driver amount from 1 km in the same way.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus."},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-43f9ce0dcb244d3b48eab490","quote":"mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-64e5cffe60d8112a01a355a9","quote":"o tot 59 km € 0,0619 o à 59 km € 0,0619"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-614438400750d4ea88618e54","quote":"260 km en meer € 0,0868 260 km et plus € 0,0868"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-264f6e03578ba20b36661db6","quote":"§ 4. In afwijking op paragraaf 3 zijn de § 4. Par dérogation au paragraphe 3, les montants"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,"},{"id":"e11","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e039303bf87e4359f6a75525","quote":"De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 5, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4

- inputSha256: `467e76e4dd26d0f576185935387088a0885496520c45ad41e7fcd909371ac9a8`
- dependencyDigests: `{}`
- passages: pc200-cao-2026-10-08-construction-white-collar-pension/p-d14b29893114de825791bf1c (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-20e05e9cb495fc4d3db1dc71 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cba0f2e6063c52bce540eb86 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-8f3919dd0a8e22e4fa039d3a (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-ab0b838a214a797928c31556 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-47bbd3a7c17c287176b6a4df (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-1f8a014c2760647168a0b9fe (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a24bb84b648cc0942eee5680 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-3647d7327c7525892c4163f3 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-063297d32076a83f64240b35 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-edca98aa201a71aacd95fb29 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-294b97c21be2e9dfba9738c7 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-56c6a4dc6f2e490119210b0b (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cec5043b1dace2500185e9de (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-77d789586b49dca879abe93e (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-212644ae86c257db1a758f26 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-d39e9c653779cc2fff0a7bfd (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-047a6285a04879ef815737bd (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-e53c27ad57d4a82fd7794064 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-555d7bad06ba0b993abbab95 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-b23f22a64757d705221c3f0e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-b2f3aba0e4c280fbb706c47a (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-db508fe915b8d15a1d889412 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-358107861f2df3b01858c6e7 (context), pc200-pension-binding-royal-decree-2025-08-29/p-c65b2a08fd4d86685d7a3de6 (context), pc200-pension-binding-royal-decree-2025-08-29/p-53df2c7a5c3642992b1c948f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-35a283af671aea619a1675b6 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-e889901ee4ad9db77bd74f92 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a669585a5e9f571a842fd73e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-4b8adb3a81eb57f3d1810f29 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-0bef9524b6c170a8af0c5ea1 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-62ab2042dfe3d3da7bd415ef (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cf5f51c4ce5d4262bd1f9d27 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a8c4bb1607adeaea6efb0285 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-a38172373ca3ebed19c52cd7 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9337d89e3d93aa061183faf0 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-4a4a916576a43037bec0af48 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-250a0f1c8211629ea5f626e8 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9c98af5a9ebec5a6a72b540e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-f58c76e1917d07297e74801d (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-b6dfea6f8e8cf791e4d7071b (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-eefaf5dffe36716782f5ac8f (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-671068625ca0e5aecba7370e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4","kind":"amendment","title":"PC 200 construction white-collar sector pension: the CAO of 8 October 2026 (202739) enters into force on 1 January 2027 for an indefinite period and replaces 192922 (art. 12 § 1); the global employer contribution stays 2.23% and rises to 3.264% of the reference salary only from 1 January 2030; no binding royal decree in the archive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"§1 Deze collectieve arbeidsovereenkomst treedt"},{"id":"e2","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"in werking op 1 januari 2027 en wordt gesloten"},{"id":"e3","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"voor onbepaalde duur, met dien verstande dat"},{"id":"e4","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"het SAP Bedienden Ondernemingsactiviteit"},{"id":"e5","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"de globale patronale bijdrage pas met ingang van"},{"id":"e6","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"1 januari 2030 zal worden opgetrokken van"},{"id":"e7","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"2,23% naar 3,264% van het referteloon."},{"id":"e8","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e9","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"maart 2025 betreffende het sectoraal aanvullend"},{"id":"e10","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"192922/CO/200) die de collectieve"},{"id":"e11","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-ab0b838a214a797928c31556","quote":"2,23 % van het referteloon."},{"id":"e12","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"§3 Met ingang van 1 januari 2030 wordt de"},{"id":"e13","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"3,264% van het referteloon."},{"id":"e14","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"gelijk aan 3,099% van het referteloon;"},{"id":"e15","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-063297d32076a83f64240b35","quote":"bezoldigingscode 14, en vanaf 1 januari 2026"},{"id":"e16","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8f3919dd0a8e22e4fa039d3a","quote":"met DmfA bezoldigingscode 15, zoals dit"},{"id":"e17","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8f3919dd0a8e22e4fa039d3a","quote":"voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e18","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-47bbd3a7c17c287176b6a4df","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e19","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-47bbd3a7c17c287176b6a4df","quote":"percentages overeenkomstig te verhogen."},{"id":"e20","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e21","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"op voorwaarde dat:"},{"id":"e22","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"bevoegdheid van PC 124;"},{"id":"e23","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"Ondernemingsactiviteit Bouw; en"},{"id":"e24","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"Technische Bedrijfseenheid waarin deze"},{"id":"e25","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-212644ae86c257db1a758f26","quote":"worden uitgesloten uit het toepassingsgebied van"},{"id":"e26","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-212644ae86c257db1a758f26","quote":"2023 in de betrokken Technische Bedrijfseenheid"},{"id":"e27","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-d39e9c653779cc2fff0a7bfd","quote":"op ondernemingsniveau die minstens"},{"id":"e28","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-d39e9c653779cc2fff0a7bfd","quote":"zij aantonen dat zij op dat moment voor al hun"},{"id":"e29","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-047a6285a04879ef815737bd","quote":"het SAP Bedienden Ondernemingsactiviteit"},{"id":"e30","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-047a6285a04879ef815737bd","quote":"Werkgevers te allen tijde gelijkwaardig zijn aan"},{"id":"e31","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b23f22a64757d705221c3f0e","quote":"Bouw te vallen, moest ten laatste op 15"},{"id":"e32","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b23f22a64757d705221c3f0e","quote":"september 2025 per aangetekend schrijven de"},{"id":"e33","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b2f3aba0e4c280fbb706c47a","quote":"15 september 2025 geen (geldig) verzoek tot"},{"id":"e34","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b2f3aba0e4c280fbb706c47a","quote":"2026 niet langer uitgesloten uit het"},{"id":"e35","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-db508fe915b8d15a1d889412","quote":"De betrokken Werkgevers vallen vanaf 1 januari"},{"id":"e36","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest"},{"id":"e37","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-e889901ee4ad9db77bd74f92","quote":"Bouw te vallen, moet ten laatste op 14"},{"id":"e38","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-e889901ee4ad9db77bd74f92","quote":"september 2029 per aangetekend schrijven de"},{"id":"e39","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a669585a5e9f571a842fd73e","quote":"14 september 2029 geen (geldig) verzoek tot"},{"id":"e40","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a669585a5e9f571a842fd73e","quote":"2030 niet langer uitgesloten uit het"},{"id":"e41","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"uiterlijk 6 maanden na de oprichting of juridische"},{"id":"e42","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a38172373ca3ebed19c52cd7","quote":"niet meer minstens gelijkwaardig is aan het SAP"},{"id":"e43","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a38172373ca3ebed19c52cd7","quote":"het eerste kwartaal volgend op het kwartaal dat"},{"id":"e44","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"0,125% van het referteloon;"},{"id":"e45","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"beheerskosten, gelijk aan 0,040% van"},{"id":"e46","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-250a0f1c8211629ea5f626e8","quote":"hetzij zo snel mogelijk na de oprichting of de"},{"id":"e47","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-0bef9524b6c170a8af0c5ea1","quote":"de Inrichter al de bovenvermelde documenten"},{"id":"e48","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"stavingstukken) hebben ontvangen tegen hetzij"},{"id":"e49","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"wijziging, hetzij 6 maanden na de datum waarop"},{"id":"e50","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"De datum op de poststempel geldt als bewijs van"},{"id":"e51","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-cf5f51c4ce5d4262bd1f9d27","quote":"eenmalig en verklaringen en attesten die na de"},{"id":"e52","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-9c98af5a9ebec5a6a72b540e","quote":"ingediend zullen niet meer in aanmerking worden"},{"id":"e53","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-eefaf5dffe36716782f5ac8f","quote":"uitsluiting van de studenten, leerlingen"},{"id":"e54","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-eefaf5dffe36716782f5ac8f","quote":"en personen tewerkgesteld met een flexi-"}],"actor":{"text":"Employers and white-collar employees in construction business activity within the PC 200 sector pension scheme (SAP Bedienden Ondernemingsactiviteit Bouw).","evidenceIds":["e4"]},"action":{"text":"The agreement of 8 October 2026 replaces, from 1 January 2027, the sector pension agreement of 13 March 2025 (192922/CO/200), which had itself replaced the agreement of 8 December 2022 (177842/CO/200) as amended on 14 September 2023 (182603/CO/200).","evidenceIds":["e1","e2","e8","e9","e10"]},"conditions":[{"text":"Scope (art. 2 § 1): the agreement applies to PC 200 employers and the PC 200 white-collar employees they employ only if, cumulatively, (i) the employer falls under PC 124 for all or part of its manual workers, (ii) the PC 200 employees work wholly or partly in the construction business activity, and (iii) they are employed in a technical business unit in which the employer also employs manual workers under PC 124. Students, apprentices and persons employed under a flexi-job contract are not covered (art. 1, definition of the white-collar employees concerned).","evidenceIds":["e21","e22","e23","e24","e53","e54"]}],"exceptions":[{"text":"Exclusion (art. 10 § 1): employers that, by 1 January 2023 at the latest, already provided for all their construction-activity white-collar employees in the technical business unit concerned one or more company-level supplementary pension schemes at least equivalent to the sector scheme are excluded from its scope, under the rules of annex 2; employers founded, or first falling within the scheme because of changed circumstances, on or after 1 January 2023 may also be excluded if they prove such an equivalent scheme at that time. The exclusion lasts only as long as the company scheme stays equivalent and the annex 2 conditions are met.","evidenceIds":["e25","e26","e27","e28","e29","e30"]},{"text":"An earlier exclusion did not continue by itself in 2026 (annex 2, art. 4 § 1, which restates the rule already in annex 2 of 192922): the employer had to send the organiser of the scheme its declaration and an actuarial certificate by registered letter by 15 September 2025; excluded employers without a valid request by that date are no longer excluded and have fallen under the sector scheme since 1 January 2026.","evidenceIds":["e31","e32","e33","e34","e35","e36"]},{"text":"To stay outside the scheme from 1 January 2030, the employer must send a new declaration and actuarial certificate by registered letter by 14 September 2029 at the latest; excluded employers without a valid request by that date fall under the sector scheme from 1 January 2030 (annex 2, art. 4 § 2).","evidenceIds":["e37","e38","e39","e40"]},{"text":"Employers founded or first falling within the scheme on or after 1 January 2023 must send the organiser the declaration, the actuarial certificate and the supporting documents by registered letter as soon as possible after the founding or legal change, or after they first fall under PC 200 for these white-collar employees, first employ them or first fall under PC 124 for part of their manual workers. For an exemption that starts at once, the organiser must have received all these documents at the latest 6 months after that founding, change or date; the postmark date counts as proof of sending. The request can be made only once, and declarations and certificates submitted after those 6 months are not taken into account (annex 2, art. 4 § 3). An employer whose company scheme is no longer equivalent, or who does not supply the requested certificates and declarations in time, falls under the sector scheme from the first quarter after the quarter in which this happens (annex 2, art. 6 § 1).","evidenceIds":["e41","e42","e43","e46","e47","e48","e49","e50","e51","e52"]}],"timing":[{"text":"In force 1 January 2027 for an indefinite period; the scheme itself applies since 1 January 2023.","evidenceIds":["e2","e3"]},{"text":"The global employer contribution is raised from 2.23% to 3.264% of the reference salary only from 1 January 2030.","evidenceIds":["e5","e6","e7","e12"]}],"quantities":[{"text":"Global employer contribution: 2.23% of the reference salary from 1 January 2026 (art. 11 § 2); 3.264% from 1 January 2030 (art. 11 § 3), of which 3.099% for the pension commitment including the 8.86% special RSZ contribution, 0.125% for the solidarity commitment and 0.040% for management costs.","evidenceIds":["e7","e11","e12","e13","e14","e44","e45"]},{"text":"Reference salary (art. 11 § 1): the gross wage subject to social security contributions declared under DmfA remuneration codes 1, 3 and 4, code 14 from 1 January 2024 and code 15 from 1 January 2026, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368 ('maal 1,0368'). Under §§ 2 and 3 the multiplication by the factor 1.0368 is applied by raising the listed percentages accordingly, so each percentage applied to the declared gross wage is that percentage times 1.0368 (the agreement does not state the raised percentages).","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"limitations":["Source: deposited PC 200 agreement of 8 October 2026 (202739/CO/200, pc200-cao-2026-10-08-construction-white-collar-pension), registry status FUTURE_EFFECTIVE; a collective agreement, not legislation. Art. 13 asks for a royal decree declaring it generally binding; no such decree is in the archive, and FOD WASO's agreement search, read 8 December 2026 (not archived), showed none, so the agreement is not shown to be generally binding.","Not stated in this record: the equivalence test for company schemes (annex 2, art. 3, with different minimum contributions from 1 January 2026 and from 1 January 2030), the pension rules (annex 1) and a full comparison of this agreement with 192922.","The 2026 rule is recorded in lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89 (192922 as amended by 195635), which this agreement replaces from 1 January 2027 (art. 12 § 1, e8-e10). The relationship is stated here in text only: schema 1.1.0 has no typed relationships.","For Flie: concerns PC 200 white-collar staff of construction companies, not PC 124 manual workers. Flie computes no pension and must not treat the 2030 rate as applying before 1 January 2030.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the factor 1.0368 to the reference salary (art. 11 § 1, 'maal 1,0368', p-8f3919dd0a8e22e4fa039d3a) and its application by raising the percentages (§§ 2 and 3), the cumulative scope conditions of art. 2 § 1 (p-56c6a4dc6f2e490119210b0b) and the art. 10 § 1 exclusion of employers with an equivalent company scheme (p-212644ae86c257db1a758f26, p-d39e9c653779cc2fff0a7bfd).","Annex 2, art. 4 § 3: the text sets the limit on the date by which the organiser must have received the documents, and adds that the postmark date counts as proof of sending; it does not say whether a letter posted within the 6 months but received later is in time."]}
```

## lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12

- inputSha256: `a713ee212e1b3e43f668ba32d56676e2504944681b472e0cb43553140431fd5f`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-1c9e5442543f368f5fad8425 (context), pc124-cao-2005-12-22-working-time/p-2e56c354bf1d27a5207b4c4c (cited), pc124-cao-2005-12-22-working-time/p-0d2f65d91e5ca0c669ef5122 (context), pc124-cao-2005-12-22-working-time/p-8ead7829c1b19643e692a34b (context), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (cited), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-c48c7e928a9dda4ad258b6cb (context), pc124-cao-2005-12-22-working-time/p-14791ddea49229c8a78465ae (cited), pc124-cao-2005-12-22-working-time/p-1f79b9ef684a895991786326 (cited), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-92827e4fef6b1243f03a6eb6 (cited), pc124-cao-2005-12-22-working-time/p-829c3af4cb3e2e90fe57dde8 (context), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (cited), pc124-cao-2005-12-22-working-time/p-54991d22ac6b49efed965e34 (context), pc124-cao-2005-12-22-working-time/p-85e1ff983ebe350eaf48ef56 (cited), pc124-cao-2005-12-22-working-time/p-bd1c4091ef3c8f16ee1e6d27 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (cited), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (context), pc124-cao-2005-12-22-working-time/p-50003317ddbf674965c9323d (cited), pc124-cao-2005-12-22-working-time/p-0267d4f6bffa953ca58ff160 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12","kind":"threshold","title":"PC 124 working-time CAO 2005 arts. 29-30 (full-time workers): sector 10-hour-day regime — weekly time up to 10 hours more or less than 40, at most 2 hours a day more or less","actor":{"text":"Employer of a PC 124 undertaking that has joined the sector 10-hours-a-day regime under chapter 6, in respect of its full-time manual workers (arbeiders and arbeidsters) only: the agreement applies to the employers and the manual workers of the undertakings under the Joint Committee for the construction industry (art. 1), and its provisions apply only to those of them who are employed full time (art. 5), so the regime does not extend to its part-time workers or its white-collar staff.","evidenceIds":["e1","e2","e8","e18","e22","e23","e24"]},"action":{"text":"May adapt the 40-hour weekly working time (art. 8) of its full-time manual workers to production needs by increasing or decreasing it by at most 10 hours; the weekly credit is used Monday to Friday with at most 2 hours a day more or less than the daily working time in the work rules.","evidenceIds":["e2","e3","e4","e5","e6","e7","e18","e22","e23","e24"]},"conditions":[{"text":"Only after joining the sector regime (art. 35), which follows the chapter 6 procedure: the adhesion is for a period of one to two application periods of 12 months (art. 39), and the Restricted Committee of PC 124 decides on the requests for approval of the adhesion deeds and agreements (art. 44). The procedure itself is not covered by this record.","evidenceIds":["e8","e19","e20"]},{"text":"The average weekly working time of 40 hours must be kept over an uninterrupted period of 12 months (art. 48), by schedules shorter than 40 hours a week and/or full paid rest days (art. 31), one rest day per eight extra hours worked (art. 32 § 2); see lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32 and lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232.","evidenceIds":["e34","e35","e36","e37","e38"]},{"text":"When the 40-hour average is kept through shorter schedules, the minimum daily working time is 6 hours (art. 32 § 1, context).","evidenceIds":["e9","e11"]},{"text":"The workers concerned by a regime of chapter 5 (which includes arts. 29-30) must be employed under an open-ended contract or a contract for a clearly defined work (art. 36).","evidenceIds":["e12","e13","e16"]},{"text":"During the application of such a regime the undertaking must commit itself to maintain its employment level during the application period (art. 38).","evidenceIds":["e14","e15","e17"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e10"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e25","e26","e27","e28","e29","e30","e31","e32","e33"]}],"quantities":[{"text":"Weekly time up to 10 hours more or less than the weekly working time; up to 2 hours a day more or less than the daily working time in the work rules; a daily minimum of 6 hours in shorter schedules. These are maxima, not fixed amounts.","evidenceIds":["e4","e7","e9"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 30 § 1 (in the same passage), 32 § 1 and 35 are cited; arts. 32 § 1 and 35 are context passages. Art. 30 § 2 keeps availability time (art. 4) unaffected; not covered. Evidence e11 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column.","Merged from lk-b56a2de0-16ba-4801-89d3-55f963a84f4c (posting-sheet guidance): the English sheet words the 10 hours and 2 hours as fixed increases or reductions, while the French and Dutch sheets and the agreement state both as maxima ('maximum 10 uur', 'maximaal 2 uur per dag'); the English wording is a translation looseness. The posting sheet (guidance, not law; Dutch version, section 4.4) reports the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006) for the CAO of 22 December 2005 (78810) and the royal decree of 25 December 2023 (Gazette of 23 January 2024) for the CAO of 26 June 2023 (181723); both decrees are archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) and confirm these dates; general binding force rests on them (for the CAO of 22 December 2005 see timing), not on the posting sheet.","Arts. 36 and 38 stand in chapter 6 (common provisions for the flexible work regimes) and apply expressly to 'een in hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde arbeidsregeling'; arts. 29-30 are in chapter 5 ('10 uren per dag', art. 29 quoting 'regeling van de 10 uren per dag'), so both are conditions recorded above. Not covered by this record: the rest of chapter 6 (art. 37 on guaranteed pay during incapacity, and the adhesion procedure of arts. 40 to 43 and 45 to 47), and art. 30 § 2.","LR5 improvement 2026-12-10: the actor and action say that the regime concerns the full-time manual workers of PC 124 undertakings (arts. 1 and 5), the quantities are worded as maxima, and the accession condition names the adhesion period (art. 39) and the Restricted Committee's approval (art. 44); the rest of the adhesion procedure (arts. 40 to 43 and 45 to 47) is not covered. The agreement is generally binding from 1 January 2006 (see timing)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"Artikel 29. Door de toepassing van de sectorale"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"regeling van de 10 uren per dag mag de werkgever"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"de bij artikel 8 bedoelde wekelijkse arbeidsduur"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"door deze wekelijkse duur met maximum 10 uur te"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"verhogen of te verminderen."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"de loop van maandag tôt vrijdag, ten beloop van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-2e56c354bf1d27a5207b4c4c","quote":"maximaal 2 uur per dag meer of minder ten"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-491c64f5ab751b917871e70c","quote":"sectorale regeling is toegetreden volgens de"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-14791ddea49229c8a78465ae","quote":"korter zijn dan 6 uur"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-92827e4fef6b1243f03a6eb6","quote":"d'horaires de travail d'une durée inférieure (durée minimale par jour de 6"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"hoofdstuk 5 bedoelde arbeidsregeling, moeten"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor onbepaalde tijd of een arbeidsovereen-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"Tijdens de toepassing van een in"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"dememing zich ertoe verbinden het tewerkstel-"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor een duidelijk omschreven werk."},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"lingspeil in de onderneming te behouden geduren-"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-85e1ff983ebe350eaf48ef56","quote":"van toepassing op de werkgevers en de arbeiders"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-27762598926a4a6086a1fe8e","quote":"die minimum 1 en maximum 2 toepassingsperio-"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b329a3d546e3e5d554a6434c","quote":"verlengd. Dit Comité beslist"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e33","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"van 40 uur moet worden nageleefd over een"},{"id":"e35","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"ononderbroken période van 12 maanden."},{"id":"e36","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-50003317ddbf674965c9323d","quote":"door het invoeren van uurregelingen met een"},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-50003317ddbf674965c9323d","quote":"en/of door de toekenning van betaalde volledi-"},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1f79b9ef684a895991786326","quote":"één rustdag per acht gepresteerde bijkomende"}],"relationships":[{"type":"MERGED_FROM","target":"lk-b56a2de0-16ba-4801-89d3-55f963a84f4c","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"The duplicate stated the 10 hours a week and 2 hours a day (Monday to Friday) regime of arts. 29-30 from the FPS Employment posting sheets (guidance); this record states it from the deposited agreement and also carries the accession condition (art. 35) and the daily minimum of 6 hours. The duplicate's remaining content (40-hour average kept by shorter schedules and/or paid rest days) is in lk-77ffb7c5-b4af-4a79-84f4-55d2707a1f32."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e21"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 29, Art. 35, Art. 8, Art. 58, Art. 10, Art. 36, Art. 38, Art. 1, Art. 39, Art. 44, Art. 5, Art. 31, Art. 32, Art. 48."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-472177b1-5745-472f-8c18-e28503b45327

- inputSha256: `c84072a236f81cad953d3e3b0e9e5e0def20ff22ab469485496af2a3b5476e64`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-9e5c380e537fdd7d0cda8e32 (context), pc124-cao-2005-12-22-working-time/p-73f1eeec877514a8e9d0d2fd (cited), pc124-cao-2005-12-22-working-time/p-b543c1443ba151e40d603f3d (context), pc124-cao-2005-12-22-working-time/p-82bd36769174aa201a3c34f4 (context), pc124-cao-2005-12-22-working-time/p-8c330a15301832a74aa4225d (cited), pc124-cao-2005-12-22-working-time/p-eb8a7b0a5d5ba982bad2b183 (cited), pc124-cao-2005-12-22-working-time/p-d9f1e383625c958076f7ca5f (cited), pc124-cao-2005-12-22-working-time/p-58c96fe1e2fed091cae853e3 (cited), pc124-cao-2005-12-22-working-time/p-9d70c22a3c2340ed438e372c (cited), pc124-cao-2005-12-22-working-time/p-f27cd8df0f1f71210d8091e6 (cited), pc124-cao-2005-12-22-working-time/p-fc3845d3881dc957b4e4cdfe (cited), pc124-cao-2005-12-22-working-time/p-5883b88dd68573e1547e4829 (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (cited), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-472177b1-5745-472f-8c18-e28503b45327","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model collective adhesion agreement to the 10-hour-day regime, including an eight-hour guaranteed wage","actor":{"text":"PC 124 undertaking (other than small undertakings without union delegation) adhering to the 10-hours-a-day regime by collective adhesion agreement, and the trade unions signing it.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The model agreement records the regime (weekly time up to +10 hours; up to 2 extra hours a day above the normal daily time in the work rules; 40-hour average kept over the year by shorter schedules and/or paid rest days; extra hours paid at the normal hourly rate when shorter schedules or compensatory rest are applied) and states that a wage of eight hours is guaranteed; the employer undertakes to maintain the employment level in the undertaking during the validity of the agreement (form art. 9, point 1; art. 38 of the CAO, see lk-78b32839-97d6-4c50-be07-5c8e21325ea1) and to keep monthly performance statements under art. 52 (form art. 9, point 2). A document with the schedules that may be applied and the normal schedules is annexed (form art. 6), and after approval the agreement and that annex are attached to the work rules (form art. 8).","evidenceIds":["e3","e4","e5","e6","e7","e11","e13","e28","e29","e30","e31"]},"conditions":[{"text":"Signed by the employer and union representatives (each union sitting in PC 124 and represented in the delegation, or at least two most representative unions without a delegation); sent in duplicate to the chair of PC 124 for approval by the restricted committee.","evidenceIds":["e2","e12","e14"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e16","e17","e18"]}],"timing":[{"text":"The form states its own start and end dates and the 12-month reference period; validity must cover at least one 12-month application period (footnote).","evidenceIds":["e8","e9","e10"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e26","e27"]}],"quantities":[{"text":"+10 hours a week, +2 hours a day; eight-hour guaranteed wage.","evidenceIds":["e3","e4","e7"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","The phrase \"Een loon van acht uren wordt gegarandeerd\" appears in the model form (art. 5, point 5) but not in those words in the CAO body. The nearest body provision is art. 37: when the contract is suspended for incapacity for work, the guaranteed wage charged to the employer equals one fifth of the wage for the 40-hour week of art. 8 (that is, eight hours), and the same rule applies among others to the waiting day, short leave and public holidays. Whether the form sentence means only this, or also guarantees eight hours' pay on a shorter working day, and its binding force were not verified. Evidence e13 (art. 9 of the form) and e14 (address block) are context passages. Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-73f1eeec877514a8e9d0d2fd","quote":"Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-73f1eeec877514a8e9d0d2fd","quote":"overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uurworden"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"ten belope van maximum twee bijkomende uren per dag4."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"uurroosters toepast met een duur korter dan 40 uur en/of inhaalrust toekent. Een loon van"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"acht uren wordt gegarandeerd."},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9f1e383625c958076f7ca5f","quote":"Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"Artikel 10. Deze toetredingsovereenkomst treedt in werking op en"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f27cd8df0f1f71210d8091e6","quote":"D.w z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur."},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-fc3845d3881dc957b4e4cdfe","quote":"• Voor elk van de vakorqanisaties:"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-9d70c22a3c2340ed438e372c","quote":"2. de maandelijkse prestatiestaten6 op te maken conform artikel 52 van de collectieve"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a0583a6602a169e2ac122523","quote":"De Voorzitter van het Paritair Comité voor het Bouwbedrijf"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8c330a15301832a74aa4225d","quote":"3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door het"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-9d70c22a3c2340ed438e372c","quote":"1. het tewerkstellingspeil in de ondememing te behouden tijdens de geldigheidsduur van"},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-eb8a7b0a5d5ba982bad2b183","quote":"opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt"},{"id":"e31","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58c96fe1e2fed091cae853e3","quote":"van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 5, Art. 7, Art. 10, Art. 9, Art. 58, Art. 6, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5309b0e4-be5c-462b-ac73-1713538c8623

- inputSha256: `d99d0d70de2bd579425c399febcc8d429477db1f194b4eafedf5c7769217fdf9`
- dependencyDigests: `{}`
- passages: pc124-barema-a-2026-02-01/p-5293f9767862e09d18246b3f (cited), pc124-barema-a-2026-02-01/p-1bf76ba01393078b0c34828f (context), pc124-barema-a-2026-02-01/p-7182b9587c0d1a74a9359b8f (cited), pc124-barema-a-2026-02-01/p-124264878b46b04bf235a62c (context), pc124-barema-a-2026-02-01/p-f6262d52a22b583cbce2914a (context), pc124-barema-a-2026-02-01/p-8f4aa5205636d91580a29c37 (cited), pc124-barema-a-2026-02-01/p-a6bfd2542f1edef55c035ef0 (context), pc124-barema-a-2026-02-01/p-7cba584290d00054aef05195 (context), pc124-barema-a-2026-02-01/p-eb7e786bb257c8101225f889 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5309b0e4-be5c-462b-ac73-1713538c8623","kind":"financial","title":"PC 124 travel-cost scale A (train) from 1 February 2026: weekly commuting amount and daily mobility allowance of EUR 0.0870 per km from 5 km","actor":{"text":"PC 124 employer of manual workers, or of young people employed under a contract in a dual learning scheme (art. 1 of the travel CAO), who commute by train (scale A).","evidenceIds":["e2","e10","e13"]},"action":{"text":"Scale A gives, per distance in km as shown on the train card or on the NMBS website (arts. 4 and 5 § 2 of the travel CAO of 30 September 2019), a weekly amount for daily travel (\"Déplacement quotidien – Montant hebdomadaire\") and a daily mobility allowance (\"Indemnité de mobilité – Montant journalier\").","evidenceIds":["e3","e4","e11","e12"]},"conditions":[{"text":"The table gives no mobility allowance amount for 1 to 4 km; the daily mobility allowance column starts at 5 km.","evidenceIds":["e5"]},{"text":"The provisions on the mobility allowance also apply to young people employed under a contract in a dual learning scheme (art. 1, third paragraph, of the 2019 agreement). The text extends only the mobility allowance to them, not the reimbursement of travel costs. For them only the daily mobility allowance column of scale A applies, not the weekly amount.","evidenceIds":["e13"]},{"text":"The mobility allowance is due only where the actual total distance travelled per day is at least 10 km (art. 5, § 1, of the travel CAO).","evidenceIds":["e14"]}],"timing":[{"text":"Scales valid from 1 February 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"Weekly amount examples: 1-3 km EUR 14.30; 4 km EUR 15.50; 5 km EUR 16.80; 10 km EUR 22.20; 40 km EUR 53.00; 90 km EUR 85.00; 150 km EUR 123.00.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"Daily mobility allowance examples: 5 km EUR 0.4350; 10 km EUR 0.8700; 40 km EUR 3.4800; 90 km EUR 7.8300; 150 km EUR 13.0500 — each equal to EUR 0.0870 times the km in the rows checked (arithmetic by the researcher, not stated in the source).","evidenceIds":["e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-ae4b8ab095472822ecbd12198e017282 (4 passages, all read; rows 1-11, 32-44, 85-97 and 134-150 are in the assigned passages; the other rows were not individually checked). The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); conditions for entitlement (who receives which allowance, driver categories, 10 km rules, mode of transport) are in that CAO, not in the table.","Table geometry checked against pdftotext -layout output of the archived PDF: column 1 distance in km, column 2 weekly amount, column 3 daily mobility allowance; rows 1-4 have no third value. The table ends at 150 km. Art. 5, § 2, of the travel CAO of 30 September 2019 (archived in the binding royal decree, source pc124-travel-cao-2019-binding-2020-09-06, passage p-954001785c527da755c820e5) sets the train mobility allowance at EUR 0.0870 times the kilometres shown on the train card or the NMBS website, and art. 5, § 1, makes it due only where the actual total daily distance is at least 10 km, which would fit the column starting at 5 km if the distance is one-way (an inference, not stated in the source); the amending CAOs of 26 June 2023 (pc124-cao-2023-06-26-travel: art. 5, § 4, art. 6 and art. 10) and 5 February 2026 (pc124-cao-2026-02-05-travel: arts. 1, 6 and 10) do not change these paragraphs or art. 4. Arts. 3 and 4 of the travel CAO define the scale A distance as the number of kilometres shown on the train card or on the NMBS website; neither the CAO nor the table says in so many words whether that is the one-way distance. How the weekly amount relates to the actual train-ticket price (e.g. a percentage of the season ticket) is not stated in the table and was not verified.","The deposited text of the agreement of 5 February 2026 (pc124-cao-2026-02-05-travel, arts. 3 and 6) adds to art. 1 that, from 1 January 2026, journeys to and from the place where planned winter training is given also give rise to the travel interventions, including this mobility allowance (see lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47); no royal decree making that agreement generally binding is archived.","Amounts are a secondary-source copy valid from 1 February 2026; later indexation (the scales are periodically adjusted) was not verified. Flie computes no pay and must not use these figures as current rates without the company's confirmation. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026"},{"id":"e2","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN"},{"id":"e3","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"Distance en km Déplacement quotidien Indemnité de mobilité"},{"id":"e4","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"Montant hebdomadaire Montant journalier"},{"id":"e5","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"1 14,30\n2 14,30\n3 14,30\n4 15,50\n5 16,80 0,4350"},{"id":"e6","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-5293f9767862e09d18246b3f","quote":"10 22,20 0,8700"},{"id":"e7","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-7182b9587c0d1a74a9359b8f","quote":"40 53,00 3,4800"},{"id":"e8","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-8f4aa5205636d91580a29c37","quote":"90 85,00 7,8300"},{"id":"e9","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-eb7e786bb257c8101225f889","quote":"150 123,00 13,0500"},{"id":"e10","sourceId":"pc124-barema-a-2026-02-01","passageId":"p-7182b9587c0d1a74a9359b8f","quote":"CONSTRUCTION/BOUW - CP/PC 124"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS."},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-954001785c527da755c820e5","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS."},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e039303bf87e4359f6a75525","quote":"De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren."},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."}]}
```

## lk-6bb085be-f14a-4607-8377-04acd857dc07

- inputSha256: `6d7fc26dfbab94953cafa9fc572714d50fbb0ce51aa46912c1c7463586d365b9`
- dependencyDigests: `{}`
- passages: programme-act-2006-12-27/p-7108203ffceec1c9d0494415 (context), programme-act-2006-12-27/p-36b798a508a2a69aa05bf051 (cited), programme-act-2006-12-27/p-f5ea0ab9f4a550c0ddaf3a60 (cited), programme-act-2006-12-27/p-99ed02cb476a0226e91e353f (context), programme-act-2006-12-27/p-71c9f12b0696dcd733a5e372 (context), programme-act-2006-12-27/p-9eb04eef86ec9d283eeb5a83 (cited), programme-act-2006-12-27/p-dd0f8836e7f8069299c1bf02 (context), labour-relations-commission-annual-report-2023/p-f41d707a3b87d586a891fcb6 (context), labour-relations-commission-annual-report-2023/p-37d321e1b3a0b0cca9f045b3 (cited), labour-relations-commission-annual-report-2023/p-06af2bb9e340670d7f591f89 (cited), labour-relations-commission-annual-report-2023/p-71e905d61bbc49066f9a951c (context), construction-labour-relations-royal-decree-2013-06-07/p-7703eab45d89716f788bdc62 (context), construction-labour-relations-royal-decree-2013-06-07/p-fda8de635dd50658c7f425a3 (cited), construction-labour-relations-royal-decree-2013-06-07/p-46bc135223c6fec54420a15c (cited), construction-labour-relations-royal-decree-2013-06-07/p-dc00b2de2b37863536feddda (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context), joint-committee-royal-decree-1973-05-18/p-a74c224de0380077f9dbcac7 (context), joint-committee-royal-decree-1973-05-18/p-44b867ececa1090eb17ca268 (cited), joint-committee-royal-decree-1973-05-18/p-6053895cd1aba1a1757b0c7a (context), joint-committee-pc124-royal-decree-1975/p-c5ed7ba1b23ee2969a6c8b21 (context), joint-committee-pc124-royal-decree-1975/p-129ba479b0bc458ff2ed14b8 (cited), joint-committee-pc124-royal-decree-1975/p-16d4ad7389f19fed11c98005 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6bb085be-f14a-4607-8377-04acd857dc07","kind":"definition","title":"Programme Act (I) 2006 arts. 337/1-337/2 (Labour Relations Act): in construction (works of art. 20 § 2 Royal Decree No. 1 on VAT), security, transport and cleaning, a relationship is rebuttably presumed an employment contract if more than half of nine economic-dependency criteria are met (from 1 January 2013); family relationships excluded (for construction relationships within the scope of the royal decree of 7 June 2013 the criteria are replaced by that decree's own)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"Dit hoofdstuk is van toepassing op de arbeidsrelaties die bestaan in het raam van"},{"id":"e2","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"de uitoefening van de werkzaamheden die zijn vermeld in artikel 20"},{"id":"e3","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;"},{"id":"e4","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"worden weerlegbaar vermoed een arbeidsovereenkomst te zijn wanneer uit de analyse van de arbeidsrelatie blijkt dat meer dan de helft van de hiernavolgende criteria zijn vervuld"},{"id":"e5","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"ontstentenis van enig financieel of economisch risico in hoofde van diegene die de werkzaamheden uitvoert"},{"id":"e6","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert;"},{"id":"e7","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"het zelf geen werkgever zijn van persoonlijk en vrij aangeworven personeel of het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;"},{"id":"e8","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"in ruimtes werken waarvan men niet de eigenaar of de huurder is of werken met materiaal dat ter beschikking wordt gesteld, gefinancierd of gewaarborgd door de medecontractant."},{"id":"e9","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"Wanneer blijkt dat meer dan de helft van de criteria, vermeld in de eerste paragraaf niet zijn vervuld, wordt de arbeidsrelatie, weerlegbaar vermoed een zelfstandigenovereenkomst te zijn."},{"id":"e10","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"Dit vermoeden kan worden weerlegd door alle middelen van recht, onder andere op basis van de in deze wet bepaalde algemene criteria."},{"id":"e11","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"Dit hoofdstuk is niet van toepassing op de familiale arbeidsrelaties."},{"id":"e12","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"de arbeidsrelaties tussen bloedverwanten en aanverwanten tot de derde graad en tussen wettelijk samenwonenden"},{"id":"e13","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"meer dan 50 procent van de aandelen bezitten van de bedoelde vennootschap."},{"id":"e14","sourceId":"programme-act-2006-12-27","passageId":"p-9eb04eef86ec9d283eeb5a83","quote":"met uitzondering van de artikelen 329, 337/2"},{"id":"e15","sourceId":"programme-act-2006-12-27","passageId":"p-9eb04eef86ec9d283eeb5a83","quote":"die in werking treden op 1 januari 2013"},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"specifieke criteria bepalen die eigen zijn aan"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"het vervoer van goederen en of personen voor rekening van derden"},{"id":"e18","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"De in de eerste paragraaf bepaalde lijst kan door de Koning worden uitgebreid"},{"id":"e19","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"opgesomd in artikel 20, §2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de"},{"id":"e20","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"Artikel 2. De criteria bedoeld in artikel 337/2, §1, van de wet worden vervangen als volgt:"},{"id":"e21","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"en die de in de eerste paragraaf bepaalde criteria vervangen of aanvullen."},{"id":"e22","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op"},{"id":"e23","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"De criteria bedoeld in artikel 337/2"},{"id":"e24","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"nadat het advies werd ingewonnen van"},{"id":"e25","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"Deze drie organen verstrekken hun adviezen binnen vier maanden nadat het verzoek werd gedaan"},{"id":"e26","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"slechts bij een besluit vastgesteld na overleg in de Ministerraad onder de toepassing van dit hoofdstuk brengen"},{"id":"e27","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"volgens dezelfde procedure als deze bepaald in artikel 335"},{"id":"e28","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e29","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"voor de stoffering en de houtbewerking"},{"id":"e30","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e31","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"voor het bouwbedrijf en tot vaststelling van het aantal leden ervan"},{"id":"e32","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomit"},{"id":"e33","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn"},{"id":"e34","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978"},{"id":"e35","sourceId":"programme-act-2006-12-27","passageId":"p-9eb04eef86ec9d283eeb5a83","quote":"De Koning kan voor de artikelen 329, 337/2"},{"id":"e36","sourceId":"programme-act-2006-12-27","passageId":"p-9eb04eef86ec9d283eeb5a83","quote":"een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid."},{"id":"e37","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"de uitoefening van de activiteit die erin bestaat om voor rekening van derden alle soorten bewakings- en/of toezichtsdiensten uit te oefenen;"},{"id":"e38","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"met uitzondering van de ambulancediensten en het vervoer van personen met een handicap;"},{"id":"e39","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"De activiteiten die vallen onder het toepassingsgebied van het paritair comit"},{"id":"e40","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"voor de schoonmaak, die nog niet beoogd worden in 1"},{"id":"e41","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :"},{"id":"e42","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten,"},{"id":"e43","sourceId":"joint-committee-royal-decree-1973-05-18","passageId":"p-44b867ececa1090eb17ca268","quote":"Er wordt een paritair comité opgericht \"Paritair Comité voor de stoffering en de houtbewerking\" genaamd"},{"id":"e44","sourceId":"joint-committee-pc124-royal-decree-1975","passageId":"p-129ba479b0bc458ff2ed14b8","quote":"Er wordt een paritair comité opgericht, genaamd \"Paritair Comité voor het bouwbedrijf\""}],"actor":{"text":"Parties to a labour relationship in the performance of works listed in art. 20 § 2 of Royal Decree No. 1 of 29 December 1992 on VAT (construction and other immovable works), in security and surveillance services for third parties, in transport of goods or persons for third parties (except ambulance services and transport of persons with a disability), or in activities within the scope of the joint committee for cleaning that are not already covered as such works, and the institutions assessing it.","evidenceIds":["e1","e2","e3","e17","e37","e38","e39","e40"]},"action":{"text":"The relationship is rebuttably presumed to be an employment contract when more than half of nine criteria are met, including absence of any financial or economic risk, guaranteed fixed pay regardless of results, not being an employer of personally and freely recruited staff or lacking the possibility to recruit staff or be replaced for the agreed work (either suffices for this criterion), and working in premises of which one is not the owner or tenant, or with equipment made available, financed or guaranteed by the other party; when more than half are not met, it is rebuttably presumed to be self-employment.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Either presumption can be rebutted by any legal means, among others on the basis of the general criteria of the Act.","evidenceIds":["e10"]},{"text":"The King may set specific criteria for one or more sectors, professions, categories of professions or professional activities that replace or complete the nine criteria, by the same procedure as art. 335. Extending the list of sectors (art. 337/1 § 2) follows its own procedure: advice of the board of the federal steering office of the social intelligence and investigation service, of the competent joint committees or subcommittees (or the National Labour Council) and of the High Council for the Self-employed and SMEs, given within four months of the minister's request; without a concurring unanimous advice within that period, the King can extend the list only by a decree deliberated in the Council of Ministers.","evidenceIds":["e16","e21","e27","e18","e24","e25","e26"]},{"text":"For labour relations concerning art. 20 § 2 RD No. 1 works that also fall within the scope of art. 1 of the royal decree of 18 May 1973 (joint committee for upholstery and woodworking), art. 1 of the royal decree of 4 March 1975 (joint committee for the construction industry), art. 1 § 1, 1) of the royal decree of 5 July 1978 (joint committee for metal, machine and electrical construction), or art. 1, 1) of the royal decree of 13 March 1985 (joint subcommittee for electricians: installation and distribution; not the other joint subcommittees of that decree), the royal decree of 7 June 2013, taken under art. 337/2 § 3, replaces the nine criteria of § 1 with nine construction-specific criteria (see lk-109ac083-a305-425a-a366-743a8d0f4081).","evidenceIds":["e19","e20","e21","e16","e22","e23","e28","e29","e30","e31","e32","e33","e34","e41","e42","e43","e44"]}],"exceptions":[{"text":"Not applicable to family labour relationships: between relatives by blood or marriage up to the third degree and legal cohabitants, and between a company and a natural person related in that way to whoever alone or together holds more than 50 percent of its shares.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Art. 337/2 §§ 1 and 2 entered into force on 1 January 2013 (art. 343 as amended by the Act of 25 August 2012), unless the King set an earlier date, which art. 343, second paragraph, allows; chapter V/1 was inserted by that Act.","evidenceIds":["e14","e15","e35","e36"]}],"quantities":[{"text":"More than half of the nine criteria (that is, at least five).","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-10: the timing now states the King's power under art. 343, second paragraph, to set an earlier entry-into-force date for art. 337/2 §§ 1 and 2; whether a royal decree used that power was not checked.","LR5 improvement 2026-12-10: the scope of the royal decree of 7 June 2013 is stated as that decree's art. 1 § 2 words it: it names only art. 1, 1) of the royal decree of 13 March 1985, not all of the joint subcommittees of that decree. The four joint-committee decrees are archived and name the committees: art. 1 of the royal decree of 18 May 1973 the joint committee for upholstery and woodworking (joint-committee-royal-decree-1973-05-18), art. 1 of the royal decree of 4 March 1975 the joint committee for the construction industry (joint-committee-pc124-royal-decree-1975), art. 1, § 1, 1 of the royal decree of 5 July 1978 the joint committee for metal, machine and electrical construction (joint-committees-royal-decree-1978-07-05), and art. 1, 1 of the royal decree of 13 March 1985 the joint subcommittee for electricians: installation and distribution (joint-subcommittees-royal-decree-1985-03-13). Criterion g) is stated as the alternative the text gives ('of het ontbreken van'), and the separate advisory procedure for extending the list of sectors (art. 337/1 § 2) is distinguished from the art. 335 procedure for specific criteria.","Research package rq-657f25877a5179ca189c6a43a4add823. Real articles: art. 337/1 (scope) and art. 337/2 (presumption) of Title XIII, read with art. 343 (entry into force).","Source: Justel consolidated Dutch text of the Programme Act (I) of 27 December 2006 (dossier 2006-12-27/30), text updated to 4 June 2024 (header of the archived copy); amendments after that date were not checked. Title XIII is the 'Labour Relations Act' (arbeidsrelatiewet); it is legislation, so no generally-binding royal decree is involved.","The works of art. 20 § 2 RD No. 1 are in the archived vat-royal-decree-1-art-20 (FisconetPlus, text from 1 January 2024; § 2: all work in immovable property within the meaning of VAT Code art. 19 § 2, plus listed supply-and-attach operations such as heating, sanitary and electrical installations, and the provision of staff for such work). For relationships in those works that also fall within art. 1 of the royal decree of 18 May 1973, art. 1 of the royal decree of 4 March 1975, art. 1 § 1, 1) of the royal decree of 5 July 1978 or art. 1, 1) of the royal decree of 13 March 1985, the royal decree of 7 June 2013 replaces the nine criteria of art. 337/2 § 1 with nine construction-specific criteria (proposition lk-109ac083-a305-425a-a366-743a8d0f4081). That decree is archived as published in the Official Gazette of 25 June 2013 (construction-labour-relations-royal-decree-2013-06-07) and matches the Administrative Commission's reproduction (labour-relations-commission-annual-report-2023) apart from typography; it entered into force on 5 July 2013 (tenth day after publication) and Justel's consolidated page (read 9 December 2026, not archived) shows no amendment. Royal decrees with specific criteria for the other sectors (security, transport, cleaning) were not read.","'At least five' is a derived reading of 'more than half of' nine criteria.","The extracted text renders accented characters and the section and degree signs as a replacement character; quotes keep it or stop before it, so article numbers such as 2° are partly paraphrased in the claims.","For Flie: directly relevant to construction subcontracting with self-employed workers. Flie may let the office record answers to the applicable criteria for a subcontractor engagement as a self-assessment aid with a warning (for construction relationships within the 2013 decree's scope, that decree's nine criteria instead of the statutory nine), but must not present the result as a legal qualification or block an engagement on it.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d

- inputSha256: `3777e8274d8a32cc4af89ea688a4a1b94231da46657ada31f0932254bc7646a5`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (context), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (cited), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (cited), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d","kind":"threshold","title":"PC 124: hours under art. 7 of RD 213 are outside the 91/143-hour no-recovery quota; combined maximum 180 hours; free choice of the worker, to be made before the end of the pay period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"est égal à 180 heures maximum par"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-3ba6f49fd6a07bba27b9ac7d","quote":"wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e8","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e9","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e17","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e18","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend."},{"id":"e19","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden."}],"actor":{"text":"PC 124 blue-collar workers who may choose not to take recovery rest for overtime.","evidenceIds":["e1"]},"action":{"text":"Hours based on Art. 7 of royal decree no. 213 of 26 September 1983 do not count towards the 91-hour (143 with adhesion) yearly maximum; where the company uses Art. 7 RD 213 and the worker also exceeds normal limits under Art. 25 and/or 26 § 1, 3° of the Labour Act, the number of hours the worker may choose not to recover is at most 180 a year; the choice remains free, but must be made in time (see the condition), and the union delegation may intervene with the employer if it is not respected.","evidenceIds":["e1","e2","e3","e4","e5","e6","e16","e17","e18"]},"conditions":[{"text":"Time limit of the choice: for overtime under Labour Act art. 25 or 26 § 1, 3° the worker must have asked not to recover the hours before the end of the pay period in which they were worked (art. 26bis § 2bis, second paragraph). For hours under art. 7 § 1 of royal decree no. 213 the worker chooses between catch-up rest days and a pay supplement of 20% per hour before the end of the pay period in which the hours were worked; without a choice in time, catch-up rest days are granted. For Saturday hours under art. 7 § 2 the choice for catch-up rest days is also made before the end of the pay period.","evidenceIds":["e16","e17","e18","e19"]}],"timing":[{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"quantities":[{"text":"91 (143 with adhesion); combined maximum 180 hours per year.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","Passage p-3ba6f49fd6a07bba27b9ac7d is outside the assigned passages and cited as context. The interaction with the 2005 agreement's 9-hour-day rules (Art. 7 RD 213) was not analysed.","The other conditions of royal decree no. 213 art. 7 (such as the limit per day, the agreement of the union delegation and the Saturday rules) are not set out here.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-88bfb069-9fc6-4654-89cf-681963ecfae8

- inputSha256: `6989bdef4ea73d6d2def10a3ae84570de89954ddd844945beda439475cd5379c`
- dependencyDigests: `{}`
- passages: limosa-rsvz-construction/p-c41a43178fc2395faf43920f (context), limosa-rsvz-construction/p-53842c8bcdb0f7bdad3c42a4 (cited), limosa-rsvz-construction/p-cd6b4a2a1c64ba2b4b311d32 (cited), limosa-rsvz-construction/p-a84955b8042414a50b59d682 (cited), limosa-rsvz-construction/p-323a791b6bcaf57be3bb7829 (context), limosa-royal-decree-2007-03-20/p-023be845464bc5a72615278a (cited), limosa-royal-decree-2007-03-20/p-92e2747bcaa214842902fd28 (cited), limosa-royal-decree-2007-03-20/p-b0ee9b76d7ce79af5da1b7fa (cited), limosa-royal-decree-2007-03-20/p-15e0a93c2735a945a8df770a (context), programme-act-2006-12-27/p-ae098b2f87ecc456bec4bbb1 (context), programme-act-2006-12-27/p-32fb0c4d6e5f9900838228e4 (cited), programme-act-2006-12-27/p-fbb20b225562a202705bfb59 (context), vat-royal-decree-1-1992/p-2100b2b27bd83043d5e82ec8 (context), vat-royal-decree-1-1992/p-f8b1565de284a285ec7c2821 (cited), vat-royal-decree-1-1992/p-a7574ae21846d3b590af5bbc (context), limosa-royal-decree-2007-03-20/p-d4495f87122afadeb081cf88 (context), joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-88bfb069-9fc6-4654-89cf-681963ecfae8","kind":"definition","title":"Limosa royal decree art. 3, 1° (from 1 January 2019): construction activities of posted self-employed persons are works of art. 20 § 2 of VAT royal decree no. 1 that also fall within one of four listed joint-committee scopes; the RSVZ page lists the VAT-type works","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"limosa-rsvz-construction","passageId":"p-53842c8bcdb0f7bdad3c42a4","quote":"De Limosa-melding is vereist voor elke zelfstandige die tijdelijke of gedeeltelijk een zelfstandige activiteit binnen de bouwsector in België komt uitoefenen, maar die er niet permanent verblijft of is gevestigd."},{"id":"e2","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"Alle werken in onroerende staat die betrekking hebben op het bouwen, verbouwen, afwerken, inrichten, herstellen, onderhouden, reinigen en afbreken, geheel of gedeeltelijk, van een onroerend goed;"},{"id":"e3","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"De aanlevering en het aanbrengen van een roerend goed aan een onroerend goed zodat het een onroerend goed wordt;"},{"id":"e4","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"De levering of de plaatsing van wandbekleding of vloerbedekking in een gebouw"},{"id":"e5","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"Schoonmaak -en onderhoudswerken (reinigen en restaureren van een gebouw, reinigen van monumenten en gevels);"},{"id":"e6","sourceId":"limosa-rsvz-construction","passageId":"p-cd6b4a2a1c64ba2b4b311d32","quote":"de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;"},{"id":"e7","sourceId":"limosa-rsvz-construction","passageId":"p-a84955b8042414a50b59d682","quote":"Bepaalde categorieën gedetacheerde zelfstandigen zijn vrijgesteld van de Limosa-meldingsplicht."},{"id":"e8","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"De risicosectoren als bedoeld in artikel 137, 6"},{"id":"e9","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"bouwactiviteiten: de werkzaamheden vermeld in artikel 20, "},{"id":"e10","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van "},{"id":"e11","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e12","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit"},{"id":"e13","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comit"},{"id":"e14","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-92e2747bcaa214842902fd28","quote":"artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomit"},{"id":"e15","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-b0ee9b76d7ce79af5da1b7fa","quote":"<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e16","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6"},{"id":"e17","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>"},{"id":"e18","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, "},{"id":"e19","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"n van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :"},{"id":"e20","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;"},{"id":"e21","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;"},{"id":"e22","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"(mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering)"},{"id":"e23","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;"},{"id":"e24","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt."},{"id":"e25","sourceId":"limosa-royal-decree-2007-03-20","passageId":"p-023be845464bc5a72615278a","quote":"(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>"},{"id":"e26","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten,"},{"id":"e27","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi"},{"id":"e28","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"b) de personen die uit het buitenland komen en zich naar Belgi"},{"id":"e29","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in "},{"id":"e30","sourceId":"programme-act-2006-12-27","passageId":"p-32fb0c4d6e5f9900838228e4","quote":"beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in "},{"id":"e31","sourceId":"vat-royal-decree-1-1992","passageId":"p-f8b1565de284a285ec7c2821","quote":"Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat"}],"actor":{"text":"Posted self-employed persons (Programme Act art. 137, 8°): a) self-employed persons who carry out one or more self-employed activities belonging to a risk sector temporarily or partially in Belgium, without residing there permanently, and who usually work in one or more countries other than Belgium; b) persons who come from abroad to Belgium to carry out a self-employed activity in a risk sector temporarily, or to establish themselves there temporarily as self-employed persons for such an activity. The RSVZ page words it as \"tijdelijke of gedeeltelijk ... binnen de bouwsector\".","evidenceIds":["e16","e27","e28","e29","e30","e1"]},"action":{"text":"Defines the construction risk sector: construction activities are the works listed in art. 20 § 2 of royal decree no. 1 of 29 December 1992 on VAT, to the extent that the activity also falls within the scope of one of: art. 1 of the royal decree of 18 May 1973 (joint committee for upholstery and woodworking), art. 1 of the royal decree of 4 March 1975 (joint committee for construction), art. 1 § 1, 1) of the royal decree of 5 July 1978, or art. 1, 1) of the royal decree of 13 March 1985 (only the joint sub-committee for electricians: installation and distribution, not the other sub-committees of that decree). The declaration duty itself is in Programme Act art. 153 and is not stated here.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e26"]},"conditions":[{"text":"Both conditions are cumulative (\"voor zover deze activiteit ook\"): a work listed in VAT royal decree no. 1 art. 20 § 2 counts only if it also falls within one of the four joint-committee scopes; a VAT-type work outside them is not a construction activity under art. 3, 1°.","evidenceIds":["e10"]},{"text":"VAT royal decree no. 1 art. 20 § 2 covers all works on immovable property within the meaning of VAT Code art. 19 § 2 and, to the extent they are not such works, the supply with attachment of listed installation components, the supply and placing of wall or floor coverings, and the attaching, placing, repairing, maintaining and cleaning of those goods. Making staff available to carry out a work on immovable property or one of these operations is also covered (last paragraph of § 2). The RSVZ page lists these works (building, converting, finishing, fitting out, repairing, maintaining, cleaning and demolishing an immovable property; making a movable good immovable; supplying and attaching installation components such as electrical installations, excluding lighting appliances and lamps; wall and floor coverings).","evidenceIds":["e18","e2","e3","e4","e6","e31"]},{"text":"The RSVZ page also lists \"cleaning and maintenance works (cleaning and restoring a building, cleaning monuments and facades)\"; whether each such work meets both cumulative conditions depends on VAT art. 20 § 2 and the joint-committee decrees.","evidenceIds":["e5","e10"]},{"text":"Applies from 1 January 2019 (art. 3 as replaced by royal decree of 21 December 2018; Programme Act art. 137, 8° in force the same day).","evidenceIds":["e15","e17"]}],"exceptions":[{"text":"Royal decree of 20 March 2007 art. 2 excludes categories of posted self-employed persons from the Limosa chapter: 1° initial assembly or first installation of a supplied good up to eight days, which does not apply to construction activities; 2° urgent maintenance or repair of machines or equipment the self-employed person supplied, stay at most 5 days per calendar month; 3° conferences (self-employed without main residence in Belgium); 4° closed-circle meetings, at most 60 days per calendar year and 20 consecutive days per meeting; 8° business people, stay at most 5 days per calendar month; 9° company directors and mandataries attending boards and general meetings, stay at most 5 days per calendar month; 5°-7° were repealed from 1 January 2019. See lk-293d35e4-72e3-423f-ad1d-48a9e376bc96. The RSVZ page only states that some categories are exempt.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25","e7"]}],"limitations":["Source of the list is an RSVZ/INASTI web page (administrative instruction), not legislation. The binding definition is royal decree of 20 March 2007 art. 3, 1° (replaced by royal decree of 21 December 2018, in force 1 January 2019), read with Programme Act (I) of 27 December 2006 art. 137, 6° and 8° (8° in force 1 January 2019), both read in the archived Justel consolidations; later amendments were not verified.","The archived page date and later changes were not verified; the page wording may paraphrase the legal list.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","The joint-committee competence decrees of 18 May 1973, 4 March 1975, 5 July 1978 and 13 March 1985 are archived (joint-committee-royal-decree-1973-05-18, joint-committee-pc124-royal-decree-1975, joint-committees-royal-decree-1978-07-05 and joint-subcommittees-royal-decree-1985-03-13). Only art. 1, 1) of the 1985 decree is quoted here, to identify the sub-committee; whether a given work falls within the four scopes must be checked against those texts. The RSVZ page presents the joint-committee activities as additional items of one list (see lk-b5fd6e9b-9860-4351-823a-9b48f0683885); under the decree they are a second, cumulative condition, so the page is broader than the decree and is not consistent with it on this point. The decree prevails; the page stays guidance.","LR5 improvement 2026-12-16: the record leads with royal decree art. 3, 1° and its cumulative condition (a VAT-type work alone is not sufficient), states the art. 2 exclusions, and leaves the declaration duty to the record on Programme Act art. 153."]}
```

## lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0

- inputSha256: `a4c0afdd8ef7d4fd976e21782d9de351111d0f238c1614239aabbd635fc2fed3`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (context), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (cited), pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2508c7e43975513fcf6270e4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-9afaa515fc4c689bd0e3cc7a (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-4ff111a395ef8108b12423c4 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-170e5d5eb1ec0ea4b82c41d5 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-1c41607ea0aa0faa98ff19c6 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-70c34d53e1085a923e1f6011 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-bc696f8ead638c1101099069 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0","kind":"exception","title":"PC 124 Saturday delivery of building materials by specific authorisation, with at least the category II wage (art. 54 CAO 22 December 2005, supplemented 2023)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"ArtikelS. Artikel 54 van de cao van 22 december"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"\"Via een specifieke machtiging kan ook"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"afgeweken worden van de verplichte rust op"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"zaterdag voor levering van bouwmaterialen"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"(levering stortklaar beton uitgezonderd). De"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"specifieke machtiging wordt verleend via dezelfde"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"procedure en onder dezelfde voorwaarden als"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"voor de arbeiders die op zaterdag ten dienste"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"die effectief op zaterdag leveren, moeten"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen.\""},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"In akkoord met de arbeider en mits"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"machtiging van het Paritair Comité voor het"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"heeft recht op een inhaalrust waarvan de duur"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e16","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre\ndecember 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition\nvervangen: suivante:\n\"Artikel 54. In akkoord met de arbeider en mits \"Article 54. Avec l'accord de l'ouvrier et moyennant\nmachtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la\nBouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire\nverplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce\ndag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de\nondernemingen voor de handel in bouwmaterialen. construction.\nDe aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès\nbij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la\nBouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation\nnisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective\nheeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,\nming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.\nformulier.\nDe werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos\nheeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures\nis aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une\ninhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans"},{"id":"e17","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches\nhetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un\nmaandag.\" lundi.\""},{"id":"e18","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r\n1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e19","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-9afaa515fc4c689bd0e3cc7a","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e20","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-170e5d5eb1ec0ea4b82c41d5","quote":"Inhoudstafel van 23 januari 2024"},{"id":"e21","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-4ff111a395ef8108b12423c4","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)"},{"id":"e22","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-bc696f8ead638c1101099069","quote":"\"Via een specifieke machtiging kan ook afgeweken worden van de verplichte rust op zaterdag voor levering van bouwmaterialen (levering stortklaar beton uitgezonderd)."},{"id":"e23","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."}],"actor":{"text":"PC 124 undertaking that delivers building materials on Saturday, and its manual workers, employed full-time, who deliver or serve customers on Saturday (art. 5 of the CAO of 22 December 2005 limits all its provisions, so also art. 54, to workers employed full-time).","evidenceIds":["e4","e9","e26","e27","e28"]},"action":{"text":"May derogate from the compulsory Saturday rest for delivery of building materials if it obtains a specific authorisation; workers serving customers on Saturday in undertakings that actually deliver must receive at least the category II wage.","evidenceIds":["e1","e2","e3","e4","e9","e10"]},"conditions":[{"text":"The specific authorisation is granted by the same procedure and on the same conditions as for workers serving customers on Saturday (art. 54, second and third paragraphs).","evidenceIds":["e6","e7","e8"]},{"text":"Context (art. 54 as replaced by art. 3 of the agreement of 8 October 2009, 96322/CO/124, in force 1 October 2009, the wording to which the 2023 paragraph refers): with the worker's agreement and authorisation of Joint Committee 124, the compulsory Saturday rest may be derogated from for a worker serving customers that day in undertakings trading in building materials; the request goes to the chair of the Joint Committee through a signatory employers' organisation or directly by the undertaking, on a special form; the worker has a right to compensatory rest equal to the Saturday hours, granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday. The original 2005 wording (e11 to e13), which the 2009 text replaced, is kept as history and knew only the fixed day in the following week.","evidenceIds":["e16","e17","e18","e11","e12","e13"]}],"exceptions":[{"text":"Delivery of ready-mixed concrete is excluded from this derogation.","evidenceIds":["e5"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023.","evidenceIds":["e14","e15"]},{"text":"General binding force: the amending agreement (181723/CO/124) was made generally binding by the royal decree of 25 December 2023 (Belgian Official Gazette of 23 January 2024), which reproduces it, including the new paragraph of art. 54, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2023, less than a year before 23 January 2024, so it is generally binding from 1 July 2023.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25"]}],"quantities":[{"text":"Minimum wage level: category II.","evidenceIds":["e10"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-85244ef82725765788e7f837, p-05855a55006c11c994b3134c). Context from the 2005 CAO, art. 54 (p-6a4a6acde2616fc0174c6872).","Whether the category II minimum applies only to workers serving customers or to all Saturday delivery workers is ambiguous in the wording read; it is stated as written.","The amending CAO states that art. 54 had been replaced by the CAO of 8 October 2009 (96322/CO/124), now archived as source pc124-cao-2009-10-08-working-time-amendment (current wording: proposition lk-beeeaf8e-832c-4e0d-afe2-508c519f9396). The second and third paragraphs to which the new paragraph refers are those of the 2009 version: the second paragraph is the request procedure (request to the chair of the Joint Committee, through a signatory employers' organisation or directly by the undertaking, on a special form) and the third is the compensatory rest (equal in duration to the Saturday hours, granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday). The context quoted here from the original 2005 wording (worker agreement, Joint Committee authorisation, undertakings trading in building materials, compensatory rest) matches the 2009 text in substance, except that the 2005 text knew only the fixed day in the following week and not the Monday option. The worker's agreement and the Joint Committee authorisation stand in the first paragraph, to which the 2023 paragraph does not expressly refer.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending agreement of 26 June 2023 (181723/CO/124) was made generally binding by the royal decree of 25 December 2023 (Belgian Official Gazette of 23 January 2024, archived as pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25), whose art. 5 of the annex gives the new paragraph of art. 54 (see timing). The amending agreement of 8 October 2009 (96322/CO/124), whose art. 54 the 2023 paragraph supplements, was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, archived as pc124-working-time-cao-binding-2010-06-13).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-11: the context condition now cites art. 54 as replaced by the 2009 agreement (archived text) instead of the superseded 2005 wording, which stays as history evidence.","LR5 improvement 2026-12-11: stale limitation removed (the authorisation procedure is cited from art. 54 as replaced in 2009, e16 and e17, not from the 2005 text).","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a416e801-8d78-4757-b7c6-e2abd361665f

- inputSha256: `b826511d0cc341f69702211a34899826e8a8e029a7b045f7226633ab01484d3d`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-5b77162bfc7da18e4d89a2bc (context), pc124-cao-2005-12-22-working-time/p-47718499be6e106598612797 (cited), pc124-cao-2005-12-22-working-time/p-163b043f0fe9e6f24d81a87f (context), pc124-cao-2005-12-22-working-time/p-a29b2327e3041d1a70a4158a (cited), pc124-cao-2005-12-22-working-time/p-aa71a0d004c830cdef6ce7f9 (cited), pc124-cao-2005-12-22-working-time/p-7f91a79682ca0a0caf4dd2b9 (context), pc124-cao-2005-12-22-working-time/p-e1297cc310db6995d5e095e5 (context), pc124-cao-2005-12-22-working-time/p-4717ae0f5e3fd94d283e4f3b (cited), pc124-cao-2005-12-22-working-time/p-bd1cb24781e116e67b1232a0 (context), pc124-cao-2005-12-22-working-time/p-40b659c68b8696254e2e6fc6 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (cited), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (context), pc124-cao-2005-12-22-working-time/p-4086460974e7c83b50a0f149 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (context), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (cited), pc124-cao-2005-12-22-working-time/p-13557efdf521117ee6a05f38 (cited), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (context), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (cited), pc124-cao-2005-12-22-working-time/p-3209e39e5276e8fa2f40dc0f (context), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a416e801-8d78-4757-b7c6-e2abd361665f","kind":"obligation","title":"PC 124 flexible-regime adhesion documents are sent in duplicate for approval by the Restricted Committee","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-47718499be6e106598612797","quote":"Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée en double"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-47718499be6e106598612797","quote":"exemplaire (original et copie certifiée conforme par l'employeur), pour approbation par le"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-aa71a0d004c830cdef6ce7f9","quote":"Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4717ae0f5e3fd94d283e4f3b","quote":"approbation par le Comité restreint de la Commission paritaire de la Construction,"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6659d7a48c2b2e4415c92d90","quote":"(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a29b2327e3041d1a70a4158a","quote":"Cette convention est conclue sous réserve d'approbation par le Comité restreint de la"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"45, la convention d'adhésion ou l'acte d'adhésion"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"est considéré comme ayant été approuvé."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"van de aanwezige leden, binnen een termijn van"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"zes weken vanaf de datum waarop de Voorzitter"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9193ac3896d8796b5a6f5c2","quote":"zes weken met twee weken worden verlengd. De"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b911134c2289928506339b79","quote":"evenals het bij hetzelfde lid bedoelde register"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b911134c2289928506339b79","quote":"De bij lid 1 bedoelde documenten worden in twee"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b911134c2289928506339b79","quote":"termijn van 8 dagen:"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"formulier een document dat de verschillende uur-"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-13557efdf521117ee6a05f38","quote":"deze overeenkomst vastgestelde documenten en"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e28","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e29","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"den beschouwd als opgesteld in uitvoering van"}],"actor":{"text":"PC 124 employer adhering to the sectoral 10-hours-a-day or flexible-week regime.","evidenceIds":["e1","e3"]},"action":{"text":"Must send the completed, dated and signed adhesion act or collective adhesion agreement in two copies (original and a copy certified by the employer) to the President of the PC 124 joint committee for approval by the Restricted Committee, together with the document listing the schedules that may be applied (art. 40 § 4) and, for an adhesion act, the register of the workers' observations, also in two copies (art. 42 § 3); the agreement is concluded subject to that approval.","evidenceIds":["e1","e2","e3","e4","e5","e6","e22","e23","e25"]},"conditions":[{"text":"The adhesion act is signed and sent only after the 8 days in which the workers can enter observations in the register (art. 42 §§ 2 and 3).","evidenceIds":["e24","e22"]},{"text":"The file is complete, and the period of art. 45 starts, only when the chair has received all the documents and elements that the agreement prescribes (art. 45 § 2).","evidenceIds":["e26","e20"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e27","e28","e29"]}],"exceptions":[{"text":"After a reasoned refusal within the period of art. 45 the act or agreement cannot be regarded as made under this agreement (art. 46).","evidenceIds":["e30"]}],"timing":[{"text":"If the Restricted Committee takes no decision within the Art. 45 time limit (six weeks from receipt of the complete file by the chair, extendable by two weeks on a reasoned request of a committee member), the act or agreement is deemed approved.","evidenceIds":["e7","e8","e19","e20","e21"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-b01ac7fe042824f613ca5a957e94f5f0. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 22 December 2005 on working-time organisation (78810/CO/124), in force 1 January 2006 for an indefinite period (Art. 58). The assigned passages are the model adhesion forms annexed to it (Art. 40 § 1); the forms mirror operative Articles 13-52 and are templates, not separate rules. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing).","Later PC 124 agreements archived in the repository amend this CAO (8 October 2009: Art. 54; 1 July 2011: Art. 10 § 2; 12 June 2014: Art. 53bis; 26 June 2023: Art. 53bis and Art. 54); none of them changes the articles recorded here; whether the sectoral flexible-week (9 h) and 10 h regimes, their forms and the approval procedure are still applied in this form was not verified.","Art. 40 § 4, 42 §§ 2-3 and 45-46 (schedules document, register, decision period, deemed approval) are cited from passages outside this package as context. The forms give a postal address for the joint committee president; it is not reproduced here and may have changed.","This proposition is based on the annexed model form; the corresponding article of the main 2005 agreement is covered by proposition lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09, which should be read together with this one.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 46, Art. 5, Art. 40, Art. 42, Art. 45."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-b8a1565d-56d8-401f-b010-ab69549d513a

- inputSha256: `f783c0a7268904d0d1f3e291e6ca6a0155e47b52297ff8293de0d47d7dccff43`
- dependencyDigests: `{}`
- passages: pc124-barema-b-2026-02-01/p-41f9bc2b728af4408dbd4550 (cited), pc124-barema-b-2026-02-01/p-79957891e2a623ed46d076e8 (cited), pc124-barema-b-2026-02-01/p-82bf36008540b385a5f796e3 (cited), pc124-barema-b-2026-02-01/p-9bcba660b8f3d47691ad240b (context), pc124-barema-b-2026-02-01/p-a9b4e5aecc6b478bdba86f78 (context), pc124-barema-b-2026-02-01/p-48f594680d0669478015a577 (cited), pc124-barema-b-2026-02-01/p-ba363d14391a0769709a6175 (context), pc124-barema-b-2026-02-01/p-f3e75c22e84083708091b13a (cited), pc124-barema-b-2026-02-01/p-954638b85775d01466dce50e (context), pc124-barema-b-2026-02-01/p-591cf406484acf078e008459 (context), pc124-barema-b-2026-02-01/p-673198e057bcd65bd5d3cbc9 (cited), pc124-barema-b-2026-02-01/p-6c8d051bd67bc89e2621d178 (context), pc124-barema-b-2026-02-01/p-793f29a23ca0b6beb7460cdb (cited), pc124-barema-b-2026-02-01/p-6574bb8cbbcff977c408477c (context), pc124-barema-b-2026-02-01/p-6edce93f855e1fdfea07fdec (context), pc124-barema-b-2026-02-01/p-a97418fae241b67ae94f16ab (cited), pc124-barema-b-2026-02-01/p-6c80dcf120b61694b61a7f09 (context), pc124-barema-b-2026-02-01/p-bf08a80364551377f3d64ce0 (context), pc124-barema-b-2026-02-01/p-97c45b44e5d9cad22459afb5 (cited), pc124-barema-b-2026-02-01/p-ec913d022a68deec6a3f4a41 (context), pc124-barema-b-2026-02-01/p-b021eeb544e287aacd4e1067 (cited), pc124-barema-b-2026-02-01/p-8916542a499a0ed487181ae2 (context), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (cited), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b8a1565d-56d8-401f-b010-ab69549d513a","kind":"financial","title":"PC 124 scale B from 1 February 2026: daily mobility allowance for passenger, driver alone and driver of personnel","actor":{"text":"PC 124 employer of manual workers, or of young people employed under a contract in a dual learning scheme (art. 1 of the travel CAO), travelling by other means (scale B), for a worker who is a passenger, a driver alone, or a driver transporting personnel, as those categories are defined in art. 5 of the travel CAO of 30 September 2019 (see conditions).","evidenceIds":["e1","e2","e14","e15","e19","e18","e22"]},"action":{"text":"Scale B columns 3-5 give a daily mobility allowance (montant par jour / bedrag per dag) for passenger, driver alone and driver of personnel, by actual total daily distance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For 1 to 9 km the passenger and driver-alone amounts carry an asterisk; the extracted table contains no footnote explaining it.","evidenceIds":["e3","e13","e4"]},{"text":"\"Driver alone\" applies only to a worker who, at the employer's request, travels alone to the site in a company vehicle and for whom no collective transport is possible (art. 5 § 4 of the travel CAO of 30 September 2019, with the table replaced from 1 September 2023 by the CAO of 26 June 2023: EUR 0.1000 per km up to 59 km).","evidenceIds":["e15","e16","e17"]},{"text":"A driver who carries no staff and does not meet those conditions receives the \"passenger\" amount (art. 5 § 6).","evidenceIds":["e18"]},{"text":"\"Driver of personnel\" applies to a worker who carries staff to and from the workplace outside working hours in a vehicle provided by the employer: EUR 0.1579 per kilometre actually travelled, from the first kilometre (art. 5 § 5).","evidenceIds":["e19","e20"]},{"text":"The mobility allowance is due for all kilometres actually travelled only where the actual total daily distance is at least 10 km (art. 5 § 1).","evidenceIds":["e21"]},{"text":"The provisions on the mobility allowance also apply to young people employed under a contract in a dual learning scheme (art. 1, third paragraph, of the 2019 agreement). The text extends only the mobility allowance to them, not the reimbursement of travel costs.","evidenceIds":["e22"]}],"quantities":[{"text":"Examples (passenger / driver alone / driver of personnel, EUR per day): 10 km 0.6190 / 1.0000 / 1.5790; 30 km 1.8570 / 3.0000 / 4.7370; 80 km 5.6000 / 8.6800 / 12.6320; 110 km 7.9640 / 12.2100 / 17.3690; 160 km 13.0880 / 19.3440 / 25.2640; 190 km 15.5420 / 22.9710 / 30.0010; 230 km 19.4120 / 28.4280 / 36.3170; 280 km 24.3040 / 35.3080 / 44.2120; 310 km 26.9080 / 39.0910 / 48.9490.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"Researcher arithmetic on the rows checked, not stated in the source: driver of personnel is EUR 0.1579 per km throughout; passenger and driver-alone per-km rates rise by distance band (e.g. 0.0619 and 0.1000 per km up to at least 30 km; about 0.0868 and 0.1261 per km at 280-310 km).","evidenceIds":["e3","e5","e12"]}],"limitations":["Research package rq-fc08fc50331fdc1912458ccf324efcfe; row 9 and row 10 (e4, e13) are from context passage p-79957891e2a623ed46d076e8. The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); conditions for entitlement (who receives which allowance, driver categories, 10 km rules, mode of transport) are in that CAO, not in the table.","Table geometry checked against pdftotext -layout output (five columns, see the scale B refund proposition). The meaning of the asterisk on rows 1-9 (passenger and driver alone) is not explained in the archived file; the file has no footnote. Art. 5, § 1, of the travel CAO of 30 September 2019 (archived in the binding royal decree, source pc124-travel-cao-2019-binding-2020-09-06, passage p-64c733c503a868bb4f127292) makes the mobility allowance due for all kilometres only where the actual total daily distance is at least 10 km, so the asterisked amounts for 1-9 km are probably not owed; that the asterisk means this is an inference, not stated in the source; the scale B annexed to the earlier travel CAO of 12 June 2014 (pc124-cao-2014-06-12-travel-costs, passage p-c36141a460258fe6960ebc1a) explains the same asterisk on the passenger amounts for 1-9 km as 'not applicable if the actual total distance per day is less than 10 km'. The driver-of-personnel amounts carry no asterisk, and art. 5, § 5, sets them from the first kilometre; how that relates to § 1 is not stated.","Which allowance a worker receives is governed by art. 5 of the travel CAO (see conditions), not by this table; in art. 5 the amending CAO of 26 June 2023 replaces only the § 4 table, and that of 5 February 2026 changes nothing. The deposited text of the agreement of 5 February 2026 (pc124-cao-2026-02-05-travel, arts. 3 and 6) adds to art. 1 that, from 1 January 2026, journeys to and from the place where planned winter training is given also give rise to the travel interventions, including this mobility allowance (see lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47); no royal decree making that agreement generally binding is archived. Amounts valid from 1 February 2026 in a secondary-source copy; later indexation not verified. Flie computes no pay. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"indemnité de mobilité / mobiliteitsvergoeding"},{"id":"e2","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel"},{"id":"e3","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"1,0000 7,1500 0,0619* 0,1000* 0,1579"},{"id":"e4","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-79957891e2a623ed46d076e8","quote":"10,0000 16,8000 0,6190 1,0000 1,5790"},{"id":"e5","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-82bf36008540b385a5f796e3","quote":"30,0000 28,5000 1,8570 3,0000 4,7370"},{"id":"e6","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-48f594680d0669478015a577","quote":"80,0000 56,0000 5,6000 8,6800 12,6320"},{"id":"e7","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-f3e75c22e84083708091b13a","quote":"110,0000 69,0000 7,9640 12,2100 17,3690"},{"id":"e8","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-673198e057bcd65bd5d3cbc9","quote":"160,0000 94,0000 13,0880 19,3440 25,2640"},{"id":"e9","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-793f29a23ca0b6beb7460cdb","quote":"190,0000 107,0000 15,5420 22,9710 30,0010"},{"id":"e10","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-a97418fae241b67ae94f16ab","quote":"230,0000 126,0000 19,4120 28,4280 36,3170"},{"id":"e11","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-97c45b44e5d9cad22459afb5","quote":"280,0000 151,0000 24,3040 35,3080 44,2120"},{"id":"e12","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-b021eeb544e287aacd4e1067","quote":"310,0000 154,0000 26,9080 39,0910 48,9490"},{"id":"e13","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-79957891e2a623ed46d076e8","quote":"9,0000 16,1500 0,5571* 0,9000* 1,4211"},{"id":"e14","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"0 tot/à 59 km 0,1000 EUR"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-c40548867028329640005dea","quote":"§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding \"passagier\" zoals bepaald in § 3."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e039303bf87e4359f6a75525","quote":"De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren."}]}
```

## lk-b9f52ff1-9433-4230-af34-ef4c5945fe34

- inputSha256: `b8d11113b59e1b179d0e73237aec3611f47c67486d0be0b865b50992ab9b4ad9`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-38e43ef97449a22d00ab782e (context), pc124-cao-2005-12-22-working-time/p-1849c5baf5d6db235754f039 (cited), pc124-cao-2005-12-22-working-time/p-54ec1d8e8e9b75c45aece36f (context), pc124-cao-2005-12-22-working-time/p-cf7c66e1a3dbc376f16d5cdb (cited), pc124-cao-2005-12-22-working-time/p-d86577e0f8f7fcf818ce6c9e (context), pc124-cao-2005-12-22-working-time/p-d9f099b91c976447a678d7f0 (context), pc124-cao-2005-12-22-working-time/p-e2db08d34282da7902190d11 (cited), pc124-cao-2005-12-22-working-time/p-d050abf11ea8d4ea91c1eae8 (cited), pc124-cao-2005-12-22-working-time/p-3ba15eca58d433cf80044346 (cited), pc124-cao-2005-12-22-working-time/p-54cefeb0979dbce8e3a684c4 (cited), pc124-cao-2005-12-22-working-time/p-c9f442b0abdf03a5b4927ceb (cited), pc124-cao-2005-12-22-working-time/p-a1d4109a1c083e9bbf7cac51 (context), pc124-cao-2005-12-22-working-time/p-6b2e66618321392ca760a658 (cited), pc124-cao-2005-12-22-working-time/p-d9c290d7377fcd5f6a5c021c (cited), pc124-cao-2005-12-22-working-time/p-66f7e95f05c931c4d4ca0790 (cited), pc124-cao-2005-12-22-working-time/p-a232d4e72596bde805b2a7f4 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b9f52ff1-9433-4230-af34-ef4c5945fe34","kind":"reference","title":"PC 124 working-time CAO 2005 annex: model adhesion agreement and act to the 9-hour-day flexible week, including monthly sending of performance statements to the Fund","actor":{"text":"PC 124 undertaking adhering to the sector flexible week (9 hours a day) by collective adhesion agreement or, for small undertakings without union delegation, by adhesion act.","evidenceIds":["e1","e3","e13","e16"]},"action":{"text":"The model forms record the regime (weekly time up to +5 hours; at most one extra hour a day above the normal daily time; 40-hour average kept only through paid rest days; extra hours paid when the rest is granted) and the employer's undertakings not to apply the statutory flexible week of art. 20bis Labour Act during the validity of the accession, to maintain the employment level in the undertaking during that validity (see also art. 38 of the CAO and lk-78b32839-97d6-4c50-be07-5c8e21325ea1), to draw up monthly performance statements and send them every month to the construction workers' Fund (Fonds voor Bestaanszekerheid), and to provide supporting information on the Fund's request so it can check the rest days. A document with the schedules that may be applied and the normal schedules is annexed, and after approval the accession form and that annex are attached to the work rules (arts. 6 and 8 of the model agreement).","evidenceIds":["e4","e5","e6","e7","e9","e10","e11","e14","e15","e30","e31","e32"]},"conditions":[{"text":"Sent in duplicate (original and certified copy) for approval by the restricted committee; the collective agreement is signed by a representative of each union that sits in the joint committee and is represented in the undertaking's union delegation or, without a delegation, of at least two unions that sit in the joint committee and are the most representative of the manual workers; the act is only for undertakings under 50 workers without delegation.","evidenceIds":["e1","e2","e3","e16","e33","e34"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"12-month reference period stated in the form; validity at least one, possibly two, 12-month application periods.","evidenceIds":["e8","e12"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it, with the model adhesion forms, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e21","e22","e23","e24","e25","e26","e27","e28","e29"]}],"quantities":[{"text":"+5 hours a week; +1 hour a day.","evidenceIds":["e4","e5","e15"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","The model forms are annexes to the CAO (layout extraction, single-column Dutch text). A model form restates the CAO and is not an independent legal source; where it adds an element not found in the CAO body (noted below) that element's status is uncertain.","The monthly sending of performance statements to the Fund matches art. 22 of the CAO (Fund sets deadlines and modalities, not read here; Fund now Constructiv). Not every assigned form passage is quoted: the 9-hour act's rest-day and payment wording repeats the agreement. Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1849c5baf5d6db235754f039","quote":"Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-1849c5baf5d6db235754f039","quote":"dubbel exemplaar (origineel en een door de werkgever voor eensluidend verklaarde kopie),"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf7c66e1a3dbc376f16d5cdb","quote":"Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5 uur worden"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"ten belope van maximum één bijkomend uur per dag4."},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e2db08d34282da7902190d11","quote":"Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de inhaalrust wordt"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-3ba15eca58d433cf80044346","quote":"Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"1. de wettelijke regeling van de flexibele arbeidsweek (art. 20bis van de wet van 16/03/1971)"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"3. de maandelijkse prestatiestaten6 op te maken en elke maand op te sturen naar het Fonds"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"4. op vraag van het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6b2e66618321392ca760a658","quote":"tweede toepassingsperiode van 12 maanden kan worden toegepast"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"• In toepassing van de sectorale regeling van de flexibele arbeidsweek"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"nageleefd doortoekenning van betaalde rustdagen."},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-66f7e95f05c931c4d4ca0790","quote":"D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur."},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d9c290d7377fcd5f6a5c021c","quote":"Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e30","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c9f442b0abdf03a5b4927ceb","quote":"2. het tewerkstellingspeil in de onderneming te behouden tijdens de geldigheidsduur van"},{"id":"e31","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d050abf11ea8d4ea91c1eae8","quote":"opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt"},{"id":"e32","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-54cefeb0979dbce8e3a684c4","quote":"van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement"},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf7c66e1a3dbc376f16d5cdb","quote":"zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de"},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf7c66e1a3dbc376f16d5cdb","quote":"overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e17"],"note":"Art. 58: the agreement is in force from 1 January 2006, and general binding force runs from the same date (see timing). Apart from arts. 5 and 58, the quoted articles are those of the annexed model forms, not of the agreement itself. The archived amending agreements do not change the provisions recorded here (see limitations)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-beeeaf8e-832c-4e0d-afe2-508c519f9396

- inputSha256: `7457fc8f85bc5b4d8f3a813ee10d24edee7f2a99bcb6d0eada11d9035cc09437`
- dependencyDigests: `{}`
- passages: pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (context), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-working-time-cao-binding-2010-06-13/p-23b8e09ba284f61f6ec9d16d (context), pc124-working-time-cao-binding-2010-06-13/p-322805a475836fc11b80d51f (cited), pc124-working-time-cao-binding-2010-06-13/p-737de68523fec37119a5d17e (context), pc124-working-time-cao-binding-2010-06-13/p-2031ebc62fea449af640983d (cited), pc124-working-time-cao-binding-2010-06-13/p-a835917f8a3f460e8d2d99c9 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-beeeaf8e-832c-4e0d-afe2-508c519f9396","kind":"exception","title":"PC 124 working-time CAO 2005 art. 54 as replaced from 1 October 2009: Saturday customer service in building-materials trade with worker consent and Joint Committee authorisation; equal compensatory rest on a fixed day the next week or in 8-hour blocks as full days on a Monday","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Artikel 3. Artikel 54 van de voormelde CAO van 22"},{"id":"e2","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"december 2005 wordt door volgende bepaling"},{"id":"e3","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"\"Artikel 54. In akkoord met de arbeider en mits"},{"id":"e4","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"machtiging van het Paritair Comité voor het"},{"id":"e5","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Bouwbedrijf, mag er afgeweken worden van de"},{"id":"e6","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"verplichte rust op zaterdag voor de arbeider die die"},{"id":"e7","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"dag ten dienste staat van het cliënteel in de"},{"id":"e8","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"ondernemingen voor de handel in bouwmaterialen."},{"id":"e9","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"De aanvraag tôt machtiging moet worden ingediend"},{"id":"e10","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"bij de voorzitter van het Paritair Comité voor het"},{"id":"e11","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Bouwbedrijf door toedoen van een werkgeversorga-"},{"id":"e12","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"heeft ondertekend of door de betrokken onderne-"},{"id":"e13","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"ming rechtstreeks bij middel van een bijzonder"},{"id":"e14","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"De werkman die op zaterdag wordt tewerkgesteld"},{"id":"e15","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"heeft recht op een inhaairust waarvan de duur gelijk"},{"id":"e16","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"is aan de op zaterdag gepresteerde uren. De"},{"id":"e17","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"inhaairust van gelijke duur wordt toegekend hetzij op"},{"id":"e18","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"een vaste dag in de loop van de volgende week,"},{"id":"e19","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"hetzij, per schijf van 8 uur, in voile dagen op een"},{"id":"e20","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"maandag.\""},{"id":"e21","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"Artikel 4. Deze overeenkomst treedt in werking op"},{"id":"e22","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur"},{"id":"e23","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"en dezelfde opzeggingsmodaliteiten als de"},{"id":"e24","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"96322/CO/124) wordt aangevuld met het"},{"id":"e25","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"zaterdag voor levering van bouwmaterialen"},{"id":"e26","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"staan van het cliënteel, zoals bepaald in het 2e en"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"de bekendmaking ervan terugwerken."},{"id":"e30","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Deze overeenkomst treedt in werking op 1 oktober 2009."},{"id":"e31","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-2031ebc62fea449af640983d","quote":"Inhoudstafel van 20 augustus 2010"},{"id":"e32","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"die effectief op zaterdag leveren,"},{"id":"e33","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen."},{"id":"e34","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e35","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e37","sourceId":"pc124-working-time-cao-binding-2010-06-13","passageId":"p-322805a475836fc11b80d51f","quote":"Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt."},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."}],"actor":{"text":"Undertaking trading in building materials within Joint Committee 124 and its manual worker, employed full-time, who serves customers on Saturday (art. 5 of the CAO of 22 December 2005 limits all its provisions, so also art. 54, to workers employed full-time).","evidenceIds":["e6","e7","e8","e38","e39","e40"]},"action":{"text":"May derogate from the compulsory Saturday rest for that worker, in agreement with the worker and with authorisation of the Joint Committee for construction; the worker employed on Saturday is entitled to compensatory rest equal in duration to the hours worked on Saturday (art. 54 of the CAO of 22 December 2005 as replaced by art. 3 of the CAO of 8 October 2009).","evidenceIds":["e1","e2","e3","e4","e5","e6","e14","e15","e16"]},"conditions":[{"text":"Agreement of the worker and authorisation of the Joint Committee for construction (first paragraph).","evidenceIds":["e3","e4"]},{"text":"The request for authorisation is submitted to the chair of the Joint Committee, through an employers' organisation that signed the collective agreement or directly by the undertaking concerned, on a special form (second paragraph).","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Context: since 1 July 2023 a further paragraph added by the CAO of 26 June 2023 allows, by specific authorisation under the same procedure and conditions (second and third paragraphs of this article), Saturday delivery of building materials; the same paragraph also requires that the workers serving customers on Saturday in the undertakings concerned (art. 1) that actually deliver on Saturday receive at least the category II wage. That wage floor therefore reaches workers of this proposition (those serving customers on Saturday) when their undertaking actually delivers on Saturday; see proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0.","evidenceIds":["e24","e25","e26","e32","e33","e34"]}],"timing":[{"text":"The compensatory rest of equal duration is granted either on a fixed day in the course of the following week or, per block of 8 hours, in full days on a Monday (third paragraph).","evidenceIds":["e17","e18","e19","e20"]},{"text":"The replacing agreement entered into force on 1 October 2009 and has the same period of validity and the same notice terms as the agreement it amends.","evidenceIds":["e21","e22","e23"]},{"text":"General binding effect: a decree declaring an agreement generally binding takes effect from the agreement's entry into force, but never more than one year before the decree's publication (Act of 5 December 1968 art. 32). The royal decree of 13 June 2010 was published on 20 August 2010 and the agreement entered into force on 1 October 2009, less than one year earlier, so the replaced art. 54 is generally binding from 1 October 2009.","evidenceIds":["e27","e28","e29","e30","e31"]}],"quantities":[{"text":"Compensatory rest equal to the hours worked on Saturday; the Monday option is counted per block of 8 hours.","evidenceIds":["e15","e16","e19"]}],"limitations":["Source is the deposited bilingual PC 124 collective agreement of 8 October 2009 (96322/CO/124, deposited 22 October 2009, registered 10 December 2009), which only replaces art. 54 of the CAO of 22 December 2005 on the organisation of working time (78810/CO/124, source pc124-cao-2005-12-22-working-time). The original 2005 wording is kept as a historical record in proposition lk-292aa63b-f3f3-44cf-910e-240daf39896e; compared with it, the first two paragraphs are the same in substance and the third paragraph adds the alternative of taking the compensatory rest per block of 8 hours as full days on a Monday.","A sectoral collective agreement is not legislation. The royal decree of 13 June 2010 declaring this agreement generally binding (Belgian Official Gazette 20 August 2010) is now archived with the agreement annexed (source pc124-working-time-cao-binding-2010-06-13); the annexed Dutch text of art. 54 matches the wording described here. The decree names no start date of its own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. Published on 20 August 2010 for an agreement in force on 1 October 2009, the decree therefore takes effect from 1 October 2009 (see timing). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived). The amended CAO of 22 December 2005 (78810) was itself made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, source pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24), and the CAO of 26 June 2023 (181723) by the royal decree of 25 December 2023 (Gazette of 23 January 2024, source pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25). Each was published less than one year after its agreement entered into force, so under art. 32 of the Act they take effect from 1 January 2006 and 1 July 2023 respectively. The archived FPS Employment posting sheet for joint committee 124 (guidance, not law; section 4.4, Dutch version) names the same decrees.","The CAO of 26 June 2023 (181723/CO/124, source pc124-cao-2023-06-26-working-time-organisation, art. 5, in force 1 July 2023) supplements this article with a paragraph on Saturday delivery of building materials (ready-mixed concrete excepted) and a category II minimum wage; that paragraph is the subject of proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0 and is cited here as context only. No later amendment of art. 54 was found in the repository (research date 8 December 2026); whether the 2005 CAO has been terminated was not verified.","Only for customer service in undertakings trading in building materials, not for construction sites in general. The form and the Joint Committee's decision practice were not read. How the 8-hour blocks are composed when the Saturday hours are not a multiple of 8, and who chooses between the two ways of granting the rest, is not stated in the text.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (\"tôt\" for \"tot\", \"inhaairust\" for \"inhaalrust\", \"voile\" for \"volle\"). Check the original PDF visually before relying on the wording.","Flie records hours and schedules only; it computes no pay and approves no regime. Research proposition, not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-10-01","evidenceIds":["e35","e37"],"note":"Start of art. 54 as replaced by art. 3 of the agreement of 8 October 2009 (art. 4 of that agreement). The paragraph on Saturday delivery and the category II wage, cited as context only, applies from 1 July 2023 and leaves the first three paragraphs unchanged."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd

- inputSha256: `ae762cabe1b4ec396a4c7372d4102150be01d3f7cd4dbfc7958a2084e16e1b18`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-e55107a8ab6cbc72fc33d770 (context), pc124-cao-2011-10-13-conditions/p-3e29c0be8b5c788a4b5cd25a (cited), pc124-cao-2011-10-13-conditions/p-2d48ef158b3134fc1a7f694a (context), pc124-cao-2014-06-12-wage-scales/p-aa88866bd7cee8dae0482d51 (context), pc124-cao-2014-06-12-wage-scales/p-64a517a5a4a1f6a076f1cd83 (cited), pc124-cao-2014-06-12-wage-scales/p-d115634e2d313f82fcc5d572 (context), pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd","kind":"deadline","title":"PC 124 index-linked wage adjustments apply from the first pay period starting after the change","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"Dans les entreprises où les périodes de paie ne"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"té sont applicables à partir de la première période de"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"paie débutant après la modification."},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-3e29c0be8b5c788a4b5cd25a","quote":"l'employeur est en règle avec ses obligations"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"Dans les entreprises où les périodes de paie ne"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"té sont applicables à partir de la première période de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"paie débutant après la modification."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"l'employeur est en règle avec ses obligations"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-wage-scales","passageId":"p-64a517a5a4a1f6a076f1cd83","quote":"troi de salaires supérieurs relève de la seule appré-"},{"id":"e10","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum."},{"id":"e11","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen"},{"id":"e12","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e16","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e17","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e18","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e19","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e20","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden"},{"id":"e21","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-efd654be7d561dbf05b1eae7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e22","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen"},{"id":"e25","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"telkens vervangen door de datum vastgesteld door de Koning."},{"id":"e26","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode."},{"id":"e27","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e31","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"}],"actor":{"text":"PC 124 employers whose pay periods do not start on the first day of the month.","evidenceIds":["e1","e5"]},"action":{"text":"Apply wage adjustments resulting from the health-index link from the first pay period that starts after the change.","evidenceIds":["e2","e3","e6","e7"]},"conditions":[{"text":"Otherwise the increases take effect on the dates stated in the wage article (art. 4). Subject to the next sentence of the article, the employer is compliant once it pays the agreed minimum wages, and granting higher wages is at the employer's discretion; under that next sentence an employer that pays higher wages must add the agreed increases, including the quarterly index adjustments, to the wages actually paid (see lk-1d03b9ac-7087-448d-8b51-6aa666b3bead).","evidenceIds":["e4","e8","e9","e10","e11","e12"]}],"exceptions":[{"text":"Since 1 June 2026 the size of the index adjustment (not its starting date) is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect, until a second moderation period starts on 1 January 2028, or on a later date set by the King, in which the same kind of limit applies again and the EUR 4,000 limit is first adjusted to the index (art. 60 §§ 1 and 7). A worker hired after the start of the first period is deemed to have had the index adjustments since that start (art. 59 § 6), so the count to 2 percent does not begin again at hiring. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three (at 40 hours a week, EUR 4,000 is about EUR 23.08 an hour). Contrary clauses are treated as non-existent.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e24","e25","e27","e26"]}],"timing":[{"text":"First pay period starting after the index change.","evidenceIds":["e2","e3","e6","e7"]},{"text":"The rule is art. 15 of the working-conditions agreement of 13 October 2011 until 30 June 2014 and art. 6, second paragraph, of the wage-scale agreement of 12 June 2014 (123027/CO/124) from 1 July 2014. The 2014 agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015): under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 July 2014. The 2011 agreement was in force from 1 January 2011 and made generally binding by the royal decree of 20 September 2012 (Belgian Official Gazette of 11 October 2012), so under the same art. 32 it is generally binding only from 11 October 2011.","evidenceIds":["e1","e5","e20","e21","e22","e23","e28","e29","e30","e31"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-948d8b94542356e7bafbdc9c51f4a8fd. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on sectoral wage scales (123027/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 2, 5, 6, 7 and 8 of the 2011 agreement; it was made generally binding by the royal decree of 10 April 2015 archived as pc124-wage-scales-cao-binding-2015-04-10 (Belgian Official Gazette of 6 May 2015; Art. 1 read). The archived later wage-scale agreements, made binding by the decrees of 12 December 2016, 31 January 2018, 3 December 2019, 26 June 2022, 8 January 2024 and 15 September 2026, amend arts. 4, 8/1 and 10 of the 2014 agreement, not art. 6.","That agreed increases and index adjustments must be added to higher actual wages is covered by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead (2014 agreement) and, for the period before 1 July 2014, by lk-350a901b-b074-4ac6-b67f-f6455c9fae30 (2011 agreement); here it is mentioned only as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."]}
```

## lk-dc71afc9-dcf8-4124-b83e-682be982db41

- inputSha256: `be2272a36c7b4249c02c5f514971229fbabcb1685038cd8e1913b96264f1e3cd`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-b153d12455d58d2ada9e42d9 (context), pc124-cao-2005-12-22-working-time/p-6c388900dec589d2c7826aa3 (cited), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (context), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (cited), pc124-cao-2005-12-22-working-time/p-48b823c28ee12ee5dd86147b (cited), pc124-cao-2005-12-22-working-time/p-ff4fab2d9dc9040a3b4f4f8e (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-8afbcd50ed5009305b0cc396 (context), pc124-cao-2005-12-22-working-time/p-cf2f751f43d0143cd8c7a445 (cited), pc124-cao-2005-12-22-working-time/p-754ec217d2a1f4ba5a2c3ba9 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-6659d7a48c2b2e4415c92d90 (context), pc124-cao-2005-12-22-working-time/p-8d43180c1e291ba7b813dab0 (cited), pc124-cao-2005-12-22-working-time/p-0a89fd782f07537666431001 (context), pc124-cao-2005-12-22-working-time/p-f434cf5c2271793cda31e142 (context), pc124-cao-2005-12-22-working-time/p-4cbccd595557cf3aa1728443 (cited), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (context), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (cited), pc124-cao-2005-12-22-working-time/p-c32737637b3f1b2b4519b300 (context), pc124-cao-2005-12-22-working-time/p-7926c6e52eb96b8d735a488d (cited), pc124-cao-2005-12-22-working-time/p-b699af3c3138ed6b484961c7 (context), pc124-cao-2005-12-22-working-time/p-491c64f5ab751b917871e70c (context), pc124-cao-2005-12-22-working-time/p-a20fc9ad7ae77bdaffa6e630 (cited), pc124-cao-2005-12-22-working-time/p-80a71aaa840cbd68dfb3dad1 (context), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc71afc9-dcf8-4124-b83e-682be982db41","kind":"threshold","title":"PC 124 working-time CAO 2005 arts. 13 and 16: sector flexible week — weekly time up to 5 hours above 40, at most 1 extra hour a day Monday to Friday","actor":{"text":"Employer of a PC 124 undertaking that has joined the sector flexible-week regime (9 hours a day) under chapter 6 of the CAO.","evidenceIds":["e5","e13"]},"action":{"text":"May adapt the normal weekly working time (40 hours, art. 8) to production needs by increasing it by at most 5 hours; the weekly credit of extra hours is used Monday to Friday, at most 1 hour a day above the daily working time in the work rules. The regime's stated purpose (art. 13) is to reduce temporary-unemployment days and overtime through flexible schedules; this purpose is not a condition of its use.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applies only after the employer has joined the sector regime under chapter 6; using it implies giving up the general flexible-week regime of art. 20bis Labour Act for the application period (art. 15).","evidenceIds":["e13","e14"]},{"text":"The average weekly working time of 40 hours must be kept over an uninterrupted period of 12 months (art. 48) by granting full paid rest days, one per 8 extra hours worked (art. 17; see lk-b7a81ce9-b803-4ec7-89cb-c9a7734d14ce).","evidenceIds":["e31","e32","e33","e34"]},{"text":"The workers concerned must be employed under an open-ended contract or a contract for a clearly defined work (art. 36; see lk-f8b1b9f3-0d86-4149-8c3e-6e973bd02356).","evidenceIds":["e35","e36","e37"]},{"text":"During the application of the regime the undertaking must commit itself to maintain its employment level for the application period (art. 38; see lk-78b32839-97d6-4c50-be07-5c8e21325ea1).","evidenceIds":["e38","e39","e40"]},{"text":"The provisions of the agreement apply only to the workers referred to in art. 1 (PC 124 blue-collar workers) who are employed full-time (art. 5, context).","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"CAO in force 1 January 2006.","evidenceIds":["e15"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30"]}],"quantities":[{"text":"Normal week 40 hours over Monday to Friday; credit up to +5 hours a week, at most +1 hour a day.","evidenceIds":["e8","e10","e12","e16","e17"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Later PC 124 agreements amend this CAO. Of those archived, the CAO of 1 July 2011 (104948/CO/124, source pc124-cao-2011-07-01-working-time-organisation, in force 1 January 2011; made generally binding by the royal decree of 10 October 2012, Gazette of 13 November 2012, so under art. 32 of the Act of 5 December 1968 from 13 November 2011) adds a paragraph to art. 10 § 2 on the introduction of the art. 7 RD no. 213 regime and amends the CAO of 29 September 2005; the CAO of 12 June 2014 (source pc124-cao-2014-06-12-working-time-organisation) only inserts an art. 53bis on Saturday work by students and repeals the CAO of 29 September 2005 implementing art. 26bis of the Labour Act, and the CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation) replaces art. 53bis and supplements art. 54; none of them changes the article(s) read here. The 2023 CAO also shows that a CAO of 8 October 2009 (96322/CO/124, amending the CAO of 22 December 2005) replaced art. 54; that 2009 CAO is now archived (source pc124-cao-2009-10-08-working-time-amendment): it replaces only art. 54 (Saturday work in the building-materials trade), with effect from 1 October 2009, and changes nothing else in the CAO of 22 December 2005, so it does not affect the article(s) read here. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Whether the sector regimes are still used in this form was not verified. Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Arts. 8, 15 and 20 (e12-e14) and arts. 17, 36, 38 and 48 are context passages. The extra hours are paid at the normal hourly rate when the rest is granted (art. 49, not in the package). Evidence e16-e17 quotes the French-language model adhesion act(s) annexed to the CAO (single-column pages), not the Dutch column.","LR5 improvement 2026-12-11: added the scope of art. 5 (passage p-4cbccd595557cf3aa1728443, context): the provisions of the agreement apply only to the art. 1 workers employed full-time. Art. 5 covers all provisions of the agreement and is not changed by the archived amending agreements of 8 October 2009, 1 July 2011, 12 June 2014 and 26 June 2023.","LR5 improvement 2026-12-11: the art. 13 objective moved from the conditions to the action, as a statement of purpose rather than a prerequisite.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That royal decree is archived (pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24) and confirms these dates; the general binding force of the agreement rests on it (see timing), not on the posting sheet, which is guidance."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"Artikel 13. De sectorale regeling van de flexibele"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"vermindering van het aantal dagen tijdelijke werk-"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"loosheid en de beperking van de overuren, door"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6c388900dec589d2c7826aa3","quote":"een flexibele aanpassing van de uurregelingen."},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"regeling van de flexibele arbeidsweek mag de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"werkgever de bij artikel 8 bedoelde wekelijkse"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"productie door deze wekelijkse duur met maximum"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"5 uur te verhogen"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"uren wordt gebruikt in de loop van maandag tôt"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"vrijdag, ten beloop van maximaal 1 uur per dag ten"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-48b823c28ee12ee5dd86147b","quote":"opzichte van de in het arbeidsreglement voorziene"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"vastgesteld op 40 uren en is verdeeld over de"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-cf2f751f43d0143cd8c7a445","quote":"sectorale regeling is toegetreden volgens de pro-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-63d3123d63bc90c984f5ded3","quote":"wordt gedaan van de toepassing van de in artikel"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"augmentée à concurrence d'un nombre maximum de 5 heures."},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8d43180c1e291ba7b813dab0","quote":"complémentaire par jour au maximum5."},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"Artikel 5. De bepalingen van deze overeenkomst"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"zijn van toepassing op de in artikel 1 bedoelde"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-4cbccd595557cf3aa1728443","quote":"werknemers die voltijds zijn tewerkgesteld."},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e22","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e23","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e24","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e25","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e26","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e27","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e31","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"van 40 uur moet worden nageleefd over een"},{"id":"e32","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ac96c6fd42bc4b2bc5562810","quote":"ononderbroken période van 12 maanden."},{"id":"e33","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-ff4fab2d9dc9040a3b4f4f8e","quote":"toekenning van volledige betaalde rustdagen."},{"id":"e34","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-7926c6e52eb96b8d735a488d","quote":"dag per 8 bijkomende uren die werden gepres-"},{"id":"e35","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"toepassing van een in hoofdstuk 4, afdeling 2, of"},{"id":"e36","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor onbepaalde tijd of een arbeidsovereen-"},{"id":"e37","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a20fc9ad7ae77bdaffa6e630","quote":"komst voor een duidelijk omschreven werk."},{"id":"e38","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde"},{"id":"e39","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"dememing zich ertoe verbinden het tewerkstel-"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"lingspeil in de onderneming te behouden geduren-"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e21"],"note":"Art. 58: the agreement is in force from 1 January 2006, and general binding force runs from the same date (see timing). The quotes on the 5 extra hours a week and 1 extra hour a day in French (e16 and e17) come from the annexed model form, not from art. 10 of the agreement. The archived amending agreements do not change the provisions recorded here (see limitations)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89

- inputSha256: `49ba92d959fe5d2f839e4ef09716c82068529a0fd945c9b3e7a259790c39671f`
- dependencyDigests: `{}`
- passages: pc200-cao-2025-09-11-construction-white-collar-pension/p-16d61760480ab78232eb2d10 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-6c98c6803c77f1ee4bf27f3a (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-29d75c374689b84e997fab85 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-7b08dfbd335b036a065fe454 (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-366a1694db94c97fb1b8748e (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-d7a2c70040adb821ce24129c (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-7f6c4f25e168c46852076071 (context), pc200-cao-2025-09-11-construction-white-collar-pension/p-af80d2df0f31afdf17895d20 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-35915c67895f55555d7a2b00 (cited), pc200-cao-2025-09-11-construction-white-collar-pension/p-02453ef9d839eced1f9d39e0 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-e46c43c7b632a676560af09f (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-fa208103d8c486fc8f3b4d54 (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-e6bb0c60b2fadfdcd2489558 (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-ec0d2f64432b495c0dfbd91f (context), pc200-cao-2025-03-13-construction-white-collar-pension/p-7803a5beb92e6770f9abadff (cited), pc200-cao-2025-03-13-construction-white-collar-pension/p-17a532824c3ecaee7cbd8350 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-d14b29893114de825791bf1c (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-20e05e9cb495fc4d3db1dc71 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cba0f2e6063c52bce540eb86 (context), pc200-pension-binding-royal-decree-2025-08-29/p-f9741516433e976c13896263 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-ef21cba3e604c6fff2f2dad2 (context), pc200-pension-binding-royal-decree-2025-08-29/p-6e2f8d09255341a390ff601f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-442eec56a905a90168046243 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-fecacf755ae153bc67d6f950 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-e2fba0b44943d9d6875a157b (context), pc200-pension-binding-royal-decree-2025-08-29/p-92660ca9d1390e4355ac2640 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-52d95bf356eb0e5a354abf4d (context), pc200-pension-binding-royal-decree-2026-03-01/p-3c6e9e9b9ffd2d3e2eb77446 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-c1a5f77a0e869f3d63ac406c (context), pc200-pension-binding-royal-decree-2026-03-01/p-6789bf04c4eb374275870312 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-e144dbb45576abdbb13e0588 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-0e56a54fd3ebd06863cbe1fd (context), pc200-pension-binding-royal-decree-2026-03-01/p-c36516ca13e7520d9f8a9d03 (cited), pc200-pension-binding-royal-decree-2026-03-01/p-eae6eee0c290259a98aedabd (context), pc200-pension-binding-royal-decree-2025-08-29/p-3df1f5fab22c1387e0182833 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-f20deb30ba712eb6ca2d55e8 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-4e4410fa8efecd357e316d32 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fb35debc8dcff33105da45b0 (context), pc200-pension-binding-royal-decree-2025-08-29/p-fa19c87496731ddf5a20fa86 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-d407d2f03b77bf31ad0d399d (context), pc200-pension-binding-royal-decree-2025-08-29/p-c65b2a08fd4d86685d7a3de6 (context), pc200-pension-binding-royal-decree-2025-08-29/p-53df2c7a5c3642992b1c948f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-35a283af671aea619a1675b6 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-949f951921da063c949e0111 (context), pc200-pension-binding-royal-decree-2025-08-29/p-a4b0dbefbd0e551024a51d3b (context), pc200-pension-binding-royal-decree-2025-08-29/p-daa7aaef9c7e0b55ea9d9245 (cited), pc200-pension-binding-royal-decree-2025-08-29/p-c00a7bfbe0221a223030fcbb (context), pc200-pension-binding-royal-decree-2025-08-29/p-7942b847ba04e8fbceff9045 (context), pc200-pension-binding-royal-decree-2025-08-29/p-ae31450c948c9df8d8008ed7 (context), pc200-pension-binding-royal-decree-2025-08-29/p-e6271c54b721f154fdee079c (context), pc200-pension-binding-royal-decree-2025-08-29/p-9f402fe4a31fe3ad2e4e918a (cited), pc200-pension-binding-royal-decree-2025-08-29/p-87ca3f31ffbd37ee40c0b0e9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89","kind":"financial","title":"PC 200 construction white-collar sector pension in 2026 (CAO 13 March 2025, 192922, art. 11, as amended by CAO 11 September 2025, 195635, art. 2): global employer contribution 2.23% of the reference salary, collected by RSZ; reference salary = gross salary under DmfA codes 1, 3, 4, 14 and 15 x 1.0368","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-16d61760480ab78232eb2d10","quote":"passing op de Werkgevers en de Bedienden Onder-"},{"id":"e2","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-16d61760480ab78232eb2d10","quote":"nemingsactiviteit Bouw die ressorteren onder het"},{"id":"e3","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"§2 Met ingang van 1 januari 2026 wordt de"},{"id":"e4","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"2,23 % van het referteloon."},{"id":"e5","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7b08dfbd335b036a065fe454","quote":"bijdrage van 8,86%, is gelijk aan 2,105%"},{"id":"e6","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"0,085% van het referteloon;"},{"id":"e7","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"beheerskosten, gelijk aan 0,04% van het"},{"id":"e8","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-366a1694db94c97fb1b8748e","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e9","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-d7a2c70040adb821ce24129c","quote":"§3 De globale patronale bijdrage, zal door de"},{"id":"e10","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-d7a2c70040adb821ce24129c","quote":"Rijksdienst voor Sociale Zekerheid (RSZ),"},{"id":"e11","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-6c98c6803c77f1ee4bf27f3a","quote":"DmfA bezoldigingscode 15."},{"id":"e12","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-6c98c6803c77f1ee4bf27f3a","quote":"Bijgevolg is het referteloon, zoals vermeld in artikel"},{"id":"e13","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"aangegeven met DmfA bezoldigingscodes 1,3,4, 14"},{"id":"e14","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"en 15, zoals dit uitdrukkelijk blijkt uit de betrokken"},{"id":"e15","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-af80d2df0f31afdf17895d20","quote":"1,0368."},{"id":"e16","sourceId":"pc200-cao-2025-09-11-construction-white-collar-pension","passageId":"p-35915c67895f55555d7a2b00","quote":"werking op 1 januari 2026 en wordt gesloten voor on-"},{"id":"e17","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-fa208103d8c486fc8f3b4d54","quote":"in werking op 1 januari 2026 en wordt gesloten"},{"id":"e18","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-fa208103d8c486fc8f3b4d54","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e19","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7803a5beb92e6770f9abadff","quote":"1,80% van het referteloon voor een"},{"id":"e20","sourceId":"pc200-cao-2025-03-13-construction-white-collar-pension","passageId":"p-7803a5beb92e6770f9abadff","quote":"kwartaal, vanaf 1 januari 2026;"},{"id":"e21","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"in werking op 1 januari 2027 en wordt gesloten"},{"id":"e22","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e23","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"192922/CO/200) die de collectieve"},{"id":"e24","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-f9741516433e976c13896263","quote":"Inhoudstafel van 2 oktober 2025"},{"id":"e25","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-6e2f8d09255341a390ff601f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 maart 2025"},{"id":"e26","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-442eec56a905a90168046243","quote":"(Overeenkomst geregistreerd op 7 april 2025 onder het nummer 192922/CO/200)"},{"id":"e27","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-92660ca9d1390e4355ac2640","quote":"opgetrokken naar 2,23 pct. van het referteloon."},{"id":"e28","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-3c6e9e9b9ffd2d3e2eb77446","quote":"Inhoudstafel van 13 maart 2026"},{"id":"e29","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-6789bf04c4eb374275870312","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2025"},{"id":"e30","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-e144dbb45576abdbb13e0588","quote":"(Overeenkomst geregistreerd op 6 oktober 2025 onder het nummer 195635/CO/200)"},{"id":"e31","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e32","sourceId":"pc200-pension-binding-royal-decree-2026-03-01","passageId":"p-c36516ca13e7520d9f8a9d03","quote":"zoals vermeld in artikel 4.28 van het Pensioenreglement"},{"id":"e33","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-f20deb30ba712eb6ca2d55e8","quote":"alsook vanaf 1 januari 2024 met DmfA bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e34","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"De Werkgevers, die voor al hun Bedienden Ondernemingsactiviteit Bouw uiterlijk op 1 januari 2023 in de betrokken Technische Bedrijfseenheid reeds voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw, worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw"},{"id":"e35","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"op voorwaarde dat zij aantonen dat zij op dat moment voor al hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn"},{"id":"e36","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fa19c87496731ddf5a20fa86","quote":"in zoverre en voor zolang de ondernemingspensioenstelsels van de betrokken Werkgevers te allen tijde gelijkwaardig zijn"},{"id":"e37","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest"},{"id":"e38","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw."},{"id":"e39","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging"},{"id":"e40","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200"},{"id":"e41","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging"},{"id":"e42","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"De datum op de poststempel geldt als bewijs van verzending."},{"id":"e43","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-35a283af671aea619a1675b6","quote":"Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen."},{"id":"e44","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de betrokken Werkgever voor alle arbeiders of een deel van de arbeiders die hij tewerkstelt valt onder de bevoegdheid van PC 124;"},{"id":"e45","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de PC 200 Bedienden volledig of deels tewerkgesteld zijn in de Ondernemingsactiviteit Bouw, en;"},{"id":"e46","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-daa7aaef9c7e0b55ea9d9245","quote":"- de PC 200 Bedienden door de betrokken Werkgever tewerkgesteld worden in een Technische Bedrijfseenheid waarin deze Werkgever ook arbeiders tewerkstelt waarvoor hij valt onder de bevoegdheid van PC 124."},{"id":"e47","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-fecacf755ae153bc67d6f950","quote":"die werkzaam zijn in de Ondernemingsactiviteit Bouw (met uitsluiting van de studenten en leerlingen)"},{"id":"e48","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-3df1f5fab22c1387e0182833","quote":"personen tewerkgesteld als uitzendkracht, via uitzendarbeid of terbeschikkingstelling, alsook deze tewerkgesteld krachtens een overeenkomst voor studentenarbeid, leerovereenkomst of leerverbintenis, niet beschouwd worden als Bediende."},{"id":"e49","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-9f402fe4a31fe3ad2e4e918a","quote":"beschouwd als Bedienden Ondernemingsactiviteit Bouw indien het hoogste aantal arbeiders van de Werkgever ressorteert onder PC 124;"}],"actor":{"text":"Employers and white-collar employees in construction business activity ('Bedienden Ondernemingsactiviteit Bouw') under the auxiliary joint committee for white-collar workers (PC 200) within the scope of the sector pension agreement of 13 March 2025 (192922/CO/200); a PC 200 employer without manual workers under PC 124 is not covered (see the scope condition).","evidenceIds":["e1","e2","e44","e46"]},"action":{"text":"From 1 January 2026 the employer owes, for each active member of the sector pension scheme, a global employer contribution of 2.23% of the reference salary, collected by RSZ under art. 7 of the Act of 7 January 1958 on subsistence funds.","evidenceIds":["e3","e4","e9","e10","e27"]},"conditions":[{"text":"Reference salary (art. 11 of 192922 and art. 4.28 of the pension rules, as amended by art. 2 of 195635): the gross salary subject to social security contributions declared under DmfA remuneration codes 1, 3, 4, 14 and 15, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368. Code 15 is the new DmfA code created after the change in the law on annual holidays for workers who fall ill during their holiday and on holiday pay for carried-over days.","evidenceIds":["e11","e12","e13","e14","e15","e31","e32","e33"]},{"text":"Scope (art. 2 § 1 of 192922): the agreement applies to PC 200 employers and the PC 200 white-collar employees they employ only if, cumulatively, (i) the employer falls under PC 124 for all or part of its manual workers, (ii) the PC 200 employees work wholly or partly in the construction business activity, and (iii) they are employed in a technical business unit in which the employer also employs manual workers under PC 124. Students and apprentices are not covered (art. 1), and the pension rules do not count temporary agency workers as white-collar employees of the scheme (art. 4.5). Where the manual workers of the business unit fall under PC 124 and other joint committees, PC 200 employees with supporting tasks, or tasks in several activities, belong to the scheme if the largest number of the employer's manual workers (in full-time equivalents) falls under PC 124; art. 2 § 4 sets the reference dates and the rule for equal numbers.","evidenceIds":["e44","e45","e46","e47","e48","e49"]}],"exceptions":[{"text":"Exclusion (art. 10 § 1 of 192922): employers that, by 1 January 2023 at the latest, already provided for all their construction-activity white-collar employees in the technical business unit concerned one or more company-level supplementary pension schemes at least equivalent to the sector scheme are excluded from its scope, under the rules of annex 2; employers founded, or first falling within the scheme because of changed circumstances, on or after 1 January 2023 may also be excluded if they prove such an equivalent scheme at that time. The exclusion lasts only as long as the company scheme stays equivalent and the annex 2 conditions are met.","evidenceIds":["e34","e35","e36"]},{"text":"An earlier exclusion does not continue by itself in 2026 (annex 2, art. 4 § 1): the employer had to send the organiser of the scheme its declaration and an actuarial certificate by registered letter by 15 September 2025; excluded employers without a valid request by that date have fallen under the sector scheme since 1 January 2026. Employers founded or first falling within the scheme on or after 1 January 2023 must send the organiser the declaration, the actuarial certificate and the supporting documents by registered letter as soon as possible after the founding or legal change, or after they first fall under PC 200 for these white-collar employees, first employ them or first fall under PC 124 for part of their manual workers. For an exemption that starts at once, the organiser must have received all these documents at the latest 6 months after that founding, change or date; the postmark date counts as proof of sending. The request can be made only once, and declarations and certificates submitted after those 6 months are not taken into account (annex 2, art. 4 § 2).","evidenceIds":["e37","e38","e39","e40","e41","e42","e43"]}],"timing":[{"text":"Agreement 192922 in force 1 January 2026 for an indefinite period (art. 12 § 1); it replaces the agreements of 8 December 2022 (177842/CO/200) and 14 September 2023 (182603/CO/200). Amending agreement 195635 in force 1 January 2026 for an indefinite period (art. 3 § 1).","evidenceIds":["e16","e17","e18"]},{"text":"From 1 January 2027 the agreement of 8 October 2026 (202739/CO/200) replaces 192922 (its art. 12 § 1).","evidenceIds":["e21","e22","e23"]},{"text":"Agreement 192922 generally binding by royal decree of 29 August 2025 (Official Gazette 2 October 2025), whose annex reproduces it (registered 7 April 2025) with its annexed pension rules; amending agreement 195635 generally binding by royal decree of 1 March 2026 (Official Gazette 13 March 2026), whose annex reproduces it (registered 6 October 2025).","evidenceIds":["e24","e25","e26","e28","e29","e30"]}],"quantities":[{"text":"2.23% in total, split into 2.105% for the pension commitment (pension contribution, buffer and the 8.86% special RSZ contribution), 0.085% for the solidarity commitment and 0.04% for management costs; the multiplication by 1.0368 is implemented by raising those percentages accordingly.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Pension contribution credited to the members' individual accounts: 1.80% of the reference salary per quarter from 1 January 2026 (art. 11 § 4).","evidenceIds":["e19","e20"]}],"limitations":["Sources: deposited PC 200 agreements of 13 March 2025 (192922/CO/200, pc200-cao-2025-03-13-construction-white-collar-pension) and 11 September 2025 (195635/CO/200, pc200-cao-2025-09-11-construction-white-collar-pension); collective agreements, not legislation. Binding royal decrees, now archived and confirming FOD WASO's agreement search read 8 December 2026: 29 August 2025 (Official Gazette 2 October 2025, numac 2025005287, pc200-pension-binding-royal-decree-2025-08-29) for 192922 and 1 March 2026 (Official Gazette 13 March 2026, numac 2025203576, pc200-pension-binding-royal-decree-2026-03-01) for 195635. The Gazette annexes match the deposited texts quoted here (compared 9 December 2026; the Gazette writes 'pct.' for '%').","Art. 11 § 1 of 192922 describes the 2023-2025 financing (1.28% plus 0.02% for management costs) and the reference salary with codes 1, 3, 4 and 14; art. 2 of 195635 restates the reference salary with code 15. 192922 does not name the agreement of 20 February 2024 (186314/CO/200, see lk-54f4d192), whose code-14 rule it restates. Which payments DmfA code 15 covers is not stated beyond the reason given in art. 2 of 195635.","Applies only to 2026: the agreement of 8 October 2026 (202739/CO/200) replaces 192922 from 1 January 2027 and keeps the 2.23% until 1 January 2030 (see lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4); its binding royal decree had not been issued on 8 December 2026.","For Flie: concerns PC 200 white-collar staff of construction companies, not PC 124 manual workers. RSZ collects the contribution through the DmfA, which Flie does not produce; Flie computes no pension and at most shows these values as reference with their source.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","What the amending agreements change: the agreement of 20 February 2024 (186314, lk-54f4d192) added DmfA code 14 to the reference salary from 1 January 2024 (after the royal decree of 28 September 2023 on the offsetting of white-collar departure holiday pay); the agreement of 11 September 2025 (195635) adds code 15 from 1 January 2026 to both art. 11 of 192922 and art. 4.28 of the pension rules. Art. 4.28 (i) of the pension rules as annexed to 192922 in the Gazette (evidence e33) still lists codes 1, 3, 4 and 14 only; 195635 amends it from the same date, so the 2026 reference salary includes code 15. The multiplier 1.0368 is unchanged throughout.","The equivalence test for company schemes (annex 2 of 192922, art. 3, passages p-cccdca6b0766c20fca88d735 to p-4de35b16a1217acba2b8fd3a of pc200-pension-binding-royal-decree-2025-08-29) is not stated in this record.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Annex 2, art. 4 § 2, of 192922: the text sets the limit on the date by which the organiser must have received the documents, and adds that the postmark date counts as proof of sending; it does not say whether a letter posted within the 6 months but received later is in time."]}
```

## lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b

- inputSha256: `fcde019b73c6de578d1cdb30eca8f625830e0eb71ee8710a410ec4e6b73afc27`
- dependencyDigests: `{}`
- passages: labour-act-2026-05-18/p-30d26be42ffcabbbb390ff23 (context), labour-act-2026-05-18/p-8a0f7a3ef613eb49b427f769 (cited), labour-act-2026-05-18/p-7ae0356ddb5dfc79a6e21ecd (context), labour-act-2026-05-18/p-8ed9b49468cac45d1f9fe135 (context), labour-act-2026-05-18/p-f88d9b07a7cb15a3fe5c07a9 (cited), labour-act-2026-05-18/p-c1973d30ccdf5090c9c3b93a (context), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-dd7c00cef21159db5ab67f33 (cited), labour-act-2026-05-18/p-0f811d6387a4941597fc19d6 (cited), labour-act-2026-05-18/p-250ab31043426718e7776434 (context), labour-act-2026-05-18/p-94b09e92752bfb1c2f3c20f0 (cited), labour-act-2026-05-18/p-a47df46bb34311e45e98aa51 (context), labour-act-2026-05-18/p-bd70385da941a05e63650178 (cited), labour-act-2026-05-18/p-43240e3432cbc9d42acc975e (context), labour-act-2026-05-18/p-ee2ac9d30f1dd5f007cf45eb (context), labour-act-2026-05-18/p-a0babd7ba82737b2e2054fbc (cited), labour-act-2026-05-18/p-ba1bc6233da001780d4fc2d0 (cited), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b","kind":"amendment","title":"Act of 18 May 2026 on various labour provisions (arts. 6, 12, 14, 16, 24 and 27): replaces Labour Act arts. 35 (night work 20:00-06:00, 23:00-06:00 for distribution and related sectors including e-commerce, whose definition lists among others the auxiliary joint committee for white-collar workers and the joint subcommittee for electricians: installation and distribution), 36 and paragraphs 1 and 2 of art. 38 (introduction of work regimes with performances between 20:00 and 06:00 and of night-work regimes), inserts Employment Contracts Act art. 37/2 § 1/1 (notice capped at 52 weeks for workers with seventeen years' seniority or more in contracts starting from 1 June 2026) and amends unemployment royal decree art. 29 § 2 to refer to the part-time minimum of Employment Contracts Act art. 11bis; sections 1, 2 and 4 enter into force on 1 June 2026 (art. 27), section 5 with the notice cap on the same day (art. 25), art. 6 with effect from 1 March 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-2026-05-18","passageId":"p-8a0f7a3ef613eb49b427f769","quote":"18 MEI 2026. - Wet houdende diverse arbeidsbepalingen"},{"id":"e2","sourceId":"labour-act-2026-05-18","passageId":"p-8a0f7a3ef613eb49b427f769","quote":"Publicatie: 1 juni 2026"},{"id":"e3","sourceId":"labour-act-2026-05-18","passageId":"p-f88d9b07a7cb15a3fe5c07a9","quote":"worden de woorden \"normaal gemiddeld per week ten minste 12 uren bedraagt"},{"id":"e4","sourceId":"labour-act-2026-05-18","passageId":"p-f88d9b07a7cb15a3fe5c07a9","quote":"vervangen door de woorden \"beantwoordt aan de bepalingen van artikel 11bis, vijfde en volgende leden van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten\"."},{"id":"e5","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur."},{"id":"e6","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur."},{"id":"e7","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"het paritair subcomit"},{"id":"e8","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":" voor de elektriciens: installatie en distributie;"},{"id":"e9","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"de ondernemingen die, cumulatief:"},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-0f811d6387a4941597fc19d6","quote":"een van de volgende activiteiten uitoefenen:"},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-0f811d6387a4941597fc19d6","quote":"Vanaf 1 april 2027, maar uiterlijk op 30 september 2027"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-94b09e92752bfb1c2f3c20f0","quote":"Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-bd70385da941a05e63650178","quote":"Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst"},{"id":"e14","sourceId":"labour-act-2026-05-18","passageId":"p-a0babd7ba82737b2e2054fbc","quote":"Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anci"},{"id":"e15","sourceId":"labour-act-2026-05-18","passageId":"p-a0babd7ba82737b2e2054fbc","quote":"52 weken en wordt hij niet meer verder opgebouwd."},{"id":"e16","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e17","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026."},{"id":"e18","sourceId":"labour-act-2026-05-18","passageId":"p-bd70385da941a05e63650178","quote":"de paragrafen 1 en 2 worden vervangen als volgt:"},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-ba1bc6233da001780d4fc2d0","quote":"Deze afdeling treedt in werking op 1 juni 2026."},{"id":"e20","sourceId":"labour-act-2026-05-18","passageId":"p-0f811d6387a4941597fc19d6","quote":"bpost."},{"id":"e21","sourceId":"labour-act-2026-05-18","passageId":"p-dd7c00cef21159db5ab67f33","quote":"- het aanvullend paritair comité voor de bedienden;"}],"actor":{"text":"The federal legislator (amending act); employers and workers covered by the amended Labour Act, Employment Contracts Act and unemployment rules.","evidenceIds":["e1"]},"action":{"text":"Replace Labour Act arts. 35 and 36 and paragraphs 1 and 2 of art. 38 (night work), insert the 52-week notice cap and align the unemployment rules with the part-time minimum of art. 11bis.","evidenceIds":["e3","e4","e5","e6","e12","e13","e14","e15","e18"]},"conditions":[{"text":"The 23:00-06:00 definition applies only to undertakings that cumulatively fall under one of the listed joint committees (including the auxiliary joint committee for white-collar workers and the joint subcommittee for electricians: installation and distribution; not PC 124) and carry out retail, wholesale, third-party logistics or e-commerce activities, and to bpost, which the definition names separately.","evidenceIds":["e9","e7","e8","e10","e20","e21"]}],"timing":[{"text":"Sections 1, 2 and 4 (work rules, minimum weekly working time, night work) in force on 1 June 2026; art. 6 with effect from 1 March 2026; section 5 (the notice cap, arts. 24 and 25) in force on 1 June 2026 under its own art. 25; the notice cap applies to contracts whose performance starts from 1 June 2026; evaluation report on the sector definition from 1 April 2027 and at the latest 30 September 2027.","evidenceIds":["e16","e17","e14","e11","e2","e19"]}],"quantities":[{"text":"Notice capped at 52 weeks for seniority of seventeen years or more.","evidenceIds":["e14","e15"]}],"limitations":["Research package rq-e5511ae4a2cdc868f4f7546794d9c8af (labour-act-2026-05-18). Assigned passages p-f88d9b07a7cb15a3fe5c07a9, p-dd7c00cef21159db5ab67f33, p-0f811d6387a4941597fc19d6, p-94b09e92752bfb1c2f3c20f0, p-bd70385da941a05e63650178, p-a0babd7ba82737b2e2054fbc, p-c7941fd8be18b89d8707f501; title passage p-8a0f7a3ef613eb49b427f769 cited for the publication date.","Source: Act of 18 May 2026 on various labour provisions, archived Justel Dutch text as published (Gazette 1 June 2026, 'Inwerkingtreding : 11 juni 2026' in the header, overridden by art. 27 for the cited sections). The archived HTML renders legacy-encoded characters as U+FFFD; quotes 'paritair subcomit', 'anci' are cut at damaged characters.","The substantive rules are already proposed from the consolidated texts: Labour Act art. 35 (lk-44888d9b-3f70-4bc1-8e53-dfbdb0a2e770), art. 36 (lk-aca334ac), art. 38 (lk-ed91f1e9-eb94-4abc-b344-6aa30b390664), notice periods with the 52-week cap (lk-1a8ff38e-abec-443a-af85-2af7d5816c8f) and the one-tenth part-time minimum (lk-ba3844cf). This proposition only records the amending instrument and its dates. Whether a given installer falls under the distribution definition depends on its joint committee and activities and was not checked. The construction joint committee (PC 124) is not among the listed joint committees; the joint subcommittee for electricians (installation and distribution) and the auxiliary joint committee for white-collar workers are. The latter can be the committee of the white-collar staff of a construction company (lk-864b7114-818c-4e3b-afd6-127fb496bb51). So PC 124 for the manual workers does not by itself exclude the company: if it also carries on retail, wholesale, logistics for third parties or e-commerce as defined in § 5, 2°, for example as a building-materials wholesaler, its white-collar staff may be covered. The text does not say how an undertaking is treated that falls under a listed committee for part of its staff only; that is UNKNOWN here.","Art. 27 does not cover the notice cap: art. 24 is in section 5, which art. 25 brings into force on 1 June 2026 (the saved passage of art. 25 holds only that sentence; its place in section 5 was read in the source's headings). Not covered here: art. 15 repeals Labour Act art. 37, art. 16 also repeals art. 38 § 3, fourth paragraph, and amends § 5, and arts. 19 to 21 (section 4, in force on 1 June 2026 under art. 27) repeal art. 4, 1° and art. 4bis of the Act of 6 April 1960 on the execution of construction works and art. 1bis of its royal decree of 30 May 1960. On 10 December 2026 these were read against the saved consolidated 1960 texts, which carry the three repeals with the same date: the remaining weekend and public-holiday ban is in lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd, the notice of a derogation in lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb and the Act's scope, which the repeals do not touch, in lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73.","For Flie: no new behaviour; night-work hours for manual workers under PC 124 stay 20:00-06:00 per the consolidated proposition; for white-collar staff of a company that also carries on a listed activity, see the limitation on the auxiliary joint committee above. A company under the electricians' subcommittee that also sells retail or wholesale should check with its adviser which night window applies.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e16","e19","e17"],"note":"Art. 27 puts sections 1, 2 and 4 in force on 1 June 2026 and art. 25 does the same for the notice cap in section 5. Art. 6 (unemployment rules) already has effect from 1 March 2026; the later date is used for the whole record. The notice cap covers only contracts whose performance starts from 1 June 2026. The date of 11 June 2026 in the Justel header does not apply to these sections."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387, lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2019-09-30-travel p-fc1636ff40310e1a9f2150de (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé
van deze cao, wordt neergelegd op de griffie van au greffe de l'administration des relations
de administratie van de collectieve collectives de travail du Service Public Fédéral
arbeidsbetrekkingen van de Federale Emploi, Travail et Concertation sociale.
Overheidsdienst Werkgelegenheid, Arbeid en
SociaalOverleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, transport (train, autobus, véhicule personnel, etc.)
autobus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden calculée séparément pour le trajet pour lequel
voor het traject dat de arbeider per trein aflegt l'ouvrier utilise le train (barème A) et pour le trajet
(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
```

### pc124-cao-2019-09-30-travel p-4819a2ab68bd4209906f1bc3 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale
afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,
bedraagt, is de mobiliteitsvergoeding verschuldigd l'indemnité de mobilité est due pour tous les
voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus.
```

### pc124-cao-2019-09-30-travel p-43f9ce0dcb244d3b48eab490 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 2. Voor de arbeiders die zich met de trein § 2. Pour les ouvriers qui se déplacent en train, le
verplaatsen is het dagbedrag van de montant journalier de l'indemnité de mobilité est
mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de
vermenigvuldigd met het aantal kilometers vermeld kilomètres mentionné sur la carte-train ou sur le
op de treinkaart of op de website van de NMBS. site web de la SNCB.
```

### pc124-cao-2019-09-30-travel p-64e5cffe60d8112a01a355a9 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met § 3. Pour les ouvriers qui utilisent un autre moyen
een ander vervoermiddel dan de trein verplaatsen de transport que le train, le montant de base de
is het basisbedrag van de mobiliteitsvergoeding l'indemnité de mobilité varie en fonction de la
vastgesteld in functie van de werkelijke totale distance totale réellement parcourue par jour,
afstand die per dag wordt afgelegd, conformément au tableau ci-après. Le montant
overeenkomstig de hieronder vermelde tabel. Het journalier de l'indemnité de mobilité est obtenu en
per dag verschuldigde bedrag van de multipliant le montant de base par le nombre total
mobiliteitsvergoeding wordt bekomen door het de kilomètres réellement parcourus.
basis bed rag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0619 o à 59 km € 0,0619
60 tot 77 km € 0,0676 60à 77 km € 0,0676
78 tot 103 km € 0,0700 78à103km € 0,0700
104 tot 129 km € 0,0724 104 à 129 km € 0,0724
130 tot 155 km € 0,0773 130 à 155 km € 0,0773
156 tot 207 km € 0,0818 156 à 207 km € 0,0818
208 tot 259 km € 0,0844 208 à 259 km € 0,0844
```

### pc124-cao-2019-09-30-travel p-614438400750d4ea88618e54 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
260 km en meer € 0,0868 260 km et plus € 0,0868
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 3
```

### pc124-cao-2019-09-30-travel p-264f6e03578ba20b36661db6 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 4. In afwijking op paragraaf 3 zijn de § 4. Par dérogation au paragraphe 3, les montants
basisbedragen van de mobiliteitsvergoeding voor de base de l'indemnité de mobilité pour les
de arbeiders die op vraag van de werkgever met l'ouvriers qui, à la demande de l'employeur, se
een bedrijfsvoertuig zich alleen verplaatsen naar rendent seul au chantier avec un véhicule de
de werf en voor wie geen collectief vervoer l'entreprise et pour lesquels un transport collectif
mogelijk is, als volgt vastgesteld: n'est pas possible, sont fixés comme suit:
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0650 o à 59 km € 0,0650
60 tot 77 km € 0,0710 60 à 77 km €0,0710
78 tot 103 km € 0,0735 78 à 103 km € 0,0735
104 tot 129 km € 0,0760 104 à 129 km € 0,0760
130 tot 155 km € 0,0812 130 à 155 km € 0,0812
156 tot 207 km € 0,0859 156 à 207 km € 0,0859
208 tot 259 km € 0,0886 208 à 259 km € 0,0886
260 km en meer € 0,0911 260 km et plus € 0,0911
```

### pc124-cao-2019-09-30-travel p-4a910bceff0f4254eb4fbd28 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel
niet voldoet aan de voorwaarden bepaald in et qui ne répond pas aux conditions fixées au
paragraaf 4, ontvangt de mobiliteitsvergoeding paragraphe 4, reçoit l'indemnité "passager",
passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 4
```

### pc124-cao-2019-09-30-travel p-50b5ec290cac86673e76c17a (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. De fietsvergoeding bedraagt de cette CCT. L'indemnité de déplacement à
€ 0,24 per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,24 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-8dbfdef2d688257b87aea9eb (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Artikel 7. De patronale tussenkomst wordt, voor Article 7. L'intervention patronale est scindée pour
wat betreft zijn berekeningswijze, in twee delen sa comptabilisation en deux parties. La première
gesplitst. Het eerste deel betreft de normale concerne le déplacement normal courant entre le
verplaatsing tussen de woonplaats en de sociale domicile et le siège social ou l'endroit de prise en
zetel of de opstapplaats. Het tweede deel betreft charge. La deuxième concerne le déplacement
de ex-sedentaire verplaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2019-09-30-travel p-ad7d129ea825d1542ad3d7ff (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,
arbeider die personeel naar en van de werkplaats l'ouvrier qui conduit du personnel jusqu'au et du
vervoert, buiten de werkuren met een voertuig ter lieu de travail, en dehors des heures de travail,
beschikking gesteld door de werkgever, gelet op de avec un véhicule mis à disposition par l'employeur,
afstanden die moeten worden afgelegd en de a droit, eu égard aux distances à parcourir et aux
bijzondere onkosten eigen aan de werkgever, recht frais particuliers exposés pour compte de
ten titel van forfaitaire compensatie op een l'employeur, à une indemnité corrigée de mobilité à
gecorrigeerde mobiliteitsvergoeding. Deze is gelijk titre de compensation forfaitaire. Celle-ci est égale
aan € 0,1579 per werkelijk afgelegde kilometer à € 0,1579 par kilomètre réellement parcouru dès
vanaf de eerste kilometer. Bestaande le premier kilomètre. Les défraiements de frais
onkostenvergoedingen die minstens gelijkwaardig existants, au moins équivalents, restent
zijn blijven van kracht. d'application.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours
twee chauffeurs. dépasse 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling conduit du personnel jusqu'au lieu de travail et/ou
vervoert en/of terug met een voertuig van de retour avec un véhicule de l'employeur reçoit
werkgever, ontvangt de mobiliteitsvergoeding l'indemnité de mobilité "chauffeur" pour le trajet
chauffeur voor de volledige rit, dus ook voor het complet, donc également pour le trajet qu'il
traject dat hij alleen rijdt. parcourt seul.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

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
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8aa3cbef3ac35284d294b7b9 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling, dienen te gebeuren op eigen kracht, uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d14b29893114de825791bf1c (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 12 — Duur van de overeenkomst — Article 12 — Durée de la convention —
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-20e05e9cb495fc4d3db1dc71 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2027 en wordt gesloten entre en vigueur le 1er janvier 2027 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023 en Construction s'applique depuis le 1er janvier 2023
de globale patronale bijdrage pas met ingang van et la cotisation patronale globale ne sera
1 januari 2030 zal worden opgetrokken van augmentée qu'à compter du 1er janvier 2030, de
2,23% naar 3,264% van het referteloon. 2,23 % à 3,264% du salaire de référence.
Deze collectieve arbeidsovereenkomst vervangt La présente convention collective de travail
de collectieve arbeidsovereenkomst van 13 remplace la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension
pensioenstelsel voor de bedienden complémentaire sectoriel pour les Employés
ondernemingsactiviteit bouw (registratienummer Activité d'entreprise Construction (numéro
192922/CO/200) die de collectieve d'enregistrement 192922/CO/200), laquelle a
arbeidsovereenkomst van 8 december 2022 tot remplacé la convention collective de travail du
invoering van een sectoraal aanvullend 8 décembre 2022 instaurant un régime de
pensioenstelsel voor de bedienden pension complémentaire sectoriel pour les
ondernemingsactiviteit bouw (registratienummer Employés Activité d'entreprise Construction
177842/CO/200), zoals gewijzigd door de (numéro d'enregistrement 177842/CO/200) telle
collectieve arbeidsovereenkomst van 14 que modifiée par la convention collective de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cba0f2e6063c52bce540eb86 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
september 2023 (registratienummer travail du 14 septembre 2023 (numéro
182603/CO/200), heeft vervangen. d'enregistrement 182603/CO/200).
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-8f3919dd0a8e22e4fa039d3a (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
met DmfA bezoldigingscode 15, zoals dit du 1er janvier 2026, le code de rémunération
uitdrukkelijk blijkt uit de betrokken kwartaalstaat DmfA 15, tel qu'il ressort explicitement du compte
voor de RSZ/DmfA-aangifte, maal 1,0368. trimestriel correspondant de la déclaration
ONSS/DmfA, multiplié par 1,0368.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-ab0b838a214a797928c31556 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 Met ingang van 1 januari 2026 wordt de § 2 À compter du 1er janvier 2026, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar sera portée à 2,23 % du salaire de référence.
2,23 % van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld Cette cotisation patronale globale est répartie
(i) de patronale bijdrage voor de (i) une cotisation patronale en vue du
financiering van de pensioentoezegging financement de l'engagement de
ter dekking van de pensioenbijdrage, de pension pour couvrir la cotisation
bijdrage voor de aanleg van een buffer pension, la cotisation pour la
binnen het Afzonderlijk Vermogen création d'un buffer au sein du
Pensioen Bedienden Patrimoine distinct Pension
Ondernemingsactiviteit Bouw van Employés Activité d'entreprise
Pensio B OFP en de bijzondere RSZ- Construction de Pensio B OFP et la
bijdrage van 8,86%,is gelijk aan 2,105% cotisation spéciale de l'ONSS de
van het referteloon; 8,86 %, qui correspond à 2,105 % du
(ii) de patronale bijdrage voor de salaire de référence.
financiering van de (ii) une cotisation patronale en vue du
solidariteitstoezegging ter dekking van financement de l'engagement de
de solidariteitsbijdrage is gelijk aan solidarité pour couvrir la contribution
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-47bbd3a7c17c287176b6a4df (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
0,085% van het referteloon; de solidarité égale à 0,085 % du
(iii) de bijdrage ter dekking van de salaire de référence ;
beheerskosten, gelijk aan 0,04% van het (iii) la cotisation visant à couvrir les frais
referteloon. de gestion qui équivaut à 0,04 % du
salaire de référence.
De vermenigvuldiging met de factor 1,0368 La multiplication par le facteur 1,0368 sera
krijgt uitvoering door de bovenstaande mise en œuvre en augmentant les
percentages overeenkomstig te verhogen. pourcentages susmentionnés en
conséquence.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-1f8a014c2760647168a0b9fe (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 Met ingang van 1 januari 2030 wordt de §3 A compter du 1er janvier 2030, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque Affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar est portée à 3,264% du salaire de référence.
3,264% van het referteloon.
Cette cotisation patronale globale est composée
Deze globale patronale bijdrage wordt opgedeeld de :
(i) de patronale bijdrage voor de (i) la contribution patronale destinée
financiering van de pensioentoezegging au financement de l'engagement
ter dekking van de pensioenbijdrage, de de pension, couvrant la cotisation
bijdrage voor de aanleg van een buffer de pension, la cotisation pour la
binnen het Afzonderlijk Vermogen constitution d'un buffer au sein du
Pensioen Bedienden Ondernemings­ Patrimoine Distinct Pension
activiteit Bouw van Pensio B OFP en de Employés Activité d'entreprise
bijzondere RSZ-bijdrage van 8,86%, Construction de Pensio B OFP,
gelijk aan 3,099% van het referteloon; ainsi que la cotisation spéciale
(ii) de patronale bijdrage voor de ONSS de 8,86 %, égale à 3,099%
financiering van de du salaire de référence ;
solidariteitstoezegging ter dekking van (ii) la cotisation patronale destinée au
de solidariteitsbijdrage, gelijk aan financement de l'engagement de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a24bb84b648cc0942eee5680 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
0,125% van het referteloon; solidarité, couvrant la cotisation |
(iii) de bijdrage ter dekking van de de solidarité, égale à 0,125% du
beheerskosten, gelijk aan 0,040% van salaire de référence ;
het referteloon. (iii) la cotisation couvrant les frais de
gestion, égale à 0,040% du
De vermenigvuldiging met de factor 1,0368 salaire de référence.
krijgt uitvoering door de bovenstaande
percentages overeenkomstig te verhogen. La multiplication par le facteur de
1,0368 intervient en augmentant
les pourcentages susmentionnés
en conséquence.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-3647d7327c7525892c4163f3 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 11 — Financiering, bijdragen en Article 11 — Financement, contributions et
inningsmodaliteiten modalités de perception
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-063297d32076a83f64240b35 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Met ingang van 1 januari 2023 tot 1 januari § 1 Du 1er janvier 2023 au 1er janvier 2026, la
2026 gebeurde de financiering van het SAP PCS Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw via een était financée au moyen d'une cotisation
globale patronale bijdrage die voor elke actieve patronale globale égale, pour chaque affilié actif
aangeslotene bij het SAP Bedienden à la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw gelijk is aan 1,28 % Construction, à 1,28 % du salaire de référence
van het referteloon (ter dekking van de (visant à couvrir la cotisation pension, la
pensioenbijdrage, de bijdrage voor de aanleg van cotisation pour la création d'un buffer au sein du
een buffer binnen het Afzonderlijk Vermogen Patrimoine distinct Pension Employés Activité
Pensioen Bedienden Ondernemingsactiviteit d'entreprise Construction de Pensio B OFP pour
Bouw van Pensio B OFP om toekomstige éviter les déficits de financement futurs, et la
financieringstekorten te vermijden en de cotisation spéciale de l'ONSS de 8,86 %), auquel
bijzondere RSZ-bijdrage van 8,86%), s'ajoute 0,02 % du salaire de référence afin de
vermeerderd met 0,02% van het referteloon ter couvrir les frais de gestion.
dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de sociale Le salaire de référence correspond au salaire
zekerheidsbijdragen onderworpen brutoloon brut soumis aux cotisations de sécurité sociale
aangegeven met DmfA bezoldigingscodes 1, 3 déclaré sous les codes de rémunération DmfA 1,
en 4, alsook vanaf 1 januari 2024 met DmfA 3 et 4, ainsi que, à compter du 1er janvier 2024,
bezoldigingscode 14, en vanaf 1 januari 2026 du code de rémunération DmfA 14, et à compter
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-edca98aa201a71aacd95fb29 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§4 De globale patronale bijdrage zal door de
Rijksdienst voor Sociale Zekerheid (RSZ),
overeenkomstig artikel 7 van de wet van 7januari § 4 La cotisation patronale globale sera perçue
1958 betreffende de Fondsen voor par l'Office national de la sécurité sociale (ONSS)
bestaanszekerheid, worden geïnd bij alle conformément à l'article 7 de la loi du
Werkgevers die onder het toepassingsgebied 7 janvier 1958 concernant les Fonds de Sécurité
vallen van het SAP Bedienden d'Existence, auprès de tous les Employeurs
Ondernemingsactiviteit Bouw. Hiertoe wordt door couverts par le champ d'application de la PCS
de Inrichter een beheersovereenkomst gesloten Employés Activité d'entreprise Construction. Une
met de Rijksdienst voor Sociale Zekerheid. convention de gestion est conclue entre
l'Organisateur et l'Office national de la sécurité
Voor de inning van de voormelde patronale sociale à cette fin.
bijdrage wordt gebruik gemaakt van de
gedifferentieerde RSZ-inningstechniek waarbij Pour la perception de la contribution patronale
de bijdrage voor het SAP Bedienden susmentionnée, la technique de perception
Ondernemingsactiviteit Bouw wordt différenciée de l'ONSS est appliquée, qui
afgescheiden van de andere trimestriële distingue la contribution pour la PCS Employés
bijdragen bestemd voor het fonds voor Activité d'entreprise Construction des autres
bestaanszekerheid Sociaal Fonds PC 200. contributions trimestrielles destinées au fonds de
sécurité d'existence Fonds social CP 200.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-294b97c21be2e9dfba9738c7 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 2 — Toepassingsgebied Article 2 — Champ d'application
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-56c6a4dc6f2e490119210b0b (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Deze collectieve arbeidsovereenkomst is van § 1 La présente convention collective de travail
toepassing op de Werkgevers die vallen onder de s'applique aux Employeurs relevant de la
bevoegdheid van PC 200 en de PC 200 compétence de la CP 200 et aux Employés
Bedienden die deze Werkgevers tewerkstellen, CP 200 occupés par ces Employeurs, à condition
op voorwaarde dat: que :
— de betrokken Werkgever voor alle — l'Employeur concerné, pour l'ensemble
arbeiders of een deel van de arbeiders ou une partie des ouvriers qu'il occupe,
die hij tewerkstelt valt onder de relève de la compétence de la CP 124 ;
bevoegdheid van PC 124; — les Employés CP 200 soient entièrement
— de PC 200 Bedienden volledig of deels ou partiellement occupés au sein de
tewerkgesteld zijn in de l'Activité d'entreprise Construction ; et
Ondernemingsactiviteit Bouw; en — les Employés CP 200 soient occupés par
— de PC 200 Bedienden door de betrokken l'Employeur concerné au sein d'une
Werkgever tewerkgesteld worden in een Unité technique d'exploitation dans
Technische Bedrijfseenheid waarin deze laquelle cet Employeur occupe
Werkgever ook arbeiders tewerkstelt également des ouvriers relevant de la
waarvoor hij valt onder de bevoegdheid compétence de la CP 124.
van PC 124.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cec5043b1dace2500185e9de (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De vaststelling of, en welk deel van, de PC § 2 La constatation que les Employés CP 200
200 Bedienden moeten beschouwd worden als doivent être considérés comme des Employés
Bedienden Ondernemingsactiviteit Bouw gebeurt Activité d'entreprise Construction ainsi que la
op basis van de regels bepaald in artikel 2 § 3 en détermination de la proportion d'entre eux
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-77d789586b49dca879abe93e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 10 — Uitsluiting uit het Article 10 — Exclusion du champ d'application
toepassingsgebied van het SAP Bedienden de la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw ('buiten Construction (« hors champ d'application ») -
toepassing') — geen mogelijkheid tot opting- pas de possibilité d'opting-out
out
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-212644ae86c257db1a758f26 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 De Werkgevers, die voor al hun Bedienden § 1 Les Employeurs qui, au 1er janvier 2023 au
Ondernemingsactiviteit Bouw uiterlijk op 1 januari plus tard, prévoient déjà pour leurs Employés
2023 in de betrokken Technische Bedrijfseenheid Activité d'entreprise Construction de l'Unité
reeds voorzien in een of meerdere aanvullende technique d'exploitation concernée un ou
pensioenstelsels op ondernemingsniveau die plusieurs régimes de pension complémentaire au
minstens gelijkwaardig zijn aan het SAP niveau de l'entreprise au moins équivalent à la
Bedienden Ondernemingsactiviteit Bouw, PCS Employés Activité d'entreprise
worden uitgesloten uit het toepassingsgebied van Construction, sont exclus du champ d'application
het SAP Bedienden Ondernemingsactiviteit de la PCS Employés Activité d'entreprise
Bouw, overeenkomstig de regels zoals Construction conformément aux règles énoncées
vastgelegd in Bijlage 2 bij deze collectieve à l'Annexe 2 de la présente convention collective
arbeidsovereenkomst. de travail.
Daarnaast kunnen Werkgevers, die op of na 1 En outre, les Employeurs, qui sont établis le
januari 2023 worden opgericht of pas vanaf of na 1er janvier 2023 ou après cette date, ou qui,
1 januari 2023 ten gevolge van gewijzigde seulement à partir du 1er janvier 2023 ou après
omstandigheden (zoals o.m. een fusie, een cette date, en raison d'un changement de
splitsing, een overname of een andere transactie, circonstances (par ex. une fusion, une scission,
een wijziging van paritair comité, een wijziging une acquisition ou autre opération, un
van activiteiten, ...) hetzij (i) voor het eerst changement de commission paritaire, un
ressorteren onder PC 200 voor hun Bedienden changement d'activité, etc.), soit (i) relèvent pour
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d39e9c653779cc2fff0a7bfd (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Ondernemingsactiviteit Bouw, hetzij (ii) voor het la première fois de la CP 200 pour leurs
eerst Bedienden Ondernemingsactiviteit Bouw Employés Activité d'entreprise Construction, soit
tewerkstellen, hetzij (iii) voor het eerst (ii) occupent pour la première fois des Employés
ressorteren onder PC 124 voor een deel van hun Activité d'entreprise Construction, ou (iii) relèvent
arbeiders, ook worden uitgesloten uit het pour la première fois de la CP 124 pour une partie
toepassingsgebied van het SAP Bedienden de leurs ouvriers, peuvent également être exclus
Ondernemingsactiviteit Bouw, op voorwaarde dat du champ d'application de la PCS Employés
zij aantonen dat zij op dat moment voor al hun Activité d'entreprise Construction, à condition
Bedienden Ondernemingsactiviteit Bouw in de qu'ils prouvent qu'ils prévoient, à ce moment-là,
betrokken Technische Bedrijfseenheid voorzien à tous leurs Employés Activité d'entreprise
in een of meerdere aanvullende pensioenstelsels Construction de l'Unité technique d'exploitation
op ondernemingsniveau die minstens concernée un ou plusieurs régimes de pension
gelijkwaardig zijn aan het SAP Bedienden complémentaire au niveau de l'entreprise au
Ondernemingsactiviteit Bouw. moins équivalents à la PCS Employés Activité
d'entreprise Construction.
De voorwaarden en modaliteiten om uitgesloten Les conditions et modalités permettant de sortir
te worden en te blijven uit het toepassingsgebied et de rester en dehors du champ d'application de
van het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw ('buiten toepassing') worden verder Construction (« hors champ d'application ») sont
vastgelegd in Bijlage 2 bij deze collectieve décrites plus en détail à l'Annexe 2 de la présente
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-047a6285a04879ef815737bd (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
arbeidsovereenkomst, die integraal deel uitmaakt convention collective de travail, qui fait partie
van deze collectieve arbeidsovereenkomst. intégrante de la présente convention collective de
travail.
Deze Werkgevers en de Bedienden En conséquence, ces Employeurs et les
Ondernemingsactiviteit Bouw die zij Employés Activité d'entreprise Construction qu'ils
tewerkstellen in de betrokken Technische occupent dans l'Unité technique d'exploitation
Bedrijfseenheid nemen bijgevolg niet deel aan concernée ne participeront pas à la PCS
het SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction,
Bouw, in zoverre en voor zolang de dans la mesure où et pour autant que les régimes
ondernemingspensioenstelsels van de betrokken de pension d'entreprise des Employeurs
Werkgevers te allen tijde gelijkwaardig zijn aan concernés soient à tout moment équivalents à la
het SAP Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise Construction
Bouw en de betrokken Werkgevers (blijven) et que les Employeurs concernés
voldoen aan de voorwaarden van 'buiten remplissent/continuent à remplir les conditions
toepassing', zoals vastgelegd in Bijlage 2 bij deze relatives au « hors champ d'application », telles
collectieve arbeidsovereenkomst. que définies à l'Annexe 2 de la présente
convention collective de travail.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e53c27ad57d4a82fd7794064 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De Werkgevers die op basis van artikel 10,§1 §2 Les Employeurs qui, sur la base de
worden vrijgesteld van deelname aan het SAP l'article 10, § 1er, sont exemptés de participer à la
Bedienden Ondernemingsactiviteit Bouw, PCS Employés Activité d'entreprise
kunnen nadien op eender welk moment beslissen Construction, peuvent décider à tout moment de
om voor de toekomst voor hun Bedienden rejoindre la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw in de betrokken Construction pour leurs Employés Activité
Technische Bedrijfseenheid toch deel te nemen d'entreprise Construction de l'Unité technique
aan het SAP Bedienden Ondernemingsactiviteit d'exploitation concernée.
Bouw.
Zij dienen in dat geval hun wens tot deelname Dans ce cas, ils doivent informer l'Organisateur
aan het SAP Bedienden Ondernemingsactiviteit de leur souhait de participer à la PCS Employés
Bouw te melden aan de Inrichter, volgens de Activité d'entreprise Construction, selon les
modaliteiten die worden vastgelegd in Bijlage 2 modalités prévues à l'Annexe 2 de la présente
bij deze collectieve arbeidsovereenkomst. De convention collective de travail. La participation à
deelname aan het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw zal ingaan vanaf Construction prendra effet à partir du premier
het eerstvolgend kwartaal na de bevestiging van trimestre suivant la confirmation de la
deelname door de Inrichter aan de betrokken participation par l'Organisateur à l'Employeur
Werkgever. concerné.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-555d7bad06ba0b993abbab95 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Elke Werkgever, die overeenkomstig artikel 2 §1 Tout Employeur qui, conformément à
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b23f22a64757d705221c3f0e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1 van deze Bijlage, gebruik wil blijven maken l'article 2, § 1er, de la présente Annexe, souhaite
van de mogelijkheid om vanaf 1 januari 2026 continuer à faire usage de la possibilité de rester
verder buiten het toepassingsgebied van het en dehors du champ d'application de la PCS
SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction
Bouw te vallen, moest ten laatste op 15 à compter du 1er janvier 2026 devait envoyer la
september 2025 per aangetekend schrijven de déclaration de l'Employeur et l'attestation
verklaring van de Werkgever en het actuarieel actuarielle - établies selon les modèles joints à la
attest — opgesteld volgens de modellen présente Annexe - par courrier recommandé à
bijgevoegd aan deze Bijlage - opsturen naar de l'Organisateur (Fonds de Sécurité d'Existence
Inrichter (Fonds voor Bestaanszekerheid voor de pour les Pensions complémentaires de la
Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep construction - fbzp-fsep Constructiv, rue Royale
Constructiv, Koningsstraat 132, bus 3, 1000 132, bte 3, 1000 Bruxelles), au plus tard le 15
Brussel). De datum op de poststempel geldt als septembre 2025. La date du cachet de la poste
bewijs van verzending. tient lieu de preuve d'envoi.
Dit verzoek tot uitsluiting was eenmalig en Cette demande d'exclusion était unique et les
verklaringen en attesten die na 15 september déclarations et les attestations soumises après le
2025 werden ingediend zullen niet meer in 15 septembre 2025 ne seront pas prises en
aanmerking worden genomen. considération.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et des attestations
eventuele stavingstukken en na eventueel et des éventuelles pièces justificatives, et après
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b2f3aba0e4c280fbb706c47a (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
onderzoek beslist de Inrichter over het buiten enquête éventuelle, l'Organisateur décide du
toepassingsgebied gedekt door deze « hors champ d'application » couvert par ces
documenten en zal de Inrichter dit officieel aan de documents et confirme officiellement sa décision
betrokken Werkgever bevestigen binnen de 2 auprès de l'Employeur concerné dans les deux
maanden na ontvangst van de verklaring van de mois suivant la réception de la déclaration de
Werkgever en het actuarieel attest. l'Employeur et de l'attestation actuarielle.
De Werkgevers die naar aanleiding van de Les Employeurs qui, à la suite de l'introduction de
invoering van het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw per 1 januari 2023, Construction au 1er janvier 2023 ou par la suite,
of nadien, officieel uitgesloten werden uit het ont été officiellement exclus du champ
toepassingsgebied van het SAP Bedienden d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw, maar uiterlijk op d'entreprise Construction, mais qui n'ont pas
15 september 2025 geen (geldig) verzoek tot introduit de demande de prolongation de
verdere uitsluiting (met verklaring van de l'exclusion (valable) (accompagnée d'une
Werkgever en actuarieel attest) hebben déclaration de l'employeur et d'une attestation
ingediend bij de Inrichter, zijn vanaf 1 januari actuarielle) auprès de l'Organisateur au 15
2026 niet langer uitgesloten uit het septembre 2025 au plus tard, ne seront plus
toepassingsgebied van het SAP Bedienden exclus du champ d'application de la PCS
Ondernemingsactiviteit Bouw. Employés Activité d'entreprise Construction à
compter du 1er janvier 2026. À compter du
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-db508fe915b8d15a1d889412 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
De betrokken Werkgevers vallen vanaf 1 januari 1erjanvier 2026, les Employeurs concernés
2026 onder het toepassingsgebied van het SAP tomberont alors sous le champ d'application de la
Bedienden Ondernemingsactiviteit Bouw en hun PCS Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw zullen et leurs Employés Activité d'entreprise
aangesloten worden aan het SAP Bedienden Construction seront affiliés à la PCS Employés
Ondernemingsactiviteit Bouw vanaf het eerste Activité d'entreprise Construction à partir du
kwartaal van 2026. premier trimestre de 2026. Ces Employeurs
Deze Werkgevers blijven er wel toe gehouden restent tenus de constituer une pension
om tot en met 2025 te zorgen voor verdere complémentaire jusqu'en 2025 inclus pour les
aanvullende pensioenopbouw voor de betrokken Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw in het concernés par le plan d'entreprise (PE) existant.
bestaande (BT) ondernemingsstelsel.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-358107861f2df3b01858c6e7 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 Elke Werkgever, die overeenkomstig artikel 2 § 2 Chaque Employeur qui, conformément à
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c65b2a08fd4d86685d7a3de6 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 4. Procedure om vrijgesteld te worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing")
```

### pc200-pension-binding-royal-decree-2025-08-29 p-53df2c7a5c3642992b1c948f (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Elke Werkgever, die overeenkomstig artikel 2, § 1 van deze Bijlage, gebruik wil blijven maken van de mogelijkheid om vanaf 1 januari 2026 verder buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd aan deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel). De datum op de poststempel geldt als bewijs van verzending.
Dit verzoek tot uitsluiting is eenmalig en verklaringen en attesten die na 15 september 2025 werden ingediend zullen niet meer in aanmerking worden genomen.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over het "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na ontvangst van de verklaring van de Werkgever en het actuarieel attest.
De Werkgevers die naar aanleiding van de invoering van het SAP Bedienden Ondernemingsactiviteit Bouw per 1 januari 2023, of nadien, officieel uitgesloten werden uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw. De betrokken Werkgevers vallen vanaf 1 januari 2026 onder het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw en hun Bedienden Ondernemingsactiviteit Bouw zullen aangesloten worden aan het SAP Bedienden Ondernemingsactiviteit Bouw vanaf het eerste kwartaal van 2026. Deze Werkgevers blijven er wel toe gehouden om tot en met 2025 te zorgen voor verdere aanvullende pensioenopbouw voor de betrokken Bedienden Ondernemingsactiviteit Bouw in het bestaande (BT) ondernemingsstelsel.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-35a283af671aea619a1675b6 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4, lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De Werkgever, die nadien overeenkomstig artikel 2, § 2 van deze Bijlage toepassing wil maken van de mogelijkheid om buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200 voor zijn Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders, per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd bij deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel).
De betrokken Werkgever moet in dit aangetekend schrijven ook toelichten en aantonen dat hij aan de voorwaarden voldoet die zijn opgenomen in artikel 2, § 2 van deze Bijlage (zoals onder meer naargelang van toepassing de details omtrent de oprichting, de betrokken juridische wijziging of gewijzigde omstandigheden,...) en de nodige stavingstukken toevoegen (zoals onder andere een kopie van de publicatie van de oprichting of de juridische wijziging in de bijlagen van het Belgisch Staatsblad).
Teneinde onmiddellijk na de oprichting of de juridische wijziging, hetzij na de eerste tewerkstelling van Bedienden Ondernemingsactiviteit Bouw die vallen onder het toepassingsgebied van CAO SAP Bedienden Ondernemingsactiviteit Bouw, vrijgesteld te kunnen worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging, hetzij 6 maanden na de datum waarop de Werkgever voor het eerst (i) voor het eerst ressorteert onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders. De datum op de poststempel geldt als bewijs van verzending.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over de ingangsdatum van "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na de ontvangst van de verklaring van de Werkgever en het actuarieel attest.
Indien de RSZ, overeenkomstig artikel 11, § 3 van de CAO SAP Bedienden Ondernemingsactiviteit Bouw in de tussentijd reeds de patronale bijdragen ter financiering van het CAO SAP Bedienden Ondernemingsactiviteit Bouw zou geïnd hebben bij deze Werkgever (die vervolgens op basis van dit artikel vrijgesteld is van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw), dan zal de Inrichter de RSZ op de hoogte brengen dat de betrokken Werkgever is vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw en zal dit rechtgezet worden via een annulatie in de DmfA op basis van de informatie die door de Inrichter aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e889901ee4ad9db77bd74f92 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1 van deze Bijlage, gebruik wil blijven maken l'article 2 § 1 de la présente Annexe, souhaite
van de mogelijkheid om vanaf 1 januari 2030 continuer à faire usage de la possibilité de rester
verder buiten het toepassingsgebied van het en-dehors du champ d'application de la PCS
SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction
Bouw te vallen, moet ten laatste op 14 à compter du 1er janvier 2030, doit envoyer, au
september 2029 per aangetekend schrijven de plus tard le 14 septembre 2029, par courrier
verklaring van de Werkgever en het actuarieel recommandé, la déclaration de l'Employeur, ainsi
attest — opgesteld volgens de modellen que l'attestation actuarielle — établies selon les
bijgevoegd aan deze Bijlage - opsturen naar de modèles annexés à la présente Annexe — à
Inrichter (Fonds voor Bestaanszekerheid voor de l'Organisateur (Fonds de sécurité d'existence
Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep pour les pensions complémentaires de la
Constructiv, Koningsstraat 132, bus 3, 1000 construction — fbzp-fsep Constructiv, Rue Royale
Brussel). De datum op de poststempel geldt als 132, boîte 3, 1000 Bruxelles). La date du cachet
bewijs van verzending. de la poste faisant foi de la date d'envoi.
Dit verzoek tot uitsluiting is eenmalig en Cette demande d'exclusion est unique et les
verklaringen en attesten die na 14 september déclarations et attestations introduites après le
2029 worden ingediend zullen niet meer in 14 septembre 2029 ne seront plus prises en
aanmerking worden genomen. considération.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et attestations, ainsi
eventuele stavingstukken en na eventueel que des éventuelles pièces justificatives et après
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a669585a5e9f571a842fd73e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
onderzoek beslist de Inrichter over het buiten un éventuel examen, l'Organisateur statue sur
toepassingsgebied gedekt door deze l'exclusion du champ d'application couverte par
documenten en zal de Inrichter dit officieel aan de ces documents et la confirmera officiellement à
betrokken Werkgever bevestigen binnen de 2 l'Employeur concerné dans les 2 mois suivant la
maanden na ontvangst van de verklaring van de réception de la déclaration de l'Employeur et de
Werkgever en het actuarieel attest. l'attestation actuarielle.
De Werkgevers die naar aanleiding van de Les Employeurs qui, à l'occasion de l'instauration
invoering van het SAP Bedienden de la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw per 1 januari 2023, Construction au 1er janvier 2023 ou
of nadien, officieel uitgesloten werden uit het postérieurement, ont été officiellement exclus du
toepassingsgebied van het SAP Bedienden champ d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw, maar uiterlijk op d'entreprise Construction mais qui n'ont introduit,
14 september 2029 geen (geldig) verzoek tot au plus tard le 14 septembre 2029, aucune
verdere uitsluiting (met verklaring van de demande (valable) de maintien de l'exclusion
Werkgever en actuarieel attest) hebben (accompagnée de la déclaration de l'Employeur
ingediend bij de Inrichter, zijn vanaf 1 januari et de l'attestation actuarielle) auprès de
2030 niet langer uitgesloten uit het l'Organisateur, ne seront plus exclus du champ
toepassingsgebied van het SAP Bedienden d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw. De betrokken d'entreprise Construction à compter du 1er janvier
Werkgevers vallen in dat geval vanaf 1 januari 2030. Les Employeurs concernés relèveront,
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-4b8adb3a81eb57f3d1810f29 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
2030 onder het toepassingsgebied van het SAP dans ce cas, du champ d'application de la PCS
Bedienden Ondernemingsactiviteit Bouw en hun Employés Activité d'entreprise Construction à
Bedienden Ondernemingsactiviteit Bouw zullen compter du 1er janvier 2030 et leurs Employés
aangesloten worden aan het SAP Bedienden Activité d'entreprise Construction seront affiliés à
Ondernemingsactiviteit Bouw vanaf het eerste la PCS Employés Activité d'entreprise
kwartaal van 2030. Construction à partir du premier trimestre 2030.
Deze Werkgevers blijven er wel toe gehouden Ces Employeurs restent toutefois tenus
om tot en met 2029 te zorgen voor verdere d'assurer, jusqu'à 2029 inclus, la poursuite de la
aanvullende pensioenopbouw voor de betrokken constitution de pension complémentaire pour les
Bedienden Ondernemingsactiviteit Bouw in het Employés Activité d'entreprise Construction
bestaande (BT) ondernemingsstelsel. concernés dans le régime d'entreprise existant
(HCA).
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-0bef9524b6c170a8af0c5ea1 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
aangetekend schrijven ook toelichten en concerné doit également expliquer et démontrer
aantonen dat hij aan de voorwaarden voldoet die qu'il remplit les conditions prévues à l'article 2,
zijn opgenomen in artikel 2 §2 van deze Bijlage § 2, de la présente Annexe (telles que, entre
(zoals o.m. naargelang van toepassing de details autres, selon le cas, les détails concernant la
omtrent de oprichting, de betrokken juridische constitution, la modification juridique ou le
wijziging of gewijzigde omstandigheden, ...) en changement de circonstances concernés, etc.) et
de nodige stavingstukken toevoegen (zoals o.a. joindre les pièces justificatives nécessaires
een kopie van de publicatie van de oprichting of (telles que, notamment, une copie de la
de juridische wijziging in de bijlagen van het publication de la constitution ou de la modification
Belgisch Staatsblad). juridique dans les Annexes du Moniteur belge).
Teneinde onmiddellijk na de oprichting of de Afin d'être immédiatement exempté de la
juridische wijziging, hetzij na de eerste participation à la PCS Employés Activité
tewerkstelling van Bedienden d'entreprise Construction soit après la
Ondernemingsactiviteit Bouw die vallen onder constitution ou la modification juridique, soit
het toepassingsgebied van CAO SAP Bedienden après la première occupation d'Employés Activité
Ondernemingsactiviteit Bouw, vrijgesteld te d'entreprise Construction qui relèvent de la PCS
kunnen worden van deelname aan het SAP Employés Activité d'entreprise Construction,
Bedienden Ondernemingsactiviteit Bouw, moet l'Organisateur doit avoir reçu tous les documents
de Inrichter al de bovenvermelde documenten susmentionnés (courrier recommandé avec la
(aangetekend schrijven met de verklaring van de déclaration de l'Employeur, attestation actuarielle
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-62ab2042dfe3d3da7bd415ef (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Werkgever, het actuarieel attest en de et pièces justificatives) au plus tard six mois
stavingstukken) hebben ontvangen tegen hetzij après la constitution ou la modification juridique,
uiterlijk 6 maanden na de oprichting of juridische ou six mois après la date à laquelle l'Employeur
wijziging, hetzij 6 maanden na de datum waarop relève pour la première fois (i) de la CP 200 pour
de Werkgever (i) voor het eerst ressorteert onder ses Employés Activité d'entreprise Construction,
PC 200 voor hun Bedienden ou (ii) emploie pour la première fois des
Ondernemingsactiviteit Bouw, of (ii) voor het Employés Activité d'entreprise Construction, ou
eerst Bedienden Ondernemingsactiviteit Bouw (iii) relève pour la première fois de la CP 124 pour
tewerkstelt, of (iii) voor het eerst ressorteert une partie de ses ouvriers. La date du cachet de
onder PC 124 voor een deel van zijn arbeiders. la poste tient lieu de preuve d'envoi.
De datum op de poststempel geldt als bewijs van
verzending.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et des attestations
eventuele stavingstukken en na eventueel et des éventuelles pièces justificatives, et après
onderzoek beslist de Inrichter over de enquête éventuelle, l'Organisateur décide de la
ingangsdatum van buiten toepassingsgebied date d'entrée en vigueur du « hors champ
gedekt door deze documenten en zal de Inrichter d'application » couvert par ces documents et
dit officieel aan de betrokken Werkgever confirme officiellement sa décision auprès de
bevestigen binnen de 2 maanden na de l'Employeur concerné dans les 2 mois suivant la
ontvangst van de verklaring van de Werkgever en réception de la déclaration de l'Employeur et de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cf5f51c4ce5d4262bd1f9d27 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
het actuarieel attest. l'attestation actuarielle.
Indien de RSZ, overeenkomstig artikel 11 §3 van Si, conformément à l'article 11, § 3, de la CCT
de CAO SAP Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise
Bouw in de tussentijd reeds de patronale Construction, l'ONSS a déjà perçu les cotisations
bijdragen ter financiering van het CAO SAP patronales de financement de la CCT PCS
Bedienden Ondernemingsactiviteit Bouw zou Employés Activité d'entreprise Construction
geïnd hebben bij deze Werkgever (die auprès de cet employeur (qui est alors exempté
vervolgens op basis van dit artikel vrijgesteld is de participation à la PCS Employés Activité
van deelname aan het SAP Bedienden d'entreprise Construction sur la base de cet
Ondernemingsactiviteit Bouw), dan zal de article), alors l'Organisateur informera l'ONSS
Inrichter de RSZ op de hoogte brengen dat de que l'Employeur concerné est exempté de
betrokken Werkgever is vrijgesteld van participer à la PCS Employés Activité
deelname aan het SAP Bedienden d'entreprise Construction et ce point sera rectifié
Ondernemingsactiviteit Bouw en zal dit par une annulation dans la DmfA sur la base des
rechtgezet worden via een annulatie in de DmfA informations fournies par l'Organisateur à
op basis van de informatie die door de Inrichter l'ONSS.
aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is Cette demande d'exclusion formulée par
eenmalig en verklaringen en attesten die na de l'Employeur est unique et les déclarations et les
voormelde periode van 6 maanden werden attestations soumises ultérieurement à la période
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a8c4bb1607adeaea6efb0285 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 6 — Einde vrijstelling van deelname aan Article 6 — Fin de l'exemption de participation
het SAP Bedienden Ondernemingsactiviteit à la PCS Employés Activité d'entreprise
Bouw Construction
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a38172373ca3ebed19c52cd7 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Wanneer het ondernemingspensioenstelsel § 1 Si le régime de pension d'entreprise n'est plus
niet meer minstens gelijkwaardig is aan het SAP au moins équivalent à la PCS Employés Activité
Bedienden Ondernemingsactiviteit Bouw in de d'entreprise Construction au sens de l'article 3 de
zin zoals bepaald in artikel 3 van deze Bijlage of la présente Annexe ou si l'Employeur ne
de Werkgever nalaat de gevraagde attesten en présente pas les attestations et déclarations
verklaringen over te maken binnen de bepaalde demandées dans le délai imparti, l'Employeur
termijn, valt de betrokken Werkgever vooralsnog concerné relèvera alors du champ d'application
onder het toepassingsgebied van het SAP de la PCS Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit Bouw en Construction et ses Employés Activité
zullen zijn Bedienden Ondernemingsactiviteit d'entreprise Construction seront affiliés à la PCS
Bouw aangesloten worden aan het SAP Employés Activité d'entreprise Construction à
Bedienden Ondernemingsactiviteit Bouw vanaf partir du premier trimestre suivant le trimestre au
het eerste kwartaal volgend op het kwartaal dat cours duquel l'Employeur concerné ne propose
de betrokken Werkgever niet meer beschikt over plus de régime de pension d'entreprise
een gelijkwaardig ondernemingspensioenstelsel équivalent ou n'a pas fourni les attestations et
of heeft nagelaten de nodige attesten en déclarations demandées à l'Organisateur.
verklaringen te bezorgen aan de Inrichter.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9337d89e3d93aa061183faf0 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De Werkgevers, die conform de voorwaarden §2 Les Employeurs qui, conformément aux
en modaliteiten van deze Bijlage buiten het conditions de la présente Annexe, ne relèvent
toepassingsgebied vallen van het SAP pas du champ d'application de la PCS Employés
Bedienden Ondernemingsactiviteit Bouw, Activité d'entreprise Construction, peuvent à tout
kunnen nadien op eender welk moment beslissen moment décider, pour l'avenir, de rejoindre la
om voor hun Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise Construction
Bouw voor de toekomst toch deel te nemen aan pour leurs Employés Activité d'entreprise
het SAP Bedienden Ondernemingsactiviteit Construction. Pour ce faire, ils doivent informer
Bouw. Zij dienen hiertoe hun wens tot deelname par écrit l'Organisateur de leur souhait de
aan het SAP Bedienden Ondernemingsactiviteit rejoindre la PCS Employés Activité d'entreprise
Bouw schriftelijk te melden aan de Inrichter. De Construction. L'Organisateur confirmera cette
Inrichter zal deze aanvraag schriftelijk bevestigen demande par écrit à l'Employeur demandeur. La
aan de aanvragende Werkgever. De deelname participation à la PCS Employés Activité
aan het SAP Bedienden Ondernemingsactiviteit d'entreprise Construction prendra effet à partir du
Bouw zal ingaan vanaf het eerstvolgend kwartaal premier trimestre suivant la confirmation de
volgend op de bevestiging van de Inrichter aan l'Organisateur à l'Employeur concerné.
de betrokken Werkgever.
indien op het moment van de overstap naar het Si, au moment de la transition vers la PCS
SAP Bedienden Ondernemingsactiviteit Bouw Employés Activité d'entreprise Construction,
sommige Bedienden Ondernemingsactiviteit certains Employés Activité d'entreprise
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-4a4a916576a43037bec0af48 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 De Werkgever, die na 1 januari 2023 §3 Un Employeur qui souhaite, après le 1er
overeenkomstig en in de gevallen bedoeld in janvier 2023, faire usage de la possibilité de sortir
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-250a0f1c8211629ea5f626e8 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 2 §2 van deze Bijlage toepassing wil du champ d'application de la PCS Employés
maken van de mogelijkheid om buiten het Activité d'entreprise Construction, conformément
toepassingsgebied van het SAP Bedienden et dans les cas visés à l'article 2, § 2, de la
Ondernemingsactiviteit Bouw te vallen, moet présente Annexe, doit envoyer la déclaration de
hetzij zo snel mogelijk na de oprichting of de l'Employeur ainsi que l'attestation actuarielle -
juridische wijziging, hetzij zo snel mogelijk na het établies selon les modèles joints à la présente
moment waarop de Werkgever (i) voor het eerst Annexe - par courrier recommandé à
ressorteert onder PC 200 voor zijn Bedienden l'Organisateur (Fonds de Sécurité d'Existence
Ondernemingsactiviteit Bouw, of (ii) voor het pour les Pensions complémentaires de la
eerst Bedienden Ondernemingsactiviteit Bouw construction - fbzp-fsep Constructiv, rue Royale
tewerkstelt, of (iii) voor het eerst ressorteert 132, bte 3, 1000 Bruxelles) dans les plus brefs
onder PC 124 voor een deel van zijn arbeiders, délais après sa constitution ou sa modification
per aangetekend schrijven de verklaring van de juridique, ou dès que possible après le moment
Werkgever en het actuarieel attest - opgesteld où l'Employeur (i) relève pour la première fois de
volgens de modellen bijgevoegd bij deze Bijlage la CP 200 pour ses Employés Activité
- opsturen naar de Inrichter (Fonds voor d'entreprise Construction ou (ii) emploie pour la
Bestaanszekerheid voor de Aanvullende première fois des Employés Activité d'entreprise
Pensioenen Bouwbedrijf - fbzp-fsep Constructiv, Construction, ou (iii) relève pour la première fois
Koningsstraat 132, bus 3, 1000 Brussel). de la CP 124 pour certains de ses ouvriers.
De betrokken Werkgever moet in dit Dans ce courrier recommandé, l'Employeur
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9c98af5a9ebec5a6a72b540e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
ingediend zullen niet meer in aanmerking worden de six mois susmentionnée ne seront pas prises
genomen. en considération.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-f58c76e1917d07297e74801d (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§4 De verklaring van de Werkgever en het § 4 La déclaration de l'Employeur et l'attestation
actuarieel attest zullen slechts geldig zijn indien actuarielle ne sont valables que si elles sont
deze zijn opgesteld volgens de modellen, zoals établies selon les modèles figurant dans la
opgenomen in deze Bijlage 2. Tevens moeten présente Annexe 2. Tous les documents doivent
alle documenten correct en volledig ingevuld, également être correctement et entièrement
gedateerd en ondertekend zijn door de complétés, datés et signés par l'Employeur ou
Werkgever respectievelijk de verantwoordelijke par la personne responsable de la fonction
voor de actuariële functie van de actuarielle de l'organisme de pension ou des
pensioeninstelling(en) die de organismes de pension qui exécute(nt) le(s)
ondernemingspensioenstelsels régime(s) de pension d'entreprise et être soumis
uitvoert/uitvoeren en tijdig worden ingediend. dans les délais.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b6dfea6f8e8cf791e4d7071b (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
betrekking hebben op de d'entreprise Construction ;
pensioentoezegging van het SAP
Bedienden Ondernemingsactiviteit
Bouw;
— Patrimoine distinct Solidarité
— Afzonderlijk Vermogen Solidariteit
Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit
Construction : le patrimoine distinct au
Bouw: het afzonderlijk vermogen in de
zin van de wet van 27 oktober 2006 sens de la loi du 27 octobre 2006 relative
betreffende het toezicht op de au contrôle des institutions de retraite
instellingen voor professionnelle (« LIRP »), créé au sein
bedrijfspensioenvoorziening ("WIBP"), de Pensio B OFP (institution de retraite
ingericht in Pensio B OFP (instelling voor professionnelle agréée le
bedrijfspensioenvoorziening, vergund op 18 décembre 2007, ayant pour numéro
18 december 2007, met d'identification attribué par la FSMA :
identificatienummer toegekend door de 50.584 et pour numéro d'entreprise :
FSMA: 50.584 en met ondernemings- 0888.025.595, dont le siège social est
nummer: 0888.025.595, met maat­ établi rue Royale 132, bte 3 à
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-eefaf5dffe36716782f5ac8f (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
schappelijke zetel te 1000 Brussel, 1000 Bruxelles), constitué des actifs et
Koningsstraat 132-bus 3), dat bestaat uit des obligations relatifs à l'engagement
de activa en de verplichtingen die de solidarité de la PCS Employés Activité
betrekking hebben op de
d'entreprise Construction ;
solidariteitstoezegging van het SAP
Bedienden Ondernemingsactiviteit
Bouw;
— Employés Activité d'entreprise
— Bedienden Ondernemingsactiviteit
Construction : les employés de la
Bouw: de PC 200 Bedienden, die
CP 200 occupés dans l'Activité
werkzaam zijn in de
d'entreprise Construction (à l'exception
Ondernemingsactiviteit Bouw (met
des étudiants, des apprentis et des
uitsluiting van de studenten, leerlingen
personnes occupés sous contrat flexi-
en personen tewerkgesteld met een flexi-
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-671068625ca0e5aecba7370e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
job) et se trouvant dans une situation
job overeenkomst) en zich in een
comparable à celle des ouvriers occupés
vergelijkbare situatie bevinden als de
dans l'Activité d'entreprise Construction
arbeiders die werkzaam zijn in de
(c'est-à-dire les ouvriers qui relèvent de
Ondernemingsactiviteit Bouw (d.i. de
la CP 124) avec lesquels ils « reflètent »
arbeiders die onder PC 124 ressorteren)
aux fins de la pension complémentaire
met wie zij voor doeleinden van het
au sens de l'article 14 de la LPC, et qui
aanvullend pensioen 'spiegelen' in de zin
sont affectés à cette sous-catégorie
van artikel 14 WAP, en die
spécifique conformément aux règles de
overeenkomstig de regels van deze
la présente convention collective de
collectieve arbeidsovereenkomst worden
```

### pc124-cao-2005-12-22-working-time p-1c9e5442543f368f5fad8425 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 28. De Raad van Bestuur van het Fonds Article 28. Le Conseil d'administration du Fonds
voor Bestaanszekerheid van de Werkiieden uit het de sécurité d'existence des ouvriers de la
Bouwbedrijf: construction:
• spreekt zich uit over de tekortkomingen die • se prononce sur les manquements constatés
door het Fonds, in toepassing van artikel 23, par le Fonds en application des dispositions de
werden vastgesteld; l'article 23;
• beslist over de opschorting of, in geval van • décide de l'interruption ou, en cas de fraude,
fraude, over de afschaffing van de betaling van de la suppression du paiement de l'avantage
het specifieke voordeel en de terugvordering spécifique et de la récupération des montants
van de reeds gestorte bedragen; déjà versés;
• licht de Voorzitter van het Paritair comité in • informe le Président de la Commission
over de vastgestelde tekortkomingen en de paritaire des manquements constatés et des
toegepaste sancties. sanctions appliquées.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 5 - 1 0 uren per dag Chapitre 5 - 1 0 heures par jour
Afdeling 1. Principes Section 1. Principe
```

### pc124-cao-2005-12-22-working-time p-2e56c354bf1d27a5207b4c4c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 29. Door de toepassing van de sectorale Article 29. L'application du régime sectoriel des 10
regeling van de 10 uren per dag mag de werkgever heures par jour permet à l'employeur d'adapter la
de bij artikel 8 bedoelde wekelijkse arbeidsduur durée hebdomadaire visée à l'article 8 aux besoins
aanpassen aan de behoeften van de productie de la production, en augmentant ou en diminuant
door deze wekelijkse duur met maximum 10 uur te cette durée hebdomadaire à concurrence d'un
verhogen of te verminderen. nombre maximum de 10 heures.
Afdelina 2. De biikomende uren Section 2. Les heures complémentaires
Artike! 30. § 1. Het in artikel 29 bedoelde Article 30. § 1 e r . Le crédit hebdomadaire d'heures
weekkrediet aan bijkomende uren wordt gebruikt in complémentaires visé à l'article 29 est utilisé au
de loop van maandag tôt vrijdag, ten beloop van cours des journées du lundi au vendredi à raison
maximaal 2 uur per dag meer of minder ten d'un maximum de 2 heures en plus ou en moins
opzichte van de in het arbeidsreglement voorziene par jour par rapport à la durée journalière du travail
dagelijkse arbeidsduur. inscrite dans le règlement de travail.
```

### pc124-cao-2005-12-22-working-time p-0d2f65d91e5ca0c669ef5122 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
§ 2. De regel, zoals vastgesteld in paragraaf 1, § 2. La règle fixée au paragraphe 1 e r ne porte pas
doet geen afbreuk aan de toepassing van de be- préjudice à l'application du temps de disponibilité
schikbaarheidstijd bedoeld in artikel 4 van deze visé à l'article 4 de cette convention collective.
collectieve overeenkomst.
```

### pc124-cao-2005-12-22-working-time p-8ead7829c1b19643e692a34b (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
artikel 3 van de collectieve arbeidsovereenkomst l'article 3 de la convention collective de travail du
van 29 september 2005 ter uitvoering van artikel 29 septembre 2005 portant exécution de l'article
26bis van de arbeidswet van 16 maart 1971. 26bis de la loi du 16 mars 1971 sur le travail.
Afdelinq 3. Toeoassingsvooi-waarden Section 3. Conditions d'application
```

### pc124-cao-2005-12-22-working-time p-491c64f5ab751b917871e70c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 35. Het sectoraal stelsel van de 10 uren Article 35. Le régime sectoriel des 10 heures par
per dag is van toepassing in de ondernemingen jour est applicable dans les entreprises visées à
bedoeld in artikel 1, nadat de werkgever tôt de l'article 1 e r , après que l'employeur ait adhéré au
sectorale regeling is toegetreden volgens de régime sectoriel conformément aux procédures et
procédures en regels van hoofdstuk 6. modalités déterminées par le chapitre 6.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
t
Hoofdstuk 6 - Gemeenschappelijke bepa- Chapitre 6 - Dispositions communes aux
lingen voor de flexibele arbeidsregelingen régimes de travail flexibles
Afdeling 1. Beainselen Section 1. Principes
```

### pc124-cao-2005-12-22-working-time p-a20fc9ad7ae77bdaffa6e630 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 36. De arbeiders die betrokken zijn bij de Article 36. Les ouvriers concernés par l'application
toepassing van een in hoofdstuk 4, afdeling 2, of d'un régime de travail visé au chapitre 4, section 2
hoofdstuk 5 bedoelde arbeidsregeling, moeten ou chapitre 5 doivent être occupés dans le cadre
worden tewerkgesteld met een arbeidsovereen- d'un contrat de travail à durée indéterminée ou
komst voor onbepaalde tijd of een arbeidsovereen- d'un contrat de travail pour un travail nettement
komst voor een duidelijk omschreven werk. défini.
```

### pc124-cao-2005-12-22-working-time p-c48c7e928a9dda4ad258b6cb (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 32. § 1. Wanneer de in artikel 8 vastgestel- Article 32. § 1 e r . Lorsque le respect de la durée
de wekelijkse duur wordt nageleefd door het invoe- hebdomadaire fixée à l'article 8 est réalisé par
ren van uurregelingen van kortere duur dan de in l'introduction d'horaires d'une durée inférieure à la
```

### pc124-cao-2005-12-22-working-time p-14791ddea49229c8a78465ae (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
artikel 8 van deze overeenkomst voorgeschreven durée fixée à l'article 8 de la présente convention,
duur, mag de minimale dagelijkse arbeidsduur niet la durée minimale de travail par jour ne peut être
korter zijn dan 6 uur inférieure à 6 heures.
```

### pc124-cao-2005-12-22-working-time p-1f79b9ef684a895991786326 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
§ 2. Wanneer de in artikel 8 vastgestelde wekelijk- § 2. Lorsque le respect de la durée hebdomadaire
se duur wordt nageleefd door het toekennen van fixée à l'article 8 est réalisé par l'octroi de jours de
rustdagen, gebeurt de compensatie naar rato van repos, la compensation s'opère à raison d'un jour
één rustdag per acht gepresteerde bijkomende de repos par tranche de 8 heures complémentaires
uren. Zij moet aan de arbeiders worden toegekend prestées. Elle doit être octroyée aux ouvriers
tijdens de ononderbroken période van 12 maan- durant la période ininterrompue de 12 mois visée à
den, bedoeld in artikel 48, zodra: l'article 48 dès que survient:
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
één of meerdere dagen slecht weer voor- une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben
zich een période van gebrek aan werk une période de manque de travail pour causes
aandient die, indien er geen rustdagen waren économiques qui, à défaut de repos, aurait
geweest, de tijdelijke werkloosheid van deze justifié la mise en chômage temporaire de ces
arbeiders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-7f91a79682ca0a0caf4dd2b9 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
Téléphone:
Identité de l'employeur 4 :
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel des 10 heures par jour
2.1. Régime applicable
• En application du régime sectoriel des 10 heures par jour, la durée
hebdomadaire normale de travail de 40 heures peut être augmentée à
concurrence d'un nombre maximum de 10 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison de deux heures
complémentaires par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'introduction d'horaires de travail
```

### pc124-cao-2005-12-22-working-time p-92827e4fef6b1243f03a6eb6 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
d'une durée inférieure à la durée hebdomadaire de 40 heures et/ou par
Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de
délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion.
; C.C.T. du 22 décembre 2005 - organisation du temps de travail - Chapitre 5. 10 heures par jour.
1
Date de la signature de l'acte d'adhésion dans l'entreprise.
4
Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
' C.-à-d. deux heures de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
l'octroi de jours de repos rémunérés.
2.2. Détermination de la période pour le respect de la durée hebdomadaire
moyenne de travail
La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne
de travail de 40 heures doit être respectée s'étend du
6
au
2.3. Octroi du repos compensatoire
Le respect de la durée hebdomadaire des 40 heures s'opère par l'introduction
d'horaires de travail d'une durée inférieure (durée minimale par jour de 6
```

### pc124-cao-2005-12-22-working-time p-829c3af4cb3e2e90fe57dde8 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
heures au moins) et/ou par l'octroi de jours de repos dès que survient une
journée ou une période d'intempéries ou de manque de travail qui, à défaut de
repos, auraient justifié la mise en chômage temporaire des ouvriers concernés
par l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures complémen-
taires est payée au moment de l'introduction d'horaires de travail d'une durée
inférieure (durée minimale par jour de 6 heures au moins) et/ou de l'octroi des
jours de repos.
2.5. Horaires de travail alternatifs
Les différents horaires de travail applicables dans l'entreprise en exécution du
régime sectoriel des 10 heures par jour sont mentionnés dans un document
annexé au présent acte d'adhésion, l'ensemble étant joint au règlement de
travail de l'entreprise.
3. Durée de validité de l'acte d'adhésion
Le présent acte d'adhésion est valable du au
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction.
4 Déclarations de l'employeur
```

### pc124-cao-2005-12-22-working-time p-80a71aaa840cbd68dfb3dad1 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 37. § 1. Bij schorsing van de uitvoering van Article 37. § 1 e r . En cas de suspension de
de arbeidsovereenkomst wegens arbeidsonge- l'exécution du contrat de travail pour cause
schiktheid, is het gewaarborgd loon ten laste van d'incapacité de travail, la rémunération garantie
de werkgever gelijk aan een vijfde van het loon due à charge de l'employeur est égale à un
voor de in artikel 8 bedoelde wekelijkse arbeids- cinquième de la rémunération afférente à la durée
duur. de travail hebdomadaire visée à l'art. 8.
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-54991d22ac6b49efed965e34 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22 december 2005 CCT du 22 décembre 2005
Arbeidstijdorganisatie Organisation du temps de travail
Hoofdstuk 1 - Algemene beginselen Chapitre 1 - Principes généraux
```

### pc124-cao-2005-12-22-working-time p-85e1ff983ebe350eaf48ef56 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 e r . La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et aux ouvriers
van de ondememingen die onder de bevoegdheid des entreprises qui ressortissent à la Commission
van het Paritair Comité voor het Bouwbedrijf paritaire de la construction. Par "ouvriers", on
ressorteren. Onder "arbeiders" wordt verstaan, de entend les ouvriers et les ouvrières.
arbeiders en de arbeidsters.
```

### pc124-cao-2005-12-22-working-time p-bd1c4091ef3c8f16ee1e6d27 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de bepalingen van de arbeidswet van pour objet de compléter les dispositions de la loi du
16 maart 1971 aan te vullen door de voomaamste 16 mars 1971 sur le travail en coordonnant,
bepalingen over de arbeidstijdorganisatie die in het actualisant et en modifiant les principales
Paritair Comité voor het Bouwbedrijf zijn overeen- dispositions relatives à l'organisation du temps de
gekomen, te coôrdineren, te actualiseren en te travail convenues au sein de la Commission
wijzigen. paritaire de la construction.
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-8e000a28c493bd99444e71f2 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 onderte- Commission paritaire de la construction la
kende collectieve toetredingsovereenkomst naar convention collective d'adhésion signée confor-
de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1er. Cette convention est
exemplaren opgestuurd, waarbij de kopie door de communiquée en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
Afdelinp 2. Goedkeurinqsprocedure Sous-section 2. Procédure d'approbation
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-f434cf5c2271793cda31e142 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 4. De bepalingen van deze collectieve Article 4. Les dispositions de cette convention
overeenkomst doen geen afbreuk aan de beschik- collective ne portent pas préjudice au temps de
baarheidstijd zoals vastgesteld door het koninklijk disponibilité tel que défini par l'arrêté royal du 10
besluit van 10 augustus 2005. août 2005.
```

### pc124-cao-2005-12-22-working-time p-4cbccd595557cf3aa1728443 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 5. De bepalingen van deze overeenkomst Article 5. Les dispositions de cette convention
zijn van toepassing op de in artikel 1 bedoelde s'appliquent aux travailleurs visés à l'article 1 e r qui
werknemers die voltijds zijn tewerkgesteld. sont occupés dans un régime de travail à temps
plein.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-472177b1-5745-472f-8c18-e28503b45327, lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-b9f52ff1-9433-4230-af34-ef4c5945fe34, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-c32737637b3f1b2b4519b300 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 49. De bijkomende uren van het bij artikel Article 49. Les heures complémentaires du crédit
16 of bij artikel 30 bedoelde weekkrediet worden hebdomadaire visé aux articles 16 ou 30 sont
betaald aan het normale tarief van het uurloon van rémunérées au taux normal du salaire horaire de
de betrokken arbeider. l'ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald La rémunération de ces heures complémentaires
op het ogenblik dat de in artikel 17 of 32, § 2 en 3 est payée au moment de l'octroi des jours com-
bedoelde volledige rustdagen worden toegekend. plets de repos visés aux articles 17 ou 32, § 2 et 3.
```

### pc124-cao-2005-12-22-working-time p-50003317ddbf674965c9323d (cited by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
Artikel 31. Het naleven van de in artikel 8 van Article 31. Le respect de la durée hebdomadaire
deze overeenkomst vastgestelde wekelijkse ar- fixée à l'article 8 de cette convention s'opère:
beidsduur geschiedt:
• door het invoeren van uurregelingen met een • par l'introduction d'horaires de travail d'une
duur die korter is dan de in artikel 8 vastge- durée inférieure à la durée hebdomadaire fixée
stelde wekelijkse duur, à l'article 8,
• en/of door de toekenning van betaalde volledi- et/ou par l'octroi de jours complets de repos
ge rustdagen. rémunérés
```

### pc124-cao-2005-12-22-working-time p-0267d4f6bffa953ca58ff160 (context by lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12)

```text
§ 3. De rust mag slechts in volledige rustdagen op § 3. Le repos ne peut être octroyé sous forme de
andere ogenblikken dan bedoeld in paragraaf 2 journées complètes à d'autres moments que ceux
worden toegekend wanneer: visés au paragraphe 2 que dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragrafen 1 en 2 • les journées ou périodes déterminées par les
worden bepaald, onvoldoende zijn om het sal- paragraphes 1 er et 2 sont insuffisantes pour
do van bijkomende uren weg te werken vôôr résorber le solde d'heures complémentaires
het einde van de ononderbroken période van avant la fin de la période ininterrompue de 12
12 maanden, bedoeld in artikel 48. mois visée à l'article 48.
```

### pc124-cao-2005-12-22-working-time p-9e5c380e537fdd7d0cda8e32 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 1. Deze collectieve toetredingsovereenkomst wordt gesloten tussen:
• De ondememinq:
- Woonplaats of sociale zetel:
- Postcode: Gemeente:
- Telefoon:
- Inschrijvingsnummer R.S.Z.:
- Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni van
het aan de toetreding voorafgaande jaar:
- Vertegenwoordigd door:
(naam enfunctie)
• en de volqende representatieve vakorganisaties3
- De A.C.V. Bouwen Industrie, vertegenwoordigd door:
(naam en functie)
- De Algemene Centrale, vertegenwoordigd door:
(naam enfunctie)
- De A.C.L.V.B., vertegenwoordigd door:
(naam en functie)
```

### pc124-cao-2005-12-22-working-time p-73f1eeec877514a8e9d0d2fd (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming
bedoeld in artikel 1 en op de arbeiders die zij tewerkstelt.
1
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
Datum waarop de toetredingsovereenkomst in de onderneming wordt ondertekend.
* Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die
zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de
vakbondsafvaardiging van de onderneming. Bij ontstentenis van een vakbondsafvaardiging moet de
overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting
hebben in het Paritair Comité voor het Bouwbedrijf en die het meest representatief zijn voor het
arbeiderspersoneel van de onderneming.
```

### pc124-cao-2005-12-22-working-time p-b543c1443ba151e40d603f3d (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 3. Deze overeenkomst heeft tôt doel toe te treden tôt de sectorale regeling van de 10
uren per dag zoals georganiseerd door hoofdstuk 5 van de collectieve arbeidsovereenkomst
- arbeidstijdorganisatie die op 22 december 2005 werd gesloten in het Paritair Comité voor
het Bouwbedrijf.
```

### pc124-cao-2005-12-22-working-time p-82bd36769174aa201a3c34f4 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 4. De werkgever zal de regeling bedoeld in artikel 3 van deze overeenkomst
toepassen met inachtneming van de bepalingen van voormelde C.A.O. van 22 december
2005.
```

### pc124-cao-2005-12-22-working-time p-8c330a15301832a74aa4225d (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 5. In toepassing van de sectorale regeling van de 10 uren per dag:
1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uurworden
verhoogd.
2. Wordt het weekkrediet aan bijkomende uren gebruikt in de loop van maandag tôt vrijdag,
ten belope van maximum twee bijkomende uren per dag4.
3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door het
invoeren van uurroosters van een duur die korter is dan de wekelijkse arbeidsduur van 40
uur en/of door toekenning van betaalde rustdagen.
4. Worden de rustdagen toegekend zodra één of meerdere dagen of perioden van slecht
weer of gebrek aan werk voorkomen die, indien er geen rustdagen waren geweest, de
tijdelijke werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider.
Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de ondememing
uurroosters toepast met een duur korter dan 40 uur en/of inhaalrust toekent. Een loon van
acht uren wordt gegarandeerd.
```

### pc124-cao-2005-12-22-working-time p-eb8a7b0a5d5ba982bad2b183 (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 6. De verschillende uurregelingen die in toepassing van de sectorale regeling van de
10 uren per dag in de ondememing kunnen worden toegepast, zijn in een document
opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt
eveneens de normale uurregelingen die in de ondememing van toepassing zijn.
```

### pc124-cao-2005-12-22-working-time p-d9f1e383625c958076f7ca5f (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur
5
van 40 uur moet worden nageleefd, loopt van tôt .
```

### pc124-cao-2005-12-22-working-time p-58c96fe1e2fed091cae853e3 (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 8. Deze toetredingsovereenkomst wordt, na goedkeuring door het Beperkt Comité
van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement
van de ondememing gevoegd.
```

### pc124-cao-2005-12-22-working-time p-9d70c22a3c2340ed438e372c (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 9. De werkgever verbindt zich ertoe:
1. het tewerkstellingspeil in de ondememing te behouden tijdens de geldigheidsduur van
deze toetredingsovereenkomst;
2. de maandelijkse prestatiestaten6 op te maken conform artikel 52 van de collectieve
arbeidsovereenkomst van 22 december 2005.
```

### pc124-cao-2005-12-22-working-time p-f27cd8df0f1f71210d8091e6 (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
Artikel 10. Deze toetredingsovereenkomst treedt in werking op en
7
verstrijkt op
4
D.w z. twee uren meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
^ Indien geen andere période wordt gekozen, moet de période gaande van 1 april tôt 31 maart van het volgende
iaar worden ingevuld.
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
7
De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste
gedurende de bij artikel 7 bedoelde toepassingsperiode van 12 maanden kan worden toegepast. De
geldigheidsduur van de toetredingsovereenkomst kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast
Deze overeenkomst is gesloten onder voorbehoud van goedkeuring door het Beperkt Comité
van het Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de ondememing:
(naam)
(functie)
```

### pc124-cao-2005-12-22-working-time p-fc3845d3881dc957b4e4cdfe (cited by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
(handtekening)
• Voor elk van de vakorqanisaties:
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
PARITAIR COMITE VOOR HET BOUWBEDRIJF
TOETREDINGSAKTE 1TOT DE SECTORALE REGELING VAN 10
UREN PER DAG2
3
Toetredingsakte van .... . van de onderneming
Deze toetredingsakte moet behoorlijk ingevuld, gedateerd en ondertekend, in twee
exemplaren (origineel en een door de werkgever voor eensluidend verklaarde kopie), voor
goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, worden
verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-5883b88dd68573e1547e4829 (context by lk-472177b1-5745-472f-8c18-e28503b45327)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
1. Identificatie van de werkqever
Naam en voomaam of firmanaam:
Woonplaats of sociale zetel: Straat
Postcode: Gemeente:
Telefoon:
Identiteit van de werkgever4:
Functie:
Inschrijvingsnummer R.S.Z.:
Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni
van het jaar voorafgaand aan de toetreding:
2. Invoering van de sectorale regeling van de flexibele arbeidsweek
2.1. Inqevoerde regelinq
• In toepassing van de sectorale regeling van de 10 uren per dag mag
de normale wekelijkse arbeidsduur van 40 uur met maximaal 10 uur
worden verhoogd.
• Het weekkrediet aan bijkomende uren wordt gebruikt in de loop van
```

### pc124-barema-a-2026-02-01 p-5293f9767862e09d18246b3f (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
Distance en km Déplacement quotidien Indemnité de mobilité
Montant hebdomadaire Montant journalier
1 14,30
2 14,30
3 14,30
4 15,50
5 16,80 0,4350
6 17,90 0,5220
7 19,00 0,6090
8 20,00 0,6960
9 21,10 0,7830
10 22,20 0,8700
11 23,30 0,9570
```

### pc124-barema-a-2026-02-01 p-1bf76ba01393078b0c34828f (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
12 24,30 1,0440
13 25,50 1,1310
14 26,50 1,2180
15 27,50 1,3050
16 28,50 1,3920
17 29,50 1,4790
18 31,00 1,5660
19 32,00 1,6530
20 33,00 1,7400
21 34,00 1,8270
22 35,00 1,9140
23 36,00 2,0010
24 37,00 2,0880
25 38,50 2,1750
26 39,50 2,2620
27 40,50 2,3490
28 41,50 2,4360
29 42,50 2,5230
30 43,50 2,6100
31 45,50 2,6970
```

### pc124-barema-a-2026-02-01 p-7182b9587c0d1a74a9359b8f (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
32 45,50 2,7840
33 45,50 2,8710
34 48,00 2,9580
35 48,00 3,0450
36 48,00 3,1320
37 51,00 3,2190
38 51,00 3,3060
39 51,00 3,3930
40 53,00 3,4800
41 53,00 3,5670
42 53,00 3,6540
43 56,00 3,7410
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
44 56,00 3,8280
```

### pc124-barema-a-2026-02-01 p-124264878b46b04bf235a62c (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
45 56,00 3,9150
46 59,00 4,0020
47 59,00 4,0890
48 59,00 4,1760
49 61,00 4,2630
50 61,00 4,3500
51 61,00 4,4370
52 63,00 4,5240
53 63,00 4,6110
54 63,00 4,6980
55 65,00 4,7850
56 65,00 4,8720
57 65,00 4,9590
58 67,00 5,0460
59 67,00 5,1330
60 67,00 5,2200
61 69,00 5,3070
62 69,00 5,3940
63 69,00 5,4810
64 69,00 5,5680
```

### pc124-barema-a-2026-02-01 p-f6262d52a22b583cbce2914a (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
65 69,00 5,6550
66 73,00 5,7420
67 73,00 5,8290
68 73,00 5,9160
69 73,00 6,0030
70 73,00 6,0900
71 76,00 6,1770
72 76,00 6,2640
73 76,00 6,3510
74 76,00 6,4380
75 76,00 6,5250
76 79,00 6,6120
77 79,00 6,6990
78 79,00 6,7860
79 79,00 6,8730
80 79,00 6,9600
81 82,00 7,0470
82 82,00 7,1340
83 82,00 7,2210
84 82,00 7,3080
```

### pc124-barema-a-2026-02-01 p-8f4aa5205636d91580a29c37 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
85 82,00 7,3950
86 85,00 7,4820
87 85,00 7,5690
88 85,00 7,6560
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
89 85,00 7,7430
90 85,00 7,8300
91 88,00 7,9170
92 88,00 8,0040
93 88,00 8,0910
94 88,00 8,1780
95 88,00 8,2650
96 91,00 8,3520
97 91,00 8,4390
```

### pc124-barema-a-2026-02-01 p-a6bfd2542f1edef55c035ef0 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
98 91,00 8,5260
99 91,00 8,6130
100 91,00 8,7000
101 94,00 8,7870
102 94,00 8,8740
103 94,00 8,9610
104 94,00 9,0480
105 94,00 9,1350
106 98,00 9,2220
107 98,00 9,3090
108 98,00 9,3960
109 98,00 9,4830
110 98,00 9,5700
111 101,00 9,6570
112 101,00 9,7440
113 101,00 9,8310
114 101,00 9,9180
115 101,00 10,0050
116 104,00 10,0920
117 104,00 10,1790
```

### pc124-barema-a-2026-02-01 p-7cba584290d00054aef05195 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
118 104,00 10,2660
119 104,00 10,3530
120 104,00 10,4400
121 107,00 10,5270
122 107,00 10,6140
123 107,00 10,7010
124 107,00 10,7880
125 107,00 10,8750
126 110,00 10,9620
127 110,00 11,0490
128 110,00 11,1360
129 110,00 11,2230
130 110,00 11,3100
131 113,00 11,3970
132 113,00 11,4840
133 113,00 11,5710
CONSTRUCTION/BOUW - CP/PC 124
Terugbetaling reiskosten /
Remboursement frais de transport
NOUVEAUX BAREMES VALABLE A PARTIR DU 1 FEVRIER 2026
```

### pc124-barema-a-2026-02-01 p-eb7e786bb257c8101225f889 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
NIEUWE BAREMAS GELDIG VANAF 1 FEBRUARI 2026
BAREME A: OUVRIERS QUI SE DEPLACENT PAR CHEMIN DE FER /
BAREMA A: ARBEIDERS DIE ZICH VERPLAATSEN PER TREIN
134 113,00 11,6580
135 113,00 11,7450
136 116,00 11,8320
137 116,00 11,9190
138 116,00 12,0060
139 116,00 12,0930
140 116,00 12,1800
141 119,00 12,2670
142 119,00 12,3540
143 119,00 12,4410
144 119,00 12,5280
145 119,00 12,6150
146 123,00 12,7020
147 123,00 12,7890
148 123,00 12,8760
149 123,00 12,9630
150 123,00 13,0500
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (cited by lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-d7f0a0db5d684e3ca911dec5 (context by lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0619 EUR 0 à 59 km 0,0619 EUR
60 tot 77 km 0,0676 EUR 60 à 77 km 0,0676 EUR
78 tot 103 km 0,0700 EUR 78 à 103 km 0,0700 EUR
104 tot 129 km 0,0724 EUR 104 à 129 km 0,0724 EUR
130 tot 155 km 0,0773 EUR 130 à 155 km 0,0773 EUR
156 tot 207 km 0,0818 EUR 156 à 207 km 0,0818 EUR
208 tot 259 km 0,0844 EUR 208 à 259 km 0,0844 EUR
260 km en meer 0,0868 EUR 260 km et plus 0,0868 EUR
```

### programme-act-2006-12-27 p-7108203ffceec1c9d0494415 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 337.
<Opgeheven bij W 2012-08-25/07, art. 16, 015; Inwerkingtreding : 21-09-2012>
Hoofdstuk V/1. [1 Vermoeden betreffende de aard van de arbeidsrelatie.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 8, 015; Inwerkingtreding : 21-09-2012>
```

### programme-act-2006-12-27 p-36b798a508a2a69aa05bf051 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 337/1.[1 � 1. Dit hoofdstuk is van toepassing op de arbeidsrelaties die bestaan in het raam van :
1� de uitoefening van de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2� de uitoefening van de activiteit die erin bestaat om voor rekening van derden alle soorten bewakings- en/of toezichtsdiensten uit te oefenen;
3� het vervoer van goederen en of personen voor rekening van derden, met uitzondering van de ambulancediensten en het vervoer van personen met een handicap;
4� De activiteiten die vallen onder het toepassingsgebied van het paritair comit� voor de schoonmaak, die nog niet beoogd worden in 1�.
� 2. De in de eerste paragraaf bepaalde lijst kan door de Koning worden uitgebreid, nadat het advies werd ingewonnen van :
1) het Directiecomit� van het Federaal aansturingsbureau van de sociale inlichtingen en opsporingsdienst zoals bepaald in artikel 6 van het Sociaal Strafwetboek,
2) de bevoegde paritaire comit�s of subcomit�s. Dit advies wordt gegeven door de Nationale Arbeidsraad wanneer verschillende paritaire comit�s bevoegd zijn. Bij ontstentenis van bevoegd of werkend paritair comit� of subcomit� wordt dit advies gegeven door de Nationale Arbeidsraad,
3) de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld.
Deze drie organen verstrekken hun adviezen binnen vier maanden nadat het verzoek werd gedaan door de Minister bevoegd voor Werk, de Minister bevoegd voor Sociale Zaken of de Minister bevoegd voor [2 het sociaal statuut der zelfstandigen]2.
Indien binnen de gestelde termijn geen eensluidend eenparig advies werd verstrekt, kan de Koning de betrokken sector(en), beroep(en), categorie(�n) van beroepen of beroepsactiviteit(en), slechts bij een besluit vastgesteld na overleg in de Ministerraad onder de toepassing van dit hoofdstuk brengen.
De in het tweede lid bedoelde ministers kunnen de in het eerste lid vermelde organen hetzij op hun eigen initiatief hetzij op vraag van het bevoegde paritaire comit� of subcomit�, de Nationale Arbeidsraad, de Hoge Raad voor de Zelfstandigen en de K.M.O.of van de organisaties die erin vertegenwoordigd zijn, verzoeken hun adviezen te verstrekken.
Indien de bevoegde ministers gelijktijdig meerdere verzoeken ontvangen om een advies te vragen aan de in het eerste lid vermelde organen, bepalen ze een kalender voor de indiening van de desbetreffende adviesaanvragen.
� 3. Dit hoofdstuk is niet van toepassing op de familiale arbeidsrelaties.
Wordt begrepen onder familiale arbeidsrelaties :
a) de arbeidsrelaties tussen bloedverwanten en aanverwanten tot de derde graad en tussen wettelijk samenwonenden zoals bedoeld in de wet van 23 november 1998 tot invoering van de wettelijke samenwoning;
b) de arbeidsrelaties tussen een vennootschap en een natuurlijk persoon, waarbij de natuurlijk persoon een bloedverwant of aanverwant is tot de derde graad van, of wettelijk samenwoont met, hetzij degene die alleen hetzij zij die samen, meer dan 50 procent van de aandelen bezitten van de bedoelde vennootschap.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 9, 015; Inwerkingtreding : 21-09-2012>
(2)<W 2019-05-07/07, art. 35, 036; Inwerkingtreding : 01-04-2019>
```

### programme-act-2006-12-27 p-f5ea0ab9f4a550c0ddaf3a60 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 337/2. [1 � 1. De in artikel 337/1 bedoelde arbeidsrelaties, worden weerlegbaar vermoed een arbeidsovereenkomst te zijn wanneer uit de analyse van de arbeidsrelatie blijkt dat meer dan de helft van de hiernavolgende criteria zijn vervuld :
a) ontstentenis van enig financieel of economisch risico in hoofde van diegene die de werkzaamheden uitvoert, zoals dit onder meer het geval is :
- bij ontstentenis van een persoonlijke en substanti�le investering in de onderneming met eigen middelen, of,
- bij ontstentenis van een persoonlijke en substanti�le deelname in de winsten en de verliezen van de onderneming;
b) ontstentenis van verantwoordelijkheid en beslissingsmacht aangaande de financi�le middelen van de onderneming in hoofde van diegene die de werkzaamheden uitvoert;
c) ontstentenis van beslissingsmacht over het aankoopbeleid van de onderneming in hoofde van diegene die de werkzaamheden uitvoert;
d) ontstentenis van beslissingsmacht over het prijsbeleid van de onderneming in hoofde van diegene die de werkzaamheden uitvoert, behoudens wanneer de prijzen wettelijk zijn vastgelegd;
e) de ontstentenis van resultaatsverbintenis betreffende de overeengekomen arbeid;
f) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert;
g) het zelf geen werkgever zijn van persoonlijk en vrij aangeworven personeel of het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;
h) het zich niet voordoen als een onderneming ten overstaan van andere personen of hoofdzakelijk of gewoonlijk voor ��n medecontractant werken;
i) in ruimtes werken waarvan men niet de eigenaar of de huurder is of werken met materiaal dat ter beschikking wordt gesteld, gefinancierd of gewaarborgd door de medecontractant.
� 2. Wanneer blijkt dat meer dan de helft van de criteria, vermeld in de eerste paragraaf niet zijn vervuld, wordt de arbeidsrelatie, weerlegbaar vermoed een zelfstandigenovereenkomst te zijn.
Dit vermoeden kan worden weerlegd door alle middelen van recht, onder andere op basis van de in deze wet bepaalde algemene criteria.
� 3. De Koning kan volgens dezelfde procedure als deze bepaald in artikel 335, specifieke criteria bepalen die eigen zijn aan ��n of meerdere sectoren, ��n of meerdere beroepen of ��n meerdere categorie�n van beroepenof ��n of meerdere beroepsactiviteiten die Hij bepaalt, en die de in de eerste paragraaf bepaalde criteria vervangen of aanvullen.
Deze criteria dienen elementen te bevatten die verband houden met een socio-economische afhankelijkheid of juridische ondergeschiktheid.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 10, 015; Inwerkingtreding : 21-09-2012>
HOOFDSTUK V/2. [1 - Vermoeden betreffende de aard van de arbeidsrelatie voor de digitale platformen die opdrachten geven.]1
----------
```

### programme-act-2006-12-27 p-99ed02cb476a0226e91e353f (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
(1)<Ingevoegd bij W 2022-10-03/06, art. 14, 044; Inwerkingtreding : 01-01-2023>
```

### programme-act-2006-12-27 p-71c9f12b0696dcd733a5e372 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 342/1. [1 Het hoofdstuk V/II zal het voorwerp uitmaken van een tussentijdse evaluatie een jaar na diens inwerkingtreding en een definitieve evaluatie twee jaar na diens inwerkingtreding.
Deze evaluaties zullen worden uitgevoerd door de Nationale Arbeidsraad, het Algemeen beheerscomit� voor het sociaal statuut der zelfstandigen en de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Ondernemingen, in overleg met de Federale Overheidsdienst Werk, Arbeid en Sociaal overleg, de Rijsdienst voor Sociale Zekerheid, het Rijksinstituut voor de sociale verzekering der zelfstandigen, de Federale Overheidsdienst Sociale Zekerheid en de Sociale inlichtingen- en opsporingsdienst.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 17, 044; Inwerkingtreding : 01-01-2023>
HOOFDSTUK VIII. - Inwerkingtreding.
```

### programme-act-2006-12-27 p-9eb04eef86ec9d283eeb5a83 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 343.Deze titel treedt in werking op de eerste dag van de maand na de maand waarin zij in het Belgisch Staatsblad is verschenen, [2 met uitzondering van de artikelen 329, 337/2 � 1 en 2, 338, 339, 341 die in werking treden op 1 januari 2013]2.
[2 De Koning kan voor de artikelen 329, 337/2 �� 1 en 2, 338, 339, 341 een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.]2
----------
(1)<W 2011-07-04/03, art. 23, 012; Inwerkingtreding : 01-01-2010>
(2)<W 2012-08-25/07, art. 15, 015; Inwerkingtreding : 01-01-2012>
TITEL XIV. - Diverse bepalingen.
HOOFDSTUK I. - Landsverdediging.
```

### programme-act-2006-12-27 p-dd0f8836e7f8069299c1bf02 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 344. Voor de militairen die krachtens de wet van 16 juli 2005 houdende de overplaatsing van sommige militairen naar een openbare werkgever, overgeplaatst worden, enerzijds naar het administratief en logistiek kader van de politiediensten en, anderzijds, naar de Federale Overheidsdienst Financi�n in het kader van de strijd tegen de namaak, neemt het Ministerie van Landsverdediging, tussen het ogenblik van de overplaatsing en het einde van de maand tijdens welke de militair de volle leeftijd van 56 jaar bereikt, ��n derde van de aan de militair verschuldigde wedde ten laste, zoals vastgesteld op het ogenblik van de overplaatsing en die vervolgens geen andere wijzigingen ondergaat dan degene die voortvloeien uit de toepassing van de koppeling aan de mobiliteitsregeling toepasselijk op de wedden van het personeel der federale overheidsdiensten.
HOOFDSTUK II. - Oprichting van een Fonds betreffende de organisatie van het verkeer van uitzonderlijk vervoer.
```

### labour-relations-commission-annual-report-2023 p-f41d707a3b87d586a891fcb6 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1. §1. Voor de toepassing van dit besluit moet worden verstaan onder:
1. “de wet“: de programmawet (I) van 27 december 2006;
2. “de onderneming“: de onderneming die de werken uitvoert of de onderneming die de werken uitvoert
en waarin de persoon die de werken uitvoert aandelen bezit.
```

### labour-relations-commission-annual-report-2023 p-37d321e1b3a0b0cca9f045b3 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
§2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten
opgesomd in artikel 20, §2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook
binnen het toepassingsgebied van één van de volgende bepalingen vallen:
1. artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming
en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
2. artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming
en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal
leden ervan;
3. artikel 1, §1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal
leden ervan;
4. artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-,
machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
```

### labour-relations-commission-annual-report-2023 p-06af2bb9e340670d7f591f89 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 2. De criteria bedoeld in artikel 337/2, §1, van de wet worden vervangen als volgt:
a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch
risico,zoals dit onder meer het geval is:
1. bij ontstentenis van een persoonlijke en substantiële investering in de onderneming met eigen
middelen, of,
2. bij ontstentenis van een persoonlijke en substantiële deelname in de winsten en de verliezen van
de onderneming, of,
3. bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware
fout of een lichte gewoonlijke fout, in voorkomend geval met name beoordeeld in functie van het
bestek of van iedere andere verbintenis ten aanzien de gerealiseerde werken;
b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en
beslissingsmacht aangaande de financiële middelen van de onderneming, zoals dit onder meer het geval
is inzake de uitgaven, ontvangsten, investeringen of aanwending van de al dan niet eigen middelen van
de onderneming;
c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het
aankoop en prijsbeleid van de onderneming of van vrijheid in het identificeren van mogelijke klanten, het
onderhandelen of het afsluiten van contracten;
d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de
prestaties;
geleverd door diegene die de werkzaamheden uitvoert. Voor de toepassing van dit criterium mag geen
```

### labour-relations-commission-annual-report-2023 p-71e905d61bbc49066f9a951c (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;
e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan
te werven of zich te laten vervangen;
45
JAARVERSLAG 2023 De Administratieve Commissie ter regeling van de arbeidsrelatie
f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant,
zoals met name het geval is wanneer geen gebruik wordt gemaakt van bepaalde zichtbare elementen die
kenmerkend zijn voor de onderneming, zoals logo’s, belettering op voertuigen, uithangborden of publicitaire
slogans;
g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;
h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of
huurder is, zoals met name het geval is wanneer gewerkt wordt in ruimtes die aangewend worden als opslag-
of werkplaats, of met voertuigen, materieel of gereedschap waarvan de uitvoerder van de werken geen
eigenaar is, die hij niet heeft geleased of die hem door de medecontractant werden ter beschikking gesteld;
i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de
onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft.
```

### construction-labour-relations-royal-decree-2013-06-07 p-7703eab45d89716f788bdc62 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1. § 1. Voor de toepassing van dit besluit moet worden verstaan onder :
1° « de wet » : de programmawet (I) van 27 december 2006;
2° « de onderneming » : de onderneming die de werken uitvoert of de onderneming die de werken uitvoert en waarin de persoon die de werken uitvoert aandelen bezit.
```

### construction-labour-relations-royal-decree-2013-06-07 p-fda8de635dd50658c7f425a3 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
§ 2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten opgesomd in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen vallen :
1° artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
2° artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
3° artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
4° artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
```

### construction-labour-relations-royal-decree-2013-06-07 p-46bc135223c6fec54420a15c (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 2. De criteria bedoeld in artikel 337/2, § 1, van de wet worden vervangen als volgt :
a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch risico, zoals dit onder meer het geval is :
1° bij ontstentenis van een persoonlijke en substantiële investering in de onderneming met eigen middelen, of,
2° bij ontstentenis van een persoonlijke en substantiële deelname in de winsten en de verliezen van de onderneming, of,
3° bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware fout of een lichte gewoonlijke fout, in voorkomend geval met name beoordeeld in functie van het bestek of van iedere andere verbintenis ten aanzien de gerealiseerde werken;
b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en beslissingsmacht aangaande de financiële middelen van de onderneming, zoals dit onder meer het geval is inzake de uitgaven, ontvangsten, investeringen of aanwending van de al dan niet eigen middelen van de onderneming;
c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het aankoop- en prijsbeleid van de onderneming of van vrijheid in het identificeren van mogelijke klanten, het onderhandelen of het afsluiten van contracten;
d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert. Voor de toepassing van dit criterium mag geen rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;
e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;
f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant, zoals met name het geval is wanneer geen gebruik wordt gemaakt van bepaalde zichtbare elementen die kenmerkend zijn voor de onderneming, zoals logo's, belettering op voertuigen, uithangborden of publicitaire slogans;
g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;
h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of huurder is, zoals met name het geval is wanneer gewerkt wordt in ruimtes die aangewend worden als opslag- of werkplaats, of met voertuigen, materieel of gereedschap waarvan de uitvoerder van de werken geen eigenaar is, die hij niet heeft geleased of die hem door de medecontractant werden ter beschikking gesteld;
i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft.
```

### construction-labour-relations-royal-decree-2013-06-07 p-dc00b2de2b37863536feddda (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Art. 3. De Eerste Minister, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 juni 2013.
ALBERT
Van Koningswege :
De Eerste Minister,
E. DI RUPO
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Zelfstandigen,
Mevr. S. LARUELLE
De Minister van Werk,
Mevr. M. DE CONINCK
De Staatssecretaris voor de Bestrijding van sociale en fiscale fraude,
J. CROMBEZ
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 27 december 2006, Belgisch Staatsblad van 28 december 2006.
Wet van 25 augustus 2012, Belgisch Staatsblad van 11 september 2012.
```

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07, lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07, lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Artikel 1.De hiernavolgende paritaire subcomités worden opgericht, bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers.
1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
c) de radio- en teledistributie;
d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
e) de installatie van veiligheidsapparaten.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :
a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;
b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;
c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :
a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;
d) de fabricage en de herstelling van de medailles in alle metalen;
e) het graveren op edele metalen;
f) het zetten van edelstenen.
```

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (context by lk-6bb085be-f14a-4607-8377-04acd857dc07, lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :
1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,
2° fietsen,
3° landbouwmateriaal, met inbegrip van de landbouwtractoren,
4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,
5° mechanische, elektrische of elektronische kantoormachines,
6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;
b) de handel in kroonluchters;
c) de handel in sanitair en centrale verwarming zonder plaatsing;
d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen.
e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit. Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen. Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf.]1
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
----------
(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>
```

### joint-committee-royal-decree-1973-05-18 p-a74c224de0380077f9dbcac7 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Tekst
```

### joint-committee-royal-decree-1973-05-18 p-44b867ececa1090eb17ca268 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1.<KB 1987-03-11/30, art. 1, 003; Inwerkingtreding : 29-03-1987> Er wordt een paritair comité opgericht "Paritair Comité voor de stoffering en de houtbewerking" genaamd, [1 bevoegd voor de werknemers in het algemeen en de werkgevers uit volgende bedrijfstakken of ondernemingen]1 :
1° het vervaardigen en afwerken van meubelen en van hun versiering, ongeacht de aangewende techniek, metalen meubelen uitgezonderd;
onder "meubelen" wordt verstaan elk voorwerp dat of elke toerusting die deel uitmaakt van een woning of van om het even welk ander gebouw, ondermeer :
a) zetels,
b) kinder-, tuin-, school-, strand-, kampeer-, laboratorium-, kliniek-, kerk-, keuken-, kantoor-, radio- en T.V.-meubelen,
c) isothermische meubelen,
d) hakborden en meubelen voor slagerijen,
e) toonbanken,
f) piano's, orgels, harmoniums en andere houten muziekinstrumenten,
2° het ineenzetten en het afwerken van matrassen uit rubber of uit soortgelijke vervangingsstoffen wanneer deze activiteiten verricht worden in ondernemingen waar meubelen vervaardigd worden;
3° het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen die tot het ressort van het Paritair Comité voor het bouwbedrijf behoren, van toepassing zijn op de werklieden tewerkgesteld aan het plaatsen van voormelde houten voorwerpen;
(4° het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
5° het vervaardigen van lijkkisten;
(6° het verhuren en/of het plaatsen van alle materieel, met uitzondering van geluids-, beeld-, signalisatie- en belichtingsinstallaties, voor het inrichten van beurzen, tentoonstellingen, feestelijkheden;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
(7° het vervaardigen, ongeacht de aangewende techniek, het verhuren en/of het plaatsen van stands, toneel-, feest- of televisiedecors, tribunes;) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
8° de kistenmakerijen, de klompenmakerijen, de kuiperijen, het vaatwerk en de wagenmakerijen;
9° de mandenmakerijen, met inbegrip van elke vervaardiging uit teenwilg, rotan, riet of uit enig andere vervangingsstof;
10° het vervaardigen van brandhout;
11° het vervaardigen van voorwerpen uit kurk of uit kurkagglomeraat;
12° het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;
```

### joint-committee-royal-decree-1973-05-18 p-6053895cd1aba1a1757b0c7a (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
13° het vervaardigen van borstels en van penselen, met inbegrip van het bereiden van de vezels en van het haar;
14° het vervaardigen van sportartikelen, met inbegrip van duivensportartikelen, van turn- en visgereedschap, uit hout, rotan of uit enig andere vervangingsstof;
(15° de groot- en/of kleinhandel, met inbegrip van de in- en uitvoer, in niet-metalen meubelen, met of zonder verdere afwerking, levering, plaatsing, onderhoud, herstelling en voor zover de onderneming niet ressorteert onder het Paritair Comité voor de grote kleinhandelszaken of het Paritair Comité voor de warenhuizen.) <KB 1991-06-19/31, art. 1, 004; Inwerkingtreding : 1991-07-20>
16° het vervaardigen van speelgoed en van kinderwagens tenzij het geraamte hiervan uit metaal, plastiek of uit enig andere vervangingsstof is vervaardigd en de bewerking of de montage van voormelde voorwerpen een techniek of een vakkennis vereisen eigen aan de metaal-, machine- en electrische bouw;
17° de houtdraaierijen, ondermeer het vervaardigen van :
a) hakken en schoenleesten uit hout of uit vervangingsstoffen,
b) onderdelen uit hout of uit vervangingsstoffen voor de textielnijverheid,
c) houten pijpen,
d) ladders,
e) kapstokken,
f) houten modellen,
g) riemschijven,
h) andere kleine voorwerpen uit hout, houtmeel of uit enig andere vervangingsstof wanneer de bewerking hiervan een techniek of een vakkennis vereist eigen aan de houtbewerking,
18° het vervaardigen van stoppen, met uitzondering van deze in metaal of in plastiek;
19° het opslaan van meubelen, op voorwaarde dat die activiteit in ondergeschikte orde niet tot een vervoersactiviteit behoort (en deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit); <KB 2007-05-07/45, art. 1, 1°, 005; Inwerkingtreding : 10-06-2007>
20° het vervaardigen van houtvezels en houtwol;
21° het vervaardigen of het laten vervaardigen, ongeacht de aangewende techniek, of het verhandelen, en dit in alle stadia van de afwerking, van verpakkingen in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, ondermeer van kisten en kratten, fruit- en groentenkisten, laadborden, kabelhaspels, vaten, schotten en van enig ander voorwerp dat rechtstreeks of onrechtstreeks betrekking heeft op voormelde voorbeelden van verpakking;
voor de toepassing van het eerste lid wordt onder "ondernemingen die verpakkingen laten vervaardigen" verstaan, de ondernemingen waarvan de hoofdactiviteit bestaat in het vervaardigen van verpakkingen maar die daarvoor gedeeltelijk een beroep doen op onderaannemers;
het terugwinnen, het opslaan (op voorwaarde dat deze activiteit een onlosmakelijk onderdeel vormt van een productie- of handelsactiviteit), het herstellen [1 , het verhuren]1 of het verhandelen van de in het eerste lid bedoelde verpakkingen of het laten verrichten van voormelde activiteiten door derden; <KB 2007-05-07/45, art. 1, 2°, 005; Inwerkingtreding : 10-06-2007>
de ondernemingen, met uitsluiting van deze die tot het ressort van het Paritair Comité voor het havenbedrijf behoren, waarvan de werklieden in hoofdzaak tewerkgesteld zijn aan het vervaardigen, ongeacht de aangewende techniek en dit in alle stadia van de afwerking, van industriële verpakkingen, in hoofdzaak bestaande uit hout, houtvezelplaten, spaanderplaten of uit multiplex, met het oog op de opslag, het vervoer of de distributie van goederen.
```

### joint-committee-pc124-royal-decree-1975 p-c5ed7ba1b23ee2969a6c8b21 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Tekst
```

### joint-committee-pc124-royal-decree-1975 p-129ba479b0bc458ff2ed14b8 (cited by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
Artikel 1.Er wordt een paritair comité opgericht, genaamd "Paritair Comité voor het bouwbedrijf", dat bevoegd is voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers, te weten :
a) de ondernemingen waarvan de gewone activiteiten bestaan in de opbouw, de verbouwing, de afbouw, het onderhoud, de herstelling of het slopen van bouwwerken :
- de ondernemingen en de particulieren, die geregeld gebouwen optrekken voor eigen rekening of voor de verkoop ervan;
- de ondernemingen waarvan de gewone activiteiten bestaan in het verhuren van materieel aan de voornoemde ondernemingen;
(- de ondernemingen voor zee- en stroomonderzoek , voor zover zij van geen ander paritair comité afhangen; (Het paritair comité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit;) <KB 2007-05-07/46, art. 1, 006; Inwerkingtreding : 10-06-2007>
- de ondernemingen in onroerende goederen). <KB 15-10-1982>
(- de ondernemingen waarvan de gewone activiteiten bestaan in de groothandel in nieuwe en/of gerecupereerde bouwmaterialen, met uitzondering van die ondernemingen waarvan de aldaar tewerkgestelde arbeiders omwille van de specifieke aard van de verhandelde bouwmaterialen onder een ander Paritair Comité ressorteren.
Onder groothandel in bouwmaterialen wordt verstaan : aankopen, verkopen, vervoeren, op voorraad houden, verpakken en alle andere activiteiten die met handeldrijven in bouwmaterialen verband houden.
Onder bouwmaterialen wordt verstaan : de grondstoffen, afgewerkte materialen, benodigdheden voor het optrekken, onderhouden of herstellen van bouwwerken;
- de ondernemingen waarvan de gewone activiteiten bestaan in het behandelen, opslaan, sorteren en verwerken van afvalstoffen, andere reststoffen en grond die bij deze bouwwerken vrijkomen; en dit ongeacht de gebruikte technieken en ongeacht de gebruikte producten, met uitzondering van de terugwinning en/of de verwerking van afval van kunststoffen of andere scheikundige producten alsook de exploitatie, de industriële behandeling en terugwinning van afvalstoffen, nevenproducten en bezinksels door fysico-chemische en/of chemische procédés;
- de studiebureaus voor grondonderzoek en stabiliteitsstudies;) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
Onder de door deze ondernemingen uitgevoerde of daarmee gelijkgestelde werken vallen :
- zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
- baggerwerken;
- (grondwerk en/of graafwerk, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand, reinigen van het grondwater dat ontstaat naar aanleiding van grond- en/of graafwerken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
- werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
- metsel- en betonwerk, het metselen van ketels, nijverheidsovens en ander dergelijk werk, alsook het leggen van riolen en het bouwen van fabrieksschoorstenen;
- de fabricage en tevens het plaatsen van prefabelementen, zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
- het plaatsen van prefabelementen;
```

### joint-committee-pc124-royal-decree-1975 p-16d4ad7389f19fed11c98005 (context by lk-6bb085be-f14a-4607-8377-04acd857dc07)

```text
- het restaureren, reinigen en wassen van gevels en monumenten;
- (slopings- en slechtingswerken met inbegrip van de afbraak en/of de verwijdering van asbest of van asbesthoudende materialen); <KB 1995-03-16/32, art. 1, 004; Inwerkingtreding : 29-03-1995>
- asfalteren en bitumeren;
- tegel- en mozaiekwerk en elke andere muur- en grondbekleding, met uitzondering van hout;
- stukadoors- en pleisterwerk;
- voegwerk;
- stuc- en staffwerk;
- (thermische en/of akoestische isoleringen, met uitzondering van de aanmaak van de scheikundige producten hiervoor nodig en de aanvullende toepassing ervan voor zover de toepassing van deze producten een bijzondere kennis vereist van scheikundige processen of technieken); <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
- dakbedekkingen;
- timmerwerk, met uitzondering van het monteren van metalen gebinten;
- glas-, spiegel- en glas-in-loodwerk en het verwerken van alle doorschijnende of doorzichtige materialen (benevens het inzetten van vensterglas, veiligheidsglas, spiegels, glas in lood en alle andere doorschijnende of doorzichtige materialen, het bouwen van wanden en daken van glasbeton, het voorbereidend en bijkomend werk dat voor de uitvoering ervan nodig is);
- schilderen, stofferen en behangen;
- marmerwerk;
- aanleggen van installaties voor verwarming, luchtverversing en klimaatregeling;
- aanleggen van sanitaire installaties, met inbegrip van waterzuiveringsinstallaties;
- aanleggen en onderhoud van spoorwegen;
- oprichten van steigers;
- het geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken, tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
- aanleggen van allerlei ondergrondse leidingen, zoals watervoorziening, elektrische kabels;
- (...) <KB 2001-02-13/30, art. 1, 005; Inwerkingtreding : 16-03-2001>
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
artikel 26, § 1, 3° (arbeid die door een onvoorziene extraordinaire de travail) ou sur l'article 26, § 1', 3°
noodzakelijkheid wordt vereist) van de arbeidswet (travaux commandés par une nécessité imprévue)
van 16 maart 1971, dan moet de procedure van de de la loi du 16 mars 1971 sur le travail, la
toetredingsakte of van de toetredingsovereen- procédure des actes ou des OCT d'adhésion
komsten die door de artikelen 7 en volgende van déterminée par les articles 7 et suivants de cette
deze cao wordt bepaald nageleefd worden om de OCT doit être suivie pour porter de 91 heures à
interne grens en/of het aantal uren waarvoor de 143 heures maximum par année la limite interne
arbeider kan kiezen om niet te recupereren bij et/ou le nombre d'heures pour lesquelles l'ouvrier
toepassing van artikel 26bis, §2bis, van dezelfde peut choisir de ne pas récupérer en application de
wet van 91 uur tot 143 uur maximum per jaar te l'article 26bis, §2bis, de la même loi.»
verhogen.'
```

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de
(143 uur in geval van toetreding) per jaar waarvoor 91 heures (143 heures en cas d'adhésion) par
de arbeider kan kiezen om af te zien van année que l'ouvrier peut choisir de ne pas
inhaalrust, de uren gebaseerd op artikel 7 van het récupérer, les heures fondées sur l'article 7 de
KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre
arbeider, naast de toepassing van deze l'application de ce régime de travail, dépasse
arbeidsregeling, ook overschrijdingen kent van de également les limites normales du temps de travail
normale arbeidsduurgrenzen in toepassing van de en application des articles 25 et/ou 26, §1 er, 3° de
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van la loi du 16 mars 1971 sur le travail, le nombre
16 maart 1971, bedraagt het aantal uren waarvoor d'heures que l'ouvrier peut choisir de ne pas
de arbeider kan kiezen om af te zien van inhaalrust récupérer est égal à 180 heures maximum par
maximaal 180 uur per jaar. année.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -2
mgeeveugagragreed, eV/ ,e.weeige2.r., /7.e/ .."/ „fgraffleSeffly/zize,y ././. y4
t
Het blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la récupéra-
niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures
De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence
```

### pc124-cao-2014-06-12-working-time-organisation p-3ba6f49fd6a07bba27b9ac7d (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de
gerespecteerd, bij de werkgever tussen te komen. choix de l'ouvrier n'est pas respectée.
```

### pc124-cao-2014-06-12-working-time-organisation p-d447cf6b7daa9813f1402742 (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Artikel 6 § 1. In uitvoering van artikel 26bis van de Article 6 § ler. En exécution de l'article 26bis de la
arbeidswet van 16 maart 1971, wordt de inhaalpe- loi du 16 mars 1971 sur le travail, la période de
riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du
op één jaar gebracht. travail est portée à une année.
De inhaalperiode van één jaar wordt vastgesteld La période annuelle de récupération est fixée du
van 1 april tot 31 maart. 1 er avril au 31 mars.
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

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
Inhoudstafel van 6 mei 2015
Numac : 2015012066
2015012066
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### limosa-rsvz-construction p-c41a43178fc2395faf43920f (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Kruimelpad
Home
Internationaal
Limosa-melding: bouwsector
```

### limosa-rsvz-construction p-53842c8bcdb0f7bdad3c42a4 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Limosa-melding: bouwsector
De Limosa-melding is vereist voor elke zelfstandige die tijdelijke of gedeeltelijk een zelfstandige activiteit binnen de bouwsector in België komt uitoefenen, maar die er niet permanent verblijft of is gevestigd.
```

### limosa-rsvz-construction p-cd6b4a2a1c64ba2b4b311d32 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Over welke activiteiten in de bouwsector gaat het?
Het gaat om de volgende zelfstandige activiteiten:
Alle werken in onroerende staat die betrekking hebben op het bouwen, verbouwen, afwerken, inrichten, herstellen, onderhouden, reinigen en afbreken, geheel of gedeeltelijk, van een onroerend goed;
De aanlevering en het aanbrengen van een roerend goed aan een onroerend goed zodat het een onroerend goed wordt;
Andere werken:
De levering en de aanhechting aan een gebouw van:
de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, met inbegrip van de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, brandalarmtoestellen, alarmtoestellen tegen diefstal en huistelefoons;
opbergkasten, gootstenen, gootsteenkasten en meubels met een ingebouwde gootsteen, wastafels en meubels met een ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst.
De levering of de plaatsing van wandbekleding of vloerbedekking in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
Het aanhechten, plaatsen, herstellen, onderhouden en reinigen van hierboven bedoelde goederen;
Schoonmaak -en onderhoudswerken (reinigen en restaureren van een gebouw, reinigen van monumenten en gevels);
Activiteiten binnen het Paritair Comité stoffering en houtbewerking, met name:
Het vervaardigen van houten voorwerpen bestemd voor het bouwbedrijf. Dit voor zover de hoofdactiviteit van de onderneming bestaat uit het vervaardigen van die voorwerpen en met dien verstande dat de arbeidsvoorwaarden, geldig voor de ondernemingen binnen het Paritair Comité voor het bouwbedrijf, van toepassing zijn op de werklieden die voormelde houten voorwerpen plaatsen;
Het vervaardigen van panelen en parkettegels, het vervaardigen van triplex, multiplex en strookhout en het vervaardigen van panelen uit veredeld hout;
Het vervaardigen, ongeacht de aangewende techniek, het verhuren en/of het plaatsen van stands, toneel-, feest- of televisiedecors, tribunes;
Het vervaardigen van voorwerpen uit kurk of uit kurkagglomeraat;
```

### limosa-rsvz-construction p-a84955b8042414a50b59d682 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Het vervaardigen van, de handel in en het plaatsen van lijsten en van lijstwerk;
Het inrichten van stands, tentoonstellingen, beurzen;
Activiteiten binnen het Paritair Comité metaal-, machine - en elektrische bouw, met name:
Het fabriceren, verwerken, bewerken, ineenzetten van voorwerpen uit metaal en non-ferrometaal zoals industriële metaalverwerking en ambachtelijke metaalverwerking. Dit voor bepaalde activiteiten die onder de definitie van werken in onroerende staat vallen en nog niet in een andere Paritair Comité zijn opgenomen.
Activiteiten binnen het Paritair Subcomité elektriciens (nauw verwant met sector metaal-, machine- en elektrische bouw), met name:
Installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met:
De uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden: verlichting, drijfkracht, verwarming, productiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
De groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, met uitzondering van deze toestellen die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
De radio- en teledistributie;
Het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
De installatie van veiligheidsapparaten.
Bepaalde categorieën gedetacheerde zelfstandigen zijn vrijgesteld van de Limosa-meldingsplicht.
In de kijker
Wettelijke verplichtingen
Pensioen
Ziekte & Invaliditeit
Gezin & Kinderen
Stopzetting / Faillissement
Internationaal
Statistieken en Wetgeving
```

### limosa-rsvz-construction p-323a791b6bcaf57be3bb7829 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Statistieken
Wetgeving
Over het RSVZ
Wat doet het RSVZ?
Vrijstelling van bijdragen (DVR)
Vacatures
Jaarverslag - Wetgeving en rechtspraak
Contact
Vragen over je pensioen?
Algemene contactinfo
RSVZ bij jou in de buurt
Klachten
Pers
facebook
linkedin
instagram
© RSVZ 2026
Privacy
Cookies
Voorwaarden hergebruik
```

### limosa-royal-decree-2007-03-20 p-023be845464bc5a72615278a (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Art. 2.De volgende categorieën van gedetacheerde zelfstandigen worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° de naar België gedetacheerde zelfstandige, voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door de zelfstandige die het goed levert, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
2° de naar België gedetacheerde zelfstandige om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hem geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits zijn verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
3° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er conferenties geven, of hieraan deelnemen (...); <KB 2007-08-31/34, art. 2, 1°, 002; Inwerkingtreding : 01-04-2007>
4° de zelfstandigen die geen hoofdverblijfplaats in België hebben en er aan vergaderingen in beperkte kring deelnemen, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 2, 2°, 002; Inwerkingtreding : 01-04-2007>
5° [1 ...]1
6° [1 ...]1
7° [1 ...]1
8° de zakenlui die zich naar België begeven voorzover de duur van het verblijf, nodig voor hun activiteiten, geen 5 dagen per kalendermaand overschrijdt;
9° de bestuurders en de mandatarissen van vennootschappen die zich naar België begeven om deel te nemen aan raden van bestuur en algemene vergaderingen van vennootschappen, voor zover de duur van het verblijf, nodig voor deze activiteiten, geen 5 dagen per kalendermaand overschrijdt.
----------
(1)<KB 2018-12-21/16, art. 1, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-92e2747bcaa214842902fd28 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Art. 3.[1 De risicosectoren als bedoeld in artikel 137, 6° van de programmawet (I) van 27 december 2006, zijn:
1° bouwactiviteiten: de werkzaamheden vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen valt:
a) artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
b) artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
c) artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
d) artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine-en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
2° de activiteiten in de vleessector: de werken of diensten uitgevoerd in een slachthuis, uitsnijderij of een bedrijf voor vleesbereidingen en/of bereidingen van vleesproducten en die te dien einde een erkenning moeten bekomen van het Federaal Agentschap voor de veiligheid van de voedselketen, en die betrekking hebben op:
a) Wat de uitsnijderijen betreft:
a.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
a.2) Primaire opslag;
a.3) Productie;
a.4) Finale opslag;
a.5) Verpakken en etiketteren van het eindproduct;
a.6) Opslag (gekoeld)en distributie (logistiek).
b) Wat de vleesbereidingen en vleesproducten betreft:
b.1) Ontvangst grondstoffen, hulpgrondstoffen en verpakkingsmateriaal;
b.2) Primaire opslag;
b.3) Grondstofvoorbereiding;
b.4) Productie van (verse) vleesbereidingen;
b.5) Productie van vleesproducten;
```

### limosa-royal-decree-2007-03-20 p-b0ee9b76d7ce79af5da1b7fa (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
b.6) Finale opslag;
b.7) Verpakken en etiketteren van het eindproduct;
b.8) Opslag(gekoeld) en distributie(logistiek).
c) Wat het slachten van hoefdieren, gevogelte en konijnen betreft:
c.1) Ontvangst levende dieren, slachtingsaangifte, lossen en ante mortem-keuring;
c.2) Primaire opslag, wassen en ontsmetting van veewagens en kisten;
c.3) Slachtproces (onreine deel);
c.4) Afwerking van het slachtproces (reine deel);
c.5) Enkel bij gevogelte of konijnen, verpakken en etiketteren van het eindproduct;
c.6) Opslag (gekoeld) en distributie (logistiek);
De activiteiten zoals in 2° vermeld onder a) tot en met c) worden niet beoogd indien deze activiteiten worden uitgevoerd in een inrichting die een erkenning 1.1.3 (Slachting op landbouwbedrijven) moet verkrijgen, zoals voorzien in bijlage 2 van het koninklijk besluit van 16 januari 2006 tot vaststelling van de nadere regels van de erkenningen, toelatingen en voorafgaande registraties afgeleverd door het Federaal Agentschap voor de veiligheid van de voedselketen.
3° schoonmaakactiviteiten: de werken of diensten vermeld in artikel 1, § 1, vijfde lid van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid.]1
----------
(1)<KB 2018-12-21/16, art. 2, 007; Inwerkingtreding : 01-01-2019>
```

### limosa-royal-decree-2007-03-20 p-15e0a93c2735a945a8df770a (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Art. 4.§ 1. [3 Voor de gedetacheerde werknemers bevat de melding bedoeld in artikel 140 van voornoemde wet van 27 december 2006 de volgende categorieën gegevens :
1° Identificatiegegevens van de werknemer, waaronder het nationaal identificatienummer in het land van oorsprong, indien dit bestaat. Indien de werknemer beschikt over een identificatienummer van het Rijksregister of het nummer van de Kruispuntbank bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, volstaat dit nummer;
2° De identificatiegegevens betreffende de werkgever en zijn lasthebber indien deze laatste de melding van detachering doet. In het geval dat de werkgever en zijn lasthebber reeds beschikken over een ondernemingsnummer of een identificatienummer bij de sociale zekerheid, ingeval het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van een onderneming in de zin van de wet van 16 januari 2003 tot oprichting van een Kruispuntbank van Ondernemingen, tot modernisering van het handelsregister, tot oprichting van erkende ondernemingsloketten en houdende diverse bepalingen, volstaat dit nummer;
3° De identificatiegegevens van de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
4° De voorziene begin- en einddatum van de detachering in België;
5° De aard van de diensten verricht in het kader van de detachering in België;
6° Ingeval van uitzendarbeid, het erkenningsnummer van het buitenlands uitzendbureau, wanneer deze erkenning voorgeschreven is;
7° Wanneer de arbeid betrekking heeft op ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf nr. 124, de vermelding of de arbeider, voor de periode van de tewerkstelling in België, in toepassing van de regelingen waaraan zijn werkgever in het land van vestiging is onderworpen, al dan niet voordelen geniet die vergelijkbaar zijn met de voordelen bedoeld bij de collectieve arbeidsovereenkomst van 12 september 2013 gesloten in het Paritair Comité voor het bouwbedrijf, geregistreerd onder het nummer 11735/CO/124 en algemeen verbindend verklaard bij koninklijk besluit van 28 april 2014;
8° De plaats waar, in België, de arbeidsprestaties worden geleverd;
9° Het werkrooster;
10° De identificatiegegevens en de contactgegevens van de verbindingspersoon [4 bedoeld in artikel 7/2, § 1, eerste lid,]4 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, waaronder :
- zijn naam, voornamen en geboortedatum. In het geval dat de verbindingspersoon beschikt over een Belgisch identificatienummer bij de sociale zekerheid, volstaat dit nummer;
- de hoedanigheid waarin deze verbindingspersoon optreedt;
- zijn fysieke en elektronische adressen alsook een telefoonnummer waarop hij kan worden gecontacteerd.]3
§ 2. [1 Voor de gedetacheerde zelfstandigen bevat de melding bedoeld in artikel 154 van voornoemde programmawet van 27 december 2006 de volgende gegevens :
1° Identificatiegegevens van de zelfstandige, waaronder zijn nationaal identificatienummer of btw-nummer in het land van oorsprong, indien dit bestaat. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voornoemde wet van 16 januari 2003, volstaat dit nummer;
2° Identificatiegegevens betreffende de Belgische gebruiker. In het geval dat deze reeds beschikt over een ondernemingsnummer of identificatienummer bij de sociale zekerheid, indien het gaat om een natuurlijke persoon die niet de hoedanigheid heeft van onderneming in de zin van de voormelde wet van 16 januari 2003, volstaat dit nummer;
3° De voorziene begin- en einddatum van de detachering in België;
4° De plaats waar in België de arbeidsprestaties worden geleverd;
5° De vermelding of de zelfstandige in het kader van de detachering al dan niet activiteiten verricht in de bouwsector.]1
```

### programme-act-2006-12-27 p-ae098b2f87ecc456bec4bbb1 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Art. 136. Dit hoofdstuk treedt in werking op 1 januari 2007.
HOOFDSTUK VIII. - Voorafgaande melding voor gedetacheerde werknemers en zelfstandigen.
Afdeling 1. - Toepassingsgebied en omschrijvingen.
```

### programme-act-2006-12-27 p-32fb0c4d6e5f9900838228e4 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Art. 137. Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten, wordt begrepen onder :
1� werknemers : de personen die tegen loon en onder het gezag van een andere persoon, arbeidsprestaties leveren;
2� gedetacheerde werknemers : de personen bedoeld in punt 1� die in Belgi� tijdelijk of gedeeltelijk een arbeidsprestatie leveren en die hetzij,
a) gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�,
b) zijn aangeworven in een ander land dan Belgi�;
3� werkgevers : de natuurlijke of rechtspersonen die de in 2� bedoelde werknemers tewerkstellen;
4� [1 ...]1
5� [1 ...]1
6� [2 Risicosectoren : sectoren die vastgesteld worden door de Koning bij een besluit vastgesteld na overleg in de Ministerraad waarvoor het risico geobjectiveerd werd door de sociale inlichtingen- en opsporingsdienst als bedoeld in artikel 6 van het Sociaal Strafwetboek en die voor advies voorgelegd zijn aan de betrokken sociale partners, ieder wat zijn bevoegdheid betreft, binnen een termijn van vier maanden na de vraag om advies, overeenkomstig de procedure als bepaald door de Koning;]2
7� [3 zelfstandigen : alle natuurlijke personen die een beroepsbezigheid uitoefenen waarvoor zij niet door een arbeidsovereenkomst of door een statuut verbonden zijn;]3
8� [3 gedetacheerde zelfstandigen :
a) de personen als bedoeld in punt 7�, die in Belgi� tijdelijk of gedeeltelijk een of meerdere zelfstandige activiteiten uitoefenen, behorende tot de in punt 6� beoogde risicosectoren, zonder er permanent te verblijven en die gewoonlijk werken op het grondgebied van een of meer andere landen dan Belgi�;
b) de personen die uit het buitenland komen en zich naar Belgi� begeven om er tijdelijk een zelfstandige beroepsactiviteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren, of om er zich tijdelijk te vestigen als zelfstandige om er een activiteit uit te oefenen in ��n van de in punt 6� beoogde risicosectoren;]3
9� [1 ...]1
10� [1 ...]1
11� [1 ...]1
----------
(1)<W 2013-11-11/03, art. 2, 017; Inwerkingtreding : 01-07-2013>
(2)<W 2015-11-16/05, art. 47, 026; Inwerkingtreding : 01-01-2017
(3)<W 2015-11-16/05, art. 47, 2), 026; Inwerkingtreding : 01-01-2019>
```

### programme-act-2006-12-27 p-fbb20b225562a202705bfb59 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Art. 138.Dit hoofdstuk is van toepassing op :
- de gedetacheerde werknemers en op hun werkgevers;
- [1 ...]1
- de gedetacheerde zelfstandigen;
- [1 ...]1
De Koning kan, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde werknemers en hun werkgevers [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
De Koning kan ook, in voorkomend geval, onder de voorwaarden die Hij bepaalt, en rekening houdend met de duur van hun prestaties in Belgi� of met de aard van hun activiteiten, categorie�n van gedetacheerde zelfstandigen [1 ...]1 uitsluiten van de toepassing van dit hoofdstuk.
----------
(1)<W 2013-11-11/03, art. 3, 017; Inwerkingtreding : 01-07-2013>
Afdeling 2. - De voorafgaande melding voor gedetacheerde werknemers.
Onderafdeling 1. - De voorafgaande melding.
```

### vat-royal-decree-1-1992 p-2100b2b27bd83043d5e82ec8 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Art. 19.
<Opgeheven bij KB 2021-03-29/01, art. 1, 047; Inwerkingtreding : 10-04-2021>
```

### vat-royal-decree-1-1992 p-f8b1565de284a285ec7c2821 (cited by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Art. 20.§ 1. [2 In afwijking van artikel 51, § 1, 1°, van het Wetboek, voldoet de medecontractant van de in België gevestigde belastingplichtige die één van de in paragraaf 2 bedoelde handelingen verricht, de over die handeling verschuldigde belasting, wanneer hij zelf een belastingplichtige is gehouden tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte. Hij voldoet de belasting op de in paragraaf 4 bedoelde manier.
De overeenkomstig artikel 50, § 1, eerste lid, 1°, van het Wetboek voor btw-doeleinden geïdentificeerde medecontractant die niet gehouden is tot indiening van de in artikel 53, § 1, eerste lid, 2°, van het Wetboek bedoelde aangifte, brengt de dienstverrichter ervan op de hoogte dat hij de in het eerste lid bedoelde voorwaarden niet vervult wanneer hij aan laatstgenoemde zijn btw-identificatienummer meedeelt overeenkomstig artikel 53quater, § 1, eerste lid, 1°, van het Wetboek.]2
§ 2. Wordt bedoeld alle werk in onroerende staat in de zin van artikel 19, § 2, van het Wetboek.
Worden eveneens bedoeld, in de mate dat zij geen werk in onroerende staat zijn :
1° iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw :
a) van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
b) van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
c) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
d) van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
e) van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
f) van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw worden geplaatst;
2° iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
3° ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in 1° of 2° hierboven.
Wordt ook bedoeld de terbeschikkingstelling van personeel met het oog op het verrichten van een werk in onroerende staat of van een onder 1°, 2° of 3°, hierboven bedoelde handelingen.
§ 3. [2 De door de in paragraaf 1 bedoelde dienstverrichter uitgereikte factuur en het dubbel dat hij bewaart, met betrekking tot de paragraaf 2 bedoelde handelingen, maken melding van het voorhanden zijn van de verschillende elementen die de toepassing van dit artikel rechtvaardigen en maken voor die handelingen geen melding van het tarief, noch van het bedrag van de verschuldigde belasting, maar bevatten de volgende vermelding wanneer de afnemer de in paragraaf 1, tweede lid bedoelde informatie niet heeft verstrekt:
"Verlegging van heffing. Bij gebrek aan schriftelijke betwisting binnen een termijn van één maand na de ontvangst van de factuur, wordt de afnemer geacht te erkennen dat hij een belastingplichtige is gehouden tot de indiening van periodieke aangiften. Als die voorwaarde niet vervuld is, is de afnemer ten aanzien van die voorwaarde aansprakelijk voor de betaling van de verschuldigde belasting, interesten en geldboeten.".
Behoudens samenspanning tussen de partijen, is de dienstverrichter ontslagen van de aansprakelijkheid ten aanzien van de in het eerste lid bedoelde voorwaarde betreffende de hoedanigheid van de afnemer, wanneer de afnemer de factuur niet schriftelijk betwist.]2
§ 4. [3 De in paragraaf 1 bedoelde medecontractant neemt de over die handelingen verschuldigde belasting op in de aangifte met betrekking tot het tijdvak waarin de belasting opeisbaar wordt.]3
----------
(1)<KB 2012-12-19/03, art. 22, 033; Inwerkingtreding : 01-01-2013>
```

### vat-royal-decree-1-1992 p-a7574ae21846d3b590af5bbc (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
(2)<KB 2022-10-26/04, art. 13, 049; Inwerkingtreding : 01-01-2023>
(3)<KB 2023-12-17/15, art. 2, 051; Inwerkingtreding : 01-01-2024>
```

### limosa-royal-decree-2007-03-20 p-d4495f87122afadeb081cf88 (context by lk-88bfb069-9fc6-4654-89cf-681963ecfae8)

```text
Artikel 1.De volgende categorieën van gedetacheerde werknemers worden uit het toepassingsgebied van het Hoofdstuk 8 van Titel IV van de programmawet (I) van 27 december 2006 gesloten :
1° De werknemers tewerkgesteld in de sector van het internationaal vervoer van personen of goederen, tenzij deze werknemers cabotageactiviteiten op het Belgisch grondgebied verrichten [1 in een andere sector dan het wegvervoer]1;
2° De werknemers die naar België worden gedetacheerd voor de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaakt van een overeenkomst voor de levering van goederen en die noodzakelijk is voor het in werking stellen van het geleverde goed en die uitgevoerd wordt door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt. Deze afwijking geldt evenwel niet voor activiteiten in de bouwsector, zoals hierna gedefinieerd;
3° De werknemers die als gespecialiseerde technici tewerkgesteld worden door een in het buitenland gevestigde werkgever en naar België komen om dringende onderhoudswerken of dringende reparatiewerken uit te voeren aan machines of apparatuur die door hun werkgever geleverd werden aan de in België gevestigde onderneming in dewelke de reparaties of het onderhoud plaatsvinden, mits hun verblijf nodig voor de activiteiten, niet meer dan 5 dagen per kalendermaand bedraagt;
4° De werknemers die naar België komen voor het bijwonen van wetenschappelijke congressen (...); <KB 2007-08-31/34, art. 1, 1°, 002; Inwerkingtreding : 01-04-2007>
5° De werknemers die naar België komen voor het bijwonen van vergaderingen in beperkte kring, (mits hun aanwezigheid op deze vergaderingen maximum 60 dagen per kalenderjaar niet overschrijdt, met een maximum van 20 opeenvolgende kalenderdagen per vergadering); <KB 2007-08-31/34, art. 1, 2°, 002; Inwerkingtreding : 01-04-2007>
6° De werknemers die door een overheidsdienst worden tewerkgesteld;
7° De werknemers die tewerkgesteld worden door een internationale instelling van publiek recht in België gevestigd en waarvan het statuut geregeld wordt door een in werking getreden verdrag;
8° De leden van een diplomatieke of consulaire zending;
9° De werknemers die in het buitenland verblijven, er tewerkgesteld worden door een in het buitenland gevestigde werkgever en die naar België komen om aan internationale sportwedstrijden deel te nemen evenals de scheidsrechters, begeleiders, officiële vertegenwoordigers, personeelsleden en alle andere personen geaccrediteerd en/of erkend door internationale of nationale sportfederaties, voorzover hun verblijf in het land, nodig voor deze activiteiten, de duur van de sportproef en hoogstens 3 maanden per kalenderjaar niet overschrijdt;
10° De artiesten met internationale faam evenals de begeleiders waarvan de aanwezigheid vereist is voor het schouwspel op voorwaarde dat hun verblijf in België, nodig voor deze activiteiten, niet meer dan 21 dagen per kwartaal bedraagt;
11° De vorsers en de leden van een wetenschappelijk team die in het buitenland verblijven en door een universiteit of een wetenschappelijke instelling gevestigd in het buitenland worden tewerkgesteld, die in België aan een wetenschappelijk programma in een onthaaluniversiteit of een wetenschappelijke instelling deelnemen, op voorwaarde dat hun verblijf, nodig voor deze activiteiten, niet meer dan 3 maanden per kalenderjaar bedraagt.
----------
(1)<KB 2022-07-30/07, art. 2, 008; Inwerkingtreding : 02-02-2022>
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 53. De in artikel 8 bedoelde wekelijkse Article 53. La répartition de la durée
arbeidsduur mag worden gespreid over de zes hebdomadaire des prestations de travail visée à
dagen van de week volgens een akkoord tussen l'article 8 peut s'effectuer sur les six jours de la
de werkgever en de vakbondsafvaardiging in de semaine de commun accord entre l'employeur et la
volgende gevallen: délégation syndicale dans les cas suivants:
• werken die worden beïnvloed door de getijden; • les travaux subissant l'influence des marées;
• werken die, wegens hun bijzondere aard, on- • les travaux qui, en raison de leur nature
derhevig zijn aan onderbrekingen van verschil- particulière, subissent des interruptions de
lende duur; durée variable;
• werken die worden uitgevoerd door gespeciali- • les travaux effectués par des équipes
seerde ploegen voor het onderhoud en de her- spécialisées chargées de procéder à l'entretien
stelling van bedrijfsmaterieel. et à la réparation du matériel d'entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan A défaut d'une délégation syndicale, la répartition
de spreiding bedoeld in lid 1 gebeuren volgens een visée à l'alinéa 1 e r s'effectue de commun accord
akkoord tussen de werkgever en de arbeider. entre l'employeur et l'ouvrier.
```

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 54. In akkoord met de arbeider en mits Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos
verplichte rust op zaterdag voor de arbeider die die obligatoire du samedi pour l'ouvrier au service de
dag ten dienste staat van het cliënteel in de la clientèle ce jour dans les entreprises de négoce
ondernemingen voor de handel in bouwmaterialen. de matériaux de construction.
CAO 22/12/2005 15 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
De aanvraag tôt machtiging moet worden La demande d'autorisation doit être introduite
ingediend bij de voorzitter van net Paritair Comité auprès du président de la Commission paritaire de
voor net Bouwbedrijf door toedoen van een la construction à l'intervention d'une organisation
werkgeversorganisatie die deze collectieve patronale signataire de cette convention collective
arbeidsovereenkomst heeft ondertekend of door de de travail ou directement par l'entreprise
betrokken ondememing rechtstreeks bij middel van intéressée, à l'aide d'un formulaire spécial.
een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaalrust waarvan de duur compensatoire d'une durée équivalente aux
gelijk is aan de op zaterdag gepresteerde uren die heures prestées le samedi octroyée un jour fixe
op een vaste dag in de loop van de volgende week dans le courant de la semaine suivante.
wordt toegekend.
```

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Hoofdstuk 8 - Verlegging van de grenzen Chapitre 8 - Elargissement des limites de
van het begin en het einde van de arbeids- début et de fin de la journée de travail
dag
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-cao-2009-10-08-working-time-amendment p-cbb77b635638f7e296100605 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 2. Deze overeenkomst heeft tôt doel de CAO Article 2. La présente convention a pour objet de
van 22 december 2005 betreffende de modifier la CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie te wijzigen. l'organisation du temps de travail.
```

### pc124-cao-2009-10-08-working-time-amendment p-185983b95ce1a685f9468f56 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre
december 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition
vervangen: suivante:
"Artikel 54. In akkoord met de arbeider en mits "Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire
verplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce
dag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de
ondernemingen voor de handel in bouwmaterialen. construction.
De aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès
bij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la
Bouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation
nisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective
heeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,
ming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.
formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures
is aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une
inhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans
```

### pc124-cao-2009-10-08-working-time-amendment p-dcbce402e73e173f235012f8 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches
hetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un
maandag." lundi."
```

### pc124-cao-2009-10-08-working-time-amendment p-7c3d1b2fc7316ae46e927bf6 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r
1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des
en dezelfde opzeggingsmodaliteiten als de modalités de préavis identiques à la convention
collectieve arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Wijziging arbeidstijdorganisatie - CAO - 08/10/2009 - CCT - Modification organisation temps de travail - 1
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2508c7e43975513fcf6270e4 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 DECEMBER 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-9afaa515fc4c689bd0e3cc7a (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-4ff111a395ef8108b12423c4 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 december 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-170e5d5eb1ec0ea4b82c41d5 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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
Inhoudstafel van 23 januari 2024
Numac : 2023206413
2023206413
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-1c41607ea0aa0faa98ff19c6 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-70c34d53e1085a923e1f6011 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 4. Artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 (Arbeidstijdorganisatie), ingevoegd bij de collectieve arbeidsovereenkomst van 12 juni 2014 (Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf) wordt vervangen door de volgende bepaling :
"Art. 53bis. Bij afwijking van artikel 4, 2° van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, is het toegestaan om in de ondernemingen zoals bedoeld in artikel 1 op zaterdag studenten te werk te stellen. Deze tewerkstelling heeft plaats overeenkomstig de regels betreffende de tewerkstelling van studenten, meer bepaald met betrekking tot de veiligheidsreglementering. Een afzonderlijke collectieve arbeidsovereenkomst regelt de procedureregels en de bijzondere voorwaarden voor deze tewerkstelling.".
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-bc696f8ead638c1101099069 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 5. Artikel 54 van de collectieve arbeidsovereenkomst van 22 december 2005 (Arbeidstijdorganisatie), vervangen bij de collectieve arbeidsovereenkomst van 8 oktober 2009 (wijziging van de collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie - registratienummer 96322/CO/124), wordt aangevuld met het volgende lid :
"Via een specifieke machtiging kan ook afgeweken worden van de verplichte rust op zaterdag voor levering van bouwmaterialen (levering stortklaar beton uitgezonderd). De specifieke machtiging wordt verleend via dezelfde procedure en onder dezelfde voorwaarden als voor de arbeiders die op zaterdag ten dienste staan van het cliënteel, zoals bepaald in het 2de en 3de lid van dit artikel. De arbeiders die ten dienste staan van het cliënteel op zaterdag en tewerkgesteld in bedrijven, bedoeld in artikel 1, die effectief op zaterdag leveren, moeten minimaal het loon van categorie II ontvangen.".
HOOFDSTUK IV. - Wijziging van de collectieve arbeidsovereenkomst van 11 september 2014
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-5564e5bcf0aaf1a7edf03b8c (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 7. Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd. Dit artikel luidt als volgt :
"Art. 8bis. Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-19d76d8d6c7e89ed79ec3554 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 juli 2023. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 december 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2041d9f2eef38fbfa6259bbb (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-01-23&lg_txt=n&numac_search=2023206413 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024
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

### pc124-cao-2005-12-22-working-time p-5b77162bfc7da18e4d89a2bc (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Bouwbedrijf;
op vraag van het Fonds voor Bestaanszekerheid van de Werkiieden uit het
Bouwbedrijf bijkomende inlichtingen en bewijsstukken overte maken
waardoor het Fonds de toekenning van de inhaalrust kan controleren;
deze door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
goedgekeurde toetredingsakte bij het arbeidsreglement van de
ondememing te voegen.
5. Biilagen
Ondergetekende voegt documenten als bijlage bij deze toetredingsakte
waaronder:
• Het register voor opmerkingen dat gedurende de bij punt 4.1.2. bedoelde
raadplegingsperiode ter beschikking van de arbeiders moet worden
gehouden.
• Een kopie van de normale uurregelingen die in de ondememing worden
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de flexibele arbeidsweek.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
```

### pc124-cao-2005-12-22-working-time p-47718499be6e106598612797 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
9
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds
voor Bestaanszekerheid van de Werkiieden uit het Bouwbedrijf.
COMMISSION PARITAIRE DE LA CONSTRUCTION
CONVENTION COLLECTIVE D'ADHESION AU
REGIME DES 10 HEURES PAR JOUR1
2
Convention d'adhésion du de
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée en double
exemplaire (original et copie certifiée conforme par l'employeur), pour approbation par le
Comité restreint de la Commission paritaire de la Construction, au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2005-12-22-working-time p-163b043f0fe9e6f24d81a87f (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 1 e r . La présente convention collective de travail est conclue entre :
• L'entreprise :
- domicile ou siège social :
- code postal : commune :
- téléphone :
- numéro d'immatriculation à l'O.N.S.S. :
- occupant travailleurs (ouvriers et employés) au 30 juin de l'année
précédant celle de l'adhésion.
- représentée par
(nom et fonction)
• et les organisations représentatives des travailleurs suivantes :3
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
C.C.T. du 22 décembre 2005 - organisation du temps de travail.
Date de la conclusion de la convention d'adhésion dans l'entreprise
La présente convention doit être signée par un représentant de chacune des organisations syndicales siégeant
```

### pc124-cao-2005-12-22-working-time p-a29b2327e3041d1a70a4158a (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 10. La présente convention d'adhésion entre en vigueur le
et prend fin le '.
* C'est-à-dire deux heures de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
' A défaut d'autre choix, la période à indiquer est celle qui s'étend du 1°' avril au 31 mars de l'année qui suit
(
' Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction
' La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins l'application du
régime pendant la période d'application de 12 mois visée à l'article 7 de la présente convention. La durée de
validité de la convention d'adhésion peut être fixée de manière à permettre l'application du régime pendant une
deuxième période d'application de 12 mois
Cette convention est conclue sous réserve d'approbation par le Comité restreint de la
Commission paritaire.
Les parties signataires :
• Pour l'entreprise :
(nom)
(fonction)
(signature)
Pour chacune des organisations syndicales :
(nom)
```

### pc124-cao-2005-12-22-working-time p-aa71a0d004c830cdef6ce7f9 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
(fonction)
(signature)
. (nom)
. (fonction)
(signature)
. (nom)
. (fonction)
(signature)
•r
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES
10 HEURES PAR JOUR2
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité
restreint de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
```

### pc124-cao-2005-12-22-working-time p-e1297cc310db6995d5e095e5 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
construction.
5. Annexes
Le soussigné joint documents en annexe au présent acte d'adhésion,
dont:
• le registre d'observations mis à la disposition des ouvriers durant la procédure
de consultation visée au point 4.1. ci-avant;
• une copie des horaires normaux applicables dans l'entreprise;
• une copie du document visé au point 2.5. ci-avant relatif aux différents
horaires de travail applicables dans l'entreprise en exécution du régime
sectoriel des 10 heures par jour.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à Je
(signature et identité de l'employeur ou de son délégué)
8
C.C.T. du 22 décembre 2005 - organisation du temps de travail
9
Ces documents peuvent être obtenus auprès des organisations d'employeurs du secteur de la construction ou
auprès du Fonds de Sécurité d'Existence des ouvriers de la construction.
COMMISSION PARITAIRE DE LA CONSTRUCTION
CONVENTION COLLECTIVE D'ADHESION AU REGIME
```

### pc124-cao-2005-12-22-working-time p-4717ae0f5e3fd94d283e4f3b (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
SECTORIEL DES 9 HEURES PAR JOUR - SEMAINE DE
TRAVAIL FLEXIBLE1
2
Convention d'adhésion du de
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée
en double exemplaire (original et copie certifiée conforme par l'employeur), pour
approbation par le Comité restreint de la Commission paritaire de la Construction,
au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2005-12-22-working-time p-bd1cb24781e116e67b1232a0 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 1er. La présente convention collective de travail est conclue entre :
• L'eniieprjse :
- domicile ou siège social :
- code postal : commune :
- téléphone :
- numéro d'immatriculation à l'O.N.S.S. :
- occupant travailleurs (ouvriers et employés) au 30 juin de ...
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes :3
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
\ CC T. du 22 décembre 2005 - Organisation du temps de travail.
' Date de la conclusion de la convention d'adhésion dans l'entreprise.
La présente convention doit être signée par un représentant de chacune des organisations syndicales
```

### pc124-cao-2005-12-22-working-time p-40b659c68b8696254e2e6fc6 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 10. La présente convention d'adhésion entre en vigueur le
7
et prend fin le .
Cette convention est conclue sous réserve d'approbation par le Comité restreint de la
Commission paritaire.
Les parties signataires :
• Pour l'entreprise :
(nom)
(fonction)
(signature)
• Pour chacune des organisations syndicales :
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
```

### pc124-cao-2005-12-22-working-time p-6659d7a48c2b2e4415c92d90 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
La durée de validité de la convention d'adhésion doit être fixée de manière à permettre au moins
l'application du régime pendant la période d'application de 12 mois visée à l'article 7 de la présente
convention. La durée de validité de la convention d'adhésion peut être fixée de manière à permettre
l'application du régime pendant une deuxième période d'application de 12 mois
COMMISSION PARITAIRE DE LA CONSTRUCTION
ACTE D'ADHESION1 AU REGIME SECTORIEL DES 9 HEURES PAR
JOUR - SEMAINE DE TRAVAIL FLEXIBLE2
3
Acte d'adhésion du de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1. Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
Code postal: Commune:
```

### pc124-cao-2005-12-22-working-time p-8d43180c1e291ba7b813dab0 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f, lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Téléphone:
Identité de l'employeur4:
Fonction:
Numéro d'immatriculation à l'O.N.S.S.:
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion):
2. Introduction du régime sectoriel de la semaine de travail flexible
2.1. Régime applicable
• En application du régime sectoriel de la semaine de travail flexible, la
durée hebdomadaire normale de travail de 40 heures peut être
augmentée à concurrence d'un nombre maximum de 5 heures.
• Le crédit hebdomadaire d'heures complémentaires est utilisé au cours
des journées du lundi au vendredi, à raison d'une heure
complémentaire par jour au maximum5.
• La durée hebdomadaire moyenne de travail de 40 heures est
respectée sur une base annuelle par l'octroi de jours de repos
1
Ce modèle d'acte d'adhésion ne peut être utilisé que par les entreprises de construction n'ayant pas de
délégation syndicale et occupant moins de 50 travailleurs au 30 juin de l'année qui précède celle de l'adhésion.
•^ C.C.T du 22 décembre 2005 - organisation du temps de travail.
```

### pc124-cao-2005-12-22-working-time p-4086460974e7c83b50a0f149 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Article 9. L'employeur s'engage:
1. A maintenir le volume d'emploi dans l'entreprise pendant la durée de validité de la
présente convention d'adhésion.
2. A établir les états mensuels de prestations(1 conformément à l'article 52 de la convention
collective de travail du 22 décembre 2005;
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-13557efdf521117ee6a05f38 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par la
elementen bevat. présente convention.
```

### pc124-cao-2005-12-22-working-time p-c53ebad1717a1858902885b9 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel- § 2. Pendant 8 jours à dater de la communication
de overhandiging, houdt de werkgever een register visée à l'alinéa 1 e r , l'employeur tient à la
ter beschikking van de arbeiders waarin ze hun disposition des ouvriers un registre où ceux-ci
opmerkingen kunnen optekenen. peuvent consigner leurs observations.
Gedurende deze termijn van 8 dagen kan de ar- Pendant ce même délai de 8 jours, l'ouvrier ou son
beider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de Inspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
```

### pc124-cao-2005-12-22-working-time p-b911134c2289928506339b79 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 3. Na afloop van de bij paragraaf 2 bedoelde § 3. Au terme du délai de 8 jours visé au
termijn van 8 dagen: paragraphe 2, l'employeur:
• tekent en dagtekent de werkgever de toetre- • signe et date l'acte d'adhésion;
dingsakte;
CAO 22/12/2005 11 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 e r se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2005-12-22-working-time p-3209e39e5276e8fa2f40dc0f (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 43. § 1. Voor de ondernemingen bedoeld in Article 43. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-a416e801-8d78-4757-b7c6-e2abd361665f)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-barema-b-2026-02-01 p-41f9bc2b728af4408dbd4550 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
1,0000 7,1500 0,0619* 0,1000* 0,1579
2,0000 14,3000 0,1238* 0,2000* 0,3158
3,0000 14,3000 0,1857* 0,3000* 0,4737
4,0000 14,3000 0,2476* 0,4000* 0,6316
5,0000 14,3000 0,3095* 0,5000* 0,7895
6,0000 14,3000 0,3714* 0,6000* 0,9474
7,0000 14,9000 0,4333* 0,7000* 1,1053
8,0000 15,5000 0,4952* 0,8000* 1,2632
```

### pc124-barema-b-2026-02-01 p-79957891e2a623ed46d076e8 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
9,0000 16,1500 0,5571* 0,9000* 1,4211
10,0000 16,8000 0,6190 1,0000 1,5790
11,0000 17,3500 0,6809 1,1000 1,7369
12,0000 17,9000 0,7428 1,2000 1,8948
13,0000 18,4500 0,8047 1,3000 2,0527
14,0000 19,0000 0,8666 1,4000 2,2106
15,0000 19,5000 0,9285 1,5000 2,3685
16,0000 20,0000 0,9904 1,6000 2,5264
17,0000 21,1000 1,0523 1,7000 2,6843
18,0000 22,2000 1,1142 1,8000 2,8422
19,0000 22,7500 1,1761 1,9000 3,0001
20,0000 23,3000 1,2380 2,0000 3,1580
21,0000 23,8000 1,2999 2,1000 3,3159
22,0000 24,3000 1,3618 2,2000 3,4738
23,0000 24,9000 1,4237 2,3000 3,6317
24,0000 25,5000 1,4856 2,4000 3,7896
25,0000 26,0000 1,5475 2,5000 3,9475
26,0000 26,5000 1,6094 2,6000 4,1054
27,0000 27,0000 1,6713 2,7000 4,2633
28,0000 27,5000 1,7332 2,8000 4,4212
```

### pc124-barema-b-2026-02-01 p-82bf36008540b385a5f796e3 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
29,0000 28,0000 1,7951 2,9000 4,5791
30,0000 28,5000 1,8570 3,0000 4,7370
31,0000 29,0000 1,9189 3,1000 4,8949
32,0000 29,5000 1,9808 3,2000 5,0528
33,0000 30,2500 2,0427 3,3000 5,2107
34,0000 31,0000 2,1046 3,4000 5,3686
35,0000 32,0000 2,1665 3,5000 5,5265
36,0000 33,0000 2,2284 3,6000 5,6844
37,0000 33,0000 2,2903 3,7000 5,8423
38,0000 33,0000 2,3522 3,8000 6,0002
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
```

### pc124-barema-b-2026-02-01 p-9bcba660b8f3d47691ad240b (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
39,0000 33,5000 2,4141 3,9000 6,1581
40,0000 34,0000 2,4760 4,0000 6,3160
41,0000 34,5000 2,5379 4,1000 6,4739
42,0000 35,0000 2,5998 4,2000 6,6318
43,0000 36,0000 2,6617 4,3000 6,7897
44,0000 37,0000 2,7236 4,4000 6,9476
45,0000 37,7500 2,7855 4,5000 7,1055
46,0000 38,5000 2,8474 4,6000 7,2634
47,0000 39,0000 2,9093 4,7000 7,4213
48,0000 39,5000 2,9712 4,8000 7,5792
49,0000 40,0000 3,0331 4,9000 7,7371
50,0000 40,5000 3,0950 5,0000 7,8950
51,0000 41,0000 3,1569 5,1000 8,0529
52,0000 41,5000 3,2188 5,2000 8,2108
53,0000 42,0000 3,2807 5,3000 8,3687
54,0000 42,5000 3,3426 5,4000 8,5266
55,0000 43,0000 3,4045 5,5000 8,6845
56,0000 43,5000 3,4664 5,6000 8,8424
```

### pc124-barema-b-2026-02-01 p-a9b4e5aecc6b478bdba86f78 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
57,0000 44,5000 3,5283 5,7000 9,0003
58,0000 45,5000 3,5902 5,8000 9,1582
59,0000 45,5000 3,6521 5,9000 9,3161
60,0000 45,5000 4,0560 6,3600 9,4740
61,0000 46,7500 4,1236 6,4660 9,6319
62,0000 48,0000 4,1912 6,5720 9,7898
63,0000 48,0000 4,2588 6,6780 9,9477
64,0000 48,0000 4,3264 6,7840 10,1056
65,0000 48,0000 4,3940 6,8900 10,2635
66,0000 48,0000 4,4616 6,9960 10,4214
67,0000 48,0000 4,5292 7,1020 10,5793
68,0000 48,0000 4,5968 7,2080 10,7372
69,0000 49,5000 4,6644 7,3140 10,8951
70,0000 51,0000 4,7320 7,4200 11,0530
71,0000 51,0000 4,7996 7,5260 11,2109
72,0000 51,0000 4,8672 7,6320 11,3688
73,0000 52,0000 4,9348 7,7380 11,5267
74,0000 53,0000 5,0024 7,8440 11,6846
75,0000 53,0000 5,0700 7,9500 11,8425
76,0000 53,0000 5,1376 8,0560 12,0004
```

### pc124-barema-b-2026-02-01 p-48f594680d0669478015a577 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
77,0000 54,5000 5,2052 8,1620 12,1583
78,0000 56,0000 5,4600 8,4630 12,3162
79,0000 56,0000 5,5300 8,5715 12,4741
80,0000 56,0000 5,6000 8,6800 12,6320
81,0000 57,5000 5,6700 8,7885 12,7899
82,0000 59,0000 5,7400 8,8970 12,9478
83,0000 59,0000 5,8100 9,0055 13,1057
84,0000 59,0000 5,8800 9,1140 13,2636
```

### pc124-barema-b-2026-02-01 p-ba363d14391a0769709a6175 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
85,0000 59,0000 5,9500 9,2225 13,4215
86,0000 59,0000 6,0200 9,3310 13,5794
87,0000 60,0000 6,0900 9,4395 13,7373
88,0000 61,0000 6,1600 9,5480 13,8952
89,0000 61,0000 6,2300 9,6565 14,0531
90,0000 61,0000 6,3000 9,7650 14,2110
91,0000 61,0000 6,3700 9,8735 14,3689
92,0000 61,0000 6,4400 9,9820 14,5268
93,0000 62,0000 6,5100 10,0905 14,6847
94,0000 63,0000 6,5800 10,1990 14,8426
95,0000 63,0000 6,6500 10,3075 15,0005
96,0000 63,0000 6,7200 10,4160 15,1584
97,0000 64,0000 6,7900 10,5245 15,3163
98,0000 65,0000 6,8600 10,6330 15,4742
99,0000 65,0000 6,9300 10,7415 15,6321
100,0000 65,0000 7,0000 10,8500 15,7900
101,0000 65,0000 7,0700 10,9585 15,9479
102,0000 65,0000 7,1400 11,0670 16,1058
103,0000 66,0000 7,2100 11,1755 16,2637
104,0000 67,0000 7,5296 11,5440 16,4216
```

### pc124-barema-b-2026-02-01 p-f3e75c22e84083708091b13a (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
105,0000 68,0000 7,6020 11,6550 16,5795
106,0000 69,0000 7,6744 11,7660 16,7374
107,0000 69,0000 7,7468 11,8770 16,8953
108,0000 69,0000 7,8192 11,9880 17,0532
109,0000 69,0000 7,8916 12,0990 17,2111
110,0000 69,0000 7,9640 12,2100 17,3690
111,0000 69,0000 8,0364 12,3210 17,5269
112,0000 69,0000 8,1088 12,4320 17,6848
113,0000 71,0000 8,1812 12,5430 17,8427
114,0000 73,0000 8,2536 12,6540 18,0006
115,0000 73,0000 8,3260 12,7650 18,1585
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
```

### pc124-barema-b-2026-02-01 p-954638b85775d01466dce50e (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
116,0000 73,0000 8,3984 12,8760 18,3164
117,0000 73,0000 8,4708 12,9870 18,4743
118,0000 73,0000 8,5432 13,0980 18,6322
119,0000 73,0000 8,6156 13,2090 18,7901
120,0000 73,0000 8,6880 13,3200 18,9480
121,0000 74,5000 8,7604 13,4310 19,1059
122,0000 76,0000 8,8328 13,5420 19,2638
123,0000 76,0000 8,9052 13,6530 19,4217
124,0000 76,0000 8,9776 13,7640 19,5796
125,0000 76,0000 9,0500 13,8750 19,7375
126,0000 76,0000 9,1224 13,9860 19,8954
127,0000 76,0000 9,1948 14,0970 20,0533
128,0000 76,0000 9,2672 14,2080 20,2112
129,0000 77,5000 9,3396 14,3190 20,3691
130,0000 79,0000 10,0490 15,1060 20,5270
131,0000 80,5000 10,1263 15,2222 20,6849
132,0000 82,0000 10,2036 15,3384 20,8428
```

### pc124-barema-b-2026-02-01 p-591cf406484acf078e008459 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
133,0000 82,0000 10,2809 15,4546 21,0007
134,0000 82,0000 10,3582 15,5708 21,1586
135,0000 82,0000 10,4355 15,6870 21,3165
136,0000 82,0000 10,5128 15,8032 21,4744
137,0000 82,0000 10,5901 15,9194 21,6323
138,0000 82,0000 10,6674 16,0356 21,7902
139,0000 83,5000 10,7447 16,1518 21,9481
140,0000 85,0000 10,8220 16,2680 22,1060
141,0000 85,0000 10,8993 16,3842 22,2639
142,0000 85,0000 10,9766 16,5004 22,4218
143,0000 85,0000 11,0539 16,6166 22,5797
144,0000 85,0000 11,1312 16,7328 22,7376
145,0000 85,0000 11,2085 16,8490 22,8955
146,0000 85,0000 11,2858 16,9652 23,0534
147,0000 86,5000 11,3631 17,0814 23,2113
148,0000 88,0000 11,4404 17,1976 23,3692
149,0000 88,0000 11,5177 17,3138 23,5271
150,0000 88,0000 11,5950 17,4300 23,6850
151,0000 88,0000 11,6723 17,5462 23,8429
152,0000 88,0000 11,7496 17,6624 24,0008
```

### pc124-barema-b-2026-02-01 p-673198e057bcd65bd5d3cbc9 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
153,0000 88,0000 11,8269 17,7786 24,1587
154,0000 88,0000 11,9042 17,8948 24,3166
155,0000 91,0000 11,9815 18,0110 24,4745
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
156,0000 94,0000 12,7608 18,8604 24,6324
157,0000 94,0000 12,8426 18,9813 24,7903
158,0000 94,0000 12,9244 19,1022 24,9482
159,0000 94,0000 13,0062 19,2231 25,1061
160,0000 94,0000 13,0880 19,3440 25,2640
```

### pc124-barema-b-2026-02-01 p-6c8d051bd67bc89e2621d178 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
161,0000 94,0000 13,1698 19,4649 25,4219
162,0000 94,0000 13,2516 19,5858 25,5798
163,0000 96,0000 13,3334 19,7067 25,7377
164,0000 98,0000 13,4152 19,8276 25,8956
165,0000 98,0000 13,4970 19,9485 26,0535
166,0000 98,0000 13,5788 20,0694 26,2114
167,0000 98,0000 13,6606 20,1903 26,3693
168,0000 98,0000 13,7424 20,3112 26,5272
169,0000 99,5000 13,8242 20,4321 26,6851
170,0000 101,0000 13,9060 20,5530 26,8430
171,0000 101,0000 13,9878 20,6739 27,0009
172,0000 101,0000 14,0696 20,7948 27,1588
173,0000 101,0000 14,1514 20,9157 27,3167
174,0000 101,0000 14,2332 21,0366 27,4746
175,0000 102,5000 14,3150 21,1575 27,6325
176,0000 104,0000 14,3968 21,2784 27,7904
177,0000 104,0000 14,4786 21,3993 27,9483
178,0000 104,0000 14,5604 21,5202 28,1062
179,0000 104,0000 14,6422 21,6411 28,2641
180,0000 104,0000 14,7240 21,7620 28,4220
```

### pc124-barema-b-2026-02-01 p-793f29a23ca0b6beb7460cdb (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
181,0000 104,0000 14,8058 21,8829 28,5799
182,0000 104,0000 14,8876 22,0038 28,7378
183,0000 105,5000 14,9694 22,1247 28,8957
184,0000 107,0000 15,0512 22,2456 29,0536
185,0000 107,0000 15,1330 22,3665 29,2115
186,0000 107,0000 15,2148 22,4874 29,3694
187,0000 107,0000 15,2966 22,6083 29,5273
188,0000 107,0000 15,3784 22,7292 29,6852
189,0000 107,0000 15,4602 22,8501 29,8431
190,0000 107,0000 15,5420 22,9710 30,0010
191,0000 108,5000 15,6238 23,0919 30,1589
192,0000 110,0000 15,7056 23,2128 30,3168
193,0000 110,0000 15,7874 23,3337 30,4747
194,0000 110,0000 15,8692 23,4546 30,6326
195,0000 110,0000 15,9510 23,5755 30,7905
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
```

### pc124-barema-b-2026-02-01 p-6574bb8cbbcff977c408477c (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
196,0000 110,0000 16,0328 23,6964 30,9484
197,0000 110,0000 16,1146 23,8173 31,1063
198,0000 110,0000 16,1964 23,9382 31,2642
199,0000 111,5000 16,2782 24,0591 31,4221
200,0000 113,0000 16,3600 24,1800 31,5800
201,0000 113,0000 16,4418 24,3009 31,7379
202,0000 113,0000 16,5236 24,4218 31,8958
203,0000 113,0000 16,6054 24,5427 32,0537
204,0000 113,0000 16,6872 24,6636 32,2116
205,0000 113,0000 16,7690 24,7845 32,3695
206,0000 113,0000 16,8508 24,9054 32,5274
207,0000 114,5000 16,9326 25,0263 32,6853
208,0000 116,0000 17,5552 25,7088 32,8432
```

### pc124-barema-b-2026-02-01 p-6edce93f855e1fdfea07fdec (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
209,0000 117,5000 17,6396 25,8324 33,0011
210,0000 119,0000 17,7240 25,9560 33,1590
211,0000 119,0000 17,8084 26,0796 33,3169
212,0000 119,0000 17,8928 26,2032 33,4748
213,0000 119,0000 17,9772 26,3268 33,6327
214,0000 119,0000 18,0616 26,4504 33,7906
215,0000 119,0000 18,1460 26,5740 33,9485
216,0000 119,0000 18,2304 26,6976 34,1064
217,0000 121,0000 18,3148 26,8212 34,2643
218,0000 123,0000 18,3992 26,9448 34,4222
219,0000 123,0000 18,4836 27,0684 34,5801
220,0000 123,0000 18,5680 27,1920 34,7380
221,0000 123,0000 18,6524 27,3156 34,8959
222,0000 123,0000 18,7368 27,4392 35,0538
223,0000 124,5000 18,8212 27,5628 35,2117
224,0000 126,0000 18,9056 27,6864 35,3696
225,0000 126,0000 18,9900 27,8100 35,5275
226,0000 126,0000 19,0744 27,9336 35,6854
227,0000 126,0000 19,1588 28,0572 35,8433
228,0000 126,0000 19,2432 28,1808 36,0012
```

### pc124-barema-b-2026-02-01 p-a97418fae241b67ae94f16ab (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
229,0000 126,0000 19,3276 28,3044 36,1591
230,0000 126,0000 19,4120 28,4280 36,3170
231,0000 127,5000 19,4964 28,5516 36,4749
232,0000 129,0000 19,5808 28,6752 36,6328
233,0000 129,0000 19,6652 28,7988 36,7907
234,0000 129,0000 19,7496 28,9224 36,9486
235,0000 129,0000 19,8340 29,0460 37,1065
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
236,0000 129,0000 19,9184 29,1696 37,2644
```

### pc124-barema-b-2026-02-01 p-6c80dcf120b61694b61a7f09 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
237,0000 129,0000 20,0028 29,2932 37,4223
238,0000 129,0000 20,0872 29,4168 37,5802
239,0000 130,5000 20,1716 29,5404 37,7381
240,0000 132,0000 20,2560 29,6640 37,8960
241,0000 132,0000 20,3404 29,7876 38,0539
242,0000 132,0000 20,4248 29,9112 38,2118
243,0000 132,0000 20,5092 30,0348 38,3697
244,0000 132,0000 20,5936 30,1584 38,5276
245,0000 133,5000 20,6780 30,2820 38,6855
246,0000 135,0000 20,7624 30,4056 38,8434
247,0000 135,0000 20,8468 30,5292 39,0013
248,0000 135,0000 20,9312 30,6528 39,1592
249,0000 135,0000 21,0156 30,7764 39,3171
250,0000 135,0000 21,1000 30,9000 39,4750
251,0000 135,0000 21,1844 31,0236 39,6329
252,0000 135,0000 21,2688 31,1472 39,7908
253,0000 136,5000 21,3532 31,2708 39,9487
254,0000 138,0000 21,4376 31,3944 40,1066
255,0000 138,0000 21,5220 31,5180 40,2645
256,0000 138,0000 21,6064 31,6416 40,4224
```

### pc124-barema-b-2026-02-01 p-bf08a80364551377f3d64ce0 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
257,0000 138,0000 21,6908 31,7652 40,5803
258,0000 138,0000 21,7752 31,8888 40,7382
259,0000 139,5000 21,8596 32,0124 40,8961
260,0000 141,0000 22,5680 32,7860 41,0540
261,0000 143,0000 22,6548 32,9121 41,2119
262,0000 145,0000 22,7416 33,0382 41,3698
263,0000 145,0000 22,8284 33,1643 41,5277
264,0000 145,0000 22,9152 33,2904 41,6856
265,0000 145,0000 23,0020 33,4165 41,8435
266,0000 145,0000 23,0888 33,5426 42,0014
267,0000 145,0000 23,1756 33,6687 42,1593
268,0000 145,0000 23,2624 33,7948 42,3172
269,0000 146,5000 23,3492 33,9209 42,4751
270,0000 148,0000 23,4360 34,0470 42,6330
271,0000 148,0000 23,5228 34,1731 42,7909
272,0000 148,0000 23,6096 34,2992 42,9488
273,0000 148,0000 23,6964 34,4253 43,1067
274,0000 148,0000 23,7832 34,5514 43,2646
275,0000 149,5000 23,8700 34,6775 43,4225
CONSTRUCTION/BOUW - PC/CP 124
```

### pc124-barema-b-2026-02-01 p-97c45b44e5d9cad22459afb5 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
276,0000 151,0000 23,9568 34,8036 43,5804
277,0000 151,0000 24,0436 34,9297 43,7383
278,0000 151,0000 24,1304 35,0558 43,8962
279,0000 151,0000 24,2172 35,1819 44,0541
280,0000 151,0000 24,3040 35,3080 44,2120
281,0000 151,0000 24,3908 35,4341 44,3699
282,0000 151,0000 24,4776 35,5602 44,5278
283,0000 152,5000 24,5644 35,6863 44,6857
284,0000 154,0000 24,6512 35,8124 44,8436
```

### pc124-barema-b-2026-02-01 p-ec913d022a68deec6a3f4a41 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
285,0000 154,0000 24,7380 35,9385 45,0015
286,0000 154,0000 24,8248 36,0646 45,1594
287,0000 154,0000 24,9116 36,1907 45,3173
288,0000 154,0000 24,9984 36,3168 45,4752
289,0000 154,0000 25,0852 36,4429 45,6331
290,0000 154,0000 25,1720 36,5690 45,7910
291,0000 154,0000 25,2588 36,6951 45,9489
292,0000 154,0000 25,3456 36,8212 46,1068
293,0000 154,0000 25,4324 36,9473 46,2647
294,0000 154,0000 25,5192 37,0734 46,4226
295,0000 154,0000 25,6060 37,1995 46,5805
296,0000 154,0000 25,6928 37,3256 46,7384
297,0000 154,0000 25,7796 37,4517 46,8963
298,0000 154,0000 25,8664 37,5778 47,0542
299,0000 154,0000 25,9532 37,7039 47,2121
300,0000 154,0000 26,0400 37,8300 47,3700
301,0000 154,0000 26,1268 37,9561 47,5279
302,0000 154,0000 26,2136 38,0822 47,6858
303,0000 154,0000 26,3004 38,2083 47,8437
304,0000 154,0000 26,3872 38,3344 48,0016
```

### pc124-barema-b-2026-02-01 p-b021eeb544e287aacd4e1067 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
305,0000 154,0000 26,4740 38,4605 48,1595
306,0000 154,0000 26,5608 38,5866 48,3174
307,0000 154,0000 26,6476 38,7127 48,4753
308,0000 154,0000 26,7344 38,8388 48,6332
309,0000 154,0000 26,8212 38,9649 48,7911
310,0000 154,0000 26,9080 39,0910 48,9490
311,0000 154,0000 26,9948 39,2171 49,1069
312,0000 154,0000 27,0816 39,3432 49,2648
313,0000 154,0000 27,1684 39,4693 49,4227
314,0000 154,0000 27,2552 39,5954 49,5806
315,0000 154,0000 27,3420 39,7215 49,7385
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
```

### pc124-barema-b-2026-02-01 p-8916542a499a0ed487181ae2 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
316,0000 154,0000 27,4288 39,8476 49,8964
317,0000 154,0000 27,5156 39,9737 50,0543
318,0000 154,0000 27,6024 40,0998 50,2122
319,0000 154,0000 27,6892 40,2259 50,3701
320,0000 154,0000 27,7760 40,3520 50,5280
321,0000 154,0000 27,8628 40,4781 50,6859
322,0000 154,0000 27,9496 40,6042 50,8438
323,0000 154,0000 28,0364 40,7303 51,0017
324,0000 154,0000 28,1232 40,8564 51,1596
325,0000 154,0000 28,2100 40,9825 51,3175
326,0000 154,0000 28,2968 41,1086 51,4754
327,0000 154,0000 28,3836 41,2347 51,6333
328,0000 154,0000 28,4704 41,3608 51,7912
329,0000 154,0000 28,5572 41,4869 51,9491
330,0000 154,0000 28,6440 41,6130 52,1070
331,0000 154,0000 28,7308 41,7391 52,2649
332,0000 154,0000 28,8176 41,8652 52,4228
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-cao-2005-12-22-working-time p-38e43ef97449a22d00ab782e (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
toegepast.
• Een kopie van het bij punt 2.5. bedoelde document i.v.m. de verschillende
uurregelingen die in de ondememing toepasbaarzijn in uitvoering van de
sectorale regeling van de 10 uren per dag.
Ik bevestig op mijn eer dat deze verklaring getrouw en volledig is.
Opgemaaktte , op
(Handtekening en identiteit van de werkgever of zijn afgevaardigde).
;
CAO. van 22 december 2005 - Arbeidstijdorganisatie.
9
' Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties
werkgeversorç van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 9 UREN PER PAG - FLEXIBELE
ARBEIDSWEEK1
2
Collectieve toetredingsovereenkomst van van
de onderneming
```

### pc124-cao-2005-12-22-working-time p-1849c5baf5d6db235754f039 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verklaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time p-54ec1d8e8e9b75c45aece36f (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 1. Deze collectieve toetredingsovereenkomst wordt gesloten tussen:
• De ondernemina:
- Woonplaats of sociale zetel:
- Postcode: Gemeente:
- Telefoon:
- Inschrijvingsnummer R.S.Z.:
- Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni van
het aan detoetreding voorafgaande jaar:
- Vertegenwoordigd door:
(naam enfunctie)
• en de volgende representatieve vakorganisaties3
- De A.C.V. Bouwen Industrie, vertegenwoordigd door:
(naam en functie)
- De Algemene Centrale, vertegenwoordigd door:
(naam enfunctie)
- De A.C.L.V.B., vertegenwoordigd door:
(naam en functie)
1
C A O . van 22 december 2005 - Arbeidstijdorganisatie.
' Datum waarop de toetredingsovereenkomst in de onderneming wordt ondertekend.
```

### pc124-cao-2005-12-22-working-time p-cf7c66e1a3dbc376f16d5cdb (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Deze overeenkomst moet worden ondertekend door een vertegenwoordiger van elk van de vakorganisaties die
zitting hebben in het Paritair Comité voor het Bouwbedrijf en die vertegenwoordigd zijn in de
vakbondsafvaardiging van de onderneming. Bij ontstentenis van een vakbondsafvaardiging moet de
overeenkomst worden ondertekend door een vertegenwoordiger van minstens 2 vakorganisaties die zitting
hebben in het Paritair Comité voor het Bouwbedrijf en die het meest representatief zijn voor het
arbeiderspersoneel van de onderneming.
```

### pc124-cao-2005-12-22-working-time p-d86577e0f8f7fcf818ce6c9e (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst is van toepassing op de onderneming
bedoeld in artikel 1 en op de arbeiders die zij tewerkstelt.
```

### pc124-cao-2005-12-22-working-time p-d9f099b91c976447a678d7f0 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 4. De werkgever zal de regeling bedoeld in artikel 3 van deze overeenkomst
toepassen met inachtneming van de bepalingen van voormelde C.A.O. van 22 december
2005.
```

### pc124-cao-2005-12-22-working-time p-e2db08d34282da7902190d11 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 5. In toepassing van de sectorale regeling van de flexibele arbeidsweek:
1. Mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5 uur worden
verhoogd.
2. Wordt het weekkrediet aan bijkomende uren gebruikt in de loop van maandag tôt vrijdag,
ten belope van maximum één bijkomend uur per dag4.
3. Wordt de gemiddelde wekelijkse arbeidsduur van 40 uur op jaarbasis nageleefd door
toekenning van betaalde rustdagen.
4. Worden de rustdagen toegekend zodra één of meerdere dagen of perioden van slecht
weer of gebrek aan werk voorkomen die, indien er geen rustdagen waren geweest, de
tijdelijke werkloosheid van de arbeiders waarop de regeling van toepassing is, zou
hebben gerechtvaardigd.
5. Worden de bijkomende uren betaald aan het normale uurloon van de betrokken arbeider.
Het loon voor de bijkomende uren wordt betaald op het ogenblik dat de inhaalrust wordt
toegekend.
```

### pc124-cao-2005-12-22-working-time p-d050abf11ea8d4ea91c1eae8 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 6. De verschillende uurregelingen die in toepassing van de sectorale regeling van de
flexibele arbeidsweek in de onderneming kunnen worden toegepast, zijn in een document
opgenomen dat wordt toegevoegd aan deze overeenkomst. Dit document vermeldt
eveneens de normale uurregelingen die in de onderneming van toepassing zijn.
```

### pc124-cao-2005-12-22-working-time p-3ba15eca58d433cf80044346 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 7. De période van 12 maanden waarbinnen de gemiddelde wekelijkse arbeidsduur
5
van 40 uur moet worden nageleefd, loopt van tôt .
```

### pc124-cao-2005-12-22-working-time p-54cefeb0979dbce8e3a684c4 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 8. Deze toetredingsovereenkomst wordt, na goedkeuring door het Beperkt Comité
van het Paritair Comité, samen met de in artikel 6 bedoelde bijlage, bij het arbeidsreglement
van de onderneming gevoegd.
```

### pc124-cao-2005-12-22-working-time p-c9f442b0abdf03a5b4927ceb (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 9. De werkgever verbindt zich ertoe:
1. de wettelijke regeling van de flexibele arbeidsweek (art. 20bis van de wet van 16/03/1971)
niet toe te passen tijdens de geldigheidsduur van deze toetredingsovereenkomst;
2. het tewerkstellingspeil in de onderneming te behouden tijdens de geldigheidsduur van
deze toetredingsovereenkomst;
3. de maandelijkse prestatiestaten6 op te maken en elke maand op te sturen naar het Fonds
voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf;
4. op vraag van het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
bijkomende inlichtingen en bewijsstukken overte maken waardoor het Fonds de
toekenning van de inhaalrust kan controleren.
4
D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
b
Indien geen andere période wordt gekozen, moet de période gaande van 1 april tôt 31 maart van het volgende
jaar worden ingevuld.
Deze documenten zijn verkrijgbaar bij de werkgeversorganisaties van de bouwsector of bij het Fonds voor
Bestaanszekerheid van de Werklieden uit het Bouwbedrijf.
```

### pc124-cao-2005-12-22-working-time p-a1d4109a1c083e9bbf7cac51 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Artikel 10. Deze toetredingsovereenkomst treedt in werking op en
7
verstrijkt op
Deze overeenkomst is gesloten onder voorbehoud van goedkeuring door het Beperkt Comité
van het Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de ondememinq:
(naam)
(functie)
(handtekening)
• Voor elk van de vakorqanisaties:
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
(naam)
. (functie)
... (handtekening)
```

### pc124-cao-2005-12-22-working-time p-6b2e66618321392ca760a658 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
' De geldigheid van de toetredingsovereenkomst moet zo worden vastgesteld dat de regeling tenminste
gedurende de bij artikel 7 bedoelde toepassingsperiode van 12 maanden kan worden toegepast De
geldigheidsduur van de toetredingsovereenkomst kan ook zo worden vastgesteld dat de regeling gedurende een
tweede toepassingsperiode van 12 maanden kan worden toegepast
z>
PARITAIR COMITE VOOR HET BOUWBEDRUF
TOETREDINGSAKTE 1TOT DE SECTORALE REGELING VAN 9
UREN PER DAG - FLEXIBELE ARBEIDSWEEK2
Toetredingsakte van van de onderneming
Deze toetredingsakte moet behoorlijk ingevuld, gedateerd en ondertekend, in twee
exemplaren (origineel en een door de werkgever voor eensluidend verklaarde kopie), voor
goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, worden
verstuurd naar:
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
1. Identificatie van de werkqever
Naam en voomaam of firmanaam:
Woonplaats of sociale zetel: Straat
```

### pc124-cao-2005-12-22-working-time p-d9c290d7377fcd5f6a5c021c (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
Postcode: Gemeente:
Telefoon:
Identiteit van de werkgever4:
Functie:
Inschrijvingsnummer R.S.Z.:
Aantal aan de R.S.Z. aangegeven werknemers (arbeiders en bedienden) op 30 juni
van het jaar voorafgaand aan de toetreding:
2. Invoerinq van de sectorale regeling van de flexibele arbeidsweek
2.1. Ingevoerde regeling
• In toepassing van de sectorale regeling van de flexibele arbeidsweek
mag de normale wekelijkse arbeidsduur van 40 uur met maximaal 5
uur worden verhoogd.
• Het weekkrediet aan bijkomende uren wordt gebruikt in de loop van
maandag tôt vrijdag, ten belope van maximum één bijkomend uur per
dag 5 .
• De gemiddelde wekelijkse arbeidsduur van 40 uur wordt op jaarbasis
nageleefd doortoekenning van betaalde rustdagen.
Dit model van toetredingsakte kan slechts worden gebruikt door de bouwondernemingen die minder dan 50
werknemers tewerkstellen op 30 juni van het aan de toetreding voorafgaande jaar en die geen
vakbondsafvaardiging hebben.
```

### pc124-cao-2005-12-22-working-time p-66f7e95f05c931c4d4ca0790 (cited by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
l CAO. van 22 december 2005 - arbeidstijdorganisatie
3
Datum waarop de toetredingsakte in de onderneming wordt getekend.
4
Of van zijn afgevaardigde. De identiteit die hier wordt vermeld, moet overeenstemmen met die van de
ondertekenaar op het einde van het formulier.
5
D.w.z. één uur meer dan de in het arbeidsreglement vermelde normale dagelijkse arbeidsduur.
2.2. Vaststellinq van de période voor het naleven van de gemiddelde wekeliikse
arbeidsduur
De période van 12 maanden waarbinnen de gemiddelde wekelijkse
arbeidsduur van 40 uur moet worden nageleefd, loopt van
6
tôt .
2.3. Toekenning inhaalrust
De rustdagen worden toegekend zodra één of meerdere dagen of perioden
van slecht weer of gebrek aan werk voorkomen die, indien er geen rustdagen
waren geweest, de tijdelijke werkloosheid van de arbeiders waarop de
regeling van toepassing is, zou hebben gerechtvaardigd.
2.4. Betaling van het loon voor de bijkomende uren
```

### pc124-cao-2005-12-22-working-time p-a232d4e72596bde805b2a7f4 (context by lk-b9f52ff1-9433-4230-af34-ef4c5945fe34)

```text
De bijkomende uren worden betaald aan het normale uurloon van de
betrokken arbeider. Het loon voor de bijkomende uren wordt betaald op het
ogenblik dat de inhaalrust wordt toegekend.
2.5. Altematieve uurregelingen
De verschillende uurregelingen die in toepassing van de sectorale regeling
van de flexibele arbeidsweek in de ondememing kunnen worden toegepast,
zijn opgenomen in een document dat aan deze akte wordt toegevoegd en
samen met de akte bij het arbeidsreglement wordt gevoegd.
3. Geldigheidsduur van de toetredingsakte:
7
Deze toetredingsakte is geldig van tôt .
Ze is opgesteld onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
4. Bijkomende verklaringen
4.1. De ondergetekende bevestigt:
• dat er in de ondememing geen vakbondsafvaardiging bestaat;
• dat de raadplegingsprocedure van de arbeiders van de ondememing werd
nageleefd overeenkomstig de bepalingen van artikel 42 van de C.A.O. van
22 december2005.
4.2. De onderqetekende verbindt zich ertoe:
```

### pc124-working-time-cao-binding-2010-06-13 p-23b8e09ba284f61f6ec9d16d (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Art. 3. Artikel 54 van de voormelde collectieve arbeidsovereenkomst van 22 december 2005 wordt door volgende bepaling vervangen :
"Art. 54. In akkoord met de arbeider en mits machtiging van het Paritair Comité voor het bouwbedrijf, mag er afgeweken worden van de verplichte rust op zaterdag voor de arbeider die die dag ten dienste staat van het cliënteel in de ondernemingen voor de handel in bouwmaterialen.
De aanvraag tot machtiging moet worden ingediend bij de voorzitter van het Paritair Comité voor het bouwbedrijf door toedoen van een werkgeversorganisatie die deze collectieve arbeidsovereenkomst heeft ondertekend of door de betrokken onderneming rechtstreeks bij middel van een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld heeft recht op een inhaalrust waarvan de duur gelijk is aan de op zaterdag gepresteerde uren. De inhaalrust van gelijke duur wordt toegekend hetzij op een vaste dag in de loop van de volgende week, hetzij, per schijf van 8 uur, in volle dagen op een maandag.".
```

### pc124-working-time-cao-binding-2010-06-13 p-322805a475836fc11b80d51f (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Art. 4. Deze overeenkomst treedt in werking op 1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 13 juni 2010.
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en asielbeleid,
Mevr. J. MILQUET
```

### pc124-working-time-cao-binding-2010-06-13 p-737de68523fec37119a5d17e (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2010-08-20&lg_txt=n&numac_search=2010202987 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 augustus 2010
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

### pc124-working-time-cao-binding-2010-06-13 p-2031ebc62fea449af640983d (cited by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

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
Inhoudstafel van 20 augustus 2010
Numac : 2010202987
2010202987
```

### pc124-working-time-cao-binding-2010-06-13 p-a835917f8a3f460e8d2d99c9 (context by lk-beeeaf8e-832c-4e0d-afe2-508c519f9396)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
13 JUNI 2010. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 8 oktober 2009, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-cao-2011-10-13-conditions p-e55107a8ab6cbc72fc33d770 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
noemer van de breuk gevornnd wordt door de noemer dénominateur utilisé pour le calcul des salaires du tri-
dienstig voor de berekening van de lonen van het mestre précédent.
voorgaand kwartaal.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 10
Het op deze wijze verkregen uurloon, wordt afgerond Le salaire horaire ainsi obtenu, est arrondi jusque
tot op drie decimalen volgens volgende methode: trois décimales par la méthode suivante:
- indien de vierde decimaal gelijk is aan of kleiner - si la quatrième décimale est égale ou inférieure à
dan 4, blijft de derde decimaal ongewijzigd; 4, la troisième décimale reste inchangée;
- indien de vierde decimaal gelijk is aan of hoger si la quatrième décimale est égale ou supérieure
dan 5, wordt de derde decimaal met één eenheid à 5, la troisième décimale est augmentée d'une
vermeerderd. unité.
Hoofdstuk 6 — Verschillende modaliteiten Chapitre 6 — Modalités diverses
```

### pc124-cao-2011-10-13-conditions p-3e29c0be8b5c788a4b5cd25a (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 15. De loonsverhogingen ten gevolge van de Article 15. Les majorations des salaires résultant de
wijzigingen van de minimumlonen en de effectieve la modification des salaires minimum et des salaires
lonen gaan in op de in artikel 4 opgegeven data. effectifs prennent cours aux dates de modification in-
diquées à l'article 4.
Voor de ondernemingen waar de betaalperioden niet Dans les entreprises où les périodes de paie ne
op de eerste dag van de maand beginnen te lopen, prennent pas cours le premier du mois, les adapta-
geldt de regel dat de loonaanpassingen ten gevolge tions de salaires résultant de la liaison à l'indice san-
van de koppeling aan het gezondheidsindexcijfer van té sont applicables à partir de la première période de
kracht worden met ingang van de eerstkomende be- paie débutant après la modification.
taalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de Sans préjudice de ce qui est stipulé à la phrase sui-
werkgever in orde met zijn verplichtingen, zodra hij vante, l'employeur est en règle avec ses obligations
de lonen welke voorkomen in artikel 4 betaalt; de toe- dès qu'il paie les salaires prévus dans l'article 4; l'oc-
kenning van hogere lonen wordt alleén door de werk- troi de salaires supérieurs relève de la seule appré-
gever beoordeeld. ciation de l'employeur.
Zo de werkgever hogere lonen uitkeert, dan moeten Au cas où l'employeur allouerait des salaires supé-
de bij overeenkomst bepaalde verhogingen, inclusief rieurs, les majorations conventionnellement fixées, y
de kwartaalaanpassingen ten gevolge van de kop- compris les adaptations trimestrielles des salaires
peling van de minimumlonen aan het gezondheids- minimums résultant de la liaison à l'indice santé sont
indexcijfer, gevoegd worden bij al de lonen die wer- à ajouter à tous les salaires effectivement payés au
```

### pc124-cao-2011-10-13-conditions p-2d48ef158b3134fc1a7f694a (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
kelijk uitbetaald worden op het ogenblik waarop de moment où la modification survient.
wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een Lorsqu'un ouvrier a obtenu d'un employeur précédent
hoger loon verkregen heeft dan in artikel 4 is vastge- un salaire supérieur à celui prévu dans l'article 4, il
legd, bestaat er voor de nieuwe werkgever geen ver- n'y a pas d'obligation pour le nouvel employeur de lui
plichting hem hetzelfde loon uit te betalen. conférer ce même salaire.
De indienstneming mag bijgevolg altijd geschieden L'embauchage peut donc toujours s'effectuer en ap-
met strikte toepassing van de bedragen die voorko- pliquant strictement les taux figurant dans l'article 4.
men in artikel 4.
De uitbetaling van het loon aan de arbeiders ge- Le paiement du salaire aux ouvriers est effectué
schiedt normaal vôôr het einde van de arbeidsdag normalement avant la fin de la journée de travail au
tijdens dewelke het loon overeenkomstig het arbeids- cours de laquelle la paie a lieu conformément au rè-
reglement wordt betaald. glement de travail.
Onverminderd de bepalingen van de wet van 12 april Sans préjudice des dispositions de la loi du 12 avril
1965 betreffende de bescherming van het loon der 1965 concernant la protection de la rémunération des
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 11
werknemers wordt, in geval van afdanking van een travailleurs, le salaire dû, en cas de licenciement d'un
arbeider, het hem verschuldigde loon vereffend op ouvrier, est réglé à l'intéressé à la fin de la période
het einde van de opzeggingstermijn of uiterlijk binnen de préavis ou, au plus tard, dans les quatre jours qui
vier dagen na het einde van deze termijn. suivent la fin de cette période.
```

### pc124-cao-2014-06-12-wage-scales p-aa88866bd7cee8dae0482d51 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
taal aangepast, rekening houdend met het feit dat de fait que le dénominateur de la fraction est formé du
noemer van de breuk gevormd wordt door de noemer dénominateur utilisé pour le calcul des salaires du tri-
dienstig voor de berekening van de lonen van het mestre précédent.
voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond Le salaire horaire ainsi obtenu, est arrondi jusque
tot op drie decimalen volgens volgende methode: trois décimales par la méthode suivante:
- indien de vierde decimaal gelijk is aan of kleiner - si la quatrième décimale est égale ou inférieure à
dan 4, blijft de derde decimaal ongewijzigd; 4, la troisième décimale reste inchangée;
- indien de vierde decimaal gelijk is aan of hoger - si la quatrième décimale est égale ou supérieure
dan 5, wordt de derde decimaal met één eenheid à 5, la troisième décimale est augmentée d'une
vermeerderd. unité.
Hoofdstuk 4 — Verschillende modaliteiten Chapitre 4 — Modalités diverses
```

### pc124-cao-2014-06-12-wage-scales p-64a517a5a4a1f6a076f1cd83 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 6. De loonsverhogingen ten gevolge van de Article 6. Les majorations des salaires résultant de
wijzigingen van de minimumlonen en de effectieve la modification des salaires minimum et des salaires
lonen gaan in op de in artikel 4 opgegeven datum. effectifs prennent cours à la date indiquée à l'article
4.
Voor de ondernemingen waar de betaalperioden niet Dans les entreprises où les périodes de paie ne
op de eerste dag van de maand beginnen te lopen, prennent pas cours le premier du mois, les adapta-
geldt de regel dat de loonaanpassingen ten gevolge tions de salaires résultant de la liaison à l'indice san-
van de koppeling aan het gezondheidsindexcijfer van té sont applicables à partir de la première période de
kracht worden met ingang van de eerstkomende be- paie débutant après la modification.
taalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de Sans préjudice de ce qui est stipulé à la phrase sui-
werkgever in orde met zijn verplichtingen, zodra hij vante, l'employeur est en règle avec ses obligations
de lonen welke voorkomen in artikel 4 betaalt; de toe- dès qu'il paie les salaires prévus dans l'article 4; l'oc-
kenning van hogere lonen wordt alleen door de werk- troi de salaires supérieurs relève de la seule appré-
gever beoordeeld. ciation de l'employeur.
Zo de werkgever hogere lonen uitkeert, dan moeten Au cas où l'employeur allouerait des salaires supé-
de bij overeenkomst bepaalde verhogingen, inclusief rieurs, les majorations conventionnellement fixées, y
de kwartaalaanpassingen ten gevolge van de kop- compris les adaptations trimestrielles des salaires
peling van de minimumlonen aan het gezondheids- minimums résultant de la liaison à l'indice santé sont
indexcijfer, gevoegd worden bij al de lonen die wer- à ajouter à tous les salaires effectivement payés au
```

### pc124-cao-2014-06-12-wage-scales p-d115634e2d313f82fcc5d572 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
kelijk uitbetaald worden op het ogenblik waarop de moment où la modification survient.
wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een Lorsqu'un ouvrier a obtenu d'un employeur précédent
hoger bon verkregen heeft dan in artikel 4 is vastge- un salaire supérieur à celui prévu dans l'article 4, il
legd, bestaat er voor de nieuwe werkgever geen ver- n'y a pas d'obligation pour le nouvel employeur de lui
plichting hem hetzelfde loon uit te betalen. conférer ce même salaire.
De indienstneming mag bijgevolg altijd geschieden L'embauchage peut donc toujours s'effectuer en ap-
Sectorale loobarema's — CAO — 12/06/2014 — CCT — Barèmes des salaires sectoriels — 3
met strikte toepassing van de bedragen die voorko- pliquant strictement les taux figurant dans l'article 4.
men in artikel 4.
De uitbetaling van het bon aan de arbeiders ge- Le paiement du salaire aux ouvriers est effectué
schiedt normaal v66r het einde van de arbeidsdag normalement avant la fin de la journée de travail au
tijdens dewelke het loon overeenkomstig het arbeids- cours de laquelle la paie a lieu conformément au rè-
reglement wordt betaald. glement de travail.
Onverminderd de bepalingen van de wet van 12 april Sans préjudice des dispositions de la loi du 12 avril
1965 betreffende de bescherming van het bon der 1965 concernant la protection de la rémunération des
werknemers wordt, in geval van afdanking van een travailleurs, le salaire dû, en cas de licenciement d'un
arbeider, het hem verschuldigde bon vereffend op ouvrier, est réglé à l'intéressé à la fin de la période
het einde van de opzeggingstermijn of uiterlijk binnen de préavis ou, au plus tard, dans les quatre jours qui
vier dagen na het einde van deze termijn. suivent la fin de cette période.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-00407e8b060a8b7ea89297ad (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 7. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiders-categorieën);
b) de leeftijd van de jonge arbeiders (zie artikel 9).
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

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
Inhoudstafel van 6 mei 2015
Numac : 2015012048
2015012048
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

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
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### pc124-cao-2011-10-13-conditions p-d1e2aa396eeac74dfa6d3d23 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 34. De werkgever neemt de kosten op zich Article 34. L'employeur prend à sa charge les frais
die verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 18 — Geldigheidsduur Chapitre 18 — Durée de validité
```

### pc124-cao-2011-10-13-conditions p-d46be5e39404138ca48880dd (cited by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 35. Deze CAO treedt in werking op 1 januari Article 35. La présente CCT entre en vigueur le
2011 en vervangt de CAO van 21 juni 2007 betref- 1 er janvier 2011 et remplace la CCT du 21 juin 2007
fende de arbeidsvoorwaarden en de cao van 13 relative aux conditions de travail et la CCT du 13
oktober 2011 betreffende de arbeidsvoorwaarden, octobre 2011 relative aux conditions de travail,
geldig van 1 januari 2009 tot 31 december 2010. valable du 1 janvier 2009 au 31 décembre 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT con-
voor het Bouwbedrijf gesloten CAO's. clues au sein de la Commission Paritaire de la Cons-
truction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij aangete- gnifiée par lettre recommandée, adressée au Prési-
kend schrijven, gericht aan de Voorzitter van het Pa- dent de la Commission Paritaire de la Construction.
ritair Comité voor het Bouwbedrijf.
```

### pc124-cao-2011-10-13-conditions p-67c3598c414a0f595ec91698 (context by lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd)

```text
Artikel 36. In afwijking op artikel 35, 1 ste lid heeft Article 36. Par dérogation à l'article 35, 1 er alinéa,
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 28
```

### pc124-cao-2005-12-22-working-time p-b153d12455d58d2ada9e42d9 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 12. Deze overeenkomst raakt niet aan het Article 12. Cette convention ne porte pas
recht van de bij artikel 1 van deze overeenkomst préjudice au droit qu'ont les entreprises visées à
bedoelde ondernemingen te kiezen voor de l'article 1 e r d'opter pour une application du régime
toepassing van de algemene regeling van de général de la semaine de travail flexible, tel qu'il
flexibele arbeidsweek, zoals georganiseerd door est organisé par les dispositions de l'article 20bis
de bepalingen van artikel 20bis van de arbeidswet de la loi sur le travail du 16 mars 1971.
van 16 maart 1971.
Afdeling 2. Sectorale regeling Section 2. Régime sectoriel
Onderafdeling 1. Principe Sous-section 1. Principe
```

### pc124-cao-2005-12-22-working-time p-6c388900dec589d2c7826aa3 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 13. De sectorale regeling van de flexibele Article 13. Le régime sectoriel de la semaine de
arbeidsweek die door deze collectieve arbeids- travail flexible a pour objectifs de réduire le nombre
overeenkomst wordt geregeld, beoogt de de journées de chômage temporaire et de limiter le
vermindering van het aantal dagen tijdelijke werk- recours aux heures supplémentaires, en
loosheid en de beperking van de overuren, door aménageant les horaires de travail sur une base
een flexibele aanpassing van de uurregelingen. flexible.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-48b823c28ee12ee5dd86147b (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 16. Door de toepassing van de sectorale Article 16. L'application du régime sectoriel de la
regeling van de flexibele arbeidsweek mag de semaine de travail flexible permet à l'employeur
werkgever de bij artikel 8 bedoelde wekelijkse d'adapter la durée hebdomadaire de travail visée à
arbeidsduur aanpassen aan de behoeften van de l'article 8 aux besoins de la production, en
productie door deze wekelijkse duur met maximum augmentant cette durée hebdomadaire à
5 uur te verhogen concurrence d'un nombre maximum de 5 heures.
Het in lid 1 bedoelde weekkrediet aan bijkomende Le crédit hebdomadaire d'heures complémentaires
uren wordt gebruikt in de loop van maandag tôt visé à l'alinéa 1 e r est utilisé au cours des journées
vrijdag, ten beloop van maximaal 1 uur per dag ten du lundi au vendredi à raison d'une heure par jour
opzichte van de in het arbeidsreglement voorziene au maximum par rapport à la durée journalière de
dagelijkse arbeidsduur. travail inscrite dans le règlement de travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-ff4fab2d9dc9040a3b4f4f8e (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 17. § 1. De naleving van de bij artikel 8 Article 17. § 1 e r . Le respect de la durée
bedoelde wekelijkse duur gebeurt door de hebdomadaire fixée à l'article 8 s'opère par l'octroi
toekenning van volledige betaalde rustdagen. de jours complets de repos rémunérés.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-8afbcd50ed5009305b0cc396 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
artikel 3 van de collectieve arbeidsovereenkomst de la convention collective de travail du 29
van 29 september 2005 ter uitvoering van artikel septembre 2005 portant exécution de l'article 26bis
26bis van de arbeidswet van 16 maart 1971. de la loi du 16 mars 1971 sur le travail.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Onderafdelinci 3. ToepassinQsvoorwaarden Sous-section 3. Conditions d'application du régime
```

### pc124-cao-2005-12-22-working-time p-cf2f751f43d0143cd8c7a445 (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 20. Het sectoraal stelsel van de flexibele Article 20. Le régime sectoriel de la semaine de
werkweek is van toepassing in de ondernemingen travail flexible est applicable dans les entreprises
bedoeld in artikel 1, nadat de werkgever tôt de visées à l'article 1 e r , après que l'employeur ait
sectorale regeling is toegetreden volgens de pro- adhéré au régime sectoriel conformément aux
cédures en regels van hoofdstuk 6. procédures et modalités déterminées par le
chapitre 6.
```

### pc124-cao-2005-12-22-working-time p-754ec217d2a1f4ba5a2c3ba9 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
Artikel 21. De toetreding tôt de sectorale regeling Article 21. L'adhésion du régime sectoriel de la
van de flexibele arbeidsweek houdt in dat de semaine de travail flexible comporte l'engagement
werkgever er zich toe verbindt de contrôle- de l'employeur de respecter les procédures de
procédures op de compensatie van het bij artikel contrôle de la compensation du crédit d'heures
16 bedoelde urenkrediet en de toekenning van het visé à l'article 16 et de l'octroi de l'avantage
bij artikel 24 bedoelde specifiek voordeel, na te spécifique visé à l'article 24.
leven.
Onderafdelinq 4. Regels voor het toezicht op de Sous-section 4. Modalités de contrôle de la
compensatie van de biikomende uren compensation des heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-0a89fd782f07537666431001 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
' Date de la signature de l'acte d'adhésion dans l'entreprise.
4
Ou de son délégué L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire
' C.-à-d. une heure de plus que la durée journalière normale de travail inscrite dans le règlement de travail.
rémunères.
2.2. Détermination de la période pour le respect de la durée hebdomadaire
moyenne de travail
La période de 12 mois au cours de laquelle la durée hebdomadaire moyenne
de travail de 40 heures doit être respectée s'étend du
6
au
2.3. Octroi du repos compensatoire
Les jours de repos sont octroyés dès que surviennent une journée ou une
période d'intempéries ou de manque de travail qui, à défaut de repos, auraient
justifié la mise en chômage temporaire des ouvriers concernés par
l'application du régime.
2.4. Paiement de la rémunération des heures complémentaires
Les heures complémentaires sont rémunérées au taux normal du salaire
horaire de l'ouvrier concerné. La rémunération de ces heures
```

### pc124-cao-2005-12-22-working-time p-7926c6e52eb96b8d735a488d (cited by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
§ 2. De compensatie gebeurt door één inhaalrust- § 2. La compensation s'opère à raison d'un jour de
dag per 8 bijkomende uren die werden gepres- repos par tranche de 8 heures complémentaires
teerd. Zij moet aan de betrokken arbeiders worden prestées. Elle doit être octroyée aux ouvriers
toegekend tijdens de ononderbroken période van concernés durant la période ininterrompue de 12
12 maanden, bedoeld in artikel 48, zodra: mois visée à l'article 48 dès que survient:
• één of meerdere dagen slecht weer voor- • une ou plusieurs journées d'intempéries qui, à
komen die, indien er geen rustdagen waren défaut de repos, auraient justifié la mise en
geweest, de tijdelijke werkloosheid van deze chômage temporaire de ces ouvriers;
arbeiders zouden gerechtvaardigd hebben;
• zich een période van gebrek aan werk om • une période de manque de travail pour causes
economische redenen aandient die, indien er économiques qui, à défaut de repos, aurait
geen rustdagen waren geweest, de tijdelijke justifié la mise en chômage temporaire de ces
werkloosheid van deze arbeiders zou ouvriers.
gerechtvaardigd hebben.
```

### pc124-cao-2005-12-22-working-time p-b699af3c3138ed6b484961c7 (context by lk-dc71afc9-dcf8-4124-b83e-682be982db41)

```text
§ 3. De rust mag slechts op andere ogenblikken § 3. Le repos ne peut être octroyé à d'autres
dan bedoeld in paragraaf 2 worden toegekend moments que ceux visés au paragraphe 2 que
wanneer: dans les cas où:
• de interne limiet van 65 uren, bedoeld in artikel • la limite interne de 65 heures visée à l'article
26bis van de arbeidswet van 16 maart 1971, 26bis de la loi du 16 mars 1971 sur le travail
werd bereikt; est atteinte;
• de dagen of périodes die in paragraaf 2 wor- • les journées ou périodes déterminées par le
den bepaald, onvoldoende zijn om het saldo paragraphe 2 sont insuffisantes pour résorber
van bijkomende uren weg te werken vôôr het le solde d'heures complémentaires avant la fin
einde van de ononderbroken période van 12 de la période ininterrompue de 12 mois visée à
maanden, bedoeld in artikel 48. l'article 48.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-16d61760480ab78232eb2d10 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Neerlegging-Dépôt: 11/09/2025
Regist.-Enregistr.: 06/10/2025 1.
W: 195635/CO/200
AANVULLEND PARITAIR COMITÉ VOOR DE BE- COMMISSION PARITAIRE AUXILIAIRE POUR EM-
DIEN DEN PLOYÉS
Collectieve arbeidsovereenkomst Convention collective de travail
van 11 september 2025 du 11 septembre 2025
WIJZIGING VAN DE MODIFICATION DE LA CONVENTION COLLEC-
COLLECTIEVE ARBEIDSOVEREENKOMST VAN TIVE DU 13 MARS 2025 RELATIVE AU PLAN DE
13 MAART 2025 BETREFFENDE HET PENSION COMPLÉMENTAIRE SECTORIEL POUR
SECTORAALAANVULLEND LES EMPLOYÉS ACTIVITÉ D'ENTREPRISE
PENSIOENSTELSEL VOOR DE BEDIENDEN ON- CONSTRUCTION
DERNEMINGSACTVITEIT BOUW
Artikel1 Article 1er
Deze collectieve arbeidsovereenkomst is van tee- La présente convention collective de travail s'applique
passing op de Werkgevers en de Bedienden Onder- aux Employeurs et aux Employés Activité d'entreprise
nemingsactiviteit Bouw die ressorteren onder het Construction relevant de la Commission paritaire auxi-
Aanvullend Paritair Comité voor de bedienden en liaire pour employés et tombant sous le champ d'ap-
vallen onder het toepassingsgebied van de collee- plication de la convention collective de travail du
tieve arbeidsovereenkomst van 13 maart 2025 be- 13 mars 2025 relative au régime de pension complé-
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-6c98c6803c77f1ee4bf27f3a (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
treffende het sectoraal aanvullend pensioenstelsel mentaire sectoriel pour les Employés Activité d'entre-
voor de Bedienden Ondernemingsactiviteit Bouw prise Construction (numéro d'enregistrement
(met registratienummer 192922/CO/200). 192922/CO/200).
Artikel2 Article 2
Ingevolge de gewijzigde wet- en regelgeving over de À la suite de la modification de la législation et de la
jaarlijkse vakantie voor werknemers die ziek worden réglementation relatives aux congés annuels des tra-
tijdens hun jaarlijkse vakantie en het vakantiegeld vailleurs qui tombent malades pendant leurs congés
voor de overgedragen vakantiedagen, werd een annuels et au pécule de vacances pour les jours de
nieuwe DmfA bezoldigingscode gecreëerd, zijnde congé reportés, un nouveau code de rémunération
DmfA bezoldigingscode 15. DmfA a été créé, à savoir le code de rémunération
DmfA 15.
Bijgevolg is het referteloon, zoals vermeld in artikel Par conséquent, le salaire de référence, tel que visé à
11 van de collectieve arbeidsovereenkomst van 13 l'article 11 de la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension complémen-
pensioenstelsel voor de Bedienden Ondernemings- taire sectoriel pour les Employés Activité d'entreprise
activiteit Bouw (met registratienummer Construction (numéro d'enregistre-
192922/CO/200) en het referteloon voor een effec- ment 192922/CO/200) et le salaire de référence pour
tieve dienstperiode, zoals vermeld in artikel 4.28 van une période de travail effective, tel que visé à l'ar-
het Pensioenreglement van het SAP Bedienden On- ticle 4.28 du Règlement de pension de la PCS Em-
dernemingsactiviteit Bouw, gelijk aan het aan de so- ployés Activité d'entreprise Construction, correspon-
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-29d75c374689b84e997fab85 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
uit de betrokken kwartaalstaat voor de ressort explicitement du compte trimestriel
RSZlDmfA-aangifte, maal1 ,0368. correspondant de la déclaration ONSS/DmfA,
multiplié par 1,0368.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7b08dfbd335b036a065fe454 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Met ingang van 1 januari 2026 wordt de § 2 A compter du 1er janvier 2026, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar sera portée à 2,23 % du salaire de référence.
2,23 % van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld Cette cotisation patronale globale est répartie en
in
(i) de patronale bijdrage voor de (i) une cotisation patronale en vue du
financiering van de pensioentoezegging financement de l'engagement de
ter dekking van de pensioenbijdrage, de pension pour couvrir la cotisation
bijdrage voor de aanleg van een buffer pension, la cotisation pour la
binnen het Afzonderlijk Vermogen création d'un buffer au sein du
Pensioen Bedienden Patrimoine distinct Pension
Ondernemingsactiviteit Bouw van Employés Activité d'entreprise
Pensio B OFP en de bijzondere RSZ- Construction de Pensio B OFP et la
bijdrage van 8,86%, is gelijk aan 2,105% cotisation spéciale de l'ONSS de
van het referteloon. ; 8,86 %, qui correspond à 2,105 % du
(ii) de patronale bijdrage voor de salaire de référence.
financiering van de (ii) une cotisation patronale en vue du
solidariteitstoezegging ter dekking van financement de l'engagement de
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-366a1694db94c97fb1b8748e (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
de solidariteitsbijdrage is gelijk aan solidarité pour couvrir la contribution
0,085% van het referteloon; de solidarité égale à 0,085 % du
(iii) de bijdrage ter dekking van de salaire de référence;
beheerskosten, gelijk aan 0,04% van het (iii) la cotisation visant à couvrir les frais
referteloon. de gestion qui équivaut à 0,04 % du
salaire de référence.
De vermenigvuldiging met de factor 1,0368 La multiplication par le facteur 1,0368 sera
krijgt uitvoering door de bovenstaande mise en œuvre en augmentant les
percentages overeenkomstig te verhogen. pourcentages susmentionnés en
conséquence.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-d7a2c70040adb821ce24129c (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§3 De globale patronale bijdrage, zal door de § 3 La cotisation patronale sera perçue par
Rijksdienst voor Sociale Zekerheid (RSZ), l'Office national de la sécurité sociale (ONSS)
overeenkomstig artikel 7 van de wet van 7 januari conformément à l'article 7 de la loi du
1958 betreffende de Fondsen voor 7 janvier 1958 concernant les Fonds de Sécurité
bestaanszekerheid, worden geïnd bij aile d'Existence, auprès de tous les Employeurs
Werkgevers die onder het toepassingsgebied couverts par le champ d'application de la PCS
vallen van het SAP Bedienden Employés Activité d'entreprise Construction. Une
Ondernemingsactiviteit Bouw. Hiertoe wordt door convention de gestion est conclue entre
de Inrichter een beheersovereenkomst gesloten l'Organisateur et l'Office national de la sécurité
met de Rijksdienst voor Sociale Zekerheid. sociale à cette fin.
Voor de inning van de voormelde patronale Pour la perception de la contribution patronale
bijdrage wordt gebruik gemaakt van de susmentionnée, la technique de perception
gedifferentieerde RSZ-inningstechniek waarbij différenciée de l'ONSS est appliquée, qui
de bijdrage voor het SAP Bedienden distingue la contribution pour la PCS Employés
Ondernemingsactiviteit Bouw wordt Activité d'entreprise Construction des autres
afgescheiden van de andere trimestriële contributions trimestrielles destinées au fonds de
bijdragen bestemd voor het fonds voor sécurité d'existence Fonds social CP 200.
bestaanszekerheid Sociaal Fonds PC 200.
De bijzondere RSZ-bijdrage van 8,86 % op de La cotisation spéciale à l'ONSS de 8,86 % sur la
patronale bijdrage ter dekking van de cotisation patronale visant à couvrir la cotisation
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7f6c4f25e168c46852076071 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
pensioenbijdrage en de bijdrage voor de aanleg de pension ainsi que la cotisation visant à
van een buffer binnen het Afzonderlijk Vermogen constituer un buffer dans le Patrimoine distinct
Pensioen Bedienden Ondernemingsactiviteit Pension Employés Activité d'entreprise
Bouw van Pensio B OFP wordt voldaan ten Construction de Pensio B OFP, est versée à
aanzien van de Rijksdienst voor de Sociale l'Office national de la sécurité sociale et est
Zekerheid en wordt door de RSZ zelf afgehouden retenue à la source par l'ONSS même. Par
aan de bron. Bijgevolg moeten de Werkgevers, conséquent, les Employeurs entrant dans le
die onder het toepassingsgebied vallen van het champ d'application de la PCS Employés Activité
SAP Bedienden Ondernemingsactiviteit Bouw, d'entreprise Construction ne doivent pas calculer
de bijzondere RSZ-bijdrage van 8,86 % niet apart ni déclarer séparément la cotisation spéciale à
berekenen en aangeven. l'ONSS de 8,86 %.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-af80d2df0f31afdf17895d20 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
ciale zekerheidsbijdragen onderworpen brutoloon dent aux salaires bruts soumis aux cotisations de sé-
aangegeven met DmfA bezoldigingscodes 1,3,4, 14 curité sociale déclarés sous les codes de rémunéra-
en 15, zoals dit uitdrukkelijk blijkt uit de betrokken tion DmfA 1, 3, 4, 14 et 15, comme il ressort explicite-
kwartaalstaat voor de RSZ/DmfA-aangifte, maal ment du compte trimestriel correspondant de la décla-
1,0368. ration ONSS/DmfA, multiplié par 1,0368.
Artikel3 Article 3
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-35915c67895f55555d7a2b00 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt in § 1er La présente convention collective de travail entre
werking op 1 januari 2026 en wordt gesloten voor on- en vigueur le 1er janvier 2026 et est conclue pour une
bepaalde duur. durée indéterminée.
1
2.
```

### pc200-cao-2025-09-11-construction-white-collar-pension p-02453ef9d839eced1f9d39e0 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Deze collectieve arbeidsovereenkomst kan enkel § 2 La présente convention collective ne peut être dé-
bij eenparig akkoord van de partijen met inachtne- noncée qu'avec l'accord unanime des parties moyen-
ming van een opzeggingstermijn van 6 maanden nant un préavis de six mois. La dénonciation est noti-
worden opgezegd. De opzegging wordt betekend bij fiée par lettre recommandée au président de CP 200
aangetekend schrijven aan de voorzitter van PC 200 et à chacune des autres parties signataires.
en aan elk van de andere ondertekenende partijen.
Artikel4 Article 4
Deze collectieve arbeidsovereenkomst wordt neer- La présente convention collective de travail est dépo-
gelegd ter griffie van de Aigemene Directie Collee- sée au greffe de la Direction générale Relations col-
tieve Arbeidsbetrekkingen van de Federale Over- lectives de travail du Service public fédéral Emploi,
heidsdienst Werkgelegenheid, Arbeid en Sociaal Travail et Concertation sociale et il est demandé
Overleg en de algemeen verbindende kracht bij Ko- qu'elle soit rendue obligatoire par Arrêté royal.
ninklijk Besluit wordt gevraagd.
2
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-e46c43c7b632a676560af09f (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 12 - Duur van de overeenkomst - Article 12 - Durée de la convention -
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-fa208103d8c486fc8f3b4d54 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2026 en wordt gesloten entre en vigueur le 1er janvier 2026 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023. Construction s'applique depuis le
Deze collectieve arbeidsovereenkomst vervangt 1 janvier 2023.
er La présente convention
de collectieve arbeidsovereenkomst van 8 collective de travail remplace la convention
december 2022 tot invoering van een sectoraal collective de travail du 8 décembre 2022
aanvullend pensioenstelsel voor de bedienden instaurant un régime de pension complémentaire
ondernemingsactiviteit bouw (registratienummer sectoriel pour les Employés Activité d'entreprise
177842/CO/200) en de collectieve Construction (numéro d'enregistrement
arbeidsovereenkomst van 14 september 2023 tot 177842/CO/200) et la convention collective de
wijziging van de collectieve arbeidsovereenkomst travail du 14 septembre 2023 modifiant la
van 8 december 2022 tot invoering van een convention collective de travail du 8
sectoraal aanvullend pensioenstelsel voor de décembre 2022 instaurant un régime de pension
bedienden ondernemingsactiviteit bouw complémentaire sectoriel pour les Employés
(registratienummer 182603/CO/200). Activité d'entreprise Construction (numéro
d'enregistrement 182603/CO/200).
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-e6bb0c60b2fadfdcd2489558 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§2 Deze collectieve arbeidsovereenkomst kan § 2 La présente convention collective ne peut être
enkel bij eenparig akkoord van de partijen met dénoncée qu'avec l'accord unanime des parties
inachtneming van een opzeggingstermijn van 6 et moyennant un délai de préavis de six mois. La
maanden worden opgezegd. De opzegging wordt dénonciation est notifiée par lettre recommandée
betekend bij aangetekend schrijven aan de au président de CP 200 et à chacune des autres
voorzitter van PC 200 en aan elk van de andere parties signataires.
ondertekenende partijen.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-ec0d2f64432b495c0dfbd91f (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§4 De Inrichter zal de ontvangen patronale §4 L'Organisateur transfère ensuite les
bijdragen vervolgens doorstorten naar de cotisations patronales reçues à l'organisme de
pensioeninstelling, waar: pension, où :
de patronale bijdragen voor de les cotisations patronales visant à
financiering van de pensioentoezegging financer l'engagement de pension sont
worden ondergebracht in het placées dans le Patrimoine distinct
Afzonderlijk Vermogen Pensioen Pension Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit Construction;
Bouw; les cotisations patronales visant à
de patronale bijdragen voor de financer l'engagement de solidarité sont
financlering van de placées dans le Patrimoine distinct
solidariteitstoezegging worden Solidarité Employés Activité d'entreprise
ondergebracht in het Afzonderlijk Construction.
Vermogen Solidariteit Bedienden
Ondernemingsactiviteit Bouw.
De pensioenbijdrage ("Dotatie" genoemd in het La cotisation pension (appelée « Dotation» dans
pensioenreglement), die gelijk is aan: le règl/leitension) égale:
1,10% van het referteloon voor een à 1,10 % du salaire de référence d'un
kwartaal, voor de periode van 1 januari trimestre pour la période s'étendant du
2023 t.e.m. 31 december 2025; 1er janvier 2023 au 31 décembre 2025
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-7803a5beb92e6770f9abadff (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
inclus;
1,80% van het referteloon voor een
1,80 % du salaire de référence d'un
kwartaal, vanaf 1 januari 2026;
trimestre à compter du 1er janvier 2026.
wordt op de eerste dag van het kwartaal waarin est inscrite sur les comptes individuels des affiliés
de effectieve dienstperiode is gesitueerd le premier jour du trimestre qui couvre la période
ingeschreven op de individuele rekeningen van de service effective.
de aangeslotenen.
De praktische aspecten van de doorstorting van Les modalités pratiques du versement de la
patronale bijdrage naar de pensioeninstelling en cotisation patronale à l'organisme de pension et
de verdere toebedeling ervan in het Afzonderlijk de l'affectation ultérieure de cette cotisation au
Vermogen Pensioen Bedienden Patrimoine distinct Pension Employés Activité
Ondernemingsactiviteit Bouw en het Afzonderlijk d'entreprise Construction et au Patrimoine
Vermogen Solidariteit Bedienden distinct Solidarité Pension Employés Activité
Ondernemingsactiviteit Bouw worden vastgelegd d'entreprise Construction sont fixées dans une
in een beheersovereenkomst tussen de Inrichter convention de gestion conclue entre
en de pensioeninstelling. l'Organisateur et l'organisme de pension.
```

### pc200-cao-2025-03-13-construction-white-collar-pension p-17a532824c3ecaee7cbd8350 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§5 De Inrichter is verantwoordelijk voor de § 5 L'Organisateur est tenu de combler tout
aanzuivering van de tekorten van de wettelijke déficit de la garantie de rendement minimale
minimum rendementsgarantie voorzien in artikel légale prévue à l'article 24, § 2, de la LPC (ci-
24 §2 van de WAP (hierna 'WAP- après « garantie de rendement LPC»). La
rendementsgarantie'). De WAP- garantie de rendement LPC doit être assurée au
rendementsgarantie moet worden gegarandeerd moment du transfert individuel des réserves
op het moment van de individuele overdracht van acquises par les affiliés après la sortie, au
de verworven reserves door de aangeslotenen moment de la pension ou lorsque les prestations
na uittreding, op het moment van pensionering of sont exigibles, ou au moment de l'abrogation de
wanneer de prestaties verschuldigd zijn, of op het
moment van opheffing van het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw. Construction.
Onder meer in het kader van de WAP- Dans le cadre de la garantie de rendement LPC
rendementsgarantie zal in het Afzonderlijk notamment, un buffer sera constitué dans le
Vermogen Pensioen Bedienden Patrimoine distinct Pension Employés Activité
Ondernemingsactiviteit Bouw een buffer d'entreprise Construction pour couvrir toute
aangelegd worden ter dekking van het eventuele différence entre les montants inscrits sur les
verschil tussen de bedragen inschreven op de comptes individuels des affiliés à la PCS
individuele rekeningen van de aangeslotenen bij Employés Activité d'entreprise Construction et
het SAP Bedienden Ondernemingsactiviteit ces montants complétés par la garantie de
```

### pc200-pension-binding-royal-decree-2025-08-29 p-f9741516433e976c13896263 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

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
Inhoudstafel van 2 oktober 2025
Numac : 2025005287
2025005287
```

### pc200-pension-binding-royal-decree-2025-08-29 p-ef21cba3e604c6fff2f2dad2 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
29 AUGUSTUS 2025. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 maart 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2025-08-29 p-6e2f8d09255341a390ff601f (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 maart 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-442eec56a905a90168046243 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 29 augustus 2025.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 13 maart 2025
Sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (Overeenkomst geregistreerd op 7 april 2025 onder het nummer 192922/CO/200)
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fecacf755ae153bc67d6f950 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89; excerpt; retrieve the complete passage with source.passages)

```text
[... 8 characters before]
1. Begripsomschrijvingen
Voor de toepassing van deze collectieve arbeidsovereenkomst moeten de hierna vermelde begrippen als volgt worden begrepen :
- Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening ("WIBP"), ingericht in Pensio B OFP (instelling voor bedrijfspensioenvoorziening, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA 50.584 en met ondernemingsnummer : 0888.025.595, met maatschappelijke zetel te 1000 Brussel, Koningsstraat 132, bus 3, dat bestaat uit de activa en de verplichtingen die betrekking hebben op de pensioentoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw;
- Afzonderlijk Vermogen Solidariteit Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening ("WIBP"), ingericht in Pensio B OFP (instelling voor bedrijfspensioenvoorziening, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA 50.584 en met ondernemingsnummer : 0888.025.595, met maatschappelijke zetel te 1000 Brussel, Koningsstraat 132, bus 3), dat bestaat uit de activa en de verplichtingen die betrekking hebben op de solidariteitstoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw;
- Bedienden Ondernemingsactiviteit Bouw : de PC 200 bedienden, die werkzaam zijn in de Ondernemingsactiviteit Bouw (met uitsluiting van de studenten en leerlingen) en zich in een vergelijkbare situatie bevinden als de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw (dit is de arbeiders die onder PC 124 ressorteren) met wie zij voor doeleinden van het aanvullend pensioen "spiegelen" in de zin van artikel 14 van de WAP, en die overeenkomstig de regels van deze collectieve arbeidsovereenkomst worden toegewezen aan deze specifieke subcategorie;
- CAO van 1 juli 2019 : de collectieve arbeidsovereenkomst van 1 juli 2019 gesloten in het PC 200 betreffende de koopkracht in het kader van het koninklijk besluit van 19 april 2019 tot uitvoering van artikel 7, § 1 van de wet van 26 juli 1996 tot bevordering van de werkgelegenheid en tot preventieve vrijwaring van het concurrentievermogen met registratienummer 152849/CO/200, zoals gewijzigd inzake de termijnen door de collectieve arbeidsovereenkomst van 18 november 2021 gesloten in het PC 200 met registratienummer 168827/CO/200;
- Harmonisatieverplichting : de wettelijke verplichting tot harmonisering van de aanvullende pensioenen voor arbeiders en bedienden in de zin van de WAP;
- Hoofdzakelijkheidscriterium : in situaties waar Werkgevers ressorteren onder meerdere paritaire (sub)comités voor hun arbeiders houdt het hoofdzakelijkheidscriterium in dat de PC 200 Bedienden moeten vergeleken worden met hun collega arbeiders die werken in de hoofdactiviteit van hun Werkgever. De hoofdactiviteit wordt voor doeleinden van artikel 14 van de WAP bepaald als de Ondernemingsactiviteit waar de W
[... 4246 characters after]
```

### pc200-pension-binding-royal-decree-2025-08-29 p-e2fba0b44943d9d6875a157b (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Met ingang van 1 januari 2023 tot 1 januari 2026 gebeurde de financiering van het SAP Bedienden Ondernemingsactiviteit Bouw via een globale patronale bijdrage die voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw gelijk is aan 1,28 pct. van het referteloon (ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP om toekomstige financieringstekorten te vermijden en de bijzondere RSZ-bijdrage van 8,86 pct.), vermeerderd met 0,02 pct. van het referteloon ter dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-92660ca9d1390e4355ac2640 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. Met ingang van 1 januari 2026 wordt de globale patronale bijdrage voor elke actieve aangeslotene bij het SAP Bedienden Ondernemingsactiviteit Bouw opgetrokken naar 2,23 pct. van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld in :
(i) de patronale bijdrage voor de financiering van de pensioentoezegging ter dekking van de pensioenbijdrage, de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP en de bijzondere RSZ bijdrage van 8,86 pct., is gelijk aan 2,105 pct. van het referteloon;
(ii) de patronale bijdrage voor de financiering van de solidariteitstoezegging ter dekking van de solidariteitsbijdrage is gelijk aan 0,085 pct. van het referteloon;
(iii) de bijdrage ter dekking van de beheerskosten, gelijk aan 0,04 pct. van het referteloon.
De vermenigvuldiging met de factor 1,0368 krijgt uitvoering door de bovenstaande percentages overeenkomstig te verhogen.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-52d95bf356eb0e5a354abf4d (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. De globale patronale bijdrage, zal door de Rijksdienst voor Sociale Zekerheid (RSZ), overeenkomstig artikel 7 van de wet van 7 januari 1958 betreffende de fondsen voor bestaanszekerheid, worden geïnd bij alle Werkgevers die onder het toepassingsgebied vallen van het SAP Bedienden Ondernemingsactiviteit Bouw. Hiertoe wordt door de Inrichter een beheersovereenkomst gesloten met de Rijksdienst voor Sociale Zekerheid.
Voor de inning van de voormelde patronale bijdrage wordt gebruik gemaakt van de gedifferentieerde RSZ-inningstechniek waarbij de bijdrage voor het SAP Bedienden Ondernemingsactiviteit Bouw wordt afgescheiden van de andere trimestriële bijdragen bestemd voor het fonds voor bestaanszekerheid Sociaal Fonds PC 200.
De bijzondere RSZ-bijdrage van 8,86 pct. op de patronale bijdrage ter dekking van de pensioenbijdrage en de bijdrage voor de aanleg van een buffer binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw van Pensio B OFP wordt voldaan ten aanzien van de Rijksdienst voor de Sociale Zekerheid en wordt door de RSZ zelf afgehouden aan de bron. Bijgevolg moeten de Werkgevers, die onder het toepassingsgebied vallen van het SAP Bedienden Ondernemingsactiviteit Bouw, de bijzondere RSZ-bijdrage van 8,86 pct. niet apart berekenen en aangeven.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-3c6e9e9b9ffd2d3e2eb77446 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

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
Inhoudstafel van 13 maart 2026
Numac : 2025203576
2025203576
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c1a5f77a0e869f3d63ac406c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 september 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Aanvullend Paritair Comité voor de bedienden;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc200-pension-binding-royal-decree-2026-03-01 p-6789bf04c4eb374275870312 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2025, gesloten in het Aanvullend Paritair Comité voor de bedienden, tot wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-e144dbb45576abdbb13e0588 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 maart 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Aanvullend Paritair Comité voor de bedienden
Collectieve arbeidsovereenkomst van 11 september 2025
Wijziging van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (Overeenkomst geregistreerd op 6 oktober 2025 onder het nummer 195635/CO/200)
```

### pc200-pension-binding-royal-decree-2026-03-01 p-0e56a54fd3ebd06863cbe1fd (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de Bedienden Ondernemingsactiviteit Bouw die ressorteren onder het Aanvullend Paritair Comité voor de bedienden en vallen onder het toepassingsgebied van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200).
```

### pc200-pension-binding-royal-decree-2026-03-01 p-c36516ca13e7520d9f8a9d03 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. Ingevolge de gewijzigde wet- en regelgeving over de jaarlijkse vakantie voor werknemers die ziek worden tijdens hun jaarlijkse vakantie en het vakantiegeld voor de overgedragen vakantiedagen, werd een nieuwe DmfA-bezoldigingscode gecreëerd, zijnde DmfA-bezoldigingscode 15.
Bijgevolg is het referteloon, zoals vermeld in artikel 11 van de collectieve arbeidsovereenkomst van 13 maart 2025 betreffende het sectoraal aanvullend pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw (met registratienummer 192922/CO/200) en het referteloon voor een effectieve dienstperiode, zoals vermeld in artikel 4.28 van het Pensioenreglement van het SAP Bedienden Ondernemingsactiviteit Bouw, gelijk aan het aan de socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA-bezoldigingscodes 1, 3, 4, 14 en 15, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368.
```

### pc200-pension-binding-royal-decree-2026-03-01 p-eae6eee0c290259a98aedabd (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-3df1f5fab22c1387e0182833 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 4. Definities
Voor de toepassing van het Pensioenreglement, hebben de begrippen met een hoofdletter de betekenis eraan gegeven in dit artikel.
4.1. Aangeslotene : de definitie van Aangeslotene omvat volgende drie categorieën :
- Actieve Aangeslotene : de Bediende Ondernemingsactiviteit Bouw die de aansluitingsvoorwaarden van artikel 5 van het Pensioenreglement vervult en blijft vervullen;
- Passieve Aangeslotene : de Actieve Aangeslotene die, bij zijn Uittreding, Verworven Reserves verkregen heeft en die beslist heeft om zijn Verworven Reserves in het Pensioenfonds te laten;
- Gepensioneerde Aangeslotene : de gewezen Actieve en de gewezen Passieve Aangeslotene die een trimestriële rente-uitkering ontvangen in uitvoering van het Pensioenreglement.
4.2. Aanvullend Pensioenkapitaal : het voordeel bepaald in artikel 8.1. van het Pensioenreglement.
4.3. Actuaris : de actuariële functie van het Pensioenfonds.
4.4. Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw : het afzonderlijk vermogen in de zin van de wet van 27 oktober 2006 betreffende het toezicht op de instellingen voor bedrijfspensioenvoorziening, dat bestaat uit de activa en de verplichtingen die betrekking hebben op de pensioentoezegging van het Sectoraal Aanvullend Pensioenstelsel ingericht ten gunste van de Bedienden Ondernemingsactiviteit Bouw.
4.5. Bediende : een werknemer verbonden krachtens een arbeidsovereenkomst voor bedienden, zoals bepaald in de toepasselijke wetgeving ter zake. Voor alle duidelijkheid wordt gepreciseerd dat personen tewerkgesteld als uitzendkracht, via uitzendarbeid of terbeschikkingstelling, alsook deze tewerkgesteld krachtens een overeenkomst voor studentenarbeid, leerovereenkomst of leerverbintenis, niet beschouwd worden als Bediende.
4.6. Bedienden Ondernemingsactiviteit Bouw : de Bedienden, die vallen onder de bevoegdheid van het Aanvullend Paritair Comité voor de Bedienden (PC 200) en die werkzaam zijn in de Ondernemingsactiviteit Bouw en zich in een vergelijkbare situatie bevinden als de arbeiders die werkzaam zijn in de Ondernemingsactiviteit Bouw met wie zij voor doeleinden van het aanvullend pensioen "spiegelen" in de zin van artikel 14 van de WAP, en die vallen onder de CAO SAP Bedienden Ondernemingsactiviteit Bouw en die overeenkomstig de regels van de CAO SAP Bedienden Ondernemingsactiviteit Bouw worden toegewezen aan deze specifieke subcategorie.
4.7. Begunstigde : de perso(o)n(en) die overeenkomstig artikel 10.2. van het Pensioenreglement aanspraak kan/kunnen maken op een Kapitaal-Overlijden in geval van overlijden van een Actieve of Passieve Aangeslotene.
4.8. Buffer : het positief verschil tussen het vermogen van het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds enerzijds en anderzijds (i) de bedragen ingeschreven op de Individuele Rekeningen van de Aangeslotenen en (ii) de Vestigingskapitalen van de Rentegenieters.
4.9. Datum van Betaling : de datums bepaald in artikels 16 en 17 van het Pensioenreglement.
4.10. Derde Werkgever : de natuurlijke of rechtspersoon die geen Werkgever is omdat hij hetzij (i) niet ressorteert onder het Aanvullend Paritair Comité voor de bedienden (PC 200), hetzij (ii) niet actief is in de Ondernemingsactiviteit Bouw, hetzij (iii) niet valt onder het toepassingsgebied van het Sectoraal Aanvullend Pensioenstelsel.
4.11. Dotatie(s) : de patronale bijdrage(n) bepaald in artikel 6 van het Pensioenreglement, die door de RSZ geïnd wordt bij de Werkgever conform de modaliteiten bepaald in de CAO SAP Bedienden Ondernemingsactiviteit Bouw.
4.12. Effectieve Dienstperiode : de periode waarvoor een Dotatie betaald wordt op basis van het "Referteloon van een Effectieve Dienstperiode".
4.13. Gelijkgestelde Periode : de periode bepaald in het Solidariteitsreglement waarvoor een Dotatie betaald wordt op basis van het "Referteloon van een Gelijkgestelde Periode".
4.14. Individuele Rekening : de binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds geopende individuele rekeningen, voor en op naam van elke Actieve Aangeslotene, die gecrediteerd worden met de Dotatie en het Toegewezen Rendement, alsook de binnen het Afzonderlijk Vermogen Pensioen Bedienden Ondernemingsactiviteit Bouw in het Pensioenfonds geopende individuele rekeningen, voor en op naam van elke Passieve Aangeslotene, die gecrediteerd worden met het Toegewezen Rendement.
4.15. Inrichter : het "Fonds voor Bestaanszekerheid voor de Sectorale Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", opgericht bij CAO van 16 november 2006 (met registratienummer 81548/CO/124) en omgevormd tot en aangeduid als multi-sectorale inrichter van zowel het sociaal sectoraal pensioenstelsel van de arbeiders van het Paritair Comité voor het bouwbedrijf (PC 124), het Construo Plan genoemd, als van het Sectoraal Aanvullend Pensioenstelsel voor de Bedienden Ondernemingsactiviteit Bouw van het Aanvullend Paritair Comité voor de bedienden (PC 200) door de representatieve organisaties van het Paritair Comité voor het bouwbedrijf (PC 124) enerzijds en de representatieve organisaties van het Aanvullend Paritair Comité voor de bedienden (PC 200), anderzijds via de CAO hiertoe gesloten in het Paritair Comité voor het Bouwbedrijf (PC 124), respectievelijk de collectieve arbeidsovereenkomst het Aanvullend Paritair Comité voor de bedienden (PC 200) van 8 december 2022.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-f20deb30ba712eb6ca2d55e8 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
4.16. Kind : elk wettig, geadopteerd, gewettigd, erkend of natuurlijk kind van de Aangeslotene.
4.17. Normale Pensioenleeftijd : de toepasselijke wettelijke pensioenleeftijd, dit is 65 jaar tot 31 januari 2025, 66 jaar vanaf 1 februari 2025 en 67 jaar vanaf 1 februari 2030.
4.18. Onthaalstructuur : de verzekering gesloten door de Inrichter voor het beheer van de verworven reserves van de Actieve Aangeslotenen die gekozen hebben om de reserves opgebouwd in de pensioentoezegging van een derde Werkgever of een inrichter, andere dan de Inrichter, te transfereren naar de pensioeninstelling van hun Werkgever, waarvan het (onthaalstructuur)reglement is toegevoegd als Bijlage 2 bij dit Pensioenreglement.
4.19. Kapitaal-Overlijden : het voordeel bepaald in artikel 10 van dit Pensioenreglement.
4.20. Partner : is de echtgeno(o)t(e) van de Aangeslotene die niet uit de echt gescheiden is, noch wettelijk van tafel en bed gescheiden is,
of
de persoon van het andere of van hetzelfde geslacht, niet verwant met de Aangeslotene in de eerste, tweede of derde graad met wie de Aangeslotene samenleeft onder de vorm van de wettelijke samenwoning, zoals bedoeld in het Burgerlijk Wetboek (verklaring van wettelijke samenwoning afgelegd voor de ambtenaar van de burgerlijke stand van de gemeente waar zich de gemeenschappelijke woonplaats bevindt).
De Partner van de Actieve of Passieve Aangeslotene moet voldoen aan de hiervoor vermelde voorwaarden op het ogenblik van het overlijden van de betrokken Aangeslotene. De Partner van de Gepensioneerde Aangeslotene moet voldoen aan de hierboven vermelde voorwaarden op de datum van de omzetting van het Aanvullend Pensioenkapitaal door de Aangeslotene in een overdraagbare trimestriële rente en moet nog steeds aan die voorwaarden voldoen op het ogenblik van het overlijden van de Gepensioneerde Aangeslotene.
4.21. Pensioendatum : een onderscheid wordt gemaakt tussen Normale, Vervroegde en Uitgestelde Pensioendatum.
Normale Pensioendatum : de eerste dag van de maand die volgt op de maand waarin de Aangeslotene de Normale Pensioenleeftijd heeft bereikt.
Vervroegde Pensioendatum : de eerste dag van de maand die volgt op de maand waarin de Aangeslotene de Vervroegde Pensioenleeftijd bereikt heeft.
Uitgestelde Pensioendatum : voor de Actieve Aangeslotene die bij een Werkgever tewerkgesteld is na zijn Normale Pensioendatum, de eerste dag van de maand die volgt op de aanvraag tot opname van het Aanvullend Pensioenkapitaal door de betrokken Aangeslotene die reeds de Normale Pensioenleeftijd bereikt heeft, in zoverre zijn arbeidsovereenkomst met een Werkgever beëindigd werd. Voor de Passieve Aangeslotene, de eerste dag van de maand die volgt op de aanvraag tot opname van het Aanvullend Pensioenkapitaal door de betrokken Aangeslotene die reeds de Normale Pensioenleeftijd bereikt heeft.
4.22. Pensioenfonds : de Instelling voor Bedrijfspensioenvoorziening genaamd Pensio B, vergund op 18 december 2007, met identificatienummer toegekend door de FSMA : 50.584 en met ondernemingsnummer : 0888.025.595 dat het Sectoraal Aanvullend Pensioenstelsel beheert (pensioen- en solidariteitsinstelling) en dat opgericht werd onder de vorm van een OFP, organisme voor de financiering van de pensioenen.
4.23. Pensioenreglement : onderhavige tekst met inbegrip van eventuele bijlagen waarin de rechten en verplichtingen van de Inrichter, de Werkgevers, de Aangeslotenen, hun Begunstigden en Rechthebbenden bepaald worden, alsook de aansluitingsvoorwaarden en regels inzake de uitvoering van de Pensioentoezegging van het Sectoraal Aanvullend Pensioenstelsel opgenomen zijn.
4.24. Pensionering ("Pensioneert"/"Pensioneren") : met wettelijk pensioen gaan van de Aangeslotene in het wettelijk stelsel van werknemerspensioen.
4.25. Pensioentoezegging : de huidige pensioentoezegging van het type "cash balance" die door de Inrichter is ingevoerd bij sectorale collectieve arbeidsovereenkomst SAP Bedienden Ondernemingsactiviteit Bouw.
4.26. Prestaties : de sommen die betaald worden aan de Rechthebbenden op basis van het huidige Pensioenreglement.
4.27. Rechthebbende : een persoon die wettig aanspraak maakt en op basis van een wettelijke of gerechtelijke grondslag of oorzaak een aanspraak kan laten gelden op een voordeel krachtens het Pensioenreglement.
4.28. Referteloon : een onderscheid wordt gemaakt tussen (i) het Referentieloon voor een Effectieve Dienstperiode, dit wil zeggen het Referentieloon gerelateerd aan een Effectieve Dienstperiode, en (ii) het Referentieloon voor een Gelijkgestelde Periode, dit wil zeggen het Referentieloon gerelateerd aan een Gelijkgestelde Periode.
(i) Referteloon voor een Effectieve Dienstperiode : het loon op basis waarvan de Dotatie vermeld in artikel 6 van het Pensioenreglement wordt bepaald en dat gelijk is aan het aan socialezekerheidsbijdragen onderworpen brutoloon aangegeven met DmfA bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA bezoldigingscode 14, zoals dit uitdrukkelijk blijkt uit de betrokken kwartaalstaat voor de RSZ/DmfA-aangifte, maal 1,0368. Voor alle duidelijkheid wordt gepreciseerd dat alle loonelementen die volgens de gedane DmfA-aangifte van de betrokken kwartaalstaat (van het betrokken kwartaal) op dat ogenblik aangegeven werden als onderhevig aan socialezekerheidsbijdrage n met DmfA-bezoldigingscodes 1, 3 en 4, alsook vanaf 1 januari 2024 met DmfA-bezoldigingscode 14, in aanmerking genomen worden als het bedoelde Referteloon. Dit betekent dat latere vrijstellingen, heffingen of invorderingen van socialezekerheidsbijdragen zonder enig gevolg blijven voor het voorheen in aanmerking genomen Referteloon, tenzij de regularisaties het gevolg zijn van laattijdige aangiftes of correcties doorgevoerd door of ten aanzien van de RSZ, voor redenen andere dan loon(her)kwalificaties, doch gerelateerd aan individuele of collectieve correcties, gerechtelijke beslissingen en dergelijke meer.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-4e4410fa8efecd357e316d32 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
(ii) Referteloon voor een Gelijkgestelde Periode : het fictief loon berekend volgens de bepalingen van het Solidariteitsreglement.
4.29. Rentegenieter : een persoon die een rente-uitkering ontvangt, overeenkomstig artikel 17 van het Pensioenreglement.
4.30. Ondernemingsactiviteit Bouw : de ondernemingsactiviteiten waarvoor het Paritair Comité voor het Bouwbedrijf (PC 124) bevoegd is, zoals vastgesteld in het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van e benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, zoals laatst gewijzigd door het koninklijk besluit van 4 augustus 2014. Ondernemingsactiviteiten moet hier begrepen worden in de zin van artikel 14/4, § 1, 1ste lid van de WAP.
4.31. Solidariteitsreglement : het reglement dat betrekking heeft op de solidariteitstoezegging van het sociaal sectoraal pensioenstelsel ingevoerd bij CAO SAP Bedienden Ondernemingsactiviteit Bouw dat is toegevoegd als Bijlage 3 bij de CAO SAP Bedienden Ondernemingsactiviteit Bouw.
4.32. Toegewezen Rendement : het rendement dat wordt toegekend aan de Individuele Rekeningen van de Actieve en Passieve Aangeslotenen. Het percentage van het Toegewezen Rendement is gelijk aan het percentage van de wettelijke minimum rendementsgarantie dat bepaald is in de wetgeving en reglementering inzake "vaste bijdragen" pensioentoezeggingen en "cash balance" pensioentoezeggingen en dat toegepast wordt op werkgeversbijdragen verschuldigd in dergelijke plannen vanaf vijf jaar aansluiting.
Het percentage van het Toegewezen Rendement zal automatisch aangepast worden wanneer de wetgeving en reglementering het percentage waarnaar hiervoor verwezen werd, zou wijzigen.
Voor de toepassing van het Toegewezen Rendement en de wettelijke minimum rendementsgarantie wordt de verticale methode toegepast.
4.33. Uitgesteld Aanvullend Pensioenkapitaal : het voordeel bepaald in en overeenkomstig artikel 8.3. van dit Pensioenreglement.
4.34. Uittreding : het begrip uittreding omvat de volgende situaties :
1) hetzij de beëindiging van de arbeidsovereenkomst van de Actieve Aangeslotene, anders dan door overlijden en Pensionering, bij een Werkgever, voor zover de betrokkene binnen de twee opeenvolgende kwartalen geen nieuwe arbeidsovereenkomst als Bediende Ondernemingsactiviteit Bouw heeft gesloten met een Werkgever, die aangesloten is bij het Sectoraal Aanvullend Pensioenstelsel;
2) hetzij het einde van de aansluiting vanwege het feit dat de Bediende niet langer voldoet aan de aansluitingsvoorwaarden van het Sectoraal Aanvullend Pensioenstelsel, zonder dat dit samenvalt met de beëindiging van de arbeidersovereenkomst, anders dan door overlijden of Pensionering;
3) hetzij het einde van de aansluiting vanwege het feit dat de werkgever, of in geval van de overgang van de arbeidsovereenkomst, de nieuwe werkgever niet (langer) valt onder het toepassingsgebied van de collectieve arbeidsovereenkomst die het Sectoraal Aanvullend Pensioenstelsel heeft ingevoerd en dus niet (langer) kwalificeert als een Werkgever in de zin van artikel 4.38. van dit Pensioenreglement.
4.35. Vervroegde Pensioenleeftijd : elke leeftijd gelegen tussen 60 en de Normale Pensioenleeftijd.
4.36. Verworven Reserves : de verworven reserves bij Uittreding berekend conform de wettelijke bepalingen ter zake.
4.37. Vestigingskapitalen : de vestigingskapitalen bepaald en berekend overeenkomstig de technische bijlage bij het Pensioenreglement.
4.38. Werkgever : een werkgever die ressorteert onder het Aanvullend Paritair Comité voor de bedienden (PC 200), die actief is in de Ondernemingsactiviteit Bouw en die valt onder het toepassingsgebied van het Sectoraal Pensioenstelsel. De Werkgever draagt één of meer van de volgende RSZ Kengetallen : 024, 026, 044 en 054.
4.39. WAP : de wet van 28 april 2003 betreffende de aanvullende pensioenen en het belastingstelsel van die pensioenen en van sommige aanvullende voordelen inzake sociale zekerheid.
HOOFDSTUK II. - Aansluitingsvoorwaarden
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fb35debc8dcff33105da45b0 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 10. Uitsluiting uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing") - geen mogelijkheid tot opting-out
```

### pc200-pension-binding-royal-decree-2025-08-29 p-fa19c87496731ddf5a20fa86 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. De Werkgevers, die voor al hun Bedienden Ondernemingsactiviteit Bouw uiterlijk op 1 januari 2023 in de betrokken Technische Bedrijfseenheid reeds voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw, worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, overeenkomstig de regels zoals vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst.
Daarnaast kunnen Werkgevers, die op of na 1 januari 2023 worden opgericht of pas vanaf of na 1 januari 2023 ten gevolge van gewijzigde omstandigheden (zoals onder meer een fusie, een splitsing, een overname of een andere transactie, een wijziging van paritair comité, een wijziging van activiteiten,...) hetzij (i) voor het eerst ressorteren onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, hetzij (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstellen, hetzij (iii) voor het eerst ressorteren onder PC 124 voor een deel van hun arbeiders, ook worden uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, op voorwaarde dat zij aantonen dat zij op dat moment voor al hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid voorzien in één of meerdere aanvullende pensioenstelsels op ondernemingsniveau die minstens gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw.
De voorwaarden en modaliteiten om uitgesloten te worden en te blijven uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw (buiten toepassing) worden verder vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst, die integraal deel uitmaakt van deze collectieve arbeidsovereenkomst.
Deze Werkgevers en de Bedienden Ondernemingsactiviteit Bouw die zij tewerkstellen in de betrokken Technische Bedrijfseenheid nemen bijgevolg niet deel aan het SAP Bedienden Ondernemingsactiviteit Bouw, in zoverre en voor zolang de ondernemingspensioenstelsels van de betrokken Werkgevers te allen tijde gelijkwaardig zijn aan het SAP Bedienden Ondernemingsactiviteit Bouw en de betrokken Werkgevers (blijven) voldoen aan de voorwaarden van "buiten toepassing", zoals vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-d407d2f03b77bf31ad0d399d (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De Werkgevers die op basis van artikel 10, § 1 worden vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, kunnen nadien op eender welk moment beslissen om voor de toekomst voor hun Bedienden Ondernemingsactiviteit Bouw in de betrokken Technische Bedrijfseenheid toch deel te nemen aan het SAP Bedienden Ondernemingsactiviteit Bouw.
Zij dienen in dat geval hun wens tot deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw te melden aan de Inrichter, volgens de modaliteiten die worden vastgelegd in Bijlage 2 bij deze collectieve arbeidsovereenkomst. De deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw zal ingaan vanaf het eerstvolgend kwartaal na de bevestiging van deelname door de Inrichter aan de betrokken Werkgever.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-949f951921da063c949e0111 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. De verklaring van de Werkgever en het actuarieel attest zullen slechts geldig zijn indien deze zijn opgesteld volgens de modellen, zoals opgenomen in deze Bijlage 2. Tevens moeten alle documenten correct en volledig ingevuld, gedateerd en ondertekend zijn door de Werkgever respectievelijk de verantwoordelijke voor de actuariële functie van de pensioeninstelling(en) die de ondernemingspensioenstelsels uitvoert/uitvoeren en tijdig worden ingediend.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-a4b0dbefbd0e551024a51d3b (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 2. Toepassingsgebied
```

### pc200-pension-binding-royal-decree-2025-08-29 p-daa7aaef9c7e0b55ea9d9245 (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 1. Deze collectieve arbeidsovereenkomst is van toepassing op de Werkgevers die vallen onder de bevoegdheid van PC 200 en de PC 200 Bedienden die deze Werkgevers tewerkstellen, op voorwaarde dat :
- de betrokken Werkgever voor alle arbeiders of een deel van de arbeiders die hij tewerkstelt valt onder de bevoegdheid van PC 124;
- de PC 200 Bedienden volledig of deels tewerkgesteld zijn in de Ondernemingsactiviteit Bouw, en;
- de PC 200 Bedienden door de betrokken Werkgever tewerkgesteld worden in een Technische Bedrijfseenheid waarin deze Werkgever ook arbeiders tewerkstelt waarvoor hij valt onder de bevoegdheid van PC 124.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c00a7bfbe0221a223030fcbb (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 2. De vaststelling of, en welk deel van, de PC 200 Bedienden moeten beschouwd worden als Bedienden Ondernemingsactiviteit Bouw gebeurt op basis van de regels bepaald in artikel 2, §§ 3 en 4 van deze collectieve arbeidsovereenkomst.
De Bedienden Ondernemingsactiviteit Bouw moeten door de betrokken Werkgever of zijn sociaal secretariaat onder de volgende RSZ kengetallen 024, 026, 044 en 054 worden aangegeven in de DmfA.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-7942b847ba04e8fbceff9045 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
- Werkgever : de juridische entiteit (op basis van het ondernemingsnummer), of desgevallend de Vestigingseenheden (op basis van het vestigingseenheidsnummer) indien de juridische entiteit over meerdere Vestigingseenheden beschikt.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-ae31450c948c9df8d8008ed7 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. Inwerkingtreding
Dit Pensioenreglement treedt in werking op 1 januari 2023, met dien verstande dat de verhoging van de Dotatie van 1,10 pct. naar 1,65 pct. vermeld in artikel 6.4. van het Pensioenreglement pas in werking treedt op 1 januari 2026.
HOOFDSTUK I. - Definities
```

### pc200-pension-binding-royal-decree-2025-08-29 p-e6271c54b721f154fdee079c (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
§ 3. Indien de Werkgever voor al zijn arbeiders ressorteert onder de bevoegdheid van het PC 124, dan worden de PC 200 Bedienden die de Werkgever tewerkstelt in de Ondernemingsactiviteit Bouw beschouwd als Bedienden Ondernemingsactiviteit Bouw.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-9f402fe4a31fe3ad2e4e918a (cited by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89; excerpt; retrieve the complete passage with source.passages)

```text
[... 2045 characters before]
zijn arbeiders), hetzij (iii) nadien op het moment dat de Werkgever voor een deel van zijn arbeiders naast PC 124 ook ressorteert onder een ander paritair (sub)comité dan PC 124 (op basis van de DmfA gegevens op het einde van het eerste kwartaal dat de Werkgever ook onder een ander paritair (sub)comité dan PC 124 ressorteert voor een deel van zijn arbeiders), en wijzigt niet meer nadien behoudens in de uitzonderlijke situatie zoals vastgelegd hierna in (c);
(b) Deze vaststelling gebeurt op basis van het Hoofdzakelijkheidscriterium, in dit kader uitgedrukt op basis van het aantal arbeiders in voltijdsequivalent of FTE, dat de Werkgever tewerkstelt in de betrokken Technische Bedrijfseenheid ("foto" vastgesteld op basis van de DmfA gegevens van het eerste kwartaal van 2022, zoals beschikbaar op 30 juni 2022, op het einde van het eerste kwartaal dat de Werkgever ook onder PC 124 ressorteert voor een deel van zijn arbeiders of op het einde van het eerste kwartaal dat de Werkgever ook onder een ander paritair (sub)comité dan PC 124 ressorteert voor een deel van zijn arbeiders) :
- indien de Werkgever arbeiders tewerkstelt die ressorteren onder sousmeerdere paritaire (sub)comités voor arbeiders, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid, die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet-occasioneel en niet-uitzonderlijk werkzaam zijn in meerdere Ondernemingsactiviteiten van de Werkgever, beschouwd als Bedienden Ondernemingsactiviteit Bouw indien het hoogste aantal arbeiders van de Werkgever ressorteert onder PC 124;
- indien de Werkgever op de in punt (a) en (b) vastgestelde datum een gelijk aantal arbeiders tewerkstelt in de verschillende paritaire (sub)comités voor arbeiders waaronder hij ressorteert en het Hoofdzakelijkheidscriterium geen antwoord biedt, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet-occasioneel en niet-uitzonderlijk werkzaam zijn in meerdere Ondernemingsactiviteiten van de Werkgever, beschouwd als Bedienden Ondernemingsactiviteit Bouw wanneer gemiddeld gedurende acht RSZ kwartalen (dit is gedurende het eerste kwartaal van 2022 en de zeven daaraan voorafgaande RSZ kwartalen) (= de referentieperiode of "film") het hoogste aantal arbeiders (uitgedrukt in voltijdsequivalent of FTE) van de Werkgever ressorteert onder PC 124. Indien er geen acht RSZ kwartalen zijn, wordt het lager aantal beschikbare RSZ kwartalen (dit is het eerste kwartaal van 2022 en het lager aantal daaraan voorafgaande RSZ kwartalen) als referentieperiode of film genomen.
Indien de Werkgever ook gedurende deze voormelde referentieperiode of film een gelijk aantal arbeiders tewerkstelt in de verschillende paritaire (sub)comités voor arbeiders waaronder hij ressorteert, dan worden de PC 200 Bedienden in de betrokken Technische Bedrijfseenheid die ondersteunende of overkoepelende taken uitvoeren ten aanzien van meerdere Ondernemingsactiviteiten en/of niet occasionee
[... 2877 characters after]
```

### pc200-pension-binding-royal-decree-2025-08-29 p-87ca3f31ffbd37ee40c0b0e9 (context by lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89)

```text
Art. 3. Voorwerp - invoering van het SAP Bedienden Ondernemingsactiviteit Bouw
De representatieve organisaties in het PC 200 hebben deze collectieve arbeidsovereenkomst gesloten ter uitvoering van de Harmonisatieverplichting en artikel 7, 1°, (i) van de CAO van 1 juli 2019.
Deze collectieve arbeidsovereenkomst voert met ingang van 1 januari 2026 volgende wijzigingen door :
- omvorming van het SAP van een gewoon sectoraal aanvullend pensioenstelsel naar een sociaal sectoraal aanvullend pensioenstelsel in de zin van artikel 10 van de WAP, door de invoering van een solidariteitstoezegging die verbonden is aan de pensioentoezegging, bestaande uit solidariteitsprestaties in lijn met artikel 43 van de WAP en het KB Solidariteit, waarvan de regels zijn vastgelegd in het solidariteitsreglement dat is opgenomen in Bijlage 3 bij deze collectieve arbeidsovereenkomst en integraal deel uitmaakt van deze collectieve arbeidsovereenkomst;
- optrekken van het percentage van de globale patronale bijdrage tot financiering van de pensioentoezegging en de solidariteitstoezegging van het SAP Bedienden Ondernemingsactiviteit Bouw.
Vanaf de datum van invoering van het SAP Bedienden Ondernemingsactiviteit Bouw (dit is vanaf 1 januari 2023) is de betaling van de tijdelijke jaarpremie bepaald in artikel 5 van de CAO van 1 juli 2019 gestopt, aangezien het volledig budget van de tijdelijke jaarpremie wordt aangewend voor het SAP Bedienden Ondernemingsactiviteit Bouw.
```

### labour-act-2026-05-18 p-30d26be42ffcabbbb390ff23 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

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

### labour-act-2026-05-18 p-8a0f7a3ef613eb49b427f769 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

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

### labour-act-2026-05-18 p-7ae0356ddb5dfc79a6e21ecd (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### labour-act-2026-05-18 p-8ed9b49468cac45d1f9fe135 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 5. In artikel 11bis, vijfde en zesde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 22 december 1989, wordt het woord "derde" telkens vervangen door het woord "tiende".
```

### labour-act-2026-05-18 p-f88d9b07a7cb15a3fe5c07a9 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 6. In de inleidende zin van artikel 29, § 2, van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering, vervangen bij koninklijk besluit van 22 november 1995 en gewijzigd bij de programmawet van 18 juli 2025, worden de woorden "normaal gemiddeld per week ten minste 12 uren bedraagt of ten minste één derde bedraagt van het normaal gemiddeld wekelijks aantal arbeidsuren van de maatpersoon" vervangen door de woorden "beantwoordt aan de bepalingen van artikel 11bis, vijfde en volgende leden van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten".
```

### labour-act-2026-05-18 p-c1973d30ccdf5090c9c3b93a (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 7. In artikel 7octies van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, ingevoegd bij de wet van 22 december 2003 en vervangen bij de wet van 22 december 2008, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt de zin "Er kan worden afgeweken van de verplichting om een arbeidsovereenkomst voor deeltijdse arbeid te sluiten met een wekelijkse arbeidsduur van ten minste een derde van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemer zoals bepaald in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten." opgeheven;
2° in het derde lid worden de woorden "zoals bepaald in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten" opgeheven.
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-dd7c00cef21159db5ab67f33 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 12. Artikel 35 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 4 december 1998, wordt vervangen als volgt:
"Art. 35. § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
```

### labour-act-2026-05-18 p-0f811d6387a4941597fc19d6 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan.
```

### labour-act-2026-05-18 p-250ab31043426718e7776434 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 13. In hoofdstuk III, afdeling 4, van dezelfde wet wordt het opschrift van onderafdeling 2, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 2. Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4".
```

### labour-act-2026-05-18 p-94b09e92752bfb1c2f3c20f0 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 14. Artikel 36 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
"Art. 36. Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.".
```

### labour-act-2026-05-18 p-a47df46bb34311e45e98aa51 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 15. Artikel 37 van dezelfde wet, vervangen bij de wet van 17 februari 1997, wordt opgeheven.
```

### labour-act-2026-05-18 p-bd70385da941a05e63650178 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 16. In artikel 38 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 25 december 2017, worden de volgende wijzigingen aangebracht:
1° de paragrafen 1 en 2 worden vervangen als volgt:
"Art. 38. § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.";
2° in paragraaf 3 wordt het vierde lid opgeheven;
3° in paragraaf 5 worden de woorden "bepalingen van de § § 1 en 2, of van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen" vervangen door de woorden "bepalingen van de paragrafen 1 en 2".
Onderafdeling 2. - Wijziging van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid
```

### labour-act-2026-05-18 p-43240e3432cbc9d42acc975e (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 17. In artikel 3 van het koninklijk besluit van 16 april 1998 tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid wordt paragraaf 1 opgeheven.
Onderafdeling 3. - Wijzigingen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen
```

### labour-act-2026-05-18 p-ee2ac9d30f1dd5f007cf45eb (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 23. De bepalingen van deze afdeling maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door de Centrale Raad voor het Bedrijfsleven voor 30 juni 2027.
Afdeling 5. - Beperking van de maximale duur van de opzeggingstermijn
```

### labour-act-2026-05-18 p-a0babd7ba82737b2e2054fbc (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 24. In artikel 37/2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en gewijzigd bij de wet van 26 maart 2018, wordt een paragraaf 1/1 ingevoegd, luidende:
" § 1/1. Voor arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 juni 2026, bedraagt de opzeggingstermijn voor werknemers met zeventien jaar of meer anciënniteit, in afwijking van paragraaf 1, 52 weken en wordt hij niet meer verder opgebouwd.".
```

### labour-act-2026-05-18 p-ba1bc6233da001780d4fc2d0 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 25. Deze afdeling treedt in werking op 1 juni 2026.
Afdeling 6. - Uitzendarbeid
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

